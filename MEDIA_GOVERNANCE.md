# Educational media governance

Docutis supports optional educational media without making imagery a prerequisite for a complete condition record. Goal 8 contains four original repository-native SVG schematics: melanoma ABCDE warning features, basal cell carcinoma clues, plaque psoriasis distribution and acne lesion types. The current `media-data.js` also references five photographs for the visual quiz. Other collections, including case photographs and histopathology, have separate data files.

The four assets are registered as `Project-owned` and attributed to the Docutis project. Embedded `media-data.js` fields still list `clinician review required` / `clinicalReview: null` for all four items (legacy per-asset layer). In the **public Goal 9 layer**, `bcc-clues-schematic` is `clinician reviewed`; the other three schematics remain `review required`. Docutis therefore uses a two-layer model: embedded fields are compatibility safeguards, while `review-status.json` is authoritative for published review badges. Do not rewrite historical attestations to force the layers to match. Each SVG has an internal title and description, a meaningful HTML alt text and adjacent educational explanation. Project ownership and automated structural validation do not establish clinical correctness or make a schematic a diagnostic substitute.

Structured case images live under `assets/media/cases/` and are registered in `case-data.js` (not `media-data.js`). Acceptable licenses match this document: `CC BY 4.0`, `CC BY-SA 4.0`, `CC0 1.0`, `Public domain` and `Project-owned`. See `CASE_SCHEMA.md` and `CASE_LICENSING.md`.

Every image under `assets/`, whichever module uses it, also needs a record in `image-registry.json`. See [IMAGE_REGISTRY.md](IMAGE_REGISTRY.md).

## Data model

Condition media lives in `media-data.js`, independently from clinical content in `data.js`. Each item must provide:

- a stable `id` and an existing `diseaseId`;
- a controlled `type`: `clinical-photo`, `dermoscopy`, `histopathology`, `diagram`, `illustration` or `procedure`;
- an HTTPS URL or safe local `assets/media/` path in `src`;
- intrinsic pixel `dimensions` to reduce layout shift;
- `title`, `caption`, `alt`, `diagnosis`, `educationalDescription` and optional `anatomicalSite`;
- explicit `patientIdentifiable: false` and a documented `consentBasis`, including a clear not-applicable basis for non-patient diagrams;
- `source`, controlled `license`, `attribution`, HTTPS `sourceUrl` and independent `metadataCheckedAt` date;
- `reviewStatus` and `clinicalReview` metadata governed independently from the condition record.

Allowed license values are `CC BY 4.0`, `CC BY-SA 4.0`, `CC0 1.0`, `Public domain` and `Project-owned`. An external URL cannot claim the `Project-owned` license. A page being publicly visible is not evidence that an image can be reused.

## Review and fingerprints

Every new media item starts as `clinician review required` with `clinicalReview: null`. A physician-reviewed media item requires a review date, physician role, specialty and a matching deterministic media fingerprint. The fingerprint includes clinically meaningful presentation, diagnostic, source, license and attribution metadata but excludes the source metadata-check date and review metadata.

Media is deliberately separate from `data.js`, so adding or changing an image does not silently invalidate the clinical-text fingerprint for a disease. It instead invalidates the media item's own review fingerprint. This keeps the existing clinical governance intact while preventing reviewed media metadata from becoming stale.

Run `node scripts/media.js` before proposing a media change. Automated validation cannot establish consent, de-identification, clinical representativeness, authorship or license validity; those remain human review responsibilities.

## Display behavior

Condition details render an Educational media section only when validated media exists for that disease. Images load lazily, declare intrinsic dimensions, include descriptive alt text and show caption, educational purpose, source, license, attribution, metadata-check date and review status. A failed image load is hidden and replaced by a readable unavailable-state message while provenance remains visible. Conditions without media do not render an empty gallery.

## Contribution checklist

Before adding media, confirm all of the following:

1. The image materially improves dermatology education.
2. The source is authoritative and the reuse license explicitly permits repository and public-site use.
3. Required attribution is accurate and complete.
4. The image contains no patient-identifiable information: `patientIdentifiable` is explicitly `false`, and the consent, institutional permission or non-patient origin is recorded in `consentBasis`.
5. The caption and alt text are descriptive without asserting an unsupported diagnosis.
6. The diagnosis mapping and educational description receive clinical review.
7. The source URL, license evidence and metadata date are recorded in the pull request.

Never scrape images, copy from search results, infer a license, or mark media clinician reviewed because automated tests pass.

## Putting an image on hold

`image-quarantine.js` lists images that wait for a rights or privacy decision. `hidden` images are replaced by a neutral placeholder before the browser requests them, and exercises that depend on them are left out. `review` images stay visible. The two review workbenches load the same list. Do not write a reason into this public file; it belongs in the private register. After changing the list, run `node scripts/pages-exclude.js --write`. It rewrites `_config.yml`, so GitHub Pages does not publish the hidden files; a test fails when the two lists differ. The service worker deletes cached copies. The files remain in the public repository and its history, so a hold is not a deletion.
