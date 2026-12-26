# Docutis Medical Governance

**Last updated:** 2026-12-26

This document consolidates the clinical safety, editorial integrity, image licensing, annotation verification, anti-leakage, and regulatory boundary rules across Docutis and Docutis Academy. It builds directly upon — and does not supersede — the existing machine-validated specifications in [REVIEW_SCHEMA.md](REVIEW_SCHEMA.md), [MEDIA_GOVERNANCE.md](MEDIA_GOVERNANCE.md), [PAIRED_MODALITY.md](PAIRED_MODALITY.md), [TRAINING_ELIGIBILITY.md](TRAINING_ELIGIBILITY.md), and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

---

## 1. Educational Scope & Clinical Disclaimer

- Docutis is an **educational dermatology reference and case-practice toolkit** for healthcare professionals and trainees.
- It is **not** clinical decision support (CDS), **not** a diagnostic device, **not** an examination/certification platform, and **not** a substitute for clinical examination, histopathology, or current clinical guidelines.
- Every primary module (`index.html`, `praxis.html`, `focus-app.js`, `atlas-app.js`) must preserve visible educational disclaimers.

## 2. Independent Clinical Review & Fingerprinting

- Per [REVIEW_SCHEMA.md](REVIEW_SCHEMA.md), disease monographs, visual media items, quiz questions, follow-up protocols, clinical cases, and dermoscopic patterns are **independent review units**. Approval of a disease record never approves its linked cases, images, translations, or patterns.
- AI-generated or editorially drafted medical text, translations, and clinical reasoning notes (`how-to-think-data.js`) must always remain marked `clinician review required` until a human physician submits a version-fingerprinted decision in `review-data.js`.
- **Current public review register (`review-status.json`):** 255 tracked units — **4** `clinician reviewed`, **250** `review required`, **1** `review invalidated`. All **223** cases and **45** canonical patterns remain `clinician review required`.

## 3. Evidence Boundaries & No-Fabrication Policy

- **No unsupported clinical claims:** Every new or substantially updated medical assertion requires a traceable, current primary source (guideline, peer-reviewed publication, or official regulatory product information).
- **No fabricated sections:** In data-driven templates (`atlas-app.js`, `focus-app.js`), missing clinical sections, differential rationales, or non-specificity notes must be omitted or transparently marked as awaiting clinician review — never filled with invented prose.
- **No unverified diagnostic answer keys:** Focus derives answer choices strictly from each case's existing recorded `diagnosisLabel`, `closestMimic`, `differentials`, and same-category library records. Do not invent new unverified diagnostic labels.
- **No implied dermoscopic structures:** Showing a textbook list of dermoscopic findings on a disease Atlas page must never imply that every listed structure is present in every gallery photograph unless verified for that specific image.

## 4. Image Governance, Pairing & Annotations

- **Allowed licences:** `CC BY 4.0`, `CC BY-SA 4.0`, `CC0 1.0`, `Public domain`, and `Project-owned` only (no non-commercial `NC` images; enforced by `tests/no-nc-images.test.js`).
- **Patient privacy:** Every clinical photograph requires `patientIdentifiable: false` and a documented `consentBasis`.
- **Photographic integrity:** Clinical and dermoscopic images must never receive CSS colour, brightness, or contrast filters (`img { filter: none !important; }`).
- **Paired modality rule:** Side-by-side comparison mode is enabled **only** for cases with verified `same_lesion_confirmed` (90 cases) or `source_documented_pair` (25 cases) provenance in `pairProvenance`. Separate lesions sharing a diagnosis are never presented as same-lesion pairs.
- **Verified annotations only:** `image-viewer.js` accepts annotation overlays only when `disclosed === true` AND the entry contains a verified `imageId`, `source`, `reviewId`, `reviewStatus: "clinician reviewed"`, `coordinateSpace: "natural-pixels"`, and `path`. Never invent annotation coordinates.

## 4a. Confirmation Methods Accepted for Blickdiagnosen

One clinician approval, bound to the exact content version, is enough in every accepted category. There is no second-clinician step.

| Category | How the source confirms the diagnosis | `confirmationMethod` | Accepted |
|---|---|---|---|
| A | Histopathology | `histopathology` | yes, one approval |
| B | Laboratory test | `laboratory_test` | yes, one approval |
| B, patch test | Patch test with a documented link to the clinical diagnosis | `laboratory_test`, named in the notes | yes, one approval |
| C | Clinical diagnosis reported by the source | `clinical_diagnosis` | yes, one approval |
| D | Anything weaker, including `expert_diagnosis`, `source_dataset_diagnosis` and `other` | — | no |

- **Methods stay apart:** Never relabel a clinical diagnosis as histopathology or as a laboratory result. The answer screen shows the recorded method.
- **Patch tests:** A positive patch test alone is not enough. The case notes must state the source's link between the test and the clinical picture, such as exposure, timing or improvement after avoidance.
- **Independent checks:** Clinician approval never settles licence, consent or privacy, and none of those settles the clinical review. Each must pass separately, and a test keeps every case with an image on hold out of the pool.
- **Enforcement:** `tests/blick.test.js` accepts a `clinical_diagnosis` case only when `review-status.json` lists it as `clinician reviewed`. Category A and B cases that entered the pool before this rule are still drafts marked `clinician review required`; the test does not remove them.

## 5. Blind Assessment Integrity & Anti-Leakage

- **Pre-reveal protection:** Before a learner submits an answer in Focus, the diagnosis must not leak via page `<title>`, visible headings, image `alt` text, image credits, URL slugs, histopathology frames, or annotation toggles.
- **Atlas exposure isolation:** Cases whose diagnosis was revealed via Atlas galleries, Atlas related-case links, or pattern modals are recorded via `academy-continuity.js` (`docutis-ac-atlas-revealed-v1`) and **excluded from blind assessment statistics** (`weak-spot.js`).

## 6. Regulatory Boundary (Future Docutis Vision)

- Any future educational integration with **Docutis Vision** must maintain strict separation between educational software and regulated medical devices (EU MDR / FDA / local clinical governance). No AI triage, probability estimation, or diagnostic scoring may be added to Docutis Academy without formal clinical and regulatory approval.
