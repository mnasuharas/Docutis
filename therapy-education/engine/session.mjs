/* Exercise logic, free of rendering. Sessions are plain state machines: a step taken out of order throws. */
export function seededOrder(list, seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; const j = h % (i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
const find = (list, id, what) => { const x = list.find(k => k.id === id); if (!x) throw new Error(`unknown ${what} ${id}`); return x; };
export const ACCEPTABLE = ["preferred", "defensible"];

export function failureSession(x) {
  const st = { stage: "gather", asked: [], hypothesis: null, process: null, decision: null };
  const need = s => { if (st.stage !== s) throw new Error(`not possible at stage ${st.stage}`); };
  return {
    get state() { return { ...st, asked: [...st.asked] }; },
    hypotheses: seededOrder(x.hypotheses, x.id + "h").map(({ id, label }) => ({ id, label })),
    options: seededOrder(x.decision.options, x.id + "o").map(({ id, label }) => ({ id, label })),
    ask(id) { need("gather"); const a = find(x.ask, id, "question"); if (!st.asked.includes(id)) st.asked.push(id); return a.a; },
    canCommit() { return st.stage === "gather" && st.asked.length > 0; },
    commit(hypothesis, process) {
      need("gather");
      if (!st.asked.length) throw new Error("ask at least one question first");
      find(x.hypotheses, hypothesis, "explanation");
      if (!["drug", "process"].includes(process)) throw new Error("process or drug");
      Object.assign(st, { hypothesis, process, stage: "decide" });
      return { fit: find(x.hypotheses, hypothesis, "explanation").fit, processRight: process === x.process, missed: x.ask.filter(a => a.key && !st.asked.includes(a.id)), cause: x.cause, hypotheses: x.hypotheses };
    },
    decide(id) { need("decide"); const o = find(x.decision.options, id, "option"); Object.assign(st, { decision: id, stage: "done" }); return { verdict: o.verdict, options: x.decision.options, counterfactual: x.counterfactual, lesson: x.lesson }; },
  };
}
export function decisionSession(x) {
  const steps = new Map(x.steps.map(s => [s.id, s]));
  const st = { stage: "gather", asked: [], step: x.steps[0].id, tried: [], path: [] };
  const order = s => seededOrder(s.options, x.id + s.id);
  return {
    get state() { return { ...st, asked: [...st.asked], tried: [...st.tried], path: st.path.map(p => ({ ...p })) }; },
    current() { const s = steps.get(st.step); return s && { id: s.id, q: s.q, options: order(s).map(({ id, label }) => ({ id, label })) }; },
    ask(id) { const a = find(x.info, id, "information"); if (!st.asked.includes(id)) st.asked.push(id); return a.a; },
    missingCritical() { return x.info.filter(i => i.critical && !st.asked.includes(i.id)).length; },
    choose(id) {
      if (st.stage === "done") throw new Error("exercise is finished");
      const missing = this.missingCritical();
      if (missing) return { blocked: true, missing };
      const s = steps.get(st.step), o = find(s.options, id, "option");
      if (!st.tried.includes(id)) st.tried.push(id);
      st.stage = "deciding"; st.path.push({ step: s.id, option: id, verdict: o.verdict });
      if (!o.next) return { verdict: o.verdict, why: o.why, retry: true };
      const result = { verdict: o.verdict, why: o.why, retry: false, options: s.options, end: o.next === "end" };
      if (result.end) { st.stage = "done"; result.lesson = x.lesson; } else { st.step = o.next; st.tried = []; }
      return result;
    },
  };
}
