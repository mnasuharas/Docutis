# Adaptive practice v4.1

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

## Selection (v4.1)

Each question falls into one lane:

| Lane | Content |
| --- | --- |
| `remediation` | Due, with an open error or uncertainty |
| `retention` | Other due questions |
| `transfer` | Unseen objective question where the same competency has an open error or a low-certainty success |
| `exploration` | Other unseen questions |
| `consolidation`, `early`, `rehearsal` | Past half the interval, ahead of schedule, answered within 24 hours. Used only when places stay free, in this order around new questions |

**Reviews** share one queue. Every fourth place goes to the question that has waited longest. The turn shifts with the day, so it also comes round in sessions with one or two reviews. Other places go to confident errors first, then by the engine's score.

**New questions** follow a forecast. `intake` compares the reviews due now and within eight days with the places in that time. The places depend on session length and on how often the learner studied in the last 14 days. The fewer places are left, the fewer new questions are added, without a switch between modes. Topics never met keep 20% of a session whatever the backlog. Once all topics are met and the days are full, one new question comes every three days, as in the engine's own planner.

**Balance.** One topic fills at most a fifth of a session (at least two questions). Neighbours change topic where possible. A competency never touched comes before a second question on a known one.

`weak_competency` needs three unaided answers and repeated errors. A single error is only `unresolved_error`. Certainty changes the order only. There is no random element. Equal entries keep curriculum order.

`reasons`: `confident_error`, `repeated_error`, `unresolved_error`, `uncertain`, `due`, `overdue`, `weak_competency`, `fragile_correct`, `transfer`, `after_confident_error`, `after_unresolved_error`, `after_fragile_correct`, `unseen_topic`, `unseen_question`, `retention_check`, `ahead_of_schedule`, `same_day_rehearsal`. `basis` gives the evidence behind the choice. `diagnostics` compares targets with the result and names shortages.

## After an error

In mixed daily practice:

1. An unseen objective question on the same topic and competency replaces a later unseen question. The amount of new material stays the same. First contact with a topic never gives way.
2. The missed question returns at the end of the session, with at least two others in between.
3. If more than a whole session of reviews is waiting and a fifth of the session already consists of such repeats, the longest waiting review takes the place instead.
4. One planned question adds at most one more, so errors cannot stretch a session without end.

In topic, competency and review sessions the related question joins the end, otherwise the missed one is repeated as in step 2. The scheduler asks again after 24 hours in every case.

Practice shows the topic, so differential questions are never offered as transfer. The bank records only topic and competency, and each pair has exactly two objective questions. There is thus at most one alternative, and "same competency" does not promise different reasoning.

A daily session stores its planned length (`planned`) to keep rule 4 after a reload. Sessions saved earlier have none and follow the rules for topic sessions.

## Exam coach

New: repeated errors across questions and earlier exams, "time ran out" apart from skipped questions, a note that a single error is no pattern, and an explicit message when no unseen question is left.

## Analytics

`accuracyByConfidence`, `confidentErrors`, `recurrentErrors`, `firstVersusRepeat`, `delayedRetention`, `examTrends`, `timePressure`, `coverage`, `limitations`. Rates have `n`, `of`, `share` and `limited` (fewer than ten answers). Unanswered and "unsure" are never counted as wrong. Revised or removed questions are left out and counted. The coach uses `timePressure`. The other figures have no display yet.

## Why v4 fell behind, and what v4.1 changes

Causes, each isolated in simulation on the tuning seeds:

| Cause in v4 | Change |
| --- | --- |
| Related questions were added on top of planned new ones, and nothing looked ahead. Overdue questions at day 30 doubled | Swap instead of add, and the forecast |
| Fixed shares split errors from other reviews, so old reviews waited behind recent errors | One queue with a regular turn for the oldest |
| Same-session repeats used 23% of all practice places while reviews waited. This also limits the baseline | Rule 3 above |
| Related questions took places from competencies never met | Untouched competencies first |

Tried and not used: separate recovery mode for struggling learners (the forecast covers it), larger transfer share (more overdue reviews, fewer competencies), horizons of 4, 5, 7 and 14 days, dropping all repeats (best numbers, but it removes immediate correction). Always keeping every repeat raised overdue questions above the baseline.

Two problems appeared only in the subgroups of a first held-out run. Learners back after 90 days met fewer topics, and irregular learners collected more overdue reviews. Protecting first contact and measuring the study rhythm address them. Because that run influenced the design, the final figures use four new seeds.

That second run showed one learner with 15 sessions without a new question. Unseen related questions were left out when no other unseen question existed. This was fixed and the run repeated with the same seeds and settings. The longest gap is now 6 sessions, all other figures stayed practically the same.

### Result

Full tables, spread between seeds and subgroups: [ADAPTIVE_BENCHMARK.md](ADAPTIVE_BENCHMARK.md). 1,000 simulated learners per planner.

Eight of ten targets are met. Struggling learners see a missed question again within a week in 91% of cases (engine's own planner 82%, v4 73%) and have 91 overdue questions (117 and 136).

Not met, both by a small margin:

- Competencies seen: 184.5, target 185. The engine's own planner reaches 183.9 with these seeds.
- Questions seen: 312, target 315. The engine's own planner reaches 303.

Still worse than the engine's own planner:

- Overdue questions at day 30: 14 instead of 11. Struggling learners 39 instead of 32, irregular learners 26 instead of 19.
- Irregular learners at day 180: 87 instead of 81 overdue questions, with a longest delay of 40 instead of 36 days.
- Consistently strong and mildly weak learners see slightly fewer questions.
- Fewer immediate repeats under a long queue. If such repeats matter for memory, the gains shrink but remain (last table of the benchmark). Real learners may differ.

## Limits

- Certainty is asked only in timed exams, and history keeps the last 50. Daily practice gives no certainty signal.
- The progress export does not contain exam history, so certainty signals do not move to another device.
- The simulated answers are invented. Whether learners benefit is unknown.

## Commands

```
node --test tests/facharzt-adaptive-*.test.js
node scripts/facharzt-adaptive-benchmark.mjs --learners=80 --seeds=trial
node scripts/facharzt-adaptive-benchmark.mjs --write
```
