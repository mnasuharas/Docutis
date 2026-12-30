# Docutis Development Roadmap

**Last updated:** 2026-12-26

This roadmap establishes the authoritative 18-item long-term product and clinical development trajectory for **Docutis** and **Docutis Academy**. For live auto-generated registry counts and historical Goal 1–33 release records, see [ROADMAP.md](ROADMAP.md).

## Status Legend

- **Deployed in `main`:** Merged into `main` and live in production.
- **Integrated — Release Candidate (Pending Approval / Merge):** Implemented and validated on `integration/docutis-academy-phase2-2-1`, awaiting explicit owner approval to merge into `main`.
- **Approved:** Endorsed in product direction and queued for upcoming engineering phases.
- **Proposed:** Planned roadmap item requiring scoped design and/or technical specification before implementation.
- **Awaiting Clinical Review:** Requires dermatology clinician attestation under [MEDICAL_GOVERNANCE.md](MEDICAL_GOVERNANCE.md) and [REVIEW_SCHEMA.md](REVIEW_SCHEMA.md).
- **Awaiting Clinical & Regulatory Review:** Requires explicit clinical safety and medical-device regulatory boundary review before production release.

---

## 18-Point Long-Term Roadmap

| # | Roadmap Initiative | Phase | Current Status | Key Dependencies & Governance Gates |
| --- | --- | --- | --- | --- |
| 1 | **Focus and Atlas production integration** | Phase 2.1 → 2.2.1 | **Integrated — Release Candidate (Pending Approval / Merge)** | Built on production loaders, shared `image-viewer.js`, `learning-history.js` (v2), `academy-continuity.js`, and Blickdiagnosen round-return integration on `integration/docutis-academy-phase2-2-1`. |
| 2 | **Six flagship disease pages** (melanoma, basal cell carcinoma, melanocytic naevus, seborrhoeic keratosis, lentigo maligna, actinic keratosis) | Phase 2.1 → 2.2.1 | **Integrated — Release Candidate (Pending Approval / Merge)** | All 6 flagship pages live in `atlas-app.js` with flagship switcher, separate Clinical/Dermoscopic galleries, disease-specific Focus queues (without premature answer exposure), 5 contrastive pairs (`contrastive-app.js`), and honest omission of unsupported sections. |
| 3 | **Interactive Dermoscopy Atlas** | Phase 2.2 → 2.2.1 | **Integrated — Release Candidate (Pending Approval / Merge)** | All 45 canonical patterns (`pattern-data.js`) integrated into `dermoscopy-atlas-app.js` with search, strict role/modality separation (34 patterns with eligible observation-linked examples across 76 case links), reusable detail page, verified examples via `image-viewer.js`, and full session continuity. Future: dermoscopic structure library expansion. |
| 4 | **Verified dermoscopic annotations and histopathological correlates** | Phase 2.2 → 3.1 | **Infrastructure Integrated / Awaiting Clinical Review** | Multi-primitive natural-pixel engine (`point`, `arrow`, `polyline`, `polygon`, `path`), image-version-bound local draft workbench (`annotation-workbench.html`), and undo/redo/JSON export completed in Phase 2.2.1. Production `verifiedAnnotations` remains empty by design until dermatologist-authored ROIs and histopathology correlates are clinician-approved. |
| 5 | **Pattern Recognition Lab** | Phase 3.2 | **Implemented — Pending Owner Review** | `pattern-lab-app.js` links the existing pattern exercises and adds an Observe → Identify → Reveal → Compare → Transfer round on stored contrast pairs, with the shared viewer and learning-continuity session. The subtle-clue, pattern-context and pink-lesion apps keep their own image frames. Verified annotations stay empty until clinician-approved. |
| 6 | **Case-specific differential diagnosis education** | Phase 2.1 → 2.2.1 → 3.3 | **10-Case Pilot & Review Workbench Integrated / Awaiting Clinical Review** | 5-question framework live in Focus; trilingual (EN/TR/DE) 10-case melanoma/melanocytic reasoning quality pilot (`reasoning-pilot-data.js`) with explicit provenance tiers, versioned local Clinician Review Workbench (`clinician-review-workbench.html`), and read-only preflight validator (`scripts/validate-local-review.js`) integrated. Remaining 189 cases missing `whyNot` stay queued in [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md). |
| 7 | **Local spaced repetition** | Phase 3.4 | **Approved** | Expand existing `weak-spot.js` and `learning-history.js` v2 into configurable local review intervals with full local export/reset and zero server dependency. |
| 8 | **Personal learning dashboard and mistake library** | Phase 3.5 | **Proposed** | Local-only summary of blind Focus and Blickdiagnosen attempts, missed differential pairs, and bookmarked revision cases (strictly excluding previously exposed cases from blind accuracy). |
| 9 | **Diagnostic confidence analysis** | Phase 3.6 | **Proposed** | Calibration views pairing optional Focus and Blickdiagnosen confidence (`low`/`mid`/`high`) with blind outcomes locally — strictly educational reflection, never grading or certification. |
| 10 | **Blickdiagnosen (Quick 5, Quick 10, Daily Case, Timed & Exam Modes)** | Deployed (`#307`) → Phase 2.2.1 → 3.7 | **Deployed in `main` (62 cases); Focus/History Integration Ready; Expansion to 150 Cases Proposed** | Already deployed in `main` (`#307`: 62 cases, 20 diagnoses, 48 paired clinical+dermoscopic cases, Quick 5/10, daily case, timed first impression, examination mode, confidence, mistake review). Phase 2.2.1 integrates shared v2 learning history and Blickdiagnosen ↔ Focus round-return continuity. Long-term goal: expand Blickdiagnosen toward 150 cases plus general dermatology case expansion. |
| 11 | **Dermatology calculator centre** | Phase 4.1 | **Awaiting Clinical Review** | Consolidate and clinically validate scoring tools (e.g., existing FTU calculator, melanoma staging helper, PASI/EASI/SCORAD/DLQI/BSA) with primary guideline citations and transparent formula tests. |
| 12 | **Multilingual printable patient handouts** | Phase 4.2 | **Awaiting Clinical Review** | Extend the 18 existing `praxis.html` handouts across EN/TR/DE with clinician-approved plain-language copy and print-ready layout before any patient distribution. |
| 13 | **Poliklinik improvements** | Phase 4.3 | **Approved** | Search-position restoration, red-flag separation, preserved chapter ID across language switches, and tighter cross-linking with Docutis Atlas disease pages. |
| 14 | **Case of the day and spoiler-free sharing** | Phase 4.4 | **Proposed** | Extend Blickdiagnosen daily case selection with spoiler-free URLs/OG metadata that never leak the diagnosis in previews. |
| 15 | **Structured dermatology resident learning pathways** | Phase 5.1 | **Proposed / Awaiting Clinical Review** | Curated multi-week study tracks mapped by clinical complexity (melanocytic, keratinocytic, inflammatory, acral/nail/mucosal, paediatric, Fitzpatrick IV–VI). |
| 16 | **Facharztprüfung preparation** | Phase 5.2 | **Proposed / Awaiting Clinical Review** | Structured oral-exam style clinical vignette and differential-reasoning drills aligned with German *Weiterbildungsordnung Dermatologie* topics. |
| 17 | **German Dermatology Trainer** | Phase 5.3 | **Proposed / Awaiting Clinical Review** | Dedicated German medical terminology, *Befundbeschreibung*, S3-Leitlinie terminology, and *Nachsorge* mastery workflows for international physicians practising in Germany. |
| 18 | **Future educational integration with Docutis Vision** | Phase 6.0 | **Awaiting Clinical & Regulatory Review** | Exploratory educational bridge only. Must maintain strict separation between educational Docutis Academy software and any regulated medical-device/AI diagnostic boundary (MDR/FDA/regulatory compliance). |

---

## Sequencing Rule

Roadmap items 2 through 18 are documented for long-term alignment and **must not** be implemented speculatively ahead of their approved phase or without satisfying their clinical/regulatory review gates.
