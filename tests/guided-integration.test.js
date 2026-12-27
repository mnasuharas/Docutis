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

test("pilot routes and translated structure prompts do not depend on the answer key", () => {
  const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
  const context = vm.createContext(w);
  for (const file of ["visual-library/visual-library.js","guided-workflow.js"]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname,"..",file),"utf8"),context);
  }
  const adapter = w.DOCUTIS_GUIDED_WORKFLOW;
  assert.equal(adapter.evaluateStructures,undefined);
  assert.equal(new Set(adapter.ids).size,adapter.ids.length);
  const images = new Set();
  for (const id of adapter.ids) {
    for (const art of adapter.paired(id)||[]) {
      images.add(art.id);
      assert.equal(art.type,"schematic");
      assert.ok(fs.existsSync(path.join(__dirname,"../visual-library",art.thumbnail)));
    }
  }
  assert.equal(images.size,16);
  assert.equal(adapter.paired("irregular-dots-globules"),null);
  assert.equal(w.DOCUTIS_GUIDED_DATA.ids.length,10);
  for (const caseId of w.DOCUTIS_GUIDED_DATA.ids) {
    const record = w.DOCUTIS_CASE_DETAILS[caseId];
    const anatomicalSite = record.patientContext.anatomicalSite;
    const create = extra => engine.createSession({presentation:"cards",anatomicalSite,...extra});
    const clean = engine.getQuestions(create({})).map(q=>q.id);
    for (const language of ["tr","de","en"]) {
      let s = create({caseId,language,diagnosisLabel:record.diagnosisLabel,patterns:record.patterns});
      assert.deepEqual(engine.getQuestions(s).map(q=>q.id),clean);
      let q, n=0;
      while ((q=engine.getNextQuestion(s))) {
        assert.ok(++n<20);
        assert.equal(q.language,language);
        if (q.structureId) {
          assert.ok(adapter.ids.includes(q.structureId),q.structureId);
          const tips=engine.getRecognitionTips(q.structureId,language);
          assert.doesNotMatch(tips.name+tips.definition+tips.recognition,/melanom|carcinom|karzinom|nev[uü]s|nävus|lentigo maligna|hematom|onychomykos|onikomikoz/i);
        }
        s=engine.submitObservation(s,{questionId:q.id,value:q.id==="image-quality"?"adequate":q.id==="pigment"?"melanin":"unsure"});
      }
      const evidence=engine.getCaseEvidence(record);
      const result=engine.getEducationalFeedback(s,engine.revealCase(evidence,record));
      assert.equal(result.missedDocumented.length,0);
      assert.ok(result.uncertainObservations.length,caseId);
      assert.equal(engine.getNextQuestion(engine.goBack(s)).previousAnswer.status,"unsure");
    }
  }
});

test("card revisions and pathway changes discard stale observations without inferring absence", () => {
  const caseId="case-g25-01";
  const record=w.DOCUTIS_CASE_DETAILS[caseId];
  let s=engine.createSession({caseId,anatomicalSite:"Right thigh",presentation:"cards"});
  const answer=(questionId,value)=>{s=engine.submitObservation(s,{questionId,value});};
  const feedback=()=>engine.getEducationalFeedback(s,engine.getCaseEvidence(record));
  answer("pigment","melanin");
  answer("recognise-atypical-pigment-network","yes");
  assert.equal(feedback().confirmedObservations.length,1);
  answer("recognise-atypical-pigment-network","unsure");
  assert.equal(feedback().confirmedObservations.length,0);
  answer("recognise-pseudopods","yes");
  assert.equal(feedback().notJudged[0].structureId,"pseudopods");
  assert.equal(feedback().contradicted.length,0);
  answer("pigment","red_purple");
  assert.equal(s.answers["recognise-pseudopods"],undefined);
  assert.equal(feedback().notAsked.length,1);
  assert.equal(feedback().missedDocumented.length,0);
  answer("image-quality","inadequate");
  assert.equal(engine.getProgress(s).stopped,"image_inadequate");
  assert.equal(engine.getNextQuestion(s),null);
});
