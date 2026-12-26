# Blickdiagnosen Phase 2.3.1: general dermatology staging package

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
| `INTEGRATION_GUIDE.md`, `PROGRESS.md`, `CONTINUATION.md` | Hand-over |
| `reports/YONETICI_RAPORU_TR.md` | Executive report in Turkish |

The repository is public. Photographs, case texts, consent wording, the open legal questions in detail, the medical reference audit and `preview/data.js` are therefore git-ignored and delivered only in the private package. In that package, open `preview/index.html` in a browser; no server is needed.

Checks: `python3 validation/validate_package.py` and `node validation/test_preview.js` (both need the private files).
