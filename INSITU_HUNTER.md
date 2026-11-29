# In Situ Hunter

**Educational use only. Not a substitute for diagnosis.** (Turkish: *Eğitim amaçlı. Tanı yerine geçmez.*)

In Situ Hunter (Turkish: *In Situ Avcısı*) trains the eye to recognise melanoma in situ at dermoscopy. It opens from the home page, the main navigation or `?insitu=clues`, `?insitu=face`, `?insitu=quiz` and `?insitu=card`.

| Part | Content |
|---|---|
| 1. Trunk and extremity clues | Eight clue cards: focal atypical network, peripheral irregular dots or globules, regression, white lines, asymmetry (chaos), ugly duckling, change over time, changing lesion in an adult. Each card has "what it looks like", "why it matters" and cited sources. |
| 2. Facial lentigo maligna clues | Six cards (asymmetric pigmented follicular openings, grey dots and circles, annular-granular pattern, angulated lines, rhomboidal structures, obliterated follicles) and the inverse approach against pigmented actinic keratosis, solar lentigo or flat seborrheic keratosis and lichenoid keratosis. |
| 3. Melanoma in Situ and Its Mimics | A spaced-repetition quiz with 156 real ISIC images (70 melanoma in situ, 86 benign), a biopsy / follow-up / routine decision, a confidence rating, difficulty levels, body-region filters, per-image draft descriptions, a side-by-side compare and a zoom viewer. |
| 4. Bedside decision card | A checklist (compare and ask, TADA, Chaos and Clues, 3-point checklist, face) that ends in guidance for biopsy or short-interval digital dermoscopic follow-up. It never names a diagnosis. |

## Files

- `insitu-data.js`: all learner-facing text (English and Turkish), the source list and the decision card.
- `insitu-images.js`: one record per image (ISIC id, diagnosis group, difficulty, licence, contributor, diagnosis, site, age, sex, size, dermoscopy type, checksums of the copy and of the original, compare partners).
- `insitu-notes.js`: the per-image descriptions (see below), their fixed bilingual vocabulary, the method statement and the difficulty rule.
- `assets/media/insitu/`: the 156 JPEG copies (about 5.9 MB) and `ATTRIBUTION.md`.
- `insitu-engine.js`: Leitner boxes, card selection, decisions, calibration, cost counters, filters, breakdowns, sensitivity and specificity, and the zoom maths. Pure functions.
- `insitu-app.js`, `insitu.css`: the screen. The text loads when the screen first opens. The image list, the notes and the engine (about 270 kB) load only when the quiz tab opens, so the home page and the three other parts do not get heavier.
- `tests/insitu.test.js`, `tests/insitu-v2.test.js`, `tests/insitu-app.test.js`.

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
- **CC-BY version.** ISIC lists these images as "CC-BY" without a version number. `CASE_LICENSING.md` asks for an explicit 4.0 deed. ISIC's dataset documentation describes its CC-BY datasets as Creative Commons Attribution 4.0 International, so the records say CC BY 4.0, but each CC-BY record carries `license.verified: false` and the screen marks it with an asterisk. A person should confirm this reading, or remove the CC-BY images (76 CC-0 images would remain: 32 in situ and 44 benign), before wider reuse.
- Licences in the 156 images: 76 CC-0 and 80 CC-BY. Contributors: Memorial Sloan Kettering Cancer Center (82), Anonymous (60), Department of Dermatology of the University of Athens (10), The University of Queensland (2), Dr. Cristian Navarrete et al. (2).
- Diagnoses (ISIC `diagnosis_3` and `diagnosis_4`):
  - Melanoma in situ, 70: not otherwise specified 26, lentigo maligna type 19, superficial spreading type 14, associated with a nevus 10, acral type 1.
  - Benign, 86: atypical (dysplastic, Clark) nevus 17, other nevi 20 (nevus 13, compound 1, junctional 1, lentiginous 2, combined 1, blue 1, deep penetrating 1), Spitz nevus 6, solar lentigo 12, lentigo 4, lichen planus-like keratosis 10, solar or lichenoid actinic keratosis 8, seborrheic keratosis 9.
  - 63 images are from the head and neck and 93 from the trunk and limbs. The benign group has 25 actinic keratoses, lichen planus-like keratoses and solar lentigines on the head and neck, the main mimics of lentigo maligna.
- Positive class: `diagnosis_3` = Melanoma in situ. Benign class: every other histopathology-confirmed label above. No malignant label sits in the benign class.
- Selection: ranked by a stable hash and balanced by class (about 45% in situ), by site (head and neck against trunk and limbs) and by contributor group. One image per lesion (`lesion_id`) and a centre-crop correlation check removed near-duplicates, including one duplicate pair found in version 1. Images were then checked by eye. Very large rulers, a skin-marker disc and an ink stain were removed. Version 1 of this file said that rulers were removed; that was wrong, because small ruler ticks remain at the edge of 17 images (10 in situ, 7 benign). They are named as an image-quality caveat in the description of each of those images.
- Modification: downscaled to a maximum edge of 720 px and re-encoded as a progressive JPEG (quality 78). Nothing was cropped, retouched, recoloured or annotated. The original SHA-256 and size are recorded, and the test suite verifies the checksum of each shipped file.
- File names are ISIC ids, so they do not reveal the class.

## Per-image descriptions (draft)

- Each image has a short description of the dermoscopic structures that are visible: an overall pattern, up to four structures, symmetry and image-quality caveats. The words come from a fixed bilingual vocabulary in `insitu-notes.js`, so every statement exists in English and Turkish and can be reviewed once.
- **Who wrote them.** The Docutis assistant wrote them while looking at the downscaled 720 px copies. The images were shown again in random order with number labels only. This reduces diagnosis bias but does not remove it, because the same assistant selected the images. No physician has checked them.
- **Conservative by design.** Where a structure could not be named with reasonable confidence, the image is marked "general hint" (17 images: 8 in situ, 9 benign) and shows the class-level guidance only. 139 images have a description. The descriptions say nothing about histology beyond the ISIC record, and they avoid diagnostic words.
- The screen labels every description "Educational draft pending physician review". The notes file carries `reviewStatus: "clinician review required"` and `clinicalReview: null`, so these descriptions can be fed into review units. They are not entered in `review-status.json`.
- ISIC metadata shown with the answer: dermoscopy type, size (mm) and the melanocytic flag, where the record has them.

## Difficulty

Difficulty (easy, medium, hard) combines a visual rating (1 clear, 3 subtle) from the description pass with a floor for classic mimic groups: lentigo maligna, nevus-associated melanoma in situ, atypical or Spitz nevi, lichen planus-like keratosis, actinic keratosis and facial solar lentigo are at least medium, and acral melanoma in situ is hard. Ordinary nevi, seborrheic keratoses, lentigines and trunk or limb solar lentigines count one level easier. Result: 29 easy, 78 medium, 49 hard. The levels have not been calibrated against learner results.

## Quiz behaviour

- **Three stages.** Select visible structures, then pattern, symmetry and a main clue, then explicitly classify as melanoma in situ or another diagnosis and independently record biopsy, short-interval follow-up or routine review. Only the explicit classification is scored. The comparison group includes actinic keratosis and is not labelled uniformly benign. Observation choices are retained in the answer log and shown beside the draft description without structure scoring.
- **Management feedback.** Management is not graded from histology alone. A biopsy of another diagnosis is not labelled unnecessary; uncertainty may justify biopsy. Follow-up or routine review of a source-labelled in situ lesion is flagged as a potential delay separately from diagnosis accuracy. Counters describe choices in the quiz, not actual outcomes.
- **Confidence.** Before deciding, the learner can mark "sure" or "not sure". The statistics compare accuracy in the two groups with Wilson 95% intervals, count answers that were wrong while sure, and say whether feeling sure predicts being right (needs about 8 rated answers per level).
- **Practice settings.** Body region (all, face, head and neck, trunk and extremities) and mode (all with spaced repetition, easy only, medium only, hard only, missed only). The difficulty badge is shown after the answer so it does not give the answer away.
- **Compare.** Shared and differing structure labels are displayed from both existing drafts, with a warning that unreviewed draft differences are not validated discriminators. If either image lacks detailed notes, no specific discriminator is invented. After answering, "Compare with a Similar Case" shows the image next to a similar-looking image of the other class, chosen by colour and by the draft descriptions (up to two partners per image, no image used as partner more than five times), with diagnosis, site, licence and attribution.
- **Zoom.** "Enlarge and Zoom" opens a dialog: pinch, wheel, double-tap or buttons to zoom (up to 6 times), drag to move, keyboard keys and Escape. The picture is only scaled and moved with CSS. An opt-in link loads the full-resolution original from the ISIC image server and tells the learner its size first.
- After the answer: the ISIC histopathology label, the description or general-hint badge, class-level "look for" guidance for the site and class, sources, provenance and licence. The class-level guidance never claims a structure is present in the image.
- Leitner boxes 1 to 5 return after about 10 minutes, then 1, 3, 7 and 21 days. A miss goes to box 1 and returns after four other cards in the same session. Those immediate repeats are left out of the statistics.
- Statistics: sensitivity for in situ and specificity with Wilson 95% intervals, calibration, a table of decisions by class, the cost counters (delayed diagnoses, unnecessary biopsies, biopsy yield in this quiz), accuracy by diagnosis group, difficulty and body region (weakest first, groups with fewer than 3 answers hidden), counts, images per box and a missed-case list. Progress lives in `localStorage` under `docutis-insitu-v1` (version 1 progress still loads) and can be reset.

## Limitations

- 156 images from a few contributors (two supply 91%). Differences in image style between contributors can still act as a shortcut. The set is balanced by contributor group, class and site to reduce this, not to remove it.
- Only one acral melanoma in situ is included. The acral filter mostly returned nail-unit lesions, which are a different teaching problem. The nevus and lentigo mimics of acral skin are not covered.
- The benign mimics are mostly nevi, keratoses and lentigines. Pigmented basal cell carcinoma, flat melanocytic lesions of the genital area and similar traps are not included.
- The per-image descriptions are an AI reading of 720 px copies, they are not strictly blind, and no physician has checked them. Expect some wrong or missing structures. Report them, and review them before the label changes.
- Difficulty is not empirically calibrated. The visual rating is one reader's judgement.
- Compare partners are chosen by colour and by the draft descriptions, so a partner can look more or less similar than intended.
- The set has one image per ISIC lesion id. Different lesions of the same patient can still appear.
- The site field is coarse ("head and neck"), so facial guidance is also shown for scalp and neck images.
- The module does not teach the ugly duckling sign, which needs a patient's other lesions.
- Biopsy yield and the other cost counters describe the mix of this quiz, not clinical practice.
- The CI workflow does not syntax-check the new files (`insitu-notes.js`) because the push token has no `workflow` scope. The test suite loads and checks them.

## Version 3 scoring migration

Progress remains under `docutis-insitu-v1`, with state version 3 readable alongside versions 1 and 2. Existing repetition boxes remain. Legacy logs inferred from a management choice are tagged as legacy and excluded from the new diagnosis statistics; explicit classification logs retain their independent management choice after reload. No physician review status has changed.
