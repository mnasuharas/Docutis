# Pattern Recognition Lab 3.3 · isolated physician review

Educational drafts only. No diagnosis, automated assessment, publication or substitute for medical judgement. Nothing is registered with production. Run from the repository root using Node 24, with no install step.

```sh
node scripts/pattern-learning-v33/build.js > /tmp/docutis-visual-review.json
node scripts/pattern-learning-v33/preview.js
# Open http://127.0.0.1:8333/ locally
```

## Evidence and scope

[Review index](review-index.json) contains only derived identifiers, counts and relationships. The first command resolves the full machine-readable inventory with diagnoses, original verification wording, evidence references, candidate pairs and localized content at use time. Keep it local and away from blind screens. The preview reads the same builders. Restart after source changes. Rebuild the committed projection with `node scripts/pattern-learning-v33/index.js > docs/pattern-learning-v33/review-index.json` and inspect the diff. Never hand-edit counts.

436 paths across 434 case keys, 422 images and 420 keys eligible for local free-Academy review. Keys include source-image identifiers and asset proxies where no case ID exists. They are not patient counts. The readers join 158 core cases and 10 early records with five embedded dermoscopy studies, 229 In Situ Hunter records, two contrast additions, five pink additions, five context additions, eleven further clue images and eleven trichoscopy/onychoscopy views. Same paths reuse one row. Byte-identical aliases are reported separately. No link-only figures, clinical overviews, general atlas illustrations or unused orphan assets. The two files for ISIC_0010036 share an ID but have different revisions. Always join by asset ID **and** revision.

- A links an explicit description to one image, including caption drafts. 55 eligible images have A entries. None has a verified localization key.
- B holds case observations, source descriptions, pattern links and tokens, including original uncertainty. 167 eligible images have B entries. A and B overlap. The ref points to the local teaching record. The source URL identifies provenance and does not imply the author endorsed a Docutis interpretation.
- C is general teaching, e.g. [DermNet pattern analysis](https://dermnetnz.org/cme/dermoscopy-course/pattern-analysis). It never populates a case. D is reserved for unverified AI observations. No new observations or coordinates were inferred.
- Copyright, permission, quarantine and file integrity are separate from clinical review. Hidden companion images exclude core case packages conservatively. Privacy pending remains pending. Free-Academy use is not clearance for distribution, commercial reuse or training. Preserve attribution, licence, source, modifications and share-alike conditions from image-registry.json. Never upload the review store.
- 42 eligible rows reference existing region hints or overlays. The pointer preserves the original record and licence without copying coordinates or assuming that an overlay is a reviewed ROI. Some source images also carry baked-in marks. Check each before use.

## Reading coverage and deciding what to acquire

The 27 rows in review-index.json index candidate mentions by canonical links and conservative English expressions. These are retrieval leads. The index may miss synonyms or return non-specific dots, vascular points, ambiguous colour or teaching comparisons. Inspect certainty and original evidence before making any claim. A missing mention never denotes absence. Distinct lesion keys collapse documented aliases only. Cross-patient independence remains unknown. Related pair and sequence IDs indicate overlap with an indexed image, not verified teaching of that structure.

21 terms have leads across 74 eligible images. Zero have clinician-verified keys. P1 acquisition means fewer than two candidate images, P2 two or three, P3 four or more. Start with the six empty rows (typical network, abrupt cutoff, negative network, glomerular vessels, comma vessels and spoke-wheel structures). Check existing reports for synonyms before acquiring media. Defer unsupported contrasts such as dotted versus glomerular rather than assign an answer by diagnosis.

## Physician workflow

1. Start with priority 1 overlays and proposed exercises, then priority 2 descriptions and priority 3 missing evidence. Verify lesion provenance, exact frame, visibility and confounding hair, scales, reflections or printed marks. Confirm translation and scope against the referenced observation. Check the four different sources in each sequence for republished images. Distinct URLs and known alias checks reduce repetition but do not prove independence.
2. Select the structure and tap the image or enter original X/Y coordinates. Drag after zoom to pan. Use a centre and edge for circles or three or more vertices for polygons. Save explicitly before navigation. Edit a label or redraw the geometry. Undo removes a partial vertex first, then a saved operation. History is limited to 30 changes on the current image.
3. Decisions apply locally to the image draft. Approval requires a saved mark and explicit confirmation. Edits and imports return to pending. Rejected and approved images are skipped by Next. No decision generates a production attestation. Export before clearing browser data. Do not include identifiers in notes. Use one browser tab. Browser storage is local and unencrypted.
4. Import a schema 33 export on the same image. Import replaces that image's current draft after confirmation. Changes to provenance, image bytes or dimensions block reuse. The stale reset archives incompatible local records under a separate key. The separate v2 workbench store and production registry remain untouched.

## Integration boundary

Require scripts/pattern-learning-v33/build.js in a trusted local process, call build(), then pass the result to select(data, mode, assetId, exerciseId, lang) from pattern-learning-v33/select.js. Use a contrast ID for compare or a transferReview ID for transfer. Return only the selection result to an observation surface. Keep records, source titles, notes, paths, and feedback outside the pre-reveal DOM. Use same-origin opaque image handles and neutral localized alt text. Render mandatory credit from the registry. Where attribution reveals diagnosis, keep the image in disclosed review. The local preview is a disclosed physician surface, never a blind learner client.

All six modes return an explicit unscored prompt or an exclusion. Current registry has no trusted keys. Do not wire local approvals into scoring. Any future scored integration requires an independently reviewed positive answer and, for localization, reviewed geometry matching the exact revision. Contrast drafts compare documented appearances. A pair is not a differential diagnosis rule. The 12 four-step sequences are proposals only. A/B/C/D roles are teaching plans requiring review, including whether C is sufficiently subtle and D a credible mimic. Sequence steps link to the three adjacent pairs. Avoid replaying previous lesions across sequences in one learner session.

Run `node --test tests/pattern-learning-v33*.test.js` and `CI=true node --test tests/*.test.js`. See [independent QA](QA-368.md).
