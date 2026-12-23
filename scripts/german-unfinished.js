"use strict";
// Inventory untranslated educational prose before removing the German preview notice.
// Citation titles, source URLs and Turkish-only patient handouts are outside this count.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const context = {window: {DOCUTIS_LOCALE: {refresh() {}}}};
vm.createContext(context);
for (const file of ["german-locale.js", "german-case-locale.js", "german-reference-locale.js", "source-study-data.js", "insitu-data.js", "insitu-notes.js", "insitu-images.js", "praxis-catalog-data.js", "praxis-chapters-de.js", "data.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, {filename: file});
}
const dictionary = context.window.DOCUTIS_GERMAN_LOCALE;
function audit(value) {
  const found = new Set();
  function walk(node) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) return node.forEach(walk);
    if (typeof node.en === "string" && typeof node.tr === "string") {
      found.add(node.en);
      return;
    }
    Object.entries(node).forEach(([key, child]) => { if (key !== "attribution") walk(child); });
  }
  walk(value);
  const missing = [...found].filter(text => !dictionary[text]).sort();
  return {total: found.size, missing: missing.length, examples: missing.slice(0, 5)};
}
for (const [label, data] of [
  ["Source studies", context.window.DOCUTIS_SOURCE_STUDIES],
  ["In Situ Hunter", context.window.DOCUTIS_INSITU],
  ["In Situ notes", context.window.DOCUTIS_INSITU_NOTES],
  ["In Situ images", context.window.DOCUTIS_INSITU_IMAGES]
]) console.log(`${label}: ${JSON.stringify(audit(data))}`);
const chapters = Object.values(context.window.DOCUTIS_PRAXIS_CATALOG.chapters);
const praxisFields = ["appearance", "diagnosis", "alerts", "approach"];
const praxisDe = context.window.DOCUTIS_PRAXIS_DE;
console.log(`Praxis chapters with Turkish-only teaching prose: ${Object.entries(context.window.DOCUTIS_PRAXIS_CATALOG.chapters).filter(([id, row]) => praxisFields.some(field => row[field] && !praxisDe[id]?.[field])).length}/${chapters.length}`);
const diseases = context.window.DOCUTIS_DATA.diseases;
const reference = new Set();
function collectEnglish(value) {
  if (typeof value === "string") { if (value.length > 3 && !/^https?:/.test(value)) reference.add(value); return; }
  if (Array.isArray(value)) return value.forEach(collectEnglish);
  if (value && typeof value === "object") Object.entries(value).forEach(([key, child]) => {
    if (!["id", "url", "doi", "sourceId", "references", "coding", "clinicalReview"].includes(key)) collectEnglish(child);
  });
}
for (const row of diseases) for (const field of ["description", "clinical", "dermoscopy", "differential", "treatment", "followup"]) collectEnglish(row[field]);
const referenceDictionary = context.window.DOCUTIS_GERMAN_REFERENCE;
console.log(`Reference educational strings in scope: ${reference.size}; without an exact German dictionary entry: ${[...reference].filter(text => !referenceDictionary[text] && !dictionary[text]).length}.`);
console.log("A browser audit is still required for dynamically assembled copy across the site. Turkish-only patient handouts are intentionally excluded.");
