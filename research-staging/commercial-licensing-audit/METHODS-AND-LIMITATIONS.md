# Methods and limitations

*This is a technical audit, not legal advice. Baseline commit `6f6fc48e8dd631f461e02d1b29f5c6c13d72b091`, evidence date 26 December 2026.*

## Coverage

| Area | Coverage | Detail |
|---|---|---|
| Automated metadata review | 100% | 728 of 728 files |
| Original source verification | 100% licence record; 88% image match | 626 of 708 third-party files matched to the original picture; 82 checked by source record only |
| Individual visual inspection | 100% | 703 of 703 unique photo files, by AI on contact sheets; no clinician review |
| Attribution verification | 100% of files; 25 modules in 4 settings | light and dark, desktop and mobile, not every combination |
| Patient privacy assessment | 100% first pass | needs confirmation by a person |
| Commercial-use assessment | 100% first pass | 15 scenarios per file |

**This is a complete first pass, not a finished clearance.** Every file has a record, a licence check and a visual check. Consent evidence is incomplete for many images, and no lawyer or clinician has reviewed the result.

## What was done

1. Listed every tracked image file, plus embedded and generated references in the code. Loaded the image registries by running them, not by reading text.
2. Recorded SHA-256, a perceptual hash, size and format for each file.
3. Checked each ISIC image on the ISIC service, each article through its PubMed Central XML, and each Commons file through the Commons service. For Mendeley Data and one journal, opened the pages directly.
4. Compared files with the original pictures by feature matching. Weak matches were checked by eye.
5. Read the licence section and figure captions in each article for exceptions, and searched each article for consent wording.
6. Viewed every unique photo for faces, tattoos, jewellery, names and other identifying details. No image left the audit environment, and nobody was identified.
7. Opened 25 modules of the running site in four settings and recorded which credits appear.
8. Rated each file for 15 uses.

## How the ratings work

- A patient image is GREEN for privacy only if no identifying feature was seen **and** the article documents consent to publication.
- A documented ethics waiver keeps an image at YELLOW. It is recorded as its own class.
- A possibly recognisable person without suitable consent evidence is RED.
- Conflicting licence statements that include NonCommercial are RED for paid use.
- A missing fact is written as UNKNOWN and never counted as a pass. No file is rated UNKNOWN overall, because each one had enough evidence for GREEN, YELLOW or RED. Single fields can still say UNKNOWN.
- In "overall today", a credit gap counts as YELLOW, because a code change cures it.

## Limits

- **Visual review was done by AI on contact sheets.** Small details can be missed.
- **82 of 708 third-party files were not matched to an original picture:** 77 from Commons (the site asked for long pauses between downloads), 5 from other sources. Their source records were checked.
- **Not opened directly:** two publisher pages, the ISIC terms page, and official law sites. Findings there rest on search results or metadata.
- **Consent wording is taken from articles.** No consent form was seen.
- **Lesion identity** is known only where ISIC gives a lesion ID. Patient identity across lesions is unknown.
- **Copyright holders** are those named by the source. Hidden third-party rights cannot be excluded.
- **Docutis Vision's own dataset was not available and was not audited.**
- Two modules, Decision Trees and Inflammatory Cases, showed no images during the crawl.

## Repeat the audit

`tools/export_registries.js` reads the registries. The evidence join and the workbook scripts are in the private package. `validator/license-validator.js` needs only Node.js.
