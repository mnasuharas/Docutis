# Docutis dermoscopy reasoning framework

Status: educational draft, clinician review required. This framework is a teaching sequence. It is not a validated diagnostic algorithm, and it gives no score, probability or recommendation.

## Levels and screens

| Level | Learning question | Screen | Engine part |
|---|---|---|---|
| 0 Image and context | Can I assess this at all? | Image and site | `image-quality`, `site-seen`, optional `artefacts` |
| 1 Global assessment | What is my first impression? | Overall impression | colour group, symmetry of structure and colour, colours |
| 2 Elementary structures | What do I see? | Structures | element or site-specific question |
| 3 Arrangement and type | What kind is it, and where? | Closer look | refined questions, only for elements that were chosen |
| 4 Clues | What stands out, and how sure am I? | Putting it together | distribution, own confidence |
| 5 Differential reasoning | What else fits? | after the reveal | existing differentials of the case record |
| 6 Feedback | What did I miss? | after the answer | comparison with documented structures |

A routine case takes five screens. Deep mode adds optional questions. An unusable image ends the path after the first screen.

## Design decisions

| Decision | Reason |
|---|---|
| Describe first, name a diagnosis last | The descriptive language needs five elements only and applies to all lesion types (`kittler-terminology-2016`). |
| Ask for symmetry before details | Overall architecture was among the stronger criteria, while agreement on single features was poor (`carrera-criteria-2016`, `argenziano-consensus-2003`). |
| No melanocytic-or-not gate | A wrong first step misleads the second. A network can also occur in dermatofibroma, and many basal cell carcinomas contain melanocytic-looking features (`zaballos-dermatofibroma-2008`, `altamura-bcc-2010`). |
| No score | Different methods performed similarly (`carrera-criteria-2016`). A total would look like a validated risk and hide the reasoning. |
| Separate paths by site | Facial, acral, nail and mucosal lesions follow different criteria. |
| Ask about benign signs on the face | Training on this inverse view raised reader sensitivity for lentigo maligna (`lallas-inverse-2021`). |
| Ulceration, white structures, then vessels in pink lesions | Order of the published stepwise approach. Vessel shape alone is weaker evidence (`rosendahl-prediction-2014`, `kittler-terminology-2016`). |
| "Unsure" and "cannot be assessed" are full answers | Honest uncertainty is a learning goal. These answers are stored apart and never count as errors. |
| Contrast pairs in feedback | A confused pair is more useful than the right name alone. This is an editorial choice, not a study result. |
| Mechanism text is optional | It explains general histology and always carries the scope "general textbook explanation". |

## Pathways

| Pathway | Starts when | Main basis |
|---|---|---|
| General pigmented | trunk, limbs, scalp, vague or unknown site | revised pattern analysis, chaos and clues |
| Non-pigmented | learner sees no brown, black, grey or blue | prediction without pigment |
| Facial pigmented | recorded facial site, or visible follicles | facial criteria, inverse approach |
| Acral | palm or sole, or visible ridges | parallel patterns, BRAAFF criteria without score |
| Nail | nail unit | lines or blood, regularity, plate, folds |
| Keratinising | no pigment and visible keratin | keratin clues |
| Vascular | only red to purple colour | lacunae with safety checks |
| Mucosal | mucosal site | one multicentre study, marked as limited evidence |

The recorded diagnosis is no input. `createSession` drops it and lists the dropped field names.

## Five evidence levels

1. `literature`: the structure is described in publications.
2. `association`: the structure is associated with a diagnosis.
3. `case_documented`: a case record names it. No clinician review.
4. `image_confirmed`: a clinician confirmed it on this exact image.
5. `spatial`: a clinician approved a region on this image.

No function raises a level. Today all linked case findings are at level 3.

"Not visible" in a record is explicit negative evidence for one frame. A structure that the record does not mention is reported as "not judged", never as wrong.

## What the framework does not do

- It does not cover inflammatory disease, infections or hair disorders. Those need the general-dermatology parameters of the 2020 consensus (`errichetti-general-2020`).
- It does not tell the learner to excise, follow up or treat.
- It has not been tested with learners. A small study with residents would be the next scientific step.
