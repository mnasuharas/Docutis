# Guided Dermoscopy 2.0 — Educational Framework & Design Specification

## 1. Educational Workflow Redesign

Guided Dermoscopy 2.0 replaces the four-stage questionnaire layout from PR #335 with a progressive, mobile-first three-stage workflow built around **one screen, one clinical task, one clear next action**:

1. **Stage 1 — Systematic Assessment (`Assessment` / `Değerlendirme` / `Beurteilung`)**:
   - The dermoscopic photograph stays visible at the top (sticky on mobile, side-by-side on desktop) with full pinch-zoom, pan, magnifier, and fullscreen via `window.DOCUTIS_VIEWER`.
   - Presents **one question or coherent criterion group at a time** (3–5 short steps per case) accompanied by relevant original SVG schematic thumbnails (tap any thumbnail to enlarge in a native `<dialog>` lightbox) and a collapsible *"Why does this matter?"* rationale.
   - Uses three clear responses for binary observations (`Yes, I see it` / `No` / `I am not sure`; TR: `Görüyorum` / `Görmüyorum` / `Emin değilim`; DE: `Ja, erkennbar` / `Nein` / `Unsicher`) and visual multiple-choice cards for global pattern, acral ridge-vs-furrow, vascular morphology, and nail-line regularity steps.
   - Auto-advances smoothly on selection while preserving every selection when navigating backward.
2. **Stage 2 — Interactive Structure Recognition (`Structures` / `Yapılar` / `Strukturen`)**:
   - Presents 3–5 location-relevant candidate structures (alphabetically sorted so order never leaks the diagnosis), pre-synced with Stage 1 observations and paired with enlargeable schematics.
   - When clinician-verified natural-pixel annotations exist on an image, `guided-regions.js` displays numbered, zoom-aligned markers, a hide/show markers toggle, visual identification options, and morphological explanations.
   - When verified annotations are not yet available (currently all 10 pilot cases), the interface degrades gracefully without technical error messages and offers an optional personal study pin (unscored).
3. **Stage 3 — Diagnosis & Explanation (`Review` / `Çözüm` / `Auflösung`)**:
   - Pre-reveal asks one focused question (*"What is your most likely diagnosis?"*) with 3–5 source-verified options and optional confidence (`Low` / `Medium` / `High`).
   - Post-reveal immediately highlights the recorded diagnosis, source verification level (`Histopathology reported by source` vs `Clinical diagnosis in source`), learner's answer, key learning point, recognised vs missed/uncertain documented structures, and collapsible sections for differential reasoning, common diagnostic traps, optional histopathology (only when verified imagery exists), similar pilot cases, assessment notes, and original source link.

## 2. Location-Specific Branching Pathways

Pathways are selected **strictly from documented anatomical metadata (`patientContext.anatomicalSite`) and the learner's own pigmentation response** — never from the case diagnosis:

| Pathway | Trigger (Metadata / Learner Observation) | Steps |
| --- | --- | --- |
| **A. General pigmented lesions** | Non-glabrous general skin (or missing metadata) + pigmented / unsure | 5 steps: Pigmentation → Symmetry & chaos → Global pattern → Pigment network quality → Vascular clues |
| **B. Non-pigmented & pink lesions** | General skin + learner answers *No* to predominantly pigmented | 4 steps: Pigmentation → Vascular morphology → White structures → Residual pigment or blood |
| **C. Facial lesions** | Facial / periorbital anatomical metadata | 4 steps: Follicular openings & pseudo-network → Perifollicular gray clues → Rhomboidal / obliterated follicles → Overall facial distribution |
| **D. Acral lesions** | Acral / volar / palmar / plantar anatomical metadata | 4 steps: Red-maroon structureless blood → Ridges vs furrows vs fibrillar → Irregular acral pigmentation → Border & satellite clues |
| **E. Nail lesions** | Nail-unit anatomical metadata | 4 steps: Longitudinal pigmented lines → Line regularity & colour → Subungual blood clues → Nail plate integrity |

## 3. Scientific Framework & References

The educational sequence synthesizes established dermoscopy teaching frameworks without combining unrelated algorithms into an unsupported diagnostic score or automated patient diagnosis tool:

- **Harald Kittler's Revised Pattern Analysis & IDS Consensus Terminology:** Kittler H, Marghoob AA, Argenziano G, et al. *Standardization of terminology in dermoscopy/dermatoscopy: Results of the third consensus conference of the International Society of Dermoscopy.* J Am Acad Dermatol. 2016;74(6):1093–1106. ([PMID: 26896294](https://pubmed.ncbi.nlm.nih.gov/26896294/))
- **Chaos and Clues:** Rosendahl C, Cameron A, McColl I, Wilkinson D. *Dermatoscopy in routine practice — 'Chaos and Clues'.* Aust Fam Physician. 2012;41(7):482–487. ([PMID: 22585745](https://pubmed.ncbi.nlm.nih.gov/22585745/))
- **Two-Step Dermoscopy Algorithm:** Argenziano G, Soyer HP, Chimenti S, et al. *Dermoscopy of pigmented skin lesions: results of a consensus meeting via the Internet.* J Am Acad Dermatol. 2003;48(5):679–693. ([PMID: 12734525](https://pubmed.ncbi.nlm.nih.gov/12734525/))
- **Facial Dermoscopy:** Schiffner R, Schiffner-Rohe J, Vogt T, et al. *Improvement of early recognition of lentigo maligna using dermatoscopy.* J Am Acad Dermatol. 2000;42(1 Pt 1):25–32. ([PMID: 10607316](https://pubmed.ncbi.nlm.nih.gov/10607316/))
- **Acral Volar Dermoscopy:** Saida T, Miyazaki A, Oguchi S, et al. *Significance of dermoscopic patterns in detecting malignant melanoma on acral volar skin: results of a multicenter study in Japan.* Arch Dermatol. 2004;140(10):1233–1238. ([PMID: 15492186](https://pubmed.ncbi.nlm.nih.gov/15492186/))
- **Subcorneal Hematoma vs Acral Melanoma:** Elmas ÖF, Metin MS, Özyurt K, Atasoy M. *Subcorneal hematoma as an imitator of acral melanoma: Dermoscopic diagnosis.* North Clin Istanb. 2019;6(4):417–420. ([PMID: 32232204](https://pubmed.ncbi.nlm.nih.gov/32232204/))
- **Nail-Unit Dermoscopy:** Ronger S, Touzet S, Ligeron C, et al. *Dermoscopic examination of nail pigmentation.* Arch Dermatol. 2002;138(10):1327–1333. ([PMID: 12374538](https://pubmed.ncbi.nlm.nih.gov/12374538/))

**Clinical Safety Boundaries:** No single positive finding proves a diagnosis; no benign-associated feature (such as a focal parallel furrow pattern) excludes melanoma; undocumented structures are never classified as absent; unanswered or uncertain responses are never penalised as confirmed mistakes; histopathology is optional and never fabricated.

## 4. Supported Original Schematic Library (27 Structures)

All 27 schematics in `guided-patterns.js` are original vector diagrams clearly labelled as schematic illustrations (never clinical photographs):

- **Pigment networks (3):** Typical pigment network, Atypical pigment network, Negative pigment network
- **Dots & globules (3):** Regular dots and globules, Irregular dots and globules, Blue-gray ovoid nests
- **Lines & streaks (2):** Radial lines / streaks, Maple-leaf-like areas
- **Pseudopods (1):** Pseudopods
- **Structureless areas (2):** Structureless area, Red to black structureless blood area
- **Vascular structures (3):** More than one vessel shape (polymorphous vessels), Arborizing vessels, Dotted vessels
- **White structures (2):** Shiny white lines, Blue-white structureless zone
- **Regression structures (1):** Regression structures (gray granules / white scar-like areas)
- **Facial patterns (4):** Facial pseudo-network, Gray dots around follicular openings, Annular-granular pattern, Rhomboidal structures
- **Acral patterns (4):** Parallel ridge pattern, Parallel furrow pattern, Fibrillar pattern, Irregular acral pigmentation
- **Nail patterns (2):** Longitudinal pigmented lines in the nail plate, Nail plate destruction / dystrophy

## 5. Pilot Cases Requiring Clinician Image Annotations

All 10 pilot cases currently have `0` clinician-verified natural-pixel image annotations and therefore use the structured visual recognition fallback in Stage 2:

1. `case-g25-01` (Right thigh — General pathway)
2. `case-g26-04` (Volar fingertip, acral skin — Acral pathway)
3. `case-g27-05` (Fingernail, nail unit — Nail pathway)
4. `case-g25-05` (Face, periorbital region — Facial pathway)
5. `case-m20261224-06` (Posterior trunk — General / Non-pigmented pathway)
6. `case-g27-04` (Palmar crease of the left fifth digit — Acral pathway)
7. `case-g26-06` (Fifth left finger, nail unit — Nail pathway)
8. `case-g25-02` (Right lower leg — General pathway)
9. `case-g27-06` (Nail unit of one digit — Nail pathway)
10. `case-g26-07` (Great toe, nail unit — Nail pathway)
