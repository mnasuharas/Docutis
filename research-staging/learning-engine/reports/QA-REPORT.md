# QA report, v0.3

Date: 26 December 2026. Tested code: `e58ec37`. The later commit adds only documents and pictures.

## Results

| Check | Result |
| --- | --- |
| Prototype unit tests (Node 22) | 122 of 122 passed |
| Prototype browser checks (Chromium 159) | 26 of 26 passed |
| 16 deliberate errors in the v0.3 code | All 16 found by the unit tests |
| Repository suite on this branch | 717 tests: 713 passed, 0 failed, 4 skipped |
| Files changed outside this directory | 0 |

The four skipped tests need a local Chrome, which this machine does not have: image viewer geometry, German mobile interface, English and Turkish interface, and the end-to-end Academy journey.

## Browsers

| Engine | Run here |
| --- | --- |
| Chromium 159 | Yes, remote browser, pushed branch opened through raw.githack.com |
| Firefox | **No**, not available |
| WebKit (Safari) | **No**, not available |

To check the other two, open `tests/browser.html` in each. It needs no setup and shows the result as a list.

## New browser checks in v0.3

- Home: the start button is fully visible on 320 × 568, 375 × 667 and 390 × 844 in three languages, and there is one main action.
- The two decided cases: label, evidence, note, emergency text and an accepted open answer in three languages. The history does not name the diagnosis.
- Progress: 7, 30 and 90 days, numbers on tap, weak topics and repeated errors start a session.
- Backup: the downloaded file brings answers and dates back on an empty device.
- Answers from v0.2 open unchanged. Demo and own answers stay apart.
- Layout: 320, 375, 390 and 430 px in three languages, plus 768 to 1920 px. No sideways scrolling, no cut-off text, targets at least 44 px high, text at least 11 px.

## Found and fixed

- On a 320 px phone the start button lay below the fold. The first screen was shortened.
- One repeated-error rule and one answer rule were not covered by a test. Two tests were added.
- German and English said "1 Fälle" and "1 cases". Counted words now follow the number.
- The chart drew hard swings for periods with one or two answers. Such parts are now dashed and faint.

## Not tested

- Firefox, Safari, real phones and tablets, screen readers.
- Real learner data. All numbers in the pictures come from the synthetic learner.
- The adapter inside the running production pages.
- Learning effect. No claim is made.

## Known limitations

1. Answer groups, answer lists, history sentences and translations are drafts that need clinical review.
2. The advanced level asks for a specific diagnosis in 40 of 223 cases.
3. The dictionaries (255 KB compressed in Turkish, 522 KB in German) load with the first explanation.
4. Older Focus and Training answers name no chosen diagnosis, and none is guessed.
5. Image names, ids and the catalogue may hint at the diagnosis for someone who inspects the page.
6. Blindness depends on the learner's own statement or on an import.
7. The intervals are product defaults and not validated.

## Earlier versions

v0.2 (`41a6621`): 99 of 99 unit tests, 20 of 20 browser checks, 29 of 29 deliberate errors found.
