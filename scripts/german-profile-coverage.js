"use strict";
// Coverage of the eight nested clinical profiles rendered in the reference view.
// Source citations, codes, URLs and review records are intentionally excluded.
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname, "..");
const context = {window: {DOCUTIS_LOCALE: {refresh() {}}}};
vm.createContext(context);
for (const file of ["german-locale.js", "german-case-locale.js", "german-reference-locale.js", "data.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, {filename: file});
}
const dictionary = {...context.window.DOCUTIS_GERMAN_LOCALE, ...context.window.DOCUTIS_GERMAN_REFERENCE};
const excluded = new Set(["references", "clinicalReview", "url", "doi", "attribution", "sourceId", "coding"]);
function missing(profile) {
  const found = new Set();
  function walk(node) {
    if (typeof node === "string") { if (node.length > 3 && !/^https?:/.test(node)) found.add(node); return; }
    if (Array.isArray(node)) return node.forEach(walk);
    if (node && typeof node === "object") for (const [key, child] of Object.entries(node)) {
      if (!excluded.has(key)) walk(child);
    }
  }
  walk(profile);
  return [...found].filter(text => !Object.hasOwn(dictionary, text));
}
for (const row of context.window.DOCUTIS_DATA.diseases) if (row.clinicalProfile) {
  const untranslated = missing(row.clinicalProfile);
  console.log(`${row.id}: ${untranslated.length} unmatched strings`);
  if (process.argv.includes("--show")) untranslated.forEach(text => console.log(`  ${text}`));
}
