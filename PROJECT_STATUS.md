# Docutis Project Status

**Snapshot date:** 2026-12-26  
**Active integration branch:** `feature/docutis-academy-phase2-1` (based on `main` at `01c1ae4`)  
**Deployment policy:** Hold merge to `main` and production deployment pending explicit owner approval after review.

---

## 1. Current Registry & Content Metrics

| Metric | Current Count | Source of Truth |
| --- | --- | --- |
| Core condition records | 65 | `data.js` |
| Lazy-loaded outpatient records | 35 | `outpatient-data.js` |
| Clinical cases (complete Focus-compatible library) | 223 | `case-index.js` + `case-chunks/*.js` |
| — Clinical-only cases | 65 | `case-index.js` |
| — Dermoscopy-only cases | 41 | `case-index.js` |
| — Verified clinical + dermoscopy pairs | 115 (90 `same_lesion_confirmed`, 25 `source_documented_pair`) | `case-index.js` (`pairProvenance`) |
| — Dermoscopy + histopathology cases | 2 (histopathology withheld pre-reveal in Focus) | `case-index.js` |
| Stored case image records | 340 | `case-data.js` / `case-chunks/*.js` |
| Canonical dermoscopic/clinical patterns | 45 | `pattern-data.js` |
| Clinical reasoning drafts (`how-to-think`) | 223 (EN/TR drafts; clinician review required) | `how-to-think-data.js` |
| Oncology follow-up protocols | 7 | `followup-data.js` |
| Praxis chapters / patient handouts | 92 / 18 | `praxis-catalog-data.js` |
| Public clinical review register (`review-status.json`) | 255 units (4 reviewed, 250 review required, 1 review invalidated) | `review-status.json` |

---

## 2. Phase 2.1 Completion Summary

| Task | Status | Summary |
| --- | --- | --- |
| **Task 1 — Clean technical baseline** | Completed | Diagnosed root causes of `tests/de-ui-chrome.test.js` and `tests/en-tr-german-ui.test.js`, added German `<link rel="preload">` in `index.html`, replaced brittle fixed sleeps with deterministic `Page.loadEventFired` and locale/DOM readiness waits, and reduced `en-tr-german-ui.test.js` runtime from ~136s (timeout-prone) to ~32s. Full 679/679 baseline suite passes cleanly under `CI=true`. |
| **Task 2 — Production Docutis Focus** | Completed | Built `focus-app.js` on production loaders across all 223 cases with 6 case-set modes, verified pair compare, optional confidence, bookmarks, improved mobile feedback discoverability, strict pre-reveal anti-leakage, and Atlas blind-stat exclusion. |
| **Task 3 — Production Docutis Atlas** | Completed | Built reusable data-driven `atlas-app.js` with flagship Cutaneous Melanoma (`cutaneous-melanoma`) page covering all 13 sections, multi-image verified gallery, sticky/mobile TOC, pattern modals, related cases, and review status. |
| **Task 4 — Shared image viewer** | Completed | Consolidated Academy Pro and Phase 2 viewer into `image-viewer.js` (`window.DOCUTIS_VIEWER`) with independent scaling, pan/zoom, touch pinch, magnifier, fullscreen modal, light/dark canvas, keyboard controls, unfiltered photography, and verified-only annotation infrastructure. |
| **Task 5 — Learning continuity** | Completed | Built `academy-continuity.js` supporting `Case → Feedback → Disease Atlas → Dermoscopic Pattern → Related Case → Return to original session`, preserving case, answer, reveal state, confidence, progress, language, theme, bookmarks, and history across back navigation and refresh. |
| **Task 6 — Structured educational feedback & backlog** | Completed | Implemented 5-question evidence-backed reasoning framework in `focus-app.js` (`buildFeedbackModel`) and generated [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md). |
| **Task 7 — Permanent project documentation** | Completed | Created/updated all 8 permanent project documents plus `CLINICAL_REVIEW_BACKLOG.md`. |
| **Task 8 — Quality assurance** | Completed | Full 684/684 CI suite passing (`CI=true`), 16/16 validation scripts passing, EN/TR/DE × light/dark × 320–1920px zero-overflow verified, before/after screenshots captured. |
| **Task 9 — Delivery** | Ready for Review (PR Open) | Isolated on `feature/docutis-academy-phase2-1` with small reviewable commits; PR opened against `main` without merging or deploying. |

---

## 3. Known Limitations & Open Clinical Gates

- **Real-device testing unavailable in remote CI:** Headless Chrome mobile/touch emulation was verified, but physical iPhone Safari, Android Chrome, VoiceOver, NVDA, and Switch Control testing must be performed on real hardware before final release.
- **Clinical review pending:** 250/255 governance units, all 223 cases, all 45 patterns, and all 189 cases lacking case-specific `whyNot` differential explanations remain clinician review required (tracked in [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md)).
- **Verified annotations:** `DOCUTIS_VIEWER.verifiedAnnotations` is intentionally empty until dermatologist-verified natural-pixel coordinates are curated and reviewed.
- **Remaining flagship Atlas pages:** Five of the six planned flagship Atlas pages (BCC, melanocytic naevus, seborrhoeic keratosis, lentigo maligna, actinic keratosis) are supported structurally by the reusable template and queued for Phase 2.2 curation and review.
