# Integration guide

For the developer who connects the engine to the Guided Dermoscopy interface. The engine has no interface, no storage and no network access. Nothing in production loads it yet.

Try it first:

- `node dermoscopy-engine/example-session.js` prints every object shown below.
- Serve the repository, for example with `python3 -m http.server`, and open `/dermoscopy-engine/demo.html`. This page is for testing only.

## Script order

Load `pattern-data.js` and the case records first, then:

```html
<script src="dermoscopy-engine/bibliography.js"></script>
<script src="dermoscopy-engine/knowledge-base.js"></script>
<script src="dermoscopy-engine/structure-comparisons.js"></script>
<script src="dermoscopy-engine/evidence.js"></script>
<script src="dermoscopy-engine/pathways.js"></script>
<script src="dermoscopy-engine/questions.js"></script>
<script src="dermoscopy-engine/feedback.js"></script>
<script src="dermoscopy-engine/performance.js"></script>
<script src="dermoscopy-engine/eligibility.js"></script>
<script src="dermoscopy-engine/pilot-map.js"></script>
<script src="dermoscopy-engine/engine.js"></script>
```

Load them only on `guided.html`. They must not join the first load of the home page, which has a size budget. The service worker list also needs these files for offline use. `audit-cases.js`, `build-bibliography.js` and `example-session.js` are Node scripts and are never loaded in a browser.

## Public API

All functions belong to `window.DOCUTIS_DERMOSCOPY_ENGINE`. Sessions are frozen plain objects. Every change returns a new session, so keep the returned value.

| Function | Input | Output |
|---|---|---|
| `createSession(context)` | context object, see below | session |
| `getAvailablePathways(context, language?)` | context | eight pathways, one marked `suggested` |
| `getNextQuestion(session, language?)` | session | question, or `null` at the end |
| `getScreen(session, language?)` | session | all questions of the current screen, or `null` |
| `submitObservation(session, observation)` | `{ questionId, value, confidence? }` | new session |
| `goBack(session)` | session | session that points to the previous answered question |
| `goTo(session, questionId)` | session, id | session that points to this question |
| `getProgress(session)` | session | pathway, counts, screens, `complete`, `stopped`, `removedByLastChange` |
| `resetSession(session)` | session | same context, no answers |
| `getStructure(id, language)` | structure id or known term | full entry with references |
| `getRecognitionTips(id, language)` | structure id | definition and tips without diagnoses. Safe before an answer |
| `getComparison(a, b, language)` | two ids, any order | comparison, or `null` |
| `getCaseEvidence(record, patternLibrary?)` | full case record | case evidence without diagnosis |
| `revealCase(evidence, record)` | evidence, record | evidence plus diagnosis teaching |
| `getEducationalFeedback(session, evidence?, options?)` | session, evidence | feedback |
| `validateEvidence(item)` | one evidence statement | `{ valid, errors }` |
| `getEligibleCases(registry, options?)` | full case records | cases of class A or B |
| `classifyCases(registry, options?)` | full case records | all cases with class, gaps and leakage flags |
| `findRelatedCases(structureIds, registry, options?)` | ids, records | up to five cases that share a documented structure |
| `getPilotCase(caseId, language)` | pilot id | teaching map of the case |
| `createAttempt(data)` | see "Performance" | attempt record |
| `summarisePerformance(attempts)` | attempt records | summary |
| `toHistoryContract(attempt, token)` | attempt | object for the history layer |

Changes to the suggested API: `getCaseEvidence` and `revealCase` were added so that reading evidence and revealing a diagnosis are two separate steps. `getScreen`, `goTo` and `classifyCases` were added for the interface and the audit.

## Context

```js
engine.createSession({
  caseId: record.id,
  anatomicalSite: record.patientContext.anatomicalSite, // free text or a site code
  modalities: record.images.map(image => image.type),    // must contain "dermoscopy" when given
  polarisation: "unknown",                                // "polarised" | "non_polarised" | "unknown"
  depth: "routine",                                       // or "deep"
  language: "tr",                                         // "en" | "tr" | "de"
  requestedPathway: null                                  // a pathway id forces that path
});
```

Any other field is dropped, and its name appears in `session.ignoredContextFields`. Do not pass whole case records. An unknown site starts the neutral general pathway and adds one question about visible site signs.

## Question

```json
{
  "id": "acral-lines", "type": "multiple", "level": 2,
  "screen": { "id": "structures", "title": "Structures" },
  "text": "Which line pattern do you see?", "hint": null, "structureId": null,
  "options": [{ "id": "parallel-furrow-pattern", "label": "Parallel furrow pattern", "exclusive": false, "structureId": "parallel-furrow-pattern" }],
  "states": [{ "id": "unsure", "label": "Unsure" }],
  "optional": false, "previousAnswer": null
}
```

`type` is `yes_no`, `single` or `multiple`. Every question also accepts the three states `unsure`, `not_assessable` and `not_applicable`. An option with `exclusive: true` ("None of these") cannot be combined.

The questions of one screen can depend on each other. Submit them one at a time and call `getScreen` again after each answer.

## Learner response

```js
session = engine.submitObservation(session, { questionId: "acral-lines", value: "parallel-furrow-pattern", confidence: "high" });
session = engine.submitObservation(session, { questionId: "acral-areas", value: ["irregular-blotch"] });
session = engine.submitObservation(session, { questionId: "symmetry-colour", value: "unsure" });
```

A stored answer has `kind: "learner_observation"` and `evidenceLevel: null`. It also keeps `firstValues`, `firstStatus` and `revisions`, so first attempts stay visible after a change. When an earlier answer changes, answers that no longer fit are removed and listed in `getProgress(session).removedByLastChange`. Tell the learner when that happens.

## Feedback

```js
let evidence = engine.getCaseEvidence(record);                 // no diagnosis inside
let feedback = engine.getEducationalFeedback(session, evidence);
// after the learner has committed to a diagnosis:
evidence = engine.revealCase(evidence, record);
feedback = engine.getEducationalFeedback(session, evidence, { relatedCases });
```

| Group | Meaning | Counts as error |
|---|---|---|
| `confirmedObservations` | selected and documented as clearly visible | no |
| `missedDocumented` | documented as clearly visible, asked, not selected | missed |
| `contradicted` | selected, but recorded as not visible | yes |
| `agreedAbsences` | not selected and recorded as not visible | no |
| `probableObservations` | recorded as probable | no |
| `uncertainObservations`, `unassessable` | learner answered "unsure" or "cannot be assessed" | no |
| `notJudged` | the record is silent, or the learner was more specific than the record | no |
| `notAsked` | documented, but the path did not ask | no |
| `documentedUncertain` | the record itself is uncertain | no |

`distinctions` holds up to three comparisons, `revisionTopics` the structures to revise, `limits` the reasons for caution. `differential`, `relatedCases` and the case notes are filled only after `revealCase`. The texts of `differential` come from the English record. Translate them with the existing case dictionaries, as `guided-data.js` does.

Always show `limits` and `disclaimer`.

### New in 2.2

All additions are optional. Existing fields, ids and groups keep their meaning.

- `code` of a `notJudged` row can be `documented_as_alternative`, `other_frame`, `clinical_only` or `frame_limited` besides `not_judged` and `confirmed_general`. `message` already explains the reason.
- `basis` is `record_pattern`, `record_text` or `publication`. `source` holds the DOI with figure and the record path.
- `teaching` is `null` before the reveal. Afterwards it holds `clue`, `commonMistake`, `limitation`, `confusedWith`, `distinction` and `check` in the requested language.
- `getRecognitionTips(...).lookalikes` lists similar structures by name. It names no diagnosis and is safe before an answer.
- `getCaseEvidence(...).context` lists structures that cannot be judged in this frame. They are no findings.
- `acral-lines` accepts several patterns. A single string still works. `no_order` is exclusive.
- With `presentation: "cards"`, up to one text question without `structureId` follows the cards: `nail-regularity`, `keratin-signs` or `vascular-checks`.
- A finding from a publication or a record text has `casePatternId: null` and a `sourceStatementId`. It stays at level 3 even if the case is reviewed later; a reviewer adds the pattern to the case file instead.

## Errors

Invalid input throws `engine.EngineError` with a `code`.

| Code | Cause |
|---|---|
| `INVALID_SESSION` | not a session of this version; start a new one |
| `INVALID_CONTEXT`, `UNKNOWN_PATHWAY`, `NO_DERMOSCOPY` | wrong context |
| `UNKNOWN_QUESTION`, `QUESTION_NOT_ACTIVE` | wrong or outdated question id |
| `INVALID_ANSWER` | unknown option, several options for a single choice, or "None" combined |
| `INVALID_EVIDENCE` | evidence of another case, or not built with `getCaseEvidence` |

`getStructure` and `getComparison` return `null` for unknown ids.

## Data schemas

**Structure:** `id`, `canonicalId`, `name`, `synonyms`, `descriptiveTerm`, `traditionalTerm`, `family`, `anatomicalLocations`, `definition`, `recognition`, `whereToLook`, `commonMistake`, `similarStructures`, `distinguishingFeature`, `associatedDiagnoses`, `limitation`, `explanation`, `specificity` (`non_specific`, `supportive`, `strong_in_context`), `polarisedOnly`, `variantOf`, `composedOf`, `overlapsWith`, `difficulty`, `referenceIds`, `evidenceStatus`, `reviewStatus`, `questionEligible`, `caseFeedbackEligible`.

**Comparison:** `structures`, `inCommon`, `keyDifference`, `recognitionTip`, `frequentError`, `limitation`, `relevantDiagnoses`, `referenceIds`.

**Case finding:** `structureId`, `canonicalId`, `casePatternId` or `sourceStatementId`, `status` (`present`, `probable`, `uncertain`, `absent_in_frame`), `weight`, `imageId`, `level`, `clinicianReviewed`.

If `distinguishingFeature` is `null`, use the comparisons of that structure. `getStructure(...).comparisons` lists the pairs.

## Translations

Each text is stored as `{ en, tr, de }` next to its data. API functions return one language, and an unknown language falls back to English. Ids never change with the language, so the language can be switched in the middle of a session. The engine does not touch `locale.js` or the German dictionaries.

## Evidence rules for the interface

- Never show `associatedDiagnoses`, `commonMistake`, `limitation` or the source article before the answer. Use `getRecognitionTips` for hints.
- Never write "absent" for `notJudged`.
- Show `evidenceLabel` next to case findings. All are unreviewed today.
- Show `explanation` as general background, not as a fact about this case. Show its `status` when it is `proposed` or `uncertain`.
- Do not draw a region unless a finding has level `spatial`.
- Titles, alternative texts and captions of some cases hint at the diagnosis. See [CASE-ELIGIBILITY.md](CASE-ELIGIBILITY.md).

## Working with guided-data.js

- `DOCUTIS_GUIDED_DATA.ids` and `DOCUTIS_DERMO_PILOT.ids` hold the same ten cases. A test compares them.
- `DOCUTIS_GUIDED_DATA.load` returns a view for the interface. The engine needs the full record from `DOCUTIS_LOAD_CASE_RECORD(id)`.
- `guided-data.js` shows clearly visible structures from the list in `guided-patterns.js`. The engine also uses `not_visible`, `probably` and `uncertain`.
- Keep the diagnosis options of `guided-data.js`. The engine does not ask for a diagnosis. Pass the chosen and correct option ids to `createAttempt`.

## Working with pattern-data.js

- A structure with `canonicalId` uses the same id as the existing pattern. Only these can receive case feedback, because case links use canonical ids.
- `DOCUTIS_DERMO_KB.canonicalNotCovered` explains the one dermoscopic pattern that is left out.
- A new canonical pattern becomes usable when `knowledge-base.js` gets an entry with the same id and `canon: true`, and a question offers it.

## Performance

```js
const attempt = engine.createAttempt({
  caseId: record.id, lesionId: window.DOCUTIS_LESIONS.idOf(record.id), mode: "guided", previousAttempts: 0,
  feedback, diagnosis: { chosen: "option-1", correct: "option-0" }, confidence: "high"
});
const summary = engine.summarisePerformance([attempt]);
```

The summary separates guided from blind work and first from repeat attempts. It lists recognised, missed, uncertain, incorrect, unassessable and not judged structures, calibration by confidence, and `highConfidenceErrors`. Show the last list first.

The engine stores nothing. `toHistoryContract` returns fields that fit `DOCUTIS_HISTORY.append`. The integration layer adds the `source` and decides about storage. Guided work becomes a `hint` event with `blindEligible: false`, so the case no longer counts as a blind first attempt afterwards. Check `DOCUTIS_HISTORY.status(caseId)` before you use mode `blind`.

## Suggested integration order

1. Load the scripts on `guided.html` and add them to the service worker list.
2. Replace the fixed assessment step by a loop of `getScreen` and `submitObservation`.
3. Show the feedback groups, then the diagnosis choice, then call `revealCase`.
4. Connect `createAttempt` to the history layer.
5. Have a clinician review the content before release. The engine text is a draft in all three languages.
