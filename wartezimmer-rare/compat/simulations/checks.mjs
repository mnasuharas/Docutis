// Content checks for one visit, shared by the tests and the clinical audit. Passing them is not a clinical approval.
import { available, languages, stepOpen } from '../shared/contract.mjs'

const isLabel = v => languages.every(l => typeof v[l] === 'string')
// Path of every label in a visit: rows by their id, plain lists by position.
export function paths(value, path = '', out = {}) {
  if (!value || typeof value !== 'object') return out
  if (isLabel(value)) out[path] = value
  else if (Array.isArray(value)) value.forEach((v, i) => paths(v, `${path}.${v?.id ?? i + 1}`, out))
  else for (const [k, v] of Object.entries(value)) paths(v, path ? path + '.' + k : k, out)
  return out
}
// Every clinical statement with its basis and sources, medicines with the sources of their pack data included.
export function statements(value, path = '', out = {}) {
  if (!value || typeof value !== 'object') return out
  if (value.basis) out[path] = value
  else if (Array.isArray(value)) value.forEach((v, i) => statements(v, `${path}.${v?.id ?? i + 1}`, out))
  else for (const [k, v] of Object.entries(value)) statements(v, path ? path + '.' + k : k, out)
  return out
}

// Diagnostic wording that would give a visit away before the discussion. Each list also covers its own mimics by name.
export const spoilers = {
  'sim-001': /akne|acne|rosaz|rozase|rosace/i,
  'sim-002': /ekzem|egzama|eczema|dermatit/i,
  'sim-003': /tinea|mykose|mantar|fung|pilz|ringworm/i,
  'sim-004': /psoria|sedef|arthrit|artrit/i,
  'sim-005': /telogen|effluvi|alopez|alopesi|alopeci/i,
  'sim-006': /skabies|scabies|uyuz|milbe|\bakar\b|mite\b|parasit/i,
  'sim-007': /rosaz|rozase|rosace|blephar|blefar/i,
  'sim-008': /mykose|mikoz|mycosis|mantar enfeksiyonu|nagelpilz|fungal/i,
  'sim-009': /urtikar|ürtiker|urticar|allerg|alerji|nesselsucht/i,
  'sim-010': /stevens|nekrol|necrol|\bSJS\b|\bTEN\b/i,
  'sim-011': /melanom|krebs|kanser|cancer|bösartig|malign/i,
  'sim-012': /tinea|kerion|mykose|mantar|pilz|fung|ringworm|infektion|enfeksiyon|infection|erreger|etken|organism/i
}
// A visit may name the test it offers, so these words are allowed in test labels only.
const testWords = /mykologi\w*|mikoloji\w*|mycolog\w*/gi
// Shown while the case is still open. Not here: the answer choices, which always name several diagnoses, test results,
// and the licensed indication printed on a medicine, which says what the medicine is for and not what the patient has.
export const beforeDiscussion = (path, visit) => {
  if (/^(patient|opening)/.test(path)) return true
  if (/^(history|exam)\./.test(path)) return !path.includes('.why')
  if (/^tests\..*\.label$/.test(path)) return true
  if (/^steps\.\w+\.prompt$/.test(path)) return visit.steps.find(s => path.startsWith(`steps.${s.id}.`)).visit === 1
  const row = path.match(/^meds\.(\w+)\.rows\.(\d+)\./)
  if (row) return visit.meds.find(m => m.id === row[1]).rows[row[2] - 1].aspect !== 'indication'
  return path.startsWith('meds.')
}
const certain = {
  de: /\b(bewiesen|gesichert|sicher diagnostiziert|eindeutig)\b/i, tr: /(kesinleşmiş|kanıtlanmış|kesindir|kesin tanı)/i,
  en: /\b(confirmed|proven|definite|established)\b/i
}
const denied = { de: /\b(nicht|kein\w*|noch|weder|ohne)\b/i, tr: /(değil|yok|henüz|olmadan)/i, en: /\b(not|no|neither|nor|without|never)\b/i }
const good = ['supported', 'alternative']

export function contentProblems(visit, publications) {
  const out = [], add = (code, message) => out.push({ code, message }), all = paths(visit)
  for (const [path, value] of Object.entries(all)) {
    const digits = l => (value[l].match(/\d+/g) ?? []).sort().join()
    for (const lang of languages) {
      if (!value[lang].trim()) add('missing-language', `${path} has no ${lang}`)
      if (/[<>�—;]|\b(TODO|TBD|undefined)\b/.test(value[lang])) add('wording', `${path}.${lang}: ${value[lang]}`)
      if (digits(lang) !== digits('de')) add('numbers', `${path}.${lang}: ${digits(lang)} differs from ${digits('de')}`)
      if (beforeDiscussion(path, visit)) {
        const hit = (path.startsWith('tests.') ? value[lang].replace(testWords, '') : value[lang]).match(spoilers[visit.id])
        if (hit) add('leakage', `${path}.${lang} shows "${hit[0]}" before the discussion`)
      }
      if (/^report\.(summary|diagnosis|takeaway)/.test(path)) for (const s of value[lang].split(/(?<=[.?!])\s+/))
        if (certain[lang].test(s) && !denied[lang].test(s)) add('unsupported-confirmation', `${path}.${lang}: ${s}`)
    }
    const words = value.de.split(/\s+/).length
    if (words > 4 && new Set(languages.map(l => value[l])).size < 3) add('missing-language', path + ' is not translated')
  }
  for (const [path, s] of Object.entries(statements(visit))) {
    if (!s.refs.length && !['interpretation', 'open'].includes(s.basis)) add('missing-evidence', path + ' has no source')
    for (const [id, place] of s.refs) {
      if (!publications[id]) add('source-mapping', `${path}: unknown source ${id}`)
      if (!place?.trim()) add('source-mapping', `${path}: no place in ${id}`)
    }
  }
  // The best choice must not stand out by its length, in any language.
  for (const s of visit.steps) for (const lang of languages) {
    const size = rows => Math.max(0, ...rows.map(o => o.label[lang].length))
    const best = size(s.options.filter(o => o.grade === 'supported')), rest = size(s.options.filter(o => o.grade !== 'supported'))
    if (best > rest * 1.25) add('length-hint', `steps.${s.id}.${lang}: best choice ${best} characters, others at most ${rest}`)
    if (new Set(s.options.map(o => o.label[lang])).size < s.options.length) add('wording', `steps.${s.id}.${lang}: two equal choices`)
  }
  for (const s of visit.steps.filter(s => s.kind === 'management')) if (s.options.filter(o => good.includes(o.grade)).length === s.options.length) add('schema', s.id + ' has no weaker choice')
  return out
}

// Plays a visit from start to finish through the engine. wanted: which questions, examinations and tests to use.
export function course(run, visit, { wanted = () => true, choose = (step, open) => open.slice(0, step.pick[0]).map(o => o.id), stop = null } = {}) {
  const events = [], state = () => run(visit, events, 0)
  for (const [type, rows, got] of [['ask', visit.history, 'asked'], ['examine', visit.exam, 'examined'], ['test', visit.tests, 'ordered']]) for (;;) {
    const s = state(), next = rows.find(r => !s[got].includes(r.id) && available(r, s) && wanted(r.id))
    if (!next || (type === 'test' && !s.examined.length)) break
    events.push({ type, id: next.id })
  }
  for (;;) {
    const s = state(), step = stepOpen(visit, s)
    if (s.stage === stop || s.stage === 'done') return events
    if (s.stage === 'waiting') events.push({ type: 'resume' })
    else if (!step) return events
    else events.push({ type: 'commit', step: step.id, picks: choose(step, step.options.filter(o => available(o, s))), confidence: step.ranked ? 'medium' : null, day: 0 })
  }
}
