# Changelog

All notable project changes are documented here. Docutis is in active pre-1.0 development; entries describe repository milestones rather than clinically reviewed releases.

## [Unreleased]

### Fine Distinctions (draft, clinician review required)

- Add `vergleich.html` (DE Trennschärfe, TR İnce Ayrım): 13 pairs of look-alike diagnoses in clinical photographs. The learner names photo A, photo B, both or "the photo alone cannot settle it", then the separating feature and how sure they are. Each pair returns later in the round with photos not shown before. There are no points.
- 51 new photographs from CC BY 4.0 articles whose text states consent to publish the images, and nine photographs from the library. Source, crop, checksum and consent sentence: `SOURCE_AUDIT_20261230_VERGLEICH.md`.
- The new photographs have no privacy decision by a person yet, so `scripts/image-licence-check.js` reports them and stops a merge until the owner has decided.
- Library cases shown in the exercise no longer count as blind elsewhere.

### Pattern Recognition Lab (Phase 3.2, draft, clinician review required)

- Add one entry point for Guided Dermoscopy, the pattern exercises, Pattern and Context, the Contrast Lab, pink lesions and the transfer round, plus a five-step round on the stored contrast pairs, in English, Turkish and German. There is no score. Case records and images load when a round starts.
- The shared viewer accepts circles and numbered markers, repeats visible annotations as text and shows two images side by side with an optional shared zoom level. No annotation is published for any clinical image.

### Exam simulation in Facharzttraining (draft questions, clinician review required)

- Add a timed mock exam with 10, 20 or 40 questions, the key after each answer, early submission and results by field, in German, Turkish and English.

### Histopathology statement on the image-led pages

- The acral melanoma page and the Bowen disease page said that every image has recorded histopathology. Three cases have only a clinical diagnosis: the nail melanoma, the acral nevus in the second practice question and the plaque psoriasis. The pages now say so at the image credit, in the answer and in the summary.

### Image-led diagnosis pages (draft, clinician review required)

- Add `diagnosis.html`, a list of diagnoses in pictures, and one page each for melanoma, basal cell carcinoma, acral melanoma, seborrheic keratosis, cutaneous squamous cell carcinoma, dermatofibroma, actinic keratosis, squamous cell carcinoma in situ and lentigo maligna, in English, Turkish and German.
- Each page pairs clinical photographs with dermoscopy, compares the diagnosis with its mimics and lists numbered sources. Disease text and picture descriptions come from the existing records through `scripts/diagnosis-pages.js`; follow-up intervals are read from `followup-data.js`. Seven pages have two unscored practice questions.
- `melanoma-page.html` forwards to the melanoma page at its new address.
- The home page, the module menu, the Atlas and the diagnosis records link to the pages. Cases shown there no longer count as blind elsewhere.

### Duplicate lesions and blind answers

- Two lesions are in the library twice: `case-g26-01` / `case-b20261202-12` and `case-g26-02` / `case-b20261202-13` (same article, same figure panels, different crops). Answering or seeing one record no longer leaves the other one open for a second blind score.
- Add `lesion-identity.js`, a short hand-verified list of case ids that show the same lesion. Answers, exposure and hints are shared inside a pair. Nothing is linked automatically.
- A Focus set, a general practice session and the review order hold each lesion once. A case opened by its own link still opens under its own id. The full Focus set therefore has 221 lesions; the library keeps all 223 case records.
- Saved progress, bookmarks and earlier answers are not changed or merged. No clinical text, fingerprint or review status changed.

### Docutis Academy Phase 2.2.1 — Unified Learning, Clinical Governance & Release Candidate (`integration/docutis-academy-phase2-2-1`)

- Unified Phase 2.1 (`#305`) and Phase 2.2 (`#306`, `#310`, `#311`) with deployed `main` (`#307` Blickdiagnosen, `#308` topic-grouped module menu, `#309` pattern loading) on one clean integration branch without duplicating clinical records.
- Added shared v2 learning history (`learning-history.js`) separating blind attempts, study hints, and actual answer exposure across Focus, Atlas, Blickdiagnosen, Dermoscopy Atlas, and Contrastive Learning, plus Blickdiagnosen ↔ Focus round-return continuity.
- Added image-version-bound local draft annotations (`annotation-workbench.html`, `annotation-workbench.js`) and trilingual versioned local Clinician Review Workbench (`clinician-review-workbench.html`, `clinician-review-policy.js`) with read-only preflight validator (`scripts/validate-local-review.js`).
- Verified trilingual (EN/TR/DE) 10-case clinical reasoning pilot (`reasoning-pilot-data.js`), evidence-linked Dermoscopy Atlas examples (34 patterns / 76 eligible observation-linked case links), E2E regression tests (`tests/phase221-journeys.test.js`), and multi-browser (Chromium, WebKit, Firefox) responsive QA.

### Pattern section in cases

- Fix the `render is not defined` error: the pattern section of a case now appears as soon as the pattern library has loaded, without redrawing the rest of the case.

### Ordered module menu

- The All modules menu groups its links under headings (clinic, case practice, pattern training, difficult distinctions, hair and nails) instead of following the page order. Home comes first and About last.

### Image consent cleanup and a lighter case screen

- Withdraw six cases added on 25 December and their seven images because the source articles do not clearly state consent for publishing the images: `case-e20261225-11`, `case-e20261225-12`, `case-e20261225-13`, `case-p20261225-01`, `case-p20261225-04` and `case-p20261225-15`. The library now has 223 cases (63 core, 160 context-only, 0 excluded) and 115 true clinical-dermoscopic pairs.
- Link the four cases that lost their comparison partner to other cases already in the library. The new comparison wording is draft teaching text in English, Turkish and German and needs clinician review. The records, fingerprints and review state of the 223 remaining cases are unchanged.
- Split case data for the browser: the case list and the practice screen load a small generated index (`case-index.js`), and the full record of a case loads from `case-chunks/` when it is opened. `scripts/case-chunks.js` generates both, and the tests fail if they are out of date. The download limits are unchanged, and the service worker still stores everything for offline use.
- Translate two comparison headings that kept English words in Turkish or German.

### Bento phone polish

- Mixed-case training: the dark action bar uses rounded corners instead of a full pill, so a two-line hint no longer turns it into a blob on phones; long answer labels now wrap beside their radio button instead of dropping below it.

### Bento inner pages

- Case collection: each case card shows a thumbnail of its clinical photograph (or dermoscopy when no clinical photograph exists), in a 4-column grid on wide screens and 2 columns on phones. The five-lesson starter sits in a dark tile; filters sit in one rounded bar. A line under the grid says that card images come from the cited publications and each case shows its own attribution and license.
- Patterns hub: one featured tile (Key Patterns in Real Images), then grouped rows for Foundations, Comparisons and Case practice. Cards carry an abstract colour band instead of a plain top border.
- Condition record: header, jump links and sections become rounded tiles; the image section moves to the top of the record and the follow-up section gets the soft red tile.
- Follow-up: search and selects in one rounded control tile, the schedule in a rounded result tile with the first period highlighted.
- No clinical text, schedule or review status changed. Styles live at the end of `studio.css`; `case-app.js` adds the thumbnail and credit line, `studio.js` groups the patterns hub.

### Bento design (draft, not live)

- Restyle the site with the same colours (brand ink, red, paper and the dark image stage) in a softer, app-like layout: a floating pill header, rounded tiles, a dark welcome tile and a red first study tile on the home page.
- Mixed-case training shows the image beside the reasoning steps on wide screens, with the reveal button in a dark action bar that stays in reach on phones.
- Phones get a bottom tab bar for Home, Cases, Patterns and Reference. The header links stay visible above the content.
- No clinical content changed. All styles live at the end of `studio.css`; `index.html` gains the tab bar and `studio.js` marks its active tab.

### Sixteen pediatric, mucosal and Fitzpatrick IV–VI cases

- Add 16 cases as 8 comparisons, bringing the library to 229 cases and 116 true clinical-dermoscopic pairs: 5 pediatric cases, 4 mucosal cases (one of them a child) and 8 cases with a Fitzpatrick type of IV, V or VI stated in the source. They include acral melanoma in situ, oral mucosal melanoma, aplasia cutis, a pigmented Spitz nevus of the lip and Darier disease.
- Images come from 16 open-access articles with a stated consent (15 CC BY 4.0, 1 CC BY 3.0). English, Turkish and German text is included. See [the source audit](SOURCE_AUDIT_20261225_PEDIATRIC_MUCOSAL_SKIN_TYPES.md).
- All 16 are clinician review required. No earlier case, fingerprint or review decision changed.

### Twenty emergency and inflammatory cases

- Add 20 cases as 10 comparisons, bringing the library to 213 cases and 113 true clinical-dermoscopic pairs. They cover red legs, leg ulcers, blistering rashes, palm and sole rashes, ring-shaped rashes and severe drug reactions, including necrotizing fasciitis, toxic epidermal necrolysis, DRESS, eczema herpeticum and bullous erysipelas.
- Images come from 20 open-access articles (all CC BY 4.0) with a stated consent. Each case says whether the diagnosis rests on tissue, a laboratory test or clinical examination. English, Turkish and German text is included. See [the source audit](SOURCE_AUDIT_20261225_EMERGENCY_INFLAM.md).
- Keep the new cases in `case-batches.js` and the review records of all cases in `review-status-cases.js`. Both load only when a case screen needs them, so the home page download falls from about 300 KB to 277 KB. `review-status.json`, its review decisions and every earlier fingerprint are unchanged.
- All 20 are clinician review required.

## [0.4.0-preview.1] — 2026-12-25

Entries under this heading are repository changes after `v0.3.0-preview.1` (2026-12-23). The heading names a pre-release. It is not clinical validation. Sections further down record individual batches, and their counts describe that batch, not today's totals.

### Overview

- The case library grew by 72 cases to 193 cases, including 112 true clinical-dermoscopic pairs and 29 histopathology-confirmed true paired melanoma cases.
- New diagnostic collections cover wider diagnostic and Fitzpatrick IV–VI skin-type diversity (28 cases), the first infectious–inflammatory comparisons (20 cases), and early melanoma in situ versus invasive melanoma and benign mimics (24 cases).
- Twenty qualifying cases from the 24 December additions joined mixed-case core training (63 core, 130 context-only), and `pattern-data.js` moved to an on-demand lazy group to keep case-screen downloads under budget.
- Twelve Wikimedia Commons nail photographs were upgraded from full-resolution originals under the same licenses and attributions, and all 25 German full-view pairing explanations are now translated.
- Public review state: 225 units, of which 4 are clinician reviewed, 220 review required and 1 invalidated by a content change. All 193 cases remain clinician review required.

### Mixed-case training, differentials, German pairing text and nail image upgrades

- Add 20 qualifying 24 December cases (13 diversity, 7 early melanoma) to mixed-case core training with closest mimics, second differentials, documented Goal 20 diagnostic-structure patterns and English, Turkish and German translations (63 core, 130 context-only, 0 excluded).
- Add basal cell carcinoma as an evidenced second alternative differential for `case-d20261224-07` (dermatofibrosarcoma protuberans) based on its stored case text; no other 24 December core case had a second distinct alternative named in stored text.
- Move `pattern-data.js` to its own lazy `patterndata` group so the case screen drops from 250.87 KB to about 233.8 KB gzipped (within the 252 KB budget).
- Audit 153 referenced images under 800 px and upgrade 12 Wikimedia Commons nail photographs (`assets/media/nails/*.webp`) from full-resolution originals (same licenses and attributions, metadata stripped, no upscaling); record audit results in `docs/image-resolution-inventory.md`.
- Complete the remaining ten German full-view post-reveal pairing explanations (25/25 on the current registry).

### Twenty-four early melanoma cases

- Add 24 dermoscopy cases as 12 comparisons, bringing the library to 193 cases: 12 melanomas in situ, 8 invasive melanomas and 4 benign look-alikes. Eight comparisons set a melanoma in situ beside an invasive melanoma; four set one beside an atypical nevus, a lentigo or a lichen planus-like keratosis.
- Each case explains what in situ, Breslow thickness or a benign tissue result means, and states that dermoscopy cannot reliably show depth. English, Turkish and German text is included. Eighteen cases join the Learn Melanoma pathway.
- Images come from the PROVe-AI study set (CC0 1.0), where every lesion was biopsied. See [the source audit](SOURCE_AUDIT_20261224_EARLY_MELANOMA.md).
- Add the `in_situ_invasive_contrast` editorial criterion, checked by the validator. The case-screen download budget rises from 244 to 252 KB gzipped; the home page does not change.
- All 24 are clinician review required. No earlier case, fingerprint or review decision changed.

### Twenty inflammatory and infectious cases

- Add 20 cases as 10 infection–inflammation comparisons, bringing the library to 169 cases and 112 true clinical-dermoscopic pairs. These are the first infectious cases: tinea corporis and capitis, pityriasis versicolor, scabies, larva migrans, leishmaniasis, herpes simplex, herpes zoster, secondary syphilis and erythema migrans. Each is compared with an inflammatory look-alike such as psoriasis, eczema, alopecia areata or discoid lupus.
- Images come from 18 open-access articles (all CC BY 4.0) with a stated consent. Each case says whether the diagnosis rests on tissue, a laboratory test or clinical examination. English, Turkish and German text is included. See [the source audit](SOURCE_AUDIT_20261224_INFLAMMATORY.md).
- Add the `laboratory_test` confirmation method and the `inflammatory_infectious_contrast` editorial criterion, both checked by the validators.
- All 20 are clinician review required. No earlier case, fingerprint or review decision changed.

### Twenty-eight cases for wider diagnostic and skin-type coverage

- Add 28 cases as 14 malignant–benign comparisons, bringing the library to 149 cases and 101 true clinical-dermoscopic pairs. First cases of Kaposi sarcoma, mammary Paget disease, dermatofibrosarcoma protuberans, pyogenic granuloma, lymphangioma, angiokeratoma, ink spot lentigo and spider telangiectasia. Six cases record Fitzpatrick skin types IV to VI.
- Images come from HIBA, DERM12345 and PAD-UFES-20 (all CC BY 4.0). Eight cases have no tissue confirmation, and their text says so. English, Turkish and German text and reasoning notes are included. See [the source audit](SOURCE_AUDIT_20261224_DIVERSITY.md).
- All 28 are clinician review required. No earlier case, fingerprint or review decision changed.
- Fix Turkish case and training text that stayed in English: the loader treated the short start-up dictionary as the full one and skipped the full file.
- Translate one remaining English age line in German case text.
- Show the shared comparison caution in Turkish and German, where it was still in English.

## [0.3.0-preview.1] — 2026-12-23

Entries under this heading are repository changes after `v0.2.0-preview.1` (2026-09-30). The heading names a pre-release. It is not clinical validation. Sections further down record individual batches, and their counts describe that batch, not today's totals.

### Overview

- German is the third site language, next to English and Turkish. Translations are educational drafts.
- The collection grew to 121 cases, 89 true clinical-dermoscopic pairs and 45 patterns, with mixed-case training, contrast exercises and 25 published case studies.
- Add In Situ Hunter, the Nail Changes and Scalp & Hair guides with ten practice cases, the Biopsy & Excision atlas, and the Praxis practice catalogue with patient handouts.
- Add 35 outpatient records to the 65 core condition records, so the reference search covers 100 conditions.
- Replace trade names with active-ingredient names, replace or remove images with non-commercial licenses, and add a German privacy page.
- Public review state: 153 units, of which 4 are clinician reviewed, 148 review required and 1 invalidated by a content change. The outpatient records are outside that register and are marked clinician review required.

### Lighter German start and a shorter README

- Split the German text. Strings used only in case exercises moved from `german-locale.js` to `german-case-locale.js`, which loads with those screens or once the browser is idle. The German start-up dictionary drops from about 470 KB to 142 KB gzipped. No translation changed.
- Rewrite the README around the current site and move its milestone notes to `docs/PROJECT_HISTORY.md`.

### Reference search, header navigation and review counts

- Hide unrelated guide cards while a reference search has results, so matching conditions are no longer pushed down the page. Guides that match the query stay visible, and all guides return when nothing matches or the search is cleared.
- Keep every header link visible in English, Turkish and German from tablet to desktop widths. Below 1240 px the links use their own row.
- Correct outdated review-unit counts in `RELEASES.md` and `CLINICAL_REVIEW.md`. No review decision or clinical content changed.

### Five cases in English, Turkish and German

- Add five previously unused HIBA clinical–dermoscopy pairs: melanoma, BCC, SCC, seborrheic keratosis and melanocytic nevus. Matching public lesion identifiers and histopathology metadata support each source diagnosis; reports and slides are not included. All five retain clinician-review-required status.
- Add trilingual case prose and reasoning notes, preserve all 100 earlier clinical fingerprints, and refresh offline assets and generated review manifests. The collection now contains 105 cases and 73 true pairs. The case-screen compressed-data allowance increases from 200 to 205 KB for the expanded registry; the home-page allowance is unchanged.

### Ten clinical and dermoscopy pairs

- Add 10 true clinical-dermoscopy pairs from CC BY 4.0 articles with a stated consent sentence: two lentigo maligna, one melanoma in situ, one invasive scalp melanoma, three basal cell carcinoma (one nasal, two collision tumours with dermatofibroma), one blue nevus, one nevus on idiopathic guttate hypomelanosis, and one dermatofibroma with a cutaneous horn. Descriptions name only structures visible in the stored frames. New clinical text is an educational draft pending physician review. Existing review records were not edited by hand.

### Additional dermoscopy photographs

- Add 12 histopathology-confirmed CC0 ISIC dermoscopy images (six melanoma in situ, three solar lentigines, three lichenoid keratoses); training and offline preparation now include 229 images. Exclude duplicate and near-duplicate photographs. Preserve metadata, original and derivative checksums, attribution, and pending review; use general hints rather than unverified detailed structure descriptions.

### Daily study and Turkish interface polish

- Add direct home links to daily review, weak spots, timed exams and backup/offline preparation. Links preserve browser Back and modified-click behavior and keep the study engine lazy.
- Translate all reference-record alternative-name fields, ICD-O morphology chips, photo consent/site metadata and numeric patient-age labels. Disambiguate the search Clear button from the observation certainty label.
- Fix the daily-review strip remaining in English on the first language switch. Refresh it when returning to the window or receiving progress updates from another tab. Give seven module landmarks separate English/Turkish accessible names; use consistent Turkish study, backup and offline labels.
- Enable image preparation as soon as the service worker takes control. Verify that fetched images actually exist in browser cache before reporting success, and explain failed storage and offline limits.
- Correct two Turkish plural suffix typos in the In Situ clue drafts. No medical claims, source records, review decisions or fingerprints change.

### Faster case screens on phones

- Each case screen now downloads only the script groups it draws from. Opening Mixed-Case Training, the Case Collection, Key Patterns, Mimics and the other practice screens used to fetch the whole 27-file case bundle one file after another. The files now download together and run in page order, and each screen takes only its own group plus the groups it builds on. On a throttled phone profile (1.6 Mbps, 150 ms, CPU 4x) a first tap into a case screen went from about 6.7 s and 460 KB to about 1.0-1.3 s and 155-180 KB.
- English readers no longer download the Turkish case drafts when they open a case screen. Switching to Turkish loads them and redraws the open screen once.
- Source studies, the transfer round and the pattern comparison load only with their own screens. A condition record loads the case app and its data, not every exercise.
- The service worker is registered once the page is idle (at least three seconds after load), fetches the home page's own files from the browser cache instead of downloading them a second time, and downloads the on-demand screens in batches of six. On a data saver it caches those screens when they first open. Idle downloads are skipped on data saver and 2G/3G connections.
- Home touch targets (brand link, figure credit links and the evidence link) are at least 44px tall.
- `tests/first-load-budget.test.js` guards the first view: gzipped HTML, scripts and styles, the number of scripts, the largest script, the list of files that must stay on demand and a 200 KB ceiling for every screen.
- No clinical content, review status, fingerprint, licence record or citation title is changed.

### Performance and offline use

- The home page no longer waits for the large Turkish case drafts or the In Situ Hunter shell. A small `locale-core.js` carries the strings the home screen needs (a test checks every entry is copied unchanged from `training-locale.js` and `case-prose-locale.js`); the full drafts load when a case module opens or when the browser is idle in Turkish, and the In Situ Hunter shell loads when its screen opens or when the browser is idle. Measured on a throttled phone profile (1.6 Mbit/s, 150 ms, 4x slower CPU) the bytes fetched by the load event fall from 544 KB to 365 KB and `DOMContentLoaded` from about 3.5 s to about 2.6 s; the rendered text of every screen is unchanged.
- Add a service worker (`sw.js`): after the first visit the pages, scripts and every image you have opened are kept on the device, so the app and the In Situ Hunter work without signal. Pages are fetched fresh when online, stamped files are cached, and cross-origin requests are never touched. It stores no learner data. A new "Use Without a Connection" block in Backup and Transfer stores all 217 In Situ images (about 8 MB) in one tap.
- No clinical content, review status, fingerprint or licence record is changed.

### In Situ Hunter

- Add Exam Mode (`?insitu=exam`): a timed set of 20 or 40 images with no feedback until the end, resumable after a reload, then a full report (accuracy, sensitivity and specificity with intervals, confidence split, every missed melanoma in situ, results by diagnosis group, comparison with the previous exam) and a history of past exams. Finished answers count like ordinary answers.
- Add a Daily Review (`?insitu=daily`): a mixed set of 10 to 15 images (due first, then new, leaning towards weak spots), a streak counter, and a home-page strip with the due count and streak. Add Backup and Transfer (`?insitu=backup`): export and import of all progress as a JSON file or text, with merge or replace and full validation. All data stays in the browser.
- Add smart card selection (weak groups, regions and difficulty levels are shown more often; switchable), a shuffled Find the Clue pool of all 196 images with detailed draft descriptions (was 20, still unscored), and a My Weak Spots view (`?insitu=weak`) with weakest groups, calibration, a six-week trend and one-tap study sessions. Existing progress stays compatible.
- Add a bilingual screen (home card, navigation link, `?insitu=clues|face|quiz|card`) with four parts: eight trunk and extremity clue cards, six facial lentigo maligna clue cards plus the inverse approach, a spaced-repetition quiz, and a bedside decision card (TADA, Chaos and Clues, 3-point checklist, biopsy versus short-interval follow-up). See `INSITU_HUNTER.md`.
- The quiz uses 217 real dermoscopy images from the ISIC Archive (92 histopathology-confirmed melanoma in situ, 125 benign), with 17 atypical or dysplastic nevi, 6 Spitz nevi, pigmented actinic keratoses, lichen planus-like keratoses and solar lentigines on the face, and harder in situ cases (lentigo maligna, nevus-associated, one acral). Only CC-0 (76) and CC-BY (80) images are used; CC-BY-NC images are excluded. Each image keeps its ISIC id, licence, contributor, diagnosis, site and checksums. Near-duplicates were removed and the earlier claim that rulers were removed is corrected: small ruler ticks remain in 17 images and are named as a caveat.
- Add palms and soles as a region (8 acral melanomas in situ, 13 benign acral lesions, class-level acral guidance citing Saida 2004 and the BRAAFF checklist), 8 melanomas in situ with a low-pigment appearance, 7 more facial lentigo maligna or in situ cases and 27 harder benign facial mimics of lentigo maligna. Nail-unit lesions and unsupported amelanotic labels are not included. See `INSITU_HUNTER.md`.
- Each image has a short, conservative description of visible structures from a fixed bilingual vocabulary (196 images), or a "general hint" badge with class-level guidance (21 images). The descriptions are an educational draft written by an AI assistant, not checked by a physician, and are marked "clinician review required".
- The quiz asks for a decision (biopsy, short-interval follow-up or routine check) with an optional confidence rating, shows the cost of a miss in words, and adds difficulty levels, body-region and "hard only" or "missed only" modes, calibration and cost statistics, accuracy by diagnosis group, a side-by-side compare with a similar image of the other class, and a pinch and wheel zoom viewer that never alters the image. Quiz data loads only when the quiz tab opens. Version 1 progress still loads.
- Feedback also shows class-level "look for" guidance from cited sources. Progress, Leitner boxes, sensitivity, specificity and a missed-case list are stored in the browser only.
- All new clinical text is an educational draft marked "clinician review required". No existing review record, fingerprint, clinical data or citation title is changed.

- Accessibility fixes: every screen except the landing page now has one level-1 heading (a visually hidden title that follows the open screen), and the In Situ Hunter "Find the Clue" structure select keeps keyboard focus after the screen redraws. No clinical content changed.

### Mimics and diagnostic traps

- Add eight bilingual, staged comparisons using previously sourced clinical and dermoscopic photographs. Learners record structures and distribution, then view clinical photographs, select a differential and review the diagnoses and limitations reported by the sources.
- Include a searchable Turkish, English and German vocabulary list. Preserve source attribution and show the review requirement for all new teaching.

### Broader pattern-learning routes

- Surface mixed-case practice, the wider case collection and the cross-condition quiz in the Pattern Studio alongside melanoma comparisons, pink-lesion practice, subtle-clue work and pattern foundations. Reuse existing modules and preserve their independent review states.
- Clarify the range of learning formats in the hub introduction and give mixed-case, case-library and quiz cards distinct decorative treatments. No new clinical content, cases, images or review decisions.

### Photographic images in the visual quiz

- Replace the four quiz schematics with five credited clinical or dermoscopic photographs: paired clinical/dermoscopic views for histopathology-confirmed melanoma in situ, a BCC dermoscopy photo, a plaque psoriasis photo and a comedonal acne photo. Remove the melanoma concept drawing from its image-based question rather than implying that one photograph shows change over time.
- Reframe the questions around observable morphology and patterns, retain selection-based answers, and show clickable source/license credits in English and Turkish. Keep images responsive and pair the melanoma views in a small-screen-safe grid.
- Allow keyboard or touch activation of each photo to open a larger, captioned view; provide an explicit close control, Escape dismissal, and focus return to the originating image.
- Mark all five new photo assets for physician review. The existing BCC quiz approval is now visibly invalidated because the item changed; its old decision remains in public history. No new or changed item is represented as clinician reviewed.
- Source permissions checked on Wikimedia Commons; the psoriasis and acne photographs are CC BY 4.0, and the BCC and MIS images keep their original source attribution and CC BY terms. No generated or synthetic clinical images are used.

### Learning home and focused workspaces

- Replace the long all-modules landing page with three starting paths: work through a case, learn a pattern, or find a condition. Add English/Turkish course cards and dedicated case/pattern hubs, a calmer cream/navy/teal palette, clearer typography and responsive layouts. The lens illustration is decorative, not a clinical image.
- Open each existing module in its own screen while retaining its DOM/session state. Preserve legacy fragment links, condition deep links, browser history, learning-path launches and the search shortcut. Move the existing pattern exercise into its own screen. Source/review notes remain available in disclosures and the medical disclaimer remains visible.
- No clinical records, source labels or physician review decisions are changed. No framework, external fonts or dependencies added.


### Early melanoma contrast lab

- Add six bilingual, selection-only comparisons with five in-situ and one thin invasive melanoma and non-melanoma controls. Import two distinct back MIS panels from Colmant et al. (same patient; original article CC BY notice); retain source arrows and clinical insets. Reuse existing source-verified cases without changing their review status.
- Randomize pair order and left/right placement. Record structures, certainty, regions and closer-assessment choices (including Both/Uncertain) before source reveal. Compare selected and suggested regions at enlarged scale with source-specific evidence and limits; no score or diagnostic probability.
- Offer targeted repeat practice, with optional browser-local storage of lesson IDs only. New teaching and suggested regions remain clinician review required. Preserve the published figure/table diameter discrepancy for the 0.75 mm example.


### Pink lesion reasoning practice

- Add a bilingual, selection-only twelve-case session: six amelanotic/hypomelanotic melanomas and six non-melanoma mimics (including BCC, Bowen disease and invasive SCC). Eight newly sourced cases and four existing pairs; every pair has lesion-specific source histopathology. The set includes thick tumors and is not presented as an early-melanoma series.
- Record structures and a keyboard-selectable image region before an impression; open clinical context only after committing, then compare pre/post impressions and confidence with source evidence. Save a reflection and optionally repeat uncertain/discordant cases. No score, probability or competence claim; session data stays in memory.
- Record original asset URLs, exact crops, dimensions, hashes, attribution and per-image licenses in `pink-media.json`. Original annotations remain; small clinical panels and uncertainty are explicit. All new teaching remains clinician review required.


### Paired invasive SCC case

- Add non-identifying clinical and dermoscopic crops of the same upper-eyelid lesion from Figure 3 of Di Stefani et al. (CC BY 4.0), with lesion-specific histopathology in the source.
- Compare this case with paired Bowen disease and actinic keratosis examples in the guided SCC path. Ask what the images leave uncertain about invasion before revealing the source evidence. The new case requires clinician review.

### Guided path focus

- Make the short guided series the case path on the melanoma, cutaneous SCC and Bowen records. Those records no longer list every related case; the full library stays under Clinical cases.
- Show the stored views and confirmation method on the guided comparison step. Notes stay in the tab. No case is marked clinician reviewed.

### Guided skin cancer cases

- Add guided clinical reasoning paths for melanoma, cutaneous SCC and Bowen disease. Learners record a differential and next step before the diagnosis is revealed, then compare with existing teaching and source evidence.
- Add a Bowen disease example with paired clinical and dermoscopic images and lesion-specific histopathology in the caption. Asset reuse and cropping are recorded in the acquisition ledger. All cases remain review required.

### Learning path for reviewed keratinocyte records

- Add a learning path on the actinic keratosis and basal cell carcinoma records. It links the published record, schematic, quiz item, German follow-up protocol and related cases, and shows each asset's own review status. Actinic keratosis states that no original schematic and no German follow-up protocol are published. No new clinical claims, cases or review decisions.

### Disposition coverage, melanoacanthoma mimic, nail and immunobullous catalogue
- Extend post-reveal disposition teaching to all 43 core training cases via overlays (inline case text still wins).
- Accept Anais Brasileiros de Dermatologia 2019 Figure 1 as `case-g31-01` (melanoacanthoma; case-text histopathology; scalp paired clinical-dermoscopic; CC BY 4.0). Pigmented facial LPLK remains missing under an allowed license.
- Expand the condition catalogue to 62 records with mucous membrane pemphigoid, dermatitis herpetiformis, and a first nail package (nail psoriasis, chronic paronychia, nail lichen planus); add subcategory `nail-disorder` (5 new records; all review required).
- Library now 55 cases, 25 true pairs, 78 review units. Clinical review remains deferred. No release tag.

### Keratinocytic mimic cases (pigmented AK and LPLK)

- Accept Diagnostics 2024 Figure 1 panels a/b as `case-g30-01` (pigmented actinic keratosis; study-level histopathology; facial paired clinical-dermoscopic; CC BY 4.0).
- Accept Cureus 2025 Figure 1 as `case-g30-02` (lichen planus-like keratosis; case-text histopathology; truncal pink paired clinical-dermoscopic; CC BY 4.0). Note: not a pigmented facial LPLK.
- Library now 54 cases, 24 true pairs, 77 review units. Clinical review remains deferred. No release tag.

### Training balance, disposition teaching, spaced revisit, catalogue expansion, quality checks

- Add the first dermatofibroma training case (`case-g29-01`, CC BY-SA 4.0 Commons clinical photograph, clinical-diagnosis label only) and teaching diagnoses for dermatofibroma and lichen planus-like keratosis (LPLK later gained `case-g30-02`).
- Bias mixed-screening composition toward under-represented non-melanocytic families, body region, and derived pigmentation classes; keep composition educational and not prevalence-based.
- Add optional `dispositionTeaching` on selected cases, shown after reveal only, unscored, with an explicit non-protocol limitation.
- Add an optional browser-local revisit list (`localStorage`) so patterns worth revisiting can bias later sessions on the same device; session impressions still stay in memory and are not uploaded.
- Expand the condition catalogue to 57 records with autoimmune/connective-tissue/immunobullous and hair packages (7 new records; all review required).
- Add offline `scripts/link-check.js`, link-check and a11y smoke tests. Clinical review remains deferred. No release tag.

These Goal 18–28 entries were developed in stacked pull requests #24 to #30 and #32 to #35 and released to `main` through one integration pull request (#36). No new version tag was created. Publication is not clinical review.

### Goal 28 — Integrated Hautkrebsscreening training

- Add mixed-case screening training (`training-data.js`, `training-engine.js`, `training-app.js`, `#trainingModule`): unknown lesions one at a time, observation prompts, a working impression (benign-leaning, suspicious, uncertain), optional lesion family and working diagnosis from one fixed list, staged dermoscopy with an optional updated impression, a deliberate reveal of the source diagnosis, verification method and histopathology status, stored patterns, mimic and comparison teaching, limitations, and a qualitative debrief.
- Add a machine-readable eligibility audit: 39 core training, 12 context-only, 0 excluded of 51 cases. The caption-only nail melanoma, the thumb melanoma, both nail haemorrhages, the two equivocal clinical-diagnosis pairs, the five legacy pilots, and the five-photograph plate are context only, with reasons.
- Add three blueprints and a constrained composer that takes at most one case per source group and is not prevalence-based. Comparisons with a lesion still ahead in the session are withheld until the debrief.
- Add `node scripts/training.js` (validator, `--write`, `--check`, `--json`), the generated `TRAINING_ELIGIBILITY.md`, `TRAINING.md`, and focused tests.
- No score, probability, disposition, or pass mark. Choices stay in memory for the open tab. No case, image, or clinical claim was added. Clinical review remains deferred. No release was published.

### Goal 27 — Acral and nail pattern repetition

- Add six clinical and dermoscopic pairs from CC BY 4.0 open-access articles: a cluster of sole nevi with a furrow pattern (histopathology from a later biopsy, timing recorded), a sole nevus with a furrow pattern verified by five years of stability, a palm melanoma in situ with a furrow pattern and an eccentric blotch, a heel melanoma in situ with a ridge pattern (histopathology in the figure caption), an adult nail matrix nevus with regular lines (histopathology in the figure caption), and a subungual haemorrhage with onychoscopy labelled by a review caption. Panels were cropped from composite figures with recorded boxes and hashes; for lossless PDF images the source hash is taken over the decoded pixel buffer.
- Add the parallel furrow pattern as a dermoscopic structure, linked in benign and malignant cases. The parallel ridge pattern gains an independent second positive case. Ridge and furrow stay probable unless pores or scale resolve the anatomy; only the palm frame resolves pores.
- Report positive observations and independent positive cases separately per structure in `node scripts/paired-modality.js`.
- Record 40 Goal 27 ledger candidates, including two revisits of earlier rows. No histopathology-confirmed nail melanoma with onychoscopy was found under an allowed license.
- All new content stays review required. No clinician review was recorded. No release was published.

### Goal 26 — Acral and nail contrastive dermoscopy

- Add seven clinical and dermoscopic pairs from CC BY 4.0 open-access articles: a heel melanoma and a heel nevus from one figure (study-level histopathology), an acral lentiginous melanoma in situ with an irregular stroke pattern, an acral subcorneal haematoma confirmed by resolution at follow-up, two childhood nail-band nevi with histopathology in the case text, and an adult great-toenail melanoma labelled by a peer-reviewed caption. Panels were cropped from composite figures with recorded boxes and hashes.
- Add `histopathologySource: "case_text"` for a lesion-specific histopathology sentence in the article body, and a `revisitsCandidateId` link so ledger rows show why a deferred candidate became accepted or stayed deferred.
- Add four dermoscopic structures (fibrillar pattern, irregular acral pigmentation, longitudinal pigmented lines in the nail plate, red to black structureless blood area). Nail-plate destruction gains a second example. The parallel ridge pattern is recorded as not visible or uncertain where it cannot be seen, and no Hutchinson sign, migration, or change is claimed from a single frame.
- All new content stays review required. No clinician review was recorded. No release was published.

### Goal 25 — Gold-standard dermoscopy curriculum

- Add six clinical and dermoscopic pairs from CC BY 4.0 open-access articles, each with a histopathology statement: melanoma in situ and a nevus with cytologic atypia from one figure, an amelanotic nodular melanoma of the scalp, an acral melanoma in situ of the heel, and a periorbital lentigo maligna and solar lentigo from one figure. Panels were cropped from composite figures; the pixel box and hashes are recorded and rechecked.
- Add `histopathologySource` (`figure_caption` or `article_methods`) so a study-level statement is not presented as a per-lesion report.
- Add four dermoscopic structures (atypical pigment network, parallel ridge pattern, gray dots around follicular openings, facial pseudo-network) after checking the existing library and aliases. Mixed vessels gain a second example. Rhomboidal structures, ulceration, and dots-and-globules were not created from captions or single weak examples.
- Extend the acquisition ledger with 31 Goal 25 candidates, two new statuses, and pattern-rich and equivocal pair metrics. Scalp is no longer counted as face.
- All new content stays review required. No clinician review was recorded. No release was published.

### Goal 24 — Evidence-grade case acquisition

- Add two source-documented clinical and dermoscopic melanoma pairs whose confirmation stays at the Commons file label, and the first acquisition ledger. No histopathology was claimed. No release was published.

### Goal 23 — Paired clinical and dermoscopy

- Add an explicit pair-provenance registry: `same_lesion_confirmed`, `source_documented_pair`, or `not_paired`. Same diagnosis is not a pair. The chest case report stays the only true pair, as a source-documented pair, and gains a staged clinical-then-dermoscopy flow. Show dermoscopy does not reveal the diagnosis.
- No new image was imported. Candidate paired files could not be downloaded after a Wikimedia 429 and one retry, so no findings were invented. Localization stays empty. No clinician review was recorded. No release was published.

### Goal 22 — Diagnostic signal and dermoscopy depth

- Every reusable feature now has an educational role: diagnostic structure, descriptive morphology, contextual feature, or image mark. Marker ink and a measuring scale stay in the library and no longer increase diagnostic breadth, contrastive coverage, or dermoscopy coverage.
- Learner and reviewer views separate clinical morphology, dermoscopic structure, and context or image information. Paired cases name a clinical view, a dermoscopic view, and an integration sentence. Localization fields stay empty.
- One new case: subungual haemorrhage, clinical photograph, CC BY-SA 4.0, uploader clinical label, review required. Histopathology-confirmed melanoma remains the plantar case only. No clinician review was recorded. No release was published.

### Goal 19 — Professional case teaching system

- Label each Learn Melanoma case as a teaching case, a reasoning case, or an expert-challenge case. The label is not a diagnosis and is not a score.
- Add observation prompts, optional hints, feature certainty and qualitative weight, and a closest mimic to the 16 academy cases. The five pilot clinical payloads were not edited.
- Add a qualitative primary-path gate and `ACADEMY_AUTHORING.md`. The gate is not a numeric score and does not claim educational efficacy.
- Add `academy-review.html`, generated from case data, labeled review required. No clinician review was recorded. Management briefs were not rewritten. Confirmation methods were not upgraded.
- Reorder level 4 so the pink nodule is practiced before its dermoscopic counterpart. Case count, spectrum mix, and level sizes are unchanged. Level 5 remains one case.
- No release tag was created. Pull request #21 was not the base. Goal 18 pull request #24 was not merged.

## [0.2.0-preview.1] — 2026-09-30

Entries under this heading are repository changes after the historical tag `v0.1.0-preview.1` (2026-09-23), unless a bullet says the work is still pending. This heading is pre-release `v0.2.0-preview.1`. It is not a GitHub Release by itself and it is not clinical validation.

### Added

- Case trainer: five open-license pilot cases with inspect, observe, differential, reveal, and review steps. No case is clinician reviewed.
- Release-readiness documents: `RELEASES.md`, `RELEASE_CHECKLIST.md`, and `RELEASE_NOTES_TEMPLATE.md`.

### Changed

- Diagnosis concealment: before reveal, case images use diagnosis-neutral public filenames, image descriptions omit diagnosis variants, and diagnosis-bearing source links stay off the controls. Revealing a diagnosis is not clinician review.

### Fixed

- Cross-browser UX on the recorded Chrome session: missing focus, surface, and shadow tokens; primary links stay available below 900px; at 600px and below those links sit on their own row; reduced-motion scrolling; a focus fallback when `preventScroll` throws; one-sentence no-JavaScript notices that do not copy clinical text.

### Documentation

- [BROWSER_COMPATIBILITY.md](BROWSER_COMPATIBILITY.md) records what was actually run. Google Chrome 151 on Linux was verified at desktop, 768px, and 390×700, including a 390×700 retest after the header fix. Firefox, Edge, and Safari were not run in those browsers.
- Contributor and release documents now separate software preview status from clinical-review status, and separate the MIT code license from per-image licenses.

### Clinical governance

- Public review state remains 28 units: 5 `clinician reviewed` (actinic keratosis disease, basal cell carcinoma disease, BCC German follow-up, BCC dermoscopy quiz item, BCC clues schematic) and 23 `review required`, with latest valid human review date 2026-09-23. This changelog does not add a decision.
- Goal 14 pilot-case clinician review is pending and deferred. It is not merged, not imported into this branch, and not an approval. Do not read any bullet here as Goal 14 sign-off.

### Goal 18 — Melanoma clinical case academy

- Add a Learn Melanoma pathway with five levels, a skills taxonomy, and curriculum order. It is not a certificate, not a score, and not a diagnostic device.
- Add 16 source-labeled cases (public domain or CC BY 4.0) on diagnosis-neutral filenames. Thirteen pathway entries are melanoma-spectrum and six are mimics, including three existing pilots. Two existing pilots stay outside the pathway.
- No new case is clinician reviewed. The five pilot clinical payloads and fingerprints were not edited. Histopathology was not claimed for the new cases because the reused captions did not state it. No educational-efficacy claim is made.
- No GitHub release or tag was created. Pull request #21 was not merged and was not the base of this work.

### Earlier unreleased milestone notes

### Goal 15 — Cross-browser UX hardening

- Define the missing `--color-focus`, `--color-surface-subtle`, and `--shadow-sm` tokens so focus outlines, panel backgrounds, and the small shadow are not dropped.
- Keep primary navigation reachable below 900px instead of `display: none`.
- At 600px and below, put those links on their own row so the GitHub link and preview pill cannot cover them or widen the page.
- Honor `prefers-reduced-motion` for condition scrolling, and fall back when `focus({ preventScroll })` throws.
- Add a one-sentence no-JS notice for the library, quiz, follow-up, and review counts without copying clinical text.
- Add [BROWSER_COMPATIBILITY.md](BROWSER_COMPATIBILITY.md). Chrome 151 desktop, 768px, and 390×700 flows that were actually run are marked verified. Firefox, Edge, and Safari are not marked verified. Clinical content, review decisions, and fingerprints are unchanged.
- Chrome 151 retest at 390×700 after `6579485` passed; the nav strip clips the top and bottom of the focus outline and that was left unchanged.

### Goal 13 — Diagnosis concealment

- Keep diagnosis-bearing filenames, image text, confirmation lines, and source links hidden until the learner reveals the diagnosis. Public case image paths are diagnosis-neutral. Clinical wording, review decisions, and fingerprints were not edited for that concealment work.

### Goal 12 — Case learning UX

- Step the five existing pilot cases through inspect, observe, differential, reveal and review, with view-only image zoom, separated observations and interpretations, an unscored differential disclosure and an explicit diagnosis reveal.
- Keep every pilot case `clinician review required`. No new cases, images, licenses or clinical claims were added.

### Goal 11 — Case-based learning foundation

- Add structured case registry (`case-data.js`), progressive-disclosure case UI, offline validator/fingerprint helper and contributor schema/licensing docs.
- Extend Goal 9 governance with independent `case` review units; all new pilots start as review required (AI interpretation is not clinician review).
- Add open-license pilot cases covering acral melanoma, BCC (nodular and pigmented dermoscopy), actinic keratosis field cancerization and cSCC with adjacent AK.

### Post–Goal 10 clinical attestation merges (factual)

- Publish genuine physician decisions for actinic keratosis and basal cell carcinoma disease records.
- Publish independent clinician-reviewed decisions for BCC German follow-up, BCC dermoscopy quiz item and BCC clues schematic (fingerprints unchanged from attestation PRs).

### Goal 10 — Public OSS surface

- Add discoverable GitHub, Contributing, Roadmap, Changelog and Releases links in navigation/footer.
- Add an About / project-status section stating public preview, pending clinical review, and non-CDS limitations.
- Add “Suggest a correction” and “Report outdated evidence” CTAs on condition details and the clinical review area, deep-linking to the clinical content issue form.
- Keep review-status panels collapsed by default; do not fabricate clinician review.

### Goal 9 — Human Clinical Review Pilot infrastructure

- Add a public human-review decision schema and generated machine-readable status.
- Add section-level review scope, independent asset states, invalidation and superseded history.
- Add a consolidated 23-unit human-review gate and evidence-source audit.
- Add public review panels and expanded dashboard counts without claiming any completed clinician review.

### Goal 8 — Clinical Review Readiness & Visual Learning Pilot

- Add a public evidence-status dashboard with data-derived review counts.
- Add section-level evidence maps for the eight structured pilot records.
- Add four original, governed SVG learning schematics.
- Add an eight-question, dependency-free clinical-pattern quiz.
- Add URL-addressable condition details and browser history behavior.
- Add a physician review worksheet and community health files.

Clinical content remains educational draft material unless a matching public Goal 9 physician decision or genuine embedded physician metadata states otherwise. Historical Goal 8–10 changelog bullets above describe their original landings; later AK/BCC attestations and Goal 11 are recorded in the sections above.

## 2026-09-17

- Goal 7 introduced the optional structured clinical profile, eight pilot migrations and content-quality audit.
- Goal 6 introduced the clinical UX refresh and governed media architecture.
- The initial 50-condition milestone and GitHub Actions validation were completed in earlier goals.
