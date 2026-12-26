# Integration proposal

> DRAFT — CLINICIAN REVIEW REQUIRED

Written against `origin/main` at `6f6fc48` (Academy phase 2.2.1) and compared again with `b077a27`; the changes between them do not affect this module. Nothing described here has been done.

## Recommendation

Keep one comparison module. Extend the deployed contrastive module (`contrastive-app.js`, section `#contrastiveModule`) with the exercises of this trainer. Do not add a second page or menu entry. Start only after clinical approval of the pairs that go in.

## What each module does well

| Function | Contrastive module (deployed) | Trainer v0.2.1 | Keep |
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
| `melanoma-vs-sk` (`case-s20261204-01`, `case-s20261204-02`) | ddx-005 | One record. The trainer rates it as uncertain and does not grade it, the module lists differences. A clinician decides; both must then show the same verdict. |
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
- The learning engine prototype (branch `research/personal-learning-engine-v01`) already accepts the events of `adapter.js`. A test checks this against its own code (commit 89ca9b2, version 3). Only one of the two may write to production storage; that should be the engine.
- A comparison is always reported as "not blind", because the question names a diagnosis. It never counts as independent recognition.
- The trainer has no repetition schedule of its own.
- Details and open steps: `PERSONAL-LEARNING-INTEGRATION.md`.

## Duplicate lesions

`data/lesions.js` repeats the verified links of the learning engine for this prototype, and a test compares both. The production mapping exists on the branch `fix/duplicate-lesion-blind-integrity` (`lesion-identity.js`, global `DOCUTIS_LESIONS`) with the same two links, but not yet on `main`. After its merge `lesionOf` becomes `DOCUTIS_LESIONS.idOf` and the copy is deleted.

## Image rights

Three independent safeguards decide whether an image may be shown. This module approves nothing and never decides on commercial use.

| Source | Branch, not yet on `main` | Used for |
|---|---|---|
| `image-registry.json` | `fix/commercial-image-compliance-v2-3-registry` | Is the file registered and unchanged, and is the intended use listed in `permittedUses`? |
| `image-quarantine.js` | `fix/commercial-image-compliance-v2-5-quarantine` | Is the image on hold? |
| `image.sha256` in `data/cases.js` | this module | Compared with the registry |

`DDX_ADAPTER.availablePairs(pairs, cases, { records, hidden, use })` is prepared and tested; the prototype does not call it. Proposal:

1. The gate runs before session planning. Session length, filters and counts then use only the pairs that remain.
2. One blocked image withdraws every comparison that contains it. No other image is put in its place.
3. Anything unknown counts as blocked: no registry, no record, changed file, use not listed.
4. The registry has 728 records and is too large for the browser. A build step should write a short list of the allowed module images, or the gate runs in CI and the result is published with the module.
5. The image viewer of the trainer draws on a canvas from an `Image` object. The placeholder of `image-quarantine.js` would therefore appear inside an exercise if the gate were skipped. The gate must run first; the placeholder is only the second line of defence.
6. The learner sees no reason, only fewer exercises. Withdrawn pairs are listed for the owner.

All 85 images were found in the registry with an equal hash, and none is on hold. See `ASSET-CASE-IDS.md`.

Compared on 2026-12-26 with the hold list and the five images added to it that day: no comparison uses a held image. Two comparisons use the dermoscopy of a case whose clinical photograph is on hold (`case-g25-06` in ddx-007, `case-g30-01` in ddx-008). Whether a hold applies to the whole case is for the owner of the list to say; at the integration the gate would need the case ID for that.

The licence version of DCA-0256 and DCA-0350 is not stated at the source. If the owner withdraws them, ddx-011 (DCA-0256), ddx-018 and ddx-036 (DCA-0350) go: 45 comparisons and 33 graded ones remain.

## Clinical review

`review.html` follows the production policy: SHA-256 over canonical JSON, append-only history, human declaration, one clinician. Its decisions refer to comparisons, not to cases, so they are kept separate from the production case review. For publication, an approved decision would be turned into a public record with verdict, date and content version, without notes.

## Order of work

| Step | Change | Depends on |
|---|---|---|
| 0 | Branches for registry, quarantine and lesion mapping merged | Their owners |
| 1 | Clinical approval of a first group of pairs, for example the 22 graded separable ones; the questions in `CLINICAL-DECISIONS.md` before any held pair is graded | Reviewer |
| 2 | Pair data and texts moved to production files; cases read from the loaders | 1 |
| 3 | `image-viewer.js`: hidden file name and shared zoom | Owner of the viewer |
| 4 | Practise view inside `contrastive-app.js`; four pairs merged | 2, 3 |
| 5 | Lesion mapping, history and image gate connected | Step 0; lesion history and learning engine workstreams |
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
