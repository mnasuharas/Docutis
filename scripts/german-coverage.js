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
const report = `# German translation checkpoint\n\nBranch: codex/german-preview. PR: https://github.com/mnasuharas/Docutis/pull/165\n\nStatus: partial translation preview; educational drafts requiring clinician review. Not published. English fallback is intentional for untranslated sections.\n\n## Coverage\n\n- How-to-think notes translated: ${completed.length}/${ids.length}\n- Notes remaining: ${remaining.length}\n- Dictionary entries, including notes: ${Object.keys(dictionary).length}\n\n## Resume\n\n1. Fetch codex/german-preview and read AGENTS.md.\n2. Run node scripts/german-coverage.js; take the next untranslated IDs below in order.\n3. Translate existing English notes faithfully into german-locale.js, keyed by their exact English source. Preserve uncertainty and source evidence limitations.\n4. Update tests/german-preview.test.js coverage count; run node --test tests/*.test.js.\n5. Run node scripts/german-coverage.js --write, bump changed asset versions, commit and save the branch to GitHub.\n6. Update PR coverage. Check mobile/desktop rendering and GitHub validation before publication.\n\nDo not change existing English/Turkish notes, clinical review records, fingerprints, sources, licenses or diagnoses.\n\n## Checks and limitations\n\nDependency-free tests include language switching, persistence, coverage and first-load budget. Visual browser checks remain pending: Chromium was unavailable and installation failed in this environment. German interface coverage is partial, including the home page, navigation, starter lesson labels and mobile finding-to-explanation controls. Full case explanations, reference records and specialized modules still need translation.\n\n## Translated note IDs\n\n${completed.map(id => "- " + id).join("\n")}\n\n## Remaining note IDs\n\n${remaining.map(id => "- " + id).join("\n")}\n`;
if (process.argv.includes("--write")) fs.writeFileSync(path.join(root, "GERMAN_TRANSLATION_PROGRESS.md"), report);
console.log(JSON.stringify({translated: completed.length, total: ids.length, remaining: remaining.length, next: remaining.slice(0,10)}));
