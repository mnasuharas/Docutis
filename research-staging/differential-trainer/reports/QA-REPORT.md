# QA report

> DRAFT — CLINICIAN REVIEW REQUIRED

Version 0.2, 2026-12-26. Base: `origin/main` at `6f6fc48`. Environment: Node 22, Chromium through Playwright, Linux.

## Result

| Suite | Passed | Failed |
|---|---|---|
| `tests/data.test.js`, `adapter.test.js`, `review.test.js` | 42 | 0 |
| `tests/browser.test.js` (Chromium) | 37 | 0 |
| Existing repository tests, `node --test tests/*.test.js` | 717 | 0 |

These tests check technology and consistency. They do not check whether the medical content is correct.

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

- **Firefox and Safari (WebKit).** Neither browser is installed in this environment. `--browser=firefox` and `--browser=webkit` are prepared.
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

File names: language, device, mode, step. `A-1-question` is before the answer, `A-3-answer` after it, `E-2-step` the second step of mode E. Mode C is shown in the dark theme. Image credits are visible in the answer screenshots. To limit the size of the repository, German and English have mobile answer screenshots for mode E only, and the full review page is included in Turkish. The private ZIP contains all 81 in high resolution.
