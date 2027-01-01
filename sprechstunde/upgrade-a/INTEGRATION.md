# Integrating the full versions of sim-701 to sim-718 and sim-781 to sim-783

Twenty-one V2 consultations in German, Turkish and English that replace the compact consultations with the same IDs. Everything is in `sprechstunde/upgrade-a/`. No shared file, original record, picture or page was changed.

**Status of all twenty-one: clinician review required.** No physician has approved a text or a source reading. This file names diagnoses, so do not publish it.

## Baseline and inventory

Built on PR #398 (`codex/wartezimmer-87`) at `53c599ffbae23e3f41c0cb246ea243670e345b9e`.

| | Full V2 | Compact | Total |
|---|---|---|---|
| PR #398 alone | 48 | 39 | 87 |
| PR #398 with this package | 69 | 18 | 87 |
| All open packages (#396 and #398 to #402) | 106 | 69 | 175 |
| All open packages with this one | 127 | 48 | 175 |

The total does not change. The 18 compact visits left in #398 are sim-801 to sim-818.

## Files

| File | Purpose | In the public page |
|---|---|---|
| `index.mjs` | exports `v2Visits` | yes |
| `sim-*.mjs` | the consultations | yes |
| `evidence.mjs` | exports `references(id, today)` | yes |
| `publications.mjs` | sources with version, link, DOI and how far each was read | yes |
| `spoilers.mjs` | exports `spoilers`, words that must not appear early | no, names diagnoses |
| `check-sources.mjs`, `source-sections.json`, `visits.test.mjs` | tests | no |
| `physician-review-queue.md` | open decisions for the reviewer, in Turkish | no |

## Visits

| ID | Teaching objective | Skill | Level | Second look after | Sources |
|---|---|---|---|---|---|
| sim-701 | Read a non-specific biopsy critically and plan the next one so that it says something. | followup | advanced | 28 days | uMfDx uCtcl uEorMf |
| sim-702 | Transfer a rapidly growing, very painful ulcer without waiting for the diagnosis. | safety | advanced | urgent, same day | uPgDelphi uWses uPgRev uPgSys uNf uPath uSsti uPgIbd |
| sim-703 | Ask specifically about proximal muscle weakness behind a skin problem of the hands. | history | advanced | 6 days | uBsrm uIld uMyoCa uDmSkin uDif |
| sim-704 | Ask how long a single wheal lasts and base the decision to biopsy on it. | differential | advanced | 10 days | uUv uUvDd uUvCn uUrt uDif |
| sim-705 | Recognise long-lasting itch in old age as a possible early stage of a blistering disease. | morphology | advanced | 8 days | uBpIt uBpDoxy fiSita uBp uDif fiClob |
| sim-706 | Sort a ring-shaped lesion by its surface first. | morphology | foundation | 56 days | uGaGen uAnnul uGaRev |
| sim-707 | Classify patchy hair loss by scarring, scale and dermoscopy. | differential | foundation | 84 days | uAaDx uAaTx |
| sim-708 | After antifungal treatment, separate active infection from lingering colour change. | followup | foundation | 140 days | uPvRev fiKeto uPvDan uVitCa uMfDx |
| sim-709 | Separate white patches from paler patches and determine disease activity. | communication | foundation | 98 days | uVitCa fiRux uVitDe uPvRev uVitA uVitSev |
| sim-710 | Read a typical skin picture as a pointer to systemic disease and ask accordingly. | history | advanced | 9 days | uEn uLoefB |
| sim-711 | Infer an external contact from shape and distribution and ask about it. | history | foundation | 42 days | uLime |
| sim-712 | With a red leg first exclude deep infection and sepsis, then treat as an outpatient. | safety | resident | 2 days | uSsti uNice uPenProf fiPenv fiClar uNf |
| sim-713 | Recognise palpable purpura as vessel inflammation and look for organ involvement the same day. | safety | advanced | 6 days | uVasc uIgaV uDif uCsvv |
| sim-714 | With blisters and mucosal disease assess general condition first, then the disease. | differential | advanced | urgent, same day | uPemIt uPem uDif |
| sim-715 | Under immunosuppression treat nodules as infection first and obtain targeted tissue. | differential | advanced | 16 days | uHaeA fiTac uHaeB uHaeC fiClar uEn |
| sim-716 | Take a sexual history in a way that gets answers, and ask about warning signs in eye, ear and nerves. | history | resident | 6 days | uRki uSyOc uSyEu fiBenz fiDoxy |
| sim-717 | Separate colonisation from the underlying nail problem. | differential | foundation | 56 days | uGreenHcw uGreenB uOnyDe uLysis |
| sim-718 | Measure and judge a single nail streak in an adult and get it biopsied without detours. | safety | advanced | 21 days | uNumRev uNumRec uMel |
| sim-781 | Ask about hobbies and water contact when a single plaque on the hand does not heal. | history | resident | 28 days | uSette uMarDe uMarSys fiClar |
| sim-782 | Turn the ring shape into a list and work through it with timing, border and microscope. | differential | resident | 18 days | uArEac uUvDd uAnnul uMandel uEacSer |
| sim-783 | With late-onset skin inflammation ask about blood count, cartilage and thrombosis. | safety | advanced | 24 days | uVexAcr uTesch fiPredn uVexB uVexCase uEacSer |

Level and frequency in `pilot/rotation.mjs` need no change, as they already list these IDs and agree with `level` here.

## Steps

The diff below was applied to a throwaway clone. There the full test suite passed, with the two browser tests that open sim-781 adapted to its full version as shown below. Also, all 21 visits fitted a 320 px screen in every tab, and a session saved with the 39 compact visits was restored without loss.

1. Apply the diff.
2. Run `node scripts/sprechstunde-public.mjs --write`. `consultations.html` grows from about 696 KB to about 1,039 KB gzipped, before the other open packages are added. Decide whether that is acceptable or whether visits should load on demand.
3. Update the counts in `sprechstunde/README.md` and check the cached version in `sw.js`.
4. Run `CI=true node --test tests/*.test.js`.

What the diff does:

- **Same IDs, new version.** The compact records stay where they are and move into the archive that `resolveVisit` already uses. A visit begun in the compact version can be finished in it. Starting it again opens the full version.
- **Sources.** `references` asks `evidence.mjs` for these IDs. Source keys begin with `u` or `fi` and do not clash with the other packages on this baseline.
- **Bundler.** `upgrade-a` joins the list of allowed folders. The learner modules use only import and export forms the bundler reads, and no Node API.

## The three published pictures

sim-781, sim-782 and sim-783 keep the pictures `w781`, `w782` and `w783` that are already in `assets/media/consultations/`, with the credit, alternative text and licence from `figures` in `pilot/illustrated.mjs`. This package contains no picture.

- **At the examination:** the diff moves the existing figure from `ui/compact.mjs` to `ui/index.mjs`, so that both kinds of visit share it. In a full visit it appears inside the result of examination `e01`, which is the skin examination in all three. It is not visible in the history or before `e01`. Do not apply colour or contrast filters.
- **At the debrief:** the article of each picture is among the cited sources (`uSette`, `uMandel`, `uTesch`), so the source list links to it without extra code. It is not linked earlier, because the titles name the diagnosis.
- **Published and invented parts:** the first or last items of `report.detail` say what the article reports ("Veröffentlichter Fall zum Bild") and what is invented ("Erfunden sind"). The findings of `e01` follow the picture. Occupation, history, medicines, laboratory values, histology and course belong to the exercise. A test keeps both items in place.

## Diff

```diff
diff --git a/scripts/sprechstunde-public.mjs b/scripts/sprechstunde-public.mjs
index 2cfad18..f078352 100644
--- a/scripts/sprechstunde-public.mjs
+++ b/scripts/sprechstunde-public.mjs
@@ -4,7 +4,7 @@ import { posix } from 'node:path'
 const source = p => readFileSync(new URL('../sprechstunde/' + p, import.meta.url), 'utf8').trimEnd()
 const modules = new Map()
 function include(path) {
-  if (!/^(pilot|simulations|engine|shared|ui|compact|common|rare)\/[a-z0-9.-]+\.mjs$/.test(path)) throw Error(path)
+  if (!/^(pilot|simulations|engine|shared|ui|compact|common|rare|upgrade-a)\/[a-z0-9.-]+\.mjs$/.test(path)) throw Error(path)
   if (modules.has(path)) return modules.get(path).id
   const names = []
   const code = source(path)
diff --git a/sprechstunde/pilot/catalogue.mjs b/sprechstunde/pilot/catalogue.mjs
index 4a93816..b240965 100644
--- a/sprechstunde/pilot/catalogue.mjs
+++ b/sprechstunde/pilot/catalogue.mjs
@@ -2,6 +2,8 @@ import { clinic } from './clinic.mjs'
 import { simulations } from '../simulations/index.mjs'
 import { simulations as commonVisits } from '../common/index.mjs'
 import { rareVisits } from '../rare/index.mjs'
+import { v2Visits } from '../upgrade-a/index.mjs'
+import { references as upgradeReferences } from '../upgrade-a/evidence.mjs'
 import { validatePack } from '../shared/contract.mjs'
 import { validatePack as validateShort } from '../compact/contract.mjs'
 import { simulations as previous } from '../compact/index.mjs'
@@ -15,18 +17,21 @@ import { statements } from '../simulations/checks.mjs'
 import { publications } from '../rare/publications.mjs'
 import { evidence } from '../common/evidence.mjs'

-export const full = validatePack([...simulations, ...commonVisits, ...rareVisits])
-export const short = validateShort([...illustrated, ...rare, ...common, ...more, ...extra, ...clinic])
+const upgraded = new Set(v2Visits.map(d => d.id))
+const brief = validateShort([...illustrated, ...rare, ...common, ...more, ...extra, ...clinic])
+export const full = validatePack([...simulations, ...commonVisits, ...rareVisits, ...v2Visits])
+export const short = brief.filter(d => !upgraded.has(d.id))
 export const pack = [...full, ...short].sort((a,b) => a.id.localeCompare(b.id))
 export const drafts = new Map(pack.map(d => [d.id, d]))
 if (drafts.size !== 87 || pack.length !== drafts.size || pack.some(d => d.kind !== 'simulation')) throw Error('Invalid clinic inventory')

 // Consult the previous text only for a log already begun on the production V1 page.
 // Restarting that ID always opens its current version.
-const archive = new Map(previous.map(d => [d.id, d]))
+const archive = new Map([...previous, ...brief.filter(d => upgraded.has(d.id))].map(d => [d.id, d]))
 export const resolveVisit = v => v.version === 1 && archive.has(v.id) ? archive.get(v.id) : drafts.get(v.id)

 export function references(id, today) {
+  if (upgraded.has(id)) return upgradeReferences(id, today)
   const d = drafts.get(id)
   if (simulations.includes(d)) return sourcesFor(id, today)
   const library = commonVisits.includes(d) ? evidence.sources : publications
diff --git a/sprechstunde/pilot/review.mjs b/sprechstunde/pilot/review.mjs
index 2fc269b..bbd37c0 100644
--- a/sprechstunde/pilot/review.mjs
+++ b/sprechstunde/pilot/review.mjs
@@ -2,6 +2,7 @@
 import { readFileSync, writeFileSync } from 'node:fs'
 import { full as simulations, short } from './catalogue.mjs'
 import { publications as rare } from '../rare/publications.mjs'
+import { publications as upgrade } from '../upgrade-a/publications.mjs'
 import { evidence } from '../common/evidence.mjs'
 import { publications } from '../simulations/evidence.mjs'
 import { statements } from '../simulations/checks.mjs'
@@ -33,7 +34,7 @@ const cases = maps.map(({m, row}) => {
     lines('Yayındaki yaklaşım',m.management) + lines('Belgelenmiş seyir',m.followUp.timepoints) +
     lines('Kısıtlar',m.limitations) + block('Eğitim önerileri',m.educationalPossibilities))
 }).join('')
-const note = s => s.refs.length ? ' [' + s.refs.map(([id, place]) => (publications[id] ?? rare[id] ?? evidence.sources[id]).title + ', ' + place).join(' | ') + ']' : ''
+const note = s => s.refs.length ? ' [' + s.refs.map(([id, place]) => (publications[id] ?? rare[id] ?? upgrade[id] ?? evidence.sources[id]).title + ', ' + place).join(' | ') + ']' : ''
 const training = simulations.map(d => fold(d.id + ' · ' + d.patient.who.tr + ', ' + d.patient.visit.tr,
   block('Açık noktalar', d.gaps.map(g => g.tr)) + ['tr','de','en'].map(l => fold(l.toUpperCase(), '<div lang="'+l+'">' +
     list([d.opening[l], ...d.history.map(q => q.question[l]+' — '+q.answer[l])]) +
diff --git a/sprechstunde/ui/compact.mjs b/sprechstunde/ui/compact.mjs
index a86e2d8..9d19937 100644
--- a/sprechstunde/ui/compact.mjs
+++ b/sprechstunde/ui/compact.mjs
@@ -1,5 +1,4 @@
-import { start } from './index.mjs'
-import { figures } from '../pilot/illustrated.mjs'
+import { illustration, start } from './index.mjs'
 import { confidence, shuffled } from '../shared/contract.mjs'

 // Preserve the original action + rationale pair. No invented answer key or clinical course.
@@ -7,14 +6,6 @@ export function mountShort(root, v, emit, view, german, last) {
   const { h, icon, w, end, quoted } = start(root, v.lang)
   const button = (key, cls, label, click, attrs = {}) =>
     h('button', { type: 'button', class: cls, 'data-key': key, on: { click }, ...attrs }, label)
-  function illustration() {
-    const [file, credit, alt] = figures[v.id]
-    const base = location.pathname.endsWith('/consultations.html') ? '' : '../../'
-    return h('figure', { class: 'sp-illustration visit-photo' },
-      h('img', { src: base + 'assets/media/consultations/' + file + '.png', alt: alt[v.lang] }),
-      h('figcaption', null, w('publication'), ' · ' + credit + ' · Fig. 1 · ',
-        h('a', { href: 'https://creativecommons.org/licenses/by/4.0/', target: '_blank', rel: 'noopener noreferrer' }, 'CC BY 4.0')))
-  }
   const choose = (key, value) => {
     view[key] = value
     view.focus = key + '-' + value
@@ -29,7 +20,7 @@ export function mountShort(root, v, emit, view, german, last) {
   const commit = () => emit({ type: 'commit', action, reason, confidence: sure })
   const chosen = (m, field) => m[field + 's'].find(x => x.id === v.decision[field]).label
   const details = v.stage === 'history' ? null : [
-    h('h2', null, w('tabExam')), h('p', null, v.exam), figures[v.id] ? illustration() : null,
+    h('h2', null, w('tabExam')), h('p', null, v.exam), illustration(h, w, v.id, v.lang),
     v.decision ? [h('h2', null, w('committed')), h('p', null, chosen(v, 'action')), h('p', null, chosen(v, 'reason')),
       h('p', { class: 'sp-hint' }, w(v.decision.confidence) + ' · ' + w('choiceNote')), h('strong', null, v.feedback)] :
       [options('action', 'priority', v.actions), options('reason', 'reasoning', v.reasons),
diff --git a/sprechstunde/ui/index.mjs b/sprechstunde/ui/index.mjs
index fa986e8..ec2ecbd 100644
--- a/sprechstunde/ui/index.mjs
+++ b/sprechstunde/ui/index.mjs
@@ -1,6 +1,7 @@
 // Sprechstunde interface. Safe to import in Node: no page or storage access at the top level.
 // Renders only the projected model from shared/contract.mjs viewFor(). The caller owns events, storage and navigation.
 import { confidence } from '../shared/contract.mjs'
+import { figures } from '../pilot/illustrated.mjs'
 import { tables, themes, words } from './labels.mjs'

 const paths = {
@@ -43,6 +44,17 @@ export function start(root, lang) {
   return { ...kit(doc, listen), w: words(lang), end, doc, quoted: s => (lang === 'de' ? '„' : '“') + s + (lang === 'de' ? '“' : '”') }
 }

+// Published picture of the three illustrated visits. Callers show it only after the skin was examined.
+export function illustration(h, w, id, lang) {
+  if (!figures[id]) return null
+  const [file, credit, alt] = figures[id]
+  const base = globalThis.location?.pathname.endsWith('/consultations.html') ? '' : '../../'
+  return h('figure', { class: 'sp-illustration visit-photo' },
+    h('img', { src: base + 'assets/media/consultations/' + file + '.png', alt: alt[lang] }),
+    h('figcaption', null, w('publication'), ' · ' + credit + ' · Fig. 1 · ',
+      h('a', { href: 'https://creativecommons.org/licenses/by/4.0/', target: '_blank', rel: 'noopener noreferrer' }, 'CC BY 4.0')))
+}
+
 export const blankView = () => ({ tab: 'history', picks: [], confidence: null, open: [], focus: null })

 // ---------- Consultation ----------
@@ -105,7 +117,7 @@ export function mount(root, model, emit, view = blankView(), extra = {}) {
   }
   function examTab() {
     return [model.stage === 'open' ? h('p', { class: 'sp-hint' }, w('examHint')) : null, h('div', { class: 'sp-stack' }, model.exam.map(e => e.findings
-      ? h('section', { class: 'sp-result', 'data-key': e.id, tabindex: '-1' }, h('h3', null, e.label), h('ul', null, e.findings.map(f => item(f, w.aspect(f.aspect)))))
+      ? h('section', { class: 'sp-result', 'data-key': e.id, tabindex: '-1' }, h('h3', null, e.label), h('ul', null, e.findings.map(f => item(f, w.aspect(f.aspect)))), e.id === 'e01' ? illustration(h, w, model.id, model.lang) : null)
       : h('button', { type: 'button', class: 'sp-ask sp-solo', 'data-key': e.id, on: { click: () => { view.focus = e.id; emit({ type: 'examine', id: e.id }) } } }, h('span', null, e.label), h('span', { class: 'sp-verb' }, w('perform')))))]
   }
   const gate = () => h('div', { class: 'sp-gate' }, h('p', null, w('gate')), h('button', { type: 'button', class: 'sp-second', on: { click: () => update({ tab: 'exam' }) } }, w('toExam')))
diff --git a/tests/offline-clinic.test.js b/tests/offline-clinic.test.js
index 449aea7..5da02fc 100644
--- a/tests/offline-clinic.test.js
+++ b/tests/offline-clinic.test.js
@@ -134,6 +134,6 @@ test('Chromium opens a saved examination and its photo with the server disconnec
   await js("document.querySelector('#open').click()")
   await until(()=>js("!!document.querySelector('[data-group=new]')"),'room')
   await js("for(let i=0;i<10 && !document.querySelector('[data-visit=sim-781]');i++) document.querySelector('[data-group=new] .quiet')?.click()")
-  await js("document.querySelector('[data-visit=sim-781]').click();document.querySelector('.sp-primary-btn').click()")
+  await js("document.querySelector('[data-visit=sim-781]').click();document.querySelector('#sp-tab-exam').click();document.querySelector('[data-key=e01]').click()")
   await until(()=>js("document.querySelector('.visit-photo img').naturalWidth>0"),'offline image')
 })
diff --git a/tests/sprechstunde-pilot-browser.test.js b/tests/sprechstunde-pilot-browser.test.js
index e552976..1ad5816 100644
--- a/tests/sprechstunde-pilot-browser.test.js
+++ b/tests/sprechstunde-pilot-browser.test.js
@@ -49,17 +49,27 @@ async function journey() {
       click('#expand')
       click('[data-case="sim-781"]')
       check('no photo in history', !el('main img'))
+      click('#sp-tab-exam')
+      check('no photo before the skin is examined', !el('main img'))
+      click('[data-key=e01]')
+      await el('main img').decode()
+      check('examination illustration', el('main img').naturalWidth && !el('a[href*="PMC"]'))
+      click('#sp-tab-decide')
+      for (let i = 0; i < 12 && !el('.sp-report'); i++) decide()
+      check('illustration source', el('.sp-refs a[href*="PMC4372314"]') && el('.sp-paper[lang=de]'))
+      click('#home')
+      await new Promise(resolve => setTimeout(resolve, 300))
+      click('#expand')
+      click('[data-case="sim-804"]')
       click('.sp-compact .sp-second')
       click('[data-key=primary]')
-      await el('main img').decode()
-      check('examination illustration', el('main img').naturalWidth && !el('a[href*="doi.org"]'))
       for (const key of ['action','reason','confidence']) click('[data-key^="' + key + '-"]')
       speak('tr')
       check('compact choice retained', all('.sp-option.is-on').length === 3)
       click('[data-key=primary]')
-      check('awaiting result', el('[data-stage=pending]') && !el('a[href*="doi.org"]'))
+      check('awaiting result', el('[data-stage=pending]'))
       click('[data-key=primary]')
-      check('illustration source', el('a[href*="doi.org"]') && el('.sp-paper[lang=de]'))
+      check('compact discussion', el('.sp-paper[lang=de]'))
       parent.document.body.textContent = 'PILOT_PASS ' + innerWidth
       return
     }
diff --git a/tests/sprechstunde-streams.test.js b/tests/sprechstunde-streams.test.js
index d4f0a72..1109be0 100644
--- a/tests/sprechstunde-streams.test.js
+++ b/tests/sprechstunde-streams.test.js
@@ -6,3 +6,4 @@ require('../sprechstunde/simulations/completeness.test.mjs')
 require('../sprechstunde/evidence/evidence.test.js')
 require('../sprechstunde/common/visits.test.mjs')
 require('../sprechstunde/rare/visits.test.mjs')
+require('../sprechstunde/upgrade-a/visits.test.mjs')
diff --git a/tests/wartezimmer-integration.test.js b/tests/wartezimmer-integration.test.js
index 33a8c1e..ceaecfb 100644
--- a/tests/wartezimmer-integration.test.js
+++ b/tests/wartezimmer-integration.test.js
@@ -19,8 +19,8 @@ const play = (state, d, log = events(d)) => log.reduce((s, {day, ...e}) => recor

 test('one enrolment per reconciled ID, with original evidence and three dedicated figures', () => {
   assert.deepEqual(pack.map(x => x.id), expected)
-  assert.equal(full.length,48)
-  assert.equal(short.length,39)
+  assert.equal(full.length,69)
+  assert.equal(short.length,18)
   assert.deepEqual(Object.keys(figures), ids(781,3))
   for (const d of pack) {
     assert.equal(d.status,'clinician review required')
```

## Evidence

- `read` in `publications.mjs` states how each source was read: `full` and `web` (cited by heading), `pages` (guideline PDF, cited by page), `label` (German product information, cited by section) or `abstract`. The tests reject a citation that claims more than was read.
- Numbers in cited statements were compared with the source text. Numbers that describe the invented patients are not presented as evidence.
- Expired on 2027-01-01: German S3 melanoma guideline 3.3 (valid to 2025-07-31), used in sim-718. The debrief shows this.
- Not readable from here: the AWMF register, which refused automated access. Newer German guidelines could therefore not be excluded. Several European guidelines were available only as abstracts, see `physician-review-queue.md`.

## Pending reviews

1. Clinical review of every visit, starting with section 1 of `physician-review-queue.md`.
2. Language review in German, Turkish and English.
3. Guideline check in the AWMF register.
