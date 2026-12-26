/* General dermatology practice for context-only cases. Educational drafts; clinician review required. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_GENERAL_PRACTICE = api;
  if (typeof document !== "undefined") api.mount();
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  const THEMES = Object.freeze({
    inflammatory: ["psoriasis", "eczema", "dermatitis", "reactive", "autoimmune", "lupus", "hair loss", "pigment loss", "drug eruption", "vasculitic", "granulomatous", "histiocytosis", "inflammatory"],
    infectious: ["fungal", "parasitic", "bacterial", "viral", "infection"],
    mimics: ["tumour mimic", "tumor mimic"]
  });

  const COPY = {
    en: {
      title: "General Dermatology Practice",
      eyebrow: "Context-only case practice",
      disclaimer: "These cases are clinical and contextual practice. They are not canonical Goal 20 dermoscopy-structure exams. Teaching drafts remain review required and are not a diagnosis or protocol.",
      privacy: "Progress stays in this browser only. Nothing is uploaded, and there is no account or cookie.",
      theme: "Theme",
      all: "All Context Cases",
      inflammatory: "Inflammatory / Autoimmune",
      infectious: "Infectious",
      mimics: "Tumour Mimics",
      start: "Start practice",
      weak: "Practice My Weak Spots",
      question: "Most likely diagnosis / next clinical step?",
      reveal: "Reveal stored teaching",
      next: "Next case",
      again: "Back to practice setup",
      leave: "Back to practice setup",
      diagnosis: "Stored diagnosis",
      action: "Stored next clinical step",
      teaching: "Teaching points",
      comparison: "Open comparison partner",
      fullCase: "Open the full case",
      spots: "Your Weak Spots",
      empty: "No local misses yet. Practise a few cases and this card will list repeated mix-ups.",
      pairs: "Often mixed",
      groups: "By category",
      reset: "Reset my local progress",
      confirm: "Reset local practice progress in this browser?",
      context: "Patient context",
      loading: "Loading practice cases…",
      failed: "Practice cases could not load.",
      retry: "Retry",
      match: "This matches the stored diagnosis.",
      differ: "This differs from the stored diagnosis. Use the teaching below, then revisit the case.",
      count: "cases in this theme"
    },
    tr: {
      title: "Genel Dermatoloji Pratiği",
      eyebrow: "Bağlam vakalarıyla çalışma",
      disclaimer: "Bu vakalar klinik ve bağlamsal çalışmadır. Kanonik Hedef 20 dermoskopi yapısı sınavı değildir. Eğitim taslakları inceleme bekler; tanı veya protokol değildir.",
      privacy: "İlerleme yalnızca bu tarayıcıda kalır. Hiçbir şey yüklenmez; hesap veya çerez yoktur.",
      theme: "Tema",
      all: "Tüm Bağlam Vakaları",
      inflammatory: "İnflamatuvar / Otoimmün",
      infectious: "Enfeksiyöz",
      mimics: "Tümör Taklitçileri",
      start: "Pratiğe başla",
      weak: "Zayıf Noktalarımı Çalış",
      question: "En olası tanı / sonraki klinik adım?",
      reveal: "Kayıtlı öğretimi aç",
      next: "Sonraki vaka",
      again: "Pratik kurulumuna dön",
      leave: "Pratik kurulumuna dön",
      diagnosis: "Kayıtlı tanı",
      action: "Kayıtlı sonraki klinik adım",
      teaching: "Öğretim noktaları",
      comparison: "Karşılaştırma eşini aç",
      fullCase: "Tam vakayı aç",
      spots: "Zayıf Noktaların",
      empty: "Henüz yerel yanlış yok. Birkaç vaka çalışınca sık karışanlar burada görünür.",
      pairs: "Sık karışanlar",
      groups: "Kategoriye göre",
      reset: "Yerel ilerlememi sıfırla",
      confirm: "Bu tarayıcıdaki yerel pratik ilerlemesi sıfırlansın mı?",
      context: "Hasta bağlamı",
      loading: "Pratik vakaları yükleniyor…",
      failed: "Pratik vakaları yüklenemedi.",
      retry: "Tekrar dene",
      match: "Bu, kayıtlı tanıyla uyuyor.",
      differ: "Bu, kayıtlı tanıdan farklı. Aşağıdaki öğretimi kullan ve vakayı yeniden incele.",
      count: "vaka bu temada"
    },
    de: {
      title: "Allgemeine dermatologische Übungen",
      eyebrow: "Übung mit Kontextfällen",
      disclaimer: "Diese Fälle sind klinische und kontextbezogene Übungen. Sie sind keine kanonischen Ziel-20-Prüfungen dermatoskopischer Strukturen. Die Lehrentwürfe bleiben prüfpflichtig und sind keine Diagnose und kein Protokoll.",
      privacy: "Der Fortschritt bleibt nur in diesem Browser. Es wird nichts hochgeladen, und es gibt kein Konto und kein Cookie.",
      theme: "Thema",
      all: "Alle Kontextfälle",
      inflammatory: "Entzündlich / Autoimmun",
      infectious: "Infektiös",
      mimics: "Tumornachahmer",
      start: "Übung starten",
      weak: "Meine Schwachstellen üben",
      question: "Wahrscheinlichste Diagnose / nächster klinischer Schritt?",
      reveal: "Gespeicherte Lehre öffnen",
      next: "Nächster Fall",
      again: "Zurück zur Übungsauswahl",
      leave: "Zurück zur Übungsauswahl",
      diagnosis: "Gespeicherte Diagnose",
      action: "Gespeicherter nächster klinischer Schritt",
      teaching: "Lehrpunkte",
      comparison: "Vergleichspartner öffnen",
      fullCase: "Ganzen Fall öffnen",
      spots: "Deine Schwachstellen",
      empty: "Noch keine lokalen Fehlgriffe. Nach einigen Fällen erscheinen hier wiederholte Verwechslungen.",
      pairs: "Häufig verwechselt",
      groups: "Nach Kategorie",
      reset: "Meinen lokalen Fortschritt zurücksetzen",
      confirm: "Lokalen Übungsfortschritt in diesem Browser zurücksetzen?",
      context: "Patientenkontext",
      loading: "Übungsfälle werden geladen…",
      failed: "Übungsfälle konnten nicht geladen werden.",
      retry: "Erneut versuchen",
      match: "Das entspricht der gespeicherten Diagnose.",
      differ: "Das weicht von der gespeicherten Diagnose ab. Nutze die Lehre unten und sieh dir den Fall erneut an.",
      count: "Fälle in diesem Thema"
    }
  };

  const TERMS = {
    tr: {
      "Keratinocyte cancers": "Keratinositik kanserler",
      "Malignant melanocytic": "Malign melanositik",
      "Malignant epithelial": "Malign epitelyal",
      "Malignant keratinocytic": "Malign keratinositik",
      "Melanocytic malignancy": "Melanositik malignite",
      "Keratinocytic malignancy": "Keratinositik malignite",
      "Other diagnoses": "Diğer tanılar",
      "Onychomycosis": "Onikomikoz",
      "Melanoma in situ, lentigo maligna type": "Melanoma in situ, lentigo maligna tipi",
      "Melanoma in situ, superficial spreading type": "Melanoma in situ, yüzeyel yayılan tip",
      "Melanoma in situ, associated with a nevus": "Melanoma in situ, nevüsle ilişkili",
      "Melanoma in situ, acral type": "Melanoma in situ, akral tip",
      "Solar or actinic keratosis": "Solar veya aktinik keratoz",
      "Actinic keratosis, lichenoid": "Likenoid aktinik keratoz",
      "Nevus, atypical (dysplastic, Clark)": "Nevüs, atipik (displastik, Clark)",
      "Lentigo, not otherwise specified": "Lentigo, başka türlü adlandırılmamış",
      "Lichen planus-like keratosis": "Likenoid keratoz (liken planus benzeri keratoz)",
      "Nevus": "Nevüs",
      "Nevus, combined": "Nevüs, kombine",
      "Seborrheic keratosis": "Seboreik keratoz",
      "Seborrheic keratosis, clonal type": "Seboreik keratoz, klonal tip",
      "Nevus, lentiginous": "Nevüs, lentijinöz",
      "Nevus, compound": "Nevüs, kompound",
      "Nevus, junctional": "Nevüs, junctional",
      "Nevus, deep penetrating": "Nevüs, derin penetran",
      "Blue nevus": "Mavi nevüs",
      "Spitz nevus": "Spitz nevüsü",
      "Nevus, acral": "Nevüs, akral",
      "Subcorneal and intracorneal hemorrhage": "Subkorneal ve intrakorneal kanama"
    },
    de: {
      "Melanocytic malignancies": "Melanozytäre Malignome",
      "Melanocytic malignancy": "Melanozytäres Malignom",
      "Malignant melanocytic": "Maligne melanozytäre Läsionen",
      "Keratinocyte carcinomas": "Keratinozytäre Karzinome",
      "Keratinocyte carcinomas and precursors": "Keratinozytäre Karzinome und Vorstufen",
      "Keratinocytic malignancies": "Keratinozytäre Malignome",
      "Keratinocytic malignancy": "Keratinozytäres Malignom",
      "Keratinocyte cancers": "Keratinozytäre Karzinome",
      "Malignant keratinocytic": "Maligne keratinozytäre Läsionen",
      "Malignant epithelial": "Maligne epitheliale Läsionen",
      "Benign melanocytic": "Benigne melanozytäre Läsionen",
      "Benign keratinocytic": "Benigne keratinozytäre Läsionen",
      "Benign vascular": "Benigne vaskuläre Läsionen",
      "Benign fibrohistiocytic": "Benigne fibrohistiozytäre Läsionen",
      "Benign pigmented": "Benigne pigmentierte Läsionen",
      "Benign sebaceous": "Benigne Talgdrüsenläsionen",
      "Benign tumour mimics": "Benigne Tumornachahmer",
      "Tumour mimics": "Tumornachahmer",
      "Nail": "Nagel",
      "Other diagnoses": "Andere Diagnosen",
      "Female": "Weiblich",
      "Male": "Männlich",
      "older adult": "Ältere erwachsene Person",
      "Not reported": "Nicht angegeben",
      "Not reported for this figure": "Für diese Abbildung nicht angegeben",
      "Actinic Cheilitis": "Aktinische Cheilitis",
      "Porokeratosis": "Porokeratose",
      "Squamous Cell Carcinoma in Situ": "Plattenepithelkarzinom in situ",
      "Desmoplastic Melanoma": "Desmoplastisches Melanom",
      "Sebaceous Carcinoma": "Talgdrüsenkarzinom",
      "Pleomorphic Dermal Sarcoma": "Pleomorphes dermales Sarkom",
      "Cutaneous Angiosarcoma": "Kutanes Angiosarkom",
      "Extramammary Paget Disease": "Extramammärer Morbus Paget",
      "Microcystic Adnexal Carcinoma": "Mikrozystisches Adnexkarzinom",
      "Eccrine Porocarcinoma": "Ekkrines Porokarzinom",
      "Mycosis Fungoides": "Mycosis fungoides",
      "Sézary Syndrome": "Sézary-Syndrom",
      "Primary Cutaneous Anaplastic Large-Cell Lymphoma": "Primär kutanes anaplastisches großzelliges Lymphom",
      "Contact Dermatitis": "Kontaktdermatitis",
      "Seborrheic Dermatitis": "Seborrhoische Dermatitis",
      "Rosacea": "Rosazea",
      "Chronic Urticaria": "Chronische Urtikaria",
      "Bacterial Folliculitis": "Bakterielle Follikulitis",
      "Tinea Cruris": "Tinea cruris",
      "Tinea Pedis": "Tinea pedis",
      "Tinea Capitis": "Tinea capitis",
      "Cutaneous Candidiasis": "Kutane Candidiasis",
      "Cutaneous Warts": "Kutane Warzen",
      "Pemphigus Vulgaris": "Pemphigus vulgaris",
      "Lichen Planus": "Lichen planus",
      "Androgenetic Alopecia": "Androgenetische Alopezie",
      "Mucous Membrane Pemphigoid": "Schleimhautpemphigoid",
      "Dermatitis Herpetiformis": "Dermatitis herpetiformis",
      "Nail Psoriasis": "Nagelpsoriasis",
      "Chronic Paronychia": "Chronische Paronychie",
      "Nail Lichen Planus": "Nagel-Lichen-planus"
    }
  };

  function langOf(doc) {
    const value = (doc || (typeof document !== "undefined" ? document : null))?.documentElement?.lang;
    return value === "tr" || value === "de" ? value : "en";
  }

  function text(key, doc) { return COPY[langOf(doc)][key]; }

  function sentenceCase(value) {
    return value.length > 1 ? value[0] + value.slice(1).toLowerCase() : value;
  }

  function localizeAge(source, lang) {
    let match = source.match(/^(\d+[–-]\d+)\s+years$/i);
    if (match) return lang === "de" ? match[1] + " Jahre" : match[1] + " yaş";
    match = source.match(/^(\d+)\s+years,\s+per the case text$/i);
    if (match) return lang === "de" ? match[1] + " Jahre (laut Falltext)" : match[1] + " yaş (vaka metnine göre)";
    match = source.match(/^(\d+)\s+years,\s+per the figure caption$/i);
    if (match) return lang === "de" ? match[1] + " Jahre (laut Abbildungslegende)" : match[1] + " yaş (şekil açıklamasına göre)";
    return "";
  }

  function localize(value, doc) {
    const source = String(value || "");
    const lang = langOf(doc);
    if (!source || lang === "en") return source;
    const win = typeof window !== "undefined" ? window : {};
    const candidates = [source];
    const lowered = sentenceCase(source);
    if (lowered !== source) candidates.push(lowered);
    if (win.DOCUTIS_LOCALE && typeof win.DOCUTIS_LOCALE.translate === "function") {
      for (const candidate of candidates) {
        const translated = win.DOCUTIS_LOCALE.translate(candidate);
        if (translated && translated !== candidate) return translated;
      }
    }
    const maps = lang === "de"
      ? [TERMS.de, win.DOCUTIS_GERMAN_CASE_LOCALE, win.DOCUTIS_GERMAN_LOCALE]
      : [TERMS.tr, win.DOCUTIS_CASE_PROSE_LOCALE, win.DOCUTIS_TRAINING_LOCALE, win.DOCUTIS_CLINICAL_LOCALE, win.DOCUTIS_DIFFERENTIAL_LOCALE, win.DOCUTIS_PROFILE_LOCALE, win.DOCUTIS_REMAINDER_LOCALE];
    for (const candidate of candidates) {
      for (const map of maps) if (map && map[candidate]) return map[candidate];
    }
    return localizeAge(source, lang) || source;
  }

  function localizePair(label, doc) {
    const separator = langOf(doc) === "tr" ? " / " : " vs. ";
    return String(label || "").split(" vs. ").map(part => localize(part, doc)).join(separator);
  }

  function hashSeed(value) {
    let hash = 2166136261;
    for (const char of String(value || "")) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    return hash >>> 0;
  }

  function shuffle(list, seed) {
    const out = list.slice();
    let state = seed || 1;
    for (let index = out.length - 1; index > 0; index -= 1) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const swap = state % (index + 1);
      [out[index], out[swap]] = [out[swap], out[index]];
    }
    return out;
  }

  function categoryOf(caseItem) { return String(caseItem && caseItem.category || "").toLowerCase(); }

  function matchesTheme(caseItem, theme) {
    if (!theme || theme === "all") return true;
    const category = categoryOf(caseItem);
    return (THEMES[theme] || []).some(token => category.includes(token));
  }

  function contextIds(engine, context) {
    return [...context.eligibility.values()].filter(row => row.status === "context_only").map(row => row.caseId);
  }

  function selectCases(engine, context, theme) {
    const allowed = new Set(contextIds(engine, context));
    return context.cases.filter(item => item.scoredExercise !== false && allowed.has(item.id) && matchesTheme(item, theme || "all"));
  }

  function foldPracticeDiagnosis(value) {
    return String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").toLowerCase();
  }

  function practiceDiagnosisKeys(label) {
    const forms = [String(label || "").trim()];
    const localizedTr = localize(label, { documentElement: { lang: "tr" } });
    const localizedDe = localize(label, { documentElement: { lang: "de" } });
    if (localizedTr) forms.push(localizedTr);
    if (localizedDe) forms.push(localizedDe);
    const keys = new Set();
    for (const form of forms) {
      for (const stripParentheticals of [false, true]) {
        let text = foldPracticeDiagnosis(form).replace(/\barising from\b/g, "arising").replace(/\barising in\b/g, "arising");
        text = stripParentheticals ? text.replace(/\([^)]*\)/g, " ") : text.replace(/[()]/g, " ");
        const tokens = [];
        for (const raw of text.replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean)) {
          if (raw === "a" || raw === "an" || raw === "the") continue;
          const mapped = ({ naevus: "nevus", naevi: "nevi", haemorrhage: "hemorrhage", haematoma: "hematoma", tumour: "tumor", tumours: "tumors", oedema: "edema", seborrhoeic: "seborrheic" })[raw] || raw;
          const expanded = ({
            bcc: ["basal", "cell", "carcinoma"],
            bhk: ["bazal", "hucreli", "karsinom"],
            bzk: ["basalzellkarzinom"],
            scc: ["squamous", "cell", "carcinoma"],
            cscc: ["cutaneous", "squamous", "cell", "carcinoma"],
            shk: ["skuamoz", "hucreli", "karsinom"],
            ak: ["actinic", "keratosis"]
          })[mapped] || [mapped];
          for (const part of expanded) {
            const stemmed = part.length >= 7 && /(es|er|em|en)$/.test(part) && !/(oma|ome|ium|ion|sis)$/.test(part)
              ? part.replace(/(es|er|em|en)$/, "")
              : part;
            if (stemmed) tokens.push(stemmed);
          }
        }
        const key = [...new Set(tokens)].sort().join(" ");
        if (key) keys.add(key);
      }
    }
    return keys;
  }

  function samePracticeDiagnosis(left, right) {
    const a = String(left || "").trim();
    const b = String(right || "").trim();
    if (!a || !b) return false;
    if (a.toLowerCase() === b.toLowerCase()) return true;
    const keys = practiceDiagnosisKeys(a);
    for (const key of practiceDiagnosisKeys(b)) if (keys.has(key)) return true;
    return false;
  }

  function optionsFor(caseItem) {
    const labels = [caseItem.diagnosisLabel, ...(caseItem.differentials || []).map(item => item.diagnosis), caseItem.closestMimic && caseItem.closestMimic.name]
      .map(value => String(value || "").trim()).filter(Boolean);
    const unique = [];
    for (const label of labels) {
      if (unique.some(existing => samePracticeDiagnosis(existing, label))) continue;
      unique.push(label);
    }
    return unique;
  }

  function displayOptions(caseItem) {
    return shuffle(optionsFor(caseItem), hashSeed(caseItem.id));
  }

  function partnerOf(caseData, caseItem) {
    const ids = caseItem.compareWith || [];
    const comparisons = (caseData && caseData.comparisons) || [];
    for (const id of ids) {
      const row = comparisons.find(item => item.id === id);
      if (!row) continue;
      const other = row.caseIdA === caseItem.id ? row.caseIdB : row.caseIdA;
      if (other) return other;
    }
    return null;
  }

  function publicSrc(engine, image) {
    return (engine && engine.publicImageSrc(image)) || (image && image.src) || "";
  }

  function mount() {
    const host = document.getElementById("generalPracticeApp");
    if (!host || host.dataset.ready) return;
    const engine = window.DOCUTIS_TRAINING_ENGINE;
    const tracker = window.DOCUTIS_WEAK_SPOT;
    const index = window.DOCUTIS_CASE_INDEX;
    if (!engine || !index || !window.DOCUTIS_LOAD_CASE_RECORD) {
      host.textContent = text("failed");
      return;
    }
    host.dataset.ready = "1";
    // case-index.js stores the Goal 20 status of every case, so the set-up needs no full record.
    const context = { cases: index.cases, eligibility: new Map(index.cases.map(item => [item.id, { caseId: item.id, status: item.training }])) };
    const state = { theme: "all", queue: [], index: 0, chosen: "", revealed: false, phase: "setup", failed: false };

    function el(tag, content, className) {
      const node = document.createElement(tag);
      if (content) node.textContent = content;
      if (className) node.className = className;
      return node;
    }
    function button(label, onClick, className) {
      const node = el("button", label, className || "gp-btn");
      node.type = "button";
      node.addEventListener("click", onClick);
      return node;
    }
    function pool() {
      const cases = selectCases(engine, context, state.theme);
      const ids = new Set(window.DOCUTIS_LESIONS?.unique(cases.map(item => item.id)) ?? cases.map(item => item.id));
      return cases.filter(item => ids.has(item.id));
    }

    function start(ids) {
      state.queue = ids;
      state.index = 0;
      state.chosen = "";
      state.revealed = false;
      state.phase = ids.length ? "case" : "setup";
      render();
    }

    function renderSpots(parent) {
      const card = el("section", "", "gp-stack gp-card");
      card.appendChild(el("h3", text("spots")));
      card.appendChild(el("p", text("privacy"), "gp-muted"));
      const view = tracker ? tracker.summary() : { pairs: [], groups: [], attempts: 0 };
      if (!view.attempts) card.appendChild(el("p", text("empty"), "gp-muted"));
      if (view.pairs.length) {
        card.appendChild(el("h4", text("pairs")));
        const list = el("ul");
        view.pairs.forEach(item => list.appendChild(el("li", localizePair(item.label))));
        card.appendChild(list);
      }
      if (view.groups.length) {
        card.appendChild(el("h4", text("groups")));
        const list = el("ul");
        view.groups.slice(0, 6).forEach(item => list.appendChild(el("li", localize(item.name) + " · " + (item.attempts - item.misses) + "/" + item.attempts)));
        card.appendChild(list);
      }
      const actions = el("div", "", "gp-row");
      actions.appendChild(button(text("weak"), () => {
        const ids = pool().map(item => item.id);
        const ranked = tracker ? tracker.queue(ids, null, Date.now(), Math.min(8, ids.length)).map(item => item.id) : ids.slice(0, 8);
        start(ranked);
      }, "gp-btn gp-on"));
      actions.appendChild(button(text("reset"), () => {
        if (!window.confirm(text("confirm"))) return;
        tracker && tracker.reset();
        render();
      }));
      card.appendChild(actions);
      parent.appendChild(card);
    }

    function renderSetup() {
      const wrap = el("div", "", "gp-stack");
      wrap.appendChild(el("p", text("eyebrow"), "eyebrow"));
      wrap.appendChild(el("h2", text("title")));
      wrap.appendChild(el("p", text("disclaimer"), "gp-muted"));
      renderSpots(wrap);
      const field = el("fieldset", "", "gp-row");
      field.appendChild(el("legend", text("theme")));
      [["all", "all"], ["inflammatory", "inflammatory"], ["infectious", "infectious"], ["mimics", "mimics"]].forEach(([id, key]) => {
        const label = el("label", "", "gp-btn" + (state.theme === id ? " gp-on" : ""));
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "gp-theme";
        input.value = id;
        input.checked = state.theme === id;
        input.addEventListener("change", () => { if (input.checked) { state.theme = id; render(); } });
        label.appendChild(input);
        label.appendChild(document.createTextNode(text(key)));
        field.appendChild(label);
      });
      wrap.appendChild(field);
      wrap.appendChild(el("p", pool().length + " " + text("count"), "gp-muted"));
      const actions = el("div", "", "gp-row");
      actions.appendChild(button(text("start"), () => start(pool().map(item => item.id)), "gp-btn gp-on"));
      wrap.appendChild(actions);
      host.replaceChildren(wrap);
    }

    function renderLoading(id) {
      const wrap = el("div", "", "gp-stack");
      const status = el("p", text(state.failed ? "failed" : "loading"));
      status.setAttribute("role", "status");
      wrap.appendChild(status);
      const nav = el("div", "", "gp-row");
      nav.appendChild(button(text("leave"), () => { state.failed = false; state.phase = "setup"; render(); }));
      if (state.failed) nav.appendChild(button(text("retry"), () => { state.failed = false; render(); }, "gp-btn gp-on"));
      wrap.appendChild(nav);
      host.replaceChildren(wrap);
      if (state.failed) return;
      const waiting = () => state.phase === "case" && state.queue[state.index] === id;
      window.DOCUTIS_LOAD_CASE_RECORD(id).then(() => { if (waiting()) render(); }, () => { if (waiting()) { state.failed = true; render(); } });
    }

    function renderCase() {
      const id = state.queue[state.index];
      if (!id) { state.phase = "setup"; renderSetup(); return; }
      const caseItem = window.DOCUTIS_CASE_RECORD(id);
      if (!caseItem) { renderLoading(id); return; }
      const wrap = el("article", "", "gp-stack");
      wrap.appendChild(el("p", text("question")));
      const figures = el("div", "", "gp-row");
      (caseItem.images || []).forEach(image => {
        const src = publicSrc(engine, image);
        if (!src) return;
        const figure = el("figure");
        const img = document.createElement("img");
        img.src = src;
        img.alt = langOf() === "tr" ? "İncelenecek klinik görüntü" : langOf() === "de" ? "Klinisches Bild zur Beurteilung" : "Clinical image for review";
        img.loading = "lazy";
        img.decoding = "async";
        figure.appendChild(img);
        const credit = window.DOCUTIS_VIEWER?.imageCredit?.(image, { blind: !state.revealed });
        if (credit) figure.appendChild(credit);
        figures.appendChild(figure);
      });
      wrap.appendChild(figures);
      const patient = caseItem.patientContext || {};
      const bits = [patient.anatomicalSite, patient.ageBand, patient.sex].filter(Boolean);
      if (bits.length) wrap.appendChild(el("p", text("context") + ": " + bits.map(bit => localize(bit)).join(" · "), "gp-muted"));
      const nav = el("div", "", "gp-row");
      nav.appendChild(button(text("leave"), () => { state.phase = "setup"; render(); }));
      wrap.appendChild(nav);
      const list = el("div", "", "gp-row");
      displayOptions(caseItem).forEach(label => {
        const option = button(localize(label), () => { if (!state.revealed) { state.chosen = label; render(); } }, "gp-btn" + (state.chosen === label ? " gp-on" : ""));
        option.disabled = state.revealed;
        option.setAttribute("aria-pressed", state.chosen === label ? "true" : "false");
        list.appendChild(option);
      });
      wrap.appendChild(list);
      if (!state.revealed) {
        const actions = el("div", "", "gp-row");
        const reveal = button(text("reveal"), () => {
          if (!state.chosen) return;
          state.revealed = true;
          const history = window.DOCUTIS_HISTORY;
          history?.append({caseId:caseItem.id,source:"practice",kind:"attempt",token:history.token(),
            final:state.chosen===caseItem.diagnosisLabel?"correct":"incorrect"});
          history?.expose(caseItem.id,"practice");
          tracker && tracker.record({
            caseId: caseItem.id,
            source: "general",
            diagnosis: caseItem.diagnosisLabel,
            category: caseItem.category,
            chosen: state.chosen,
            correct: state.chosen === caseItem.diagnosisLabel
          });
          render();
        }, "gp-btn gp-on");
        reveal.disabled = !state.chosen;
        actions.appendChild(reveal);
        wrap.appendChild(actions);
      } else {
        const reveal = el("section", "", "gp-stack gp-card");
        reveal.appendChild(el("p", state.chosen === caseItem.diagnosisLabel ? text("match") : text("differ")));
        reveal.appendChild(el("p", text("diagnosis") + ": " + localize(caseItem.diagnosisLabel)));
        if (caseItem.clinicalAction) reveal.appendChild(el("p", text("action") + ": " + localize(caseItem.clinicalAction)));
        const points = el("ul");
        (caseItem.teachingPoints || []).forEach(point => points.appendChild(el("li", (point.title ? localize(point.title) + ": " : "") + localize(point.text))));
        if (points.childElementCount) {
          reveal.appendChild(el("h3", text("teaching")));
          reveal.appendChild(points);
        }
        const links = el("p", "", "gp-links");
        const full = el("a", text("fullCase"));
        full.href = "#caseModule";
        full.addEventListener("click", event => {
          event.preventDefault();
          window.location.hash = "#caseModule";
          const open = () => window.DOCUTIS_CASE_APP && window.DOCUTIS_CASE_APP.openCase(caseItem.id);
          if (window.DOCUTIS_CASE_APP) open();
          else window.DOCUTIS_LOAD_CASES && window.DOCUTIS_LOAD_CASES(["cases"]).then(open);
        });
        links.appendChild(full);
        const partner = partnerOf(index, caseItem);
        if (partner) {
          links.appendChild(document.createTextNode(" · "));
          const other = el("a", text("comparison"));
          other.href = "#caseModule";
          other.addEventListener("click", event => {
            event.preventDefault();
            window.location.hash = "#caseModule";
            const open = () => window.DOCUTIS_CASE_APP && window.DOCUTIS_CASE_APP.openCase(partner);
            if (window.DOCUTIS_CASE_APP) open();
            else window.DOCUTIS_LOAD_CASES && window.DOCUTIS_LOAD_CASES(["cases"]).then(open);
          });
          links.appendChild(other);
        }
        reveal.appendChild(links);
        wrap.appendChild(reveal);
        const actions = el("div", "", "gp-row");
        const next = state.index + 1 < state.queue.length
          ? button(text("next"), () => { state.index += 1; state.chosen = ""; state.revealed = false; render(); }, "gp-btn gp-on")
          : button(text("again"), () => { state.phase = "setup"; render(); }, "gp-btn gp-on");
        actions.appendChild(next);
        wrap.appendChild(actions);
      }
      host.replaceChildren(wrap);
    }

    function render() {
      const section = document.getElementById("generalPracticeModule");
      if (section) section.setAttribute("aria-label", text("title"));
      const active = document.activeElement;
      const inside = active && active !== host && host.contains(active);
      const key = inside ? active.value || active.textContent : "";
      if (state.phase === "setup") renderSetup();
      else renderCase();
      // Each render replaces the controls, so keyboard focus returns to the same control, or to the panel when it is gone.
      if (inside) ([...host.querySelectorAll("button, input")].find(node => !node.disabled && (node.value || node.textContent) === key) || host).focus({ preventScroll: true });
    }

    window.addEventListener("docutis:locale-ready", render);
    document.getElementById("docutisLanguage")?.addEventListener("change", () => {
      render();
      if (langOf() === "tr" && window.DOCUTIS_LOAD_LOCALE) window.DOCUTIS_LOAD_LOCALE().then(render, () => {});
      if (langOf() === "de" && window.DOCUTIS_LOAD_GERMAN_CASES) window.DOCUTIS_LOAD_GERMAN_CASES().then(render, () => {});
    });
    render();
  }

  return { THEMES, COPY, TERMS, localize, localizePair, matchesTheme, selectCases, optionsFor, displayOptions, partnerOf, contextIds, mount };
});
