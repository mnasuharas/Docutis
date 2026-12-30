# Real case evidence

Published patient evidence for editorial review. Everything here is an unreviewed AI draft. No clinician has checked a case, a fact or a teaching idea, and nothing here changes a production record, its screening or its review status.

| File | Content |
| --- | --- |
| `REVIEW-QUEUE.md` | Start here. Coverage matrix, sorted candidates, blocked cases and best external leads |
| `candidates.json` | Contract file: 30 candidates and 15 blocked library cases |
| `held-case-i20261224-03.json` | Archived evidence only. Image and guardian consent unresolved. Excluded from candidates. |
| `maps/` | One evidence map per candidate |
| `library-audit.json` | One row for each of the 223 library records |
| `external-leads.json` | 94 publications outside the library: 87 open leads, 7 blocked |

## How to read a map

- `observed`: what the source reports as seen, measured or done.
- `sourceInterpretations`: what the source authors concluded from it.
- `educationalPossibilities`: our own unreviewed teaching ideas. They are not in the source.
- `differentials` and `management`: as documented, never a recommendation.
- `followUp.level`: `serial-images` means the source prints the same patient at two or more times. Docutis itself holds only the images in `record.imageIds`.
- `locator` and `anchor`: section and paragraph, and a few words from that place. ¶ counts the blocks directly under that heading in the PubMed Central XML named in `textVersion`.
- `fit: adjacent`: the case borders the category but does not belong to it.

`priority.educationalValue` and the lead scores are AI estimates for sorting only.

## What was read

- Full article text for all 30 candidates, for all 15 blocked cases and for 28 further library cases marked `reserve` or `no-history`.
- For external leads, the case text of most articles, and only the course sentences and legends of those marked `case text screened`. Licence, consent and figure credits were searched in the full text of all 94.
- Not reopened: 24 library records from articles (`not-reopened`).
- 119 library records are archive or repository images without a published patient course.
- Figures of ten leads were opened on 2026-12-30 and are described in `missingChecks`. For all other leads recognisability is judged from legends only. No figure was stored.
- New leads were compared with every DOI and PMC number in this repository. The separate comparative dermoscopy registry was only partly compared.

## Rights rules applied

CC BY 4.0 confirmed by the licence link in the article XML. A case is blocked when the article prints no consent sentence, says only "obtained or waived", or limits consent to study participation or to taking photographs. CC BY 2.0 is not on the allowed list. Rights of single figures still need a check on the publisher page.

## Checks

~~~sh
node --test tests/sprechstunde-contract.test.js
node sprechstunde/shared/verify.mjs evidence
node --test sprechstunde/evidence/evidence.test.js
node sprechstunde/evidence/verify-sources.mjs   # network; reads article text only
node sprechstunde/evidence/queue.mjs --write    # after any data change
~~~

`verify-sources.mjs` fetches each article from the PubMed Central open data bucket and confirms DOI, licence, figure labels and every anchor at its stated place. It proves that the words are there, not that our summary of them is clinically right.
