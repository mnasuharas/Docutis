/* Presentation navigation only: clinical data, module state and review decisions stay in their own apps. */
(function () {
  "use strict";
  const home = document.getElementById("studioHome");
  if (!home) return;
  const previewMarkup = new Map([...document.querySelectorAll(".module-preview[data-for]")].map(preview => [preview, preview.innerHTML]));
  // Keep the static guide visible through slow or failed script loads.
  document.querySelectorAll(".module-preview[data-for]").forEach(preview => {
    const app = document.getElementById(preview.dataset.for);
    if (!app) return;
    const dismissWhenReady = () => {
      if (app.childElementCount || app.textContent.trim()) {
        preview.remove();
        observer.disconnect();
      }
    };
    const observer = new MutationObserver(dismissWhenReady);
    observer.observe(app, { childList: true, subtree: true, characterData: true });
    dismissWhenReady();
  });
  const tr = () => document.documentElement.lang === "tr";
  const say = (en, turkish, de) => tr() ? turkish : document.documentElement.lang === "de" ? (de || window.DOCUTIS_LOCALE.translate(en) || en) : en;
  const catalog = [
    { id: "focusModule", group: "learn", art: "mixed", title: ["Docutis Focus", "Docutis Focus", "Docutis Focus"], description: ["Image-first case practice across clinical, dermoscopic and verified paired lesions with structured reasoning.", "Klinik, dermoskopik ve doğrulanmış eşleşmiş lezyonlarda görüntü odaklı vaka pratiği ve yapılandırılmış açıklama.", "Bildzentriertes Falltraining mit klinischen, dermatoskopischen und geprüften Paaraufnahmen sowie strukturierter Erklärung."], tag: ["Image-first case practice", "Görüntü odaklı vaka pratiği", "Bildzentriertes Falltraining"] },
    { id: "trainingModule", group: "learn", alsoIn: ["patterns"], art: "mixed", title: ["One Lesion at a Time", "Her Seferinde Bir Lezyon"], description: ["Build an impression, open the available views, then compare with the source.", "İlk izlenimini seç, mevcut görüntüleri aç ve kaynakla karşılaştır."], tag: ["Mixed case practice", "Karma vaka çalışması"] },
    { id: "generalPracticeModule", group: "learn", art: "library", title: ["General Dermatology Practice", "Genel Dermatoloji Pratiği"], description: ["Practise context-only clinical cases by theme, then review stored teaching.", "Bağlam vakalarını temaya göre çalış, ardından kayıtlı öğretimi incele."], tag: ["Context case practice", "Bağlam vakası çalışması"] },
    { id: "caseModule", group: "learn", alsoIn: ["patterns"], art: "library", title: ["The Case Collection", "Vaka Koleksiyonu"], description: ["Start with twelve paired cases in five short lessons, or browse the full collection.", "Beş kısa derste 12 eşleşmiş vakayla başla veya tüm koleksiyona göz at."], tag: ["Guided & independent", "Yönlendirmeli ve bağımsız"] },
    { id: "patternLabModule", group: "patterns", art: "pattern", title: ["Pattern Recognition Lab", "Patern Tanıma Laboratuvarı", "Mustererkennungslabor"], description: ["Observe, identify, reveal, compare and transfer: one short path through the pattern exercises.", "Gözlemle, tanımla, tanıyı aç, karşılaştır ve uygula: patern çalışmaları için tek bir kısa yol.", "Betrachten, benennen, aufdecken, vergleichen, übertragen: ein kurzer Weg durch die Musterübungen."], tag: ["Five-step practice", "Beş adımlı çalışma", "Übung in fünf Schritten"] },
    { id: "patternContextModule", group: "patterns", art: "pattern", title: ["Pattern and Context", "Patern ve Bağlam"], description: ["Mark a dermoscopic finding and see how its significance changes with age, site and evolution.", "Dermoskopik bulguyu işaretle, anlamının yaşa, yerleşime ve değişim öyküsüne göre nasıl değiştiğini incele."], tag: ["Context in dermoscopy", "Dermoskopide bağlam"] },
    { id: "guidedPatternModule", group: "patterns", art: "pattern", title: ["Key Patterns in Real Images", "Gerçek Görüntülerde Önemli Paternler"], description: ["Compare two dermoscopy images and locate the structure before revealing the diagnosis.", "İki dermoskopi görüntüsünü karşılaştır, yapıyı bul ve ardından kaynak tanısını aç."], tag: ["Guided pattern lessons", "Rehberli patern dersleri"] },
    { id: "mimicModule", group: "patterns", art: "compare", title: ["Mimics and Diagnostic Traps", "Taklitçiler ve Tanısal Tuzaklar"], description: ["Describe real dermoscopy images before comparing clinical views and checking the source diagnosis.", "Gerçek dermoskopi görüntülerini tarif et, klinik görüntüleri karşılaştır ve kaynak tanısını incele."], tag: ["Eight case comparisons", "Sekiz vaka karşılaştırması"] },
    { id: "contrastLabModule", group: "patterns", art: "compare", title: ["Melanoma and Its Mimics", "Melanom ve Taklitçileri"], description: ["Compare two lesions and look closer at the region that changed your impression.", "İki lezyonu karşılaştır; izlenimini değiştiren bölgeyi yakından incele."], tag: ["Side-by-side comparisons", "Yan yana karşılaştırma"] },
    { id: "pinkCaseModule", group: "patterns", art: "vessels", title: ["Beyond Pigment", "Pigmentin Ötesinde"], description: ["Explore vessels and white structures in pink lesions, then add the clinical story.", "Pembe lezyonlarda damarları ve beyaz yapıları incele; ardından klinik öyküyü ekle."], tag: ["Pink lesions", "Pembe lezyonlar"] },
    { id: "subtleClueModule", group: "patterns", art: "clues", title: ["The Subtle Clue", "Silik İpucunu Fark Et"], description: ["Find a structure, mark its location and compare with a close mimic.", "Yapıyı bul, yerini işaretle ve yakın taklitçisiyle karşılaştır."], tag: ["Clues & counterexamples", "İpuçları ve karşı örnekler"] },
    { id: "patternModule", target: "patternExercise", group: "patterns", art: "pattern", title: ["Start with What You See", "Önce Gördüğünü Tarif Et"], description: ["Work through structures and vessel patterns before opening the diagnosis.", "Tanıyı açmadan önce yapıları ve damar paternlerini çalış."], tag: ["Pattern foundations", "Patern temelleri"] },
    { id: "inflammatoryCaseModule", group: "learn", art: "clues", title: ["Inflammatory and Paediatric Cases", "İnflamatuvar ve Pediatrik Vakalar"], description: ["Compare morphology and distribution in three short practice cases.", "Üç kısa vakada morfoloji ve dağılımı karşılaştır."], tag: ["Clinical reasoning", "Klinik akıl yürütme"] },
    { id: "hairnailCasesModule", group: "learn", art: "library", title: ["Hair and Nail Cases", "Saç ve Tırnak Vakaları", "Haar- und Nagelfälle"], description: ["Practise illustrated trichoscopy and onychoscopy cases with structured questions.", "Trikoskopi ve onikoskopi görüntüleriyle yapılandırılmış eğitim vakaları çalış.", "Bebilderte Trichoskopie- und Onychoskopie-Übungsfälle mit Fallfragen."], tag: ["Hair and nail cases", "Saç ve tırnak vakaları", "Haar- und Nagelfälle"] },
    { id: "quizModule", group: "learn", alsoIn: ["patterns"], art: "quiz", title: ["A Short Knowledge Check", "Kısa Bir Bilgi Çalışması"], description: ["Review morphology and clinical reasoning across inflammatory, acneiform, infectious and skin-cancer examples.", "İnflamatuvar, akneiform, enfeksiyöz ve deri kanseri örneklerinde morfoloji ve klinik akıl yürütmeyi tekrar et."], tag: ["Cross-condition quiz", "Farklı tanılardan kısa test"] }
  ];
  const CLINICAL_GUIDES_REGISTRY = Object.freeze([
    { id: "nailChangesModule", category: "clinical-guides", active: true, icon: "M7 20V9a5 5 0 0 1 10 0v11M9 20v-7a3 3 0 0 1 6 0v7M9 17.5a3 2 0 0 1 6 0M5 20h14", title: ["Nail Disorders", "Tırnak Hastalıkları", "Nagelerkrankungen"], description: ["Nail findings, onychoscopy and differential diagnosis.", "Tırnak bulguları, onikoskopi ve ayırıcı tanı.", "Nagelbefunde, Onychoskopie und Differenzialdiagnose."] },
    { id: "scalpHairModule", category: "clinical-guides", active: true, icon: "M3 16c4 0 5-2 9-2s5 2 9 2M8 14.5C7.5 10 9 6 12 3M12 14c0-4 1-7.5 3.5-10.5M16 14.5c0-3 .5-6 2.5-8.5M12 14v5a2 2 0 0 1-2 2", title: ["Hair and Scalp Disorders", "Saç ve Saçlı Deri Hastalıkları", "Haar- und Kopfhauterkrankungen"], description: ["Trichoscopy, alopecia and scalp findings.", "Trikoskopi, alopesi ve saçlı deri bulguları.", "Trichoskopie, Alopezie und Kopfhautbefunde."] },
    { id: "topicalGuideModule", category: "clinical-guides", active: true, icon: "M15 4l5 5-9.5 9.5L5 20l1.5-5.5L15 4zM13 6l5 5M4 20l-1 1M17.5 2.5l4 4-1.5 1.5-4-4z", title: ["Topical Therapy", "Topikal Tedavi", "Topische Therapie"], description: ["Corticosteroid potency classes, vehicle selection and fingertip units (FTU).", "Kortikosteroid güç sınıfları, taşıyıcı seçimi ve parmak ucu birimi (FTU).", "Kortikosteroid-Wirkstärken, Grundlagenwahl und Fingerspitzeneinheit (FTU)."] },
    { id: "decisionTreesModule", category: "clinical-guides", active: true, icon: "M9 3h6v3H9zM12 6v4M6 10h12M6 10v3M18 10v3M3 13h6v4H3zM15 13h6v4h-6zM6 17v3M18 17v3", title: ["Clinical Decision Trees", "Klinik Karar Ağaçları", "Klinische Entscheidungsbäume"], description: ["Systematic approach from clinical findings to differential diagnosis.", "Klinik bulgulardan ayırıcı tanıya sistematik yaklaşım.", "Systematischer Weg von klinischen Befunden zur Differenzialdiagnose."] }
  ]);
  window.DOCUTIS_GUIDES_REGISTRY = CLINICAL_GUIDES_REGISTRY;
  const reference = document.querySelector(".reference-library");
  const guidesHub = document.getElementById("clinicalGuidesModule");
  const screens = { home: [home], learn: [document.getElementById("learn")], patterns: [document.getElementById("patterns")], reference: [document.getElementById("searchPanel"), reference], guides: [guidesHub] };
  const guideModules = CLINICAL_GUIDES_REGISTRY.map(item => item.id);
  [...catalog.map(item => item.id), "atlasModule", "contrastiveModule", "dermoscopyAtlasModule", "evidenceStatus", "about", "nachsorgeModule", "inSituModule", "biopsyExcisionModule", ...guideModules].forEach(id => { screens[id] = [document.getElementById(id)]; });
  let current = "home", fromLab = false;
  function node(tag, content, parent, className) {
    const el = document.createElement(tag); if (content) el.textContent = content; if (className) el.className = className;
    if (parent) parent.appendChild(el); return el;
  }
  function translate() {
    const activeLang = document.documentElement.lang === "de" ? "de" : document.documentElement.lang === "tr" ? "tr" : "en";
    previewMarkup.forEach((markup, preview) => {
      if (!preview.isConnected) return;
      const localized = activeLang === "de" ? preview.dataset.de : activeLang === "tr" ? preview.dataset.previewTr : preview.dataset.previewEn;
      if (localized) {
        if (preview.dataset.previewLocale === activeLang) return;
        preview.replaceChildren();
        if (activeLang === "de" && preview.dataset.deTitle) node("h2", preview.dataset.deTitle, preview);
        node("p", localized, preview);
        preview.dataset.previewLocale = activeLang;
      } else if (preview.dataset.previewLocale) {
        preview.innerHTML = markup;
        delete preview.dataset.previewLocale;
      }
    });
    document.querySelectorAll("[data-en][data-tr]").forEach(el => {
      el.textContent = activeLang === "de" && el.hasAttribute("data-de")
        ? el.getAttribute("data-de")
        : say(el.getAttribute("data-en"), el.getAttribute("data-tr"));
    });
    document.querySelectorAll("[data-en-placeholder][data-tr-placeholder]").forEach(el => {
      el.setAttribute("placeholder", say(el.getAttribute("data-en-placeholder"), el.getAttribute("data-tr-placeholder"), el.getAttribute("data-de-placeholder")));
    });
    document.querySelectorAll("[data-en-alt][data-tr-alt]").forEach(el => {
      el.setAttribute("alt", say(el.getAttribute("data-en-alt"), el.getAttribute("data-tr-alt")));
    });
    document.querySelectorAll("[data-en-aria-label][data-tr-aria-label]").forEach(el => {
      el.setAttribute("aria-label", say(el.getAttribute("data-en-aria-label"), el.getAttribute("data-tr-aria-label"), el.getAttribute("data-de-aria-label")));
    });
    const statLabels = [[" condition records", " tanı kaydı"], [" clinical categories", " klinik kategori"], [" oncology follow-up protocols", " onkolojik takip protokolü"]];
    document.querySelectorAll("#libraryStats .stat-item > span").forEach((el, i) => { if (statLabels[i]) el.textContent = say(...statLabels[i]); });
    const stats = document.getElementById("libraryStats"); if (stats) stats.setAttribute("aria-label", say("Current reference coverage", "Güncel kapsam"));
    renderHubs(); renderGuidesHub(); toolbar();
  }
  const patternSections = [
    { featured: true, title: ["Start here", "Buradan başla", "Hier beginnen"], ids: ["patternLabModule"] },
    { title: ["Foundations", "Temeller", "Grundlagen"], ids: ["guidedPatternModule", "patternModule", "patternContextModule", "subtleClueModule"] },
    { title: ["Comparisons", "Karşılaştırmalar", "Vergleiche"], ids: ["contrastLabModule", "mimicModule", "pinkCaseModule"] },
    { title: ["Case practice", "Vaka pratiği", "Fallpraxis"], ids: ["trainingModule", "caseModule", "quizModule"] }
  ];
  // Decorative line icons. The adjacent text supplies each link's accessible name.
  const coursePaths = {
    focusModule: "M12 3V6M12 18V21M3 12H6M18 12H21M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8Z",
    trainingModule: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M12 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    generalPracticeModule: "M3 7h18v13H3zM8 7V4h8v3M9 13.5h6M12 10.5v6",
    caseModule: "M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5",
    inflammatoryCaseModule: "M2 12h5l3-8 4 16 3-8h5",
    hairnailCasesModule: "M7 20V10a5 5 0 0 1 10 0v10M9 16.5a3 2 0 0 1 6 0M12 3v3M8 4.5l1.5 2M16 4.5l-1.5 2",
    quizModule: "M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6",
    patternLabModule: "M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10",
    patternContextModule: "M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
    guidedPatternModule: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    mimicModule: "M15 12a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0M22 12a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0",
    contrastLabModule: "M3 5h7v14H3zM14 5h7v14h-7zM17.5 9v6",
    pinkCaseModule: "M12 21v-8L6 7V3M6 7H2M12 13l6-6V3M18 7h4M12 17l5-4h4",
    subtleClueModule: "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z",
    patternModule: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"
  };
  function svgIcon(pathData) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", pathData);
    svg.appendChild(path);
    return svg;
  }
  function courseIcon(id) {
    return svgIcon(coursePaths[id]);
  }
  function renderGuidesHub() {
    if (!guidesHub) return;
    guidesHub.replaceChildren();
    node("p", "DOCUTIS / " + say("GUIDES", "REHBERLER", "LEITFÄDEN"), guidesHub, "eyebrow");
    const title = node("h2", say("Clinical Guides", "Klinik Rehberler", "Klinische Leitfäden"), guidesHub);
    title.id = "clinicalGuidesTitle";
    title.tabIndex = -1;
    node("p", say(
      "Structured reference guides for nails, hair and scalp, topical therapy and clinical decision trees.",
      "Tırnak, saç ve saçlı deri, topikal tedavi ve klinik karar ağaçları için yapılandırılmış başvuru rehberleri.",
      "Strukturierte Leitfäden zu Nägeln, Haaren und Kopfhaut, topischer Therapie und klinischen Entscheidungsbäumen."
    ), guidesHub, "studio-hub-intro");
    const grid = node("div", "", guidesHub, "guides-grid");
    CLINICAL_GUIDES_REGISTRY.filter(item => item.active).forEach(item => {
      const card = node("a", "", grid, "guide-card");
      card.href = "#" + item.id;
      card.dataset.guideId = item.id;
      const iconWrap = node("span", "", card, "guide-card-icon");
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(svgIcon(item.icon));
      const copy = node("span", "", card, "guide-card-copy");
      node("h3", say(...item.title), copy);
      node("p", say(...item.description), copy);
      const arrow = node("span", "→", card, "guide-card-arrow");
      arrow.setAttribute("aria-hidden", "true");
    });
  }
  function renderHubs() {
    ["learn", "patterns"].forEach(group => {
      const hub = document.getElementById(group); hub.replaceChildren();
      node("p", "DOCUTIS / " + (group === "learn" ? say("PRACTICE", "PRATİK") : say("DERMOSCOPY", "DERMOSKOPİ")), hub, "eyebrow");
      const title = node("h2", group === "learn" ? say("Clinical Cases", "Klinik Vakalar") : say("Dermoscopy Patterns", "Dermoskopi Paternleri"), hub); title.tabIndex = -1;
      node("p", group === "learn" ? say("Choose an exercise to practise clinical reasoning.", "Klinik akıl yürütmeyi çalışmak için bir egzersiz seç.") : say("Identify structures in real images and compare lesions that look alike.", "Gerçek görüntülerde yapıları tanı ve birbirine benzeyen lezyonları karşılaştır."), hub, "studio-hub-intro");
      const items = catalog.filter(item => item.group === group).concat(catalog.filter(item => item.alsoIn?.includes(group)));
      const addCard = (grid, item) => {
        const card = node("a", "", grid, "studio-course"); card.href = "#" + (item.target || item.id);
        card.className += " art-" + item.art;
        const copy = node("div", "", card, "studio-course-copy");
        const tag = node("p", say(...item.tag), copy, "studio-course-tag");
        tag.prepend(courseIcon(item.id));
        node("h3", say(...item.title), copy); node("p", say(...item.description), copy);
        node("span", say("Open practice →", "Eğitimi aç →"), copy, "studio-course-action");
        return card;
      };
      if (group !== "patterns") {
        const grid = node("div", "", hub, "studio-course-grid");
        items.forEach(item => addCard(grid, item));
      } else {
        const used = new Set();
        patternSections.forEach(section => {
          const members = section.ids.map(id => items.find(item => item.id === id)).filter(Boolean);
          if (!members.length) return;
          const block = node("section", "", hub, "studio-course-section" + (section.featured ? " is-featured" : ""));
          node("h3", say(...section.title), block, "studio-course-section-title");
          const grid = node("div", "", block, "studio-course-grid");
          members.forEach(item => { used.add(item.id); addCard(grid, item); });
        });
        const rest = items.filter(item => !used.has(item.id));
        if (rest.length) { const grid = node("div", "", hub, "studio-course-grid"); rest.forEach(item => addCard(grid, item)); }
      }
      const utility = node("div", "", hub, "studio-utility-links");
      [["evidenceStatus", "Review Status & Sources", "İnceleme Durumu ve Kaynaklar"]].forEach(([id, en, turkish]) => { const a = node("a", say(en, turkish) + " →", utility); a.href = "#" + id; });
    });
  }
  function redirectLegacyFollowUp() {
    try {
      const url = new URL(window.location.href);
      if (!url.searchParams.has("nachsorge")) url.searchParams.set("nachsorge", "cutaneous-melanoma");
      url.hash = "#nachsorgeModule";
      if (window.history && typeof window.history.replaceState === "function") window.history.replaceState(window.history.state, "", url.href);
    } catch (error) { /* Keep the current address. */ }
    return "nachsorgeModule";
  }
  function route(hash) {
    const id = String(hash || "").replace(/^#/, "");
    // The retired follow-up page address now lives in Follow-Up (Tümör Takibi).
    if (id === "followUpModule") return redirectLegacyFollowUp();
    if ((id === "" || id === "nachsorgeModule") && new URL(window.location.href).searchParams.has("nachsorge")) return "nachsorgeModule";
    if ((id === "" || id === "inSituModule") && new URL(window.location.href).searchParams.has("insitu")) return "inSituModule";
    if ((id === "" || id === "focusModule") && new URL(window.location.href).searchParams.has("focusCase")) return "focusModule";
    if ((id === "" || id === "contrastiveModule") && new URL(window.location.href).searchParams.has("compare")) return "contrastiveModule";
    if ((id === "" || id === "dermoscopyAtlasModule") && new URL(window.location.href).searchParams.has("pattern")) return "dermoscopyAtlasModule";
    if (id === "atlasModule" || id.startsWith("atlas-sec-")) return "atlasModule";
    if (["mainContent", "studioHome", "pageTitle"].includes(id)) return "home";
    if (id === "clinicalGuidesModule" || id === "guides") return "guides";
    if (id === "patternExercise") return "patternModule";
    if (id === "searchPanel" || id === "conditionsTitle" || id === "cards" || id === "details" || id.startsWith("detail-") || id.startsWith("category-")) return "reference";
    if (screens[id]) return id;
    const target = id && document.getElementById(id);
    if (target) { for (const [name, elements] of Object.entries(screens)) if (elements.some(el => el && el.contains(target))) return name; }
    return new URL(window.location.href).searchParams.has("condition") ? "reference" : "home";
  }
  function navSectionFor(name) {
    if (name === "guides" || guideModules.includes(name)) return "guides";
    if (name === "atlasModule") return "reference";
    if (name === "contrastiveModule" || name === "dermoscopyAtlasModule") return "patterns";
    return catalog.find(item => item.id === name)?.group || name;
  }
  function toolbar() {
    const bar = document.getElementById("studioToolbar"), back = document.getElementById("studioBack"), label = document.getElementById("studioScreenLabel");
    bar.hidden = ["home", "learn", "patterns", "guides"].includes(current);
    const search = (window.location && window.location.search) || "";
    const fromBlick = typeof URLSearchParams === "function"
      ? new URLSearchParams(search).get("from") === "blick"
      : /(?:^\?|&)from=blick(?:&|$)/.test(search);
    if (fromBlick) {
      let resume = document.getElementById("blickReturn");
      if (!resume) {
        resume = document.createElement("a");
        resume.id = "blickReturn";
        resume.href = "blickdiagnosen.html#resume";
        bar.style.flexWrap = "wrap";
        bar.appendChild(resume);
      }
      resume.textContent = say("← Back to Blickdiagnosen", "← Klinikten Tanıya bölümüne dön", "← Zurück zu Blickdiagnosen");
    } else document.getElementById("blickReturn")?.remove();
    const item = catalog.find(item => item.id === current), guideItem = CLINICAL_GUIDES_REGISTRY.find(g => g.id === current);
    const group = guideItem ? "guides" : current === "atlasModule" ? "reference" : (current === "contrastiveModule" || current === "dermoscopyAtlasModule") ? "patterns" : (item ? item.group : "home");
    back.href = group === "guides" ? "#clinicalGuidesModule" : group === "reference" ? "#searchPanel" : group === "home" ? "#mainContent" : "#" + group;
    back.textContent = group === "guides"
      ? say("← Clinical Guides", "← Klinik Rehberler", "← Klinische Leitfäden")
      : group === "reference"
        ? say("← Diagnoses", "← Tanılar", "← Diagnosen")
        : group === "home" ? say("← Home", "← Ana Sayfa", "← Start") : group === "learn" ? say("← Case Studio", "← Vaka Eğitimleri") : say("← Pattern Studio", "← Patern Eğitimleri");
    // An exercise opened from the Pattern Recognition Lab offers the way back to it, until the reader picks another section.
    if (current === "patternLabModule") fromLab = true;
    else if (current === "patterns" || group !== "patterns") fromLab = false;
    else if (fromLab) {
      back.href = "#patternLabModule";
      back.textContent = "← " + say(...catalog.find(entry => entry.id === "patternLabModule").title);
    }
    label.textContent = item ? say(...item.tag) : guideItem ? say(...guideItem.title) : current === "guides" ? say("Clinical Guides", "Klinik Rehberler", "Klinische Leitfäden") : current === "atlasModule" ? "Docutis Atlas" : current === "contrastiveModule" ? say("Contrastive Learning", "Karşılaştırmalı Öğrenme", "Kontrastives Lernen") : current === "dermoscopyAtlasModule" ? say("Dermoscopy Atlas", "Dermoskopi Atlası", "Dermatoskopie-Atlas") : current === "reference" ? say("Search diagnoses", "Tanı Ara", "Diagnose suchen") : current === "nachsorgeModule" ? say("Follow-Up", "Tümör Takibi") : current === "inSituModule" ? say("In Situ Hunter", "In Situ Avcısı") : current === "biopsyExcisionModule" ? say("Biopsy & Excision", "Biyopsi ve Eksizyon") : say("About & Evidence", "Proje ve Kanıtlar");
    const title = document.getElementById("studioScreenTitle");
    if (title) {
      // Every screen except the landing page needs one level-1 heading.
      title.textContent = current === "learn" ? say("Case Studio", "Vaka Eğitimleri") : current === "patterns" ? say("Pattern Studio", "Patern Eğitimleri") : label.textContent;
      title.hidden = current === "home";
    }
    if (current === "nachsorgeModule") document.title = say("Follow-Up | Docutis", "Tümör Takibi | Docutis");
    else if (current === "focusModule" || current === "atlasModule" || current === "contrastiveModule" || current === "dermoscopyAtlasModule") {
      document.title = current === "focusModule" ? "Docutis Academy · Focus" : current === "atlasModule" ? "Docutis Academy · Atlas" : current === "contrastiveModule" ? "Docutis Academy · Contrastive" : "Docutis Academy · Dermoscopy Atlas";
    } else if (document.documentElement.lang === "de" && (guideModules.includes(current) || current === "hairnailCasesModule" || current === "guides")) {
      const moduleTitle = current === "hairnailCasesModule"
        ? say("Hair and Nail Cases", "Saç ve Tırnak Vakaları", "Haar- und Nagelfalltraining")
        : label.textContent;
      document.title = moduleTitle + " | Docutis";
    } else if (current === "patternLabModule") document.title = say(...item.title) + " | Docutis";
    else document.title = say("Docutis | Dermatology Reference Toolkit", "Docutis | Dermatoloji Eğitim ve Başvuru Kaynağı");
  }
  const caseGroups = {
    caseModule: ["cases"],
    trainingModule: ["training"],
    generalPracticeModule: ["practice"],
    patternModule: ["pattern"],
    subtleClueModule: ["clues"],
    contrastLabModule: ["contrast"],
    pinkCaseModule: ["pink"],
    patternContextModule: ["context"],
    mimicModule: ["mimic"],
    guidedPatternModule: ["lessons"]
  };
  const caseViews = new Set(Object.keys(caseGroups));
  const loadedCaseViews = new Set();
  function prepareCaseScreen(screen, name) {
    if (!screen || loadedCaseViews.has(name) || !window.DOCUTIS_LOAD_CASES || screen.querySelector(".studio-case-loading")) return;
    const status = node("div", "", screen, "studio-case-loading");
    status.setAttribute("role", "status");
    const load = () => {
      status.textContent = say("Loading case exercises…", "Vaka eğitimleri yükleniyor…");
      window.DOCUTIS_LOAD_CASES(caseGroups[name]).then(() => {
        loadedCaseViews.add(name);
        status.remove();
      }, () => {
        status.textContent = say("The case exercises could not load.", "Vaka eğitimleri yüklenemedi.");
        const retry = node("button", say("Retry", "Tekrar dene"), status, "filter-button");
        retry.type = "button";
        retry.addEventListener("click", load);
      });
    };
    load();
  }

  function prepareInSituScreen(screen) {
    if (!screen || !window.DOCUTIS_LOAD_INSITU) return;
    const holder = screen.querySelector("#inSituApp");
    if (holder && !holder.firstChild) {
      const status = node("p", say("Loading In Situ Hunter…", "In Situ Avcısı yükleniyor…"), holder, "insitu-status");
      status.setAttribute("role", "status");
    }
    window.DOCUTIS_LOAD_INSITU().catch(() => {
      if (holder && !holder.querySelector("button")) {
        holder.replaceChildren();
        node("p", say("In Situ Hunter could not load.", "In Situ Avcısı yüklenemedi."), holder, "insitu-status").setAttribute("role", "status");
        const retry = node("button", say("Retry", "Tekrar dene"), holder, "filter-button");
        retry.type = "button";
        retry.addEventListener("click", () => { holder.replaceChildren(); prepareInSituScreen(screen); });
      }
    });
  }

  function prepareLazyScreen(screen, holderSel, loader, loadingText, failText) {
    if (!screen || !loader) return;
    const holder = screen.querySelector(holderSel);
    if (holder && !holder.firstChild) node("p", loadingText, holder, "insitu-status").setAttribute("role", "status");
    loader().catch(() => {
      if (!holder || holder.querySelector("button")) return;
      holder.replaceChildren();
      node("p", failText, holder, "insitu-status").setAttribute("role", "status");
      const retry = node("button", say("Retry", "Tekrar dene", "Erneut versuchen"), holder, "filter-button");
      retry.type = "button";
      retry.addEventListener("click", () => { holder.replaceChildren(); prepareLazyScreen(screen, holderSel, loader, loadingText, failText); });
    });
  }
  const lazyScreens = {
    patternLabModule: ["#patternLabApp", "DOCUTIS_LOAD_PATTERN_LAB", ["Loading…", "Yükleniyor…", "Wird geladen…"], ["The Pattern Recognition Lab could not load.", "Patern Tanıma Laboratuvarı yüklenemedi.", "Das Mustererkennungslabor konnte nicht geladen werden."]],
    focusModule: ["#focusApp", "DOCUTIS_LOAD_FOCUS", ["Loading Docutis Focus…", "Docutis Focus yükleniyor…", "Docutis Focus wird geladen…"], ["Docutis Focus could not load.", "Docutis Focus yüklenemedi.", "Docutis Focus konnte nicht geladen werden."]],
    atlasModule: ["#atlasApp", "DOCUTIS_LOAD_ATLAS", ["Loading Docutis Atlas…", "Docutis Atlas yükleniyor…", "Docutis Atlas wird geladen…"], ["Docutis Atlas could not load.", "Docutis Atlas yüklenemedi.", "Docutis Atlas konnte nicht geladen werden."]],
    contrastiveModule: ["#contrastiveApp", "DOCUTIS_LOAD_CONTRASTIVE", ["Loading contrastive comparisons…", "Karşılaştırmalı analiz yükleniyor…", "Kontrastive Vergleiche werden geladen…"], ["Contrastive comparisons could not load.", "Karşılaştırmalı analiz yüklenemedi.", "Kontrastive Vergleiche konnten nicht geladen werden."]],
    dermoscopyAtlasModule: ["#dermoscopyAtlasApp", "DOCUTIS_LOAD_DERM_ATLAS", ["Loading Interactive Dermoscopy Atlas…", "İnteraktif Dermoskopi Atlası yükleniyor…", "Interaktiver Dermatoskopie-Atlas wird geladen…"], ["Dermoscopy Atlas could not load.", "Dermoskopi Atlası yüklenemedi.", "Dermatoskopie-Atlas konnte nicht geladen werden."]],
    biopsyExcisionModule: ["#biopsyExcisionApp", "DOCUTIS_LOAD_BIOPSY", ["Loading Biopsy & Excision…", "Biyopsi ve Eksizyon yükleniyor…"], ["Biopsy & Excision could not load.", "Biyopsi ve Eksizyon yüklenemedi."]],
    nailChangesModule: ["#nailChangesApp", "DOCUTIS_LOAD_NAILS", ["Loading Nail Changes…", "Tırnak Değişiklikleri yükleniyor…", "Nagelveränderungen werden geladen…"], ["Nail Changes could not load.", "Tırnak Değişiklikleri yüklenemedi.", "Nagelveränderungen konnten nicht geladen werden."]],
    scalpHairModule: ["#scalpHairApp", "DOCUTIS_LOAD_HAIR", ["Loading Scalp & Hair…", "Saçlı Deri ve Saç Hastalıkları yükleniyor…", "Kopfhaut & Haare werden geladen…"], ["Scalp & Hair could not load.", "Saçlı Deri ve Saç Hastalıkları yüklenemedi.", "Kopfhaut & Haare konnten nicht geladen werden."]],
    hairnailCasesModule: ["#hairnailCasesApp", "DOCUTIS_LOAD_HAIRNAIL_CASES", ["Loading Hair & Nail Cases…", "Saç ve Tırnak Vakaları yükleniyor…", "Haar- und Nagelfälle werden geladen…"], ["Could not load Hair & Nail Cases.", "Saç ve Tırnak Vakaları yüklenemedi.", "Haar- und Nagelfälle konnten nicht geladen werden."]],
    topicalGuideModule: ["#topicalGuideApp", "DOCUTIS_LOAD_TOPICAL_GUIDE", ["Loading…", "Yükleniyor…"], ["Load failed.", "Yüklenemedi."]],
    decisionTreesModule: ["#decisionTreesApp", "DOCUTIS_LOAD_DECISION_TREES", ["Loading…", "Yükleniyor…"], ["Load failed.", "Yüklenemedi."]],
    nachsorgeModule: ["#nachsorgeResult", "DOCUTIS_LOAD_NACHSORGE", ["Loading Follow-Up…", "Tümör Takibi yükleniyor…", "Nachsorge wird geladen…"], ["Follow-Up could not load.", "Tümör Takibi yüklenemedi.", "Nachsorge konnte nicht geladen werden."]]
  };

  function show(name, focus = false, targetId, options = {}) {
    current = name;
    Object.entries(screens).forEach(([key, elements]) => elements.forEach(el => { if (el) el.hidden = key !== name; }));
    document.body.dataset.studioView = name;
    const activeSection = navSectionFor(name);
    document.querySelectorAll(".primary-links a").forEach(a => {
      const belongs = a.getAttribute("data-studio-nav") || (a.getAttribute("href") === "#about" ? "about" : "");
      if (belongs === activeSection) {
        a.setAttribute("aria-current", "page");
        a.scrollIntoView?.({ block: "nearest", inline: "nearest" });
      } else {
        a.removeAttribute("aria-current");
      }
    });
    document.querySelectorAll(".bottom-tabs a").forEach(a => {
      if (a.getAttribute("data-studio-nav") === activeSection) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    toolbar();
    if (caseViews.has(name)) prepareCaseScreen(screens[name]?.[0], name);
    if (name === "inSituModule") prepareInSituScreen(screens[name]?.[0]);
    if (lazyScreens[name]) {
      const [sel, fn, loadMsg, failMsg] = lazyScreens[name];
      prepareLazyScreen(screens[name]?.[0], sel, window[fn], say(...loadMsg), say(...failMsg));
    }
    if (name === "focusModule" && window.DOCUTIS_FOCUS?.render) window.DOCUTIS_FOCUS.render();
    if (name === "atlasModule" && window.DOCUTIS_ATLAS?.render) window.DOCUTIS_ATLAS.render();
    if (name === "contrastiveModule" && window.DOCUTIS_CONTRASTIVE?.render) window.DOCUTIS_CONTRASTIVE.render();
    if (name === "dermoscopyAtlasModule" && window.DOCUTIS_DERM_ATLAS?.render) window.DOCUTIS_DERM_ATLAS.render();
    if (name === "hairnailCasesModule" && window.DOCUTIS_HAIRNAIL_APP?.syncFromUrl) window.DOCUTIS_HAIRNAIL_APP.syncFromUrl();
    if (name === "reference") {
      window.DOCUTIS_LOAD_REFERENCE?.().catch(() => {});
      if (window.DOCUTIS_LOAD_CASES && !window.DOCUTIS_CASE_INDEX) {
        window.DOCUTIS_LOAD_CASES(["index"]).then(() => window.DOCUTIS_REFRESH_CASE_COUNTS?.()).catch(() => {});
      }
      if (document.documentElement?.lang === "tr") window.DOCUTIS_LOAD_LOCALE?.().catch(() => {});
      if (options.fromHistory && window.DOCUTIS_RESTORE_REFERENCE_CONTEXT) {
        window.DOCUTIS_RESTORE_REFERENCE_CONTEXT();
      }
    }
    if (focus) {
      const target = document.getElementById(targetId) || screens[name]?.find(Boolean);
      if (target) {
        const destination = target.matches(".studio-hub") ? target.querySelector("h2") || target : target;
        destination.tabIndex = -1;
        try { destination.focus({ preventScroll: true }); } catch (error) { destination.focus(); }
        target.scrollIntoView({ block: "start", behavior: "auto" });
      }
    }
  }
  function navigate(hash, focus = true) {
    const name = route(hash), id = hash.replace(/^#/, ""), url = new URL(window.location.href);
    url.hash = hash;
    if (name !== "reference" && name !== "atlasModule") url.searchParams.delete("condition");
    if (name !== "nachsorgeModule") url.searchParams.delete("nachsorge");
    if (name !== "inSituModule") url.searchParams.delete("insitu");
    if (name !== "focusModule") url.searchParams.delete("focusCase");
    if (name !== "contrastiveModule") url.searchParams.delete("compare");
    if (name !== "dermoscopyAtlasModule") url.searchParams.delete("pattern");
    if (name !== "hairnailCasesModule") url.searchParams.delete("hairnailDomain");
    if (url.href !== window.location.href) window.history.pushState(window.history.state, "", url.href);
    show(name, focus, id === "mainContent" ? "studioHome" : id);
  }
  function initialize() {
    translate(); show(route(window.location.hash));
    // Capture reveals the destination before other handlers move focus into it.
    document.addEventListener("click", event => {
      if (event.button > 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]"); if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      if (link.matches(".skip-link")) { event.preventDefault(); show(current, true, screens[current]?.find(Boolean)?.id); return; }
      const href = link.getAttribute("href"); if (!href) return;
      if (href.startsWith("?hairnailDomain=")) {
        event.preventDefault();
        const url = new URL(href, window.location.href);
        if (url.href !== window.location.href) window.history.pushState(window.history.state, "", url.href);
        show("hairnailCasesModule", true, "hairnailCasesModule");
        return;
      }
      if (!href.startsWith("#")) return;
      const id = href.slice(1);
      if (!(screens[id] || ["mainContent", "studioHome", "pageTitle", "clinicalGuidesModule", "guides", "searchPanel", "patternExercise", "conditionsTitle", "cards", "details"].includes(id))) return;
      event.preventDefault(); navigate(href, !link.matches(".learning-path-link, .learning-path-launch"));
    }, true);
    document.addEventListener("keydown", event => {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !["INPUT", "TEXTAREA", "SELECT"].includes(event.target?.tagName) && !event.target?.isContentEditable) navigate("#searchPanel", false);
    }, true);
    window.addEventListener("hashchange", () => show(route(window.location.hash), true, window.location.hash.slice(1)));
    window.addEventListener("popstate", () => show(route(window.location.hash), true, window.location.hash.slice(1), { fromHistory: true }));
    // Supplemental papers are downloaded only when their disclosure is opened.
    const papers = document.getElementById("sourceStudyDisclosure");
    let papersLoading = false;
    let papersLoaded = false;
    const loadPapers = () => {
      if (!papers?.open || papersLoading || papersLoaded || !window.DOCUTIS_LOAD_CASES) return;
      papersLoading = true;
      const holder = document.getElementById("sourceStudyApp");
      const status = node("p", say("Loading case studies…", "Kaynaklı vakalar yükleniyor…"), holder);
      status.setAttribute("role", "status");
      window.DOCUTIS_LOAD_CASES(["sources"]).then(() => {
        papersLoaded = true;
        status.remove();
      }, () => {
        status.textContent = say("Case studies could not load.", "Kaynaklı vakalar yüklenemedi.");
        const retry = node("button", say("Retry", "Tekrar dene"), status, "filter-button");
        retry.type = "button";
        retry.addEventListener("click", () => { status.remove(); loadPapers(); });
      }).finally(() => { papersLoading = false; });
    };
    if (papers) papers.addEventListener("toggle", loadPapers);
    const language = document.getElementById("docutisLanguage"); if (language) language.addEventListener("change", translate);
  }
  window.addEventListener("docutis:locale-ready", translate);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize); else initialize();
})();
