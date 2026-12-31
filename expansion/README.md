# Wartezimmer · 18 additional visits for editorial review

Offline prototype pinned to the V1 learner page at ac3b2544. No production enrollment or clinical approval. All histories, findings, outcomes and decision alternatives are fictional. V1 prompts reflection without scoring or personalised treatment feedback.

Run from repository root on Node 24

    node --test tests/wartezimmer-expansion.test.js
    node expansion/preview.mjs /tmp/wartezimmer-review.html

Open that new file locally. The first 12 entries are the unchanged pilot. The next 18 use a separate tab session shared only with this preview. No new image files. Local review only, do not distribute the generated file or add it to Pages.

## Media and review

pack.mjs checks the 18 JPEG hashes and their free Academy status against image-registry.json. Credits and changes come from vergleich-media.js. Notes are from vergleich-data.js. The prior image publication consent evidence is in SOURCE_AUDIT_20261230_VERGLEICH.md. Retain all attributions. Do not use the images to imply a documented encounter or a confirmed outcome in the fictional patient. Each image is a different patient revealed after the learner commits. No independent photo transfer score because these crops also appear in Fine Distinctions.

Priority clinical checks before integration

- 702, 703, 712–715 and 716 — check escalation timing, urgent mimics and follow-up.
- 715 — v04 shows ankle erythema rather than clear nodules. 718 — v48 shows a nonpigmented nodule rather than the fictional band. Keep explicit contrast or replace after review.
- 708 — consent is specific to Figure 1. Never substitute another panel.
- Check all histories, distractors, sources, translations and debriefs. No text or image pairing is physician-attested.

## Integration with #388

Do not merge as a V2 migration. The prototype deliberately refuses a changed bundle. Once V2 stabilises, port the case narratives and decisions into the new schema, add branch-specific consequences and clinical review records, wire the shared viewer, revise registry module references and replace the V1 preview test before enrolling any case. IDs 701–718 are reserved here. For separate follow-up packs use 721–744 for common outpatient cases and 751–762 for uncommon presentations.
