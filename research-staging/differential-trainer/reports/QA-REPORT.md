# QA report

> DRAFT — CLINICIAN REVIEW REQUIRED

Version 0.2.1, 2026-12-26. Base: `origin/main` at `6f6fc48`. Linux, Node 22.

The work was done in two sessions. Session 1 stopped before its edits were saved. Session 2 restored them from the session record and completed the version. Session 2 had no local browser; it opened `tests/browser.html` in a hosted Chromium.

## Result

| Suite | Session | Passed | Failed | Not run |
|---|---|---|---|---|
| `data.test.js`, `adapter.test.js`, `review.test.js` | 2 | 55 | 0 | 0 |
| `tests/browser.html`, Chromium 159, commit 0f78232 | 2 | 14 | 0 | 0 |
| Repository tests, `node --test tests/*.test.js` | 2 | 713 | 0 | 4, need a local Chrome |
| `browser.test.js`, Chromium through Playwright | 1 | 44 | 0 | 0 |
| `webdriver.js`, Firefox 162 | 1 | 10 | 0 | 0 |
| `webdriver.js`, WebKitGTK 2.52 (related to Safari, not Safari) | 1 | 10 | 0 | 0 |
| Repository tests including Chrome | 1 | 717 | 0 | 0 |

Session 1 also ran 60 axe-core scans. They gave one finding, a skipped heading level on the review page. It is fixed and checked by `tests/browser.html`; the axe scans were not repeated.

The results of session 1 are taken from its record and belong to an earlier state. The module's code changed after its Chromium run (heading levels; licence gate in `adapter.js`, which the prototype does not call) and changed more after its Firefox and WebKit runs (loading of images, storage of review decisions). Files outside the module are the same in all runs.

These tests check technology and consistency. They do not check whether the medical content is correct.

After the product decisions of 2026-12-26 the three suites of session 2 were run again; the numbers above are from that run. New checks: held pairs never appear in modes A, B or D, 13 pairs carry the "not graded" note, no graded pair rests on a benign source label.

## Technical checks of v0.2.1

| Topic | Result | Session |
|---|---|---|
| Phone, tablet, desktop | 320 to 1280 px without horizontal scrolling, three languages, light and dark; widths were emulated | 2 |
| Memory | All 48 comparisons in one session; canvases 13.4 MB at most, JavaScript heap did not grow | 1 and 2 |
| Slow connection | No answer is accepted before both images are there | 1 and 2 |
| Unstable connection | A failed image is requested up to three times; without images no attempt is reported | 1 and 2 |
| Interrupted session | Reload starts clean | 1 and 2 |
| Stored records | Records of other modules stay untouched; a review decision survives reload | 1 and 2 |
| Second tab, damaged saved data | Decisions are kept, the unreadable copy is set aside | 1 |
| Zoom, enlarged view, focus return | Works | 1 and 2 |
| Keyboard alone | One whole exercise | 1 |
| Pixels belong to the named case | Compared; the host used in session 2 does not allow it | 1 |

## Errors found and fixed in v0.2.1

1. An answer could be sent while the images were still loading.
2. One failed request left an image missing for the whole exercise.
3. Two open review tabs could overwrite each other's decisions.
4. An unreadable saved copy of decisions was overwritten.
5. The review page skipped a heading level.
6. An accepted "cannot be determined" was not marked as such for the learning engine.

## Regression tests

| Topic | What is checked |
|---|---|
| Duplicate lesions | 300 planned sessions without a repeated lesion; five full sessions in the browser; linked cases such as `case-g26-01` and `case-b20261202-12` count as one |
| Repeated scoring | Review exercises do not count in the result; no event claims a blind attempt |
| Uncertainty | "Cannot tell" is never recorded as wrong; appropriate and cautious answers stay separate |
| Answer mapping | Question, side and recorded diagnosis agree in full sessions; image pixels compared with the named case |
| Randomisation | Side, diagnosis asked for and option position are balanced |
| Evidence | Every claim has a class, every literature sentence a reference that was read; labels, licence and verification equal the registry |
| Grading | No graded pair without recorded histopathology on the malignant side |
| Languages | Same structure, placeholders and literature numbers in EN, DE and TR; switch in the middle of an exercise |
| Leaks | Before the answer: no file name, case ID, link or per-side diagnosis in page or accessibility text, modes A, C, D and E, three languages |
| Missing images, broken references | Error message in the frame; references resolve |
| Approval | Changing text, image, source or verification makes an approval outdated; a script cannot approve; import and export |
| Learning events | All synthetic fixtures are accepted unchanged by the code of the learning engine branch |
| Isolation | No storage, cookie, cache, worker or external request in the trainer; no change outside the folder |
| Layout | 320, 375, 390, 430, 768, 1024, 1280 and 1920 px; dashboard at 320, 390 and 768 px |
| Access | One exercise by keyboard alone; contrast at least 4.5:1 in light and dark; touch targets at least 44 px high |

## Errors found and fixed in v0.2

1. The trainer kept every decoded picture until the end of the session. Pictures are now released after each exercise.
2. The dashboard was wider than the screen on phones.
3. The word "false" appeared under the progress bar.
4. "End session" broke into three lines on phones.
5. One diagnosis group (ink spot lentigo) differed from the learning engine.
6. Nine references were listed for a pair without carrying a statement. Removed.

## Not tested

- **Safari, and Firefox or WebKit with the final code.** `tests/browser.html` can be opened in any of them on a server and needs no tools.
- **Real phones and tablets.** Layouts were emulated. The two-finger zoom is implemented but was not tested.
- **Screen readers.** Roles, names and focus were checked in code only.
- **External links.** DOI and source links were not opened by the tests.
- **Medical correctness and natural wording.** Needs clinicians.

## Known limitations

- Diagnoses can be found in the browser's developer tools. The prototype is for self-study, not for examinations.
- Some source images are small (from 272 px wide) and look soft when enlarged.
- Letters, scales, ink and arrows in source images remain visible. A note explains them.
- Reloading the page forgets which lesions were already seen.
- The dashboard cannot verify the identity of the reviewer. It records the name that was entered.

## Screenshots

The pictures in `screenshots/` still show v0.2 and could not be renewed without a local browser. Version number and some texts differ.

File names: language, device, mode, step. `A-1-question` is before the answer, `A-3-answer` after it, `E-2-step` the second step of mode E. Mode C is shown in the dark theme. Image credits are visible in the answer screenshots. To limit the size of the repository, German and English have mobile answer screenshots for mode E only, and the full review page is included in Turkish. The private ZIP contains all 81 in high resolution.
