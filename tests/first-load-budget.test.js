"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

// Static guard for the first view of the home page. It reads index.html and the files it names, so it needs no browser.
// The budget is what a phone downloads before the home screen is usable, measured gzipped as GitHub Pages serves it.
// Raising a number here means the home page got slower for everyone on a slow connection: move the new code behind
// DOCUTIS_LOAD_CASES (case-loader.js) or another on-demand loader instead, unless the home screen really needs it.
const root = path.join(__dirname, "..");
const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
const eagerPage = page.replace(/<template[\s\S]*?<\/template>/g, "");
const gzip = file => zlib.gzipSync(fs.readFileSync(path.join(root, file)), { level: 9 }).length;
const bare = value => value.split("?")[0];
const eagerScripts = [...eagerPage.matchAll(/<script src="([^"]+)"/g)].map(match => bare(match[1]));
const eagerStyles = [...eagerPage.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(match => bare(match[1]));
const eagerImages = [...eagerPage.matchAll(/<img src="([^"]+)"/g)].map(match => match[1]).filter(file => fs.existsSync(path.join(root, file)));
const sum = files => files.reduce((total, file) => total + gzip(file), 0);
const caseEntries = [...page.match(/<template id="caseScripts">([\s\S]+?)<\/template>/)[1].matchAll(/<script src="([^"]+)" data-group="(\w+)"><\/script>/g)].map(match => ({ file: bare(match[1]), group: match[2] }));
const KB = 1024;

test("the home page downloads at most 300 KB of HTML, scripts and styles, plus its two photographs, before it is usable", () => {
  const html = zlib.gzipSync(Buffer.from(eagerPage), { level: 9 }).length;
  const code = html + sum(eagerScripts) + sum(eagerStyles);
  assert.ok(code <= 300 * KB, `HTML, scripts and styles weigh ${(code / KB).toFixed(1)} KB gzipped, over 300 KB`);
  assert.ok(sum(eagerImages) <= 45 * KB, `home images weigh ${(sum(eagerImages) / KB).toFixed(1)} KB, over 45 KB`);
  assert.ok(eagerImages.length <= 2, "the home page shows two photographs at most");
});

test("the home page loads at most 30 scripts and 10 stylesheets up front", () => {
  assert.ok(eagerScripts.length <= 30, `${eagerScripts.length} scripts load up front`);
  assert.ok(eagerStyles.length <= 10, `${eagerStyles.length} stylesheets load up front`);
});

test("no single script on the home page is larger than 70 KB gzipped", () => {
  for (const file of eagerScripts) assert.ok(gzip(file) <= 70 * KB, `${file} is ${(gzip(file) / KB).toFixed(1)} KB gzipped`);
});

test("case data, exercises, source studies and the Turkish drafts stay out of the first load", () => {
  const lazy = [
    "case-data.js", "case-batches.js", "review-status-cases.js", "pattern-data.js", "case-app.js", "source-study-data.js", "source-study-app.js", "pattern-exercise.js",
    "training-data.js", "training-engine.js", "training-app.js", "weak-spot.js", "general-practice-app.js", "subtle-clue-data.js", "early-clue-data.js", "subtle-clue-app.js", "balanced-clue-app.js",
    "contrast-lab-media.js", "contrast-lab-data.js", "contrast-pink-data.js", "contrast-lab-app.js", "pink-media.js", "pink-case-data.js", "pink-case-app.js",
    "pattern-context-data.js", "pattern-context-app.js", "mimic-data.js", "mimic-app.js", "pattern-lessons.js", "transfer-practice.js",
    "clinical-locale.js", "differential-locale.js", "profile-locale.js", "remainder-locale.js", "coding-locale.js",
    "training-locale.js", "case-prose-locale.js", "insitu-app.js", "insitu-data.js", "insitu-images.js"
  ];
  for (const file of lazy) assert.ok(!eagerScripts.includes(file), `${file} must load on demand`);
  assert.deepEqual(caseEntries.map(entry => entry.file).filter(file => !lazy.includes(file)), [], "every case script is on the lazy list above");
  assert.ok(eagerScripts.includes("case-loader.js") && eagerScripts.indexOf("case-loader.js") < eagerScripts.indexOf("studio.js"));
});

test("every screen downloads at most 252 KB gzipped, with the groups it builds on", () => {
  const needs = { batches: ["core"], cases: ["batches"], sources: [], patterndata: [], pattern: ["core", "patterndata"], trainkit: ["core"], training: ["trainkit", "patterndata"], practice: ["trainkit", "batches"], cluedata: ["core"], clues: ["cluedata"], contrastdata: ["cluedata"], contrast: ["contrastdata", "pink-assets"], "pink-assets": ["core"], pink: ["pink-assets"], context: ["core"], mimic: ["core", "pink"], lessons: ["contrastdata"] };
  const studio = fs.readFileSync(path.join(root, "studio.js"), "utf8");
  const screens = [...studio.match(/const caseGroups = \{([\s\S]*?)\};/)[1].matchAll(/(\w+Module): \[([^\]]*)\]/g)].map(match => [match[1], match[2].match(/\w+/g)]);
  assert.equal(screens.length, 10);
  for (const [screen, groups] of screens) {
    const wanted = new Set();
    const add = name => { (needs[name] || []).forEach(add); wanted.add(name); };
    groups.forEach(add);
    const bytes = sum(caseEntries.filter(entry => wanted.has(entry.group)).map(entry => entry.file));
    // The 28 diversity cases, stored as compact rows, bring the case screen from about 215 KB to 230 KB,
    // and the 20 inflammatory and infectious cases, with their article sources, bring it to about 242 KB.
    // The 24 early melanoma cases, with source and output hashes per image, bring it to about 250 KB.
    // Keep a small, explicit allowance for the larger registry; the home-page budget is unchanged.
    assert.ok(bytes <= 252 * KB, `${screen} downloads ${(bytes / KB).toFixed(1)} KB gzipped, over 252 KB`);
  }
});

test("the home page touch targets are at least 44px tall", () => {
  const css = fs.readFileSync(path.join(root, "studio.css"), "utf8");
  assert.match(css, /\.brand \{ min-height: 44px; \}/);
  assert.match(css, /\.studio-art figcaption a \{[^}]*min-height: 44px;/);
  assert.match(css, /\.studio-home-bottom a \{[^}]*min-height: 44px;/);
  assert.match(css, /\.studio-study-actions a \{[^}]*min-height: 44px;/);
});

test("the service worker is registered once the page is idle, not during the first load", () => {
  const script = page.match(/<script>if \("serviceWorker" in navigator[\s\S]*?<\/script>/)[0];
  assert.match(script, /addEventListener\("load"/);
  assert.match(script, /requestIdleCallback\(register, \{ timeout: 8000 \}\)/);
  const delay = Number((script.match(/\}, (\d+)\); \}\);<\/script>$/) || [])[1]);
  assert.ok(delay >= 3000, "registration waits at least three seconds after load");
});

test("German start-up text stays small and the case strings load with the case screens", () => {
  assert.ok(gzip("german-locale.js") <= 160 * KB, `german-locale.js is ${(gzip("german-locale.js") / KB).toFixed(1)} KB gzipped, over 160 KB; put case-only strings in german-case-locale.js`);
  assert.ok(!page.includes("german-case-locale.js"), "the case strings must not be named by the page, or every language downloads them");
  const vm = require("node:vm");
  const load = files => {
    const window = { DOCUTIS_LOCALE: { refresh() {} } }, context = vm.createContext({ window });
    files.forEach(file => vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context));
    return window;
  };
  const core = Object.keys(load(["german-locale.js"]).DOCUTIS_GERMAN_LOCALE);
  const inOrder = load(["german-locale.js", "german-case-locale.js"]);
  const reversed = load(["german-case-locale.js", "german-locale.js"]);
  const cases = Object.keys(inOrder.DOCUTIS_GERMAN_CASE_LOCALE);
  assert.deepEqual(cases.filter(key => core.includes(key)), [], "each string has one home");
  assert.equal(Object.keys(inOrder.DOCUTIS_GERMAN_LOCALE).length, core.length + cases.length);
  assert.deepEqual({ ...reversed.DOCUTIS_GERMAN_LOCALE }, { ...inOrder.DOCUTIS_GERMAN_LOCALE }, "download order does not matter");
  for (const started of [false, true]) {
    let refreshed = 0;
    const window = { DOCUTIS_CASE_SCREENS_STARTED: started, DOCUTIS_GERMAN_LOCALE: {}, DOCUTIS_LOCALE: { refresh() { refreshed += 1; } } };
    vm.runInNewContext(fs.readFileSync(path.join(root, "german-case-locale.js"), "utf8"), { window });
    assert.equal(refreshed, started ? 1 : 0, "an idle download leaves the current screen and its title alone");
  }
  // A case-only string that the first screens also use would show in English until the case file arrives.
  const shared = eagerScripts.filter(file => !/locale\.js$/.test(file)).map(file => fs.readFileSync(path.join(root, file), "utf8")).join("\n") + eagerPage;
  assert.deepEqual(cases.filter(key => shared.includes(JSON.stringify(key))), []);
});
