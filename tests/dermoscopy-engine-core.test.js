"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { load, ENGINE_FILES } = require("../dermoscopy-engine/audit-cases.js");
const w = load(), engine = w.DOCUTIS_DERMOSCOPY_ENGINE;
const plain = value => JSON.parse(JSON.stringify(value));
const say = (session, answers) => Object.entries(answers).reduce((s, [questionId, value]) => engine.submitObservation(s, { questionId, value }), session);
const code = expected => error => error.name === "DermoscopyEngineError" && error.code === expected;

const BASE = { "image-quality": "adequate", pigment: "melanin", "symmetry-structure": "no", "symmetry-colour": "yes", colours: ["dark_brown", "light_brown"] };

test("the same answers always produce the same questions and the same session", () => {
  const run = () => {
    let s = engine.createSession({ anatomicalSite: "Back" }), q; const asked = [];
    while ((q = engine.getNextQuestion(s))) {
      asked.push(q.id);
      s = engine.submitObservation(s, { questionId: q.id, value: q.type === "multiple" ? [q.options[1].id, q.options[0].id] : q.options[0].id });
    }
    return { asked, s };
  };
  const a = run(), b = run();
  assert.deepEqual(plain(a), plain(b));
  assert.equal(new Set(a.asked).size, a.asked.length, "no question is repeated");
  const forward = say(engine.createSession({}), { "image-quality": "adequate", "site-seen": "no_sign", ...BASE });
  const other = engine.submitObservation(forward, { questionId: "colours", value: ["light_brown", "dark_brown"] });
  assert.deepEqual([...other.answers.colours.values], [...forward.answers.colours.values], "option order does not matter");
});

test("sessions are plain, frozen and never changed in place", () => {
  const first = engine.createSession({ anatomicalSite: "Back" }), before = JSON.stringify(first);
  const second = engine.submitObservation(first, { questionId: "image-quality", value: "adequate" });
  assert.equal(JSON.stringify(first), before);
  assert.ok(Object.isFrozen(second.answers["image-quality"]));
  const restored = plain(second);
  assert.equal(engine.getNextQuestion(restored).id, engine.getNextQuestion(second).id, "a stored session can be resumed");
});

test("a routine path needs three to six screens for every pathway", () => {
  for (const { id } of engine.getAvailablePathways({})) {
    let s = engine.createSession({ requestedPathway: id }), q; const screens = new Set();
    for (let i = 0; (q = engine.getNextQuestion(s)); i += 1) {
      assert.ok(i < 25, id + " does not end");
      screens.add(q.screen.id);
      const value = q.id === "pigment" ? (["nonpigmented", "keratinising"].includes(id) ? "no_pigment" : "melanin") : q.type === "multiple" ? [q.options[0].id] : q.options[0].id;
      s = engine.submitObservation(s, { questionId: q.id, value });
    }
    assert.ok(screens.size >= 3 && screens.size <= 6, id + ": " + screens.size);
    assert.equal(engine.getProgress(s).complete, true);
  }
});

test("detail questions appear only for elements the learner has seen", () => {
  const s = say(engine.createSession({ anatomicalSite: "Back" }), { ...BASE, elements: ["dots"] });
  assert.equal(engine.getNextQuestion(s).id, "dots-kind");
  assert.deepEqual(plain(engine.getScreen(s)).questions.map(q => q.id), ["dots-kind"]);
  const none = say(engine.createSession({ anatomicalSite: "Back" }), { ...BASE, elements: ["none"] });
  assert.equal(engine.getNextQuestion(none).screen.id, "synthesis");
});

test("deep questions are optional", () => {
  const ids = depth => { const s = engine.createSession({ depth, anatomicalSite: "Back" }); return plain(engine.getScreen(s)).questions.map(q => q.id); };
  assert.ok(!ids("routine").includes("artefacts"));
  assert.ok(ids("deep").includes("artefacts"));
});

test("all answer states are accepted and kept apart", () => {
  for (const state of ["unsure", "not_assessable", "not_applicable"]) {
    const s = say(engine.createSession({ anatomicalSite: "Back" }), { "image-quality": state });
    assert.equal(s.answers["image-quality"].status, state);
    assert.deepEqual([...s.answers["image-quality"].values], []);
    assert.equal(engine.getNextQuestion(s).id, "pigment", state + " does not block the path");
  }
});

test("an unusable image stops the assessment", () => {
  const s = say(engine.createSession({ anatomicalSite: "Back" }), { "image-quality": "inadequate" });
  assert.equal(engine.getNextQuestion(s), null);
  const p = engine.getProgress(s);
  assert.equal(p.stopped, "image_inadequate");
  assert.equal(p.complete, true);
});

test("going back keeps the old answer for review, and a change removes what depended on it", () => {
  let s = say(engine.createSession({ anatomicalSite: "Back" }), { ...BASE, elements: ["lines", "vessels"], "lines-kind": ["atypical-pigment-network"], "edge-kind": ["none"], "vessels-general": ["dotted-vessels"] });
  s = engine.goBack(s);
  assert.equal(engine.getNextQuestion(s).id, "vessels-general");
  assert.deepEqual([...engine.getNextQuestion(s).previousAnswer.values], ["dotted-vessels"]);
  s = engine.goTo(s, "elements");
  s = engine.submitObservation(s, { questionId: "elements", value: ["vessels"] });
  assert.deepEqual([...s.lastRemoved].sort(), ["edge-kind", "lines-kind"]);
  assert.ok(s.answers["vessels-general"], "unaffected answers stay");
  assert.equal(s.answers.elements.revisions, 1);
  assert.deepEqual([...s.answers.elements.firstValues], ["lines", "vessels"], "the first attempt stays readable");
});

test("changing the colour group switches the pathway and clears its answers", () => {
  let s = say(engine.createSession({ anatomicalSite: "Back" }), { ...BASE, elements: ["clods"], "clods-kind": ["regular-globules"] });
  s = engine.submitObservation(s, { questionId: "pigment", value: "no_pigment" });
  assert.equal(engine.getProgress(s).pathway, "nonpigmented");
  assert.deepEqual(Object.keys(s.answers).sort(), ["image-quality", "pigment"]);
  s = engine.submitObservation(s, { questionId: "keratin-visible", value: "yes" });
  assert.equal(engine.getProgress(s).pathway, "keratinising");
  s = engine.submitObservation(s, { questionId: "pigment", value: "red_purple" });
  assert.equal(engine.getProgress(s).pathway, "vascular");
  assert.equal(s.answers["keratin-visible"], undefined);
});

test("reset clears answers and keeps the context", () => {
  const s = engine.resetSession(say(engine.createSession({ caseId: "case-x-1", anatomicalSite: "Palm" }), { "image-quality": "adequate" }));
  assert.deepEqual(plain(s.answers), {});
  assert.equal(s.context.siteCode, "acral");
  assert.equal(s.context.caseId, "case-x-1");
});

test("going back at the start changes nothing", () => {
  const s = engine.createSession({});
  assert.equal(engine.goBack(s), s);
});

test("invalid input fails with a named error", () => {
  const s = engine.createSession({ anatomicalSite: "Back" });
  assert.throws(() => engine.getNextQuestion({}), code("INVALID_SESSION"));
  assert.throws(() => engine.submitObservation(s, { questionId: "nope", value: "yes" }), code("UNKNOWN_QUESTION"));
  assert.throws(() => engine.submitObservation(s, { questionId: "acral-lines", value: "no_order" }), code("QUESTION_NOT_ACTIVE"));
  assert.throws(() => engine.submitObservation(s, { questionId: "image-quality", value: "great" }), code("INVALID_ANSWER"));
  assert.throws(() => engine.submitObservation(s, { questionId: "image-quality" }), code("INVALID_ANSWER"));
  assert.throws(() => engine.submitObservation(s, { questionId: "image-quality", value: ["adequate", "limited"] }), code("INVALID_ANSWER"));
  assert.throws(() => engine.submitObservation(s, { questionId: "image-quality", value: "adequate", confidence: "99%" }), code("INVALID_ANSWER"));
  const open = say(s, BASE);
  assert.throws(() => engine.submitObservation(open, { questionId: "elements", value: ["none", "dots"] }), code("INVALID_ANSWER"));
  assert.throws(() => engine.createSession({ requestedPathway: "magic" }), code("UNKNOWN_PATHWAY"));
  assert.throws(() => engine.createSession({ modalities: ["clinical"] }), code("NO_DERMOSCOPY"));
});

test("engine files use no network, storage, clock, randomness or DOM", () => {
  const banned = /\bfetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|indexedDB|Date\.now|new Date|Math\.random|\bdocument\.|require\(/;
  for (const file of ENGINE_FILES) assert.doesNotMatch(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), banned, file);
});

test("the engine offers no probability, score or diagnosis for a learner's answers", () => {
  const s = say(engine.createSession({ anatomicalSite: "Back" }), { ...BASE, elements: ["none"], distribution: "even", "description-confidence": "low" });
  const text = JSON.stringify([s, engine.getProgress(s), engine.getEducationalFeedback(s)]);
  assert.doesNotMatch(text, /probability|risk score|malignan|"diagnosis":"[^"]/i);
  assert.equal(engine.purpose, "education_only");
});

test("the demonstration page loads the documented files in order", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "dermoscopy-engine", "demo.html"), "utf8");
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(src => !src.startsWith("../"));
  assert.deepEqual(scripts, ENGINE_FILES.map(file => file.replace("dermoscopy-engine/", "")));
  assert.match(html, /noindex/);
});
