"use strict";
// Presentation coverage only. Does not confer clinical review or change source cases.
const { loadCaseData } = require("./case");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const starterIds = Object.freeze([
  "case-g25-02", "case-g25-01", "case-g25-06", "case-g25-05", "case-g30-01",
  "case-g26-02", "case-g26-01", "case-g30-02", "case-g32-01", "case-g33-01",
  "case-g27-05", "case-g26-06"
]);
const proseFields = Object.freeze(["synthesis", "evidenceWeighting", "diagnosticTrap", "mentorNote", "takeHomeRule"]);
function explanationEntries(item) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  proseFields.forEach(field => add(field, item[field]));
  for (const field of ["observations", "interpretations", "observationPrompts", "hints"]) {
    (item[field] || []).forEach((value, index) => add(`${field}.${index}${typeof value === "string" ? "" : ".text"}`, typeof value === "string" ? value : value.text));
  }
  (item.teachingPoints || []).forEach((point, index) => {
    for (const field of ["title", "text"]) add(`teachingPoints.${index}.${field}`, point[field]);
  });
  return entries;
}
function coverage(cases, dictionary) {
  return cases.map(item => {
    const entries = explanationEntries(item);
    const missing = entries.filter(entry => !dictionary[entry.en]);
    return { id: item.id, total: entries.length, translated: entries.length - missing.length, missing: missing.map(entry => entry.field), complete: entries.length > 0 && missing.length === 0 };
  });
}
function loadDictionary() {
  const context = { window: { DOCUTIS_LOCALE: { refresh() {} } } };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "german-locale.js"), "utf8"), context);
  return context.window.DOCUTIS_GERMAN_LOCALE;
}
if (require.main === module) {
  const rows = coverage(loadCaseData().cases, loadDictionary());
  console.log(JSON.stringify({ scope: "Existing observations, interpretations, prompts, hints, teaching-point titles/text and five synthesis fields. Other case fields are excluded.", starter: rows.filter(row => starterIds.includes(row.id)), complete: rows.filter(row => row.complete).length, total: rows.length, next: rows.filter(row => !row.complete).slice(0, 10).map(row => row.id) }, null, 2));
}
module.exports = { starterIds, proseFields, explanationEntries, coverage, loadDictionary };
