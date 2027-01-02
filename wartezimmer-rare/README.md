# Wartezimmer rare: twelve consultations and a picture research database

Draft. **Clinician review required.** No consultation is reviewed, no picture is approved, nothing is loaded by the site.

| Folder | Content |
|---|---|
| `simulations/` | `sim-751` to `sim-762` in German, Turkish and English, sources, evidence map, proposed picture places |
| `images/` | Picture candidates, reservations for other branches, article log, coverage |
| `docs/` | German documentation, evidence matrix, review queue (Turkish), coverage, gaps, consent, duplicates, rejections |
| `compat/` | Unchanged copies of the Sprechstunde V2 contract and the compatibility notes |
| `tools/` | Local gallery, review PDF, checks, search scripts |
| `tests/` | Tests for all of the above |

## Rules of this folder

- The patients in the consultations are invented. The people in the candidate photographs are real and published. The two are never mixed: no history, laboratory value or outcome from a consultation is attached to a real patient.
- No photograph, gallery or PDF is stored here. Main is served to the public by address, so an unreviewed picture in the repository would be published. `.gitignore` and a test guard this.
- The numbers in `docs/image-*.md` come from the data files. "Opened" means that the figure itself was looked at, not only at the legend.

## Commands

```
node --test wartezimmer-rare/tests/*.test.mjs
node wartezimmer-rare/tools/check_sources.mjs
node wartezimmer-rare/tools/build_docs.mjs            # add --write after a change of the data
python3 wartezimmer-rare/tools/check_images.py
python3 wartezimmer-rare/tools/gallery.py /outside/the/repository
python3 wartezimmer-rare/tools/review_pdf.py /outside/the/repository/review.pdf
```

Some network folders rewrite the metadata of image files. Then the SHA-256 differs although the picture is the same. Keep the gallery on a local disk for `check_images.py --pictures`.
