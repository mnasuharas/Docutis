"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), { execFileSync } = require("node:child_process");
const { here, root, load } = require("./helpers");
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const read = f => fs.readFileSync(path.join(here, f), "utf8");
const code = ["src", "data", "i18n"].flatMap(d => walk(path.join(here, d))).concat(path.join(here, "index.html"), path.join(here, "styles.css"));
const text = { en: require("../i18n/en"), tr: require("../i18n/tr"), de: require("../i18n/de") };

test("only this directory differs from the branch point", t => {
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  let base; try { base = git("merge-base", "HEAD", "origin/main"); } catch { return t.skip("origin/main is not available"); }
  const changed = (git("diff", "--name-only", base) + "\n" + git("ls-files", "--others", "--exclude-standard")).split("\n").filter(Boolean);
  assert.deepEqual(changed.filter(f => !f.startsWith("research-staging/learning-engine/")), []);
});
test("no network calls, cookies, telemetry, service worker or remote assets", () => {
  for (const f of code) {
    const s = fs.readFileSync(f, "utf8");
    assert.doesNotMatch(s, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|document\.cookie|serviceWorker|indexedDB|sessionStorage|\bcaches\b|\beval\(|innerHTML/, f);
    assert.doesNotMatch(s, /(?:src|href)="https?:|url\(["']?https?:|@import/, f);
  }
});
test("production storage keys appear only in the read-only import adapter", () => {
  const keys = /docutis-(?:learning-v2|weak-spot-v1|blick-v1|ac-|insitu|study|academy-continuity|language)/;
  assert.deepEqual(code.filter(f => keys.test(fs.readFileSync(f, "utf8"))).map(f => path.basename(f)), ["transfer.js"]);
  assert.doesNotMatch(read("src/transfer.js"), /localStorage|getItem|setItem/);
  assert.deepEqual(code.filter(f => /localStorage/.test(fs.readFileSync(f, "utf8"))).map(f => path.basename(f)), ["app.js"]);
});
test("clinical images are never filtered", () => {
  assert.doesNotMatch(read("styles.css"), /filter\s*:\s*(?!none)/); assert.match(read("styles.css"), /img \{ filter:none !important/);
});
test("Turkish, German and English texts are complete and use the same placeholders", () => {
  const vars = s => (s.match(/\{\w+\}/g) || []).sort().join();
  for (const lang of ["tr", "de"]) {
    assert.deepEqual(Object.keys(text[lang]).sort(), Object.keys(text.en).sort());
    for (const [k, v] of Object.entries(text.en)) { assert.ok(text[lang][k].trim(), k); assert.equal(vars(text[lang][k]), vars(v), lang + " " + k); }
  }
  const used = [...read("src/app.js").matchAll(/\bt\("([a-z0-9_]+)"[),]/g)].map(m => m[1]);
  assert.deepEqual([...new Set(used)].filter(k => !(k in text.en)), []);
  const same = Object.keys(text.en).filter(k => text.en[k] === text.tr[k] && /[a-z]{4}/i.test(text.en[k]));
  assert.deepEqual(same.filter(k => !/^(m_|s_)(focus|blick|atlas)$/.test(k)), [], "untranslated Turkish texts");
});
test("answer groups and categories have names in three languages", () => {
  const { registry, window: w } = load(), taxonomy = require("../data/taxonomy"), labels = require("../data/label-supplement");
  const vm = require("node:vm"), dict = files => { const box = { window: { DOCUTIS_LOCALE: { refresh() {}, extend() {} } }, document: { documentElement: {} } }; vm.createContext(box); for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), box); return box.window; };
  const trw = dict(["case-prose-locale.js", "training-locale.js"]), dew = dict(["german-locale.js", "german-case-locale.js"]);
  const look = { tr: s => trw.DOCUTIS_CASE_PROSE_LOCALE[s] || trw.DOCUTIS_TRAINING_LOCALE[s] || labels.tr[s], de: s => dew.DOCUTIS_GERMAN_CASE_LOCALE[s] || dew.DOCUTIS_GERMAN_LOCALE[s] || labels.de[s] };
  const groups = new Set(registry.lesions.flatMap(id => registry.options(id)));
  for (const lang of ["tr", "de"]) {
    assert.deepEqual([...groups].filter(g => !taxonomy.named(g) && !look[lang](registry.labelOfGroup(g))), [], lang + " group names");
    assert.deepEqual([...registry.cases.values()].map(c => c.record.diagnosisLabel).filter(l => !look[lang](l)), [], lang + " recorded labels");
  }
  assert.deepEqual(registry.patternIds.map(id => registry.patternById.get(id).displayName).filter(n => !look.tr(n)), [], "tr patterns");
  assert.deepEqual([...new Set([...registry.cases.values()].map(c => c.record.category))].filter(c => !taxonomy.familyOf(c)), []);
});
test("no reward mechanics and no competence claims in the interface", () => {
  for (const [lang, d] of Object.entries(text)) {
    const s = Object.values(d).join("\n");
    assert.doesNotMatch(s, /\bstreak|\bXP\b|badge|leaderboard|rozet|Abzeichen|Rangliste|liderlik|congratulations|tebrikler|Glückwunsch|\bFSRS\b/i, lang);
  }
  assert.match(text.en.disclaimer, /not proof of competence/);
});
test("before the answer nothing in the view names the diagnosis", () => {
  const app = read("src/app.js"), question = app.slice(app.indexOf("function questionView"), app.indexOf("const resultText"));
  assert.doesNotMatch(question, /diagnosisLabel|record\.title|\.alt\b|caption|attribution|histopathology/);
  assert.match(app, /disclosed \? groupName\(c\.group\) : t\("img_alt"\)/);
});
test("page scripts exist and load every module", () => {
  const html = read("index.html"), src = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  for (const f of src) assert.ok(fs.existsSync(path.join(here, f)), f);
  for (const f of code.filter(f => f.endsWith(".js"))) assert.ok(src.includes(path.relative(here, f)), f);
  const kb = code.reduce((n, f) => n + require("node:zlib").gzipSync(fs.readFileSync(f)).length, 0) / 1024;
  assert.ok(kb < 100, "own code is " + kb.toFixed(1) + " KB gzipped");
});
