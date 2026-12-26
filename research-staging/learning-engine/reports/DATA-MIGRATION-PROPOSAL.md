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
| `docutis-learning-v2` events | Events with `origin: "learning-v2"` | Chosen diagnosis for Focus and Training |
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
| Storage full | Last saved state stays, message shown, no blind answers |
| Storage blocked | Works in memory and says so |
| Two tabs | Answers are joined; a reset wins over older data |
| Same event with different content | Reported; the learner chooses which to keep |
| Dates in the future | Skipped; the case counts as seen before |
| Demo and real data | Never mixed |

## Compaction

About 1 KB per answer means that roughly 4,000 to 5,000 answers may fill a typical 5 MB limit. Before that, `image`, `hint` and `impression` events of a revealed case can be merged into its answer, because the answer already holds the first impression and the reasons. This is a proposal and is not implemented.
