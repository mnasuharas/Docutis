// Deterministic learner simulations against the original engine (commit cf8097e) and the current one.
//   node scripts/facharzt-engine-audit.mjs            print the simulation report
//   node scripts/facharzt-engine-audit.mjs --json     print raw results
//   node scripts/facharzt-engine-audit.mjs --gaps     print the content gap report
//   node scripts/facharzt-engine-audit.mjs --bench    time both engines on this machine
//   node scripts/facharzt-engine-audit.mjs --write    refresh both generated documents
import fs from 'node:fs'
import os from 'node:os'
import { pathToFileURL } from 'node:url'
import * as before from './facharzt-engine-baseline.mjs'
import * as after from '../fach/engine.mjs'
import { contentGaps, gapReport, management } from './facharzt-content-gaps.mjs'
import { questions, cases } from '../fach/data.mjs'
import { topics } from '../fach/curriculum.mjs'
const { day } = after
const hour = day / 24
export const start = Date.UTC(2026, 0, 5, 18)
const flagship = new Set(cases.map((c) => c[0].topic))
const objective = questions.filter((q) => q.options)
const recall = questions.filter((q) => !q.options)
// A learner's log, written the way the interface writes it.
export class Log {
  events = []
  runs = 0
  answer(q, result, at, { mode = 'daily', run = 's' + ++this.runs, help } = {}) {
    const put = (r, t) => this.events.push({ id: q.id, rev: q.rev, result: r, at: t, run })
    put('view', at)
    if (mode !== 'exam' && q.skill === 'dd') put('hint', at)
    if (help) put(help, at + 1000)
    if (!q.options && result) put('reveal', at + 2000)
    if (result) put(result, at + 3000)
    return run
  }
  round(list, at, result, options) {
    for (const q of list) this.answer(q, typeof result === 'function' ? result(q) : q.options ? result : 'self', at, options)
    return this
  }
}
const exam = { mode: 'exam' }
const all = (log, at, result = 'right') => log.round(questions, at, result, exam)
const hash = (s) => [...s].reduce((n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0, 7)
export const placeholder = (topic, skill, i, engine = after) =>
  engine.prepare({ id: `sim-${topic}-${skill}-${i}`, topic, skill, level: 1, options: [['x'], ['y'], ['z']], a: ['x'] })
export const profiles = [
  ['New learner', () => ({ now: start })],
  ['Opens pages only', (l) => (all(l, start, null), l.round(recall, start, () => null), { now: start + day })],
  [
    'Reveals every answer first',
    (l) => {
      for (const d of [0, 2, 9]) l.round(objective, start + d * day, 'right', { ...exam, help: 'reveal' })
      return { now: start + 9 * day + hour }
    },
  ],
  [
    'Uses a hint every time',
    (l) => {
      for (const d of [0, 7, 21]) l.round(objective, start + d * day, 'right', { ...exam, help: 'hint' })
      return { now: start + 21 * day + hour }
    },
  ],
  [
    'Everything wrong, three days',
    (l) => {
      for (const d of [0, 2, 4]) all(l, start + d * day, () => 'wrong')
      return { now: start + 4 * day + hour }
    },
  ],
  [
    'Always unsure',
    (l) => {
      for (const d of [0, 3, 6]) all(l, start + d * day, () => 'unsure')
      return { now: start + 6 * day + hour }
    },
  ],
  [
    'One question, right daily for 30 days',
    (l) => {
      for (let d = 0; d < 30; d++) l.answer(objective[0], 'right', start + d * day, exam)
      return { now: start + 29 * day + hour }
    },
  ],
  [
    'Six sessions in one hour, first one wrong',
    (l) => {
      for (let i = 0; i < 6; i++) all(l, start + i * 10 * 60000, i ? 'right' : () => 'wrong')
      return { now: start + 2 * hour }
    },
  ],
  ['Right on two days, a week apart', (l) => (all(l, start), all(l, start + 7 * day), { now: start + 8 * day })],
  [
    'Self-assessment only',
    (l) => {
      for (const d of [0, 7, 21]) l.round(recall, start + d * day, 'self')
      return { now: start + 22 * day }
    },
  ],
  [
    'Mixed evidence, one in four wrong at first',
    (l) => {
      all(l, start, (q) => (hash(q.id) % 4 ? (q.options ? 'right' : 'self') : 'wrong'))
      all(l, start + 7 * day)
      return { now: start + 8 * day }
    },
  ],
  [
    'Strong recognition, weak management',
    (l) => {
      for (const d of [0, 7]) all(l, start + d * day, (q) => (management.includes(q.skill) ? 'wrong' : q.options ? 'right' : 'self'))
      return { now: start + 7 * day + 2 * hour }
    },
  ],
  ['Two good weeks, back after 90 days', (l) => (all(l, start), all(l, start + 7 * day), { now: start + 97 * day })],
  ['Two good weeks, back after one year', (l) => (all(l, start), all(l, start + 7 * day), { now: start + 372 * day })],
  [
    'Three failures, then recovery',
    (l) => {
      for (const d of [0, 1, 2]) all(l, start + d * day, () => 'wrong')
      for (const d of [3, 10]) all(l, start + d * day)
      return { now: start + 11 * day }
    },
  ],
  [
    'All objective questions, four spaced rounds',
    (l) => {
      for (const d of [0, 7, 28, 73]) l.round(objective, start + d * day, 'right', exam)
      return { now: start + 74 * day }
    },
  ],
  [
    'Secure learner, bank then grows',
    (l) => {
      for (const d of [0, 7]) all(l, start + d * day)
      const extra = ['mel', 'bcc', 'scc'].flatMap((t) => [placeholder(t, 'tx', 1), placeholder(t, 'tx', 2)])
      return { now: start + 8 * day, bank: [...questions, ...extra] }
    },
  ],
  [
    'Question pairs share one lesion',
    (l) => {
      for (const d of [0, 7]) all(l, start + d * day)
      const seen = new Map()
      const bank = questions.map((q) => {
        const k = q.topic + (q.options ? '' : q.id)
        seen.set(k, (seen.get(k) || 0) + 1)
        return q.options ? { ...q, lesion: q.topic + Math.ceil(seen.get(k) / 2) } : q
      })
      return { now: start + 8 * day, bank }
    },
  ],
  [
    'Objective questions revised after study',
    (l) => {
      for (const d of [0, 7]) all(l, start + d * day)
      return { now: start + 8 * day, bank: questions.map((q) => (q.options ? { ...q, rev: 'new' } : q)) }
    },
  ],
  [
    'Interrupted sessions, resumed next day',
    (l) => {
      // One run each. Only half the queue is graded, then the same run is continued.
      questions.forEach((q, i) => {
        const run = l.answer(q, i % 2 ? null : q.options ? 'right' : 'self', start, exam)
        if (i % 2) l.answer(q, q.options ? 'right' : 'self', start + day, { ...exam, run })
        else l.answer(q, q.options ? 'wrong' : 'unsure', start + day, { ...exam, run })
      })
      return { now: start + day + hour }
    },
  ],
]
export function measure(engine, bank, events, now) {
  const view = engine.overview(topics, bank, events, now)
  const open = view.filter((t) => t.rows.length)
  const skills = open.flatMap((t) => t.skills)
  const rows = open.flatMap((t) => t.rows)
  const n = (list, test) => list.filter(test).length
  const next = engine.plan(view, 7)
  const out = {
    available: open.length,
    practised: n(open, (t) => t.used),
    unpractised: n(open, (t) => !t.used),
    solidTopics: n(open, (t) => t.state === 'solid'),
    solidSkills: n(skills, (s) => s.state === 'solid'),
    reviewTopics: n(open, (t) => t.state === 'review'),
    dueItems: n(rows, (r) => r.ready),
    gapSkills: n(skills, (s) => s.gap),
    skillCoverage: `${n(skills, (s) => s.used)}/${skills.length}`,
    next: next.map((r) => `${r.topic}/${r.skill}`),
  }
  if (!engine.summarise) return out
  const strong = ['secure', 'long_term']
  const s = engine.summarise(view)
  return {
    ...out,
    sufficientTopics: n(open, (t) => strong.includes(t.evidenceLevel)),
    sufficientSkills: n(skills, (x) => strong.includes(x.evidenceLevel)),
    limitedTopics: n(open, (t) => t.used && !strong.includes(t.evidenceLevel)),
    practisedTopics: n(open, (t) => strong.includes(t.practisedEvidenceLevel)),
    weakSkills: n(skills, (x) => x.weakness !== 'none'),
    repeatedErrors: n(skills, (x) => x.weakness === 'repeated_errors'),
    independentCoverage: `${s.independentCoverage.n}/${s.independentCoverage.of}`,
    evidence: s.competencyEvidence,
    urgency: s.reviewUrgency,
    reasons: next.map((r) => r.reasons[0]),
  }
}
export function simulate() {
  return profiles.map(([name, build], i) => {
    const log = new Log()
    const { now, bank = questions } = build(log)
    return {
      no: String(i + 1).padStart(2, '0'),
      name,
      before: measure(before, bank, log.events, now),
      after: measure(after, bank, log.events, now),
    }
  })
}
// Lets each engine choose the questions. The answers follow one fixed rule for both:
// a question is missed on first sight one time in three, and later when the pause since the last
// practice exceeds a per-question limit that doubles with every success.
const activeIds = new Set(questions.map(q => q.topic))
const coreIds = topics.filter(t => t.priority === 1 && activeIds.has(t.id)).map(t => t.id)
export function journey(engine, { days = 180, size = 15, active = () => true } = {}) {
  const log = new Log()
  const memory = new Map()
  const touched = new Set()
  const m = { answered: 0, wrong: 0, sameDayRepeats: 0, adjacent: 0, coreSeen: null, allSeen: null, worstOverdue: 0, dueAtEnd: 0 }
  let view
  for (let d = 0; d < days; d++) {
    const now = start + d * day
    if (!active(d)) continue
    view = engine.overview(topics, questions, log.events, now)
    const queue = engine.plan(view, size)
    queue.forEach((q, i) => {
      const k = memory.get(q.id) || { last: null, limit: 5 + (hash(q.id) % 7) }
      const right = k.last === null ? hash(q.id) % 3 > 0 : d - k.last <= k.limit
      if (k.last !== null && d - k.last < 1) m.sameDayRepeats++
      if (i && queue[i - 1].topic === q.topic) m.adjacent++
      log.answer(q, right ? (q.options ? 'right' : 'self') : 'wrong', now + i * 40000, { run: 'd' + d })
      memory.set(q.id, { right, last: d, limit: right && k.last !== null ? k.limit * 2 : k.limit })
      touched.add(q.topic)
      m.answered++
      if (!right) m.wrong++
    })
    if (m.coreSeen === null && coreIds.every((t) => touched.has(t))) m.coreSeen = d + 1
    if (m.allSeen === null && touched.size === activeIds.size) m.allSeen = d + 1
  }
  const end = start + days * day
  view = engine.overview(topics, questions, log.events, end)
  const rows = view.flatMap((t) => t.rows)
  m.dueAtEnd = rows.filter((r) => r.ready).length
  m.worstOverdue = Math.round(Math.max(0, ...rows.filter((r) => r.ready).map((r) => (end - r.due) / day)))
  m.recallable = [...memory.values()].filter((k) => k.right && days - k.last <= k.limit).length
  m.unseenItems = rows.filter((r) => !r.count).length
  return m
}
export const journeys = [
  ['1 week, 15 a day', { days: 7 }],
  ['1 month, 15 a day', { days: 30 }],
  ['3 months, 7 a day', { days: 90, size: 7 }],
  ['6 months, 15 a day', { days: 180 }],
  ['6 months, 7 a day', { days: 180, size: 7 }],
  ['1 year, weekdays, 7 a day', { days: 365, size: 7, active: (d) => d % 7 < 5 }],
  ['1 year, 90-day break after day 60', { days: 365, size: 15, active: (d) => d < 60 || d >= 150 }],
]
export function ceiling(engine) {
  const log = new Log()
  for (const d of [0, 7]) all(log, start + d * day)
  return measure(engine, questions, log.events, start + 8 * day)
}
export function report() {
  const row = (c) => '| ' + c.join(' | ') + ' |'
  const sims = simulate()
  const [a, b] = [ceiling(before), ceiling(after)]
  const e = b.evidence
  const list = (o) => Object.entries(o).map(([k, v]) => `${k} ${v}`).join(', ')
  return `# Simulation results

Generated by \`node scripts/facharzt-engine-audit.mjs --write\`. Every run uses a fixed clock and fixed answers, so the output is identical each time for the same bank. "Before" is the unmodified engine from commit \`cf8097e\`, kept in \`scripts/facharzt-engine-baseline.mjs\`. Simulated learners test the rules. They say nothing about how real people learn.

## Original finding, reproduced

Every objective question answered correctly without help and every recall question rated as known, on two days a week apart:

| | Before | After |
| --- | --- | --- |
| Topics shown as secure | ${a.solidTopics} of ${a.available} | ${b.solidTopics} of ${b.available} |
| Competencies shown as secure | ${a.solidSkills} of ${a.skillCoverage.split('/')[1]} | ${b.solidSkills} of ${b.skillCoverage.split('/')[1]} |
| What the remaining competencies report | no explanation | ${list(Object.fromEntries(Object.entries(e).filter(([k]) => k !== 'secure'))) || 'None remaining'} |

This measures the ceiling for this bank under ideal answers. See CONTENT_GAPS.md for the current inventory and optional reserve questions.

## Twenty learner profiles

Before and after read the same answers. T = topics, C = competencies.

| | Learner | Secure T before → after | Secure C before → after | T in review before → after | Due questions before → after | C with open gap before → after |
| --- | --- | --- | --- | --- | --- | --- |
${sims.map((s) => row([s.no, s.name, ...['solidTopics', 'solidSkills', 'reviewTopics', 'dueItems', 'gapSkills'].map((k) => `${s.before[k]} → ${s.after[k]}`)])).join('\n')}

"Secure" above is the state the interface shows, which switches to review as soon as something is due. The next table uses the new evidence fields, which a due date does not lower.

| | Available T | Practised T | Unpractised T | Sufficient evidence T / C | Limited evidence T | Weak C (repeated errors) | Competency coverage | Objective questions tried without help |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${sims.map(({ no, after: x }) => row([no, x.available, x.practised, x.unpractised, `${x.sufficientTopics} / ${x.sufficientSkills}`, x.limitedTopics, `${x.weakSkills} (${x.repeatedErrors})`, x.skillCoverage, x.independentCoverage])).join('\n')}

| | Competency evidence levels | Review urgency by question | Next recommendations and first reason |
| --- | --- | --- | --- |
${sims.map(({ no, after: x }) => row([no, list(x.evidence), list(x.urgency), x.next.slice(0, 3).map((n, i) => `${n} (${x.reasons[i]})`).join(', ')])).join('\n')}

## Engine-led study

Here each engine chooses the daily questions. Both learners answer by the same fixed rule, described in the script. Practice modes name the topic, unlike the short exam and mixed diagnostic test, so differential-diagnosis questions count as contextual.

| Plan | Engine | Answered | Missed | All ${coreIds.length} core topics seen by day | All ${activeIds.size} topics seen by day | Same topic twice in a row | Unseen questions at the end | Still recallable at the end | Due at the end | Longest overdue, days |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${journeys
  .flatMap(([name, options]) =>
    [
      ['before', before],
      ['after', after],
    ].map(([label, engine]) => {
      const m = journey(engine, options)
      return row([label === 'before' ? name : '', label, m.answered, m.wrong, m.coreSeen ?? 'not reached', m.allSeen ?? 'not reached', m.adjacent, m.unseenItems, m.recallable, m.dueAtEnd, m.worstOverdue])
    }),
  )
  .join('\n')}
`
}
export function synthetic(items, events, engine = after) {
  const bank = Array.from({ length: items }, (_, i) =>
    engine.prepare({ id: 'q' + i, topic: topics[i % topics.length].id, skill: 's' + (i % 8), level: 1 + (i % 3), ...(i % 2 ? { options: [1, 2, 3], a: 1 } : {}) }),
  )
  const log = Array.from({ length: events }, (_, i) => {
    const q = bank[(i * 7) % items]
    return { id: q.id, rev: q.rev, run: 'r' + i, at: start + i * 600000, result: ['self', 'wrong', 'unsure', q.options ? 'right' : 'self'][i % 4] }
  })
  return { bank, log, now: start + events * 600000 }
}
function bench() {
  const median = (fn) => {
    const t = []
    for (let i = 0; i < 15; i++) {
      const a = performance.now()
      fn()
      t.push(performance.now() - a)
    }
    return t.sort((a, b) => a - b)[7].toFixed(2)
  }
  console.log(`${os.cpus()[0].model}, ${os.cpus().length} threads, Node ${process.version}, ${os.platform()}. Median of 15 runs, ms.`)
  console.log('| Questions | Events | overview before | after | plan(30) before | after | load before | after | 100 new answers before | after |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |')
  for (const [n, e] of [[questions.length, 1000], [500, 10000], [1000, 10000], [5000, 10000], [questions.length, 50000], [5000, 50000]]) {
    const { bank, log, now } = synthetic(n, e)
    const raw = JSON.stringify({ version: 2, events: log })
    const map = new Map(bank.map((q) => [q.id, q]))
    const cells = [n, e]
    for (const engine of [before, after]) for (let i = 0; i < 20; i++) engine.plan(engine.overview(topics, bank, log.slice(0, 500), now), 30) // warm up
    for (const step of ['overview', 'plan', 'parse'])
      for (const engine of [before, after]) {
        const view = engine.overview(topics, bank, log, now)
        cells.push(median({ overview: () => engine.overview(topics, bank, log, now), plan: () => engine.plan(view, 30), parse: () => engine.parse(raw, map) }[step]))
      }
    for (const engine of [before, after]) {
      const db = engine.repository({ getItem: () => raw, setItem() {} }, map)
      let k = 0
      cells.push(median(() => { for (let i = 0; i < 100; i++) db.record(bank[i], 'wrong', 'n' + k++, now) }))
    }
    console.log('| ' + cells.join(' | ') + ' |')
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const gaps = () => gapReport(contentGaps(topics, questions, flagship))
  const flag = process.argv[2]
  if (flag === '--json') console.log(JSON.stringify(simulate(), null, 1))
  else if (flag === '--gaps') console.log(gaps())
  else if (flag === '--bench') bench()
  else if (flag === '--write') {
    const dir = new URL('../docs/facharzt-engine/', import.meta.url)
    fs.writeFileSync(new URL('SIMULATION_RESULTS.md', dir), report())
    fs.writeFileSync(new URL('CONTENT_GAPS.md', dir), gaps())
  } else console.log(report())
}
