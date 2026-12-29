# Learning model

Seven separate dimensions. There is no combined score.

| Dimension | Question | Main fields |
| --- | --- | --- |
| Content availability | Is there enough to assess? | `assessmentAvailability`, `masteryEligible` |
| Coverage | How much of it was attempted? | `coverageRatio`, `objectiveCoverageRatio` |
| Independent performance | What was answered without help? | `independentAttempts`, `independentSuccesses` |
| Self-assessed recall | What does the learner report? | `uniqueSelfRatedItems`, `selfRatedRecallDays`, `reportedRetentionLevel` |
| Evidence strength | What do varied, spaced answers support? | `evidenceLevel`, `masteryBlockReasons` |
| Retention | How long a gap did a success bridge? | `retentionLevel`, `historicalRetentionLevel` |
| Review urgency | What would benefit from practice now? | `reviewUrgency`, `ready`, `gap` |

## What one answer is worth

Only the first graded answer per question and session is read.

| Event | Effect |
| --- | --- |
| Page viewed | None |
| Right, unaided, answer not seen for 24 hours | Independent success |
| Right within 24 hours of seeing the answer in another session | Practice (`correctiveRepetitions`). No new success, and an open error stays open |
| Right after a hint, or with the topic visible (`dd` outside the short exam) | Contextual. Counts for coverage and scheduling, never as independent |
| Right after revealing the answer in the same attempt | Practice only |
| Self-rated as known | Reported recall, kept apart from objective evidence |
| Unsure | Open uncertainty. The current run of successes ends |
| Wrong | Open error. The current run of successes ends, earlier totals and best retention stay |

An error on an objective question is resolved only by a later independent success. A contextual success at least 24 hours later removes it from the targeted gap list, but `unresolvedError` stays true. Recall tasks have no objective answer, so a delayed self-rating resolves them.

Two sessions a few minutes apart therefore cannot replace a pause. The original engine cleared an error as soon as a second session contained the right answer.

## Evidence levels

`evidenceLevel` exists for competencies and topics. A due date never lowers it.

| Level | Meaning |
| --- | --- |
| `unavailable` | No questions. A content limit, not a weakness |
| `unpractised` | Questions exist, no attempt yet |
| `attempted` | Attempts, but no current independent or self-reported success |
| `self_reported` | Recall reported |
| `self_reported_stable` | Every recall task reported as known on two occasions at least 24 hours apart |
| `single_question` | The only objective question was answered independently |
| `single_question_retained` | The same, repeated after at least 24 hours. Says nothing about breadth |
| `emerging` | Independent success, but a condition for secure is missing |
| `secure` | All conditions below |
| `long_term` | Secure, and two distinct questions each bridged at least 30 days |

**Secure** requires all of these: two distinct objective questions with a current independent success, one of them repeated at least 24 hours later, a current success on every objective question in scope, every question attempted, and no open error. The first two are the original rules. Questions with the same `lesion` count as one.

`practisedEvidenceLevel` applies the same test to attempted questions only. When the bank grows, it can stay `secure` while `evidenceLevel` becomes `emerging` with the reason `unpractised_items`. That shows new content rather than lost knowledge.

A raw percentage is not used as an estimate. One right out of one and twenty out of twenty differ in `successfulRecallDays` and `retentionLevel`. No statistical smoothing is applied, because it would need assumptions this small log cannot support.

`retentionLevel` is the longest gap between two independent successes in the current run: `initial` (one success), `short_term` (1 day), `medium_term` (7 days), `long_term` (30 days). For a competency or topic it is the best single question, so read it together with `uniqueObjectiveItems`.

## Weakness

| Value | Rule, per competency |
| --- | --- |
| `none` | Nothing open. Also used for unpractised or unavailable content |
| `uncertain` | Only "unsure" is open |
| `single_error` | One open error. A reason to review, not a conclusion |
| `relearning` | An error or uncertainty after an earlier success |
| `repeated_errors` | Two open errors on different questions, or on one question at least 24 hours apart |

A topic takes the most serious value among its competencies and lists them in `weakCompetencies`. Single errors in two competencies do not add up.

## Legacy states

`state` keeps its values and order: `pending`, `open`, `review`, `solid`, `early`, `active`. `solid` still switches to `review` as soon as something is due. It is now stricter in two cases: linked lesions count once, and an error not yet corrected without help blocks it.

## New fields

**Questions:** `objective`, `independentAttempts`, `independentSuccesses`, `wrongAttempts`, `uncertainAttempts`, `assistedAttempts`, `revealedAttempts`, `correctiveRepetitions`, `successfulRecallDays` (independent successes at least 24 hours apart), `selfRatedRecallDays` (the same for self-ratings and contextual successes), `selfRatedStreak`, `lastIndependentSuccess`, `lastMeaningfulAttempt`, `lastError`, `openErrors`, `openUncertain`, `unresolvedError`, `lapsed`, `retentionLevel`, `reportedRetentionLevel`, `historicalRetentionLevel`, `intervalDays`, `reviewUrgency`, `overdueRatio` (time overdue divided by the interval), `elapsedRatio` (time since practice divided by the interval), `recentlyPractised` (last 24 hours), `previousRevisionAttempts` (only when archived events are passed in).

**Competencies and topics:** `assessmentAvailability` (`none`, `self_rated_only`, `single_objective`, `sufficient`), `objectiveItems`, `selfRatedItems`, `objectiveIdentities`, `coverageRatio` (attempted ÷ available questions, `null` without questions), `objectiveCoverageRatio` (objective questions tried without help ÷ available), `independentAttempts`, `independentSuccesses`, `uniqueObjectiveItems` (distinct questions with a current success), `uniqueSelfRatedItems`, `successfulRecallDays`, `selfRatedRecallDays`, `lastIndependentSuccess`, `lastMeaningfulAttempt`, `evidenceLevel`, `practisedEvidenceLevel`, the three retention fields, `weakness`, `reviewUrgency`, `masteryEligible`, `masteryBlockReason`, `masteryBlockReasons`, `recommendedNextAction`.

**Topics only:** `weakCompetencies`, `secureCompetencies`, `contentLimitedCompetencies`.

Block reasons: `no_content`, `too_few_objective_items`, `unresolved_error`, `unpractised_items`, `no_independent_success`, `no_delayed_retrieval`.
Next actions: `await_content`, `start`, `correct_errors`, `review_due`, `practise_new`, `independent_check`, `delayed_check`, `maintain`.

## Overall figures

`summarise(overview(...))` returns each figure as `{ n, of }`: topic availability, topic, competency and question coverage, objective availability, attainable security, independent coverage and performance, plus counts per evidence level, weakness and urgency. `meanTopicCoverage` gives each topic the same weight, so a topic with many questions cannot dominate.
