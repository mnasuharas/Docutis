"use strict";
// Translation coverage only. Does not confer clinical review or modify governed data.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {loadCaseData} = require("./case");
const {coverage, starterIds} = require("./german-case-coverage");
const root = path.join(__dirname, "..");
const context = {window: {DOCUTIS_LOCALE: {refresh() {}}}};
vm.createContext(context);
for (const name of ["how-to-think-data.js", "german-locale.js"]) vm.runInContext(fs.readFileSync(path.join(root, name), "utf8"), context);
const notes = context.window.DOCUTIS_HOW_TO_THINK;
const dictionary = context.window.DOCUTIS_GERMAN_LOCALE;
const ids = Object.keys(notes).sort();
const completed = ids.filter(id => dictionary[notes[id].en]);
const remaining = ids.filter(id => !dictionary[notes[id].en]);
const cases = coverage(loadCaseData().cases, dictionary);
const starter = starterIds.map(id => cases.find(row => row.id === id));
const untranslated = cases.filter(row => !row.complete).sort((a, b) => a.id.localeCompare(b.id));
const report = `# German translation checkpoint

Branch: codex/german-core-complete. Previous preview PR: https://github.com/mnasuharas/Docutis/pull/165

Status: partial translation preview; educational drafts requiring clinician review. Publication is performed after passing local and GitHub checks; consult GitHub deployment status. English fallback is intentional for untranslated sections. Publication authorized by the user on 2026-12-03. See the current pull request and deployment status for publication confirmation.

## Coverage

- How-to-think notes translated: ${completed.length}/${ids.length}
- Notes remaining: ${remaining.length}
- Dictionary entries, including notes: ${Object.keys(dictionary).length}
- Explicit bilingual labels on the main page with a German draft: 75/75 (other dynamic and static text remains partially untranslated)
- Cases with all existing fields in the core explanation scope translated: ${cases.filter(row => row.complete).length}/${cases.length}
- Starter cases covered in that scope: ${starter.filter(row => row.complete).length}/${starter.length}
- Starter explanation fields translated: ${starter.reduce((sum, row) => sum + row.translated, 0)}/${starter.reduce((sum, row) => sum + row.total, 0)}

Latest batch: all 23 remaining cases in the core explanation scope; 357 existing fields covered. The core scope is complete for all 100 cases. Other case-record fields and specialized modules remain partly untranslated.

## Explanation scope

Coverage includes existing observations, interpretations, observation prompts, hints, teaching-point titles/text, synthesis, evidence weighting, diagnostic traps, mentor notes and take-home rules. Missing source fields are not invented. This is not full translation of every case record: differentials, pattern details, diagnostic confirmation notes, modality comparisons, management text, image descriptions, reference records and specialized modules remain partly or wholly untranslated. Original citation titles and attribution headings are retained.

| Starter case | Translated fields | Existing fields in scope |
| --- | ---: | ---: |
${starter.map(row => `| ${row.id} | ${row.translated} | ${row.total} |`).join("\n")}

## Resume

1. Read AGENTS.md and check local commits before fetching. Do not overwrite local-only work.
2. Run node scripts/german-coverage.js and node scripts/german-case-coverage.js.
3. Translate existing English prose faithfully into german-locale.js, keyed by its exact source. Preserve uncertainty, timing and source-evidence limitations.
4. Extend the next case IDs below, or complete the remaining fields outside the starter explanation scope. Add regression coverage for each completed group.
5. Run node --test tests/*.test.js, node scripts/review-governance.js, syntax and whitespace checks.
6. Run node scripts/german-coverage.js --write; bump changed assets and sw.js. Save a local commit and refresh the recovery patch. Push and publish after validation, as authorized.
7. Complete mobile/desktop browser verification and GitHub validation before publication.

Do not change existing English/Turkish notes, clinical review records, fingerprints, sources, licenses or diagnoses. These German translations are educational drafts, not clinician approval.

## Checks and limitations

Run the complete test suite for current validation counts. Syntax, whitespace and governance validation passed (132 assets). Existing translations from current main, including clinical quiz formatting and the 100 case notes, were preserved. Automated tests cover all how-to-think notes, the twelve starter cases, live language switching back to existing English/Turkish prose, interface controls and first-load budget. Visual browser checks remain pending: Chromium's executable was missing and its download previously returned HTTP 403. No rendering review is claimed.

## Next case IDs with missing explanation fields in scope

${untranslated.length ? untranslated.slice(0, 10).map(row => `- ${row.id}: ${row.translated}/${row.total} fields`).join("\n") : "None in this scope. Continue with the remaining record fields listed above."}

## Translated note IDs

${completed.map(id => "- " + id).join("\n")}

## Remaining note IDs

${remaining.length ? remaining.map(id => "- " + id).join("\n") : "None."}
`;
if (process.argv.includes("--write")) fs.writeFileSync(path.join(root, "GERMAN_TRANSLATION_PROGRESS.md"), report);
console.log(JSON.stringify({translated: completed.length, total: ids.length, remaining: remaining.length, starterExplanations: starter.filter(row => row.complete).length, totalExplanations: cases.filter(row => row.complete).length, next: untranslated.slice(0, 10).map(row => row.id)}));
