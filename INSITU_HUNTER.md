# In Situ Hunter

**Educational use only. Not a substitute for diagnosis.** (Turkish: *Eğitim amaçlı. Tanı yerine geçmez.*)

In Situ Hunter (Turkish: *In Situ Avcısı*) trains the eye to recognise melanoma in situ at dermoscopy. It opens from the home page, the main navigation or `?insitu=clues`, `?insitu=face`, `?insitu=quiz` and `?insitu=card`.

| Part | Content |
|---|---|
| 1. Trunk and extremity clues | Eight clue cards: focal atypical network, peripheral irregular dots or globules, regression, white lines, asymmetry (chaos), ugly duckling, change over time, changing lesion in an adult. Each card has "what it looks like", "why it matters" and cited sources. |
| 2. Facial lentigo maligna clues | Six cards (asymmetric pigmented follicular openings, grey dots and circles, annular-granular pattern, angulated lines, rhomboidal structures, obliterated follicles) and the inverse approach against pigmented actinic keratosis, solar lentigo or flat seborrheic keratosis and lichenoid keratosis. |
| 3. Melanoma in Situ and Its Mimics | A spaced-repetition quiz with 229 real ISIC images (98 melanoma in situ, 131 comparison lesions), a biopsy / follow-up / routine decision, a confidence rating, difficulty levels, body-region filters, per-image draft descriptions, a side-by-side compare and a zoom viewer. |
| 4. Bedside decision card | A checklist (compare and ask, TADA, Chaos and Clues, 3-point checklist, face) that ends in guidance for biopsy or short-interval digital dermoscopic follow-up. It never names a diagnosis. |

## Files

- `insitu-data.js`: all learner-facing text (English and Turkish), the source list and the decision card.
- `insitu-images.js`: one record per image (ISIC id, diagnosis group, difficulty, licence, contributor, diagnosis, site, age, sex, size, dermoscopy type, checksums of the copy and of the original, compare partners).
- `insitu-notes.js`: the per-image descriptions (see below), their fixed bilingual vocabulary, the method statement and the difficulty rule.
- `assets/media/insitu/`: the 229 JPEG copies and `ATTRIBUTION.md`.
- `insitu-engine.js`: Leitner boxes, card selection, decisions, calibration, cost counters, filters, breakdowns, sensitivity and specificity, and the zoom maths. Pure functions.
- `insitu-app.js`, `insitu.css`: the screen. The text loads when the screen first opens. The image list, the notes and the engine (about 400 kB) load only when the quiz tab opens, so the home page and the three other parts do not get heavier.
- `insitu-study.js`: the study layer on top of the engine (smart card choice, practice queues, weak-spot figures, weekly trend, the study record `docutis-study-v1`). Pure functions; loads with the quiz.
- `insitu-study-ui.js`: the study views (My Weak Spots, Daily Review, Exam Mode, Backup). Loads only when one of them opens.
- `study-strip.js`: a very small script on the home page that shows the due count and streak from localStorage (no quiz scripts needed).
- `tests/insitu.test.js`, `tests/insitu-v2.test.js`, `tests/insitu-app.test.js`, `tests/insitu-study.test.js`.

## Review status

Every unit carries `reviewStatus: "clinician review required"` and `clinicalReview: null`, like the other newer teaching modules. The screen says so in plain words. These units are not entered in `review-status.json`, so no existing review decision, fingerprint or count changes. A physician must review and attest the content before the label can change.

## Statements and sources

Statements are limited to what the cited source reports. Clue cards, the decision card and the quiz feedback cite PubMed- or DOI-verified articles, plus three named reference pages (two dermoscopedia chapters and one DermNet page) that are marked as descriptive. Notes worth knowing:

- TADA is by Rogers et al. (J Am Board Fam Med 2016), not Rosendahl.
- "Chaos and Clues" is Rosendahl et al. (Aust Fam Physician 2012). It has no DOI, so the PubMed record is linked.
- No verified source gives an age threshold such as 50 years for a new lesion. The card says so and uses "changing lesion in an adult", the exception that Chaos and Clues names.
- The 3-month interval comes from short-term sequential digital dermoscopy studies (Menzies 2001, Altamura 2008, Argenziano 2008). Short-term follow-up detected only 75% of lentigo maligna melanomas, so the card warns against relying on it for suspicious facial lesions.

## November 30 expansion

Twelve CC0, histopathology-confirmed dermoscopic images added: six head/neck melanoma in situ, three solar lentigines and three lichen planus-like keratoses. IDs, original metadata and download URLs are retained in `assets/media/insitu/batch-20261130.json`; hashes, dimensions and attribution are in the registry. Existing IDs, exact original hashes and near-duplicates (64-bit dHash distance ≤8) were excluded, and a contact sheet was visually checked. New images use conservative general hints, pending physician review. The detailed localisation exercise still uses its existing 196 descriptions.

## Images and licences (original 217-image baseline; expansion above adds 12 CC0 images)

- Source: ISIC Archive (https://www.isic-archive.com), API v2. Filters: dermoscopic images, `diagnosis_confirm_type` = histopathology, licence CC-0 or CC-BY.
- **CC-BY-NC images are excluded.** `CASE_LICENSING.md` forbids them.
- **CC-BY version.** ISIC lists these images as "CC-BY" without a version number. `CASE_LICENSING.md` asks for an explicit 4.0 deed. ISIC's dataset documentation describes its CC-BY datasets as Creative Commons Attribution 4.0 International, so the records say CC BY 4.0, but each CC-BY record carries `license.verified: false` and the screen marks it with an asterisk. A person should confirm this reading, or remove the CC-BY images (114 CC-0 images would remain: 41 in situ and 73 benign), before wider reuse.
- Licences in the 217 images: 114 CC-0 and 103 CC-BY. Contributors: Memorial Sloan Kettering Cancer Center (100), Anonymous (96), Department of Dermatology of the University of Athens (14), Hospital Italiano de Buenos Aires (3), The University of Queensland (2), Dr. Cristian Navarrete et al. (2).
- Diagnoses (ISIC `diagnosis_3` and `diagnosis_4`):
  - Melanoma in situ, 92: not otherwise specified 43 (8 of them grouped by Docutis as low-pigment appearance, and 3 on palms or soles), lentigo maligna type 20, superficial spreading type 14, associated with a nevus 10, acral type 5.
  - Benign, 125: atypical (dysplastic, Clark) nevus 25, other nevi 28 (nevus 19, compound 2, junctional 2, lentiginous 2, combined 1, blue 1, deep penetrating 1), Spitz nevus 6, acral nevus 1, solar lentigo 17, lentigo 5, lichen planus-like keratosis 15, solar or lichenoid actinic keratosis 14, seborrheic keratosis 13, subcorneal and intracorneal hemorrhage 1.
  - 101 images are from the head and neck (37 in situ, 64 benign), 95 from the trunk and limbs (47 in situ, 48 benign) and 21 from palms and soles ("acral": 8 in situ, 13 benign). The benign group has 41 actinic keratoses, lichen planus-like keratoses and solar lentigines on the head and neck, plus 7 atypical nevi there, the main mimics of lentigo maligna.
- Positive class: `diagnosis_3` = Melanoma in situ. Benign class: every other histopathology-confirmed label above. No malignant label sits in the benign class.
- Selection: ranked by a stable hash and balanced by class (about 45% in situ), by site (head and neck against trunk and limbs) and by contributor group. One image per lesion (`lesion_id`) and a centre-crop correlation check removed near-duplicates, including one duplicate pair found in version 1. Images were then checked by eye. Very large rulers, a skin-marker disc and an ink stain were removed. Version 1 of this file said that rulers were removed; that was wrong, because small ruler ticks remain at the edge of 22 images (14 in situ, 8 benign). They are named as an image-quality caveat in the description of each of those images.
- Modification: downscaled to a maximum edge of 720 px and re-encoded as a progressive JPEG (quality 78). Nothing was cropped, retouched, recoloured or annotated. The original SHA-256 and size are recorded, and the test suite verifies the checksum of each shipped file.
- File names are ISIC ids, so they do not reveal the class.

## Per-image descriptions (draft)

- Each image has a short description of the dermoscopic structures that are visible: an overall pattern, up to four structures, symmetry and image-quality caveats. The words come from a fixed bilingual vocabulary in `insitu-notes.js`, so every statement exists in English and Turkish and can be reviewed once.
- **Who wrote them.** The Docutis assistant wrote them while looking at the downscaled 720 px copies. The images were shown again in random order with number labels only. This reduces diagnosis bias but does not remove it, because the same assistant selected the images. No physician has checked them.
- **Conservative by design.** Where a structure could not be named with reasonable confidence, the image is marked "general hint" (21 images: 9 in situ, 12 benign) and shows the class-level guidance only. 196 images have a description. The descriptions say nothing about histology beyond the ISIC record, and they avoid diagnostic words.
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

- 217 images from a few contributors (two supply 90%). Differences in image style between contributors can still act as a shortcut. The set is balanced by contributor group, class and site to reduce this, not to remove it.
- Eight acral melanomas in situ are included, but four of them are different lesions of a single patient. The acral filter mostly returned nail-unit lesions, which are a different teaching problem, so none are included. Acral nevi and the other benign acral lesions are covered by 13 images, one of them a non-melanocytic haemorrhage.
- Melanoma in situ with a low-pigment appearance (8 images, subtype "hypo") is grouped by how the picture looks to the Docutis assistant. ISIC has no amelanotic or hypomelanotic field, and every one of these records is simply "Melanoma in situ", so none of them is a documented amelanotic melanoma. Benign pink mimics are the erythematous actinic keratoses and similar lesions already in the set; no further pink benign images were added because their labels did not say what they were.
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

## Case-set additions: palms and soles, low-pigment melanoma in situ, facial mimics

Sixty-one images were added to close three gaps. Every one is histopathology-confirmed in the ISIC record, CC-0 or CC-BY, not altered, from an adult, and listed in `assets/media/insitu/ATTRIBUTION.md`. Existing images, notes, review states and citations were not changed, except that the two existing images from palms or soles were moved into the new region and every image's compare partners were recomputed over the larger set.

- **Palms and soles (region "acral").** A new region filter, class-level guidance for acral skin (in situ and benign) and two new sources: Saida et al. 2004 (parallel ridge pattern, PMID 15492186) and Lallas et al. 2015 (BRAAFF checklist, PMID 26211689). The guidance quotes only what those abstracts report. Eight melanomas in situ (all rated hard) and 13 benign lesions (12 melanocytic or lentigo, one haemorrhage) now sit there, and an acral image is compared only with acral images. Images of the nail unit were not included.
- **Low-pigment melanoma in situ ("hypo").** Eight melanomas in situ that look pink, pale or only faintly pigmented, found by looking at the pictures, because ISIC has no amelanotic field. The label is a Docutis grouping, shown as "Low-pigment appearance" in the diagnosis table, and the ISIC diagnosis stays "Melanoma in situ". They are rated hard. No image in ISIC can be called a documented amelanotic melanoma in situ from its metadata.
- **Facial mimics of lentigo maligna.** Seven more lentigo maligna or in situ cases on the head and neck, six more actinic keratoses (including two lichenoid and one erythematous), five lichen planus-like keratoses, five solar lentigines, four seborrheic keratoses, five atypical nevi and two other nevi on the head and neck, chosen from the harder look-alikes: brown granular or pseudonetwork patterns, grey-brown dots and pink backgrounds.
- Descriptions were written the same way as before (fixed vocabulary, blind shuffled order, "general hint" where unsure) and remain an educational draft pending physician review.
- Limits: one patient supplies four of the eight acral melanomas in situ, and the benign acral nevi, lentigo and haemorrhage were selected by the same assistant from the images ISIC labels as acral. The acral and low-pigment groups are still small, so accuracy shown for them is only a rough guide.

## Study layer: smart practice, Find the Clue pool, My Weak Spots

- **Smart selection (default on, switch in the practice settings).** Among due and new images the next card is drawn at random, weighted towards the learner's weak diagnosis groups, regions and difficulty levels (recent answers count more, half-life three weeks, with a small prior so one miss does not condemn a group) and towards recently missed images. A missed image still returns after four cards, due images still outweigh new ones, and with the switch off the original order applies. The preference is stored in `docutis-study-v1`; progress in `docutis-insitu-v1` is unchanged.
- **Find the Clue.** The pool grows from 20 to every image with a detailed draft description (196), in a fresh random order per round (weak groups tend to come earlier). It stays unscored: locations are not graded, nothing is saved, and the notes remain educational drafts. Images with an unverified CC-BY label show the same licence footnote as the quiz.
- **My Weak Spots** (`?insitu=weak`). Built only from first, explicitly classified answers on the device: weakest groups (at least 3 answers) by diagnosis group, difficulty and region with Wilson intervals, confidence calibration, a six-week trend, and the revisit lists saved in other modules. Other modules store no scores, so only the lists are counted. One-tap sessions (missed in situ images, confident misses, weakest group) run a fixed list of up to ten images through the normal card flow: boxes update like normal practice, a miss returns once, and the card never names the group.

## Daily review, streak and backup

- **Daily Review** (`?insitu=daily`). A fixed set of 10, 12 or 15 images through the normal card flow: images that are due come first (weak groups and low boxes earlier), then new images leaning towards weak spots, then the ones due soonest; at least 30% of each class so the set does not give the answer away. Boxes update like normal practice and a miss returns once. The day counts as done only when the whole set is answered (ending early records the answers but not the day). The result is kept in `docutis-study-v1` (`daily`).
- **Streak.** Consecutive local days with at least one recorded answer or one opened case in Find the Clue (`days` in `docutis-study-v1`). Yesterday keeps a streak alive until today ends. The home page shows "Daily Review · N images due · Streak N days" from `study-strip.js`, which reads localStorage directly and follows the same rules (a test keeps the two in step).
- **Other modules.** They store no results, only revisit lists (`docutis-training-revisit-v1`, `docutis-subtle-revisit-v1`, `docutis-contrast-lab-revisit-v1`). The daily review and the weak-spot view show how many entries those lists hold and link to the modules; nothing more can be counted honestly.
- **Backup and transfer** (`?insitu=backup`). One JSON file (`docutis-progress`, version 1) with the five progress keys above and nothing else (no language setting, no unrelated keys). Save as a file or copy the text; on the other device choose the file or paste the text, check the contents, then merge (default: per image the newer record wins, answer logs are combined without duplicates, study days and lists are united, local preferences are kept) or replace (asks for confirmation). Everything is re-validated on import: unknown keys and ids, impossible boxes, oversized or malformed files are dropped or refused, and nothing is written before the learner chooses.

## Exam mode

- **Exam Mode** (`?insitu=exam`). A timed set of 20 images (15 minutes) or 40 images (30 minutes): 45 seconds per image, ending by itself when time is up. Each image asks for one thing, melanoma in situ or another diagnosis, with an optional confidence rating; there is no structure or management step and nothing is marked right or wrong until the learner finishes. Answers can be changed and images revisited before that. A running exam is stored in `docutis-study-v1` after every answer, so it survives a reload; an exam whose time ran out while the page was closed is finished with its answers when the view next opens.
- **Set.** About 45% melanoma in situ, the rest other diagnoses, round robin over diagnosis group and region, avoiding the previous exam's images while the pool allows. It is random but not tuned to weak spots, so exams are comparable.
- **Report.** Correct count (unanswered images count as wrong), sensitivity for in situ and specificity with Wilson 95% intervals on the answered images, confidence split, comparison with the previous exam (change in accuracy, flagged when the two exams differ in length), every missed melanoma in situ with picture, ISIC label and licence, results by diagnosis group, every image of the exam, and one-tap study of the mistakes. The last 30 exams are kept (`exams` in `docutis-study-v1`, included in the backup) with a history table.
- **Effect on progress.** Finished answers are written like ordinary first answers (classification only, no management decision): they enter the statistics and weak-spot figures and move the review boxes (a mistake goes to box 1). A discarded exam leaves nothing behind. It is an educational check, not a validated test, and the figures from 20 or 40 images are wide.
