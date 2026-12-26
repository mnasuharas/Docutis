# Continuation

- Branch: `content/blickdiagnosen-general-dermatology-phase23`; latest commit: `git log -1`.
- Done: batches 01–06, 60 cases. Rejected or quarantined: see `REJECTED_CANDIDATES.csv`.
- Gap to 150: 28 cases if all 60 are approved; 60 if only the 28 cases under the current rule are approved.
- Private inputs (photographs, draft texts, JSON) are not in git. Start from the private package.
- Next action: owner decides the four questions in `review/PROPOSED_ELIGIBILITY_FRAMEWORK.md`; reviewer starts with priority 1 in `CLINICAL_REVIEW_QUEUE.csv`; then research batch 07 (eczema).
- Rebuild: `validation/build_package.py` needs the work directory named in its header. Edits to the JSON files in the package can be checked with `validate_package.py` without a rebuild.
