# Verification categories in staging

Decided by the owner for Phase 2.3.1. **Staging only: the production rule (histopathology or laboratory test) is unchanged.** The letters name the kind of proof; they are not a ranking.

| Category | Meaning | First 60 | New 50 | All |
|---|---|---:|---:|---:|
| A | Confirmed by histopathology | 12 | 2 | 14 |
| B | Suitable laboratory, microbiological or patch test confirmation | 17 | 14 | 31 |
| C | Documented clinical diagnosis; needs approval by two independent human clinicians | 29 | 22 | 51 |
| D | Insufficient or uncertain verification (source label only) | 2 | 12 | 14 |

- No case has a clinician approval yet. AI review does not count as an approval, so every C case is pending.
- Category describes the report in the source. Some A and B cases carry a note, for example when the biopsy came from another site or the proof is reported for the whole study group (`verification` and `issues` in `CLINICAL_REVIEW_QUEUE.csv`).
- D cases are not eligible until better proof is found, or two clinicians agree and a dangerous mimic is excluded.
- C and D must not be used for suspected malignancy.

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
