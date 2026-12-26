# Progress

Last update: 2026-12-26. Version 2.3.1. Branch `content/blickdiagnosen-general-dermatology-phase23`.

| Task | Result |
|---|---|
| 1 Verification categories | All 110 assigned. A 14, B 31, C 51, D 14. No clinician approval exists |
| 2 Uncertainty | 20 cases reviewed singly: 6 preferred answer, 9 extra option, 5 option withdrawn. 15 of the new cases added |
| 3 Consent and licence | Seven separate fields per case. GREEN 64, YELLOW 42, RED 4. Sources of all 11 existing images reopened |
| 4 Image quality | 41 of 49 images replaced by the larger file in the publisher PDF. The 7 images below 300 px are now 341 to 1,107 px on the short side |
| 5 Medical audit | See below |
| 6–7 Expansion | 50 new candidates in 11 categories; all CC BY 4.0 |
| Duplicates | No duplicate among 110 images; two duplicate pairs in the existing library, known since 2.3.0 |
| Rejected or quarantined figures | 78 in total |

**Quarantined (RED):** p23-001, 006, 035, 059. The public sources do not settle the consent or label question; only the authors, the publisher or the dataset owner can.

**Score, same rubric as 2.3.0:** first 60 cases: mean 87.1 → 89.3, 17 → 28 at 90 or more. New 50: mean 86.8, 12 at 90 or more. Larger images explain most of the gain. Scores fell for some cases, because consent is now judged more strictly. The target of 90 was **not** reached for 70 cases. Common reasons: clinical diagnosis only, small image, open consent question.

**Medical audit:** for each of the 81 diagnoses three general statements (typical picture, pitfall, next step) were compared with open-access full texts: 178 supported, 61 partly, 4 without a passage. For 72 further alternative diagnoses the distinguishing feature was checked: 43 supported, 21 partly, 8 without a passage. The audit works at the level of the core statement, not of every sentence. A clinician must confirm all of it.

**Checks run:** `validate_package.py` (110 cases, 3,417 trilingual strings, 0 problems); `test_preview.js` (all cases, 3 languages, desktop and mobile, filters, keyboard; passed). All changes are inside the staging directory.

**Not done:** clinician review; full language edit of the first 60 cases (only single passages were corrected); review by native-speaking clinicians; contact with authors; licence version of the dataset image p23-060 (data.mendeley.com is blocked here); tinea pedis case; live-app tests, because no production file changed.
