"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");
const { launchChrome } = require("./support/chrome-start");
const { loadCaseData } = require("../scripts/case");
const { loadPatternData } = require("../scripts/pattern");

const root = path.join(__dirname, "..");
const viewer = require("../image-viewer");
const continuity = require("../academy-continuity");
const focus = require("../focus-app");
const atlas = require("../atlas-app");

function chromeBin() {
  for (const name of ["google-chrome", "google-chrome-stable", "chromium-browser", "chromium"]) {
    const found = spawnSync("which", [name], { encoding: "utf8" });
    if (found.status === 0 && found.stdout.trim()) return found.stdout.trim();
  }
  return "";
}

function makeMemoryStorage() {
  const map = new Map();
  return {
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: k => map.delete(k)
  };
}

test("shared image viewer enforces independent per-image state, verified-only annotations, and unfiltered photography", () => {
  viewer.resetAll();
  const a = viewer.stateFor("img-a");
  const b = viewer.stateFor("img-b");
  a.z = 2.5;
  a.dim = true;
  assert.equal(b.z, 1);
  assert.equal(b.dim, false);

  assert.deepEqual(viewer.verifiedAnnotations, {});
  const filtered = viewer.filterVerifiedAnnotations("img-a", [
    { imageId: "img-a", source: "s1", reviewId: "r1", reviewStatus: "review required", coordinateSpace: "natural-pixels", path: "M0 0L10 10" },
    { imageId: "img-b", source: "s1", reviewId: "r1", reviewStatus: "clinician reviewed", coordinateSpace: "natural-pixels", path: "M0 0L10 10" },
    { imageId: "img-a", source: "s1", reviewId: "r1", reviewStatus: "clinician reviewed", coordinateSpace: "percent", path: "M0 0L10 10" },
    { imageId: "img-a", source: "s1", reviewId: "r1", reviewStatus: "clinician reviewed", coordinateSpace: "natural-pixels", path: "M0 0L10 10", label: "Verified ROI" }
  ]);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].label, "Verified ROI");

  const academyCss = fs.readFileSync(path.join(root, "academy.css"), "utf8");
  const modulesCss = fs.readFileSync(path.join(root, "academy-modules.css"), "utf8");
  assert.match(academyCss, /\.dv-plane img \{[^}]*filter:none !important/);
  assert.match(modulesCss, /\.ac-focus img,\s*\.ac-atlas img \{[^}]*filter: none !important/);
});

test("learning continuity stores opaque case IDs only and isolates Atlas-revealed cases from blind stats", () => {
  const local = makeMemoryStorage();
  const session = makeMemoryStorage();

  continuity.toggleBookmark("case-g25-01", local);
  assert.equal(continuity.isBookmarked("case-g25-01", local), true);
  assert.deepEqual(JSON.parse(local.getItem(continuity.BOOKMARK_KEY)), ["case-g25-01"]);
  continuity.toggleBookmark("case-g25-01", local);
  assert.equal(continuity.isBookmarked("case-g25-01", local), false);

  assert.equal(continuity.isAtlasRevealed("case-g25-01", local), false);
  continuity.markAtlasRevealed("case-g25-01", local);
  assert.equal(continuity.isAtlasRevealed("case-g25-01", local), true);

  continuity.updateSession({ currentCaseId: "case-g25-01", originCaseId: "case-g25-01", mode: "paired" }, session);
  continuity.setCaseState("case-g25-01", { selectedIndex: 1, confidence: "high", revealed: true }, session);
  const restored = continuity.readSession(session);
  assert.equal(restored.currentCaseId, "case-g25-01");
  assert.equal(restored.originCaseId, "case-g25-01");
  assert.equal(restored.answers["case-g25-01"].confidence, "high");
  assert.equal(restored.answers["case-g25-01"].revealed, true);
});

test("Focus choices and structured 5-question feedback cover all 223 cases without fabricating explanations", () => {
  const caseData = loadCaseData();
  const patternData = loadPatternData();
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(root, "how-to-think-data.js"), "utf8"), ctx);
  const htt = ctx.window.DOCUTIS_HOW_TO_THINK;

  assert.equal(caseData.cases.length, 223);
  let whyNotCount = 0;
  for (const item of caseData.cases) {
    const choices = focus.buildChoices(item, caseData.cases);
    assert.ok(choices.length >= 2 && choices.length <= 4, `choice count for ${item.id}`);
    assert.equal(choices.filter(c => c.isCorrect).length, 1, `exactly one correct choice for ${item.id}`);
    assert.equal(choices.find(c => c.isCorrect).label, item.diagnosisLabel, `exact recorded label for ${item.id}`);

    const model = focus.buildFeedbackModel(item, {
      lang: "en",
      howToThink: htt,
      patterns: patternData.patterns,
      comparisons: caseData.comparisons
    });
    assert.ok(model.keyClue.length > 0, `key clue for ${item.id}`);
    assert.equal(model.hasCaseSpecificWhyNot, Array.isArray(item.whyNot) && item.whyNot.length > 0);
    if (model.hasCaseSpecificWhyNot) whyNotCount += 1;
  }
  assert.equal(whyNotCount, 34);
  assert.equal(focus.sanitizePreRevealText("Cutaneous melanoma on back", { diagnosisLabel: "Cutaneous melanoma" }), "");
  assert.equal(focus.sanitizePreRevealText("Small brown macule on the thigh", { diagnosisLabel: "Melanoma in situ" }), "Small brown macule on the thigh");
});

test("German Focus feedback joins localized teaching title and body without changing the model or EN/TR presentation", () => {
  const cases = loadCaseData().cases;
  const ctx = vm.createContext({ window: { DOCUTIS_LOCALE: { refresh() {} } } });
  for (const file of ["german-case-locale.js", "german-locale.js"]) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx);
  const dictionary = ctx.window.DOCUTIS_GERMAN_LOCALE;
  const translate = text => dictionary[text] || text;
  let count = 0;
  for (const item of cases) for (const point of item.teachingPoints || []) {
    if (!point.title || !point.text) continue;
    const line = point.title + ": " + point.text;
    const model = focus.buildFeedbackModel(item);
    assert.ok(model.whyThisDiagnosis.includes(line));
    const rendered = focus.localizedTeachingFeedback(line, item.teachingPoints, "de", translate);
    assert.equal(rendered, dictionary[point.title] + ": " + dictionary[point.text], item.id);
    assert.equal(focus.localizedTeachingFeedback(line, item.teachingPoints, "en", x => x), line);
    assert.equal(focus.localizedTeachingFeedback(line, item.teachingPoints, "tr", x => x === line ? "existing Turkish rendering" : x), "existing Turkish rendering");
    count++;
  }
  assert.ok(count >= 421);
  assert.equal(focus.localizedTeachingFeedback("Other text", [], "de", x => x), "Other text");
  assert.equal(focus.localizedTeachingFeedback("Title: Missing body", [{title:"Title",text:"Missing body"}], "de", x => x === "Title" ? "Titel" : x), "Title: Missing body");
});

test("German Atlas case-gallery captions retain the exact ID and translate the case title only", () => {
  const cases = loadCaseData();
  const ctx = vm.createContext({ window: { DOCUTIS_LOCALE: { refresh() {} } } });
  for (const file of ["data.js", "outpatient-data.js", "german-case-locale.js", "german-locale.js"]) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx);
  const dictionary = ctx.window.DOCUTIS_GERMAN_LOCALE;
  const translate = text => dictionary[text] || text;
  let count = 0;
  for (const id of atlas.FLAGSHIP_IDS) {
    const disease = ctx.window.DOCUTIS_DATA.diseases.find(row => row.id === id);
    const model = atlas.buildAtlasModel(disease, { cases: cases.cases, pairProvenance: cases.pairProvenance });
    for (const item of model.verifiedCaseGalleryCandidates) {
      const caption = item.title + " (" + item.id + ")";
      const gallery = {caption, caseId: item.id};
      assert.ok(dictionary[item.title]);
      assert.equal(atlas.localizedGalleryCaption(gallery, "de", translate), dictionary[item.title] + " (" + item.id + ")");
      assert.equal(atlas.localizedGalleryCaption(gallery, "en", x => x), caption);
      assert.equal(atlas.localizedGalleryCaption(gallery, "tr", x => x === caption ? "existing Turkish rendering" : x), "existing Turkish rendering");
      count++;
    }
  }
  assert.ok(count >= 32);
  assert.equal(atlas.localizedGalleryCaption({caption:"External image (case-id)"}, "de", x => x), "External image (case-id)");
  assert.equal(atlas.localizedGalleryCaption({caption:"Unknown title (case-id)",caseId:"case-id"}, "de", x => x), "Unknown title (case-id)");
});

test("German Atlas alternative-name field uses all six existing reference phrases and preserves EN/TR lookups", () => {
  const ctx = vm.createContext({ window: { DOCUTIS_LOCALE: { refresh() {} } } });
  for (const file of ["data.js", "outpatient-data.js", "german-case-locale.js", "german-locale.js", "german-reference-locale.js"]) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx);
  const dictionary = { ...ctx.window.DOCUTIS_GERMAN_LOCALE, ...ctx.window.DOCUTIS_GERMAN_REFERENCE };
  const translate = text => dictionary[text] || text;
  for (const id of atlas.FLAGSHIP_IDS) {
    const record = ctx.window.DOCUTIS_DATA.diseases.find(row => row.id === id);
    const original = record.alternative;
    const expected = dictionary["Alternative name: " + original];
    assert.ok(expected?.startsWith("Alternativbezeichnung: "), id);
    const rendered = atlas.localizedAlternativeName(original, "de", translate);
    assert.equal(rendered.label + ": " + rendered.value, expected, id);
    assert.deepEqual(atlas.localizedAlternativeName(original, "en", x => x), { label: "Alternative name", value: original });
    const turkish = text => text === "Alternative name" ? "existing label" : "existing value";
    assert.deepEqual(atlas.localizedAlternativeName(original, "tr", turkish), { label: "existing label", value: "existing value" });
    assert.equal(record.alternative, original);
  }
  assert.deepEqual(atlas.localizedAlternativeName("Unknown value", "de", x => x), { label: "Alternativbezeichnung", value: "Unknown value" });
});

test("Atlas reusable template renders all 13 sections for melanoma and omits missing sections without fabrication", () => {
  const caseData = loadCaseData();
  const patternData = loadPatternData();
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, "media-data.js"), "utf8"), ctx);

  const mel = ctx.window.DOCUTIS_DATA.diseases.find(d => d.id === "cutaneous-melanoma");
  const melModel = atlas.buildAtlasModel(mel, {
    mediaItems: ctx.window.DOCUTIS_MEDIA.items,
    cases: caseData.cases,
    pairProvenance: caseData.pairProvenance,
    patterns: patternData.patterns
  });
  assert.deepEqual(melModel.sections, [
    "overview", "gallery", "morphology", "dermoscopy", "histopathology",
    "differential", "diagnostics", "treatment", "followup", "pitfalls",
    "relatedCases", "relatedPatterns", "references"
  ]);
  assert.ok(melModel.relatedCases.length >= 40);
  assert.ok(melModel.patterns.length >= 10);

  const sparse = { id: "sparse-demo", name: "Sparse condition", description: "Overview only.", references: [] };
  const sparseModel = atlas.buildAtlasModel(sparse, { mediaItems: [], cases: [], pairProvenance: [], patterns: [] });
  assert.deepEqual(sparseModel.sections, ["overview", "references"]);
});

test("End-to-end browser QA: Focus, Melanoma Atlas, shared viewer, continuity, anti-leakage, 3 languages, 2 themes, 320-1920px", { timeout: 180000 }, async t => {
  const bin = chromeBin();
  if (!bin) {
    if (process.env.CI) assert.fail("Chrome/Chromium is required for Phase 2.1 browser QA in CI");
    t.skip("headless Chrome not installed");
    return;
  }

  const types = {
    ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
    ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg",
    ".woff2": "font/woff2", ".webmanifest": "application/manifest+json"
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
  const port = server.address().port;
  let chromeSession;

  try {
    chromeSession = await launchChrome(bin, { attempts: 3 });
    const pageInfo = await new Promise((resolve, reject) => {
      http.get(chromeSession.endpoint + "/json", res => {
        let body = ""; res.on("data", c => { body += c; }); res.on("end", () => resolve(JSON.parse(body)));
      }).on("error", reject);
    });
    const page = pageInfo.find(item => item.type === "page");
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
      await Promise.race([loaded, new Promise(r => setTimeout(r, 15000))]);
      await waitFor(`document.readyState === "complete" && Boolean(document.body)`, `load ${url}`);
    };

    // 1. Open Focus on a verified paired melanoma case (case-g25-01) and verify pre-reveal anti-leakage + shared viewer
    await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 860, deviceScaleFactor: 1, mobile: false });
    await go(`http://127.0.0.1:${port}/index.html?focusCase=case-g25-01#focusModule`);
    await waitFor(`Boolean(document.querySelector("#focusApp .dv-viewer"))`, "Focus viewer mount");

    const preReveal = await evalJs(`(() => {
      const title = document.title;
      const headText = document.querySelector("#focusApp .acf-title")?.textContent || "";
      const img = document.querySelector("#focusApp .dv-plane img");
      const filter = img ? getComputedStyle(img).filter : "";
      const hasAnnotationBtn = Boolean(document.querySelector('#focusApp [data-tool="annotation"]'));
      const hasCredits = Boolean(document.querySelector("#focusDiscussion"));
      const modes = [...document.querySelectorAll("#focusApp .acf-mode-btn")].map(b => b.textContent.trim());
      return { title, headText, alt: img?.alt || "", filter, hasAnnotationBtn, hasCredits, modes };
    })()`);
    assert.doesNotMatch(preReveal.title, /melanoma/i, "title must not leak diagnosis pre-reveal");
    assert.doesNotMatch(preReveal.headText, /melanoma/i, "heading must not leak diagnosis pre-reveal");
    assert.doesNotMatch(preReveal.alt, /melanoma/i, "alt text must not leak diagnosis pre-reveal");
    assert.equal(preReveal.filter, "none", "medical photograph must not have CSS filter");
    assert.equal(preReveal.hasAnnotationBtn, false, "annotation toggle hidden pre-reveal");
    assert.equal(preReveal.hasCredits, false, "discussion & credits hidden pre-reveal");
    assert.equal(preReveal.modes.length, 3, "verified pair exposes Clinical, Dermoscopy, and Compare");

    // 2. Test Compare mode independent scaling + Magnifier + Dark examination canvas + Fullscreen modal
    await evalJs(`(() => {
      const btns = [...document.querySelectorAll("#focusApp .acf-mode-btn")];
      btns[2].click();
      return true;
    })()`);
    await waitFor(`document.querySelectorAll("#focusApp .dv-viewer").length === 2`, "Compare duo frames");
    const viewerChecks = await evalJs(`(() => {
      const viewers = [...document.querySelectorAll("#focusApp .dv-viewer")];
      viewers[0].querySelector('[data-tool="zoomIn"]').click();
      viewers[0].querySelector('[data-tool="lens"]').click();
      viewers[0].querySelector('[data-tool="canvas"]').click();
      return {
        scale0: viewers[0].querySelector(".dv-scale").textContent,
        scale1: viewers[1].querySelector(".dv-scale").textContent,
        lens0: viewers[0].querySelector('[data-tool="lens"]').getAttribute("aria-pressed"),
        dim0: viewers[0].querySelector(".dv-stage").classList.contains("is-dim"),
        dim1: viewers[1].querySelector(".dv-stage").classList.contains("is-dim")
      };
    })()`);
    assert.equal(viewerChecks.scale0, "150%");
    assert.equal(viewerChecks.scale1, "100%", "second frame keeps independent zoom");
    assert.equal(viewerChecks.lens0, "true");
    assert.equal(viewerChecks.dim0, true);
    assert.equal(viewerChecks.dim1, false);

    // 3. Select answer + confidence + submit -> verify feedback, verified annotations empty notice, Atlas -> Pattern -> Related Case -> Return continuity
    await evalJs(`(() => {
      const radio = document.querySelector('#focusApp input[type="radio"]');
      radio.click();
      const confBtn = document.querySelector("#focusApp .acf-confidence-opts button");
      confBtn.click();
      document.querySelector('#focusApp [data-focus-submit]').click();
      return true;
    })()`);
    await waitFor(`Boolean(document.getElementById("focusDiscussion"))`, "Focus feedback discussion");

    const postReveal = await evalJs(`(() => {
      const annBtn = document.querySelector('#focusApp [data-tool="annotation"]');
      annBtn.click();
      const roiVisible = !document.querySelector("#focusApp .dv-roi").hidden;
      const cards = [...document.querySelectorAll("#focusDiscussion .acf-framework-card h3")].map(h => h.textContent.trim());
      const weakSpotCount = Object.keys(JSON.parse(localStorage.getItem("docutis-weak-spot-v1") || "{}").cases || {}).length;
      return { roiVisible, cards, weakSpotCount };
    })()`);
    assert.equal(postReveal.roiVisible, true, "empty verified-annotations message shown post-reveal");
    assert.ok(postReveal.cards.length >= 3, "structured feedback cards rendered");
    assert.equal(postReveal.weakSpotCount, 1, "blind Focus attempt recorded in weak-spot history");

    // 4. Navigate from Focus feedback -> Melanoma Atlas -> Pattern modal -> Related Case -> Verify Atlas blind-stat isolation -> Return to original session!
    await evalJs(`(() => {
      const atlasBtn = [...document.querySelectorAll("#focusApp button")].find(b => /Docutis Atlas/i.test(b.textContent));
      atlasBtn.click();
      return true;
    })()`);
    await waitFor(`!document.getElementById("atlasModule").hidden && Boolean(document.querySelector("#atlasApp .aca-title"))`, "Melanoma Atlas render");

    const atlasCheck = await evalJs(`(() => {
      const sections = [...document.querySelectorAll("#atlasApp .aca-prose section")].map(s => s.id);
      const hasReturnBanner = Boolean(document.querySelector("#atlasApp .acf-return-banner"));
      const galleryFilter = getComputedStyle(document.querySelector("#atlasApp .aca-gallery img")).filter;
      return { title: document.querySelector("#atlasApp .aca-title").textContent, sectionsCount: sections.length, hasReturnBanner, galleryFilter };
    })()`);
    assert.ok(atlasCheck.sectionsCount >= 13, "Melanoma Atlas renders all core sections plus contrastive learning");
    assert.equal(atlasCheck.hasReturnBanner, true, "Return-to-session banner visible in Atlas");
    assert.equal(atlasCheck.galleryFilter, "none", "Atlas gallery image unfiltered");

    // Open a dermoscopic pattern modal in Atlas -> click Open case in Focus -> verify blind exclusion!
    await evalJs(`(() => {
      const patBtn = document.querySelector("#atlas-sec-relatedPatterns .acf-jump-btn");
      patBtn.click();
      return true;
    })()`);
    await waitFor(`Boolean(document.querySelector("dialog.acf-modal[open]"))`, "Pattern modal open");
    await evalJs(`(() => {
      const openCaseBtn = document.querySelector("dialog.acf-modal[open] .acf-btn.is-primary");
      openCaseBtn.click();
      return true;
    })()`);
    await waitFor(`!document.getElementById("focusModule").hidden && Boolean(document.querySelector("#focusApp .acf-return-banner"))`, "Related case opened from pattern with return banner");

    const blindIsolation = await evalJs(`(() => {
      const session = window.DOCUTIS_CONTINUITY.readSession();
      const currentId = session.currentCaseId;
      const isRevealed = window.DOCUTIS_CONTINUITY.isAtlasRevealed(currentId);
      const beforeWeak = JSON.parse(localStorage.getItem("docutis-weak-spot-v1") || "{}").cases || {};
      const beforeAttempts = Object.values(beforeWeak).reduce((s, r) => s + (r.attempts || 0), 0);
      const radio = document.querySelector('#focusApp input[type="radio"]');
      if (radio) {
        radio.click();
        document.querySelector('#focusApp [data-focus-submit]')?.click();
      }
      return { currentId, isRevealed, beforeAttempts };
    })()`);
    assert.equal(blindIsolation.isRevealed, true, "case opened from Atlas/Pattern is marked Atlas-revealed");
    await new Promise(r => setTimeout(r, 300));
    const afterAttempts = await evalJs(`(() => {
      const w = JSON.parse(localStorage.getItem("docutis-weak-spot-v1") || "{}").cases || {};
      return Object.values(w).reduce((s, r) => s + (r.attempts || 0), 0);
    })()`);
    assert.equal(afterAttempts, blindIsolation.beforeAttempts, "Atlas-revealed case must NOT contaminate blind weak-spot statistics");

    // Click Return to original session -> verify original case & reveal state & refresh persistence!
    await waitFor(`Boolean(document.querySelector("#focusApp .acf-return-banner button"))`, "Return banner rendered");
    await evalJs(`document.querySelector("#focusApp .acf-return-banner button").click(); true`);
    await waitFor(`window.DOCUTIS_CONTINUITY.readSession().currentCaseId === "case-g25-01" && Boolean(document.getElementById("focusDiscussion"))`, "Returned to original revealed Focus case");

    // Hard reload and verify continuity persists!
    const reloaded = new Promise(r => waiters.push(r));
    await evalJs(`location.reload(); true`);
    await Promise.race([reloaded, new Promise(r => setTimeout(r, 15000))]);
    await waitFor(`Boolean(document.getElementById("focusDiscussion"))`, "Focus revealed state persisted across refresh");

    // 5. Responsive & trilingual & dual-theme sweep (320, 390, 1280, 1920 × en/tr/de × light/dark)
    const matrix = [
      { width: 320, lang: "de", dark: false, hash: "#focusModule" },
      { width: 390, lang: "tr", dark: true, hash: "#focusModule" },
      { width: 320, lang: "de", dark: true, hash: "#atlasModule" },
      { width: 1280, lang: "en", dark: false, hash: "#atlasModule" },
      { width: 1920, lang: "tr", dark: false, hash: "#focusModule" }
    ];
    for (const item of matrix) {
      await send("Emulation.setDeviceMetricsOverride", { width: item.width, height: 844, deviceScaleFactor: 1, mobile: item.width <= 480 });
      await evalJs(`(() => {
        localStorage.setItem("docutis-language", ${JSON.stringify(item.lang)});
        const sel = document.getElementById("docutisLanguage");
        if (sel) { sel.value = ${JSON.stringify(item.lang)}; sel.dispatchEvent(new Event("change")); }
        document.documentElement.classList.toggle("ac-dark", ${item.dark});
        location.hash = ${JSON.stringify(item.hash)};
        return true;
      })()`);
      await new Promise(r => setTimeout(r, 350));
      const overflow = await evalJs(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
      assert.ok(overflow <= 2, `horizontal overflow ${overflow}px at ${item.width}px (${item.lang}, dark=${item.dark}, ${item.hash})`);
      if (item.hash === "#atlasModule" && item.lang === "de") {
        await waitFor(`document.querySelector("#atlas-sec-overview strong")?.textContent === "Alternativbezeichnung: "`, "German alternative-name label");
        assert.doesNotMatch(await evalJs(`document.querySelector("#atlas-sec-overview").innerText`), /Alternative name:/);
      }
    }

    // Cross-document return must restore feedback, not advance to the next question.
    await go("http://127.0.0.1:" + port + "/blickdiagnosen.html");
    await waitFor(`Boolean(document.querySelector("main .primary"))`, "Blick start");
    const original = await evalJs(`(() => {
      document.querySelector("main .primary").click();
      const run = JSON.parse(localStorage.getItem("docutis-blick-v1")).run;
      document.querySelector("main [aria-pressed]").click();
      return run.item.id;
    })()`);
    assert.equal(await evalJs(`document.querySelectorAll('main a[href*="focusCase"]').length`),0);
    await evalJs(`document.querySelector("main .primary").click(); true`);
    const target = await evalJs(`document.querySelector('main a[href*="focusCase"]').href`);
    await go(target);
    await waitFor(`Boolean(document.querySelector("#focusApp .dv-viewer"))`, "Blick to Focus");
    assert.equal(await evalJs(`DOCUTIS_CONTINUITY.readSession().currentCaseId`), original);
    assert.equal(await evalJs(`DOCUTIS_HISTORY.status(DOCUTIS_CONTINUITY.readSession().currentCaseId).blind`),false);
    await go(await evalJs(`document.querySelector("#blickReturn").href`));
    await waitFor(`Boolean(document.querySelector('main a[href*="focusCase"]'))`, "Blick restored feedback");
    assert.equal(await evalJs(`JSON.parse(sessionStorage.getItem("docutis-blick-return-v1")).id`),original);
    assert.equal(await evalJs(`JSON.parse(localStorage.getItem("docutis-blick-v1")).run.results.length`),1);
    socket.close();
  } finally {
    if (chromeSession) await chromeSession.dispose();
    await new Promise(r => server.close(r));
  }
});
