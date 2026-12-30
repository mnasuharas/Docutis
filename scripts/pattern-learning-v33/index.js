"use strict";
// ID-only review projection. Clinical content stays in the production readers.
function project({coverage,queue,rows,contrasts,transferReview}) {
  const keys=r=>[r.assetId,r.caseId,r.imageId,r.origin,r.eligible?"eligible":r.exclusions.join("+")];
  return {
    schema:33,fields:["assetId","caseId","imageId","origin","localReview"],
    inventory:rows.map(keys),coverage,
    priority:Object.fromEntries([1,2,3].map(p=>[p,queue.filter(r=>r.priority===p).map(r=>r.assetId)])),
    pendingContrasts:Object.fromEntries(contrasts.map(p=>[p.id,p.images.map(i=>i.assetId)])),
    pendingTransfer:Object.fromEntries(transferReview.map(p=>[p.id,p.steps.map(i=>i.assetId)]))
  };
}
module.exports=project;
if(require.main===module) console.log(JSON.stringify(project(require("./build")()),null,2)
  .replace(/\[\n\s+("[^\[\]]*?")\n\s+\]/g,(_,v)=>"["+v.replace(/\n +/g," ")+"]"));
