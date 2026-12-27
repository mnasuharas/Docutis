"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const history = require("../learning-history.js");
const { load } = require("../dermoscopy-engine/audit-cases.js");
const engine = load().DOCUTIS_DERMOSCOPY_ENGINE;
const plain = value => JSON.parse(JSON.stringify(value));
const row = (structureId, confidence = null) => ({ structureId, confidence });
const feedback = extra => ({ confirmedObservations: [], missedDocumented: [], uncertainObservations: [], contradicted: [], unassessable: [], notJudged: [], ...extra });
const attempt = extra => engine.createAttempt({ caseId: "case-a-1", ...extra });

test("each outcome is counted on its own", () => {
  const data = engine.summarisePerformance([attempt({ feedback: feedback({ confirmedObservations: [row("pseudopods")], missedDocumented: [row("peppering")], uncertainObservations: [row("rosettes")], contradicted: [row("red-lacunae")], unassessable: [row("ulceration")], notJudged: [row("irregular-dots")] }) })]);
  assert.deepEqual({ ...data.guided.first.structures }, { recognised: 1, missed: 1, uncertain: 1, incorrect: 1, unassessable: 1, not_judged: 1 });
  assert.equal(data.guided.first.recognitionRate, 0.5);
});

test("undocumented selections never count as errors", () => {
  const data = engine.summarisePerformance([attempt({ feedback: feedback({ notJudged: [row("irregular-dots", "high")] }) })]);
  assert.equal(data.guided.first.structures.incorrect, 0);
  assert.equal(data.guided.first.recognitionRate, null);
  assert.equal(data.highConfidenceErrors.length, 0);
  assert.equal(data.revisionTopics.length, 0);
});

test("high-confidence errors are listed for diagnosis and structures", () => {
  const data = engine.summarisePerformance([
    attempt({ diagnosis: { chosen: "option-1", correct: "option-0" }, confidence: "high", feedback: feedback({ contradicted: [row("red-lacunae", "high"), row("rosettes", "low")] }) }),
    attempt({ caseId: "case-a-2", diagnosis: { chosen: "option-1", correct: "option-0" }, confidence: "low" })
  ]);
  assert.deepEqual(plain(data.highConfidenceErrors).map(item => [item.caseId, item.type]), [["case-a-1", "diagnosis"], ["case-a-1", "structure"]]);
});

test("calibration compares confidence with accuracy", () => {
  const make = (n, confidence, right) => attempt({ caseId: "case-c-" + n, confidence, diagnosis: { chosen: right ? "a" : "b", correct: "a" } });
  const rows = engine.summarisePerformance([make(1, "high", true), make(2, "high", false), make(3, "low", true)]).guided.first.calibration;
  assert.deepEqual(plain(rows).map(item => [item.confidence, item.answered, item.accuracy]), [["low", 1, 1], ["medium", 0, null], ["high", 2, 0.5]]);
});

test("guided and blind, first and repeat attempts never mix", () => {
  const right = { chosen: "a", correct: "a" }, wrong = { chosen: "b", correct: "a" };
  const data = engine.summarisePerformance([attempt({ diagnosis: right }), attempt({ diagnosis: wrong, previousAttempts: 1 }), attempt({ mode: "blind", diagnosis: wrong })]);
  assert.equal(data.guided.first.diagnosis.accuracy, 1);
  assert.equal(data.guided.repeat.diagnosis.accuracy, 0);
  assert.equal(data.blind.first.attempts, 1);
  assert.equal(data.blind.repeat.attempts, 0);
  assert.equal(attempt({}).blindEligible, false);
  assert.equal(attempt({ mode: "blind" }).blindEligible, true);
  assert.equal(attempt({ mode: "blind", hintsUsed: 1 }).blindEligible, false);
  assert.equal(attempt({ mode: "blind", previousAttempts: 2 }).blindEligible, false);
});

test("the history contract keeps guided work out of blind statistics", () => {
  const store = new Map(), storage = { getItem: key => store.has(key) ? store.get(key) : null, setItem: (key, value) => store.set(key, value) };
  const log = history(storage), contract = engine.toHistoryContract(attempt({ diagnosis: { chosen: "a", correct: "a" }, confidence: "medium" }), "t1");
  assert.equal(contract.blindEligible, false);
  const event = log.append({ ...contract, source: "pattern" });
  assert.equal(event.kind, "hint");
  assert.equal(event.blind, false);
  assert.equal(log.status("case-a-1").blind, false, "a later attempt on the same case is no longer blind");
  assert.equal(log.status("case-b-1").blind, true, "other cases stay untouched");
});

test("invalid attempts are refused", () => {
  assert.throws(() => attempt({ caseId: "x" }));
  assert.throws(() => attempt({ mode: "exam" }));
  assert.throws(() => attempt({ confidence: "sure" }));
  assert.throws(() => attempt({ previousAttempts: -1 }));
  assert.throws(() => attempt({ feedback: { ...feedback({}), caseId: "case-other-9" } }));
  assert.throws(() => engine.summarisePerformance([{ caseId: "case-a-1" }]));
  assert.equal(engine.summarisePerformance([]).guided.first.attempts, 0);
});
