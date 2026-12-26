# QA report

Date: 26 December 2026. Branch point: `b7ef312`.

## Results

| Check | Result |
| --- | --- |
| Prototype unit tests (Node 22) | 72 of 72 passed |
| Prototype browser checks (Chromium 159) | 16 of 16 passed |
| Same browser checks on a page damaged on purpose | 11 of 16 passed, so the damage was found |
| 14 deliberate errors placed in the rules | All 14 found by the unit tests |
| Repository suite before the work | 717 tests: 713 passed, 3 failed, 1 skipped |
| Repository suite on this branch | 717 tests: 713 passed, 3 failed, 1 skipped |

**The three failures are not caused by this work.** They stop with "Chromium/Chrome is required", because the working machine has no local browser: `de-ui-chrome`, `en-tr-german-ui` and `phase21-integration`. They therefore have **not** been confirmed here. The prototype's own browser checks ran in a separate remote browser that loaded the pushed branch through raw.githack.com.

## Covered

**Scheduling:** first intervals, growth, hard, uncertain, relapse, same-day, early and overdue reviews, repeated errors, own intervals, limits, leap and month boundaries, 23 and 25 hour days, midnight in local time, clock moved back, repeatable random order.

**Blind rules:** every reason, unknown history, linked lesions in both directions, targeted sessions, imports.

**Storage:** export and import, double import, conflicts, damaged, partly damaged, newer, full and blocked storage, two tabs, reset and restore, interrupted session, crash between saves. The conversion is compared with the output of the real `learning-history.js`.

**Analytics:** small samples, periods, separate classes, pairs, missing confidence.

**Interface in the browser:** complete review, resume after reload, all five screens, filters, settings, import and reset, three languages, no horizontal scrolling and at least 44 px targets at 320, 360, 390, 768, 1024, 1440 and 1920 px, names and labels, heading order, contrast in light and dark, keyboard reachability, other storage keys unchanged.

**Isolation:** no network calls, cookies, telemetry or service worker in the code; production keys appear only in the import adapter; no filters on clinical images; no file outside the directory differs from the branch point.

## Found and fixed during testing

- The button that ends a session filled the whole row on wide screens.
- A change in a second tab could close an open session.
- Errors in first answers that were not blind were missing from the mistake list.
- The case counter grew by one after an error in a short session, although no repeat followed.
- The first version of the "damaged page" test failed for a wrong reason and was replaced.

## Not tested

- **Firefox and Safari.** Not available here. Open `tests/browser.html` in each; it needs no setup.
- Real phones and tablets. Phone pictures show the page at a width of 390 px in Chromium.
- Screen readers. Names, roles and focus order are checked by code only.
- Real learner data. All numbers in the pictures come from the synthetic learner.
- Learning effect. No claim is made.

## Known limitations

1. Image names and ids may hint at the diagnosis for someone who inspects the page.
2. All case chunks load at the start.
3. Older Focus and Training answers have no chosen diagnosis, so no confusion pair can be shown for them.
4. Blindness depends on the learner's own statement or on an import.
5. Storage grows by about 1 KB per answer; compaction is only proposed.
6. Marking an answer as hard is not joined between two open tabs.
7. Answer groups, categories and translations are drafts that need clinical review.
8. The intervals are product defaults and not validated.
