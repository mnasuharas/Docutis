// Educational heuristics only. Calendars in the UI use local time, intervals use elapsed days.
export const day = 86400000
export const intervals = { wrong: 1, unsure: 3, self: 7, right: 7, retained: 21, fluent: 45 }
export const key = 'docutis-fach-v2'
export function prepare(row) {
  // Change the revision even when only one translation or the order of choices changed.
  let n = 5381
  for (const ch of JSON.stringify(row)) n = Math.imul(n, 33) ^ ch.charCodeAt(0)
  return { ...row, rev: (n >>> 0).toString(36), review: 'draft' }
}
export function evidence(item, events, now) {
  const rows = events.filter((e) => e.id === item.id && e.rev === item.rev).sort((a, b) => a.at - b.at)
  const seen = new Set(),
    helped = new Set()
  let count = 0,
    last = 0,
    due = 0,
    result = '',
    wins = 0,
    success = 0,
    independent = 0
  for (const e of rows) {
    if (['hint', 'reveal'].includes(e.result)) {
      helped.add(e.run)
      continue
    }
    if (e.result === 'view') continue
    if (seen.has(e.run)) continue
    seen.add(e.run)
    count++
    last = e.at
    const assisted = helped.has(e.run)
    result = e.result === 'right' && (assisted || !item.options) ? 'self' : e.result
    if (result === 'right') {
      independent++
      if (!wins || last - success >= day) {
        wins++
        success = last
      }
    } else if (result !== 'self') {
      wins = success = 0
    }
    due =
      last + day * (wins >= 3 ? intervals.fluent : wins === 2 ? intervals.retained : intervals[result])
  }
  const gap = ['wrong', 'unsure'].includes(result)
  const ready = due > 0 && due <= now
  return {
    ...item,
    last,
    due,
    count,
    result,
    wins,
    independent,
    success,
    gap,
    ready,
    seen: rows.length > 0,
    rank: ready ? 0 : gap ? 1 : !count ? 2 : 3,
  }
}
export function rollup(rows) {
  const used = rows.filter((r) => r.count)
  const due = used.map((r) => r.due).sort((a, b) => a - b)[0] || 0
  const last = Math.max(0, ...used.map((r) => r.last))
  const strong = used.filter((r) => r.wins > 0)
  const secure = strong.length >= 2 && strong.some((r) => r.wins >= 2) && used.length === rows.length
  const state = !rows.length
    ? 'pending'
    : !used.length
      ? 'open'
      : used.some((r) => r.ready || r.gap)
        ? 'review'
        : secure
          ? 'solid'
          : used.reduce((n, r) => n + r.count, 0) === 1
            ? 'early'
            : 'active'
  return {
    rows,
    used: used.length,
    count: used.reduce((n, r) => n + r.count, 0),
    last,
    due,
    state,
    gap: used.some((r) => r.gap),
    ready: used.filter((r) => r.ready).length,
  }
}
export function overview(topics, items, events, now = Date.now()) {
  const index = new Map()
  for (const event of events) {
    if (!index.has(event.id)) index.set(event.id, [])
    index.get(event.id).push(event)
  }
  const rows = items.map((q) => evidence(q, index.get(q.id) || [], now))
  return topics.map((t) => {
    const all = rows.filter((r) => r.topic === t.id)
    const skills = [...new Set(all.map((x) => x.skill))].map((skill) => ({
      skill,
      ...rollup(all.filter((x) => x.skill === skill)),
    }))
    const stats = rollup(all)
    if (stats.state === 'solid' && all.some((r) => r.options && !r.wins)) stats.state = 'active'
    return { ...t, ...stats, skills }
  })
}
// Interleave equivalent needs across topics, then competencies.
export function plan(topics, limit = 20, filter = () => true) {
  let pool = topics.flatMap((t) => t.rows.filter(filter).map((r) => ({ ...r, priority: t.priority })))
  const out = [],
    topicsUsed = new Map(),
    skillsUsed = new Set()
  const penalty = (r) => (topicsUsed.get(r.topic) || 0) * 3 + Number(skillsUsed.has(r.skill))
  while (pool.length && out.length < limit) {
    pool.sort(
      (a, b) =>
        a.rank - b.rank ||
        penalty(a) - penalty(b) ||
        a.priority - b.priority ||
        a.due - b.due ||
        a.last - b.last ||
        Number(a.seen) - Number(b.seen) ||
        a.level - b.level,
    )
    const q = pool.shift()
    topicsUsed.set(q.topic, 1 + (topicsUsed.get(q.topic) || 0))
    skillsUsed.add(q.skill)
    out.push(q)
    pool = pool.filter((r) => r.id !== q.id && (!q.lesion || q.lesion !== r.lesion))
  }
  return out
}
export function parse(raw, bank, strict = false) {
  const data = JSON.parse(raw)
  if (![1, 2].includes(data.version) || !Array.isArray(data.events) || data.events.length > 100000)
    throw Error()
  const events = [],
    ids = new Set()
  for (const e of data.events) {
    const q = bank.get(e.id)
    if (!q || q.rev !== e.rev) {
      if (strict) throw Error()
      continue
    }
    if (
      typeof e.run !== 'string' ||
      !/^[a-z0-9-]{1,64}$/.test(e.run) ||
      !Number.isSafeInteger(e.at) ||
      e.at < 1 ||
      e.at > Date.now() + 60000 ||
      !['view', 'reveal', 'hint', 'right', 'wrong', 'unsure', 'self'].includes(e.result) ||
      (e.result === 'right' && !q.options)
    )
      throw Error()
    const { id, rev, at, result, run } = e
    const token = [run, id, ['view', 'hint', 'reveal'].includes(result) ? result : 'graded'].join('/')
    if (!ids.has(token)) {
      events.push({ id, rev, at, result, run })
      ids.add(token)
    }
  }
  let session = null
  const s = data.session
  if (
    !strict &&
    s &&
    ['daily', 'exam', 'topic', 'review', 'oral', 'case'].includes(s.mode) &&
    typeof s.run === 'string' &&
    /^[a-z0-9-]{1,64}$/.test(s.run) &&
    Array.isArray(s.queue) &&
    s.queue.length > 0 &&
    s.queue.length <= 100 &&
    Number.isInteger(s.index) &&
    s.index >= 0 &&
    s.index < s.queue.length &&
    s.queue.every(
      (e) =>
        e &&
        bank.has(e.id) &&
        bank.get(e.id).rev === e.rev &&
        !!bank.get(e.id).oral === ['oral', 'case'].includes(s.mode) &&
        (s.mode !== 'exam' || bank.get(e.id).options) &&
        (e.pick == null ||
          (Number.isInteger(e.pick) && e.pick >= 0 && e.pick < bank.get(e.id).options?.length)),
    )
  ) {
    session = {
      run: s.run,
      mode: s.mode,
      index: s.index,
      queue: s.queue.map(({ id, rev, pick, revealed, rating }) => ({
        id,
        rev,
        pick,
        revealed: !!revealed,
        rating: ['self', 'right', 'wrong', 'unsure'].includes(rating) ? rating : null,
      })),
    }
  }
  return { version: 2, events, session }
}
export function repository(storage, bank) {
  const empty = () => ({ version: 2, events: [], session: null })
  let value = empty(),
    ok = !!storage,
    corrupt = false
  try {
    const raw = storage.getItem(key)
    if (raw) value = parse(raw, bank)
  } catch {
    ok = false
    corrupt = true
  }
  function save() {
    if (corrupt) return
    try {
      storage.setItem(key, JSON.stringify(value))
      ok = true
    } catch {
      ok = false
    }
  }
  return {
    get data() {
      return value
    },
    get ok() {
      return ok
    },
    save,
    reset() {
      value = empty()
      corrupt = false
      save()
    },
    export() {
      return JSON.stringify({ ...value, session: null })
    },
    import(raw) {
      value = parse(raw, bank, true)
      corrupt = false
      save()
    },
    record(q, result, run, at = Date.now()) {
      const kind = (x) => (['view', 'hint', 'reveal'].includes(x) ? x : 'graded')
      if (value.events.some((e) => e.run === run && e.id === q.id && kind(e.result) === kind(result)))
        return
      value.events.push({ id: q.id, rev: q.rev, run, at, result })
    },
  }
}
