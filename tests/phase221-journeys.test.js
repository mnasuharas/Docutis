"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { spawnSync } = require("node:child_process");
const { launchChrome } = require("./support/chrome-start");
const { validateCandidate } = require("../scripts/validate-local-review");
const status = require("../review-status.json");

const root = path.join(__dirname, "..");

function chromeBin() {
  return ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"]
    .find(name => spawnSync("which", [name], { encoding: "utf8" }).status === 0);
}

test("Local review validator accepts a synthetic valid candidate fixture and rejects stale/incomplete fixtures", () => {
  const caseAsset = status.assets.find(a => a.assetType === "case" && a.evidenceSources.length > 0);
  assert.ok(caseAsset, "production case asset with evidence sources exists");
  const validFixture = {
    schemaVersion: status.schemaVersion,
    attestationVersion: status.attestationVersion,
    reviewers: [{
      id: "rev-fixture-only",
      displayName: "Synthetic Test Fixture",
      professionalRole: "Physician in dermatology specialty training",
      specialtyOrField: "Dermatology and Venereology — physician in specialty training",
      trainingStatus: "physician in specialty training",
      publicDisplayConsent: true
    }],
    decisions: [{
      id: "dec-fixture-only-001",
      assetId: caseAsset.id,
      assetType: "case",
      contentFingerprint: caseAsset.currentFingerprint,
      schemaVersion: caseAsset.schemaVersion,
      reviewerId: "rev-fixture-only",
      reviewerRole: "Physician in dermatology specialty training",
      reviewDate: "2026-12-26",
      reviewedSections: caseAsset.sections.slice(),
      evidenceSourcesChecked: caseAsset.evidenceSources.slice(),
      verdict: "approved",
      requiredCorrections: [],
      reviewerNotes: "Synthetic unit-test fixture only — never published.",
      attestationVersion: status.attestationVersion,
      attestationText: require("../scripts/review-governance").attestationText,
      provenance: "human-submitted",
      supersededBy: null
    }]
  };
  assert.equal(validateCandidate(validFixture), true, "valid isolated test fixture passes validator");

  // Stale fingerprint must fail closed
  const staleFixture = structuredClone(validFixture);
  staleFixture.decisions[0].contentFingerprint = "sha256-v1:0000000000000000000000000000000000000000000000000000000000000000";
  assert.throws(() => validateCandidate(staleFixture), /current case/i);

  // Missing required section must fail closed
  const partialFixture = structuredClone(validFixture);
  partialFixture.decisions[0].reviewedSections = caseAsset.sections.slice(0, 1);
  assert.throws(() => validateCandidate(partialFixture), /Incomplete scope/i);
});

test("End-to-end integration journeys (Scenarios A, B, C, D, E, F) in real browser", async () => {
  const bin = chromeBin();
  if (!bin) return;

  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp"
  };
  const server = await new Promise(resolve => {
    const s = http.createServer((req, res) => {
      const u = new URL(req.url, "http://127.0.0.1");
      const file = path.normalize(path.join(root, decodeURIComponent(u.pathname === "/" ? "/index.html" : u.pathname)));
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404); res.end("missing"); return;
      }
      res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
      fs.createReadStream(file).pipe(res);
    });
    s.listen(0, "127.0.0.1", () => resolve(s));
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  let chromeSession;

  try {
    chromeSession = await launchChrome(bin, { attempts: 3 });
    const pages = await new Promise((resolve, reject) => {
      http.get(chromeSession.endpoint + "/json", res => {
        let body = ""; res.on("data", c => { body += c; }); res.on("end", () => resolve(JSON.parse(body)));
      }).on("error", reject);
    });
    const page = pages.find(p => p.type === "page");
    const socket = new WebSocket(page.webSocketDebuggerUrl);
    let id = 0;
    const pending = new Map();
    const waiters = [];
    socket.addEventListener("message", ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) pending.get(msg.id)(msg);
      if (msg.method === "Page.loadEventFired") while (waiters.length) waiters.shift()();
    });
    const send = (method, params = {}) => new Promise(resolve => {
      const mid = ++id; pending.set(mid, resolve);
      socket.send(JSON.stringify({ id: mid, method, params }));
    });
    await new Promise(r => socket.addEventListener("open", r));
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

    const evalJs = async expr => {
      const res = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
      if (res.result?.exceptionDetails) throw new Error(JSON.stringify(res.result.exceptionDetails));
      return res.result?.result?.value;
    };
    const waitFor = async (expr, label, ms = 15000) => {
      const deadline = Date.now() + ms;
      while (Date.now() < deadline) {
        if (await evalJs(expr)) return;
        await new Promise(r => setTimeout(r, 60));
      }
      throw new Error(`Timed out waiting for ${label}`);
    };
    const go = async url => {
      const loaded = new Promise(r => waiters.push(r));
      await send("Page.navigate", { url });
      await Promise.race([loaded, new Promise(r => setTimeout(r, 2500))]);
    };

    // Localized module name across the Turkish home, directory, exercise and Focus return.
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await go(`${base}/index.html`);
    await evalJs(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem("docutis-language", "tr");`);
    await go(`${base}/index.html?lang=tr`);
    await waitFor(`document.querySelector('a.studio-secondary-card[href="blickdiagnosen.html"]')?.textContent.includes("Klinikten Tanıya")`, "Turkish home card name");
    assert.notEqual(await evalJs(`getComputedStyle(document.querySelector(".studio-secondary-clinical"), "::before").backgroundImage`), "none");
    await waitFor(`document.querySelector('button[aria-label="Tüm modüller"]') !== null`, "Turkish directory button");
    await evalJs(`document.querySelector('button[aria-label="Tüm modüller"]').click()`);
    assert.equal(await evalJs(`document.querySelector('dialog a[href="blickdiagnosen.html"]')?.textContent`), "Klinikten Tanıya");
    await go(`${base}/blickdiagnosen.html?lang=tr`);
    await waitFor(`document.querySelector("button.primary") !== null`, "Turkish Blick landing loaded");
    assert.equal(await evalJs(`document.querySelector("main h1").textContent`), "Klinikten Tanıya");
    assert.equal(await evalJs(`document.title`), "Klinikten Tanıya · Docutis Academy");
    await evalJs(`document.querySelector("button.primary").click()`);
    await waitFor(`document.querySelector("main progress") !== null`, "Turkish question loaded");
    assert.match(await evalJs(`document.querySelector("main h1").textContent`), /^Klinikten Tanıya\s+·/);
    await evalJs(`(() => { const state = JSON.parse(localStorage.getItem("docutis-blick-v1")); const id = state.run.item.id; sessionStorage.setItem("docutis-blick-return-v1", JSON.stringify({ view: "results", results: [{ id, pick: "?", first: "?" }] })); })()`);
    await go(`${base}/blickdiagnosen.html?lang=tr`);
    await waitFor(`document.querySelector("main .tag")?.textContent === "Klinikten Tanıya"`, "Turkish round summary name");
    await go(`${base}/index.html?from=blick#focusModule`);
    await waitFor(`document.getElementById("blickReturn")?.textContent === "← Klinikten Tanıya bölümüne dön"`, "Turkish return link");
    await evalJs(`localStorage.clear(); sessionStorage.clear();`);
    await go(`${base}/blickdiagnosen.html?lang=de`);
    await waitFor(`document.querySelector("button.primary") !== null`, "German Blick landing loaded");
    assert.equal(await evalJs(`document.querySelector("main h1").textContent`), "Blickdiagnosen");
    await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

    // Scenario A: Homepage -> Blickdiagnosen -> Quick 5 -> Initial answer -> Additional info -> Final answer -> Feedback -> Focus -> Return to Blick feedback -> Continue round
    await go(`${base}/index.html`);
    await evalJs(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem("docutis-language", "en"); localStorage.setItem("docutis-ac-mode", "dark");`);
    await go(`${base}/blickdiagnosen.html`);
    await waitFor(`document.querySelectorAll("button.primary").length >= 1`, "Blick landing loaded");
    await evalJs(`document.querySelector("button.primary").click()`);
    await waitFor(`document.querySelector("main progress") !== null && document.querySelectorAll(".card.stack .stack button").length >= 2`, "Blick active case loaded");

    // Initial impression -> optional dermoscopy/site info -> confidence -> Check answer -> Feedback
    await evalJs(`document.querySelector(".card.stack .stack button").click()`);
    await waitFor(`document.querySelector(".card.stack button.primary") !== null`, "Blick final-choice stage loaded");
    await evalJs(`(() => {
      const conf = document.querySelector(".card.stack select");
      if (conf) { conf.value = "2"; conf.dispatchEvent(new Event("change")); }
      document.querySelector(".card.stack button.primary").click();
    })()`);
    await waitFor(`document.querySelector('a[href*="from=blick"][href*="#focusModule"]') !== null`, "Blick feedback with Focus handoff link");

    const beforeHandoff = await evalJs(`(() => ({
      href: document.querySelector('a[href*="from=blick"][href*="#focusModule"]').getAttribute("href"),
      theme: localStorage.getItem("docutis-ac-mode"),
      historyLen: (JSON.parse(localStorage.getItem("docutis-learning-v2") || "{}").events || []).length
    }))()`);
    assert.ok(beforeHandoff.href.includes("focusCase="), "Focus handoff link includes exact caseId");
    assert.equal(beforeHandoff.theme, "dark", "Dark theme preserved");
    assert.ok(beforeHandoff.historyLen >= 2, "Learning history v2 recorded Blick impression + attempt");

    // Navigate to Focus from Blick feedback and verify Return-to-Blick link
    await go(`${base}/${beforeHandoff.href}`);
    await waitFor(`document.getElementById("blickReturn") !== null && !document.getElementById("focusModule").hidden`, "Focus opened from Blick with return link");
    const returnHref = await evalJs(`document.getElementById("blickReturn").getAttribute("href")`);
    await go(`${base}/${returnHref}`);
    await waitFor(`document.querySelector('a[href*="from=blick"][href*="#focusModule"]') !== null`, "Returned to exact Blick feedback screen");

    // Scenario B & D: Disease Atlas -> Disease-specific Focus queue -> Verify unrevealed cases NOT marked exposed
    await evalJs(`localStorage.removeItem("docutis-learning-v2"); sessionStorage.clear();`);
    await go(`${base}/index.html?condition=basal-cell-carcinoma#atlasModule`);
    await waitFor(`document.querySelector("#atlasModule .aca-title") !== null`, "BCC Atlas loaded");
    const beforeQueueExposed = await evalJs(`(JSON.parse(localStorage.getItem("docutis-learning-v2") || "{}").seen || []).length`);
    await evalJs(`(() => {
      const btn = [...document.querySelectorAll("#atlasModule button")].find(b => /practice|focus/i.test(b.textContent));
      if (btn) btn.click();
    })()`);
    await waitFor(`!document.getElementById("focusModule").hidden`, "Disease-specific Focus queue opened from Atlas");
    const afterQueueExposed = await evalJs(`(JSON.parse(localStorage.getItem("docutis-learning-v2") || "{}").seen || []).length`);
    assert.ok(afterQueueExposed <= beforeQueueExposed + 2, "Opening disease-specific queue must not mark all 21 BCC cases as exposed");

    // Scenario C: Dermoscopy Atlas -> Pattern detail -> Example -> Case
    await go(`${base}/index.html#dermoscopyAtlasModule`);
    await waitFor(`document.querySelectorAll("#dermoscopyAtlasModule .acd-card").length === 45`, "45 patterns rendered");
    await evalJs(`document.querySelector("#dermoscopyAtlasModule .acd-card .acf-btn").click()`);
    await waitFor(`document.querySelector("#dermoscopyAtlasModule .acc-grid") !== null`, "Pattern detail rendered");

    // Scenario E: Contrastive comparison -> Disease Atlas link
    await go(`${base}/index.html#contrastiveModule`);
    await waitFor(`document.querySelector("#contrastiveModule .acc-grid") !== null`, "Contrastive comparison rendered");
    const hasAtlasLink = await evalJs(`[...document.querySelectorAll("#contrastiveModule button")].some(b => /atlas/i.test(b.textContent))`);
    assert.equal(hasAtlasLink, true, "Contrastive view links directly to Disease Atlas");

    // Scenario F: Blickdiagnosen Exam Mode -> Answer case 1 -> Verify answer stays hidden -> Refresh browser
    await evalJs(`localStorage.clear(); sessionStorage.clear();`);
    await go(`${base}/blickdiagnosen.html`);
    await waitFor(`document.querySelector('input[type="checkbox"]') !== null`, "Blick exam toggle present");
    await evalJs(`(() => {
      document.querySelector('input[type="checkbox"]').click();
      document.querySelector("button.primary").click();
    })()`);
    await waitFor(`document.querySelectorAll(".card.stack .stack button").length >= 2`, "Exam case 1 loaded");
    await evalJs(`document.querySelector(".card.stack .stack button").click()`);
    await waitFor(`document.querySelector(".card.stack button.primary") !== null`, "Exam case 1 final-choice stage loaded");
    await evalJs(`document.querySelector(".card.stack button.primary").click()`);
    await new Promise(r => setTimeout(r, 250));
    const leakedFeedback = await evalJs(`document.querySelector('a[href*="from=blick"][href*="#focusModule"]') !== null`);
    assert.equal(leakedFeedback, false, "Exam mode must NOT reveal feedback link after case 1");

    // Refresh mid-exam and confirm round state persists without revealing answers
    await go(`${base}/blickdiagnosen.html`);
    await waitFor(`document.querySelector("main progress") !== null || document.querySelector("button.primary") !== null`, "Exam state restored after refresh");
    const leakedAfterRefresh = await evalJs(`document.querySelector('a[href*="from=blick"][href*="#focusModule"]') !== null`);
    assert.equal(leakedAfterRefresh, false, "Exam answers remain hidden after browser refresh");

    // Scenario G: one lesion under two case ids scores as blind once, and one Focus set shows it once
    const answerFocus = async caseId => {
      await go(`${base}/index.html?focusCase=${caseId}#focusModule`);
      await waitFor(`window.DOCUTIS_CONTINUITY?.readSession().currentCaseId === "${caseId}" && document.querySelector("#focusApp [data-focus-submit]") !== null`, `${caseId} question`);
      const before = await evalJs(`(() => {
        const session = window.DOCUTIS_CONTINUITY.readSession();
        return { warned: document.querySelector("#focusApp .acf-badge.is-warn") !== null,
          pair: session.queue.filter(id => ["case-g26-01", "case-b20261202-12"].includes(id)), length: session.queue.length };
      })()`);
      await evalJs(`(() => { document.querySelector('#focusApp input[type="radio"]').click(); document.querySelector("#focusApp [data-focus-submit]").click(); })()`);
      await waitFor(`document.getElementById("focusDiscussion") !== null`, `${caseId} feedback`);
      return before;
    };
    await evalJs(`localStorage.clear(); sessionStorage.clear();`);
    const hidden = new Set(require("../scripts/pages-exclude").hiddenImages());
    const ids = require("../scripts/case").loadCaseData().cases.filter(item => item.images.some(i => !hidden.has(i.src))).map(item => item.id);
    const visibleCount = require("../lesion-identity").unique(ids).length;
    assert.equal(visibleCount, 206);
    const firstRecord = await answerFocus("case-g26-01");
    assert.deepEqual(firstRecord, { warned: false, pair: ["case-g26-01"], length: visibleCount });
    const linked = await evalJs(`document.querySelector("#focusDiscussion").textContent.includes("case-b20261202-12")`);
    assert.equal(linked, false, "the duplicate is not offered as a related case");
    const secondRecord = await answerFocus("case-b20261202-12");
    assert.deepEqual(secondRecord, { warned: true, pair: ["case-b20261202-12"], length: visibleCount });
    const scores = await evalJs(`(() => ({
      attempts: JSON.parse(localStorage.getItem("docutis-learning-v2")).events.filter(e => e.kind === "attempt").map(e => [e.caseId, e.blind]),
      weak: Object.keys(JSON.parse(localStorage.getItem("docutis-weak-spot-v1")).cases)
    }))()`);
    assert.deepEqual(scores, { attempts: [["case-g26-01", true], ["case-b20261202-12", false]], weak: ["case-g26-01"] });

    // A tab session saved before the link existed still holds both records: it collapses and keeps the answered one.
    await evalJs(`(() => {
      const session = window.DOCUTIS_CONTINUITY.readSession();
      Object.assign(session, { queue: ["case-g25-01", "case-i20261224-03", "case-g26-01", "case-b20261202-12"], currentCaseId: "case-g25-01", mode: "saved" });
      delete session.answers["case-g26-01"];
      window.DOCUTIS_CONTINUITY.writeSession(session);
    })()`);
    await go(`${base}/index.html?resume=1#focusModule`);
    await waitFor(`document.querySelector("#focusApp .acf-title")?.textContent.includes("/ 02")`, "old session shows each lesion once");
    assert.deepEqual(await evalJs(`window.DOCUTIS_CONTINUITY.readSession().queue`), ["case-g25-01", "case-b20261202-12"]);

    socket.close();
  } finally {
    if (chromeSession) await chromeSession.dispose();
    await new Promise(r => server.close(r));
  }
});
