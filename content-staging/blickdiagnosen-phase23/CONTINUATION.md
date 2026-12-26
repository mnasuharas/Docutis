# Continuation

- Branch: `content/blickdiagnosen-general-dermatology-phase23`; latest commit: `git log -1`.
- Done: batches 01–11, 110 candidates (p23-001 to p23-110).
- Private inputs (photographs, texts, consent register, medical audit, decision rules) are not in git. Start from the private package version 2.3.1. Version 2.3.0 stays unchanged.
- Gap to 150: see the table in `CONTENT_GAP_ANALYSIS.md`.
- Next action: clinicians review priority 1 (24 cases, one reviewer), then priority 2 (33 cases, two independent reviewers) in `CLINICAL_REVIEW_QUEUE.csv`. The owner decides on the YELLOW questions in `private/CONSENT_LICENCE_EVIDENCE_REGISTER.csv`.
- Rebuild: `validation/build_package.py` needs the work directory named in its header. Edits to the JSON files can be checked with `validate_package.py` without a rebuild.
