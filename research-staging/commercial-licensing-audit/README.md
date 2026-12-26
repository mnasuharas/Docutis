# Commercial image licensing audit

Isolated research work. Nothing here is loaded by the Docutis site. This is a technical audit, not legal advice.

- [PUBLIC-SUMMARY.md](PUBLIC-SUMMARY.md): anonymised totals
- [METHODS-AND-LIMITATIONS.md](METHODS-AND-LIMITATIONS.md): how it was done and what is not proven
- [PROGRESS.md](PROGRESS.md): state of the work and next action
- `validator/`: licence validator (Node.js, no dependencies), policy, tests and invalid examples
- `tools/`: registry export and the builder for the proposed central registry
- `proposed-ci/`, `proposed-patches/`: suggestions only, not active

File-level findings, privacy notes and correspondence drafts are not stored in this repository.

```
node --test research-staging/commercial-licensing-audit/validator/license-validator.test.js
node research-staging/commercial-licensing-audit/validator/license-validator.js --root . --registry <registry.json> [--mode strict] [--changed-since origin/main] [--baseline <file>] [--json report.json]
```
