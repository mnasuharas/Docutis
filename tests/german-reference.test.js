"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

function fixture(saved = "en") {
  let languageChange;
  let ready;
  let mutations;
  const scripts = [];
  const control = { value: saved, addEventListener(_type, callback) { languageChange = callback; } };
  const body = {
    dataset: { studioView: "home" }, nodeType: 1, tagName: "BODY", childNodes: [],
    hasAttribute() { return false; }, getAttribute() { return null; }
  };
  const document = {
    body, title: "Docutis", documentElement: {}, readyState: "loading",
    head: { appendChild(script) { scripts.push(script); } }, createElement() { return {}; },
    getElementById(id) { return id === "docutisLanguage" ? control : null; },
    addEventListener(_event, callback) { ready = callback; }, querySelectorAll() { return []; }, querySelector() { return null; }
  };
  const context = vm.createContext({
    window: {}, document, localStorage: { getItem() { return saved; }, setItem() {} },
    MutationObserver: function (callback) { mutations = callback; this.observe = function () {}; }
  });
  const load = file => vm.runInContext(read(file), context, { filename: file });
  for (const file of ["data.js", "clinical-locale.js", "profile-locale.js", "differential-locale.js", "remainder-locale.js"]) load(file);
  load("locale.js");
  ready();
  return {
    load, scripts, body, w: context.window,
    go(view) {
      body.dataset.studioView = view;
      mutations([{ target: body, type: "attributes", attributeName: "data-studio-view", addedNodes: [] }]);
    },
    language(lang) { control.value = lang; languageChange(); }
  };
}

test("all reference records (including lazy-loaded outpatient records) have German core prose, separate from the source records", () => {
  const page = fixture("de");
  page.load("outpatient-data.js");
  page.load("outpatient-locale.js");
  page.go("reference");
  page.load("german-locale.js");
  page.load("german-case-locale.js");
  page.load("german-reference-locale.js");
  const dictionary = page.w.DOCUTIS_GERMAN_REFERENCE;
  const fields = ["description", "clinical", "dermoscopy", "differential", "treatment", "followup"];
  assert.ok(page.w.DOCUTIS_DATA.diseases.length >= 100);
  for (const record of page.w.DOCUTIS_DATA.diseases) {
    for (const field of fields) {
      const en = record[field];
      const de = page.w.DOCUTIS_LOCALE.translate(en);
      assert.ok(de && de !== en, record.id + ": " + field);
    }
    assert.ok(Object.hasOwn(dictionary, record.name), record.id + ": name");
    assert.match(page.w.DOCUTIS_LOCALE.translate("Alternative name: " + record.alternative), /^Alternativbezeichnung:/);
    for (const source of record.references) {
      assert.equal(page.w.DOCUTIS_LOCALE.translate(source.title + " (opens in a new tab)"),
        source.title + " (öffnet sich in einem neuen Tab)", source.url);
    }
  }
});

test("German reference translations load once on the reference screen and never replace English or Turkish strings", () => {
  const page = fixture();
  const en = page.w.DOCUTIS_DATA.diseases.find(disease => disease.id === "actinic-keratosis").description;
  const node = { nodeType: 3, nodeValue: en };
  page.body.childNodes.push(node);
  page.go("reference");
  assert.equal(page.scripts.length, 0);
  page.language("tr");
  assert.equal(page.scripts.length, 0);
  const tr = node.nodeValue;
  assert.notEqual(tr, en);
  page.go("home");
  page.language("de");
  assert.equal(page.scripts.length, 1);
  page.go("reference");
  assert.equal(page.scripts.filter(script => /^german-reference-locale\.js\?v=/.test(script.src)).length, 1);
  page.load("german-locale.js");
  page.load("german-case-locale.js");
  page.load("german-reference-locale.js");
  assert.match(node.nodeValue, /Neoplasie/i);
  page.go("home");
  page.go("reference");
  assert.equal(page.scripts.length, 2);
  page.language("en");
  assert.equal(node.nodeValue, en);
  page.language("tr");
  assert.equal(node.nodeValue, tr);
});

test("all eight structured reference profiles have German translations for every audited string", () => {
  const page = fixture("de");
  page.go("reference");
  page.load("german-locale.js");
  page.load("german-case-locale.js");
  page.load("german-reference-locale.js");
  const dictionary = { ...page.w.DOCUTIS_GERMAN_LOCALE, ...page.w.DOCUTIS_GERMAN_REFERENCE };
  const excluded = new Set(["references", "clinicalReview", "url", "doi", "attribution", "sourceId", "coding"]);
  const profiled = page.w.DOCUTIS_DATA.diseases.filter(record => record.clinicalProfile);
  assert.equal(profiled.length, 8);
  for (const record of profiled) {
    const missing = [];
    const walk = node => {
      if (typeof node === "string") {
        if (node.length > 3 && !/^https?:/.test(node) && !Object.hasOwn(dictionary, node)) missing.push(node);
        return;
      }
      if (Array.isArray(node)) { node.forEach(walk); return; }
      if (node && typeof node === "object") {
        for (const [key, child] of Object.entries(node)) if (!excluded.has(key)) walk(child);
      }
    };
    walk(record.clinicalProfile);
    assert.deepEqual(missing, [], record.id);
  }
});

test("all active reference subcategories have German mappings, including the Paget subtype label without changing its citation title", () => {
  const page = fixture("de");
  page.load("outpatient-data.js");
  page.load("outpatient-locale.js");
  page.go("reference");
  page.load("german-locale.js");
  page.load("german-reference-locale.js");
  const registry = page.w.DOCUTIS_DATA;
  const dictionary = { ...page.w.DOCUTIS_GERMAN_LOCALE, ...page.w.DOCUTIS_GERMAN_REFERENCE };
  for (const id of new Set(registry.diseases.map(record => record.subcategory))) {
    const title = registry.subcategories.find(row => row.id === id).title;
    assert.ok(Object.hasOwn(dictionary, title), id);
  }
  const title = registry.subcategories.find(row => row.id === "paget-disease").title;
  assert.equal(title, "Extramammary Paget disease");
  const node = { nodeType: 3, nodeValue: title };
  page.body.childNodes.push(node);
  page.language("de");
  assert.equal(node.nodeValue, "Extramammärer Morbus Paget");
  const source = registry.diseases.find(row => row.id === "extramammary-paget-disease").references.find(row => row.title === title);
  assert.ok(source);
  assert.equal(page.w.DOCUTIS_LOCALE.translate(source.title + " (opens in a new tab)"), title + " (öffnet sich in einem neuen Tab)");
  page.language("en");
  assert.equal(node.nodeValue, title);
  page.language("tr");
  const tr = node.nodeValue;
  page.language("de");
  assert.equal(node.nodeValue, "Extramammärer Morbus Paget");
  page.language("tr");
  assert.equal(node.nodeValue, tr);
});

test("German reference source disclosure localizes every current source type while preserving bibliographic titles", () => {
  const page = fixture("de");
  page.load("outpatient-data.js");
  page.load("outpatient-locale.js");
  page.go("reference");
  page.load("german-locale.js");
  page.load("german-reference-locale.js");
  const registry = page.w.DOCUTIS_DATA;
  const types = [...new Set(registry.diseases.flatMap(record => record.references.map(reference => reference.type)))];
  for (const type of types) {
    const label = "Source type: " + type;
    const rendered = page.w.DOCUTIS_LOCALE.translate(label);
    assert.ok(rendered.startsWith("Quellentyp: "), type);
    assert.notEqual(rendered, "Quellentyp: " + type, type);
  }
  for (const reference of registry.diseases.flatMap(record => record.references)) {
    assert.equal(page.w.DOCUTIS_LOCALE.translate(reference.title + " (opens in a new tab)"),
      reference.title + " (öffnet sich in einem neuen Tab)", reference.url);
  }
  const label = "Source type: official classification";
  const node = { nodeType: 3, nodeValue: label };
  page.body.childNodes.push(node);
  page.language("de");
  assert.equal(node.nodeValue, "Quellentyp: offizielle Klassifikation");
  page.language("en");
  assert.equal(node.nodeValue, label);
  page.language("tr");
  const tr = node.nodeValue;
  page.language("de");
  assert.equal(node.nodeValue, "Quellentyp: offizielle Klassifikation");
  page.language("tr");
  assert.equal(node.nodeValue, tr);
});
