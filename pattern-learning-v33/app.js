"use strict";
const $=id=>document.getElementById(id), viewer=window.DOCUTIS_VIEWER;
const words={...termLabels,
  title:"Annotation review|İşaretleme incelemesi|Markierungen prüfen",
  warning:"Local teaching drafts only. No patient details. Decisions do not publish or validate findings.|Yalnızca yerel eğitim taslakları. Hasta bilgisi girmeyin. Kararlar bulguları yayımlamaz veya doğrulamaz.|Nur lokale Lehrentwürfe. Keine Patientendaten eingeben. Entscheidungen veröffentlichen oder validieren keine Befunde.",
  next:"Next pending|Sıradaki bekleyen|Nächster offener Fall",pairs:"Contrast drafts|Karşılaştırma taslakları|Vergleichsentwürfe",
  mark:"Natural pixels|Özgün piksel koordinatları|Originalpixel",structure:"Structure|Yapı|Struktur",shape:"Tool|Araç|Werkzeug",
  point:"Point|Nokta|Punkt",circle:"Circle|Daire|Kreis",polygon:"Polygon|Çokgen|Polygon",
  hint:"Tap or enter X/Y. Circle: centre then edge. Polygon: at least three vertices. Drag to pan when zoomed.|Dokunun veya X/Y girin. Daire için önce merkezi sonra kenarı, çokgen için en az üç köşe seçin. Yakınlaştırınca sürükleyin.|Tippen oder X/Y eingeben. Kreis mit Mittelpunkt und Rand, Polygon mit mindestens drei Ecken. Nach dem Zoomen ziehen.",
  add:"Add|Ekle|Hinzufügen",note:"Optional note|İsteğe bağlı not|Optionale Notiz",save:"Save|Kaydet|Speichern",
  cancel:"Reset|Sıfırla|Zurücksetzen",undo:"Undo|Geri al|Rückgängig",decision:"Local review|Yerel inceleme|Lokale Prüfung",
  export:"Export JSON|JSON dışa aktar|JSON exportieren",import:"Import JSON|JSON içe aktar|JSON importieren",
  pending:"Pending|Bekliyor|Offen",approved:"Approved locally|Yerel onaylı|Lokal freigegeben",rejected:"Rejected|Reddedildi|Abgelehnt",revise:"Revise|Düzenle|Überarbeiten",
  edit:"Edit|Düzenle|Bearbeiten",delete:"Delete|Sil|Löschen",error:"Invalid geometry or incompatible revision|Geçersiz geometri veya uyumsuz sürüm|Ungültige Geometrie oder inkompatible Version",
  stale:"Stale draft or storage conflict. Check the original before saving.|Eski taslak veya kayıt çakışması. Kaydetmeden önce aslı kontrol edin.|Veralteter Entwurf oder Speicherkonflikt. Original vor dem Speichern prüfen.",
  confirm:"Confirm local decision or replacement?|Yerel kararı veya değişikliği onaylıyor musunuz?|Lokale Entscheidung oder Ersetzung bestätigen?",
  saved:"Saved locally|Yerel olarak kaydedildi|Lokal gespeichert",done:"Queue complete|Kuyruk tamamlandı|Liste abgeschlossen",
  other:"Other · describe in note|Diğer · notta açıklayın|Sonstiges · in der Notiz beschreiben"
};
const tr=k=>words[k].split("|")[$("lang").selectedIndex];
let data,row,base,draft,raw,view,url,epoch=0,points=[],editing=null,historyStack=[];
const key=r=>"docutis.v33."+r.assetId;
const tell=k=>$("status").textContent=k?tr(k):"";
function button(parent,label,fn) {
  const b=document.createElement("button");
  b.textContent=label;
  b.onclick=fn;
  parent.append(b);
}
function localize() {
  document.documentElement.lang=$("lang").value.toLowerCase();
  for (const el of document.querySelectorAll("[data-t]")) el.textContent=tr(el.dataset.t);
  $("cases").setAttribute("aria-label",tr("title"));
  $("state").replaceChildren(...["pending","approved","rejected","revise"].map(k=>new Option(tr(k),k)));
  $("term").replaceChildren(...data.terms.map(k=>new Option(tr(k),k)));
}
function reset() {
  points=[];editing=null;
  $("note").value=$("x").value=$("y").value="";
  $("term").selectedIndex=-1;
  paint();
}
function paint() {
  if (!view) return;
  $("state").value=draft.state;
  $("undo").disabled=!points.length&&!historyStack.length;
  $("points").textContent=points.map(p=>p.join(", ")).join(" · ");
  const list=$("list");
  list.replaceChildren();
  for (const m of draft.marks) {
    const line=document.createElement("div");
    line.textContent=[tr(m.type),tr(m.label),m.note,"v"+m.version].join(" · ");
    button(line,tr("edit"),()=>{
      reset();editing=m;
      $("term").value=m.label;$("note").value=m.note;$("shape").value=m.type;
      $("term").focus();paint();
    });
    button(line,tr("delete"),()=>write({...draft,state:"pending",marks:draft.marks.filter(x=>x!==m)}));
    list.append(line);
  }
  view.setDraftAnnotations([...draft.marks.filter(m=>m!==editing||!points.length),
    ...points.map(([x,y])=>({type:"point",x,y,imageId:base.imageId,coordinateSpace:"natural-pixels",sourceFingerprint:"sha256:"+base.revision}))],true);
}
function write(next,undo=false) {
  if (!validDraft(next,base,data.terms,viewer)) { tell("error");paint();return; }
  try {
    if (localStorage.getItem(key(row))!==raw) throw Error();
    const value=JSON.stringify(next);
    localStorage.setItem(key(row),value);raw=value;
    if (undo) historyStack.pop();
    else historyStack=[...historyStack.slice(-29),draft];
    draft=next;reset();tell("saved");
  } catch {tell("stale");paint();}
}
function add(p) {
  const max={point:1,circle:2,polygon:200}[$("shape").value];
  if (points.length>=max || !p.every(Number.isFinite) || p[0]<0||p[1]<0||p[0]>base.width||p[1]>base.height) return tell("error");
  points.push(p);paint();
}
$("shape").onchange=()=>{points=[];paint();};
$("add").onclick=()=>add([$("x").valueAsNumber,$("y").valueAsNumber]);
$("undo").onclick=()=>{if(points.length){points.pop();paint();}else if(historyStack.length) write(historyStack.at(-1),true);};
$("cancel").onclick=reset;
$("save").onclick=()=>{
  const type=$("shape").value, label=$("term").value,note=$("note").value.trim();
  let geometry;
  if (points.length===0 && editing?.type===type) geometry=editing;
  else if (type==="point"&&points.length===1) geometry={x:points[0][0],y:points[0][1]};
  else if (type==="circle"&&points.length===2) {
    const [[x,y],[a,b]]=points;
    geometry={x,y,r:Math.hypot(a-x,b-y)};
  } else if (type==="polygon") geometry={points};
  if (!geometry || !label || (label==="other"&&!note)) return tell("error");
  const mark={...geometry,type,label,note,id:editing?.id||crypto.randomUUID(),version:(editing?.version||0)+1,
    coordinateSpace:"natural-pixels",caseId:row.caseId,imageId:row.imageId,imageDimensions:{width:base.width,height:base.height},
    source:row.source,sourceFingerprint:"sha256:"+row.revision,reviewStatus:"clinician review required",decision:"draft"};
  write({...draft,state:"pending",marks:editing?draft.marks.map(m=>m===editing?mark:m):[...draft.marks,mark]});
};
$("state").onchange=()=>{
  if (editing||points.length||!confirm(tr("confirm"))) return paint();
  write({...draft,state:$("state").value});
};
$("export").onclick=()=>{
  const a=document.createElement("a");
  a.download=row.assetId+"-draft.json";
  a.href=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:"application/json"}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
$("import").onclick=()=>$("file").click();
$("file").onchange=async()=>{
  const file=$("file").files[0],token=epoch;
  $("file").value="";
  if (!file) return;
  try {
    if(file.size>2000000) throw Error();
    const d=JSON.parse(await file.text());
    if(token!==epoch) return;
    if(!validDraft(d,base,data.terms,viewer)) throw Error();
    if(confirm(tr("confirm"))) write({...d,state:"pending"});
  } catch {tell("error");}
};
async function openRow(i) {
  const token=++epoch;
  $("cases").selectedIndex=i;
  row=data.rows[i];historyStack=[];
  $("controls").disabled=true;
  view?.dispose();view=null;
  if(url) URL.revokeObjectURL(url);
  for(const id of ["stage","meta","credit","pairs","list","points"]) $(id).replaceChildren();
  $("note").value="";tell();
  try {
    const res=await fetch("/photo/"+row.assetId);
    if(!res.ok) throw Error();
    const blob=await res.blob();
    const digest=await crypto.subtle.digest("SHA-256",await blob.arrayBuffer());
    if(token!==epoch) return;
    if(Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("")!==row.revision) throw Error();
    url=URL.createObjectURL(blob);
    const img=new Image();img.src=url;await img.decode();
    if(token!==epoch) return;
    const {assetId,caseId,imageId,source,revision,license,credit}=row;
    base={schema:33,assetId,caseId,imageId,source,revision,license,credit,width:img.naturalWidth,height:img.naturalHeight};
    raw=localStorage.getItem(key(row));
    draft=raw===null?{...base,state:"pending",marks:[]}:JSON.parse(raw);
    if(!validDraft(draft,base,data.terms,viewer)) {
      tell("stale");
      button($("stage"),tr("cancel"),()=>{
        if(confirm(tr("confirm"))&&localStorage.getItem(key(row))===raw) {
          localStorage.setItem(key(row)+".archive."+Date.now(),raw);
          localStorage.removeItem(key(row));openRow(i);
        }
      });
      return;
    }
    viewer.stateFor(imageId).marks=true;
    view=viewer.create({id:imageId,src:url,type:"dermoscopy",sourceFingerprint:"sha256:"+revision},
      {lang:document.documentElement.lang,disclosed:true,allowDraftAnnotations:true,onImagePoint:add,eager:true});
    $("stage").append(view);
    $("meta").textContent=[assetId,imageId,base.width+" × "+base.height,"SHA256 "+revision.slice(0,12)].join(" · ");
    const link=document.createElement("a");link.href=source;link.textContent=credit;link.rel="noreferrer";link.target="_blank";
    const rights=document.createElement("a");rights.textContent=license;if(row.licenseUrl)rights.href=row.licenseUrl;
    rights.rel="noreferrer";rights.target="_blank";
    $("credit").append(link," · ",rights);
    for(const pair of data.pairs.filter(p=>p.images.some(x=>x.assetId===assetId))) {
      const c=pair.copy[document.documentElement.lang],box=document.createElement("div");
      box.textContent=[c.objective,c.question,c.explanation,c.limitation].join(" · ");
      pair.images.forEach((image,j)=>button(box,"AB"[j]+" · "+image.assetId,()=>openRow(data.rows.findIndex(r=>r.assetId===image.assetId))));
      $("pairs").append(box);
    }
    $("controls").disabled=false;reset();
  } catch {if(token===epoch)tell("error");}
}
$("next").onclick=()=>{
  for(let n=1;n<=data.rows.length;n++) {
    const i=($("cases").selectedIndex+n)%data.rows.length,r=data.rows[i];
    try {
      const d=JSON.parse(localStorage.getItem(key(r)));
      if(d?.revision===r.revision && ["approved","rejected"].includes(d.state)) continue;
    } catch { /* show stale record */ }
    return openRow(i);
  }
  tell("done");
};
$("cases").onchange=()=>openRow($("cases").selectedIndex);
$("lang").onchange=()=>{localize();openRow($("cases").selectedIndex);};
fetch("/queue").then(res=>res.json()).then(d=>{
  data=d;data.terms.push("other");
  localize();
  $("cases").replaceChildren(...data.rows.map(r=>new Option("P"+r.priority+" · "+r.assetId+" · "+r.caseId)));
  openRow(0);
}).catch(()=>tell("error"));
