# Docutis Project Status

**Snapshot date:** 2026-12-26
**Active release-candidate branch:** `integration/docutis-academy-phase2-2-1` (target: `main` at `d562b25`)
**Superseded PRs once merged (kept open until owner decision):** `#305` (Phase 2.1), `#306` (Phase 2.2 PR A), `#310` (Phase 2.2 PR B), `#311` (Phase 2.2 PR C)
**Deployment policy:** Hold merge to `main` and production deployment pending explicit owner authorization after review.

---

## 1. Deployed vs. Integrated Release-Candidate Status

| Category | Status | Scope |
| --- | --- | --- |
| **Currently deployed in `main`** | Live (`d562b25`) | Blickdiagnosen (`#307`: 62 cases, 20 diagnoses, 48 paired cases, Quick 5/10, Daily, Timed, Exam), topic-grouped module navigation (`#308`), case pattern loading fix (`#309`), reference library (65 core + 35 outpatient), 223 cases, 45 patterns, 7 follow-up protocols. |
| **Integrated & tested (unpublished)** | Release candidate (`integration/docutis-academy-phase2-2-1`) | Docutis Focus (all 223 cases), 6 Flagship Disease Atlas pages, 5 Contrastive Diagnostic Comparisons, Interactive Dermoscopy Atlas (45 patterns; 34 with eligible observation-linked examples across 76 case links), Shared Image Viewer (`image-viewer.js`), Shared Learning History v2 (`learning-history.js`), Blickdiagnosen ↔ Focus round-return continuity, Image-version-bound Local Annotation Workbench (`annotation-workbench.html`), Versioned Local Clinician Review Workbench (`clinician-review-workbench.html`) + read-only validator (`scripts/validate-local-review.js`), Trilingual 10-case Clinical Reasoning Quality Pilot (`reasoning-pilot-data.js`). |
| **Pending human clinician review** | Unchanged (`review-status.json` untouched) | 250/255 public governance units (`review required`), 1 `review invalidated`, 10-case reasoning pilot drafts, 189 cases missing case-specific `whyNot`, unsupported Flagship Atlas sections, 0/340 published image annotations. |

---

## 2. Current Registry & Content Metrics

| Metric | Current Count | Source of Truth |
| --- | --- | --- |
| Core condition records / outpatient records | 65 / 35 | `data.js`, `outpatient-data.js` |
| Flagship Docutis Atlas pages | 6 (Melanoma, BCC, Melanocytic Naevus, Seborrhoeic Keratosis, Lentigo Maligna, Actinic Keratosis) | `atlas-app.js` |
| Priority contrastive learning pairs | 5 (all backed by verified paired repository cases) | `contrastive-app.js` |
| Clinical cases (complete Focus-compatible library) | 223 (65 clinical-only, 41 dermoscopy-only, 115 verified pairs, 2 dermoscopy+histopathology) | `case-index.js` + `case-chunks/*.js` |
| Blickdiagnosen pool | 62 cases, 20 diagnoses, 48 paired clinical+dermoscopic cases | `blick-pool.js` |
| Stored case image records | 340 | `case-data.js` / `case-chunks/*.js` |
| Canonical dermoscopic/clinical patterns | 45 (28 diagnostic structures, 12 descriptive morphology, 1 contextual, 4 frame artifacts; 34 with 76 eligible observation-linked case examples) | `pattern-data.js`, `dermoscopy-atlas-app.js` |
| Clinical reasoning quality pilot drafts | 10 representative melanoma/melanocytic cases (EN/TR/DE drafts; `clinician review required`) | `reasoning-pilot-data.js` |
| Public clinical review register (`review-status.json`) | 255 units (4 reviewed, 250 review required, 1 review invalidated — untouched by AI) | `review-status.json` |

---

## 3. Known Limitations & Open Clinical Gates

- **Browser emulation vs. physical hardware:** Headless Chromium, Playwright WebKit (`webkit-2388`, mobile `390×844` touch emulation), and Playwright Firefox (`firefox-1572`) were tested in this container, **but physical iPhone Safari, Android Chrome, VoiceOver, NVDA, and Switch Control testing cannot be performed in a remote container** and remain required on real hardware before final release.
- **Clinical review pending:** No AI agent has upgraded any clinical review status. All 250 `review required` public assets, the 10-case reasoning pilot, and all local draft annotations require independent human clinician review.
- **Flagship Atlas missing sections:** Unsupported sections remain honestly omitted and tracked in [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md).
