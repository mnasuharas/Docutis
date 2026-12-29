# Docutis Academy 3.0 — Exam Results & History UI

This document specifies the standalone rendering module (`fach/exam-results.mjs`) and namespaced stylesheet (`fach/exam-results.css`) for the Specialist Exam Training (*Facharzttraining*) results and exam history experience.

## Owned Files

- `fach/exam-results.mjs` — Pure HTML rendering functions and delegated interaction helper.
- `fach/exam-results.css` — Mobile-first styles strictly scoped under `.ft-result-v3` and `.ft-history-v3`.
- `tests/facharzt-exam-results.test.js` — Automated unit, edge-case, CSS namespace, and headless Chrome responsive layout tests.
- `docs/facharzt-engine/EXAM_RESULTS_UI.md` — Integration contract and clinical/UX safeguards.

## Exports

### `renderExamResults(score, context)`

Pure function returning an HTML string wrapped in `<article class="ft-result-v3">`.

#### Parameters

- **`score`** (object):
  - Supports the full v3 schema: `{ right, total, open, used, timeUp, fields, runId, mode, startedAt, endedAt, items }`.
  - Also supports legacy numeric-only results (`{ right, total, open, used, timeUp, fields }`) without `items`.
  - **Pre-finalisation guard**: If `score.finalised === false`, `score.finalized === false`, `score.inProgress === true`, or `score.status` is `'in_progress' | 'running' | 'active'`, no question prompts, choices, answers, or explanations are rendered.
- **`context`** (optional object):
  ```js
  {
    bank,          // Map | Object | Array of prepared questions
    refs,          // Object | Map of reference objects { title, url, date }
    topics,        // Array | Map | Object of curriculum topics
    groups,        // Object | Map of groupId -> [DE, TR, EN]
    history,       // Array of previous exam score objects
    explanations,  // Optional: { [questionId]: { byOption: { [index]: [DE, TR, EN] } } }
    locale,        // 'de' | 'tr' | 'en' (falls back to documentElement.lang or 'de')
    showHistory,   // Optional boolean (defaults to true when context.history is non-empty)
  }
  ```

### `renderExamHistory(history, context)`

Pure function returning an HTML string wrapped in `<section class="ft-history-v3">`.

- Displays the 8 most recent completed examinations with score, date, exam length, and completion status.
- Compares only sufficiently comparable sessions (matching `total` and `mode`).
- Renders an accessible inline SVG trend chart (`role="img"`, `<title>`, `aria-label`) only when at least 3 comparable sessions are available; otherwise explains that more comparable exams are needed.

### `mountExamResults(container, onAction)`

Attaches a single delegated `click` listener to `container` and returns a `cleanup()` function.

- **Internal UI handling**:
  - Question Review filter buttons (`[data-ft-filter]`) toggle `aria-pressed`, filter `.ft-result-v3-qcard` items via `[hidden]`, and update the `aria-live="polite"` count.
  - Confidence jump buttons (`[data-ft-jump-filter]`) activate the corresponding review filter and scroll to `.ft-result-v3-review` (respecting `prefers-reduced-motion`).
- **External callback actions** (`onAction(action, payload, event)`):
  - `review-gaps` — `{ questionIds, runId, mode, total }` (wrong, unanswered, and low-confidence correct IDs)
  - `review-flagged` — `{ questionIds, runId, mode, total }`
  - `review-all` — `{ questionIds, runId, mode, total }`
  - `new-exam` — `{ questionIds: [], runId, mode, total }`
  - `history` — `{ questionIds: [], runId, mode, total }`
- Never mutates storage or navigates directly.

## Integration Example

```js
import { renderExamResults, mountExamResults } from './exam-results.mjs'

let cleanup = () => {}

function showExamSummary(hostEl, score, context, handlers) {
  cleanup()
  hostEl.innerHTML = renderExamResults(score, context)
  cleanup = mountExamResults(hostEl, (action, payload) => {
    if (action === 'review-gaps') handlers.startReview(payload.questionIds)
    if (action === 'review-flagged') handlers.startReview(payload.questionIds)
    if (action === 'review-all') handlers.openAllReview(payload.questionIds)
    if (action === 'new-exam') handlers.openExamSetup()
    if (action === 'history') handlers.openHistory()
  })
}
```

Include `fach/exam-results.css` after `fach/style.css` so it inherits all `--ft-*` light and dark theme tokens (`html.ac-dark`).

## Clinical, Epistemic & Accessibility Safeguards

- **No pass/fail or readiness claims**: Displays a calm non-readiness disclaimer and avoids pass marks or gamified reward language.
- **Sample-size-aware field prioritisation**: Multi-item gaps (e.g., 4/10) are ranked ahead of single-item misses (0/1). Single-item fields explicitly state limited evidence and avoid harsh red styling.
- **Honest revision and missing-data handling**: Detects `item.rev !== q.rev` and flags updated questions; degrades gracefully if a question or reference is missing.
- **Option identity & translation alignment**: Indexes `q.options` and `context.explanations[id].byOption` by original option index (`item.pick`, `item.correctIndex`) across DE, TR, and EN.
- **Accessibility**: Native `<details>`/`<summary>` progressive disclosure (no headings inside `<summary>`), minimum 44px interactive targets, visible `:focus-visible` outlines, non-colour status indicators (icons + labels), `prefers-reduced-motion` support, and verified zero horizontal overflow from 320px to 1440px.
