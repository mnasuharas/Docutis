# Primary care and paediatric dermatology

Based on PR #398, `codex/wartezimmer-87` at `53c599ffbae23e3f41c0cb246ea243670e345b9e`.
All 24 encounters are fictional, text only and marked `clinician review required`. The scenarios,
timelines and results are teaching examples. No photo, approval, scoring entitlement or deployment is included.

## Coordinator handoff

1. Import `full` and `short` from `../primary24/index.mjs` into the pilot catalogue under distinct names.
   Append to their respective validators once. The inspected base would go from 48 to 56 V2 and
   from 39 to 55 compact visits, for 111 unique IDs. Recount if intervening packs land.
   Update the inventory guard and associated integration expectations together.
2. Route the new full visits to `references(id, today)` in `evidence.mjs`. Pass an ISO calendar date.
   The compact projection already provides its own source URLs on reveal. The evidence matrix groups
   clinical reading by encounter. Editorial choices are interpretations, never guideline quotations.
   Use `levels[id]` for rotation (foundation 0, resident 1, advanced 2). Compact v1 has no level field.
   Keep the metadata and clinical sources out of the intake.
3. Include the primary24 directory in the learner packager's module allowlist when connecting the catalogue.
   Follow only imports reachable from the learner entry. Exclude tests and editorial notes.
   Regenerate the page, check the offline version and run routing, replay, projection and browser tests.
   No changes to those shared files are part of this draft.

## Decision boundaries

The audit compared the 87 opening complaints, diagnoses and management decisions. Existing 721, 731,
744 and 818 retain adherence, molluscum, seborrhoeic keratosis and classic keratosis pilaris.
The new visits distinguish acute painful photophobia (822) from facial treatment expectations (007),
infant fold disease with new feeding problems (827) from adult intertrigo (725), and facial shaving spread
(829) from plantar pressure pain (730). Friction under protective gear (831) and steroid-associated
follicular itch (832) differ from scarring inflammatory acne (001).

V2 covers eyelid growth, painful red eye, growing soft tissue mass, generalised itch, eyelid plaques,
a new scalp nodule, nappy dermatitis and nodular prurigo. The two urgent visits offer triage immediately.
Delayed results in 823 and 824 affect the dialogue only when ordered. Visits 825 and 828 include a
counselling decision. Compact encounters use independent action and rationale choices with an unscored debrief.

## Validation from the repository root

```sh
node --test sprechstunde/primary24/primary24.test.mjs
node --test sprechstunde/*/*.test.mjs sprechstunde/engine/tests/*.test.mjs
node scripts/sprechstunde-public.mjs
```

The local suite checks both native contracts alongside the pilot, all choices in DE/TR/EN, missed
questions, late results, clinical source keys and disclosure boundaries. The public check verifies
the existing page is unchanged. The shared clinical workbench does not register this pack automatically.
Review the questions in each V2 visit's `gaps` and check local referral pathways before approval.
