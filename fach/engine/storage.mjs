import { key } from './config.mjs'
import { restoreSession, statusOf } from '../exam-engine.mjs'
const helpers = ['view', 'hint', 'reveal']
const results = [...helpers, 'right', 'wrong', 'unsure', 'self']
const limit = 100000
const kind = (x) => (helpers.includes(x) ? x : 'graded')
const token = (e) => [e.run, e.id, kind(e.result)].join('/')
const validRun = (run) => typeof run === 'string' && /^[a-z0-9-]{1,64}$/.test(run)
const wellFormed = (e) =>
  !!e &&
  typeof e.id === 'string' &&
  typeof e.rev === 'string' &&
  validRun(e.run) &&
  Number.isSafeInteger(e.at) &&
  e.at >= 1 &&
  results.includes(e.result)
const pick = ({ id, rev, at, result, run }) => ({ id, rev, at, result, run })
function readSession(s, bank, now) {
  if (s?.mode === 'sim') return restoreSession(s, bank, now)
  const usable =
    s &&
    ['daily', 'exam', 'topic', 'review', 'oral', 'case'].includes(s.mode) &&
    validRun(s.run) &&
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
  if (!usable) return null
  return {
    run: s.run,
    mode: s.mode,
    index: s.index,
    // Sessions saved before adaptive practice v4.1 have no planned length.
    ...(s.mode === 'daily' && Number.isInteger(s.planned) && s.planned > 0 && s.planned <= s.queue.length ? { planned: s.planned } : {}),
    queue: s.queue.map(({ id, rev, pick, revealed, rating }) => {
      const q = bank.get(id)
      // A committed choice decides, not a stored verdict.
      const known = q.options ? ['unsure'] : ['self', 'wrong', 'unsure']
      const verdict = pick != null ? statusOf(q, pick) : known.includes(rating) ? rating : null
      return { id, rev, pick, revealed: q.options ? !!verdict : !!revealed, rating: verdict }
    }),
  }
}
// Splits stored attempts into creditable events and an archive. The archive holds well-formed
// attempts at removed or revised questions and attempts dated in the future. They earn nothing,
// stay on the device and are checked again on each load.
export function decode(raw, bank, strict = false, now = Date.now()) {
  const data = JSON.parse(raw)
  const stored = data.archive ?? []
  if (
    ![1, 2].includes(data.version) ||
    !Array.isArray(data.events) ||
    !Array.isArray(stored) ||
    data.events.length + stored.length > limit
  )
    throw Error()
  const events = [],
    archive = [],
    ids = new Set(),
    kept = new Set()
  const sort = (e, imported) => {
    if (!wellFormed(e)) throw Error()
    const q = bank.get(e.id)
    const current = q && q.rev === e.rev
    if (current && e.result === 'right' && !q.options) throw Error()
    const future = e.at > now + 60000
    if (current && !future) {
      if (ids.has(token(e))) return
      ids.add(token(e))
      events.push(pick(e))
    } else {
      if (imported) throw Error()
      const name = token(e) + '/' + e.rev
      if (kept.has(name)) return
      kept.add(name)
      archive.push(pick(e))
    }
  }
  for (const e of data.events) sort(e, strict)
  for (const e of stored) sort(e, false)
  const session = strict ? null : readSession(data.session, bank, now)
  return { value: { version: 2, events, session }, archive }
}
export const parse = (raw, bank, strict = false, now = Date.now()) => decode(raw, bank, strict, now).value
export function repository(storage, bank, { now = Date.now } = {}) {
  const empty = () => ({ version: 2, events: [], session: null })
  let value = empty(),
    archive = [],
    ok = !!storage,
    corrupt = false,
    index = new Set(),
    indexed = null
  // Adding the archive only when there is one keeps the stored format unchanged for everyone else.
  const pack = (data) => JSON.stringify(archive.length ? { ...data, archive } : data)
  const load = (raw, strict) => ({ value, archive } = decode(raw, bank, strict, now()))
  try {
    const raw = storage.getItem(key)
    if (raw) load(raw, false)
  } catch {
    // Leave the unreadable copy untouched and keep new attempts in memory.
    ok = false
    corrupt = true
  }
  function save() {
    if (corrupt) return
    try {
      storage.setItem(key, pack(value))
      ok = true
    } catch {
      ok = false
    }
  }
  return {
    get data() {
      return value
    },
    get archive() {
      return archive
    },
    get ok() {
      return ok
    },
    save,
    reset() {
      value = empty()
      archive = []
      corrupt = false
      save()
    },
    export() {
      return pack({ ...value, session: null })
    },
    import(raw) {
      load(raw, true)
      corrupt = false
      save()
    },
    record(q, result, run, at = now()) {
      if (indexed !== value.events || index.size !== value.events.length) {
        index = new Set(value.events.map(token))
        indexed = value.events
      }
      const event = { id: q.id, rev: q.rev, run, at, result }
      if (index.has(token(event))) return
      index.add(token(event))
      value.events.push(event)
    },
  }
}
