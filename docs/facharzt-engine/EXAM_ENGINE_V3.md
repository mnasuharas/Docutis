# Exam engine v3

`fach/exam-engine.mjs` holds the rules for timed sessions as pure functions. `fach/exam-history.mjs` keeps completed exams on the device. `simulation.mjs` renders, `app.mjs` connects both. The questions are unchanged AI drafts pending physician review.

## Modes

Both modes store `mode: 'sim'` with a `format`. `training` shows the key after each answer. `exam` withholds it until submission and allows skipping, flagging, changing and jumping. Sessions saved before v3 have no `format` and continue as training. The short exam, practice and oral modes are separate and unchanged.

## Selection

Editorial targets, not measured examination frequencies: priority 65/25/10 %, level 20/55/25 %. Counts are rounded at random with the seed, so shares hold on average. Required content: oncology (one item, 10 % from 20 questions), one red flag, one level-3 item, one reasoning skill (`dd`, `dx`), one management skill (`tx`, `contra`, `monitor`, `follow`, `counsel`). One field fills at most 20 % (at least two items).

Greedy selection, then at most one improving swap round per question. If not everything fits, rules give way in this order: level mix, priority mix, previous exams (last 40 questions), 24-hour exposure, field cap, distinct topics, required content. Length is kept while the pool lasts. IDs and linked lesions are never repeated. `diagnostics.relaxed` counts what gave way, `diagnostics.shortages` compares need with the pool. Apart from the 24-hour flag, nothing about the learner is used.

## 2,000 seeded exams per size

Share of exams in percent, before (383ac24) and after, fresh learner. The first five rows are exams **without** the item.

| | 10 before | 10 after | 20 before | 20 after | 40 before | 40 after |
|---|---|---|---|---|---|---|
| Oncology | 36.4 | 0 | 9.4 | 0 | 0.8 | 0 |
| Red flag | 64.3 | 0 | 38.4 | 0 | 13.3 | 0 |
| Level 3 | 11.7 | 0 | 1.6 | 0 | 0 | 0 |
| Reasoning | 0.3 | 0 | 0 | 0 | 0 | 0 |
| Management | 11.4 | 0 | 1.1 | 0 | 0.1 | 0 |
| Field above cap | 18.1 | 0 | 6.5 | 0 | 0.3 | 0 |
| Repeats an item of the exam before | 30.3 | 0 | 76.3 | 0 | 99.8 | 0 |
| Repeated topic | 0 | 0 | 0 | 0 | 0 | 0 |
| Relaxed a rule | n/a | 0 | n/a | 0 | n/a | 0 |
| Most used item, in % of exams | 5.2 | 14.2 | 9.4 | 26.8 | 18.6 | 50.0 |

| Share of questions, all sizes | Before | After |
|---|---|---|
| Priority 1 / 2 / 3 | 64 / 33 / 3 | 65 / 25 / 10 |
| Level 1 / 2 / 3 | 10 / 71 / 19 | 20 / 55 / 25 |
| Oncology | 9 to 10 | 13.5 to 13.9 |
| Inflammatory, the second largest field | 9.5 to 9.7 | 9.7 to 11.2 |

With every fifth question answered today, neither version used a recent item. The "after" runs avoid the one exam before. The app looks back further, up to 40 questions.

The cost is exposure. Priority 3 has 4 topics with 8 questions, so a 40-question exam uses half of them each time. More priority-3 questions or a lower share would fix this.

## Integrity

The committed option index and the current key decide, also when an older stored session is read. Stored ratings are ignored. Timed sessions with unknown or revised questions, illegal indices, duplicates, an incoherent deadline or a start in the future are discarded. Unknown confidence values become `null`. Exam mode logs nothing before submission, not even views. On submission each answered question gets one event under the run ID, dated no later than the deadline. Open questions get none. `elapsedMs` is time on screen and includes time away from the page.

## Contract

`finished.score` keeps `right`, `total`, `open`, `used`, `timeUp`, `fields` and adds `runId`, `mode` (`training` or `exam`), `blueprint`, `startedAt`, `endedAt` and `items` with `id, rev, topic, group, skill, level, pick, correctIndex, status, confidence, flagged, elapsedMs`. `pick` is `null` for open questions. `finished.queue` contains answered questions only. `insights(score)` returns `highConfidenceWrong`, `lowConfidenceRight`, `open` and `flagged`.

`getExamHistory()` returns up to 50 snapshots, newest first: `runId, mode, blueprint, startedAt, endedAt, duration, items[{id, rev, pick, status, confidence, flagged, elapsedMs}], score{right, total, open}`. The status is stored as it was. Check `isCurrent(item, bank)` before showing a question text. `compareExams(earlier, later)` returns differences, or `null` unless mode, length and blueprint match. It gives no pass probability. Storage key: `docutis-fach-exams-v1`. Reset clears it. The progress export does not contain it.
