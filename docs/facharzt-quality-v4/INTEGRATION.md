# Integration instructions

Nothing is registered. `fach/data.mjs` does not import anything from `fach/quality-v4/`, and a test guards this. After a merge the files would still be reachable by their address, as with every file in the repository.

## Files

| File | Content |
| --- | --- |
| `fach/quality-v4/batch-01.mjs` to `batch-08.mjs` | 142 replacements in batches of 16 to 18 |
| `fach/quality-v4/replacements.mjs` | Assembles them in the shape of `question-upgrades-v3.mjs` |
| `fach/quality-v4/explanations.mjs` | Explanations for 65 live questions, wording unchanged |
| `fach/quality-v4/drafts.mjs` | 21 new questions, nine proposed topics |
| `fach/quality-v4/sources.mjs` | New references, keys start with `qv4` |
| `scripts/facharzt-quality-v4/` | Checks, validator, inventory |

## After clinical review

1. Choose the approved IDs from `CLINICIAN_REVIEW_QUEUE.md`. Leave out everything else.
2. In `fach/data.mjs`, merge approved entries of `upgrades` into the existing lookup. The guard on `originalRevision` stays as it is, so a question changed in the meantime keeps its live text.
3. Add `sources` to `refs`.
4. For approved explanations, attach `byOption` and `learningPoint` to the live question when `originalRevision` equals `q.rev`. The revision does not change, because the question itself does not.
5. `pitfall`, `cognitiveLevel` and `estimatedDifficulty` are new fields. The interface ignores them until someone displays them.
6. New drafts need `q`, `a`, `why` and `source`, as built in `scripts/facharzt-quality-v4/load.mjs`. Those with `proposedTopic` also need an entry in `fach/curriculum.mjs`.
7. Update the counts in existing tests that expect 60 upgrades, then run the full test suite.

## Decisions to take first

- **Refocused questions.** 55 replacements ask for a different decision under the same ID. Learning progress is tied to the ID. Either accept this or give them a new ID.
- **Competency.** 13 replacements carry `suggestedSkill`, because the new decision fits another competency better. The live value is kept.
- **Key corrections.** Three replacements carry `keyCorrection`. They need explicit approval.
- **Review status.** Set `reviewStatus` only for items that a physician has approved by name.

## Checks

```
node scripts/facharzt-quality-v4/validate.mjs
node scripts/facharzt-quality-v4/validate.mjs --warnings
node scripts/facharzt-quality-v4/inventory.mjs
CI=true node --test tests/facharzt-quality-v4.test.js
```

`validate.mjs` fails on structural defects: duplicate IDs, missing languages, an answer that is not among the options, missing explanations, unknown references, stale revisions and missing competencies. Long keys, similar wording, absolute wording and differing numbers or units between languages are warnings for an editor. No check shows that a statement is clinically correct.
