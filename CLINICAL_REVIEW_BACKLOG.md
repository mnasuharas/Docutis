# Clinical Review Backlog — Structured Educational Explanations & Governance

**Generated from production registries on:** 2026-12-26
**Policy:** Under [MEDICAL_GOVERNANCE.md](MEDICAL_GOVERNANCE.md) and [DECISION_LOG.md](DECISION_LOG.md) (ADR-006), Docutis Focus renders each of the five structured educational reasoning questions **only** where existing supported evidence exists. Unsupported prose is never fabricated to fill interface panels.

---

## 1. Executive Coverage Summary (All 223 Production Cases)

| Structured Feedback Dimension | Supported Today | Missing / Needs Clinical Authoring | Source Fields Used |
| --- | ---: | ---: | --- |
| **1. Why this diagnosis?** | 223 / 223 (100%) | 0 | `synthesis`, `teachingPoints`, `observations`, `how-to-think-data.js` (drafts; clinician review required) |
| **2. Why not the alternatives?** (case-specific `whyNot` rationale) | 34 / 223 (15.2%) | **189 / 223 (84.8%)** | `whyNot[]` (note: all 223 cases store `differentials[]`, and 173 link to `comparisons[]`, but 189 lack explicit per-mimic `whyNot` prose) |
| **3. Which clues matter?** | 223 / 223 (100%) | 0 | `takeHomeRule`, `evidenceWeighting`, major `observations`, major `patterns[]` |
| **4. Which findings are non-specific?** | 52 / 223 (23.3%) | **171 / 223 (76.7%)** | `diagnosticTrap`, `modalityIntegration.limitation`, conflicting `patterns[]`, linked `pattern.doesNotProve` |
| **5. When is image-based differentiation insufficient?** | 223 / 223 (100%) | 0 | `diagnosticGroundTruth.confidenceNote`, `mentorNote`, `dispositionTeaching`, `clinicalAction`, `valueGate` |

---

## 2. Priority Clinical Authoring Queues

### Priority 1 — Case-Specific `whyNot` Differential Explanations (189 Cases Missing)

Grouped by high-impact clinical domains:

| Clinical Category Group | Cases Missing `whyNot` | Priority Rationale |
| --- | ---: | --- |
| Melanoma & melanocytic malignancies (`Melanocytic malignancies`, `Melanoma`, `Malignant melanocytic`, `Melanocytic malignancy`) | 51 | High-stakes diagnostic safety; primary Focus & Melanoma Atlas curriculum |
| Keratinocyte carcinomas & precursors (`Keratinocyte carcinomas`, `Keratinocyte carcinomas and precursors`, `Keratinocytic malignancies`, `Keratinocyte cancers`, `Keratinocytic malignancy`, `Malignant keratinocytic`, `Malignant epithelial`) | 38 | High prevalence; overlaps with next 5 flagship Atlas disease pages (BCC, AK, LM) |
| Benign melanocytic, keratinocytic & tumour mimics (`Benign melanocytic`, `Benign keratinocytic`, `Benign tumour mimics`, `Benign vascular`, `Benign fibrohistiocytic`, `Benign pigmented`, `Tumour mimics`, `Benign sebaceous`, `Benign epithelial`) | 52 | Essential for reducing unnecessary excisions while teaching mimic traps |
| Infectious, inflammatory, emergency, paediatric & mucosal cases (fungal, bacterial, viral, parasitic, psoriasis, eczema, autoimmune blistering, drug eruptions, vasculitis, ulcers, histiocytosis, congenital) | 48 | General dermatology & Fitzpatrick IV–VI curriculum depth |

### Priority 2 — Explicit Non-Specific Finding Documentation (171 Cases Missing)

- **171 / 223 cases** currently lack an explicit `diagnosticTrap`, `modalityIntegration.limitation`, conflicting observation marker, or linked pattern `doesNotProve` entry.
- Clinician reviewers should prioritize adding concise, image-grounded non-specificity notes for all **63 core screening cases** first, followed by the **115 verified paired cases**.

### Priority 3 — Independent Human Clinician Review Attestations

Per `review-status.json` (`REVIEW_SCHEMA.md`):

- **250** public governance assets remain `review required` (including **223** cases and **45** canonical patterns tracked in the case/pattern registries).
- **1** previously reviewed asset is `review invalidated` following content updates and requires re-attestation.
- **223** `how-to-think-data.js` EN/TR reasoning drafts and German translations (`german-case-locale.js`) require dermatology clinician review before removing the educational-draft banner.

### Priority 4 — Verified Dermoscopic Annotations & Histopathology Correlates

- **0 / 340** stored case images currently carry clinician-verified natural-pixel annotation coordinates (`DOCUTIS_VIEWER.verifiedAnnotations` is empty by design).
- Before enabling visual overlays on any case, a reviewing dermatologist must verify: exact `imageId`, `coordinateSpace: "natural-pixels"`, `path`, localized label, `source`, and a `clinician reviewed` decision ID.

### Priority 5 — Six Flagship Atlas Disease Pages: Missing Unsupported Sections (Audited in Phase 2.2)

All six flagship Atlas pages are now live in `atlas-app.js` (PR A `#306`), honestly omitting unsupported sections rather than fabricating prose. Clinician authoring is required to fill the missing sections below:

| Flagship Disease | Live Sections | Linked Cases | Linked Patterns | Missing Sections Requiring Clinician Authoring |
| --- | ---: | ---: | ---: | --- |
| Cutaneous melanoma (`cutaneous-melanoma`) | 13 | 50 | 24 | `subtypes` (structured subtype profile) |
| Basal cell carcinoma (`basal-cell-carcinoma`) | 14 | 21 | 11 | None (all core sections supported; clinician review pending) |
| Melanocytic naevus (`common-acquired-melanocytic-nevus`) | 11 | 21 | 6 | `subtypes`, `histopathology`, `diagnostics` |
| Seborrhoeic keratosis (`seborrheic-keratosis`) | 10 | 12 | 4 | `subtypes`, `histopathology`, `diagnostics`, `pitfalls` |
| Lentigo maligna (`lentigo-maligna`) | 10 | 3 | 3 | `subtypes`, `histopathology`, `diagnostics`, `pitfalls` |
| Actinic keratosis (`actinic-keratosis`) | 13 | 5 | 0 | `relatedPatterns` (explicit AK pattern links in `pattern-data.js`) |

### Priority 6 — Clinical Reasoning Quality Pilot Queue (10 of 51 Melanoma / Melanocytic Cases)

Phase 2.2 PR C introduces evidence-linked, provenance-tagged draft reasoning (`reasoning-pilot-data.js`, `reviewStatus: "clinician review required"`, `clinicalReview: null`) for 10 representative cases from the 51-case melanoma/melanocytic queue. Open `clinician-review-workbench.html` to inspect original unfiltered images, source metadata, and pilot drafts, and export human-attested decisions (`docutis-human-clinical-review-v1`):

1. `case-g18-01` — Cutaneous melanoma (clinical-only)
2. `case-g18-06` — Superficial spreading melanoma with a contiguous nodule (clinical-only)
3. `case-g18-07` — Superficial spreading melanoma arising from a dysplastic nevus (clinical-only)
4. `case-b20261202-01` — Lentigo maligna (melanoma in situ) (clinical + dermoscopy)
5. `case-b20261202-03` — Melanoma in situ (clinical + dermoscopy)
6. `case-b20261202-04` — Invasive cutaneous melanoma (clinical + dermoscopy)
7. `case-b20261202-11` — Acral melanoma in situ (clinical + dermoscopy)
8. `case-b20261203-01` — Subungual melanoma in situ (clinical + dermoscopy)
9. `case-b20261203-09` — Melanoma, subtype not specified (clinical + dermoscopy)
10. `case-s20261204-01` — Cutaneous melanoma (clinical + dermoscopy)
