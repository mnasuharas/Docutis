# German completion checkpoint — 2026-12-03

German is still a preview. Translation coverage is separate from clinical review. Keep the preview label and notice until all public routes have been checked for unintended English or Turkish fallback. Keep educational disclaimers and existing version-bound review notices.

- All 115 main cases have a German how-to-think note. The case coverage audit also covers the defined explanation, differential, management, confirmation, image and pattern fields.
- The 25 source studies and bilingual In Situ and Praxis teaching fields in the current inventory have German versions. Turkish-only patient handouts are expressly marked and are not translation gaps.
- The reference guide has German educational drafts for the six primary prose fields of all 65 condition records, together with structured reference text and section labels. German reference prose loads only in the German reference view. Existing English and Turkish source records, review decisions, citation titles, codes and source URLs are unchanged. German translations are not clinician attestations.

Run `node scripts/german-coverage.js` and `node scripts/german-unfinished.js` for current numbers. The latter counts source-backed educational fields; it does not prove that every dynamic label or every public screen is localized. Verify remaining assembled copy and accessible labels in mobile and desktop browsers before removing the preview notice.

Checkpoint after the structured reference-profile batch: `node scripts/german-profile-coverage.js` audits the eight detailed reference profiles. All eight profiles (actinic keratosis, basal cell carcinoma, cutaneous melanoma, atopic dermatitis, plaque psoriasis, acne vulgaris, rosacea and tinea corporis) now have zero unmatched profile strings in this audit. Auxiliary English/Turkish exercise data modules (`mimic-data.js`, `pink-case-data.js`, `pattern-context-data.js`, `transfer-practice.js`) and rendered mobile/desktop browser audits across all routes remain outstanding; the German translation preview notice must stay. No translation or clinician-review completion is claimed for the remaining screens or drafts.
