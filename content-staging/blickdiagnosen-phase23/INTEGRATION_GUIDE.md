# Integration guide

For the developer of the live app, only **after** clinician approval. This package changes no production file.

1. Take only GREEN cases with current decisions in the dashboard export (`productionCandidates`, each in the packet format of `scripts/validate-local-review.js`). Clinical approval needs one clinician for A, B or C. It does not make a case eligible for production: the export lists a case only when every check passes, including privacy clearance, all three language reviews and the current production confirmation rule. C and patch-test cases are therefore not listed until the owner changes that rule. Never take YELLOW, RED, D or archived cases. Staging IDs `p23-001` to `p23-110` are provisional; assign production IDs. A new ID or field layout changes the fingerprint, so the clinician must confirm the final production record again in the production workbench.
2. Eleven records have an `existingCaseId`. Update these; do not create a second case or image.
3. Copy only approved photographs from the private package. Check SHA-256 against the ledger.
4. Map fields: `content.visibleMorphology` → `observations`; `sourceDiagnosticFindings` → `diagnosticGroundTruth.confirmationNotes`; `draftInterpretation` → `interpretations`; `alternatives` → `differentials[].teachingDistinction`; `takeHome` → `teachingPoints`; `source` and `gates` → image licence, consent and modification fields.
5. The app keeps English in records and Turkish/German in locale dictionaries. Add each sentence from the trilingual file there.
6. 61 diagnoses have no case in the library yet; check disease IDs in `atlasRelationship`.
7. Category D never qualifies. Category C and new patch-test cases need the rule from pull request #318; do not add them before it is merged. After that, a C case also needs its clinician approval in `review-status.json`.
8. The production pool is built as 5 rows with 4 answer groups. This package uses four named options per case, so either add cases to the groups or add per-case options. `uncertainty.role` tells whether "image alone is insufficient" is the preferred answer (`pref`) or only offered (`opt`).
9. Keep attribution, source title and licence link hidden until the answer. File names, alt text and patient line are neutral.
10. Update the ledger, service-worker cache and tests as in earlier batches, then test search, cards, details, links, keyboard and mobile width.

Existing-library findings for the owner: `case-b20261202-12` and `case-g26-01` show the same source lesion, as do `case-b20261202-13` and `case-g26-02`.
