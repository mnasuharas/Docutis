# PR 195 reconciliation

Checked against main `5c4cb208b146519b6add8b0848817b20ac21dca7` and the original PR head `3a11502048cad060b37f0f1dcd62b126caf1cb94` (common base `9ce535b67e3ebc3dcb55e42ce89d394ef67bf87e`).

Rebased PR 195 adds **6 exact German translation keys** to `german-locale.js` relative to current `main` (of 674 exact keys added relative to original common base `9ce535b67e3ebc3dcb55e42ce89d394ef67bf87e`, 668 are already present in `main`, including commit `be51834` and whitespace-normalized wording updates, and **6** remain). The PR is therefore **not** redundant.

The 6 exact German keys added by rebased PR 195 are:

- `The backup file was created. Check your downloads or the share sheet.`
- `Copying was not allowed here. The text is in the box below: select it and copy it by hand.`
- `The backup text was copied.`
- `The file could not be read.`
- `Some data could not be saved in this browser.`
- `Educational draft · clinician review required` (the unpunctuated variant)

The remaining German date formatting (`de-DE`), whitespace-preserving translated UI fragments in `insitu-app.js` and dynamic exercise formatters (`DOCUTIS_GERMAN_EXERCISE_FORMAT`) are retained as well. Existing `main` translations, formatters and scroll/focus behaviour take precedence, rather than restoring superseded copy or stale cache stamps. Regression coverage in `tests/german-preview.test.js` checks the 6 remaining messages; the existing full language/UI suite remains in place.

Completed: rebased PR 195 onto current `main` (`5c4cb208b146519b6add8b0848817b20ac21dca7`), resolved overlapping changes in favour of `main`, retained the 6 German keys plus formatting/helper delta, and left the PR open for owner review. Current rebased head: `6b2dbf915ece7e3c7ca31daac88eedc4d566bc24` (previous rebase against `879ea96735d19651a7eabe69f9e8bb549c044fa0` was `0afbbb09a6e65166293cd015878614a0c6ed5917`, where an earlier owner-facing summary was recorded on PR 195). No merge or closure is performed. Clinical records, source evidence, image provenance and review status remain unchanged. The five numbered-task branches do not depend on merging PR 195.
