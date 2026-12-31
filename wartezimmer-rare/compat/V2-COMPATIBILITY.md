# Compatibility with Sprechstunde V2

**Target:** `cc/sprechstunde-v2`, commit `0a1385afe5fcaedf801c1ea9afc1cbd8625c142e` (PR #388, not merged). Checked again on 31 December 2026 before this pull request: still the newest commit of that branch.

The branch base is `main` at `725cfbd`, which does not contain Sprechstunde V2. `compat/` therefore holds seven unchanged files from that commit (`source.json` lists them with SHA-256). Tests compare them on every run. Nothing outside `wartezimmer-rare/` is touched.

## What was checked

| Requirement of V2 | Result |
|---|---|
| `validatePack` accepts the 12 drafts | passes |
| `contentProblems`: three languages, equal numbers, no diagnosis before the discussion, sources, wording, length of choices | no problem in 12 visits |
| `replay` and `viewFor` for a full and a bare course, and for each reachable choice | passes |
| The per-visit tests of `sprechstunde/simulations/completeness.test.mjs` | same code, only names changed, all pass |
| Own addition: each cited section exists in the cited article | passes |

## What V2 does not have

- **Pictures.** The contract has no picture field. `simulations/photo-slots.json` lists the proposed picture places separately, with an obligatory label that the photo shows a different, real patient. Showing a photo before the diagnosis needs a change to the V2 contract, which belongs to its owner.
- **Skill names.** V2 knows six skills. Rare-disease visits use the closest one.

## Integration once V2 is in main

1. Import `drafts` from `wartezimmer-rare/simulations/index.mjs`. The visits import `../compat/simulations/format.mjs`. Change that path to the V2 file and delete `compat/`.
2. Merge `simulations/publications.mjs` into `publications` in `sprechstunde/simulations/evidence.mjs`. Keys were chosen without a clash at `0a1385a`. Check again.
3. Merge `simulations/spoilers.mjs` into `spoilers` in `sprechstunde/simulations/checks.mjs`.
4. Ids `sim-751` to `sim-762` are reserved. V2's own tests expect exactly 12 visits with ids 001 to 012 and need the longer list.
5. Set no visit to a reviewed status without a recorded decision by a physician.
