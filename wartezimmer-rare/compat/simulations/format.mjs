// Short forms for writing a visit. Every call returns plain data in the shape of shared/contract.mjs.
import { review, version } from '../shared/contract.mjs'

export const t = (de, tr, en) => ({ de, tr, en })
// A clinical statement. refs: 'source: place | source: place', sources as in publications.mjs. Empty only for interpretation and open.
export const st = (basis, refs, de, tr, en) => ({ text: t(de, tr, en), basis,
  refs: refs ? refs.split('|').map(r => { const i = r.indexOf(':'); return [r.slice(0, i).trim(), r.slice(i + 1).trim()] }) : [] })
// History question. more: why (needed for safety and key), after, med, conflicts
export const q = (id, topic, weight, question, answer, kind, text, { conflicts, ...more } = {}) =>
  ({ id, topic, weight, question, answer, note: { kind, text, ...(conflicts ? { conflicts } : {}) }, ...more })
export const med = (id, name, basis, refs, rows) => ({ id, name, basis, refs: st('interpretation', refs, '', '', '').refs, rows: rows.map(([aspect, value, from = null]) => ({ aspect, value, from })) })
// Examination step. findings: [aspect, kind, text]
export const e = (id, weight, label, findings, more = {}) => ({ id, weight, label, findings: findings.map(([aspect, kind, text]) => ({ aspect, kind, text })), ...more })
// Investigation. timing: now, later (known at the review visit), none (cannot be done here)
export const i = (id, timing, label, kind, text, grade, why, more = {}) => ({ id, timing, label, result: { kind, text }, grade, why, ...more })
export const a = (id, grade, label, why, more = {}) => ({ id, grade, label, why, ...more })
// Decision. visit 1 or 2, pick [least, most], ranked only for differential diagnoses
export const d = (id, kind, visit, pick, prompt, options) => ({ id, kind, visit, pick, ranked: kind === 'differential', prompt, options })
export const adj = (when, grade, why) => ({ when, grade, why })
export const scene = (id, when, text, findings = []) => ({ id, ...(when ? { when } : {}), text, findings: findings.map(([kind, text]) => ({ kind, text })) })
export const ddx = (name, note) => ({ name, note })

const freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value) } return value }
export const visit = rest => freeze({ version, kind: 'simulation', status: review, speaker: 'patient', urgent: false, ...rest })
