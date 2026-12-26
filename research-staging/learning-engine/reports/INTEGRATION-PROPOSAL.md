# Integration proposal

A proposal only. No production file was changed, and no pull request was opened.

## Suggested order

| Step | Content | Risk |
| --- | --- | --- |
| 1 | Store the chosen diagnosis in Focus and Training events, prepared in `src/adapter.js` | Low, additive |
| 2 | Link the two duplicate lesion pairs. Prepared separately as draft pull request 314 | Low |
| 3 | New page "Lernen" (Today, Mistakes, Progress, Confidence), reading the learning history | Medium |
| 4 | Convert to one history, version 3 | Higher, see the migration proposal |
| 5 | Let Focus take its order from the due list | Medium, changes daily behaviour |
| 6 | Connect the differential trainer and later modules | Low, when their events exist |

Steps 1 and 2 are useful even without the rest.

## Files that would change

| File | Change |
| --- | --- |
| `learning-history.js` | Lesion links, optional `pick`, later version 3 |
| `focus-app.js`, `studio.js` | Pass the chosen diagnosis |
| `academy.js`, `index.html` | One menu entry; optional "due today" line on the home page |
| `sw.js` and version stamps | New page and scripts |
| `insitu-study.js` | Extend the existing backup with the Academy keys |
| `datenschutz.html` | Name the new local store |

New files: the modules from `src/`, renamed to the production style, and the texts moved into the production locale files.

## Contracts

**Case data (read).** Id, diagnosis label, differential options, image paths with modality, level, documented patterns, texts, sources. The adapter in `src/registry.js` is the only place that knows the production format.

**Events (write).** Any module can take part by writing the event in [LEARNING-EVENT-SCHEMA.md](LEARNING-EVENT-SCHEMA.md). The differential trainer on its own branch stores nothing at present. It would need an `attempt` event with `source: "differential"`, the chosen group, and a `reveal` event after feedback.

**Event adapter.** `adapter.connect(DOCUTIS_HISTORY, onEvent, extra)` wraps the learning history. The history writes exactly what it writes today; the adapter passes a copy on. A fault in the learning engine never reaches the module. Nothing calls it yet.

| Module | What it must pass on | Change in production |
| --- | --- | --- |
| Focus | `label` of the chosen option, known in the submit handler as `picked.label` | One field |
| Training | `label` of the working diagnosis, `rec.workingDiagnosis` | One field |
| Blickdiagnosen | Nothing more, it already names the chosen case | None |

Event ids equal those of `learning-history.js`. A later import finds the same answer, keeps the record that names the choice, and takes the more careful blind statement of the two. A label outside the known groups, or a vague one, creates no pick.

**In Situ.** Keep its own card boxes for now. Show both due counts next to each other and join them only after a decision about the content.

## Module by module

| Module | Gives | Takes | Change needed |
| --- | --- | --- | --- |
| Focus | Answers with confidence | Order of due cases, later | Store the chosen diagnosis |
| Training | Answers | Nothing | Store the chosen diagnosis |
| Blickdiagnosen | Answers, chosen case, confidence | Nothing | None. Its error list should not mix in "not enough information" |
| Atlas, case library, contrast pages | Reveals and image views | Nothing | None, they already report to the learning history |
| `weak-spot.js` | Totals | Nothing | Keep during the change; later calculate the same view from events and retire the store |
| Differential trainer | Nothing yet | Nothing | Events as described above |
| Progress backup | In Situ only | Academy keys | Extend it |

**One source of truth.** The learning history stays the only place for answers. Schedules, weak spots and percentages are calculated from it. While old and new stores exist side by side, only the history is written; the others are read.

**No double counting.** Every event id contains source, case, kind and a token, so a repeated write or import is stored once. Linked lesions share one card.

## Compatibility and way back

- New fields are optional, so today's code can still read the history.
- A version 3 store gets its own key. The version 2 key stays untouched for at least one release.
- To go back, remove the menu entry and the page. No old record has been changed, so nothing needs to be restored. Answers given only in the new store would be missing in the old view.

## Performance

- Current limits in the repository tests for the home page: 300 KB compressed, 30 scripts, 10 style sheets. The new page should stay off the home page and be measured against the same limits.
- Own code is about 90 KB compressed, texts in three languages included. Load only the active language in production.
- No case chunk loads at the start any more, see [PERFORMANCE.md](PERFORMANCE.md). The small catalogue would become one more generated file in the production build.
- Keep the engine off the home page; a due count needs only `calendar`, `scheduler` and the history.
- Recalculating the whole schedule of the synthetic learner (484 answers) took about 1 ms in Node.

## Offline

The prototype has no service worker of its own. In production the page and its scripts belong into the existing `sw.js`; progress already works without a connection.

## Decisions for the project owner

1. Do the start intervals (1, 1, 3, 7, then 14, 30, 60, 90) feel right in daily use?
2. Should ten new cases per day be the default?
3. Is "Lernen" a page of its own or part of the Studio?
4. Should Focus follow the due list or stay a free mode?

## Needs clinical review first

- The 64 answer groups in `data/taxonomy.js` and the 18 specific diagnoses in `data/diagnosis-levels.js`, through the [review matrix](../review/clinician-review-matrix.en.md). They decide when a specific diagnosis counts as the same answer, for example acral melanoma in situ and melanoma. They are marked as a draft.
- The nine disease categories.
- German and Turkish wording, above all the added Turkish labels in `data/label-supplement.js`.

## Ready to integrate when

- The groups are approved, and Firefox, Safari and one real phone have been checked.
- The conversion was tried on a copy of a real history with the owner's consent.
- The complete repository test suite, including the browser tests, runs green with the change.
