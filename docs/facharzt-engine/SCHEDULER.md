# Review schedule and session planning

A fixed, transparent schedule. It is not FSRS or another fitted memory model.

## Intervals

| Answer | Next review |
| --- | --- |
| Wrong | 1 day (plus the repeat within the same session, which the interface already adds) |
| Unsure | 3 days |
| Independent success | 7, then 21, 45 and 90 days |
| Self-rated or contextual success | 7, then 14 and 30 days |
| First contextual success after an error on an objective question | 3 days |

- **Elapsed time, not calendar days.** One day is 24 hours. Clock changes therefore cannot create or remove a review. On the spring change, the same wall-clock time next day is only 23 hours later and does not yet count as a separate day. The interface shows local dates.
- **Moving up.** The second independent success needs 24 hours. Every later step needs a pause of at least half the current interval, so daily repetition stays at 21 days.
- **Late reviews.** Missing a date costs nothing. A success after a pause as long as the next interval skips one step.
- **Same-day repetition** leaves the date alone. If the question was due, it returns after one day.
- **Contextual practice** never shortens an interval earned independently.
- **Errors** return to one day. Recovery climbs the same steps.

The first three independent intervals are those of the original engine. The 90-day step is new, and the third success now needs a real pause. Existing learners who repeated a question on three consecutive days will see it after 21 days instead of 45.

Urgency is `upcoming`, `due`, `overdue` (late by half the interval) or `corrective` (open error). It describes review need only and never lowers evidence.

## Session planning

Daily practice uses the adaptive planner in [ADAPTIVE_V4.md](ADAPTIVE_V4.md), which builds on these scores. The rules below apply to the review, topic, competency and short exam buttons.

`plan(topics, limit, filter, options)` applies the filter first and never relaxes it. The same input gives the same session.

1. Questions fall into four groups: **review** (due or open errors), **new**, **consolidation** (at least half the interval has passed) and **early** (everything else, including the last 24 hours).
2. A mixed session aims for 40% review, 35% new and 25% consolidation. Free places go to review, new, consolidation, then early.
3. When more reviews are due than the session can hold, the split becomes 85% review and 15% new, with at least one available new question in a standard session. After every active topic has been attempted, a backlog exceeding three sessions triggers recovery. During recovery the planner targets one new question every three elapsed days, leaving other slots for review. Spare capacity and topic variety can still introduce additional material. Explicit mixes override these defaults.
4. The first new slot in a default session goes to an untouched topic if possible, with higher scores first. Other new slots use regular scoring. Every second review place goes to the question that has waited longest, so none is left behind.
5. Neighbouring questions change topic where possible. One topic fills at most a fifth of the session (at least two questions) while other subjects have material.
6. Each question ID and each `lesion` appears once. Too little material means a shorter session.

| Points (`weights` in config.mjs) | |
| --- | --- |
| Open error / uncertainty | +30 / +15 |
| Due | +20, and +10 per missed interval up to +20 |
| Repeated errors / relearning in the competency | +10 / +6 |
| Objective question without a delayed success | +4 |
| Editorial priority, practised questions | −6 per level |
| New question | 60, −20 per priority level, −40 × topic coverage, −2 per difficulty |
| Same topic / same competency already in the session | −15 / −4 each |
| Answered in the last 24 hours | −100 |

Topic coverage lowers a new question's points, so a half-finished core topic makes room for an untouched further topic. Ties follow due date, last practice, difficulty and curriculum order.

Each planned question carries `bucket` and `reasons`: `overdue`, `recent_error`, `corrective_review` (error within the last 24 hours), `uncertain`, `weak_competency`, `core_topic_unseen`, `new_content`, `retention_check`, `limited_evidence`.

The weights were chosen for these rules and checked with the simulations. They are not fitted to learner data.

## Learning-science background

References were checked in PubMed. They support the principles, not the exact numbers.

- **Retrieval practice.** Testing improved delayed recall more than restudy ([Roediger & Karpicke 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x)). Residents who were tested repeatedly with feedback scored higher after about six months than those who restudied ([Larsen et al. 2009](https://doi.org/10.1111/j.1365-2923.2009.03518.x)).
- **Spacing.** The best gap grows with the retention goal ([Cepeda et al. 2006](https://doi.org/10.1037/0033-2909.132.3.354)). For a test one year away it was roughly 5–10% of the delay ([Cepeda et al. 2008](https://doi.org/10.1111/j.1467-9280.2008.02209.x)), which is why the schedule stops at 90 days.
- **Medical residents.** Spaced questions improved retention in a randomised urology trial, but not in-service examination scores ([Kerfoot et al. 2007](https://doi.org/10.1016/j.juro.2006.11.074)). This is one reason the engine makes no exam prediction.
- **Relearning.** Repeated relearning at wide intervals supported long-term retention ([Rawson & Dunlosky 2011](https://doi.org/10.1037/a0023956)).
- **Feedback on uncertain answers.** Feedback also helps correct answers given with low confidence ([Butler et al. 2008](https://doi.org/10.1037/0278-7393.34.4.918)), so "unsure" gets its own short interval.
- **Interleaving.** Average benefits are moderate and depend on the material. They were unclear for expository text ([Brunmair & Richter 2019](https://doi.org/10.1037/bul0000209)). Topic changes are a preference here, not a strict rule.
- **Self-assessment.** Physicians' self-assessment often agreed poorly with external measures ([Davis et al. 2006](https://doi.org/10.1001/jama.296.9.1094)). It is therefore never converted into objective evidence.
- **Overview.** Practice testing and distributed practice received the highest utility ratings ([Dunlosky et al. 2013](https://doi.org/10.1177/1529100612453266)).
