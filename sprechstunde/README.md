# Sprechstunde · version 2

Twelve invented dermatology consultations in German, Turkish and English. The learner takes a selective history, identifies the medicines, examines, orders or omits tests, commits to a differential, a plan and a review, sees a review visit where the case has one, and then reads a senior discussion built from their own choices, with documentation in German.

All clinical text is an editorial draft. Nobody has reviewed it. The review workbench is in `clinical-review/`.

## How it fits together

| Folder | Content |
| --- | --- |
| `shared/contract.mjs` | The only definition of a visit: allowed fields, conditions, and what each stage may show (`viewFor`) |
| `engine/` | Replays a visit from its events. No clock, chance, storage or page access |
| `simulations/` | One file per visit, `AUTHORING.md`, the content rules in `checks.mjs` and the source register in `evidence.mjs` |
| `ui/` | Renders the projected model. Never sees raw visits |
| `pilot/` | Page, session in the browser tab, waiting room |
| `clinical-review/` | Claims, open questions, sources and the physician workbench |
| `evidence/` | Published real cases under editorial review. Not used by the learner page |

The public page `consultations.html` is generated from `pilot/app.mjs` and is the only published part. This folder is excluded from Pages.

~~~sh
node scripts/sprechstunde-public.mjs --write            # rebuild consultations.html
node scripts/sprechstunde-clinical-build.mjs --write    # rebuild manifest, inventory and workbench
node scripts/sprechstunde-clinical-validate.mjs         # content and source checks as of today
node --test tests/sprechstunde-*.test.js
~~~

For work on the page, start a static server at the repository root and open `/sprechstunde/pilot/index.html`.

## Events and stages

| Event | Allowed | Effect |
| --- | --- | --- |
| `{type:'ask', id:'q01'}` | stage `open` | Question asked. Some questions exist only after another answer |
| `{type:'examine', id:'e01'}` | `open` | Findings of this action |
| `{type:'test', id:'i01'}` | `open`, after an examination | Result now, or at the review visit |
| `{type:'commit', step, picks, confidence, day}` | next decision in order | Fixed. The engine stamps the day |
| `{type:'resume'}` | `waiting` | Opens the review visit early |

Stages are `open`, `waiting`, `return` and `done`. Decisions need at least one examination first. In a visit marked `urgent` the first decision is open from the start, each decision is answered at once, and nothing waits.

Questions and examinations stay possible until the last decision of the visit. Once a diagnosis has been named they are marked as late in the discussion. Deciding on urgency first is not a fault.

## Rules that protect the learner

- The model contains only what was obtained. Unasked, unknown, unavailable and pending are four different things, and none of them reads as a negative finding.
- Grades, reasons, weights, conditions and sources enter the model after the last decision, in urgent visits after each decision.
- Choices appear in a fixed order that does not follow the source file.
- `checks.mjs` stops diagnosis words before the discussion, numbers that differ between languages, statements without a source and best choices that stand out by length.
- No scores, streaks or rankings. The next suggested visit follows what this one left open.

## Limits

The tab keeps visit ids, events and simulated days, nothing clinical and nothing personal. Closing the tab ends the session. Sessions of version 1 are not continued, only the fact that a visit was finished is kept. Field projection prevents accidental display, not inspection of the page source.
