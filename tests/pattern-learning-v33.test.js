"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const build=require("../scripts/pattern-learning-v33/build");
const data=build();
test("v33 covers registered dermoscopic sources without upgrading case descriptions",()=>{
  assert.equal(data.coverage.length,27);
  assert.equal(new Set(data.rows.map(r=>r.assetId)).size,data.rows.length);
  for (const r of data.rows) {
    assert.ok(r.caseId && r.imageId && r.diagnosis && r.verification);
    if (r.eligible) assert.ok(r.permittedUses.includes("free-academy") && r.source && r.credit);
    assert.equal(data.queue.some(q=>q.assetId===r.assetId),r.eligible);
    for (const e of r.evidence) {
      assert.ok(e.ref && e.source && e.text && ["A","B"].includes(e.level));
      if (["not_visible","uncertain"].includes(e.certainty)) assert.deepEqual(e.patterns,[]);
    }
  }
  assert.ok(data.coverage.every(p=>!p.verified.length));
  assert.ok(!data.coverage.find(p=>p.pattern==="typical-network").eligible.length);
});
const {independent}=require("../scripts/pattern-learning-v33/proposals");
const {select,modes}=require("../pattern-learning-v33/select");
test("v33 source independence and review-only trilingual contrasts",()=>{
  assert.equal(data.contrasts.length,36);
  assert.equal(data.transferReview.length,12);
  const keys=new Set();
  for (const p of [...data.contrasts,...data.transferReview]) {
    const rows=(p.images||p.steps).map(i=>data.rows.find(r=>r.assetId===i.assetId));
    assert.ok(independent(rows));
    assert.equal(p.review,"pending");
    if (p.images) {
      keys.add(rows.map(r=>r.lesion).sort().join("/"));
      for (const l of ["en","tr","de"]) assert.ok(Object.values(p.copy[l]).every(Boolean));
    }
  }
  assert.equal(keys.size,36);
  const [a,b]=data.rows;
  for (const key of ["lesion","revision","source"]) assert.ok(!independent([a,{...b,[key]:a[key]}]));
});
test("v33 never exposes source metadata or subjective scoring before reveal",()=>{
  const pair=data.contrasts[0],id=pair.images[0].assetId;
  for (const mode of modes) {
    const task=select(data,mode,id,mode==="transfer"?data.transferReview[0].id:pair.id);
    assert.ok(task.enabled&&!task.scored);
    assert.doesNotMatch(JSON.stringify(task),/melanoma|\.jpg|sourceUrl|caption|diagnosis/i);
  }
  assert.ok(!select(data,"observe",data.rows.find(r=>!r.eligible).assetId).enabled);
  const changed=structuredClone(data);
  changed.contrasts[0].images[0].revision="stale";
  assert.equal(select(changed,"compare",id,pair.id).reason,"stale-or-unrelated");
});
const valid=require("../pattern-learning-v33/draft");
const viewer=require("../image-viewer");
test("v33 rejects stale, invalid and production-labelled draft imports",()=>{
  // Geometry unit values belong to a fictitious coordinate system, never a photo.
  const base={schema:33,caseId:"test",imageId:"test-frame",source:"unit",revision:"f".repeat(64),width:10,height:10};
  const mark={imageId:base.imageId,caseId:"test",coordinateSpace:"natural-pixels",source:"unit",
    imageDimensions:{width:10,height:10},sourceFingerprint:"sha256:"+base.revision,type:"point",x:5,y:5,
    version:1,id:"m",note:"",label:"test",reviewStatus:"clinician review required",decision:"draft"};
  const ok=(m,d={})=>valid({...base,marks:[{...mark,...m}],state:"pending",...d},base,["test"],viewer);
  assert.ok(ok({}));
  assert.ok(ok({type:"circle",r:3}));
  assert.ok(ok({type:"polygon",points:[[1,1],[3,1],[1,3]]}));
  for(const invalid of [{x:11},{imageId:"other"},{decision:"approved"},{label:"unknown"},{type:"circle",r:6},
    {sourceFingerprint:"sha256:"+"e".repeat(64)},{type:"polygon",points:[[0,0],[1,1],[2,2]]}])
    assert.ok(!ok(invalid));
  for(const change of [{revision:"old"},{schema:32},{width:20},{state:"published"},{marks:[mark,mark]}])
    assert.ok(!ok({},change));
  assert.equal(viewer.validateAnnotationRecord(mark,base.imageId),false);
});
test("v33 all 27 terms are localised, study observations retain source scope and aliases",()=>{
  const labels=require("../pattern-learning-v33/terms");
  for(const c of data.coverage) assert.equal(labels[c.pattern].split("|").filter(Boolean).length,3);
  const source=data.rows.find(r=>r.caseId==="study-20261202-11");
  assert.equal(source.evidence[0].level,"B");
  assert.ok(source.evidence[0].patterns.includes("milia-like-cysts"));
  assert.ok(data.rows.some(r=>r.byteAliases.includes("DCA-0228")));
  assert.ok(data.rows.every(r=>r.evidence.every(e=>!e.patterns.length||e.ref)));
  for (const pair of data.contrasts) for (const i of pair.images) {
    const row=data.rows.find(r=>r.assetId===i.assetId);
    assert.ok(row.evidence.some(e=>e.ref===i.observation));
  }
});
test("v33 six guided prompts are localized and never inherit a diagnosis",()=>{
  for (const mode of modes) {
    const item=mode==="transfer"?data.transferReview[0]:data.contrasts[0];
    const id=(item.images||item.steps)[0].assetId;
    const prompts=["en","tr","de"].map(lang=>select(data,mode,id,item.id,lang).prompt);
    assert.ok(prompts.every(Boolean));
    assert.equal(new Set(prompts).size,3);
  }
});
test("v33 committed review index follows the live readers",()=>{
  assert.deepEqual(require("../scripts/pattern-learning-v33/index")(data),
    require("../docs/pattern-learning-v33/review-index.json"));
});
