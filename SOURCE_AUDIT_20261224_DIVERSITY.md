# Twenty-eight diversity cases, 24 December 2026

Educational drafts requiring clinician review. All 121 earlier case payloads, fingerprints and human review decisions are unchanged. The records form 14 comparisons, each with one malignant and one benign lesion. They stay context-only in mixed-case training until patterns are annotated.

## Why these cases

The library held one vascular tumour (a cherry angioma) and one case whose patient notes mention skin type. This batch adds the first Kaposi sarcoma, mammary Paget disease, dermatofibrosarcoma protuberans, pyogenic granuloma, lymphangioma, angiokeratoma, ink spot lentigo and spider telangiectasia cases. Six cases record Fitzpatrick skin types IV to VI. It adds no inflammatory or infectious case; that gap remains open.

## Sources and rights

| Dataset | Rights | Labels and consent, per the publisher |
| --- | --- | --- |
| [HIBA Skin Lesions, ISIC 251](https://doi.org/10.34970/587329) | CC BY 4.0 | Ethics approval and consent waiver for secondary use ([data descriptor](https://doi.org/10.1038/s41597-023-02630-0)). |
| [DERM12345, ISIC 399](https://doi.org/10.34970/705541) | CC BY 4.0 | Collected in Türkiye. Ethics review, anonymized data, consent waived. All malignant lesions biopsy proven; benign labels by consensus of two dermatologists, follow-up or histopathology ([data descriptor](https://doi.org/10.1038/s41597-024-04104-3)). |
| [PAD-UFES-20, ISIC 406](https://doi.org/10.17632/zr7vgbcyr2.1) | CC BY 4.0 | Collected in Brazil with ethics approval and patient consent. All skin cancers biopsy proven ([data descriptor](https://doi.org/10.1016/j.dib.2020.106221)). |

HAM10000, BCN20000, MILK10k and BALD were not used: their non-commercial terms do not meet [CASE_LICENSING.md](CASE_LICENSING.md).

## Cases

| Case | Source label | Dataset | Images | Confirmation | Fitzpatrick type | Compared with |
| --- | --- | --- | --- | --- | --- | --- |
| case-d20261224-01 | Kaposi sarcoma | DERM12345 | [ISIC_1518577](https://api.isic-archive.com/images/ISIC_1518577/) (dermoscopy) | histopathology | not recorded | 02 |
| case-d20261224-02 | Pyogenic granuloma | DERM12345 | [ISIC_5613786](https://api.isic-archive.com/images/ISIC_5613786/) (dermoscopy) | source label | not recorded | 01 |
| case-d20261224-03 | Kaposi sarcoma | DERM12345 | [ISIC_4325939](https://api.isic-archive.com/images/ISIC_4325939/) (dermoscopy) | histopathology | not recorded | 04 |
| case-d20261224-04 | Lymphangioma | DERM12345 | [ISIC_1801904](https://api.isic-archive.com/images/ISIC_1801904/) (dermoscopy) | source label | not recorded | 03 |
| case-d20261224-05 | Mammary Paget disease | DERM12345 | [ISIC_2356294](https://api.isic-archive.com/images/ISIC_2356294/) (dermoscopy) | histopathology | not recorded | 06 |
| case-d20261224-06 | Lichen planus-like keratosis | DERM12345 | [ISIC_7366173](https://api.isic-archive.com/images/ISIC_7366173/) (dermoscopy) | source label | not recorded | 05 |
| case-d20261224-07 | Dermatofibrosarcoma protuberans | DERM12345 | [ISIC_1711766](https://api.isic-archive.com/images/ISIC_1711766/) (dermoscopy) | histopathology | not recorded | 08 |
| case-d20261224-08 | Dermatofibroma | HIBA Skin Lesions | [ISIC_8969985](https://api.isic-archive.com/images/ISIC_8969985/) (clinical)<br>[ISIC_2700225](https://api.isic-archive.com/images/ISIC_2700225/) (dermoscopy) | histopathology | II | 07 |
| case-d20261224-09 | Cutaneous melanoma | HIBA Skin Lesions | [ISIC_9097641](https://api.isic-archive.com/images/ISIC_9097641/) (clinical)<br>[ISIC_4319626](https://api.isic-archive.com/images/ISIC_4319626/) (dermoscopy) | histopathology | II | 10 |
| case-d20261224-10 | Angiokeratoma | DERM12345 | [ISIC_7749454](https://api.isic-archive.com/images/ISIC_7749454/) (dermoscopy) | source label | not recorded | 09 |
| case-d20261224-11 | Cutaneous melanoma | HIBA Skin Lesions | [ISIC_3234368](https://api.isic-archive.com/images/ISIC_3234368/) (clinical)<br>[ISIC_2212637](https://api.isic-archive.com/images/ISIC_2212637/) (dermoscopy) | histopathology | II | 12 |
| case-d20261224-12 | Benign vascular lesion (specific type not recorded) | HIBA Skin Lesions | [ISIC_3388616](https://api.isic-archive.com/images/ISIC_3388616/) (clinical)<br>[ISIC_5916445](https://api.isic-archive.com/images/ISIC_5916445/) (dermoscopy) | source label | II | 11 |
| case-d20261224-13 | Cutaneous melanoma | HIBA Skin Lesions | [ISIC_9098311](https://api.isic-archive.com/images/ISIC_9098311/) (clinical)<br>[ISIC_8786983](https://api.isic-archive.com/images/ISIC_8786983/) (dermoscopy) | histopathology | II | 14 |
| case-d20261224-14 | Seborrheic keratosis | HIBA Skin Lesions | [ISIC_5959220](https://api.isic-archive.com/images/ISIC_5959220/) (clinical)<br>[ISIC_3750476](https://api.isic-archive.com/images/ISIC_3750476/) (dermoscopy) | histopathology | III | 13 |
| case-d20261224-15 | Cutaneous melanoma | HIBA Skin Lesions | [ISIC_4661821](https://api.isic-archive.com/images/ISIC_4661821/) (clinical)<br>[ISIC_4719387](https://api.isic-archive.com/images/ISIC_4719387/) (dermoscopy) | histopathology | II | 16 |
| case-d20261224-16 | Ink spot lentigo | DERM12345 | [ISIC_7109790](https://api.isic-archive.com/images/ISIC_7109790/) (dermoscopy) | source label | not recorded | 15 |
| case-d20261224-17 | Basal cell carcinoma | HIBA Skin Lesions | [ISIC_7796132](https://api.isic-archive.com/images/ISIC_7796132/) (clinical)<br>[ISIC_6240035](https://api.isic-archive.com/images/ISIC_6240035/) (dermoscopy) | histopathology | II | 18 |
| case-d20261224-18 | Melanocytic nevus | HIBA Skin Lesions | [ISIC_5770532](https://api.isic-archive.com/images/ISIC_5770532/) (clinical)<br>[ISIC_6479781](https://api.isic-archive.com/images/ISIC_6479781/) (dermoscopy) | histopathology | II | 17 |
| case-d20261224-19 | Basal cell carcinoma | PAD-UFES-20 | [ISIC_5903817](https://api.isic-archive.com/images/ISIC_5903817/) (clinical) | histopathology | V | 20 |
| case-d20261224-20 | Seborrheic keratosis | PAD-UFES-20 | [ISIC_2752010](https://api.isic-archive.com/images/ISIC_2752010/) (clinical) | histopathology | V | 19 |
| case-d20261224-21 | Cutaneous melanoma | PAD-UFES-20 | [ISIC_1417631](https://api.isic-archive.com/images/ISIC_1417631/) (clinical) | histopathology | IV | 22 |
| case-d20261224-22 | Seborrheic keratosis | PAD-UFES-20 | [ISIC_1684376](https://api.isic-archive.com/images/ISIC_1684376/) (clinical) | histopathology | VI | 21 |
| case-d20261224-23 | Squamous cell carcinoma | PAD-UFES-20 | [ISIC_4848137](https://api.isic-archive.com/images/ISIC_4848137/) (clinical) | histopathology | IV | 24 |
| case-d20261224-24 | Seborrheic keratosis | PAD-UFES-20 | [ISIC_9553562](https://api.isic-archive.com/images/ISIC_9553562/) (clinical) | expert consensus | IV | 23 |
| case-d20261224-25 | Basal cell carcinoma | HIBA Skin Lesions | [ISIC_4489603](https://api.isic-archive.com/images/ISIC_4489603/) (clinical)<br>[ISIC_9444427](https://api.isic-archive.com/images/ISIC_9444427/) (dermoscopy) | histopathology | III | 26 |
| case-d20261224-26 | Spider telangiectasia | DERM12345 | [ISIC_2687778](https://api.isic-archive.com/images/ISIC_2687778/) (dermoscopy) | source label | not recorded | 25 |
| case-d20261224-27 | Cutaneous melanoma | HIBA Skin Lesions | [ISIC_3311204](https://api.isic-archive.com/images/ISIC_3311204/) (clinical)<br>[ISIC_7465137](https://api.isic-archive.com/images/ISIC_7465137/) (dermoscopy) | histopathology | II | 28 |
| case-d20261224-28 | Dermatofibroma | HIBA Skin Lesions | [ISIC_7901155](https://api.isic-archive.com/images/ISIC_7901155/) (clinical)<br>[ISIC_8470466](https://api.isic-archive.com/images/ISIC_8470466/) (dermoscopy) | histopathology | III | 27 |

Eight cases have no histopathology in the public record. Their confirmation field, confidence note and comparison text say so. No subtype, depth or tissue result was inferred. Anatomical sites are the source values; DERM12345 records none.

## Image checks

All 40 frames were inspected individually by AI for identifying features and for agreement with the written observations. This is not clinician review. Metadata was removed and the long edge limited to 1420 pixels at JPEG quality 86. One frame (case 07) was cropped to remove a partial device date stamp; the others are full frames. Case 16 is small in the archive (768 by 403 pixels) and was kept because it shows the line pattern clearly. Source and output SHA-256 values are in `acquisition-ledger.js`.

## Background literature for the teaching lines

The teaching lines describe the stored images and add cautious limits. No accuracy figure is quoted.

- Kaposi sarcoma, dermoscopic findings: [doi:10.1111/ajd.13150](https://doi.org/10.1111/ajd.13150); multicolored pattern also outside Kaposi sarcoma: [doi:10.3390/dermatopathology11040035](https://doi.org/10.3390/dermatopathology11040035)
- Pyogenic granuloma as a simulator of amelanotic melanoma: [doi:10.1111/j.1365-2133.2010.10040.x](https://doi.org/10.1111/j.1365-2133.2010.10040.x)
- Lymphangioma circumscriptum, lacunae and white lines: [doi:10.1111/ajd.12668](https://doi.org/10.1111/ajd.12668)
- Solitary angiokeratoma: [doi:10.1001/archderm.143.3.318](https://doi.org/10.1001/archderm.143.3.318)
- Dermatofibrosarcoma protuberans, vessels and pink background: [doi:10.5826/dpc.0902a10](https://doi.org/10.5826/dpc.0902a10)
- Mammary Paget disease: [doi:10.1590/s0365-05962013000200023](https://doi.org/10.1590/s0365-05962013000200023)
- Lichen planus-like keratosis and regression: [doi:10.1111/j.1468-3083.2007.02296.x](https://doi.org/10.1111/j.1468-3083.2007.02296.x)
- Ink spot lentigo: [doi:10.1001/archderm.1992.01680170066008](https://doi.org/10.1001/archderm.1992.01680170066008)
- Pigmented basal cell carcinoma in skin of color: [doi:10.36849/jdd.9342](https://doi.org/10.36849/jdd.9342)

These were checked as bibliographic records and abstracts, not as full texts.

## Correction, 26 December 2026

case-d20261224-12 was published as “Cherry angioma”. The two ISIC records name only “Benign soft tissue proliferations - Vascular” and record no histopathology or confirmation method. The label is now “Benign vascular lesion”. The images, observations and review status are unchanged. The case stays readable but is excluded from scored exercises, because the source does not support one specific answer.
