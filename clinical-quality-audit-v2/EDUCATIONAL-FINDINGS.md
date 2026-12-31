# Decision quality

## Reproduction

`validators/replay.mjs` exercises real session functions without browser automation, raw storage edits or security probes. From a fresh session use examine, select a01, r01 and high confidence, commit and reveal when pending. Acknowledge the available result. Repeat with no questions, all questions, and then all subsets. Reading the result requires no demonstrated knowledge. There is no pass mark.

12 cases × 3 languages × 8 subsets in source order × 3 actions × 3 reasons × 3 confidence levels = 7,776 read paths. All 972 zero-question paths reached read. For **each** visit-language group, the 216 selections produced one feedback string and one discussion. Three distinct next IDs occurred. This is real routing by stated rationale, without a corresponding clinical response. It cannot be interpreted as an ability estimate.

- **E01 P1**  `sprechstunde/shared/contract.mjs:105,109` selects fixed strings. `sprechstunde/ui/index.mjs:343–350` recalls the decision. Recalling it does not explain an omitted safety step. Compare emergency a03 with a01 and demand a targeted challenge.
- **E02 P2**  `sprechstunde/engine/encounter.mjs:28–35` permits examination before any question and stops further history. `sprechstunde/pilot/session.mjs:50–65` counts acknowledgement. `sprechstunde/pilot/app.mjs:89–99` adds the full note. Distinguish elicited facts, case-author additions and unknowns. Never force a history quota before triage.
- **E03 P2**  `sprechstunde/ui/index.mjs:257–267` uses one radio group per decision component. Sim-010 actions run concurrently and sim-011 offers three ways of arranging prompt evaluation. Ask for priority plus parallel tasks. For sim-005 ask which observation would falsify the first explanation.

## Assessment limits

All twelve use three questions, actions and reasons. Reflection wording varies and several distractors are clinically defensible. Repeating the first options is enough to finish. The dominant issue is absence of a consequence for a poor choice. Confidence adds a selection without changing this discussion. The two-level What If reveal costs another interaction. Keep it for self-explanation, but surface urgent contingencies without an extra expansion.

The largest action length ratio was 51/28 characters, Turkish sim-010, a03 versus a01. No correctness key exists, so length-to-correctness bias cannot be calculated. None of the inspected opening complaints or reflection prompts explicitly named the target diagnosis. “Pickel” provides a strong natural cue. The emergencies deliberately telegraph urgency. Do not make them difficult by concealing red flags.

|Learner|Useful today|Missing performance task|
|---|---|---|
|First year|Describe lesions and ask respectful histories.|Name one missing fact before showing the model note.|
|Intermediate|Compare two processes and order investigations.|Predict what an inadequate sample can establish.|
|Advanced|Notice occupational, medication and household context.|Justify escalation, contraindications and a measurable return plan.|
|Facharztprüfung|Discuss uncertainty with a supervisor.|Defend a disposition, then revise it under a counterfactual. Require a spoken justification before disclosing an examiner prompt.|

These are expert-style design judgements. No resident outcomes or psychometric validation were measured.
