# Integrated study interface

The mixed differential diagnosis round in the Exam tab uses the existing exam session type. This preserves deferred feedback, storage and resume behaviour. The round draws from multiple topics without a named-topic introduction. It excludes questions answered in the last 24 hours. A question can still mention a disease when the task is to distinguish features. These are retrieval exercises, not first-exposure tests.

Practice outside exam mode records a hint on differential items. The topic page directs learners to the mixed test. The image exam opens the separate Blickdiagnosen workflow with deferred feedback selected by default. No visual score is added to the question bank.

The review queue buckets each item once. An early correction may have a correct last response and an unresolved earlier error. The summary and queue keep that distinction until a delayed check clears the gap. Recent unaided successes, self-ratings, and insufficient item diversity have separate explanations in German, Turkish and English.

## Four-pack review

The 286-item bank plus AG (82), CC (80), Duet (80) and GPT (79) contains 607 questions, plus 45 separate oral prompts. The four packs remain drafts. All 125 topics and 247 topic-skill pairs now have at least two objective questions. This is a material count, not a measure of exam readiness.

The scheduler reserves the first available new slot for an untouched topic. In the fixed 15-per-day journey the first encounter with every topic moved from day 233 to day 62. This does not mean every item has been answered. The audit derives topic counts from the bank. SIMULATION_RESULTS.md compares the older cf8097e implementation against the current engine, which is a different comparison.

## Physician review before release

- [AG](review-ag.md) · 25 priority items. Additional references for 11 single-source items are at the end of the document.
- [CC](review-cc.md) · Start with P1. Verify medication-specific German labels and compression guidance.
- [Duet](review-duet.md) · Review staging, excision, perioperative safety and systemic therapy. Updated references for DFSP and local anaesthetic toxicity are listed at the end.
- [GPT](review-gpt.md) · Start with emergencies, treatment safety and STI follow-up. Check local guidance and source currency.

Automated checks cover IDs, prompts, option alignment, reference resolution and draft status. They cannot exclude semantic duplication or certify the accuracy of translations and clinical claims. No physician attestation has been added.
