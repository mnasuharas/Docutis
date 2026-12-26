# Progress

## Version 2.3.4 (2026-12-26): closing

| Task | Result |
|---|---|
| Integrity | 109 active cases and the archived p23-059: images, hashes, texts, licences and references checked, 0 problems |
| Candidacy rule | A, B, C and patch tests with documented clinical relevance; D out. Computed outside the reviewed content |
| Independence | Clinical approval, image licence and privacy are separate gates, covered by tests |
| Earlier decisions | All 110 content, language and privacy fingerprints are identical to 2.3.3.1 |
| First session | Ten strongest GREEN A/B cases without open licence or privacy question; cases of minors come later |
| Production | Two open pull requests, not merged: #317 (`case-d20261224-12`) and #318 (confirmation methods) |

No clinician approval exists. This closes the work package; no further phase was started.

## Version 2.3.3.1 (2026-12-26): single clinician approval

| Task | Result |
|---|---|
| Approval rule | One clinician for A, B and C; additional opinions are optional and never block. D cannot be approved. Replaces every earlier two-clinician instruction |
| Production export | Kept separate and strict: GREEN, privacy clearance, three language reviews, no open flag, accepted confirmation method |
| Reconciliation | Merged with 92df60c without rewriting history; its export checks and texts are kept, together with stable reviewer IDs, evidence, migration and archive handling of 2.3.3 |
| Migration from 2.3.3 | Active: 109 of 109 unchanged. Archive: 1 of 1 unchanged |
| Migration from 2.3.2 | Active: 95 unchanged, 14 need a new review. Archive: 1 of 1 unchanged |
| Ethics waivers | New evidence category; audit of 50 existing cases in the private package; no case cleared or removed |
| `case-d20261224-12` | Correction prepared on a separate branch, not deployed |


## Version 2.3.3 (2026-12-26): quality and governance

| Task | Result |
|---|---|
| A Existing case | The production counterpart of p23-059 was audited separately; written recommendation in the private package; production unchanged |
| B Author correspondence | 31 private drafts for 34 of the 42 YELLOW cases; for 8 cases the open question is not one an author can answer. Nothing was sent |
| C Two-clinician workflow | Stable reviewer IDs, separate sessions, hidden earlier decisions, conflict and resolution records, no duplicate approvals |
| D Evidence | All 315 recorded general statements and all 109 take-home messages now have a full-text passage; 14 cases changed. Matching was AI-assisted and needs clinician confirmation |
| E Migration | Browser records and export files of 2.3.1 and 2.3.2 are accepted; approvals of unchanged cases stay valid (95 active and the archived one) |
| Pool | p23-059 excluded, history kept: 109 candidates |

No clinician approval exists. The two-clinician rule of this version was replaced in 2.3.3.1.

## Version 2.3.2 (2026-12-26): review and publication preparation

| Task | Result |
|---|---|
| A Dashboard | Offline review dashboard for all 110 cases; production review policy reused unchanged; second-clinician rule, invalidation, export, import and recovery tested |
| B Queues | 24 / 33 / 7 / 42 / 4 cases, no case twice; first session of ten |
| C Evidence audit | The 94 weak general statements were searched again in open-access full texts. 41 were reworded or narrowed. 91 now have a matching passage, 3 are partly supported and stay marked. Matching was AI-assisted and needs clinician confirmation |
| D Language and quality | All 110 cases read in Turkish and German, 735 text edits logged. Same rubric: mean 88.1 → 88.7, cases at 90 or more 40 → 42 |
| Low-resolution case | p23-084: no larger original found |
| Face cases | Tighter crop proposed for all eight; privacy status unchanged |

No clinician approval exists. Not done: review by a human clinician; AWMF register (blocked in this environment); contact with authors.

## Version 2.3.1

Branch `content/blickdiagnosen-general-dermatology-phase23`.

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
