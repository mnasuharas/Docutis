/* Biopsy & Excision outpatient resident guide. Presentation only; content lives in biopsy-data.js. */
(function () {
  "use strict";
  const root = document.getElementById("biopsyExcisionApp");
  if (!root) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const state = { activeIndex: 0 };

  function lang() {
    const value = document.documentElement.lang;
    return value === "tr" || value === "de" ? value : "en";
  }

  function german(en) {
    if (lang() !== "de" || typeof en !== "string") return en;
    const trimmed = en.trim();
    const translated = window.DOCUTIS_LOCALE?.translate(en) || window.DOCUTIS_LOCALE?.translate(trimmed);
    return translated ? en.replace(trimmed, () => translated.trim()) : en;
  }

  function pick(pair) {
    if (!pair || typeof pair !== "object") return pair || "";
    if (lang() === "tr") return pair.tr || pair.en || "";
    if (lang() === "de") return german(pair.en || "");
    return pair.en || "";
  }

  function say(en, tr) {
    return lang() === "tr" ? tr : german(en);
  }

  function add(parent, tag, text, className, attrs) {
    const el = document.createElement(tag);
    if (text != null && text !== "") el.textContent = text;
    if (className) el.className = className;
    if (attrs) Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    if (parent) parent.appendChild(el);
    return el;
  }

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    if (parent) parent.appendChild(el);
    return el;
  }

  function renderBiopsyAnglesSvg(container) {
    const wrap = add(container, "div", "", "insitu-card");
    wrap.style.marginBottom = "16px";
    add(wrap, "h4", say("Schematic: Biopsy Depth & Angle", "Şematik: Biyopsi Derinliği ve Açısı"), "insitu-card-title");
    const svg = svgEl("svg", {
      viewBox: "0 0 640 190",
      width: "100%",
      role: "img",
      "aria-label": say("Schematic comparison of shave, punch, and excisional biopsy depth", "Tıraş, punch ve eksizyonel biyopsi derinliklerinin şematik karşılaştırması")
    }, wrap);
    svg.style.maxWidth = "640px";
    svg.style.height = "auto";
    svg.style.display = "block";

    // Skin layers background
    svgEl("rect", { x: 10, y: 40, width: 620, height: 22, fill: "#f4d7c4", stroke: "#c49a7e" }, svg);
    svgEl("rect", { x: 10, y: 62, width: 620, height: 60, fill: "#f9e7dc", stroke: "#d4b098" }, svg);
    svgEl("rect", { x: 10, y: 122, width: 620, height: 55, fill: "#fdf3c7", stroke: "#dec97a" }, svg);

    const layerLabel = (x, y, text) => {
      const t = svgEl("text", { x, y, "font-size": 11, fill: "#4a3b32", "font-family": "system-ui, sans-serif" }, svg);
      t.textContent = text;
    };
    layerLabel(16, 55, say("Epidermis", "Epidermis"));
    layerLabel(16, 96, say("Dermis", "Dermis"));
    layerLabel(16, 152, say("Subcutis", "Subkutis"));

    // 1. Shave
    svgEl("path", { d: "M 130 40 Q 175 72 220 40", fill: "none", stroke: "#17324e", "stroke-width": 2.5, "stroke-dasharray": "4,3" }, svg);
    svgEl("ellipse", { cx: 175, cy: 38, rx: 28, ry: 7, fill: "#b06a50" }, svg);
    const t1 = svgEl("text", { x: 175, y: 20, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg);
    t1.textContent = say("Shave / Saucerization", "Tıraş / Saucerization");

    // 2. Punch
    svgEl("rect", { x: 335, y: 28, width: 32, height: 104, fill: "rgba(23,50,78,0.12)", stroke: "#17324e", "stroke-width": 2.5 }, svg);
    svgEl("ellipse", { cx: 351, cy: 38, rx: 14, ry: 6, fill: "#8c3b2b" }, svg);
    const t2 = svgEl("text", { x: 351, y: 20, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg);
    t2.textContent = say("Punch (90° into subcutis)", "Punch (90° subkutise)");

    // 3. Excision
    svgEl("path", { d: "M 470 40 L 535 142 L 600 40", fill: "rgba(17,94,89,0.12)", stroke: "#115e59", "stroke-width": 2.5 }, svg);
    svgEl("ellipse", { cx: 535, cy: 38, rx: 24, ry: 7, fill: "#5a2b2b" }, svg);
    const t3 = svgEl("text", { x: 535, y: 20, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#115e59", "font-family": "system-ui, sans-serif" }, svg);
    t3.textContent = say("Excision (~2 mm + subcutis)", "Eksizyon (~2 mm + subkutis)");
  }

  function renderEllipseRstlSvg(container) {
    const grid = add(container, "div", "", "insitu-grid");
    // Left card: Ellipse geometry
    const c1 = add(grid, "div", "", "insitu-card");
    add(c1, "h4", say("Schematic: Ellipse Geometry & Orientation", "Şematik: Elips Geometrisi ve Yönelim"), "insitu-card-title");
    const svg1 = svgEl("svg", {
      viewBox: "0 0 320 180",
      width: "100%",
      role: "img",
      "aria-label": say("Schematic fusiform excision with 3:1 to 4:1 ratio, 30 degree apex angle, and 12 o'clock suture", "3:1-4:1 oranlı, 30 derece tepe açılı ve saat 12 sütürlü fuziform eksizyon şeması")
    }, c1);
    svg1.style.maxWidth = "320px";
    svg1.style.height = "auto";
    svg1.style.display = "block";

    // RSTL dashed background lines
    for (let y = 30; y <= 150; y += 30) {
      svgEl("line", { x1: 15, y1: y, x2: 305, y2: y, stroke: "#cbd5e1", "stroke-dasharray": "5,4", "stroke-width": 1.5 }, svg1);
    }
    // Fusiform ellipse
    svgEl("path", { d: "M 40 90 Q 160 22 280 90 Q 160 158 40 90 Z", fill: "rgba(23,50,78,0.08)", stroke: "#17324e", "stroke-width": 2.5 }, svg1);
    // Margin circle & lesion
    svgEl("circle", { cx: 160, cy: 90, r: 28, fill: "none", stroke: "#0f766e", "stroke-width": 1.5, "stroke-dasharray": "3,3" }, svg1);
    svgEl("circle", { cx: 160, cy: 90, r: 16, fill: "#7c3f2c" }, svg1);
    // 12 o'clock suture
    svgEl("line", { x1: 160, y1: 54, x2: 160, y2: 36, stroke: "#b91c1c", "stroke-width": 2.5 }, svg1);
    const st = svgEl("text", { x: 168, y: 42, "font-size": 11, "font-weight": 700, fill: "#b91c1c", "font-family": "system-ui, sans-serif" }, svg1);
    st.textContent = say("12h stitch", "Saat 12 sütürü");
    const apex = svgEl("text", { x: 46, y: 78, "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg1);
    apex.textContent = "<=30°";
    const ratio = svgEl("text", { x: 160, y: 170, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg1);
    ratio.textContent = say("L:W = 3:1 to 4:1 · Parallel to RSTL", "U:G = 3:1–4:1 · RSTL'ye paralel");

    // Right card: RSTL map (Face & Trunk)
    const c2 = add(grid, "div", "", "insitu-card");
    add(c2, "h4", say("Schematic: RSTL Map (Face & Trunk)", "Şematik: RSTL Haritası (Yüz ve Gövde)"), "insitu-card-title");
    const svg2 = svgEl("svg", {
      viewBox: "0 0 320 180",
      width: "100%",
      role: "img",
      "aria-label": say("Schematic relaxed skin tension lines on the face and trunk", "Yüz ve gövdede gevşek deri gerilim çizgilerinin şematik görünümü")
    }, c2);
    svg2.style.maxWidth = "320px";
    svg2.style.height = "auto";
    svg2.style.display = "block";

    // Stylized face outline (left)
    svgEl("ellipse", { cx: 85, cy: 90, rx: 46, ry: 60, fill: "#f8fafc", stroke: "#475569", "stroke-width": 2 }, svg2);
    // Forehead horizontal RSTLs
    svgEl("path", { d: "M 55 50 Q 85 45 115 50", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    svgEl("path", { d: "M 52 58 Q 85 53 118 58", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    // Crow's feet / nasolabial
    svgEl("path", { d: "M 55 95 Q 48 112 58 128", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    svgEl("path", { d: "M 115 95 Q 122 112 112 128", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    const fl = svgEl("text", { x: 85, y: 168, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg2);
    fl.textContent = say("Face: follow creases", "Yüz: kırışıklık hatları");

    // Stylized trunk outline (right)
    svgEl("rect", { x: 185, y: 35, width: 95, height: 110, rx: 14, fill: "#f8fafc", stroke: "#475569", "stroke-width": 2 }, svg2);
    for (let y = 55; y <= 125; y += 22) {
      svgEl("path", { d: `M 195 ${y} Q 232 ${y + 8} 270 ${y}`, fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    }
    const tl = svgEl("text", { x: 232, y: 168, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg2);
    tl.textContent = say("Trunk: transverse arcs", "Gövde: transvers yaylar");
  }

  function render() {
    const data = window.DOCUTIS_BIOPSY_DATA;
    if (!data) return;

    const sourceMap = new Map(data.sources.map(s => [s.id, s]));
    root.replaceChildren();

    const header = add(root, "header", "", "insitu-header");
    add(header, "p", say("Outpatient Surgery · Resident Guide", "Poliklinik Cerrahisi · Asistan Rehberi"), "eyebrow");
    add(header, "h2", say("Biopsy & Excision", "Biyopsi ve Eksizyon"));
    add(header, "p", say(
      "Practical, decision-oriented outpatient surgical guidance for dermatology residents. Every numeric parameter and clinical rule is linked to published guidelines or open-access reviews.",
      "Dermatoloji asistanları için pratik ve karar odaklı poliklinik cerrahisi rehberi. Her sayısal ölçüt ve klinik kural güncel kılavuzlara veya açık erişimli derlemelere dayandırılmıştır."
    ), "insitu-lead");

    const banner = add(header, "div", "", "insitu-banner");
    add(banner, "p", pick(data.disclaimer), "insitu-disclaimer", { role: "note" });

    // Module tabs
    const tabs = add(root, "div", "", "insitu-tabs", {
      role: "tablist",
      "aria-label": say("Biopsy and excision modules", "Biyopsi ve eksizyon modülleri")
    });
    tabs.style.gridTemplateColumns = "repeat(auto-fit, minmax(170px, 1fr))";

    const tabButtons = data.modules.map((mod, idx) => {
      const selected = idx === state.activeIndex;
      const btn = add(tabs, "button", "", "insitu-tab", {
        type: "button",
        role: "tab",
        id: "biopsy-tab-" + mod.id,
        "aria-selected": String(selected),
        "aria-controls": "biopsy-panel-" + mod.id,
        tabindex: selected ? "0" : "-1"
      });
      add(btn, "span", String(mod.number), "insitu-tab-number");
      add(btn, "span", pick(mod.title));
      btn.addEventListener("click", () => {
        state.activeIndex = idx;
        render();
        document.getElementById("biopsy-tab-" + mod.id)?.focus();
      });
      btn.addEventListener("keydown", event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const total = data.modules.length;
        if (event.key === "ArrowRight") state.activeIndex = (idx + 1) % total;
        else if (event.key === "ArrowLeft") state.activeIndex = (idx - 1 + total) % total;
        else if (event.key === "Home") state.activeIndex = 0;
        else if (event.key === "End") state.activeIndex = total - 1;
        render();
        document.getElementById("biopsy-tab-" + data.modules[state.activeIndex].id)?.focus();
      });
      return btn;
    });

    const mod = data.modules[state.activeIndex] || data.modules[0];
    const panel = add(root, "section", "", "insitu-panel", {
      role: "tabpanel",
      id: "biopsy-panel-" + mod.id,
      "aria-labelledby": "biopsy-tab-" + mod.id,
      tabindex: "0"
    });

    add(panel, "h3", `${mod.number}. ${pick(mod.title)}`, "insitu-part-title");
    add(panel, "p", pick(mod.summary), "insitu-lead");

    if (mod.svg === "biopsy-angles") renderBiopsyAnglesSvg(panel);
    if (mod.svg === "ellipse-rstl") renderEllipseRstlSvg(panel);

    if (mod.cards && mod.cards.length) {
      const grid = add(panel, "div", "", "insitu-grid");
      mod.cards.forEach(card => {
        const box = add(grid, "article", "", "insitu-card");
        add(box, "h4", pick(card.title), "insitu-card-title");
        add(box, "p", pick(card.body));
      });
    }

    if (mod.table) {
      add(panel, "h4", pick(mod.table.title), "insitu-subtitle");
      const wrap = add(panel, "div", "", "nachsorge-table-wrap");
      const table = add(wrap, "table", "", "insitu-table");
      const thead = add(table, "thead");
      const headRow = add(thead, "tr");
      const headers = lang() === "tr" ? mod.table.headers.tr : mod.table.headers.en.map(h => german(h));
      headers.forEach(h => add(headRow, "th", h, null, { scope: "col" }));

      const tbody = add(table, "tbody");
      mod.table.rows.forEach(row => {
        const tr = add(tbody, "tr");
        const cells = lang() === "tr" ? row.cells.tr : row.cells.en.map(c => german(c));
        cells.forEach((cell, cIdx) => {
          if (cIdx === 0) add(tr, "th", cell, null, { scope: "row" });
          else add(tr, "td", cell);
        });
      });
    }

    if (mod.pitfalls) {
      const box = add(panel, "aside", "", "insitu-callout insitu-outcome-biopsy");
      add(box, "h4", pick(mod.pitfalls.title), "insitu-card-title");
      const ul = add(box, "ul", "", "insitu-facts");
      mod.pitfalls.items.forEach(item => add(ul, "li", pick(item)));
    }

    // Sources for this module
    const details = add(panel, "details", "", "insitu-source-list", { open: "" });
    add(details, "summary", say("Sources for this module", "Bu modülün kaynakları"));
    const ul = add(details, "ul");
    mod.sourceIds.forEach(id => {
      const s = sourceMap.get(id);
      if (!s) return;
      const li = add(ul, "li");
      add(li, "strong", `${s.short} — `);
      add(li, "span", `${s.title} (${s.authors}, ${s.year}). `);
      add(li, "a", s.url, null, { href: s.url, target: "_blank", rel: "noopener noreferrer" });
    });

    add(root, "p", pick(data.disclaimer), "insitu-disclaimer insitu-disclaimer-foot", { role: "note" });
    void tabButtons;
  }

  window.addEventListener("docutis:locale-ready", render);
  const langSelect = document.getElementById("docutisLanguage");
  if (langSelect) langSelect.addEventListener("change", render);

  render();
}());
