"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { launchChrome } = require("./support/chrome-start");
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
const port = 8766;

// German UI vocabulary. ö and ü are also Turkish, so only ä and ß are letter flags.
const GERMAN_WORD = /(?<![\p{L}\p{N}])(?:Nachsorge\w*|Stadium|Stadiengruppe|Befund\w*|ermitteln|Untersuchung\w*|Leitlinie\w*|Angabe|T-Kategorie|Breslow-Dicke|Ulzeration|beurteilbar|wählen|Bitte|Ärztliche|ausstehend|Histologische|klinisch|pathologisch|Hinweis|nachgewiesen|Satelliten|Mikrosatelliten|Resektionsstatus|dokumentiert|nachweisbarer|Primärtumor|übernommen|regionär\w*|Metastasierung|Fernmetastasen|Unbekannt|unklar|sollte|soll|kann|bedarfsorientiert|Aktinische|Keratose|lückenlose|mikroskopisch\w*|Randschnittkontrolle|Altersfleck\w*|seborrhoische|Fachinformation\w*|Gehörganges|Gesichtes|Neubildung\w*|Augenlides|Kanthus|Extremität|einschließlich|bezeichneter|überlappend\w*|Teilbereiche|Plattenepithelkarzinom|Basalzellkarzinom|Merkelzellkarzinom|Prävention|Langfassung|Aktualisierung|Diagnostik|Hautkrebs|Lösung|Anwendung|Creme|Salbe|Februar|bösartige|sonstige|näher|Ohres|äußeren|Praxis|nicht|Haut|Lippenhaut|Tannenbaum|Bärenklau|Wespengift)(?![\p{L}\p{N}])|[äß]/iu;
const EN_ONLY_WORD = /(?<![\p{L}\p{N}])Dermatofibrom(?![\p{L}\p{N}])/;

// Official citation titles, classification labels, product names, and the source-guide name.
const ALLOWED = [
  /Praxis guide v2/gi,
  /S\d[k]?-Leitlinie\b[^|·]{0,180}/gi,
  /Leitlinienprogramm Onkologie\b[^|·]{0,120}/gi,
  /Deutsche Krebsgesellschaft/gi,
  /Deutsche Krebshilfe/gi,
  /ICD-10-GM\b[^|·]{0,160}/gi,
  /Aktinische Keratose/gi,
  /Haut des [^.;|]{0,120}/gi,
  /Haut sonstiger[^.;|]{0,140}/gi,
  /Haut, mehrere[^.;|]{0,140}/gi,
  /Bösartige Neubildung[^.;|]{0,140}/gi,
  /Fachinformation\w*/gi,
  /Februar\s+\d{4}/gi,
  /Lippenhaut/gi,
  /https?:\/\/\S+/gi,
  /Lösung zur Anwendung auf der Haut/gi,
  /\b(?:Tolak|Efudix|Actikerall|Klisyri|Solaraze|Aldara|Metvix|Ameluz)[^|·]{0,80}/gi
];

// German inside fingerprinted clinical prose. Changing it would move review fingerprints.
const FINGERPRINT_LOCKED = [
  "seborrhoische Keratose",
  "Altersfleck",
  "Dermatofibrom",
  "lückenlose Randschnittkontrolle",
  "mikroskopisch kontrollierte Chirurgie",
  "lückenlose"
];

function germanHit(text, language) {
  GERMAN_WORD.lastIndex = 0;
  EN_ONLY_WORD.lastIndex = 0;
  return GERMAN_WORD.test(text) || (language === "en" && EN_ONLY_WORD.test(text));
}

function stripAllowed(text) {
  let value = text;
  for (const pattern of ALLOWED) {
    pattern.lastIndex = 0;
    value = value.replace(pattern, " ");
  }
  for (const phrase of FINGERPRINT_LOCKED) value = value.split(phrase).join(" ");
  return value;
}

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
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg" };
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


test("English interface labels in source files do not use German glosses", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const studio = fs.readFileSync(path.join(root, "studio.js"), "utf8");
  assert.match(html, /data-en="Follow-Up"/);
  assert.match(html, /data-tr="Tümör Takibi"/);
  assert.match(html, /data-en="Practice"/);
  assert.match(html, /data-tr="Poliklinik"/);
  assert.match(html, /data-en="Determine the stage from the report"/);
  assert.match(html, />Show stage</);
  assert.doesNotMatch(html, /data-en="[^"]*(?:Nachsorge|Stadium aus|Befund ermitteln|Stadium anzeigen|T-Kategorie|Ärztliche Prüfung)/);
  assert.doesNotMatch(html, />Follow-Up \(Nachsorge\)</);
  assert.doesNotMatch(studio, /Follow-Up \(Nachsorge\)/);
  assert.match(studio, /document\.title = say\("Follow-Up \| Docutis", "Tümör Takibi \| Docutis"\)/);
});

test("rendered English and Turkish UI has no German outside citation titles", { timeout: 180000 }, async t => {
  const bin = chromeBin();
  if (!bin) {
    if (process.env.CI) assert.fail("Chromium/Chrome is required for the rendered language test in CI");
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

    async function waitFor(expression, description, timeoutMs = 15000) {
      for (const end = Date.now() + timeoutMs; Date.now() < end; await new Promise(resolve => setTimeout(resolve, 40))) {
        const message = await send("Runtime.evaluate", { expression, returnByValue: true });
        if (message.result?.result?.value === true) return;
      }
      throw new Error(`timed out waiting for ${description}`);
    }
    async function go(url) {
      const loadEvent = new Promise(resolve => waiters.push(resolve));
      await send("Page.navigate", { url });
      await Promise.race([loadEvent, new Promise(resolve => setTimeout(resolve, 15000))]);
      await loaded();
    }
    async function loaded() {
      await waitFor(`document.readyState === "complete" && Boolean(document.body)`, "page load");
    }
    async function evaluate(expression) {
      const message = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (message.result?.exceptionDetails) throw new Error(JSON.stringify(message.result.exceptionDetails));
      return message.result?.result?.value;
    }
    async function setLanguage(language) {
      await evaluate(`localStorage.setItem("docutis-language", ${JSON.stringify(language)}); true`);
      const loadEvent = new Promise(resolve => waiters.push(resolve));
      await evaluate("location.reload(); true");
      await Promise.race([loadEvent, new Promise(resolve => setTimeout(resolve, 15000))]);
      await loaded();
      await waitFor(`document.documentElement.lang === ${JSON.stringify(language)}`, `language ${language}`);
      if (language === "tr") {
        await evaluate(`window.DOCUTIS_LOAD_LOCALE ? window.DOCUTIS_LOAD_LOCALE().catch(() => {}) : Promise.resolve()`);
      }
    }
    const collect = `(language) => {
      const hidden = el => {
        let node = el;
        while (node && node !== document.body) {
          if (node.tagName === "DETAILS") { node = node.parentElement; continue; }
          if (node.hidden || node.getAttribute("aria-hidden") === "true") return true;
          if (node.closest && node.closest("[lang='de']")) return true;
          node = node.parentElement;
        }
        return false;
      };
      const texts = [];
      const push = value => {
        const text = String(value || "").replace(/\\s+/g, " ").trim();
        if (text) texts.push(text);
      };
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || parent.closest("script, style, noscript") || hidden(parent)) continue;
        // A citation's official title is not interface copy. Exempt only the exact
        // source title attached to the matching URL, while still checking the link suffix.
        let text = node.nodeValue;
        const citation = parent.closest(".source-list a[href]");
        if (citation) {
          const ref = window.DOCUTIS_DATA?.diseases.flatMap(item => item.references || [])
            .find(item => item.url === citation.href && text.startsWith(item.title));
          if (ref) text = text.slice(ref.title.length);
        }
        push(text);
      }
      document.querySelectorAll("[aria-label], [title], [placeholder], [alt]").forEach(el => {
        if (hidden(el) || el.closest("script, style, noscript")) return;
        push(el.getAttribute("aria-label"));
        push(el.getAttribute("title"));
        push(el.getAttribute("placeholder"));
        push(el.getAttribute("alt"));
      });
      push(document.title);
      push(document.querySelector('meta[name="description"]')?.getAttribute("content"));
      return texts;
    }`;

    const findings = [];
    async function scan(where, language) {
      const texts = await evaluate(`(${collect})(${JSON.stringify(language)})`);
      for (const text of texts || []) {
        if (germanHit(stripAllowed(text), language)) findings.push(`${language} ${where}: ${text.slice(0, 240)}`);
      }
    }

    await go(`http://127.0.0.1:${port}/index.html`);
    const views = ["#mainContent", "#learn", "#patterns", "#inSituModule", "#nachsorgeModule", "#searchPanel", "#about", "#caseModule", "#guidedPatternModule", "#trainingModule", "#quizModule", "#evidenceStatus"];
    for (const language of ["en", "tr"]) {
      await setLanguage(language);
      for (const view of views) {
        await evaluate(`location.hash = ${JSON.stringify(view)}; true`);
        await new Promise(resolve => setTimeout(resolve, view === "#inSituModule" || view === "#caseModule" || view === "#guidedPatternModule" ? 900 : 220));
        await scan(`index ${view}`, language);
      }
      const ids = await evaluate(`(window.DOCUTIS_DATA && window.DOCUTIS_DATA.diseases || []).map(item => item.id)`);
      for (let idx = 0; idx < (ids || []).length; idx += 1) {
        const condition = ids[idx];
        if (idx === 0) {
          await go(`http://127.0.0.1:${port}/index.html?condition=${encodeURIComponent(condition)}#details`);
          if (language === "tr") await evaluate(`window.DOCUTIS_LOAD_LOCALE ? window.DOCUTIS_LOAD_LOCALE().catch(() => {}) : Promise.resolve()`);
        } else {
          await evaluate(`history.pushState(null, "", "index.html?condition=" + ${JSON.stringify(encodeURIComponent(condition))} + "#details"); window.dispatchEvent(new PopStateEvent("popstate")); true`);
        }
        await waitFor(`document.getElementById("details")?.hidden === false`, `condition ${condition}`);
        await scan(`condition ${condition}`, language);
      }
      await go(`http://127.0.0.1:${port}/praxis.html`);
      await evaluate(`localStorage.setItem("docutis-language", ${JSON.stringify(language)}); document.getElementById("praxisLanguage").value = ${JSON.stringify(language)}; document.getElementById("praxisLanguage").dispatchEvent(new Event("change")); true`);
      await new Promise(resolve => setTimeout(resolve, 300));
      await scan("praxis directory", language);
      await go(`http://127.0.0.1:${port}/praxis.html?view=handouts`);
      await evaluate(`localStorage.setItem("docutis-language", ${JSON.stringify(language)}); document.getElementById("praxisLanguage").value = ${JSON.stringify(language)}; document.getElementById("praxisLanguage").dispatchEvent(new Event("change")); true`);
      await new Promise(resolve => setTimeout(resolve, 300));
      await scan("praxis handouts", language);
      for (const chapterId of ["1.2", "1.6", "1.43"]) {
        await go(`http://127.0.0.1:${port}/praxis.html?chapter=${chapterId}`);
        await evaluate(`localStorage.setItem("docutis-language", ${JSON.stringify(language)}); document.getElementById("praxisLanguage").value = ${JSON.stringify(language)}; document.getElementById("praxisLanguage").dispatchEvent(new Event("change")); true`);
        await new Promise(resolve => setTimeout(resolve, 400));
        await scan(`praxis chapter ${chapterId}`, language);
      }
      await go(`http://127.0.0.1:${port}/praxis.html?handout=isotretinoin`);
      await evaluate(`localStorage.setItem("docutis-language", ${JSON.stringify(language)}); document.getElementById("praxisLanguage").value = ${JSON.stringify(language)}; document.getElementById("praxisLanguage").dispatchEvent(new Event("change")); true`);
      await new Promise(resolve => setTimeout(resolve, 350));
      await scan("praxis handout isotretinoin", language);
    }
    socket.close();
    assert.deepEqual([...new Set(findings)], []);
  } finally {
    if (chromeSession) await chromeSession.dispose();
    await new Promise(resolve => server.close(resolve));
  }
});
