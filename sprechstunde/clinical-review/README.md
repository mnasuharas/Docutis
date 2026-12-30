# Clinical review

An AI audit of the Sprechstunde content, prepared for the physician. Nothing here is a clinical approval, and nothing here changes a production record or the public review register.

## Open the workbench

`workbench.html` is one self-contained file. Open it in a browser, on a phone too. Case images appear only when it is opened inside the repository, for example with a local static server at the root and `/sprechstunde/clinical-review/workbench.html`. Entries stay in that browser. Use the share button to save them as a file, and load the file again to continue elsewhere.

Order that saves time: the eight medical decisions, then the rights questions, then the items marked ready.

## Files

| File | Content |
| --- | --- |
| `claims.json` | 59 clinical statements in three languages with class, wording strength, source and place |
| `sources.json` | 26 cited sources with version, end of validity and how much was read, and sources left out |
| `decisions.json` | 13 open questions for the physician. No option is preferred or preselected |
| `case-notes.json` | Short label, first point to check and contradictions for each published case |
| `media-notes.json` | Consent wording, privacy flags and the AI look at the stored images |
| `shortlist.json` | Ranked follow-up cases and publications left out on purpose |
| `original.json`, `changes.json` | Wording before the audit and the reason for each change |
| `inventory.json`, `manifest.json`, `workbench.html` | Generated. Do not edit |
| `model.mjs`, `app.mjs`, `workbench.css` | Source of the workbench |

## States

`technical`, `scientificEvidence`, `clinicalReview`, `imageRights` and `humanPublicationApproval` are kept apart. The item state is the worst of the first four. The last one is always empty here, because only a person can give it. An item that fails an automated check is held as `BLOCKED_SAFETY`.

A source counts as `NEEDS_SOURCE_VERIFICATION` from 60 days before its validity ends and gives a warning from 180 days.

## Commands

~~~sh
node scripts/sprechstunde-clinical-build.mjs --write        # after any change to visits, evidence or this folder
node scripts/sprechstunde-clinical-validate.mjs             # all checks, guideline validity as of today
node scripts/sprechstunde-clinical-validate.mjs --review sprechstunde-review-2027-01-05.json
node --test tests/sprechstunde-clinical-*.test.js
~~~

A saved review names the `sha256-v1` fingerprint of the exact content. After any later change the review is reported as made on older content and no longer counts. The repository's attestation register has no asset type for Sprechstunde, so the export uses its verdict words and `human-submitted` provenance but is not written there.

## Limits of this audit

- `register.awmf.org` refused automated access. Validity dates come from the guideline documents on `derma.de` and from the official G-BA report.
- Three sources were read as abstracts only: the European melanoma guideline, the nail diagnostics comparison and the urticarial vasculitis study.
- Checks find missing sources, spoilers and mismatches. They cannot tell whether a statement is clinically right.
