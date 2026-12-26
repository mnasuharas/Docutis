# Integration guide

For the developer of the live app, only **after** clinician approval. This package changes no production file.

1. Take cases with a signed decision in `CLINICAL_REVIEW_QUEUE.csv`. Staging IDs `p23-001` to `p23-060` are provisional; assign production IDs.
2. Eleven records have an `existingCaseId`. Update these; do not create a second case or image.
3. Copy only approved photographs from the private package. Check SHA-256 against the ledger.
4. Map fields: `content.visibleMorphology` → `observations`; `sourceDiagnosticFindings` → `diagnosticGroundTruth.confirmationNotes`; `draftInterpretation` → `interpretations`; `alternatives` → `differentials[].teachingDistinction`; `takeHome` → `teachingPoints`; `source` and `gates` → image licence, consent and modification fields.
5. The app keeps English in records and Turkish/German in locale dictionaries. Add each sentence from the trilingual file there.
6. 26 diagnoses need a new disease ID; see `atlasRelationship`.
7. The 32 cases outside histology/laboratory confirmation need the owner's decision on the proposed framework first. Do not loosen the test to make them pass.
8. The production pool is built as 5 rows with 4 answer groups. This package uses four named options per case, so either add cases to the groups or add per-case options.
9. Keep attribution, source title and licence link hidden until the answer. File names, alt text and patient line are neutral.
10. Update the ledger, service-worker cache and tests as in earlier batches, then test search, cards, details, links, keyboard and mobile width.

Existing-library findings for the owner: `case-b20261202-12` and `case-g26-01` show the same source lesion, as do `case-b20261202-13` and `case-g26-02`.
