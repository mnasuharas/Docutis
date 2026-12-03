"use strict";
// Translation coverage only. Does not confer clinical review or modify governed data.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const context = {window: {DOCUTIS_LOCALE: {refresh() {}}}};
vm.createContext(context);
for (const name of ["how-to-think-data.js", "german-locale.js"]) vm.runInContext(fs.readFileSync(path.join(root, name), "utf8"), context);
const notes = context.window.DOCUTIS_HOW_TO_THINK;
const dictionary = context.window.DOCUTIS_GERMAN_LOCALE;
const ids = Object.keys(notes).sort();
const completed = ids.filter(id => dictionary[notes[id].en]);
const remaining = ids.filter(id => !dictionary[notes[id].en]);
const report = `# German translation checkpoint\n\nStatus: published in stages. German clinical translations are educational drafts, not physician-approved content. English fallback is intentional for gaps.\n\n## Coverage\n\n- How-to-think notes translated: ${completed.length}/${ids.length}\n- Notes remaining: ${remaining.length}\n- Dictionary entries, including notes: ${Object.keys(dictionary).length}\n\n## Scope and next stages\n\n1. Case reasoning notes: check the per-case list below.\n2. Knowledge quiz: all eight questions, answer explanations, image labels, controls, score and quiz feedback are covered. Original publication titles are retained.\n3. Case catalogue and learning: check case titles, observations, source details, comparisons and guided exercises.\n4. Clinical reference and follow-up: localize search, filters, profiles and explanatory text. Preserve official reference titles, drug names, numbers, units and guideline terminology.\n5. Practice material, standalone pages, and project/clinical-transparency information: verify coverage and accessibility before removing the preview label.\n\nKeep English and Turkish source text, clinical review decisions, fingerprints, external references, licenses and diagnoses intact. Run \`node scripts/german-coverage.js --write\`, the full test suite and browser checks at phone and desktop sizes for each staged PR.\n\n## Translated note IDs\n\n${completed.map(id => "- " + id).join("\n")}\n\n## Remaining note IDs\n\n${remaining.length ? remaining.map(id => "- " + id).join("\n") : "None."}\n`;
if (process.argv.includes("--write")) fs.writeFileSync(path.join(root, "GERMAN_TRANSLATION_PROGRESS.md"), report);
console.log(JSON.stringify({translated: completed.length, total: ids.length, remaining: remaining.length, next: remaining.slice(0,10)}));
