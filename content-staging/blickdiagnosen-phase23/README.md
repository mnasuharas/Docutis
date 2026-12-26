# Blickdiagnosen Phase 2.3: general dermatology staging package

Isolated content package. Nothing here is loaded by Docutis, registered as a case, deployed or clinically approved. All medical text is a **draft awaiting clinician review**. Educational material only; it does not replace professional judgment or current guidelines.

| File | Content |
|---|---|
| `EXISTING_CASE_AUDIT.csv` | The 118 clinical cases not yet used in Blickdiagnosen, classes A–D |
| `CONTENT_GAP_ANALYSIS.md`, `CONTENT_PLAN.md` | Coverage, gaps and next steps |
| `IMAGE_SOURCE_LEDGER.csv`, `LICENSE_AND_CONSENT_AUDIT.csv` | Source, licence, consent and privacy evidence per case |
| `DUPLICATE_REPORT.csv`, `REJECTED_CANDIDATES.csv` | Duplicate checks; rejected and quarantined figures |
| `QUALITY_ASSESSMENT.csv`, `CLINICAL_REVIEW_QUEUE.csv` | Internal score (not clinical validation) and review list |
| `review/PROPOSED_ELIGIBILITY_FRAMEWORK.md` | Proposal only; the production rule is unchanged |
| `INTEGRATION_GUIDE.md`, `PROGRESS.md`, `CONTINUATION.md` | Hand-over |
| `reports/YONETICI_RAPORU_TR.md` | Executive report in Turkish |

The repository is public. Photographs, `CANDIDATE_CASES.json`, `TRILINGUAL_CASE_CONTENT.json`, `cases/drafts/` and `preview/data.js` are therefore git-ignored and delivered only in the private package. In that package, open `preview/index.html` in a browser; no server is needed.

Checks: `python3 validation/validate_package.py` and `node validation/test_preview.js`.
