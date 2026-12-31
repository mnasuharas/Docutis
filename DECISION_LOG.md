# Docutis Architectural & Product Decision Log

**Last updated:** 2026-12-26

This log records durable architectural, UX, and medical-governance decisions so future contributors do not reverse established invariants or reintroduce solved failure modes.

---

## ADR-001 — Lightweight Dependency-Free Static Architecture
- **Status:** Accepted (Standing)
- **Decision:** Keep Docutis built on static HTML, CSS, and vanilla JavaScript compatible with GitHub Pages, with zero external runtime dependencies or build toolchains.
- **Rationale:** Guarantees long-term maintainability, fast offline Service Worker caching, transparent clinical auditing, and compliance with the <= 300 KB gzipped home first-load budget (`tests/first-load-budget.test.js`).

## ADR-002 — Deterministic Browser Readiness & German Locale Preload (Phase 2.1)
- **Status:** Accepted (2026-12-26)
- **Context:** `tests/de-ui-chrome.test.js` flaked under parallel CI load (`--test-concurrency=3`) when deferred scripts (`praxis.html`, `german-locale.js`, `german-reference-locale.js`) exceeded fixed 700–900ms sleeps. `tests/en-tr-german-ui.test.js` exceeded its 180s timeout due to 130 redundant full-page reloads with unconditional 450ms sleeps.
- **Decision:** Add a conditional `<link rel="preload">` for `german-locale.js` in `index.html` when `docutis-language === "de"` (mirroring Turkish preload without affecting EN/TR first load); replace fixed sleeps in both tests with CDP `Page.loadEventFired` and explicit DOM/locale readiness waits; use SPA `popstate` transitions after verifying initial deep-link cold load in `en-tr-german-ui.test.js`.
- **Consequences:** All 679 baseline tests pass deterministically (~59s total under `--test-concurrency=3`) without weakening any assertion or increasing timeouts.

## ADR-003 — Single Shared Clinical Image Viewer (`image-viewer.js`)
- **Status:** Accepted (2026-12-26)
- **Decision:** Consolidate Academy Pro modal zoom (`academy.js`) and Phase 2 Focus/Atlas viewer into one reusable `window.DOCUTIS_VIEWER` component (`image-viewer.js`).
- **Constraints:** Independent transform state per image ID; zero CSS filters on clinical photographs; `touch-action: pan-y` at 100% zoom so mobile vertical scroll is never trapped; verified-only annotation registry hidden before reveal.

## ADR-004 — Lazy-Loaded Production Focus & Atlas on Existing Data Loaders
- **Status:** Accepted (2026-12-26)
- **Decision:** Load `academy-continuity.js`, `focus-app.js`, `atlas-app.js`, and `academy-modules.css` on demand via `<template>` loaders (`DOCUTIS_LOAD_FOCUS`, `DOCUTIS_LOAD_ATLAS`), reading exclusively from `case-index.js`, `case-chunks/*.js`, `how-to-think-data.js`, `data.js`, `media-data.js`, `pattern-data.js`, and `weak-spot.js`.
- **Rationale:** Preserves the 10-stylesheet and <= 300 KB home first-load budget, eliminates duplicate clinical databases, and exposes all 223 production cases immediately in Focus.

## ADR-005 — Atlas Exposure Isolation From Blind Assessment Statistics
- **Status:** Accepted (2026-12-26)
- **Decision:** Track case IDs whose diagnoses are exposed via Atlas galleries, Atlas related-case cards, or pattern modals in `docutis-ac-atlas-revealed-v1` (`academy-continuity.js`). Exclude these cases from `DOCUTIS_WEAK_SPOT.record(...)` blind statistics in Focus and display a clear notice to the learner.
- **Rationale:** Prevents inflated blind diagnostic statistics and preserves honest weak-spot prioritization.

## ADR-006 — Evidence-Only Structured Educational Feedback
- **Status:** Accepted (2026-12-26)
- **Decision:** Structure Focus post-reveal feedback around five clinical reasoning questions (*Why this diagnosis?*, *Why not the alternatives?*, *Which clues matter?*, *Which findings are non-specific?*, *When is image-based differentiation insufficient?*) populated exclusively from existing supported case fields. Missing case-specific explanations are logged in [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md) rather than fabricated.

## ADR-007 — No Gamification & Local-Only Privacy
- **Status:** Accepted (Standing)
- **Decision:** Never add reward points, artificial consecutive-day counters, or achievement awards (enforced by `tests/no-gamification.test.js`). Store bookmarks strictly as opaque `caseId`s in `localStorage`, never storing clinical diagnoses, queries, or answers in bookmark keys.

## ADR-008 — Regulatory Separation for Future Docutis Vision
- **Status:** Accepted (2026-12-26)
- **Decision:** Any future bridge between Docutis Academy and Docutis Vision must remain strictly separated at both architectural and regulatory levels; educational modules must never present automated diagnostic scoring or clinical triage claims without formal clinical and regulatory clearance.

## ADR-009 — Lazy-Loaded Shared Image Viewer (`#viewerScripts` / `DOCUTIS_LOAD_VIEWER`)
- **Status:** Accepted (2026-12-26, Phase 2.2 PR B)
- **Context:** Expanding `image-viewer.js` to validate and render multi-primitive natural-pixel annotations (`point`, `arrow`, `polyline`, `polygon`, `path`) pushed eager home-page payload slightly above the 300 KB gzipped budget.
- **Decision:** Move `image-viewer.js` into `<template id="viewerScripts">` loaded on demand via `window.DOCUTIS_LOAD_VIEWER()` before opening Focus, Atlas, Contrastive Learning, Interactive Dermoscopy Atlas, or Academy Pro modals.
- **Consequences:** Keeps home first-load payload comfortably below 300 KB gzipped while preserving a single canonical viewer implementation across every module.

## ADR-010 — Strict Role & Modality Separation in Interactive Dermoscopy Atlas
- **Status:** Accepted (2026-12-26, Phase 2.2 PR B)
- **Decision:** In `dermoscopy-atlas-app.js`, separate all 45 canonical patterns explicitly into four non-overlapping roles (`diagnostic_structure`, `descriptive_morphology`, `contextual_feature`, `image_artifact_or_annotation`) and four modalities (`dermoscopic`, `clinical`, `both`, `none`). Frame artifacts never falsely link to diagnostic case queues.
- **Rationale:** Prevents conflating global patterns, local structures, colours, observation limits, and photographic artifacts (rulers, ink marks, arrows).

## ADR-011 — Draft-Isolated Annotation & Clinical Reasoning Provenance Model
- **Status:** Accepted (2026-12-26, Phase 2.2 PR B & C)
- **Decision:** Keep all unreviewed draft annotations (`docutis-draft-annotations-v1` in `localStorage`) and AI-drafted clinical reasoning (`reasoning-pilot-data.js`) strictly separated from production clinician-reviewed data (`DOCUTIS_VIEWER.verifiedAnnotations`, `review-status.json`). Require explicit provenance-tier tags (`source_documented`, `clinician_reviewed`, `draft_observation`, `disease_level`, `unavailable`) on every pilot statement and require human `docutis-human-clinical-review-v1` attestation via `clinician-review-workbench.html` before any decision is applied to `review-data.js`.

## ADR-012 — Shared Learning History v2 & Diagnostic Hint vs. Exposure Separation
- **Status:** Accepted (2026-12-26, Phase 2.2.1)
- **Decision:** Consolidate cross-module learning activity into `learning-history.js` (`docutis-learning-v2`) with backward-compatible migration from legacy `docutis-ac-atlas-revealed-v1`, `docutis-weak-spot-v1`, and `docutis-blick-v1` without fabricating dates or blind flags. Separate study hints (`hint`) from actual answer exposure (`answer`), and track real image visibility (`observe`) rather than marking every case in a disease-specific queue as seen on page load.

## ADR-013 — Image-Version-Bound Draft Annotations & Versioned Local Review History
- **Status:** Accepted (2026-12-26, Phase 2.2.1)
- **Decision:** Bind local draft annotations (`annotation-workbench.js`) to exact `imageId`, natural dimensions, and SHA-256 image digest; store local clinician review decisions (`clinician-review-policy.js`) as append-only versioned entries bound to both public `contentFingerprint` and local bundle digests; validate exported single-case candidate packets via read-only `scripts/validate-local-review.js`.

## ADR-014 — Verified Lesion Identity for Duplicate Case Records
- **Status:** Proposed (2026-12-26)
- **Context:** `case-g26-01` / `case-b20261202-12` and `case-g26-02` / `case-b20261202-13` show the same lesions (doi:10.3390/life14060659, Figure 2, panels a–b and c–d). Learning history keyed only by case id counted a second blind answer for a lesion the learner had already seen.
- **Decision:** Keep every case id and record. List confirmed duplicates by hand in `lesion-identity.js` with source, panels and basis, and resolve blindness, exposure, hints and session uniqueness through it. Never infer a link at run time from a shared article, figure, patient or diagnosis. If the list is missing, no answer counts as blind.
- **Consequences:** Stored events are append-only and keep the id that was answered. Histories saved before this change can hold one blind answer under each id of a pair; anything that totals blind answers must count the earliest one per lesion.

## ADR-015 — Sprechstunde Visits as Staged Consultations (Contract v2)
- **Status:** Proposed (2026-12-31)
- **Context:** Version 1 visits offered three questions and one decision. Medicines could not be identified, choices were elementary, and the discussion was the same whatever the learner did.
- **Decision:** One visit is one file with history, medicines, examination, investigations, several decisions, an optional review visit and a discussion built from the learner's own events. `sprechstunde/shared/contract.mjs` alone decides what each stage shows. Every clinical statement carries its basis (`guideline`, `consensus`, `conditional`, `interpretation`, `open`) and its places in the sources, and the evidence map is derived from the visits. The assessment of a choice may depend on what was asked, examined or tested. Emergencies answer each decision at once.
- **Consequences:** Session format 2 keeps only which version 1 visits were finished. The unconnected planner, journal and analysis modules, the teach-back statement and the separate companion files are removed. All earlier physician reviews of these visits count as made on older content. Grades of choices are drafts until a physician has answered the open decisions.

