# Six Hautkrebsscreening contrast cases, 4 December 2026

Educational drafts requiring clinician review. All 115 existing case payloads, their fingerprints, and all human-review decisions remain unchanged. The six new records form three targeted screening comparisons (pigmented trunk melanoma vs. seborrheic keratosis mimic, pink-dominant lower-limb melanoma vs. pale nevus, and scar-like superficial-appearing BCC vs. exophytic vascular-rich cSCC). They stay context-only in the mixed-case training flow until further pattern annotation.

Source: [Hospital Italiano de Buenos Aires ISIC collection 251](https://api.isic-archive.com/collections/251/), [dataset DOI and CC BY 4.0 license](https://doi.org/10.34970/587329), and the [published data descriptor](https://doi.org/10.1038/s41597-023-02630-0). Clinical and dermoscopic files were verified against individual public image API records and the collection CSV. Both images of each case share one lesion identifier and record `histopathology` as the diagnosis confirmation method. Pathology reports and slides are not included; no histological subtype or invasion depth is inferred. The dataset publication describes ethics approval for de-identified public release and a waiver of consent for secondary research use.

| Case | Source label | Lesion | Clinical image | Dermoscopy image | Comparison |
| --- | --- | --- | --- | --- | --- |
| case-s20261204-01 | Cutaneous melanoma | IL_7131880 | ISIC_2114677 | ISIC_0638700 | case-s20261204-02 |
| case-s20261204-02 | Seborrheic keratosis | IL_2920159 | ISIC_2214759 | ISIC_4486613 | case-s20261204-01 |
| case-s20261204-03 | Cutaneous melanoma | IL_4512262 | ISIC_1135829 | ISIC_5033005 | case-s20261204-04 |
| case-s20261204-04 | Melanocytic nevus | IL_6061997 | ISIC_9905557 | ISIC_0151137 | case-s20261204-03 |
| case-s20261204-05 | Basal cell carcinoma | IL_1022413 | ISIC_0133773 | ISIC_5794546 | case-s20261204-06 |
| case-s20261204-06 | Squamous cell carcinoma | IL_9826099 | ISIC_0765095 | ISIC_0437776 | case-s20261204-05 |

All six lesions belong to six distinct anonymized individuals on non-facial sites (trunk and extremities). All twelve full frames were visually inspected before inclusion. Both sides of each pair are at least 960 pixels on their shorter edge. Images retain the full frame with orientation normalized, EXIF stripped, and a maximum long edge of 1420 pixels at JPEG quality 86. Original and output SHA-256 digests, dimensions and conversion details are recorded in `acquisition-ledger.js` and each image's provenance block. No generated image edits or overlaid marks were added.

Each case includes diagnosis-neutral pre-reveal observations, a stated differential, source limitations, English, Turkish and German prose, and 80–150 word trilingual reasoning notes. All six cases remain `clinician review required` in `review-status.json`.
