# German translation checkpoint

Branch: codex/german-preview. PR: https://github.com/mnasuharas/Docutis/pull/165

Status: partial translation preview; educational drafts requiring clinician review. English fallback is intentional for untranslated sections.

## Coverage

- How-to-think notes translated: 78/100
- Notes remaining: 22
- Dictionary entries, including notes: 222

## Resume

1. Fetch codex/german-preview and read AGENTS.md.
2. Run node scripts/german-coverage.js; take the next untranslated IDs below in order.
3. Translate existing English notes faithfully into german-locale.js, keyed by their exact English source. Preserve uncertainty and source evidence limitations.
4. Update tests/german-preview.test.js coverage count; run node --test tests/*.test.js.
5. Run node scripts/german-coverage.js --write, bump changed asset versions, commit and save the branch to GitHub.
6. Update PR coverage. Check mobile/desktop rendering and GitHub validation before publication.

Do not change existing English/Turkish notes, clinical review records, fingerprints, sources, licenses or diagnoses.

## Checks and limitations

Dependency-free tests include language switching, persistence, coverage and first-load budget. German interface coverage is partial, including the home page, navigation, starter lesson labels and mobile finding-to-explanation controls. Full case explanations, reference records and specialized modules still need translation.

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
