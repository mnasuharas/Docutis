#!/usr/bin/env node
/* Screenshots of every mode in three languages. Needs an installed Playwright. Usage: node scripts/screenshots.js [en|de|tr] */
"use strict";
const path = require("path"), fs = require("fs"), { pathToFileURL } = require("url"), { chromium } = require("playwright");
const here = path.resolve(__dirname, ".."), out = path.join(here, "screenshots"), langs = process.argv[2] ? [process.argv[2]] : ["en", "de", "tr"];
/* mode, group, answer: groups with one pair keep the pictures the same in all languages. */
const PLAN = [["A", "dfsp-df", "A"], ["B", "mel-blue", "1"], ["C", "bcc-scc", "A"], ["D", "bcc-tb", "U"], ["E", "bcc-nevus", null]];
const desktop = { viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2 }, phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
(async () => {
  const browser = await chromium.launch();
  const shot = async (page, name, full = true) => { await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForFunction(() => [...document.querySelectorAll("main .ddx-stage, dialog .ddx-stage")].every(x => x.dataset.ready === "true")); await page.screenshot({ path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 60, fullPage: full }); };
  const open = async (options, lang, extra = "", file = "index.html") => { const page = await (await browser.newContext(options)).newPage(); await page.goto(`${pathToFileURL(path.join(here, file))}?seed=7&lang=${lang}${extra}`); return page; };
  for (const lang of langs) for (const [device, options] of [["desktop", desktop], ["mobile", phone]]) {
    let page = await open(options, lang); await shot(page, `${lang}-${device}-start`); await page.context().close();
    for (const [mode, group, value] of PLAN) {
      page = await open(options, lang, mode === "C" ? "&theme=dark" : ""); await page.check(`[name=ddx-mode][value=${mode}]`); await page.selectOption("#ddx-group", group); await page.click("#ddx-start"); await shot(page, `${lang}-${device}-${mode}-1-question`);
      if (mode === "E") for (;;) { const step = await page.getAttribute(".ddx-form", "data-step"); if (step === "e2" && device === "mobile") await shot(page, `${lang}-${device}-E-2-step`); await page.check("[name=ddx-answer] >> nth=0"); if (step === "e5") await page.check("[name=ddx-confidence][value=medium]"); await page.click(".ddx-form [type=submit]"); if (step === "e6") break; }
      else { await page.check(`[name=ddx-answer][value="${value}"]`); await page.check("[name=ddx-confidence][value=medium]"); await page.click(".ddx-form [type=submit]"); }
      await page.waitForSelector(".ddx-verdict"); await shot(page, `${lang}-${device}-${mode}-3-answer`);
      if (mode === "A" && device === "desktop") { await page.click("main [data-tool=enlarge] >> nth=0"); await page.click("[data-tool=both]"); await shot(page, `${lang}-${device}-enlarged-both`, false); }
      await page.context().close();
    }
    page = await open(options, lang, "", "review.html"); await shot(page, `${lang}-${device}-review-list`, false); await page.click("[data-open=ddx-023]"); if (device === "desktop") await shot(page, `${lang}-${device}-review-pair`); await page.context().close();
  }
  await browser.close();
})();
