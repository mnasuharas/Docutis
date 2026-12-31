/* Shared presentation layer. Routes, answers and clinical content belong to the modules. */
(() => {
  "use strict";
  const root = document.documentElement;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const say = (en, tr, de) => ({tr, de}[root.lang] || en);
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const paths = {
    search: "M16 16L22 22M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10Z",
    moon: "M21 13A9 9 0 0 1 11 3A9.3 9.3 0 1 0 21 13Z",
    sun: "M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18",
    saved: "M5 3H19V21L12 16 5 21Z", menu: "M3 5H21M3 12H21M3 19H21",
    full: "M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",
    book: "M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",
    guides: "M4 4h4v16H4zM10 4h4v16h-4zM16 5l4 1-2.5 14-4-1z",
    grid: "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z"
  };
  function glyph(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox","0 0 24 24");
    svg.setAttribute("aria-hidden","true");
    const path = document.createElementNS(ns,"path");
    path.setAttribute("d", paths[name]);
    svg.append(path);
    svg.classList.add("ac-icon");
    return svg;
  }
  function button(label, fn, cls = "ac-btn") {
    const b = make("button",cls,label);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  }
  function read(key) {
    try { return localStorage.getItem("docutis-ac-" + key); } catch { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem("docutis-ac-" + key, value); } catch { /* storage optional */ }
  }
  let dark = read("mode") === "dark";
  const nav = $(".site-header .nav");
  const main = $("main");
  const dialog = make("dialog","ac-dialog");
  dialog.dataset.noTranslate = "";
  document.body.append(dialog);
  dialog.addEventListener("close", () => dialog.replaceChildren());
  dialog.addEventListener("click", e => {
    if (e.target.closest("a")) dialog.close();
  });
  window.addEventListener("hashchange", () => dialog.close());
  function open(title, viewer = false) {
    dialog.className = "ac-dialog" + (viewer ? " ac-viewer" : "");
    dialog.setAttribute("aria-label",title);
    const bar = make("div","ac-bar");
    const close = button("×", () => dialog.close());
    close.setAttribute("aria-label",say("Close","Kapat","Schließen"));
    bar.append(make("strong","",title),close);
    dialog.replaceChildren(bar);
    dialog.showModal();
  }

  // Never store a query, a diagnosis, an answer or an image URL as a bookmark.
  const extras = {
    blick:["Blickdiagnosen","Klinikten Tanıya","Blickdiagnosen"],
    consultation:["Sprechstunde · Clinic simulation","Sprechstunde · Poliklinik","Sprechstunde"],
    vergleich:["Fine Distinctions","İnce Ayrım","Trennschärfe"],
    guided:["Guided dermoscopy","Rehberli Dermatoskopi","Geführte Dermatoskopie"],
    scores:["Dermatology Scores","Dermatoloji Skorları","Dermatologische Scores"],
    facharzt:["Specialist Exam Training","Uzmanlık Sınavına Hazırlık","Facharzttraining"],
    diagnosisPages:["Diagnoses in Pictures","Görsellerle Tanılar","Diagnosen in Bildern"],
    focusModule:["Docutis Focus","Docutis Focus","Docutis Focus"],
    atlasModule:["Docutis Atlas (6 Flagships)","Docutis Atlas (6 Hastalık)","Docutis Atlas (6 Erkrankungen)"],
    contrastiveModule:["Contrastive Learning","Karşılaştırmalı Öğrenme","Kontrastives Lernen"],
    dermoscopyAtlasModule:["Dermoscopy Atlas (45 Patterns)","Dermoskopi Atlası (45 Patern)","Dermatoskopie-Atlas (45 Muster)"],
    clinicalGuidesModule:["Clinical Guides","Klinik Rehberler","Klinische Leitfäden"],
    nailChangesModule:["Nail Disorders","Tırnak Hastalıkları","Nagelerkrankungen"],
    scalpHairModule:["Hair and Scalp Disorders","Saç ve Saçlı Deri Hastalıkları","Haar- und Kopfhauterkrankungen"],
    hairnailCasesModule:["Hair and Nail Cases","Saç ve Tırnak Vakaları","Haar- und Nagelfälle"],
    topicalGuideModule:["Topical Therapy","Topikal Tedavi","Topische Therapie"],
    decisionTreesModule:["Clinical Decision Trees","Klinik Karar Ağaçları","Klinische Entscheidungsbäume"]
  };
  const pins = new Set((read("pins") || "").split(",").filter(Boolean));
  function directory() {
    const links = new Map();
    for (const a of all(".primary-links a, .studio-course")) {
      const id = a.hash.slice(1) || "praxis";
      if (!links.has(id)) links.set(id, ($("h3",a) || a).textContent.trim());
    }
    for (const [id, labels] of Object.entries(extras)) links.set(id,say(...labels));
    return links;
  }
  // Menu order. A module missing here still shows, under "More", so a new course card is never lost.
  const groups = [
    [null,["mainContent"]],
    [["Clinic","Klinik","Klinik"],["searchPanel","diagnosisPages","atlasModule","praxis","scores","biopsyExcisionModule","nachsorgeModule"]],
    [["Clinical Guides","Klinik Rehberler","Klinische Leitfäden"],["clinicalGuidesModule","nailChangesModule","scalpHairModule","topicalGuideModule","decisionTreesModule"]],
    [["Case practice","Vaka pratiği","Fallpraxis"],["facharzt","learn","consultation","blick","guided","focusModule","trainingModule","generalPracticeModule","caseModule","hairnailCasesModule","inflammatoryCaseModule","quizModule"]],
    [["Pattern training","Patern eğitimi","Mustertraining"],["patterns","patternLabModule","dermoscopyAtlasModule","guidedPatternModule","patternExercise","patternContextModule","subtleClueModule"]],
    [["Difficult distinctions","Zor ayrımlar","Schwierige Abgrenzungen"],["vergleich","inSituModule","contrastLabModule","contrastiveModule","mimicModule","pinkCaseModule"]],
    [["More","Diğer","Weitere"],[]],
    [["Docutis","Docutis","Docutis"],["about"]]
  ];
  function grouped(links) {
    const placed = new Set(groups.flatMap(([,ids])=>ids));
    const rest = [...links.keys()].filter(id=>!placed.has(id));
    return groups.map(([title,ids])=>[title && say(...title),(ids.length ? ids : rest).filter(id=>links.has(id))]);
  }
  function browse(saved) {
    open(saved ? say("Saved modules","Kaydedilen modüller","Gespeicherte Module") : say("All modules","Tüm modüller","Alle Module"));
    const list = make("div","ac-list");
    const filter = make("input","ac-filter");
    filter.type = "search";
    filter.placeholder = say("Find a module","Modül ara","Modul suchen");
    filter.setAttribute("aria-label",filter.placeholder);
    const base = $("#studioHome") ? "" : "index.html";
    const links = directory();
    function fill() {
      list.replaceChildren();
      for (const [title,ids] of grouped(links)) {
        const rows = [];
        for (const id of ids) {
          const label = links.get(id);
          if ((saved && !pins.has(id)) || !label.toLocaleLowerCase(root.lang).includes(filter.value.toLocaleLowerCase(root.lang))) continue;
          const row = make("div","ac-row");
          const a = make("a","",label);
          a.href = id === "consultation" ? "consultations.html" : id === "facharzt" ? "facharzt.html" : id === "guided" ? "guided.html" : id === "blick" ? "blickdiagnosen.html" : id === "vergleich" ? "vergleich.html" : id === "praxis" ? "praxis.html" : id === "scores" ? "scores.html" : id === "diagnosisPages" ? "diagnosis.html" : base + "#" + id;
          const pin = button("", () => {
            if (pins.has(id)) pins.delete(id); else pins.add(id);
            write("pins",[...pins].join(","));
            if (saved) fill(); else pin.setAttribute("aria-pressed",String(pins.has(id)));
          });
          pin.setAttribute("aria-pressed",String(pins.has(id)));
          pin.setAttribute("aria-label",say("Save","Kaydet","Speichern") + " · " + label);
          pin.append(glyph("saved"));
          row.append(a,pin);
          rows.push(row);
        }
        if (rows.length && title && !saved) list.append(make("h3","ac-group",title));
        list.append(...rows);
      }
      if (!list.childElementCount) list.append(make("p","",say("No modules here.","Burada henüz modül yok.","Keine Module vorhanden.")));
    }
    if (!saved) dialog.append(filter);
    dialog.append(list);
    if (saved) dialog.append(button(say("All modules","Tüm modüller","Alle Module"),()=>browse(false)));
    filter.oninput = fill;
    fill();
    if (!saved) filter.focus();
  }
  function apply() {
    root.classList.toggle("ac-dark", dark);
    if (!nav) return;
    const tools = make("div","ac-tools");
    tools.dataset.noTranslate = "";
    function tool(key,label,fn) {
      const b = button("",fn);
      b.title = label;
      b.setAttribute("aria-label",label);
      b.append(glyph(key));
      tools.append(b);
    }
    tool("search",say("Search conditions","Tanı ara","Diagnosen suchen"),()=>{
      if (!$("#studioHome")) { location.href = "index.html#searchPanel"; return; }
      $('.primary-links a[href="#searchPanel"]').click();
      requestAnimationFrame(()=>$("#searchInput")?.focus());
    });
    tool("saved",say("Saved modules","Kaydedilen modüller","Gespeicherte Module"),()=>browse(true));
    tool(dark?"sun":"moon",dark?say("Light mode","Açık tema","Heller Modus"):say("Dark mode","Koyu tema","Dunkler Modus"),()=>{
      dark = !dark;
      write("mode",dark?"dark":"light");
      apply();
      $(".ac-tools button:nth-child(3)").focus();
    });
    tool("menu",say("All modules","Tüm modüller","Alle Module"),()=>browse(false));
    $(".ac-tools",nav)?.remove();
    nav.append(tools);
    nav.classList.add("ac-ready");
  }
  apply();
  new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:["lang"]});
  all(".studio-path").forEach((a,i)=>a.prepend(glyph(["grid","search","book","guides"][i] || "book")));
  const papers = $("#sourceStudyDisclosure");
  const studyStyle = $("#studyStyle");
  if (papers && studyStyle) {
    const attach = () => {
      if (!papers.open) return;
      document.head.append(studyStyle.content.cloneNode(true));
      papers.removeEventListener("toggle", attach);
    };
    papers.addEventListener("toggle", attach);
    attach();
  }
  if (!main || !nav || !dialog.showModal) return;

  function visible(img) {
    return !img.closest('[hidden],[aria-hidden="true"]') && img.getClientRects().length && getComputedStyle(img).visibility === "visible";
  }
  function inspect(img) {
    if (!visible(img)) return;
    // Only already disclosed images from the same stage. Never query a case registry.
    const scope = img.closest(".case-pair-stage, .training-case");
    let photos = scope ? all(".case-figure img, .training-figure img",scope).filter(visible) : [img];
    if (img.closest(".media-gallery") && /case-33-(clinical|dermoscopy)\.jpg/.test(img.src)) {
      photos = all('img[src*="case-33-"]',img.closest(".media-gallery")).filter(visible);
    }
    if (photos.length !== 2 || !photos.includes(img)) photos = [img];
    const launchShared = () => {
      if (!window.DOCUTIS_VIEWER?.openModal) return false;
      const items = photos.map((source, idx) => ({
        id: source.dataset.imageId || source.getAttribute("src") || ("pro-" + idx),
        src: source.currentSrc || source.src,
        type: /dermoscopy/i.test(source.src || "") ? "dermoscopy" : "clinical",
        alt: source.alt,
        blindAlt: source.alt,
        label: photos.length === 2 ? say("Image " + (idx + 1), "Görsel " + (idx + 1), "Bild " + (idx + 1)) : undefined
      }));
      window.DOCUTIS_VIEWER.openModal(items, {
        title: "Docutis Pro",
        disclosed: !img.closest("[data-blind='1']"),
        initialIndex: Math.max(0, photos.indexOf(img))
      });
      return true;
    };
    if (launchShared()) return;
    if (window.DOCUTIS_LOAD_VIEWER) {
      window.DOCUTIS_LOAD_VIEWER().then(() => { if (!launchShared()) open("Docutis Pro", true); }).catch(() => {});
      return;
    }
    open("Docutis Pro", true);
    const frame = make("div", "ac-pan");
    const copy = make("img", "");
    copy.alt = img.alt;
    copy.src = img.currentSrc || img.src;
    frame.append(copy);
    dialog.append(frame);
  }
  function decorate(node) {
    if (node.nodeType !== 1) return;
    const images = node.tagName === "IMG" ? [node] : all("img",node);
    for (const img of images) {
      const figure = img.closest("figure");
      if (!figure || figure.closest("button,a,dialog") || $(".ac-view",figure) || img.hasAttribute("data-schematic-src")) continue;
      if (!img.closest(".media-item, .case-figure, .training-figure, .nail-figure, .nail-detail-figure, .contrast-photo, .pink-figure, .mimic-photo, .quiz-media, .gp-row, #sourceStudyApp")) continue;
      const b = button("Pro",()=>inspect(img),"ac-btn ac-view");
      b.dataset.noTranslate = "";
      b.prepend(glyph("full"));
      figure.append(b);
    }
  }
  decorate(main);
  new MutationObserver(records => {
    for (const change of records) change.addedNodes.forEach(decorate);
  }).observe(main,{childList:true,subtree:true});
})();
