# Integration notes for sprechstunde/infections24

This folder is a draft addition. It is not wired into the waiting room.

## What is here

- `sim-891.mjs` to `sim-900.mjs`: detailed V2 visits, same contract as `shared/contract.mjs`.
- `sim-901.mjs` to `sim-914.mjs`: compact V1 visits, same contract as `compact/contract.mjs`.
- `index.mjs`: exports `v2Visits`, `compactVisits` and `visits`.
- `sources.mjs`: publication register and per-visit source keys for the V2 visits.
- `spoilers.mjs`: diagnosis words that must not appear before the discussion.
- `visits.test.mjs`: local checks. Run with `node --test sprechstunde/infections24/visits.test.mjs`.
- `photo-candidates.json` and `photo-rejected.json`: metadata and links only. No image files. Candidates are not approved for publication.

## How to wire later

Do this only after physician review. This draft does not change the live catalogue.

1. Import `v2Visits` into the full pack in `pilot/catalogue.mjs` and `compactVisits` into the short pack.
2. Raise the inventory count only after those imports are in place. The current catalogue expects 87 visits.
3. Add the visits to rotation only if the waiting-room owner wants them in the daily mix.
4. Extend `references()` so V2 visits in this folder resolve `sources.mjs`. Compact visits already carry HTTPS source URLs.
5. Merge `spoilers.mjs` into the content checker if the shared checker is used for these IDs.
6. Do not add photographs until licence, consent, privacy and clinical review are separately approved.
7. Keep `consultations.html`, `sw.js`, global tests and shared engine files unchanged until that wiring change is reviewed.

## Review boundary

Every visit remains `clinician review required`. Passing the local tests is not clinical approval. Histories are fictional. No patient consent and no clinical outcome is claimed.
