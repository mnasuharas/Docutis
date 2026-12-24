"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
function fixture(saved = "en") {
  const handlers = {}, scripts = [], nodes = [];
  const control = { value: saved, addEventListener(type, fn) { handlers[type] = fn; } };
  const context = {
    window: {},
    document: { title: "Docutis", documentElement: {}, body: {nodeType: 1, tagName: "BODY", childNodes: nodes, hasAttribute() { return false; }, getAttribute() { return null; }}, head: {appendChild(s) {scripts.push(s);}}, readyState: "loading", addEventListener(type, fn) {handlers[type] = fn;}, createElement() {return {};}, getElementById(id) { return id === "docutisLanguage" ? control : null; }, querySelectorAll() {return [];}, querySelector() {return null;} },
    localStorage: {getItem() {return saved;}, setItem(k,v) {saved=v;}}, MutationObserver: function () {this.observe = function () {}; }
  };
  vm.createContext(context);
  vm.runInContext(read("locale.js"), context);
  handlers.DOMContentLoaded();
  return {context, control, handlers, scripts, nodes, locale: context.window.DOCUTIS_LOCALE};
}
test("German loads on demand, persists, restores English and Turkish, and falls back to English", () => {
  const f = fixture("de");
  f.locale.refresh();
  assert.equal(f.context.document.documentElement.lang, "de");
  assert.equal(f.scripts.length, 1);
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  assert.equal(f.locale.translate("Cases"), "Fälle");
  assert.equal(f.locale.translate("not translated"), "");
  f.locale.refresh();
  assert.equal(f.scripts.length, 1);
  const en = fixture("en"); en.locale.refresh(); assert.equal(en.scripts.length, 0);
  const tr = fixture("tr"); tr.locale.refresh(); assert.equal(tr.scripts.length, 0);
  assert.equal(tr.context.document.documentElement.lang, "tr");
  const node = {nodeType: 1, textContent: "Cases", hasAttribute(name) {return ["data-en", "data-tr"].includes(name);}, getAttribute(name) {return name === "data-en" ? "Cases" : name === "data-tr" ? "Vakalar" : null;}};
  f.nodes.push(node);
  for (const [lang, text] of [["de", "Fälle"], ["tr", "Vakalar"], ["en", "Cases"], ["de", "Fälle"]]) {
    f.control.value = lang; f.handlers.change();
    assert.equal(node.textContent, text);
    assert.equal(f.context.localStorage.getItem(), lang);
  }
});
test("all German thought drafts refer to existing English notes without changing review records", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  vm.runInContext(read("how-to-think-data.js"), f.context);
  const translated = Object.values(f.context.window.DOCUTIS_HOW_TO_THINK).filter(note => f.locale.translate(note.en));
  assert.equal(translated.length, Object.keys(f.context.window.DOCUTIS_HOW_TO_THINK).length);
  for (const note of translated) {
    assert.match(note.status, /clinician review required/);
    assert.ok(f.locale.translate(note.en).split(/\s+/).length >= 80);
    assert.ok(f.locale.translate(note.en).split(/\s+/).length <= 150);
  }
});

test("German covers the mobile finding-to-explanation controls", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  for (const label of ["Choose a finding", "Open explanation", "Mark region (optional)", "Source details", "How to think", "Next case", "Colour variation", "Uneven outline", "Scale or crust", "Vessel pattern", "Pigment structure", "Cannot assess", "Close image", "Zoom in", "Zoom out", "Reset zoom"]) {
    assert.ok(f.locale.translate(label), label);
  }
});
test("explicit bilingual nodes inside opt-out sections refresh after a late dictionary load", () => {
  const f = fixture("de");
  const attributes = {"data-en": "Cases", "data-tr": "Vakalar", "aria-label": "Open explanation", "data-en-aria-label": "Open explanation", "data-tr-aria-label": "Açıklamayı Aç"};
  const child = {nodeType: 1, textContent: "Cases", hasAttribute(name) {return Object.hasOwn(attributes, name);}, getAttribute(name) {return attributes[name] ?? null;}, setAttribute(name, value) {attributes[name] = value;}};
  f.context.document.querySelectorAll = selector => selector === "[data-en][data-tr]" ? [child] : [];
  f.locale.refresh();
  assert.equal(child.textContent, "Cases");
  f.context.window.DOCUTIS_CASE_SCREENS_STARTED = true; // The node below belongs to a case exercise.
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  assert.equal(child.textContent, "Fälle");
  assert.equal(attributes["aria-label"], "Erklärung öffnen");
  f.control.value = "tr"; f.handlers.change();
  assert.equal(child.textContent, "Vakalar");
  assert.equal(attributes["aria-label"], "Açıklamayı Aç");
  f.control.value = "en"; f.handlers.change();
  assert.equal(child.textContent, "Cases");
  assert.equal(attributes["aria-label"], "Open explanation");
});

test("German clinical quiz covers all questions, answers, and accessible image descriptions", () => {
  const f = fixture("de");
  for (const name of ["german-locale.js", "german-case-locale.js", "quiz-data.js", "media-data.js"]) vm.runInContext(read(name), f.context);
  const w = f.context.window;
  const translate = f.locale.translate;
  for (const question of w.DOCUTIS_QUIZ.questions) {
    for (const label of [question.prompt, ...question.options, question.explanation]) {
      assert.ok(translate(label) && translate(label) !== label, label);
    }
    const answer = question.options[question.correctIndex];
    assert.equal(translate("Not quite. The best answer is: " + answer + "."), "Nicht ganz. Die beste Antwort lautet: " + translate(answer) + ".");
    for (const id of question.mediaIds || (question.mediaId ? [question.mediaId] : [])) {
      const item = w.DOCUTIS_MEDIA.items.find(entry => entry.id === id);
      assert.ok(translate(item.alt));
      assert.equal(translate("Enlarge image: " + item.alt), "Bild vergrößern: " + translate(item.alt));
      assert.ok(translate(item.caption));
      assert.match(translate(item.attribution), /CC BY 4\.0/);
    }
  }
  assert.equal(translate("Question 1 of 8"), "Frage 1 von 8");
  assert.equal(translate("Correct."), "Richtig.");
  assert.equal(translate("7 of 8 correct"), "7 von 8 richtig");
  assert.equal(translate("Open Basal Cell Carcinoma reference"), "Eintrag öffnen: Basalzellkarzinom");
  assert.equal(translate("An original paper title (opens in a new tab)"), "An original paper title (öffnet sich in einem neuen Tab)");
});

test("German covers case filters and full-case interface without translating stored values", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  for (const label of ["Case type", "Image views", "Any view", "Paired clinical and dermoscopic", "Level", "Curriculum level", "Teaching type", "Site contains", "e.g. hand, back", "Teacher filters", "Spectrum", "Skill", "Pattern", "Review status", "Reset case filters", "Inspect the image", "Recorded observations", "Differentials", "Review the case", "Show recorded differentials", "Clinical photograph", "Microscopy image", "Histopathology", "Most noticeable finding", "Interpretations", "No answer recorded", "Source evidence on record", "Hide diagnosis", "Feature weights", "Closest mimic"]) {
    assert.ok(f.locale.translate(label), label);
  }
  assert.equal(f.locale.translate("Teaching case · introductory"), "Lehrfall · Einstieg");
  assert.equal(f.locale.translate("clinical"), "klinisch");
  assert.equal(f.locale.translate("unknown-source-value"), "");
});

test("German translates changing case counts, progress and accessible steps", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  assert.equal(f.locale.translate("100 cases shown. Diagnosis stays hidden until you reveal it inside a case."), "100 Fälle angezeigt. Die Diagnose bleibt verborgen, bis du sie im Fall aufdeckst.");
  assert.match(f.locale.translate("1 case shown. Diagnosis stays hidden until you reveal it inside a case."), /^1 Fall angezeigt/);
  assert.equal(f.locale.translate("Starter path · Case 2 of 12"), "Einstiegslernpfad · Fall 2 von 12");
  assert.equal(f.locale.translate("Image zoom 150 percent"), "Bildvergrößerung 150 Prozent");
  assert.equal(f.locale.translate("Step 2 of 5: Recorded observations"), "Schritt 2 von 5: Dokumentierte Beobachtungen");
  assert.equal(f.locale.translate("2. Observe, step 2 of 5"), "2. Beobachten, Schritt 2 von 5");
  assert.equal(f.locale.translate("Source sentence: Observe this lesion"), "");
  f.control.value = "en"; f.handlers.change();
  assert.equal(f.context.document.documentElement.lang, "en");
  f.control.value = "tr"; f.handlers.change();
  assert.equal(f.context.document.documentElement.lang, "tr");
});


test("all twelve starter cases have German observations and core explanation fields", () => {
  const {loadCaseData} = require("../scripts/case");
  const {starterIds, explanationEntries, coverage} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const cases = loadCaseData().cases;
  const rows = coverage(cases, f.context.window.DOCUTIS_GERMAN_LOCALE);
  assert.equal(starterIds.length, 12);
  let fields = 0;
  for (const id of starterIds) {
    const item = cases.find(item => item.id === id);
    assert.ok(item, id);
    const row = rows.find(row => row.id === id);
    assert.equal(row.complete, true, `${id}: ${row.missing.join(", ")}`);
    for (const entry of explanationEntries(item)) {
      assert.ok(f.locale.translate(entry.en), `${id}: ${entry.field}`);
      fields += 1;
    }
  }
  assert.equal(fields, 174);
  const removed = {...f.context.window.DOCUTIS_GERMAN_LOCALE};
  const source = explanationEntries(cases.find(item => item.id === starterIds[0]))[0].en;
  delete removed[source];
  assert.equal(coverage(cases, removed).find(row => row.id === starterIds[0]).complete, false);
});

test("case explanation text restores the original English and Turkish after German switching", () => {
  const {loadCaseData} = require("../scripts/case");
  const {starterIds, explanationEntries} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  vm.runInContext(read("case-prose-locale.js"), f.context);
  f.locale.extend(f.context.window.DOCUTIS_CASE_PROSE_LOCALE);
  const source = explanationEntries(loadCaseData().cases.find(item => item.id === starterIds[0]))[0].en;
  const node = {nodeType: 3, nodeValue: source, parentElement: null};
  f.nodes.push(node);
  f.locale.refresh();
  assert.equal(node.nodeValue, f.locale.translate(source));
  assert.notEqual(node.nodeValue, source);
  f.control.value = "en"; f.handlers.change();
  assert.equal(node.nodeValue, source);
  f.control.value = "tr"; f.handlers.change();
  assert.equal(node.nodeValue, f.locale.translate(source));
  assert.notEqual(node.nodeValue, source);
  f.control.value = "de"; f.handlers.change();
  assert.equal(node.nodeValue, f.locale.translate(source));
});


test("the next five case explanations have German translations", () => {
  const {loadCaseData} = require("../scripts/case");
  const {explanationEntries} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  let fields = 0;
  for (const id of ["case-acral-melanoma-plantar", "case-ak-field-hand", "case-b20261130-01", "case-b20261130-04", "case-b20261130-05"]) {
    const item = loadCaseData().cases.find(item => item.id === id);
    assert.ok(item, id);
    for (const entry of explanationEntries(item)) {
      assert.ok(f.locale.translate(entry.en), `${id}: ${entry.field}`);
      fields += 1;
    }
  }
  assert.equal(fields, 51);
});


test("German case batch b20261202-01 through 10 covers existing explanation fields", () => {
  const {loadCaseData} = require("../scripts/case");
  const {explanationEntries} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  let fields = 0;
  for (let i = 1; i <= 10; i += 1) {
    const id = `case-b20261202-${String(i).padStart(2, "0")}`;
    const item = loadCaseData().cases.find(item => item.id === id);
    assert.ok(item, id);
    for (const entry of explanationEntries(item)) {
      assert.ok(f.locale.translate(entry.en), `${id}: ${entry.field}`);
      fields += 1;
    }
  }
  assert.equal(fields, 70);
});


test("German next batch covers all existing core explanation fields", () => {
  const {loadCaseData} = require("../scripts/case");
  const {explanationEntries} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  let fields = 0;
  for (const id of ["case-b20261202-11", "case-b20261202-12", "case-b20261202-13", "case-b20261202-14", "case-b20261202-15", "case-b20261202-16", "case-b20261202-17", "case-b20261202-18", "case-b20261203-01", "case-b20261203-02"]) {
    const item = loadCaseData().cases.find(item => item.id === id);
    assert.ok(item, id);
    for (const entry of explanationEntries(item)) {
      assert.ok(f.locale.translate(entry.en), `${id}: ${entry.field}`);
      fields += 1;
    }
  }
  assert.equal(fields, 70);
});


test("German twenty-case batch covers existing core explanation fields", () => {
  const {loadCaseData} = require("../scripts/case");
  const {explanationEntries} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  let fields = 0;
  for (const id of ["case-b20261203-03", "case-b20261203-04", "case-b20261203-05", "case-b20261203-06", "case-b20261203-07", "case-b20261203-08", "case-b20261203-09", "case-b20261203-10", "case-b20261203-11", "case-b20261203-12", "case-b20261203-13", "case-b20261203-14", "case-b20261203-15", "case-b20261203-16", "case-b20261203-17", "case-b20261203-18", "case-b20261203-19", "case-b20261203-20", "case-b20261203-21", "case-b20261203-22"]) {
    const item = loadCaseData().cases.find(item => item.id === id);
    assert.ok(item, id);
    for (const entry of explanationEntries(item)) {
      assert.ok(f.locale.translate(entry.en), `${id}: ${entry.field}`);
      fields += 1;
    }
  }
  assert.equal(fields, 140);
});


test("German next twenty-case batch reaches 77 core explanations", () => {
  const {loadCaseData} = require("../scripts/case");
  const {explanationEntries} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  let fields = 0;
  for (const id of ["case-bcc-nodular-dermoscopy", "case-bcc-pigmented-dermoscopy", "case-g18-01", "case-g18-02", "case-g18-03", "case-g18-04", "case-g18-05", "case-g18-06", "case-g18-07", "case-g18-08", "case-g18-09", "case-g18-10", "case-g18-11", "case-g18-12", "case-g18-13", "case-g18-14", "case-g18-15", "case-g18-16", "case-g21-01", "case-g21-02"]) {
    const item = loadCaseData().cases.find(item => item.id === id);
    assert.ok(item, id);
    for (const entry of explanationEntries(item)) {
      assert.ok(f.locale.translate(entry.en), `${id}: ${entry.field}`);
      fields += 1;
    }
  }
  assert.equal(fields, 310);
});


test("all 149 cases have German translations for every existing core explanation field", () => {
  const {loadCaseData} = require("../scripts/case");
  const {explanationEntries, coverage} = require("../scripts/german-case-coverage");
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const cases = loadCaseData().cases;
  assert.equal(cases.length, 169);
  for (const item of cases) {
    for (const entry of explanationEntries(item)) {
      assert.ok(f.locale.translate(entry.en), `${item.id}: ${entry.field}`);
    }
  }
  assert.equal(coverage(cases, f.context.window.DOCUTIS_GERMAN_LOCALE).filter(row => row.complete).length, cases.length);
});

test("every explicitly localized main-page label has a German translation", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const html = read("index.html");
  const labels = [...html.matchAll(/data-en="([^"]+)"/g)].map(match => match[1].replace(/&amp;/g, "&"));
  for (const label of labels) assert.ok(f.locale.translate(label), `Missing German: ${label}`);
});

test("German covers reference, exercise, follow-up, and project navigation labels", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  for (const label of [
    "Browse by category", "No matching condition found.", "Premalignant Lesions",
    "Inflammatory and Eczematous Disorders", "Search conditions", "Your Findings",
    "What dermoscopy adds", "Show the worked comparison", "Independent case",
    "Dermato-Oncology Follow-Up", "Follow-up period or guidance", "Evidence Status",
    "Clinical transparency", "Medical Disclaimer:", "Limitations"
  ]) assert.ok(f.locale.translate(label), `Missing German: ${label}`);
});

test("German covers every stored differential and management field without changing English or Turkish", () => {
  const {loadCaseData} = require("../scripts/case");
  const {differentialEntries, managementEntries, coverageFor} = require("../scripts/german-case-coverage");
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  const cases = loadCaseData().cases;
  const dictionary = de.context.window.DOCUTIS_GERMAN_LOCALE;
  const differentials = coverageFor(cases, dictionary, differentialEntries);
  const management = coverageFor(cases, dictionary, managementEntries);
  assert.equal(differentials.filter(row => row.complete).length, 169);
  assert.equal(differentials.reduce((sum, row) => sum + row.translated, 0), 1353);
  assert.equal(management.filter(row => row.total > 0 && row.complete).length, 167);
  assert.equal(management.filter(row => row.total === 0).length, 2);
  assert.equal(management.reduce((sum, row) => sum + row.translated, 0), 848);
  let fields = 0;
  for (const item of cases) {
    for (const entry of [...differentialEntries(item), ...managementEntries(item)]) {
      const german = de.locale.translate(entry.en);
      assert.ok(german, `${item.id}: ${entry.field}`);
      fields += 1;
    }
    for (const diff of item.differentials || []) {
      const supports = (diff.supportingFeatures || []).filter(Boolean);
      const against = (diff.contradictingFeatures || []).filter(Boolean);
      if (supports.length) {
        const line = `Supports: ${supports.join("; ")}`;
        assert.match(de.locale.translate(line), /^Dafür spricht: /);
      }
      if (against.length) {
        const line = `Why not: ${against.join("; ")}`;
        assert.match(de.locale.translate(line), /^Warum nicht: /);
      }
    }
    for (const row of item.whyNot || []) {
      if (row && row.mimic) assert.match(de.locale.translate(`Why not: ${row.mimic}`), /^Warum nicht: /);
    }
  }
  assert.equal(fields, 2201);
  const measured = "The source reports that biopsy result, including Breslow thickness 1.4 mm.";
  assert.match(de.locale.translate(measured), /1,4 mm/);
  const brief = cases.find(item => item.managementBrief && item.managementBrief.includes("not a probability")).managementBrief;
  assert.match(de.locale.translate(brief), /kein Protokoll/);
  assert.match(de.locale.translate(brief), /keine Wahrscheinlichkeit/);
  assert.match(de.locale.translate(brief), /Prüfung bleibt erforderlich/);
  for (const saved of ["en", "tr"]) {
    const other = fixture(saved);
    vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), other.context);
    assert.notEqual(other.locale.translate(measured), de.locale.translate(measured));
    assert.notEqual(other.locale.translate(brief), de.locale.translate(brief));
  }
});

test("German covers confirmation notes, modality comparisons, titles, and diagnosis labels", () => {
  const {loadCaseData} = require("../scripts/case");
  const {confirmationEntries, modalityEntries, coverageFor} = require("../scripts/german-case-coverage");
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  const cases = loadCaseData().cases;
  const dictionary = de.context.window.DOCUTIS_GERMAN_LOCALE;
  const confirmations = coverageFor(cases, dictionary, confirmationEntries);
  const modalities = coverageFor(cases, dictionary, modalityEntries);
  assert.equal(confirmations.reduce((sum, row) => sum + row.translated, 0), 507);
  assert.equal(confirmations.reduce((sum, row) => sum + row.total, 0), 507);
  assert.equal(confirmations.filter(row => row.total > 0 && row.complete).length, confirmations.filter(row => row.total > 0).length);
  assert.equal(modalities.reduce((sum, row) => sum + row.translated, 0), 1675);
  assert.equal(modalities.reduce((sum, row) => sum + row.total, 0), 1675);
  const sample = cases.find(item => item.pairedModality && item.pairedModality.comparison);
  const clue = sample.pairedModality.comparison.clinicalClue;
  assert.match(de.locale.translate(`Clinical clue: ${clue}`), /^Klinischer Hinweis: /);
  const summary = `${sample.title}. Recorded diagnosis: ${sample.diagnosisLabel}.`;
  assert.match(de.locale.translate(summary), /Dokumentierte Diagnose: /);
  const evidence = de.locale.translate("Evidence type on record: Histopathology.");
  assert.notEqual(evidence, "Evidence type on record: Histopathology.");
  assert.match(evidence, /Histopathologie/);
  const note = cases.find(item => item.diagnosticGroundTruth.confirmationNotes).diagnosticGroundTruth.confirmationNotes;
  assert.ok(de.locale.translate(note) && de.locale.translate(note) !== note);
  const en = fixture("en");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), en.context);
  assert.notEqual(en.locale.translate(note), de.locale.translate(note));
  const tr = fixture("tr");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), tr.context);
  assert.notEqual(tr.locale.translate(note), de.locale.translate(note));
});

test("German covers every stored case image alt text and caption", () => {
  const {loadCaseData} = require("../scripts/case");
  const {imageEntries, coverageFor} = require("../scripts/german-case-coverage");
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  const cases = loadCaseData().cases;
  const rows = coverageFor(cases, de.context.window.DOCUTIS_GERMAN_LOCALE, imageEntries);
  assert.equal(rows.reduce((sum, row) => sum + row.translated, 0), 566);
  assert.equal(rows.reduce((sum, row) => sum + row.total, 0), 566);
  assert.equal(rows.filter(row => row.complete).length, 169);
  const image = cases.find(item => (item.images || []).some(entry => entry.caption)).images.find(entry => entry.caption);
  const line = `Image caption on record: ${image.caption}`;
  const german = de.locale.translate(line);
  assert.match(german, /^Bildunterschrift im Datensatz: /);
  assert.notEqual(german, line);
  assert.match(de.locale.translate("Clinical photograph, site not recorded. No diagnosis is included in this image description."), /Klinisches Foto/);
  const en = fixture("en");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), en.context);
  assert.notEqual(en.locale.translate(image.caption), de.locale.translate(image.caption));
  const tr = fixture("tr");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), tr.context);
  assert.notEqual(tr.locale.translate(image.caption), de.locale.translate(image.caption));
});

test("German covers case pattern labels, specificity notes, and pattern-library teaching prose", () => {
  const {loadCaseData} = require("../scripts/case");
  const {casePatternEntries, patternLibraryEntries, coverageFor} = require("../scripts/german-case-coverage");
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  vm.runInContext(read("pattern-data.js"), de.context);
  const cases = loadCaseData().cases;
  const dictionary = de.context.window.DOCUTIS_GERMAN_LOCALE;
  const rows = coverageFor(cases, dictionary, casePatternEntries);
  assert.equal(rows.reduce((sum, row) => sum + row.translated, 0), 248);
  assert.equal(rows.reduce((sum, row) => sum + row.total, 0), 248);
  assert.equal(rows.filter(row => row.total > 0 && row.complete).length, rows.filter(row => row.total > 0).length);
  const pattern = cases.flatMap(item => item.patterns || []).find(item => item.label && item.certainty && item.weight);
  const labels = { clearly_visible: "Clearly visible", probably: "Probably present", uncertain: "Uncertain", not_visible: "Not visible in this image" };
  const weights = { major: "Major clue", supportive: "Supportive", weak: "Weak", conflicting: "Conflicts with a simple reading" };
  const line = `${pattern.label}: ${labels[pattern.certainty]}. ${weights[pattern.weight]}.`;
  assert.notEqual(de.locale.translate(line), line);
  const library = patternLibraryEntries(de.context.window.DOCUTIS_PATTERNS);
  assert.equal(library.length, 633);
  assert.equal(library.filter(entry => dictionary[entry.en]).length, 633);
  assert.match(de.locale.translate(de.context.window.DOCUTIS_PATTERNS.disclaimer), /Prüfung erforderlich/);
  assert.equal(de.locale.translate("Step 5 of 5: Review the case. Diagnosis hidden."), "Schritt 5 von 5: " + de.locale.translate("Review the case") + ". " + de.locale.translate("Diagnosis hidden."));
  assert.match(de.locale.translate("Next curriculum case: Small eroded spot on the ear"), /^Nächster Lehrfall: /);
  const en = fixture("en");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), en.context);
  assert.notEqual(en.locale.translate(pattern.label), de.locale.translate(pattern.label));
});

test("German training metadata preserves age, sex, and the original evidence source", () => {
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  assert.equal(de.locale.translate("Age: 76 years, per the case text"), "Alter: 76 Jahre, laut Falltext");
  assert.equal(de.locale.translate("Sex: Male, per the case text"), "Geschlecht: männlich, laut Falltext");
  assert.equal(de.locale.translate("Sex: Female, per the case text"), "Geschlecht: weiblich, laut Falltext");
  assert.equal(de.locale.translate("Age: 64 years, per the figure caption"), "Alter: 64 Jahre, laut Bildunterschrift");
  assert.equal(de.locale.translate("Age: 13 years, per the source case text"), "Alter: 13 Jahre, laut Falltext");
  assert.equal(de.locale.translate("Age: 39 years at these photographs, per the source case text"), "Alter: 39 Jahre bei diesen Aufnahmen, laut Falltext");
  assert.equal(de.locale.translate("Sex: Female, per the source case text"), "Geschlecht: weiblich, laut Falltext");
  assert.equal(de.locale.translate("Sex: Male, per the source case text"), "Geschlecht: männlich, laut Falltext");
  assert.notEqual(fixture("en").locale.translate("Age: 76 years, per the case text"), "Alter: 76 Jahre, laut Falltext");
});

test("German covers auxiliary exercise modules, melanoma staging, and remaining main-page disclosures", () => {
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  const tr = text => de.locale.translate(text);
  const expected = [
    ["Pink lesions: vessels before labels", "Rosa Läsionen: Gefäße vor Etiketten"],
    ["Which one is melanoma? Compare two look-alike lesions", "Welches ist ein Melanom? Zwei ähnliche Läsionen vergleichen"],
    ["Which lesion would you biopsy?", "Welche Läsion würdest du biopsieren?"],
    ["Detailed mode", "Detailmodus"],
    ["Next comparison", "Nächster Vergleich"],
    ["About these comparisons", "Über diese Vergleiche"],
    ["Pattern and context", "Muster und Kontext"],
    ["Key patterns in real images", "Wichtige Muster in echten Bildern"],
    ["Blind Transfer Round", "Verblindete Transferrunde"],
    ["Pattern terminology · TR / EN / DE", "Musterterminologie · DE / EN / TR"],
    ["Open follow-up group", "Nachsorgegruppe öffnen"],
    ["Open the stage IA follow-up row", "Nachsorgezeile Stadium IA öffnen"],
    ["e.g. 0.9", "z. B. 0,9"],
    ["Three things to take away", "Drei Punkte zum Mitnehmen"],
    ["Repeat missed cases (3)", "Verpasste Fälle wiederholen (3)"],
    ["Case 2 of 10 · Describe visible features first", "Fall 2 von 10 · Zuerst sichtbare Merkmale beschreiben"],
    ["4 cases", "4 Fälle"],
    ["Finding A", "Befund A"],
    ["Visibility B", "Sichtbarkeit B"],
    ["Region A", "Region A"],
    ["Dermoscopy B", "Dermatoskopie B"],
    ["Stage cannot be assigned. Missing: N / M.", "Stadium kann nicht zugeordnet werden. Fehlend: N / M."],
    ["Clinical stage, N0/cM0: IB.", "Klinisches Stadium, N0/cM0: IB."],
    ["Pathological stage: IA.", "Pathologisches Stadium: IA."]
  ];
  for (const [en, german] of expected) assert.equal(tr(en), german, en);
  for (const file of ["mimic-app.js", "pink-case-app.js", "contrast-lab-app.js", "pattern-context-app.js", "pattern-lessons.js", "transfer-practice.js", "followup-app.js"]) {
    const source = read(file);
    assert.match(source, /DOCUTIS_LOCALE/, file + " uses DOCUTIS_LOCALE");
    assert.match(source, /docutis:locale-ready/, file + " refreshes when German finishes loading");
  }
});

test("German evidence dashboard covers its live counters without localizing values or dates", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const dashboard = read("app.js").split("function renderReviewDashboard()")[1].split("function clearSearch()")[0];
  const stats = dashboard.split("const stats = [")[1].split("];")[0];
  const labels = Array.from(stats.matchAll(/, "([^"]+)"\],?\s*(?:\n|$)/g), match => match[1]);
  assert.equal(labels.length, 13);
  for (const label of labels) {
    const translated = f.locale.translate(label);
    assert.ok(translated && translated !== label, label);
  }
  assert.equal(f.locale.translate("BCC dermoscopy quiz"), "Quiz zur Dermatoskopie des Basalzellkarzinoms");
  assert.match(f.locale.translate("Docutis does not replace professional clinical judgment, diagnosis, treatment decisions or current guidelines."), /ersetzt weder.*aktueller Leitlinien/);
  for (const value of ["0", "7/110", "2026-12-03"]) assert.equal(f.locale.translate(value), "");
});

test("In-Situ-Trainer translates its rendered controls and variable metadata in German", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const tr = value => f.locale.translate(value);
  for (const file of ["insitu-app.js", "insitu-study-ui.js"]) {
    for (const match of read(file).matchAll(/say\(\s*("(?:[^"\\\n]|\\.)*")\s*,/g)) {
      const english = JSON.parse(match[1]);
      assert.ok(tr(english), file + ": " + english);
      if (!["Melanoma in situ", "Region", "Reset"].includes(english)) assert.notEqual(tr(english), english, file + ": " + english);
    }
  }
  const expected = new Map([
    ["1. Which Structures Can You See?", "1. Welche Strukturen sind sichtbar?"],
    ["Visible structures", "Sichtbare Strukturen"],
    ["Step 1 / 3", "Schritt 1 / 3"],
    ["about 80 years", "etwa 80 Jahre"],
    ["about 10 minutes", "etwa 10 Minuten"],
    ["1 day", "1 Tag"], ["21 days", "21 Tage"],
    ["First tries correct: 3 of 5 (60%).", "Beim ersten Versuch richtig: 3 von 5 (60%)."],
    ["Correct: 3 of 5 (60%). 1 not answered, counted as wrong.", "Richtig: 3 von 5 (60%). 1 unbeantwortet und als falsch gewertet."],
    ["All 229 images are stored on this device.", "Alle 229 Bilder sind auf diesem Gerät gespeichert."]
  ]);
  for (const [en, de] of expected) assert.equal(tr(en), de, en);
  assert.equal(tr("unknown UI string"), "");
});

test("explicit bilingual UI controls across modules have German labels", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const files = fs.readdirSync(path.join(__dirname, "..")).filter(name => name.endsWith(".js") && !/(?:german|locale|data|notes|images|engine|schema|study\.js)/.test(name));
  const gaps = [];
  for (const file of files) {
    const source = read(file);
    // Praxis has dedicated German dictionaries, independent of the shared locale.
    const localKeys = new Set([...source.matchAll(/("(?:[^"\\\n]|\\.)*")\s*:\s*"(?:[^"\\\n]|\\.)*"/g)].map(match => JSON.parse(match[1])));
    for (const match of source.matchAll(/\b(?:say|pair|L)\(\s*("(?:[^"\\\n]|\\.)*")\s*,/g)) {
      const english = JSON.parse(match[1]);
      if (!english.trim() || ["S100B", "de"].includes(english) || localKeys.has(english)) continue;
      // A third literal argument supplies German directly in trilingual controls.
      const inlineGerman = /^\s*"(?:[^"\\\n]|\\.)*"\s*,\s*"(?:[^"\\\n]|\\.)+"/.test(source.slice(match.index + match[0].length));
      if (!inlineGerman && !f.locale.translate(english)) gaps.push(file + ": " + english);
    }
  }
  assert.deepEqual(gaps, []);
});

test("German case and pattern tasks translate generated headings, positions and summaries", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const samples = [
    ["Case 2 · clinical impression", "Fall 2 · klinischer Eindruck"],
    ["Pattern marking · Case 1 of 2", "Muster markieren · Fall 1 von 2"],
    ["Finding 2 (optional)", "Befund 2 (optional)"],
    ["Finding 1 marked 43% from the left, 54% from the top.", "Befund 1 markiert: 43 % von links, 54 % von oben."],
    ["Place mark 2 on image", "Markierung 2 im Bild setzen"],
    ["Your impression before dermoscopy: not recorded", "Dein Eindruck vor der Dermatoskopie: Nicht dokumentiert"],
    ["3 linked source(s)", "3 verlinkte Quellen"],
    ["Original research title (new tab)", "Original research title (neuer Tab)"],
    ["Comparison with Melanocytic nevus", "Vergleich mit Melanozytärer Nävus"]
  ];
  for (const [en, de] of samples) assert.equal(f.locale.translate(en), de, en);
  assert.equal(f.locale.translate("Original research title"), "", "publication titles keep their original wording");
});


test("German backup feedback retained from rebased PR 195", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  for (const en of ["The backup file was created. Check your downloads or the share sheet.", "Copying was not allowed here. The text is in the box below: select it and copy it by hand.", "The backup text was copied.", "The file could not be read.", "Some data could not be saved in this browser.", "Educational draft · clinician review required"]) {
    const de = f.locale.translate(en);
    assert.ok(de && de !== en, en);
  }
});

test("German language option uses full Deutsch label without preview banner", () => {
  const indexHtml = read("index.html");
  const praxisHtml = read("praxis.html");
  assert.doesNotMatch(indexHtml, /germanPreviewNotice/);
  assert.doesNotMatch(indexHtml, /Deutsch \(Vorschau\)/);
  assert.doesNotMatch(praxisHtml, /Deutsch \(Vorschau\)/);
  assert.match(indexHtml, /<option value="de"[^>]*>Deutsch<\/option>/);
  assert.match(praxisHtml, /<option value="de">Deutsch<\/option>/);
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  assert.equal(f.locale.translate("Start lesson 1"), "Lektion 1 starten");
  assert.equal(f.locale.translate("Curriculum level 3: Pattern integration"), "Lehrplanstufe 3: Musterintegration");
  assert.equal(f.locale.translate("Learn Melanoma"), "Melanom lernen");
});

test("German follow-up preserves the AJCC table numbers and translates the missing-timetable warning", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  assert.equal(f.locale.translate("AJCC 8 · Tables 2, 5 and 6"), "AJCC 8 · Tabellen 2, 5 und 6");
  assert.match(f.locale.translate("The guideline has no year-by-year follow-up timetable, so no interval is shown."), /kein Intervall angezeigt/);
});

test("expanded case-pattern teaching localizes case-specific ratings and related cases without changing source labels", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const t = f.locale.translate;
  assert.equal(t("Clearly visible. Supportive."), "Deutlich sichtbar. Unterstützend.");
  assert.equal(t("Lesion with several dark colors. Clearly visible. Major clue."), "Läsion mit mehreren dunklen Farben. Deutlich sichtbar. Wichtiger Hinweis.");
  assert.equal(t("Certainty was not rated on this case. Weight was not rated on this case."),
    "Sicherheit wurde für diesen Fall nicht bewertet. Gewichtung wurde für diesen Fall nicht bewertet.");
  assert.equal(t("Educational role: Diagnostic structure."), "Didaktische Rolle: Diagnostische Struktur.");
  assert.equal(t("Educational role: Image mark, not a skin finding."), "Didaktische Rolle: Bildmarkierung, kein Hautbefund.");
  assert.equal(t("Made-up publication. Clearly visible. Major clue."), "");
});

test("German phone case region and image-edit disclosures preserve technical provenance", () => {
  const f = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  vm.runInContext(read("case-data.js"), f.context);
  const t = f.locale.translate;
  assert.equal(t("Middle centre"), "Bildmitte");
  const notes = f.context.window.DOCUTIS_CASES.cases.flatMap(item => item.images)
    .filter(image => image.modificationStatus !== "unmodified" && image.modificationsNotes)
    .map(image => image.modificationsNotes);
  for (const note of new Set(notes)) {
    const rendered = t("Modification: " + note);
    assert.ok(rendered.startsWith("Bildbearbeitung: "), note);
    if (/sha.?256/i.test(note)) assert.equal(rendered, "Bildbearbeitung: " + note);
    else assert.notEqual(rendered, "Bildbearbeitung: " + note);
  }
  assert.equal(t("Modification: Recompressed with Pillow, JPEG quality 88, metadata omitted. · Adapted — licensed under CC BY-SA 4.0."),
    "Bildbearbeitung: Mit Pillow erneut komprimiert, JPEG-Qualität 88, ohne Metadaten. · Bearbeitet — lizenziert unter CC BY-SA 4.0.");
});

test("German post-reveal paired case localizes both provenance statuses and preserves Turkish", () => {
  const cases = [
    ["Pair provenance: Same lesion confirmed by the source.", "Nachweis des Bildpaars: Identität der Läsion durch die Quelle bestätigt.", "Çift kaynak bilgisi: Aynı lezyon olduğu kaynakta doğrulanmış."],
    ["Pair provenance: Source-documented paired view.", "Nachweis des Bildpaars: Durch die Quelle dokumentiertes Bildpaar.", "Çift kaynak bilgisi: Kaynakta belgelenen eşleştirilmiş görünüm."]
  ];
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  const tr = fixture("tr");
  for (const [source, german, turkish] of cases) {
    assert.equal(de.locale.translate(source), german);
    assert.equal(tr.locale.translate(source), turkish);
  }
  assert.equal(de.locale.translate("Pair provenance: unknown record."), "");
});

test("German post-reveal paired comparison translates selected recorded basis without changing case data", () => {
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  vm.runInContext(read("case-data.js"), de.context);
  const records = de.context.window.DOCUTIS_CASES.pairProvenance;
  const expectations = [
    ["case-b20261130-01", /Abbildungen 1 und 2.*derselben einzelnen Läsion/],
    ["case-g21-08", /10\.5826\/dpc\.0401a16.*ohne dass die Identität der Läsion ausdrücklich bestätigt wird/],
    ["case-g24-01", /11\.02\.2020.*Dermanonymous.*Keine der beiden Seiten berichtet über eine histopathologische Untersuchung/]
  ];
  for (const [id, expected] of expectations) {
    const record = records.find(row => row.caseId === id);
    assert.ok(record, id);
    assert.match(de.locale.translate(record.basis), expected, id);
  }
});

test("German Back is anatomical only in case location displays", () => {
  const f = fixture("en");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), f.context);
  const makeNode = (nodeValue, cssClass) => ({
    nodeType: 3, nodeValue, parentElement: { classList: { contains(name) { return name === cssClass; } } }
  });
  const site = makeNode("Back", "case-site");
  const metadata = makeNode("case · advanced · Back", "case-meta");
  const navigation = makeNode("Back", "back-button");
  f.nodes.push(site, metadata, navigation);
  f.control.value = "de"; f.handlers.change();
  assert.equal(site.nodeValue, "Rücken");
  assert.match(metadata.nodeValue, / · Rücken$/);
  assert.equal(navigation.nodeValue, "Zurück");
  f.control.value = "en"; f.handlers.change();
  assert.deepEqual([site.nodeValue, metadata.nodeValue, navigation.nodeValue], ["Back", "case · advanced · Back", "Back"]);
});

test("German post-reveal pairing basis keeps De Giorgi figure panels with their source cases", () => {
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  vm.runInContext(read("case-data.js"), de.context);
  const records = de.context.window.DOCUTIS_CASES.pairProvenance;
  for (const [id, clinical, dermoscopy, number] of [["case-g25-01", "A", "B", 1], ["case-g25-02", "C", "D", 2]]) {
    const record = records.find(row => row.caseId === id);
    assert.equal(record.provenance, "same_lesion_confirmed");
    const rendered = de.locale.translate(record.basis);
    assert.ok(rendered.includes("Teilbild " + clinical + " (klinische Aufnahme) und Teilbild " + dermoscopy + " (Dermatoskopie) Fall " + number + " zu"));
    assert.ok(rendered.includes("einen histopathologischen Befund"));
    assert.ok(rendered.includes((number === 1 ? "Teilbilder C und D" : "Teilbilder A und B")) && rendered.endsWith("für dieses Bildpaar nicht verwendet."));
  }
});

test("German post-reveal Rubegni captions preserve ordered correspondence without claiming explicit pairing", () => {
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  vm.runInContext(read("case-data.js"), de.context);
  const records = de.context.window.DOCUTIS_CASES.pairProvenance;
  for (const [id, diagnosis, dermoscopy, clinical] of [["case-g25-05", "Lentigo maligna", "f", "e"], ["case-g25-06", "Lentigo solaris", "d", "c"]]) {
    const record = records.find(row => row.caseId === id);
    assert.equal(record.provenance, "source_documented_pair");
    const rendered = de.locale.translate(record.basis);
    assert.ok(rendered.includes("Rubegni et al. (Diagnostics, 2024)"));
    assert.ok(rendered.includes("a, c, e, g und i die dermatoskopischen Teilbilder b, d, f, h und j"));
    assert.ok(rendered.includes(diagnosis + " anhand von Teilbild " + dermoscopy));
    assert.ok(rendered.endsWith("Die Zuordnung ergibt sich aus der Reihenfolge der Buchstaben. Die Legende nennt den Buchstaben " + clinical + " für die klinische Aufnahme dieser Läsion nicht nochmals."));
  }
});

test("German post-reveal Porto and Erol Mart pairing basis retains each source's scope", () => {
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  vm.runInContext(read("case-data.js"), de.context);
  const records = de.context.window.DOCUTIS_CASES.pairProvenance;
  const basis = id => {
    const record = records.find(row => row.caseId === id);
    assert.equal(record.provenance, "same_lesion_confirmed");
    return de.locale.translate(record.basis);
  };
  assert.match(basis("case-g25-03"), /Abbildung 5 bei Porto.*Teilbild A als klinische Aufnahme.*Teilbild B als dermatoskopische Aufnahme dieser Läsion.*einen histopathologischen Befund/);
  const heel = basis("case-g25-04");
  assert.match(heel, /Abbildung 2 bei Erol Mart.*linken Ferse.*Teilbild a zeigt die klinische Aufnahme und Teilbild b die polarisierte Dermatoskopie.*Teilbilder c bis e zeigen dieselbe Läsion.*wurden nicht verwendet/);
  assert.doesNotMatch(heel, /Histopathologie|histopathologisch/);
});

test("German post-reveal g26 pairing explanations preserve case-specific source limits", () => {
  const de = fixture("de");
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), de.context);
  vm.runInContext(read("case-data.js"), de.context);
  const registry = de.context.window.DOCUTIS_CASES;
  const expectations = [
    /Tognetti.*Teilbild b.*Teilbild d.*Reihenfolge.*Buchstaben a.*nicht nochmals/,
    /Tognetti.*Teilbild d.*Reihenfolge.*Buchstaben c.*nicht nochmals/,
    /Han.*A und B.*12 mm.*C und D.*andere Läsion.*nicht verwendet/,
    /Martinez-Ortega.*Teilbild A als klinische.*Teilbild B als dermatoskopische.*eine einzelne Läsion/,
    /Morato.*Teilbild A den klinischen.*Teilbild B den dermatoskopischen.*Erstvorstellung.*Fall 2.*C und D.*fünf Jahre später.*nicht verwendet/,
    /Morato.*Teilbild A.*Teilbild B.*derselben Läsion.*Fall 3/,
    /Dika.*Großzehennagel.*Teilbild a klinisch.*Teilbild b onychoskopisch/
  ];
  for (const [i, expected] of expectations.entries()) {
    const id = "case-g26-0" + (i + 1);
    const record = registry.pairProvenance.find(row => row.caseId === id);
    const item = registry.cases.find(row => row.id === id);
    assert.ok(item.pairedModality.comparison);
    assert.ok(item.synthesis || item.managementBrief || item.whyNot);
    assert.equal(record.provenance, i < 2 ? "source_documented_pair" : "same_lesion_confirmed");
    assert.match(de.locale.translate(record.basis), expected, id);
  }
});

test("German lazy case dictionary covers all full post-reveal pairing basis entries in either load order", () => {
  for (const files of [["german-locale.js", "german-case-locale.js"], ["german-case-locale.js", "german-locale.js"]]) {
    const de = fixture("de");
    for (const file of files) vm.runInContext(read(file), de.context);
    vm.runInContext(read("case-data.js"), de.context);
    const registry = de.context.window.DOCUTIS_CASES;
    const eligible = registry.pairProvenance.filter(record => {
      const item = registry.cases.find(row => row.id === record.caseId);
      return record.basis && record.provenance && record.provenance !== "not_paired" && item?.pairedModality?.comparison &&
        (item.synthesis || item.managementBrief || item.whyNot) &&
        ["clinical", "dermoscopy"].every(type => item.images.some(image => image.type === type));
    });
    assert.ok(eligible.length >= 25);
    for (const record of eligible) {
      const rendered = de.locale.translate(record.basis);
      assert.ok(rendered && rendered !== record.basis, record.caseId);
    }
  }
});
