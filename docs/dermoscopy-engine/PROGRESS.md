# Progress and continuation notes

Branch: `feature/dermoscopy-scientific-engine-v1`. Last update: 2026-12-27.

## Done

- Literature check with 98 references, evidence matrix and framework
- Knowledge base with 84 structures, 30 comparisons and 41 mechanism texts in three languages
- Eight pathways, 38 questions, feedback, performance model, five evidence levels
- Eligibility audit of all 223 cases and teaching map for the ten pilot cases
- Six test files, integration guide, test page

## Version 2.2, branch `claude/guided-2-2-science`

- Pilot evidence checked against eight publications and one dataset record; gaps closed with explicit statements only
- Generated reports: `PILOT-EVIDENCE-MATRIX.md`, `KNOWLEDGE-COVERAGE.md` (`node dermoscopy-engine/audit-science.js --write`)
- [SCIENTIFIC-AUDIT-2-2.md](SCIENTIFIC-AUDIT-2-2.md), [CLINICIAN-REVIEW-QUEUE.md](CLINICIAN-REVIEW-QUEUE.md) and [YONETICI-OZETI-2-2.md](YONETICI-OZETI-2-2.md)
- Now 102 references. The numbers below and above describe version 1

## Partly done

- 90 references were read as abstracts only. Full papers should be checked during clinical review.
- Mechanism texts are missing for 43 structures, because no checked source explained them or a separate text would add nothing.
- Some structures are in the reference content but no question offers them yet: `broadened-pigment-network`, `prominent-skin-markings`, `regression-structures`, `string-of-pearls-vessels` and `small-erosions`. Their content is complete.

## Not done, on purpose

- No change to any production file, no interface integration, no entry in the service worker
- No case-specific structure was added. The 125 cases without a linked structure need a clinician or an editor who looks at the image.
- No spatial task, because no reviewed region exists

## Next steps

1. Clinician review of the ten pilot cases, then of the knowledge base
2. Integration by following [INTEGRATION-GUIDE.md](INTEGRATION-GUIDE.md) after the interface work is finished
3. Link free-text observations of class B cases to canonical patterns, case by case
4. Record the light mode of dermoscopic images

## Working on this branch

- Content lives in `dermoscopy-engine/`. Add references to `bibliography.js` only after reading them.
- After a change of cases or references run `node dermoscopy-engine/audit-cases.js --write` and `node dermoscopy-engine/build-bibliography.js --write`. Tests compare both reports with the data.
- Run `CI=true node --test tests/*.test.js`.
- After a change of a pilot case, a structure or a question also run `node dermoscopy-engine/audit-science.js --write`.
- A case change on `main` can make `CASE-ELIGIBILITY.md` outdated. The test then fails until the report is written again.
