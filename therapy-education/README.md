# Docutis Therapiekompetenz 1.0

Standalone education module on dermatological treatment. German, Turkish and English. Vanilla HTML, CSS and JavaScript, no dependencies.

**Education only.** All cases are fictional. All content is an AI-assisted draft with the status `clinician review required`. The module is not a prescribing tool, stores no patient data and is not linked from the Docutis navigation.

## Use

- Phone or desktop without a server: open `preview/therapiekompetenz.html` (one self-contained file).
- Development: serve the repository root with any static server and open `/therapy-education/`.

## Structure

| Path | Purpose |
|---|---|
| `content/` | Data only: sources, medications, conditions, topical lessons, exercises |
| `engine/` | Logic without DOM: interface, exercise sessions, validator |
| `ui/` | Rendering, texts, styles |
| `api.mjs` | Public interface, see `INTEGRATION.md` |
| `scripts/` | `build-preview.mjs`, `report.mjs` |
| `tests/` | Node tests and `browser-harness.html` |
| `reports/` | Generated inventories, evidence coverage, unverified claims |

## Change content

1. Read the source and add what you read to `facts` in `content/sources.mjs`, under the exact location.
2. Write the statement with `c("source@location", de, tr, en)`. Use `g(de, tr, en)` for general knowledge; it must not contain numbers.
3. Run:

```
node therapy-education/scripts/report.mjs
node therapy-education/scripts/build-preview.mjs
node --test therapy-education/tests/*.test.mjs
```

The validator rejects missing evidence, numbers that are not in the cited notes, duplicate ids, broken references, missing translations, conflicting names and strengths, undated or expired sources, unauthorised review status, answers leaking before the decision, missing rationales, broken branching and inconsistent timelines.

The existing GitHub workflow runs `tests/*.test.js` in the repository root only. The tests of this module have to be started by hand until a workflow includes them.

## Browser checks

`tests/browser-harness.html` runs the built preview in real browser viewports of 320, 390, 402, 430, 768 and 1440 px, in three languages and both themes, and prints the result as text.
