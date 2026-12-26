"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const engine = require("../training-engine.js");
const practice = require("../general-practice-app.js");

const root = path.join(__dirname, "..");
function load(files, name) {
  const context = { window: {} };
  for (const file of [].concat(files)) vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  return context.window[name];
}

function build() {
  return engine.createContext(load(["case-data.js", "case-batches.js"], "DOCUTIS_CASES"), load("data.js", "DOCUTIS_DATA"), load("pattern-data.js", "DOCUTIS_PATTERNS"), load("training-data.js", "DOCUTIS_TRAINING_DATA"));
}

test("general practice selects only context-only cases and keeps Goal 20 counts unchanged", () => {
  const context = build();
  const rows = [...context.eligibility.values()];
  assert.equal(rows.filter(row => row.status === "core_training").length, 63);
  assert.equal(rows.filter(row => row.status === "context_only").length, 160);
  assert.equal(rows.filter(row => row.status === "excluded").length, 0);
  const all = practice.selectCases(engine, context, "all");
  // case-d20261224-12 stays context-only but is not scored: its source names no specific diagnosis.
  assert.equal(all.length, 159);
  assert.equal(all.some(item => item.id === "case-d20261224-12"), false);
  assert.ok(all.every(item => context.eligibility.get(item.id).status === "context_only"));
  assert.ok(all.some(item => item.id.startsWith("case-i20261224-")));
});

test("theme filters keep inflammatory, infectious and tumour-mimic context cases apart", () => {
  const context = build();
  const inflammatory = practice.selectCases(engine, context, "inflammatory");
  const infectious = practice.selectCases(engine, context, "infectious");
  const mimics = practice.selectCases(engine, context, "mimics");
  assert.ok(inflammatory.some(item => item.id === "case-i20261224-02"));
  assert.ok(infectious.some(item => item.id === "case-i20261224-01"));
  assert.equal([...inflammatory, ...infectious].filter(item => item.id.startsWith("case-e20261225-")).length, 16, "every new case except the venous ulcer has a theme");
  assert.ok(mimics.length >= 2);
  assert.ok(inflammatory.every(item => practice.matchesTheme(item, "inflammatory")));
  assert.ok(infectious.every(item => practice.matchesTheme(item, "infectious")));
  assert.equal(inflammatory.some(item => infectious.includes(item)), false);
  for (const item of [...inflammatory, ...infectious, ...mimics]) {
    assert.equal(context.eligibility.get(item.id).status, "context_only", item.id);
  }
});

test("practice options always include the stored diagnosis and UI strings exist in EN, TR and DE", () => {
  const context = build();
  const sample = practice.selectCases(engine, context, "infectious")[0];
  const options = practice.optionsFor(sample);
  assert.ok(options.includes(sample.diagnosisLabel));
  assert.ok(options.length >= 2);
  const infectious = practice.selectCases(engine, context, "infectious");
  const firstIsCorrect = infectious.filter(item => practice.displayOptions(item)[0] === item.diagnosisLabel).length;
  assert.ok(firstIsCorrect < infectious.length, "shuffled options must not always put the stored diagnosis first");
  assert.deepEqual(practice.displayOptions(sample), practice.displayOptions(sample));
  for (const lang of ["en", "tr", "de"]) {
    for (const key of ["title", "disclaimer", "privacy", "weak", "reset", "question"]) {
      assert.ok(practice.COPY[lang][key], lang + " " + key);
    }
  }
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /id="generalPracticeModule"/);
  assert.match(html, /general-practice-app\.js/);
  assert.doesNotMatch(html.replace(/<template[\s\S]*?<\/template>/g, ""), /general-practice-app\.js|weak-spot\.js/);
});

test("weak-spot pairs, categories and patient context localize cleanly in EN, TR and DE", () => {
  const enDoc = { documentElement: { lang: "en" } };
  const trDoc = { documentElement: { lang: "tr" } };
  const deDoc = { documentElement: { lang: "de" } };
  assert.equal(practice.localize("Keratinocyte carcinomas", deDoc), "Keratinozytäre Karzinome");
  assert.equal(practice.localize("Other diagnoses", trDoc), "Diğer tanılar");
  assert.equal(practice.localize("Other diagnoses", deDoc), "Andere Diagnosen");
  assert.equal(practice.localize("40–49 years", deDoc), "40–49 Jahre");
  assert.equal(practice.localize("40–49 years", trDoc), "40–49 yaş");
  assert.equal(practice.localize("51 years, per the case text", deDoc), "51 Jahre (laut Falltext)");
  assert.equal(practice.localize("51 years, per the case text", trDoc), "51 yaş (vaka metnine göre)");
  assert.equal(practice.localize("Female", deDoc), "Weiblich");
  assert.equal(practice.localizePair("Cutaneous Warts vs. Seborrheic Dermatitis", deDoc), "Kutane Warzen vs. Seborrhoische Dermatitis");
  assert.equal(practice.localize("Melanoma in situ, acral type", trDoc), "Melanoma in situ, akral tip");
  assert.equal(practice.localizePair("Melanoma in situ vs. Other diagnoses", enDoc), "Melanoma in situ vs. Other diagnoses");
  assert.equal(practice.localizePair("Melanoma in situ vs. Other diagnoses", trDoc), "Melanoma in situ / Diğer tanılar");
  assert.equal(practice.localizePair("Melanoma in situ vs. Other diagnoses", deDoc), "Melanoma in situ vs. Andere Diagnosen");
});

test("the practice screen reaches the same selection from the case index, without the full records", () => {
  const context = build();
  const index = load("case-index.js", "DOCUTIS_CASE_INDEX");
  const light = { cases: index.cases, eligibility: new Map(index.cases.map(item => [item.id, { caseId: item.id, status: item.training }])) };
  for (const theme of ["all", "inflammatory", "infectious", "mimics"]) {
    assert.deepEqual(Array.from(practice.selectCases(engine, light, theme), item => item.id), Array.from(practice.selectCases(engine, context, theme), item => item.id), theme);
  }
  for (const item of context.cases) assert.equal(practice.partnerOf(index, item), practice.partnerOf(context.caseData, item), item.id);
});
