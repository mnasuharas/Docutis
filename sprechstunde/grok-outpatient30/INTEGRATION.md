# Grok outpatient 30 · isolated V2 pack

This directory holds 30 new V2 consultations, `sim-921` to `sim-950`. It does not change the shared engine, registry, public page, CSS, service worker or existing packs.

## Base

Branch from `codex/wartezimmer-175-full-v2` at `1bc2b01` (PR #408). Open PRs #409 to #412 correct existing visits and do not occupy `sim-921` to `sim-950`.

## Exports

- `index.mjs` exports `v2Visits`
- `evidence.mjs` exports `references(id, today)`
- `spoilers.mjs` exports `spoilers`

## Local registration example

Do not commit this wiring. In an isolated copy only:

```js
import { v2Visits } from './sprechstunde/grok-outpatient30/index.mjs'
import { references } from './sprechstunde/grok-outpatient30/evidence.mjs'
// append v2Visits to the catalogue after the 175 baseline
// map references(id, today) beside the existing source lists
```

Then regenerate `consultations.html` with `node scripts/sprechstunde-public.mjs --write`.

## Validation

```sh
node --test tests/sprechstunde-grok-outpatient30.test.js
```

Every visit remains `clinician review required`.
