# Wartezimmer · 24 outpatient visits

Fictional postgraduate exercises in German, Turkish and English. Physician and translation review required. No clinical decision support, prescription authority, validated grading or patient attribution. No enrolment, shared edits or patient files.

## Integration boundary

Inspected main `725cfbda2f2ebfafd277e905b200702b80033798`, #388 `0a1385afe5fcaedf801c1ea9afc1cbd8625c142e` and #390 `a6bd74dc2a07d20a5cd196424d2e672d0681d2d0`. Checked Duet's reservations at `6ec731d37fbfa0bcd4ff2fa30f245c02556f3c08`. Full reference set in `duplicates.json`.

Main uses the older contract. The isolated entry point exports `simulations` from `index.mjs`. Call #388's `validatePack` in the integration environment, then use `replay` and `viewFor` exclusively. Tests load pinned Git objects in memory. Do not concatenate the raw records into a blind page. Check the eventual bundler's JSON import handling and map the namespaced evidence keys before registration. No UI or engine fork is included.

Every visit has conditional follow-up questions, an exposure card, three examinations, a case-specific investigation plus a low-value distractor, four decisions, three possible return contexts, senior feedback, a changed variable and an unresolved clinical question. The same return symptom is intentionally used to compare how earlier decisions affect reassessment. Actual learner documentation comes from the V2 projection. The German examples in `queue.json` illustrate the intended plan and are for reviewers only.

## Coverage and overlap

The first twelve visits on #388 and staged 701–718 on #390 were checked. The steroid-masked dermatophyte problem in 003 is already covered. Slot 743 addresses an intermittent drug exposure instead. Other overlaps have different decisions. The glove case tests causal relevance outside the hands, the vesicular case tests a distant foot focus, and the crown case tests sustained exposure rather than acute shedding. The venous pair separates safe compression from a red-leg differential.

| ID | Specific decision | Article lead or reason to wait |
| --- | --- | --- |
| 721 | Reconstruct actual steroid use before escalation | Arm fold |
| 722 | Shampoo contact time | Beard only, no scalp view |
| 723 | Supervised withdrawal and rebound | Partial face, privacy hold |
| 724 | Separate inflammatory activity from tunnels | Operative panels excluded |
| 725 | Interpret yeast in a macerated fold | Missing Candida confirmation |
| 726 | Community exclusion and stewardship | Missing non-bullous consented view |
| 727 | Superficial pustules versus abscess | Lower back only, consent conflict |
| 728 | Renal dose in early unilateral eruption | Later thoracic stage |
| 729 | Avoid incision of recurrent digit infection | Low resolution, erosive stage |
| 730 | Pressure relief and safe plantar treatment | Small pretreated panel |
| 731 | Transmission and expectations at the pool | Missing suitable adult arm view |
| 732 | Sample an outlier before field therapy | Single focus only |
| 733 | Margin control on nasal ala | Arrows and facial privacy |
| 734 | Expedite tissue and regional assessment | Ulcer only, operative bed excluded |
| 735 | Test relevance before work restrictions | Plant exposure illustrates morphology only |
| 736 | Interpret discordant hand and foot tests | Palms during immunotherapy |
| 737 | Reassess an enlarging plaque | Prior shortlist and conflicting consent |
| 738 | Establish perfusion before compression | Varicosities only |
| 739 | Reassess apparent antibiotic failure | Ulcer, infection or consent mismatch |
| 740 | Check mucosa, nails and activity | Dorsal foot |
| 741 | Test window and pregnancy | Back only |
| 742 | Evaluate exposure and stopping rule | One participant, vertex baseline |
| 743 | Link recurrent fixed site to intermittent tablet | Lumbar site, different medicine |
| 744 | Preserve tissue in an evolving keratotic lesion | Small pre-biopsy panel |

## Evidence and release gates

`evidence.json` maps the inspection version, URL, locator and scope to each case. Clinical reasoning is editorial interpretation. The broad references on a statement are the case reading set. Scope in the matrix limits what each source supports. DermNet is used only for clinical text. Medication exposure is fictional. Exact labelled examples are restricted to the specified German formulations. The five-day antibacterial option uses UK NICE alongside the German label, which leaves duration to the treating clinician. Check local resistance, access and current German information. No dose is endorsed for unverified products, digital HSV treatment, field agents or unspecified steroid preparations. Review exceptions, conservative management, time intervals and escalation locally. No histological result was invented to close an oncology visit.

`queue.json` contains a simulation fingerprint and blocking questions. A change requires fresh review, including source and media revisions independently. `images.json`, `rejected.json`, `reservations.json` and `discovery.json` distinguish article discovery, selected candidates, exclusions and whole-publication holds. Search included Europe PMC open-access title, abstract and figure queries, JATS permissions, consent paragraphs, case narratives and legends. Discovery counts include nonspecific search hits. Only proposed figures underwent individual adjudication. Resolution denotes delivered full figure pixels. Consent extracts are abbreviated, with locations for reinspection.

All images are pending. Eighteen publications have explicit written image statements and CC BY 4.0 links. The nineteenth, 727, has a specific statement alongside generic waiver language and remains blocked. Never infer that publication permission clears reuse, privacy, authorship, diagnosis or patient independence. No human approvals. No alternative angle, crop or follow-up from a reserved paper is available to another slot. Five slots have no retained lead. Recheck new PRs and unpublished reservations before integration.

The duplicate report includes 806 distinct raster blobs and the source records of all ten open PRs at the audit snapshot, plus Duet's staged branch. Five rejected sources occurred in existing records, including two already in impetigo source audits. The ledger SHA for 728 and the zero-distance image for 733 are stronger matches. The prior 737 shortlist is a conservative exclusion. An extra comparison of candidate panel windows in `panel-checks.json` flags 738 at distance 9 from DCA-0456. Visual comparison shows a leg overview versus two dermoscopic pigmented-lesion views. The pixels differ. Keep the identity gate open. Hashing cannot establish independence across unrelated reports, visits or angles.

The V2 schema has no approved illustration slot. A future separate renderer could display a cleared neutral asset after e01, before the differential, only with an explicit other-person notice in the chosen language. Keep article titles, credits that identify the diagnosis, other panels, annotations, identifiers and outcome dates out of the blind phase. If licence attribution or privacy cannot be satisfied, withhold the picture. Never display the research manifest in the consultation.

## Reproduce

From this directory on Node 24, with the pinned Git object present, run the following.

```sh
git fetch --depth=1 origin refs/pull/388/head
node review.mjs
node --test validation.test.mjs v2.test.mjs
```

If #388 has moved, retrieve the pinned commit first. The standalone validation test works without that commit. It checks languages, dependencies, reservations, collision status, source mapping and fingerprints. The V2 test uses the real contract, engine and editorial checks, including late history and a combined set of 36 visits. For the main regression suite use `CI=true node --test --test-concurrency=3 tests/*.test.js` from the repository root with a working Chromium on PATH.

`Review.pdf` is a 24-page phone review sheet. It links to original publications and whole figures which can include sensitive or operative material. No photographs are embedded. `python review.py --pdf` regenerates it using a local ReportLab installation and DejaVu Sans. The offline reviewer uses local Pillow. None of these tools is an application dependency.

For private inspection save original, unmodified figure bytes from the recorded figureURL locally as `.scratch/sim-721.photo` and analogously for each candidate, or use `python review.py --local /private/input`. Running `python review.py` writes only ignored `.scratch/review.html`. Missing bytes stay blank. A wrong SHA stops generation. This file may contain full clinical figures. Never share it or stage scratch data. Delete private copies after review.

For a repeat comparison set local Git refs to the revisions listed in the report. Use a private directory for all output.

```sh
mkdir -p .scratch
python screen.py index origin/main origin/rare origin/pr343 origin/pr346 origin/pr369 origin/pr370 origin/pr371 origin/pr372 origin/pr384 origin/pr385 origin/pr388 origin/pr390 > .scratch/db.json
python screen.py .scratch/db.json .scratch/*.photo
python panel_screen.py .scratch .scratch/db.json > .scratch/new-panels.json
```

Review the results manually. The full corpus comparison and panel check used the locally retrieved files. Regression tests compare recorded signatures and manifests and do not redownload photos.
