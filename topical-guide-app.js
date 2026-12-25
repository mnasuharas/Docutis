/* Docutis Topical Therapy guide renderer. Data lives in topical-guide-data.js. */
(function () {
  "use strict";
  const root = document.getElementById("topicalGuideApp");
  if (!root || !window.DOCUTIS_TOPICAL_GUIDE || !window.DOCUTIS_TOPICAL_FTU) return;
  const data = window.DOCUTIS_TOPICAL_GUIDE;
  const ftuApi = window.DOCUTIS_TOPICAL_FTU;
  const state = { ageBand: "adult", sex: "male", applicationsPerDay: 2, days: 14, selected: {} };

  const UI = {
    eyebrow: { en: "REFERENCE · TOPICAL THERAPY", tr: "TANI REHBERİ · TOPİKAL TEDAVİ", de: "NACHSCHLAGEWERK · TOPISCHE THERAPIE" },
    title: { en: "Topical Therapy and Corticosteroid Guide", tr: "Topikal Tedavi ve Kortikosteroid Rehberi", de: "Leitfaden topische Therapie und Glukokortikosteroide" },
    lead: { en: "Praxis-oriented notes on Niedner classes, vehicles, fingertip-unit amounts and safety rules. Educational draft pending clinician review.", tr: "Niedner sınıfları, taşıyıcılar, parmak ucu ünitesi miktarları ve güvenlik kuralları üzerine poliklinik notları. Hekim incelemesi bekleyen eğitim taslağı.", de: "Praxisnahe Hinweise zu Niedner-Klassen, Grundlagen, Finger-Tip-Units und Sicherheitsregeln. Lehrentwurf, ärztliche Prüfung ausstehend." },
    sourcesTitle: { en: "Sources", tr: "Kaynaklar", de: "Quellen" },
    calcTitle: { en: "FTU calculator", tr: "FTU hesaplayıcı", de: "FTU-Rechner" },
    calcLead: { en: "Select body areas, age band, applications per day and days. The result is an estimated total in grams to prescribe, not a personal dose instruction.", tr: "Vücut bölgelerini, yaş grubunu, günlük uygulama sayısını ve gün sayısını seçin. Sonuç, reçete için tahmini toplam gramdır; kişisel doz talimatı değildir.", de: "Körperareale, Altersgruppe, Anwendungen pro Tag und Tage wählen. Das Ergebnis ist eine geschätzte Gesamtmenge in Gramm zur Verordnung, keine persönliche Dosieranweisung." },
    age: { en: "Age band", tr: "Yaş grubu", de: "Altersgruppe" },
    sex: { en: "Adult fingertip", tr: "Yetişkin parmak ucu", de: "Erwachsenen-Fingerkuppe" },
    male: { en: "Adult male (0.5 g / FTU)", tr: "Yetişkin erkek (0,5 g / FTU)", de: "Erwachsener Mann (0,5 g / FTU)" },
    female: { en: "Adult female (0.4 g / FTU)", tr: "Yetişkin kadın (0,4 g / FTU)", de: "Erwachsene Frau (0,4 g / FTU)" },
    apps: { en: "Applications per day", tr: "Günde uygulama", de: "Anwendungen pro Tag" },
    days: { en: "Days", tr: "Gün", de: "Tage" },
    areas: { en: "Body areas", tr: "Vücut bölgeleri", de: "Körperareale" },
    result: { en: "Estimated total", tr: "Tahmini toplam", de: "Geschätzte Gesamtmenge" },
    grams: { en: "g", tr: "g", de: "g" },
    ftuUnit: { en: "FTU per application", tr: "FTU (uygulama başına)", de: "FTU je Anwendung" },
    none: { en: "Select at least one body area.", tr: "En az bir vücut bölgesi seçin.", de: "Mindestens ein Körperareal wählen." },
    inns: { en: "Representative INN names", tr: "Örnek INN adları", de: "Beispielhafte INN-Namen" }
  };

  const AGE = [
    ["adult", { en: "Adult", tr: "Yetişkin", de: "Erwachsene" }],
    ["6-10y", { en: "Child 6–10 years", tr: "Çocuk 6–10 yaş", de: "Kind 6–10 Jahre" }],
    ["3-5y", { en: "Child 3–5 years", tr: "Çocuk 3–5 yaş", de: "Kind 3–5 Jahre" }],
    ["1-2y", { en: "Child 1–2 years", tr: "Çocuk 1–2 yaş", de: "Kind 1–2 Jahre" }],
    ["3-6m", { en: "Infant 3–6 months", tr: "Bebek 3–6 ay", de: "Säugling 3–6 Monate" }]
  ];

  const AREA_LABEL = {
    faceNeck: { en: "Face and neck", tr: "Yüz ve boyun", de: "Gesicht und Hals" },
    trunkFront: { en: "Trunk, front", tr: "Gövde, ön", de: "Stamm, vorn" },
    trunkBack: { en: "Trunk, back", tr: "Gövde, arka", de: "Stamm, hinten" },
    arm: { en: "arm", tr: "kol", de: "Arm" },
    hand: { en: "hand", tr: "el", de: "Hand" },
    leg: { en: "leg", tr: "bacak", de: "Bein" },
    foot: { en: "foot", tr: "ayak", de: "Fuß" },
    armHand: { en: "arm and hand", tr: "kol ve el", de: "Arm und Hand" },
    legFoot: { en: "leg and foot", tr: "bacak ve ayak", de: "Bein und Fuß" }
  };

  function lang() {
    const l = document.documentElement.lang;
    return l === "tr" || l === "de" ? l : "en";
  }
  function fmt(value) {
    const text = String(value);
    return lang() === "en" ? text : text.replace(".", ",");
  }
  function ensureStyles() {
    if (document.getElementById("clinicToolStyles")) return;
    const style = document.createElement("style");
    style.id = "clinicToolStyles";
    style.textContent = ".clinic-tool-form{display:grid;gap:10px}.clinic-tool-areas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.clinic-tool-area{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 10px;border:1px solid var(--color-border);border-radius:8px;background:#fff}.clinic-tool-area input{width:20px;height:20px;min-height:20px}.clinic-tool-field{display:grid;gap:4px}.clinic-tool-field select,.clinic-tool-field input{min-height:44px}@media(max-width:760px){.clinic-tool-areas{grid-template-columns:minmax(0,1fr)}}";
    document.head.appendChild(style);
  }
  function t(obj) {
    if (!obj || typeof obj !== "object") return String(obj || "");
    return obj[lang()] || obj.en || "";
  }
  function el(parent, tag, text, cls, attrs) {
    const node = document.createElement(tag);
    if (text != null && text !== "") node.textContent = text;
    if (cls) node.className = cls;
    if (attrs) Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (parent) parent.appendChild(node);
    return node;
  }
  function prefersReducedMotion() {
    try { return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
    catch (error) { return false; }
  }
  function appendCitations(parent, ids) {
    if (!Array.isArray(ids) || !ids.length) return;
    const sup = el(parent, "sup", "", "nail-sup");
    ids.forEach((id, idx) => {
      if (idx > 0) el(sup, "span", ",", "nail-sup-sep");
      const a = el(sup, "a", String(id), "", { href: "#topical-src-" + id, "aria-label": t(UI.sourcesTitle) + " " + id });
      a.addEventListener("click", ev => {
        ev.preventDefault();
        const details = document.getElementById("topicalSourcesDetails");
        if (details) details.open = true;
        const target = document.getElementById("topical-src-" + id);
        if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      });
    });
  }
  function areaKeys() {
    return Object.keys(ftuApi.chart.bands[state.ageBand]);
  }
  function selectedAreas() {
    return areaKeys().flatMap(id => {
      const paired = id === "arm" || id === "hand" || id === "leg" || id === "foot" || id === "armHand" || id === "legFoot";
      if (!paired) return state.selected[id] ? [{ id, count: 1 }] : [];
      const count = (state.selected[id + "1"] ? 1 : 0) + (state.selected[id + "2"] ? 1 : 0);
      return count ? [{ id, count }] : [];
    });
  }
  function renderCalculator(parent) {
    const box = el(parent, "section", "", "nail-anatomy-card", { "aria-labelledby": "topicalFtuTitle" });
    el(box, "h3", t(UI.calcTitle), "nail-section-h3", { id: "topicalFtuTitle" });
    el(box, "p", t(UI.calcLead), "nail-muted");
    const form = el(box, "form", "", "clinic-tool-form");
    form.addEventListener("submit", ev => ev.preventDefault());

    const ageLabel = el(form, "label", "", "clinic-tool-field");
    el(ageLabel, "span", t(UI.age));
    const age = el(ageLabel, "select", "", "nail-search-input", { id: "topicalAgeBand" });
    AGE.forEach(([value, label]) => {
      const opt = el(age, "option", t(label));
      opt.value = value;
      if (value === state.ageBand) opt.selected = true;
    });
    age.addEventListener("change", () => { state.ageBand = age.value; state.selected = {}; render(); });

    if (state.ageBand === "adult") {
      const sexLabel = el(form, "label", "", "clinic-tool-field");
      el(sexLabel, "span", t(UI.sex));
      const sex = el(sexLabel, "select", "", "nail-search-input", { id: "topicalSex" });
      [["male", UI.male], ["female", UI.female]].forEach(([value, label]) => {
        const opt = el(sex, "option", t(label));
        opt.value = value;
        if (value === state.sex) opt.selected = true;
      });
      sex.addEventListener("change", () => { state.sex = sex.value; render(); });
    }

    const appsLabel = el(form, "label", "", "clinic-tool-field");
    el(appsLabel, "span", t(UI.apps));
    const apps = el(appsLabel, "input", "", "nail-search-input", { id: "topicalApps", type: "number", min: "1", max: "4", step: "1" });
    apps.value = String(state.applicationsPerDay);
    apps.addEventListener("change", () => { state.applicationsPerDay = Number(apps.value) || 1; render(); });

    const daysLabel = el(form, "label", "", "clinic-tool-field");
    el(daysLabel, "span", t(UI.days));
    const days = el(daysLabel, "input", "", "nail-search-input", { id: "topicalDays", type: "number", min: "1", max: "90", step: "1" });
    days.value = String(state.days);
    days.addEventListener("change", () => { state.days = Number(days.value) || 1; render(); });

    el(form, "p", t(UI.areas), "nail-muted");
    const grid = el(form, "div", "", "clinic-tool-areas");
    areaKeys().forEach(id => {
      const paired = id === "arm" || id === "hand" || id === "leg" || id === "foot" || id === "armHand" || id === "legFoot";
      const sides = paired ? [1, 2] : [1];
      sides.forEach(side => {
        const row = el(grid, "label", "", "clinic-tool-area");
        const boxInput = el(row, "input", "", "", { type: "checkbox" });
        const key = paired ? id + side : id;
        boxInput.checked = Boolean(state.selected[key]);
        const sideLabel = paired ? (side === 1 ? { en: "Left ", tr: "Sol ", de: "Links: " } : { en: "Right ", tr: "Sağ ", de: "Rechts: " }) : { en: "", tr: "", de: "" };
        el(row, "span", t(sideLabel) + t(AREA_LABEL[id]) + " · " + fmt(ftuApi.chart.bands[state.ageBand][id]) + " FTU");
        boxInput.addEventListener("change", () => {
          state.selected[key] = boxInput.checked;
          render();
        });
      });
    });

    const live = el(box, "p", "", "clinic-tool-result", { role: "status", "aria-live": "polite" });
    const areas = selectedAreas();
    if (!areas.length) live.textContent = t(UI.none);
    else {
      const out = ftuApi.calculate({ ageBand: state.ageBand, sex: state.sex, areas, applicationsPerDay: state.applicationsPerDay, days: state.days });
      live.textContent = t(UI.result) + ": " + fmt(out.grams) + " " + t(UI.grams) + " · " + fmt(out.ftu) + " " + t(UI.ftuUnit);
    }
  }
  function renderSources(parent) {
    const details = el(parent, "details", "", "nail-sources", { id: "topicalSourcesDetails" });
    el(details, "summary", t(UI.sourcesTitle));
    const list = el(details, "ol", "", "nail-sources-list");
    data.sources.forEach(src => {
      const item = el(list, "li", "", "", { id: "topical-src-" + src.id });
      const a = el(item, "a", src.citation);
      a.href = src.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  }
  function render() {
    ensureStyles();
    root.replaceChildren();
    const header = el(root, "header", "", "nail-header");
    el(header, "p", t(UI.eyebrow), "eyebrow");
    el(header, "h2", t(UI.title), "nail-main-title");
    el(header, "p", t(UI.lead), "nail-lead");
    el(header, "p", t(data.disclaimer), "nail-disclaimer");

    data.sections.forEach(section => {
      const block = el(root, "section", "", "nail-anatomy-card", { "aria-labelledby": "topical-" + section.id });
      el(block, "h3", t(section.title), "nail-section-h3", { id: "topical-" + section.id });
      const intro = el(block, "p", t(section.intro), "nail-muted");
      appendCitations(intro, section.sourceIds);
      if (section.classes) {
        section.classes.forEach(row => {
          const card = el(block, "article", "", "hair-basics-item");
          el(card, "h4", t(row.label));
          el(card, "p", t(UI.inns) + ": " + row.inns.join(", "));
          el(card, "p", t(row.use));
        });
      }
      if (section.rows) {
        const wrap = el(block, "div", "", "nail-table-wrap");
        const table = el(wrap, "table", "", "nail-compare-table");
        const thead = el(table, "thead");
        const hr = el(thead, "tr");
        el(hr, "th", lang() === "tr" ? "Bölge / durum" : lang() === "de" ? "Lokalisation / Zustand" : "Site / state");
        el(hr, "th", lang() === "tr" ? "Taşıyıcı" : lang() === "de" ? "Grundlage" : "Vehicle");
        const tb = el(table, "tbody");
        section.rows.forEach(row => {
          const tr = el(tb, "tr");
          el(tr, "td", t(row.site));
          el(tr, "td", t(row.vehicle));
        });
      }
      if (section.items) {
        section.items.forEach(item => {
          const card = el(block, "article", "", "hair-basics-item");
          el(card, "h4", t(item.title));
          const p = el(card, "p", t(item.text));
          appendCitations(p, item.sourceIds);
        });
      }
      if (section.id === "ftu") renderCalculator(block);
    });
    renderSources(root);
  }

  const langSelect = document.getElementById("docutisLanguage");
  if (langSelect) langSelect.addEventListener("change", render);
  window.addEventListener("docutis:locale-ready", render);
  render();
})();
