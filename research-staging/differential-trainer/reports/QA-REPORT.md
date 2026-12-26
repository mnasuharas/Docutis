# QA report

> DRAFT — CLINICIAN REVIEW REQUIRED

Date: 2026-12-26. Base: `origin/main` at `d562b25`. Environment: Node 22, Chromium through Playwright, Linux.

## Result

| Suite | Passed | Failed |
|---|---|---|
| `tests/data.test.js` (data, logic, isolation) | 18 | 0 |
| `tests/browser.test.js` (Chromium) | 17 | 0 |
| Existing repository tests, `node --test tests/*.test.js` | 685 | 0 |

These tests check technology and consistency. They do not check whether the medical content is correct.

## Requested checks

| Check | How |
|---|---|
| Unique IDs | Data test |
| Valid case references | Compared with the production registry |
| Image existence | Files opened and JPEG dimensions compared with the record |
| Diagnosis label consistency | Source label identical to the registry; displayed names checked in three languages |
| Language completeness | Same keys, list lengths and placeholders; literature numbers identical in EN, DE and TR |
| Attribution preserved | Data compared field by field; display checked for all 20 pairs |
| Verification level preserved | Compared with the registry; cases without histopathology cannot be upgraded |
| Randomisation | 8,000 draws: side, diagnosis asked for and option position are balanced |
| Correct answer after randomisation | All pairs and modes in the logic; 52 answers in the browser; image pixels compared with the named case |
| No early disclosure | Page content of modes A, C and D in three languages: no file names, case IDs, links or per-side diagnosis names |
| No production storage | Storage and database calls monitored; cookies, caches and service workers empty |
| Navigation | All modes from start to summary, repeat, end session, new session |
| No changes outside the folder | Git comparison with `origin/main` |
| Desktop and mobile | 1280 px, 390 px and 320 px; no horizontal overflow; targets at least 44 px high |
| Keyboard | One full exercise without a mouse; zoom, pan and reset by key |
| Contrast | At least 4.5:1 on solid backgrounds |

## Errors found and fixed

1. The feedback showed "[object HTMLElement]" instead of the recorded diagnoses. Found by the mapping test.
2. Images went blank briefly after an answer. Loaded images are now reused.
3. "Not matched despite high confidence" also counted answers that agreed with the label. Corrected.
4. The case name appeared twice in the enlarged view. Removed.

## Not tested

- **Safari and Firefox.** Only Chromium was available.
- **Real phones and tablets.** Mobile layouts were emulated. The two-finger zoom is implemented but was not tested.
- **Screen readers.** Roles, names and focus were checked in code, not with NVDA, JAWS or VoiceOver.
- **Medical correctness and translation quality.** Needs clinicians.
- **External links.** DOI and source links were not opened during the tests.

## Known limitations

- Diagnoses can be found in the browser's developer tools. The prototype is for self-study, not for examinations.
- In mode B the question names both diagnoses, without assigning them to a side.
- Some source images are small (from 272 px wide) and look soft when enlarged.
- Letters, scales and arrows printed in source images remain visible. A note explains letters and arrows.

## Screenshots

| File | Content |
|---|---|
| `01-start-desktop.jpg` | Start page |
| `02-mode-a-question.jpg` | Mode A before the answer |
| `03-mode-b-question.jpg`, `04-mode-b-feedback.jpg` | Mode B before and after the answer |
| `05-mode-d-overcall.jpg` | Mode D, more certainty than the images allow |
| `06-enlarged.jpg` | Enlarged view with zoom |
| `07-summary.jpg` | Session summary |
| `08-mobile-start-tr.jpg` to `10-mobile-feedback-tr.jpg` | Mobile, Turkish |
| `11-mode-c-comparison-de.jpg` | Guided comparison, German |
