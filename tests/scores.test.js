"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const zlib = require("node:zlib");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const Scores = require("../scores-engine");
const WORDS = require("../scores-words");

function run(k, x, expect, band = "", opt) {
  let y, status = "";
  try {
    const r = Scores.calc(k, x, opt);
    y = r.score;
    status = r.band;
  } catch (e) {
    y = e.message;
  }
  assert.equal(y, expect, `${k} ${JSON.stringify(x)} => ${y}, expected ${expect}`);
  if (band) assert.equal(status, band);
}

test("the original 331 prototype math assertions still hold", () => {
  const rows = [];
  function testRow(k, x, expect, band = "") {
    let y, status = "";
    try { const r = Scores.calc(k, x); y = r.score; status = r.band; } catch (e) { y = e.message; }
    rows.push(y === expect && band === status);
  }
  const cases = {
    PASI: [[100, 4, 4, 4, 100, 4, 4, 4, 100, 4, 4, 4, 100, 4, 4, 4], 72],
    EASI: [[0, 100, 3, 3, 3, 3, 100, 3, 3, 3, 3, 100, 3, 3, 3, 3, 100, 3, 3, 3, 3], 72],
    SALT: [[100, 100, 100, 100], 100], BSA: [[20, 20, 20, 40], 100], IHS4: [[999, 999, 999], 6993, "severe"],
    SCORTEN: [[41, 1, 121, 11, 11, 15, 19], 7], TDS: [[2, 8, 6, 5], 8.9], FTU: [[100, .5, 10, 365], 182500]
  };
  for (const [k, [a, n, b]] of Object.entries(cases)) {
    testRow(k, a, n, b); testRow(k, a.slice(1), "missing");
    for (let i = 0; i < a.length; i++) { for (const [v, e] of [["", "missing"], [-1, "invalid"]]) testRow(k, a.map((x, j) => j === i ? v : x), e); }
    for (const v of ["2e1", "NaN", true, 1.111, Infinity, "0x1", null, 1001]) testRow(k, [v, ...a.slice(1)], v === null ? "missing" : "invalid");
  }
  for (const k of ["PASI", "EASI"]) {
    const h = +(k === "EASI"), a = cases[k][0].map(() => 0); testRow(k, a, 0);
    for (const [pct, result] of [[1, .1], [9, .1], [10, .2], [29, .2], [30, .3], [49, .3], [50, .4], [69, .4], [70, .5], [89, .5], [90, .6], [100, .6], [101, "invalid"], [.5, "invalid"], [0, "region0"]]) {
      const v = a.slice(); v[h] = pct; v[h + 1] = 1; testRow(k, v, result);
    }
    for (let i = 0; i < 4; i++) {
      const v = a.slice(), j = h + i * (4 + h); v[j] = 9; testRow(k, v, "region" + i); v[j + 1] = 1; testRow(k, v, [.1, .2, .3, .4][i]);
      if (h) { v[0] = 1; testRow(k, v, [.2, .2, .3, .3][i]); }
      v[j + 1] = .5; testRow(k, v, "invalid");
    }
  }
  testRow("EASI", [1, 0, 0, 0, 0, 0, 5, 2, 1, 2, 0, 60, 1, 1, 0, 0, 20, 3, 3, 3, 1], 9.4);
  testRow("EASI", [0, 5, 1.5, 0, 0, 0, ...Array(15).fill(0)], .15);
  testRow("PASI", [8, 1, 1, 1, 20, 2, 2, 1, 35, 2, 1, 2, 45, 3, 2, 2], 15.2);
  for (const [x, y] of [[[0, 0, 0, 0], 0], [[100, 0, 0, 0], 40], [[0, 100, 0, 0], 18], [[0, 0, 100, 0], 18], [[0, 0, 0, 100], 24], [[1, 1, 1, 1], 1], [[1.1, 0, 0, 0], "invalid"], [[0, 0, 0, 101], "invalid"]]) testRow("SALT", x, y);
  testRow("SALT", [30, 20, 25, 35], 28.5);
  for (const [x, y] of [[[0, 0, 0, 0], 0], [[1, 0, 0, 0], 1], [[0, 0, 0, 100], 100], [[99.99, .01, 0, 0], 100], [[100, 0, 0, .01], "total"], [["0,25", 1, 0, 0], 1.25], [[.1, .2, .3, .4], 1], [[0, 0, 101, 0], "invalid"]]) testRow("BSA", x, y);
  for (const [x, y, b] of [[[0, 0, 0], 0, "mild"], [[0, 1, 0], 2, "mild"], [[3, 0, 0], 3, "mild"], [[0, 0, 1], 4, "moderate"], [[1, 2, 1], 9, "moderate"], [[2, 2, 1], 10, "moderate"], [[3, 2, 1], 11, "severe"], [[0, 0, 3], 12, "severe"], [[.5, 1, 0], "invalid"], [[1, 1000, 0], "invalid"]]) testRow("IHS4", x, y, b);
  for (const [x, y] of [[[0, 0, 1, 1], 1], [[0, 0, 0, 1], "invalid"], [[0, 0, 1, 0], "invalid"], [[1, 4, 3, 3], 4.7], [[1, 5, 3, 3], 4.8], [[2, 3, 2, 3], 5.4], [[2, 4, 2, 3], 5.5], [[2, 9, 1, 1], "invalid"], [[1, .5, 1, 1], "invalid"], [[0, 0, 7, 1], "invalid"]]) testRow("TDS", x, y);
  for (const [x, y] of [[[0, .4, 1, 1], 0], [[.25, .5, 1, 1], .125], [[2, .5, 1, 1], 1], [[1, .4, 0, 7], "invalid"], [[1, .4, 1, 0], "invalid"], [[1, .45, 1, 1], "invalid"], [[1, .5, 1.5, 1], "invalid"], [[1, .5, 1, 366], "invalid"], [["0,1", .4, 1, 3], .12]]) testRow("FTU", x, y);
  testRow("FTU", [6, .4, 1, 7], 16.8);
  const limits = [40, 0, 120, 10, 10, 14, 20]; testRow("SCORTEN", limits, 0);
  for (const [i, z] of [[0, 1], [1, 1], [2, 1], [3, .01], [4, .01], [5, .01], [6, -.01]]) { const x = limits.slice(); x[i] += z; testRow("SCORTEN", x, 1); x[i] = limits[i] - z; testRow("SCORTEN", x, i === 1 ? "invalid" : 0); }
  assert.equal(rows.length, 331);
  assert.equal(rows.filter(Boolean).length, 331);
});

test("UAS7, mRSS, mSWAT, Pruritus-NRS and BSA Rule of Nines stay within published bounds", () => {
  run("UAS7", Array(14).fill(0), 0, "free");
  run("UAS7", Array(14).fill(3), 42, "severe");
  run("UAS7", [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0], 6, "controlled");
  run("UAS7", [1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], 7, "mild");
  run("UAS7", Array(14).fill(0).map((_, i) => (i < 8 ? 2 : 0)), 16, "moderate");
  run("UAS7", [4, 0, ...Array(12).fill(0)], "invalid");
  run("UAS7", Array(13).fill(0), "missing");
  run("MRSS", Array(17).fill(0), 0, "none");
  run("MRSS", Array(17).fill(3), 51, "endstage");
  run("MRSS", [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0], 14, "mild");
  run("MRSS", Array(17).fill(1).map((n, i) => (i < 15 ? 1 : 0)), 15, "moderate");
  run("MRSS", [4, ...Array(16).fill(0)], "invalid");
  run("NRS", [0], 0, "none");
  run("NRS", [1], 1, "mild");
  run("NRS", [3], 3, "mild");
  run("NRS", [4], 4, "moderate");
  run("NRS", [6], 6, "moderate");
  run("NRS", [7], 7, "severe");
  run("NRS", [10], 10, "severe");
  run("NRS", [11], "invalid");
  run("NRS", [1.5], "invalid");
  run("BSA", Array(8).fill(0), 0, "", { mode: "nines" });
  run("BSA", Array(8).fill(100), 100, "", { mode: "nines" });
  run("BSA", [100, 0, 0, 0, 0, 0, 0, 0], 9, "", { mode: "nines" });
  run("BSA", [0, 0, 0, 0, 0, 0, 0, 100], 1, "", { mode: "nines" });
  run("BSA", [50, 50, 50, 50, 50, 50, 50, 50], 50, "", { mode: "nines" });
  const published = [0.2, 0.2, 0, 0.2, 0, 0, 3.2, 0.7, 0, 0.5, 0.5, 0, 0.2, 0, 0, 0.1, 0, 0, 2.0, 0.7, 0, 0.5, 0.4, 0, 0.8, 0.3, 0.1, 0, 0.1, 0, 1.2, 0, 0, 0.1, 0, 0];
  run("MSWAT", published, 15.2);
  run("MSWAT", Array(36).fill(0), 0);
  run("MSWAT", [7, 0, 0, ...Array(33).fill(0)], 7);
  run("MSWAT", [0, 0, 7, ...Array(33).fill(0)], 28);
  run("MSWAT", [4, 4, 0, ...Array(33).fill(0)], "region0");
  run("MSWAT", Array(36).fill(0).map((_, i) => (i % 3 === 2 ? Scores.MSWAT_MAX[Math.floor(i / 3)] : 0)), 400);
});

test("EN/TR/DE dictionaries share every key and keep the three disclaimers", () => {
  const langs = ["en", "tr", "de"];
  const keys = Object.keys(WORDS.en).sort();
  for (const lang of langs) {
    assert.deepEqual(Object.keys(WORDS[lang]).sort(), keys, lang);
    assert.equal(typeof WORDS[lang].disclaimer, "string");
    assert.ok(WORDS[lang].disclaimer.length > 20);
    for (const key of keys) {
      const value = WORDS[lang][key];
      if (typeof value === "string") assert.ok(value.trim(), `${lang}.${key}`);
      if (Array.isArray(value)) assert.equal(value.length, WORDS.en[key].length, `${lang}.${key}`);
    }
    assert.deepEqual(Object.keys(WORDS[lang].licensedCards).sort(), ["CDLQI", "DLQI", "POEM", "SCORAD", "UCT"]);
  }
  assert.equal(WORDS.en.disclaimer, "Not a medical device — does not replace clinical judgement.");
  assert.equal(WORDS.de.disclaimer, "Kein Medizinprodukt – ersetzt keine ärztliche Beurteilung.");
  assert.equal(WORDS.tr.disclaimer, "Tıbbi cihaz değildir — hekim değerlendirmesinin yerini almaz.");
  const leak = (text, lang) => {
    if (lang !== "de" && /\b(und|oder|nicht|ärztliche|Zurücksetzen)\b/.test(text)) return "de";
    if (lang !== "tr" && /[ğıüşöçİ]/.test(text) && /\b(ve|için|değil)\b/.test(text)) return "tr";
    if (lang !== "en" && /\b(the|and|does not replace)\b/i.test(text) && !/PMID|Clin |Arch |Br J |J Allergy|Dermatology Life/.test(text)) return "en";
    return null;
  };
  for (const lang of langs) {
    for (const [key, value] of Object.entries(WORDS[lang])) {
      if (typeof value === "string") assert.equal(leak(value, lang), null, `${lang}.${key}: ${value}`);
    }
  }
});

test("licensed cards stay informational and never implement scoring", () => {
  const html = read("scores.html") + read("scores-app.js") + read("scores-engine.js") + read("scores-words.js");
  for (const banned of [
    "Over the last week, how itchy",
    "The aim of this questionnaire",
    "How many days has your skin been itchy",
    "A/5 + 7B/2",
    "SCORAD =",
    "UCT score",
    "DLQI score ="
  ]) assert.equal(html.includes(banned), false, banned);
  assert.doesNotMatch(read("scores-engine.js"), /DLQI|CDLQI|SCORAD|POEM|\bUCT\b/);
  for (const lang of ["en", "tr", "de"]) {
    for (const card of Object.values(WORDS[lang].licensedCards)) {
      assert.match(card.href, /^https:\/\//);
      assert.match(card.cite, /PMID \d+/);
      assert.ok(card.desc.length > 40);
    }
  }
  assert.match(WORDS.en.licensedCards.DLQI.href, /cardiff\.ac\.uk/);
  assert.match(WORDS.en.licensedCards.SCORAD.href, /eprovide\.mapi-trust\.org/);
  assert.match(WORDS.en.licensedCards.POEM.href, /nottingham\.ac\.uk/);
  assert.match(WORDS.en.licensedCards.UCT.href, /moxie-gmbh\.de/);
});

test("scores.html stays off the home first-load budget and exposes the required controls", () => {
  const index = read("index.html");
  const html = read("scores.html");
  const app = read("scores-app.js");
  const css = read("scores.css");
  assert.doesNotMatch(index, /scores\.css/);
  assert.match(index, /href="scores\.html"/);
  assert.match(html, /scores-engine\.js/);
  assert.match(html, /scores-app\.js/);
  assert.match(html, /scores-words\.js/);
  assert.match(html, /scores-art\.js/);
  assert.match(html, /scores\.css/);
  assert.doesNotMatch(app, /Copy result|Sonucu kopyala|Ergebnis kopieren|Set as baseline|Başlangıç olarak al|Als Ausgangswert/);
  assert.match(app, /loadExample/);
  assert.match(app, /resetScore/);
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /min-width:\s*44px/);
  const eagerStyles = [...index.replace(/<template[\s\S]*?<\/template>/g, "").matchAll(/<link rel="stylesheet" href="([^"]+)"/g)];
  assert.ok(eagerStyles.length <= 10);
  for (const file of ["scores.html", "scores.css", "scores-engine.js", "scores-app.js", "scores-words.js", "scores-art.js"]) {
    assert.ok(fs.existsSync(path.join(root, file)), file);
    assert.ok(zlib.gzipSync(read(file), { level: 9 }).length > 100, file);
  }
  const sw = read("sw.js");
  assert.match(sw, /scores\.html/);
  assert.match(sw, /scores-engine\.js/);
  assert.match(read("academy.js"), /scores\.html/);
});

test("mobile compact result bar stays slim, observer-driven and trilingual", () => {
  const html = read("scores.html");
  const app = read("scores-app.js");
  const css = read("scores.css");
  assert.match(html, /id="scoreBar"/);
  assert.match(html, /viewport-fit=cover/);
  assert.match(html, /scores\.css\?v=scores-header-20261231/);
  assert.match(html, /scores-app\.js\?v=scores-compact-20261231/);
  assert.match(html, /scores-words\.js\?v=scores-compact-20261231/);
  assert.match(app, /IntersectionObserver/);
  assert.doesNotMatch(app, /addEventListener\(\s*["']scroll["']/);
  assert.match(app, /jumpToScoreCard/);
  assert.match(app, /aria-live="polite"/);
  assert.doesNotMatch(app, /scoreBar[^;]*aria-live/);
  assert.match(css, /@media\(max-width:720px\)/);
  assert.match(css, /header\.site-header\{position:static/);
  assert.match(css, /\.score-card\{position:static/);
  assert.match(css, /\.score-bar\{/);
  assert.match(css, /safe-area-inset-top/);
  assert.match(css, /safe-area-inset-bottom/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /body\.score-bar-on\{padding-bottom:/);
  assert.match(css, /position:fixed;top:auto;bottom:0/);
  assert.match(css, /grid-template-areas:"brand lang theme" "links links links"/);
  assert.match(css, /\.brand svg\{[^}]*flex-shrink:0/);
  assert.match(css, /grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(read("sw.js"), /scores-header-20261231/);
  assert.match(read("sw.js"), /scores\.css\?v=scores-header-20261231/);
  for (const lang of ["en", "tr", "de"]) {
    assert.equal(typeof WORDS[lang].jumpToResult, "string");
    assert.ok(WORDS[lang].jumpToResult.trim());
    assert.match(WORDS[lang].palmsShort, /\{n\}/);
  }
  assert.equal(WORDS.de.jumpToResult, "Vollständige Score-Karte anzeigen");
  assert.equal(WORDS.tr.jumpToResult, "Tam skor kartını göster");
});

test("score modules load in a browser-like window without throwing", () => {
  const context = { window: {}, module: { exports: {} } };
  vm.createContext(context);
  vm.runInContext(read("scores-engine.js"), context);
  vm.runInContext(read("scores-words.js"), context);
  vm.runInContext(read("scores-art.js"), context);
  assert.equal(context.window.Scores.calc("PASI", [8, 1, 1, 1, 20, 2, 2, 1, 35, 2, 1, 2, 45, 3, 2, 2]).score, 15.2);
  assert.equal(context.window.SCORES_WORDS.de.nines, "Neunerregel");
  assert.match(context.window.SCORES_ART.icon("PASI"), /<svg/);
});
