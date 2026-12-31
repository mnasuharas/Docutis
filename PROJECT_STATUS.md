# Docutis Project Status

**Snapshot date:** 2026-12-29
**Production branch:** `main` (GitHub Pages: `https://mnasuharas.github.io/Docutis/`)

---

## 1. Live Modules on `main`

| Section | Entry Point | Scope |
| --- | --- | --- |
| **Academy 3.0 / Facharzttraining** | `facharzt.html` | Trilingual (DE/TR/EN) dermatology board preparation with 752 draft questions, 20 progressive oral-board scenarios, timed examination simulation, adaptive review, exam results, and comparable exam history. |
| **Illustrated Diagnosis Pages** | `diagnosis.html` | 9 image-led diagnosis pages (`cutaneous-melanoma`, `basal-cell-carcinoma`, `acral-melanoma`, `seborrheic-keratosis`, `cutaneous-squamous-cell-carcinoma`, `dermatofibroma`, `actinic-keratosis`, `squamous-cell-carcinoma-in-situ`, `lentigo-maligna`) with side-by-side clinical/dermoscopic pairs, mimic comparisons, practice quizzes, follow-up tables, and per-image CC BY 4.0 attributions. |
| **Guided Dermoscopy & Case Training** | `index.html` | Guided dermoscopy workflow, Pink Lesion Practice (9 matched histology-linked cases with German question labels), In Situ Hunter, Contrastive Learning, Transfer Practice, and Blickdiagnosen (`blickdiagnosen.html`). |
| **Pattern Recognition Lab** | `index.html#patternLabModule` | Entry point for the existing pattern exercises with a five-step round (Observe, Identify, Reveal, Compare, Transfer) on stored contrast pairs. Phase 3.2, pending owner review. |
| **Fine Distinctions** | `vergleich.html` | 13 pairs of look-alike diagnoses in 60 clinical photographs with a transfer check on new photos and local spaced repetition. 50 new photographs approved for free Academy use. Clinical content remains a teaching draft. |
| **Docutis Focus** | `index.html` | Blind case-practice stream covering the 223-case library (`case-index.js`, `case-chunks/*.js`) with shared image viewer (`image-viewer.js`) and learning continuity (`academy-continuity.js`). |
| **Docutis Atlas** | `index.html` | Flagship disease atlas pages and interactive dermoscopy pattern atlas (45 canonical patterns in `pattern-data.js`). |
| **Sprechstunde** | `consultations.html` | 12 invented trilingual outpatient consultations with history, identifiable medicines, examination, investigations, several decisions, review visit and senior discussion. Clinical content is an unreviewed teaching draft. Version 2 pending owner review. |
| **Praxis** | `praxis.html` | Practical dermatology reference tools including tumor follow-up (`followup-data.js`, 7 protocols), biopsy/excision guidance, and topical therapy/FTU guide (INN names only). |
| **Scores** | `scores.html` | Interactive dermatology scoring calculators in EN/TR/DE. |

---

## 2. Current Consolidation Changes

- **Exam feedback (`fach/exam-results.mjs`):** Separated actual wrong answers (`wrong`) from unanswered/blank items (`open`) in field sorting, repeated-error detection, single-item error notes, and field status labels; sample size is evaluated using answered questions (`attempted`), with time-pressure context when time expires.
- **Per-image attribution (`scripts/diagnosis-pages.js`, `diagnosis-page.js`, `diagnosis-page-words.js`, `diagnosis-pages/*.js`):** Generated separate clinical and dermoscopic attributions using recorded `case-data.js` and `image-registry.json` metadata, linking each ISIC image to its individual ISIC archive URL, linking `CC BY 4.0` to `https://creativecommons.org/licenses/by/4.0/`, and deriving modification statements from recorded crop/re-encoding metadata while keeping quiz credits hidden until reveal.
- **German Pink Lesion Practice labels (`pink-case-app.js`, `tests/pink-case.test.js`, `GERMAN_TRANSLATION_PROGRESS.md`):** Integrated the ten German exercise question labels from `#350` without altering EN/TR wording, answers, or clinical data.
- **Cache & service worker (`sw.js`, `diagnosis.html`, `index.html`, `facharzt.html`, `fach/app.mjs`):** Updated service worker `VERSION` (`docutis-sw-consolidation-20261229`) and refreshed `?v=` cache stamps for all changed assets.

---

## 3. Core Content Metrics

| Metric | Count | Source |
| --- | --- | --- |
| Reference condition records | 100 | `data.js` |
| Clinical cases | 223 (115 verified clinical+dermoscopic pairs) | `case-index.js`, `case-chunks/*.js` |
| Stored case image records | 340 | `case-data.js` |
| Canonical dermoscopic/clinical patterns | 45 | `pattern-data.js` |
| Illustrated diagnosis pages | 9 | `diagnosis-pages/*.js` |
| Tumor follow-up protocols | 7 | `followup-data.js` |
| Facharzttraining question bank (drafts) | 752 | `fach/data.mjs` |

---

## 4. Open Pull Requests Kept Separate

- **`#343` (`integration/guided-dermoscopy-2-2`):** Guided Dermoscopy 2.2 integration branch — kept open separately for independent evaluation.
- **`#346` (`feat/nevus-image-page`):** Draft image-led melanocytic nevus page — kept open separately.

---

## 5. Governance & Review State

- All educational content remains strictly educational and does not replace professional judgment or current clinical guidelines.
- `review-status.json`, `review-status.js`, and `review-status-cases.js` are maintained separately and are not upgraded by automated changes; draft clinical content remains marked as awaiting clinician review.
