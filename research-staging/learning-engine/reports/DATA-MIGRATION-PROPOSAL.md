# Data migration proposal

Nothing here has been run on real data. The prototype never opens production storage; it reads only text that the learner pastes or a file they choose.

## Principles

1. Copy, never move. The old keys stay as they are.
2. Do not invent. A missing date, choice or confidence stays missing.
3. Show a preview first and make a backup before any change.
4. Running it twice gives the same result.

## Mapping

| From | To | What cannot be recovered |
| --- | --- | --- |
| `docutis-learning-v2` events | Events with `origin: "learning-v2"` | Chosen diagnosis for Focus and Training. Focus kept a list position, which is stored as such |
| `prior`, and `seen` without a matching answer event | `prior` | When and where |
| Blickdiagnosen `finalPick` | `pick`, through the group of the chosen case | Nothing, if the case still exists |
| `docutis-weak-spot-v1`, `docutis-blick-v1`, Atlas reveals | `prior` only | Dates, outcomes, confidence |
| Saved cases | Bookmarks | Date of saving |
| In Situ backup | Not imported; the page explains why | It holds no Academy answers |

An imported attempt stays blind only when the old record says so and lists no reason against it. An import can remove a blind flag later, for example when it shows an earlier reveal. It never changes an outcome.

A test compares the import with events written by the real `learning-history.js`.

## Suggested production steps

1. **Record more from now on.** Add the chosen diagnosis to Focus and Training events. This is useful at once and changes no old record.
2. **Read-only start.** Ship the dashboard so that it reads `docutis-learning-v2` and writes nothing new.
3. **One store.** Add the new fields to the learning history as version 3, or add a second key next to it. Recommendation: version 3, so there is one history.
4. **Conversion.** On first opening, convert in memory, check that counts match, write the new key, and keep the version 2 key.
5. **Way back.** Older code ignores the new key. Remove version 2 only in a later release, after an announcement.

## Failure cases already handled

| Case | Behaviour |
| --- | --- |
| Damaged store | Original text kept under `.corrupt`, message shown, no overwrite |
| Some damaged records | Readable ones are kept, the number of dropped ones is shown |
| Newer version | Left untouched, page is read-only |
| Storage or own limit full | Last saved state stays, message shown, no blind answers |
| Storage blocked | Works in memory and says so |
| Two tabs | Answers are joined; a reset wins over older data |
| Same event with different content | Reported; the learner chooses which to keep |
| Dates in the future | Skipped; the case counts as seen before |
| Demo and real data | Separate keys. Refused on loading, saving, joining and replacing, in both directions |
| Answers with a group that was split or merged | Stored answer unchanged, read through `taxonomy.current` |

## Backup file

`docutis-learning-backup`, version 1: creation time, counts, a check value and the packed learning data. The order on restoring is: check value and counts, then a preview, then the learner's choice to join or replace, then a safety copy, then writing and reading back. A damaged, shortened or newer file is refused as a whole. If the written text differs from what was read back, the previous state returns. v0.1 exports are still accepted. The check value finds accidents and is no protection against deliberate changes.

## Growth

| Level | What happens |
| --- | --- |
| Below 80 % | Size and remaining room are shown under Settings |
| From 80 % | Notice, and an offer to back up and start a new log |
| Limit | The saved log stays as it is. New answers stay in the open window and are not blind; the page says so and offers the download |

Nothing is deleted automatically. A new log starts only after two confirmations; the old one goes into the file and into the safety copy, and every known case stays marked as met.

**Production has the same problem.** `docutis-learning-v2` has no limit and no compact form. When it no longer fits, `learning-history.js` stops saving for that visit. This was read in the code, not reproduced with a full browser.

## Two copies of one lesion in old records

Production keeps both blind marks that were set before the lesion fix (draft pull request 314). On import, only the first answer to a lesion counts as a blind first answer; the second one loses the flag in the imported copy and gets the reason `repeat_linked`. The production records are not changed. `data/lesion-links.js` holds the same two links in the same form as `lesion-identity.js`, and the page uses `DOCUTIS_LESIONS.LINKS` when that file is present.
