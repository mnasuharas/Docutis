# Interface integration

## Works without changes

All calls in `fach/app.mjs`, `fach/explore.mjs` and `fach/session.mjs` keep working, both at `cf8097e` and in PR #349 at `fc8082b`. Existing fields keep their names and types. Visible differences:

- A right answer within 24 hours of an error no longer clears it. The topic stays in review and in "practise gaps" until a delayed success.
- During those 24 hours a row can have `gap: true` with `result: 'right'`, because the last answer really was right. A label built from `result` then reads "Correct". `reasons` gives a better label.
- Mixed sessions now contain new topics while reviews are waiting.

## Suggested additions

None is required.

| Need | Use |
| --- | --- |
| Explain why a competency cannot become secure | `masteryBlockReason === 'too_few_objective_items'`, for example "Not enough questions yet" |
| Show secure knowledge that is due | `evidenceLevel` is `secure` or `long_term` while `state` is `review` |
| Show that new questions arrived, not that knowledge fell | `practisedEvidenceLevel` is `secure`, block reason `unpractised_items` |
| Say why a question was chosen | `plan(...)[i].reasons[0]` |
| Name the next step | `recommendedNextAction` |
| Offer an unaided check of a differential diagnosis | `recommendedNextAction === 'independent_check'`, then start the short exam |
| Separate reported from proven recall | `reportedRetentionLevel` and `retentionLevel` |
| Mention attempts at an older version of a question | Pass `[...db.data.events, ...db.archive]` to `overview` and read `previousRevisionAttempts` |
| Overall statistics | `summarise(all)` |
| A custom session mix | `plan(all, n, filter, { mix: { review: 1, new: 0, consolidation: 0 } })`. The mix sets targets. Use the filter to exclude questions |

New labels need German, Turkish and English text in `fach/ui.mjs`.

## Differential-diagnosis questions

`fach/app.mjs` records a hint for every `dd` question outside the short exam, because the topic name can give away the diagnosis. Such a question can become independent evidence only through the exam. At this revision, 34 of the 97 objective questions are `dd`, and they are the only objective questions in 20 topics. Those topics gain no independent evidence outside the exam. A session mode that hides the topic name would remove this limit. That is an interface decision.

## Documentation outside this change

`fach/README.md` describes the original engine and was left alone. After merging, its evidence model needs these updates:

- Item 2: a right answer within 24 hours of seeing the answer earns nothing new.
- Item 4: intervals continue to 90 days, and self-ratings use 7, 14 and 30.
- Item 5: the planner works as described in SCHEDULER.md.
- Persistence: attempts at revised or removed questions are archived, not dropped.
