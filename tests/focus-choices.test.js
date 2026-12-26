"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { loadCaseData, loadDiseaseData } = require("../scripts/case");

const root = path.join(__dirname, "..");

function localeContext() {
  const context = {
    window: {},
    document: {
      title: "Docutis",
      documentElement: { lang: "en" },
      body: {},
      getElementById() { return null; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      readyState: "loading",
      addEventListener() {}
    },
    localStorage: { getItem() { return null; }, setItem() {} },
    MutationObserver: function () { this.observe = function () {}; }
  };
  vm.createContext(context);
  for (const file of [
    "clinical-locale.js", "differential-locale.js", "profile-locale.js", "remainder-locale.js",
    "coding-locale.js", "training-locale.js", "case-prose-locale.js", "locale.js",
    "german-locale.js", "german-case-locale.js"
  ]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return context.window;
}

function localizeLabel(label, lang, localeWindow) {
  const text = String(label || "");
  if (lang === "en") return text;
  if (lang === "de") {
    return localeWindow.DOCUTIS_GERMAN_CASE_LOCALE?.[text]
      || localeWindow.DOCUTIS_GERMAN_LOCALE?.[text]
      || text;
  }
  return localeWindow.DOCUTIS_CASE_PROSE_LOCALE?.[text]
    || localeWindow.DOCUTIS_TRAINING_LOCALE?.[text]
    || localeWindow.DOCUTIS_LOCALE?.translate?.(text)
    || text;
}

test("Focus verdict badges use the short correct/incorrect diagnosis labels", () => {
  const source = fs.readFileSync(path.join(root, "focus-app.js"), "utf8");
  assert.match(source, /correct:\s*\["Correct diagnosis", "Doğru tanı", "Richtige Diagnose"\]/);
  assert.match(source, /wrong:\s*\["Incorrect diagnosis", "Yanlış tanı", "Falsche Diagnose"\]/);
});

test("Focus buildChoices keeps four unique canonical diagnoses across every case in EN, TR and DE", () => {
  const caseData = loadCaseData();
  const diseases = loadDiseaseData();
  const localeWindow = localeContext();
  const indexContext = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "case-index.js"), "utf8"), indexContext);

  const savedWindow = global.window;
  const savedDocument = global.document;
  global.window = {
    DOCUTIS_CASE_INDEX: indexContext.window.DOCUTIS_CASE_INDEX,
    DOCUTIS_CASES: caseData,
    DOCUTIS_DATA: diseases,
    DOCUTIS_CASE_PROSE_LOCALE: localeWindow.DOCUTIS_CASE_PROSE_LOCALE,
    DOCUTIS_TRAINING_LOCALE: localeWindow.DOCUTIS_TRAINING_LOCALE,
    DOCUTIS_CLINICAL_LOCALE: localeWindow.DOCUTIS_CLINICAL_LOCALE,
    DOCUTIS_DIFFERENTIAL_LOCALE: localeWindow.DOCUTIS_DIFFERENTIAL_LOCALE,
    DOCUTIS_GERMAN_CASE_LOCALE: localeWindow.DOCUTIS_GERMAN_CASE_LOCALE,
    DOCUTIS_GERMAN_LOCALE: localeWindow.DOCUTIS_GERMAN_LOCALE,
    DOCUTIS_LOCALE: localeWindow.DOCUTIS_LOCALE
  };
  global.document = {
    documentElement: { lang: "en" },
    readyState: "loading",
    addEventListener() {},
    getElementById() { return null; }
  };

  try {
    delete require.cache[require.resolve("../focus-app")];
    const focus = require("../focus-app");
    assert.equal(caseData.cases.length, 223);
    const nodular = caseData.cases.filter(item => item.diagnosisLabel === "Nodular basal cell carcinoma");
    assert.ok(nodular.length >= 1, "dataset includes the nodular BCC case");

    for (const lang of ["en", "tr", "de"]) {
      global.document.documentElement.lang = lang;
      for (const item of caseData.cases) {
        const choices = focus.buildChoices(item, caseData.cases);
        assert.equal(choices.length, 4, `${item.id} ${lang} choice count`);
        assert.equal(choices.filter(choice => choice.isCorrect).length, 1, `${item.id} ${lang} exactly one correct`);
        const correct = choices.find(choice => choice.isCorrect);
        assert.equal(correct.label, item.diagnosisLabel, `${item.id} ${lang} recorded label`);

        const localized = choices.map(choice => localizeLabel(choice.label, lang, localeWindow).toLowerCase());
        assert.equal(new Set(localized).size, 4, `${item.id} ${lang} distinct localized labels: ${localized.join(" | ")}`);

        for (const choice of choices.filter(entry => !entry.isCorrect)) {
          assert.equal(
            focus.sameCanonicalDiagnosis(correct.label, choice.label),
            false,
            `${item.id} ${lang} distractor "${choice.label}" matches recorded "${correct.label}"`
          );
          assert.notEqual(
            localizeLabel(choice.label, lang, localeWindow).toLowerCase(),
            localizeLabel(correct.label, lang, localeWindow).toLowerCase(),
            `${item.id} ${lang} localized distractor matches recorded diagnosis`
          );
        }
      }
    }

    for (const item of nodular) {
      const labels = focus.buildChoices(item, caseData.cases).map(choice => choice.label);
      assert.equal(labels.includes("Basal cell carcinoma (nodular)"), false, `${item.id} must not offer the nodular BCC synonym`);
      assert.equal(labels.includes("Basal cell carcinoma (BCC, nodular)"), false, `${item.id} must not offer the BCC abbreviation synonym`);
      assert.equal(labels.includes("Basal Cell Carcinoma"), false, `${item.id} must not pull generic BCC as a fallback distractor`);
    }
  } finally {
    if (savedWindow === undefined) delete global.window; else global.window = savedWindow;
    if (savedDocument === undefined) delete global.document; else global.document = savedDocument;
    delete require.cache[require.resolve("../focus-app")];
  }
});

test("general practice options drop synonymous recorded diagnoses", () => {
  const caseData = loadCaseData();
  delete require.cache[require.resolve("../general-practice-app.js")];
  const practice = require("../general-practice-app.js");
  for (const item of caseData.cases) {
    const options = practice.optionsFor(item);
    assert.ok(options.includes(item.diagnosisLabel), item.id);
    for (let i = 0; i < options.length; i += 1) {
      for (let j = i + 1; j < options.length; j += 1) {
        const left = options[i].toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).sort().join(" ");
        const right = options[j].toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).sort().join(" ");
        assert.notEqual(left, right, `${item.id} synonymous options "${options[i]}" / "${options[j]}"`);
      }
    }
  }
  const amelanotic = caseData.cases.find(item => item.id === "case-g25-03");
  const lentigo = caseData.cases.find(item => item.id === "case-g25-05");
  assert.equal(practice.optionsFor(amelanotic).includes("Amelanotic nodular melanoma"), false);
  assert.equal(practice.optionsFor(lentigo).includes("Lentigo maligna"), false);
});
