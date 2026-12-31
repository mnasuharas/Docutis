/* Integration interface. createApi(content) has no side effects, no DOM and no storage. */
import { failureSession, decisionSession, seededOrder } from "./session.mjs";
export const SCHEMA_VERSION = "1.0.0";
const FIELDS_SAFETY = ["contra", "caution", "interactions", "preg", "lact", "renal", "hepatic", "baseline", "monitoring", "stop"];
const fold = s => s.toLowerCase().replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));

export function createApi(content, { today = new Date().toISOString().slice(0, 10) } = {}) {
  const { sources, medications, conditions, topics, comparisons, failures, decisions } = content;
  const kinds = { medication: medications, condition: conditions, topic: topics, comparison: comparisons, failure: failures, decision: decisions };
  const index = new Map();
  for (const [kind, list] of Object.entries(kinds)) for (const x of list) index.set(x.id, { kind, x });
  const one = (kind, id) => { const e = index.get(id); return e && e.kind === kind ? e.x : null; };
  const refsOf = node => { const out = []; (function walk(n) { if (!n || typeof n !== "object") return; if (Array.isArray(n.refs)) out.push(...n.refs); for (const v of Object.values(n)) if (typeof v === "object") walk(v); })(node); return out; };
  const sourceState = s => s.validUntil && s.validUntil < today ? "expired" : s.validUntil && (new Date(s.validUntil) - new Date(today)) / 864e5 < 60 ? "expiring" : "current";

  const api = {
    schemaVersion: SCHEMA_VERSION,
    list: kind => (kinds[kind] || []).map(x => x.id),
    getMedication: id => clone(one("medication", id)),
    getConditionTherapy: id => {
      const x = one("condition", id); if (!x) return null;
      const options = x.options.map(o => { const m = one("medication", o.med), use = m.uses.find(u => u.condition === id); return { ...o, name: m.inn, cls: m.cls, route: m.route, supply: m.supply, licence: use.status, licenceNote: use.note }; });
      return clone({ ...x, options });
    },
    /* Blind by default: nothing that gives away the solution. Pass { reveal: true } for authoring and review. */
    getTreatmentFailureExercise: (id, { reveal = false } = {}) => {
      const x = one("failure", id); if (!x) return null; if (reveal) return clone(x);
      const { title, complaint, prescribed, timeline, exam, duration, meds, conditions: cond, reviewStatus, verified } = x;
      return clone({ id, title, conditions: cond, meds, complaint, prescribed, timeline, exam, duration, reviewStatus, verified,
        ask: x.ask.map(a => ({ id: a.id, q: a.q })), hypotheses: seededOrder(x.hypotheses, id + "h").map(h => ({ id: h.id, label: h.label })),
        decision: { q: x.decision.q, options: seededOrder(x.decision.options, id + "o").map(o => ({ id: o.id, label: o.label })) } });
    },
    getDecisionExercise: (id, { reveal = false } = {}) => {
      const x = one("decision", id); if (!x) return null; if (reveal) return clone(x);
      return clone({ id, title: x.title, conditions: x.conditions, scene: x.scene, info: x.info.map(i => ({ id: i.id, q: i.q })), reviewStatus: x.reviewStatus, verified: x.verified,
        firstStep: { id: x.steps[0].id, q: x.steps[0].q, options: seededOrder(x.steps[0].options, id + x.steps[0].id).map(o => ({ id: o.id, label: o.label })) } });
    },
    startFailureSession: id => { const x = one("failure", id); return x ? failureSession(x) : null; },
    startDecisionSession: id => { const x = one("decision", id); return x ? decisionSession(x) : null; },
    getTopic: id => clone(one("topic", id)),
    getComparison: id => { const x = one("comparison", id); return x && clone({ ...x, options: seededOrder(x.options, id) }); },
    getRelevantSafetyChecks: id => {
      const e = index.get(id); if (!e) return null;
      const meds = e.kind === "medication" ? [id] : e.kind === "condition" ? e.x.options.map(o => o.med) : e.x.meds || [];
      return [...new Set(meds)].map(m => { const p = one("medication", m); return clone({ medication: m, name: p.inn, checks: Object.fromEntries(FIELDS_SAFETY.filter(k => p[k]).map(k => [k, p[k]])) }); });
    },
    getEvidence: id => {
      if (sources[id]) return [{ ...clone(sources[id]), state: sourceState(sources[id]), locators: Object.keys(sources[id].facts || {}) }];
      const e = index.get(id); if (!e) return null;
      const by = new Map(); for (const r of refsOf(e.x)) { if (!by.has(r.source)) by.set(r.source, new Set()); by.get(r.source).add(r.locator); }
      return [...by].map(([s, loc]) => { const { facts, ...meta } = sources[s]; return { ...clone(meta), state: sourceState(meta), locators: [...loc] }; });
    },
    getReviewStatus: id => { const e = index.get(id); return e ? { id, status: e.x.reviewStatus, verified: e.x.verified, approvedBy: null } : null; },
    getRelated: id => { const e = index.get(id); if (!e) return null; const hit = x => e.kind === "medication" ? (x.meds || []).includes(id) : (x.conditions || []).includes(id); return { failures: failures.filter(hit).map(x => x.id), decisions: decisions.filter(hit).map(x => x.id), comparisons: comparisons.filter(x => (x.meds || []).includes(id)).map(x => x.id) }; },
    search: (query, lang = "de") => {
      const q = fold(query.trim()); if (q.length < 2) return [];
      const out = [], score = t => { const f = fold(t); return f.startsWith(q) ? 0 : f.split(/[\s(+/-]+/).some(w => w.startsWith(q)) ? 1 : f.includes(q) ? 2 : 9; };
      for (const x of conditions) { const s = Math.min(...["de", "tr", "en"].map(l => score(x.name[l]))); if (s < 9) out.push({ kind: "condition", id: x.id, label: x.name[lang], s }); }
      for (const x of medications) { const s = Math.min(...["de", "tr", "en"].map(l => Math.min(score(x.inn[l]), score(x.cls[l]) + 3))); if (s < 9) out.push({ kind: "medication", id: x.id, label: x.inn[lang], s }); }
      for (const x of topics) { const s = Math.min(...["de", "tr", "en"].map(l => score(x.title[l]))); if (s < 9) out.push({ kind: "topic", id: x.id, label: x.title[lang], s: s + 1 }); }
      return out.sort((a, b) => a.s - b.s || a.label.localeCompare(b.label, lang)).map(({ s, ...r }) => r);
    },
    compare: (ids, conditionId) => ids.map(id => one("medication", id)).filter(Boolean).map(m => clone({ id: m.id, name: m.inn, cls: m.cls, route: m.route, supply: m.supply, use: m.uses.find(u => u.condition === conditionId) || null, dose: m.dose, duration: m.duration, response: m.response, contra: m.contra, preg: m.preg, monitoring: m.monitoring, baseline: m.baseline, aeCommon: m.aeCommon })),
  };
  return Object.freeze(api);
}
