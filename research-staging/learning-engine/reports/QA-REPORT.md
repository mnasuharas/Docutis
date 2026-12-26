# QA report, v0.2

Date: 26 December 2026. Branch point: `b7ef312`. Tested code: `41a6621`. Later commits add only documents, pictures and the matrix.

## Results

| Check | Result |
| --- | --- |
| Prototype unit tests (Node 22) | 99 of 99 passed (72 from v0.1, 27 new) |
| Prototype browser checks (Chromium 159) | 20 of 20 passed |
| 29 deliberate errors placed in the code | All 29 found by the unit tests |
| Repository suite on this branch | 717 tests: 713 passed, 0 failed, 4 skipped |
| Files changed outside this directory | 0 |

**The four skipped repository tests need a local Chrome**, which this machine does not have. They are: image viewer geometry, German mobile interface, English and Turkish interface, and the end-to-end Academy journey. In the v0.1 run three of them were counted as failed for the same reason. They have **not** been confirmed here. The independent review reported all 717 as passed.

## Browsers

| Engine | Run here |
| --- | --- |
| Chromium 159 | Yes, remote browser, pushed branch opened through raw.githack.com |
| Firefox | **No**, not available |
| WebKit (Safari) | **No**, not available |

To check the other two, open `tests/browser.html` in each. It needs no setup and shows the result as a list. The newest browser functions in use are `Object.hasOwn` and the `dialog` element; idle loading and connection details are optional and have a fallback.

## Layout

320, 375, 390 and 430 px, each in Turkish, German and English, plus 768, 1024, 1440 and 1920 px. Each run opens all five screens, a question with the specific diagnosis, and the feedback. Checked: no sideways scrolling, no cut-off text, targets at least 44 px high. This is a frame of that width in Chromium and not a real phone.

## New in the tests

**Levels:** every label of the 18 groups has a decision, every specific diagnosis has a visible basis and a case, the list never depends on the right answer, the plan does not move, unspecific records are not graded.

**Matrix:** 64 groups, 223 cases, matches its sources, decision fields empty.

**Loading:** no case file or dictionary at the start in three languages, one chunk once, failed and repeated download, the real production loader, catalogue equal to production.

**Adapter:** choices from all three modules, unnamed and vague choices, broken input, the real `learning-history.js` unchanged by the connection, later import, both copies of a lesion.

**Data:** lossless compact form, v0.1 data, damaged and missing rows, damaged and newer backup files, undone replacement, warning and limit, new log on request.

## Found and fixed during testing

- Reveals written by production without a token would have been stored in the long form.
- A stalled download would have left "Loading case…" on the screen without an end.
- Three of the 29 deliberate errors were not noticed at first; three tests were sharpened.
- One layout run failed twice because the test's fixed clock and random seed produced the same answer id again. The cause was in the test, not in the page.

## Not tested

- Firefox, Safari, real phones and tablets, screen readers.
- Real learner data. All numbers in the pictures come from the synthetic learner.
- The adapter inside the running production pages. It was tested with the production history file only.
- A browser whose storage is really full. The limit was tested with a small one.
- Learning effect. No claim is made.

## Known limitations

1. Answer groups, specific diagnoses, categories and translations are drafts that need clinical review.
2. The advanced level covers 40 of 223 cases, often with one or two cases per diagnosis.
3. The dictionaries (255 KB compressed in Turkish, 522 KB in German) load with the first explanation.
4. Older Focus and Training answers name no chosen diagnosis, and none is guessed.
5. Image names, ids and the catalogue may hint at the diagnosis for someone who inspects the page.
6. Blindness depends on the learner's own statement or on an import.
7. The page must be rebuilt with `tools/build-catalogue.js` after production cases change; a test reports it.
8. The intervals are product defaults and not validated.
