# Differential Diagnosis Trainer

**Experimental v0.1. DRAFT — CLINICIAN REVIEW REQUIRED**

An isolated prototype for Docutis Academy. Learners compare two similar lesions and work out which documented findings help, and when images are not enough. For education only; not a diagnostic aid.

## Start

From the repository root:

```sh
python3 -m http.server 8080
```

Open <http://localhost:8080/research-staging/differential-trainer/>. Opening `index.html` directly also works, as long as the folder stays inside the repository.

Optional parameters: `?lang=de`, `?lang=tr`, and `?seed=7` for a repeatable order.

## Modes

| Mode | Task | Exercises |
|---|---|---|
| A Side-by-side challenge | Which case has the named diagnosis? | 13 |
| B Find the distinguishing clue | Which documented finding helps most? | 13 |
| C Guided comparison | First impression, then the full comparison (not scored) | 20 |
| D Diagnostic uncertainty | Do the images support a distinction at all? | 12 (7 uncertain, 5 separable) |

There are 20 pairs in 15 diagnosis groups. The 58 exercises reuse these pairs in different modes.

"I cannot tell" on a separable pair counts as cautious, not as wrong. On an uncertain pair, choosing a side is marked as more certainty than the images allow, even if the choice matches the label.

## Files

| Path | Content |
|---|---|
| `index.html`, `styles.css`, `app.js` | Interface |
| `engine.js` | Randomisation, grading and summary, without DOM |
| `data/comparisons.js` | The 20 pairs |
| `data/cases.js` | Generated copy of provenance and verification fields. Do not edit. |
| `data/references.js` | Literature |
| `i18n/` | Texts in English, German and Turkish |
| `scripts/` | Generators for case data and reports |
| `tests/`, `screenshots/`, `reports/` | Tests, screenshots, documentation |

## Commands

Run from this folder.

```sh
node scripts/build-cases.js           # rebuild data/cases.js from the registry
node scripts/build-cases.js --check   # check that it is current
node scripts/build-reports.js         # rebuild the four generated reports
node --test tests/data.test.js        # data and logic
node tests/browser.test.js            # browser, needs an installed Playwright
node tests/browser.test.js --shots    # the same, plus new screenshots
```

## Rules

- Images are referenced in `assets/media` and never copied.
- Case findings come from the case record. General knowledge goes into the field `general`.
- A pair without a reliable documented difference gets the verdict `uncertain`, and is never used in modes A or B.
- The module stores nothing, sends nothing and registers no service worker.
