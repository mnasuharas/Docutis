# Ten contrast cases, 3 December 2026

Educational drafts requiring clinician review. The previous 105 case payloads, their fingerprints, and all human-review decisions are unchanged. The ten new records form five image-specific comparisons. They are context-only in the mixed-case training flow.

Source: [Hospital Italiano de Buenos Aires ISIC collection 251](https://api.isic-archive.com/collections/251/), [dataset DOI and CC BY 4.0 license](https://doi.org/10.34970/587329), and the [published data descriptor](https://doi.org/10.1038/s41597-023-02630-0). Clinical and dermoscopic files were checked against individual public image API records and the collection CSV. The two images of each case share a lesion identifier and record histopathology as the diagnosis confirmation method. The pathology reports and slides are not included. Labels do not establish histological subtype or invasion depth. The dataset publication describes ethics approval for de-identified public release and a waiver of consent for secondary research use.

| Case | Source label | Lesion | Clinical image | Dermoscopy image | Comparison |
| --- | --- | --- | --- | --- | --- |
| case-x20261203-01 | Actinic keratosis | IL_0909134 | ISIC_0973304 | ISIC_9323828 | case-x20261203-06 |
| case-x20261203-02 | Dermatofibroma | IL_0786376 | ISIC_0962020 | ISIC_9351344 | case-x20261203-10 |
| case-x20261203-03 | Seborrheic keratosis | IL_3664250 | ISIC_0799918 | ISIC_6486288 | case-x20261203-04 |
| case-x20261203-04 | Melanoma | IL_4606486 | ISIC_1112864 | ISIC_2505335 | case-x20261203-03 |
| case-x20261203-05 | Melanoma | IL_2793518 | ISIC_4079825 | ISIC_3176105 | case-x20261203-09 |
| case-x20261203-06 | Squamous cell carcinoma | IL_5443888 | ISIC_4732712 | ISIC_1609875 | case-x20261203-01 |
| case-x20261203-07 | Squamous cell carcinoma | IL_0337405 | ISIC_3424187 | ISIC_6119111 | case-x20261203-08 |
| case-x20261203-08 | Basal cell carcinoma | IL_8887437 | ISIC_7338852 | ISIC_8412921 | case-x20261203-07 |
| case-x20261203-09 | Basal cell carcinoma | IL_7302914 | ISIC_9107240 | ISIC_2113665 | case-x20261203-05 |
| case-x20261203-10 | Nevus | IL_5313721 | ISIC_5007626 | ISIC_8150058 | case-x20261203-02 |

All ten lesions belong to distinct anonymized individuals. The source full frames were inspected. Both local sides of each pair are at least 500 pixels. Image files retain the full frame, have orientation normalized, EXIF removed and a maximum long edge of 1420 pixels. Original and output SHA-256 digests, dimensions and conversion details are recorded in `acquisition-ledger.js` and image provenance. There are no generated image edits or overlaid diagnostic marks.

Each record has diagnosis-neutral pre-reveal observations, a stated differential, source limitations, Turkish and German case prose, and Turkish and German reasoning notes. Contrast cards name visible frame differences; they are not validated diagnostic rules. No new case is marked clinician reviewed. The public review manifest must be synchronized separately before release so it includes these new review-required units, while preserving all pre-existing decisions and fingerprints.
