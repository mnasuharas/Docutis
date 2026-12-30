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
  assert.equal(data.contrasts.length,30);
  assert.equal(data.transferReview.length,10);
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
  assert.equal(keys.size,30);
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
