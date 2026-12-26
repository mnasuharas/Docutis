/* Docutis Nail Changes — Interactive Finding-to-Diagnosis Reference Renderer.
   Presentation only; clinical data lives in nail-data.js. */
(function () {
  "use strict";
  const root = document.getElementById("nailChangesApp");
  if (!root || !window.DOCUTIS_NAIL_DATA) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const state = { group: "all", query: "", selectedId: null };

  // The file name on Wikimedia Commons is the title of the work; CC licences before 4.0 ask for the title.
  const workTitle = url => {
    const name = /commons\.wikimedia\.org\/wiki\/File:([^?#]+)/.exec(url || "");
    try { return name ? "“" + decodeURIComponent(name[1]).replace(/_/g, " ").replace(/\.\w{3,4}$/, "") + "”" : ""; } catch (e) { return ""; }
  };
  const UI = {
    eyebrow: { tr: "TANI REHBERİ · TIRNAK", de: "NACHSCHLAGEWERK · NÄGEL", en: "REFERENCE · NAILS" },
    title: { tr: "Tırnak Değişiklikleri", de: "Nagelveränderungen", en: "Nail Changes" },
    lead: {
      tr: "Bulgudan tanıya giden görselli tırnak rehberi: renk, şekil/yüzey değişikliklerini ve temel tırnak tanılarını onikodermoskopi ipuçlarıyla inceleyin.",
      de: "Vom Befund zur Diagnose: Farb-, Form- und Oberflächenveränderungen sowie zentrale Nageldiagnosen mit Onychodermatoskopie-Hinweisen.",
      en: "Finding-to-diagnosis nail reference: explore colour, shape/surface changes, and core nail diagnoses with onychodermoscopy clues."
    },
    anatomyHeading: { tr: "Tırnak Ünitesi Anatomisi", de: "Anatomie der Nageleinheit", en: "Nail Unit Anatomy" },
    anatomySub: {
      tr: "Lezyonun kökenini (matriks mi, tırnak yatağı mı, kıvrım mı?) belirlemek ayırıcı tanıyı ve biyopsi yerini doğrudan yönlendirir.",
      de: "Die Zuordnung des Ursprungs (Matrix, Nagelbett oder Falz) lenkt Differentialdiagnose und Biopsiestelle unmittelbar.",
      en: "Identifying the anatomic origin (matrix, nail bed, or fold) directly guides the differential diagnosis and biopsy site."
    },
    anatomyAria: {
      tr: "Tırnak anatomisi diyagramı: matriks, tırnak yatağı, lunula, hiponişyum, kütikül, lateral kıvrımlar ve tırnak plağı",
      de: "Diagramm der Nagelanatomie: Matrix, Nagelbett, Lunula, Hyponychium, Kutikula, laterale Nagelfalze und Nagelplatte",
      en: "Nail anatomy diagram showing matrix, nail bed, lunula, hyponychium, cuticle, lateral folds, and nail plate"
    },
    dorsalTitle: { tr: "Dorsal Görünüm", de: "Dorsale Ansicht", en: "Dorsal View" },
    sagittalTitle: { tr: "Sagittal Kesit", de: "Sagittalschnitt", en: "Sagittal Section" },
    sagittalAriaDe: "Sagittalschnitt der Nageleinheit: proximaler Nagelfalz, Kutikula, Nagelplatte, Matrix, Nagelbett und Hyponychium",
    lblMatrix: { tr: "Matriks", de: "Matrix", en: "Matrix" },
    lblBed: { tr: "Tırnak yatağı", de: "Nagelbett", en: "Nail bed" },
    lblLunula: { tr: "Lunula", de: "Lunula", en: "Lunula" },
    lblHyponychium: { tr: "Hiponişyum", de: "Hyponychium", en: "Hyponychium" },
    lblCuticle: { tr: "Kütikül", de: "Kutikula", en: "Cuticle" },
    lblLateralFold: { tr: "Lateral kıvrımlar", de: "Laterale Falze", en: "Lateral folds" },
    lblPlate: { tr: "Tırnak plağı", de: "Nagelplatte", en: "Nail plate" },
    lblProxFold: { tr: "Proksimal kıvrım", de: "Proximaler Falz", en: "Proximal fold" },
    filterAll: { tr: "Tümü", de: "Alle", en: "All" },
    filterColor: { tr: "Renk Bulguları", de: "Farbbefunde", en: "Colour Findings" },
    filterShape: { tr: "Şekil / Yüzey", de: "Form / Oberfläche", en: "Shape / Surface" },
    filterDiagnosis: { tr: "Tanılar", de: "Diagnosen", en: "Diagnoses" },
    searchPlaceholder: {
      tr: "Bulgu veya tanı ara: melanonişi, pitting, onikoliz, hematom…",
      de: "Befund oder Diagnose suchen: Melanonychie, Tüpfel, Onycholyse…",
      en: "Search finding or diagnosis: melanonychia, pitting, onycholysis…"
    },
    searchLabel: { tr: "Tırnak bulgusu ara", de: "Nagelbefund suchen", en: "Search nail findings" },
    noMatch: {
      tr: "Eşleşen tırnak kaydı bulunamadı. Farklı bir bulgu adı veya filtre deneyin.",
      de: "Kein passender Nageleintrag gefunden. Versuchen Sie einen anderen Begriff oder Filter.",
      en: "No matching nail record found. Try another term or filter."
    },
    backToList: { tr: "← Tüm bulgulara dön", de: "← Zurück zur Übersicht", en: "← Back to all findings" },
    openRecord: { tr: "Detayı aç →", de: "Details öffnen →", en: "Open record →" },
    imgPlaceholder: { tr: "Görsel eklenecek", de: "Bild wird ergänzt", en: "Image to be added" },
    imgPlaceholderNote: {
      tr: "Uygun açık lisanslı klinik/onikodermoskopi fotoğrafı doğrulandığında eklenecektir.",
      de: "Ein passendes offen lizenziertes klinisches bzw. onychodermatoskopisches Foto wird nach Prüfung ergänzt.",
      en: "A verified open-licensed clinical or onychodermoscopic photograph will be added once confirmed."
    },
    secDefinition: { tr: "Tanım", de: "Definition", en: "Definition" },
    secAppearance: { tr: "Tipik Klinik Görünüm", de: "Typisches klinisches Bild", en: "Typical Clinical Appearance" },
    secOnychoscopy: { tr: "Onikodermoskopi Bulguları", de: "Onychodermatoskopie-Befunde", en: "Onychodermoscopy Findings" },
    secDifferentials: { tr: "Ayırıcı Tanı", de: "Differentialdiagnosen", en: "Differential Diagnosis" },
    secCompare: { tr: "Benzerlerini Karşılaştır", de: "Ähnliche Befunde vergleichen", en: "Compare Look-Alikes" },
    secBiopsy: { tr: "Ne Zaman Biyopsi / Sevk?", de: "Wann Biopsie / Überweisung?", en: "When to Biopsy or Refer" },
    secManagement: { tr: "Pratik Yönetim Özeti", de: "Praktisches Management", en: "Practical Management Summary" },
    secPatient: { tr: "Hasta Açıklaması", de: "Patientenerklärung", en: "Patient Explanation" },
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

  function svgEl(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    if (parent) parent.appendChild(node);
    return node;
  }

  function appendCitations(parent, ids) {
    if (!Array.isArray(ids) || !ids.length) return;
    const sup = el(parent, "sup", "", "nail-sup");
    ids.forEach((id, idx) => {
      if (idx > 0) el(sup, "span", ",", "nail-sup-sep");
      const a = el(sup, "a", String(id), "", {
        href: `#nail-src-${id}`,
        "aria-label": `${t(UI.sourcesTitle)} ${id}`
      });
      a.addEventListener("click", ev => {
        ev.preventDefault();
        const details = document.getElementById("nailSourcesDetails");
        if (details) details.open = true;
        const target = document.getElementById(`nail-src-${id}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function groupLabel(group) {
    if (group === "color") return t(UI.filterColor);
    if (group === "shape") return t(UI.filterShape);
    return t(UI.filterDiagnosis);
  }

  function renderAnatomyDiagram(parent) {
    const box = el(parent, "section", "", "nail-anatomy-card", { "aria-labelledby": "nailAnatomyTitle" });
    el(box, "h3", t(UI.anatomyHeading), "nail-section-h3", { id: "nailAnatomyTitle" });
    el(box, "p", t(UI.anatomySub), "nail-muted");

    const grid = el(box, "div", "", "nail-anatomy-grid");

    // 1. Dorsal schematic
    const dorsalWrap = el(grid, "figure", "", "nail-anatomy-fig");
    el(dorsalWrap, "figcaption", t(UI.dorsalTitle), "nail-anatomy-cap");
    const svg1 = svgEl("svg", {
      viewBox: "0 0 360 210",
      width: "100%",
      role: "img",
      "aria-label": t(UI.anatomyAria)
    }, dorsalWrap);
    // Finger outline
    svgEl("path", { d: "M 105 202 L 105 90 Q 105 28 180 28 Q 255 28 255 90 L 255 202", fill: "#f7e7dc", stroke: "#8a6d5d", "stroke-width": 2 }, svg1);
    // Nail plate
    svgEl("rect", { x: 130, y: 48, width: 100, height: 112, rx: 22, fill: "#fdf2ee", stroke: "#b03a48", "stroke-width": 1.8 }, svg1);
    // Free edge / hyponychium zone
    svgEl("path", { d: "M 134 62 Q 180 50 226 62 L 226 54 Q 180 42 134 54 Z", fill: "#f3eee9", stroke: "#9ca3af", "stroke-width": 1 }, svg1);
    // Lunula
    svgEl("path", { d: "M 142 158 Q 180 132 218 158 Z", fill: "#ffffff", stroke: "#d4b5a6", "stroke-width": 1.2 }, svg1);
    // Cuticle
    svgEl("path", { d: "M 132 160 Q 180 168 228 160", fill: "none", stroke: "#8a6d5d", "stroke-width": 3, "stroke-linecap": "round" }, svg1);
    // Matrix dashed zone under proximal fold
    svgEl("rect", { x: 138, y: 168, width: 84, height: 24, rx: 8, fill: "rgba(181,18,27,0.10)", stroke: "#b5121b", "stroke-width": 1.4, "stroke-dasharray": "4,3" }, svg1);

    const dorsalLabels = [
      [180, 56, 340, 32, t(UI.lblHyponychium), "end"],
      [215, 96, 348, 86, t(UI.lblPlate), "end"],
      [238, 124, 348, 124, t(UI.lblLateralFold), "end"],
      [180, 148, 348, 158, t(UI.lblLunula), "end"],
      [148, 162, 12, 150, t(UI.lblCuticle), "start"],
      [152, 180, 12, 188, t(UI.lblMatrix), "start"],
      [155, 108, 12, 92, t(UI.lblBed), "start"]
    ];
    dorsalLabels.forEach(([x1, y1, x2, y2, label, anchor]) => {
      const lx = anchor === "end" ? x2 - 4 : x2 + 4;
      svgEl("line", { x1, y1, x2: anchor === "end" ? x2 - 64 : x2 + 64, y2, stroke: "#475569", "stroke-width": 1 }, svg1);
      svgEl("circle", { cx: x1, cy: y1, r: 2.5, fill: "#b5121b" }, svg1);
      const txt = svgEl("text", { x: lx, y: y2 + 4, "text-anchor": anchor, "font-size": 11, "font-weight": 700, fill: "#141414", "font-family": "system-ui, sans-serif" }, svg1);
      txt.textContent = label;
    });

    // 2. Sagittal schematic
    const sagWrap = el(grid, "figure", "", "nail-anatomy-fig");
    el(sagWrap, "figcaption", t(UI.sagittalTitle), "nail-anatomy-cap");
    const svg2 = svgEl("svg", {
      viewBox: "0 0 360 210",
      width: "100%",
      role: "img",
      "aria-label": lang() === "de" ? UI.sagittalAriaDe : t(UI.sagittalTitle)
    }, sagWrap);
    // Finger soft tissue
    svgEl("path", { d: "M 24 166 L 270 166 Q 332 166 332 126 Q 332 96 276 94 L 122 94 L 122 76 L 24 76 Z", fill: "#f7e7dc", stroke: "#8a6d5d", "stroke-width": 2 }, svg2);
    // Matrix pocket
    svgEl("path", { d: "M 64 102 Q 96 112 134 102", fill: "none", stroke: "#b5121b", "stroke-width": 5, "stroke-linecap": "round" }, svg2);
    // Nail bed
    svgEl("rect", { x: 134, y: 94, width: 138, height: 10, rx: 3, fill: "#f4b6bc" }, svg2);
    // Nail plate
    svgEl("path", { d: "M 72 95 L 296 86 L 298 94 L 74 102 Z", fill: "#fff7f2", stroke: "#b03a48", "stroke-width": 1.6 }, svg2);
    // Cuticle lip
    svgEl("path", { d: "M 118 76 Q 134 86 126 92", fill: "none", stroke: "#8a6d5d", "stroke-width": 3 }, svg2);

    const sagLabels = [
      [82, 76, 82, 34, t(UI.lblProxFold), "middle"],
      [126, 86, 178, 46, t(UI.lblCuticle), "middle"],
      [226, 88, 286, 48, t(UI.lblPlate), "middle"],
      [92, 108, 76, 192, t(UI.lblMatrix), "middle"],
      [204, 100, 194, 192, t(UI.lblBed), "middle"],
      [284, 98, 304, 192, t(UI.lblHyponychium), "middle"]
    ];
    sagLabels.forEach(([x1, y1, x2, y2, label, anchor]) => {
      svgEl("line", { x1, y1, x2, y2: y2 > 120 ? y2 - 14 : y2 + 6, stroke: "#475569", "stroke-width": 1 }, svg2);
      svgEl("circle", { cx: x1, cy: y1, r: 2.5, fill: "#b5121b" }, svg2);
      const txt = svgEl("text", { x: x2, y: y2, "text-anchor": anchor, "font-size": 11, "font-weight": 700, fill: "#141414", "font-family": "system-ui, sans-serif" }, svg2);
      txt.textContent = label;
    });
  }

  function renderRedFlags(parent, data) {
    const box = el(parent, "section", "", "nail-redflags", { "aria-labelledby": "nailRedFlagsTitle" });
    el(box, "h3", t(data.redFlags.title), "nail-redflags-title", { id: "nailRedFlagsTitle" });
    el(box, "p", t(data.redFlags.intro), "nail-redflags-intro");
    const list = el(box, "ul", "", "nail-redflags-list");
    data.redFlags.items.forEach(item => {
      const li = el(list, "li");
      el(li, "strong", t(item.label) + ": ");
      li.appendChild(document.createTextNode(t(item.text)));
      appendCitations(li, item.sourceIds);
    });
  }

  function renderDetail(parent, record, data) {
    const wrap = el(parent, "article", "", "nail-detail");
    const topBar = el(wrap, "div", "", "nail-detail-bar");
    const backBtn = el(topBar, "button", t(UI.backToList), "filter-button", { type: "button" });
    backBtn.addEventListener("click", () => {
      state.selectedId = null;
      render();
      root.scrollIntoView({ behavior: "auto", block: "start" });
    });
    el(topBar, "span", groupLabel(record.group), "nail-badge");

    const titleH = el(wrap, "h3", t(record.title), "nail-detail-title", { tabindex: "-1" });
    el(wrap, "p", t(record.subtitle), "nail-detail-sub");

    // Image or verified placeholder
    const mediaBox = el(wrap, "figure", "", "nail-detail-figure");
    if (record.image && record.image.src) {
      el(mediaBox, "img", "", "nail-detail-img", {
        src: record.image.src,
        alt: t(record.image.alt),
        loading: "lazy",
        decoding: "async"
      });
      const cap = el(mediaBox, "figcaption", "", "nail-detail-cap");
      el(cap, "span", t(record.image.caption) + " ");
      const credit = el(cap, "span", "", "nail-credit");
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
    } else {
      const ph = el(mediaBox, "div", "", "nail-img-placeholder");
      el(ph, "strong", t(UI.imgPlaceholder));
      el(ph, "span", t(UI.imgPlaceholderNote));
    }

    const addSection = (headingObj, textObj, cls) => {
      const sec = el(wrap, "div", "", cls || "nail-detail-sec");
      el(sec, "h4", t(headingObj));
      const p = el(sec, "p", t(textObj));
      appendCitations(p, record.sourceIds);
    };

    addSection(UI.secDefinition, record.definition);
    addSection(UI.secAppearance, record.typicalAppearance);
    addSection(UI.secOnychoscopy, record.onychodermoscopy);

    // Differentials list
    const diffSec = el(wrap, "div", "", "nail-detail-sec");
    el(diffSec, "h4", t(UI.secDifferentials));
    const ul = el(diffSec, "ul", "", "nail-diff-list");
    const diffs = record.differentials[lang()] || record.differentials.en || [];
    diffs.forEach(item => el(ul, "li", item));

    // Compare look-alikes mini table
    if (record.compareTable && record.compareTable.rows?.length) {
      const cmpSec = el(wrap, "div", "", "nail-detail-sec");
      el(cmpSec, "h4", t(UI.secCompare));
      const tblWrap = el(cmpSec, "div", "", "nail-table-wrap");
      const tbl = el(tblWrap, "table", "", "nail-compare-table");
      const thead = el(tbl, "thead");
      const hr = el(thead, "tr");
      const headers = record.compareTable.headers[lang()] || record.compareTable.headers.en || [];
      headers.forEach(h => el(hr, "th", h, "", { scope: "col" }));
      const tbody = el(tbl, "tbody");
      record.compareTable.rows.forEach(row => {
        const tr = el(tbody, "tr");
        const cells = row[lang()] || row.en || [];
        cells.forEach((c, idx) => el(tr, idx === 0 ? "th" : "td", c, "", idx === 0 ? { scope: "row" } : undefined));
      });
    }

    addSection(UI.secBiopsy, record.whenToBiopsyOrRefer, "nail-detail-sec nail-biopsy-callout");
    addSection(UI.secManagement, record.management);
    addSection(UI.secPatient, record.patientExplanation, "nail-detail-sec nail-patient-callout");

    // Focus heading for keyboard users
    try { titleH.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  function renderSources(parent, data) {
    const details = el(parent, "details", "", "nail-sources", { id: "nailSourcesDetails" });
    el(details, "summary", `${t(UI.sourcesTitle)} (${data.sources.length})`);
    const ol = el(details, "ol", "", "nail-sources-list");
    data.sources.forEach(src => {
      const li = el(ol, "li", "", "", { id: `nail-src-${src.id}` });
      li.appendChild(document.createTextNode(`${src.citation} `));
      if (src.url) {
        el(li, "a", t(UI.sourceLink) + " ↗", "", { href: src.url, target: "_blank", rel: "noopener noreferrer" });
      }
    });
  }

  // German readers may enter an umlaut, an ASCII spelling, or omit the diacritic on a phone.
  function foldGermanSearch(text) {
    return text.normalize("NFC").replace(/[äöüß]/g, letter => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss" })[letter]);
  }

  function matchesQuery(record, q) {
    if (!q) return true;
    const hay = [
      t(record.title),
      t(record.subtitle),
      t(record.definition),
      ...(record.differentials[lang()] || [])
    ].join(" ").toLowerCase();
    if (hay.includes(q)) return true;
    if (lang() !== "de") return false;
    const foldedHay = foldGermanSearch(hay), foldedQuery = foldGermanSearch(q);
    const relaxed = text => text.replace(/([aou])e/g, "$1");
    return foldedHay.includes(foldedQuery) || relaxed(foldedHay).includes(relaxed(foldedQuery));
  }

  function render() {
    const data = window.DOCUTIS_NAIL_DATA;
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

    renderAnatomyDiagram(root);
    renderRedFlags(root, data);

    const practiceBar = el(root, "div", "", "guide-practice-bar");
    el(practiceBar, "p", lang() === "tr"
      ? "Tırnak bulgularını görselli onikoskopi vakalarıyla pekiştirin."
      : lang() === "de"
        ? "Vertiefen Sie Nagelbefunde mit bebilderten Onychoskopie-Übungsfällen."
        : "Reinforce nail findings with illustrated onychoscopy teaching cases.");
    el(practiceBar, "a", lang() === "tr"
      ? "İlgili vakalarla pratik yap →"
      : lang() === "de"
        ? "Mit passenden Fällen üben →"
        : "Practise related cases →", "guide-practice-cta", {
      href: "?hairnailDomain=nail#hairnailCasesModule"
    });

    // Filter + search toolbar
    const controls = el(root, "div", "", "nail-controls");
    const hasDiagnoses = data.records.some(r => r.group === "diagnosis");
    const tabs = [
      ["all", t(UI.filterAll)],
      ["color", t(UI.filterColor)],
      ["shape", t(UI.filterShape)]
    ];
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
        const thumb = el(card, "div", "", "nail-card-thumb");
        if (rec.image && rec.image.src) {
          el(thumb, "img", "", "", {
            src: rec.image.src,
            alt: t(rec.image.alt),
            loading: "lazy",
            decoding: "async"
          });
        } else {
          el(thumb, "span", t(UI.imgPlaceholder), "nail-thumb-ph");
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
