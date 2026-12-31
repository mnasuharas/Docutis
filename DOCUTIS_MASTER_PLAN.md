# Docutis Master Plan

**Last updated:** 2026-12-26
**Scope:** Canonical architectural and strategic master plan for **Docutis** and **Docutis Academy**.

This document integrates the product vision, system architecture, medical governance, and multi-phase roadmap into a single operational blueprint. It complements — and does not duplicate — existing authoritative repository specifications:

- [PRODUCT_VISION.md](PRODUCT_VISION.md) — product mission, audience, and educational boundaries
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — visual language, typography, themes, and shared viewer standards
- [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) — 18-item phased roadmap with governance status
- [MEDICAL_GOVERNANCE.md](MEDICAL_GOVERNANCE.md) — clinical review, anti-leakage, licensing, and regulatory boundaries
- [PROJECT_STATUS.md](PROJECT_STATUS.md) — current production metrics, phase completion, and open gaps
- [DECISION_LOG.md](DECISION_LOG.md) — architectural and editorial decisions (ADR format)
- [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md) — structured case-specific explanation gaps awaiting clinician review
- Existing technical & governance references: [README.md](README.md), [ROADMAP.md](ROADMAP.md), [REVIEW_SCHEMA.md](REVIEW_SCHEMA.md), [MEDIA_GOVERNANCE.md](MEDIA_GOVERNANCE.md), [CASE_SCHEMA.md](CASE_SCHEMA.md), [PAIRED_MODALITY.md](PAIRED_MODALITY.md), [TRAINING_ELIGIBILITY.md](TRAINING_ELIGIBILITY.md), [AGENTS.md](AGENTS.md).

---

## 1. Strategic Pillars

Docutis is organized around four non-negotiable pillars:

1. **Image-First Active Learning (`Docutis Focus`)**
   Trainees and clinicians examine real clinical photographs, dermoscopic images, and verified same-lesion pairs before revealing diagnoses, supported by structured clinical reasoning and honest uncertainty boundaries.
2. **Editorial Clinical Knowledge (`Docutis Atlas` & `Reference Library`)**
   Reusable, data-driven disease pages anchored in traceable guidelines, verified multi-example image galleries, dermoscopic morphology, histopathology, differentials, and transparent review status.
3. **Structured Continuity & Local Mastery**
   A seamless, state-preserving learning loop:
   `Case (Focus) → Feedback → Disease Atlas → Dermoscopic Pattern → Related Case → Return to Original Session`
   backed strictly by local browser storage (`localStorage` / `sessionStorage`) with zero external tracking, zero accounts required, and zero gamified rewards.
4. **Medical Governance & Open-Source Lightweight Architecture**
   Static HTML, CSS, and vanilla JavaScript compatible with GitHub Pages; zero build tools or third-party runtime dependencies; strict separation between educational software and regulated clinical decision support (including any future **Docutis Vision** integration).

---

## 2. Production Technical Architecture (Phase 2.1, 2.2 & 2.2.1)

| Layer | Production Files | Responsibility |
| --- | --- | --- |
| **Shell & Routing** | `index.html`, `studio.js`, `academy.js`, `praxis.html`, `blickdiagnosen.html`, `blick.js`, `blick-pool.js` | Single-page module shell, topic-grouped module menu (`#308`), lazy-loading orchestration (`DOCUTIS_LOAD_VIEWER`, `DOCUTIS_LOAD_FOCUS`, `DOCUTIS_LOAD_ATLAS`, `DOCUTIS_LOAD_CONTRASTIVE`, `DOCUTIS_LOAD_DERM_ATLAS`), Blickdiagnosen (`#307`) ↔ Focus round-return continuity, trilingual switcher (EN/TR/DE), light/dark themes. |
| **Fine Distinctions** | `vergleich.html`, `vergleich-app.js`, `vergleich-engine.js`, `vergleich-data.js`, `vergleich-media.js` | Paired clinical photographs of look-alikes: page, tested rules, trilingual content and image credits in separate files. Own progress in `docutis-vergleich-v1`; library cases shown are marked as seen in the shared history. |
| **Data Loaders** | `case-loader.js`, `case-index.js`, `case-chunks/*.js`, `data.js`, `outpatient-data.js`, `media-data.js`, `pattern-data.js`, `followup-data.js`, `how-to-think-data.js`, `reasoning-pilot-data.js` | Single source of truth for all 223 cases, 340 case images, 115 verified pairs, 45 patterns, 65 core + 35 outpatient conditions, 7 follow-up protocols, and the trilingual 10-case unreviewed reasoning pilot draft. Zero duplicate clinical databases. |
| **Shared Image Viewer** | `image-viewer.js` (lazy via `#viewerScripts`), `academy.css` | Canonical pan/zoom, touch gestures, circular magnifier, fullscreen modal, light/dark canvas, keyboard controls, and verified-only multi-primitive natural-pixel annotation engine (`point`, `arrow`, `polyline`, `polygon`, `path`). |
| **Learning History & Continuity** | `learning-history.js`, `lesion-identity.js`, `academy-continuity.js`, `weak-spot.js` | Shared v2 learning history (`docutis-learning-v2`) with backward-compatible legacy migration; strict separation of blind attempts, study hints, and actual answer exposure; real image visibility tracking; session persistence across navigation/refresh/back button; disease-specific Focus queues. |
| **Docutis Focus** | `focus-app.js`, `academy-modules.css` | Image-first case practice across all 223 compatible cases, structured 5-question educational feedback framework, clearly-badged trilingual 10-case pilot draft disclosure, and anti-leakage protections. |
| **Docutis Atlas & Contrastive** | `atlas-app.js`, `contrastive-app.js`, `academy-modules.css` | Reusable data-driven disease template serving all 6 flagship diseases (melanoma, BCC, melanocytic naevus, seborrhoeic keratosis, lentigo maligna, actinic keratosis) with separate Clinical/Dermoscopic galleries, honest omission of unsupported sections, and 5 priority contrastive comparisons. |
| **Interactive Dermoscopy Atlas** | `dermoscopy-atlas-app.js`, `academy-modules.css` | Searchable, filterable library of all 45 canonical patterns strictly separating diagnostic structures, descriptive morphology, observation limits, and frame artifacts (34 patterns with 76 eligible observation-linked case examples), with reusable pattern detail pages and `Disease -> Pattern -> Example -> Case -> Session` continuity. |
| **Local Clinician Workbenches** | `annotation-workbench.html`, `annotation-workbench.js`, `clinician-review-workbench.html`, `clinician-review.js`, `clinician-review-policy.js`, `clinician-review-words.js`, `scripts/validate-local-review.js`, `academy-review.html` | Local-only static clinician tools for image-version-bound natural-pixel draft annotations and trilingual versioned case/annotation review compatible with `REVIEW_SCHEMA.md` (`docutis-human-clinical-review-v1`), strictly isolated from production registries with read-only preflight validation. |
| **Offline & Budgets** | `sw.js`, `tests/first-load-budget.test.js` | Stamped stale-while-revalidate asset caching, persistent image cache, shared Academy/Blick chunk reuse, strict <= 300 KB gzipped home first-load budget. |

---

## 3. Quality & Governance Gates

Every production change must pass all gates before merging to `main`:

1. **Automated Validation Scripts:** `scripts/case.js`, `scripts/pattern.js`, `scripts/paired-modality.js`, `scripts/clinical-review.js --validate`, `scripts/clinical-schema.js`, `scripts/follow-up.js`, `scripts/media.js`, `scripts/quiz.js`, `scripts/review-governance.js`, `scripts/project-docs.js --check`, `scripts/academy-review.js --check`.
2. **Full Dependency-Free Test Suite:** `CI=true node --test tests/*.test.js` (including language-leak sweeps in EN/TR/DE, first-load budget, service worker offline behavior, no-gamification checks, and Phase 2.1 integration tests).
3. **Medical & Licensing Integrity:** No fabricated clinical prose, no invented annotation coordinates, no unverified diagnostic answer keys, no colour filters on clinical photographs, and explicit review-required status until physician attestation is recorded in `review-data.js`.
4. **Explicit Approval Gate:** Integration branches require explicit owner review and approval prior to merging into `main` or deploying to GitHub Pages.
