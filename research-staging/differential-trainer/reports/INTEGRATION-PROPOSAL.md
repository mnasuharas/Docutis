# Integration proposal

> DRAFT — CLINICIAN REVIEW REQUIRED

Written against `origin/main` at `6f6fc48` (Academy phase 2.2.1). Nothing described here has been done.

## Recommendation

Keep one comparison module. Extend the deployed contrastive module (`contrastive-app.js`, section `#contrastiveModule`) with the exercises of this trainer. Do not add a second page or menu entry. Start only after clinical approval of the pairs that go in.

## What each module does well

| Function | Contrastive module (deployed) | Trainer v0.2 | Keep |
|---|---|---|---|
| Open comparison, no question asked | Yes, 5 pairs | No, answer first | Contrastive, as "Browse" |
| Exercises with an answer | No, links to Focus | Modes A to E | Trainer, as "Practise" |
| Clinical and dermoscopic view of one case | Yes, switch | One modality per pair | Contrastive |
| Images | `image-viewer.js` | Own canvas viewer | `image-viewer.js`, with the two additions below |
| Case text | From the case loaders | Generated copy `data/cases.js` | Case loaders; the copy is dropped |
| Pair text | Inside the script | Separate files per language | Separate files, loaded on demand |
| Links to Atlas and Focus | Yes | No | Contrastive |
| Deep link `?compare=…` | Yes | No | Contrastive |
| Learning history | `DOCUTIS_HISTORY.observe(…, "contrast")` | Events through `adapter.js` | See "Learning history" |
| Duplicate lesions | Not handled | Per session and across modes | Trainer rule, production mapping |

`image-viewer.js` needs two additions for exercises: an option that keeps the file name out of the page before the answer, and an optional zoom shared by two viewers. File names of some cases contain the diagnosis.

## Overlapping pairs

| Contrastive pair | Trainer pair | Proposal |
|---|---|---|
| `melanoma-vs-nevus` (`case-g25-01`, `case-g25-02`) | ddx-001 | One record. Keep the old id for links. |
| `melanoma-vs-sk` (`case-s20261204-01`, `case-s20261204-02`) | ddx-005 | One record. The trainer rates it as uncertain, the module lists differences. A clinician decides. |
| `lm-vs-pak` (`case-g25-05`, `case-g30-01`) | ddx-008 | One record. |
| `pigmented-bcc-vs-melanoma` (`case-p20261225-02`, `case-b20261203-09`) | ddx-044 | One record. |
| `sk-vs-ak` (`case-b20261203-20`, `case-b20261203-18`) | none | Keep the pair in "Browse". Exercise text would have to be written. |

After merging there are 49 comparisons, not 53. Contrast Lab, pink lesions and in situ exercises stay as they are; they train other skills.

## Data

- **Case IDs** are unchanged everywhere. A pair refers to cases by ID and never repeats their diagnosis, observations, licence or verification.
- **Pair IDs** `ddx-001` to `ddx-048` stay stable. A field `legacyId` carries the four old ids.
- 36 of the 48 pairs refer to a stored comparison through `sourcePair`. The stored records stay as they are.
- **Translations.** The texts stay in one file per language and load when the module opens. Shared words such as "Dermoscopy" come from the Academy dictionary. The global dictionaries are not enlarged.
- **Load budget.** Nothing is added to the first load. The module loads its scripts through the existing `contrastiveScripts` template.

## Navigation

Academy keeps the entry "Contrastive Learning" under "Difficult distinctions". The module opens with two choices, Browse and Practise. `?compare=<id>` continues to open Browse. From an answered exercise, links lead to Atlas and Focus through `academy-continuity.js`; before the answer they would give the diagnosis away.

## Learning history

- No migration is needed. Existing entries in `docutis-learning-v2` keep their meaning.
- Production code marks both lesions as seen when an answer is shown. This matters for Focus and Blickdiagnosen, where the same case must not count as a new blind attempt afterwards.
- The learning engine prototype (branch `research/personal-learning-engine-v01`) already accepts the events of `adapter.js`. A test checks this against its own code. Only one of the two may write to production storage; that should be the engine.
- A comparison is always reported as "not blind", because the question names a diagnosis. It never counts as independent recognition.
- The trainer has no repetition schedule of its own.

## Duplicate lesions

`data/lesions.js` repeats the verified links of the learning engine for this prototype, and a test compares both. The production mapping belongs to the workstream that corrects the lesion history. No finished mapping was found on `origin/main`. Once it exists, `lesionOf` reads it and the copy is deleted.

## Clinical review

`review.html` follows the production policy: SHA-256 over canonical JSON, append-only history, human declaration, one clinician. Its decisions refer to comparisons, not to cases, so they are kept separate from the production case review. For publication, an approved decision would be turned into a public record with verdict, date and content version, without notes.

## Order of work

| Step | Change | Depends on |
|---|---|---|
| 1 | Clinical approval of a first group of pairs, for example the 30 graded separable ones | Reviewer |
| 2 | Pair data and texts moved to production files; cases read from the loaders | 1 |
| 3 | `image-viewer.js`: hidden file name and shared zoom | Owner of the viewer |
| 4 | Practise view inside `contrastive-app.js`; four pairs merged | 2, 3 |
| 5 | Lesion mapping and history connected | Lesion history and learning engine workstreams |
| 6 | Module tests moved to `tests/`, service worker file list and version raised | 4 |

Each step can be released and reversed on its own.

## Risks

| Risk | Mitigation |
|---|---|
| Learners remember images | No repetition within a session; review is marked |
| One pair is taken as a rule | Limits and remaining uncertainty for every pair |
| The folder becomes public by merging it to `main` | GitHub Pages would serve it. Keep it on the research branch, or merge only approved parts. |
| Case records change after approval | The content version changes and the approval shows as outdated |
| Diagnoses are readable in developer tools | Fine for self-study, not for examinations |
