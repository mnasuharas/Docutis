"use strict";
const { inventory,terms } = require("./inventory");
function build(enrich=require("./proposals").proposals) {
  const rows=inventory(), exercises=enrich(rows);
  const eligible=rows.filter(r=>r.eligible);
  const coverage=Object.keys(terms).map(pattern=>{
    const hits=eligible.filter(r=>r.evidence.some(e=>e.patterns.includes(pattern)));
    const ids=field=>[...new Set(hits.flatMap(r=>r[field]))];
    return {pattern,eligible:hits.map(r=>r.assetId),verified:[],distinctLesionKeys:ids("lesion").length,
      contrastCandidates:ids("contrasts"),transferCandidates:ids("transfers"),activeTransfer:0,
      missing:hits.length?"image confirmation and ROI":"eligible explicit evidence",
      acquisition:hits.length<2?"P1":hits.length<4?"P2":"P3"};
  });
  const queue=eligible.map(r=>({assetId:r.assetId,caseId:r.caseId,imageId:r.imageId,
    priority:r.annotations.length||r.contrasts.length||r.transfers.length?1:r.evidence.length?2:3,
    reason:r.annotations.length?"check existing overlay":r.contrasts.length||r.transfers.length?
      "check proposed exercise":r.evidence.length?"verify description":"obtain explicit description"
  })).sort((a,b)=>a.priority-b.priority||a.assetId.localeCompare(b.assetId));
  return {schema:33,levels:{A:"image-linked description, not verified",B:"case documentation only",
    C:"general teaching only, never assigned",D:"AI observation, none imported"},
    rows,coverage,queue,...exercises};
}
module.exports=build;
if (require.main===module) console.log(JSON.stringify(build(),null,2));
