# Integration

These 24 visits **replace** short visits with the same id. They do not add to the inventory. Nothing outside this folder is changed on this branch. Base: `codex/wartezimmer-87` at 53c599f (#398).

| Ids | Short version they replace | Needs |
| --- | --- | --- |
| sim-801 to sim-818 | `sprechstunde/pilot/clinic.mjs` (#398) | nothing else |
| sim-829 to sim-834 | `sprechstunde/primary24/` (#399) | #399 merged first |

**Do not enrol before a clinician has decided.** `consultations.html` is public once it reaches main. Start with section 1 of `physician-review-queue.md`. Visits can be enrolled one by one by filtering `v2Visits`.

## Changes elsewhere

Both variants were rehearsed in a throwaway clone and are not part of this branch.

| File | Change |
| --- | --- |
| `sprechstunde/pilot/catalogue.mjs` | Import `v2Visits` and `references` (under another name). Add the visits to `full`, drop the replaced ids from `short`, keep the old short visits in `archive`, route `references()` |
| `sprechstunde/pilot/review.mjs` | In `note`, look up `publications[id]` of this folder last |
| `sprechstunde/pilot/rotation.mjs` | #398 already lists 801 to 818. With #399 add 829, 830, 831, 833 and 834 to `foundation`. 832 stays intermediate |
| `scripts/sprechstunde-public.mjs` | Add `upgrade-b` (and `primary24`) to the allowed folders |
| `tests/sprechstunde-streams.test.js` | `require('../sprechstunde/upgrade-b/visits.test.mjs')` |
| `tests/wartezimmer-integration.test.js` | Counts below. The last test treats 801 to 818 as short visits and has to be replaced, see below |
| `sprechstunde/primary24/primary24.test.mjs` | Its first test stops a silent replacement on purpose. Exempt the ids in `v2Visits` there |
| `sprechstunde/README.md` | Inventory table and counts |
| `consultations.html` | `node scripts/sprechstunde-public.mjs --write` |

| | full | short | total | page size |
| --- | --- | --- | --- | --- |
| #398 today | 48 | 39 | 87 | 1.9 MB (0.70 MB gzip) |
| #398 with 801 to 818 replaced | 66 | 21 | 87 | 2.9 MB |
| #398 and #399, all 24 replaced | 80 | 31 | 111 | 3.0 MB (1.13 MB gzip) |

~~~js
// catalogue.mjs, variant with #398 only
import { v2Visits } from '../upgrade-b/index.mjs'
import { references as upgraded } from '../upgrade-b/evidence.mjs'
const replaced = v2Visits.filter(d => clinic.some(c => c.id === d.id))
export const full = validatePack([...simulations, ...commonVisits, ...rareVisits, ...replaced])
export const short = validateShort([...illustrated, ...rare, ...common, ...more, ...extra])
const archive = new Map([...previous, ...clinic].map(d => [d.id, d]))
// first lines of references()
if (v2Visits.includes(d)) return upgraded(id, today)
~~~

With #399, add `primaryFull` and all of `v2Visits` to `full`, and `primaryShort.filter(d => !upgradedIds.has(d.id))` to `short`. Put the six replaced primary care visits in `archive` only if #399 was public before this replacement.

## Logs already begun

`resolveVisit` sends a version 1 log to the archive. Without `clinic` in the archive, a learner who started the short sim-801 would meet a V2 visit with a V1 log. In the rehearsal all 18 begun short logs could be finished with the old text and restarted as V2. Replace the last test of `wartezimmer-integration.test.js` with one that checks exactly this: open a version 1 log for each `clinic` visit, finish it, compare the result text, then call `again()` and expect version 2.

## Worth knowing

- sim-808 and sim-816 are urgent. They have `delayDays: 0` and no waiting stage. The hospital calls the same evening.
- Publication keys start with `u`. They do not occur in the registers on #396, #398 to #402, `cc/wz-v2-upgrade-a` or `grok/wz-v2-upgrade-c` (checked on 1 January 2027). Ids do not overlap with these branches either, apart from the replaced ones.
- `spoilers.mjs`, `check-sources.mjs` and `source-sections.json` are for tests only. The learner page must not import them.
- The page grows by about half. Loading visits on demand would be a separate change.
- Chrome was not available. The layout of these visits has not been seen in a browser. Run `tests/sprechstunde-pilot-browser.test.js` after enrolment.

## Checks in this folder

~~~sh
node --test sprechstunde/upgrade-b/visits.test.mjs
~~~
