# Learning event schema, version 3

**Version 3 (v0.3)** adds one optional field to `attempt`: `limited: true`, written when the learner left the diagnosis open and the case record says that the picture does not settle it. Settings gain `sessionSize` (5, 10, 15 or 20). Versions 1 and 2 are read and written back as version 3; old answers keep their group ids. The rest of this page describes version 2 and still holds.

One idea carries the design: **answers are stored, conclusions are calculated.** Due dates, percentages and confusion pairs are never saved, so they cannot drift away from the answers.

## State

```json
{
  "format": "docutis-learning-engine", "version": 2, "rev": 12, "epoch": 0,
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

New in version 2, written only when they were really recorded:

| Field | Values |
| --- | --- |
| `level` | `advanced`, otherwise absent |
| `detail` | Specific diagnosis: `{ outcome, pick }`; outcome is `correct`, `incorrect`, `insufficient` or `not_assessed` |
| `chosen` | How a module recorded the choice: `{ basis: "case" \| "label" \| "position", value }`. A position names no diagnosis and never becomes a `pick` |
| `origin` | `learning-v2` (imported) or `adapter` (passed on live) |

Version 1 data is read and written back as version 2. No field is filled in afterwards. v0.1 pages leave version 2 data untouched.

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

## Stored form and size

`src/codec.js` stores each event as a short text row with a shared word list. It is lossless: each row is decoded while it is written, and an event that would not come back identical is kept as plain JSON. The synthetic learner has 484 answers and 1,936 events in 46 KB, about 96 bytes per answer (v0.1: about 1 KB).

The log may use 1.5 million characters. With the safety copy that is at most 3 million of the roughly 5 million that a browser gives the whole site, so the production pages keep their space. That is room for about 15,000 answers.
