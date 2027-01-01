// Visit contract, version 2. Draft content only: grades are an editorial draft until a physician has reviewed them.
export const review = 'clinician review required'
export const version = 2
export const languages = Object.freeze(['de', 'tr', 'en'])
export const confidence = Object.freeze(['low', 'medium', 'high'])
export const skills = Object.freeze(['history', 'morphology', 'differential', 'safety', 'followup', 'communication'])
export const levels = Object.freeze(['foundation', 'resident', 'advanced'])
export const topics = Object.freeze(['complaint', 'onset', 'symptoms', 'previous', 'medication', 'application', 'adherence', 'adverse',
  'comorbid', 'allergy', 'family', 'occupation', 'environment', 'contacts', 'reproductive', 'psychosocial', 'expectations'])
export const aspects = Object.freeze(['general', 'vitals', 'distribution', 'primary', 'secondary', 'colour', 'shape', 'surface', 'border', 'symmetry',
  'extent', 'palpation', 'mucosa', 'eyes', 'hair', 'nails', 'dermoscopy', 'nodes', 'joints', 'scars', 'other'])
export const medAspects = Object.freeze(['ingredient', 'strength', 'form', 'indication', 'regimen', 'use', 'start', 'duration', 'site', 'quantity',
  'response', 'interruptions', 'adverse', 'interaction', 'contra', 'monitoring'])
export const kinds = Object.freeze(['positive', 'negative', 'unknown', 'unavailable', 'neutral'])
export const weights = Object.freeze(['safety', 'key', 'useful', 'background'])
export const stepKinds = Object.freeze(['urgency', 'differential', 'management', 'counselling', 'followup'])
export const grades = Object.freeze(['supported', 'alternative', 'conditional', 'incomplete', 'unnecessary', 'unsafe'])
// guideline: stated by the source. consensus: expert consensus in the source. conditional: applies only under stated conditions.
// interpretation: teaching inference by the editors. open: unresolved, waits for a physician.
export const bases = Object.freeze(['guideline', 'consensus', 'conditional', 'interpretation', 'open'])

function check(ok, path) {
  if (!ok) throw new TypeError('Invalid Sprechstunde draft: ' + path)
}
function exact(value, required, path, optional = []) {
  check(value && typeof value === 'object' && !Array.isArray(value) && required.every(k => Object.hasOwn(value, k)) &&
    Object.keys(value).every(k => required.includes(k) || optional.includes(k)), path)
}
function label(value, path) {
  exact(value, languages, path)
  for (const lang of languages) {
    const s = value[lang]
    check(typeof s === 'string' && s.trim() && s === s.trim() && !/[<>]/.test(s), path + '.' + lang)
  }
}
function statement(value, path) {
  exact(value, ['text', 'basis', 'refs'], path)
  label(value.text, path + '.text')
  check(bases.includes(value.basis), path + '.basis')
  check(Array.isArray(value.refs) && value.refs.every(r => Array.isArray(r) && r.length === 2 && r.every(s => typeof s === 'string' && s.trim())), path + '.refs')
  check(['interpretation', 'open'].includes(value.basis) || value.refs.length, path + '.refs')
}
function rows(value, prefix, [min, max], path, keys, optional, visit) {
  check(Array.isArray(value) && value.length >= min && value.length <= max, path)
  const ids = new Set()
  for (const row of value) {
    exact(row, ['id', ...keys], path + '.' + row?.id, optional)
    check(new RegExp('^' + prefix + '[0-9]{2}$').test(row.id) && !ids.has(row.id), path + '.id')
    ids.add(row.id)
    visit(row, path + '.' + row.id)
  }
}

// Conditions are plain data: {asked}, {examined}, {tested}, {picked}, {all}, {any}, {not}. A list of ids means any of them.
const refsOf = { asked: 'q', examined: 'e', tested: 'i' }
function condition(c, known, path) {
  check(c && typeof c === 'object' && Object.keys(c).length === 1, path)
  const [[k, v]] = Object.entries(c)
  if (k === 'not') return condition(v, known, path)
  if (k === 'all' || k === 'any') { check(Array.isArray(v) && v.length, path); return v.forEach(x => condition(x, known, path)) }
  check((k in refsOf || k === 'picked') && Array.isArray(v) && v.length && v.every(id => known.has(id)), path + ' reference')
}
export function holds(c, state) {
  const [[k, v]] = Object.entries(c)
  if (k === 'not') return !holds(v, state)
  if (k === 'all') return v.every(x => holds(x, state))
  if (k === 'any') return v.some(x => holds(x, state))
  if (k === 'picked') return v.some(id => { const [step, option] = id.split('.'); return state.decisions[step]?.picks.includes(option) })
  return v.some(id => state[{ asked: 'asked', examined: 'examined', tested: 'ordered' }[k]].includes(id))
}

export function validateDraft(d) {
  exact(d, ['version', 'id', 'kind', 'status', 'skill', 'level', 'urgent', 'speaker', 'patient', 'opening', 'history', 'meds', 'exam', 'tests', 'steps', 'followup', 'report', 'gaps'], 'fields')
  const fixture = d.kind === 'fixture'
  check(d.version === version && d.status === review && (fixture || d.kind === 'simulation'), 'version/status')
  check(typeof d.id === 'string' && (fixture ? /^fx-[0-9]{3}$/ : /^sim-[0-9]{3}$/).test(d.id), 'id')
  check(skills.includes(d.skill) && levels.includes(d.level) && typeof d.urgent === 'boolean' && ['patient', 'parent'].includes(d.speaker), 'skill/level')
  exact(d.patient, ['who', 'visit'], 'patient')
  label(d.patient.who, 'patient.who'); label(d.patient.visit, 'patient.visit'); label(d.opening, 'opening')

  const known = new Set(d.history?.map?.(q => q?.id))
  for (const e of d.exam ?? []) known.add(e?.id)
  for (const i of d.tests ?? []) known.add(i?.id)
  for (const s of d.steps ?? []) for (const o of s?.options ?? []) known.add(s.id + '.' + o?.id)
  const before = new Set()
  const note = (n, p) => { exact(n, ['kind', 'text'], p, ['conflicts']); check(kinds.includes(n.kind), p + '.kind'); label(n.text, p)
    if (n.conflicts) check(Array.isArray(n.conflicts) && n.conflicts.every(id => known.has(id)), p + '.conflicts') }
  const weigh = (r, p) => {
    check(weights.includes(r.weight), p + '.weight')
    // Whatever is later reported as an omission must say why it mattered.
    if (r.why || ['safety', 'key'].includes(r.weight)) statement(r.why, p + '.why')
  }

  rows(d.history, 'q', [1, 24], 'history', ['topic', 'question', 'answer', 'note', 'weight'], ['after', 'why', 'med'], (r, p) => {
    check(topics.includes(r.topic), p + '.topic')
    label(r.question, p + '.question'); label(r.answer, p + '.answer'); note(r.note, p + '.note'); weigh(r, p)
    if (r.after) { condition(r.after, known, p + '.after'); check(JSON.stringify(r.after).match(/q\d\d/g)?.every(id => before.has(id)) ?? true, p + ' follows a later question') }
    if (r.med) check(d.meds.some(m => m.id === r.med), p + '.med')
    before.add(r.id)
  })
  rows(d.meds, 'm', [0, 5], 'meds', ['name', 'rows', 'basis', 'refs'], [], (m, p) => {
    label(m.name, p + '.name')
    check(d.history.some(q => q.med === m.id), p + ' cannot be discovered')
    check(bases.includes(m.basis) && Array.isArray(m.refs), p + '.refs')
    check(Array.isArray(m.rows) && m.rows.length > 1 && new Set(m.rows.map(r => r.aspect)).size === m.rows.length, p + '.rows')
    for (const r of m.rows) { exact(r, ['aspect', 'value', 'from'], p); check(medAspects.includes(r.aspect) && (r.from === null || known.has(r.from)), p + '.' + r.aspect); label(r.value, p + '.' + r.aspect) }
  })
  rows(d.exam, 'e', [1, 10], 'exam', ['label', 'findings', 'weight'], ['why', 'after'], (r, p) => {
    label(r.label, p + '.label'); weigh(r, p)
    check(Array.isArray(r.findings) && r.findings.length, p + '.findings')
    for (const [i, f] of r.findings.entries()) { exact(f, ['aspect', 'kind', 'text'], p); check(aspects.includes(f.aspect) && kinds.includes(f.kind), p + '.' + i); label(f.text, p + '.' + i) }
    if (r.after) condition(r.after, known, p + '.after')
  })
  rows(d.tests, 'i', [0, 10], 'tests', ['label', 'timing', 'result', 'grade', 'why'], ['after', 'adjust'], (r, p) => {
    label(r.label, p + '.label'); note(r.result, p + '.result'); check(['now', 'later', 'none'].includes(r.timing) && grades.includes(r.grade), p); statement(r.why, p + '.why')
    check(r.timing !== 'later' || d.followup, p + ' result has no later visit')
    if (r.after) condition(r.after, known, p + '.after')
    adjusted(r, known, p)
  })
  rows(d.steps, 'd', [1, 8], 'steps', ['kind', 'visit', 'prompt', 'pick', 'ranked', 'options'], [], (s, p) => {
    label(s.prompt, p + '.prompt')
    check(stepKinds.includes(s.kind) && [1, 2].includes(s.visit) && typeof s.ranked === 'boolean', p)
    check(s.visit === 1 || d.followup, p + ' second visit')
    rows(s.options, 'a', [2, 8], p, ['label', 'grade', 'why'], ['after', 'adjust'], (o, at) => {
      label(o.label, at + '.label'); check(grades.includes(o.grade), at + '.grade'); statement(o.why, at + '.why')
      if (o.after) condition(o.after, known, at + '.after')
      adjusted(o, known, at)
    })
    const free = s.options.filter(o => !o.after).length
    check(Array.isArray(s.pick) && s.pick.length === 2 && s.pick.every(Number.isInteger) && s.pick[0] >= 1 && s.pick[0] <= s.pick[1] && s.pick[1] < s.options.length && s.pick[0] < free, p + '.pick')
    check(s.options.some(o => ['supported', 'alternative', 'conditional'].includes(o.grade)), p + ' has no defensible option')
  })
  check(d.steps.every((s, i) => !i || s.visit >= d.steps[i - 1].visit) && d.steps[0].visit === 1, 'steps order')
  if (d.followup !== null) {
    exact(d.followup, ['delayDays', 'when', 'scenes'], 'followup')
    const f = d.followup
    check(Number.isInteger(f.delayDays) && f.delayDays >= 0 && f.delayDays <= 365 && (!d.urgent || f.delayDays === 0), 'followup.delayDays')
    label(f.when, 'followup.when')
    rows(f.scenes, 's', [1, 6], 'followup.scenes', ['text', 'findings'], ['when'], (s, p) => {
      label(s.text, p + '.text'); check(Array.isArray(s.findings), p)
      s.findings.forEach((n, i) => note(n, p + '.findings.' + i))
      if (s.when) condition(s.when, known, p + '.when')
    })
    check(!f.scenes.at(-1).when, 'followup needs a scene without condition at the end')
    check(d.steps.some(s => s.visit === 2), 'followup needs a decision')
  }
  exact(d.report, ['objective', 'second', 'takeaway', 'summary', 'diagnosis', 'differentials', 'exam', 'medication', 'safety', 'followup', 'changes', 'reconsider', 'detail'], 'report')
  label(d.report.objective, 'report.objective'); label(d.report.second, 'report.second')
  for (const k of ['takeaway', 'summary', 'diagnosis', 'exam', 'followup', 'changes', 'reconsider']) statement(d.report[k], 'report.' + k)
  if (d.report.medication !== null) statement(d.report.medication, 'report.medication')
  for (const k of ['safety', 'detail']) { check(Array.isArray(d.report[k]) && d.report[k].length, 'report.' + k); d.report[k].forEach((s, i) => statement(s, `report.${k}.${i}`)) }
  check(Array.isArray(d.report.differentials) && d.report.differentials.length > 0, 'report.differentials')
  d.report.differentials.forEach((x, i) => { exact(x, ['name', 'note'], 'report.differentials.' + i); label(x.name, 'report.differentials.' + i); statement(x.note, 'report.differentials.' + i) })
  check(Array.isArray(d.gaps) && d.gaps.length, 'gaps')
  d.gaps.forEach((g, i) => label(g, 'gaps.' + i))
  return d
}
function adjusted(o, known, path) {
  if (!o.adjust) return
  check(Array.isArray(o.adjust) && o.adjust.length, path + '.adjust')
  o.adjust.forEach((a, i) => { exact(a, ['when', 'grade', 'why'], path + '.adjust'); condition(a.when, known, path + '.adjust'); check(grades.includes(a.grade), path + '.adjust'); statement(a.why, path + '.adjust.' + i) })
}

const valid = new WeakSet()
export function validatePack(pack) {
  check(Array.isArray(pack) && pack.length, 'empty pack')
  const seen = new Set()
  for (const d of pack) {
    if (!valid.has(d)) { validateDraft(d); if (Object.isFrozen(d)) valid.add(d) }
    check(!seen.has(d.id), 'duplicate ' + d.id)
    seen.add(d.id)
  }
  return pack
}

export const stages = Object.freeze(['open', 'waiting', 'return', 'done'])
const stateKeys = ['id', 'stage', 'asked', 'examined', 'ordered', 'decisions', 'late']
export const available = (row, state) => !row.after || holds(row.after, state)
export const judge = (o, state) => o.adjust?.find(a => holds(a.when, state)) ?? o
// A decision is graded on what was known when it was taken. Lists are in event order, so a length is enough.
export const asOf = (state, step) => {
  const k = state.decisions[step]?.known
  return k ? { ...state, asked: state.asked.slice(0, k[0]), examined: state.examined.slice(0, k[1]), ordered: state.ordered.slice(0, k[2]) } : state
}
export const nextStep = (d, state) => d.steps.find(s => !state.decisions[s.id]) ?? null
export const sceneOf = (d, state) => d.followup?.scenes.find(s => !s.when || holds(s.when, state)) ?? null
// Investigations and assessment open once something was examined. In an emergency the first decision is open from the start.
export const stepOpen = (d, state) => {
  const s = nextStep(d, state)
  if (!s || state.stage === 'done' || state.stage === 'waiting') return null
  return state.stage === 'return' || state.examined.length || (d.urgent && s === d.steps[0]) ? s : null
}

export function validateState(d, state) {
  exact(state, stateKeys, 'state')
  check(state.id === d.id && stages.includes(state.stage), 'stage')
  for (const [k, list] of [['asked', d.history], ['examined', d.exam], ['ordered', d.tests]])
    check(Array.isArray(state[k]) && new Set(state[k]).size === state[k].length && state[k].every(id => list.some(r => r.id === id)), k)
  check(Array.isArray(state.late) && state.late.every(id => [...state.asked, ...state.examined, ...state.ordered].includes(id)), 'late')
  const done = Object.keys(state.decisions)
  check(done.every((id, i) => d.steps[i]?.id === id), 'decisions order')
  for (const s of d.steps.slice(0, done.length)) {
    const c = state.decisions[s.id]
    exact(c, 'known' in c ? ['picks', 'confidence', 'known'] : ['picks', 'confidence'], 'decision')
    check(!c.known || (c.known.length === 3 && [state.asked, state.examined, state.ordered].every((l, i) => Number.isInteger(c.known[i]) && c.known[i] >= 0 && c.known[i] <= l.length)), 'known')
    check(Array.isArray(c.picks) && c.picks.length >= s.pick[0] && c.picks.length <= s.pick[1] && new Set(c.picks).size === c.picks.length &&
      c.picks.every(id => s.options.some(o => o.id === id)), 'selection')
    check(s.ranked ? confidence.includes(c.confidence) : c.confidence === null, 'confidence')
  }
  const first = d.steps.filter(s => s.visit === 1).length
  const expected = done.length === d.steps.length ? ['done'] : done.length < first ? ['open'] : done.length === first ? ['waiting', 'return'] : ['return']
  check(expected.includes(state.stage), 'stage and decisions disagree')
  return state
}

// Stable order that does not depend on how an author listed the options.
const mix = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return (h ^ h >>> 15) >>> 0 }
export const shuffled = (d, s) => s.options.slice().sort((a, b) => mix(d.id + s.id + a.id) - mix(d.id + s.id + b.id))

// Only the engine supplies state. Every field is projected by name, so grades, reasons, unasked answers, unopened
// medication and later visits never enter the model before their time.
export function viewFor(d, state, lang) {
  if (!valid.has(d)) validateDraft(d)
  check(languages.includes(lang), 'language')
  validateState(d, state)
  const say = value => value[lang], done = state.stage === 'done'
  const tell = s => ({ text: say(s.text), basis: s.basis, ...(done ? { refs: s.refs.map(r => [...r]) } : {}) })
  const has = { q: id => state.asked.includes(id), e: id => state.examined.includes(id), i: id => state.ordered.includes(id) }
  const open = state.stage === 'open'
  const note = n => ({ kind: n.kind, text: say(n.text) })
  const visible = d.history.filter(q => has.q(q.id) || (open && available(q, state)))
  const model = {
    id: d.id, kind: d.kind, lang, stage: state.stage, urgent: d.urgent, level: d.level, speaker: d.speaker,
    patient: { who: say(d.patient.who), visit: say(d.patient.visit) }, opening: say(d.opening),
    history: visible.map(q => ({ id: q.id, topic: q.topic, question: say(q.question), further: Boolean(q.after),
      ...(has.q(q.id) ? { answer: say(q.answer), note: { ...note(q.note), ...(q.note.conflicts?.some(id => has.q(id) || has.e(id)) ? { conflict: true } : {}) }, ...(q.med ? { med: q.med } : {}) } : {}) })),
    meds: d.meds.filter(m => d.history.some(q => q.med === m.id && has.q(q.id))).map(m => ({ id: m.id, name: say(m.name),
      rows: m.rows.map(r => ({ aspect: r.aspect, value: !r.from || has.q(r.from) || has.e(r.from) ? say(r.value) : null, reported: Boolean(r.from) })) })),
    exam: d.exam.filter(e => has.e(e.id) || (open && available(e, state))).map(e => ({ id: e.id, label: say(e.label),
      ...(has.e(e.id) ? { findings: e.findings.map(f => ({ aspect: f.aspect, ...note(f) })) } : {}) })),
    unasked: [...new Set(d.history.map(q => q.topic))].filter(t => !d.history.some(q => q.topic === t && has.q(q.id))),
    progress: { decided: Object.keys(state.decisions).length, steps: d.steps.length, last: Object.keys(state.decisions).length === d.steps.filter(s => s.visit === 1).length - 1 }
  }
  const later = state.stage === 'return' || done
  model.tests = !state.examined.length && !state.ordered.length ? null : d.tests.filter(i => has.i(i.id) || (open && available(i, state))).map(i => ({ id: i.id, label: say(i.label),
    ...(has.i(i.id) ? { status: i.timing === 'later' && !later ? 'pending' : i.timing === 'none' ? 'unavailable' : 'result' } : {}),
    ...(has.i(i.id) && !(i.timing === 'later' && !later) ? { result: note(i.result) } : {}) }))
  const current = stepOpen(d, state)
  const grade = (o, step) => { const g = judge(o, asOf(state, step)); return { grade: g.grade, why: tell(g.why) } }
  model.steps = d.steps.filter(s => state.decisions[s.id] || s === current).map(s => {
    const c = state.decisions[s.id], list = shuffled(d, s).filter(o => c?.picks.includes(o.id) || (available(o, state) && !(c && !done && !d.urgent)))
    const now = c && d.urgent // Safety feedback in an emergency never waits for the end of the visit.
    return { id: s.id, kind: s.kind, visit: s.visit, prompt: say(s.prompt), pick: [...s.pick], ranked: s.ranked,
      options: list.map(o => ({ id: o.id, label: say(o.label), ...(done || now ? grade(o, s.id) : {}) })),
      ...(c ? { picks: [...c.picks], confidence: c.confidence } : {}) }
  })
  if (state.stage === 'waiting') model.appointment = { when: say(d.followup.when), delayDays: d.followup.delayDays }
  if (later && d.followup) {
    const scene = sceneOf(d, state)
    model.scene = { when: say(d.followup.when), text: say(scene.text), findings: scene.findings.map(note) }
  }
  if (done) model.report = reportFor(d, state, lang)
  return model
}

function reportFor(d, state, lang) {
  const say = value => value[lang], tell = s => ({ text: say(s.text), basis: s.basis, refs: s.refs.map(r => [...r]) })
  const heavy = r => ['safety', 'key'].includes(r.weight)
  const row = (r, text) => ({ id: r.id, text: say(text), safety: r.weight === 'safety', late: state.late.includes(r.id), why: tell(r.why) })
  // A follow-up question that never opened counts as an omission too, its opening question was missing.
  const split = (list, got, text) => ({
    used: list.filter(r => heavy(r) && got.includes(r.id)).map(r => row(r, text(r))),
    missed: list.filter(r => heavy(r) && !got.includes(r.id)).map(r => row(r, text(r)))
  })
  const r = d.report
  const scene = sceneOf(d, state)
  const picked = (kind, visit) => d.steps.filter(s => kind.includes(s.kind) && s.visit === visit).flatMap(s => state.decisions[s.id].picks.map(id => s.options.find(o => o.id === id).label))
  const notes = l => ({
    history: d.history.filter(q => state.asked.includes(q.id)).map(q => q.note.text[l]),
    // Pack data once the pack was shown, reported use only if it was asked.
    medication: d.meds.filter(m => d.history.some(q => q.med === m.id && state.asked.includes(q.id))).map(m => m.name[l] + ': ' + m.rows
      .filter(r => !['ingredient', 'indication', 'contra'].includes(r.aspect) && (!r.from || state.asked.includes(r.from) || state.examined.includes(r.from))).map(r => r.value[l].replace(/[.]$/, '')).join(' · ')),
    exam: d.exam.filter(e => state.examined.includes(e.id)).flatMap(e => e.findings.map(f => f.text[l])),
    tests: d.tests.filter(i => state.ordered.includes(i.id)).map(i => i.label[l] + ': ' + i.result.text[l]),
    assessment: picked(['differential'], 1).map(x => x[l]), plan: picked(['urgency', 'management', 'counselling'], 1).map(x => x[l]), followup: picked(['followup'], 1).map(x => x[l]),
    review: scene ? [...scene.findings.map(n => n.text[l]), ...picked(['differential', 'urgency', 'management', 'counselling', 'followup'], 2).map(x => x[l])] : [],
    unasked: [...new Set(d.history.filter(q => heavy(q) && !state.asked.includes(q.id)).map(q => q.topic))],
    unexamined: d.exam.filter(e => !state.examined.includes(e.id)).map(e => e.label[l])
  })
  return {
    objective: say(r.objective), second: say(r.second),
    ...Object.fromEntries(['takeaway', 'summary', 'diagnosis', 'exam', 'followup', 'changes', 'reconsider'].map(k => [k, tell(r[k])])),
    medication: r.medication && { ...tell(r.medication), identified: d.meds.every(m => d.history.some(q => q.med === m.id && state.asked.includes(q.id))) },
    differentials: r.differentials.map(x => ({ name: say(x.name), note: tell(x.note) })),
    safety: r.safety.map(tell), detail: r.detail.map(tell), gaps: d.gaps.map(say),
    history: split(d.history, state.asked, q => q.question), examination: split(d.exam, state.examined, e => e.label),
    tests: d.tests.filter(i => state.ordered.includes(i.id) || judge(i, state).grade === 'supported').map(i => { const g = judge(i, state); return { id: i.id, label: say(i.label), ordered: state.ordered.includes(i.id), grade: g.grade, why: tell(g.why) } }),
    documentation: { de: notes('de'), ...(lang === 'de' ? {} : { [lang]: notes(lang) }) }
  }
}

// Which skill the visit leaves open, from what was left out or chosen. Never shown as a rating.
export function focusOf(d, state) {
  if (state.stage !== 'done') return null
  const missed = (list, got) => list.filter(r => !got.includes(r.id))
  const all = [...missed(d.history, state.asked), ...missed(d.exam, state.examined)]
  const poor = kinds => d.steps.some(s => kinds.includes(s.kind) && state.decisions[s.id].picks.some(id => ['incomplete', 'unnecessary', 'unsafe'].includes(judge(s.options.find(o => o.id === id), asOf(state, s.id)).grade)))
  const unsafe = d.steps.some(s => state.decisions[s.id].picks.some(id => judge(s.options.find(o => o.id === id), asOf(state, s.id)).grade === 'unsafe'))
  if (unsafe || all.some(r => r.weight === 'safety')) return 'safety'
  if (poor(['differential'])) return 'differential'
  if (missed(d.history, state.asked).some(r => r.weight === 'key')) return 'history'
  if (missed(d.exam, state.examined).some(r => r.weight === 'key')) return 'morphology'
  if (poor(['counselling'])) return 'communication'
  return 'followup'
}
