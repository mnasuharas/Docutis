# Upgrade C · V2 visits

This directory holds 24 upgraded V2 consultations. It does not change the shared engine, the pilot catalogue, the public page or the original compact packs.

## Scope

- `sim-835` to `sim-844`: primary and paediatric visits from the primary pack
- `sim-901` to `sim-914`: infectious, travel and STI visits from the infection pack
- `sim-891` to `sim-900` stay unchanged detailed V2 visits

## Exports

- `index.mjs` exports `v2Visits`
- `evidence.mjs` exports `references(id, today)`
- `spoilers.mjs` exports `spoilers`

All learner text is complete in German, Turkish and English. Imports are static. There is no runtime dependency.

## Validation

```sh
node --test sprechstunde/upgrade-c/visits.test.mjs
node --test tests/*.test.js
```

Every visit remains `clinician review required`. Open points are listed in each visit and in `physician-review-queue.md`.
