import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../api.mjs";
import { content } from "../content/index.mjs";
import { createApi } from "../engine/api.mjs";
const has = (o, k) => JSON.stringify(o).includes(`"${k}":`);

test("interface returns null for unknown ids and copies for known ones", () => {
  for (const f of [api.getMedication, api.getConditionTherapy, api.getTreatmentFailureExercise, api.getRelevantSafetyChecks, api.getEvidence, api.getReviewStatus]) assert.equal(f("no-such-id") ?? null, null);
  const m = api.getMedication("permethrin"); m.inn.de = "x"; assert.notEqual(api.getMedication("permethrin").inn.de, "x");
});
test("failure and decision exercises are blind by default", () => {
  for (const id of api.list("failure")) { const x = api.getTreatmentFailureExercise(id); for (const k of ["cause", "fit", "verdict", "why", "counterfactual", "lesson", "leak", "process", "theme", "key", "a"]) assert.ok(!has(x, k), `${id} ${k}`); }
  for (const id of api.list("decision")) { const x = api.getDecisionExercise(id); for (const k of ["verdict", "why", "lesson", "critical", "a", "next", "themes"]) assert.ok(!has(x, k), `${id} ${k}`); }
  assert.ok(api.getTreatmentFailureExercise("tf-01", { reveal: true }).cause);
});
test("the best answer is not always in the same place", () => {
  const pos = new Set(api.list("failure").map(id => api.getTreatmentFailureExercise(id).decision.options.findIndex(o => o.id === "a"))); assert.ok(pos.size >= 3);
});
test("safety checks list only medications of the item and carry sources", () => {
  const s = api.getRelevantSafetyChecks("herpes-zoster"); assert.deepEqual(s.map(x => x.medication), ["valaciclovir", "aciclovir-oral", "brivudine"]);
  assert.ok(s[2].checks.contra.refs.length); assert.equal(api.getRelevantSafetyChecks("tf-10").length, 2);
});
test("evidence reports expiry relative to today", () => {
  assert.equal(api.getEvidence("ll-zoster")[0].state, "expired");
  assert.equal(createApi(content, { today: "2026-12-31" }).getEvidence("ll-rosazea")[0].state, "expiring");
  assert.equal(createApi(content, { today: "2027-01-01" }).getEvidence("ll-rosazea")[0].state, "expired");
});
test("review status never names an approver", () => { for (const k of ["medication", "condition", "topic", "comparison", "failure", "decision"]) for (const id of api.list(k)) { const r = api.getReviewStatus(id); assert.equal(r.status, "clinician review required"); assert.equal(r.approvedBy, null); } });
test("search works across languages, accents and case", () => {
  assert.equal(api.search("uyuz", "de")[0].id, "scabies"); assert.equal(api.search("SKABIES", "tr")[0].id, "scabies"); assert.ok(api.search("isotret").some(x => x.id === "isotretinoin")); assert.deepEqual(api.search("x"), []); assert.deepEqual(api.search("qqqq"), []);
});
test("failure session enforces the order ask, commit, decide", () => {
  const s = api.startFailureSession("tf-01"); assert.throws(() => s.commit("a", "process")); assert.throws(() => s.decide("a")); s.ask("contacts");
  const r = s.commit("b", "drug"); assert.equal(r.fit, "possible"); assert.equal(r.processRight, false); assert.equal(r.missed[0].id, "use"); assert.throws(() => s.ask("use"));
  assert.equal(s.decide("a").verdict, "preferred"); assert.throws(() => s.decide("b"));
});
test("decision session blocks until critical information is requested", () => {
  for (const id of api.list("decision")) {
    const full = api.getDecisionExercise(id, { reveal: true }), s = api.startDecisionSession(id); const first = s.current().options[0].id;
    assert.equal(s.choose(first).blocked, true); full.info.filter(i => i.critical).forEach(i => s.ask(i.id)); assert.equal(s.missingCritical(), 0);
  }
});
test("every path through every decision exercise ends with a lesson", () => {
  let paths = 0;
  for (const id of api.list("decision")) {
    const full = api.getDecisionExercise(id, { reveal: true });
    (function walk(trail) {
      const s = api.startDecisionSession(id); full.info.forEach(i => s.ask(i.id)); let last; for (const o of trail) last = s.choose(o);
      if (last?.end) { assert.ok(last.lesson); paths++; return; }
      for (const o of s.current().options) { const probe = full.steps.find(k => k.id === s.current().id).options.find(k => k.id === o.id); if (probe.next) walk([...trail, o.id]); }
    })([]);
  }
  assert.ok(paths >= 32, String(paths));
});
