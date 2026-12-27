"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, audit } = require("../dermoscopy-engine/audit-cases.js");
const w = load(["guided-data.js"]), engine = w.DOCUTIS_DERMOSCOPY_ENGINE, PILOT = w.DOCUTIS_DERMO_PILOT, Q = w.DOCUTIS_DERMO_QUESTIONS;
const records = w.DOCUTIS_CASE_DETAILS, ids = [...w.DOCUTIS_GUIDED_DATA.ids];
const plain = value => JSON.parse(JSON.stringify(value));

function session(id, choose, language) {
  const record = records[id], started = engine.createSession({ caseId: id, anatomicalSite: record.patientContext.anatomicalSite, modalities: record.images.map(i => i.type), depth: "deep", language });
  let s = started, q; const asked = [];
  while ((q = engine.getNextQuestion(s))) { assert.ok(asked.length < 30); asked.push(q.id); s = engine.submitObservation(s, { questionId: q.id, value: choose(q), confidence: "high" }); }
  return { s, asked };
}
// Answers as the record documents them. This checks the machinery; it is not a clinical answer key.
function asDocumented(id) {
  const evidence = engine.getCaseEvidence(records[id], w.DOCUTIS_PATTERNS);
  const present = new Set(evidence.findings.filter(row => row.status === "present").map(row => row.structureId));
  const wanted = q => q.options.filter(o => present.has(o.structureId)).map(o => o.id);
  return q => {
    if (q.id === "image-quality") return "adequate";
    if (q.id === "pigment") return "melanin";
    if (q.id === "elements") {
      const gates = Q.questions.filter(row => row.when.some(rule => rule.question === "elements") && row.options.some(o => present.has(o.structureId))).flatMap(row => row.when[0].in[0]);
      return gates.length ? [...new Set(gates)] : ["none"];
    }
    if (q.structureId) return present.has(q.structureId) ? "yes" : "no";
    if (wanted(q).length) return q.type === "multiple" ? wanted(q) : wanted(q)[0];
    if (q.type === "multiple") return [(q.options.find(o => o.exclusive) || q.options[0]).id];
    return (q.options.find(o => !o.structureId) || { id: "unsure" }).id;
  };
}

test("the map covers exactly the ten pilot cases of guided-data.js", () => {
  assert.equal(ids.length, 10);
  assert.deepEqual([...PILOT.ids].sort(), [...ids].sort());
});

test("the map references existing records and copies no clinical text", () => {
  const text = JSON.stringify(PILOT.cases);
  for (const row of PILOT.cases) {
    const record = records[row.caseId];
    for (const id of row.teachingPointIds) assert.ok(record.teachingPoints.some(point => point.id === id), id);
    for (const id of row.mainQuestions) assert.ok(Q.get(id), id);
    for (const [a, b] of row.comparisons) assert.ok(engine.getComparison(a, b, "en"), a + " " + b);
    for (const item of [...record.observations, ...record.teachingPoints, ...record.interpretations]) assert.ok(!text.includes(item.text), row.caseId);
    assert.ok(!text.toLowerCase().includes(record.diagnosisLabel.toLowerCase()), row.caseId + " names its diagnosis");
    assert.ok(row.clinicianReview.includes("findings"));
  }
});

test("stated gaps match the records", () => {
  for (const row of PILOT.cases) {
    const record = records[row.caseId], image = record.images.find(i => i.type === "dermoscopy");
    assert.equal(row.missingEvidence.includes("histology"), record.diagnosticGroundTruth.confirmationMethod !== "histopathology", row.caseId);
    assert.equal(row.missingEvidence.includes("clinical_photo"), !record.images.some(i => i.type === "clinical"), row.caseId);
    assert.equal(row.missingEvidence.includes("spatial"), !(image.annotations || []).length, row.caseId);
    const probable = engine.getCaseEvidence(record, w.DOCUTIS_PATTERNS).findings.some(f => f.status === "probable");
    assert.equal(row.clinicianReview.includes("probable"), probable, row.caseId);
  }
});

test("all ten cases run on the expected pathway and ask their main questions", () => {
  for (const row of PILOT.cases) {
    const { s, asked } = session(row.caseId, asDocumented(row.caseId)), progress = engine.getProgress(s);
    assert.equal(progress.pathway, row.pathway, row.caseId);
    assert.equal(progress.complete, true);
    for (const id of row.mainQuestions) assert.ok(asked.includes(id), row.caseId + " does not ask " + id);
  }
});

test("documented structures can be recognised in every pilot case", () => {
  for (const id of ids) {
    const evidence = engine.getCaseEvidence(records[id], w.DOCUTIS_PATTERNS), f = engine.getEducationalFeedback(session(id, asDocumented(id)).s, evidence);
    const present = evidence.findings.filter(row => row.status === "present").map(row => row.structureId);
    assert.ok(present.length > 0, id);
    assert.deepEqual(plain(f.confirmedObservations).map(row => row.structureId).sort(), plain(present).sort(), id);
    assert.equal(f.missedDocumented.length + f.contradicted.length + f.notAsked.length, 0, id);
    assert.ok(f.confirmedObservations.every(row => row.evidenceLevel === "case_documented" && row.clinicianReviewed === false), id);
  }
});

test("selecting nothing reports documented structures as missed and nothing else as wrong", () => {
  const nothing = q => q.id === "image-quality" ? "adequate" : q.id === "pigment" ? "melanin" : q.structureId ? "no" : q.type === "multiple" ? [(q.options.find(o => o.exclusive) || q.options[0]).id] : (q.options.find(o => !o.structureId) || q.options[0]).id;
  for (const id of ids) {
    const evidence = engine.getCaseEvidence(records[id], w.DOCUTIS_PATTERNS), f = engine.getEducationalFeedback(session(id, nothing).s, evidence);
    assert.deepEqual(plain(f.missedDocumented).map(row => row.structureId).sort(), plain(evidence.findings).filter(row => row.status === "present").map(row => row.structureId).sort(), id);
    assert.equal(f.contradicted.length, 0, id);
    assert.ok(f.distinctions.length > 0 || f.missedDocumented.every(row => row.distinguishingFeature), id);
  }
});

test("explicit negative evidence is used in the case that records it", () => {
  const evidence = engine.getCaseEvidence(records["case-g27-06"], w.DOCUTIS_PATTERNS);
  let s = engine.createSession({ caseId: "case-g27-06", anatomicalSite: records["case-g27-06"].patientContext.anatomicalSite });
  for (const [questionId, value] of [["image-quality", "adequate"], ["nail-lines", "yes"], ["nail-blood", "yes"], ["nail-regularity", "regular-nail-lines"]]) s = engine.submitObservation(s, { questionId, value, confidence: "high" });
  const f = engine.getEducationalFeedback(s, evidence);
  assert.deepEqual(plain(f.contradicted).map(row => row.structureId).sort(), ["longitudinal-nail-plate-lines", "regular-nail-lines"]);
  assert.deepEqual(plain(f.confirmedObservations).map(row => row.structureId), ["hemorrhagic-structureless-area"]);
});

test("no diagnosis leaks before the reveal in any language", () => {
  for (const id of ids) for (const language of ["en", "tr", "de"]) {
    const record = records[id], { s } = session(id, asDocumented(id), language);
    const evidence = engine.getCaseEvidence(record, w.DOCUTIS_PATTERNS);
    const text = JSON.stringify([s, engine.getScreen(engine.resetSession(s), language), engine.getEducationalFeedback(s, evidence), evidence]);
    assert.ok(!text.includes(record.diagnosisLabel) && !text.includes(record.diseaseId) && !text.includes(record.title), id);
    const after = engine.getEducationalFeedback(s, engine.revealCase(evidence, record));
    assert.equal(after.differential.diagnosis, record.diagnosisLabel);
    assert.equal(after.differential.options.length, record.differentials.length);
    assert.equal(after.differential.options.filter(row => row.isRecordedDiagnosis).length, 1, id);
  }
});

test("source review status is passed on and records stay untouched", () => {
  const before = JSON.stringify(records);
  for (const id of ids) {
    const evidence = engine.getCaseEvidence(records[id], w.DOCUTIS_PATTERNS);
    assert.equal(evidence.caseReviewStatus, records[id].reviewStatus);
    assert.equal(evidence.clinicianReviewed, false);
    engine.revealCase(evidence, records[id]);
    assert.ok(engine.getEducationalFeedback(engine.createSession({ caseId: id }), evidence).limits.some(row => row.code === "not_reviewed"));
  }
  engine.classifyCases(records, { library: w.DOCUTIS_PATTERNS });
  assert.equal(JSON.stringify(records), before);
});

test("no pilot case offers a spatial exercise", () => {
  for (const row of audit(w).rows.filter(item => ids.includes(item.caseId))) {
    assert.equal(row.eligible.spatialExercise, false);
    assert.equal(row.eligible.guidedAssessment, true);
  }
});

test("related cases share a documented structure and exclude the case itself", () => {
  const rows = engine.findRelatedCases(["atypical-pigment-network"], records, { library: w.DOCUTIS_PATTERNS, excludeCaseId: "case-g25-01" });
  assert.ok(rows.length > 0 && rows.length <= 5);
  assert.ok(rows.every(row => row.caseId !== "case-g25-01" && row.sharedStructures.includes("atypical-pigment-network")));
  assert.deepEqual(plain(rows), plain(engine.findRelatedCases(["atypical-pigment-network"], records, { library: w.DOCUTIS_PATTERNS, excludeCaseId: "case-g25-01" })));
});
