"use strict";
const blocks=require("./lessons");
const roles=["guided","independent","subtle-or-variant","mimic"];
function independent(rows) {
  return rows.every(r=>r?.eligible && r.source && r.revision && r.lesion) &&
    ["caseId","imageId","lesion","revision","source","duplicateGroup"].every(field=>{
      const values=rows.map(r=>r[field]).filter(Boolean);
      return values.length===new Set(values).size;
    });
}
function proposals(rows) {
  const contrasts=[],transferReview=[],blocked=[];
  for (const block of blocks) {
    const [header,...lines]=block.split("\n");
    const [skill,...ids]=header.split(" ");
    const group=ids.map(id=>rows.find(r=>r.caseId==="case-"+id || r.caseId===id));
    if (!independent(group)) { blocked.push(skill); continue; }
    const text=lines.map(line=>line.split("|"));
    const id="v33-"+skill;
    const steps=group.map((r,i)=>({
      role:roles[i],caseId:r.caseId,imageId:r.imageId,assetId:r.assetId,lesion:r.lesion,
      revision:r.revision,source:r.source,observation:(r.evidence.find(e=>e.certainty==="description" || e.ref.includes("/regression/")) || r.evidence[0]).ref
    }));
    const common={review:"pending",scored:false,reference:"https://dermnetnz.org/cme/dermoscopy-course/pattern-analysis"};
    const pairs=[];
    for (let i=0;i<3;i++) {
      const pair=id+"-"+(i+1);
      const copy={};
      ["en","tr","de"].forEach((lang,j)=>{
        const [objective,question,error,limitation,...cues]=text.map(t=>t[j]);
        copy[lang]={objective,question,error,limitation,distinction:[cues[i],cues[i+1]],
          explanation:"A · "+cues[i]+" / B · "+cues[i+1]+". "+error};
      });
      contrasts.push({...common,id:pair,images:steps.slice(i,i+2),copy});
      for (const r of group.slice(i,i+2)) r.contrasts.push(pair);
      pairs.push(pair);
    }
    for (const r of group) r.transfers.push(id);
    transferReview.push({...common,id,steps,pairs});
  }
  return {contrasts,transferReview,blocked};
}
module.exports={proposals,independent};
