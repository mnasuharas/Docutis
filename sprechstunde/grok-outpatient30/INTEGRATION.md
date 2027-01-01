# Wartezimmer · Review handoff for 925–950

Stacked draft against grok/wartezimmer-outpatient-30, verified at ec506c6b2e12779dc8fe0f51d7fb3e57ba931bb5 (#413). The 175 registry slots come from the parent integration project. This change adds no registration, UI, photographs, service worker edits or publication step. The 26 fictional teaching visits and all translations require physician review. The acne cases 921–924 received a separate editorial and safety pass and remain outside the approved export.

## Changes after 729d41b

The acne follow-up choices now distinguish acute warning signs from stable visits in 923 and 924. The source list for 921 includes both cited product labels. Six additional decision paths in 936, 938, 942, 945, 947 and 949 have regression coverage. Clinical and translation review remains open. The duplication table below is the original reconstruction measurement at 729d41b.

## Exports and gates

| Module | Consumer | Count at handoff |
| --- | --- | ---: |
| index.mjs, v2Visits | Raw parent pack for isolated testing | 30 |
| readiness.mjs, reviewCandidates | Independent physician review | 26 |
| readiness.mjs, integrationReady | Approved subset | 0 |

All 26 are reconstructed and technically validated, zero unfinished. No one has approved them. Every visit retains the contract status `clinician review required`. The readiness map records editorial state separately from clinical status. Do not treat the raw array as an approved catalogue.

## Reproduce in a checkout

~~~sh
CI=true node --test tests/sprechstunde-grok-outpatient30.test.js tests/sprechstunde-clinical-rebuild-26.test.js
git diff --check ec506c6b2e12779dc8fe0f51d7fb3e57ba931bb5...HEAD
~~~

Both suites passed on the isolated GitHub snapshot. The final package run covers 94 parent checks and 35 additional checks, 129 total. The complete repository suite was outside this partial checkout. The old collision test imports only the original 12. The additional test imports all 175 expected IDs from pilot/registry.mjs and checks their union with all 30 draft IDs. This is a slot check, not a build of the combined clinic.

1. Load reviewCandidates in an isolated V2 review environment and resolve references through evidence.mjs. Use new sessions because the parent event IDs now encode different clinical decisions.
2. Review each full visit and return, including the prescription, safety thresholds and DE/TR/EN meaning. Record actual physician decisions in the owning governance workflow. Reconcile against the current catalogue and applicable source versions.
3. Only the lead integrator should stage accepted IDs and corresponding reference mappings. Keep 921–924 separate. Run the entire repository suite and public-page checks on the integration branch before any release decision. This draft must stay unregistered.

## Coverage and similarity

284 history questions, 78 examinations, 56 investigations, 130 decision steps and 79 follow-up scenes. Three primary runs per case exercise full information, one relevant omission and a harmful decision. An additional 584 replays vary one first-visit choice at a time with complete or minimal elicitation. All scenes are reached. The engine selects the first matching scene. A complication takes precedence over missing information. The rosacea switch also has an adequate second-treatment trial. Results ordered for later stay hidden until return. Simulated events and visit intervals are teaching examples, not predicted treatment effects or mandatory waiting periods.

The same counting functions were applied to the parent and rebuilt cases. The denominator is distinct clinical text per visit, language and group, at least five words, lowercased and punctuation-normalised. The numerator counts occurrences after the first in another case. Prompts, mirrored notes, isolated terms, references, explicit safety blocks and code are excluded. Therapy includes decision labels and report medication. Teaching includes explanations and selected report sections. Shared technical helpers, numbers of lines and translations of a single sentence are not counted as duplicate cases.

| Group | Parent repeats / units | Rebuild repeats / units |
| --- | ---: | ---: |
| Answers | 475 / 598 | 0 / 500 |
| Examination | 100 / 182 | 0 / 211 |
| Therapy and decisions | 637 / 867 | 0 / 315 |
| Results | 75 / 78 | 0 / 62 |
| Course | 150 / 156 | 0 / 207 |
| Teaching | 1790 / 1892 | 0 / 1082 |
| Total | 3227 / 3773 | 0 / 2377 |

For partial reuse, the Jaccard index compares sets of five consecutive words with numbers masked, within each language for all 325 pairs. Maximum pairwise overlap fell from 75.40% to 1.92% in German, 69.84% to 3.47% in Turkish and 79.15% to 3.45% in English. Shorter phrases and structural conventions still recur. Neither count measures clinical correctness, and neither is comparable to the prior source-line statistic.
