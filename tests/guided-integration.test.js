"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const {load} = require("../dermoscopy-engine/audit-cases");
const flow = require("../guided-workflow");
const w = load(["guided-patterns.js","guided-data.js"]);
const engine = w.DOCUTIS_DERMOSCOPY_ENGINE;

test("revising ridge to furrow to unsure removes previous positives", () => {
  const step = flow.getSteps("acral","yes").steps.find(s => s.mapsTo?.map?.ridge);
  const signs = {};
  for (const answer of ["ridge","furrow","unsure"]) {
    flow.syncStepToSigns(step,answer,signs);
    assert.deepEqual(Object.keys(signs).filter(id => signs[id] === 0),
      answer === "unsure" ? [] : ["parallel-"+answer+"-pattern"]);
  }
});

test("hidden findings cannot change the recognition queue", () => {
  for (const site of ["general","nail","acral","facial"]) {
    assert.deepEqual(flow.stage2Candidates(site,"yes",[{id:"hidden-finding"}]),flow.stage2Candidates(site,"yes"));
  }
});

test("quarantine of a companion excludes the entire exercise, including related cases", () => {
  for (const id of ["case-g25-06","case-g30-01"]) {
    const record = w.DOCUTIS_CASE_DETAILS[id];
    assert.equal(w.DOCUTIS_QUARANTINE.playable(record.images),false);
    assert.equal(engine.getEligibleCases([record]).length,0);
    assert.equal(engine.findRelatedCases(["facial-pseudonetwork"],[record]).length,0);
    assert.ok(Object.values(engine.classifyCases([record])[0].eligible).every(v=>!v));
  }
});

test("approval alone or partial provenance cannot enable a spatial task", () => {
  const record = structuredClone(w.DOCUTIS_CASE_DETAILS["case-g27-04"]);
  const image = record.images.find(i=>i.type==="dermoscopy");
  const mark = {reviewStatus:"clinician reviewed",decision:"approved"};
  image.annotations=[mark];
  assert.equal(engine.classifyCases([record])[0].eligible.spatialExercise,false);
  image.sourceFingerprint = "sha256:"+"a".repeat(64);
  Object.assign(mark,{imageId:image.id,source:image.src,sourceFingerprint:image.sourceFingerprint,
    reviewId:"fixture",coordinateSpace:"natural-pixels",patternId:"parallel-furrow-pattern"});
  record.patterns.forEach(p=>{p.imageId=image.id;});
  assert.equal(engine.classifyCases([record])[0].eligible.spatialExercise,false);
});
