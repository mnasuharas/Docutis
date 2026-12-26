# Continuation

- Branch: `content/blickdiagnosen-general-dermatology-phase23`; latest commit: `git log -1`.
- Done: batches 01–11, 110 candidates (p23-001 to p23-110).
- Private inputs (photographs, texts, consent register, medical audit, decision rules) are not in git. Start from the private package version 2.3.2. Versions 2.3.0 and 2.3.1 stay unchanged.
- Gap to 150: see the table in `CONTENT_GAP_ANALYSIS.md`.
- Next action: the primary clinician reviews the first ten cases in the dashboard, then the rest of queue 1, and exports the decisions. A second clinician is needed for queue 2.
- After an export: import it into a fresh copy, transfer accepted edits into the drafts, rebuild, and let the clinician confirm every changed case again.
- Rebuild: `validation/build_package.py` needs the work directory named in its header. Edits to the JSON files can be checked with `validate_package.py` without a rebuild. Then run `validation/build_dashboard_data.py`.
