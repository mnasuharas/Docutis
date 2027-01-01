// Short forms for sim-721 to sim-744. Rows are 'German|Turkish|English'. Everything returned is plain data in the
// shape of shared/contract.mjs, so the engine, the page and the checks see an ordinary version 2 visit.
import { review, version } from '../shared/contract.mjs'

export function w(row) {
  const [de, tr, en, more] = row.split('|')
  if (!de || !tr || !en || more !== undefined || [de, tr, en].some(x => x !== x.trim())) throw Error('Invalid translation row: ' + row)
  return { de, tr, en }
}
const bases = { g: 'guideline', c: 'consensus', n: 'conditional', i: 'interpretation', o: 'open' }
// s('g ad: S. 40 + mom: Abschnitt 4.2', 'text rows'). The letter is the basis, then the sources with their places.
export function s(head, row) {
  const refs = head.slice(2)
  return { text: w(row), basis: bases[head[0]], refs: refs ? refs.split(' + ').map(r => [r.slice(0, r.indexOf(':')), r.slice(r.indexOf(':') + 2)]) : [] }
}
export const asked = (...ids) => ({ asked: ids })
export const not = c => ({ not: c })
export const all = (...xs) => ({ all: xs })
export const any = (...xs) => ({ any: xs })
export const picked = (...ids) => ({ picked: ids })
// Grade a choice by what was known. Each rule is [condition, grade, statement].
const rules = ({ adjust, after, ...rest }) => ({ ...rest, ...(after ? { after: typeof after === 'string' ? asked(after) : after } : {}),
  ...(adjust ? { adjust: adjust.map(([when, grade, why]) => ({ when, grade, why })) } : {}) })

export const q = (id, topic, weight, question, answer, kind, note, { conflicts, ...more } = {}) => ({ id, topic, weight, question: w(question), answer: w(answer),
  note: { kind, text: w(note), ...(conflicts ? { conflicts } : {}) }, ...rules(more) })
export const med = (id, name, rows) => ({ id, name: w(name), basis: 'open', refs: [], rows: rows.map(([aspect, value, from = null]) => ({ aspect, value: w(value), from })) })
export const e = (id, weight, label, findings, more = {}) => ({ id, weight, label: w(label), findings: findings.map(([aspect, kind, text]) => ({ aspect, kind, text: w(text) })), ...rules(more) })
export const i = (id, timing, label, kind, text, grade, why, more = {}) => ({ id, timing, label: w(label), result: { kind, text: w(text) }, grade, why, ...rules(more) })
export const a = (id, grade, label, why, more = {}) => ({ id, grade, label: w(label), why, ...rules(more) })
export const d = (id, kind, visit, prompt, options) => ({ id, kind, visit, pick: [1, 1], ranked: kind === 'differential', prompt: w(prompt), options })
export const scene = (id, when, text, findings = []) => ({ id, ...(when ? { when } : {}), text: w(text), findings: findings.map(([kind, text]) => ({ kind, text: w(text) })) })
export const ddx = (name, note) => ({ name: w(name), note })

const freeze = x => { if (x && typeof x === 'object' && !Object.isFrozen(x)) { Object.values(x).forEach(freeze); Object.freeze(x) } return x }
export const consult = ({ who, visit, opening, followup, report, gaps, meds = [], ...rest }) => freeze({
  version, kind: 'simulation', status: review, speaker: 'patient', urgent: false, meds,
  patient: { who: w(who), visit: w(visit) }, opening: w(opening),
  followup: { ...followup, when: w(followup.when) },
  report: { ...report, objective: w(report.objective), second: w(report.second) },
  gaps: gaps.map(w), ...rest
})
