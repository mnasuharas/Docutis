"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { launchChrome } = require("./support/chrome-start");
const { DEMOGRAPHIC_LABEL } = require("./support/ui-language");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

function chromeBin() {
  for (const name of ["google-chrome", "google-chrome-stable", "chromium-browser", "chromium"]) {
    const found = spawnSync("which", [name], { encoding: "utf8" });
    if (found.status === 0 && found.stdout.trim()) return found.stdout.trim();
  }
  return "";
}

const root = path.join(__dirname, "..");
const port = 8772;

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, response => {
      let body = "";
      response.on("data", chunk => { body += chunk; });
      response.on("end", () => resolve(body));
    }).on("error", reject);
  });
}

function startServer() {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg" };
  return new Promise(resolve => {
    const server = http.createServer((request, response) => {
      const url = new URL(request.url, `http://127.0.0.1:${port}`);
      const file = path.normalize(path.join(root, decodeURIComponent(url.pathname)));
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        response.writeHead(404);
        response.end("missing");
        return;
      }
      response.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
      fs.createReadStream(file).pipe(response);
    });
    server.listen(port, "127.0.0.1", () => resolve(server));
  });
}

// UI chrome plus screens translated in the follow-up, subtle-clue, training, and media batch.
// Disease cards, closed citations, and the In Situ clue grid stay out until their own batches.
const collect = `(rootSelector) => {
  const english = /\\b(?:the|and|with|your|this|that|these|those|from|for|are|is|were|have|has|not|but|of|to|into|through|before|after|when|where|which|what|would|start|review|records|categories|shown|conditions|search|browse|daily|session|due|streak|loading|retry|practise|practice|recognising|recognizing|cropped|choose|cannot|could|unavailable|please|required|disclaimer|learn|cases|patterns|home|about|clinical|reference|lesson|compare|find|diagnosis|reveal|step|inspect|observe|differential|follow-up)\\b/i;
  const demographic = ${DEMOGRAPHIC_LABEL};
  const allowed = /^(?:Docutis|GitHub|Deutsch|English|Türkçe|Start|← Start|CC BY 4\\.0|ISIC Archive|Melanoma in situ|In situ|Bowen|Merkel|DOI:?.*)$/i;
  const skip = rootSelector
    ? "script, style, noscript, select, option"
    : "script, style, noscript, select, option, #cards, #details, .insitu-grid, .insitu-sources, .biopsy-sources, .case-diff, .case-observation, .case-teaching, .case-pattern, .case-attribution, .card-description, .card-title, figcaption a";
  const root = rootSelector ? document.querySelector(rootSelector) : document.body;
  if (!root) return ["missing " + rootSelector];
  const hidden = el => {
    if (!el || (el.closest && el.closest(skip))) return true;
    if (el.closest && el.closest("a[href^='http']")) return true;
    if (el.closest && el.closest("details:not([open])") && !el.closest("summary")) return true;
    let node = el;
    while (node && node !== document.body) {
      if (node.hidden || node.getAttribute("aria-hidden") === "true") return true;
      const style = getComputedStyle(node);
      if (style.display === "none" || style.visibility === "hidden") return true;
      node = node.parentElement;
    }
    return false;
  };
  const found = [];
  const push = (text, where) => {
    const value = String(text || "").replace(/\\s+/g, " ").trim();
    if (value.length < 3 || allowed.test(value) || /^https?:\\/\\//.test(value) || /^CC BY\\b/.test(value) || /\\bet al\\b/.test(value) || /\\bAJCC\\b/.test(value) || /\\bPMC\\d+\\b/.test(value) || /\\bTables?\\s+\\d/.test(value) || /\\d{4};\\d+/.test(value)) return;
    if (english.test(value) || demographic.test(value)) found.push(where + ": " + value.slice(0, 220));
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || hidden(parent)) continue;
    push(node.nodeValue, parent.tagName.toLowerCase());
  }
  root.querySelectorAll("[aria-label], [placeholder], [alt]").forEach(el => {
    if (hidden(el)) return;
    push(el.getAttribute("aria-label"), "aria");
    push(el.getAttribute("placeholder"), "placeholder");
    push(el.getAttribute("alt"), "alt");
  });
  push(document.title, "title");
  return [...new Set(found)];
}`;

test("German mobile UI chrome has no English on the main tabs, follow-up, lessons, training, media, or a case review", { timeout: 240000 }, async t => {
  const bin = chromeBin();
  if (!bin) {
    if (process.env.CI) assert.fail("Chromium/Chrome is required for the German UI chrome test in CI");
    t.skip("headless Chrome is not installed on this runner");
    return;
  }
  const server = await startServer();
  let chromeSession;
  try {
    // Fresh profile and OS-assigned debug port on every attempt; failure is never a skipped test.
    try {
    chromeSession = await launchChrome(bin, { attempts: 3 });
    } catch (error) {
      if (process.env.CI) throw error;
      process.emitWarning(error.message);
      t.skip("Chrome failed all three startup attempts locally; diagnostics emitted above. CI fails this condition.");
      return;
    }
    const page = JSON.parse(await get(chromeSession.endpoint + "/json")).find(item => item.type === "page");
    const socket = new WebSocket(page.webSocketDebuggerUrl);
    let id = 0;
    const pending = new Map();
    const waiters = [];
    socket.addEventListener("message", event => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) pending.get(message.id)(message);
      if (message.method === "Page.loadEventFired") {
        while (waiters.length) waiters.shift()();
      }
    });
    const send = (method, params = {}) => new Promise(resolve => {
      const messageId = ++id;
      pending.set(messageId, resolve);
      socket.send(JSON.stringify({ id: messageId, method, params }));
    });
    await new Promise(resolve => socket.addEventListener("open", resolve));
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    const evaluate = async expression => {
      const message = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (message.result?.exceptionDetails) throw new Error(JSON.stringify(message.result.exceptionDetails));
      return message.result?.result?.value;
    };
    const waitFor = async (expression, description, timeoutMs = 15000) => {
      const deadline = Date.now() + timeoutMs;
      while (Date.now() < deadline) {
        if (await evaluate(expression)) return;
        await new Promise(resolve => setTimeout(resolve, 60));
      }
      throw new Error(`Timed out waiting for ${description}`);
    };
    const go = async url => {
      const loaded = new Promise(resolve => waiters.push(resolve));
      await send("Page.navigate", { url });
      await Promise.race([loaded, new Promise(resolve => setTimeout(resolve, 15000))]);
      await waitFor(`document.readyState === "complete" && Boolean(document.body)`, `document ready for ${url}`);
    };
    const leaks = [];
    const scan = async (where, rootSelector) => {
      const found = await evaluate(`(${collect})(${rootSelector ? JSON.stringify(rootSelector) : "null"})`);
      for (const item of found || []) leaks.push(`${where}: ${item}`);
    };

    await go(`http://127.0.0.1:${port}/index.html`);
    const reloaded = new Promise(resolve => waiters.push(resolve));
    await evaluate(`localStorage.setItem("docutis-language", "de"); location.reload(); true`);
    await Promise.race([reloaded, new Promise(resolve => setTimeout(resolve, 15000))]);
    await waitFor(`document.readyState === "complete" && document.documentElement.lang === "de" && Boolean(window.DOCUTIS_GERMAN_LOCALE)`, "German locale after reload");
    const views = [
      ["Startseite", "#mainContent"],
      ["Fälle", "#learn"],
      ["Geführte Fälle", "#caseModule"],
      ["Muster", "#patterns"],
      ["Vergleiche", "#contrastLabModule"],
      ["In-Situ-Trainer", "#inSituModule"],
      ["Nachsorge", "#nachsorgeModule"],
      ["Biopsie & Exzision", "#biopsyExcisionModule"],
      ["Nachschlagewerk", "#searchPanel"],
      ["Über Docutis", "#about"],
      ["Feine Hinweise", "#subtleClueModule"],
      ["Training", "#trainingModule"]
    ];
    for (const [name, hash] of views) {
      await evaluate(`location.hash = ${JSON.stringify(hash)}; true`);
      await new Promise(resolve => setTimeout(resolve, ["In-Situ-Trainer", "Nachschlagewerk", "Feine Hinweise", "Training", "Nachsorge", "Geführte Fälle", "Vergleiche", "Biopsie & Exzision"].includes(name) ? 1200 : 350));
      if (hash === "#searchPanel") await waitFor(`Boolean(window.DOCUTIS_GERMAN_REFERENCE)`, "German reference locale");
      if (["#caseModule", "#contrastLabModule", "#subtleClueModule", "#trainingModule"].includes(hash)) {
        await waitFor(`Boolean(window.DOCUTIS_GERMAN_CASE_LOCALE)`, `German case locale for ${name}`);
      }
      await scan(name);
    }
    await evaluate(`location.hash = "#biopsyExcisionModule"; true`);
    for (let i = 0; i < 30; i++) {
      if (await evaluate(`Boolean(document.getElementById("biopsyPocketCard"))`)) break;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    await send("Emulation.setEmulatedMedia", { media: "print" });
    const printAtlas = await evaluate(`(() => {
      const shown = selector => Boolean(document.querySelector(selector)?.getClientRects().length);
      return {
        card: shown("#biopsyPocketCard"),
        disclaimer: shown("#biopsyExcisionApp .insitu-banner"),
        tab: shown('#biopsyExcisionApp [role="tabpanel"]')
      };
    })()`);
    assert.deepEqual(printAtlas, { card: true, disclaimer: true, tab: false });
    await send("Emulation.setEmulatedMedia", { media: "screen" });
    const previewMeta = await evaluate(`({ notice: Boolean(document.getElementById("germanPreviewNotice")), deOption: document.querySelector('#docutisLanguage option[value="de"]')?.textContent?.trim() })`);
    assert.equal(previewMeta.notice, false, "German preview notice should be removed");
    assert.equal(previewMeta.deOption, "Deutsch", "German language option should be Deutsch without Vorschau");
    await evaluate(`location.hash = "#caseModule"; true`);
    await new Promise(resolve => setTimeout(resolve, 1600));
    await evaluate(`(() => {
      const button = [...document.querySelectorAll("#caseApp button")].find(item => /Fall starten/.test(item.textContent) && !item.closest(".case-starter"));
      if (button) button.click();
      return true;
    })()`);
    await new Promise(resolve => setTimeout(resolve, 600));
    await evaluate(`(() => {
      const review = [...document.querySelectorAll("#caseApp button")].find(item => /Nachbesprechen|Review/.test(item.textContent));
      if (review) review.click();
      const reveal = [...document.querySelectorAll("#caseApp button")].find(item => /Diagnose aufdecken|Reveal diagnosis/.test(item.textContent));
      if (reveal) reveal.click();
      return true;
    })()`);
    await new Promise(resolve => setTimeout(resolve, 400));
    await scan("Fallprüfung");

    await evaluate(`location.hash = "#subtleClueModule"; true`);
    await new Promise(resolve => setTimeout(resolve, 600));
    await evaluate(`(() => {
      const panel = document.querySelector("#subtleClueApp .subtle-panel");
      if (!panel) return false;
      const radio = panel.querySelector("input[type=radio]");
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event("change")); }
      const selects = panel.querySelectorAll("select");
      if (selects[0]) { selects[0].value = "clear"; selects[0].dispatchEvent(new Event("change")); }
      if (selects[1]) { selects[1].value = "4"; selects[1].dispatchEvent(new Event("change")); }
      const reveal = document.querySelector("#subtleClueApp .subtle-reveal-button");
      if (reveal && !reveal.disabled) reveal.click();
      return true;
    })()`);
    await new Promise(resolve => setTimeout(resolve, 400));
    await evaluate(`(() => {
      const panel = document.querySelectorAll("#subtleClueApp .subtle-panel")[1];
      if (!panel) return false;
      const radio = panel.querySelector("input[type=radio]");
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event("change")); }
      const selects = panel.querySelectorAll("select");
      if (selects[0]) { selects[0].value = "possible"; selects[0].dispatchEvent(new Event("change")); }
      if (selects[1]) { selects[1].value = "4"; selects[1].dispatchEvent(new Event("change")); }
      const reveal = document.querySelector("#subtleClueApp .subtle-reveal-button");
      if (reveal && !reveal.disabled) reveal.click();
      return true;
    })()`);
    await new Promise(resolve => setTimeout(resolve, 500));
    await scan("Feine Hinweise Vergleich");

    await evaluate(`location.hash = "#trainingModule"; true`);
    await new Promise(resolve => setTimeout(resolve, 400));
    await evaluate(`(() => {
      const start = document.querySelector("#trainingApp .training-primary");
      if (start) start.click();
      return true;
    })()`);
    await new Promise(resolve => setTimeout(resolve, 700));
    await scan("Training Fall");

    await go(`http://127.0.0.1:${port}/index.html?condition=cutaneous-melanoma#detail-media`);
    await waitFor(`Boolean(document.querySelector(".media-section")) && Boolean(window.DOCUTIS_GERMAN_LOCALE) && Boolean(window.DOCUTIS_GERMAN_REFERENCE)`, "German media section");
    await scan("Medien", ".media-section");

    for (const lang of ["en", "tr", "de"]) {
      await evaluate(`(() => { const s = document.getElementById("docutisLanguage"); s.value = ${JSON.stringify(lang)}; s.dispatchEvent(new Event("change")); return true; })()`);
      await new Promise(resolve => setTimeout(resolve, 300));
      const navCheck = await evaluate(`(() => {
        const items = [...document.querySelectorAll(".primary-links a")];
        const heights = items.map(a => Math.round(a.getBoundingClientRect().height));
        const tops = items.map(a => Math.round(a.getBoundingClientRect().top));
        const code = document.querySelector(".language-code")?.textContent?.trim();
        return { heights, tops, code };
      })()`);
      assert.equal(navCheck.code, lang.toUpperCase(), `compact language code for ${lang}`);
      assert.equal(new Set(navCheck.heights).size, 1, `nav items must have uniform height in ${lang}`);
      assert.ok(navCheck.heights[0] >= 44 && navCheck.heights[0] <= 48, `single-line 44px nav item height in ${lang}: ${navCheck.heights[0]}`);
      assert.equal(new Set(navCheck.tops).size, 1, `primary nav items must stay on one row in ${lang}`);
    }

    for (const width of [701, 768, 1024, 1239, 1240]) {
      await send("Emulation.setDeviceMetricsOverride", { width, height: 844, deviceScaleFactor: 1, mobile: false });
      for (const lang of ["en", "tr", "de"]) {
        const hidden = await evaluate(`(async () => {
          const s = document.getElementById("docutisLanguage"); s.value = ${JSON.stringify(lang)}; s.dispatchEvent(new Event("change"));
          await new Promise(resolve => setTimeout(resolve, 150));
          const nav = document.querySelector(".primary-links");
          return nav.scrollWidth - nav.clientWidth;
        })()`);
        assert.ok(hidden <= 0, `primary links cut off by ${hidden}px at ${width}px in ${lang}`);
      }
    }
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });

    await go(`http://127.0.0.1:${port}/praxis.html`);
    await evaluate(`localStorage.setItem("docutis-language", "de"); const select = document.getElementById("praxisLanguage"); select.value = "de"; select.dispatchEvent(new Event("change")); true`);
    await new Promise(resolve => setTimeout(resolve, 400));
    await scan("Praxis");

    await go(`http://127.0.0.1:${port}/index.html#nachsorgeModule`);
    for (let i = 0; i < 30 && await evaluate("document.title") !== "Nachsorge | Docutis"; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.equal(await evaluate("document.title"), "Nachsorge | Docutis");
    await evaluate(`location.hash = "#nailChangesModule"; true`);
    const nailReady = () => evaluate(`Boolean(document.querySelector("#nailChangesApp .nail-search-input"))`);
    for (let i = 0; i < 30 && !(await nailReady()); i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.ok(await nailReady());
    assert.equal(await evaluate("document.title"), "Nagelerkrankungen | Docutis");
    const nailSearch = query => evaluate(`(() => {
      const field = document.querySelector("#nailChangesApp .nail-search-input");
      field.value = ${JSON.stringify(query)};
      field.dispatchEvent(new Event("input"));
      return Array.from(document.querySelectorAll("#nailChangesApp .nail-card-title"), item => item.textContent);
    })()`);
    assert.ok((await nailSearch("Haematom")).includes("Subunguales Hämatom"));
    assert.ok((await nailSearch("Tupfelnagel")).includes("Tüpfelnägel (Pitting)"));
    assert.match(await evaluate(`document.querySelector("#nailChangesApp .nail-anatomy-fig:nth-child(2) svg").getAttribute("aria-label")`), /Sagittalschnitt.*Nagelbett/);
    await evaluate(`location.hash = "#mainContent"; true`);
    for (let i = 0; i < 30 && await evaluate("document.title") === "Nagelerkrankungen | Docutis"; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.equal(await evaluate("document.title"), "Docutis | Dermatologisches Nachschlagewerk");

    // A module may fail independently of the locale script; its German guide must keep a real heading.
    await send("Network.enable");
    await send("Network.setBypassServiceWorker", { bypass: true });
    // The Praxis catalogue must render chapters linked to lazily loaded reference records.
    const praxisChapter = `http://127.0.0.1:${port}/praxis.html?chapter=1.27`;
    const relatedLinks = () => evaluate(`Array.from(document.querySelectorAll('#praxisCatalogApp > ul.praxis-sources a'), node => [node.textContent, node.getAttribute("href")])`);
    await go(praxisChapter);
    for (let i = 0; i < 30 && (await relatedLinks()).length !== 2; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    const related = await relatedLinks();
    assert.equal(related.length, 2);
    assert.ok(related.every(([label]) => label.includes("Nävus")));
    assert.match(related[0][1], /condition=common-acquired-melanocytic-nevus#detail-praxis$/);
    assert.equal(await evaluate(`document.querySelector("#detail-praxis h3")?.textContent`), "Praxiskarte");
    await go(`http://127.0.0.1:${port}/${related[0][1]}`);
    const detailVisible = () => evaluate(`document.getElementById("details")?.hidden === false && document.getElementById("diseaseDetailsTitle")?.textContent.includes("Nävus")`);
    for (let i = 0; i < 30 && !(await detailVisible()); i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    const crossLink = await evaluate(`document.querySelector('#detail-cross-links a[href="praxis.html?chapter=1.27"]')?.textContent`);
    assert.equal(crossLink, "Praxiskapitel: 1.27");
    assert.equal(await detailVisible(), true, "the linked outpatient reference renders its existing clinical prose");

    await send("Network.setBlockedURLs", { urls: ["*outpatient-data.js*"] });
    await go(praxisChapter + "&offline-reference=1");
    await waitFor(`Boolean(document.querySelector("#detail-praxis h3"))`, "offline Praxis card");
    assert.equal(await evaluate(`document.querySelector("#detail-praxis h3")?.textContent`), "Praxiskarte");
    assert.deepEqual(await relatedLinks(), []);

    await send("Network.setBlockedURLs", { urls: ["*pattern-lessons.js*"] });
    await go(`http://127.0.0.1:${port}/index.html#guidedPatternModule`);
    const guide = '[data-for="guidedPatternApp"]';
    for (let i = 0; i < 30; i++) {
      if (await evaluate(`document.querySelector(${JSON.stringify(guide)})?.dataset.previewLocale === "de"`)) break;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    const headings = await evaluate(`Array.from(document.querySelectorAll(${JSON.stringify(guide + " h2")}), node => node.textContent)`);
    assert.deepEqual(headings, ["Wichtige dermatoskopische Muster"]);
    const description = await evaluate(`document.querySelector(${JSON.stringify(guide + " p")})?.textContent`);
    assert.match(description, /Suche in einem verlinkten Dermatoskopiebild/);
    await send("Network.setBlockedURLs", { urls: [] });

    socket.close();
    assert.deepEqual([...new Set(leaks)], []);
  } finally {
    if (chromeSession) await chromeSession.dispose();
    await new Promise(resolve => server.close(resolve));
  }
});
