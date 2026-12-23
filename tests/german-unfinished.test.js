"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname, "..");
const context = {window: {DOCUTIS_LOCALE: {refresh() {}}}};
vm.createContext(context);
for (const file of ["german-locale.js", "german-case-locale.js", "source-study-data.js", "insitu-data.js", "insitu-notes.js", "insitu-images.js", "praxis-catalog-data.js", "praxis-pilot-data.js", "praxis-chapters-de.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context);
}
const dictionary = context.window.DOCUTIS_GERMAN_LOCALE;
function missing(value) {
  const found = new Set();
  function walk(node) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) return node.forEach(walk);
    if (typeof node.en === "string" && typeof node.tr === "string") { found.add(node.en); return; }
    Object.entries(node).forEach(([key, child]) => { if (key !== "attribution") walk(child); });
  }
  walk(value);
  return [...found].filter(text => !dictionary[text]);
}
test("all 25 source studies have German prose for every bilingual teaching field", () => {
  assert.equal(context.window.DOCUTIS_SOURCE_STUDIES.length, 25);
  assert.deepEqual(missing(context.window.DOCUTIS_SOURCE_STUDIES), []);
});
test("In Situ Hunter image labels and visual notes are fully translated", () => {
  assert.deepEqual(missing(context.window.DOCUTIS_INSITU), []);
  assert.deepEqual(missing(context.window.DOCUTIS_INSITU_NOTES), []);
  assert.deepEqual(missing(context.window.DOCUTIS_INSITU_IMAGES), []);
});
test("German Praxis chapter drafts preserve the Turkish source fields and cover each translated field", () => {
  const chapters = context.window.DOCUTIS_PRAXIS_CATALOG.chapters;
  for (const [id, translation] of Object.entries(context.window.DOCUTIS_PRAXIS_DE)) {
    assert.ok(chapters[id], id);
    for (const field of ["appearance", "diagnosis", "approach", "alerts"]) {
      if (chapters[id][field]) assert.ok(translation[field] && translation[field] !== chapters[id][field], id + " " + field);
    }
  }
  for (const [id, chapter] of Object.entries(chapters)) {
    if (chapter.verifiedCard) continue;
    for (const field of ["appearance", "diagnosis", "approach", "alerts"]) {
      if (chapter[field]) assert.ok(context.window.DOCUTIS_PRAXIS_DE[id]?.[field], id + " " + field);
    }
  }
  for (const [id, card] of Object.entries(context.window.DOCUTIS_PRAXIS_PILOT)) {
    for (const field of ["approach", "followUp", "example", "scope", "care"]) {
      assert.ok(context.window.DOCUTIS_PRAXIS_DE_CARDS[id]?.[field] && card[field][0] !== context.window.DOCUTIS_PRAXIS_DE_CARDS[id][field], id + " " + field);
    }
  }
});
