// Timed exam rules: construction, session steps, scoring. Pure functions without DOM, storage or bank imports.
export const secondsPerQuestion = 90
export const sizes = [10, 20, 40]
export const duration = (n) => n * secondsPerQuestion * 1000
export const formats = ['training', 'exam']
export const confidences = ['low', 'medium', 'high']

// Editorial sampling preferences, not measured examination frequencies.
export const blueprint = {
  version: 1,
  priority: { 1: 0.65, 2: 0.25, 3: 0.1 },
  level: { 1: 0.2, 2: 0.55, 3: 0.25 },
  fieldShare: 0.2,
  oncologyShare: 0.1,
}
export const reasoningSkills = ['dd', 'dx']
export const managementSkills = ['tx', 'contra', 'monitor', 'follow', 'counsel']
// Earlier entries give way first. Unique questions and lesions are never relaxed.
export const relaxationOrder = ['level', 'priority', 'previousExam', 'recent', 'fieldCap', 'distinctTopics', 'content']

export function seeded(seed) {
  let h = 2166136261
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => {
    h = (h + 0x6d2b79f5) | 0
    let x = Math.imul(h ^ (h >>> 15), 1 | h)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}
function shuffled(list, random) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
// Whole numbers that add up to n. Random rounding keeps the shares right over many exams.
function wholeTargets(shares, n, random) {
  const start = random()
  let sum = 0,
    before = 0
  return Object.fromEntries(
    Object.entries(shares).map(([k, share], i, all) => {
      sum = i === all.length - 1 ? n : sum + share * n
      const upto = i === all.length - 1 ? n : Math.floor(sum + start + 1e-9)
      const value = upto - before
      before = upto
      return [k, value]
    }),
  )
}

const content = (size) => [
  { rule: 'oncology', min: Math.max(1, Math.floor(size * blueprint.oncologyShare)), test: (c) => c.group === 'onc' },
  { rule: 'redFlag', min: 1, test: (c) => c.skill === 'red' },
  { rule: 'advanced', min: 1, test: (c) => c.level === 3 },
  { rule: 'reasoning', min: 1, test: (c) => reasoningSkills.includes(c.skill) },
  { rule: 'management', min: 1, test: (c) => managementSkills.includes(c.skill) },
]

/**
 * Builds one exam. `all` is the learning overview. Only the 24-hour flag is read from the learner,
 * never errors or due dates, so scores of different exams stay comparable.
 * Greedy selection plus at most `size` improving swaps. Same input and seed, same exam.
 */
export function buildExam(all, size = 10, { seed, random = seed == null ? Math.random : seeded(seed), previous = [], identity = (x) => x } = {}) {
  const wanted = Math.max(0, Math.floor(size) || 0)
  const earlier = new Set(previous)
  // Topics take turns, so a topic with many questions is not drawn more often.
  const queues = shuffled(all, random).map((x) =>
    shuffled(x.rows.filter((q) => q.options), random).map((q) => ({
      q,
      topic: x.id,
      group: x.group,
      priority: x.priority,
      skill: q.skill,
      level: q.level,
      lesion: q.lesion ? identity(q.lesion) : null,
      recent: !!q.recentlyPractised,
      previous: earlier.has(q.id),
    })),
  )
  const pool = []
  const ids = new Set()
  for (let depth = 0; queues.some((x) => x.length > depth); depth++)
    for (const x of queues)
      if (x[depth] && !ids.has(x[depth].q.id)) {
        ids.add(x[depth].q.id)
        pool.push(x[depth])
      }
  const targets = {
    priority: wholeTargets(blueprint.priority, wanted, random),
    level: wholeTargets(blueprint.level, wanted, random),
  }
  const rules = content(wanted)
  const cap = Math.max(2, Math.ceil(wanted * blueprint.fieldShare))
  const over = (n, limit) => Math.max(0, n - limit)
  const tally = (list, key) => {
    const m = new Map()
    for (const c of list) m.set(c[key], (m.get(c[key]) || 0) + 1)
    return m
  }
  // One number per soft rule, most important first. `extra` prices one more question without a recount.
  const price = (list) => {
    const topics = tally(list, 'topic'),
      fields = tally(list, 'group'),
      mix = { priority: tally(list, 'priority'), level: tally(list, 'level') },
      met = rules.map((r) => list.filter(r.test).length),
      off = (key) => Object.entries(targets[key]).reduce((n, [k, v]) => n + over(mix[key].get(Number(k)) || 0, v), 0),
      base = [
        0,
        list.length - topics.size,
        [...fields.values()].reduce((n, v) => n + over(v, cap), 0),
        list.filter((c) => c.recent).length,
        list.filter((c) => c.previous).length,
        off('priority'),
        off('level'),
      ]
    const above = (key, c) => ((mix[key].get(c[key]) || 0) >= (targets[key][c[key]] ?? 0) ? 1 : 0)
    return (extra) => [
      rules.reduce((n, r, i) => n + over(r.min, met[i] + (extra && r.test(extra) ? 1 : 0)), 0),
      base[1] + (extra && topics.has(extra.topic) ? 1 : 0),
      base[2] + (extra && (fields.get(extra.group) || 0) >= cap ? 1 : 0),
      base[3] + (extra?.recent ? 1 : 0),
      base[4] + (extra?.previous ? 1 : 0),
      base[5] + (extra ? above('priority', extra) : 0),
      base[6] + (extra ? above('level', extra) : 0),
    ]
  }
  const less = (a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i]
    return false
  }
  const chosen = new Set(),
    lesions = new Set(),
    count = { topic: new Map(), group: new Map(), priority: new Map(), level: new Map() }
  const free = (c) => !chosen.has(c) && !(c.lesion && lesions.has(c.lesion))
  const add = (c) => {
    chosen.add(c)
    if (c.lesion) lesions.add(c.lesion)
    for (const k of Object.keys(count)) count[k].set(c[k], (count[k].get(c[k]) || 0) + 1)
  }
  const full = (k, c) => ((count[k].get(c[k]) || 0) >= (targets[k][c[k]] ?? 0) ? 1 : 0)
  const step = (c) =>
    (count.topic.get(c.topic) || 0) * 64 +
    ((count.group.get(c.group) || 0) >= cap ? 32 : 0) +
    (c.recent ? 16 : 0) +
    (c.previous ? 8 : 0) +
    full('priority', c) * 4 +
    full('level', c) * 2
  const take = (test) => {
    let best = null,
      low = Infinity
    for (const c of pool)
      if (free(c) && test(c)) {
        const n = step(c)
        if (n < low) {
          best = c
          low = n
          if (!n) break
        }
      }
    if (best) add(best)
    return !!best
  }
  // Required content first, in random order. A question that happens to satisfy several rules gets
  // no preference, otherwise the same few questions would appear in every exam.
  for (const r of shuffled(rules, random))
    while (chosen.size < wanted && [...chosen].filter(r.test).length < r.min) if (!take(r.test)) break
  // Small priority groups choose first. Otherwise they are left with the few items of a scarce level
  // and repeat those in most exams.
  for (const k of [3, 2, 1])
    while (chosen.size < wanted && (count.priority.get(k) || 0) < targets.priority[k])
      if (!take((c) => c.priority === k)) break
  while (chosen.size < wanted && take(() => true));

  let list = [...chosen]
  let cost = price(list)()
  // Repair what the greedy pass could not fit. Bounded, each accepted swap strictly improves.
  for (let round = 0; round < list.length && wanted <= 100 && cost.some(Boolean); round++) {
    let best = null
    for (let i = 0; i < list.length; i++) {
      const rest = list.filter((_, j) => j !== i)
      const used = new Set(rest.map((c) => c.lesion).filter(Boolean))
      const priced = price(rest)
      for (const c of pool) {
        if (list.includes(c) || (c.lesion && used.has(c.lesion))) continue
        const value = priced(c)
        if (less(value, best?.value || cost)) best = { list: [...rest, c], value }
      }
    }
    if (!best) break
    list = best.list
    cost = best.value
  }
  return { questions: shuffled(list, random).map((c) => c.q), diagnostics: diagnose(list, cost) }

  function diagnose(list, cost) {
    const actual = (key) => Object.fromEntries(Object.keys(targets[key]).map((k) => [k, list.filter((c) => c[key] === Number(k)).length]))
    const names = ['content', 'distinctTopics', 'fieldCap', 'recent', 'previousExam', 'priority', 'level']
    const shortages = rules
      .map((r) => ({ rule: r.rule, needed: r.min, available: pool.filter(r.test).length, selected: list.filter(r.test).length }))
      .filter((r) => r.selected < r.needed)
    for (const key of ['priority', 'level'])
      for (const [k, needed] of Object.entries(targets[key])) {
        const available = pool.filter((c) => c[key] === Number(k)).length
        if (available < needed) shortages.push({ rule: key + k, needed, available, selected: actual(key)[k] })
      }
    const topics = new Set(pool.map((c) => c.topic)).size
    if (topics < wanted) shortages.push({ rule: 'topics', needed: wanted, available: topics, selected: new Set(list.map((c) => c.topic)).size })
    if (list.length < wanted) shortages.push({ rule: 'questions', needed: wanted, available: pool.length, selected: list.length })
    return {
      blueprint: blueprint.version,
      requested: wanted,
      delivered: list.length,
      targets,
      actual: { priority: actual('priority'), level: actual('level') },
      relaxed: names.map((rule, i) => ({ rule, count: cost[i] })).filter((r) => r.count).reverse(),
      shortages,
    }
  }
}

export const correctIndex = (q) => q.options.findIndex((o) => o[0] === q.a[0])
const legal = (q, i) => Number.isInteger(i) && i >= 0 && i < (q.options?.length || 0)
// The committed choice and the current key decide. A stored rating is never consulted.
export const statusOf = (q, pick) => (!legal(q, pick) ? 'open' : pick === correctIndex(q) ? 'right' : 'wrong')

export function createSession({ questions, run, format = 'training', now = Date.now() }) {
  return {
    mode: 'sim',
    format,
    blueprint: blueprint.version,
    run,
    index: 0,
    startedAt: now,
    since: now,
    ends: now + duration(questions.length),
    queue: questions.map(({ id, rev }) => ({ id, rev, confidence: null, flagged: false, elapsedMs: 0 })),
  }
}

const slack = 60000
const time = (n) => Number.isSafeInteger(n) && n >= 1
const within = (n, max) => (Number.isFinite(n) ? Math.min(max, Math.max(0, Math.floor(n))) : 0)
/**
 * Checks a stored timed session. Returns a clean copy or null when it cannot be trusted.
 * Sessions saved before version 3 have no format or start time and continue in training mode.
 */
export function restoreSession(s, bank, now = Date.now()) {
  if (s?.mode !== 'sim' || !Array.isArray(s.queue) || !s.queue.length || s.queue.length > 100) return null
  if (typeof s.run !== 'string' || !/^[a-z0-9-]{1,64}$/.test(s.run) || !Number.isSafeInteger(s.ends)) return null
  const old = s.format === undefined && s.startedAt === undefined
  const length = duration(s.queue.length)
  const startedAt = old ? s.ends - length : s.startedAt
  if (!old && (!formats.includes(s.format) || !time(startedAt) || s.ends - startedAt !== length)) return null
  if (startedAt > now + slack) return null
  if (!Number.isInteger(s.index) || s.index < 0 || s.index >= s.queue.length) return null
  const ids = new Set()
  for (const e of s.queue) {
    const q = e && bank.get(e.id)
    if (!q?.options || q.oral || q.rev !== e.rev || ids.has(e.id) || (e.pick != null && !legal(q, e.pick))) return null
    ids.add(e.id)
  }
  const format = old ? 'training' : s.format
  return {
    mode: 'sim',
    format,
    blueprint: Number.isInteger(s.blueprint) ? s.blueprint : null,
    run: s.run,
    index: s.index,
    startedAt,
    since: time(s.since) && s.since >= startedAt && s.since <= now ? s.since : Math.max(startedAt, Math.min(now, s.ends)),
    ends: s.ends,
    queue: s.queue.map((e) => {
      const status = statusOf(bank.get(e.id), e.pick)
      const shown = format === 'training' && status !== 'open'
      return {
        id: e.id,
        rev: e.rev,
        pick: e.pick ?? undefined,
        revealed: shown,
        rating: shown ? status : null,
        confidence: confidences.includes(e.confidence) ? e.confidence : null,
        flagged: e.flagged === true,
        elapsedMs: within(e.elapsedMs, length),
      }
    }),
  }
}

// Adds the time since the last step to the question on screen, never beyond the deadline.
export function track(s, now = Date.now()) {
  const e = s.queue[s.index]
  const at = Math.min(now, s.ends)
  const counting = s.format === 'exam' || e.pick == null
  if (counting && at > s.since) e.elapsedMs = within((e.elapsedMs || 0) + at - s.since, duration(s.queue.length))
  s.since = Math.max(s.since, at)
}

/** One step in exam mode. Nothing is graded here. Returns false when the step is not allowed. */
export function examStep(s, action, value, now = Date.now()) {
  if (s.format !== 'exam' || now >= s.ends) return false
  const e = s.queue[s.index]
  const go = (n) => {
    if (!Number.isInteger(n) || n < 0 || n >= s.queue.length || n === s.index) return false
    track(s, now)
    s.index = n
    return true
  }
  if (action === 'prev') return go(s.index - 1)
  if (action === 'next') return go(s.index + 1)
  if (action === 'go') return go(value)
  if (action === 'pick') {
    if (!Number.isInteger(value) || value < 0) return false
    e.pick = value
  } else if (action === 'clear') {
    e.pick = undefined
    e.confidence = null
  } else if (action === 'flag') e.flagged = !e.flagged
  else return false
  return true
}
export function setConfidence(e, value) {
  if (!confidences.includes(value)) return false
  e.confidence = e.confidence === value ? null : value
  return true
}
export const progress = (s) => ({
  answered: s.queue.filter((e) => e.pick != null).length,
  open: s.queue.filter((e) => e.pick == null).length,
  flagged: s.queue.filter((e) => e.flagged).length,
})

/** Final score. The only place that exposes the key. `groupOf` maps a topic ID to its field. */
export function finalise(s, bank, groupOf, now = Date.now()) {
  const total = s.queue.length
  const length = duration(total)
  const startedAt = s.startedAt ?? s.ends - length
  const endedAt = Math.max(startedAt, Math.min(now, s.ends))
  const items = s.queue.map((e) => {
    const q = bank.get(e.id)
    const status = statusOf(q, e.pick)
    return {
      id: q.id,
      rev: q.rev,
      topic: q.topic,
      group: groupOf(q.topic),
      skill: q.skill,
      level: q.level,
      pick: status === 'open' ? null : e.pick,
      correctIndex: correctIndex(q),
      status,
      confidence: status !== 'open' && confidences.includes(e.confidence) ? e.confidence : null,
      flagged: !!e.flagged,
      elapsedMs: within(e.elapsedMs, length),
    }
  })
  const fields = new Map()
  for (const x of items) {
    const row = fields.get(x.group) || { right: 0, total: 0 }
    row.total++
    if (x.status === 'right') row.right++
    fields.set(x.group, row)
  }
  return {
    right: items.filter((x) => x.status === 'right').length,
    total,
    open: items.filter((x) => x.status === 'open').length,
    used: endedAt - startedAt,
    timeUp: now >= s.ends,
    fields: [...fields].sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total || b[1].total - a[1].total),
    runId: s.run,
    mode: s.format || 'training',
    blueprint: s.blueprint ?? null,
    startedAt,
    endedAt,
    items,
  }
}

export const insights = (score) => ({
  highConfidenceWrong: score.items.filter((x) => x.status === 'wrong' && x.confidence === 'high'),
  lowConfidenceRight: score.items.filter((x) => x.status === 'right' && x.confidence === 'low'),
  open: score.items.filter((x) => x.status === 'open'),
  flagged: score.items.filter((x) => x.flagged),
})
