(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const main = $("main"), historyLog = window.DOCUTIS_HISTORY;
  const resumeKey = "docutis-blick-return-v1";
  function remember(view,results=[],id="") {
    try { sessionStorage.setItem(resumeKey,JSON.stringify({view,results,id})); } catch {}
  }
  function read(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function save(key,value) { try { localStorage.setItem(key,value); } catch { /* private browsing */ } }
  const fromExam = new URLSearchParams(location.search).get("from") === "fach";
  let lang = new URLSearchParams(location.search).get("lang") || read("docutis-language");
  if (!["de","tr"].includes(lang)) lang = "en";
  const t = (en,tr,de) => ({en,tr,de})[lang];
  document.documentElement.lang = lang;
  const moduleName = t("Blickdiagnosen","Klinikten Tanıya","Blickdiagnosen");
  document.title = moduleName + " · Docutis Academy";
  $("main h1").textContent = moduleName;
  document.body.classList.toggle("dark",read("docutis-ac-mode")==="dark");
  $("#language").value = lang.toUpperCase();
  $("#language").onchange = e => {
    const code = e.target.value.toLowerCase();
    save("docutis-language",code);
    location.search = "?lang="+code+(fromExam ? "&from=fach" : "");
  };
  $("#theme").ariaLabel = t("Switch theme","Tema değiştir","Design wechseln");
  $("#theme").onclick = () => save("docutis-ac-mode",document.body.classList.toggle("dark")?"dark":"light");
  $("#language").ariaLabel = t("Language","Dil","Sprache");
  document.documentElement.classList.toggle("ac-dark",document.body.classList.contains("dark"));
  $("#theme").addEventListener("click",()=>document.documentElement.classList.toggle("ac-dark",document.body.classList.contains("dark")));
  $("footer").textContent = t("Educational drafts awaiting clinical review. A photo alone may be insufficient for diagnosis. Not for clinical decisions.",
    "Eğitim taslakları hekim incelemesi bekliyor. Tek fotoğraf tanı için yetersiz kalabilir. Klinik karar amacıyla kullanmayın.",
    "Lerninhalte vor ärztlicher Prüfung. Ein Foto allein kann für die Diagnose unzureichend sein. Nicht für klinische Entscheidungen.");
  const el = (parent,tag,text,cls) => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    parent.append(n);
    return n;
  };
  function btn(p,text,fn,cls) {
    const b = el(p,"button",text,cls);
    b.onclick = fn;
    return b;
  }
  function link(p,label,href) {
    const a = el(p,"a",label);
    a.href = href;
    return a;
  }
  function select(p,title,items,value) {
    const s = el(el(p,"label",title),"select");
    for (const [key,name] of items) el(s,"option",name).value = key;
    s.value = value;
    return s;
  }
  function load(src) {
    return new Promise((resolve,reject)=>{
      const script = document.createElement("script");
      script.onload = resolve;
      script.onerror = reject;
      script.src = src+".js";
      document.head.append(script);
    });
  }
  const ids = BLICK_POOL.flat(2);
  const key = "docutis-blick-v1";
  let state = {}, dict = {}, records, pairs, timer;
  try { state = JSON.parse(read(key)) || {}; } catch {}
  const misses = new Set(ids.filter(id=>state.errors?.includes?.(id)));
  let run = state.run;
  const validRow=row=>ids.includes(row?.id)&&[row.pick,row.first].every(v=>v==null||v==="?"||ids.includes(v));
  if (!Array.isArray(run?.ids) || !run.ids.every(id=>ids.includes(id)) || !run.ids.length ||
      !Array.isArray(run.results)||!run.results.every(validRow)||!validRow(run.item)||
      run.item.id!==run.ids[run.results.length]||!Array.isArray(run.item.order)||
      !run.item.order.every(id=>ids.includes(id))) run = null;
  function persist() { save(key,JSON.stringify({errors:[...misses],run})); }
  const translate = text => lang==="en" ? text : dict[text];
  const label = id => translate(records[id].diagnosisLabel);
  const group = id => BLICK_POOL.find(row=>row.some(list=>list.includes(id)));
  const answers = id => group(id).map(list=>list[0]);
  function shuffle(list) {
    const result = [...list];
    for (let i=result.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    return result;
  }
  const next = t("Next case","Sonraki vaka","Nächster Fall");
  const menu = t("All rounds","Turlar","Alle Runden");
  const clinical = t("Clinical photo","Klinik fotoğraf","Klinisches Bild");
  const derm = t("Dermoscopy","Dermoskopi","Dermatoskopie");
  const unknown = t("I need more information","Ek bilgiye ihtiyacım var","Ich brauche mehr Informationen");
  const display = id => id && id!=="?" ? label(id) : unknown;
  const match = (id,pick) => Boolean(pick && pick!=="?" && records[pick].diagnosisLabel===records[id].diagnosisLabel);
  function clear() {
    clearInterval(timer);
    $(".dv-dialog[open]")?.close();
    main.replaceChildren();
    main.focus({preventScroll:true});
    scrollTo(0,0);
  }
  function examReturn(parent) {
    if (fromExam) link(parent,t("Back to exams","Sınavlara dön","Zurück zu den Prüfungen"),"facharzt.html#exam");
  }
  function home() {
    remember("home");
    clear();
    const wrap = el(main,"div",null,"split");
    const intro = el(wrap,"div");
    el(intro,"p","Docutis  /  Academy","tag");
    examReturn(intro);
    el(intro,"h1",moduleName);
    el(intro,"h2",t("One photo. What comes to mind?","Tek fotoğraf. İlk aklına gelen tanı ne?","Ein Bild. Was vermutest du?"));
    el(intro,"p",t("Choose a first impression, then reveal the site or dermoscopy where available. Compare your answer with the documented diagnosis.",
      "İlk tahminini seç. Sonra lezyonun yerini ve varsa dermoskopisini aç. Yanıtını kayıtlı tanıyla karşılaştır.",
      "Wähle deine erste Vermutung. Blende Lokalisation und, falls vorhanden, Dermatoskopie ein. Vergleiche deine Antwort mit der dokumentierten Diagnose."));
    el(intro,"p",ids.length+t(" cases  ·  "," vaka  ·  "," Fälle  ·  ")+BLICK_POOL.flat().length+t(" diagnoses"," tanı"," Diagnosen"),"tag");
    if (run) btn(intro,t("Resume","Devam et","Fortsetzen")+" · "+(run.results.length+1)+"/"+run.ids.length,question,"primary");
    const panel = el(wrap,"div",null,"card stack");
    const scope = select(panel,t("Topic","Konu","Thema"),[
      ["all",t("Mixed","Karma","Gemischt")],["skin",t("Skin tumours","Deri tümörleri","Hauttumoren")],
      ["general",t("General dermatology","Genel dermatoloji","Allgemeine Dermatologie")],
      ["errors",t("My mistakes","Yanlışlarım","Meine Fehler")+" ("+misses.size+")"]],"all");
    const size = select(panel,t("Round","Tur","Runde"),[["5","Quick 5"],["10","Quick 10"],["all",t("All available","Tüm uygun vakalar","Alle verfügbaren Fälle")]],"5");
    const mode = select(panel,t("Answer format","Yanıt biçimi","Antwortformat"),[
      ["choice",t("Four options","Dört seçenek","Vier Optionen")],["type",t("Type and select","Yazarak ara ve seç","Eingeben und auswählen")]],"choice");
    const time = select(panel,t("First impression timer","İlk tahmin süresi","Zeit für den ersten Eindruck"),[["0",t("No limit","Süresiz","Ohne Zeitlimit")],...[10,20,30].map(x=>[x,x+" s"])],"0");
    const exam = el(panel,"label",null,"row");
    const check = el(exam,"input");
    check.type = "checkbox";
    if (fromExam) check.checked = true;
    check.style.cssText="width:20px;min-height:22px";
    el(exam,"span",t("Exam · feedback at the end","Sınav · sonuçlar tur sonunda","Prüfung · Auflösung am Ende"));
    const start = btn(panel,t("Start round →","Tura başla →","Runde starten →"),()=>{
      const list = {all:ids,skin:BLICK_POOL.slice(0,2).flat(2),general:BLICK_POOL.slice(2).flat(2),errors:[...misses]}[scope.value];
      begin(shuffle(list).slice(0,Number(size.value)||list.length));
    },"primary");
    scope.onchange = () => start.disabled = scope.value==="errors" && !misses.size;
    btn(panel,t("Case of the day","Günün vakası","Blickdiagnose des Tages"),()=>{
      const now = new Date();
      const day = Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
      begin([ids[(day*23)%ids.length]]);
    });
    el(panel,"small",t("A new round replaces the current one. Progress stays on this device.","Yeni tur mevcut turun yerini alır. İlerleme bu cihazda saklanır.","Eine neue Runde ersetzt die laufende. Fortschritt bleibt auf diesem Gerät."));
    function begin(queue) {
      run = {ids:queue,results:[],mode:mode.value,seconds:+time.value,exam:check.checked};
      prepare();
    }
  }
  function prepare(render=true) {
    run.item = {token:historyLog.token(),id:run.ids[run.results.length],pick:null,order:shuffle(answers(run.ids[run.results.length]))};
    persist();
    if (render) question();
  }
  function gallery(parent,c,item,revealed) {
    const box = el(parent,"div",null,"stack");
    const photo = el(box,"button",null,"photo");
    const img = el(photo,"img");
    el(photo,"span",t("Enlarge","Büyüt","Vergrößern")+" ↗");
    const pair = pairs.get(c.id);
    const second = pair && c.images.find(i=>i.type==="dermoscopy"&&pair.dermoscopicImageIds.includes(i.id));
    const first = c.images.find(i=>i.type==="clinical");
    const controls = el(box,"div",null,"row");
    const site = el(box,"small");
    const note = el(box,"small");
    let showing = !!(second && item.showing && !revealed);
    const show = () => {
      img.alt = showing?derm:clinical;
      img.src = (showing?second:first).src;
      if (item.site || revealed) site.textContent = translate(c.patientContext.anatomicalSite);
    };
    photo.onclick = () => {
      const current=showing?second:first;
      window.DOCUTIS_VIEWER.openModal([{id:current.id,src:current.src,type:current.type,
        alt:img.alt,blindAlt:img.alt}],{lang,disclosed:revealed,title:img.alt});
    };
    if (!revealed) {
      const info = btn(controls,t("Show site","Yerleşimi aç","Lokalisation zeigen"),()=>{
        item.help=true;
        item.site=true;
        persist();
        site.textContent=translate(c.patientContext.anatomicalSite);
        info.disabled=true;
      });
      info.disabled=!!item.site || !item.first;
    }
    if (second) {
      const toggle = btn(controls,derm,()=>{
        showing=!showing;
        if (!revealed) { item.showing=showing; item.dermoscopy=true; item.help=true; persist(); }
        show();
        toggle.textContent=showing?clinical:derm;
      });
      toggle.disabled=!revealed&&!item.first;
      toggle.textContent=showing?clinical:derm;
    }
    img.onerror = () => {
      note.textContent=t("Image unavailable. Reconnect and reload.","Görsel yüklenemedi. Bağlantıyı kontrol edip yenile.","Bild fehlt. Verbindung prüfen und neu laden.");
    };
    if (revealed) {
      const details = el(box,"details");
      el(details,"summary",t("Photo credits & licences","Görsel kaynakları ve lisanslar","Bildnachweise und Lizenzen"));
      for (const i of [first,second].filter(Boolean)) {
        el(details,"p",i.attribution);
        link(details,i.source,i.sourceUrl);
        el(details,"br");
        link(details,i.license,i.licenseUrl);
        el(details,"p",i.modificationsNotes);
      }
    }
    show();
    return img;
  }
  function question() {
    remember("question");
    clear();
    run.item.token ||= historyLog.token();
    const item = run.item, c = records[item.id];
    const bar = el(main,"div",null,"row");
    el(bar,"h1",moduleName+"  ·  "+(run.results.length+1)+" / "+run.ids.length,"push blick-title");
    btn(bar,menu,home);
    const progress = el(main,"progress");
    progress.ariaLabel=t("Progress","İlerleme","Fortschritt");
    progress.max=run.ids.length;
    progress.value=run.results.length;
    const wrap = el(main,"div",null,"split");
    const img = gallery(wrap,c,item,false);
    const form = el(wrap,"div",null,"card stack");
    const status = el(form,"span",item.first?t("Final choice","Son karar","Endgültige Wahl"):t("First impression","İlk izlenim","Erster Eindruck"),"tag");
    el(form,"h2",t("Which diagnosis fits best?","En olası tanı hangisi?","Welche Diagnose passt am besten?"));
    if (item.first) el(form,"small",t("First choice","İlk tahmin","Erste Wahl")+" · "+display(item.first));
    const options = el(form,"div",null,"stack");
    const choose = id => {
      item.pick=id;
      if (!item.first) {
        item.first=id;
        historyLog.append({caseId:item.id,token:item.token,source:"blick",kind:"impression",
          first:outcome(item.id,id),firstPick:id,exam:run.exam});
        persist();
        question();
      } else {
        persist();
        paint();
      }
    };
    let paint;
    if (run.mode==="type") {
      const field = el(options,"input");
      field.placeholder=t("Search diagnoses","Tanı ara","Diagnosen suchen");
      field.ariaLabel=field.placeholder;
      const list = el(options,"div",null,"stack");
      const norm = s=>s.toLocaleLowerCase(lang).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ı","i");
      const pool = BLICK_POOL.flat().map(ids=>ids[0]);
      field.oninput=()=>{
        list.replaceChildren();
        const query=norm(field.value.trim());
        if (query) for (const id of pool.filter(id=>norm(label(id)+" "+records[id].diagnosisLabel).includes(query)).sort((a,b)=>label(a).localeCompare(label(b),lang))) {
          btn(list,label(id),()=>choose(id));
        }
      };
      const chosen=el(options,"strong");
      paint=()=>{ chosen.textContent = item.pick?display(item.pick):""; field.value=""; list.replaceChildren(); };
    } else {
      const buttons=item.order.map((id,i)=>btn(options,"ABCD"[i]+"   ·   "+label(id),()=>choose(id)));
      paint=()=>buttons.forEach((b,i)=>b.setAttribute("aria-pressed",item.order[i]===item.pick));
    }
    paint();
    if (!item.first && !item.expired) {
      btn(form,unknown,()=>choose("?"));
      if (run.seconds) {
        const clock=el(form,"strong");
        clock.setAttribute("aria-live","off");
        img.onload=()=>{
          if (!img.isConnected || item.first) return;
          item.deadline ||= Date.now()+run.seconds*1000;
          persist();
          function tick() {
            const s=Math.ceil((item.deadline-Date.now())/1000);
            if (s<=0) { item.expired=true; choose("?"); }
            else clock.textContent=s+" s";
          }
          timer=setInterval(tick,500);
          tick();
        };
      }
    } else {
      if (item.expired) el(form,"small",t("First impression time elapsed","İlk tahmin süresi doldu","Zeit für den ersten Eindruck abgelaufen"));
      const confidence = select(form,t("Confidence","Güven düzeyi","Sicherheit"),[
        ["", "—"],["1",t("Low","Düşük","Niedrig")],["2",t("Medium","Orta","Mittel")],["3",t("High","Yüksek","Hoch")]],item.confidence||"");
      confidence.onchange=()=>{item.confidence=confidence.value;persist();};
      btn(form,run.exam?next:t("Check answer","Yanıtı kontrol et","Antwort prüfen"),()=>submit(item),"primary");
    }
  }
  function outcome(id,pick) {
    return !pick||pick==="?" ? "insufficient" : match(id,pick)?"correct":"incorrect";
  }
  function submit(item) {
    if (!run || item!==run.item || run.results.includes(item)) return;
    historyLog.append({caseId:item.id,source:"blick",kind:"attempt",token:item.token,exam:run.exam,
      additional:item.site,dermoscopy:item.dermoscopy,confidence:item.confidence,
      first:outcome(item.id,item.first),final:outcome(item.id,item.pick),firstPick:item.first,finalPick:item.pick});
    if (item.pick==="?") item.pick=null;
    run.results.push(item);
    const done=run.results.length===run.ids.length;
    const results=run.results;
    const exam=run.exam;
    if (!exam || done) for (const row of exam?results:[item]) {
      if (match(row.id,row.pick)) misses.delete(row.id);
      else misses.add(row.id);
    }
    if (done) {run=null;persist();}
    else prepare(exam);
    const advance = done ? ()=>summary(results) : question;
    if (!exam) feedback(item,advance,done?t("Results","Sonuçlar","Ergebnis"):next,done?results:[]);
    else if (done) advance();
  }
  function feedback(item,back,title,results) {
    remember("feedback",results.length?results:[item],item.id);
    historyLog.expose(item.id,"blick");
    clear();
    const c=records[item.id], correct=match(item.id,item.pick);
    const wrap=el(main,"div",null,"split");
    gallery(wrap,c,item,true);
    const box=el(wrap,"div",null,"card stack");
    el(box,"strong",correct?t("Correct","Doğru","Richtig"):t("Recorded diagnosis","Kayıtlı tanı","Dokumentierte Diagnose"),correct?"good":"tag");
    el(box,"h1",label(c.id),"blick-title");
    el(box,"small",display(item.first)+" → "+display(item.pick)+(item.confidence?" · "+item.confidence+"/3":""));
    el(box,"strong",clinical);
    el(box,"p",translate(c.observations[0].text));
    const alternatives=c.differentials.filter(d=>d.diagnosis!==c.diagnosisLabel);
    const d=alternatives.find(d=>translate(d.diagnosis)===display(item.pick))||alternatives[0];
    if (d && translate(d.teachingDistinction)) {
      el(box,"strong",t("Differential diagnosis","Ayırıcı tanı","Differenzialdiagnose")+" · "+translate(d.diagnosis));
      el(box,"p",translate(d.teachingDistinction));
    }
    el(box,"small",t("Source confirmation","Kaynakta doğrulama","Bestätigung laut Quelle")+" · "+
      ({histopathology:t("Histopathology","Histopatoloji","Histopathologie"),laboratory_test:t("Laboratory test","Laboratuvar testi","Labortest"),
        clinical_diagnosis:t("Documented clinical diagnosis","Belgelenmiş klinik tanı","Dokumentierte klinische Diagnose")})[c.diagnosticGroundTruth.confirmationMethod]);
    btn(box,title+" →",back,"primary");
    contextActions(box,c);
    if (BLICK_ARTICLES.includes(c.diseaseId)) {
      const reference=link(box,t("Disease reference ↗","Hastalık bilgisi ↗","Krankheitsbild ↗"),"index.html?condition="+encodeURIComponent(c.diseaseId));
      reference.target="_blank";
      reference.rel="noopener";
    }
    btn(box,menu,home);
  }
  function contextActions(box,c) {
    const jump=(text,key,id,hash)=>link(box,text,"index.html?from=blick&"+key+"="+encodeURIComponent(id)+"#"+hash);
    jump(t("Explore in Focus","Focus’ta incele","In Focus ansehen"),"focusCase",c.id,"focusModule");
    const disease=c.diseaseId==="melanocytic-nevus"?"common-acquired-melanocytic-nevus":c.diseaseId;
    const comparisons={
      "cutaneous-melanoma":"melanoma-vs-nevus","common-acquired-melanocytic-nevus":"melanoma-vs-nevus",
      "seborrheic-keratosis":"melanoma-vs-sk","basal-cell-carcinoma":"pigmented-bcc-vs-melanoma",
      "lentigo-maligna":"lm-vs-pak","actinic-keratosis":"sk-vs-ak"
    };
    if(Object.hasOwn(comparisons,disease)) {
      jump(t("Disease atlas","Hastalık atlası","Krankheitsatlas"),"condition",disease,"atlasModule");
      jump(t("Compare diagnoses","Tanıları karşılaştır","Diagnosen vergleichen"),"compare",comparisons[disease],"contrastiveModule");
    }
    if(!pairs.has(c.id))return;
    (window.DOCUTIS_PATTERNS?Promise.resolve():load("pattern-data")).then(()=>{
      if (!box.isConnected) return;
      const data=window.DOCUTIS_PATTERNS;
      const refs=new Set((c.dermoscopicFeatures||[]).map(f=>data.dermoscopicTokenLinks[f.token]));
      for(const obs of c.patterns||[]) if(obs.certainty==="clearly_visible")
        refs.add(data.links.find(l=>l.casePatternId===obs.id)?.canonicalId);
      const pattern=data.patterns.find(p=>p.modality==="dermoscopic" && refs.has(p.id) && p.educationalRole==="diagnostic_structure");
      if(pattern) jump(t("Related dermoscopic pattern","İlgili dermoskopik patern","Passendes dermatoskopisches Muster"),"pattern",pattern.id,"dermoscopyAtlasModule");
    }).catch(()=>{}); // This optional route is unavailable if the registry is not cached.
  }
  function summary(results) {
    remember("results",results);
    results.forEach(r=>historyLog.expose(r.id,"blick"));
    clear();
    const score=k=>results.filter(r=>match(r.id,r[k])).length+" / "+results.length;
    el(main,"p",moduleName,"tag");
    el(main,"h1",score("pick"));
    el(main,"p",t("First impression","İlk izlenim","Erster Eindruck")+" · "+score("first")+"   →   "+t("Final","Son karar","Endergebnis")+" · "+score("pick"));
    const panel=el(main,"div",null,"card stack");
    results.forEach((r,i)=>{
      const b=btn(panel,(i+1)+".  "+(match(r.id,r.pick)?"✓ ":"↺ ")+label(r.id)+(r.help?t(" · with help"," · ek bilgiyle"," · mit Hilfe"):""),()=>feedback(r,()=>summary(results),t("Results","Sonuçlar","Ergebnis"),results));
      if (match(r.id,r.pick)) b.className="good";
    });
    btn(panel,menu,home,"primary");
    examReturn(panel);
  }
  async function init() {
    // Only the seven chunks referenced by the selected cases are needed.
    const chunks = new Set(DOCUTIS_CASE_INDEX.cases.filter(c=>ids.includes(c.id)).map(c=>"case-chunks/"+c.chunk));
    const locales = t([],["case-prose-locale","training-locale"],["german-case-locale","german-locale"]);
    window.DOCUTIS_LOCALE ||= {refresh(){}};
    await Promise.all([...chunks,...locales].map(load));
    dict=t({},{...window.DOCUTIS_CASE_PROSE_LOCALE,...window.DOCUTIS_TRAINING_LOCALE},
      {...window.DOCUTIS_GERMAN_CASE_LOCALE,...window.DOCUTIS_GERMAN_LOCALE});
    records=window.DOCUTIS_CASE_DETAILS;
    pairs=new Map(DOCUTIS_CASE_INDEX.pairProvenance.filter(p=>["same_lesion_confirmed","source_documented_pair"].includes(p.provenance)).map(p=>[p.caseId,p]));
    if (ids.some(id=>!records[id]||!label(id))) throw Error("Incomplete case data");
    let saved;
    try { saved=JSON.parse(sessionStorage.getItem(resumeKey)); } catch {}
    if(saved?.view==="question" && run) return question();
    if(Array.isArray(saved?.results) && saved.results.length && saved.results.every(validRow)) {
      const rows=saved.results;
      if(saved.view==="results")return summary(rows);
      const item=rows.find(r=>r.id===saved.id);
      if(item && saved.view==="feedback") {
        const ongoing=run && run.results.at(-1)?.token===item.token && item.token;
        return feedback(item,ongoing?question:()=>summary(rows),ongoing?next:t("Results","Sonuçlar","Ergebnis"),ongoing?[]:rows);
      }
    }
    home();
  }
  init().catch(()=>{
    clear();
    btn(main,t("Could not load cases. Retry","Vakalar yüklenemedi. Tekrar dene","Fälle nicht geladen. Erneut versuchen"),()=>location.reload());
  });
})();
