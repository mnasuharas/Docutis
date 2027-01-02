# Clinical photographs for Fine Distinctions: candidates

Status: AI-assisted draft. **Owner privacy review pending, clinician review required.** Nothing here is integrated. The photographs are not in this repository; they are in a private review package given to the owner.

Educational material, not a diagnostic tool.

## Result

123 photographs of 122 patients from 117 articles, 45 teaching pairs. 88 photographs show a requested disease, 35 show a disease that imitates one. All are CC BY 4.0. In 26 pairs the photograph alone cannot separate the diagnoses; `pairs.json` says so. Three pairs show two looks of one diagnosis.

`statistics.json` holds the screening numbers, the rejected articles and the diagnoses for which no usable photograph was found: rosacea, nummular eczema, sebopsoriasis, superficial tinea capitis, classic scabies, papular urticaria, impetigo, ecthyma, furuncle, molluscum, classic herpes simplex, plantar wart, corn, lichen simplex, pityriasis alba, pityriasis versicolor, acne conglobata, erythema migrans and erysipelas.

## Files

| File | Content |
| --- | --- |
| `manifest.json` | One record per photograph: source, figure and panel, licence, consent sentence, basis of the diagnosis, size, SHA-256 of source and crop, crop box, visible morphology (DE/TR/EN), differential diagnoses, limits |
| `pairs.json` | Teaching pairs with a note in three languages |
| `integration-records.json` | The same photographs with the field names of `image-registry.json`; ID, path and permitted uses are empty until the owner has decided |
| `statistics.json` | Numbers, duplicate check, gaps, rejected articles |
| `data/` | Hand-written input: crop boxes, descriptions, pairs, reasons for rejection |
| `tools/` | Search, screening, crop and manifest scripts |
| `verify.py` | Checks the records, and the private package if its path is given |

## Method

1. Europe PMC search for each diagnosis, full text from the PMC open-data bucket. 25,549 articles were read by script: licence, consent sentence, age, legend, diagnosis, third-party wording.
2. Figures were sorted by a skin filter, then looked at on contact sheets, then singly at full size with a ruler.
3. One panel was cut out. JPEG quality 93, metadata removed, no scaling, no change of colour.
4. Every accepted article was read again for licence, consent sentence, patient age, basis of the diagnosis and corrections. One article has a correction; it concerns only the funding statement.
5. Duplicates: SHA-256 and perceptual hash against 810 images in the repository, DOI and PMCID against `image-registry.json`, patients within an article and articles that share authors.

Accepted only with CC BY 4.0, CC BY-SA 4.0, CC0 or public domain, and a statement that the patient agreed to publication of images or photographs. Ethics approval, a waiver, "obtained or waived" or verbal consent alone led to rejection, as did children, undocumented age, a recognisable face, the genital area, tattoos, arrows on the lesion and crops below 300 px.

## Limits

- The consent sentence is the authors' statement. The signed form was not seen.
- 61 diagnoses rest on the clinical judgement of the authors; no laboratory proof is reported for them.
- Descriptions, pairs and notes were written by an AI assistant from the photograph and the article. No clinician has read them.
- The three photographs cc-001, cc-003 and cc-004 show nose, mouth and chin together. They need particular attention in the privacy review.
- cc-039 uses a figure that is also selected in the open draft pull request 392.
- Many source files are 800 px wide or smaller. Nothing was enlarged.

## Run again

Set `VG_WORK` to a folder outside the repository. Order in `tools/`: `search.py`, `search_consent.py`, `fetch.py`, `screen.py`, `images.py`, `sheets.py`, `verify_sources.py`, `build.py`, `manifest.py`. Python 3 with Pillow and NumPy. Then run `python3 verify.py <package folder>`.
