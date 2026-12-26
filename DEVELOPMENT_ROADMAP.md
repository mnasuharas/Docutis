# Docutis Development Roadmap

**Last updated:** 2026-12-26

This roadmap establishes the authoritative 18-item long-term product and clinical development trajectory for **Docutis** and **Docutis Academy**. For live auto-generated registry counts and historical Goal 1–33 release records, see [ROADMAP.md](ROADMAP.md).

## Status Legend

- **Completed (Pending Approval / Merge):** Implemented and tested on an integration branch, awaiting explicit owner approval to merge into `main`.
- **Approved:** Endorsed in product direction and queued for upcoming engineering phases.
- **Proposed:** Planned roadmap item requiring scoped design and/or technical specification before implementation.
- **Awaiting Clinical Review:** Requires dermatology clinician attestation under [MEDICAL_GOVERNANCE.md](MEDICAL_GOVERNANCE.md) and [REVIEW_SCHEMA.md](REVIEW_SCHEMA.md).
- **Awaiting Clinical & Regulatory Review:** Requires explicit clinical safety and medical-device regulatory boundary review before production release.

---

## 18-Point Long-Term Roadmap

| # | Roadmap Initiative | Phase | Current Status | Key Dependencies & Governance Gates |
| --- | --- | --- | --- | --- |
| 1 | **Focus and Atlas production integration** | Phase 2.1 | **Completed (Pending Approval / Merge)** | Built on production loaders, shared `image-viewer.js`, `academy-continuity.js`, and melanoma Atlas flagship on `feature/docutis-academy-phase2-1`. |
| 2 | **Six flagship disease pages** (melanoma, basal cell carcinoma, melanocytic naevus, seborrhoeic keratosis, lentigo maligna, actinic keratosis) | Phase 2.1 → 2.2 | **Completed (Pending Approval / Merge)** | All 6 flagship pages live in `atlas-app.js` with flagship switcher, separate Clinical/Dermoscopic galleries, disease-specific Focus queues, 5 contrastive pairs (`contrastive-app.js`), and honest omission of unsupported sections (PR A `#306`, dependent on PR `#305`). |
| 3 | **Interactive Dermoscopy Atlas** | Phase 2.2 | **Completed (Pending Approval / Merge)** | All 45 canonical patterns (`pattern-data.js`) integrated into `dermoscopy-atlas-app.js` with search, strict role/modality separation, reusable detail page, verified examples via `image-viewer.js`, and full session continuity (PR B `#310`). |
| 4 | **Verified dermoscopic annotations and histopathological correlates** | Phase 2.2 → 3.1 | **Infrastructure Ready / Awaiting Clinical Review** | Multi-primitive natural-pixel engine (`point`, `arrow`, `polyline`, `polygon`, `path`) and local draft workbench (`annotation-workbench.html`) completed in PR B (`#310`). Production `verifiedAnnotations` remains empty by design until dermatologist-authored ROIs and histopathology correlates are clinician-approved. |
| 5 | **Pattern Recognition Lab** | Phase 3.2 | **Approved** | Unify existing guided pattern, subtle-clue, contrast-lab, and pink-lesion modules onto the shared viewer and learning-continuity contract. |
| 6 | **Case-specific differential diagnosis education** | Phase 2.1 → 2.2 → 3.3 | **Pilot Completed / Awaiting Clinical Review** | 5-question framework live in Focus; 10-case melanoma/melanocytic reasoning quality pilot (`reasoning-pilot-data.js`) with explicit provenance tiers and local Clinician Review Workbench (`clinician-review-workbench.html`) completed in PR C. Remaining 189 cases missing `whyNot` stay queued in [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md). |
| 7 | **Local spaced repetition** | Phase 3.4 | **Approved** | Expand existing `weak-spot.js` priority queue into configurable local review intervals with full local export/reset and zero server dependency. |
| 8 | **Personal learning dashboard and mistake library** | Phase 3.5 | **Proposed** | Local-only summary of blind Focus attempts, missed differential pairs, and bookmarked revision cases (strictly excluding Atlas-exposed cases from blind accuracy). |
| 9 | **Diagnostic confidence analysis** | Phase 3.6 | **Proposed** | Calibration views pairing optional Focus confidence (`low`/`mid`/`high`) with blind outcomes locally — strictly educational reflection, never grading or certification. |
| 10 | **Five-case Blickdiagnose sessions** | Phase 3.7 | **Approved** | Short, focused 5-case visual-recognition sets leveraging case-ID queues and blind anti-leakage protections. |
| 11 | **Dermatology calculator centre** | Phase 4.1 | **Awaiting Clinical Review** | Consolidate and clinically validate scoring tools (e.g., existing FTU calculator, melanoma staging helper, PASI/EASI/SCORAD/DLQI/BSA) with primary guideline citations and transparent formula tests. |
| 12 | **Multilingual printable patient handouts** | Phase 4.2 | **Awaiting Clinical Review** | Extend the 18 existing `praxis.html` handouts across EN/TR/DE with clinician-approved plain-language copy and print-ready layout before any patient distribution. |
| 13 | **Poliklinik improvements** | Phase 4.3 | **Approved** | Search-position restoration, red-flag separation, preserved chapter ID across language switches, and tighter cross-linking with Docutis Atlas disease pages. |
| 14 | **Case of the day and spoiler-free sharing** | Phase 4.4 | **Proposed** | Deterministic daily case selection from verified blind-eligible pool plus spoiler-free URLs/OG metadata that never leak the diagnosis in previews. |
| 15 | **Structured dermatology resident learning pathways** | Phase 5.1 | **Proposed / Awaiting Clinical Review** | Curated multi-week study tracks mapped by clinical complexity (melanocytic, keratinocytic, inflammatory, acral/nail/mucosal, paediatric, Fitzpatrick IV–VI). |
| 16 | **Facharztprüfung preparation** | Phase 5.2 | **Proposed / Awaiting Clinical Review** | Structured oral-exam style clinical vignette and differential-reasoning drills aligned with German *Weiterbildungsordnung Dermatologie* topics. |
| 17 | **German Dermatology Trainer** | Phase 5.3 | **Proposed / Awaiting Clinical Review** | Dedicated German medical terminology, *Befundbeschreibung*, S3-Leitlinie terminology, and *Nachsorge* mastery workflows for international physicians practising in Germany. |
| 18 | **Future educational integration with Docutis Vision** | Phase 6.0 | **Awaiting Clinical & Regulatory Review** | Exploratory educational bridge only. Must maintain strict separation between educational Docutis Academy software and any regulated medical-device/AI diagnostic boundary (MDR/FDA/regulatory compliance). |

---

## Sequencing Rule

Roadmap items 2 through 18 are documented for long-term alignment and **must not** be implemented speculatively ahead of their approved phase or without satisfying their clinical/regulatory review gates.
