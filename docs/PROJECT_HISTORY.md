# Project history

This is the README as it stood on 23 December 2026, kept for its milestone notes and source details. **Counts, file descriptions and "current" statements below are historical and some disagree with each other.** For the present state see the [README](../README.md), [ROADMAP.md](../ROADMAP.md) and `review-status.json`. Nothing here is a clinical approval.

**An open-source, structured dermatology reference and education toolkit.**

[View the live application](https://mnasuharas.github.io/Docutis/)

[![Validate](https://github.com/mnasuharas/Docutis/actions/workflows/validate.yml/badge.svg)](https://github.com/mnasuharas/Docutis/actions/workflows/validate.yml)

## About

Docutis is an open-source educational and professional reference. It presents dermatology information in a searchable, structured format for physicians, medical trainees and other healthcare professionals. It is not a substitute for individual care, diagnosis, treatment or a current guideline.

**Maturity:** active development, and a public preview / pre-release. Some assets have a published clinician review. Most content is still review required. This site is not production-ready, not clinically validated decision support, and not a statement that every record has been clinician reviewed.

Live site: [https://mnasuharas.github.io/Docutis/](https://mnasuharas.github.io/Docutis/)

Clinical review is version-bound and independently tracked for disease records, quiz items, visual assets, follow-up protocols and case-based learning units. The public dashboard and `review-status.json` distinguish human review from automated validation. AI interpretation is not clinician review. Release notes for older tags are point-in-time and may not match current `main`.

### Public preview on `main` and the live site

- **Previous preview** (tag `v0.2.0-preview.1`, commit `c28f1de`): 50 condition records, the five pilot cases, and 28 public review units, of which 5 are clinician reviewed and 23 are review required.
- **Current development branch:** 121 cases, 89 true clinical-dermoscopic pairs, and 153 review units, of which 4 are clinician reviewed, 148 are review required, and 1 has a prior review invalidated by content changes. The visual quiz now uses five source-attributed clinical/dermoscopic photographs; the changed BCC question awaits renewed physician review. Publication is not clinical approval. Clinical review remains deferred for Goal 18 to 27 cases and patterns. Goal 28 adds no case and no review unit.

Six additional screening contrast pairs (4 December 2026) add two melanomas, one basal cell carcinoma, one squamous cell carcinoma, one seborrheic keratosis mimic, and one pale melanocytic nevus from six distinct anonymized HIBA ISIC 251 patients, bringing the library to 24 histopathology-confirmed true paired melanoma cases, with English, Turkish and German prose and reasoning notes. See [the screening source audit](../SOURCE_AUDIT_20261204_SCREENING.md). All six remain `review required`.

Ten additional paired cases provide five targeted benign–malignant or malignant–precursor comparisons. Each has source-linked clinical and dermoscopic images and Turkish, English and German reasoning. See [the contrast source audit](../SOURCE_AUDIT_20261203_CONTRAST.md). The public review-status manifest records all ten as review required.

The earlier December 3 batch adds five clinical–dermoscopic pairs: biopsy-confirmed nail melanoma in situ and two pairs comparing partially pigmented BCC with benign trichoblastoma. Figure panels are CC BY 4.0, lesion-focused, attributed and recorded in the acquisition ledger. The nail confirmation is lesion-specific; the BCC and trichoblastoma labels rely on the figure captions and the histopathology of the study cohort. Each new case has Turkish and English reasoning notes and remains a context-only teaching draft. No earlier clinical fingerprint or physician decision was modified.

The new trilingual group adds five further source-linked pairs: melanoma, BCC, SCC, seborrheic keratosis and melanocytic nevus. Titles, observations, differentials, reasoning notes and source limitations are available in English, Turkish and German. All five remain educational drafts requiring clinician review. See [the source audit](../SOURCE_AUDIT_20261203_TRILINGUAL.md).

The 100-case release adds 17 image pairs from 17 distinct individuals in the Hospital Italiano de Buenos Aires public ISIC collection: three melanomas, three basal cell carcinomas, three cutaneous squamous cell carcinomas, three melanocytic nevi, two actinic keratoses, two seborrheic keratoses and one dermatofibroma. Each diagnosis is linked to lesion-level histopathology metadata and every pair has Turkish and English reasoning notes. Ten new comparisons help learners describe shared and differing features. See [the source audit](../SOURCE_AUDIT_HIBA_20261203.md).

Goal 25 adds six histopathology-labelled clinical and dermoscopic pairs from CC BY 4.0 open-access articles: 4 histopathology-confirmed true paired melanoma cases (melanoma in situ, amelanotic nodular melanoma, acral melanoma in situ, and lentigo maligna) and 2 benign mimics that share a feature with a melanoma case (a nevus with cytologic atypia and a facial solar lentigo). Three confirmations come from a figure-caption sentence about that lesion (melanoma in situ, nevus with cytologic atypia, nodular melanoma) and three from a study-level methods statement (acral melanoma in situ, lentigo maligna, solar lentigo); each case record names its basis in `histopathologySource`. Panels were cropped from composite figures with recorded pixel boxes and hashes. Every candidate checked, including 31 Goal 25 candidates, is in `acquisition-ledger.js`; rejected rows never become cases.

Goal 26 adds an acral and nail-unit contrast set of seven clinical and dermoscopic pairs from CC BY 4.0 open-access articles: a heel melanoma and a heel nevus from one figure, an acral melanoma in situ with an irregular stroke pattern, an acral subcorneal haematoma, two childhood nail-band nevi, and an adult great-toenail melanoma. Five have a histopathology statement (three study-level, two in the case text); the haematoma and the nail melanoma stay at a clinical or caption diagnosis. No Hutchinson sign, migration, or change is claimed from a single frame. The ledger records 24 Goal 26 candidates.

Goal 27 adds six clinical and dermoscopic pairs from CC BY 4.0 open-access articles to repeat the main acral and nail discriminators in new patients: two benign sole cases with a parallel furrow pattern (a cluster of nevi with histopathology from a later biopsy, and a nevus verified by five years of stability), a palm melanoma in situ that shows a furrow pattern beside an eccentric blotch, an independent second parallel ridge example (a heel melanoma in situ), the first adult benign nail band (a nail matrix nevus), and the first nail haemorrhage with onychoscopy. Four have a lesion-specific histopathology statement; the stable nevus and the haemorrhage do not. No histopathology-confirmed nail melanoma with onychoscopy was found under an allowed license. One dermoscopic structure was added (parallel furrow pattern). The ledger records 40 Goal 27 candidates. `node scripts/paired-modality.js` now separates positive observations from independent positive cases for each structure.

Goal 28 adds mixed-case screening training: unknown lesions from the existing library, one at a time, with observation, a working impression, staged dermoscopy, a deliberate reveal of the source diagnosis and its verification, stored mimic and contrast teaching, and a qualitative debrief. Later work adds one dermatofibroma case, pigmented actinic keratosis and lichen planus-like keratosis pairs, a melanoacanthoma pair, post-reveal disposition teaching on all core training cases, and an optional browser-local revisit list. Of 121 cases, 43 are core training, 78 context only (including the caption-only nail melanoma and both nail haemorrhages), and 0 excluded. Sessions are curated for teaching coverage, not prevalence. There is no score, probability, or pass mark. See [TRAINING.md](../TRAINING.md) and [TRAINING_ELIGIBILITY.md](../TRAINING_ELIGIBILITY.md).

Goal 18 adds a Learn Melanoma pathway on top of that flow. It is a teaching sequence, not a certificate and not evidence that the cases improve diagnostic skill. No case is clinician reviewed. Goal 19 adds teaching types, observation prompts, qualitative feature weights, and a closest mimic on the academy cases only. It does not add cases, does not claim that learners improve, and does not review any case. The five pilot payloads were not edited. Pull request #21 was not the base, and Goal 18 pull request #24 was not merged. Goal 10 adds a public OSS surface: About/project-status copy, repository and roadmap/changelog links, and “Suggest a correction” / “Report outdated evidence” CTAs that open the clinical content issue form. Docutis remains a public preview and is not validated clinical decision support.

The current site contains 65 condition records. It retains the malignant and precancerous collection, the common-dermatology and infectious packages, an autoimmune/connective-tissue/immunobullous package, and a first hair-and-nail package. It is intended for physicians, medical trainees and other healthcare professionals seeking a concise educational reference.

Docutis is currently in active early development. Its content, structure and technical foundations are being expanded progressively.

### Starter route: twelve cases in five lessons

Clinical Cases now opens with a bilingual starter route before the full archive. Five independently launchable lessons cover brown lines and artefacts (2 cases), facial follicular pigment (3), heel pigment (2), pink lesions and surface morphology (3), and age context in nail bands (2). All twelve use existing clinical–dermoscopic pairs with a recorded histopathology basis; the basis remains case-specific and may be study-level or a biopsy predating the photographs. This is a teaching selection, not a validated difficulty scale or a prevalence sample. Every case still requires clinician review.

The starter route retains the five-step observation and reasoning gates. Before reveal it shows observations, holding source interpretations until the diagnosis opens. After reveal, a three-part recap uses the case's stored dermoscopic observation, added value and limitations. Comparisons show zoomable dermoscopic images only from cases already completed within the same lesson, with the stored comparison limitations. Full explanations and sources remain in a disclosure. Notes last only in the current tab and exiting a lesson resets its position; no account or progress sync is added. The supplemental published studies sit below the main archive in a collapsed disclosure and load only when opened.

### Guided skin cancer cases

Open Clinical cases and choose Melanoma and its mimics, Cutaneous SCC and keratinocytic mimics, or Bowen disease and scaly plaque mimics. The same series starts from Start guided cases on those three condition records. Those records do not list every related case. Inspect the stored views, record a working diagnosis, the closest alternative and a proposed next step, and then reveal the source diagnosis. The review compares your notes with published evidence and the next case tests a related diagnostic distinction. Notes stay in the tab. All guided cases require clinician review. The cSCC path compares paired examples of Bowen disease, invasive eyelid cSCC and pigmented actinic keratosis. The SCC figure shows histopathology for the exact lesion. The earlier caption-only SCC remains a separate example in the case library.

## Current Features

- Condition search by name, alias, category or code, with results directly beneath the filters
- Direct entry to mixed-case training and the case library, with case filters for clinical, dermoscopic and paired views
- Public evidence-status dashboard with live review, profile, media and follow-up counts
- Organization by clinical category
- Structured condition detail pages with persistent section navigation and progressive source disclosure
- Clinical features
- Dermoscopic findings
- Differential diagnoses
- Explicitly labelled ICD-10 WHO diagnosis classification and ICD-O oncology coding, where verified
- Treatment overviews
- AJCC 8 staging preview for cutaneous melanoma (0–IIC), with separate clinical and pathological stage groups and links to the existing German S3 reference where applicable. The staging helper requires clinician review.
- Follow-up considerations
- Links to external clinical references
- Responsive browser-based interface
- Optional governed educational-media architecture with license, attribution, accessibility and independent review metadata
- Four original governed SVG learning schematics, an eight-question clinical-pattern quiz and a case-based learning foundation with open-license pilot cases
- Section-level evidence maps for the eight structured pilot records
- URL-addressable condition details such as `?condition=acne-vulgaris`, including browser Back/Forward support
- Dependency-free automated validation on pull requests and `main` pushes
- No installation or account required
- Bilingual Nachsorge (follow-up) tab for German guideline schedules. Turkish and English show the same intervals. Turkish clinical text is an educational draft pending physician review.
- Mixed-case screening training with staged dermoscopy, reveal, post-reveal disposition teaching on core cases, an optional browser-local revisit list, and a qualitative debrief (no score; review required)

## Current Clinical Focus

The collection includes:

- Keratinocyte carcinomas and precursor lesions
- Melanocytic malignancies and melanoma in situ
- Rare cutaneous malignancies
- Selected adnexal and soft-tissue tumors
- Atopic, contact and seborrheic dermatitis
- Plaque psoriasis and chronic urticaria
- Acne vulgaris and rosacea
- Vitiligo
- Common bacterial infections including impetigo, folliculitis, erysipelas and erythrasma
- Dermatophyte infections of skin, scalp, feet, groin and nails
- Cutaneous candidiasis and pityriasis versicolor
- Scabies
- Herpes simplex, herpes zoster, molluscum contagiosum and cutaneous warts
- Bullous pemphigoid, pemphigus vulgaris, discoid lupus erythematosus, dermatomyositis and lichen planus
- Alopecia areata and androgenetic alopecia

The catalogue now has 62 compact legacy-format records. Nail disease has a first package under `nail-disorder`; many connective-tissue disorders and other dermatology domains remain incomplete.

## Content Principles

Docutis aims to make medical information:

- Structured and easy to navigate
- Concise without losing essential clinical context
- Supported by reputable guidelines and scientific references
- Transparent about uncertainty and limitations
- Suitable for independent professional review

Medical content contributions should include appropriate references. Legacy embedded `reviewStatus` fields on the 65 disease records remain `clinician review required`. The public review layer is different and is summarized under Clinical governance below. New or substantially changed medical content stays review required until a qualified clinician documents review of that version. Do not describe the whole collection as clinician reviewed.

## Clinical governance

Clinical review governance distinguishes automated source/schema validation from a physician's personal review of a specific content version. Legacy embedded `reviewStatus` fields on disease records remain `clinician review required` for all 65 records. The authoritative public Goal 9 layer (`review-status.json`) currently marks **4** assets as `clinician reviewed` (actinic keratosis and basal cell carcinoma records, BCC follow-up and BCC schematic). The revised BCC quiz is invalidated. The other 148 units require review.

`clinicalReview` is null until a physician review is documented. A reviewed record stores the date, physician role, specialty and a deterministic content fingerprint. Local validation and CI reject stale fingerprints after clinical changes; contributors must obtain re-review or reset the record to review-required. A matching hash does not establish reviewer credentials or guarantee correctness. See [CLINICAL_REVIEW.md](../CLINICAL_REVIEW.md) for the human procedure and the read-only `node scripts/clinical-review.js "Acne Vulgaris"` utility.

The public Evidence Status dashboard reports these states directly from the published data. `GOAL8_CLINICAL_REVIEW_BATCH.md` prepares the eight structured pilot records for real physician review but contains no completed attestation.

## German guideline-based dermato-oncology follow-up

The follow-up module uses English clinical UI terminology while its current guideline jurisdiction remains Germany. Official German guideline titles are retained in provenance so the cited documents remain unambiguous. Clinicians can select the disease, guideline-defined stage/risk group and follow-up period or guidance state to view modality-specific intervals and conditions. Guideline identity, AWMF register number, version, official source, metadata-check date and clinical-review state are available in the provenance disclosure.

Melanoma in situ (Stage 0) is represented as structured guidance without a fabricated German S3 interval. The formal German S3 risk-adapted tables begin with Stage IA, while separately identified German expert information supports at least annual dermatologic full-skin examination, shorter intervals for additional melanoma risk factors and monthly skin self-examination. Routine lymph-node ultrasound, S100B and cross-sectional imaging are shown as not routinely scheduled for Stage 0; symptoms or another clinical indication remain outside routine surveillance. A subordinate international-context note summarizes AAD support for ongoing risk-adapted dermatologic surveillance without presenting it as German S3 guidance.

Protocols live in `followup-data.js`, separate from disease records and rendering. The schema supports multiple jurisdictions for a disease, but the current site displays Germany only; it does not expose an unsupported jurisdiction switch. In the public review layer the BCC German protocol is clinician reviewed; the melanoma and cSCC German protocols remain review required. Embedded follow-up review fields are a separate compatibility layer. See [CLINICAL_REVIEW.md](../CLINICAL_REVIEW.md). See [FOLLOW_UP_PROTOCOLS.md](../FOLLOW_UP_PROTOCOLS.md) for the implementation matrix, authoritative sources, schema, update policy and extension procedure; [GOAL5_CLINICAL_REVIEW.md](../GOAL5_CLINICAL_REVIEW.md) is the uncompleted dermatologist review worksheet.

## Project Status

Docutis is an early-stage public prototype and should not yet be considered a comprehensive dermatology database.

The project currently has 65 records. The initial numeric milestone is complete, but broader dermatology coverage and documented clinician review of every record are not yet complete.

Current development priorities include:

- Separating medical data from application logic
- Introducing a consistent disease-data structure
- Improving reference quality and review tracking
- Extending automated validation while keeping network-dependent link checks outside routine CI
- Improving accessibility and filtering
- Establishing a transparent medical content review process
- Preparing multilingual support
- Developing educational visual content with appropriate licensing

Case-learning capabilities on this branch: a five-step case flow (inspect, observe, differential, reveal, review) in which a true pair shows the clinical frame and an initial differential before the dermoscopic frame, pair provenance for every case, reusable pattern objects with case-level certainty and weight, explicit contrastive comparisons, and a source acquisition ledger. Current metrics: 121 cases, 89 true clinical-dermoscopic pairs (22 pattern-rich, 6 equivocal), 24 histopathology-confirmed true paired melanoma cases, and 153 independent review units across records and teaching media. Run `node scripts/paired-modality.js` for the current list. These are qualitative teaching counts, not a score and not evidence of educational efficacy.

See [ROADMAP.md](../ROADMAP.md) for completed foundations, known gaps, the medical review workflow and release direction.

## Repository structure

The live site is static HTML, CSS and JavaScript. No build step and no package install.

- `index.html`, `style.css`, `app.js` — condition library
- `data.js` — 65 condition records
- `followup-data.js`, `followup-app.js` — German dermato-oncology follow-up UI
- `quiz-data.js`, `quiz-app.js` — eight-question educational quiz
- `case-data.js`, `case-app.js` — 115 cases: five pilots, 16 Goal 18 cases, 8 Goal 21 cases, 1 Goal 22 case, 2 Goal 24 cases, 6 Goal 25 cases, 7 Goal 26 cases, 6 Goal 27 cases, 1 Goal 29 case, 2 Goal 30 cases, 1 Goal 31 case, 1 Goal 32 case, 1 Goal 33 case and 55 paired cases added in December 2026 (diagnosis stays hidden until reveal). `academy-review.html` is the generated reviewer workspace, not a learner step.
- `training-data.js`, `training-engine.js`, `training-app.js` — mixed-case screening training. `scripts/training.js` validates it and writes `TRAINING_ELIGIBILITY.md`.
- `pattern-data.js` — 45 reusable pattern objects. A pattern is not a diagnosis and stays review required.
- `acquisition-ledger.js` — source candidates checked for case acquisition, with accepted and rejected status. Operational metadata, not clinical content.
- `media-data.js` and `assets/media/` — four original SVG schematics; case images are separate
- `review-data.js`, `review-status.json` — published clinical-review decisions
- `scripts/` and `tests/` — dependency-free checks
- Human review procedure: [CLINICAL_REVIEW.md](../CLINICAL_REVIEW.md) (do not treat this README as the full policy)

## Technology

The current application uses:

- HTML
- CSS
- JavaScript
- GitHub Pages

The reference catalogue includes seborrheic keratosis, dermatofibroma and solar lentigo, with existing case links where present. The Cases hub also includes three simulated inflammatory and paediatric exercises with source links. The case scripts load the first time someone opens a case exercise or condition detail. Search and reference listings start independently. See [clinical review plan](../CLINICAL_REVIEW.md#review-plan-for-eight-profiles-and-57-cases) for the eight profiles and 57 source cases. The language toggle (English / Türkçe) is stored in this browser. Turkish interface text is a translation. Turkish clinical text remains an educational draft pending physician review and does not replace the current guideline. The Nachsorge tab (`?nachsorge=cutaneous-melanoma`, labels “Follow-up (Nachsorge)” and “Tümör takibi”) opens the German follow-up schedules. The melanoma stage helper is English/Turkish for AJCC 8 stages 0–IIC, with German report terms in parentheses.

Medical records live in `data.js`; `app.js` contains filtering, rendering and interaction behavior. Records include a broad category, a structured subcategory, coding-system metadata, source metadata, and review status. This separation keeps content review focused and preserves the dependency-free static architecture.

Goal 7 adds an optional versioned `clinicalProfile` for structured morphology, localization, symptoms, diagnostic workflow, concise differential clues, treatment hierarchy, medication-regimen metadata, follow-up strategy, red flags, referral and oncology context. Eight representative records use the profile; the remaining 57 continue through the legacy-compatible renderer. See [CLINICAL_SCHEMA.md](../CLINICAL_SCHEMA.md) and [CONTENT_QUALITY_AUDIT.md](../CONTENT_QUALITY_AUDIT.md). Structured clinical fields are still drafts requiring physician review.

Optional educational media lives separately in `media-data.js`. The four original SVG schematics remain in reference material. The visual quiz now uses five attributed clinical or dermoscopic photographs from CC BY sources, including a paired histopathology-confirmed melanoma in situ example. Each photo has its own license, source and review status; all five await physician review. The BCC schematic remains independently clinician reviewed, but that approval does not cover the changed quiz item. See [MEDIA_GOVERNANCE.md](../MEDIA_GOVERNANCE.md).

Quiz content lives in `quiz-data.js`, separate from `quiz-app.js`. Eight one-best-answer questions link to the structured pilot records and their attached sources. The quiz stores no account, score or analytics data and is explicitly educational rather than clinical decision support.

Follow-up protocols live in `followup-data.js`; `followup-app.js` renders the selectors, recommendations and provenance. `scripts/follow-up.js` performs offline integrity validation, while the existing clinical-review utility fingerprints both disease records and follow-up protocols.

Each reference has its own `metadataCheckedAt` date. This date means only that the reference's bibliographic metadata and link were checked on that date; it is not a publication date, clinical review date, or endorsement of the adjacent medical content.

Coding data is educational metadata, not billing guidance. ICD-10 WHO is kept distinct from national modifications, and ICD-O topography is kept distinct from morphology and behavior. Non-neoplastic records explicitly mark ICD-O as `not applicable`; unresolved oncology mappings use `not established` rather than fabricated codes. Site-specific or jurisdiction-specific coding must be confirmed from the applicable official release.

The project intentionally begins with a lightweight architecture so that it remains easy to inspect, maintain and contribute to.

## Running Locally

Clinical Cases contains 115 cases in the main image-case registry and an additional 25 bilingual **Published Case Studies**: observe, compare alternatives, then reveal the published diagnosis. Twenty-four studies link to the original source figures; one includes CC BY 4.0 clinical, dermoscopic and tissue images locally. The 25 supplemental studies are separate from scored training and the 78-case core count. All remain physician-review required. See [source and licensing notes](../SOURCE_STUDIES_20261202.md).

Use a local HTTP server from the repository root, for example `python3 -m http.server 8080`. Open the home page first, then select a case exercise to check on-demand loading. The GitHub Pages deployment remains a static, dependency-free site.


No build process is currently required.

1. Download or clone the repository.
2. Open `index.html` in a modern web browser.

To run the same dependency-free syntax and test checks used by GitHub Actions with a current Node.js installation:

```shell
node --check data.js
node --check clinical-schema.js
node --check scripts/clinical-schema.js
node --check app.js
node --check media-data.js
node --check scripts/media.js
node --check quiz-data.js
node --check quiz-app.js
node --check scripts/quiz.js
node --check review-data.js
node --check review-status.js
node --check review-ui.js
node --check scripts/review-governance.js
node --check scripts/review-batch.js
node --check followup-data.js
node --check followup-app.js
node --check scripts/clinical-review.js
node --check scripts/follow-up.js
node scripts/clinical-review.js --validate
node scripts/clinical-schema.js
node scripts/follow-up.js
node scripts/media.js
node scripts/quiz.js
node scripts/case.js
node scripts/review-governance.js
node --test tests/*.test.js
git diff --check
```

`node scripts/review-governance.js` also validates case data. To confirm generated review artifacts are unchanged, run `node scripts/review-governance.js --write` and `node scripts/review-batch.js --write`, then `git diff --exit-code -- review-status.json review-status.js GOAL9_HUMAN_REVIEW_GATE.md goal9-review-decisions.template.json`. Those write commands must not be used to refresh a fingerprint after a clinical edit.

The `.github/workflows/validate.yml` workflow runs these checks for pull requests targeting `main`, pushes to `main`, and manual dispatches. It uses a read-only token and does not deploy the site or make network requests to medical sources.

Cross-browser engineering notes, including which browsers were actually executed, are in [BROWSER_COMPATIBILITY.md](../BROWSER_COMPATIBILITY.md). That file is not medical validation.

## Contributing

Contributions, suggestions and bug reports are welcome.

Start with [CONTRIBUTING.md](../CONTRIBUTING.md), the GitHub issue templates (bug, clinical correction, evidence update, feature, media/license), and [CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md). Report vulnerabilities as described in [SECURITY.md](../SECURITY.md). Medical corrections and broken references are not security issues.

Before proposing substantial medical content changes, please include reliable and current references and clearly describe the reason for the change. Clinical review rules are in [CLINICAL_REVIEW.md](../CLINICAL_REVIEW.md). Release wording, if a release is ever cut, is described in [RELEASES.md](../RELEASES.md). No release is published by these documents.

On the live site, **Suggest a correction** and **Report outdated evidence** open GitHub issue forms. Visitors do not need repository file names. Case links omit diagnosis-bearing case ids until the learner reveals the diagnosis.

## Medical Disclaimer

Docutis is intended for educational and informational purposes only.

It does not replace professional medical judgment, diagnosis, treatment decisions or consultation of current clinical guidelines. Medical information must be independently verified before being used in clinical decision-making.

## License

Source code and the project documentation are under the [MIT License](../LICENSE).

The MIT license does not relicense images. Each image keeps the license recorded on that asset. The four SVG schematics in `media-data.js` are `Project-owned`. The five pilot case images remain CC BY 4.0 (four) or CC BY-SA 4.0 (one). Sixteen Goal 18 case images are public domain (13) or CC BY 4.0 (3). Goal 21 adds nine images (five CC BY-SA 4.0, two CC BY 4.0, one CC0 1.0, one public domain), Goal 22 one CC BY-SA 4.0 image, Goal 24 four CC BY-SA 4.0 images, Goal 25 twelve, Goal 26 fourteen, and Goal 27 twelve CC BY 4.0 panels cropped from open-access figures with attribution to the article authors. No image was relicensed. New media needs its own source URL, license and attribution. See [THIRD_PARTY_LICENSES.md](../THIRD_PARTY_LICENSES.md), [MEDIA_GOVERNANCE.md](../MEDIA_GOVERNANCE.md) and [CASE_LICENSING.md](../CASE_LICENSING.md).
