# Personal learning engine, prototype v0.3

A self-contained research prototype for phases 3.4 to 3.6 of Docutis Academy: local spaced repetition, a learning dashboard with a mistake library, and confidence analysis. It uses the real Docutis cases read-only and stores progress only in the browser.

New in v0.3: regrouped diagnoses with fair answer lists, an accepted "cannot be determined" for 61 cases, priority for errors made while sure, weak topics and repeated errors with their own sessions, 5 to 20 cases a day, charts for 7, 30 and 90 days, a simpler phone home screen, and a licence and consent record for every image.

From v0.2: two assessment levels with a clinician-review matrix, case records loaded on demand, an event adapter for Focus, Training and Blickdiagnosen, compact storage, and a checked backup file.

**Status:** research prototype. It is not linked from the site, not deployed and not clinically reviewed. Turkish summary: [reports/SUMMARY-TR.md](reports/SUMMARY-TR.md).

## Preview

From the repository root:

```sh
python3 -m http.server 8080
```

| Page | Address |
| --- | --- |
| Prototype with synthetic demo data | http://localhost:8080/research-staging/learning-engine/?demo=1 |
| Prototype with your own empty progress | http://localhost:8080/research-staging/learning-engine/ |
| Browser checks | http://localhost:8080/research-staging/learning-engine/tests/browser.html |

Optional address parameters: `lang=tr|de|en`, `theme=light|dark`, `demo=1`, `seed=…` and `now=2026-12-26T10:00:00Z` (repeatable runs), `storage=off` (behaviour without browser storage).

Serve the folder over HTTP. Opening the file directly has not been tested.

## Tests

```sh
node --test research-staging/learning-engine/tests/*.test.js
```

The tests need Node 22 and no packages. Three generated parts are checked by the tests; rebuild them after production cases or the draft mapping change:

```sh
node research-staging/learning-engine/tools/build-catalogue.js
node research-staging/learning-engine/tools/build-matrix.js
node research-staging/learning-engine/tools/build-image-licences.js
```

`tests/measure.html` and `tools/measure-load.js` compare the loading of two versions. `tests/browser.html` runs the page itself in any browser; add `?sabotage=1` to see the checks fail on a damaged page. Results and gaps: [reports/QA-REPORT.md](reports/QA-REPORT.md).

## Bring your own Docutis history

The prototype never reads production storage. If you want your earlier work to count, copy it yourself: open Docutis, open the browser console, run this, then paste the text under Settings, Import. Nothing is saved before you confirm the preview.

```js
copy(JSON.stringify({ keys: Object.fromEntries(["docutis-learning-v2", "docutis-weak-spot-v1", "docutis-blick-v1", "docutis-ac-atlas-revealed-v1", "docutis-ac-saved-cases-v1"].map(k => [k, localStorage.getItem(k)]).filter(r => r[1] !== null)) }))
```

Do not commit an export to this repository. It is your personal study record.

## What is where

| Path | Content |
| --- | --- |
| `index.html`, `styles.css` | Page shell and styles on top of the production tokens in `academy.css` |
| `src/scheduler.js`, `src/calendar.js` | Review rules, queues, local calendar days |
| `src/integrity.js` | Rules for blind first answers |
| `src/confidence.js`, `src/analytics.js` | Confidence levels, dashboard, mistakes, confidence report |
| `src/model.js`, `src/store.js`, `src/transfer.js` | State and validation, storage, export and import |
| `src/codec.js` | Compact, lossless storage form |
| `src/adapter.js` | Turns answers from production modules into events. Prepared, not connected |
| `src/registry.js`, `src/source.js`, `src/engine.js` | Case catalogue, loading of single cases, session logic without DOM |
| `src/app.js`, `src/dom.js`, `src/charts.js` | Interface |
| `src/demo.js` | Generator for the synthetic learner |
| `data/` | Verified lesion links, draft answer groups, rules for answer lists and specific diagnoses, generated case catalogue, missing Turkish labels |
| `review/` | Seven open questions for a physician, full matrix and its draft reasoning |
| `tools/` | Builders for catalogue, matrix and image licences, load comparison |
| `i18n/` | Turkish, German and English texts |
| `tests/`, `screenshots/`, `reports/` | Checks, pictures of the running page, documentation |

Everything in `src/` except the four interface files also runs in Node, so the rules can be tested and reused without a browser.

## Reports

- [CURRENT-ARCHITECTURE-AUDIT.md](reports/CURRENT-ARCHITECTURE-AUDIT.md)
- [SCHEDULING-RESEARCH.md](reports/SCHEDULING-RESEARCH.md)
- [DIAGNOSIS-LEVELS.md](reports/DIAGNOSIS-LEVELS.md)
- [IMAGE-LICENCES-TR.md](reports/IMAGE-LICENCES-TR.md) (Turkish) and [IMAGE-LICENCES.csv](reports/IMAGE-LICENCES.csv)
- [PERFORMANCE.md](reports/PERFORMANCE.md)
- [LEARNING-EVENT-SCHEMA.md](reports/LEARNING-EVENT-SCHEMA.md)
- [DATA-MIGRATION-PROPOSAL.md](reports/DATA-MIGRATION-PROPOSAL.md)
- [BLIND-ASSESSMENT-RULES.md](reports/BLIND-ASSESSMENT-RULES.md)
- [INTEGRATION-PROPOSAL.md](reports/INTEGRATION-PROPOSAL.md)
- [QA-REPORT.md](reports/QA-REPORT.md)
- [SUMMARY-TR.md](reports/SUMMARY-TR.md)

## Isolation

- All tracked changes are inside `research-staging/learning-engine/`.
- Storage keys start with `docutis-research-learning-v01`. The storage module refuses every other key.
- No backend, account, analytics, cookies or outside requests. Case images come from the repository.
- Education only. No clinical decisions, no certificate, no points or streaks.
