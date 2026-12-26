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
