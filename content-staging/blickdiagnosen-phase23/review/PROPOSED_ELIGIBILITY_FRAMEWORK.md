# Verification categories in staging

Permanent owner decision: one human clinician approval is enough for A, B and C. D stays out. The matching production rule is proposed in a separate pull request (#318) and is not merged. The letters name the kind of proof; they are not a ranking.

| Category | Meaning | First 60 | New 50 | All |
|---|---|---:|---:|---:|
| A | Confirmed by histopathology | 12 | 2 | 14 |
| B | Suitable laboratory or microbiological confirmation, or a patch test | 17 | 14 | 31 |
| C | Documented clinical diagnosis; needs approval by one human clinician | 29 | 22 | 51 |
| D | Insufficient or uncertain verification (source label only) | 2 | 12 | 14 |

- No case has a clinician approval yet. AI review does not count as an approval, so every C case is pending.
- Category describes the report in the source. Some A and B cases carry a note, for example when the biopsy came from another site or the proof is reported for the whole study group (`verification` and `issues` in `CLINICAL_REVIEW_QUEUE.csv`).
- D cases are not eligible until stronger evidence supports reclassification.
- C and D must not be used for suspected malignancy.

## Publication candidacy

A case becomes a candidate only when every row is met. No row can replace another.

| Check | Requirement |
|---|---|
| Confirmation method | A, B or C; for a patch test, the source must document its link to the clinical diagnosis |
| Clinical approval | One human clinician, for the exact content version |
| Languages | Turkish, German and English each reviewed |
| Image licence | CC BY 4.0, CC BY-SA 4.0, CC0 1.0 or public domain, with no exception for the figure |
| Consent and privacy | GREEN, a positive privacy decision, no unresolved face question |
| Pool | Not archived, no open flag |

- The method is always shown as recorded: histopathology, laboratory test, patch test or clinical diagnosis.
- Exposure, timing, contact area or improvement after avoidance can document the link of a patch test. All four patch-test cases have such a passage. Three of them stay YELLOW for other reasons.
- By method alone, 96 of the 110 records qualify: A 14, laboratory 27, patch test 4, C 51. The archived case is category D and stays out of the pool.

## Uncertainty

Option text: "The image alone is insufficient for a reliable diagnosis." All 20 cases marked in version 2.3.0 were reviewed one by one, and 15 new cases were added.

| Decision | First 60 | New 50 |
|---|---:|---:|
| Insufficient image is the defensible answer | 6 | 8 |
| Offered as an extra option | 9 | 7 |
| Option withdrawn: the image supports a most likely diagnosis | 5 | 0 |

Each of these 35 cases names the information that would settle the diagnosis. Every case shows two separate lines: how certain the source diagnosis is, and how much the image alone supports it.

## Consent light

| Light | Meaning |
|---|---|
| GREEN | CC BY 4.0 in the article file, no exception for the figure, consent names images, no open question found. Ready for final human review; **not** a legal or clinical approval |
| YELLOW | Consent does not name images, is limited in purpose, is worded unclearly, or part of a face is visible |
| RED | Quarantined, must not be used |

## Documented ethics waiver

Category: **DOCUMENTED ETHICS WAIVER — REVIEW REQUIRED**. It applies when an ethics committee formally waived individual consent. The waiver is neither a reason to reject a whole dataset nor a permission to publish.

| Evidence needed | Question |
|---|---|
| Original ethics committee decision | Committee, number and date; decision seen or only cited? |
| Scope of the waiver | Research use only, or publication as well? |
| Dataset publication authorisation | Who approved the release, and under which terms? |
| Image licence | Licence and version of each image |
| De-identification | Method in the source, plus a check of each image |
| Secondary educational reuse | Do the terms allow a public teaching website? |
| Remaining uncertainty | Open privacy and legal questions |

- Each item is recorded as documented, partial or open. A single partial or open item keeps the case unresolved.
- Unresolved cases are flagged for an individual decision by the clinician reviewer. Nothing is removed or cleared automatically.
- The category does not change the consent light. RED stays RED, and p23-059 stays archived.
