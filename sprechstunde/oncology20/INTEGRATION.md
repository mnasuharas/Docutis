# Integrating sim-851 to sim-870

Twenty V2 consultations in dermato-oncology and dermatologic surgery, in German, Turkish and English. Everything is in `sprechstunde/oncology20/`. No shared file was changed.

**Status of all twenty: clinician review required.** No physician has approved a text, a source reading or an image. This file names diagnoses, so do not publish it.

## Baseline

Built on PR #398 (`codex/wartezimmer-87`) at `53c599ffbae23e3f41c0cb246ea243670e345b9e`. PR #398 was open and unmerged, so the pull request for this package is stacked on that branch.

## Files

| File | Purpose | In the public page |
|---|---|---|
| `index.mjs` | exports `oncologyVisits` and `publications` | yes |
| `sim-851.mjs` to `sim-870.mjs` | the consultations | yes |
| `publications.mjs` | sources with version, link, DOI and how far each was read | yes |
| `metadata.mjs` | `level`, `frequency`, `mix` | no, would reveal difficulty |
| `spoilers.mjs` | words that must not appear early, for the tests | no, names diagnoses |
| `check-sources.mjs`, `source-sections.json`, `visits.test.mjs` | tests | no |
| `image-candidates.json` | image candidates, no image files | no |
| `physician-review-queue.md` | open decisions for the reviewer, in Turkish | no |

## Visits

| ID | Teaching objective | Level | Frequency | Part of the brief | Second visit after | Sources | Image candidates |
|---|---|---|---|---|---|---|---|
| sim-851 | Recognise that a benign report applies only to the piece that was taken. | advanced | uncommon | deceptive | 10 days | mlo bio las lmp skd mcs ids | 1 |
| sim-852 | Re-examine a pink plaque without itch after treatment has failed. | resident | uncommon | deceptive | 12 days | mlo amd sbd bio akd esm | 1 |
| sim-853 | Treat a scar without a cause as an unexplained tumour. | advanced | rare | deceptive, pathology | 16 days | dme mlo dms dmd bio bcs dfs dsl esm ndm kfi | 0 |
| sim-854 | Give speed, elevation and firmness more weight than the ABCD rule. | resident | uncommon | deceptive | 9 days | nmt mlo nmd kfi bcs esm sln | 1 |
| sim-855 | Test a plausible explanation against the order of events. | resident | uncommon | deceptive, pathology | 14 days | acr mlo acn bio las | 3 |
| sim-856 | Obtain the original histology before any decision. | resident | common | benign, pathology, open | 5 days | rnv rnp rnc mlo las | 5 |
| sim-857 | Choose between observation and removal in a child, with reasons. | advanced | uncommon | benign | 91 days | spf spz mlo bio spc rnv | 2 |
| sim-858 | Recognise a travelling scar as a suspected tumour and palpate it. | advanced | common | deceptive, pathology | 10 days | bcs | 2 |
| sim-859 | Biopsy a single patch that has resisted two creams. | foundation | common | deceptive | 12 days | bcs sbd amd | 2 |
| sim-860 | Not read brown and scaly as age pigment by default. | resident | uncommon | deceptive | 8 days | las akd pbd sbd skd bio mlo bma | 2 |
| sim-861 | Explain to a patient why possible regression is not a plan. | resident | common | differential | 11 days | akd hct kad kam mtx | 3 |
| sim-862 | Palpate an altered lip completely before discussing procedures. | resident | common | deceptive, procedural | 7 days | akd chb chx mhk | 1 |
| sim-863 | Assess the base of a cutaneous horn and take it along. | foundation | common | benign, procedural | 13 days | hoc hob akd ehr bun dpb | 2 |
| sim-864 | Assess each spot before laser and send the one that differs. | foundation | common | benign, procedural | 9 days | skd skm las mlo bcs kad | 1 |
| sim-865 | Actively bring an open first report to its conclusion. | advanced | rare | pathology, open | 12 days | afo afx cdx mcs pds ids | 2 |
| sim-866 | Question a “keloid” with no trigger and no response. | advanced | rare | deceptive, pathology | 15 days | dfs mcs dme dfi | 2 |
| sim-867 | Ask about past operations when told “no illnesses”. | advanced | rare | deceptive, open | 6 days | cmv cmr nzk mlo | 0 |
| sim-868 | Judge changing naevi in pregnancy by the same standard. | resident | common | benign | 12 days | dsp npd npr mlo mip | 1 |
| sim-869 | Make family history a mandatory part with any sebaceous tumour. | advanced | rare | deceptive, pathology | 16 days | seb las bcs akd krk | 1 |
| sim-870 | Protect a vital drug from an elective skin procedure. | advanced | common | pathology, procedural | 7 days | dap bcs atp lmw aso dpb bun | 1 |

Frequency is an editorial mix, not prevalence. It follows `pilot/rotation.mjs`.

## Steps

The diff below was applied to a throwaway copy of the baseline. There, `consultations.html` was rebuilt, and the integration, stream, pilot, contract, offline and browser tests passed with 107 visits.

1. Apply the diff.
2. Run `node scripts/sprechstunde-public.mjs --write`. `consultations.html` grows from about 696 KB to about 918 KB gzipped. Decide whether that is acceptable or whether the visits should load on demand.
3. Update the counts in `sprechstunde/README.md` and check the cached version in `sw.js`.
4. Run `CI=true node --test tests/*.test.js`.

`scripts/sprechstunde-public.mjs` only packages folders on its list and does not understand `export { x } from`, so `index.mjs` avoids that form. Source keys do not clash with those of the other packages, because `pilot/review.mjs` looks them up across all of them.

```diff
 .../scratchpad/trial}/sprechstunde/pilot/catalogue.mjs         | 10 ++++++----
 .../scratchpad/trial}/sprechstunde/pilot/review.mjs            |  3 ++-
 .../scratchpad/trial}/sprechstunde/pilot/rotation.mjs          |  8 ++++----
 3 files changed, 12 insertions(+), 9 deletions(-)
--- a/sprechstunde/pilot/catalogue.mjs
+++ b/sprechstunde/pilot/catalogue.mjs
@@ -2,6 +2,7 @@
 import { simulations } from '../simulations/index.mjs'
 import { simulations as commonVisits } from '../common/index.mjs'
 import { rareVisits } from '../rare/index.mjs'
+import { oncologyVisits } from '../oncology20/index.mjs'
 import { validatePack } from '../shared/contract.mjs'
 import { validatePack as validateShort } from '../compact/contract.mjs'
 import { simulations as previous } from '../compact/index.mjs'
@@ -12,14 +13,15 @@
 import { extra } from './extra.mjs'
 import { sourcesFor } from '../simulations/evidence.mjs'
 import { statements } from '../simulations/checks.mjs'
-import { publications } from '../rare/publications.mjs'
+import { publications as rarePublications } from '../rare/publications.mjs'
+import { publications as oncologyPublications } from '../oncology20/publications.mjs'
 import { evidence } from '../common/evidence.mjs'

-export const full = validatePack([...simulations, ...commonVisits, ...rareVisits])
+export const full = validatePack([...simulations, ...commonVisits, ...rareVisits, ...oncologyVisits])
 export const short = validateShort([...illustrated, ...rare, ...common, ...more, ...extra, ...clinic])
 export const pack = [...full, ...short].sort((a,b) => a.id.localeCompare(b.id))
 export const drafts = new Map(pack.map(d => [d.id, d]))
-if (drafts.size !== 87 || pack.length !== drafts.size || pack.some(d => d.kind !== 'simulation')) throw Error('Invalid clinic inventory')
+if (drafts.size !== 107 || pack.length !== drafts.size || pack.some(d => d.kind !== 'simulation')) throw Error('Invalid clinic inventory')

 // Consult the previous text only for a log already begun on the production V1 page.
 // Restarting that ID always opens its current version.
@@ -29,7 +31,7 @@
 export function references(id, today) {
   const d = drafts.get(id)
   if (simulations.includes(d)) return sourcesFor(id, today)
-  const library = commonVisits.includes(d) ? evidence.sources : publications
+  const library = commonVisits.includes(d) ? evidence.sources : oncologyVisits.includes(d) ? oncologyPublications : rarePublications
   const rows = new Map()
   for (const statement of Object.values(statements(d))) {
     for (const [key, place] of statement.refs) {
--- a/sprechstunde/pilot/review.mjs
+++ b/sprechstunde/pilot/review.mjs
@@ -2,6 +2,7 @@
 import { readFileSync, writeFileSync } from 'node:fs'
 import { full as simulations, short } from './catalogue.mjs'
 import { publications as rare } from '../rare/publications.mjs'
+import { publications as oncology } from '../oncology20/publications.mjs'
 import { evidence } from '../common/evidence.mjs'
 import { publications } from '../simulations/evidence.mjs'
 import { statements } from '../simulations/checks.mjs'
@@ -33,7 +34,7 @@
     lines('Yayındaki yaklaşım',m.management) + lines('Belgelenmiş seyir',m.followUp.timepoints) +
     lines('Kısıtlar',m.limitations) + block('Eğitim önerileri',m.educationalPossibilities))
 }).join('')
-const note = s => s.refs.length ? ' [' + s.refs.map(([id, place]) => (publications[id] ?? rare[id] ?? evidence.sources[id]).title + ', ' + place).join(' | ') + ']' : ''
+const note = s => s.refs.length ? ' [' + s.refs.map(([id, place]) => (publications[id] ?? rare[id] ?? oncology[id] ?? evidence.sources[id]).title + ', ' + place).join(' | ') + ']' : ''
 const training = simulations.map(d => fold(d.id + ' · ' + d.patient.who.tr + ', ' + d.patient.visit.tr,
   block('Açık noktalar', d.gaps.map(g => g.tr)) + ['tr','de','en'].map(l => fold(l.toUpperCase(), '<div lang="'+l+'">' +
     list([d.opening[l], ...d.history.map(q => q.question[l]+' — '+q.answer[l])]) +
--- a/sprechstunde/pilot/rotation.mjs
+++ b/sprechstunde/pilot/rotation.mjs
@@ -1,6 +1,6 @@
 // Teaching complexity, independent of disease frequency. Never expose this as a diagnostic hint.
-const foundation = new Set([1,3,5,6,706,707,708,709,711,717,722,725,727,730,731,737,741,742,801,804,805,807,818])
-const advanced = new Set([8,10,11,12,701,702,703,704,705,710,713,714,715,718,724,728,732,734,743,744,751,753,754,755,756,759,760,761,783,806,808,809,810,811,812,813,816])
+const foundation = new Set([1,3,5,6,706,707,708,709,711,717,722,725,727,730,731,737,741,742,801,804,805,807,818,859,863,864])
+const advanced = new Set([8,10,11,12,701,702,703,704,705,710,713,714,715,718,724,728,732,734,743,744,751,753,754,755,756,759,760,761,783,806,808,809,810,811,812,813,816,851,853,857,858,865,866,867,869,870])
 export function level(id) {
   const n = Number(id.slice(4))
   return foundation.has(n) ? 0 : advanced.has(n) ? 2 : 1
@@ -9,8 +9,8 @@
 // Editorial case mix, not estimates of prevalence. Keep these out of the projection.
 const frequency = id => {
   const n = Number(id.slice(4))
-  if ((n >= 751 && n <= 783) || [809,811,812,815,816].includes(n) || [701,703,704,714,715].includes(n)) return 'rare'
-  if ([10,12,702,705,710,713,716,717,718,729,734,743,802,806,808,813,814,817].includes(n)) return 'uncommon'
+  if ((n >= 751 && n <= 783) || [809,811,812,815,816,853,865,866,867,869].includes(n) || [701,703,704,714,715].includes(n)) return 'rare'
+  if ([10,12,702,705,710,713,716,717,718,729,734,743,802,806,808,813,814,817,851,852,854,855,857,860].includes(n)) return 'uncommon'
   return 'common'
 }

--- a/scripts/sprechstunde-public.mjs
+++ b/scripts/sprechstunde-public.mjs
@@ -4,7 +4,7 @@
 const source = p => readFileSync(new URL('../sprechstunde/' + p, import.meta.url), 'utf8').trimEnd()
 const modules = new Map()
 function include(path) {
-  if (!/^(pilot|simulations|engine|shared|ui|compact|common|rare)\/[a-z0-9.-]+\.mjs$/.test(path)) throw Error(path)
+  if (!/^(pilot|simulations|engine|shared|ui|compact|common|rare|oncology20)\/[a-z0-9.-]+\.mjs$/.test(path)) throw Error(path)
   if (modules.has(path)) return modules.get(path).id
   const names = []
   const code = source(path)
--- a/tests/wartezimmer-integration.test.js
+++ b/tests/wartezimmer-integration.test.js
@@ -9,7 +9,7 @@
 const { course } = require('../sprechstunde/simulations/checks.mjs')
 const { replay } = require('../sprechstunde/engine/encounter.mjs')
 const ids = (start, count) => Array.from({ length: count }, (_, n) => 'sim-' + String(start + n).padStart(3, '0'))
-const expected = [...ids(1,12), ...ids(701,18), ...ids(721,24), ...ids(751,12), ...ids(781,3), ...ids(801,18)]
+const expected = [...ids(1,12), ...ids(701,18), ...ids(721,24), ...ids(751,12), ...ids(781,3), ...ids(801,18), ...ids(851,20)]
 const langs = ['de','tr','en']
 const events = d => d.version === 2 ? course(replay, d) : [
   ...d.history.map(q => ({ type:'ask', id:q.id })), { type:'examine' },
@@ -19,7 +19,7 @@

 test('one enrolment per reconciled ID, with original evidence and three dedicated figures', () => {
   assert.deepEqual(pack.map(x => x.id), expected)
-  assert.equal(full.length,48)
+  assert.equal(full.length,68)
   assert.equal(short.length,39)
   assert.deepEqual(Object.keys(figures), ids(781,3))
   for (const d of pack) {
@@ -30,7 +30,7 @@
   execFileSync(process.execPath,[require.resolve('../scripts/sprechstunde-public.mjs')])
 })

-test('all 87 play independently and together, with deterministic trilingual restore', () => {
+test('all 107 play independently and together, with deterministic trilingual restore', () => {
   let session = fresh()
   for (const d of pack) {
     const individual = play(fresh(), d)
@@ -53,7 +53,7 @@
     if (!level(d.id) && pack.some(x => level(x.id) && !session.seen.includes(x.id))) assert.ok(level(next))
   }
   assert.equal(nextId(session, pack.at(-1).id), null)
-  assert.equal(session.seen.length,87)
+  assert.equal(session.seen.length,107)
   assert.ok(queue(restore(JSON.stringify(session)), 'de').every(x => x.group === 'read'))
 })

--- a/tests/sprechstunde-streams.test.js
+++ b/tests/sprechstunde-streams.test.js
@@ -6,3 +6,4 @@
 require('../sprechstunde/evidence/evidence.test.js')
 require('../sprechstunde/common/visits.test.mjs')
 require('../sprechstunde/rare/visits.test.mjs')
+require('../sprechstunde/oncology20/visits.test.mjs')
--- a/tests/sprechstunde-pilot-browser.test.js
+++ b/tests/sprechstunde-pilot-browser.test.js
@@ -65,7 +65,7 @@
     }
     for (const lang of ['de','en','tr']) { speak(lang); check('room ' + lang, document.documentElement.lang === lang && all('[data-case]').length === 8) }
     click('#expand')
-    check('full inventory', new Set(all('[data-case]').map(x => x.dataset.case)).size === 87)
+    check('full inventory', new Set(all('[data-case]').map(x => x.dataset.case)).size === 107)
     const first = all('[data-case]').find(x => x.dataset.case === 'sim-001')
     first.click()
     check('blind', !el('main a, .sp-report, .sp-turn, .sp-grade') && el('[aria-selected=true]').id === 'sp-tab-history')
```

## Evidence

- `read` in `publications.mjs` states how each source was read: `pages` (chosen pages of the guideline PDF, cited as `S. n` of the PDF), `full` (open article, cited by heading) or `abstract`. The tests reject a citation that claims more than was read.
- The figures in cited statements were compared with the source text. Numbers that describe the invented patients are not in the sources and are not presented as evidence.
- `guideline` as a basis marks any cited statement, including cohorts and reviews, as in the other packages. `interpretation` marks teaching comments.
- Expired on 2027-01-01: German S3 melanoma guideline 3.3 (valid to 2025-07-31) and both parts of the European melanoma guideline (valid to 2026-12-31). The debrief shows this.
- Valid: German S3 guideline on actinic keratosis and squamous cell carcinoma 2.0 (to 2027-12-31). For the basal cell carcinoma guideline 9.0 no end date was found.
- Not readable from here: the AWMF register, which refused automated access, and the 2021 German guideline on antithrombotics in skin surgery. Newer versions could therefore not be excluded.

## Images

`image-candidates.json` lists 37 figures for 19 visits, 18 of them with at least one candidate that is not on hold. None is in the repository. sim-853 has none and sim-867 has only a held one. Each entry has licence, consent quotation, confirmation of the diagnosis, pairing, quality, privacy and hashes. A candidate shows a real person from the named article, never the invented patient.

## Pending reviews

1. Clinical review of every visit, starting with section 1 of `physician-review-queue.md`.
2. Language review in German, Turkish and English.
3. Image review with the private contact sheet, then licence and consent once more.
4. Guideline check in the AWMF register.
