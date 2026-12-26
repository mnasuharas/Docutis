# Content gaps

> DRAFT — CLINICIAN REVIEW REQUIRED

This list names comparison cases that Docutis does not have, or has only with weak evidence. No image was acquired or downloaded for it. All entries need written image rights and consent that covers educational publication.

"Lesion-level histopathology" means that the source reports the result for exactly this lesion.

State after v0.2.1: 48 comparisons are built. The gaps below remain.

## Priority 1: requested comparison cannot be built, or rests on source labels

| # | Required diagnosis | Modality | Desired verification | Desired educational features | Complements | Reason |
|---|---|---|---|---|---|---|
| 1 | Superficial basal cell carcinoma | Dermoscopy, clinical view if possible | Lesion-level histopathology with subtype | Flat pink plaque on trunk or leg, fine short vessels, small erosions, no heavy crust | New Bowen case (no. 2) | "Bowen disease vs superficial BCC" was requested and could not be built. The only superficial BCC, `case-g18-13`, is a clinical photograph with a source label. |
| 2 | Bowen disease, unobstructed view | Dermoscopy | Lesion-level histopathology | Non-ulcerated plaque with visible vessels and surface scale, no film reflections | No. 1; `case-g32-01` | The dermoscopy frame of `case-g32-01` is mostly covered by reflections. |
| 3 | Thrombosed angioma | Dermoscopy | Histopathology, or documented resolution during follow-up | Dark lacunae, sharply bounded, comparable in size to a small nodular melanoma | `case-d20261224-09` | "Thrombosed angioma vs melanoma" was requested. No case has this label; ddx-016 uses an angiokeratoma instead. |
| 4 | Keratoacanthoma | Dermoscopy and clinical | Lesion-level histopathology of the complete lesion, growth history | Central keratin with visible periphery and vessels | `case-x20261203-06`, `case-b20261203-15` | The only example is a blurred atlas plate without tissue report. |
| 5 | Nail-unit melanoma with pigment band | Dermoscopy | Lesion-level histopathology | Irregular band in an adult, plate still intact, nail fold visible | `case-g27-05` | `case-g26-07` has a source label only, and `case-b20261203-01` is 272 px wide. |
| 6 | Subungual haemorrhage | Dermoscopy, two time points | Documented outgrowth during follow-up | Same nail at first visit and after weeks, with proximal clearing | `case-g26-07` | `case-g27-06` has no follow-up, although outgrowth is the teaching point. |
| 6a | Intradermal nevus | Dermoscopy | Lesion-level histopathology that names the subtype | Skin-coloured facial papule with visible vessels | `case-t20261203-02` | "BCC vs intradermal nevus" was requested. No registry case is recorded as intradermal, so the subtype cannot be claimed. ddx-029 compares BCC with a nevus of unstated type. |

## Priority 2: implemented, but one side is weak

| # | Required diagnosis | Modality | Desired verification | Desired educational features | Complements | Reason |
|---|---|---|---|---|---|---|
| 7 | Sebaceous hyperplasia of the face | Dermoscopy | Histopathology, or expert diagnosis with follow-up | Single facial papule, yellowish lobules, peripheral vessels | `case-t20261203-02`, `case-x20261203-09` | The existing case shows a linear group on the chest and has a source label only. |
| 8 | Nodular BCC, non-pigmented, with body site | Dermoscopy | Lesion-level histopathology | Facial papule with focused branching vessels | `case-g21-08`, `case-g25-03` | The BCC in ddx-011 has a source label only and no body site. The pair is therefore unscored. |
| 9 | Solar lentigo of the face | Dermoscopy | Lesion-level histopathology or long-term follow-up | Similar size and region as the lentigo maligna cases, no ink | `case-b20261202-02`, `case-g25-05` | `case-b20261202-02` is now used in ddx-046, so lentigo maligna vs actinic keratosis has two examples. The benign lentigo side still has one. |
| 10 | Pigmented actinic keratosis | Dermoscopy | Lesion-level histopathology | Visible follicles, scale, gray areas that overlap with lentigo maligna | `case-g25-05`, `case-b20261202-02` | Only one case exists. The overlap needs more than one example. |
| 11 | Trichoblastoma and nodular BCC without printed arrows | Dermoscopy | Lesion-level histopathology | At least 800 px wide, unmarked | `case-b20261203-02`, `case-b20261203-03` | Current images are 262 to 312 px wide, and the ddx-020 images carry author arrows. |

## Priority 3: broader coverage

| # | Required diagnosis | Modality | Desired verification | Desired educational features | Complements | Reason |
|---|---|---|---|---|---|---|
| 12 | Second melanoma and dermatofibroma pair | Dermoscopy | Lesion-level histopathology | One frame with and one without a classic pale centre | `case-d20261224-27` | ddx-025 is uncertain. A separable counterpart would complete the lesson. |
| 13 | Darker skin types for all main groups | Dermoscopy and clinical | Lesion-level histopathology | Skin type stated by the source, not estimated | All groups | Skin type is rarely recorded. The effect on teaching cannot be judged at present. |
| 14 | Clinical and dermoscopic views with a stated body site | Both | As above | Matching view, distance and lighting | `case-bcc-nodular-dermoscopy`, `case-g18-16`, `case-d20261224-10` | Body site is missing in these three cases. |
| 15 | Early SCC and hypertrophic actinic keratosis | Dermoscopy and clinical | Histopathology that states invasion or its absence | Thick keratin on both sides | `case-x20261203-06` | The current pairs are clear contrasts. Real cases are harder. |
| 16 | Pyogenic granuloma, lymphangioma, ink spot lentigo | Dermoscopy | Lesion-level histopathology | Whole lesion in frame | `case-d20261224-01`, `case-d20261224-03`, `case-d20261224-15` | The benign sides of ddx-037, ddx-038 and ddx-040 have source labels only. |
| 17 | Amelanotic melanoma, whole lesion | Dermoscopy | Lesion-level histopathology | Complete border, vessels in focus | `case-b20261203-08`, `case-x20261203-09` | ddx-023 shows only part of the melanoma. |

## Requested comparisons and their state

| Requested | State |
|---|---|
| Bowen disease vs superficial BCC | Not built (no. 1 and 2). ddx-047 compares Bowen disease with psoriasis on clinical photographs and is uncertain. |
| BCC vs intradermal nevus | Not built (no. 6a). |
| Thrombosed angioma vs melanoma | Not built (no. 3). ddx-016 uses an angiokeratoma and says so. |
| SCC vs keratoacanthoma | Built as ddx-013, unscored (no. 4). |
| Nail melanoma vs subungual haemorrhage | Built as ddx-017, unscored (no. 5 and 6). |

## Left in reserve

12 stored comparisons meet the formal criteria but were not built, because they repeat an existing lesson, show too little, or need a clinician first. The reason for each is in `COMPARISON-MATRIX.md`. More pairs from this list would add number, not learning value.

`pink-11` (Bowen disease) in the pink lesion collection might support a Bowen pair once a superficial BCC exists. `pink-09` is a micronodular BCC and must not be used as a superficial one.
