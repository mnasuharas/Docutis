# Tools

| File | Purpose |
|---|---|
| `gallery.py` | Builds a local picture gallery. Refuses to write into the repository. |
| `review_pdf.py` | Builds the numbered review PDF for a phone. Same refusal. |
| `check_images.py` | Checks the manifest: licence, consent wording, groups, duplicates, missing fields, no picture files in this folder. |
| `research/` | The scripts of the literature search, kept so that the screening can be repeated. They read the open PMC data set (`pmc-oa-opendata`), use paths of the work machine and are not part of the site. |

Python 3 with Pillow is needed, for the PDF also reportlab. Nothing here is loaded by Docutis.
