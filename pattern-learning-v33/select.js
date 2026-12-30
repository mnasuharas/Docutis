"use strict";
// Review-only. Never accept a caller-supplied key, decision or negative observation.
const modes=["observe","identify","localise","compare","explain","transfer"];
const prompts={
  observe:["Describe colours and distribution before interpreting.","Yorumlamadan önce renkleri ve dağılımı tarif et.","Vor der Deutung Farben und Verteilung beschreiben."],
  identify:["Name one structure or state why it is unclear.","Bir yapı adlandır veya neden seçilemediğini açıkla.","Eine Struktur benennen oder erklären, warum sie unklar bleibt."],
  localise:["Point to the area you would ask a physician to review.","Hekimin incelemesini istediğin bölgeyi göster.","Die Stelle zeigen, die ärztlich geprüft werden sollte."],
  compare:["Compare the same part of each image. What differs?","İki görüntünün aynı bölümünü karşılaştır. Fark nedir?","Dieselbe Region beider Bilder vergleichen. Was unterscheidet sich?"],
  explain:["Which observation supports your interpretation and what remains uncertain?","Yorumunu hangi gözlem destekliyor ve ne belirsiz kalıyor?","Welche Beobachtung stützt die Deutung und was bleibt unklar?"],
  transfer:["Describe each new lesion before revisiting the first.","İlk lezyona dönmeden önce her yeni lezyonu tarif et.","Jede neue Läsion vor dem Rückblick auf die erste beschreiben."]
};
function select(data,mode,assetId,exerciseId,lang="en") {
  const locale=["en","tr","de"].indexOf(lang);
  const deny=reason=>({enabled:false,scored:false,reason});
  if (locale<0) return deny("unknown-language");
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
    prompt:prompts[mode][locale],
    reason:mode==="localise"?"no-verified-roi":"no-verified-key",
    images:refs.map((r,i)=>({handle:r.assetId,alt:["Dermoscopy ","Dermoskopi ","Dermatoskopie "][locale]+String.fromCharCode(65+i)}))};
}
module.exports={select,modes};
