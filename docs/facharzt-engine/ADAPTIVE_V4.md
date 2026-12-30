# Adaptive practice v4

Selects questions for daily practice and suggests follow-up after exams. Educational heuristics only. It does not estimate ability, exam readiness or a chance of passing. The questions are unchanged AI drafts pending physician review.

## What it adds

| File | Task |
| --- | --- |
| `fach/adaptive/planner.mjs` | `adaptivePlan(all, limit, { history, now })` returns `{ questions, diagnostics }` |
| `fach/adaptive/transfer.mjs` | Unseen question on the same topic and competency, and what follows an error in a session |
| `fach/adaptive/signals.mjs` | High-certainty errors and low-certainty successes from completed exams |
| `fach/adaptive/analytics.mjs` | `analyse({ history, events, bank, now })`, descriptive figures with denominators |
| `fach/adaptive/config.mjs` | All shares, bonuses and limits |

All functions are pure. Nothing new is stored. The engine stays the only source for evidence, due dates and mastery. The timed exams, the short exam, the differential round and the review, topic and competency buttons keep their selection.

## Selection

Each question falls into one lane:

| Lane | Content | Share: normal / more due than fits / heavy backlog |
| --- | --- | --- |
| `remediation` | Due, with an open error or uncertainty | 25 / 50 / 70% |
| `retention` | Other due questions | 35 / 30 / 30% |
| `transfer` | Unseen objective question where the same competency has an open error or a low-certainty success | 15 / 5 / 0% |
| `exploration` | Other unseen questions | 25 / 15 / 0%, or 15% while a topic has never been met |

Free places pass on in this order, then to questions past half their interval, questions ahead of schedule, and last to questions answered within 24 hours. Heavy means more than three sessions of due work, the limit of the existing planner. One new question every three days then remains.

- Order within a lane is the engine's score plus a few bonuses. Every third place in `remediation` and every second in `retention` goes to the question that has waited longest.
- One topic fills at most a fifth of a session (at least two questions). Neighbours change topic, and a competency appears once while other material is left.
- `weak_competency` needs three unaided answers and repeated errors. A single error is only `unresolved_error`.
- Certainty changes the order only. It cannot move a question to another lane except by offering an unseen related one.
- There is no random element. Equal entries keep curriculum order.

`reasons`: `confident_error`, `repeated_error`, `unresolved_error`, `uncertain`, `due`, `overdue`, `weak_competency`, `fragile_correct`, `transfer`, `after_confident_error`, `after_unresolved_error`, `after_fragile_correct`, `unseen_topic`, `unseen_question`, `retention_check`, `ahead_of_schedule`, `same_day_rehearsal`. `basis` gives the evidence behind the choice. `diagnostics` compares targets with the result and names shortages.

## After an error

1. An unseen objective question on the same topic and competency, at the end of the session.
2. Without one, the same question returns once, with at least two others in between.
3. Otherwise nothing is added. The scheduler asks again after 24 hours in every case.

In daily practice step 1 pauses while more reviews are due than the session holds. Practice shows the topic, so differential questions are never offered as transfer. The bank records only topic and competency, and each pair has exactly two objective questions. There is thus at most one alternative, and "same competency" does not promise different reasoning.

## Exam coach

New: repeated errors across questions and earlier exams, "time ran out" apart from skipped questions, a note that a single error is no pattern, and an explicit message when no unseen question is left.

## Analytics

`accuracyByConfidence`, `confidentErrors`, `recurrentErrors`, `firstVersusRepeat`, `delayedRetention`, `examTrends`, `timePressure`, `coverage`, `limitations`. Rates have `n`, `of`, `share` and `limited` (fewer than ten answers). Unanswered and "unsure" are never counted as wrong. Revised or removed questions are left out and counted. The coach uses `timePressure`. The other figures have no display yet.

## Measured trade-offs

Full table: [ADAPTIVE_BENCHMARK.md](ADAPTIVE_BENCHMARK.md). Shares were tuned with the seed `tune` and reported with another seed.

Gained, in 1,000 simulated learners:

- Confident exam errors come back within a week in 97% instead of 86% of cases.
- After an error with an unseen alternative, that alternative appears within a week in 27% instead of 15% of cases (67% instead of 21% for strong learners).
- The same question never follows itself. Slightly more questions are seen by day 180 (321 instead of 310), with equal topic coverage.

Lost:

- More reviews are overdue: 44 instead of 38 at day 180, 25 instead of 12 at day 30. The longest delay averages 23 instead of 13 days. More unseen questions create more later work.
- Struggling learners see a missed question again within a week in 74% instead of 83% of cases, with 132 instead of 111 overdue questions.
- Competency coverage is slightly lower: 114 instead of 122 at day 30, 181 instead of 185 at day 180.

Follow-ups without a limit made this much worse (struggling learners fell to 14%), hence the pause and the heavy-backlog shares. Using the existing planner under a heavy backlog was tried on the tuning seed. It shortened the longest delay but gave up the gain for confident errors and did not reduce the overdue count, so it was not adopted.

## Limits

- Certainty is asked only in timed exams, and history keeps the last 50. Daily practice gives no certainty signal.
- The progress export does not contain exam history, so certainty signals do not move to another device.
- The simulated answers are invented. Whether learners benefit is unknown.

## Commands

```
node --test tests/facharzt-adaptive-*.test.js
node scripts/facharzt-adaptive-benchmark.mjs --learners=80
node scripts/facharzt-adaptive-benchmark.mjs --write
```
