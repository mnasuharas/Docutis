// Dependency-free checks for objective questions. Failures are deterministic defects.
// Warnings are heuristics for an editor to look at. Neither shows that a statement is clinically correct.
const langs = ['de', 'tr', 'en']
const norm = (s) => s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()
const isTriple = (v) => Array.isArray(v) && v.length === 3 && v.every((s) => typeof s === 'string' && s.trim())

// 0,5 / 0.5 and %20 / 20 % count as the same quantity. Ordinals such as "3." lose the full stop.
export function numbers(text) {
  return (text.match(/\d+(?:[.,]\d+)?/g) || []).map((n) => String(Number(n.replace(',', '.')))).sort()
}
// A unit counts only next to its number, on either side (Turkish writes %20).
const unit = '(?:mg/kg|µg|mg|ml|mm|cm²|cm|nm|mmhg|mmol/l|°c|%)'
const measured = new RegExp(`%\\d|\\d\\s?(${unit})(?!\\p{L})`, 'gu')
export function unitList(text) {
  return [...text.toLowerCase().matchAll(measured)].map((m) => m[1] || '%').sort()
}
export function tokens(text) {
  return new Set(norm(text).replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter((w) => w.length > 3))
}
export function similarity(a, b) {
  let both = 0
  for (const w of a) if (b.has(w)) both++
  return both / (a.size + b.size - both || 1)
}
export const lengthRatio = (options, i, key = 0) =>
  options[key][i].length / Math.max(...options.filter((_, n) => n !== key).map((o) => o[i].length))

// rows: {id, topic, skill, q, options, a?, byOption?, learningPoint?, references}
export function check(rows, { refs, topics, skills, needFeedback = false, keyAnywhere = false, ratio = 1.6, near = 0.6 } = {}) {
  const failures = []
  const warnings = []
  const fail = (rule, id, detail = '') => failures.push({ rule, id, detail })
  const warn = (rule, id, detail = '') => warnings.push({ rule, id, detail })
  const ids = new Set()
  const stems = new Map()
  const bags = []
  for (const q of rows) {
    const { id } = q
    if (ids.has(id)) fail('duplicate-id', id)
    ids.add(id)
    const texts = { stem: q.q, ...(q.a && { answer: q.a }), ...(q.why && { rationale: q.why }) }
    if (q.learningPoint || needFeedback) texts.learningPoint = q.learningPoint
    for (const [k, v] of Object.entries(texts)) if (!isTriple(v)) fail('missing-translation', id, k)
    if (!Array.isArray(q.options) || q.options.length < 3 || !q.options.every(isTriple)) {
      fail('missing-translation', id, 'options')
      continue
    }
    if (!isTriple(q.q)) continue
    const key = q.a ? q.options.findIndex((o) => o.every((s, i) => s === q.a[i])) : 0
    if (key < 0) {
      fail('invalid-answer-index', id)
      continue
    }
    // The engine finds the key by its text. New wording puts the key first. Explanation sets for live
    // questions follow the raw option order instead, so keyAnywhere allows the 19 older questions there.
    if (key > 0 && !keyAnywhere) (q.byOption || needFeedback ? fail : warn)('key-not-first', id, String(key))
    for (let i = 0; i < 3; i++) {
      if (new Set(q.options.map((o) => norm(o[i]))).size !== q.options.length) fail('duplicate-option', id, langs[i])
      if (q.a && q.options.filter((o) => o[i] === q.a[i]).length !== 1) fail('invalid-answer-index', id, langs[i])
      const k = langs[i] + norm(q.q[i])
      if (stems.has(k)) fail('duplicate-stem', id, stems.get(k))
      else stems.set(k, id)
      const r = lengthRatio(q.options, i, key)
      if (r > ratio) warn('long-key', id, `${langs[i]} ${r.toFixed(2)}`)
    }
    if (q.byOption || needFeedback) {
      if (!Array.isArray(q.byOption) || q.byOption.length !== q.options.length || !q.byOption.every(isTriple))
        fail('missing-option-explanation', id)
      else
        for (let i = 0; i < 3; i++)
          if (new Set(q.byOption.map((f) => norm(f[i]))).size !== q.byOption.length) fail('repeated-option-explanation', id, langs[i])
    }
    if (refs) {
      if (!q.references?.length) fail('missing-reference', id)
      for (const r of q.references || []) if (!refs[r] || !/^https:\/\//.test(refs[r].url)) fail('invalid-reference', id, r)
    }
    if (topics && !topics.has(q.topic)) fail('missing-topic', id, String(q.topic))
    if (skills && !skills.has(q.skill)) fail('missing-competency', id, String(q.skill))
    const [de, tr, en] = [0, 1, 2].map((i) => [q.q[i], ...q.options.map((o) => o[i]), ...(q.byOption || []).map((f) => f[i])].join(' '))
    const same = (f) => String(f(de)) === String(f(en)) && String(f(tr)) === String(f(en))
    if (!same(numbers)) warn('number-mismatch', id, [de, tr, en].map((s) => numbers(s).join(' ')).join(' | '))
    if (!same(unitList)) warn('unit-mismatch', id, [de, tr, en].map((s) => unitList(s).join(' ')).join(' | '))
    if (/\b(always|never|exclusively|under no circumstances)\b/i.test(q.options.map((o) => o[2]).join(' '))) warn('absolute-wording', id)
    bags.push([id, q.topic, tokens(q.q[2] + ' ' + q.options[key][2])])
  }
  for (let i = 0; i < bags.length; i++)
    for (let j = i + 1; j < bags.length; j++) {
      const s = similarity(bags[i][2], bags[j][2])
      if (s >= near) warn('near-duplicate', bags[i][0], `${bags[j][0]} ${s.toFixed(2)}`)
    }
  return { failures, warnings }
}

// A replacement fits only the exact live revision, and keeps identity and competency metadata.
export function compatibility(upgrades, live) {
  const failures = []
  const byId = new Map(live.map((q) => [q.id, q]))
  for (const [id, u] of Object.entries(upgrades)) {
    const old = byId.get(id)
    if (!old) failures.push({ rule: 'unknown-id', id, detail: '' })
    else if (old.rev !== u.originalRevision) failures.push({ rule: 'stale-revision', id, detail: old.rev })
    else {
      if (u.replacement.version !== old.version + 1) failures.push({ rule: 'version', id, detail: '' })
      if (u.replacement.reviewStatus !== 'clinician review required') failures.push({ rule: 'review-status', id, detail: '' })
      for (const k of ['id', 'topic', 'skill', 'level'])
        if (u.replacement[k] !== old[k]) failures.push({ rule: 'metadata', id, detail: k })
    }
  }
  return failures
}

export function staleExplanations(explanations, live) {
  const byId = new Map(live.map((q) => [q.id, q]))
  return Object.entries(explanations)
    .filter(([id, e]) => byId.get(id)?.rev !== e.originalRevision)
    .map(([id]) => ({ rule: 'stale-revision', id, detail: byId.get(id)?.rev || 'unknown' }))
}

// The learner sees options in shuffled order. Feedback must follow the raw index.
export function shuffledFeedback(q, byOption, order, run) {
  return order(q, run).every((raw, position, list) => {
    const shown = list.map((r) => ({ text: q.options[r], feedback: byOption[r] }))
    const back = q.options.findIndex((o) => o[0] === shown[position].text[0])
    return back === raw && shown[position].feedback === byOption[back]
  })
}
