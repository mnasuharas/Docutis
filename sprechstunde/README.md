# Sprechstunde pilot · version 1

Mixed dermatology visits, including inflammatory, infectious, hair and nail presentations. The learner sees the complaint, asks questions, examines, commits to a next action and reason, receives a reflection prompt, then opens the result now or later. This is an isolated editorial sandbox. The 30-visit target is a planning goal. No patient or simulation is enrolled for public use by this branch.

## Integrated preview

All four workstreams now live on this branch. With a local static server at the repository root, open /sprechstunde/pilot/index.html. This preview uses only the twelve text simulations. No public navigation or real-case enrolment. Tab storage contains visit IDs, events, simulated days and receipts. Leaving a visit before submitting discards unchecked draft selections. Reset in the waiting room. Advance the simulated day there to receive pending results.

The independent physician handout contains spoilers and source notes. Generate outside the checkout with a fresh output name. It cannot approve content.

~~~sh
node sprechstunde/pilot/review.mjs ../review.html
node sprechstunde/shared/verify.mjs
node --test tests/sprechstunde-*.test.js
~~~

## Parallel work

Branch from the common foundation on integration/sprechstunde-v1. Open one draft PR **against integration/sprechstunde-v1**. Work only inside the assigned directory, including tests, optional notes and examples. Keep the root and shared files read-only. Use Node 24, browser ES modules and no dependencies. Follow root AGENTS.md and MEDICAL_GOVERNANCE.md. No production wiring, registration, service worker changes, deployment, merge or human approval claims. Report contract issues in the PR.

| Owner | Branch | Only writable directory | Contract check argument |
| --- | --- | --- | --- |
| CC | cc/sprechstunde-engine | sprechstunde/engine/ | engine |
| AG | ag/sprechstunde-ui | sprechstunde/ui/ | ui |
| Duet | duet/sprechstunde-evidence | sprechstunde/evidence/ | evidence |
| GPT 2 | gpt/sprechstunde-simulations | sprechstunde/simulations/ | simulations |
| Coordinator | integration/sprechstunde-v1 | shared/, this README, integration tests and later wiring | all |

Run from repo root. Replace engine with your argument. Run your own tests too. Main-branch validation runs on the combined PR.

~~~sh
node --test tests/sprechstunde-contract.test.js
node sprechstunde/shared/verify.mjs engine
~~~

No argument checks all four deliverables once assembled. The check imports the named entry point, so keep it free of top-level browser or storage access. It deliberately fails for missing workstreams. Passing a contract check is neither a clinical review nor a browser test.

## Engine

Export replay(draft, events, day) and suggest(pack, state, excludedIds) from engine/index.mjs. Deterministic, pure, no dates from the system clock. Validate drafts and packs with shared/contract.mjs. Day is a nonnegative safe integer on a simulated calendar. Events are per visit, bound by the caller to the immutable draft id and version. Start in history. Reject corrupt sequences and extra keys with TypeError. Never trust a serialized state object.

| Event | Allowed from | Effect |
| --- | --- | --- |
| {type:'ask', id:'q01'} | history | Append one known question id once |
| {type:'examine'} | history | Enter exam, even without questions |
| {type:'commit', action:'a01', reason:'r01', confidence:'medium', day:0} | exam | Lock known selections. Commit day cannot exceed day. |
| {type:'reveal'} | pending | Explicit early reveal |

Return exactly {id, stage, asked, decision}. Decision is null until commit, then {action, reason, confidence}. Use shared confidence codes. After commit, reveal at day minus commit day >= delayDays or explicit reveal. A valid early reveal remains replayable on later days. Reject repeat events after reveal. Feedback is immediate. No persistent data in v1.

For a committed state, return the first unexcluded other draft id whose skill matches the chosen reason's nextSkill, then the first unexcluded other id. Use pack order for ties. Never return the current id. Return null for exhaustion or an uncommitted state. The caller excludes seen and related records. No hidden ability inference or scoring.

## UI

Export mount(root, model, emit) from ui/index.mjs. Render one localized visit and return a cleanup function. Each new model replaces the previous view. The caller runs replay and viewFor and owns days, persistence and navigation. Emit the engine event objects above, **omitting day** from commit. Emit {type:'next'} only after reveal. No scheduling logic. Use shared/fixtures.mjs preview(stage, lang) for all four screens. For interactive previews supply a UI-only stub callback or controls inside ui/. Do not import sibling workstreams.

Render only model fields as text. No raw drafts, data in URLs, diagnostic titles, hidden answers or unrequested responses. Show a visible localized simulation / draft / education notice. The result belongs to the scenario and need not follow from the user's action. Display delayDays as the original delay, not a countdown. Provide user-friendly labels for confidence codes. Source links are available only after reveal. No clinical photos in these fixtures. The coordinator will handle the shared viewer for any future approved material.

## Real case evidence

Run node sprechstunde/shared/inventory.mjs --json for editorial triage. Read original chunks for verification. The screening field is the existing skin cancer curriculum classification only. Never change or bypass it. Context-only records may be researched for a separate general dermatology review. A clear flags list never proves eligibility.

evidence/candidates.json is an array of {caseId, method, status, disposition, sourceUrl, locator, gaps}. Use inventory method verbatim, status "clinician review required", disposition "candidate" or "blocked", a primary HTTPS source, precise figure/section locator and an array of gap strings. One row per known lesion. Any inventory flag or unresolved provenance blocks the row. Candidate means eligible for editorial consideration only. No copied records, photos, paths, invented patient details or upgrades to confirmation. Keep external leads separate. Never feed this file directly to learners.

## Text simulations

Export simulations (array) from simulations/index.mjs. See shared/fixtures.mjs for structure and shared/contract.mjs for exact fields. Use kind simulation, ids sim-001 onward and genuine source URLs. An original hypothetical scenario must be clearly identified as such. Do not borrow a patient's course or attach case photos. Write natural DE/TR/EN. Use neutral complaint and option labels. Immediate feedback should invite reflection without giving away the result. Result is a teaching discussion, never an invented laboratory report, treatment response or outcome. delayDays is educational pacing only. No points, keys or treatment directives. Provide a separate source map by id and field with guideline version, locator and review gaps.

## Release boundary

The coordinator will review diffs and run combined contract, browser and repository tests. Validate source currency, translations, answer leakage and clinical reasoning separately with a physician before enrolment. No automatic promotion of simulations or source records. Learner UI must never receive raw storage. Field projection prevents accidental display, not inspection of static source files.
