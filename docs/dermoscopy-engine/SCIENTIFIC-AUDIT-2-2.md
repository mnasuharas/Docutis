# Scientific audit, Guided Dermoscopy 2.2

Scope: ten pilot cases, 84 structures, 30 comparisons, eight pathways and the mapping of drawings to structures. Base: `b2b6470`. Date: 2026-12-28.

This audit was done with AI assistance. **It is not a clinician review**, and all content remains a draft. Numbers come from `node dermoscopy-engine/audit-science.js`.

## 1. Pilot evidence

Before, 24 of 42 card answers had no verdict when a learner answered "yes" throughout. Now 15 have none, and four of these explain why. Details stand in [PILOT-EVIDENCE-MATRIX.md](PILOT-EVIDENCE-MATRIX.md).

The remaining eleven silent answers were left silent. Neither the record nor the publication mentions these structures. An empty mention is no absence, and no image was graded by AI to fill the gap.

According to PubMed, the sections of eight publications that concern these lesions were read in PubMed Central, and one public record was read in the ISIC Archive:

| Case | Source | Result |
|---|---|---|
| case-g25-01, case-g25-02 | [10.3390/cancers18142183](https://doi.org/10.3390/cancers18142183), Figure 2 | Irregular globules named for the first case only |
| case-g26-04 | [10.7759/cureus.109272](https://doi.org/10.7759/cureus.109272) | Ridge and fibrillar pattern explicitly absent; polarized light stated |
| case-g27-05 | [10.3390/dermatopathology9030035](https://doi.org/10.3390/dermatopathology9030035), Figure 2 | Regular line confirmed |
| case-g25-05 | [10.3390/diagnostics14222571](https://doi.org/10.3390/diagnostics14222571), Figure 1f | Granular pattern and polygonal structures; polarized light stated |
| case-g27-04 | [10.1016/j.jdcr.2024.09.025](https://doi.org/10.1016/j.jdcr.2024.09.025), Figure 2 | Lattice-like area in the stored panel, fibrillar area in another panel |
| case-g26-06 | [10.1016/j.abd.2021.02.012](https://doi.org/10.1016/j.abd.2021.02.012), Case 3 | Irregular lines and pseudo-Hutchinson sign |
| case-g27-06 | [10.1016/j.abd.2024.01.005](https://doi.org/10.1016/j.abd.2024.01.005), Figure 1 | Purplish hue, globules and distal streaks; nothing on the plate |
| case-g26-07 | [10.3390/jcm10030478](https://doi.org/10.3390/jcm10030478), Figure 1b | Irregular bands, plate dystrophy, Hutchinson sign claimed |
| case-m20261224-06 | [ISIC_9517555](https://api.isic-archive.com/images/ISIC_9517555/) | Ulceration is a histological field there and was not used as a dermoscopic finding |

## 2. Structures

All 84 entries were read in English; recognition clues also in Turkish and German. Coverage per entry stands in [KNOWLEDGE-COVERAGE.md](KNOWLEDGE-COVERAGE.md).

**Changed**

| Structure | Change | Basis |
|---|---|---|
| `parallel-furrow-pattern` | Limitation now says that a diffuse furrow pattern was reported in a palmar melanoma in situ | `money-palm-2024`, one case |
| `lattice-like-pattern` | A focal area next to other patterns is not the benign pattern; clearer recognition clue | `money-palm-2024`, one case |
| `fibrillar-pattern` | Caution on the palm; body weight named as the proposed mechanism | `money-palm-2024`, `park-acral-2022` |
| `irregular-nail-lines` | All four criteria in the clue; irregular lines are common in children | `morato-childhood-2022` |
| `hemorrhagic-structureless-area` | Distal streaks added as a clue for nail blood | `bertanha-nail-2024` |

**Weak evidence.** Eight structures rest on one reference, eleven on abstracts only. Among those that learners see or that carry weight, `micro-hutchinson-sign`, `regular-nail-lines` and `mucosal-blue-gray-white-area` should be checked against full papers first. `targetoid-hair-follicles` cites a review of vessels as second source, which supports the term only indirectly.

**Consistency points for a physician**

- `atypical-pigment-network`, globules, dots and blotches list trunk and limbs only as locations, although the general pathway also covers the scalp.
- `irregular-acral-pigmentation` is defined as "without an ordered line pattern". In case-g27-04 it is recorded next to clear furrow lines. The definition should say whether it applies to a part of a lesion.
- `micro-hutchinson-sign` means pigment seen only with the dermatoscope. The base has no entry for the visible Hutchinson sign or the pseudo-Hutchinson sign, so sources that use these words cannot be mapped exactly.
- `perifollicular-gray-dots` lists the annular-granular pattern as synonym, while the interface draws both as separate items.

**Missing content**, listed and not added: homogeneous gray nail background without lines, pseudo-Hutchinson and Hutchinson sign, blood globules and streaks in the nail, transition and multicomponent patterns on acral skin, serrated or milky-red facial patterns of invasive disease. Each needs a reviewed definition and references first.

## 3. Comparisons

All 30 were read. No factual contradiction with the structure entries was found. Points:

- 34 structures have no comparison. The most useful missing pairs are `irregular-dots` and `irregular-globules`, `polymorphous-vessels` and `linear-irregular-vessels`, `telangiectasia` and `arborizing-vessels`, `irregular-acral-pigmentation` and `hemorrhagic-structureless-area`, and Hutchinson and pseudo-Hutchinson sign.
- An existing test limits the number to 30, so a new pair needs a decision to raise the limit or replace one.
- One key difference and two tips name a diagnosis. The new `teaching` field therefore appears after the reveal only. The older `distinctions` list is also filled before the reveal; an interface should show it afterwards.

## 4. Pathways and questions

| Finding | Action |
|---|---|
| "Volar forearm" started the palm and sole pathway or was unknown | Fixed. Forearm, groin, flank, buttock, axilla, malar and jaw sites resolve as well |
| "Cutaneous upper lip" started the mucosal pathway | Fixed |
| The acral line question accepted one pattern, although lesions can combine several | Now multiple choice, same question and option ids |
| The nail deck never asked whether lines are regular, the main step of its own pathway | Text question after the cards, only if the learner saw lines |
| The keratin and vascular decks lacked their defining questions | Existing text questions added after the cards |
| "Not visible" was impossible to reach for structures that the record excludes in its text | Covered by the source statements above |

No question, card or order depends on the record, its findings or the diagnosis. Tests check this for every nail case.

Still open: the cards for lattice-like pattern, ulceration, red lacunae, white circles, follicular asymmetry and the mucosal zone need drawings before they can be shown. "Lip" and genital sites do not separate skin from mucosa. The mucosal pathway rests on one study.

## 5. Drawings and their mapping

All 16 library drawings and the 27 older inline icons were rendered and looked at. **None was changed.** 28 of 84 structures have a drawing: 15 from the library, 13 from the older icons. Of the 22 structures used as cards, ten still use the older icons.

| Priority | Drawing | Used for | Concern |
|---|---|---|---|
| 1 | Icon `longitudinal-nail-plate-lines` | General nail lines | Shows lines of clearly different width and color. It illustrates the irregular form and may prime learners before the regularity question |
| 1 | Icon `nail-plate-destruction` | Plate damage | Combines a broken plate with bent, irregular pigment lines. A learner can take pigment change for plate damage |
| 1 | Icon `regression-pepper-granules` | `peppering` | Shows granules on a white area, that is the combination `regression-structures`. The mapping should change or the drawing should lose the white area |
| 1 | Library `parallel-furrow` | `parallel-furrow-pattern` | Sweat pores are drawn as brown dots. Pores are described as white, and brown dots could be read as pigment. In the ridge drawing they are light |
| 2 | Icons `perifollicular-gray-dots` and `annular-granular-pattern` | One structure | Two pictures and two names for one entry. In the second, dots fill the whole space between follicles |
| 2 | Icon `shiny-white-lines` | `shiny-white-streaks` | Closed crosses. The term describes separate lines that run parallel or at right angles; crosses can suggest rosettes |
| 2 | Icon `fibrillar-pattern` | `fibrillar-pattern` | No ridges or furrows, so the oblique course across ridges, which defines the pattern, is not visible |
| 2 | Icon `irregular-acral-pigmentation` | Same | No skin ridges. It looks like a blotch on any site |
| 2 | Icon `hemorrhagic-structureless-area` | Same | No nail or volar context and no globules |
| 2 | Library `blue-white-veil` | `blue-white-veil` | Haze drawn as one bright central spot. It may suggest that the veil is central |
| 2 | Library `maple-leaf` | `maple-leaf-like-areas` | Dark brown and hand-like. The gray-blue tone of the definition is missing |
| 3 | Icon `negative-pigment-network` | Same | Almost straight grid instead of winding lines |
| 3 | Library `homogeneous-blue` | `homogeneous-blue-pattern` | No lesion border, so "fills the lesion" cannot be seen |
| 3 | Icons `regular-dots-globules`, `irregular-dots-globules` | No exact entry | Dots and globules in one picture, separate in the knowledge base |
| 3 | Library `streaming` | Not mapped | Fits `segmental-radial-lines`; the mapping is missing |

These are observations from an AI-assisted look at the drawings. A physician decides whether each concern is valid.

## 6. Limits

- No image was graded. Seven of the ten dermoscopic images were opened, only to check panel letters, arrows and whether the text fits the stored crop.
- Most references of the knowledge base were read as abstracts in version 1 and were not read again.
- Three new teaching limits rest on one case report. They are worded as reports, not as rates.
