# Image registry

`image-registry.json` holds one record for every image under `assets/`. It is the only source for the table in `THIRD_PARTY_LICENSES.md`.

## Adding or changing an image

1. Put the file under `assets/`.
2. Run `node scripts/image-registry.js --write`. It adds an empty record. If a file changed, it refreshes the hash and resets the earlier checks.
3. Fill in the record from the source page. Do not guess a missing value; leave it empty.
4. Run the command again to rebuild the table.

`node scripts/image-registry.js` only checks and is part of CI.

## Three separate decisions

Copyright, privacy and clinical correctness are independent. `reviewStatus` records each one.

| Value | Meaning |
|---|---|
| `evidence-checked` | The licence was read at the source on `verificationDate`. This is a documented check, not a legal approval |
| `pending`, `open` | Nobody has decided yet |
| `approved` | A named person has decided. The name and date are in the private register |
| `not-applicable` | The question does not arise, for example privacy for a drawing |

An open licence says nothing about patient consent.

## Fields

- **Identity:** `assetId`, `path`, `caseId`, `modules`, `SHA256`, `duplicateGroup`
- **Origin:** `title`, `sourceUrl`, `originalImageUrl`, `sourceFigure`, `author`, `copyrightHolder`, `sourceImageCompared` (`true` when the file was compared with the source image)
- **Licence:** `license`, `licenseVersion`, `licenseUrl`, `attributionText`, `modifications`, `shareAlikeNotice`, `otherLicenseLabels` (different labels still used elsewhere in the project)
- **`commercialLicenseStatus`:** `allowed`, `version-unclear`, `conflict`, `own-work`, `own-work-undocumented` or `open`
- **`consentStatus`:** what the source says
  - `image-publication-consent`, `publication-consent`, `study-consent`, `obtained-or-waived`, `consent-waived`
  - `archive-declaration`: the ISIC Archive terms make contributors declare that images are de-identified and consent was obtained. The archive does not check this.
  - `stated-not-applicable`, `stated-not-obtained`, `not-found`, `not-checked`, `not-applicable`
- **`consentEvidence`:** public article, DOI or page that states it
- **`ethicsWaiverStatus`:** `waived`, `approved` (approval stated, waiver not), `unclear`, `see-source`, `not-stated`, `not-found`, `not-checked` or `not-applicable`
- **`identifiabilityRisk`:** always `restricted` for patient images. The assessment is in the private register.
- **`permittedUses`:** uses that are allowed today. `free-academy` with a pending privacy review only describes the existing use. An empty list means the image waits for a decision. Add a paid use only after a person has decided on copyright and privacy.
- **`evidenceSupportedUses`:** a suggestion, not a permission. These uses fit the licence and an explicit consent for publication found at the source.
- **`restrictions`**, **`verificationDate`**, **`evidenceReference`** (key in the private register)

Uses are independent: `free-academy`, `paid-academy`, `premium-library`, `mobile-app`, `paid-pdf`, `social-media`, `advertising`, `presentation`, `commercial-course`, `ai-training`, `ai-validation`, `segmentation-dataset`, `third-party-licensing`.

## What must never be added here

Consent forms, patient details, privacy notes on a single image, or correspondence. They belong in the private register.
