"use strict";
/* node research-staging/differential-trainer/tests/browser.test.js [--shots]
   Needs a Playwright installation with Chromium that is already on the machine; the module itself has no dependencies. */
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("node:assert/strict");
const { AsyncLocalStorage } = require("async_hooks"), os = require("os");
const { chromium } = require("playwright");
const here = path.resolve(__dirname, ".."), root = path.resolve(here, "../.."), shots = process.argv.includes("--shots");
for (const f of ["data/comparisons.js", "data/cases.js", "i18n/en.js", "i18n/de.js", "i18n/tr.js"]) require(path.join(here, f));
const { DDX_I18N: i18n, DDX_CASES: cases, DDX_COMPARISONS: pairs } = globalThis;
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
  const base = `http://127.0.0.1:${server.address().port}`, browser = await chromium.launch();
  const store = new AsyncLocalStorage(), jobs = [];
  async function open(options = {}, query = "?seed=7") {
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
    await page.goto(base + PAGE + query);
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
  const shot = async (page, name, options = {}) => { if (shots) await page.screenshot({ path: path.join(here, "screenshots", `${name}.jpg`), type: "jpeg", quality: 82, ...options }); };
  const noOverflow = async page => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, "horizontal overflow");
  /* Tests are independent (own browser context each) and run side by side. */
  const run = (name, fn) => jobs.push(async () => { const problems = []; try { await store.run(problems, fn); assert.deepEqual(problems, []); results.push([true, name]); } catch (error) { results.push([false, name, error.message]); } });

  run("every mode runs from first exercise to summary with the expected number of exercises", async () => {
    for (const [mode, n] of [["A", 13], ["B", 13], ["C", 20], ["D", 12]]) {
      const page = await open(); await start(page, mode);
      for (let i = 0; i < n; i += 1) { await ready(page); await answer(page, mode === "B" ? "0" : "U"); assert.equal(await page.locator(".ddx-compare .ddx-block").count(), 10); await page.click("#ddx-next"); }
      await page.waitForSelector(".ddx-summary"); assert.equal(await page.locator("tbody tr").count(), n);
      await page.context().close();
    }
  });
  run("answers map to the right case after randomisation; feedback agrees with the recorded labels", async () => {
    for (const seed of [1, 2, 3, 4]) {
      const page = await open({}, `?seed=${seed}`); await start(page, "A");
      for (let i = 0; i < 13; i += 1) {
        const question = await page.textContent(".ddx-question"), pick = i % 2 ? "A" : "B";
        await answer(page, pick);
        const labels = await recorded(page), outcome = await page.getAttribute(".ddx-verdict", "data-outcome");
        assert.equal(outcome, question.includes(`“${labels[pick]}”`) ? "correct" : "incorrect", question);
        await page.click("#ddx-next");
      }
      await page.context().close();
    }
  });
  run("nothing discloses the diagnosis before the answer (modes A, C, D; all languages)", async () => {
    for (const lang of ["en", "de", "tr"]) for (const mode of ["A", "C", "D"]) {
      const page = await open({}, `?seed=5&lang=${lang}`); await start(page, mode);
      const n = { A: 13, C: 20, D: 12 }[mode];
      for (let i = 0; i < n; i += 1) {
        const before = await page.evaluate(() => document.getElementById("ddx-main").outerHTML);
        assert.doesNotMatch(before, /assets\/media|case-[a-z0-9]+-|ddx-0\d\d|<img|https?:/i);
        const perSide = await page.$$eval(".ddx-viewer", nodes => nodes.map(x => x.outerHTML.replace(/data-side="[AB]"/g, "")));
        for (const html of perSide) for (const name of new Set(Object.values(i18n[lang].dx))) assert.ok(!html.includes(name), `${lang} ${mode} shows ${name}`);
        const labels = await page.$$eval(".ddx-viewer canvas", nodes => nodes.map(x => x.getAttribute("aria-label")));
        assert.equal(labels[0].replace(/ A,/, " X,"), labels[1].replace(/ B,/, " X,"));
        assert.equal(await page.locator("[data-recorded], .ddx-compare, .ddx-evidence").count(), 0);
        await answer(page, "U");
        const shown = await recorded(page), after = await page.$$eval(".ddx-viewer canvas", nodes => nodes.map(x => x.getAttribute("aria-label")));
        assert.ok(after[0].includes(shown.A) && after[1].includes(shown.B));
        await page.click("#ddx-next");
      }
      await page.context().close();
    }
  });
  run("pixels on side A and B belong to the cases named after the answer", async () => {
    const page = await open(); await start(page, "C");
    for (let i = 0; i < 20; i += 1) {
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
      if (i < 19) await page.waitForSelector(".ddx-form");
    }
    await page.context().close();
  });
  run("attribution, licence and verification level are shown after the answer", async () => {
    const page = await open(); await start(page, "C");
    for (let i = 0; i < 20; i += 1) {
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
    await shot(page, "05-mode-d-overcall", { fullPage: true });
    await page.click("#ddx-next"); await page.click("#ddx-repeat"); await ready(page); await answer(page, "U");
    assert.equal(await page.getAttribute(".ddx-verdict", "data-outcome"), "correct"); await page.context().close();
  });
  run("answer and confidence are both required", async () => {
    const page = await open(); await start(page, "A"); await page.click(".ddx-form [type=submit]");
    assert.equal(await page.textContent(".ddx-need"), i18n.en.ui.needBoth); await page.check("[name=ddx-answer][value=A]"); await page.click(".ddx-form [type=submit]");
    assert.equal(await page.locator(".ddx-verdict").count(), 0); assert.equal(await page.evaluate(() => document.activeElement.name), "ddx-confidence"); await page.context().close();
  });
  run("repeat contains only the missed exercises", async () => {
    const page = await open(); await start(page, "B", { level: "1" }); const n = 5;
    for (let i = 0; i < n; i += 1) { await answer(page, i < 2 ? "1" : "0", "high"); await page.click("#ddx-next"); }
    await shot(page, "07-summary");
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
    await tool("A", "enlarge"); assert.equal(await page.textContent("dialog .ddx-level"), "196%"); await page.waitForSelector("dialog .ddx-stage[data-ready=true]"); await shot(page, "06-enlarged");
    await page.click("dialog .ddx-btn-dark >> nth=0"); assert.equal(await page.textContent("dialog h2"), "Case B");
    await page.mouse.move(640, 400); await page.mouse.wheel(0, -200); await page.waitForFunction(() => document.querySelector("dialog .ddx-level").textContent === "115%");
    await page.keyboard.press("Escape"); await page.waitForSelector("dialog", { state: "detached" }); assert.equal(await level("B"), "115%");
    assert.equal(await page.evaluate(() => document.activeElement.dataset.tool), "enlarge"); await tool("A", "reset"); assert.equal(await level("A"), "100%"); await page.context().close();
  });
  run("a whole exercise works with the keyboard only", async () => {
    const page = await open(); await page.focus("[name=ddx-mode][value=A]"); await page.keyboard.press("ArrowDown");
    const tabTo = async selector => { for (let i = 0; i < 40; i += 1) { if (await page.evaluate(s => document.activeElement.matches(s), selector)) return; await page.keyboard.press("Tab"); } throw new Error(`cannot reach ${selector}`); };
    await tabTo("#ddx-start"); await page.keyboard.press("Enter"); await ready(page); assert.ok(await page.evaluate(() => document.activeElement.matches(".ddx-question")));
    await tabTo("[name=ddx-answer]"); await page.keyboard.press("Space"); await tabTo("[name=ddx-confidence]"); await page.keyboard.press("Space"); await tabTo(".ddx-form [type=submit]"); await page.keyboard.press("Enter");
    assert.ok(await page.evaluate(() => document.activeElement.matches(".ddx-verdict h2"))); await tabTo("#ddx-next"); await page.keyboard.press("Enter"); assert.match(await page.textContent(".ddx-progress-row"), /2 of 13/); await page.context().close();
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
    for (const lang of ["en", "de", "tr"]) for (const width of [320, 390]) {
      const page = await open({ viewport: { width, height: 844 }, hasTouch: true, isMobile: true }, `?seed=7&lang=${lang}`); await noOverflow(page);
      for (const mode of ["B", "D"]) {
        await start(page, mode); await noOverflow(page); const visible = side => page.isVisible(`.ddx-viewer[data-side=${side}]`);
        assert.deepEqual([await visible("A"), await visible("B")], [true, false]); await page.click(".ddx-ab [data-side=B]"); assert.deepEqual([await visible("A"), await visible("B")], [false, true]); assert.equal(await page.getAttribute(".ddx-ab [data-side=B]", "aria-pressed"), "true");
        const small = await page.$$eval("main button, main label", nodes => nodes.filter(n => n.offsetParent && n.getBoundingClientRect().height < 44).map(n => n.textContent)); assert.deepEqual(small, []);
        await answer(page, mode === "B" ? "0" : "A"); await noOverflow(page); await page.click(".ddx-link"); await noOverflow(page); await page.click("#ddx-new");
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
    const page = await open(); const check = () => page.evaluate(() => {
      const lum = c => { const f = c.map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }, nums = s => s.match(/[\d.]+/g).map(Number), bad = [];
      for (const node of document.querySelectorAll(".ddx *")) {
        if (![...node.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || !node.getClientRects().length || node.matches(":disabled, option, noscript, [aria-disabled=true]")) continue;
        let at = node, bg; while (at) { const s = getComputedStyle(at); if (s.backgroundImage !== "none") break; bg = nums(s.backgroundColor); if (bg.length < 4 || bg[3] === 1) break; at = at.parentElement; }
        if (!at || getComputedStyle(at).backgroundImage !== "none") continue;
        const a = lum(nums(getComputedStyle(node).color).slice(0, 3)), b = lum(bg.slice(0, 3)), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); if (ratio < 4.5) bad.push(`${node.className || node.tagName} ${ratio.toFixed(2)}`);
      } return [...new Set(bad)]; });
    assert.deepEqual(await check(), []); await start(page, "B"); assert.deepEqual(await check(), []); await answer(page, "1"); assert.deepEqual(await check(), []); await page.click(".ddx-link"); assert.deepEqual(await check(), []); await page.context().close();
  });

  const queue = jobs.slice(), workers = Math.max(1, Math.min(4, os.cpus().length));
  await Promise.all(Array.from({ length: workers }, async () => { while (queue.length) await queue.shift()(); }));
  if (shots) {
    const hi = { deviceScaleFactor: 2 };
    let page = await open(hi); await shot(page, "01-start-desktop"); await start(page, "A", { group: "lm-pak" }); await shot(page, "02-mode-a-question", { fullPage: true }); await answer(page, "U"); await page.context().close();
    page = await open(hi, "?seed=3"); await start(page, "B", { group: "mel-sk" }); await shot(page, "03-mode-b-question", { fullPage: true }); await answer(page, "1", "high"); await shot(page, "04-mode-b-feedback", { fullPage: true }); await page.context().close();
    const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
    page = await open(phone, "?seed=7&lang=tr"); await shot(page, "08-mobile-start-tr"); await start(page, "A", { group: "acral" }); await shot(page, "09-mobile-question-tr", { fullPage: true }); await answer(page, "A"); await shot(page, "10-mobile-feedback-tr", { fullPage: true }); await page.context().close();
    page = await open(hi, "?seed=7&lang=de"); await start(page, "C", { group: "mel-pink-bcc" }); await answer(page, "A"); await shot(page, "11-mode-c-comparison-de", { fullPage: true }); await page.context().close();
  }
  await browser.close(); server.close();
  for (const [ok, name, message] of results) console.log(`${ok ? "ok  " : "FAIL"} ${name}${message ? `\n     ${message}` : ""}`);
  const failed = results.filter(([ok]) => !ok).length;
  console.log(`\n${results.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
