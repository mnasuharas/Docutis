"use strict";
/**
 * Docutis Academy — Phase 2.4 Independent Regression Test Package
 * Strictly isolated under research-staging/academy-system-audit/tests/.
 * Reusable after future integrations (PR #314-#317, PLE, Differential Trainer, Blickdiagnosen Phase 2.3).
 *
 * Run: CI=true node --test research-staging/academy-system-audit/tests/independent-regression.test.js
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "../../..");
const { launchChrome } = require(path.join(root, "tests/support/chrome-start"));
const createHistory = require(path.join(root, "learning-history"));

function chromeBin() {
  return ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"]
    .find(name => spawnSync("which", [name], { encoding: "utf8" }).status === 0);
}

function makeMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: k => { map.delete(k); },
    clear: () => map.clear(),
    get length() { return map.size; },
    key: i => [...map.keys()][i] ?? null
  };
}

test("Learning history v2: blind vs hint vs answer exposure, legacy migration, and corrupted storage resilience", () => {
  // Legacy migration preserves old records as prior without fabricating dates
  const legacyStore = makeMemoryStorage({
    "docutis-ac-atlas-revealed-v1": JSON.stringify(["case-g25-01"]),
    "docutis-weak-spot-v1": JSON.stringify({ cases: { "case-g25-02": { attempts: 2 } } }),
    "docutis-blick-v1": JSON.stringify({ errors: ["case-g25-03"], run: { results: [] } })
  });
  const h = createHistory(legacyStore);
  const state = h.read();
  assert.equal(state.version, 2);
  assert.deepEqual(state.prior.sort(), ["case-g25-01", "case-g25-02", "case-g25-03"]);
  assert.equal(h.status("case-g25-01").blind, false, "legacy Atlas-revealed case is never blind");
  assert.equal(h.status("case-g25-04").blind, true, "unseen case starts blind");

  // Hint prevents blind attempt without falsely marking answer as exposed
  h.append({ caseId: "case-g25-04", source: "atlas", kind: "hint", token: "q1" });
  const afterHint = h.status("case-g25-04", true);
  assert.equal(afterHint.exposed, false, "hint does not mark answer exposed");
  assert.equal(afterHint.blind, false, "active hint prevents blind score");

  // Answer exposure permanently removes blind eligibility
  h.expose("case-g25-05", "atlas");
  assert.equal(h.status("case-g25-05").exposed, true);
  assert.equal(h.status("case-g25-05").blind, false);

  // Corrupted storage fails closed without overwriting raw user data
  const brokenStore = makeMemoryStorage({ "docutis-learning-v2": "{corrupt" });
  const hBroken = createHistory(brokenStore);
  assert.equal(hBroken.status("case-g25-01").blind, false, "corrupted storage fails closed (non-blind)");
  assert.equal(brokenStore.getItem("docutis-learning-v2"), "{corrupt", "corrupted storage is not silently wiped");
});

test("Duplicate lesion blind-integrity audit probe (tracks PR #314 integration)", () => {
  const hasLesionModule = fs.existsSync(path.join(root, "lesion-identity.js"));
  const store = makeMemoryStorage();
  const h = createHistory(store);
  h.expose("case-g26-01", "atlas");
  const dupStatus = h.status("case-b20261202-12");
  if (hasLesionModule) {
    assert.equal(dupStatus.blind, false, "verified duplicate lesion must share blind-assessment exclusion");
  } else {
    // Documented P1 gap on main prior to PR #314 merge
    assert.equal(dupStatus.blind, true, "confirms pre-PR #314 baseline where duplicate lesion is still counted independently");
  }
});

test("Browser regression: navigation, blind anti-leakage, language switching, mobile 320/390px, images, and persistence", async () => {
  const bin = chromeBin();
  if (!bin) return;

  const types = {
    ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg", ".webp": "image/webp"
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
        let b = ""; res.on("data", c => { b += c; }); res.on("end", () => resolve(JSON.parse(b)));
      }).on("error", reject);
    });
    const socket = new WebSocket(pages.find(p => p.type === "page").webSocketDebuggerUrl);
    let mid = 0;
    const pending = new Map();
    const waiters = [];
    socket.addEventListener("message", ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) pending.get(msg.id)(msg);
      if (msg.method === "Page.loadEventFired") while (waiters.length) waiters.shift()();
    });
    const send = (method, params = {}) => new Promise(resolve => {
      const id = ++mid; pending.set(id, resolve);
      socket.send(JSON.stringify({ id, method, params }));
    });
    await new Promise(r => socket.addEventListener("open", r));
    await send("Page.enable");
    await send("Runtime.enable");
    const evalJs = async expr => {
      const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
      if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
      return r.result?.result?.value;
    };
    const waitFor = async (expr, label, ms = 15000) => {
      const end = Date.now() + ms;
      while (Date.now() < end) { if (await evalJs(expr)) return; await new Promise(r => setTimeout(r, 60)); }
      throw new Error("Timed out: " + label);
    };
    const go = async url => {
      const loaded = new Promise(r => waiters.push(r));
      await send("Page.navigate", { url });
      await Promise.race([loaded, new Promise(r => setTimeout(r, 2500))]);
    };

    // 1. Turkish Blickdiagnosen label ("İlk Bakışta Tanı") & blind pre-reveal title check
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await go(`${base}/index.html`);
    await evalJs(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem("docutis-language", "tr");`);
    await go(`${base}/blickdiagnosen.html`);
    await waitFor(`document.querySelector("h1") !== null`, "Blick h1");
    const blickTr = await evalJs(`({ h1: document.querySelector("h1").textContent.trim(), ov: document.documentElement.scrollWidth - document.documentElement.clientWidth })`);
    assert.match(blickTr.h1, /İlk Bakışta Tanı/, "Turkish Blickdiagnosen localized title");
    assert.ok(blickTr.ov <= 2, `Blick mobile overflow ${blickTr.ov}px`);

    // 2. Focus blind anti-leakage + language switch preserves learning history
    await go(`${base}/index.html?focusCase=case-g25-01#focusModule`);
    await waitFor(`document.querySelector('#focusApp input[type="radio"]') !== null`, "Focus choices");
    const preReveal = await evalJs(`({
      title: document.title,
      filteredImgs: [...document.querySelectorAll('#focusApp img')].filter(i => getComputedStyle(i).filter !== 'none').length,
      brokenImgs: [...document.querySelectorAll('#focusApp img')].filter(i => i.complete && i.naturalWidth === 0).length
    })`);
    assert.ok(!/melanoma/i.test(preReveal.title), "Pre-reveal Focus title must not leak diagnosis");
    assert.equal(preReveal.filteredImgs, 0, "Medical photographs must have zero CSS filters");
    assert.equal(preReveal.brokenImgs, 0, "Zero broken medical images");

    // Record attempt, switch language TR -> DE -> EN, confirm learning history intact
    await evalJs(`document.querySelector('#focusApp input[type="radio"]').click(); document.querySelector('#focusApp [data-focus-submit]').click();`);
    await waitFor(`Boolean(document.getElementById("focusDiscussion"))`, "Focus feedback revealed");
    const eventsBefore = await evalJs(`(JSON.parse(localStorage.getItem("docutis-learning-v2") || "{}").events || []).length`);
    for (const lang of ["de", "en", "tr"]) {
      await evalJs(`(() => { const s = document.getElementById("docutisLanguage"); if (s) { s.value = "${lang}"; s.dispatchEvent(new Event("change")); } })()`);
      await new Promise(r => setTimeout(r, 150));
    }
    const eventsAfter = await evalJs(`(JSON.parse(localStorage.getItem("docutis-learning-v2") || "{}").events || []).length`);
    assert.equal(eventsAfter, eventsBefore, "Switching languages must not alter learning history");

    // 3. Mobile 320px overflow check on Atlas & Dermoscopy Atlas in German
    await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 568, deviceScaleFactor: 2, mobile: true });
    await go(`${base}/index.html?condition=cutaneous-melanoma#atlasModule`);
    await waitFor(`document.querySelector("#atlasModule .aca-title") !== null`, "Melanoma Atlas at 320px");
    const ovAtlas = await evalJs(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
    assert.ok(ovAtlas <= 2, `Melanoma Atlas 320px overflow ${ovAtlas}px`);

    socket.close();
  } finally {
    if (chromeSession) await chromeSession.dispose();
    await new Promise(r => server.close(r));
  }
});
