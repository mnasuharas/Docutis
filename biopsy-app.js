/* Biopsy & Excision outpatient resident atlas. Presentation only; content lives in biopsy-data.js. */
(function () {
  "use strict";
  const root = document.getElementById("biopsyExcisionApp");
  if (!root) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const state = {
    activeIndex: 0,
    miniCaseMargin: {},
    miniCaseClosure: {},
    miniCaseRevealed: {},
    miniCaseNotice: {}
  };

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
    if (lang() === "de") return pair.de || german(pair.en || "");
    return pair.en || "";
  }

  function pickCells(pair) {
    if (lang() === "tr") return pair.tr;
    if (lang() === "de") return pair.de || pair.en.map(german);
    return pair.en;
  }

  function say(en, tr, de) {
    if (lang() === "tr") return tr;
    if (lang() === "de") return de || german(en);
    return en;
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

  function renderEllipseRstlSvg(container) {
    const grid = add(container, "div", "", "insitu-grid");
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

    for (let y = 30; y <= 150; y += 30) {
      svgEl("line", { x1: 15, y1: y, x2: 305, y2: y, stroke: "#cbd5e1", "stroke-dasharray": "5,4", "stroke-width": 1.5 }, svg1);
    }
    svgEl("path", { d: "M 40 90 Q 160 22 280 90 Q 160 158 40 90 Z", fill: "rgba(23,50,78,0.08)", stroke: "#17324e", "stroke-width": 2.5 }, svg1);
    svgEl("circle", { cx: 160, cy: 90, r: 28, fill: "none", stroke: "#0f766e", "stroke-width": 1.5, "stroke-dasharray": "3,3" }, svg1);
    svgEl("circle", { cx: 160, cy: 90, r: 16, fill: "#7c3f2c" }, svg1);
    svgEl("line", { x1: 160, y1: 54, x2: 160, y2: 36, stroke: "#b91c1c", "stroke-width": 2.5 }, svg1);
    const st = svgEl("text", { x: 168, y: 42, "font-size": 11, "font-weight": 700, fill: "#b91c1c", "font-family": "system-ui, sans-serif" }, svg1);
    st.textContent = say("12h stitch", "Saat 12 sütürü");
    const apex = svgEl("text", { x: 46, y: 78, "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg1);
    apex.textContent = "<=30°";
    const ratio = svgEl("text", { x: 160, y: 170, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg1);
    ratio.textContent = say("L:W = 3:1 to 4:1 · Parallel to RSTL", "U:G = 3:1–4:1 · RSTL'ye paralel");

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

    svgEl("ellipse", { cx: 85, cy: 90, rx: 46, ry: 60, fill: "#f8fafc", stroke: "#475569", "stroke-width": 2 }, svg2);
    svgEl("path", { d: "M 55 50 Q 85 45 115 50", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    svgEl("path", { d: "M 52 58 Q 85 53 118 58", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    svgEl("path", { d: "M 55 95 Q 48 112 58 128", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    svgEl("path", { d: "M 115 95 Q 122 112 112 128", fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    const fl = svgEl("text", { x: 85, y: 168, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg2);
    fl.textContent = say("Face: follow creases", "Yüz: kırışıklık hatları");

    svgEl("rect", { x: 185, y: 35, width: 95, height: 110, rx: 14, fill: "#f8fafc", stroke: "#475569", "stroke-width": 2 }, svg2);
    for (let y = 55; y <= 125; y += 22) {
      svgEl("path", { d: `M 195 ${y} Q 232 ${y + 8} 270 ${y}`, fill: "none", stroke: "#0f766e", "stroke-width": 1.8 }, svg2);
    }
    const tl = svgEl("text", { x: 232, y: 168, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#17324e", "font-family": "system-ui, sans-serif" }, svg2);
    tl.textContent = say("Trunk: transverse arcs", "Gövde: transvers yaylar");
  }

  function appendSupRefs(parent, citationIds, modId, sourceIndexMap, getDetails) {
    const nums = [...new Set((citationIds || []).map(id => sourceIndexMap.get(id)).filter(Boolean))].sort((a, b) => a - b);
    if (!nums.length) return;
    const sup = add(parent, "sup", "", "biopsy-sup");
    nums.forEach((num, idx) => {
      if (idx > 0) add(sup, "span", ",");
      const a = add(sup, "a", String(num), null, {
        href: `#biopsy-src-${modId}-${num}`,
        "aria-label": say("Source", "Kaynak") + " " + num
      });
      a.addEventListener("click", () => {
        const details = getDetails();
        if (details) details.open = true;
      });
    });
  }

  function render() {
    const data = window.DOCUTIS_BIOPSY_DATA;
    if (!data) return;

    const sourceMap = new Map(data.sources.map(s => [s.id, s]));
    const photos = data.photos || {};
    root.replaceChildren();

    const header = add(root, "header", "", "insitu-header");
    add(header, "p", say("Outpatient Surgery · Resident Atlas", "Poliklinik Cerrahisi · Asistan Atlası"), "eyebrow");
    add(header, "h2", say("Biopsy & Excision", "Biyopsi ve Eksizyon"));
    add(header, "p", say(
      "Photo-led outpatient surgical atlas for dermatology residents. Clinical recommendations follow published guidelines and open-access surgical references.",
      "Dermatoloji asistanları için fotoğraf odaklı poliklinik cerrahisi atlası. Klinik öneriler güncel kılavuzlara ve açık erişimli cerrahi kaynaklara dayanır."
    ), "insitu-lead");

    const banner = add(header, "div", "", "insitu-banner");
    add(banner, "p", pick(data.disclaimer), "insitu-disclaimer", { role: "note" });

    const tabs = add(root, "div", "", "insitu-tabs", {
      role: "tablist",
      "aria-label": say("Biopsy and excision modules", "Biyopsi ve eksizyon modülleri")
    });
    tabs.style.gridTemplateColumns = "repeat(auto-fit, minmax(170px, 1fr))";

    data.modules.forEach((mod, idx) => {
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
    });

    const mod = data.modules[state.activeIndex] || data.modules[0];
    const sourceIndexMap = new Map(mod.sourceIds.map((id, idx) => [id, idx + 1]));
    let sourceDetails = null;
    const getDetails = () => sourceDetails;

    const panel = add(root, "section", "", "insitu-panel", {
      role: "tabpanel",
      id: "biopsy-panel-" + mod.id,
      "aria-labelledby": "biopsy-tab-" + mod.id,
      tabindex: "0"
    });

    add(panel, "h3", `${mod.number}. ${pick(mod.title)}`, "insitu-part-title");
    add(panel, "p", pick(mod.summary), "insitu-lead");

    function renderStepList(container, steps) {
      const seq = add(container, "ol", "", "biopsy-steps");
      steps.forEach((step, idx) => {
        const photo = step.photoId ? photos[step.photoId] : null;
        const li = add(seq, "li", "", "biopsy-step-card");
        if (photo) {
          const fig = add(li, "figure", "", "biopsy-step-figure");
          add(fig, "img", "", "biopsy-step-img", {
            src: photo.src,
            width: String(photo.width),
            height: String(photo.height),
            alt: pick(step.alt),
            loading: "lazy"
          });
          const cap = add(fig, "figcaption", "", "biopsy-step-caption");
          add(cap, "span", String(idx + 1), "biopsy-step-num", { "aria-hidden": "true" });
          const txt = add(cap, "span", pick(step.caption), "biopsy-step-text");
          if (step.citationIds) appendSupRefs(txt, step.citationIds, mod.id, sourceIndexMap, getDetails);
          const credit = add(fig, "p", `${photo.creator} · `, "biopsy-step-credit");
          add(credit, "a", photo.license, null, { href: photo.licenseUrl, target: "_blank", rel: "noopener noreferrer" });
          if (/BY-SA/i.test(photo.license || "")) {
            add(credit, "span", say(` · Adapted — licensed under ${photo.license}`, ` · Düzenlendi — ${photo.license} ile lisanslıdır`, ` · Bearbeitet — lizenziert unter ${photo.license}`));
          }
        } else {
          const cap = add(li, "div", "", "biopsy-step-caption");
          add(cap, "span", String(idx + 1), "biopsy-step-num", { "aria-hidden": "true" });
          const txt = add(cap, "span", pick(step.caption), "biopsy-step-text");
          if (step.citationIds) appendSupRefs(txt, step.citationIds, mod.id, sourceIndexMap, getDetails);
        }
      });
    }

    if (mod.steps && mod.steps.length) {
      add(panel, "h4", say("Key steps", "Temel adımlar", "Wichtige Schritte"), "insitu-subtitle");
      renderStepList(panel, mod.steps);
    }

    if (mod.techniques && mod.techniques.length) {
      mod.techniques.forEach(tech => {
        const sec = add(panel, "section", "", "biopsy-technique-section");
        add(sec, "h4", pick(tech.title), "insitu-subtitle");
        const metaGrid = add(sec, "div", "", "insitu-grid");
        const indCard = add(metaGrid, "article", "", "insitu-card");
        add(indCard, "h5", say("Indication", "Endikasyon", "Indikation"), "insitu-card-title");
        const indP = add(indCard, "p", pick(tech.indication));
        if (tech.indicationCitations) appendSupRefs(indP, tech.indicationCitations, mod.id, sourceIndexMap, getDetails);

        const contraCard = add(metaGrid, "article", "", "insitu-card");
        add(contraCard, "h5", say("When NOT to use", "Ne zaman UYGULANMAZ", "Wann NICHT anwenden"), "insitu-card-title");
        const contraP = add(contraCard, "p", pick(tech.contraindication));
        if (tech.contraindicationCitations) appendSupRefs(contraP, tech.contraindicationCitations, mod.id, sourceIndexMap, getDetails);

        if (tech.equipment && tech.equipment.length) {
          const eqBox = add(sec, "div", "", "insitu-card");
          add(eqBox, "h5", say("Equipment", "Gerekli malzemeler", "Instrumentarium"), "insitu-card-title");
          const ul = add(eqBox, "ul", "", "insitu-facts");
          tech.equipment.forEach(item => add(ul, "li", pick(item)));
        }
        if (tech.steps && tech.steps.length) {
          add(sec, "h5", say("Step-by-step", "Adım adım uygulama", "Schrittweise Durchführung"), "insitu-card-title");
          renderStepList(sec, tech.steps);
        }
        if (tech.pitfalls && tech.pitfalls.length) {
          const det = add(sec, "details", "", "insitu-callout insitu-outcome-biopsy");
          add(det, "summary", say("Common pitfalls", "Sık hatalar", "Häufige Fehler"));
          const ul = add(det, "ul", "", "insitu-facts");
          tech.pitfalls.forEach(item => add(ul, "li", pick(item)));
        }
        if (tech.refer && tech.refer.length) {
          const det = add(sec, "details", "", "insitu-callout biopsy-refer-box");
          add(det, "summary", say("When to refer", "Ne zaman sevk edilmeli", "Wann überweisen"));
          const ul = add(det, "ul", "", "insitu-facts");
          tech.refer.forEach(item => add(ul, "li", pick(item)));
        }
      });
    }

    if (mod.svg === "ellipse-rstl") renderEllipseRstlSvg(panel);

    if (mod.cards && mod.cards.length) {
      const grid = add(panel, "div", "", "insitu-grid");
      mod.cards.forEach(card => {
        const box = add(grid, "article", "", "insitu-card");
        add(box, "h4", pick(card.title), "insitu-card-title");
        const p = add(box, "p", pick(card.body));
        if (card.citationIds) appendSupRefs(p, card.citationIds, mod.id, sourceIndexMap, getDetails);
      });
    }

    function renderTable(tbl, tIdx) {
      const captionId = `biopsy-tbl-${mod.id}-${tIdx}`;
      const wrap = add(panel, "div", "", "nachsorge-table-wrap", {
        tabindex: "0",
        role: "region",
        "aria-labelledby": captionId
      });
      const table = add(wrap, "table", "", "insitu-table");
      const caption = add(table, "caption", pick(tbl.title), "biopsy-table-caption", { id: captionId });
      if (tbl.citationIds) appendSupRefs(caption, tbl.citationIds, mod.id, sourceIndexMap, getDetails);
      const thead = add(table, "thead");
      const headRow = add(thead, "tr");
      const headers = pickCells(tbl.headers);
      headers.forEach(h => add(headRow, "th", h, null, { scope: "col" }));

      const tbody = add(table, "tbody");
      tbl.rows.forEach(row => {
        const tr = add(tbody, "tr");
        const cells = pickCells(row.cells);
        cells.forEach((cell, cIdx) => {
          if (cIdx === 0) add(tr, "th", cell, null, { scope: "row" });
          else add(tr, "td", cell);
        });
      });
    }

    const tableList = [];
    if (mod.table) tableList.push(mod.table);
    if (mod.tables && mod.tables.length) tableList.push(...mod.tables);
    tableList.forEach((tbl, tIdx) => renderTable(tbl, tIdx));

    if (mod.miniCases && mod.miniCases.length) {
      const mcSection = add(panel, "section", "", "biopsy-minicases-section", { id: `biopsy-minicases-${mod.id}` });
      add(mcSection, "h4", say(
        "Clinical Surgical Mini-Cases (Self-Check)",
        "Klinik Cerrahi Mini Vakalar (Öz-Değerlendirme)",
        "Klinische chirurgische Fallübungen (Selbsttest)"
      ), "insitu-subtitle");
      add(mcSection, "p", say(
        "Choose the guideline margin/method and closure approach for each scenario, then reveal the qualitative surgical review. No score or pass mark is recorded.",
        "Her senaryo için kılavuza uygun sınır/yöntem ve kapatma yaklaşımını seçin, ardından nitel cerrahi değerlendirmeyi açın. Puan veya geçme notu tutulmaz.",
        "Wählen Sie für jedes Szenario Sicherheitsabstand/Verfahren und Wundverschluss und blenden Sie dann die qualitative Auswertung ein. Es werden keine Punkte vergeben."
      ), "insitu-lead");

      const mcGrid = add(mcSection, "div", "", "insitu-grid");
      mod.miniCases.forEach(mc => {
        const card = add(mcGrid, "article", "", "insitu-card", { id: `biopsy-mc-${mc.id}` });
        add(card, "h5", pick(mc.title), "insitu-card-title");
        add(card, "p", pick(mc.vignette));

        const chosenMargin = state.miniCaseMargin[mc.id] || "";
        const chosenClosure = state.miniCaseClosure[mc.id] || "";
        const revealed = Boolean(state.miniCaseRevealed[mc.id]);

        const renderChoiceGroup = (kind, question, options, selectedId) => {
          const fs = add(card, "fieldset", "", "insitu-fieldset");
          add(fs, "legend", pick(question));
          const list = add(fs, "div", "", "insitu-answers");
          options.forEach(opt => {
            const isSelected = selectedId === opt.id;
            const btnId = `biopsy-mc-${mc.id}-${kind}-${opt.id}`;
            const btn = add(list, "button", pick(opt.label), `insitu-button insitu-answer${isSelected ? " insitu-active" : ""}`, {
              type: "button",
              id: btnId,
              "aria-pressed": String(isSelected)
            });
            btn.addEventListener("click", () => {
              if (kind === "margin") state.miniCaseMargin[mc.id] = opt.id;
              else state.miniCaseClosure[mc.id] = opt.id;
              state.miniCaseNotice[mc.id] = false;
              render();
              document.getElementById(btnId)?.focus();
            });
          });
        };

        renderChoiceGroup("margin", mc.marginQuestion, mc.marginOptions, chosenMargin);
        renderChoiceGroup("closure", mc.closureQuestion, mc.closureOptions, chosenClosure);

        const actions = add(card, "div", "", "insitu-row");
        const checkBtnId = `biopsy-mc-${mc.id}-check`;
        const checkBtn = add(actions, "button", say(
          "Check surgical plan",
          "Cerrahi planı kontrol et",
          "OP-Plan prüfen"
        ), "insitu-button insitu-primary", { type: "button", id: checkBtnId });
        checkBtn.addEventListener("click", () => {
          if (!state.miniCaseMargin[mc.id] || !state.miniCaseClosure[mc.id]) {
            state.miniCaseNotice[mc.id] = true;
          } else {
            state.miniCaseNotice[mc.id] = false;
            state.miniCaseRevealed[mc.id] = true;
          }
          render();
          document.getElementById(checkBtnId)?.focus();
        });

        if (chosenMargin || chosenClosure || revealed) {
          const resetBtnId = `biopsy-mc-${mc.id}-reset`;
          const resetBtn = add(actions, "button", say(
            "Reset case",
            "Vakayı sıfırla",
            "Fall zurücksetzen"
          ), "insitu-button", { type: "button", id: resetBtnId });
          resetBtn.addEventListener("click", () => {
            delete state.miniCaseMargin[mc.id];
            delete state.miniCaseClosure[mc.id];
            delete state.miniCaseRevealed[mc.id];
            delete state.miniCaseNotice[mc.id];
            render();
            document.getElementById(checkBtnId)?.focus();
          });
        }

        const live = add(card, "div", "", "", { role: "status", "aria-live": "polite" });
        if (state.miniCaseNotice[mc.id]) {
          add(live, "p", say(
            "Select both a margin/method option and a closure option before checking.",
            "Kontrol etmeden önce hem sınır/yöntem hem de kapatma seçeneğini işaretleyin.",
            "Bitte wählen Sie vor der Prüfung sowohl Abstand/Verfahren als auch Wundverschluss aus."
          ), "insitu-callout biopsy-refer-box");
        } else if (revealed) {
          const marginOk = chosenMargin === mc.correctMarginId;
          const closureOk = chosenClosure === mc.correctClosureId;
          const bothOk = marginOk && closureOk;
          const box = add(live, "div", "", `insitu-callout ${bothOk ? "insitu-outcome-follow-up" : "insitu-outcome-biopsy"}`);
          const findLabel = (opts, id) => {
            const hit = opts.find(o => o.id === id);
            return hit ? pick(hit.label) : "";
          };
          const mLine = add(box, "p", "", marginOk ? "insitu-result-ok" : "insitu-result-miss");
          add(mLine, "strong", marginOk
            ? say("✓ Margin & method: concordant with guidelines.", "✓ Sınır ve yöntem: kılavuzla uyumlu.", "✓ Abstand & Verfahren: leitliniengerecht.")
            : say("! Margin & method: review guideline option — ", "! Sınır ve yöntem: kılavuz seçeneğini gözden geçirin — ", "! Abstand & Verfahren: Leitlinienoption prüfen — ")
          );
          if (!marginOk) add(mLine, "span", findLabel(mc.marginOptions, mc.correctMarginId));

          const cLine = add(box, "p", "", closureOk ? "insitu-result-ok" : "insitu-result-miss");
          add(cLine, "strong", closureOk
            ? say("✓ Closure / next step: appropriate.", "✓ Kapatma / sonraki adım: uygun.", "✓ Wundverschluss / nächster Schritt: passend.")
            : say("! Closure / next step: review preferred approach — ", "! Kapatma / sonraki adım: önerilen yaklaşımı gözden geçirin — ", "! Wundverschluss / nächster Schritt: bevorzugte Option prüfen — ")
          );
          if (!closureOk) add(cLine, "span", findLabel(mc.closureOptions, mc.correctClosureId));

          const rat = add(box, "p", pick(mc.rationale));
          if (mc.citationIds) appendSupRefs(rat, mc.citationIds, mod.id, sourceIndexMap, getDetails);
        }
      });
    }

    if (mod.pitfalls) {
      const box = add(panel, "aside", "", "insitu-callout insitu-outcome-biopsy");
      add(box, "h4", pick(mod.pitfalls.title), "insitu-card-title");
      const ul = add(box, "ul", "", "insitu-facts");
      mod.pitfalls.items.forEach(item => add(ul, "li", pick(item)));
    }

    if (mod.refer) {
      const box = add(panel, "aside", "", "insitu-callout biopsy-refer-box");
      add(box, "h4", pick(mod.refer.title), "insitu-card-title");
      const ul = add(box, "ul", "", "insitu-facts");
      mod.refer.items.forEach(item => add(ul, "li", pick(item)));
    }

    // Sources for this module (collapsed by default)
    sourceDetails = add(panel, "details", "", "insitu-source-list", { id: `biopsy-sources-${mod.id}` });
    add(sourceDetails, "summary", say("Sources", "Kaynaklar", "Quellen"));
    const ol = add(sourceDetails, "ol", "", "biopsy-sources-list");
    mod.sourceIds.forEach((id, idx) => {
      const s = sourceMap.get(id);
      if (!s) return;
      const li = add(ol, "li", "", null, { id: `biopsy-src-${mod.id}-${idx + 1}` });
      add(li, "strong", `[${idx + 1}] ${s.short} — `);
      add(li, "span", `${s.title} (${s.authors}, ${s.year}). `);
      add(li, "a", s.url, null, { href: s.url, target: "_blank", rel: "noopener noreferrer" });
    });

    if (data.pocketCard) {
      const pc = add(root, "section", "", "insitu-panel biopsy-pocket-card", { id: "biopsyPocketCard" });
      const bar = add(pc, "div", "", "insitu-flow-bar");
      add(bar, "h3", pick(data.pocketCard.title), "insitu-part-title");
      const actions = add(bar, "div", "", "insitu-flow-actions insitu-print-hide");
      const printBtn = add(actions, "button", pick(data.pocketCard.printButton), "insitu-button insitu-primary", { type: "button" });
      printBtn.addEventListener("click", () => { if (typeof window.print === "function") window.print(); });
      add(actions, "span", pick(data.pocketCard.printHint), "insitu-muted");
      const pGrid = add(pc, "div", "", "insitu-grid");
      data.pocketCard.cards.forEach(card => {
        const box = add(pGrid, "article", "", "insitu-card");
        add(box, "h4", pick(card.title), "insitu-card-title");
        const ul = add(box, "ul", "", "insitu-facts");
        card.items.forEach(item => add(ul, "li", pick(item)));
      });
    }

    const photoEntries = Object.entries(photos);
    if (photoEntries.length) {
      const gal = add(root, "details", "", "insitu-source-list biopsy-atlas-gallery", { id: "biopsyAtlasGallery" });
      add(gal, "summary", say(
        `Atlas Photo Index (${photoEntries.length} open-licence clinical & surgical photos)`,
        `Atlas Fotoğraf Dizini (${photoEntries.length} açık lisanslı klinik ve cerrahi fotoğraf)`,
        `Atlas-Bildverzeichnis (${photoEntries.length} offen lizenzierte klinische und chirurgische Fotos)`
      ));
      const gGrid = add(gal, "div", "", "insitu-grid");
      photoEntries.forEach(([, p]) => {
        const title = lang() === "de" ? p.titleDe || p.title : p.title;
        const card = add(gGrid, "article", "", "insitu-card");
        add(card, "img", "", "biopsy-step-img", {
          src: p.src,
          width: String(p.width),
          height: String(p.height),
          alt: title,
          loading: "lazy"
        });
        add(card, "h5", title, "insitu-card-title");
        const meta = add(card, "p", `${p.creator} · `, "biopsy-step-credit");
        add(meta, "a", p.license, null, { href: p.licenseUrl, target: "_blank", rel: "noopener noreferrer" });
        if (/BY-SA/i.test(p.license || "")) {
          add(meta, "span", say(` · Adapted — licensed under ${p.license}`, ` · Düzenlendi — ${p.license} ile lisanslıdır`, ` · Bearbeitet — lizenziert unter ${p.license}`));
        }
      });
    }

    add(root, "p", pick(data.disclaimer), "insitu-disclaimer insitu-disclaimer-foot", { role: "note" });
  }

  window.addEventListener("docutis:locale-ready", render);
  const langSelect = document.getElementById("docutisLanguage");
  if (langSelect) langSelect.addEventListener("change", render);

  render();
}());
