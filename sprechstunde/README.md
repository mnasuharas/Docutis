# Sprechstunde · 175 outpatient simulations

The first eight patients rotate daily. Expand the intake to search by number or complaint. Return visits, outstanding results, newly available results, unfinished work and completed visits stay separate. Patient numbers are stable across languages and independent of the order of the packs. They do not indicate urgency.

## Reconciliation

Base `ebc5f974381ca5dfdbaadbd30dcfc0e41935d689` includes #393 and #395. The selected baseline is #398, followed by the four unique packs. Counts below are incremental. No case is counted for a second language, an archived version, or a parent PR.

| PR | Verified head | Retained IDs | V2 | Compact | Disposition |
| --- | --- | --- | ---: | ---: | --- |
| #388 | `0a1385afe5fcaedf801c1ea9afc1cbd8625c142e` | 001–012 | 12 | 0 | Engine and original cases via #396 |
| #390 | `a6bd74dc2a07d20a5cd196424d2e672d0681d2d0` | 701–718 | 0 | 18 | Via #394 and #396 |
| #391 | `5122f79213e45c66bf4b18af818ae5641f9b7a91` | 721–744 | 24 | 0 | Full histories and follow-up via #396 |
| #392 | `a8c67ded2cb16735057f3cd99afc7e61724d4779` | 751–762 | 12 | 0 | Full rare cases via #396 |
| #393 | `033fe225628741d7fd54d0eec4984459b021d64f` | 781–783 | 0 | 3 | Published illustrations retained from main |
| #394 | `4853e500831459729ece01acee402f962509e233` | — | 0 | 0 | 36 abbreviated adaptations superseded, others counted above |
| #395 | `a2c541d840da3e396f4647aab189f42d6f023d77` | — | 0 | 0 | Offline protocol already on main |
| #396 | `a6b39f1ad86eb2a8d469bd654de6afa9f66f1cba` | — | 0 | 0 | 69 already in #398 |
| #398 | `53c599ffbae23e3f41c0cb246ea243670e345b9e` | 801–818 | 0 | 18 | Unique addition to its 69 inherited cases |
| #399 | `91c375a5bfd6cf9872536e90ebb70b0bcc70c860` | 821–844 | 8 | 16 | Compact from 829 |
| #400 | `3516727a2d857e923c8587d320f32ef8bd1529e2` | 891–914 | 10 | 14 | Compact from 901 |
| #401 | `a71829feaac4678f44d973b84f5cc59a6cf32679` | 851–870 | 20 | 0 | Oncology |
| #402 | `307b43058e6b0b21aa04112aaf41a4cf636978b6` | 871–890 | 20 | 0 | Systemic disease |
| **Total** | | **175 unique** | **106** | **69** | |

Each ID, intake, learning objective and source can be inspected with `node scripts/sprechstunde-inventory.mjs 2027-01-01`. The sources of the discussions are teaching references. The fictional patients have no clinical approval. The candidate lists are editorial metadata only. No new photographs were added.

**Related decisions retained.** 001, 831, 832 and 908 distinguish application history, friction, steroid exposure and pustules during prolonged antibiotics. 007 concerns facial treatment while 822 prioritises vision. 703 and 872 differ in muscle and respiratory assessment. 733 covers clearance before repair, 858 a progressive scar, 859 a treatment-resistant patch and 870 perioperative medication. 744 addresses misleading surface features, 864 the outlier before cosmetic laser. 781 concerns an aquarium injury and 912 a procedure-associated infection. Similar openings alone do not justify deletion.

## Replacement handoff

| Pending pack | V1 IDs still playable | Count |
| --- | --- | ---: |
| A · `cc/wz-v2-upgrade-a` | 701–718, 781–783 | 21 |
| B · `duet/wz-v2-upgrade-b` | 801–818, 829–834 | 24 |
| C · `grok/wz-v2-upgrade-c` | 835–844, 901–914 | 24 |

For each verified head, import only its `upgrade-a/`, `upgrade-b/` or `upgrade-c/` directory. Add static imports for `v2Visits` and `references` to `pilot/catalogue.mjs`, then one `{ owner, v2Visits, references }` entry in `upgrades` with the lowercase letter. Load the author's `visits.test.mjs` and check its `spoilers.mjs` against intake and history in tests. Require the exact slot set, clinical branch review and complete source mapping. For A, verify attribution and the correct examination trigger for each of the three figures in the V2 UI before enabling. Keep all original short visits available for V1 sessions and explicitly update the expected split and regression tests. Run the packager and both browser and clinical suites again. No absent module is imported.

## Physician priorities

1. Check urgency and escalation in 010, 821–822, 872–875, 880, 889, 891, 896 and 898. Review compact triage in 702, 808, 816 and 909 before release.
2. Resolve perioperative interruption in 870, steroid taper and renal crisis in 873, immunosuppressant sequencing in 872, local availability in 880, device and ACE inhibitor decisions in 886 and the disputed INR target in 889. See the [specific systemic decisions](systemic20/physician-review-queue.md).
3. On 2027-01-01, explicit validity dates flagged 21 case–reference pairs across 16 V2 cases. Check 007, 011, 762, 851–857, 860, 864, 867–868, 871 and 896. Another limitation is abstract-only reading in 19 cases. Undated or URL-only records do not establish current validity. Reconcile conflicting guidance and local prescribing information before any clinical sign-off.

## Review boundary

All consultations remain unreviewed drafts. Short visits preserve their original single decision, confidence, rationale and debrief. They lack V2 conditional branches, comprehensive senior feedback and a second management decision. Their German summary records only elicited answers, the examination and the learner's choice. Do not infer a treatment recommendation from that choice.

The clinical workbench and its expiry validator cover the original twelve V2 cases only. Generate the 175-visit physician handout with `node sprechstunde/pilot/review.mjs /tmp/clinic-review.html` using an unused output path. Review common-case uncertainties in each case's gap field and the rare-case questions in [the review queue](rare/physician-review-queue.md). Check current product information, emergency pathways, off-label regimens, paediatric use and expired references, including the cutaneous lupus guideline. No consent, evidence or clinician status is inferred from inclusion.

Clinical spot checks included [AWMF acne](https://register.awmf.org/assets/guidelines/013-017l_S2k_Therapie-Akne_2026-08.pdf), [EMA retinoids](https://www.ema.europa.eu/en/medicines/human/referrals/retinoid-containing-medicinal-products), [Valtrex section 4.2](https://www.fachinfo.de/fi/pdf/007173), [RKI community readmission](https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Wiederzulassung/Wiederzulassung_Tabelle.pdf?__blob=publicationFile&v=5) and [NICE NG141](https://www.nice.org.uk/guidance/ng141/chapter/Recommendations). The tests check structure, leakage, replay and citation mappings. They cannot establish clinical validity.

## How it fits together

| Folder | Content |
| --- | --- |
| `shared/contract.mjs` | V2 visit contract with allowed fields, conditions, and what each stage may show (`viewFor`) |
| `engine/` | Replays a visit from its events. No clock, chance, storage or page access |
| `simulations/` | One file per visit, `AUTHORING.md`, the content rules in `checks.mjs` and the source register in `evidence.mjs` |
| `common/`, `rare/` | Detailed V2 visits, references and regression suites |
| `compact/` | V1 contract and event replay for short visits and existing V1 sessions |
| `ui/` | Renders the projected model. Never sees raw visits |
| `pilot/` | Page, session in the browser tab, waiting room |
| `clinical-review/` | Claims, open questions, sources and the physician workbench |
| `evidence/` | Published real cases under editorial review. Not used by the learner page |

The public page `consultations.html` is generated from `pilot/app.mjs` and is the only published part. This folder is excluded from Pages.

~~~sh
node scripts/sprechstunde-public.mjs --write            # rebuild consultations.html
node scripts/sprechstunde-clinical-build.mjs --write    # rebuild manifest, inventory and workbench
node scripts/sprechstunde-clinical-validate.mjs         # content and source checks as of today
node --test tests/sprechstunde-*.test.js tests/wartezimmer-*.test.js
~~~

Run the full browser sweep with `CI=true SPRECHSTUNDE_SWEEP=1 node --test tests/sprechstunde-pilot-browser.test.js`. The normal suite covers both entries across eight widths. The extended run uses a fresh clinical state for each of the 175 public cases under /Docutis/.

For work on the page, start a static server at the repository root and open `/sprechstunde/pilot/index.html`.

## V2 events and stages

| Event | Allowed | Effect |
| --- | --- | --- |
| `{type:'ask', id:'q01'}` | stage `open` | Question asked. Some questions exist only after another answer |
| `{type:'examine', id:'e01'}` | `open` | Findings of this action |
| `{type:'test', id:'i01'}` | `open`, after an examination | Result now, or at the review visit |
| `{type:'commit', step, picks, confidence, day}` | next decision in order | Fixed. The engine stamps the day |
| `{type:'request', day}` | first return decision when an outside record is needed | Obtain the separate fictional course without adding test orders or changing a prior grade |
| `{type:'resume'}` | `waiting` | Opens the review visit early |

Stages are `open`, `waiting`, `return` and `done`. Decisions need at least one examination first. In a visit marked `urgent` the first decision is open from the start, each decision is answered at once, and nothing waits.

Questions and examinations stay possible until the last decision of the visit. Once a diagnosis has been named they are marked as late in the discussion. Deciding on urgency first is not a fault.

## Rules that protect the learner

- The model contains only what was obtained. Unasked, unknown, unavailable and pending are four different things, and none of them reads as a negative finding.
- Grades, reasons, weights, conditions and sources enter the model after the last decision, in urgent visits after each decision.
- Choices appear in a fixed order that does not follow the source file.
- `checks.mjs` stops diagnosis words before the discussion, numbers that differ between languages, statements without a source and best choices that stand out by length.
- No scores, streaks or rankings. The next suggested visit follows what this one left open.

## Limits

The tab stores IDs, events, UI state and simulated days. Author-provided fixed continuations can assume care by a different team. For these courses the patient screen requests a separate fictional handover if the initial workup is incomplete. Such findings stay out of the learner's investigation log and German note. Existing committed return decisions remain readable. Closing the tab ends the session. A V1 consultation already started on the published site replays its original event vocabulary. Restarting opens the current version under the same ID. Stored progress is scoped to the tab. Field projection prevents accidental display, not inspection of the page source.
