# Integration instructions

Nothing is registered. `fach/data.mjs` does not import anything from `fach/quality-v4/`, and a test guards this. After a merge the files would still be reachable by their address, as with every file in the repository.

## Files

| File | Content |
| --- | --- |
| `fach/quality-v4/batch-01.mjs` to `batch-08.mjs` | 142 replacements in batches of 16 to 18 |
| `fach/quality-v4/replacements.mjs` | Assembles them in the shape of `question-upgrades-v3.mjs` |
| `fach/quality-v4/explanations.mjs` | Explanations for the first 65 live questions, wording unchanged |
| `fach/quality-v4/explanations-01.mjs` to `-12.mjs` | Explanations for 227 more |
| `fach/quality-v4/explanation-sets.mjs` | Merges all 292 |
| `fach/quality-v4/alternatives.mjs` | 22 further wordings: 10 keep the original objective, 12 replace weak distractors |
| `fach/quality-v4/integration.mjs` | Class A, B or C for each of the 55 refocused questions |
| `fach/quality-v4/drafts.mjs` | 21 new questions, nine proposed topics |
| `fach/quality-v4/sources.mjs` | New references, keys start with `qv4` |
| `scripts/facharzt-quality-v4/` | Checks, validator, inventory, generator of the review page |
| `docs/facharzt-quality-v4/fach-quality-review.html` | Review page, generated, opens without a server |

## After clinical review

1. Take the decisions exported from the review page. Use only entries with `decision: "approved"` and `current: true`. Check the fingerprints again with `importDecisions` against the current proposals. The export is a record for the person who integrates, nothing reads it automatically.
2. In `fach/data.mjs`, merge approved entries of `upgrades` into the existing lookup. The guard on `originalRevision` stays as it is, so a question changed in the meantime keeps its live text.
3. Add `sources` to `refs`.
4. For approved explanations, attach `byOption` and `learningPoint` to the live question when `originalRevision` equals `q.rev`. The revision does not change, because the question itself does not.
5. `pitfall`, `cognitiveLevel` and `estimatedDifficulty` are new fields. The interface ignores them until someone displays them.
6. New drafts need `q`, `a`, `why` and `source`, as built in `scripts/facharzt-quality-v4/load.mjs`. Those with `proposedTopic` also need an entry in `fach/curriculum.mjs`.
7. Update the counts in existing tests that expect 60 upgrades, then run the full test suite.

## Decisions to take first

- **Refocused questions.** 55 replacements ask for a different decision. `integration.mjs` sorts them:

  | Class | Number | Meaning | Integration |
  | --- | ---: | --- | --- |
  | A | 32 | Same competency, equivalent objective | Same ID, next version |
  | B | 16 | Related competency, changed objective | Same ID and next version after an explicit yes. Otherwise use the alternative, or a new ID |
  | C | 7 | Different assessment | New ID from `newId`. The original ID keeps its objective and takes the alternative wording |

- **Learning progress.** The engine compares ID and revision. `fach/engine/evidence.mjs` counts an attempt only when its `rev` equals the current one. A new wording under the same ID therefore starts without credit, and a learner loses the credit for the old wording. Only the hint that a question was seen before in an exam (`previous` in `fach/exam-engine.mjs`) uses the ID alone. No learner history needs to be moved, and none should be. A test guards this.
- **One text per ID.** An alternative and a rewrite of the same ID exclude each other, except in class C.
- **Competency.** 13 replacements carry `suggestedSkill`, because the new decision fits another competency better. The live value is kept.
- **Key corrections.** Three replacements carry `keyCorrection`. They need explicit approval.
- **Review status.** Set `reviewStatus` only for items that a physician has approved by name.

## Checks

```
node scripts/facharzt-quality-v4/validate.mjs
node scripts/facharzt-quality-v4/validate.mjs --warnings
node scripts/facharzt-quality-v4/inventory.mjs
node scripts/facharzt-quality-v4/workbench.mjs
CI=true node --test tests/facharzt-quality-v4*.test.js
```

`validate.mjs` fails on structural defects: duplicate IDs, missing languages, an answer that is not among the options, missing explanations, unknown references, stale revisions and missing competencies. Long keys, similar wording, absolute wording and differing numbers or units between languages are warnings for an editor. No check shows that a statement is clinically correct.

The tests compare the proposals with the live bank. When someone adds or changes a live objective question, they fail on purpose. Update the inventory (`inventory.mjs --write`), check the affected proposal and build the review page again.

## Review page

`fach-quality-review.html` stores decisions in the browser of the reader and sends nothing. Every decision belongs to a fingerprint of the exact text, the live revision, the sources and the objective class. If one of them changes, the decision shows as outdated and counts as open. No item starts with a decision.
