# Integration

This folder changes nothing outside itself. Base: `codex/wartezimmer-87` at 53c599f (#398). The steps below were rehearsed in a separate clone and are not part of this branch. There the Sprechstunde and Wartezimmer tests passed with 107 visits (see the pull request for the counts).

**Do not enrol before a clinician has decided.** `consultations.html` is public once it reaches main. Start with section 1 of `physician-review-queue.md`. Visits can be enrolled one by one by filtering `systemicVisits`, then adjust the counts.

| File | Change |
| --- | --- |
| `sprechstunde/pilot/catalogue.mjs` | Import `systemicVisits` from `../systemic20/index.mjs`, add `...systemicVisits` to `full`, inventory 87 → 107. In `references()` use the library from `../systemic20/publications.mjs` for these visits |
| `sprechstunde/pilot/review.mjs` | Look up `systemic[id]` after `rare[id]` in `note` |
| `scripts/sprechstunde-public.mjs` | Add `systemic20` to the list of allowed folders |
| `tests/wartezimmer-integration.test.js` | Add `...ids(871,20)`, full 48 → 68, seen 87 → 107 |
| `tests/sprechstunde-pilot-browser.test.js` | Full inventory 87 → 107 |
| `tests/sprechstunde-streams.test.js` | `require('../sprechstunde/systemic20/visits.test.mjs')` |
| `sprechstunde/README.md` | Inventory table and counts |
| `consultations.html` | `node scripts/sprechstunde-public.mjs --write`, grows from 1.9 to 2.7 MB |

## Worth knowing

- `sprechstunde/pilot/rotation.mjs` needs an editorial entry. Without it all twenty count as intermediate and common. Suggested teaching level: foundation 883, advanced 872, 873, 874, 876, 877, 881, 884, 889, 890. Suggested case mix: uncommon 871, 873, 877, 878, 879, 880, 883, 888, 889, all others rare.
- Publication keys are unique across the other three registers, except `fidap`, which is identical in `rare/publications.mjs`.
- The page size matters for offline use. Loading visits on demand would be a separate change.
- The service worker and the release notes follow the usual release steps and were not touched.
- Pictures are not wired in. An approved candidate needs its own figure entry, credit line and consent record.

## Checks in this folder

~~~sh
node --test sprechstunde/systemic20/visits.test.mjs   # includes cited places, evidence map and candidate list
node sprechstunde/systemic20/evidence.mjs --write    # rebuild EVIDENCE.md after a text change
~~~
