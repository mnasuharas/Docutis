# Read-only validation · Node 24

Run from this directory. No dependencies, automatic approvals or production test hooks.

~~~sh
node --test tests/*.test.mjs
node validators/check.mjs
node validators/replay.mjs
node validators/v2-probe.mjs 6112210cbe72359fc5dc363728e3d5850313d9d2
node dashboard/build.mjs
~~~

The default check inspects the adjacent simulations. The v1 replay requires its pilot API. The staged probe uses Node module hooks and git show to load an inspected commit without checking it out. The commit must already exist locally. This probe targets the named acne decisions and deliberately fails if that contract changes. It is not a generic pass/fail gate for new content. Only import trusted JS. JSON is preferable for untrusted data. Baseline report tests intentionally detect changes to quoted lines. Use the independent check script for other revisions.

## External record shape

Pass a JSON array or trusted ESM exporting simulations or a default array as the first argument. For therapy work, add an adapter **in this directory** projecting the external data onto these fields. A new source schema must be inspected first. No unreleased therapy adapter was tested. The following is a synthetic example.

~~~json
[{"id":"toy","sources":["https://example.org/fixture"],"medications":[{"ingredient":"example","requiresStrength":true,"strength":"1%","elapsedDays":4,"exposedDays":3}],"requiredHistory":["q1"],"history":[{"id":"q1","reachable":true}],"safetyBranches":["review"]}]
~~~

- supply labels as de/tr/en objects, optional complaint, exam, history answers, actions and reasons with label, result and feedback. Provide diagnosisTerms in each language to check literal disclosure. v2 step options, med rows, availability references and statement sources are inspected separately. Statement presence does not prove URL currency.
- Structural checks include missing identifiers or declared strengths, impossible day counts, absent links, missing locales, identical choices, unlinked v2 cards and declared prerequisites absent from reachable history. They do not infer unknown timing from prose. Exit 1 indicates structural flags. An unrecognised schema fails visibly.
- Heuristics include lexical overlap at 0.75 Jaccard, numerical differences, possible leakage, exposure and safety omissions. Inspect them manually. Turkish word order reverses the operands in the DLQI, strength comparison and age summary in the staged case, without a dose reversal. Never treat a flag as a diagnosis or a wrong answer.
- Snapshot check uses SHA-256 of JSON in input key order excluding top-level reviewHash, reviewedAt and status. Supply the previous output's hashes object as an optional second JSON file or a per-record reviewHash. A mismatch only says bytes changed. It is separate from the official review fingerprint. Never update a review automatically. Baseline hashes are observations, not approvals.

## Acceptance before integration

Keep the v1 and staged results separate. Confirm each issue against the target SHA. Ask a German clinician to resolve open safety, licensing and transfer questions. Back-translate times, negations and conditional advice. Re-run variant pairs holding all other facts constant. Keep missed data visible as unknown and never require completion of a form before emergency action. Repeat on narrow screens with keyboard and screen reader. The offline filter smoke test uses a DOM stub. The local Chromium launcher lacked its executable, so actual mobile layout and assistive technology remain unverified.
