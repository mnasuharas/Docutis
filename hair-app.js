/* Docutis Scalp & Hair — Interactive Trichoscopy & Alopecia Reference Renderer.
   Presentation only; clinical data lives in hair-data.js. */
(function () {
  "use strict";
  const root = document.getElementById("scalpHairApp");
  if (!root || !window.DOCUTIS_HAIR_DATA) return;

  const state = { group: "all", query: "", selectedId: null };

  // The file name on Wikimedia Commons is the title of the work; CC licences before 4.0 ask for the title.
  const workTitle = url => {
    const name = /commons\.wikimedia\.org\/wiki\/File:([^?#]+)/.exec(url || "");
    try { return name ? "“" + decodeURIComponent(name[1]).replace(/_/g, " ").replace(/\.\w{3,4}$/, "") + "”" : ""; } catch (e) { return ""; }
  };
  const UI = {
    eyebrow: { tr: "TANI REHBERİ · SAÇLI DERİ VE SAÇ", de: "NACHSCHLAGEWERK · KOPFHAUT & HAARE", en: "REFERENCE · SCALP & HAIR" },
    title: { tr: "Saçlı Deri ve Saç Hastalıkları", de: "Kopfhaut & Haare", en: "Scalp & Hair" },
    lead: {
      tr: "Folikül temelleri, çekme testi, skatrisyel kırmızı bayraklar ve trikoskopi bulgularından ayırıcı tanıya giden yapılandırılmış rehber.",
      de: "Strukturierter Leitfaden von Follikel-Grundlagen, Zupftest und Vernarbungs-Warnzeichen über Trichoskopie-Befunde bis zur Differentialdiagnose.",
      en: "Structured guide from follicle basics, pull test, and scarring red flags through trichoscopy findings to differential diagnosis."
    },
    filterAll: { tr: "Tümü", de: "Alle", en: "All" },
    filterFinding: { tr: "Trikoskopi Bulguları", de: "Trichoskopie-Befunde", en: "Trichoscopy Findings" },
    filterDiagnosis: { tr: "Tanılar", de: "Diagnosen", en: "Diagnoses" },
    searchPlaceholder: {
      tr: "Bulgu veya tanı ara: sarı nokta, ünlem saç, virgül saç, anizotrikozis…",
      de: "Befund oder Diagnose suchen: gelbe Punkte, Ausrufezeichenhaar, Kommahaar…",
      en: "Search finding or diagnosis: yellow dots, exclamation mark, comma hair…"
    },
    searchLabel: { tr: "Saçlı deri veya trikoskopi kaydı ara", de: "Kopfhaut- oder Trichoskopie-Eintrag suchen", en: "Search scalp or trichoscopy record" },
    noMatch: {
      tr: "Eşleşen kayıt bulunamadı. Farklı bir bulgu adı veya filtre deneyin.",
      de: "Kein passender Eintrag gefunden. Versuchen Sie einen anderen Begriff oder Filter.",
      en: "No matching record found. Try another term or filter."
    },
    backToList: { tr: "← Tüm kayıtlara dön", de: "← Zurück zur Übersicht", en: "← Back to all records" },
    openRecord: { tr: "Detayı aç →", de: "Details öffnen →", en: "Open record →" },
    imgPlaceholder: { tr: "Görsel eklenecek", de: "Bild wird ergänzt", en: "Image to be added" },
    imgPlaceholderNote: {
      tr: "Açık lisanslı uygun klinik veya trikoskopi fotoğrafı doğrulandığında eklenecektir.",
      de: "Ein passendes offen lizenziertes klinisches oder trichoskopisches Foto wird nach Prüfung ergänzt.",
      en: "A verified open-licensed clinical or trichoscopic photograph will be added once confirmed."
    },
    secWhatIsSeen: { tr: "Ne Görülür?", de: "Was ist zu sehen?", en: "What Is Seen" },
    secSuggests: { tr: "Hangi Tanıları Düşündürür?", de: "Welche Diagnosen sind zu bedenken?", en: "Diagnoses to Consider" },
    secClinicalClues: { tr: "Klinik İpuçları", de: "Klinische Hinweise", en: "Clinical Clues" },
    secTrichoscopy: { tr: "Trikoskopi Bulguları", de: "Trichoskopie-Befunde", en: "Trichoscopy Findings" },
    secLinkedFindings: { tr: "İlgili Trikoskopi Kayıtları", de: "Verknüpfte Trichoskopie-Befunde", en: "Linked Trichoscopy Findings" },
    secDifferentials: { tr: "Ayırıcı Tanı", de: "Differentialdiagnosen", en: "Differential Diagnosis" },
    secBiopsy: { tr: "Ne Zaman Biyopsi / Sevk?", de: "Wann Biopsie / Überweisung?", en: "When to Biopsy or Refer" },
    secManagement: { tr: "Tedavi Genel Çerçevesi (Etken Madde)", de: "Therapierahmen (Wirkstoffe)", en: "Management Framework (INN)" },
    secPatient: { tr: "Hasta İçin Özet", de: "Patientenerklärung", en: "Patient Summary" },
    sourcesTitle: { tr: "Kaynaklar", de: "Quellen", en: "Sources" },
    creditPrefix: { tr: "Fotoğraf:", de: "Foto:", en: "Photo:" },
    sourceLink: { tr: "Kaynak", de: "Quelle", en: "Source" },
    countSuffix: { tr: "kayıt", de: "Einträge", en: "records" }
  };

  function lang() {
    const l = document.documentElement.lang;
    return l === "tr" || l === "de" ? l : "en";
  }

  function t(obj) {
    if (!obj || typeof obj !== "object") return String(obj || "");
    const l = lang();
    return obj[l] || obj.en || "";
  }

  function el(parent, tag, text, cls, attrs) {
    const node = document.createElement(tag);
    if (text != null && text !== "") node.textContent = text;
    if (cls) node.className = cls;
    if (attrs) Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (parent) parent.appendChild(node);
    return node;
  }

  function appendCitations(parent, ids) {
    if (!Array.isArray(ids) || !ids.length) return;
    const sup = el(parent, "sup", "", "nail-sup");
    ids.forEach((id, idx) => {
      if (idx > 0) el(sup, "span", ",", "nail-sup-sep");
      const a = el(sup, "a", String(id), "", {
        href: `#hair-src-${id}`,
        "aria-label": `${t(UI.sourcesTitle)} ${id}`
      });
      a.addEventListener("click", ev => {
        ev.preventDefault();
        const details = document.getElementById("hairSourcesDetails");
        if (details) details.open = true;
        const target = document.getElementById(`hair-src-${id}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function groupLabel(group) {
    if (group === "diagnosis") return t(UI.filterDiagnosis);
    return t(UI.filterFinding);
  }

  function renderBasics(parent, data) {
    if (!data.basics) return;
    const box = el(parent, "section", "", "nail-anatomy-card", { "aria-label": t(data.basics.title) });
    el(box, "h3", t(data.basics.title), "nail-section-h3");
    el(box, "p", t(data.basics.intro), "nail-muted");
    const grid = el(box, "div", "", "hair-basics-grid");
    (data.basics.items || []).forEach(item => {
      const card = el(grid, "article", "", "hair-basics-item");
      el(card, "h4", t(item.title));
      const p = el(card, "p", t(item.text));
      appendCitations(p, item.sourceIds);
    });
  }

  function renderRedFlags(parent, data) {
    if (!data.redFlags) return;
    const box = el(parent, "section", "", "nail-redflags", { "aria-label": t(data.redFlags.title) });
    el(box, "h3", t(data.redFlags.title), "nail-redflags-title");
    el(box, "p", t(data.redFlags.intro), "nail-redflags-intro");
    const ul = el(box, "ul", "", "nail-redflags-list");
    (data.redFlags.items || []).forEach(item => {
      const li = el(ul, "li");
      el(li, "strong", t(item.label) + ": ");
      li.appendChild(document.createTextNode(t(item.text)));
      appendCitations(li, item.sourceIds);
    });
    if (data.redFlags.biopsyLinkLabel) {
      el(box, "a", t(data.redFlags.biopsyLinkLabel), "hair-biopsy-link", { href: "#biopsyExcisionModule" });
    }
  }

  function renderLabPanel(parent, data) {
    if (!data.labPanel) return;
    const box = el(parent, "section", "", "hair-lab-box", { "aria-label": t(data.labPanel.title) });
    el(box, "h3", t(data.labPanel.title), "nail-section-h3");
    el(box, "p", t(data.labPanel.intro), "nail-muted");
    const ul = el(box, "ul", "", "hair-lab-list");
    (data.labPanel.items || []).forEach(item => {
      const li = el(ul, "li");
      el(li, "strong", t(item.label) + ": ");
      li.appendChild(document.createTextNode(t(item.text)));
      appendCitations(li, item.sourceIds);
    });
  }

  function renderDetail(parent, record, data) {
    const wrap = el(parent, "article", "", "nail-detail");
    const topBar = el(wrap, "div", "", "nail-detail-top");
    const backBtn = el(topBar, "button", t(UI.backToList), "nail-back-btn", { type: "button" });
    backBtn.addEventListener("click", () => {
      state.selectedId = null;
      render();
      root.scrollIntoView({ behavior: "auto", block: "start" });
    });
    el(topBar, "span", groupLabel(record.group), "nail-badge");

    const titleH = el(wrap, "h3", t(record.title), "nail-detail-title", { tabindex: "-1" });
    el(wrap, "p", t(record.subtitle), "nail-detail-sub");

    if (record.image && record.image.src) {
      const mediaBox = el(wrap, "div", "", "nail-detail-media");
      const fig = el(mediaBox, "figure", "", "nail-photo-fig");
      el(fig, "img", "", "nail-photo-img", {
        src: record.image.src,
        alt: t(record.image.alt),
        loading: "eager",
        decoding: "async"
      });
      const cap = el(fig, "figcaption", "", "nail-photo-cap");
      el(cap, "span", t(record.image.caption), "nail-photo-desc");
      const credit = el(cap, "span", "", "nail-photo-credit");
      credit.appendChild(document.createTextNode(`${t(UI.creditPrefix)} ${record.image.author} · `));
      el(credit, "a", record.image.license, "", { href: record.image.licenseUrl, target: "_blank", rel: "noopener noreferrer" });
      if (/BY-SA/i.test(record.image.license || "")) {
        const l = lang();
        const saNote = l === "de"
          ? ` (Bearbeitet — lizenziert unter ${record.image.license})`
          : l === "tr"
            ? ` (Düzenlendi — ${record.image.license} ile lisanslıdır)`
            : ` (Adapted — licensed under ${record.image.license})`;
        credit.appendChild(document.createTextNode(saNote));
      }
      credit.appendChild(document.createTextNode(" · "));
      el(credit, "a", workTitle(record.image.sourceUrl) || t(UI.sourceLink), "", { href: record.image.sourceUrl, target: "_blank", rel: "noopener noreferrer" });
    }

    const addSection = (headingObj, textObj, cls) => {
      if (!textObj) return;
      const sec = el(wrap, "div", "", cls || "nail-detail-sec");
      el(sec, "h4", t(headingObj));
      const p = el(sec, "p", t(textObj));
      appendCitations(p, record.sourceIds);
    };

    if (record.group === "diagnosis") {
      addSection(UI.secClinicalClues, record.clinicalClues);
      addSection(UI.secTrichoscopy, record.trichoscopy);
      if (Array.isArray(record.findingIds) && record.findingIds.length) {
        const linkSec = el(wrap, "div", "", "nail-detail-sec");
        el(linkSec, "h4", t(UI.secLinkedFindings));
        const chips = el(linkSec, "div", "", "hair-finding-chips");
        record.findingIds.forEach(fid => {
          const targetRec = data.records.find(r => r.id === fid);
          if (!targetRec) return;
          const btn = el(chips, "button", t(targetRec.title) + " →", "hair-finding-chip", { type: "button" });
          btn.addEventListener("click", () => {
            state.selectedId = fid;
            render();
            root.scrollIntoView({ behavior: "auto", block: "start" });
          });
        });
      }
    } else {
      addSection(UI.secWhatIsSeen, record.whatIsSeen);
      addSection(UI.secSuggests, record.suggestsDiagnoses);
    }

    const diffSec = el(wrap, "div", "", "nail-detail-sec");
    el(diffSec, "h4", t(UI.secDifferentials));
    const ul = el(diffSec, "ul", "", "nail-diff-list");
    const diffs = record.differentials?.[lang()] || record.differentials?.en || [];
    diffs.forEach(item => el(ul, "li", item));

    if (record.whenToBiopsyOrRefer) {
      const bioSec = el(wrap, "div", "", "nail-detail-sec nail-biopsy-callout");
      el(bioSec, "h4", t(UI.secBiopsy));
      const p = el(bioSec, "p", t(record.whenToBiopsyOrRefer));
      appendCitations(p, record.sourceIds);
      if (data.redFlags?.biopsyLinkLabel) {
        el(bioSec, "a", t(data.redFlags.biopsyLinkLabel), "hair-biopsy-link", { href: "#biopsyExcisionModule" });
      }
    }
    if (record.management) {
      addSection(UI.secManagement, record.management);
    }
    addSection(UI.secPatient, record.patientExplanation, "nail-detail-sec nail-patient-callout");

    try { titleH.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  function renderSources(parent, data) {
    const details = el(parent, "details", "", "nail-sources", { id: "hairSourcesDetails" });
    el(details, "summary", `${t(UI.sourcesTitle)} (${data.sources.length})`);
    const ol = el(details, "ol", "", "nail-sources-list");
    data.sources.forEach(src => {
      const li = el(ol, "li", "", "", { id: `hair-src-${src.id}` });
      li.appendChild(document.createTextNode(`${src.citation} `));
      if (src.url) {
        el(li, "a", t(UI.sourceLink) + " ↗", "", { href: src.url, target: "_blank", rel: "noopener noreferrer" });
      }
    });
  }

  // German search accepts the printed spelling and both common phone-keyboard variants.
  function foldGermanSearch(text, expandUmlauts) {
    const letters = expandUmlauts ? { ä: "ae", ö: "oe", ü: "ue", ß: "ss" } : { ä: "a", ö: "o", ü: "u", ß: "ss" };
    return text.normalize("NFC").replace(/[äöüß]/g, letter => letters[letter]);
  }

  function matchesQuery(record, q) {
    if (!q) return true;
    const hay = [
      t(record.title),
      t(record.subtitle),
      t(record.whatIsSeen),
      t(record.suggestsDiagnoses),
      t(record.clinicalClues),
      t(record.trichoscopy),
      ...(record.differentials?.[lang()] || [])
    ].join(" ").toLowerCase();
    if (hay.includes(q)) return true;
    if (lang() !== "de") return false;
    return foldGermanSearch(hay, true).includes(foldGermanSearch(q, true)) ||
      foldGermanSearch(hay, false).includes(foldGermanSearch(q, false));
  }

  function render() {
    const data = window.DOCUTIS_HAIR_DATA;
    root.replaceChildren();

    const header = el(root, "div", "", "nail-header");
    el(header, "p", t(UI.eyebrow), "eyebrow");
    el(header, "h2", t(UI.title), "nail-main-title");
    el(header, "p", t(UI.lead), "nail-lead");
    el(header, "p", t(data.disclaimer), "nail-disclaimer");

    const selected = state.selectedId ? data.records.find(r => r.id === state.selectedId) : null;
    if (selected) {
      renderDetail(root, selected, data);
      renderSources(root, data);
      return;
    }

    renderBasics(root, data);
    renderRedFlags(root, data);
    renderLabPanel(root, data);

    const practiceBar = el(root, "div", "", "guide-practice-bar");
    el(practiceBar, "p", lang() === "tr"
      ? "Saç ve saçlı deri bulgularını görselli trikoskopi vakalarıyla pekiştirin."
      : lang() === "de"
        ? "Vertiefen Sie Haar- und Kopfhautbefunde mit bebilderten Trichoskopie-Übungsfällen."
        : "Reinforce hair and scalp findings with illustrated trichoscopy teaching cases.");
    el(practiceBar, "a", lang() === "tr"
      ? "İlgili vakalarla pratik yap →"
      : lang() === "de"
        ? "Mit passenden Fällen üben →"
        : "Practise related cases →", "guide-practice-cta", {
      href: "?hairnailDomain=hair#hairnailCasesModule"
    });

    const controls = el(root, "div", "", "nail-controls");
    const hasDiagnoses = data.records.some(r => r.group === "diagnosis");
    const tabs = [["all", t(UI.filterAll)], ["finding", t(UI.filterFinding)]];
    if (hasDiagnoses) tabs.push(["diagnosis", t(UI.filterDiagnosis)]);

    const tabBar = el(controls, "div", "", "nail-filter-bar", { role: "group", "aria-label": t(UI.title) });
    tabs.forEach(([key, label]) => {
      const btn = el(tabBar, "button", label, "filter-button" + (state.group === key ? " active" : ""), {
        type: "button",
        "aria-pressed": state.group === key ? "true" : "false"
      });
      btn.addEventListener("click", () => { state.group = key; render(); });
    });

    const searchWrap = el(controls, "div", "", "nail-search-wrap");
    const input = el(searchWrap, "input", "", "nail-search-input", {
      type: "search",
      value: state.query,
      placeholder: t(UI.searchPlaceholder),
      "aria-label": t(UI.searchLabel),
      autocomplete: "off"
    });
    input.addEventListener("input", () => {
      state.query = input.value;
      const pos = input.selectionStart;
      render();
      const fresh = root.querySelector(".nail-search-input");
      if (fresh) { fresh.focus(); if (pos != null) fresh.setSelectionRange(pos, pos); }
    });

    const q = state.query.trim().toLowerCase();
    const visible = data.records.filter(r => (state.group === "all" || r.group === state.group) && matchesQuery(r, q));
    el(controls, "p", `${visible.length} ${t(UI.countSuffix)}`, "nail-count", { role: "status", "aria-live": "polite" });

    if (!visible.length) {
      el(root, "p", t(UI.noMatch), "nail-empty");
    } else {
      const grid = el(root, "div", "", "nail-card-grid");
      visible.forEach(rec => {
        const card = el(grid, "button", "", "nail-card", { type: "button" });
        card.addEventListener("click", () => {
          state.selectedId = rec.id;
          render();
          root.scrollIntoView({ behavior: "auto", block: "start" });
        });
        if (rec.image && rec.image.src) {
          const thumb = el(card, "div", "", "nail-card-thumb");
          el(thumb, "img", "", "", {
            src: rec.image.src,
            alt: t(rec.image.alt),
            loading: "lazy",
            decoding: "async"
          });
        }
        const body = el(card, "div", "", "nail-card-body");
        el(body, "span", groupLabel(rec.group), "nail-badge");
        el(body, "h3", t(rec.title), "nail-card-title");
        el(body, "p", t(rec.subtitle), "nail-card-sub");
        el(body, "span", t(UI.openRecord), "nail-card-cta");
      });
    }

    renderSources(root, data);
  }

  const langSelect = document.getElementById("docutisLanguage");
  if (langSelect) langSelect.addEventListener("change", render);
  window.addEventListener("docutis:locale-ready", render);
  render();
})();
