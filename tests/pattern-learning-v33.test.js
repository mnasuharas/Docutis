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
