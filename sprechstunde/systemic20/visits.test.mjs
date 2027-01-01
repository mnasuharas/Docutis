import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { judge, languages, review, topics, validatePack, viewFor } from '../shared/contract.mjs'
import { replay } from '../engine/index.mjs'
import { beforeDiscussion, contentProblems, course, paths, spoilers, statements } from '../simulations/checks.mjs'
import { publications as elsewhere } from '../simulations/evidence.mjs'
import { evidence as commonEvidence } from '../common/evidence.mjs'
import { publications as rarePublications } from '../rare/publications.mjs'
import { publications } from './publications.mjs'
import { spoilers as mine } from './spoilers.mjs'
import { systemicVisits as drafts } from './index.mjs'
import { sourceProblems } from './check-sources.mjs'
import { evidenceMap } from './evidence.mjs'
Object.assign(spoilers, mine)

const here = new URL('./', import.meta.url)
const ids = Array.from({ length: 20 }, (_, i) => 'sim-' + (871 + i))
const weak = ['incomplete', 'unnecessary', 'unsafe']
const byId = Object.fromEntries(drafts.map(d => [d.id, d]))
const keysOf = d => new Set(Object.values(statements(d)).flatMap(s => s.refs.map(([key]) => key)))

test('twenty separate visits in the reserved range', () => {
  validatePack(drafts)
  assert.deepEqual(drafts.map(d => d.id), ids)
  assert.deepEqual(Object.keys(mine).sort(), ids)
  for (const lang of languages) for (const pick of [d => d.opening, d => d.report.objective, d => d.report.takeaway.text, d => d.steps[0].prompt])
    assert.equal(new Set(drafts.map(d => pick(d)[lang])).size, 20)
  const shape = d => [d.history.map(q => q.topic), d.steps.map(s => s.kind + s.visit), d.exam.length, d.tests.length].join('|')
  assert.equal(new Set(drafts.map(shape)).size, 20)
  for (const level of ['resident', 'advanced']) assert.ok(drafts.some(d => d.level === level), level)
})

test('the package holds text only: no picture, no generated page', () => {
  const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(new URL(f.name + '/', dir)) : [new URL(f.name, dir)])
  for (const f of walk(here)) {
    assert.match(f.pathname, /\.(mjs|json|md)$/)
    assert.ok(statSync(f).size < 1_500_000, f.pathname)
    if (!f.pathname.endsWith('visits.test.mjs')) assert.doesNotMatch(readFileSync(f, 'utf8'), /data:image\/|;base64,/, f.pathname)
  }
})

test('source keys neither collide with other packages nor stay unused', () => {
  const used = new Set(drafts.flatMap(d => [...keysOf(d)]))
  assert.deepEqual(Object.keys(publications).filter(k => !used.has(k)), [])
  for (const others of [elsewhere, rarePublications]) for (const k of Object.keys(publications)) if (others[k]) assert.deepEqual(publications[k], others[k], k)
  for (const [k, p] of Object.entries(publications)) {
    assert.match(p.url, /^https:\/\/(?:pmc\.ncbi\.nlm\.nih\.gov|pubmed\.ncbi\.nlm\.nih\.gov|register\.awmf\.org|www\.[a-z.-]+|[a-z.-]+)\//, k)
    assert.match(p.version, /^(?:19|20)\d\d/, k)
  }
})

test('the second visit brings something that was not known before', () => {
  for (const d of drafts) {
    const first = new Set(d.exam.flatMap(e => e.findings.map(f => f.text.en)))
    const last = d.followup.scenes.at(-1)
    assert.ok(d.followup.delayDays > 0 && d.steps.some(s => s.visit === 2), d.id)
    assert.ok(last.findings.every(f => !first.has(f.text.en)), d.id + ' repeats the first examination')
    for (const lang of languages) assert.ok(last.text[lang].length > 60, `${d.id} ${lang}`)
  }
})

test('results that take time are handed over at the second visit and not before', () => {
  for (const d of drafts) {
    const all = course(replay, d), wait = all.findIndex((_, i) => replay(d, all.slice(0, i + 1), 0).stage === 'waiting')
    assert.ok(wait > 0, d.id + ' has a waiting stage')
    const before = viewFor(d, replay(d, all.slice(0, wait + 1), 0), 'en'), after = viewFor(d, replay(d, all, 0), 'en')
    for (const x of d.tests.filter(x => x.timing === 'later')) {
      assert.ok(!JSON.stringify(before).includes(JSON.stringify(x.result.text.en).slice(1, -1)), `${d.id} ${x.id} is shown too early`)
      assert.ok(JSON.stringify(after).includes(JSON.stringify(x.result.text.en).slice(1, -1)), `${d.id} ${x.id} never arrives`)
    }
    assert.ok(before.appointment.delayDays === d.followup.delayDays && !before.report, d.id)
  }
})

test('the next visit depends on what was decided in the first one', () => {
  for (const d of drafts) {
    const branch = d.followup.scenes[0]
    const seen = new Set()
    for (const s of d.steps.filter(s => s.visit === 1)) for (const o of s.options) {
      const events = course(replay, d, { choose: (step, open) => step.id === s.id && open.some(x => x.id === o.id)
        ? [o.id, ...open.map(x => x.id).filter(x => x !== o.id)].slice(0, step.pick[0]) : open.slice(0, step.pick[0]).map(x => x.id) })
      seen.add(viewFor(d, replay(d, events, 0), 'de').scene.text)
    }
    assert.ok(seen.size > 1, d.id + ' has one fixed second visit')
    assert.ok(seen.has(branch.text.de), d.id + ' first branch can be reached')
  }
})

test('the three languages carry the same content', () => {
  for (const d of drafts) for (const [path, v] of Object.entries(paths(d))) {
    for (const l of languages) assert.ok(v[l].trim() && v[l] === v[l].trim(), `${d.id} ${path} ${l}`)
    if (v.de.length < 80) continue
    const size = languages.map(l => v[l].length)
    assert.ok(Math.max(...size) / Math.min(...size) < 2, `${d.id} ${path} differs in length: ${size}`)
  }
})

test('a name that was withheld stays withheld until the second visit', () => {
  for (const id of ['sim-881', 'sim-890']) {
    const d = byId[id], labels = d.steps.filter(s => s.visit === 1).flatMap(s => s.options.flatMap(o => languages.map(l => o.label[l])))
    for (const x of labels) assert.doesNotMatch(x, mine[id], `${id}: ${x}`)
    assert.ok(d.steps.some(s => s.visit === 2 && s.options.some(o => o.grade === 'supported' && languages.every(l => mine[id].test(o.label[l]) || mine[id].test(d.report.diagnosis.text[l])))), id)
  }
})

test('sources that have run out or were read only in part are labelled', () => {
  assert.match(publications.cleg.version, /valid to 2025/)
  for (const d of drafts) for (const s of Object.values(statements(d))) for (const [key, place] of s.refs)
    if (/abstract only/.test(publications[key].title)) assert.equal(place, 'Abstract', `${d.id} ${key}`)
})

test('each visit has every part that was asked for', () => {
  for (const d of drafts) {
    assert.ok(d.report.differentials.length >= 3, d.id + ' differentials')
    assert.ok(d.tests.length >= 4 && d.report.safety.length >= 3 && d.report.detail.length >= 3, d.id)
    assert.ok(d.followup && d.followup.scenes.length >= 2 && d.steps.some(s => s.visit === 2), d.id + ' second look')
    assert.ok(d.steps.some(s => s.options.some(o => o.grade === 'unsafe')), d.id + ' names a dangerous choice')
    assert.ok(d.gaps.length >= 1 && d.status === review, d.id + ' open points')
    for (const part of ['summary', 'diagnosis', 'exam', 'medication', 'followup', 'changes', 'reconsider']) for (const l of languages) assert.ok(d.report[part].text[l].length > 40, `${d.id} ${part} ${l}`)
  }
})

test('every cited place exists in the article it names', () => assert.deepEqual(sourceProblems(drafts), []))

test('Turkish decision labels cannot be misread as a prohibition', () => {
  for (const d of drafts) for (const s of d.steps) for (const o of s.options)
    assert.doesNotMatch(o.label.tr, /(?:kes|sil|başla|ver|bırak|değiştir|iste|al|geç|düşür|söyle|ara|gönder|kapat)m[ea](?:[,.]|$)/, `${d.id} ${s.id}.${o.id}`)
})

for (const d of drafts) {
  test(d.id + ' passes the content rules: languages, numbers, leakage, sources, wording and choice length', () => {
    assert.deepEqual(contentProblems(d, publications), [])
  })

  test(d.id + ' has a selective history with follow-up questions and a real decision space', () => {
    assert.ok(d.history.length >= 8 && d.history.length <= 18, `${d.history.length} questions`)
    assert.ok(new Set(d.history.map(q => q.topic)).size >= 6 && d.history.every(q => topics.includes(q.topic)))
    assert.ok(d.history.some(q => q.after), 'conditional question')
    assert.ok(d.history.some(q => !['safety', 'key'].includes(q.weight)), 'not everything matters equally')
    assert.ok(d.exam.length >= 3)
    assert.ok(d.exam.flatMap(e => e.findings).some(f => f.kind === 'negative'), 'pertinent negative')
    assert.ok(d.steps.length >= 3 && d.steps.every(s => s.options.length >= 4))
    const all = d.steps.flatMap(s => s.options)
    assert.ok(all.some(o => ['alternative', 'conditional'].includes(o.grade)), 'more than one defensible way')
    assert.ok(all.some(o => weak.includes(o.grade)))
    assert.ok(d.steps.some(s => s.options.filter(o => ['supported', 'alternative', 'conditional'].includes(o.grade)).length > 1))
  })

  test(d.id + ' identifies medicines only when asked and keeps gaps explicit', () => {
    for (const m of d.meds) {
      const keys = m.rows.map(r => r.aspect)
      // Either a row of its own or a name that states ingredient and strength.
      assert.ok(keys.includes('ingredient') || languages.every(l => /\d/.test(m.name[l])), m.id)
      assert.ok(['use', 'regimen', 'site', 'duration', 'start'].some(k => keys.includes(k)), m.id)
      const door = d.history.filter(q => q.med === m.id).map(q => q.id)
      const blind = viewFor(d, replay(d, course(replay, d, { wanted: id => !door.includes(id), stop: 'done' }), 0), 'de')
      assert.ok(!blind.meds.some(x => x.id === m.id))
      assert.equal(blind.report.medication ? blind.report.medication.identified : false, false)
    }
    assert.equal(d.report.medication === null, d.meds.length === 0)
  })

  test(d.id + ' can be finished with a careful and with a bare history, and names what was left out', () => {
    const full = replay(d, course(replay, d), 0), bare = replay(d, course(replay, d, { wanted: id => id === d.exam[0].id }), 0)
    for (const lang of languages) {
      const a = viewFor(d, full, lang).report, b = viewFor(d, bare, lang).report
      assert.deepEqual([a.history.missed, a.examination.missed], [[], []])
      assert.ok(b.history.missed.length > 2)
      assert.equal(b.documentation.de.history.length, 0)
      const heavy = d.history.filter(q => ['safety', 'key'].includes(q.weight)).length
      assert.equal(b.history.missed.length, heavy)
    }
  })

  test(d.id + ' answers every reachable choice, in every branch, with a reason of its own', () => {
    for (const s of d.steps) for (const o of s.options) {
      const events = course(replay, d, { choose: (step, open) => {
        const rest = open.map(x => x.id).filter(x => x !== o.id)
        return step.id === s.id && open.some(x => x.id === o.id) ? [o.id, ...rest].slice(0, step.pick[0]) : open.slice(0, step.pick[0]).map(x => x.id)
      } })
      const state = replay(d, events, 0), v = viewFor(d, state, 'tr')
      assert.equal(v.stage, 'done')
      if (state.decisions[s.id].picks.includes(o.id)) assert.equal(v.steps.find(x => x.id === s.id).options.find(x => x.id === o.id).grade, judge(o, state).grade)
      if (d.followup) assert.ok(v.scene.text)
    }
    const reasons = d.steps.flatMap(s => s.options.map(o => o.why.text.de))
    assert.equal(new Set(reasons).size, reasons.length)
  })

  test(d.id + ' keeps the discussion closed until the last decision', () => {
    const shown = new Set(d.steps.flatMap(s => s.options.flatMap(o => languages.map(l => o.label[l]))))
    const all = paths(d), secret = Object.entries(all).filter(([p]) => /^report\.|\.why\.|^gaps/.test(p) && !beforeDiscussion(p, d) && !(/differentials.*name$/.test(p) && languages.some(l => [...shown].some(x => x.includes(all[p][l])))))
    const events = course(replay, d), last = events.findLastIndex(e => e.type === 'commit')
    for (const n of [0, 1, Math.floor(last / 2), last]) for (const lang of languages) {
      const model = JSON.stringify(viewFor(d, replay(d, events.slice(0, n), 0), lang))
      for (const [path, value] of secret) if (!(d.urgent && /^steps\./.test(path)) && value[lang].length > 25) assert.ok(!model.includes(JSON.stringify(value[lang]).slice(1, -1)), `${path} at event ${n}`)
    }
  })

  test(d.id + ' cites registered sources for each clinical statement and stays unreviewed', () => {
    assert.equal(d.status, review)
    const list = Object.values(statements(d)), cited = list.filter(s => s.refs.length)
    assert.ok(cited.length / list.length > .6, `${cited.length} of ${list.length} statements cite a source`)
    assert.ok(list.some(s => s.basis === 'interpretation'), 'teaching interpretation is labelled')
    for (const key of keysOf(d)) assert.ok(publications[key], key)
    for (const s of list) assert.ok(s.basis !== 'guideline' || s.refs.length, 'a guideline statement names the guideline')
  })
}

test('the evidence map matches the visits and source keys do not clash with other packages', () => {
  assert.equal(readFileSync(new URL('EVIDENCE.md', here), 'utf8'), evidenceMap())
  for (const library of [elsewhere, rarePublications, commonEvidence.sources]) for (const key of Object.keys(publications))
    if (library[key]) assert.equal(library[key].url, publications[key].url, key)
})

test('picture candidates are complete, openly licensed and undecided', () => {
  const rows = JSON.parse(readFileSync(new URL('images/candidates.json', here)))
  assert.equal(new Set(rows.map(r => r.id)).size, rows.length)
  assert.equal(new Set(rows.map(r => r.consultation)).size, 20)
  for (const r of rows) {
    assert.ok(byId[r.consultation], r.id)
    assert.ok(['CC0', 'Public Domain', 'CC BY 4.0', 'CC BY-SA 4.0'].includes(r.licence.name), r.id)
    assert.match(r.consent.level, /written/, r.id)
    assert.ok(r.consent.quote && r.figure && r.originalCaption && r.publication.doi && r.publication.authors.length && r.publication.year, r.id)
    assert.deepEqual(r.review, { physician: 'not reviewed', privacy: 'not reviewed', rights: 'not reviewed', status: 'awaiting human review' })
  }
  const named = rows.filter(r => r.role === 'target' && r.type === 'clinical' && r.consent.level === 'written, pictures named')
  assert.ok(new Set(named.map(r => r.consultation)).size >= 15)
})
