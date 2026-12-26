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

### Priority 5 — Next Five Flagship Atlas Disease Pages (Phase 2.2)

Reusable template (`atlas-app.js`) is ready; the following five disease pages require multi-image gallery verification, clinical prose parity across EN/TR/DE, and clinician sign-off:

1. Basal cell carcinoma (`basal-cell-carcinoma`)
2. Melanocytic naevus (`common-acquired-melanocytic-nevus`)
3. Seborrhoeic keratosis (`seborrheic-keratosis`)
4. Lentigo maligna (`lentigo-maligna`)
5. Actinic keratosis (`actinic-keratosis`)
