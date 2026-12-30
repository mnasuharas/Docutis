"use strict";
// Review-only. Never accept a caller-supplied key, decision or negative observation.
const modes=["observe","identify","localise","compare","explain","transfer"];
function select(data,mode,assetId,exerciseId) {
  const deny=reason=>({enabled:false,scored:false,reason});
  if (!modes.includes(mode)) return deny("unknown-mode");
  const row=data.rows.find(r=>r.assetId===assetId);
  if (!row?.eligible || row.exclusions.length) return deny("unavailable-image");
  let refs=[row];
  if (mode==="compare" || mode==="transfer") {
    const item=(mode==="compare"?data.contrasts:data.transferReview).find(p=>p.id===exerciseId);
    if (!item) return deny("no-linked-exercise");
    refs=item.images||item.steps;
    if (!refs.some(i=>i.assetId===assetId) || refs.length!==(mode==="compare"?2:4) ||
        new Set(refs.map(i=>i.lesion)).size!==refs.length ||
        !refs.every(i=>data.rows.some(r=>r.eligible&&!r.exclusions.length&&
          ["assetId","caseId","imageId","revision","source","lesion"].every(k=>r[k]===i[k]))))
      return deny("stale-or-unrelated");
  }
  // Only opaque handles leave this boundary. Resolve bytes through a same-origin
  // adapter. Credit stays visible. If attribution discloses diagnosis, use open review.
  return {enabled:true,mode,scored:false,reviewOnly:true,
    reason:mode==="localise"?"no-verified-roi":"no-verified-key",
    images:refs.map((r,i)=>({handle:r.assetId,alt:"Dermoscopy "+String.fromCharCode(65+i)}))};
}
module.exports={select,modes};
