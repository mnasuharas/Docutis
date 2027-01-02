# Fine Distinctions · advanced acquisition

Private review inventory as of 2027-01-02. Based on main at `a2e4962993536c25b44784e5bfa6edbe875f5b7b` after #418. The draft is independent of the Academy runtime. No clinical or publication decision has been recorded.

## Scope

81 candidate assets from 81 publications. One counted view per adult case, including one two-angle figure. The five group totals are in `screening.json`. These counts describe the selected material, not complete coverage of all requested diseases.

The private package contains the numbered catalogue, offline images, trilingual descriptions, source details, evidence, limitations and comparison suggestions. This directory deliberately excludes case-level data, links, photos, previews, screenshots, patient histories, consent text and image fingerprints. Only the aggregate summary and local validation tools are tracked. Keep the extracted archive outside the checkout. Never force-add it.

## Selection

- Europe PMC discovery and 712 local full-text XML candidates. Only selected records were individually assessed. Article permissions had to link CC BY 4.0. Publication consent had to cover images. A waiver alone did not qualify.
- Checked source diagnosis, figure, view, adult age or adult-only cohort, separate figure credits and privacy. Selected crops exclude eyes, identifying faces and intimate regions. No textbook inference of skin type.
- Compared decoded crop pixels with the source rectangle. Metadata-free PNG output, no rescaling of the asset and no tonal correction. The package flags small fields and atypical cases.
- Checked DOI and SHA-256 against available records, including the three additions in #418. Compared original and output perceptual hashes across cases and against 810 raster files and 166 additional recorded hashes. No Hamming distance at or below 10 across those groups. Hashes cannot establish patient identity across publications.
- Separate patients are differential comparisons only. No same-lesion provenance is implied. No assessment eligibility, registry mutation, deployment or merge.

## Offline verification

Run from this directory with Node.js. The first command requires no private data.

```sh
node --test verify.test.mjs
node verify.mjs /absolute/path/to/extracted-private-package
```

The second command checks the inventory and hold flags, file hashes, PNG dimensions, crop bounds, languages, references, unique identifiers and distances between recorded pHashes. It does not retrieve the source images, calculate new pHashes, repeat the repository-wide scan or adjudicate diagnosis, privacy or rights. The full audit must be revisited before any future import.

Keep the clinical review field null and all candidates out of public delivery. The article's publication consent statement and copyright licence are separate from approval for use in Docutis.
