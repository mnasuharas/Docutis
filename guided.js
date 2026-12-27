(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const page = $("lesson"), data = window.DOCUTIS_GUIDED_DATA, patterns = window.GUIDED_PATTERNS;
  const viewer = window.DOCUTIS_VIEWER, history = window.DOCUTIS_HISTORY;
  const key = "docutis-guided-v1";
  function read(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function save(k,v) { try { localStorage.setItem(k,v); } catch { /* Session still works. */ } }
  let lang = new URLSearchParams(location.search).get("lang") || read("docutis-language");
  if (!["tr","de"].includes(lang)) lang = "en";
  const t = (en,tr,de) => ({en,tr,de})[lang];
  function el(p,tag,txt,cls) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    p.append(e);
    return e;
  }
  function btn(p,txt,action,cls="chip") {
    const b = el(p,"button",txt,cls);
    b.type="button";
    b.onclick=action;
    return b;
  }
  const title = () => t("Guided dermoscopy","Rehberli Dermatoskopi","Geführte Dermatoskopie");
  const steps = () => [
    t("Overview","Genel bakış","Überblick"), t("Structures","Yapılar","Strukturen"),
    t("Diagnosis","Tanı","Diagnose"), t("Review","Çözüm","Auswertung")
  ];
  const unsure = () => t("Unsure","Emin değilim","Unsicher");
  const confidence = () => [t("Low","Düşük","Niedrig"),t("Medium","Orta","Mittel"),t("High","Yüksek","Hoch")];
  let records = {}, item, step=0, request=0, active=[], state, paired=false;
  try {
    const parsed=JSON.parse(read(key));
    for (const id of data.ids) {
      const row=parsed?.[id];
      if (row && typeof row.answer==="string" && Array.isArray(row.found) && Array.isArray(row.review)) records[id]=row;
    }
  } catch { /* Ignore incomplete local data. */ }
  function fresh() { return {global:{}, signs:{}, regions:{}, dx:"", alternative:"", clue:"", confidence:null}; }
  function clear() {
    active.forEach(v=>v.dispose?.());
    active=[];
    page.replaceChildren();
    page.setAttribute("aria-busy","false");
    page.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function locale() {
    document.documentElement.lang=lang;
    $("language").value=lang;
    document.title=title()+" · Docutis";
    $("notice").textContent=t("Educational drafts awaiting clinician review. Not for patient care. Progress stays on this device when storage is available.",
      "Hekim incelemesi bekleyen eğitim içeriğidir. Klinik karar için kullanılmaz. Tarayıcı izin verirse ilerlemen bu cihazda saklanır.",
      "Lernmaterial vor ärztlicher Prüfung. Nicht für klinische Entscheidungen. Fortschritt wird nach Möglichkeit lokal gespeichert.");
  }
  $("theme").onclick=()=>save("docutis-ac-mode",document.documentElement.classList.toggle("ac-dark")?"dark":"light");
  document.documentElement.classList.toggle("ac-dark",read("docutis-ac-mode")==="dark");
  $("language").onchange=e=>{
    lang=e.target.value;
    save("docutis-language",lang);
    locale();
    if (item) load(item.id,step,state); else home();
  };
  function shuffle(ids) {
    const result=[...ids];
    for(let i=result.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  function practice(find,queue=shuffle(patterns.ids),i=0) {
    clear();
    btn(page,"← "+title(),home,"back");
    const panel=el(page,"section",null,"panel drill");
    el(panel,"div",t("Diagram practice","Şema alıştırması","Schemaübung")+" · "+(i+1)+" / "+queue.length,"kicker");
    const target=queue[i];
    el(panel,"h2",find?patterns.label(target,lang):t("Name this structure","Yapıyı tanı","Struktur benennen"));
    if(!find)panel.append(patterns.icon(target));
    else el(panel,"p",t("Select the matching diagram.","Bu yapıyı gösteren şemayı seç.","Wähle das passende Schema."));
    const list=el(panel,"div",null,"answers");
    const result=el(panel,"div");
    result.setAttribute("aria-live","polite");
    const options=shuffle([target,...shuffle(queue.filter(k=>k!==target)).slice(0,3)]);
    options.forEach((id,j)=>{
      const b=btn(list,find?"":patterns.label(id,lang),()=>{
        for(const node of list.children)node.disabled=true;
        b.classList.add("chosen");
        list.children[options.indexOf(target)].classList.add("correct");
        el(result,"strong",id===target?t("Correct","Doğru","Richtig"):t("Correct answer","Doğru yanıt","Richtige Antwort"));
        const card=patterns.card(target,lang,true);
        card.open=true;
        result.append(card);
        const more=i+1<queue.length;
        btn(result,more?t("Next","Devam","Weiter"):title(),()=>more?practice(find,queue,i+1):home(),"primary").focus();
      });
      if(find){
        b.append(patterns.icon(id));
        el(b,"span",String.fromCharCode(65+j));
      }
    });
  }
  function home() {
    request++;
    item=null;
    clear();
    const hero=el(page,"section",null,"intro");
    const art=el(hero,"div",null,"motifs");
    patterns.ids.slice(0,3).forEach(id=>art.append(patterns.icon(id)));
    el(hero,"div","DOCUTIS  /  "+t("PILOT","PİLOT","PILOT"),"kicker");
    el(hero,"h1",title());
    el(hero,"p",t("Study the whole lesion, name the structures and compare your reasoning with the case notes.",
      "Önce lezyonun bütününe bak. Yapıları tanı, tanını seç ve gerekçeni vaka notlarıyla karşılaştır.",
      "Betrachte die gesamte Läsion, benenne die Strukturen und vergleiche deine Überlegungen mit den Fallnotizen."));
    const done=Object.keys(records).length, next=data.ids.find(id=>!records[id]);
    const counter=el(hero,"div",null,"row");
    btn(counter,next?(done?t("Continue","Devam et","Weiterlernen"):t("Start practice","Alıştırmaya başla","Übung starten")):t("Repeat","Tekrarla","Wiederholen"),()=>load(next||data.ids[0]),"primary");
    el(counter,"strong",done+" / "+data.ids.length+" "+t("completed","tamamlandı","abgeschlossen"));
    const grid=el(page,"section",null,"cases");
    data.ids.forEach((id,i)=>{
      const row=records[id];
      const b=btn(grid,"",()=>load(id),"case");
      el(b,"span",String(i+1).padStart(2,"0"),"number");
      el(b,"span",row?t("Repeat","Tekrarla","Wiederholen"):t("Case","Vaka","Fall"));
      el(b,"span",row?"✓":"→","arrow");
    });
    if(done) {
      el(page,"h2",t("Structure practice","Patern çalışman","Strukturtraining"));
      el(page,"p",t("Most recent attempts. Counts show how often you recognised a documented structure. These are guided exercises.",
        "Son denemelerinde, vakada kayıtlı yapıları kaç kez tanıdığını gösterir. Bunlar rehberli alıştırmalardır.",
        "Letzte Versuche. Wie oft hast du dokumentierte Strukturen in den geführten Übungen erkannt?"),"muted");
      const stats=el(page,"div",null,"stats");
      for(const id of patterns.ids) {
        const seen=data.ids.filter(k=>records[k]?.review.includes(id));
        if(!seen.length) continue;
        const found=seen.filter(k=>records[k].found.includes(id));
        const b=btn(stats,"",()=>load(seen.find(k=>!found.includes(k))||seen[0]),"case");
        b.append(patterns.icon(id));
        el(b,"span",patterns.label(id,lang));
        el(b,"strong",found.length+" / "+seen.length,"arrow");
      }
    }
    const drills=el(page,"section",null,"panel drills");
    el(drills,"h2",t("Diagram practice","Şema alıştırması","Schemaübung"));
    const modes=el(drills,"div",null,"row");
    btn(modes,t("Name the structure","Yapıyı tanı","Struktur benennen"),()=>practice(false));
    btn(modes,t("Find the structure","Yapıyı bul","Struktur finden"),()=>practice(true));
    const lib=el(page,"details",null,"panel library");
    el(lib,"summary",t("Structure cards","Patern kartları","Strukturkarten"));
    for(const id of patterns.ids) lib.append(patterns.card(id,lang,true));
    const ref=el(lib,"a","Kittler et al. · IDS terminology (2016)");
    ref.href="https://pubmed.ncbi.nlm.nih.gov/26896294/";
  }
  async function load(id,n=0,s=fresh()) {
    const seq=++request;
    clear();
    page.setAttribute("aria-busy","true");
    el(page,"p",t("Loading…","Yükleniyor…","Wird geladen…"));
    try {
      const record=await data.load(id,lang);
      if(seq!==request) return;
      if(!record?.image || window.DOCUTIS_QUARANTINE.isHidden(record.image.src)) throw Error("Unavailable");
      item=record; state=s; paired=false;
      render(n);
    } catch(err) {
      if(seq!==request)return;
      clear();
      el(page,"p",t("This case could not be loaded.","Bu vaka yüklenemedi.","Dieser Fall konnte nicht geladen werden."));
      btn(page,t("Retry","Yeniden dene","Erneut versuchen"),()=>load(id,n,s));
      btn(page,title(),home);
      console.warn(err);
    }
  }
  function choose(p,question,options,obj,key,change) {
    const field=el(p,"fieldset");
    el(field,"legend",question);
    const buttons=el(field,"div",null,"choices");
    for(const [value,label] of options) {
      const b=btn(buttons,label,()=>{
        obj[key]=value;
        for (const node of buttons.children) node.setAttribute("aria-pressed",String(node===b));
        change?.();
      });
      b.setAttribute("aria-pressed",String(value===obj[key]));
    }
    return field;
  }
  const questions=()=>[
    [t("Pigmentation","Pigmentasyon","Pigmentierung"),t("Pigmented","Pigmente","Pigmentiert"),t("Little or none","Az veya yok","Wenig oder keine")],
    [t("Structure distribution","Yapı dağılımı","Strukturverteilung"),t("Symmetric","Simetrik","Symmetrisch"),t("Asymmetric","Asimetrik","Asymmetrisch")],
    [t("Colour distribution","Renk dağılımı","Farbverteilung"),t("Symmetric","Simetrik","Symmetrisch"),t("Asymmetric","Asimetrik","Asymmetrisch")],
    [t("Overall pattern","Genel patern","Gesamtmuster"),t("One dominant pattern","Tek baskın patern","Ein Hauptmuster"),t("Mixed","Karma","Gemischt")],
    [t("Any concerning features?","Şüpheli bir bulgu var mı?","Auffällige Merkmale?"),t("Yes","Var","Ja"),t("None noticed","Fark etmedim","Keine bemerkt")]
  ];
  function inspect(p) {
    el(p,"h2",t("What do you see?","Ne görüyorsun?","Was siehst du?"));
    el(p,"p",t("Record your first impressions. These observations are not scored.","İlk izlenimini kaydet. Bu gözlemler puanlanmaz.","Halte deinen ersten Eindruck fest. Diese Beobachtungen werden nicht bewertet."),"muted");
    questions().forEach(([q,...opts],i)=>choose(p,q,[...opts,unsure()].map((v,k)=>[k,v]),state.global,i));
  }
  const signNames=()=>[t("Seen","Görüyorum","Erkannt"),t("Not seen","Görmedim","Nicht gesehen"),unsure()];
  function structures(p) {
    el(p,"h2",t("Which structures do you see?","Hangi yapıları görüyorsun?","Welche Strukturen siehst du?"));
    el(p,"p",t("Tap a card for a schematic. Answer as many as you can.","Şemayı incelemek için karta dokun. Değerlendirebildiğin yapıları seç.","Tippe für ein Schema auf eine Karte. Beurteile so viele Strukturen wie möglich."),"muted");
    for(const id of patterns.ids) {
      const block=el(p,"div",null,"sign");
      block.append(patterns.card(id,lang));
      choose(block,patterns.label(id,lang),signNames().map((v,i)=>[i,v]),state.signs,id);
    }
  }
  function diagnosis(p) {
    el(p,"h2",t("Which diagnosis was recorded?","Kaynakta hangi tanı kaydedilmiş?","Welche Diagnose wurde dokumentiert?"));
    const opts=item.options.map(o=>[o.id,o.label]);
    const alternate=el(p,"div");
    function update() {
      if(state.dx===state.alternative) state.alternative="";
      alternate.replaceChildren();
      choose(alternate,t("Alternative · optional","Alternatif tanı · isteğe bağlı","Alternative · optional"),
        [...opts.filter(([id])=>id!==state.dx),["",t("Skip","Geç","Überspringen")]],state,"alternative");
      $("forward").disabled=!state.dx;
    }
    const field=choose(p,t("Your choice","Seçimin","Deine Wahl"),opts,state,"dx",update);
    field.classList.add("diagnosis");
    p.append(alternate);
    update();
    const clues=patterns.ids.filter(id=>state.signs[id]===0);
    if(clues.length) choose(p,t("Most useful clue","En belirleyici ipucu","Wichtigster Hinweis"),clues.map(id=>[id,patterns.label(id,lang)]),state,"clue");
    choose(p,t("Confidence","Güven düzeyi","Sicherheit"),confidence().map((v,i)=>[i,v]),state,"confidence");
  }
  function review(p) {
    const ok=item.correctId===state.dx;
    const label=id=>item.options.find(o=>o.id===id)?.label;
    const box=el(p,"div",null,"answer");
    el(box,"div",ok?t("Matches the record","Kayıtla uyumlu","Stimmt mit dem Fall überein"):t("Recorded diagnosis","Kayıtlı tanı","Dokumentierte Diagnose"),"kicker");
    el(box,"h2",item.diagnosis);
    if(!ok) el(box,"p",t("You chose ","Senin seçimin • ","Deine Wahl • ")+label(state.dx));
    if(state.alternative) el(box,"p",t("Alternative • ","Alternatif • ","Alternative • ")+label(state.alternative));
    if(state.confidence!==null) el(box,"p",t("Confidence • ","Güven • ","Sicherheit • ")+confidence()[state.confidence]);
    if(state.clue) el(box,"p",t("Your clue • ","İpucun • ","Dein Hinweis • ")+patterns.label(state.clue,lang));
    if(item.verification) el(box,"small",item.verification);
    el(p,"p",item.reasoning);
    const confirmed=item.structures.filter(x=>patterns.ids.includes(x.id));
    const review=[...new Set(confirmed.map(x=>x.id))];
    const found=review.filter(id=>state.signs[id]===0);
    records[item.id]={answer:state.dx,found,review:review.filter(id=>state.signs[id]!==undefined)};
    save(key,JSON.stringify(records));
    history.expose(item.id,"case");
    el(p,"h3",t("Documented structures","Kayıtlı yapılar","Dokumentierte Strukturen")+" · "+found.length+" / "+review.length);
    for(const id of review) {
      const block=el(p,"div",null,"feedback");
      const status=state.signs[id];
      el(block,"strong",status===0?t("Recognised","Tanıdın","Erkannt"):status===1?t("Missed","Gözden kaçtı","Übersehen"):status===2?unsure():t("Not answered","Yanıtlanmadı","Nicht beantwortet"),status===0?"good":"muted");
      block.append(patterns.card(id,lang,true));
      for(const x of confirmed.filter(x=>x.id===id)) if(x.note)el(block,"p",x.note);
    }
    const extra=patterns.ids.filter(id=>state.signs[id]===0&&!review.includes(id));
    if(extra.length)el(p,"p",t("Not assessed in this exercise. Absence cannot be inferred • ","Bu alıştırmada değerlendirilmeyenler (yok sayılmaz) • ","Nicht bewertet, kein Ausschluss • ")+extra.map(id=>patterns.label(id,lang)).join(", "),"muted");
    if(item.differentials.length){
      el(p,"h3",t("Compare alternatives","Ayırıcı tanıyı karşılaştır","Differenzialdiagnosen vergleichen"));
      for(const d of item.differentials) {
        const row=el(p,"details",null,"feedback");
        el(row,"summary",d.label); el(row,"p",d.reason);
        row.open=[label(state.alternative),label(state.dx)].includes(d.label);
      }
    }
    const first=el(p,"details",null,"feedback");
    el(first,"summary",t("Initial impressions · unscored","İlk izlenimin · puanlanmaz","Erster Eindruck · unbewertet"));
    questions().forEach(([q,...opts],i)=>el(first,"p",q+" · "+([...opts,unsure()][state.global[i]]||"—")));
    if(/^https?:\/\//.test(item.sourceUrl)) {
      const source=el(p,"a",t("Original source ↗","Özgün kaynak ↗","Originalquelle ↗"));
      source.href=item.sourceUrl; source.target="_blank"; source.rel="noopener noreferrer";
    }
  }
  function render(n) {
    step=n;
    clear();
    const idx=data.ids.indexOf(item.id);
    const heading=el(page,"div",null,"heading");
    btn(heading,"← "+title(),home,"back");
    el(heading,"strong",t("Case ","Vaka ","Fall ")+(idx+1)+" / "+data.ids.length);
    const path=el(page,"ol",null,"steps");
    steps().forEach((v,i)=>{
      const li=el(path,"li",v,i<=n?"on":"");
      if(i===n)li.setAttribute("aria-current","step");
    });
    const layout=el(page,"div",null,"layout");
    const media=el(layout,"section",null,"media panel");
    const image=paired&&item.clinical?item.clinical:item.image;
    if(item.clinical && !window.DOCUTIS_QUARANTINE.isHidden(item.clinical.src) && n!==1) {
      const tabs=el(media,"div",null,"row tabs");
      [t("Dermoscopy","Dermatoskopi","Dermatoskopie"),t("Clinical","Klinik","Klinik")].forEach((v,i)=>{
        btn(tabs,v,()=>{paired=!!i;render(n);}).setAttribute("aria-pressed",String(paired===!!i));
      });
    }
    if(n===1) btn(media,t("Go to structure cards ↓","Yapı kartlarına git ↓","Zu den Strukturkarten ↓"),()=> {
      layout.querySelector(".work").scrollIntoView({block:"start"});
    },"jump");
    const component=n===1?window.GUIDED_REGIONS.create(image,lang,state.regions):
      viewer.create({id:image.id,type:image.type,src:image.src,alt:n===3?image.alt:""},{lang,disclosed:n===3,eager:true});
    active.push(component);
    media.append(component,viewer.imageCredit(image,{blind:n!==3}));
    if(n===3 && !paired && state.regions.point) {
      const [x,y]=state.regions.point;
      const pin=el(component.querySelector(".dv-plane"),"span",null,"gd-pin");
      pin.style.left=(100*x/image.dimensions.width)+"%";
      pin.style.top=(100*y/image.dimensions.height)+"%";
      const id=state.regions.choice;
      el(media,"small",t("Your pin · unscored","Senin işaretin · puanlanmaz","Eigener Punkt · unbewertet")+(patterns.ids.includes(id)?" · "+patterns.label(id,lang):""));
    }
    const p=el(layout,"section",null,"panel work");
    const nav=el(page,"nav",null,"actions");
    if(n>0&&n<3)btn(nav,t("Back","Geri","Zurück"),()=>render(n-1));
    if(n===3)btn(nav,t("All cases","Tüm vakalar","Alle Fälle"),home);
    const next=data.ids.slice(idx+1).concat(data.ids.slice(0,idx)).find(id=>!records[id]);
    const forward=btn(nav,n===3?(next?t("Next case","Sonraki vaka","Nächster Fall"):t("Summary","Özet","Übersicht")):
      n===2?t("Reveal answer","Yanıtı göster","Auflösen"):steps()[n+1]+" →",()=>{
        paired=false;
        if(n===1 && state.regions.point && patterns.ids.includes(state.regions.choice)) state.signs[state.regions.choice] ??= 0;
        if(n===3) return next?load(next):home();
        render(n+1);
      },"primary");
    forward.id="forward";
    [inspect,structures,diagnosis,review][n](p);
  }
  locale();
  home();
})();
