"use strict";
/* node research-staging/differential-trainer/tests/browser.test.js [--part=1/3] [--browser=chromium|firefox|webkit]
   Parts can run side by side. Screenshots: scripts/screenshots.js.
   Needs a Playwright installation with Chromium that is already on the machine; the module itself has no dependencies. */
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("node:assert/strict");
const { AsyncLocalStorage } = require("async_hooks"), os = require("os");
const playwright = require("playwright"), flag = name => (process.argv.find(x => x.startsWith(`--${name}=`)) || "").split("=")[1];
const here = path.resolve(__dirname, ".."), root = path.resolve(here, "../.."), engine = flag("browser") || "chromium", [part, parts] = (flag("part") || "1/1").split("/").map(Number);
for (const f of ["data/comparisons.js", "data/cases.js", "data/lesions.js", "i18n/en.js", "i18n/en-2.js", "i18n/de.js", "i18n/de-2.js", "i18n/tr.js", "i18n/tr-2.js", "i18n/review.js", "engine.js"]) require(path.join(here, f));
const { DDX_I18N: i18n, DDX_CASES: cases, DDX_COMPARISONS: pairs, DDX_LESIONS: LES, DDX_ENGINE: E, DDX_REVIEW_I18N: R18 } = globalThis;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  if (file.endsWith(path.sep)) file += "index.html";
  fs.readFile(file, (error, data) => { if (error) res.writeHead(404).end(); else res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(data); });
});
const results = [];
const PAGE = "/research-staging/differential-trainer/";

(async () => {
  await new Promise(done => server.listen(0, "127.0.0.1", done));
  const base = `http://127.0.0.1:${server.address().port}`, browser = await playwright[engine].launch();
  const store = new AsyncLocalStorage(), jobs = [];
  async function open(options = {}, query = "?seed=7", file = "") {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options });
    const problems = store.getStore() || [];
    await context.addInitScript(() => {
      window.touched = [];
      for (const name of ["getItem", "setItem", "removeItem", "clear"]) { const real = Storage.prototype[name]; Storage.prototype[name] = function (...args) { window.touched.push(`storage.${name}`); return real.apply(this, args); }; }
      for (const name of ["open", "deleteDatabase"]) { const real = IDBFactory.prototype[name]; IDBFactory.prototype[name] = function (...args) { window.touched.push(`idb.${name}`); return real.apply(this, args); }; }
    });
    const page = await context.newPage();
    page.on("pageerror", error => problems.push(`pageerror ${error.message}`));
    page.on("console", message => { if (message.type() === "error") problems.push(`console ${message.text()}`); });
    page.on("requestfailed", request => problems.push(`failed ${request.url()}`));
    page.on("request", request => { if (!request.url().startsWith(base)) problems.push(`external ${request.url()}`); });
    await page.goto(base + PAGE + file + query);
    return page;
  }
  const start = async (page, mode, filter = {}) => {
    await page.check(`[name=ddx-mode][value=${mode}]`);
    for (const [id, value] of Object.entries(filter)) await page.selectOption(`#ddx-${id}`, value);
    await page.click("#ddx-start");
    await ready(page);
  };
  const ready = page => page.waitForFunction(() => { const s = [...document.querySelectorAll("main .ddx-stage")]; return s.length === 2 && s.every(x => x.dataset.ready === "true"); });
  const answer = async (page, value, confidence = "medium") => { await page.check(`[name=ddx-answer][value="${value}"]`); await page.check(`[name=ddx-confidence][value=${confidence}]`); await page.click(".ddx-form [type=submit]"); await page.waitForSelector(".ddx-verdict"); };
  const recorded = page => page.$$eval("[data-recorded]", nodes => Object.fromEntries(nodes.map(n => [n.dataset.recorded, n.textContent])));
  const total = page => page.locator(".ddx-progress progress").getAttribute("max").then(Number);
  const pool = mode => pairs.filter(pair => E.inMode(pair, mode)).length;
  /* Mode E: one choice per step. pick(step) returns the value; the default is the first option. */
  const reason = async (page, pick = () => null) => {
    for (;;) {
      const step = await page.getAttribute(".ddx-form", "data-step"), value = pick(step);
      await page.check(value ? `[name=ddx-answer][value="${value}"]` : "[name=ddx-answer] >> nth=0"); if (step === "e5") await page.check("[name=ddx-confidence][value=low]");
      await page.click(".ddx-form [type=submit]"); if (step === "e6") break;
    }
    await page.waitForSelector(".ddx-verdict");
  };
  const complete = (page, mode) => (mode === "E" ? reason(page) : answer(page, mode === "B" ? "0" : "U"));
  const noOverflow = async page => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, "horizontal overflow");
  /* Tests are independent (own browser context each) and run side by side. */
  const run = (name, fn) => jobs.push(Object.assign(async () => { const problems = []; try { await store.run(problems, fn); assert.deepEqual(problems, []); results.push([true, name]); } catch (error) { results.push([false, name, error.message]); } }, { label: name }));

  for (const mode of E.MODES) run(`mode ${mode} runs to the summary; nothing repeats and held-back pairs follow as review`, async () => {
    const page = await open(); await start(page, mode); const n = await total(page), seen = new Set();
    for (let i = 0; i < n; i += 1) {
      await ready(page); assert.equal(await page.locator(".ddx-review").count(), 0); await complete(page, mode);
      for (const id of await page.$$eval(".ddx-source", nodes => nodes.map(x => x.dataset.case))) { const lesion = LES.lesionOf(id); assert.ok(!seen.has(lesion), `${id} repeated`); seen.add(lesion); }
      assert.equal(await page.locator(".ddx-compare .ddx-block").count(), 11); await page.click("#ddx-next");
    }
    await page.waitForSelector(".ddx-summary"); assert.equal(await page.locator("tbody tr").count(), n);
    const held = pool(mode) - n; assert.ok(held > 0); assert.ok((await page.textContent("#ddx-held")).includes(String(held))); await page.click("#ddx-held"); await ready(page);
    assert.equal(await total(page), held); assert.equal(await page.textContent(".ddx-review"), i18n.en.ui.reviewFlag); await complete(page, mode);
    assert.equal(await page.evaluate(() => window.DDX_SESSION_LOG.events.filter(e => e.kind === "attempt" && e.blind).length), 0);
    await page.context().close();
  });
  run("answers map to the right case after randomisation; feedback agrees with the recorded labels", async () => {
    for (const seed of [1, 2, 3]) {
      const page = await open({}, `?seed=${seed}`); await start(page, "A"); const n = await total(page);
      for (let i = 0; i < n; i += 1) {
        const question = await page.textContent(".ddx-question"), pick = i % 2 ? "A" : "B";
        await answer(page, pick);
        const labels = await recorded(page), outcome = await page.getAttribute(".ddx-verdict", "data-outcome");
        assert.equal(outcome, question.includes(`“${labels[pick]}”`) ? "correct" : "incorrect", question);
        await page.click("#ddx-next");
      }
      await page.context().close();
    }
  });
  for (const lang of ["en", "de", "tr"]) run(`nothing discloses the diagnosis before the answer (A, C, D, E; ${lang})`, async () => {
    for (const mode of ["A", "C", "D", "E"]) {
      const page = await open({}, `?seed=5&lang=${lang}`); await start(page, mode);
      const n = await total(page);
      for (let i = 0; i < n; i += 1) {
        const before = await page.evaluate(() => document.getElementById("ddx-main").outerHTML);
        assert.doesNotMatch(before, /assets\/media|case-[a-z0-9]+-|ddx-0\d\d|<img|https?:/i);
        const perSide = await page.$$eval(".ddx-viewer", nodes => nodes.map(x => x.outerHTML.replace(/data-side="[AB]"/g, "")));
        for (const html of perSide) for (const name of new Set(Object.values(i18n[lang].dx))) assert.ok(!html.includes(name), `${lang} ${mode} shows ${name}`);
        const labels = await page.$$eval(".ddx-viewer canvas", nodes => nodes.map(x => x.getAttribute("aria-label")));
        assert.equal(labels[0].replace(/ A,/, " X,"), labels[1].replace(/ B,/, " X,"));
        assert.equal(await page.locator("[data-recorded], .ddx-compare, .ddx-evidence").count(), 0);
        await complete(page, mode);
        const shown = await recorded(page), after = await page.$$eval(".ddx-viewer canvas", nodes => nodes.map(x => x.getAttribute("aria-label")));
        assert.ok(after[0].includes(shown.A) && after[1].includes(shown.B));
        await page.click("#ddx-next");
      }
      await page.context().close();
    }
  });
  run("pixels on side A and B belong to the cases named after the answer", async () => {
    const page = await open(); await start(page, "C"); const n = await total(page);
    for (let i = 0; i < n; i += 1) {
      await ready(page); await answer(page, "U"); await ready(page);
      const same = await page.evaluate(async src => {
        const out = [];
        for (const side of ["A", "B"]) {
          const id = document.querySelectorAll(".ddx-source")[side === "A" ? 0 : 1].dataset.case, canvas = document.querySelector(`.ddx-viewer[data-side=${side}] canvas`), img = new Image();
          img.src = "../../" + src[id]; await img.decode();
          const copy = document.createElement("canvas"); copy.width = canvas.width; copy.height = canvas.height; copy.getContext("2d").drawImage(img, 0, 0, copy.width, copy.height);
          out.push(copy.toDataURL() === canvas.toDataURL());
        }
        return out;
      }, Object.fromEntries(Object.values(cases).map(c => [c.id, c.image.src])));
      assert.deepEqual(same, [true, true]); await page.click("#ddx-next");
      if (i < n - 1) await page.waitForSelector(".ddx-form");
    }
    await page.context().close();
  });
  run("attribution, licence and verification level are shown after the answer", async () => {
    const page = await open(); await start(page, "C"); const n = await total(page);
    for (let i = 0; i < n; i += 1) {
      await answer(page, "A");
      for (const box of await page.$$(".ddx-source")) {
        const record = cases[await box.getAttribute("data-case")], text = await box.textContent(), tier = record.verification.tier;
        assert.ok(text.includes(record.image.attribution) && text.includes(record.image.license) && text.includes(i18n.en.ui[`tier${tier[0].toUpperCase()}${tier.slice(1)}`]), record.id);
      }
      await page.click("#ddx-next");
    }
    await page.context().close();
  });
  run("uncertain pairs: picking a side is flagged, holding back is accepted", async () => {
    const page = await open(); await start(page, "D", { group: "bcc-tb" });
    await answer(page, "A", "high"); assert.equal(await page.getAttribute(".ddx-verdict", "data-outcome"), "overcall");
    const seen = await page.textContent(".ddx-verdict"); assert.notEqual(seen.includes(i18n.en.ui.highWrong), seen.includes(i18n.en.ui.overcallHit));
    await page.click("#ddx-next"); await page.click("#ddx-repeat"); await ready(page); await answer(page, "U");
    assert.equal(await page.getAttribute(".ddx-verdict", "data-outcome"), "correct"); await page.context().close();
  });
  run("answer and confidence are both required", async () => {
    const page = await open(); await start(page, "A"); await page.click(".ddx-form [type=submit]");
    assert.equal(await page.textContent(".ddx-need"), i18n.en.ui.needBoth); await page.check("[name=ddx-answer][value=A]"); await page.click(".ddx-form [type=submit]");
    assert.equal(await page.locator(".ddx-verdict").count(), 0); assert.equal(await page.evaluate(() => document.activeElement.name), "ddx-confidence"); await page.context().close();
  });
  run("repeat contains only the missed exercises", async () => {
    const page = await open(); await start(page, "B", { level: "1" }); const n = await total(page);
    for (let i = 0; i < n; i += 1) { await answer(page, i < 2 ? "1" : "0", "high"); await page.click("#ddx-next"); }
    assert.match(await page.textContent("#ddx-repeat"), /2/); await page.click("#ddx-repeat"); assert.match(await page.textContent(".ddx-progress-row"), /1 of 2/); await page.context().close();
  });
  run("viewers zoom, pan and reset independently; zoom state survives enlarging", async () => {
    const page = await open(); await start(page, "A");
    const level = side => page.textContent(`main .ddx-viewer[data-side=${side}] .ddx-level`), tool = (side, name) => page.click(`main .ddx-viewer[data-side=${side}] [data-tool=${name}]`);
    await tool("A", "in"); await tool("A", "in"); assert.equal(await level("A"), "196%"); assert.equal(await level("B"), "100%");
    const canvas = page.locator("main .ddx-viewer[data-side=A] canvas"), style = () => canvas.evaluate(n => n.style.transform), before = await style();
    const box = await page.locator("main .ddx-viewer[data-side=A] .ddx-stage").boundingBox();
    await page.mouse.move(box.x + 200, box.y + 150); await page.mouse.down(); await page.mouse.move(box.x + 260, box.y + 190, { steps: 4 }); await page.mouse.up(); assert.notEqual(await style(), before);
    await page.focus("main .ddx-viewer[data-side=B] .ddx-stage"); await page.keyboard.press("+"); await page.keyboard.press("ArrowLeft"); assert.equal(await level("B"), "140%"); await page.keyboard.press("0"); assert.equal(await level("B"), "100%");
    await tool("A", "enlarge"); assert.equal(await page.textContent("dialog .ddx-level"), "196%"); await page.waitForSelector("dialog .ddx-stage[data-ready=true]");
    await page.click("dialog [data-tool=swap]"); assert.equal(await page.textContent("dialog h2"), "Case B");
    await page.mouse.move(640, 400); await page.mouse.wheel(0, -200); await page.waitForFunction(() => document.querySelector("dialog .ddx-level").textContent === "115%");
    await page.keyboard.press("Escape"); await page.waitForSelector("dialog", { state: "detached" }); assert.equal(await level("B"), "115%");
    assert.equal(await page.evaluate(() => document.activeElement.dataset.tool), "enlarge"); await tool("A", "reset"); assert.equal(await level("A"), "100%"); await page.context().close();
  });
  run("a whole exercise works with the keyboard only", async () => {
    const page = await open(); await page.focus("[name=ddx-mode][value=A]"); await page.keyboard.press("ArrowDown");
    const tabTo = async selector => { for (let i = 0; i < 40; i += 1) { if (await page.evaluate(s => document.activeElement.matches(s), selector)) return; await page.keyboard.press("Tab"); } throw new Error(`cannot reach ${selector}`); };
    await tabTo("#ddx-start"); await page.keyboard.press("Enter"); await ready(page); assert.ok(await page.evaluate(() => document.activeElement.matches(".ddx-question")));
    await tabTo("[name=ddx-answer]"); await page.keyboard.press("Space"); await tabTo("[name=ddx-confidence]"); await page.keyboard.press("Space"); await tabTo(".ddx-form [type=submit]"); await page.keyboard.press("Enter");
    assert.ok(await page.evaluate(() => document.activeElement.matches(".ddx-verdict h2"))); await tabTo("#ddx-next"); await page.keyboard.press("Enter"); assert.match(await page.textContent(".ddx-progress-row"), /2 of \d+/); await page.context().close();
  });
  run("language can change mid-exercise without losing the answer or the sides", async () => {
    const page = await open(); await start(page, "A"); await page.check("[name=ddx-answer][value=B]"); await page.check("[name=ddx-confidence][value=high]");
    const pixels = () => page.$$eval("main canvas", nodes => nodes.map(n => n.toDataURL().length)), before = await pixels();
    for (const lang of ["de", "tr"]) {
      await page.selectOption("#ddx-lang", lang); await ready(page); assert.equal(await page.getAttribute("html", "lang"), lang); assert.deepEqual(await pixels(), before);
      assert.ok(await page.isChecked("[name=ddx-answer][value=B]")); assert.ok(await page.isChecked("[name=ddx-confidence][value=high]"));
      assert.ok((await page.textContent(".ddx-draft")).includes("DRAFT — CLINICIAN REVIEW REQUIRED") && (await page.textContent(".ddx-draft")).includes(i18n[lang].ui.translation));
    }
    await page.context().close();
  });
  run("filters, empty result, end session and new session navigation", async () => {
    const page = await open(); await page.check("[name=ddx-mode][value=A]"); await page.selectOption("#ddx-group", "bcc-tb"); assert.ok(await page.isDisabled("#ddx-start")); assert.equal(await page.textContent(".ddx-count"), i18n.en.ui.none);
    await page.selectOption("#ddx-group", ""); await page.click("#ddx-start"); await page.click(".ddx-link"); await page.waitForSelector("#ddx-start");
    await page.click("#ddx-start"); await ready(page); await answer(page, "A"); await page.click(".ddx-link"); await page.waitForSelector(".ddx-summary"); await page.click("#ddx-new"); await page.waitForSelector("#ddx-start"); await page.context().close();
  });
  run("mobile layout: one image at a time with A/B switch, no overflow, touch targets", async () => {
    for (const lang of ["en", "de", "tr"]) for (const width of [320, 375, 390, 430]) {
      const page = await open({ viewport: { width, height: 844 }, hasTouch: true, isMobile: true }, `?seed=7&lang=${lang}`); await noOverflow(page);
      for (const mode of ["B", "D", "E"]) {
        await start(page, mode); await noOverflow(page); const visible = side => page.isVisible(`.ddx-viewer[data-side=${side}]`);
        assert.deepEqual([await visible("A"), await visible("B")], [true, false]); await page.click(".ddx-ab [data-side=B]"); assert.deepEqual([await visible("A"), await visible("B")], [false, true]); assert.equal(await page.getAttribute(".ddx-ab [data-side=B]", "aria-pressed"), "true");
        const small = await page.$$eval("main button, main label", nodes => nodes.filter(n => n.offsetParent && n.getBoundingClientRect().height < 44).map(n => n.textContent)); assert.deepEqual(small, []);
        if (mode === "E") await reason(page); else await answer(page, mode === "B" ? "0" : "A"); await noOverflow(page); await page.click(".ddx-link"); await noOverflow(page); await page.click("#ddx-new");
      }
      await page.context().close();
    }
  });
  run("no storage, database, cookie, cache or service worker is used", async () => {
    const page = await open(); await start(page, "A"); await answer(page, "A"); await page.click("#ddx-next");
    assert.deepEqual(await page.evaluate(async () => ({ touched: window.touched, local: localStorage.length, session: sessionStorage.length, cookie: document.cookie, caches: (await caches.keys()).length, workers: (await navigator.serviceWorker.getRegistrations()).length, dbs: (await indexedDB.databases()).length })).then(x => { delete x.session; delete x.local; return x; }), { touched: [], cookie: "", caches: 0, workers: 0, dbs: 0 });
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]); await page.context().close();
  });
  run("a missing image shows an error instead of an empty frame", async () => {
    const context = await browser.newContext(), page = await context.newPage(); await page.route("**/assets/media/**", route => route.abort());
    await page.goto(base + PAGE); await page.click("#ddx-start"); await page.waitForSelector(".ddx-stage-error"); assert.equal(await page.locator(".ddx-stage-error").count(), 2); await context.close();
  });
  run("the module also runs from file://", async () => {
    const context = await browser.newContext(), page = await context.newPage(); await page.goto(`file://${here}/index.html?seed=7`); await page.click("#ddx-start"); await ready(page); await answer(page, "A"); assert.equal(await page.locator(".ddx-compare").count(), 1); await context.close();
  });
  run("text contrast is at least 4.5:1 on solid backgrounds", async () => {
    for (const theme of ["light", "dark"]) { const page = await open({}, `?seed=7&theme=${theme}`); const check = () => page.evaluate(() => {
      const lum = c => { const f = c.map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }, nums = s => s.match(/[\d.]+/g).map(Number), bad = [];
      for (const node of document.querySelectorAll(".ddx *")) {
        if (![...node.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || !node.getClientRects().length || node.matches(":disabled, option, noscript, [aria-disabled=true]")) continue;
        let at = node, bg; while (at) { const s = getComputedStyle(at); if (s.backgroundImage !== "none") break; bg = nums(s.backgroundColor); if (bg.length < 4 || bg[3] === 1) break; at = at.parentElement; }
        if (!at || getComputedStyle(at).backgroundImage !== "none") continue;
        const a = lum(nums(getComputedStyle(node).color).slice(0, 3)), b = lum(bg.slice(0, 3)), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); if (ratio < 4.5) bad.push(`${node.className || node.tagName} ${ratio.toFixed(2)}`);
      } return [...new Set(bad)]; });
    assert.deepEqual(await check(), []); await start(page, "B"); assert.deepEqual(await check(), []); await answer(page, "1"); assert.deepEqual(await check(), []); await page.click(".ddx-link"); assert.deepEqual(await check(), []); await page.click("#ddx-new"); await start(page, "E"); assert.deepEqual(await check(), []); await reason(page); assert.deepEqual(await check(), []); await page.context().close(); }
  });

  run("mode E: steps, model answers and events; no feedback before the end", async () => {
    const page = await open(); await start(page, "E", { group: "dfsp-df" }); const steps = [];
    await page.click(".ddx-form [type=submit]"); assert.equal(await page.textContent(".ddx-need"), i18n.en.ui.needBoth);
    await reason(page, step => { steps.push(step); return null; });
    assert.deepEqual(steps, ["e1", "e2", "e3", "e4", "e5", "e6"]); assert.equal(await page.locator(".ddx-steps li").count(), 6); assert.equal(await page.locator(".ddx-weighs").count(), 1); assert.equal(await page.getAttribute(".ddx-verdict", "data-outcome"), "impression");
    const log = await page.evaluate(() => window.DDX_SESSION_LOG); assert.equal(log.events.filter(e => e.kind === "attempt").length, 0); assert.equal(log.records.filter(r => r.type === "first_impression").length, 1); assert.equal(log.events.filter(e => e.kind === "reveal").length, 2); await page.context().close();
  });
  run("mode E on an uncertain pair skips the weighing step and accepts holding back", async () => {
    const page = await open(); await start(page, "E", { group: "bcc-tb" }); const steps = []; await reason(page, step => { steps.push(step); return step === "e5" ? "U" : null; }); assert.ok(!steps.includes("e4"));
    assert.equal(await page.evaluate(() => window.DDX_SESSION_LOG.records.find(r => r.type === "diagnostic_uncertainty").response), "appropriate"); await page.context().close();
  });
  run("pairs without histopathology are marked as unscored", async () => {
    const page = await open(); await page.check("[name=ddx-mode][value=C]"); await page.selectOption("#ddx-group", pairs.find(p => p.id === "ddx-017").group); await page.click("#ddx-start"); let found = false;
    for (let i = 0, n = await total(page); i < n; i += 1) { await answer(page, "U"); if ((await page.textContent("main")).includes("ddx-017")) { found = true; assert.ok((await page.textContent(".ddx-verdict")).includes(i18n.en.ui.unscoredNote)); } if (i < n - 1) await page.click("#ddx-next"); }
    assert.ok(found); await page.context().close();
  });
  run("a lesion revealed in one mode is review in the next mode", async () => {
    const page = await open(); await start(page, "A", { group: "dfsp-df" }); await answer(page, "A"); await page.click(".ddx-link"); await page.click("#ddx-new"); await start(page, "E", { group: "dfsp-df" }); assert.equal(await page.locator(".ddx-review").count(), 1); await page.context().close();
  });
  run("the hint shows shared findings only and is recorded once", async () => {
    const page = await open(); await start(page, "A", { group: "dfsp-df" }); await page.click("#ddx-hint"); const pair = pairs.find(p => p.group === "dfsp-df");
    assert.deepEqual(await page.$$eval(".ddx-hint li", x => x.map(y => y.textContent)), i18n.en.pairs[pair.id].shared); await answer(page, "A"); assert.equal(await page.evaluate(() => window.DDX_SESSION_LOG.events.filter(e => e.kind === "hint").length), 2);
    assert.ok(await page.evaluate(() => window.DDX_SESSION_LOG.events.filter(e => e.kind === "attempt").every(e => e.reasons.includes("hint")))); await page.context().close();
  });
  run("synchronised zoom moves both images, is optional, and works in the double view", async () => {
    const page = await open(); await start(page, "A"); const levels = where => page.$$eval(`${where} .ddx-level`, x => x.map(y => y.textContent)); await page.check("main [data-sync]"); await page.click("main .ddx-viewer[data-side=B] [data-tool=in]"); assert.deepEqual(await levels("main"), ["140%", "140%"]);
    await page.click("main [data-tool=enlarge] >> nth=0"); await page.click("dialog [data-tool=both]"); assert.equal(await page.locator("dialog canvas").count(), 2); await page.click("dialog [data-tool=in] >> nth=0"); assert.deepEqual(await levels("dialog"), ["196%", "196%"]);
    await page.uncheck("dialog [data-sync]"); await page.click("dialog [data-tool=out] >> nth=1"); assert.deepEqual(await levels("dialog"), ["196%", "140%"]); await page.keyboard.press("Escape"); await page.waitForSelector("dialog", { state: "detached" }); assert.deepEqual(await levels("main"), ["196%", "140%"]); assert.equal(await page.isChecked("main [data-sync]"), false); await page.context().close();
  });
  run("language can change inside mode E without losing the step or the picks", async () => {
    const page = await open(); await start(page, "E", { group: "dfsp-df" }); await page.check("[name=ddx-answer][value=B]"); await page.click("[type=submit]"); await page.selectOption("#ddx-lang", "tr"); assert.equal(await page.getAttribute(".ddx-form", "data-step"), "e2");
    await page.selectOption("#ddx-lang", "de"); await reason(page); assert.ok((await page.textContent(".ddx-steps li dd")).includes(i18n.de.ui.optB)); await page.context().close();
  });
  run("tablet and wide screens have no overflow; images grow with the screen", async () => {
    const widths = []; for (const width of [768, 1024, 1920]) { const page = await open({ viewport: { width, height: 1000 } }, "?seed=7&lang=de"); await noOverflow(page); await start(page, "E"); await noOverflow(page); widths.push((await page.locator("main .ddx-stage").first().boundingBox()).width); await reason(page); await noOverflow(page); await page.context().close(); } assert.ok(widths[0] > 330 && widths[2] > 600, widths.join());
  });

  /* ---------- v0.2.1: load, interruption, memory ---------- */
  run("slow connection: no answer before both images are there, then everything continues", async () => {
    const page = await open(); let release; const gate = new Promise(done => { release = done; });
    await page.route("**/assets/media/**", async route => { await gate; await route.continue(); });
    await page.check("[name=ddx-mode][value=A]"); await page.click("#ddx-start"); await page.check("[name=ddx-answer][value=A]"); await page.check("[name=ddx-confidence][value=high]"); await page.click(".ddx-form [type=submit]");
    assert.equal(await page.textContent(".ddx-need"), i18n.en.ui.needImages); assert.equal(await page.locator(".ddx-verdict").count(), 0);
    release(); await ready(page); await page.click(".ddx-form [type=submit]"); await page.waitForSelector(".ddx-verdict");
    assert.equal(await page.evaluate(() => window.DDX_SESSION_LOG.events.filter(e => e.kind === "attempt").length), 2); await page.context().close();
  });
  run("unstable connection: a failed image is requested again", async () => {
    const page = await open(); let dropped = 0; const own = store.getStore();
    await page.route("**/assets/media/**", route => { if (dropped < 2) { dropped += 1; return route.abort(); } return route.continue(); });
    await start(page, "A"); assert.equal(dropped, 2); own.length = 0; /* the two aborted requests are the point of this test */ await page.context().close();
  });
  run("an answer without both images is never reported as an attempt", async () => {
    const page = await open(), own = store.getStore(); await page.route("**/assets/media/**", route => route.abort());
    await page.check("[name=ddx-mode][value=A]"); await page.click("#ddx-start"); await page.waitForFunction(() => document.querySelectorAll("main .ddx-stage[data-ready=error]").length === 2);
    await answer(page, "A"); assert.equal(await page.evaluate(() => window.DDX_SESSION_LOG.events.filter(e => e.kind === "attempt" || e.kind === "image").length), 0); own.length = 0; await page.context().close();
  });
  run("interrupted session: reload and going back start clean; records of other modules stay untouched", async () => {
    const page = await open(); await page.evaluate(() => { localStorage.setItem("docutis-learning-v2", "own data"); localStorage.setItem("docutis-notes", "x"); window.touched = []; });
    await start(page, "E"); await page.check("[name=ddx-answer] >> nth=0"); await page.click(".ddx-form [type=submit]"); await page.reload(); await page.waitForSelector("#ddx-start"); assert.equal(await page.locator(".ddx-form").count(), 0);
    await start(page, "A"); await answer(page, "A"); await page.goto("about:blank"); await page.goBack(); await page.waitForSelector("#ddx-start, .ddx-verdict");
    assert.deepEqual(await page.evaluate(() => { const keys = Object.keys(localStorage).sort(); return [keys, keys.map(k => localStorage.getItem(k))]; }), [["docutis-learning-v2", "docutis-notes"], ["own data", "x"]]); await page.context().close();
  });
  if (engine === "chromium") run("memory stays level over all 48 comparisons", async () => {
    const page = await open({ viewport: { width: 390, height: 844 } }, "?seed=4"), cdp = await page.context().newCDPSession(page); await cdp.send("Performance.enable"); const heap = async () => { await cdp.send("HeapProfiler.collectGarbage"); return (await cdp.send("Performance.getMetrics")).metrics.find(m => m.name === "JSHeapUsedSize").value / 1e6; };
    const sizes = []; await start(page, "C"); let done = 0;
    for (let round = 0; round < 6 && done < 48; round += 1) { const n = await total(page); for (let i = 0; i < n; i += 1) { await ready(page); if (done % 12 === 0) sizes.push(await heap()); await answer(page, "U"); const area = await page.evaluate(() => [...document.querySelectorAll("canvas")].reduce((sum, c) => sum + c.width * c.height, 0) * 4 / 1e6); assert.ok(area < 40, `${area} MB of pixels`); await page.click("#ddx-next"); done += 1; } if (done < 48) { await page.click("#ddx-held"); await ready(page); } }
    assert.equal(done, 48); sizes.push(await heap()); assert.ok(Math.max(...sizes) - sizes[0] < 8, sizes.map(x => x.toFixed(1)).join(" ")); results.push([true, `memory: JS heap ${sizes.map(x => x.toFixed(1)).join(" > ")} MB`]); await page.context().close();
  });

  /* ---------- Review dashboard ---------- */
  const board = (options, query = "?lang=en") => open(options, query, "review.html"), quiet = page => page.evaluate(() => window.touched.filter(x => x !== "storage.getItem"));
  for (const lang of ["en", "de", "tr"]) run(`dashboard shows all pairs completely (${lang})`, async () => {
    const page = await board({}, `?lang=${lang}`); assert.equal(await page.locator("[data-open]").count(), pairs.length);
    await page.click("[data-open=ddx-001]");
    for (const pair of pairs) {
      assert.ok((await page.textContent("h1")).startsWith(pair.id)); assert.deepEqual(await page.$$eval("[data-case]", x => x.map(y => y.dataset.case)), [pair.target, pair.other]);
      const text = await page.textContent("main"); for (const id of [pair.target, pair.other]) for (const part of [cases[id].sourceLabel, cases[id].image.attribution, ...cases[id].observations]) assert.ok(text.includes(part), `${pair.id} ${part}`);
      assert.ok(!/undefined|\[object/.test(text)); assert.equal(await page.locator("tr[data-mode]").count(), 5); assert.equal(await page.locator(".ddr-section details[lang]").count(), 3); await page.click("#r-next");
    }
    await page.context().close();
  });
  run("dashboard: approval needs a real click, a name and the declaration; one approval is enough", async () => {
    const page = await board(); await page.click("[data-open=ddx-030]"); const need = () => page.textContent(".ddx-need");
    await page.click("[data-verdict=approved]"); assert.equal(await need(), R18.en.needName); await page.fill("#r-reviewer", "Synthetic Reviewer"); await page.click("[data-verdict=approved]"); assert.equal(await need(), R18.en.needAttest); await page.check("#r-attest");
    await page.check("[data-flag] >> nth=0"); await page.click("[data-verdict=approved]"); assert.equal(await need(), R18.en.needUnflag); await page.uncheck("[data-flag] >> nth=0");
    const refused = await page.evaluate(() => new Promise(done => { window.addEventListener("error", event => { event.preventDefault(); done(event.message); }, { once: true }); document.querySelector("[data-verdict=approved]").click(); setTimeout(() => done(""), 300); })); assert.match(refused, /direct action/); assert.equal(await page.locator(".ddr-history li").count(), 0);
    store.getStore().length = 0; await page.click("[data-verdict=approved]"); assert.equal(await page.locator(".ddr-history li").count(), 1);
    await page.selectOption("#r-scope", "tr"); await page.check("#r-attest"); await page.click("[data-verdict=changes_requested]"); assert.equal(await page.locator(".ddr-history li").count(), 2); await page.click("#r-back");
    assert.deepEqual(await page.$$eval("tbody tr", rows => [...rows.find(r => r.querySelector("[data-open=ddx-030]")).querySelectorAll(".ddr-badge")].map(x => x.dataset.state)), ["approved", "open", "changes_requested"]); assert.deepEqual(await quiet(page), []); await page.context().close();
  });
  run("dashboard: export, import and optional storage under its own key", async () => {
    const page = await board(); await page.click("[data-open=ddx-030]"); await page.fill("#r-reviewer", "Synthetic Reviewer"); await page.fill("#r-note", "private"); await page.check("[data-flag] >> nth=0"); await page.click("[data-verdict=changes_requested]"); await page.click("#r-back");
    const [download] = await Promise.all([page.waitForEvent("download"), page.click("#r-export")]), file = JSON.parse(fs.readFileSync(await download.path(), "utf8")); assert.equal(file.history[0].note, "private"); assert.equal(file.history[0].flags.length, 1); assert.match(download.suggestedFilename(), /private/);
    await page.check("#r-keep"); assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), ["docutis-ddx-trainer-review-v1"]); await page.reload(); assert.equal(await page.locator("[data-state=changes_requested]").count(), 1); await page.uncheck("#r-keep"); assert.equal(await page.evaluate(() => localStorage.length), 0); await page.reload(); assert.equal(await page.locator("[data-state=changes_requested]").count(), 0);
    const old = structuredClone(file); old.history[0].version = `sha256-v1:${"0".repeat(64)}`; old.history[0].id = "r-old"; const upload = data => page.setInputFiles("#r-file", { name: "x.json", mimeType: "application/json", buffer: Buffer.from(typeof data === "string" ? data : JSON.stringify(data)) });
    await upload(old); await page.waitForSelector("[data-state=outdated]"); await upload("no json"); await page.waitForFunction(text => document.querySelector(".ddr-message").textContent === text, R18.en.badFile); await page.context().close();
  });
  run("dashboard: saved decisions survive reload, a second tab, damaged data and new content", async () => {
    const KEY = "docutis-ddx-trainer-review-v1", page = await board(), decide = async (tab, id) => { await tab.click(`[data-open=${id}]`); await tab.fill("#r-reviewer", "Test"); await tab.click("[data-verdict=changes_requested]"); await tab.click("#r-back"); };
    await page.evaluate(() => localStorage.setItem("docutis-learning-v2", "own data")); await page.click("#r-keep"); const second = await page.context().newPage(); await second.goto(page.url());
    await decide(page, "ddx-001"); await decide(second, "ddx-002"); await page.reload(); const saved = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)).history.map(x => x.pairId), KEY); assert.deepEqual(await saved(), ["ddx-001", "ddx-002"]);
    await page.evaluate(k => { const f = JSON.parse(localStorage.getItem(k)); f.history[0].version = `sha256-v1:${"0".repeat(64)}`; localStorage.setItem(k, JSON.stringify(f)); }, KEY); await page.reload(); await page.waitForSelector("[data-state=outdated]"); assert.deepEqual(await saved(), ["ddx-001", "ddx-002"]);
    await page.evaluate(k => localStorage.setItem(k, "{broken"), KEY); await page.reload(); await decide(page, "ddx-003"); assert.deepEqual(await page.evaluate(k => localStorage.getItem(`${k}-damaged`), KEY), "{broken"); assert.deepEqual(await saved(), ["ddx-003"]);
    await page.click("#r-keep"); assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), ["docutis-learning-v2"]); await page.context().close();
  });
  run("dashboard: narrow screens and language switch", async () => {
    for (const width of [320, 390, 768]) { const page = await board({ viewport: { width, height: 844 } }, "?lang=de"); await noOverflow(page); await page.click("[data-open=ddx-012]"); await noOverflow(page); await page.fill("#r-note", "x"); await page.selectOption("#r-lang", "tr"); assert.equal(await page.inputValue("#r-note"), "x"); assert.ok((await page.textContent("main")).includes(R18.tr.claims)); await noOverflow(page); await page.context().close(); }
  });

  const only = flag("only"), queue = jobs.filter((job, i) => (only ? job.label.includes(only) : i % parts === part - 1)), workers = Math.max(1, Math.min(2, os.cpus().length));
  await Promise.all(Array.from({ length: workers }, async () => { while (queue.length) await queue.shift()(); }));
  await browser.close(); server.close();
  for (const [ok, name, message] of results) console.log(`${ok ? "ok  " : "FAIL"} ${name}${message ? `\n     ${message}` : ""}`);
  const failed = results.filter(([ok]) => !ok).length;
  console.log(`\n${results.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
