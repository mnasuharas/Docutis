# Progress

Last update: 2026-12-26. Branch `content/blickdiagnosen-general-dermatology-phase23`, started from `main` at d562b25.

| Step | Result |
|---|---|
| A Existing-case audit | 118 of 118: A 21, B 34, C 51, D 12 |
| B Gap analysis | Done |
| C Research | About 4,700 + 1,300 article hits; 3,483 full texts read by script; 1,152 figures screened as thumbnails; about 83 inspected closely |
| D Image quality | 60 staged; 7 below 300 px on the short side |
| E Duplicates | No new duplicate in 49 new images; 2 duplicate pairs found in the existing library |
| F–H Case records, reasoning, EN/TR/DE | 60 cases, 46 diagnoses; drafts only |
| I Local preview | Done and tested |

| Batch | Cases | State |
|---|---|---|
| 01 | p23-001 to 010 | drafted, checked |
| 02 | p23-011 to 020 | drafted, checked |
| 03 | p23-021 to 030 | drafted, checked |
| 04 | p23-031 to 040 | drafted, checked |
| 05 | p23-041 to 049 | drafted, checked; the tenth image was quarantined |
| 06 | p23-050 to 060 | existing images, new drafts |

**Status counts:** 28 cases meet the current histology/laboratory rule (25 new, 3 existing). 22 of these have no known image or consent problem. 32 need a decision on the proposed framework. 4 need consent clarification: p23-001, 006, 035, 059.
**Rejected or quarantined after close review:** 54 (45 rejected, 9 quarantined).
**Internal score:** 79–96, mean 87.1; 17 cases reach 90. Not clinical validation.

**Checks run:** `validate_package.py` (60 cases, 1,610 trilingual strings, 0 problems); `test_preview.js` (all cases, 3 languages, desktop and mobile, filters, keyboard; passed). All changes are inside the staging directory.

**Not done:** clinician review; native-speaker review; full-text reading of the disease-level references (bibliographic data only); Commons search (rate-limited); licence pages of existing records were not reopened; no live-app tests, because no production file changed.
