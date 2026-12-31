# Docutis

**An open-source, structured dermatology reference and education toolkit.**

[Open the live site](https://mnasuharas.github.io/Docutis/)

[![Validate](https://github.com/mnasuharas/Docutis/actions/workflows/validate.yml/badge.svg)](https://github.com/mnasuharas/Docutis/actions/workflows/validate.yml)

Docutis helps physicians, medical trainees and other healthcare professionals practise dermoscopy with real, source-attributed cases and look up structured condition records. It runs in the browser in English, Turkish and German, with no account or installation.

> **Public preview, not decision support.** Most content still needs clinician review. Docutis does not replace professional judgment, individual care or a current guideline.

## What is on the site

- **Facharzttraining:** [607 questions and 35 oral scenarios](facharzt.html), including timed practice and a local review history.
- **Wartezimmer:** [15 simulated outpatient visits](consultations.html), including three illustrated visits.
- **Fine Distinctions:** [13 comparison pairs](vergleich.html) using 60 photographs.
- **Cases:** 223 cases in the registry (15 fully on hold), including 115 true clinical-dermoscopic pairs (23 pattern-rich) and 29 histopathology-confirmed true paired melanoma cases. The diagnosis stays hidden until you reveal it. A separate set of 25 published case studies links to the original papers.
- **Mixed-case training:** unknown lesions one at a time, with staged dermoscopy and a qualitative debrief. No score and no pass mark.
- **Patterns:** 45 reusable pattern objects with comparisons, mimics and short exercises.
- **In Situ Hunter:** image practice for early melanoma and its look-alikes, with daily review, a timed exam and offline preparation.
- **Reference:** search 100 conditions by name, alias, category or code. This is the core catalogue of 65 condition records plus 35 outpatient records. Separate guides cover nail changes and scalp and hair.
- **Follow-up:** intervals from German dermato-oncology guidelines, with guideline version and source.
- **Biopsy and excision**, a **practice catalogue** for outpatient topics, and an eight-question clinical-pattern quiz.

Coverage is selective. The site is an early public prototype; broader dermatology coverage and documented clinician review of every record are not yet complete.

## Clinical review status

Clinical review governance keeps automated checks separate from a physician's personal review of a specific content version. The public register, [`review-status.json`](review-status.json), lists 255 review units:

| Status | Units |
| --- | ---: |
| Clinician reviewed | 4 |
| Review required | 250 |
| Review invalidated by a later content change | 1 |

- The four reviewed units are the actinic keratosis and basal cell carcinoma records, the BCC follow-up protocol and the BCC schematic.
- The register covers eight of the 65 core condition records. The other 57 core records and all 35 outpatient records are outside it and are marked `clinician review required` in the data.
- The 250 review required units include every case. Clinical review is deferred for the case collection, and publication is not clinical approval.
- Turkish and German clinical text is an educational draft translation, not a clinician attestation.

A histopathology statement in a source article verifies the source diagnosis. It is not a Docutis clinician review. See [CLINICAL_REVIEW.md](CLINICAL_REVIEW.md) for the procedure and [REVIEW_SCHEMA.md](REVIEW_SCHEMA.md) for the data model.

## Sources, coding and images

- Each reference has a `metadataCheckedAt` date. It means only that the bibliographic details and link were checked that day. It is not a publication date, clinical review date or endorsement.
- ICD-10 WHO and ICD-O codes are educational metadata, not billing guidance. Unresolved mappings say `not established`.
- Eight representative records use the profile format with section-level evidence maps; see [CLINICAL_SCHEMA.md](CLINICAL_SCHEMA.md).
- The [image registry](IMAGE_REGISTRY.md) tracks credits, licence evidence, unresolved entries and permissions separately. See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md), [MEDIA_GOVERNANCE.md](MEDIA_GOVERNANCE.md) and [CASE_LICENSING.md](CASE_LICENSING.md).

## Run it locally

The site is static HTML, CSS and JavaScript. There is no build step and nothing to install. Serve the repository root over HTTP:

```shell
python3 -m http.server 8080
```

Then open `http://localhost:8080`. Opening `index.html` as a file is not enough for the parts that load on demand.

## Check a change

With a current Node.js:

```shell
node scripts/clinical-review.js --validate
node scripts/review-governance.js
node scripts/case.js
node scripts/project-docs.js --check
node scripts/image-registry.js
node scripts/image-licence-check.js
node scripts/pages-exclude.js
node --test tests/*.test.js
git diff --check
```

GitHub Actions runs the full list in [`.github/workflows/validate.yml`](.github/workflows/validate.yml) on pull requests and on `main`. Never refresh a review fingerprint to make a check pass.

## Where things live

| Path | Contents |
| --- | --- |
| `index.html`, `studio.js`, `app.js` | Site shell, navigation, reference search |
| `data.js`, `outpatient-data.js` | Core and outpatient condition records |
| `case-data.js`, `case-app.js`, `pattern-data.js` | Cases and patterns |
| `training-*.js`, `insitu-*.js` | Mixed-case training and In Situ Hunter |
| `followup-data.js`, `nachsorge-app.js` | Follow-up protocols and view |
| `praxis.html`, `praxis-*.js` | Practice catalogue |
| `*-locale.js` | Turkish and German text; `german-case-locale.js` loads only with the case screens |
| `review-data.js`, `review-status.json` | Published review decisions and the generated register |
| `scripts/`, `tests/` | Dependency-free validation |

## Project documents

- [ROADMAP.md](ROADMAP.md), [CHANGELOG.md](CHANGELOG.md) and [RELEASES.md](RELEASES.md)
- [TRAINING.md](TRAINING.md), [PATTERN_LEARNING.md](PATTERN_LEARNING.md), [INSITU_HUNTER.md](INSITU_HUNTER.md) and [FOLLOW_UP_PROTOCOLS.md](FOLLOW_UP_PROTOCOLS.md)
- [BROWSER_COMPATIBILITY.md](BROWSER_COMPATIBILITY.md)
- [docs/PROJECT_HISTORY.md](docs/PROJECT_HISTORY.md): how the collection grew, with the counts at each stage

## Contributing

Corrections, suggestions and bug reports are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the issue templates, and include current references for medical changes. **Suggest a correction** and **Report outdated evidence** on the site open the matching form. Security reports follow [SECURITY.md](SECURITY.md); everyone follows the [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Medical disclaimer

Docutis is for education and information only. It does not replace professional medical judgment, diagnosis, treatment decisions or current clinical guidelines. Verify medical information independently before using it in clinical decisions.

## License

Source code and project documentation are under the [MIT License](LICENSE). The MIT license does not cover or relicense images.
