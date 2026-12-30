"use strict";
function validDraft(d,expected,terms,viewer) {
  if (!d || !Object.keys(expected).every(k=>expected[k]===d[k]) ||
      !["pending","approved","rejected","revise"].includes(d.state) ||
      !Array.isArray(d.marks) || (d.state==="approved"&&!d.marks.length) ||
      d.marks.length>200 || new Set(d.marks.map(m=>m?.id)).size!==d.marks.length) return false;
  return d.marks.every(m=>{
    if (!m || typeof m.id!=="string" || !m.id || !Number.isSafeInteger(m.version) || m.version<1 ||
        !terms.includes(m.label) || (m.label==="other" && !m.note?.trim?.()) || typeof m.note!=="string" || m.note.length>500 ||
        m.reviewStatus!=="clinician review required" || m.decision!=="draft" ||
        !["point","circle","polygon"].includes(m.type) ||
        m.imageDimensions?.width!==d.width || m.imageDimensions?.height!==d.height ||
        m.source!==d.source || m.caseId!==d.caseId ||
        !viewer.validateAnnotationRecord(m,d.imageId,{allowDraft:true,sourceFingerprint:"sha256:"+d.revision})) return false;
    if (m.type==="circle") return m.r<=Math.min(m.x,m.y,d.width-m.x,d.height-m.y);
    if (m.type==="polygon") return m.points.length<=200 && m.points.reduce((sum,[x,y],i,p)=>{
      const [a,b]=p[(i+1)%p.length];
      return sum+x*b-y*a;
    },0)!==0;
    return true;
  });
}
if (typeof module!=="undefined") module.exports=validDraft;
