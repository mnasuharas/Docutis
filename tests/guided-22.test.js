"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const {load} = require("../dermoscopy-engine/audit-cases");
const {questionStage, ageLabel} = require("../guided-workflow");
const w = load(), engine = w.DOCUTIS_DERMOSCOPY_ENGINE;

test("age uses only a documented year value, never free-text history", () => {
  const age = w.DOCUTIS_CASE_DETAILS["case-g26-06"].patientContext.ageBand;
  assert.deepEqual(["tr","de","en"].map(lang => ageLabel(age, lang)), ["3 yaş","3 Jahre","Age 3"]);
  for (const missing of [null, undefined, "unknown", "history for 3 years"]) assert.equal(ageLabel(missing, "en"), "");
});

for (const language of ["tr","de","en"]) test("card progress and teaching disclosure in " + language, () => {
  let followUps = 0;
  for (const {caseId} of w.DOCUTIS_DERMO_PILOT.cases) {
    const record = w.DOCUTIS_CASE_DETAILS[caseId];
    let session = engine.createSession({caseId, anatomicalSite:record.patientContext.anatomicalSite, presentation:"cards"});
    let stage = 0;
    for (let q; (q = engine.getNextQuestion(session, language));) {
      assert.ok(questionStage(q) >= stage, caseId + " " + q.id);
      stage = questionStage(q);
      if (q.id === "nail-regularity") { assert.equal(stage, 1); followUps++; }
      const first = q.options[0].id;
      const value = q.structureId ? "yes" : q.type === "multiple" ? [first] : first;
      session = engine.submitObservation(session, {questionId:q.id, value});
    }
    assert.equal(questionStage(engine.getNextQuestion(session, language)), 2);
    const evidence = engine.getCaseEvidence(record);
    const rows = data => {
      const f = engine.getEducationalFeedback(session, data, {language});
      return [...f.confirmedObservations, ...f.contradicted, ...f.notJudged];
    };
    assert.ok(rows(evidence).every(r => !r.teaching));
    const revealed = rows(engine.revealCase(evidence, record));
    assert.ok(revealed.length && revealed.every(r => r.teaching?.clue && r.teaching.commonMistake));
  }
  assert.equal(followUps, 4);
});
