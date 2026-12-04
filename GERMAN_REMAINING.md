# German translation status — 2026-12-04

German translation coverage is complete across all user-facing routes and modules (`Deutsch`), while clinical review remains separate (`clinician review required` / `ärztliche Prüfung erforderlich`). Educational disclaimers and version-bound review notices remain intact.

- All 121 main cases have German observations, interpretations, prompts, hints, teaching-point titles/text, synthesis, differential (`1161/1161`), management (`800/800`), confirmation (`363/363`), modality/title (`1303/1303`), image (`424/424`), and case-pattern (`248/248`) fields.
- All 236 source-study fields, 220 In Situ Hunter fields, 58 In Situ notes, 28 In Situ image fields, 92 Praxis chapters, 633 pattern-library fields, 105 follow-up fields, 80 subtle-clue fields, 54 training fields, 42 media fields, and all 8 detailed reference profiles (`0` unmatched strings) are translated. Turkish-only patient handouts are expressly marked and are not translation gaps.
- The reference guide has German educational drafts for all 65 condition records (`389/389` reference educational strings in scope, plus ICD-10/ICD-O site-coding notes), loaded on demand in German reference view. Existing English and Turkish source records, review decisions, citation titles, codes and source URLs are unchanged. German translations are educational drafts, not clinician attestations.

Run `node scripts/german-coverage.js`, `node scripts/german-case-coverage.js`, `node scripts/german-profile-coverage.js`, and `node scripts/german-unfinished.js` for automated counts, and `node --test tests/de-ui-chrome.test.js` for the headless Chrome rendered audit across routes.
