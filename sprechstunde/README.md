# Sprechstunde · 87 outpatient simulations

The same waiting room serves 48 complete V2 visits and 39 short drafts in German, Turkish and English. The first eight new presentations rotate by simulated day. Results, unfinished work and completed visits remain separately accessible. The full inventory is available with one expansion.

## Reconciliation

Checked against the 15 published visits at 738f7e3 and rebased on 670e954 (#395, offline support). Each row below contributes exactly one playable version per ID. The tests in `tests/wartezimmer-integration.test.js` pin the union and exercise it end to end.

| IDs | Count | Selected source and scope |
| --- | ---: | --- |
| 001–012 | 12 | #388 0a1385a, V2, including medication cards, conditional questions, decision-time evidence, senior discussion and documentation |
| 701–718 | 18 | #390 a6bd74d via #394 4853e50. Equivalent compact records including action, rationale, feedback, delayed results and links |
| 721–744 | 24 | #391 5122f79, complete V2 adapter, follow-up probes, clinical evidence and gaps |
| 751–762 | 12 | #392 a8c67de, full V2 scenarios, source locators, checklists and physician questions |
| 781–783 | 3 | #393 033fe22, published figures, attribution and article links, separate from fictional histories |
| 801–818 | 18 | New compact text visits, each with a separate clinical source and decision. No images or clinical sign-off. |

The 36 abbreviated #394 adaptations matched the full records by ID and opening and are superseded. No photo research queues or new image assets were imported. #384 528988f audits earlier drafts. Its safety concerns informed the medication, escalation, uncertainty and late-question checks. It is not approval of this version.

## Review boundary

All consultations remain unreviewed drafts. Short visits preserve their original single decision, confidence, rationale and debrief. They lack V2 conditional branches, comprehensive senior feedback and a second management decision. Their German summary records only elicited answers, the examination and the learner's choice. Do not infer a treatment recommendation from that choice.

The clinical workbench and its expiry validator cover the original twelve V2 cases only. Generate the 87-visit physician handout with `node sprechstunde/pilot/review.mjs /tmp/clinic-review.html` using an unused output path. Review common-case uncertainties in each case's gap field and the rare-case questions in [the review queue](rare/physician-review-queue.md). Check current product information, emergency pathways, off-label regimens, paediatric use and expired references, including the cutaneous lupus guideline. No consent, evidence or clinician status is inferred from inclusion.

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

For work on the page, start a static server at the repository root and open `/sprechstunde/pilot/index.html`.

## V2 events and stages

| Event | Allowed | Effect |
| --- | --- | --- |
| `{type:'ask', id:'q01'}` | stage `open` | Question asked. Some questions exist only after another answer |
| `{type:'examine', id:'e01'}` | `open` | Findings of this action |
| `{type:'test', id:'i01'}` | `open`, after an examination | Result now, or at the review visit |
| `{type:'commit', step, picks, confidence, day}` | next decision in order | Fixed. The engine stamps the day |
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

The tab keeps visit ids, events and simulated days, nothing clinical and nothing personal. Closing the tab ends the session. A V1 consultation already started on the published site replays its original event vocabulary. Restarting opens the current version under the same ID. Stored progress is scoped to the tab. Field projection prevents accidental display, not inspection of the page source.
