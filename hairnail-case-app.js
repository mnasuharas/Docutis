/* Docutis Scalp, Hair & Nail Case Practice — Interactive Trilingual App (TR / DE / EN).
   Lazy-loaded via <template id="hairnailCaseScripts">. Reuses existing .nail-* styles. */
(function () {
  "use strict";
  const host = document.getElementById("hairnailCasesApp");
  const source = window.DOCUTIS_HAIRNAIL_CASES;
  if (!host || !source || !Array.isArray(source.cases)) return;
  // A case with a hidden image stays in the data but is not offered until the image is decided.
  const playable = window.DOCUTIS_QUARANTINE?.playable || (() => true);
  const data = { ...source, cases: source.cases.filter(c => playable(c.images)) };

  const UI = {
    eyebrow: {
      tr: "Görselli Vaka Pratiği · Saçlı Deri ve Tırnak",
      de: "Visuelles Falltraining · Kopfhaut & Nägel",
      en: "Visual Case Practice · Scalp, Hair & Nails"
    },
    title: {
      tr: "Saç ve Tırnak Vaka Pratiği",
      de: "Haar- und Nagelfalltraining",
      en: "Scalp, Hair & Nail Case Practice"
    },
    intro: {
      tr: "Gerçek klinik, trikoskopi ve onikoskopi görüntüleriyle yapılandırılmış eğitim vakaları. Önce görselleri inceleyin, 3 soruyu yanıtlayın, ardından ayırıcı tanı ve açıklamayı açın.",
      de: "Strukturierte Ausbildungsfälle mit echten klinischen, trichoskopischen und onychoskopischen Bildern. Prüfen Sie zuerst die Bilder, beantworten Sie die 3 Fragen und öffnen Sie anschließend Differenzialdiagnosen und Erläuterung.",
      en: "Structured educational cases with real clinical, trichoscopic, and onychoscopic photographs. Inspect the images first, answer the 3 questions, then review the differentials and explanation."
    },
    filterAll: { tr: "Tüm Vakalar", de: "Alle Fälle", en: "All Cases" },
    filterHair: { tr: "Saçlı Deri ve Saç", de: "Kopfhaut & Haare", en: "Scalp & Hair" },
    filterNail: { tr: "Tırnak", de: "Nägel", en: "Nails" },
    badgeHair: { tr: "Saçlı Deri", de: "Kopfhaut", en: "Scalp & Hair" },
    badgeNail: { tr: "Tırnak", de: "Nagel", en: "Nail" },
    caseLabel: { tr: "Vaka", de: "Fall", en: "Case" },
    historyTitle: { tr: "Klinik Öykü", de: "Anamnese", en: "Clinical History" },
    questionsTitle: { tr: "Değerlendirme Soruları", de: "Fallfragen", en: "Case Questions" },
    checkAnswers: { tr: "Yanıtları Kontrol Et ve Açıklamayı Göster", de: "Antworten prüfen & Erläuterung zeigen", en: "Check Answers & Show Explanation" },
    resetCase: { tr: "Soruları Sıfırla", de: "Fragen zurücksetzen", en: "Reset Questions" },
    correct: { tr: "Doğru yaklaşım", de: "Treffende Einschätzung", en: "Best match" },
    reviewOption: { tr: "Önerilen seçenek:", de: "Empfohlene Antwort:", en: "Recommended option:" },
    diffTitle: { tr: "Ayırıcı Tanılar", de: "Differenzialdiagnosen", en: "Differential Diagnoses" },
    explanationTitle: { tr: "Klinik ve Dermoskopik Açıklama", de: "Klinische & dermatoskopische Erläuterung", en: "Clinical & Dermoscopic Explanation" },
    openHairGuide: { tr: "İlgili Saç Rehberi Kaydını Aç →", de: "Zugehörigen Kopfhaut-Eintrag öffnen →", en: "Open Related Scalp & Hair Record →" },
    openNailGuide: { tr: "İlgili Tırnak Rehberi Kaydını Aç →", de: "Zugehörigen Nagel-Eintrag öffnen →", en: "Open Related Nail Record →" },
    prevCase: { tr: "← Önceki Vaka", de: "← Vorheriger Fall", en: "← Previous Case" },
    nextCase: { tr: "Sonraki Vaka →", de: "Nächster Fall →", en: "Next Case →" },
    sourcesTitle: { tr: "Kaynaklar", de: "Quellen", en: "Sources" },
    sourceLink: { tr: "Kaynak", de: "Quelle", en: "Source" },
    licenseLabel: { tr: "Lisans", de: "Lizenz", en: "License" },
    backToList: { tr: "← Tüm Vakalara Dön", de: "← Zur Fallübersicht", en: "← Back to All Cases" },
    openCase: { tr: "Vakayı Aç →", de: "Fall öffnen →", en: "Open Case →" },
    completedLabel: { tr: "Tamamlandı", de: "Bearbeitet", en: "Reviewed" }
  };

  const STORAGE_KEY = "docutis-hairnail-reviewed-v1";
  let currentDomain = "all";
  let activeCaseId = null;
  let selections = {};
  let revealed = false;

  function lang() {
    const control = document.getElementById("docutisLanguage");
    const v = control ? control.value : (document.documentElement.lang || "en");
    return v === "tr" || v === "de" ? v : "en";
  }

  function pick(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    const l = lang();
    return obj[l] || obj.en || obj.tr || obj.de || "";
  }

  function loadReviewed() {
    const valid = new Set(data.cases.map(c => c.id));
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(raw) ? raw.filter(id => valid.has(id)) : []);
    } catch (e) {
      return new Set();
    }
  }

  function markReviewed(id) {
    const set = loadReviewed();
    set.add(id);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...set])); } catch (e) {}
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function appendSupRefs(parent, ids) {
    if (!Array.isArray(ids) || !ids.length) return;
    const sup = el("sup", "nail-sup-ref");
    ids.forEach((id, idx) => {
      if (idx > 0) sup.appendChild(document.createTextNode(","));
      const a = el("a", "nail-ref-link", String(id));
      a.href = "#hn-src-" + id;
      a.setAttribute("aria-label", pick(UI.sourceLink) + " " + id);
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const details = host.querySelector("details.hn-sources");
        if (details) details.open = true;
        const target = host.querySelector("#hn-src-" + id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      sup.appendChild(a);
    });
    parent.appendChild(document.createTextNode(" "));
    parent.appendChild(sup);
  }

  function renderSources(container) {
    const details = el("details", "nail-sources hn-sources");
    const summary = el("summary", null, pick(UI.sourcesTitle) + " (" + data.sources.length + ")");
    details.appendChild(summary);
    const ol = el("ol", "nail-sources-list");
    data.sources.forEach(s => {
      const li = el("li");
      li.id = "hn-src-" + s.id;
      li.appendChild(document.createTextNode(s.citation + " "));
      if (s.url) {
        const a = el("a", null, pick(UI.sourceLink));
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.appendChild(a);
      }
      ol.appendChild(li);
    });
    details.appendChild(ol);
    container.appendChild(details);
  }

  function renderDetail(c) {
    const wrap = el("article", "nail-detail");
    const topBar = el("div", "nail-detail-nav");
    const backBtn = el("button", "filter-button", pick(UI.backToList));
    backBtn.type = "button";
    backBtn.addEventListener("click", () => {
      activeCaseId = null;
      selections = {};
      revealed = false;
      render();
    });
    topBar.appendChild(backBtn);

    const badge = el("span", "nail-badge", c.domain === "hair" ? pick(UI.badgeHair) : pick(UI.badgeNail));
    topBar.appendChild(badge);
    wrap.appendChild(topBar);

    const h2 = el("h2", "nail-detail-title", pick(c.title));
    h2.tabIndex = -1;
    wrap.appendChild(h2);

    // History
    const histSec = el("div", "nail-detail-block");
    histSec.appendChild(el("h3", null, pick(UI.historyTitle)));
    const hp = el("p", null, pick(c.history));
    histSec.appendChild(hp);
    wrap.appendChild(histSec);

    // Images grid (side by side on desktop)
    const imgGrid = el("div", "guide-entry-grid");
    imgGrid.style.margin = "1rem 0";
    c.images.forEach(img => {
      const fig = el("figure", "nail-figure");
      fig.style.margin = "0";
      const imageEl = document.createElement("img");
      imageEl.src = img.src;
      imageEl.alt = pick(img.alt);
      imageEl.loading = "lazy";
      imageEl.decoding = "async";
      fig.appendChild(imageEl);
      const cap = el("figcaption");
      cap.appendChild(el("p", null, pick(img.caption)));
      const credit = el("p", "nail-credit");
      credit.appendChild(document.createTextNode(img.author + " · "));
      const licA = el("a", null, img.license);
      licA.href = img.licenseUrl;
      licA.target = "_blank";
      licA.rel = "noopener noreferrer";
      credit.appendChild(licA);
      credit.appendChild(document.createTextNode(" · "));
      const srcA = el("a", null, pick(UI.sourceLink));
      srcA.href = img.sourceUrl;
      srcA.target = "_blank";
      srcA.rel = "noopener noreferrer";
      credit.appendChild(srcA);
      cap.appendChild(credit);
      fig.appendChild(cap);
      imgGrid.appendChild(fig);
    });
    wrap.appendChild(imgGrid);

    // Questions
    const qBlock = el("div", "nail-detail-block");
    qBlock.appendChild(el("h3", null, pick(UI.questionsTitle)));
    c.questions.forEach((q, qIdx) => {
      const fs = el("fieldset");
      fs.style.border = "1px solid var(--border, #d8d5cf)";
      fs.style.borderRadius = "10px";
      fs.style.padding = "0.9rem 1rem";
      fs.style.margin = "0.75rem 0";
      const leg = el("legend");
      leg.style.fontWeight = "600";
      leg.style.padding = "0 0.35rem";
      leg.textContent = pick(q.prompt);
      fs.appendChild(leg);

      q.options.forEach((opt, oIdx) => {
        const label = el("label");
        label.style.display = "flex";
        label.style.gap = "0.55rem";
        label.style.alignItems = "flex-start";
        label.style.padding = "0.4rem 0.5rem";
        label.style.borderRadius = "6px";
        label.style.cursor = "pointer";
        label.style.minHeight = "40px";
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = c.id + "-q" + qIdx;
        radio.value = String(oIdx);
        radio.checked = selections[qIdx] === oIdx;
        radio.addEventListener("change", () => { selections[qIdx] = oIdx; });
        label.appendChild(radio);
        label.appendChild(el("span", null, pick(opt)));
        if (revealed) {
          if (oIdx === q.correctIndex) {
            label.style.background = "rgba(22, 163, 74, 0.12)";
            label.style.fontWeight = "600";
          } else if (selections[qIdx] === oIdx) {
            label.style.background = "rgba(185, 28, 28, 0.10)";
          }
        }
        fs.appendChild(label);
      });

      if (revealed) {
        const fb = el("p");
        fb.style.margin = "0.5rem 0 0";
        fb.style.fontSize = "0.92rem";
        if (selections[qIdx] === q.correctIndex) {
          fb.textContent = "✓ " + pick(UI.correct);
        } else {
          fb.textContent = pick(UI.reviewOption) + " " + pick(q.options[q.correctIndex]);
        }
        fs.appendChild(fb);
      }
      qBlock.appendChild(fs);
    });

    const actions = el("div");
    actions.style.display = "flex";
    actions.style.flexWrap = "wrap";
    actions.style.gap = "0.6rem";
    actions.style.marginTop = "0.8rem";
    const revealBtn = el("button", "filter-button active", pick(UI.checkAnswers));
    revealBtn.type = "button";
    revealBtn.addEventListener("click", () => {
      revealed = true;
      markReviewed(c.id);
      render();
    });
    actions.appendChild(revealBtn);

    if (revealed) {
      const resetBtn = el("button", "filter-button", pick(UI.resetCase));
      resetBtn.type = "button";
      resetBtn.addEventListener("click", () => {
        selections = {};
        revealed = false;
        render();
      });
      actions.appendChild(resetBtn);
    }
    qBlock.appendChild(actions);
    wrap.appendChild(qBlock);

    // Revealed explanation, red flags, differentials, guide link
    if (revealed) {
      if (c.redFlags) {
        const rf = el("div", "nail-redflags");
        rf.style.marginTop = "1rem";
        const rfp = el("p", null, pick(c.redFlags));
        appendSupRefs(rfp, c.sourceIds);
        rf.appendChild(rfp);
        wrap.appendChild(rf);
      }

      const diffBlock = el("div", "nail-detail-block");
      diffBlock.appendChild(el("h3", null, pick(UI.diffTitle)));
      const ul = el("ul");
      c.differentials.forEach(d => ul.appendChild(el("li", null, pick(d))));
      diffBlock.appendChild(ul);
      wrap.appendChild(diffBlock);

      const expBlock = el("div", "nail-detail-block");
      expBlock.appendChild(el("h3", null, pick(UI.explanationTitle)));
      const ep = el("p", null, pick(c.explanation));
      appendSupRefs(ep, c.sourceIds);
      expBlock.appendChild(ep);

      const guideLink = el(
        "a",
        "filter-button",
        c.domain === "hair" ? pick(UI.openHairGuide) : pick(UI.openNailGuide)
      );
      guideLink.href = c.domain === "hair" ? "#scalpHairModule" : "#nailChangesModule";
      guideLink.style.display = "inline-block";
      guideLink.style.marginTop = "0.6rem";
      guideLink.style.textDecoration = "none";
      expBlock.appendChild(guideLink);
      wrap.appendChild(expBlock);
    }

    // Prev / Next case navigation
    const visibleCases = data.cases.filter(x => currentDomain === "all" || x.domain === currentDomain);
    const idx = visibleCases.findIndex(x => x.id === c.id);
    const pager = el("div");
    pager.style.display = "flex";
    pager.style.justifyContent = "space-between";
    pager.style.gap = "0.75rem";
    pager.style.marginTop = "1.25rem";
    if (idx > 0) {
      const prev = el("button", "filter-button", pick(UI.prevCase));
      prev.type = "button";
      prev.addEventListener("click", () => {
        activeCaseId = visibleCases[idx - 1].id;
        selections = {};
        revealed = false;
        render();
        host.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      pager.appendChild(prev);
    } else {
      pager.appendChild(el("span"));
    }
    if (idx >= 0 && idx < visibleCases.length - 1) {
      const next = el("button", "filter-button", pick(UI.nextCase));
      next.type = "button";
      next.addEventListener("click", () => {
        activeCaseId = visibleCases[idx + 1].id;
        selections = {};
        revealed = false;
        render();
        host.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      pager.appendChild(next);
    }
    wrap.appendChild(pager);
    return wrap;
  }

  function render() {
    host.replaceChildren();
    const reviewedSet = loadReviewed();

    // Header
    const header = el("div", "section-heading");
    const hWrap = el("div");
    hWrap.appendChild(el("p", "eyebrow", pick(UI.eyebrow)));
    const title = el("h2", null, pick(UI.title));
    title.tabIndex = -1;
    hWrap.appendChild(title);
    header.appendChild(hWrap);
    header.appendChild(el("p", null, pick(UI.intro)));
    host.appendChild(header);

    // Disclaimer
    const disc = el("p", "nail-disclaimer", pick(data.disclaimer));
    host.appendChild(disc);

    if (activeCaseId) {
      const found = data.cases.find(c => c.id === activeCaseId);
      if (found) {
        host.appendChild(renderDetail(found));
        renderSources(host);
        return;
      }
      activeCaseId = null;
    }

    // Filter tabs
    const filters = el("div", "category-filters");
    const hairCount = data.cases.filter(c => c.domain === "hair").length;
    const nailCount = data.cases.filter(c => c.domain === "nail").length;
    [
      { id: "all", label: pick(UI.filterAll) + " (" + data.cases.length + ")" },
      { id: "hair", label: pick(UI.filterHair) + " (" + hairCount + ")" },
      { id: "nail", label: pick(UI.filterNail) + " (" + nailCount + ")" }
    ].forEach(f => {
      const btn = el("button", "filter-button" + (currentDomain === f.id ? " active" : ""), f.label);
      btn.type = "button";
      btn.setAttribute("aria-pressed", currentDomain === f.id ? "true" : "false");
      btn.addEventListener("click", () => {
        currentDomain = f.id;
        render();
      });
      filters.appendChild(btn);
    });
    host.appendChild(filters);

    // Cards grid
    const grid = el("div", "nail-grid");
    const list = data.cases.filter(c => currentDomain === "all" || c.domain === currentDomain);
    list.forEach((c, idx) => {
      const card = el("button", "nail-card");
      card.type = "button";
      card.style.textAlign = "left";
      card.addEventListener("click", () => {
        activeCaseId = c.id;
        selections = {};
        revealed = false;
        render();
        const heading = host.querySelector(".nail-detail-title");
        if (heading) heading.focus();
      });

      if (c.images && c.images[0]) {
        const thumbWrap = el("div", "nail-card-thumb");
        const img = document.createElement("img");
        img.src = c.images[0].src;
        img.alt = pick(c.images[0].alt);
        img.loading = "lazy";
        img.decoding = "async";
        thumbWrap.appendChild(img);
        card.appendChild(thumbWrap);
      }

      const meta = el("div", "nail-card-meta");
      meta.appendChild(el("span", "nail-badge", (c.domain === "hair" ? pick(UI.badgeHair) : pick(UI.badgeNail)) + " · " + pick(UI.caseLabel) + " " + (idx + 1)));
      if (reviewedSet.has(c.id)) {
        meta.appendChild(el("span", "nail-badge", "✓ " + pick(UI.completedLabel)));
      }
      card.appendChild(meta);
      card.appendChild(el("h3", "nail-card-title", pick(c.title)));
      card.appendChild(el("p", "nail-card-sub", pick(c.history)));
      grid.appendChild(card);
    });
    host.appendChild(grid);

    renderSources(host);
  }

  function syncFromUrl() {
    try {
      const domain = new URL(window.location.href).searchParams.get("hairnailDomain");
      if (domain === "hair" || domain === "nail" || domain === "all") {
        currentDomain = domain;
        activeCaseId = null;
      }
    } catch (_) { /* ignore */ }
    render();
  }

  window.DOCUTIS_HAIRNAIL_APP = { syncFromUrl };
  syncFromUrl();
  const langControl = document.getElementById("docutisLanguage");
  if (langControl) langControl.addEventListener("change", render);
}());
