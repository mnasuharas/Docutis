// Draft sandbox only. No production enrolment or clinical correctness key.
export const review = 'clinician review required'
export const languages = Object.freeze(['de', 'tr', 'en'])
export const confidence = Object.freeze(['low', 'medium', 'high'])
export const skills = Object.freeze(['history', 'morphology', 'differential', 'safety', 'followup', 'communication'])

function check(ok, path) {
  if (!ok) throw new TypeError('Invalid Sprechstunde draft: ' + path)
}

function exact(value, keys, path) {
  check(value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === keys.length && keys.every(k => Object.hasOwn(value, k)), path)
}

function label(value, path) {
  exact(value, languages, path)
  for (const lang of languages) {
    const s = value[lang]
    check(typeof s === 'string' && s.trim() && !/[<>]/.test(s), path + '.' + lang)
  }
}

function rows(value, prefix, min, keys, path, visit) {
  check(Array.isArray(value) && value.length >= min && value.length <= 30, path)
  const ids = new Set()
  for (const row of value) {
    exact(row, ['id', ...keys], path)
    check(typeof row.id === 'string' && new RegExp('^' + prefix + '[0-9]{2}$').test(row.id)
      && !ids.has(row.id), path + '.id')
    ids.add(row.id)
    visit(row, path + '.' + row.id)
  }
}

export function validateDraft(d) {
  exact(d, ['version', 'id', 'kind', 'status', 'skill', 'complaint', 'history', 'exam',
    'actions', 'reasons', 'feedback', 'result', 'delayDays', 'sources'], 'fields')
  const fixture = d.kind === 'fixture'
  check(d.version === 1 && d.status === review && (fixture || d.kind === 'simulation'), 'version/status')
  check(typeof d.id === 'string' && (fixture ? /^fx-[0-9]{3}$/ : /^sim-[0-9]{3}$/).test(d.id), 'id')
  check(skills.includes(d.skill), 'skill')
  for (const k of ['complaint', 'exam', 'feedback', 'result']) label(d[k], k)
  rows(d.history, 'q', 1, ['question', 'answer'], 'history', (r, p) => {
    label(r.question, p + '.question')
    label(r.answer, p + '.answer')
  })
  rows(d.actions, 'a', 2, ['label'], 'actions', (r, p) => label(r.label, p))
  rows(d.reasons, 'r', 2, ['label', 'nextSkill'], 'reasons', (r, p) => {
    label(r.label, p)
    check(skills.includes(r.nextSkill), p + '.nextSkill')
  })
  check(Number.isInteger(d.delayDays) && d.delayDays >= 0 && d.delayDays <= 90, 'delayDays')
  check(Array.isArray(d.sources) && (fixture ? !d.sources.length : d.sources.length > 0), 'sources')
  for (const source of d.sources) {
    check(typeof source === 'string' && URL.canParse(source) && source.startsWith('https://'), 'source')
    const url = new URL(source)
    check(url.hostname && !url.username && !url.password, 'source')
  }
  return d
}

export function validatePack(pack) {
  check(Array.isArray(pack) && pack.length, 'empty pack')
  const seen = new Set()
  for (const d of pack) {
    validateDraft(d)
    check(!seen.has(d.id), 'duplicate ' + d.id)
    seen.add(d.id)
  }
  return pack
}

// Only the engine supplies state after replaying validated events. Never pass raw storage here.
// Project fields explicitly so answers, routing hints and source titles stay out of the blind UI.
export function viewFor(d, state, lang) {
  validateDraft(d)
  check(languages.includes(lang), 'language')
  exact(state, ['id', 'stage', 'asked', 'decision'], 'state')
  const { stage, asked, decision } = state
  check(state.id === d.id && ['history', 'exam', 'pending', 'revealed'].includes(stage), 'stage')
  check(Array.isArray(asked) && new Set(asked).size === asked.length &&
    asked.every(id => d.history.some(q => q.id === id)), 'asked')
  const committed = stage === 'pending' || stage === 'revealed'
  if (committed) {
    exact(decision, ['action', 'reason', 'confidence'], 'decision')
    check(d.actions.some(a => a.id === decision.action) && d.reasons.some(r => r.id === decision.reason)
      && confidence.includes(decision.confidence), 'selection')
  } else check(decision === null, 'early decision')

  const model = {
    id: d.id, kind: d.kind, lang, stage, complaint: d.complaint[lang],
    history: d.history.map(q => ({
      id: q.id, question: q.question[lang], ...(asked.includes(q.id) ? { answer: q.answer[lang] } : {})
    }))
  }
  if (stage !== 'history') {
    model.exam = d.exam[lang]
    const option = ({ id, label }) => ({ id, label: label[lang] })
    model.actions = d.actions.map(option)
    model.reasons = d.reasons.map(option)
  }
  if (committed) {
    model.decision = { ...decision }
    model.feedback = d.feedback[lang]
    model.delayDays = d.delayDays
  }
  if (stage === 'revealed') {
    model.result = d.result[lang]
    model.sources = [...d.sources]
  }
  return model
}
