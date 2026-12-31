# Wartezimmer · 18 additional visits for editorial review

Offline V1 preview pinned to ac3b2544. No clinical approval or enrollment. Histories, findings and outcomes are fictional. The earlier 18-photo handout is superseded. None of those images is used here. The V1 preview is text-only until independent illustrations are reviewed.

    node --test tests/wartezimmer-expansion.test.js
    node expansion/preview.mjs /tmp/wartezimmer-review.html

Open the new file locally. The first 12 entries are unchanged. A dedicated tab session keeps the additional drafts separate from production. Do not add generated files to Pages.

## Independent photographs for new visits

Each new visit needs a distinct patient and photograph not already encountered anywhere in Docutis. No recycled crops, mirrors, alternate panels of the same patient or retouched copies. No fallback to the existing library. Keep missing slots empty. Check parallel PRs before reserving a new source.

Run the source screen locally with a JSON array of candidate records (id, doi, figure, license, consent, fit). This screens publications, not pixels. It rejects even distinct patients from the same paper for this first batch. Its output cannot authorize publication.

    node expansion/screen.mjs /tmp/candidates.json

Before any use verify the original figure, diagnosis, adult status, specific publication consent, licence version and third-party credits. Compare actual files and near duplicates against all registered assets, including crops and pending imports. Require human privacy and clinical review. Never attribute fictional history to a real photograph.

## Integration with #388

Port to V2 only after the contract stabilises. Replace the V1 preview test on migration. Check escalation in 702, 703, 712–716. Add branching consequences, debriefs and review records. Reserve IDs 701–718 here, 721–744 for common outpatient visits and 751–762 for rarer presentations.

## Research queue

leads.json is a list of publications, never a learner asset manifest. Resolve bare DOI values at https://doi.org/ and check the specified panel. Status is unapproved throughout. Coordinates, if present, refer only to a specific source rendering and are not validated annotations.

Still open: 710 (paediatric example excluded), 711 (licence or consent), 712 (duplicate sources), 717 (10.3897/folmed.64.e64004 does not explicitly confirm image publication consent), 718 (10.1159/000545468 needs compatible licence evidence). Contrast-only leads do not fill a primary image slot.
