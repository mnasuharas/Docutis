# Integration proposal

> DRAFT — CLINICIAN REVIEW REQUIRED

This document describes how the trainer could later become part of Docutis Academy. Nothing described here has been done.

## Recommendation

Do not integrate yet. First complete the clinician review, then add the trainer as its own page with a link from Academy. Do not merge its code into `academy.js`.

## Before any merge

1. **Clinical review** of all pairs. Pairs that fail are removed, not softened.
2. **Language review** of the German and Turkish texts by a clinician who works in that language.
3. **Decision on source-label pairs** (ddx-011, ddx-013, ddx-016, ddx-017): keep, move to unscored mode, or remove.
4. **Publication path.** GitHub Pages serves the repository root. If this folder is merged to `main`, the prototype can be opened by URL even without a link. It carries `noindex`, but it is not private. Keep it on the research branch until it is approved.

## Proposed steps

| Step | Change | Files affected later |
|---|---|---|
| 1 | Move the module to its own root page, for example `differential-trainer.html` | New files only; `ASSET_ROOT` in `app.js` and the asset paths in `index.html` and `styles.css` change |
| 2 | Load case data from the production loader instead of `data/cases.js` | `app.js` of the module |
| 3 | Add the menu entry and the Academy card | Navigation and Academy files, owned by the Academy workstream |
| 4 | Add the module to the service worker's file list and raise its version | Service worker |
| 5 | Move the tests to `tests/` | New files only |
| 6 | Optional: store progress | See below |

## Interfaces

- **Cases.** `scripts/build-cases.js` copies provenance and verification fields from the registry. `--check` fails when the registry changes. If the production loader is used, this copy is no longer needed.
- **Existing comparisons.** 16 of the 20 pairs refer to a stored comparison in `sourcePair`. The stored comparisons can stay as they are.
- **Languages.** The module has its own dictionary (`DDX_I18N`). It can read the language chosen in Docutis through one start parameter. A merge into the global dictionaries is not recommended.
- **Styles.** All rules are scoped to `.ddx`. The colours repeat the Academy values and could later refer to its variables.
- **Review status.** `reviewStatus` and `clinicalReview` follow the registry's field names. Publication should be blocked while `clinicalReview` is `null`.

## Progress storage

The prototype stores nothing. If progress is wanted later, use a separate key with its own version, for example `docutis-ddx-v1`, and never write into the existing Academy history. Check the privacy text first.

## Hiding the answer

Images are drawn on a canvas, so file names do not appear in the page. They remain visible in the browser's developer tools, and the data files are readable. This is fine for self-study. It is not suitable for examinations.

## Risks

| Risk | Mitigation |
|---|---|
| Learners remember images instead of findings | More pairs per group; the reserve list is the first source |
| One pair is taken as a rule | Limits and residual uncertainty are shown for every pair |
| Conflict with parallel Academy work | Own page, own files, link added last |
| Registry records change | Run `build-cases.js --check` in the test suite |
