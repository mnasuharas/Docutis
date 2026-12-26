(function () {
  "use strict";

  const detailed = window.DOCUTIS_PRAXIS_PILOT;
  const { chapters, handouts: addedHandouts } = window.DOCUTIS_PRAXIS_CATALOG;
  const byCondition = new Map(Object.entries(chapters).flatMap(([id, chapter]) =>
    chapter.conditions.map(condition => [condition, id])));
  const titlesTr = window.DOCUTIS_PRAXIS_TITLES_TR?.chapters || {};
    // English and German chapter prose and patient information load only when that language is chosen.
  const localizedScripts = {
    en: [
      ["DOCUTIS_PRAXIS_EN", "praxis-chapters-en.js?v=praxis-en-titles-20261226"],
      ["DOCUTIS_PRAXIS_HANDOUTS_EN", "praxis-handouts-en.js?v=praxis-en-20261204"]
    ],
    de: [
      ["DOCUTIS_PRAXIS_DE", "praxis-chapters-de.js?v=german-praxis-20261203"],
      ["DOCUTIS_PRAXIS_HANDOUTS_DE", "praxis-handouts-de.js?v=handouts-de-20261204"]
    ]
  };
  const pendingScripts = new Set();
  // Treatment blocks (EN/TR/DE) load on demand the first time a chapter card is shown.
  const TREATMENTS_SCRIPTS = [
    "praxis-treatments.js?v=legal-inn-20261208",
    "praxis-treatments-b1.js?v=legal-inn-20261208",
    "praxis-treatments-b2.js?v=legal-inn-20261208",
    "praxis-treatments-b3.js?v=legal-inn-20261208",
    "praxis-treatments-b4.js?v=legal-inn-20261208"
  ];
  let treatmentsPending = false;
  function ensureTreatments() {
    if (window.DOCUTIS_PRAXIS_TREATMENTS?.["2.21"] || treatmentsPending) return;
    treatmentsPending = true;
    const loadNext = index => {
      if (index >= TREATMENTS_SCRIPTS.length) {
        treatmentsPending = false;
        if (activeView) render(activeView);
        return;
      }
      const script = document.createElement("script");
      script.src = TREATMENTS_SCRIPTS[index];
      script.onload = () => loadNext(index + 1);
      script.onerror = () => { treatmentsPending = false; script.remove(); };
      document.head.appendChild(script);
    };
    loadNext(0);
  }
  function ensureLocalized() {
    const scripts = localizedScripts[document.documentElement.lang];
    if (!scripts) return;
    for (const [global, src] of scripts) {
      if (window[global] || pendingScripts.has(global)) continue;
      pendingScripts.add(global);
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => { pendingScripts.delete(global); if (activeView) render(activeView); };
      script.onerror = () => { pendingScripts.delete(global); script.remove(); };
      document.head.appendChild(script);
    }
  }
  // Patient information is language-neutral: each language shows its own version when one exists, otherwise the Turkish draft.
  const handoutVersions = {
    en: () => window.DOCUTIS_PRAXIS_HANDOUTS_EN,
    de: () => window.DOCUTIS_PRAXIS_HANDOUTS_DE
  };
  function handoutFor(id) {
    const language = document.documentElement.lang;
    const localized = handoutVersions[language]?.()?.[id];
    if (localized) return { note: { ...handouts[id], ...localized }, language };
    return { note: handouts[id], language: "tr" };
  }
  const handoutHeadings = {
    en: ["What Is It?", "Treatment and Recommendations", "What Can You Do Yourself?", "When Should You Contact the Clinic?"],
    tr: ["Bu Nedir?", "Tedavi ve Öneriler", "Evde Neler Yapabilirsiniz?", "Ne Zaman Başvurmalısınız?"],
    de: ["Was ist das?", "Behandlung und Empfehlungen", "Was können Sie selbst tun?", "Wann sollten Sie sich melden?"]
  };
  const handoutFooter = {
    en: "Draft awaiting clinician review · Source information sheet, p. ",
    tr: "Hekim incelemesi bekleyen taslak · Kaynak bilgi notu, s. ",
    de: "Entwurf, ärztliche Prüfung ausstehend · Vorlage-Informationsblatt, S. "
  };
  const isotretinoinSource = {
    en: "BfArM · Official retinoid educational material",
    tr: "BfArM · Resmî retinoid eğitim materyali",
    de: "BfArM · Offizielles Schulungsmaterial zu Retinoiden"
  };
  const handouts = { ...addedHandouts };
  for (const [id, chapter] of Object.entries(chapters)) {
    const record = detailed[chapter.verifiedCard];
    if (record?.patient) {
      handouts[id] = { ...record.patient, page: record.handoutPage, germanName: record.germanName };
    }
  }
  const extraNotes = {
    "1.1": ["isotretinoin"],
    "1.2": ["sun-protection"],
    "1.27": ["sun-protection"],
    "2.23": ["1.27", "sun-protection"]
  };
  const notesFor = id => [...(Object.hasOwn(handouts, id) ? [id] : []), ...(extraNotes[id] || [])];
  const current = () => document.documentElement.lang === "tr" ? 1 : 0;
  const de = () => document.documentElement.lang === "de";
  const germanLabels = {
    "Typical Appearance": "Typisches Erscheinungsbild", "First Assessment": "Erste Beurteilung",
    "Treatment Considerations": "Therapieüberlegungen", "Red Flags and Pitfalls": "Warnzeichen und Fallstricke",
    "Practice Card": "Praxiskarte", "References": "Quellen",
    "Germany · Educational draft awaiting clinician review": "Deutschland · Lehrentwurf, ärztliche Prüfung ausstehend",
    "Product-specific prescriptions, doses and authorisation statements await individual verification.": "Präparatespezifische Verordnungen, Dosierungen und Zulassungsangaben müssen einzeln geprüft werden.",
    "Source-based clinical text in Turkish.": "Quellenbasierter klinischer Text auf Türkisch; deutsche Übersetzung ausstehend.",
    "Initial Approach": "Erster Ansatz", "Follow-Up and Red Flags": "Nachsorge und Warnzeichen",
    "Prescription Example, Authorisation and Skin Care": "Verordnungsbeispiel, Zulassung und Hautpflege",
    "Product-Specific Example": "Präparatespezifisches Beispiel",
    "Authorisation and Off-Label Checks": "Zulassung und Off-Label-Prüfung",
    "Supportive Care": "Begleitende Pflege",
    "Turkish Patient Information": "Türkische Patienteninformation",
    "Clinician preview · Patient distribution awaits approval.": "Vorschau für Ärztinnen und Ärzte · Weitergabe an Patienten erfordert Freigabe.",
    "Open the Turkish draft": "Türkischen Entwurf öffnen",
    "DDG · Guideline overview": "DDG · Leitlinienübersicht",
    "Praxis guide v2 (18 Nov 2026), p. ": "Praxisleitfaden Version 2 (18. Nov. 2026), S. "
  };
  const say = (en, tr) => current() ? tr : de() ? germanLabels[en] || en : en;
  let activeView;

  function add(parent, tag, value, className) {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (className) el.className = className;
    parent.appendChild(el);
    return el;
  }

  function section(parent, id) {
    const element = add(parent, "section", "", "detail-section detail-section--wide praxis-pilot");
    element.id = id;
    element.setAttribute("data-no-translate", "");
    element.setAttribute("aria-labelledby", id + "-title");
    return element;
  }

  function source(parent, label, href) {
    const link = add(add(parent, "li"), "a", label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  function pair(parent, title, value, language) {
    add(parent, "dt", title);
    const text = add(parent, "dd", value);
    if (language) text.lang = language;
  }

  function verifiedContent(card, record, wasOpen, id) {
    const lang = current();
    const translated = de() && window.DOCUTIS_PRAXIS_DE_CARDS?.[id];
    const field = name => translated?.[name] || record[name][lang];
    const overview = add(card, "dl", "", "praxis-overview");
    pair(overview, say("Initial Approach", "İlk Yaklaşım"), field("approach"));
    pair(overview, say("Follow-Up and Red Flags", "Takip ve Alarm Bulguları"), field("followUp"));
    const prescribing = add(card, "details", "", "praxis-disclosure");
    prescribing.open = wasOpen;
    add(prescribing, "summary", say("Prescription Example, Authorisation and Skin Care", "Reçete Örneği, Ruhsat ve Bakım"));
    add(prescribing, "h4", say("Product-Specific Example", "Preparata Özgü Örnek"));
    add(prescribing, "p", field("example"));
    add(prescribing, "h4", say("Authorisation and Off-Label Checks", "Ruhsat ve Off-label Kontrolü"));
    add(prescribing, "p", field("scope"));
    add(prescribing, "h4", say("Supportive Care", "Destekleyici Bakım"));
    add(prescribing, "p", field("care"));
  }

  function adaptedContent(card, record, id) {
    const translated = de() ? window.DOCUTIS_PRAXIS_DE?.[id] : !current() ? window.DOCUTIS_PRAXIS_EN?.[id] : null;
    if (!current() && !translated) add(card, "p", say("Source-based clinical text in Turkish.", ""), "praxis-source-note");
    const overview = add(card, "dl", "", "praxis-overview");
    const value = field => translated?.[field] || record[field];
    const valueLang = translated ? (de() ? "de" : "en") : "tr";
    pair(overview, say("Typical Appearance", "Tipik Görünüm"), value("appearance"), valueLang);
    pair(overview, say("First Assessment", "İlk Değerlendirme"), value("diagnosis"), valueLang);
    pair(overview, say("Treatment Considerations", "Tedavi Değerlendirmesi"), value("approach"), valueLang);
    if (record.alerts) pair(overview, say("Red Flags and Pitfalls", "Alarm Bulguları ve Tanıda Dikkat Edilecek Noktalar"), value("alerts"), valueLang);
    add(card, "p", say(
      "Product-specific prescriptions, doses and authorisation statements await individual verification.",
      "Preparata özgü reçete, doz ve ruhsat bilgileri ayrı doğrulama bekliyor."
    ), "praxis-source-note");
  }

  function renderPatient(parent, noteIds, openById) {
    parent.replaceChildren();
    const localized = (de() && noteIds.every(id => window.DOCUTIS_PRAXIS_HANDOUTS_DE?.[id]))
      || (!current() && !de() && noteIds.every(id => window.DOCUTIS_PRAXIS_HANDOUTS_EN?.[id]));
    add(parent, "h3", localized ? (de() ? "Patienteninformation" : "Patient Information")
      : say("Turkish Patient Information", "Hasta Bilgilendirme")).id = parent.id + "-title";
    add(parent, "p", say("Clinician preview · Patient distribution awaits approval.", "Hekim önizlemesi · Hasta dağıtımı için onay bekleniyor."), "praxis-status");
    for (const id of noteIds) {
      const { note, language } = handoutFor(id);
      const preview = add(parent, "details", "", "praxis-disclosure");
      preview.dataset.note = id;
      preview.dataset.handoutLanguage = language;
      preview.open = openById.has(id);
      const summary = add(preview, "summary", noteIds.length === 1
        ? (language === "de" ? "Patienteninformation öffnen" : language === "en" ? "Open patient information" : say("Open the Turkish draft", "Türkçe taslağı aç"))
        : note.title);
      if (noteIds.length > 1) summary.lang = language;
      const sheet = add(preview, "article", "", "praxis-handout");
      sheet.lang = language;
      add(sheet, "h4", note.title);
      if (!current() && language === "tr") add(sheet, "p", note.germanName, "praxis-german").lang = "de";
      const headings = handoutHeadings[language];
      ["about", "treatment", "daily", "contact"].forEach((name, index) => {
        add(sheet, "h5", headings[index]);
        add(sheet, "p", note[name]);
      });
      if (id === "isotretinoin") {
        source(add(sheet, "ul"), isotretinoinSource[language], "https://www.bfarm.de/SharedDocs/Downloads/DE/Arzneimittel/Pharmakovigilanz/Risikoinformationen/EducationMaterial/Anlagen/a-f/acitretin-alitretinoin-isotretinoin-aerzte-harm.pdf?__blob=publicationFile");
      }
      add(sheet, "p", handoutFooter[language] + note.page, "praxis-source-note");
    }
  }

  const treatmentLabels = {
    en: { title: "Treatment", rx: "Example Prescription", example: "e.g. ", use: "Application", frequency: "Frequency", duration: "Duration", maintenance: "Maintenance / tapering", cautions: "Caution", escalate: "When to escalate or refer?", sources: "Sources", note: "Educational draft · clinician review pending · product names are examples only; check current product information before prescribing." },
    tr: { title: "Tedavi", rx: "Örnek Reçete", example: "ör. ", use: "Uygulama", frequency: "Sıklık", duration: "Süre", maintenance: "İdame / Azaltma", cautions: "Dikkat", escalate: "Ne Zaman Yükseltmeli veya Yönlendirmeli?", sources: "Kaynaklar", note: "Eğitim taslağı · hekim incelemesi bekliyor · ürün adları yalnızca örnektir; reçetelemeden önce güncel ürün bilgisini kontrol et." },
    de: { title: "Therapie", rx: "Beispielrezept", example: "z. B. ", use: "Anwendung", frequency: "Häufigkeit", duration: "Dauer", maintenance: "Erhaltung / Ausschleichen", cautions: "Vorsicht", escalate: "Wann eskalieren oder überweisen?", sources: "Quellen", note: "Lehrentwurf · ärztliche Prüfung ausstehend · Präparatenamen nur als Beispiele; vor der Verordnung die aktuelle Fachinformation prüfen." }
  };

  // Body text carries [n] markers; they become small superscript links to the collapsed source list.
  function marked(parent, tag, text, prefix) {
    const node = add(parent, tag);
    for (const part of text.split(/(\[\d+\])/)) {
      const match = part.match(/^\[(\d+)\]$/);
      if (!match) { if (part) node.appendChild(document.createTextNode(part)); continue; }
      const sup = add(node, "sup", "", "praxis-ref");
      const link = add(sup, "a", match[1]);
      link.href = "#" + prefix + "-src-" + match[1];
    }
    return node;
  }

  function treatmentContent(card, id) {
    const language = document.documentElement.lang;
    const entry = window.DOCUTIS_PRAXIS_TREATMENTS?.[id];
    if (!entry) { ensureTreatments(); return; }
    const labels = treatmentLabels[language] || treatmentLabels.en;
    const prefix = card.id + "-tx-" + id.replace(/\W/g, "-");
    const block = add(card, "section", "", "praxis-treatment");
    block.lang = language;
    add(block, "h4", labels.title);
    marked(block, "p", entry.therapy[language], prefix);
    if (entry.prescriptions && entry.prescriptions.length) {
      add(block, "h4", labels.rx);
      const list = add(block, "div", "", "praxis-rx-list");
      for (const item of entry.prescriptions) {
        const rx = add(list, "article", "", "praxis-rx");
        const heading = add(rx, "h5", item.substance[language]);
        for (const [label, href] of item.refs) {
          const index = entry.sources.findIndex(([, url]) => url === href) + 1;
          const sup = add(heading, "sup", "", "praxis-ref");
          const link = add(sup, "a", String(index));
          link.href = "#" + prefix + "-src-" + index;
          link.title = label;
        }
        const facts = add(rx, "dl", "", "praxis-overview praxis-rx-facts");
        for (const name of ["use", "frequency", "duration", "maintenance", "cautions"]) {
          if (item[name]) pair(facts, labels[name], item[name][language]);
        }
      }
    }
    add(block, "h4", labels.escalate);
    marked(block, "p", entry.escalate[language], prefix);
    const sources = add(block, "details", "", "praxis-disclosure praxis-treatment-sources");
    add(sources, "summary", labels.sources + " (" + entry.sources.length + ")");
    const ol = add(sources, "ol");
    entry.sources.forEach(([label, href], index) => {
      const li = add(ol, "li");
      li.id = prefix + "-src-" + (index + 1);
      const link = add(li, "a", label);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
    add(block, "p", labels.note, "praxis-source-note");
  }

  function render({ card, patient, id, noteIds }) {
    ensureLocalized();
    const focused = document.activeElement;
    const focusedCard = card?.contains(focused);
    const focusedNote = patient?.contains(focused) ? focused.closest("details")?.dataset.note : null;
    if (card) {
      const chapter = chapters[id];
      const record = detailed[chapter.verifiedCard];
      const wasOpen = card.querySelector("details")?.open || false;
      card.replaceChildren();
      add(card, "h3", say("Practice Card", "Poliklinik Notu")).id = card.id + "-title";
      const lang = document.documentElement.lang;
      const englishTitle = window.DOCUTIS_PRAXIS_TITLES_EN?.[id] || window.DOCUTIS_PRAXIS_EN?.[id]?.title;
      const subtitleText = lang === "tr" ? (titlesTr[id] || chapter.turkishName)
        : lang === "de" ? chapter.germanName
          : (englishTitle || chapter.germanName);
      const subtitle = add(card, "p", subtitleText, "praxis-german");
      subtitle.lang = lang === "tr" || lang === "de" || englishTitle ? lang : "de";
      add(card, "p", say("Germany · Educational draft awaiting clinician review", "Almanya · Hekim incelemesi bekleyen eğitim taslağı"), "praxis-status");
      if (record) verifiedContent(card, record, wasOpen, chapter.verifiedCard);
      else adaptedContent(card, chapter, id);
      treatmentContent(card, id);
      const sources = add(card, "ul", "", "praxis-sources");
      sources.setAttribute("aria-label", say("References", "Kaynaklar"));
      for (const [label, href] of (record || chapter).sources) source(sources, label, href);
      if (!record) source(sources, say("DDG · Guideline overview", "DDG · Kılavuz özeti"), "https://derma.de/leitlinien");
      add(card, "p", say("Praxis guide v2 (18 Nov 2026), p. ", "Praxis guide v2 (18 Kasım 2026), s. ") + chapter.guidePage, "praxis-source-note");
      if (focusedCard) (card.querySelector("summary") || card).focus();
    }

    if (patient) {
      const open = new Set(Array.from(patient.querySelectorAll("details[open]"), detail => detail.dataset.note));
      renderPatient(patient, noteIds, open);
      if (focusedNote) patient.querySelector('[data-note="' + focusedNote + '"] summary')?.focus();
    }
  }

  function mountChapter(parent, id) {
    if (!Object.hasOwn(chapters, id)) return;
    const noteIds = notesFor(id);
    const card = section(parent, "detail-praxis");
    card.tabIndex = -1;
    const patient = noteIds.length ? section(parent, "detail-patient-info") : null;
    activeView = { card, patient, id, noteIds };
    render(activeView);
  }

  window.DOCUTIS_PRAXIS = {
    chapters,
    handouts,
    handoutFor,
    aliases(condition) {
      const chapter = chapters[byCondition.get(condition)];
      if (!chapter) return [];
      const names = [chapter.germanName, chapter.turkishName, titlesTr[byCondition.get(condition)], window.DOCUTIS_PRAXIS_TITLES_EN?.[byCondition.get(condition)]].filter(Boolean);
      const shortNames = names.flatMap(name => [...name.matchAll(/\(([^)]+)\)/g)].map(match => match[1]));
      return [...names, ...shortNames, ...(detailed[chapter.verifiedCard]?.aliases || [])];
    },
    has(condition) { return byCondition.has(condition); },
    hasHandout(condition) { return notesFor(byCondition.get(condition)).length > 0; },
    mount(parent, condition) { mountChapter(parent, byCondition.get(condition)); },
    mountChapter,
    mountOnlyHandout(parent, id) {
      if (!Object.hasOwn(handouts, id)) return;
      activeView = { patient: section(parent, "detail-patient-info"), noteIds: [id] };
      render(activeView);
      activeView.patient.querySelector("details").open = true;
    },
    refresh() {
      if (activeView?.card?.isConnected || activeView?.patient?.isConnected) render(activeView);
    }
  };

  function init() {
    document.getElementById("docutisLanguage")?.addEventListener("change", window.DOCUTIS_PRAXIS.refresh);
    window.DOCUTIS_PRAXIS.refresh();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
