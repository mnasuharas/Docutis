# PR 195 reconciliation

Checked against main `879ea96735d19651a7eabe69f9e8bb549c044fa0` and the original PR head `3a11502048cad060b37f0f1dcd62b126caf1cb94` (common base `9ce535b67e3ebc3dcb55e42ce89d394ef67bf87e`).

PR 195 added 674 exact translation keys relative to its common base. Main already contains 668 of those keys after whitespace normalization, with later wording improvements. Commit `be51834` covers much of the exercise work, but the complete PR is **not** redundant.

Six remaining exact keys were retained on the rebased PR:

- The backup file was created. Check your downloads or the share sheet.
- Copying was not allowed here. The text is in the box below: select it and copy it by hand.
- The backup text was copied.
- The file could not be read.
- Some data could not be saved in this browser.
- Educational draft · clinician review required (the unpunctuated variant).

The remaining German date formatting, whitespace-preserving translated UI fragments and dynamic exercise formatters are retained as well. Existing main translations and formatters take precedence, rather than restoring superseded copy or stale cache stamps. Regression coverage checks the remaining messages; the existing full language/UI suite remains in place.

Completed: rebased the existing PR onto current main, resolved already-incorporated changes in favour of current main, retained the outstanding UI delta, and left the PR open for owner review. Rebased head: `0afbbb09a6e65166293cd015878614a0c6ed5917`. A reconciliation comment and updated description were added to PR 195. No merge or closure is performed. Clinical records, source evidence, image provenance and review status remain unchanged. The five numbered-task branches do not depend on merging PR 195.
