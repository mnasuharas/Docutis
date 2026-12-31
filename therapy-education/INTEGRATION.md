# Integration

The module is isolated. Nothing outside `therapy-education/` was changed, and nothing in Docutis links to it.

**After a merge into `main` this folder is reachable by its direct address on the public site**, because `_config.yml` publishes every folder that is not excluded. It is marked `noindex` and is not in the navigation, but it is not private. To keep it unpublished until the clinical review, add `therapy-education` to the exclusion list through `scripts/pages-exclude.js` before merging. That file belongs to the existing build and was therefore not edited here.

## Interface

```js
import { getMedication, getConditionTherapy, getTreatmentFailureExercise, getRelevantSafetyChecks, getEvidence, getReviewStatus, SCHEMA_VERSION } from "./therapy-education/api.mjs";
```

Unknown ids return `null`. Every call returns a copy, so callers cannot change the content.

| Function | Returns |
|---|---|
| `getMedication(id)` | Profile with `inn`, `cls`, `route`, `supply`, `uses[]` (`condition`, `status`, `note`) and claims such as `dose`, `contra`, `preg`. A missing field means "not verified", never "none". |
| `getConditionTherapy(id)` | Goal, `assess`, `options[]` with `role` and licensing status, `avoid`, `monitor`, `fail`, `reconsider`, `practice`, `differences`, fictional `doc` example |
| `getTreatmentFailureExercise(id)` | Blind exercise. `{ reveal: true }` adds the solution; use it for authoring only. |
| `getRelevantSafetyChecks(id)` | For a medication, condition or exercise: contraindications, interactions, pregnancy, baseline tests and monitoring per medication |
| `getEvidence(id)` | Sources of an item, or one source, with `state` `current`, `expiring` or `expired` |
| `getReviewStatus(id)` | `{ id, status, verified, approvedBy }`; `approvedBy` is always `null` in this version |

Also exported: `getDecisionExercise`, `getTopic`, `getComparison`, `getRelated`, `startFailureSession`, `startDecisionSession`, `search(query, lang)`, `compare(ids, conditionId)`, `list(kind)` with `medication`, `condition`, `topic`, `comparison`, `failure`, `decision`.

A claim is `{ basis, refs: [{ source, locator }], de, tr, en }`. `basis` is `source`, `calculated`, `general` (no reference, no numbers) or `fiction` (case text).

## Stable ids

Ids never change meaning and are never reused. Conditions and medications use words (`plaque-psoriasis`, `calcipotriol-betamethasone`), exercises use neutral numbers (`tf-01`, `td-01`, `tv-01`) so that an address does not give away the answer. `SCHEMA_VERSION` rises in its first number when a field is removed or changes meaning.

## Connect other modules later

- **Sprechstunde:** call `getRelevantSafetyChecks(id)` after the learner has committed to a treatment, never before, since it narrows the diagnosis. Map diagnosis ids to condition ids in a separate file owned by that module.
- **Case library:** link a revealed case to `#c-<condition>`. Do not link from an unanswered case.
- **Own interface:** `createApi(content)` in `engine/api.mjs` and the sessions in `engine/session.mjs` have no DOM and no storage. `mount(api, document, { storageKey })` renders the full interface into an element with the id `app`.
- **Review workflow:** a clinical approval needs its own field and process. The validator rejects any status other than `clinician review required` until that is defined.

## Storage

One `localStorage` key, `docutis-therapy-v1`: language, appearance and completed exercise ids. The written reasoning in comparison exercises is not stored.
