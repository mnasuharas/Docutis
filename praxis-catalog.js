(function () {
  "use strict";

  const root = document.getElementById("praxisCatalogApp");
  const language = document.getElementById("praxisLanguage");
  const { chapters, handouts, handoutFor, mountChapter, mountOnlyHandout } = window.DOCUTIS_PRAXIS;
  const titlesTr = window.DOCUTIS_PRAXIS_TITLES_TR || { chapters: {}, conditions: {} };
  const titlesEn = () => window.DOCUTIS_PRAXIS_TITLES_EN || {};
  const conditionById = id => window.DOCUTIS_DATA.diseases.find(disease => disease.id === id);
  let outpatientRequest;
  const params = new URLSearchParams(window.location.search);
  const chapterId = params.get("chapter");
  const handoutId = params.get("handout");
  const handoutList = params.get("view") === "handouts";
  let query = "";
  try {
    const saved = localStorage.getItem("docutis-language");
    language.value = saved === "en" || saved === "de" ? saved : "tr";
  } catch (error) { language.value = "tr"; }

  const deChrome = {
    "Docutis · Practice": "Docutis · Praxis",
    "Practice archive of treatment considerations for German dermatology. Educational draft pending clinician review.": "Praxisarchiv mit Behandlungsüberlegungen für die Dermatologie in Deutschland. Lehrentwurf, ärztliche Prüfung ausstehend.",
    "Language": "Sprache",
    "Primary navigation": "Hauptnavigation",
    "Open-source project links": "Links zum Open-Source-Projekt",
    "Skip to content": "Zum Inhalt springen",
    "Practice Catalogue": "Praxisverzeichnis",
    "Clinician previews. Distribution awaits physician review.": "Vorschau für Ärztinnen und Ärzte. Die Weitergabe wartet auf ärztliche Prüfung.",
    "Treatment considerations, red flags and sources for German dermatology practice.": "Behandlungsüberlegungen, Warnzeichen und Quellen für die dermatologische Praxis in Deutschland.",
    "Practice": "Praxis",
    "Chapters": "Kapitel",
    "Patient Information": "Patienteninformation",
    "Search by diagnosis or topic": "Nach Diagnose oder Thema suchen",
    " results": " Ergebnisse",
    "The requested entry was not found.": "Der angeforderte Eintrag wurde nicht gefunden.",
    "← All Practice Chapters": "← Alle Praxiskapitel",
    "Related Docutis Reference Pages": "Zugehörige Docutis-Nachschlageeinträge",
    "← All Patient Notes": "← Alle Patientenhinweise",
    "Topical Therapy & Corticosteroid Guide": "Leitfaden topische Therapie und Glukokortikosteroide",
    "Interactive Clinical Decision Trees": "Interaktive klinische Entscheidungsbäume"
  };
  // Same labels as the main site's top navigation, so the two pages read as one site.
  const navLabels = {
    practice: ["Practice", "Poliklinik", "Praxis"],
    home: ["Home", "Ana Sayfa", "Startseite"],
    cases: ["Cases", "Vakalar", "Fälle"],
    patterns: ["Patterns", "Paternler", "Muster"],
    insitu: ["In Situ Hunter", "In Situ Avcısı", "In-Situ-Trainer"],
    followup: ["Follow-Up", "Tümör Takibi", "Nachsorge"],
    biopsy: ["Biopsy & Excision", "Biyopsi ve Eksizyon", "Biopsie & Exzision"],
    reference: ["Reference", "Tanı Rehberi", "Nachschlagewerk"],
    scores: ["Scores", "Skorlar", "Scores"],
    about: ["About", "Hakkında", "Über Docutis"]
  };
  const say = (en, tr) => language.value === "tr" ? tr : language.value === "de" ? (deChrome[en] || en) : en;
  function localize() {
    document.documentElement.lang = language.value;
    document.title = say("Docutis · Practice", "Docutis · Poliklinik Rehberi");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", say(
      "Practice archive of treatment considerations for German dermatology. Educational draft pending clinician review.",
      "Dermatoloji polikliniği için tanı, tedavi ve takip notları; hekim incelemesi bekleyen eğitim taslakları ve hasta bilgilendirme metinleri."
    ));
    document.getElementById("praxisLanguageLabel").textContent = say("Language", "Dil");
    language.setAttribute("aria-label", say("Language", "Dil"));
    const code = document.querySelector(".language-code");
    if (code) code.textContent = language.value.toUpperCase();
    const index = language.value === "tr" ? 1 : language.value === "de" ? 2 : 0;
    for (const item of document.querySelectorAll("[data-nav]")) item.textContent = navLabels[item.dataset.nav][index];
    document.getElementById("praxisNav").setAttribute("aria-label", say("Primary navigation", "Ana gezinme"));
    document.querySelector(".nav-oss")?.setAttribute("aria-label", say("Open-source project links", "Açık kaynak proje bağlantıları"));
    document.getElementById("praxisSkipLink").textContent = say("Skip to content", "İçeriğe geç");
    const footerDisc = document.getElementById("praxisFooterDisclaimer");
    if (footerDisc) {
      footerDisc.textContent = language.value === "de"
        ? "Nur zu Bildungszwecken; ersetzt keine ärztliche Diagnose oder Behandlung."
        : language.value === "tr"
          ? "Eğitim amaçlıdır; tanı ve tedavinin yerini tutmaz."
          : "For educational purposes only; not a substitute for diagnosis or treatment.";
    }
  }

  function add(parent, tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    parent.appendChild(node);
    return node;
  }

  function link(parent, title, href, lang) {
    const a = add(parent, "a", title);
    a.href = href;
    if (lang) a.lang = lang;
    return a;
  }

  function normalize(text) {
    return text.toLowerCase().replace(/ß/g, "ss").replace(/ı/g, "i")
      .normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  }

  function showDirectory() {
    const entries = handoutList ? Object.entries(handouts).sort((a, b) =>
      parseInt(a[1].page, 10) - parseInt(b[1].page, 10)) : Object.entries(chapters);
    const hero = add(root, "section", "", "praxis-hero");
    add(hero, "p", say("Practice", "Poliklinik"), "eyebrow").setAttribute("aria-hidden", "true");
    add(hero, "h1", handoutList ? say("Patient Information", "Hasta Bilgilendirme")
      : say("Practice Catalogue", "Poliklinik Rehberi"));
    add(hero, "p", handoutList
      ? say("Clinician previews. Distribution awaits physician review.", "Hekim önizlemeleri. Hasta dağıtımı için hekim onayı bekleniyor.")
      : say("Treatment considerations, red flags and sources for German dermatology practice.", "Almanya’da dermatoloji polikliniğinde tanı, tedavi ve takip için kısa bilgiler, alarm bulguları ve kaynaklar."), "studio-lead");
    const tabs = add(root, "nav", "", "praxis-catalog-tabs");
    tabs.setAttribute("aria-label", say("Practice", "Poliklinik"));
    const chapterTab = link(tabs, say("Chapters", "Hastalıklar") + " · " + Object.keys(chapters).length, "praxis.html");
    const handoutTab = link(tabs, say("Patient Information", "Hasta Bilgilendirme") + " · " + Object.keys(handouts).length, "praxis.html?view=handouts");
    (handoutList ? handoutTab : chapterTab).setAttribute("aria-current", "page");

    if (!handoutList) {
      const tools = add(root, "nav", "", "praxis-tool-links");
      tools.setAttribute("aria-label", language.value === "de" ? "Praxiswerkzeuge" : language.value === "tr" ? "Poliklinik araçları" : "Practice tools");
      link(tools, say("Topical Therapy & Corticosteroid Guide", "Topikal Tedavi ve Kortikosteroid Rehberi"), "index.html#topicalGuideModule");
      link(tools, say("Interactive Clinical Decision Trees", "Etkileşimli Klinik Karar Ağaçları"), "index.html#decisionTreesModule");
    }

    const label = add(root, "label", "", "praxis-search");
    add(label, "span", say("Search by diagnosis or topic", "Tanı veya konu ara"), "praxis-search-label");
    const input = add(label, "input");
    input.type = "search";
    input.value = query;
    const status = add(root, "p", "", "praxis-source-note praxis-result-count");
    status.setAttribute("role", "status");
    const list = add(root, "ul", "", "praxis-catalog-list");

    function update() {
      query = input.value;
      const terms = normalize(query).trim().split(/\s+/);
      const matches = entries.filter(([id, entry]) => {
        const germanTitle = handoutList ? window.DOCUTIS_PRAXIS_HANDOUTS_DE?.[id]?.title || "" : "";
        const text = normalize([id, entry.germanName, germanTitle, titlesTr.chapters[id] || "", titlesEn()[id] || "", entry.turkishName || entry.title, entry.group || ""].join(" "));
        return terms.every(term => text.includes(term));
      });
      status.textContent = matches.length + say(" results", " sonuç");
      list.replaceChildren();
      for (const [id, entry] of matches) {
        const item = add(list, "li");
        if (handoutList) {
          const { note, language: noteLanguage } = handoutFor(id);
          link(item, note.title, "?handout=" + encodeURIComponent(id), noteLanguage);
        } else if (language.value === "tr") {
          link(item, titlesTr.chapters[id] || entry.turkishName, "?chapter=" + encodeURIComponent(id), "tr");
        } else if (language.value === "de") {
          link(item, entry.germanName, "?chapter=" + encodeURIComponent(id), "de");
        } else {
          link(item, titlesEn()[id] || entry.germanName, "?chapter=" + encodeURIComponent(id), "en");
        }
      }
    }

    input.addEventListener("input", update);
    update();
    if ((chapterId && !Object.hasOwn(chapters, chapterId)) || (handoutId && !Object.hasOwn(handouts, handoutId))) {
      add(root, "p", say("The requested entry was not found.", "İstenen kayıt bulunamadı."));
    }
  }

  function loadOutpatientConditions() {
    if (!outpatientRequest) {
      outpatientRequest = new Promise(resolve => {
        const script = document.createElement("script");
        script.src = "outpatient-data.js?v=outpatient-b3-20261205";
        script.onload = () => resolve(true);
        script.onerror = () => {
          script.remove();
          outpatientRequest = null;
          resolve(false);
        };
        document.head.appendChild(script);
      });
    }
    return outpatientRequest;
  }

  function showRelatedConditions(chapter) {
    if (!chapter.conditions.length) return;
    const links = add(root, "ul", "", "praxis-sources");
    links.setAttribute("aria-label", say("Related Docutis Reference Pages", "İlgili Docutis Tanı Sayfaları"));
    const fill = () => {
      if (!links.isConnected) return;
      links.replaceChildren();
      for (const id of chapter.conditions) {
        const condition = conditionById(id);
        if (!condition) continue;
        const name = condition.name;
        const localizedName = language.value === "tr" ? (titlesTr.conditions[id] || name)
          : language.value === "de" ? (window.DOCUTIS_GERMAN_REFERENCE?.[name] || name) : name;
        link(add(links, "li"), localizedName, "index.html?condition=" + encodeURIComponent(id) + "#detail-praxis", language.value);
      }
      links.hidden = links.childElementCount === 0;
    };
    fill();
    // Read the reference bundle only for chapters that need it; the chapter itself must render even offline.
    if (!window.DOCUTIS_OUTPATIENT_IDS && chapter.conditions.some(id => !conditionById(id))) {
      loadOutpatientConditions().then(loaded => { if (loaded) fill(); });
    }
  }

  function render() {
    localize();
    root.replaceChildren();
    root.classList.toggle("praxis-detail", Boolean((chapterId && Object.hasOwn(chapters, chapterId)) || (handoutId && Object.hasOwn(handouts, handoutId))));
    if (chapterId && Object.hasOwn(chapters, chapterId)) {
      const chapter = chapters[chapterId];
      link(root, say("← All Practice Chapters", "← Poliklinik Rehberine Dön"), "praxis.html").className = "praxis-back";
      const heading = language.value === "tr" ? (titlesTr.chapters[chapterId] || chapter.turkishName)
        : language.value === "de" ? chapter.germanName
          : (titlesEn()[chapterId] || chapter.germanName);
      add(root, "h1", heading).lang = language.value;
      showRelatedConditions(chapter);
      mountChapter(root, chapterId);
    } else if (handoutId && Object.hasOwn(handouts, handoutId)) {
      link(root, say("← All Patient Notes", "← Tüm Hasta Notları"), "praxis.html?view=handouts").className = "praxis-back";
      const { note, language: noteLanguage } = handoutFor(handoutId);
      add(root, "h1", note.title).lang = noteLanguage;
      mountOnlyHandout(root, handoutId);
    } else {
      showDirectory();
    }
  }

  language.addEventListener("change", () => {
    try { localStorage.setItem("docutis-language", language.value); }
    catch (error) { /* Keep the selection for this page. */ }
    // Moving between languages preserves expanded sections.
    const open = [...root.querySelectorAll("details[open]")].map(item => item.dataset.note || "prescribing");
    render();
    for (const item of root.querySelectorAll("details")) {
      if (open.includes(item.dataset.note || "prescribing")) item.open = true;
    }
  });
  render();
})();
