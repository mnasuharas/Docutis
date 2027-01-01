import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { judge, languages, review, topics, validatePack, viewFor } from '../shared/contract.mjs'
import { replay } from '../engine/index.mjs'
import { beforeDiscussion, contentProblems, course, paths, spoilers, statements } from '../simulations/checks.mjs'
import { v2Visits as drafts } from './index.mjs'
import { publications } from './publications.mjs'
import { references } from './evidence.mjs'
import { illustrated } from '../pilot/illustrated.mjs'
import { spoilers as mine } from './spoilers.mjs'
import { sourceProblems } from './check-sources.mjs'
Object.assign(spoilers, mine)

const ids = [...Array.from({ length: 18 }, (_, i) => 701 + i), 781, 782, 783].map(n => 'sim-' + n), urgent = ['sim-702', 'sim-714']
const weak = ['incomplete', 'unnecessary', 'unsafe'], sound = ['supported', 'alternative', 'conditional']
// Plays one option of one step, everything else as a careful learner.
const playing = (d, s, o) => course(replay, d, { choose: (step, open) => {
  const rest = open.map(x => x.id).filter(x => x !== o)
  return step.id === s && open.some(x => x.id === o) ? [o, ...rest].slice(0, step.pick[0]) : open.slice(0, step.pick[0]).map(x => x.id)
} })

test('twenty-one separate visits with the IDs of the compact versions', () => {
  validatePack(drafts)
  assert.deepEqual(drafts.map(d => d.id), ids)
  assert.deepEqual(Object.keys(mine).sort(), ids)
  for (const lang of languages) for (const pick of [d => d.opening, d => d.report.objective, d => d.report.second, d => d.report.takeaway.text, d => d.report.diagnosis.text, d => d.steps[0].prompt])
    assert.equal(new Set(drafts.map(d => pick(d)[lang])).size, 21)
  const shape = d => [d.history.map(q => q.topic), d.steps.map(s => s.kind + s.visit), d.exam.length, d.tests.length].join('|')
  assert.equal(new Set(drafts.map(shape)).size, 21)
})

test('each visit has every part that was asked for', () => {
  for (const d of drafts) {
    assert.ok(d.report.differentials.length >= 3 && d.tests.length >= 4 && d.report.safety.length >= 3 && d.report.detail.length >= 3, d.id)
    assert.ok((d.followup.delayDays > 0) !== urgent.includes(d.id) && d.followup.scenes.length >= 2 && d.steps.some(s => s.visit === 2), d.id + ' second look')
    assert.ok(d.steps.some(s => s.options.some(o => o.grade === 'unsafe')), d.id + ' names a dangerous choice')
    assert.ok(d.gaps.length >= 1 && d.status === review, d.id + ' open points')
    for (const part of ['summary', 'diagnosis', 'exam', 'medication', 'followup', 'changes', 'reconsider']) if (d.report[part]) for (const l of languages) assert.ok(d.report[part].text[l].length > 40, `${d.id} ${part} ${l}`)
  }
})

test('every cited place exists and matches how far the source was read', () => assert.deepEqual(sourceProblems(drafts), []))

test('sources are complete, all used, and expired ones are shown as expired', () => {
  const used = new Set(drafts.flatMap(d => Object.values(statements(d)).flatMap(s => s.refs.map(([key]) => key))))
  assert.deepEqual(Object.keys(publications).filter(k => !used.has(k)), [])
  for (const [key, p] of Object.entries(publications)) {
    assert.ok(p.title && p.version && /^https:\/\//.test(p.url) && ['abstract', 'pages', 'full', 'label', 'web'].includes(p.read), key)
    if (p.doi) assert.match(p.doi, /^10\.\d{4,9}\/\S+$/, key)
  }
  const at = today => references('sim-718', today).find(s => s.id === 'uMel').validity
  assert.deepEqual([at('2027-01-01').expired, at('2025-07-31').expired], [true, false])
})

// The chosen way must matter: where a scene depends on a pick, a poor and a good choice lead to different second visits.
test('second visits react to earlier choices', () => {
  let reacting = 0
  for (const d of drafts) {
    const seen = new Set()
    for (const s of d.steps.filter(s => s.visit === 1)) for (const o of s.options) seen.add(viewFor(d, replay(d, playing(d, s.id, o.id), 0), 'de').scene.text)
    if (seen.size > 1) reacting++
  }
  assert.ok(reacting >= 15, `${reacting} visits with a choice-dependent second look`)
})

test('results that take time are not shown at the first visit', () => {
  let delayed = 0
  for (const d of drafts) {
    const events = course(replay, d), second = new Set(d.steps.filter(s => s.visit === 2).map(s => s.id))
    const first = events.slice(0, events.findIndex(e => e.type === 'commit' && second.has(e.step)))
    assert.ok(second.size, d.id)
    for (const test of d.tests.filter(x => x.timing === 'later')) {
      const text = test.text ?? test.result?.text
      if (!text) continue
      delayed++
      for (const lang of languages) for (let n = 0; n < first.length; n++) {
        const state = replay(d, events.slice(0, n), 0)
        if (viewFor(d, state, lang).scene) break
        assert.ok(!JSON.stringify(viewFor(d, state, lang)).includes(JSON.stringify(text[lang]).slice(1, -1)) || text[lang].length < 25, `${d.id} ${test.id} ${lang} at event ${n}`)
      }
    }
  }
  assert.ok(delayed >= 20, `${delayed} delayed results`)
})

test('Turkish decision labels cannot be misread as a prohibition', () => {
  for (const d of drafts) for (const s of d.steps) for (const o of s.options)
    assert.doesNotMatch(o.label.tr, /(?:kes|sil|başla|ver|bırak|değiştir|iste|al|geç|düşür|söyle|ara|gönder|kapat)m[ea](?:[,.]|$)/, `${d.id} ${s.id}.${o.id}`)
})

test('across all steps the longest option is no guide to the best one', () => {
  for (const lang of languages) {
    const steps = drafts.flatMap(d => d.steps)
    const hit = steps.filter(s => s.options.reduce((a, b) => b.label[lang].length > a.label[lang].length ? b : a).grade === 'supported').length
    const share = steps.reduce((n, s) => n + s.options.filter(o => o.grade === 'supported').length / s.options.length, 0) / steps.length
    assert.ok(hit / steps.length < share + .1, `${lang}: longest is supported in ${hit} of ${steps.length}, by chance ${share.toFixed(2)}`)
  }
})

test('no patient or option names a brand, and the package adds no image', () => {
  const here = new URL('./', import.meta.url)
  assert.ok(readdirSync(here).every(f => /\.(mjs|json|md)$/.test(f)))
  for (const d of drafts) assert.doesNotMatch(JSON.stringify(d), /[®™]/)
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
    assert.ok(d.steps.some(s => s.options.filter(o => sound.includes(o.grade)).length > 1))
  })

  test(d.id + ' identifies medicines only when asked and keeps gaps explicit', () => {
    for (const m of d.meds) {
      const keys = m.rows.map(r => r.aspect)
      assert.ok(keys.includes('ingredient') || languages.every(l => /\d/.test(m.name[l])), m.id)
      assert.ok(['use', 'regimen', 'site', 'duration', 'start'].some(k => keys.includes(k)), m.id)
      const door = d.history.filter(q => q.med === m.id).map(q => q.id)
      assert.ok(door.length, m.id + ' has no question')
      const blind = viewFor(d, replay(d, course(replay, d, { wanted: id => !door.includes(id), stop: 'done' }), 0), 'de')
      assert.ok(!blind.meds.some(x => x.id === m.id))
    }
    assert.equal(d.report.medication === null, d.meds.length === 0)
  })

  test(d.id + ' can be finished with a careful and with a bare history, and names what was left out', () => {
    const full = replay(d, course(replay, d), 0), bare = replay(d, course(replay, d, { wanted: id => id === d.exam[0].id }), 0)
    for (const lang of languages) {
      const a = viewFor(d, full, lang).report, b = viewFor(d, bare, lang).report
      assert.deepEqual([a.history.missed, a.examination.missed], [[], []])
      assert.equal(b.documentation.de.history.length, 0)
      assert.equal(b.history.missed.length, d.history.filter(q => ['safety', 'key'].includes(q.weight)).length)
      assert.ok(b.history.missed.length > 2)
    }
  })

  test(d.id + ' answers every reachable choice, in every branch, with a reason of its own', () => {
    for (const s of d.steps) for (const o of s.options) {
      const state = replay(d, playing(d, s.id, o.id), 0)
      assert.ok(state.decisions[s.id].picks.includes(o.id), `${s.id}.${o.id} is never reachable`)
      for (const lang of languages) {
        const v = viewFor(d, state, lang)
        assert.equal(v.stage, 'done')
        assert.equal(v.steps.find(x => x.id === s.id).options.find(x => x.id === o.id).grade, judge(o, state).grade)
        assert.ok(v.scene.text)
      }
    }
    const reasons = d.steps.flatMap(s => s.options.map(o => o.why.text.de))
    assert.equal(new Set(reasons).size, reasons.length)
  })

  test(d.id + ' can reach each of its second-visit scenes', () => {
    const seen = new Set()
    for (const wanted of [() => true, id => id === d.exam[0].id, id => !/^i/.test(id)]) for (const s of d.steps.filter(s => s.visit === 1)) for (const o of s.options) {
      const choose = (step, open) => [...(step.id === s.id && open.some(x => x.id === o.id) ? [o.id] : []), ...open.map(x => x.id).filter(x => step.id !== s.id || x !== o.id)].slice(0, step.pick[0])
      seen.add(viewFor(d, replay(d, course(replay, d, { wanted, choose }), 0), 'de').scene.text)
    }
    for (const scene of d.followup.scenes) assert.ok(seen.has(scene.text.de), scene.id)
  })

  test(d.id + ' keeps the discussion closed until the last decision', () => {
    // Urgent visits answer after every step by design, and a name already offered as a choice is no secret.
    const offered = value => d.steps.some(s => s.options.some(o => languages.some(l => o.label[l].includes(value[l]))))
    const all = paths(d), secret = Object.entries(all).filter(([p]) => /^report\.|\.why\.|^gaps/.test(p) && !beforeDiscussion(p, d) && !(d.urgent && /^steps\./.test(p)) && !(/differentials.*name$/.test(p) && offered(all[p])))
    const events = course(replay, d), last = events.findLastIndex(e => e.type === 'commit')
    for (const n of [0, 1, Math.floor(last / 2), last]) for (const lang of languages) {
      const model = JSON.stringify(viewFor(d, replay(d, events.slice(0, n), 0), lang))
      for (const [path, value] of secret) if (value[lang].length > 25) assert.ok(!model.includes(JSON.stringify(value[lang]).slice(1, -1)), `${path} at event ${n}`)
    }
  })

  test(d.id + ' does not name its diagnosis before the first decision', () => {
    const events = course(replay, d), first = events.findIndex(e => e.type === 'commit')
    for (const lang of languages) for (let n = 0; n < first; n++) {
      const v = viewFor(d, replay(d, events.slice(0, n), 0), lang)
      if (v.steps?.some(s => s.options?.length)) break
      assert.doesNotMatch(JSON.stringify(v), mine[d.id], `${lang} at event ${n}`)
    }
  })

  test(d.id + ' cites registered sources for its clinical statements and stays unreviewed', () => {
    assert.equal(d.status, review)
    const list = Object.values(statements(d)), cited = list.filter(s => s.refs.length)
    assert.ok(cited.length / list.length > .6, `${cited.length} of ${list.length} statements cite a source`)
    assert.ok(list.some(s => s.basis === 'interpretation'), 'teaching interpretation is labelled')
    for (const s of references(d.id, '2027-01-01')) { assert.match(s.url, /^https:\/\//); assert.ok(s.places.length); assert.doesNotMatch(s.version, /valid to/) }
  })
}

test('urgent visits allow the first decision at once and answer after every step', () => {
  assert.deepEqual(drafts.filter(d => d.urgent).map(d => d.id), urgent)
  for (const d of drafts.filter(d => d.urgent)) for (const lang of languages) {
    const open = viewFor(d, replay(d, [], 0), lang)
    assert.ok(open.steps[0].options.length >= 4, d.id + ' must not ask for history before acting')
    const first = d.steps[0], pick = first.options.filter(o => !o.after).slice(0, first.pick[0]).map(o => o.id)
    const commit = course(replay, d, { wanted: () => false }).find(e => e.type === 'commit')
    const state = replay(d, [{ ...commit, step: first.id, picks: commit.picks ?? pick }], 0)
    assert.ok(state.decisions[first.id], d.id + ' first decision without a single question')
  }
})

test('replay gives the same result every time and in every language', () => {
  for (const d of drafts) {
    const events = course(replay, d), one = replay(d, events, 0), two = replay(d, JSON.parse(JSON.stringify(events)), 0)
    assert.deepEqual(one, two)
    const bones = lang => JSON.stringify(viewFor(d, one, lang), (k, v) => typeof v === 'string' && !/^[a-z]+\d*$/.test(v) ? 0 : v)
    for (const lang of languages) {
      assert.deepEqual(viewFor(d, one, lang), viewFor(d, two, lang))
      const v = viewFor(d, one, lang)
      assert.equal(v.stage, 'done')
      assert.deepEqual(v.steps.map(s => s.options.map(o => [o.id, o.grade])), viewFor(d, one, 'de').steps.map(s => s.options.map(o => [o.id, o.grade])))
    }
    assert.ok(bones('tr'))
  }
})

test('the documentation stays German whatever the language of the interface', () => {
  for (const d of drafts) {
    const state = replay(d, course(replay, d), 0), doc = viewFor(d, state, 'de').report.documentation.de
    assert.ok(doc.history.length >= 8, d.id)
    for (const lang of ['tr', 'en']) assert.deepEqual(viewFor(d, state, lang).report.documentation.de, doc)
  }
})

test('conditional questions stay closed until the question before them was asked', () => {
  for (const d of drafts) for (const q of d.history.filter(q => q.after)) {
    const shown = state => JSON.stringify(viewFor(d, state, 'de')).includes(JSON.stringify(q.question.de).slice(1, -1))
    assert.ok(!shown(replay(d, [], 0)), `${d.id} ${q.id} open too early`)
    const events = course(replay, d), at = events.findIndex(e => e.id === q.id)
    assert.ok(at > 0 && shown(replay(d, events.slice(0, at), 0)), `${d.id} ${q.id} never opens`)
  }
})

test('learner modules load in the browser: no Node API, no dependency, no form the bundler cannot read', () => {
  const here = new URL('./', import.meta.url)
  for (const f of readdirSync(here).filter(f => /^(?:sim-\d+|index|evidence|publications)\.mjs$/.test(f))) {
    const code = readFileSync(new URL(f, here), 'utf8')
    assert.doesNotMatch(code, /node:|process\.|require\(|import\(|export \{|<\/script|case-[a-z0-9]+-\d+|clinical-review\/|assets\/media/, f)
    for (const [line] of code.matchAll(/^import.*$/gm)) assert.match(line, /^import (?:\w+|\{ [\w, ]+ \}) from '\.\.?\/[\w./-]+\.mjs'$/, f)
  }
})

test('the three published pictures are kept apart from the invented patients', () => {
  for (const id of ['sim-781', 'sim-782', 'sim-783']) {
    const detail = drafts.find(d => d.id === id).report.detail
    const compact = illustrated.find(d => d.id === id)
    assert.ok(references(id, '2027-01-01').some(s => compact.sources.some(u => u.endsWith(s.doi))), id + ' cites the article of its picture')
    assert.ok(detail.some(s => /^Veröffentlichter Fall zum Bild/.test(s.text.de) && s.refs.length), id)
    assert.ok(detail.some(s => /^Erfunden sind/.test(s.text.de) && s.basis === 'interpretation' && !s.refs.length), id)
  }
})
