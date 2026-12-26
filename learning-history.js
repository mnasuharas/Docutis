/* Keep learning activity separate from review records. No clinical prose, identities or free text. */
(function (root, create) {
  "use strict";
  if (typeof module !== "undefined") module.exports = storage => create(storage, require("./lesion-identity.js"));
  if (root) {
    let storage;
    try { storage = root.localStorage; } catch {}
    root.DOCUTIS_HISTORY = create(storage, root.DOCUTIS_LESIONS);
    root.DOCUTIS_HISTORY.read();
    try {
      const s=JSON.parse(root.sessionStorage.getItem("docutis-academy-continuity-v1"));
      for (const [id,row] of Object.entries(s?.answers||{})) {
        if(row?.revealed) root.DOCUTIS_HISTORY.prior(id);
      }
    } catch {}
  }
})(typeof window !== "undefined" ? window : null, function create(storage, lesions) {
  "use strict";
  const key = "docutis-learning-v2";
  const valid = s => typeof s === "string" && /^case-[a-zA-Z0-9_-]{1,100}$/.test(s);
  const sources = ["focus","blick","training","practice","case","atlas","contrast","pattern","reference"];
  const results = ["correct","incorrect","insufficient"];
  const clean = () => ({version:2, events:[], prior:[], seen:[]});
  let memory = clean(), writable = !!storage;
  function read() {
    if (!writable) return memory;
    try {
      const raw = storage.getItem(key);
      if (!raw) {
        const state = clean();
        // These legacy aggregates cannot establish the date, intent or blindness of a past attempt.
        const old = (k,otherwise) => JSON.parse(storage.getItem(k) || otherwise);
        const marks = old("docutis-ac-atlas-revealed-v1","[]");
        const weak = old("docutis-weak-spot-v1","{}").cases || {};
        const blick = old("docutis-blick-v1","{}");
        if (!Array.isArray(marks) || !Array.isArray(blick.errors || []) || !Array.isArray(blick.run?.results || [])) throw Error();
        state.prior = [...new Set([...marks, ...Object.keys(weak), ...(blick.errors||[]),
          ...(blick.run?.results||[]).map(row=>row.id)].filter(valid))];
        storage.setItem(key,JSON.stringify(state));
        return memory=state;
      }
      const state=JSON.parse(raw);
      if (state?.version !== 2 || !Array.isArray(state.prior) || !Array.isArray(state.seen) ||
          ![...state.prior,...state.seen].every(valid) || !Array.isArray(state.events) ||
          !state.events.every(e=>valid(e?.caseId) && sources.includes(e.source) && typeof e.id==="string"
            && ["reference","attempt","impression","hint","answer"].includes(e.kind))) throw Error();
      return memory=state;
    } catch { writable=false; return memory; }
  }
  function prior(id) {
    const s=read();
    if (!valid(id)||s.prior.includes(id)||s.seen.includes(id)) return;
    s.prior.push(id);
    try { if(writable)storage.setItem(key,JSON.stringify(s)); } catch {writable=false}
  }
  function status(caseId, hint=false) {
    // Verified duplicate records of one lesion share what the learner already knows. Stored ids are never rewritten.
    // Without the lesion list a duplicate cannot be recognised, so nothing counts as blind.
    const s=read(), ids=lesions?lesions.members(caseId):[caseId];
    const prior=ids.some(id=>s.prior.includes(id)), exposed=ids.some(id=>s.seen.includes(id));
    const repeat=s.events.some(e=>ids.includes(e.caseId) && e.kind==="attempt");
    hint = hint || s.events.some(e=>ids.includes(e.caseId) && e.kind==="hint");
    return {prior,exposed,repeat,hint,blind:!!lesions&&writable&&!prior&&!exposed&&!repeat&&!hint};
  }
  function append(entry) {
    const {caseId,source,kind}=entry;
    if(!valid(caseId)||!sources.includes(source)||!["reference","attempt","impression","hint","answer"].includes(kind))return null;
    const flags=status(caseId,!!entry.hint), s=memory;
    const id=[source,caseId,kind,String(entry.token||"").replace(/[^\w-]/g,"").slice(0,80)].join(":");
    if (s.events.some(e=>e.id===id)) return null;
    const event={id,token:id.split(":").pop(),source,caseId,kind,at:Date.now(),...flags,
      blind:kind==="attempt" && flags.blind,exam:!!entry.exam,additional:!!entry.additional,
      dermoscopy:!!entry.dermoscopy,confidence:["low","medium","mid","high","1","2","3"].includes(entry.confidence)?entry.confidence:null,
      first:results.includes(entry.first)?entry.first:null, final:results.includes(entry.final)?entry.final:null,
      firstPick:valid(entry.firstPick)?entry.firstPick:null, finalPick:valid(entry.finalPick)?entry.finalPick:null,
      choice:Number.isInteger(entry.choice)?entry.choice:null};
    if(kind==="answer" && !s.seen.includes(caseId))s.seen.push(caseId);
    s.events.push(event);
    try { if(writable)storage.setItem(key,JSON.stringify(s)); }
    catch { writable=false; event.blind=false; }
    return event;
  }
  const token=()=>Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
  const expose=(caseId,source)=>append({kind:"answer",caseId,source});
  function observe(img,caseId,source,answer=true) {
    if(!img||!valid(caseId))return;
    const note=()=>{
      if (!img.isConnected||!img.naturalWidth||!img.getClientRects().length)return;
      append({kind:"reference",caseId,source});
      if(answer) expose(caseId,source);
    };
    if(typeof IntersectionObserver==="undefined"){img.addEventListener("load",note,{once:true});return}
    const ob=new IntersectionObserver(rows=>{
      for(const row of rows)if(row.isIntersecting&&document.visibilityState!=="hidden"&&img.naturalWidth){note();ob.disconnect()}
    });
    if(img.complete&&img.naturalWidth)ob.observe(img);
    else img.addEventListener("load",()=>ob.observe(img),{once:true});
    return ()=>ob.disconnect();
  }
  return Object.freeze({key, prior, read, status, append, expose, token, observe});
});
