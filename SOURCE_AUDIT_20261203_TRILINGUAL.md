# Five trilingual case additions, 3 December 2026

Educational drafts; clinician review required. No clinician review or attestation was created.

Five previously unused lesions from Hospital Italiano de Buenos Aires, ISIC collection 251, were checked against the public per-image API records and the collection CSV. Both images of each lesion have matching lesion identifiers, separate clinical and dermoscopic modalities, CC-BY rights and `histopathology` confirmation metadata. Pathology reports and slides are not provided; no histological subtype, stage or depth is inferred.

| Case | Source diagnosis | Clinical image | Dermoscopy image | Lesion identifier |
| --- | --- | --- | --- | --- |
| case-t20261203-01 | Melanoma | ISIC_0094098 | ISIC_1452632 | IL_6961144 |
| case-t20261203-02 | Basal cell carcinoma | ISIC_0119854 | ISIC_8102884 | IL_9587318 |
| case-t20261203-03 | Squamous cell carcinoma, NOS | ISIC_3289563 | ISIC_0342851 | IL_3865867 |
| case-t20261203-04 | Seborrheic keratosis | ISIC_8539737 | ISIC_0135184 | IL_2147560 |
| case-t20261203-05 | Nevus | ISIC_6925301 | ISIC_0115851 | IL_3312003 |

Source: [collection and license](https://api.isic-archive.com/doi/hospital-italiano-de-buenos-aires-skin-lesions-images-2019-2022/), [public collection](https://api.isic-archive.com/collections/251/), [metadata CSV](https://isic-archive.s3.amazonaws.com/dois/10.34970-587329/hospital-italiano-de-buenos-aires-skin-lesions-images-2019-2022.csv). Each case links its two individual image records. Attribution and the de-identified release's consent basis follow the existing HIBA acquisition records.

Both full frames of every pair were visually inspected. The BCC dermoscopy has limited focus; its text explicitly avoids asserting an arborizing vessel pattern. The SCC record does not establish invasion or subtype. No annotations, invented measurements or automatically assigned dermoscopic pattern tokens were added. Existing case images and case content were preserved.

Images were oriented and re-encoded as complete frames with a maximum long edge of 1420 pixels at JPEG quality 86. Original and output SHA-256 hashes, source dimensions and transformation details are recorded in acquisition-ledger.js and each image's provenance. No generative image modification was used.

Each case has English, Turkish and German titles, observations, interpretations, differentials, teaching points, source limitations, modality comparison and an 80–150 word reasoning note. The German dictionary uses the English note as its key, preserving live language switching. Source attribution and original identifiers remain in their original form.

Validation: all 100 existing clinical fingerprints match the previous release. Case, acquisition, paired-modality and governance validators pass. The dependency-free suite passes 516 tests, with one local Chromium-dependent check skipped because its executable is unavailable. The managed browser separately verified the new melanoma pair, diagnosis concealment and reveal, and German/English reasoning-note switching. No separate mobile rendering check is claimed. German core-explanation coverage is 105/105 cases.
