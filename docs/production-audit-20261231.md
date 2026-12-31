# Docutis production audit · 2026-12-31

Base `670e954c04be2c40b0f52ce638cd01fbbeee4214` including the offline package in #395. The tree has 1,474 tracked files (103,847,140 bytes). [Project status](../PROJECT_STATUS.md) lists the live modules.

## Production findings and changes

- All 15 root HTML pages returned HTTP 200 on Pages. In local Chromium at 390 px, all 15 loaded without page or console errors with Pages exclusions simulated and service workers blocked. Offline behavior has its own disconnected browser test. This smoke check covers initial loads only.
- Pages also served a draft case JSON, a test and a validation script. Exclude `drafts/`, `tests/` and `scripts/` in the generator. No runtime imports or offline entries depend on them. This removes 201 baseline paths (2,048,886 source bytes) from the next build input. No repository files deleted. No first-load saving claimed.
- The home budget calculation gives 301,613 gzip bytes, 26 eager scripts and 10 stylesheets. No byte-identical JS or CSS. Fourteen shared resources have multiple HTML version stamps. Coordinate future cache keys across pages and the worker. Keep the case chunks, full review data, translated assets and editorial fixtures for lazy loading, regeneration, offline use and review.
- Fixed the obsolete Huang link after #259. DCA-0404 is Sato and Tanaka, figure 3B. The registry leaves its CC BY version open despite the exercise's 4.0 label. Check the exercise source list before changing clinical data. Corrected the question count to 607 standalone questions plus 145 steps in 35 oral cases.
- Added checks for ambiguous records, stale duplicate groups, copies outside a hold, wrong licence URLs and missing local references. Removed 24 resolved baseline entries (1,625 bytes), adding none. No media, attestations or hold decisions changed.

## Media decisions

The 781 registered paths (767 raster, 14 SVG) match disk hashes and the 761 third-party credits. No missing third-party source URL, author or credit field detected. There are also 40 documentation screenshots outside `assets/`. Of 781 entries, 379 list multiple modules. HTTP HEAD returned 404 for **55/55 hidden** paths and 200 for **9/9 review** paths. A hold cannot remove public Git history. The 15 fully held cases remain in the 223 stored records.

1. Prioritize the nine visible review entries. All nine lack recorded free-Academy permission. The owner should document permission or place them on hold. The 707 pending privacy decisions are distinct from licence findings. The registry also has 54 approved and 20 not applicable for privacy.
2. The 743 known findings span 707 files. They include 707 privacy flags, 9 use flags, 14 unspecified licence versions, 3 conflicts (all hidden) and 10 duplicate paths. Ten unspecified versions also carry a legacy 4.0 label. Separately reconcile the validator's 13 older-version records with the narrower contribution policy. Neither metadata gaps nor passing checks settle rights.
3. DCA-0431 and 0433 have no display module but their URLs returned 200. The hair/nail regression test excludes these wrong crops. Decide on publication separately. The two other module-free records (0434 and 0435) are hidden.

**Exact copies.** SHA-256 gives 776 distinct hashes. DCA pairs 0033/0227, 0225/0228, 0226/0229, 0034/0230 and 0231/0398 account for 693,724 redundant bytes. No exact group crosses a hold. Preserve paths until references and provenance can move together.

**Visual overlap.** Local DCT hashes with mirrored and central crops plus SIFT matching found 15 additional high-confidence pairs (at least 30 distinct target matches after geometric filtering and grayscale correlation ≥0.99 over aligned overlap). This is a lower bound. No mirror met that threshold. Similar frames alone cannot establish patient identity or independent validation examples.

| DCA pairs | Action |
| --- | --- |
| 0274/0335, 0275/0336, 0276/0337, 0277/0338 | Existing lesion links already cover these two case pairs. |
| 0046/0210, 0413/0427, 0416/0428, 0418/0429, 0424/0431, 0420/0434, 0420/0435, 0445/0466, 0442/0758, 0711/0776 | Source study, hair/nail, clue and comparison reuse. Check exposure before counting transfer practice as unseen. |
| 0568/0617 | Different ISIC identifiers, 390 geometric inliers, correlation 0.9985. Review before sampling independently. Also inspect weaker candidate 0474/0554 (0.916). |

## Review history

Recomputed `quizFingerprint` on both sides of [#84](https://github.com/mnasuharas/Docutis/commit/642a97df141d01371dfd226911fb0e718b095f20). For `bcc-dermoscopy`, the media ID changed from `bcc-clues-schematic` to `bcc-nodular-real-dermoscopy`, along with the prompt and explanation. Options, answer index and sources stayed unchanged. Review fields are excluded from hashing.

- Attested version — `sha256-v1:f4b9487215a415cfbbc159b5b1de4a64e77b27d816559b119a32e111276db338`
- Current version — `sha256-v1:0d791313d5dd33289e32a75307d8d109a4c4ff31ca1d81142df1682fc1ad7608`

Keep the invalidation pending a new physician decision. The 255 public units include four reviewed, 250 required and one invalidated.

## Integration order

Compared each head with the base above using merge-base diffs, file contents and `git merge-tree --write-tree`. Ready means ready for independent review. No entire PR is already present on main.

| PR · head | Recommendation |
| --- | --- |
| #370 · 4956040 | Review adaptive planning and storage independently against the current bank before content revisions. |
| #369 · 61dc943 | Separate proposals and workbench. Physician must resolve changed objectives and new IDs before applying replacements. |
| #343 · 8be304a | Existing guided reader overlaps in scope. Review the new workflow, engine and visual library separately. Recheck current data holds, stamps and mobile routes after updating the branch. |
| #346 · 97f036d | Unique nevus page. Resolve five conflicts including generator and shell, regenerate with current credits and obtain physician review. |
| #371 · 5d95855 | Its 3.2 base is already an ancestor of main. Retarget for review of the separate 3.3 evidence and draft tools. Keep proposals behind review. |
| #372 · cfbb969 | Isolated preview merges cleanly but its embedded patch fails at academy.css. Refresh after shell changes. |
| #385 · 01e22af | Independent therapy API and exercises, suitable for isolated review. Physician review before exposure. |
| #384 · 528988f | Rerun the baseline audit against the final V2 contract. Its sim-001 probe defaults to an older revision. |
| #396 · a6b39f1 | Review this integration first. Its 150-file diff builds on #395. The catalogue registers 48 full V2 and 21 compact visits, including the three illustrated visits. Check offline replay, migration and the two changed texts below. |
| #388 · 0a1385a | Six conflicts with main. Superseded as an integration route by #396, which has identical engine and simulations trees and exports one more contract helper. Reconcile documentation separately. |
| #390 · a6bd74d | All 18 visits recur in #394 and #396. Four modules match after removing the import line. Keep the independent photo research queue outside publication. |
| #391 · 5122f79 | All 24 represented in #396. After imports, 22 files match. Physician to check changes in sim-726 counselling and sim-728 regimen. Retain the research and review material separately. |
| #392 · a8c67de | All 12 rare modules match #396 after imports. Retain the distinct research queue for rights and privacy review. Avoid shipping a second V2 compatibility tree. |
| #394 · 4853e50 | V1 integration superseded by #396. Nine conflicts against #388. Its 36 common and rare openings match #391/#392 in all three languages. Do not double-import the 54 visits. |

## Reproduce

Run the Node 24 commands in the Validate workflow, including `CI=true node --test tests/*.test.js`. Also run `node scripts/project-docs.js --check`, `node scripts/case-chunks.js`, `node scripts/diagnosis-pages.js` and `node scripts/link-check.js`. The latter checks external URL structure only. Use `node scripts/image-licence-check.js --report` for the itemized backlog. The visual comparison was an offline audit with no new application dependencies.
