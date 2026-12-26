const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname,"..");
const w = {DOCUTIS_LOCALE:{refresh(){}}};
function load(file) {
  vm.runInNewContext(fs.readFileSync(path.join(root,file+".js"),"utf8"),{window:w});
}
for (const file of ["blick-pool","case-index","data","training-locale","case-prose-locale","german-locale","german-case-locale"]) load(file);
const ids=w.BLICK_POOL.flat(2);
const idx=w.DOCUTIS_CASE_INDEX;
for (const chunk of new Set(idx.cases.filter(c=>ids.includes(c.id)).map(c=>c.chunk))) load("case-chunks/"+chunk);
const records=w.DOCUTIS_CASE_DETAILS;
test("Blickdiagnosen has four distinct options per group in each language and linked articles exist",()=>{
  assert.equal(new Set(ids).size,ids.length);
  assert.ok(ids.length>=50);
  for (const id of w.BLICK_ARTICLES) assert.ok(w.DOCUTIS_DATA.diseases.some(d=>d.id===id));
  for (const dict of [null,{...w.DOCUTIS_CASE_PROSE_LOCALE,...w.DOCUTIS_TRAINING_LOCALE},{...w.DOCUTIS_GERMAN_CASE_LOCALE,...w.DOCUTIS_GERMAN_LOCALE}]) {
    const tr = s=>dict?dict[s]:s;
    for (const group of w.BLICK_POOL) {
      assert.equal(group.length,4);
      assert.equal(new Set(group.map(list=>tr(records[list[0]].diagnosisLabel))).size,4);
      for (const list of group) for (const id of list) {
        const c=records[id];
        assert.equal(c.diagnosisLabel,records[list[0]].diagnosisLabel);
        for (const s of [c.diagnosisLabel,c.patientContext.anatomicalSite,c.observations[0].text]) assert.ok(tr(s),id);
        const alternative=c.differentials.find(d=>d.diagnosis!==c.diagnosisLabel);
        assert.ok(tr(alternative.diagnosis)&&tr(alternative.teachingDistinction),id);
      }
    }
  }
});
// Policy: MEDICAL_GOVERNANCE.md, section 4a. One clinician approval is enough; there is no second-clinician step.
const reviewed=new Set(JSON.parse(fs.readFileSync(path.join(root,"review-status.json"),"utf8")).assets
  .filter(a=>a.assetType==="case"&&a.status==="clinician reviewed").map(a=>a.id));
// A patch test counts only when the source links it to the clinical diagnosis. Quote that link from the case's own notes.
const patchRelevance={"case-i20261224-10":"the rash stopped once a relative no longer used the product"};
function eligible(id,truth,isReviewed) {
  if (truth.confirmationMethod==="histopathology") return true;
  if (truth.confirmationMethod==="laboratory_test") return !/patch/i.test(truth.confirmationNotes)||
    Boolean(patchRelevance[id])&&truth.confirmationNotes.includes(patchRelevance[id]);
  return truth.confirmationMethod==="clinical_diagnosis"&&isReviewed;
}
const onHold=new Set(require("../scripts/pages-exclude").hiddenImages());
test("Blickdiagnosen confirmation rule keeps the methods apart",()=>{
  const truth=(confirmationMethod,confirmationNotes="")=>({confirmationMethod,confirmationNotes});
  assert.equal(eligible("x",truth("histopathology"),false),true);
  assert.equal(eligible("x",truth("laboratory_test","Positive culture."),false),true);
  assert.equal(eligible("x",truth("clinical_diagnosis"),false),false,"needs one clinician approval");
  assert.equal(eligible("x",truth("clinical_diagnosis"),true),true);
  assert.equal(eligible("x",truth("laboratory_test","Positive patch test to nickel."),true),false,"no documented relevance");
  for (const method of ["expert_diagnosis","source_dataset_diagnosis","other"]) assert.equal(eligible("x",truth(method),true),false,method);
});
test("Blickdiagnosen only uses documented clinical cases and traceable image pairs",()=>{
  const seen=new Set();
  for (const id of ids) {
    const c=records[id];
    assert.ok(eligible(id,c.diagnosticGroundTruth,reviewed.has(id)),id);
    assert.equal(c.observations[0].modality,"clinical");
    const first=c.images.find(i=>i.type==="clinical");
    assert.ok(first);
    assert.ok(!seen.has(first.src));
    seen.add(first.src);
    for (const i of c.images) {
      // An accepted confirmation method never lifts a licence or privacy hold.
      assert.ok(!onHold.has(i.src),`${id}: ${i.src} is on hold`);
      assert.ok(fs.existsSync(path.join(root,i.src)));
      assert.ok(i.attribution && i.sourceUrl && i.licenseUrl && i.consentBasis);
      assert.ok(["CC BY 4.0","CC BY-SA 4.0","CC0 1.0","Public domain"].includes(i.license));
      assert.equal(i.patientIdentifiable,false);
      assert.equal(i.sourceVerificationStatus,"verified");
      if (i.type==="dermoscopy") {
        const pair=idx.pairProvenance.find(p=>p.caseId===id);
        assert.ok(["same_lesion_confirmed","source_documented_pair"].includes(pair.provenance));
        assert.ok(pair.clinicalImageIds.includes(first.id)&&pair.dermoscopicImageIds.includes(i.id));
      }
    }
  }
});
