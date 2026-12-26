# Differential Diagnosis Trainer

**Experimental v0.2.1. DRAFT — CLINICIAN REVIEW REQUIRED**

An isolated prototype for Docutis Academy. Learners compare two similar lesions and work out which documented findings help, and when images are not enough. For education only; not a diagnostic aid.

## Start

Open `index.html` (trainer) or `review.html` (clinical review) directly, as long as the folder stays inside the repository. With a server, from the repository root:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080/research-staging/differential-trainer/>.

Optional parameters: `?lang=de`, `?lang=tr`, `?theme=dark`, and `?seed=7` for a repeatable order.

## Modes

| Mode | Task | Pairs available |
|---|---|---|
| A Side-by-side challenge | Which case has the named diagnosis? | 22 |
| B Find the distinguishing clue | Which documented finding helps most? | 22 |
| C Guided comparison | First impression, then the full comparison (not graded) | 48 |
| D Diagnostic uncertainty | Do the images support a distinction at all? | 21 |
| E Clinical reasoning | Six short steps from first impression to missing information (not graded) | 48 |

A session never shows the same lesion twice, so it is shorter than the number of pairs. The pairs left over are offered afterwards and marked as review.

"I cannot tell" on a separable pair counts as cautious, not as wrong. On an uncertain pair, choosing a side is marked as more certainty than the images allow, even if the choice matches the label.

A pair is graded only if its malignant side has recorded histopathology. ddx-011, ddx-013 and ddx-017 do not meet this. Ten more pairs (ddx-005, 007, 008, 016, 035, 037, 038, 040, 043, 047) are held back by a temporary product decision until a clinician has reviewed them; `reports/CLINICAL-DECISIONS.md` gives the reasons. These 13 appear only in modes C and E and are never graded. 35 pairs are graded.

An exercise can be answered only when both images have loaded.

## Files

| Path | Content |
|---|---|
| `index.html`, `styles.css`, `app.js` | Trainer |
| `engine.js` | Session planning, randomisation, grading, without DOM |
| `adapter.js` | Turns a session into events for the learning engine; memory only |
| `review.html`, `review.css`, `review.js`, `review-core.js` | Clinical review dashboard |
| `data/comparisons.js` | The 48 pairs and the annotation requests |
| `data/evidence.js` | What was read for each reference and which statement it carries |
| `data/lesions.js` | Verified duplicate lesions, mirrored from the learning engine |
| `data/cases.js` | Generated copy of provenance and verification fields. Do not edit. |
| `data/references.js` | Literature |
| `i18n/` | Texts in English, German and Turkish |
| `scripts/`, `tests/`, `screenshots/`, `reports/` | Generators, tests, screenshots, documentation |

## Clinical review

Open `review.html`. One approval by a qualified clinician is enough. Each decision is bound to the content version; if the text, an image or a source changes, it shows as outdated. German and Turkish are reviewed separately.

Decisions stay in the tab unless you export them or choose to keep them in the browser. **Do not commit exported review files.** `.gitignore` excludes the default file name.

## Commands

Run from this folder.

```sh
node scripts/build-cases.js                      # rebuild data/cases.js from the registry (--check: compare only)
node scripts/build-reports.js                    # rebuild the five generated reports
node scripts/build-release-reports.js <registry>  # Turkish hand-over tables; <registry> is image-registry.json
node scripts/build-package.js /tmp/ddx           # copy that runs without repository and server
node scripts/screenshots.js                      # new screenshots, needs Playwright
node --test tests/*.test.js                      # everything; browser test needs Playwright
node tests/browser.test.js --part=1/2            # browser tests in parts; also --only=<text>
# tests/browser.html                             # checks inside any browser, also on a phone; needs a server, no tools
node tests/webdriver.js --browser=firefox --driver=<geckodriver>  # Firefox or WebKitGTK through WebDriver
```

## Hand-over documents (v0.2.1)

| Report | Content |
|---|---|
| `SUMMARY-TR.md` | Summary in Turkish |
| `CLINICAL-DECISIONS.md` | Product decisions of 2026-12-26 and the clinical questions behind them |
| `REVIEW-TABLE-48.md`, `.csv` | All comparisons in one table |
| `LITERATURE-VERIFICATION.md` | What was read for each reference |
| `ASSET-CASE-IDS.md`, `.csv` | Images, case IDs and registry records |
| `ANNOTATION-REQUESTS.md` | Eight requested marks |
| `EDITORIAL-REVIEW.md` | Language check |
| `PERSONAL-LEARNING-INTEGRATION.md` | Connection to the learning engine |
| `INTEGRATION-PROPOSAL.md` | Academy plan and image rights |
| `QA-REPORT.md` | Tests |

## Rules

- Images are referenced in `assets/media` and never copied or altered.
- Case findings come from the case record. General knowledge goes into the field `general`, with one reference per sentence.
- Findings that were only seen on the image, or are uncertain in the record, are marked in `basis` (C or D) and labelled in the interface.
- A pair without a reliable documented difference gets the verdict `uncertain` and is never used in modes A or B.
- The trainer stores nothing, sends nothing and registers no service worker.
