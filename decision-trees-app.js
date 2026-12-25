/* Docutis interactive clinical decision-tree renderer. Data lives in decision-trees-data.js. */
(function () {
  "use strict";
  const root = document.getElementById("decisionTreesApp");
  if (!root || !window.DOCUTIS_DECISION_TREES) return;
  const data = window.DOCUTIS_DECISION_TREES;
  const state = { treeId: null, nodeId: null, trail: [] };

  const UI = {
    eyebrow: { en: "REFERENCE · ALGORITHMS", tr: "TANI REHBERİ · ALGORİTMALAR", de: "NACHSCHLAGEWERK · ALGORITHMEN" },
    title: { en: "Interactive Clinical Decision Trees", tr: "Etkileşimli Klinik Karar Ağaçları", de: "Interaktive klinische Entscheidungsbäume" },
    lead: { en: "Four everyday dermatology algorithms. Choose a tree, answer each step, and review the educational differential. Not a diagnosis.", tr: "Dört günlük dermatoloji algoritması. Bir ağaç seçin, her adımı yanıtlayın ve eğitim amaçlı ayırıcı tanıyı gözden geçirin. Tanı değildir.", de: "Vier alltagsnahe dermatologische Algorithmen. Einen Baum wählen, jeden Schritt beantworten und die lehrhafte Differentialdiagnose prüfen. Keine Diagnose." },
    open: { en: "Open tree", tr: "Ağacı aç", de: "Baum öffnen" },
    backList: { en: "← All trees", tr: "← Tüm ağaçlar", de: "← Alle Bäume" },
    backStep: { en: "Back one step", tr: "Bir adım geri", de: "Einen Schritt zurück" },
    reset: { en: "Reset", tr: "Sıfırla", de: "Zurücksetzen" },
    trail: { en: "Choices so far", tr: "Şimdiye kadarki seçimler", de: "Bisherige Auswahl" },
    start: { en: "Start", tr: "Başlangıç", de: "Start" },
    diff: { en: "Educational differential", tr: "Eğitim amaçlı ayırıcı tanı", de: "Lehrhafte Differentialdiagnose" },
    flags: { en: "Red-flag action card", tr: "Kırmızı bayrak eylem kartı", de: "Warnzeichen-Karte" },
    actions: { en: "Suggested next educational steps", tr: "Önerilen sonraki eğitim adımları", de: "Vorgeschlagene nächste Lernschritte" },
    links: { en: "Related Docutis pages", tr: "İlgili Docutis sayfaları", de: "Zugehörige Docutis-Seiten" },
    sourcesTitle: { en: "Sources", tr: "Kaynaklar", de: "Quellen" }
  };

  function lang() {
    const l = document.documentElement.lang;
    return l === "tr" || l === "de" ? l : "en";
  }
  function ensureStyles() {
    if (document.getElementById("decisionTreeStyles")) return;
    const style = document.createElement("style");
    style.id = "decisionTreeStyles";
    style.textContent = ".clinic-tool-choices{display:grid;gap:8px}.clinic-tool-choice{width:100%;min-height:44px;text-align:left}.clinic-tool-trail{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0 12px}.clinic-tool-prompt{margin:12px 0;line-height:1.5}.nail-detail h4{margin-top:14px}";
    document.head.appendChild(style);
  }
  function focusStep() {
    const target = root.querySelector(".clinic-tool-prompt, .nail-detail-title, .nail-card");
    if (!target) return;
    target.tabIndex = -1;
    try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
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
  function tree() { return data.trees.find(item => item.id === state.treeId); }
  function appendCitations(parent, ids) {
    if (!Array.isArray(ids) || !ids.length) return;
    const sup = el(parent, "sup", "", "nail-sup");
    ids.forEach((id, idx) => {
      if (idx > 0) el(sup, "span", ",", "nail-sup-sep");
      const a = el(sup, "a", String(id), "", { href: "#tree-src-" + id, "aria-label": t(UI.sourcesTitle) + " " + id });
      a.addEventListener("click", ev => {
        ev.preventDefault();
        const details = document.getElementById("treeSourcesDetails");
        if (details) details.open = true;
        const target = document.getElementById("tree-src-" + id);
        if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      });
    });
  }
  function renderSources(parent) {
    const details = el(parent, "details", "", "nail-sources", { id: "treeSourcesDetails" });
    el(details, "summary", t(UI.sourcesTitle));
    const list = el(details, "ol", "", "nail-sources-list");
    data.sources.forEach(src => {
      const item = el(list, "li", "", "", { id: "tree-src-" + src.id });
      const a = el(item, "a", src.citation);
      a.href = src.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  }
  function openTree(id) {
    const item = data.trees.find(row => row.id === id);
    if (!item) return;
    state.treeId = id;
    state.nodeId = item.start;
    state.trail = [];
    render();
  }
  function choose(choice) {
    const node = tree().nodes[state.nodeId];
    state.trail.push({ nodeId: state.nodeId, choiceId: choice.id, label: choice.label, prompt: node && node.prompt });
    state.nodeId = choice.next;
    render();
  }
  function backStep() {
    const last = state.trail.pop();
    if (last) state.nodeId = last.nodeId;
    render();
  }
  function renderList() {
    const grid = el(root, "div", "", "nail-card-grid");
    data.trees.forEach(item => {
      const card = el(grid, "button", "", "nail-card", { type: "button" });
      card.addEventListener("click", () => openTree(item.id));
      const body = el(card, "div", "", "nail-card-body");
      el(body, "h3", t(item.title), "nail-card-title");
      el(body, "p", t(item.lead), "nail-card-sub");
      el(body, "span", t(UI.open), "nail-card-cta");
    });
  }
  function renderTrail(parent) {
    const nav = el(parent, "nav", "", "clinic-tool-trail", { "aria-label": t(UI.trail) });
    el(nav, "span", t(UI.start), "clinic-tool-crumb");
    state.trail.forEach(step => {
      el(nav, "span", " → ", "clinic-tool-crumb-sep");
      const prompt = t(step.prompt).replace(/\?$/, "");
      el(nav, "span", (prompt ? prompt.slice(0, 42) + (prompt.length > 42 ? "…" : "") + " — " : "") + t(step.label), "clinic-tool-crumb");
    });
  }
  function renderQuestion(parent, node) {
    const p = el(parent, "p", t(node.prompt), "clinic-tool-prompt");
    appendCitations(p, node.sourceIds);
    const group = el(parent, "div", "", "clinic-tool-choices");
    node.choices.forEach(choice => {
      const btn = el(group, "button", t(choice.label), "filter-button clinic-tool-choice", { type: "button" });
      btn.addEventListener("click", () => choose(choice));
    });
  }
  function renderResult(parent, node) {
    const card = el(parent, "article", "", "nail-detail");
    el(card, "h3", t(node.title), "nail-detail-title");
    const summary = el(card, "p", t(node.summary), "nail-detail-sub");
    appendCitations(summary, node.sourceIds);
    el(card, "h4", t(UI.diff), "nail-section-h3");
    const diff = el(card, "ul", "", "nail-diff-list");
    (node.differential || []).forEach(item => el(diff, "li", t(item)));
    const flags = el(card, "div", "", "nail-redflags");
    el(flags, "h4", t(UI.flags), "nail-redflags-title");
    const flagList = el(flags, "ul", "", "nail-redflags-list");
    (node.redFlags || []).forEach(item => el(flagList, "li", t(item)));
    el(card, "h4", t(UI.actions), "nail-section-h3");
    const actions = el(card, "ul", "", "nail-diff-list");
    (node.actions || []).forEach(item => el(actions, "li", t(item)));
    if (node.links && node.links.length) {
      el(card, "h4", t(UI.links), "nail-section-h3");
      const list = el(card, "ul", "", "nail-diff-list");
      node.links.forEach(link => {
        const li = el(list, "li");
        const a = el(li, "a", t(link.label), "hair-biopsy-link");
        a.href = link.href;
      });
    }
  }
  function render() {
    ensureStyles();
    root.replaceChildren();
    const header = el(root, "header", "", "nail-header");
    el(header, "p", t(UI.eyebrow), "eyebrow");
    el(header, "h2", t(UI.title), "nail-main-title");
    el(header, "p", t(UI.lead), "nail-lead");
    el(header, "p", t(data.disclaimer), "nail-disclaimer");

    const current = tree();
    if (!current) {
      renderList();
      renderSources(root);
      return;
    }

    const bar = el(root, "div", "", "nail-detail-bar");
    const back = el(bar, "button", t(UI.backList), "filter-button", { type: "button" });
    back.addEventListener("click", () => { state.treeId = null; state.nodeId = null; state.trail = []; render(); });
    if (state.trail.length) {
      const step = el(bar, "button", t(UI.backStep), "filter-button", { type: "button" });
      step.addEventListener("click", backStep);
    }
    const reset = el(bar, "button", t(UI.reset), "filter-button", { type: "button" });
    reset.addEventListener("click", () => openTree(current.id));

    el(root, "h3", t(current.title), "nail-section-h3");
    renderTrail(root);
    const node = current.nodes[state.nodeId];
    if (!node) {
      el(root, "p", t(UI.reset), "nail-empty");
    } else if (node.type === "question") {
      renderQuestion(root, node);
    } else {
      renderResult(root, node);
    }
    renderSources(root);
    if (state.treeId) focusStep();
  }

  const langSelect = document.getElementById("docutisLanguage");
  if (langSelect) langSelect.addEventListener("change", render);
  window.addEventListener("docutis:locale-ready", render);
  render();
})();
