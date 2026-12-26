# Blickdiagnosen Phase 2.3.2: clinical review package

Isolated content package with 110 candidates: 60 revised from version 2.3.0 and 50 new. Nothing here is loaded by Docutis, registered as a case, deployed or clinically approved. All medical text is a **draft awaiting clinician review**. Educational material only; it does not replace professional judgment or current guidelines.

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
| `SCORE_COMPARISON.csv` | Score in 2.3.1 and 2.3.2, same rubric |
| `INTEGRATION_GUIDE.md`, `PROGRESS.md`, `CONTINUATION.md` | Hand-over |
| `reports/YONETICI_RAPORU_TR.md` | Executive report in Turkish |

The repository is public. Photographs, case texts, consent wording, evidence audits, review queues and all dashboard data are git-ignored and delivered only in the private package. Review decisions stay in the reviewer's browser and export files; never commit them. In the private package, open `INCELEMEYI_BASLAT.html` in Chrome or Edge; no server is needed.

## Review contract

Clinical decisions use `clinician-review-policy.js` from `origin/main` (b7ef312), copied unchanged to `dashboard/vendor/`, as is the shared image viewer. APPROVE is stored as `approved`, REQUEST CORRECTION as `changes_requested`, REJECT as `rejected`. Each decision binds to the hash of the image bytes, all trilingual text, options, evidence passages and references. Edits, language reviews, privacy decisions, flags and private notes are separate append-only events. Privacy status is never part of a clinical approval and cannot be upgraded in the dashboard.

Checks (need the private files): `python3 validation/validate_package.py`, `node validation/test_dashboard.js` (parts 1 to 4 can run in parallel) and `node validation/test_preview.js`.
