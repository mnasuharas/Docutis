# Learning engine v2

The engine turns stored answers into evidence, review dates and study sessions for Facharzttraining. It runs in the browser, has no dependencies and sends nothing anywhere.

These are educational heuristics. They are not clinically validated, do not certify competence and do not predict an exam result.

| Document | Content |
| --- | --- |
| [LEARNING_MODEL.md](LEARNING_MODEL.md) | Evidence rules, levels, thresholds and every new field |
| [SCHEDULER.md](SCHEDULER.md) | Intervals, priorities, session planning and references |
| [UI_INTEGRATION.md](UI_INTEGRATION.md) | What works unchanged and what an interface can add |
| [SIMULATION_RESULTS.md](SIMULATION_RESULTS.md) | Twenty learners and long-term study, before and after (generated) |
| [CONTENT_GAPS.md](CONTENT_GAPS.md) | Missing questions by topic and competency (generated) |

## Modules

| File | Responsibility |
| --- | --- |
| `fach/engine.mjs` | Public API: `day`, `intervals`, `key`, `prepare`, `evidence`, `rollup`, `overview`, `plan`, `parse`, `repository`, and new `summarise` |
| `fach/engine/config.mjs` | Every interval, threshold and weight |
| `fach/engine/evidence.mjs` | Replays the log for one question |
| `fach/engine/scheduler.mjs` | Interval steps and review urgency |
| `fach/engine/mastery.mjs` | Competency and topic levels, weaknesses and overall figures |
| `fach/engine/recommendations.mjs` | Reason codes, points and next action |
| `fach/engine/session-planner.mjs` | Builds a session |
| `fach/engine/storage.mjs` | Reads, validates and saves local progress |

## Storage

The key `docutis-fach-v2` and the event format are unchanged, and no migration is needed. All new figures are calculated from the existing log.

One optional field is new. `archive` holds well-formed attempts that cannot count now: the question was removed or revised, or the attempt is dated in the future. The original engine deleted the first two on the next save and treated a future date as a corrupt store. Archived attempts earn nothing and are checked again on each load. The field is written only when it is needed, is part of the export and is cleared by reset.

- Unreadable data is left untouched. New answers stay in memory and the existing warning appears.
- When the browser refuses a write, the previous copy stays in place.
- Import is still strict. It rejects current events with unknown revisions or future dates before anything is replaced.
- Rollback: the original engine reads the same data and ignores `archive`. It drops that field on its next save.

## Commands

```
CI=true node --test tests/facharzt-*.test.js
node scripts/facharzt-engine-audit.mjs            # simulations
node scripts/facharzt-engine-audit.mjs --gaps     # content gaps
node scripts/facharzt-engine-audit.mjs --bench    # timing on this machine
node scripts/facharzt-engine-audit.mjs --write    # refresh both generated documents
```

`scripts/facharzt-engine-baseline.mjs` is a byte-identical copy of the engine at `cf8097e`, used only for comparison.

## Measured performance

Cortex-A78, 2 threads, Node 22.24.0, Linux, 29 December 2026. Median of 15 runs in milliseconds. A phone will differ.

| Questions | Events | overview before | after | plan(30) before | after | load before | after | 100 new answers before | after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 210 | 1000 | 0.75 | 1.68 | 1.22 | 0.33 | 1.04 | 0.84 | 1.90 | 0.07 |
| 500 | 10000 | 2.31 | 5.11 | 2.19 | 0.65 | 7.68 | 9.26 | 11.54 | 0.04 |
| 1000 | 10000 | 3.30 | 6.96 | 5.13 | 0.80 | 7.94 | 8.89 | 5.17 | 0.05 |
| 5000 | 10000 | 9.52 | 17.65 | 32.19 | 4.68 | 8.48 | 9.36 | 11.26 | 0.04 |
| 210 | 50000 | 7.00 | 9.09 | 1.17 | 0.21 | 55.22 | 58.66 | 48.21 | 0.06 |
| 5000 | 50000 | 16.91 | 25.82 | 27.68 | 4.82 | 62.83 | 64.67 | 45.74 | 0.06 |

`overview` takes about 1.3 to 2.2 times as long because it calculates more. Planning and recording are faster. The engine files grow from 2.7 to 11.4 KB gzipped and load only on the training page.

## Limitations

- The bank decides what can be shown. See CONTENT_GAPS.md.
- Two objective questions with three options each are a low bar, and guessing is possible. The engine reports counts and spacing so that this stays visible.
- Any edit to a question, including a corrected translation, creates a new revision and starts its evidence again. The revision covers the whole question, so the engine cannot tell a typo from a changed answer.
- The log does not record response time, confidence for correct answers or whether a question is new to the bank. None of these is inferred.
- Fixed intervals do not adapt to individual questions or learners.
