# In Situ Hunter

**Educational use only. Not a substitute for diagnosis.** (Turkish: *Eğitim amaçlı. Tanı yerine geçmez.*)

In Situ Hunter (Turkish: *In Situ Avcısı*) trains the eye to recognise melanoma in situ at dermoscopy. It opens from the home page, the main navigation or `?insitu=clues`, `?insitu=face`, `?insitu=quiz` and `?insitu=card`.

| Part | Content |
|---|---|
| 1. Trunk and extremity clues | Eight clue cards: focal atypical network, peripheral irregular dots or globules, regression, white lines, asymmetry (chaos), ugly duckling, change over time, changing lesion in an adult. Each card has "what it looks like", "why it matters" and cited sources. |
| 2. Facial lentigo maligna clues | Six cards (asymmetric pigmented follicular openings, grey dots and circles, annular-granular pattern, angulated lines, rhomboidal structures, obliterated follicles) and the inverse approach against pigmented actinic keratosis, solar lentigo or flat seborrheic keratosis and lichenoid keratosis. |
| 3. In Situ or Nevus? | A spaced-repetition quiz with 80 real ISIC images. |
| 4. Bedside decision card | A checklist (compare and ask, TADA, Chaos and Clues, 3-point checklist, face) that ends in guidance for biopsy or short-interval digital dermoscopic follow-up. It never names a diagnosis. |

## Files

- `insitu-data.js`: all learner-facing text (English and Turkish), the source list and the decision card.
- `insitu-images.js`: one record per image (ISIC id, licence, contributor, diagnosis, site, age, sex, checksums of the copy and of the original).
- `assets/media/insitu/`: the 80 JPEG copies and `ATTRIBUTION.md`.
- `insitu-engine.js`: Leitner boxes, card selection, sensitivity and specificity. Pure functions.
- `insitu-app.js`, `insitu.css`: the screen. The data, image list and engine load only when the screen first opens.
- `tests/insitu.test.js`, `tests/insitu-app.test.js`.

## Review status

Every unit carries `reviewStatus: "clinician review required"` and `clinicalReview: null`, like the other newer teaching modules. The screen says so in plain words. These units are not entered in `review-status.json`, so no existing review decision, fingerprint or count changes. A physician must review and attest the content before the label can change.

## Statements and sources

Statements are limited to what the cited source reports. Clue cards, the decision card and the quiz feedback cite PubMed- or DOI-verified articles, plus three named reference pages (two dermoscopedia chapters and one DermNet page) that are marked as descriptive. Notes worth knowing:

- TADA is by Rogers et al. (J Am Board Fam Med 2016), not Rosendahl.
- "Chaos and Clues" is Rosendahl et al. (Aust Fam Physician 2012). It has no DOI, so the PubMed record is linked.
- No verified source gives an age threshold such as 50 years for a new lesion. The card says so and uses "changing lesion in an adult", the exception that Chaos and Clues names.
- The 3-month interval comes from short-term sequential digital dermoscopy studies (Menzies 2001, Altamura 2008, Argenziano 2008). Short-term follow-up detected only 75% of lentigo maligna melanomas, so the card warns against relying on it for suspicious facial lesions.

## Images and licences

- Source: ISIC Archive (https://www.isic-archive.com), API v2. Filters: dermoscopic images, `diagnosis_confirm_type` = histopathology, licence CC-0 or CC-BY.
- **CC-BY-NC images are excluded.** `CASE_LICENSING.md` forbids them.
- **CC-BY version.** ISIC lists these images as "CC-BY" without a version number. `CASE_LICENSING.md` asks for an explicit 4.0 deed. ISIC's dataset documentation describes its CC-BY datasets as Creative Commons Attribution 4.0 International, so the records say CC BY 4.0, but each CC-BY record carries `license.verified: false` and the screen marks it with an asterisk. A person should confirm this reading, or remove the CC-BY images (27 CC-0 images would remain), before wider reuse.
- Positive class: `diagnosis_3` = Melanoma in situ (including lentigo maligna type, superficial spreading type and nevus-associated). Benign class: nevi (junctional and atypical included), solar lentigo, seborrheic keratosis, lichen planus-like keratosis and lentigo. No malignant label sits in the benign class.
- Selection: ranked by a stable hash, balanced by class and by site (head and neck against trunk and limbs) and by contributor, then checked by eye. Images with rulers, ink or pen marks, text labels, hair-covered or near-blank fields or very low contrast were removed.
- Modification: downscaled to a maximum edge of 720 px and re-encoded as a progressive JPEG (quality 78). Nothing was cropped, retouched, recoloured or annotated. The original SHA-256 and size are recorded, and the test suite verifies the checksum of each shipped file.
- File names are ISIC ids, so they do not reveal the class.

## Quiz behaviour

- Binary answer: in situ, or nevus or other benign lesion. Site, approximate age and sex are shown before the answer.
- After the answer: histopathology label from ISIC, class-level "look for" guidance for the site and class, sources, provenance and licence. The guidance never claims a structure is present in the image.
- Leitner boxes 1 to 5 return after about 10 minutes, then 1, 3, 7 and 21 days. A miss goes to box 1 and returns after four other cards in the same session. Those immediate repeats are left out of the statistics.
- Statistics: sensitivity for in situ and specificity with Wilson 95% intervals, counts, images per box and a missed-case list. Progress lives in `localStorage` under `docutis-insitu-v1` and can be reset.

## Limitations

- Eighty images from a few contributors. Differences in image style between contributors can still act as a shortcut. The set is balanced by contributor group and site to reduce this, not to remove it.
- ISIC gives no lesion or patient identifier for these records, so near-duplicates from one patient cannot be excluded with certainty.
- Only one atypical (dysplastic) nevus passed the quality filter, so this hard mimic is underrepresented.
- The site field is coarse ("head and neck"), so facial guidance is also shown for scalp and neck images.
- The module does not teach the ugly duckling sign, which needs a patient's other lesions.
