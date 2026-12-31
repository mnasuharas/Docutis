# Docutis · clinical quality audit 2.0

31 December 2026 · **clinician review required** · isolated editorial work. No production changes. The reviewer in this session helped author the earlier simulation draft. The present check uses new primary-source inspection, observed repository text and reproducible counterexamples. It is not an independent human medical sign-off.

## Read first

- [Executive summary](EXECUTIVE-SUMMARY.md) and [staged acne safety hold](cases/staged-sim-001.md)
- [Offline dashboard](dashboard/index.html) — open the single HTML file locally. No server or network needed. External references open only on request.
- [Baseline domain scores](cases/assessment.md), [clinical issues](CLINICAL-FINDINGS.md), [education](EDUCATIONAL-FINDINGS.md), [cross-module comparisons](CROSS-MODULE-CONSISTENCY.md) and [language changes](TRANSLATION-AUDIT.md)
- [Medication investigation](MEDICATION-AUDIT.md), [complete proposed visit](cases/sim-001-reference.md), [36 variants](counterfactuals/variations.md) and [120 German oral prompts](facharzt-questions/pruefung.md)
- [Source register](SOURCE-VERIFICATION.md), [priorities](PRIORITY-BACKLOG.md), [validator guide](INTEGRATION-GUIDE.md), [machine-readable findings](audit-results.json)

## Revision boundary

|GitHub revision|Scope actually inspected|
|---|---|
|main · `a844092ed5e7f2939fd684cdb666647c63e105f0`|All twelve simulations and companions, session replay, shared projection, selected UI and overlapping clinical content. Baseline for this PR.|
|integration/sprechstunde-v1 · `e7c490f353e91995a200d5e54637a95919ef4820`|Tree comparison. Only the pilot home pathname differed under sprechstunde. No second score.|
|cc/sprechstunde-clinical-release-audit · `4e63ab187ca2cf9243198af8eb6e8a2871cd0cac`|Simulation diff comparison only. Main carries later safety and therapy wording in 006, 007, 010 and 012.|
|cc/sprechstunde-v2 · `6112210cbe72359fc5dc363728e3d5850313d9d2`|Work in progress. Only sim-001 registered. Separate case, engine and projection probes. No inference about unregistered conversions.|

No identifiable published Therapiekompetenz 1.0 head at the last branch scan. Praxis references are current main content and do not stand in for a review of that implementation. No other working tree was used for authoring.

## How to interpret scores

This internal rubric has no validated psychometric meaning. Accuracy 20, clinical depth 15, history 10, examination 10, differential reasoning 10, treatment specificity 10, safety 10, feedback 10 and language equivalence 5. Scores assess the resident-level experience including the opportunity to make a decision. They are not percentages of true statements. A concise case may deliberately omit therapy and consequently score lower on treatment depth. No points are given for appearance or length.

90–100 strong candidate, 80–89 minor revision, 65–79 substantial revision, below 65 rebuild recommended. Unresolved P0 overrides any total. P0 denotes potential danger or a critical safety gap, P1 materially misleading reasoning or an essential omission, P2 limited educational value or usability, P3 minor wording. Counts include linked but separately fixable language issues. The staged score is a second snapshot of the first topic, not a thirteenth case.
