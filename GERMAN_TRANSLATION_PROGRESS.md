# German translation checkpoint

Branch: cursor/german-followup-lessons-b474, based on main after #186. Previous core batch: codex/german-core-complete. Previous preview PR: https://github.com/mnasuharas/Docutis/pull/165

Status: partial translation preview; educational drafts requiring clinician review. Publication is performed after passing local and GitHub checks; consult GitHub deployment status. English fallback is intentional for untranslated sections. Publication authorized by the user on 2026-12-03. See the current pull request and deployment status for publication confirmation.

## Coverage

- How-to-think notes translated: 100/100
- Notes remaining: 0
- Dictionary entries, including notes: 6553
- Explicit bilingual labels on the main page with a German draft: 75/75 (other dynamic and static text remains partially untranslated)
- Cases with all existing fields in the core explanation scope translated: 100/100
- Starter cases covered in that scope: 12/12
- Starter explanation fields translated: 174/174
- Cases with all existing differential fields translated: 100/100
- Differential fields translated: 1098/1098
- Cases with stored management fields fully translated: 98/98
- Cases with no management field in this scope: 2
- Management fields translated: 779/779
- Cases with all existing confirmation fields translated: 100/100
- Confirmation fields translated: 300/300
- Cases with all existing modality and title fields translated: 100/100
- Modality, title, and diagnosis-label fields translated: 1009/1009
- Cases with all stored image alt texts and captions translated: 100/100
- Image alt texts and captions translated: 340/340
- Cases with all stored pattern labels and specificity notes translated: 50/50
- Cases with no stored pattern label or note: 50
- Case pattern labels and specificity notes translated: 248/248
- Pattern-library teaching fields translated: 633/633
- Follow-up labels, notes, and context text translated: 105/105
- Subtle-clue and early-clue lesson text translated: 80/80
- Training curriculum text translated: 54/54
- Educational media captions and descriptions translated: 42/42

Latest batch: follow-up prose, subtle-clue and early-clue lessons, training curriculum text, and educational media captions. Citation titles stay original. Praxis catalogue, source studies, In Situ Hunter lesson cards, and reference records remain partly or wholly untranslated.

Additional verified surface: the public Evidence Status dashboard includes German labels for all 13 live counters, the invalidated BCC quiz label and the clinical disclaimer. Counts, dates, source links and clinical review decisions are unchanged.

## Explanation scope

Coverage includes existing observations, interpretations, observation prompts, hints, teaching-point titles/text, synthesis, evidence weighting, diagnostic traps, mentor notes and take-home rules. Differential coverage includes each stored diagnosis, teaching distinction, supporting feature and contradicting feature. Management coverage includes each stored management brief, clinical action, disposition summary, limitation, option label, rationale, closest-mimic name and reason, and why-not name and text. Confirmation coverage includes each stored confirmation note, confidence note, and confirmed diagnosis. Modality coverage includes each stored integration sentence, paired clinical and dermoscopic observations, added value, reasoning impact, limits, information-gain note, comparison clues, case title, and diagnosis label. Image coverage includes each stored case-image alt text and caption. Image attribution and citation titles stay in the original language. Case pattern coverage includes each stored label and specificity note. Pattern-library coverage includes the disclaimer, display name, definition, what to look for, supports, limits, recognition clues, contexts, associations, mimics, traps, and limits of proof. International terms and citation titles stay in the original language. Follow-up coverage includes stored labels, descriptions, notes, and context sentences after the plain-English display rewrite. Subtle-clue coverage includes each stored English lesson field. Training coverage includes the curriculum strings. Media coverage includes each title, caption, alt text, educational description, and consent basis. Citation titles stay in the original language. Missing source fields are not invented. Praxis catalogue, source studies, In Situ Hunter lesson cards, and reference records remain partly or wholly untranslated.

| Starter case | Translated fields | Existing fields in scope |
| --- | ---: | ---: |
| case-g25-02 | 16 | 16 |
| case-g25-01 | 16 | 16 |
| case-g25-06 | 16 | 16 |
| case-g25-05 | 16 | 16 |
| case-g30-01 | 16 | 16 |
| case-g26-02 | 16 | 16 |
| case-g26-01 | 16 | 16 |
| case-g30-02 | 16 | 16 |
| case-g32-01 | 7 | 7 |
| case-g33-01 | 7 | 7 |
| case-g27-05 | 16 | 16 |
| case-g26-06 | 16 | 16 |

## Resume

1. Read AGENTS.md and check local commits before fetching. Do not overwrite local-only work.
2. Run node scripts/german-coverage.js and node scripts/german-case-coverage.js.
3. Translate existing English prose faithfully into german-locale.js, keyed by its exact source. Preserve uncertainty, timing and source-evidence limitations.
4. Extend the next case IDs below, or complete the remaining fields outside the starter explanation scope. Add regression coverage for each completed group.
5. Run node --test tests/*.test.js, node scripts/review-governance.js, syntax and whitespace checks.
6. Run node scripts/german-coverage.js --write; bump changed assets and sw.js. Save a local commit and refresh the recovery patch. Push and publish after validation, as authorized.
7. Complete mobile/desktop browser verification and GitHub validation before publication.

Do not change existing English/Turkish notes, clinical review records, fingerprints, sources, licenses or diagnoses. These German translations are educational drafts, not clinician approval.

## Checks and limitations

Run the complete test suite for current validation counts. Syntax, whitespace and governance validation passed (132 assets). Existing translations from current main, including clinical quiz formatting and the 100 case notes, were preserved. Automated tests cover all how-to-think notes, the twelve starter cases, live language switching back to existing English/Turkish prose, interface controls and first-load budget. Visual browser checks remain pending: Chromium's executable was missing and its download previously returned HTTP 403. No rendering review is claimed.

## Next case IDs with missing explanation fields in scope

None in this scope. Continue with the remaining record fields listed above.

## Translated note IDs

- case-acral-melanoma-plantar
- case-ak-field-hand
- case-b20261130-01
- case-b20261130-04
- case-b20261130-05
- case-b20261202-01
- case-b20261202-02
- case-b20261202-03
- case-b20261202-04
- case-b20261202-05
- case-b20261202-06
- case-b20261202-07
- case-b20261202-08
- case-b20261202-09
- case-b20261202-10
- case-b20261202-11
- case-b20261202-12
- case-b20261202-13
- case-b20261202-14
- case-b20261202-15
- case-b20261202-16
- case-b20261202-17
- case-b20261202-18
- case-b20261203-01
- case-b20261203-02
- case-b20261203-03
- case-b20261203-04
- case-b20261203-05
- case-b20261203-06
- case-b20261203-07
- case-b20261203-08
- case-b20261203-09
- case-b20261203-10
- case-b20261203-11
- case-b20261203-12
- case-b20261203-13
- case-b20261203-14
- case-b20261203-15
- case-b20261203-16
- case-b20261203-17
- case-b20261203-18
- case-b20261203-19
- case-b20261203-20
- case-b20261203-21
- case-b20261203-22
- case-bcc-nodular-dermoscopy
- case-bcc-pigmented-dermoscopy
- case-g18-01
- case-g18-02
- case-g18-03
- case-g18-04
- case-g18-05
- case-g18-06
- case-g18-07
- case-g18-08
- case-g18-09
- case-g18-10
- case-g18-11
- case-g18-12
- case-g18-13
- case-g18-14
- case-g18-15
- case-g18-16
- case-g21-01
- case-g21-02
- case-g21-03
- case-g21-04
- case-g21-05
- case-g21-06
- case-g21-07
- case-g21-08
- case-g22-01
- case-g24-01
- case-g24-02
- case-g25-01
- case-g25-02
- case-g25-03
- case-g25-04
- case-g25-05
- case-g25-06
- case-g26-01
- case-g26-02
- case-g26-03
- case-g26-04
- case-g26-05
- case-g26-06
- case-g26-07
- case-g27-01
- case-g27-02
- case-g27-03
- case-g27-04
- case-g27-05
- case-g27-06
- case-g29-01
- case-g30-01
- case-g30-02
- case-g31-01
- case-g32-01
- case-g33-01
- case-scc-ak-paraspinal

## Remaining note IDs

None.
