# Wartezimmer educational quality auditor

Dependency-free Node.js audit of registered V2 consultations. It loads visits through `sprechstunde/pilot/catalogue.mjs` and does not hardcode the current case count.

```sh
node tools/wartezimmer-education/audit.mjs
node --test tests/wartezimmer-education-grok.test.js
```

Outputs in `reports/wartezimmer-education/`:

- `findings.json` machine-readable findings
- `summary.md` concise summary and guessing baselines
- `per-case.json` findings grouped by case
- `backlog.json` ranked improvement backlog
- `proposals-other-owners.json` isolated proposals for cases owned by other agents

Severity:

- P0 potentially unsafe educational contradiction
- P1 incorrect assessment or major answer leakage
- P2 weak distractors or unrealistic simulation
- P3 language, repetition or presentation

Heuristic warnings must not fail CI. Only deterministic structural defects in the synthetic regression tests are blocking. Passing the audit is not clinician approval.
