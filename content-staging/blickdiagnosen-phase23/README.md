# Blickdiagnosen Phase 2.3.3: clinical review package

Isolated content package with 109 candidates in the pool: 59 revised from version 2.3.0 and 50 new. One further case (p23-059) is excluded and kept as an archive record. Nothing here is loaded by Docutis, registered as a case, deployed or clinically approved. All medical text is a **draft awaiting clinician review**. Educational material only; it does not replace professional judgment or current guidelines.

| File | Content |
|---|---|
| `EXISTING_CASE_AUDIT.csv` | The 118 clinical cases not yet used in Blickdiagnosen, classes A–D (from version 2.3.0) |
| `CONTENT_GAP_ANALYSIS.md`, `CONTENT_PLAN.md` | Coverage, gaps and next steps |
| `IMAGE_SOURCE_LEDGER.csv` | Source, licence, change history and hashes per image |
| `LICENSE_AND_CONSENT_AUDIT.csv` | Seven separate licence and consent fields, GREEN / YELLOW / RED |
| `IMAGE_QUALITY_COMPARISON.csv` | Image size in version 2.3.0 and now, and where the file came from |
| `DUPLICATE_REPORT.csv`, `REJECTED_CANDIDATES.csv` | Duplicate checks; rejected and quarantined figures |
| `QUALITY_ASSESSMENT.csv` | Internal score before and after (not clinical validation) |
| `CLINICAL_REVIEW_QUEUE.csv` | Review list with priority and room for two reviewers |
| `review/PROPOSED_ELIGIBILITY_FRAMEWORK.md` | Verification categories A–D as decided for staging |
| `INCELEMEYI_BASLAT.html`, `dashboard/` | Clinician review dashboard: local, offline, Turkish / German / English |
| `HEKIM_KILAVUZU_TR.md` | Instructions for the reviewing clinician (Turkish) |
| `SCORE_COMPARISON.csv` | Score in 2.3.2 and 2.3.3, same rubric |
| `INTEGRATION_GUIDE.md`, `PROGRESS.md`, `CONTINUATION.md` | Hand-over |
| `reports/YONETICI_RAPORU_TR.md` | Executive report in Turkish (full version in the private package) |

The repository is public. Photographs, case texts, author correspondence, consent wording, evidence audits, review queues and all dashboard data are git-ignored and delivered only in the private package. Review decisions stay in the reviewer's browser and export files; never commit them. In the private package, open `INCELEMEYI_BASLAT.html` in Chrome or Edge; no server is needed.

## Review contract

Clinical decisions use `clinician-review-policy.js` from `origin/main` (checked against 6f6fc48), copied unchanged to `dashboard/vendor/`, as is the shared image viewer. APPROVE is stored as `approved`, REQUEST CORRECTION as `changes_requested`, REJECT as `rejected`. Each decision binds to the hash of the image bytes, all trilingual text, options, evidence passages and references. Edits, language reviews, privacy decisions, flags and private notes are separate append-only events. Two-clinician cases: each reviewer has a stable identifier and an own session and draft. Decisions of others stay hidden until the reviewer has decided on the current version. Different decisions create a conflict that needs a written resolution and new matching decisions; a resolution is not an approval. Reviewer names are typed in locally and are **not authenticated**. Hiding is a workflow aid, not access control.

Version 2.3.3 reads the browser records and export files of versions 2.3.1 and 2.3.2. An approval stays valid when the content it was given for is unchanged. Older versions cannot read 2.3.3 export files.

Privacy status is never part of a clinical approval and cannot be upgraded in the dashboard.

Checks (need the private files): `python3 validation/validate_package.py`, `node validation/test_dashboard.js` (parts 1 to 4), `node validation/test_workflow.js` (parts 1 to 3), `node validation/test_migration.js <package> <part> <extracted 2.3.2 package>` (parts 1 and 2) and `node validation/test_preview.js`. Parts can run in parallel.
