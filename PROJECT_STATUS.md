# Docutis Project Status

**Snapshot date:** 2026-12-26
**Active integration stack (all OPEN, none merged):**
- **Phase 2.1 (`#305`):** `feature/docutis-academy-phase2-1` → `main` (`CLEAN`, CI `SUCCESS`)
- **Phase 2.2 PR A (`#306`):** `feature/docutis-academy-phase2-2-a` → `feature/docutis-academy-phase2-1`
- **Phase 2.2 PR B (`#310`):** `feature/docutis-academy-phase2-2-b` → `feature/docutis-academy-phase2-2-a`
- **Phase 2.2 PR C:** `feature/docutis-academy-phase2-2-c` → `feature/docutis-academy-phase2-2-b`
**Deployment policy:** Hold all merges to `main` and production deployment pending explicit owner authorization after review.

---

## 1. Current Registry & Content Metrics

| Metric | Current Count | Source of Truth |
| --- | --- | --- |
| Core condition records | 65 | `data.js` |
| Lazy-loaded outpatient records | 35 | `outpatient-data.js` |
| Flagship Docutis Atlas pages | 6 (Melanoma, BCC, Melanocytic Naevus, Seborrhoeic Keratosis, Lentigo Maligna, Actinic Keratosis) | `atlas-app.js` |
| Priority contrastive learning pairs | 5 (all backed by verified paired repository cases) | `contrastive-app.js` |
| Clinical cases (complete Focus-compatible library) | 223 | `case-index.js` + `case-chunks/*.js` |
| — Clinical-only cases | 65 | `case-index.js` |
| — Dermoscopy-only cases | 41 | `case-index.js` |
| — Verified clinical + dermoscopy pairs | 115 (90 `same_lesion_confirmed`, 25 `source_documented_pair`) | `case-index.js` (`pairProvenance`) |
| — Dermoscopy + histopathology cases | 2 (histopathology withheld pre-reveal in Focus) | `case-index.js` |
| Stored case image records | 340 | `case-data.js` / `case-chunks/*.js` |
| Canonical dermoscopic/clinical patterns | 45 (integrated in Interactive Dermoscopy Atlas) | `pattern-data.js`, `dermoscopy-atlas-app.js` |
| Clinical reasoning drafts (`how-to-think`) | 223 (EN/TR drafts; clinician review required) | `how-to-think-data.js` |
| Clinical reasoning quality pilot drafts | 10 representative melanoma/melanocytic cases (unreviewed drafts with explicit provenance tiers) | `reasoning-pilot-data.js` |
| Oncology follow-up protocols | 7 | `followup-data.js` |
| Praxis chapters / patient handouts | 92 / 18 | `praxis-catalog-data.js` |
| Public clinical review register (`review-status.json`) | 255 units (4 reviewed, 250 review required, 1 review invalidated — untouched by AI) | `review-status.json` |

---

## 2. Phase 2.1 & 2.2 Completion Summary

| Deliverable | PR / Branch | Status | Summary |
| --- | --- | --- | --- |
| **Phase 2.1 Release Gate & Baseline** | PR `#305` (`feature/docutis-academy-phase2-1`) | Ready for Review (CI `SUCCESS`) | Merged latest `main` (`8d57b96`), fixed whitespace checks, verified 685/685 tests, Focus/Atlas/Viewer/Continuity, and Playwright WebKit mobile emulation (`390×844`, 0px overflow). |
| **PR A — 6 Flagship Atlas Pages & Contrastive Learning** | PR `#306` (`feature/docutis-academy-phase2-2-a`) | Ready for Review | Added BCC, Melanocytic Naevus, Seborrhoeic Keratosis, Lentigo Maligna, and Actinic Keratosis to `atlas-app.js` with flagship switcher, separate Clinical/Dermoscopic galleries, disease-specific Focus queues, and 5 priority contrastive comparisons (`contrastive-app.js`). |
| **PR B — Interactive Dermoscopy Atlas & Verified Annotation Engine** | PR `#310` (`feature/docutis-academy-phase2-2-b`) | Ready for Review | Integrated all 45 canonical patterns into `dermoscopy-atlas-app.js` with strict role/modality separation and continuity; extended `image-viewer.js` natural-pixel engine (`point`, `arrow`, `polyline`, `polygon`, `path`) + local `annotation-workbench.html`; moved `image-viewer.js` to lazy `#viewerScripts` preserving <= 300 KB home budget. |
| **PR C — Clinical Reasoning Pilot, Clinician Review Workflow & Docs** | PR C (`feature/docutis-academy-phase2-2-c`) | Ready for Review | Authored 10-case melanoma/melanocytic draft pilot (`reasoning-pilot-data.js`) with explicit provenance tiers, built local `clinician-review-workbench.html` compatible with `REVIEW_SCHEMA.md`, and updated all central documentation. |

---

## 3. Known Limitations & Open Clinical Gates

- **Emulation vs. physical hardware:** Both Headless Chromium and Playwright WebKit (`webkit-2388`, mobile `390×844` touch emulation) were verified in this environment, **but physical iPhone Safari, Android Chrome, VoiceOver, NVDA, and Switch Control testing cannot be run in a remote container** and remain required on real hardware before final release.
- **Clinical review pending:** 250/255 public governance units, all 223 cases, all 45 patterns, the 10-case reasoning pilot (`reasoning-pilot-data.js`), and the 189 cases lacking case-specific `whyNot` explanations remain `clinician review required` (tracked in [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md)).
- **Verified annotations:** `DOCUTIS_VIEWER.verifiedAnnotations` stays intentionally empty in production until clinician-authored coordinates are reviewed via `annotation-workbench.html` and committed with human attestation.
- **Flagship Atlas missing sections:** Unsupported sections (e.g., `histopathology`, `diagnostics`, `pitfalls` on Seborrhoeic Keratosis and Lentigo Maligna; `histopathology` and `diagnostics` on Melanocytic Naevus; `relatedPatterns` on Actinic Keratosis) are honestly hidden rather than fabricated and logged in [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md).
