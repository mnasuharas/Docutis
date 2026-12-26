# Scheduling research and decision

## Decision

The prototype uses a small ladder with written rules, a Leitner-type system called the **Docutis step scheduler**. It is not SM-2 and not FSRS, and nothing in the interface claims otherwise.

Reasons: every date can be explained to the learner in one sentence, it works from the first answer, it needs no training data, and it can be recalculated from the saved answers. If enough reviews exist later, another method can be run on the same events without a migration.

## Options compared

| Method | How it works | Strength | Why not now |
| --- | --- | --- | --- |
| Fixed intervals | Same dates for everyone | Simplest | Ignores errors and confidence |
| **Leitner-type ladder** | Success moves up, error moves down | Transparent, small, testable | Chosen. Coarse: does not learn a personal forgetting rate |
| SM-2 | First intervals 1 and 6 days, then multiplied by an ease factor of at least 1.3 | Well known | Needs a 0 to 5 grade after each answer. Docutis has correct or incorrect plus three confidence levels, so grades would have to be invented |
| FSRS | Stability and difficulty per card, a target retention, 21 parameters in the current Python package | Best personal fit once there is data | Its default parameters come from flashcard reviews. Image diagnosis with 223 cases is a different task, and fitting needs a review history that does not exist yet |

Sources: [SM-2 description](https://www-v1.supermemo.com/archives1990-2015/english/ol/sm2), [Anki FAQ on its algorithms](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm.md), [Settles and Meeder 2016](https://aclanthology.org/P16-1174/) for the Leitner family (abstract page only).

## What the medical education literature supports

Found through PubMed; read as abstracts, not as full papers.

| Study | Finding | Use here |
| --- | --- | --- |
| Cepeda 2008, [doi](https://doi.org/10.1111/j.1467-9280.2008.02209.x) | The best gap grows with the time you want to remember: roughly 20 to 40 % of a one-week delay, 5 to 10 % of a one-year delay | Supports growing intervals. Does not give exact days for skin images |
| Kerfoot 2010, [doi](https://doi.org/10.1016/j.juro.2009.10.005) | Randomised trial with 62 students: an adaptive schedule was about 38 % more efficient | Supports repeating errors sooner |
| Shaw 2011, [doi](https://doi.org/10.1002/chp.20113) | Randomised trial with 8 and 16 day intervals, item retired after two correct answers | Similar order of magnitude |
| Mathes 2014, [doi](https://doi.org/10.4300/JGME-D-13-00056.1) | Randomised trial with paediatric residents in dermatology: **no significant effect** on new questions | A warning: remembering a case is not the same as diagnosing a new patient |
| Butterfield and Metcalfe 2001, [doi](https://doi.org/10.1037//0278-7393.27.6.1491) | Errors made with high confidence are corrected well after feedback | Reason to show them early and separately |
| Perez 2023, [doi](https://doi.org/10.5826/dpc.1302a93) | Survey on dermoscopy training | Background only |

**Conclusion:** spacing is well supported, but the exact days are not. All numbers below are product defaults for testing and no promise of retention.

## Rules

| Answer | Next review |
| --- | --- |
| Incorrect | 1 day, back to the start |
| Not enough information | 1 day, one step back |
| Left open, and the record says that the picture does not settle the case | 14 days, accepted, not an error (v0.3) |
| Marked as hard | 1 day, one step back |
| Correct, uncertain | 3 days; later the current interval is repeated |
| Correct, certain | 7 days, then 14, 30, 60, 90 |

- **Certain** means correct, high confidence, and the first impression was not wrong.
- A correct answer **without a confidence rating** gets the 3-day interval, because certainty was not shown. It is still reported as "not stated" and never as low confidence.
- After a first success (3 or 7 days) the next certain success leads to 14 days.
- **Same day:** a correct repeat never lengthens an interval. An error on the same day counts.
- **Early:** a correct answer before the date keeps the plan. An error resets it.
- **Overdue:** a correct answer moves up normally. The delay earns no bonus.
- After 3 errors a case is flagged until it has two successful steps.
- 90 days is the top. There is no "mastered" state.

Days are local calendar days, so daylight saving changes do no harm. A learner who studies after midnight can move the day start to as late as 6 AM. If the device clock jumps back, a due date never moves earlier.

All intervals can be changed in Settings. The dates are then recalculated from the saved answers.

## Queue order

1. Open errors with high confidence
2. Longest overdue
3. Most errors
4. New cases up to the daily limit (20)

A daily session holds 5, 10, 15 or 20 cases. Weak topics and repeated errors have their own sessions; those answers never count as first encounters.

Ties are shuffled with a seed, so tests are repeatable. A missed case returns once at the end of the session, but only if it was answered at least four places earlier. In a short session it simply waits until tomorrow. The extra round is practice and is not counted.

## When to look at this again

Reconsider FSRS when real, voluntarily shared review histories exist, for example several hundred reviews with gaps longer than two weeks. Compare both methods on held-out reviews first. The event format already contains everything needed.
