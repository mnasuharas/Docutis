# Staged acne · work in progress

Read-only comparison at `6112210cbe72359fc5dc363728e3d5850313d9d2`, separate from the main scorecard. Only sim-001 is registered in this snapshot, per `sprechstunde/simulations/index.mjs:1–3`. No clinical approval. The same [oral proposals](../facharzt-questions/pruefung.md) and V001.1–3 can be used as external challenges, not assertions about this patient.

**Product question substantially repaired.** In `sprechstunde/simulations/sim-001.mjs:17–46,78–91`, q03 opens m01 with adapalene 0.1% and benzoyl peroxide 2.5%, tube size, route, evening instructions, prescription age and remaining quantity. q04 and q05 open after q03. q06–07 separate irritation on non-use days from exfoliation. q08 identifies a past unaccompanied antibiotic. q09, q11 and q14 address reproductive safety, burden and a wedding deadline. The actual first application and dates of the three-week interruption are still uncertain. Fourteen weeks since prescription and two weeks of reported frequency cannot establish total exposure. A counterfactual rinse-off product requires a different card.

## Probe

`validators/v2-probe.mjs` reads Git objects in memory. It runs the actual staged engine and view projection. Inspecting e01 is enough to open decisions. For each language and six d02 choices, commit d01.a01, that d02 choice, d03.a01+a02 and d04.a01, resume and commit d05.a02. Repeat without q09, with q09 before, and with q09 immediately after d02. These are 54 traces and 18 comparison rows, plus the independent q03 probe. No calendar time or therapeutic effect is inferred. The output is [v2-replay.json](../v2-replay.json).

- Without history all 18 paths reached done. Unlike v1 the report identifies missed questions and compares options. There are two scene hashes per language. Only a04 has its own scene. In the other five, the oral-only route receives the same return story as topical therapy.
- `sprechstunde/engine/encounter.mjs:31–47` records late events. `sprechstunde/shared/contract.mjs:243–249,263–267` grades against current state. The earlier safety mistake is masked at option level even though late questions can be identified separately.
- `sprechstunde/shared/contract.mjs:230–233` and `sprechstunde/ui/index.mjs:74,102` expose the indication on q03. This is realistic packaging but inconsistent with the blinding aim in `sprechstunde/PROGRESS.md:13`. The first differential options also name diagnoses. Distinguish an evidence-gathering exercise from unaided recall.

## Additional score · 72/100 before P0 override

Accuracy 14/20 for an incomplete safety explanation despite correct active ingredients. Depth 14/15 for two visits, adherence and psychosocial context. History 8/10 for residual timing and intent gaps. Examination 9/10 for morphology, scars and distribution, with editorial severity calibration pending. Differential 9/10 for meaningful alternatives despite early indication. Treatment 9/10 for detailed regimen options, losing continuity at return. Safety 3/10 for renewed pregnancy and switching gaps. Feedback 3/10 for retroactive credit and a common return story despite individual comments. Language 3/5 for shared overstatement and unclear intent. **Hold for physician assessment of V2-1.** No claim that the fictional patient is pregnant or that a prescription was issued.

### V2-1 · P0 · line 182 · AB DX IS

> The obvious choice if isotretinoin is not wanted or reliable contraception is lacking.

The return visit favours doxycycline plus continued adapalene/BPO specifically when contraception is unreliable. Pregnancy status is unresolved at follow-up. A learner can infer that avoiding oral isotretinoin makes this combination safe during possible pregnancy.

Remove the shortcut. Establish current status and plans again before either drug. Review concurrent drugs and prior antibiotic exposure. **Test**  With q09 skipped or only a visit-one history, do not label the combination an unconditional alternative. Test pregnancy, planning and unknown separately.

### V2-2 · P1 · line 190 · AC DX IS

> die Tuben sind leer

Five first-visit regimens collapse into one exposure history, including oral doxycycline alone. An oral-only history acquires empty tubes. Doxycycline can be added to itself or a stopped topical described as continuing.

Carry the actual regimen, duration, interruptions and last doses into the second visit. Reassess before extending antibiotics. **Test**  Compare d02.a02, a03 and a05. No identical continuation text. No implicit tetracycline overlap with isotretinoin.

### V2-3 · P1 · line 55 · AB IS

> kein Kinderwunsch

q09 denies present pregnancy but does not explicitly answer the planning question. The structured note asserts no plans. An unanswered contraindication check becomes a negative.

Split pregnancy, intent and contraception. Record unanswered fields as unknown. **Test**  Answer present pregnancy only. Plans must remain unknown in all three notes.

### V2-4 · P1 · line 160 · IS

> not: { asked: ['q09'] }

The isotretinoin grade uses the final history. Asking q09 after the decision upgrades unsafe to conditional. The grade credits information unavailable when the choice was made.

Snapshot prerequisites at commitment and show later recovery separately. **Test**  Commit d02.a04, then ask q09. Keep original unsafe judgement alongside a late correction.

### V2-5 · P1 · line 208 · IS DX

> Schwangerschaftstests vor und während der Behandlung

The dedicated safety statement stops at treatment. It omits post-treatment prevention and testing. A trainee may end precautions with the last dose.

Complete the product-specific prevention programme including the month after treatment and check for tetracyclines. **Test**  Ask the learner about precautions and testing after discontinuation. Require explicit handling of the one-month window.

### V2-6 · P2 · line 83 · AB

> Akne mit Komedonen, Papeln und Pusteln

q03 alone shows the named diagnosis in a medication indication before examination. The explicit indication anchors the differential task.

Reveal ingredients and strength, reserving unneeded indication wording for the debrief or declare this a known-diagnosis task. **Test**  Inspect q03 before examination in each locale. Do not hide the actual product information needed for safety.

### V2-7 · P2 · line 166 · AB AC

> [2, 3]

Four counselling items carry supported labels but only three may be selected. One clearly implausible option advises thicker application for burning. A full safe bundle cannot be expressed. Rejecting absurd options needs little reasoning.

Separate mandatory safety advice from two prioritised counselling items and replace caricatures with credible alternatives. **Test**  Check attainable coverage of all safety essentials without counting unselected valid extras as mistakes.

## Proposed shared wording

- DE · „Vor der nächsten Therapie sind eine mögliche Schwangerschaft, Kinderwunsch und die zuletzt eingenommenen Medikamente erneut zu klären. Fehlende sichere Verhütung macht diese Kombination nicht automatisch geeignet.“
- TR · “Yeni tedavi kararı öncesinde gebelik olasılığı, gebelik planı ve son kullanılan ilaçlar yeniden sorgulanmalı. Güvenilir korunmanın olmaması bu kombinasyonu kendiliğinden uygun kılmaz.”
- EN · “Reassess possible pregnancy, pregnancy plans and recent medicines before selecting further treatment. Unreliable contraception alone does not establish that this combination is suitable.”

Q09 documentation pending a separate answer — “Kinderwunsch nicht eindeutig geklärt” / “Gebelik planı netleştirilmedi” / “Pregnancy plans not established”. In the prevention explanation include the post-treatment phase — “Verhütung bis einen Monat nach Therapieende und abschließender Schwangerschaftstest nach einem Monat” / “Tedavi bitiminden sonra bir ay daha korunma ve birinci ayda son gebelik testi” / “Continue contraception for one month after completion and include the final pregnancy test at one month”. Review the full programme with the supervising physician. [IS, DX and AB](../SOURCE-VERIFICATION.md).
