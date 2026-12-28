# Existing visual assets · 27 December 2026

**No existing photograph qualifies for release in this library.** Two source panels explicitly document a pilot finding. Neither has a reviewed location or clearance for this use.

## Counting method

Read the main branch index and the 18 detail scripts it names. Match by case ID and compare ordered image paths (zero differences). Count by image type, independent of case title and case type. Join the registry by exact path, the pattern links by case pattern ID, and public decisions by review asset ID. This is a metadata audit. It does not regrade photographs, authenticate patients or recheck the bytes of registry files.

| Inventory | Result |
| --- | ---: |
| Case records in both index and chunks | 223 |
| Cases with one dermoscopic image | 158 |
| Of those, also containing clinical imagery | 115 |
| Distinct dermoscopic paths / registry digests | 158 / 158 |
| Canonical patterns in pattern-data.js | 45 |
| Guided SVG diagrams in guided-patterns.js | 10 |
| Index comparison IDs | 105 |
| Approved case annotations | 0 |

Clinical co-occurrence alone establishes no same-lesion pairing. The 105 comparisons relate cases. The guided renderer lacks dedicated paired structure sheets. Its 10 drawings are generated from paths on a 96-unit field. Separately, media-data.js has four general schematic subjects in three languages (12 SVG files). Its two dermoscopic entries reuse case images. Only the general BCC clues schematic has public clinician approval among the nine visual units in review-status.json. That approval cannot transfer to any other illustration or photograph.

## Evidence boundaries

- The 223 case review decisions are pending and all case annotation arrays are empty. No dermoscopic image has a verified annotation in the detail files. A learner pin, illustration geometry, printed mark or caption direction cannot define a crop.
- The 152 case pattern notes yield 127 canonical links across modalities. Of 62 notes explicitly tagged dermoscopy in 35 cases, 52 map to 16 IDs. There are 26 clearly visible mapped notes in 23 cases. Ten notes lack a canonical link. Older notes without modality and separate feature tokens are excluded from these counts.
- Four pilot terms have exact IDs. Five atypical network notes and two arborising vessel notes carry the local clearly visible label. This label records a teaching observation. It does not confer clinician approval. Two of the five network notes have explicit primary publication support on independent caption check. One of these panels also documents irregular globules. No spatial claim follows. The private inventory records the panel citations. The five other mapped positive notes still require source confirmation.
- No clearly visible ridge note was found among explicit dermoscopy links. Preserve the two probable observations as probable. One legacy leaf-like feature token accompanies an observation allowing either leaves or ovoids. Do not resolve the ambiguity from the lesion diagnosis. Legacy tokens in three cases are distinct from the link table.
- For typical network, pseudopods, dotted vessels, glomerular vessels, blue-white veil and milia-like cysts, leave canonical IDs empty. Do not substitute polymorphous vessels for a dot or coil, or yellow-white lobules for cysts.

## Local photo rights

Of 158 registry matches, 129 carry CC BY 4.0, three CC BY-SA 4.0 and 24 CC0 1.0. These 156 have evidence-checked copyright status. Two unversioned CC BY entries fail the licence screen. The registry records source-image comparison for 150. All 158 have restricted identifiability risk, free-academy scope only and pending privacy and clinical reviews. Consent fields record 23 image-publication, 16 publication, 40 study, eight obtained-or-waived, 60 waived and 11 not found. None is a new permission.

No dermoscopic path directly matches the quarantine lists. Two of the 158 cases contain a hidden companion image and four contain a companion on the review list. Preserve whole-exercise exclusion when any image is hidden. Absence from quarantine does not establish eligibility. The private inventory retains IDs and evidence status only with source pointers, without pixels or coordinates. See [external screening](LICENSING-REPORT.md).

## Design review priorities

The existing atypical mesh uses two discrete stroke weights and short disconnected strokes. Contrast it with an even connected mesh at matched scale to reduce reliance on darkness alone. The acral pair already places light pore markers on broad ridges. Its fixed intervals could encourage memorising stripe width. Check the pore-to-band relationship in both views. The repeated follicular grid and short fibrillar strokes need review before reuse across sites. The nail diagram is a single parallel example. It does not demonstrate loss of regularity. These are design risks identified from the drawing code, pending clinical appraisal.

## Canonical inventory

The role split is 28 diagnostic structures, 12 descriptive morphologies, one context feature and four artifacts or annotations. The modality column comes from the canonical record. Numbers count only explicitly dermoscopic linked notes by certainty, including negative observations. A zero does not establish absence in a photograph.

| Canonical ID | Modality | Guided SVG | Clearly visible | Probably | Uncertain | Not visible |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| `asymmetric-thickness` | clinical | — | 0 | 0 | 0 | 0 |
| `notched-border` | clinical | — | 0 | 0 | 0 | 0 |
| `color-variegation` | clinical | — | 0 | 0 | 0 | 0 |
| `broad-brown-patch` | clinical | — | 0 | 0 | 0 | 0 |
| `peripheral-dark-focus` | clinical | — | 0 | 0 | 0 | 0 |
| `pale-center` | clinical | — | 0 | 0 | 0 | 0 |
| `nodule-beside-pigmented-macule` | clinical | — | 0 | 0 | 0 | 0 |
| `flat-area-with-raised-focus` | clinical | — | 0 | 0 | 0 | 0 |
| `solitary-dark-papule` | clinical | — | 0 | 0 | 0 | 0 |
| `irregular-brown-patch` | clinical | — | 0 | 0 | 0 | 0 |
| `pink-nodule-without-pigment` | clinical | — | 0 | 0 | 0 | 0 |
| `polymorphous-vessels` | dermoscopic | Yes | 1 | 1 | 0 | 0 |
| `nail-plate-destruction` | clinical | — | 1 | 0 | 0 | 2 |
| `pigmented-nail-streak` | clinical | — | 0 | 0 | 0 | 0 |
| `pink-scaly-spot` | clinical | — | 0 | 0 | 0 | 0 |
| `small-erosion` | clinical | — | 0 | 0 | 0 | 0 |
| `shiny-red-papule` | clinical | — | 0 | 0 | 0 | 0 |
| `surface-vessels` | both | — | 0 | 1 | 0 | 0 |
| `crateriform-center` | clinical | — | 0 | 0 | 0 | 0 |
| `arborizing-vessels` | dermoscopic | — | 2 | 0 | 0 | 0 |
| `telangiectasia` | both | — | 5 | 0 | 0 | 0 |
| `maple-leaf-like-areas` | dermoscopic | — | 0 | 0 | 0 | 0 |
| `blue-gray-ovoid-nests` | dermoscopic | — | 0 | 0 | 0 | 0 |
| `change-outside-one-frame` | none | — | 0 | 0 | 0 | 0 |
| `measuring-scale-in-frame` | none | — | 0 | 0 | 0 | 0 |
| `marker-ink` | none | — | 0 | 0 | 0 | 0 |
| `printed-pointer` | none | — | 0 | 0 | 0 | 0 |
| `small-brown-macule` | clinical | — | 0 | 0 | 0 | 0 |
| `stuck-on-rough-surface` | clinical | — | 0 | 0 | 0 | 0 |
| `cerebriform-surface` | dermoscopic | — | 1 | 0 | 0 | 0 |
| `flat-brown-macule` | clinical | — | 0 | 0 | 0 | 0 |
| `bright-red-papule` | clinical | — | 0 | 0 | 0 | 0 |
| `blue-papule` | clinical | — | 0 | 0 | 0 | 0 |
| `grouped-skin-colored-papules` | clinical | — | 0 | 0 | 0 | 0 |
| `yellow-white-lobules` | dermoscopic | — | 1 | 0 | 0 | 0 |
| `atypical-pigment-network` | dermoscopic | Yes | 5 | 1 | 0 | 0 |
| `parallel-ridge-pattern` | dermoscopic | Yes | 0 | 2 | 1 | 6 |
| `parallel-furrow-pattern` | dermoscopic | Yes | 1 | 2 | 0 | 1 |
| `perifollicular-gray-dots` | dermoscopic | Yes | 0 | 1 | 0 | 2 |
| `facial-pseudonetwork` | dermoscopic | Yes | 3 | 0 | 0 | 0 |
| `fibrillar-pattern` | dermoscopic | Yes | 0 | 2 | 0 | 0 |
| `irregular-acral-pigmentation` | dermoscopic | Yes | 1 | 2 | 0 | 0 |
| `longitudinal-nail-plate-lines` | dermoscopic | Yes | 3 | 1 | 0 | 1 |
| `hemorrhagic-structureless-area` | dermoscopic | Yes | 2 | 0 | 0 | 0 |
| `printed-circle-and-scale` | none | — | 0 | 0 | 0 | 0 |

## Governance consulted

AGENTS.md, MEDICAL_GOVERNANCE.md, MEDIA_GOVERNANCE.md, IMAGE_REGISTRY.md, DESIGN_SYSTEM.md, CASE_SCHEMA.md and REVIEW_SCHEMA.md inform the release boundary. Any future disclosed image view must respect the shared viewer, exact image binding, verified natural-pixel annotations, unfiltered colour and blind-assessment safeguards. No production registry or clinical record changes are required for this draft.
