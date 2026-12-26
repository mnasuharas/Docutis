# Learning event schema, version 1

One idea carries the design: **answers are stored, conclusions are calculated.** Due dates, percentages and confusion pairs are never saved, so they cannot drift away from the answers.

## State

```json
{
  "format": "docutis-learning-engine", "version": 1, "rev": 12, "epoch": 0,
  "historyBasis": "unset | none_declared | imported | unknown | demo",
  "events": [], "prior": ["case-…"],
  "bookmarks": {}, "later": {}, "suspended": { "case-…": { "day": "2026-12-26", "until": "2027-01-25" } },
  "settings": {}, "session": null
}
```

| Field | Meaning |
| --- | --- |
| `rev`, `epoch` | Detect changes from another tab; `epoch` rises after a reset |
| `historyBasis` | What is known about earlier work. `unset` and `unknown` never allow a blind answer |
| `prior` | Cases seen earlier at an unknown time |
| `session` | The open session with its case, options and step, so it survives a reload |

## Events

Common fields: `id`, `kind`, `caseId`, `source`, `at` (milliseconds), `day` (local day), optional `synthetic` and `origin`.

| `kind` | When | Reveals the diagnosis |
| --- | --- | --- |
| `image` | The photograph was really displayed | No |
| `hint` | A clue about the diagnosis was available, for example a diagnosis filter | No, but not blind any more |
| `impression` | First choice | No |
| `attempt` | Final answer | No |
| `reveal` | Explanation shown | Yes |

`source` is one of `engine`, `focus`, `blick`, `training`, `practice`, `case`, `atlas`, `contrast`, `pattern`, `reference`, `differential`. The last name is reserved for the differential trainer.

Extra fields of `attempt`:

| Field | Values |
| --- | --- |
| `outcome` | `correct`, `incorrect`, `insufficient` |
| `pick` | Chosen diagnosis group or `null` |
| `first` | First impression: `{ outcome, pick }` |
| `confidence` | `low`, `medium`, `high` or `null` |
| `confidenceRaw` | Original value and scale |
| `blind`, `reasons` | Result of the blind rules at the time of the answer |
| `hard`, `help` | Marked as hard; opened `site` or `dermoscopy` |
| `retry`, `seconds` | Practice round in the same session; answer time |

Example, synthetic:

```json
{
  "id": "engine:case-e20261225-20:attempt:abc", "kind": "attempt", "caseId": "case-e20261225-20",
  "source": "engine", "at": 1792915418343, "day": "2026-10-25", "synthetic": true,
  "outcome": "correct", "pick": "venous-leg-ulcer", "first": { "outcome": "insufficient", "pick": null },
  "confidence": "high", "confidenceRaw": { "value": "high", "scale": "engine-3" },
  "blind": false, "reasons": ["repeat"], "hard": false, "help": [], "retry": false, "seconds": 22
}
```

## Confidence scales

| Scale | Values | Mapping |
| --- | --- | --- |
| `engine-3` | low, medium, high | same |
| `focus-3` | low, mid, high | low, medium, high |
| `blick-3` | 1, 2, 3 | low, medium, high |
| `insitu-2` | unsure, sure | low, high |

These are ordered levels and not probabilities. No Brier score or calibration error is calculated. An unknown value becomes `null`.

## Validation and privacy

- Unknown fields are dropped. There is no free-text field, so names or notes cannot enter through an import.
- Case ids, groups, dates and enumerations are checked. The page reports how many records were dropped.
- An event with a reason against blindness is never blind, even if the file says so.
- Ids contain source, case, kind and a random token. The same event imported twice is stored once.

## Size

The synthetic learner has 484 answers and 1,936 events in about 0.5 MB, so roughly 1 KB per answer. Browsers often allow about 5 MB per site. See the migration proposal for compaction.
