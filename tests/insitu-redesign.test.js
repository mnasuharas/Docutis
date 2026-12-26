"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(ROOT, name), "utf8");

class Node {
  constructor(tag, doc) {
    this.tagName = tag.toUpperCase();
    this.doc = doc;
    this.children = [];
    this.attributes = Object.create(null);
    this.dataset = Object.create(null);
    this.listeners = Object.create(null);
    this.style = {};
    this.className = "";
    this.hidden = false;
    this.disabled = false;
    this.checked = false;
    this.value = "";
    this._text = "";
    this.parentNode = null;
    this.classList = {
      add: name => { const set = new Set(this.className.split(" ").filter(Boolean)); set.add(name); this.className = [...set].join(" "); },
      remove: name => { this.className = this.className.split(" ").filter(c => c && c !== name).join(" "); },
      toggle: (name, on) => { if (on) this.classList.add(name); else this.classList.remove(name); },
      contains: name => this.className.split(" ").includes(name)
    };
  }
  get id() { return this.attributes.id || ""; }
  set id(value) { this.setAttribute("id", value); }
  get isConnected() { let cur = this; while (cur) { if (cur === this.doc.body || cur === this.doc.head) return true; cur = cur.parentNode; } return false; }
  get textContent() { return this.children.length ? this._text + this.children.map(c => c.textContent).join("") : this._text; }
  set textContent(value) { this._text = value == null ? "" : String(value); this.children = []; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  replaceChildren() { this.children.forEach(c => { c.parentNode = null; }); this.children = []; this._text = ""; }
  remove() { if (this.parentNode) this.parentNode.children = this.parentNode.children.filter(c => c !== this); this.parentNode = null; }
  setAttribute(name, value) {
    this.attributes[name] = String(value);
    if (name === "id") this.doc.ids[value] = this;
    if (name === "class") this.className = String(value);
  }
  getAttribute(name) { return name in this.attributes ? this.attributes[name] : null; }
  addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
  dispatch(type, event) {
    const ev = Object.assign({ type, target: this, currentTarget: this, preventDefault() {}, stopPropagation() {} }, event);
    (this.listeners[type] || []).slice().forEach(fn => fn(ev));
  }
  click() { if (!this.disabled) this.dispatch("click"); }
  focus() { this.doc.activeElement = this; }
  scrollIntoView() {}
  find(predicate, out = []) {
    if (predicate(this)) out.push(this);
    this.children.forEach(c => c.find(predicate, out));
    return out;
  }
  byClass(name) { return this.find(n => n.className.split(" ").includes(name)); }
  byTag(tag) { return this.find(n => n.tagName === tag.toUpperCase()); }
}

function build({ lang = "tr", url = "https://example.org/Docutis/?insitu=clues#inSituModule", store = {} } = {}) {
  const doc = {
    readyState: "complete",
    documentElement: { lang },
    ids: Object.create(null),
    loaded: [],
    activeElement: null,
    createElement(tag) { return new Node(tag, doc); },
    createElementNS(ns, tag) { return new Node(tag, doc); },
    getElementById(id) { return doc.ids[id] || null; },
    addEventListener() {},
    removeEventListener() {},
    querySelector() { return null; }
  };
  doc.head = new Node("head", doc);
  doc.body = new Node("body", doc);
  doc.body.dataset.studioView = "";
  const root = new Node("div", doc);
  root.id = "inSituApp";
  doc.body.appendChild(root);
  const language = new Node("select", doc);
  language.id = "docutisLanguage";
  doc.body.appendChild(language);

  const localStorage = {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  };
  const location = { href: url };
  const history = { state: null, replaceState: (_s, _t, next) => { location.href = next; } };
  const observers = [];
  class MutationObserver {
    constructor(fn) { this.fn = fn; observers.push(this); }
    observe() {}
  }
  const windowObj = {
    document: doc,
    localStorage,
    location,
    history,
    URL,
    Intl,
    MutationObserver,
    addEventListener() {},
    removeEventListener() {},
    confirm: () => true,
    print() {}
  };
  windowObj.window = windowObj;
  const context = vm.createContext({
    window: windowObj,
    document: doc,
    localStorage,
    location,
    history,
    URL,
    Intl,
    MutationObserver,
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval
  });

  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = node => {
    origAppend(node);
    if (node.tagName === "SCRIPT" && node.src) {
      const file = node.src.split("?")[0];
      doc.loaded.push(file);
      vm.runInContext(read(file), context);
      if (node.onload) Promise.resolve().then(() => node.onload());
    }
    return node;
  };

  vm.runInContext(read("insitu-app.js"), context);
  const flush = () => new Promise(r => setImmediate(r));
  const show = async () => {
    doc.body.dataset.studioView = "inSituModule";
    observers.forEach(o => o.fn());
    for (let i = 0; i < 8; i += 1) await flush();
  };
  return { doc, root, language, store, windowObj, flush, show };
}

test("Phase 2.5.1: general disclaimers appear after educational content and preserve required disclosures", async () => {
  for (const [lang, expectedDisclaimer, expectedDraft, expectedHeading] of [
    ["tr", "Eğitim amaçlı. Tanı yerine geçmez.", "Hekim incelemesi bekleyen eğitim taslağı.", "Eğitim ve içerik bilgisi"],
    ["en", "Educational use only. Not a substitute for diagnosis.", "Educational draft pending physician review.", "Educational and Content Information"],
    ["de", "Educational use only. Not a substitute for diagnosis.", "Educational draft pending physician review.", "Ausbildungs- und Inhaltshinweis"]
  ]) {
    const page = build({ lang });
    await page.show();
    const children = page.root.children;
    const headerIdx = children.findIndex(n => n.className.includes("insitu-header"));
    const tabsIdx = children.findIndex(n => n.className.includes("insitu-tabs"));
    const panelIdx = children.findIndex(n => n.className.includes("insitu-panel"));
    const infoIdx = children.findIndex(n => n.className.includes("insitu-info-foot"));

    assert.ok(headerIdx >= 0, `${lang}: header present`);
    assert.ok(tabsIdx > headerIdx, `${lang}: tabs follow header`);
    assert.ok(panelIdx > tabsIdx, `${lang}: educational panel follows tabs`);
    assert.ok(infoIdx > panelIdx, `${lang}: bottom info area appears AFTER educational content`);

    // No redundant eyebrow or top disclaimer banner in header
    const header = children[headerIdx];
    assert.equal(header.byClass("eyebrow").length, 0, `${lang}: eyebrow removed`);
    assert.equal(header.byClass("insitu-banner").length, 0, `${lang}: top banner removed`);

    // Required medical disclosures and review status preserved in bottom info area
    const info = children[infoIdx];
    assert.equal(info.byClass("insitu-info-title")[0].textContent, expectedHeading);
    assert.ok(info.textContent.includes(expectedDisclaimer), `${lang}: disclaimer present at bottom`);
    assert.ok(info.textContent.includes(expectedDraft), `${lang}: draft review status present at bottom`);
    assert.equal(page.windowObj.DOCUTIS_INSITU.reviewStatus, "clinician review required");
    assert.equal(page.windowObj.DOCUTIS_INSITU.clinicalReview, null);
  }
});

test("Phase 2.5.1: all four category cards render with SVG icons, concise labels, and accessible tab semantics", async () => {
  const page = build({ lang: "tr" });
  await page.show();
  const tabs = page.root.byClass("insitu-tab");
  assert.equal(tabs.length, 4);
  assert.deepEqual(
    tabs.map(t => t.byClass("insitu-tab-title")[0].textContent),
    ["Gövde ve Ekstremiteler", "Yüz ve Lentigo Maligna", "Benzer Lezyonlar", "Klinik Karar Kartı"]
  );
  tabs.forEach(tab => {
    assert.equal(tab.getAttribute("role"), "tab");
    assert.equal(tab.byTag("svg").length, 1, "each category card has an original SVG icon");
    assert.ok(tab.byClass("insitu-tab-desc")[0].textContent.length > 0, "each category card has a concise description");
  });
});

test("Phase 2.5.1: primary CTA reflects saved progress and visual preview never leaks blind quiz images", async () => {
  const fresh = build({ lang: "tr" });
  await fresh.show();
  assert.match(fresh.root.byClass("insitu-cta-primary")[0].textContent, /Eğitime başla/);

  // Visual preview uses eligible non-quiz clue-media assets, never ISIC quiz images
  const previewImgs = fresh.root.byClass("insitu-preview-img");
  assert.equal(previewImgs.length, 2);
  const quizImages = require("../insitu-images.js");
  const quizFiles = new Set(quizImages.map(img => img.file));
  previewImgs.forEach(img => {
    const src = img.getAttribute("src");
    assert.ok(src && !quizFiles.has(src), `preview image ${src} must not be a blind quiz image`);
  });

  // Returning user with existing localStorage progress sees Continue CTA without mutating progress
  const savedStore = {
    "docutis-insitu-v1": JSON.stringify({
      version: 3,
      items: { ISIC_0000001: { box: 2, due: 1, seen: 1, correct: 1, missed: 0, lastCorrect: true, lastAt: 1 } },
      log: [{ id: "ISIC_0000001", ok: true, at: 1 }]
    })
  };
  const returning = build({ lang: "tr", store: savedStore });
  await returning.show();
  assert.match(returning.root.byClass("insitu-cta-primary")[0].textContent, /Kaldığın yerden devam et/);
  assert.ok(savedStore["docutis-insitu-v1"].includes("ISIC_0000001"), "existing progress stays intact");
});

test("Phase 2.5.1: CSS enforces photographic integrity, dark mode support, and scoped responsive layout", () => {
  const css = read("insitu.css");
  assert.match(css, /#inSituModule img\s*\{\s*filter:\s*none !important;/, "no CSS filters on medical photos");
  assert.match(css, /html\.ac-dark #inSituModule\s*\{/, "dark mode tokens scoped to #inSituModule");
  assert.match(css, /body\[data-studio-view="inSituModule"\] \.studio-toolbar\s*\{/, "compact back button scoped to In Situ view");
  assert.match(css, /#inSituModule \.insitu-table-wrap\s*\{[\s\S]*overflow-x:\s*auto/, "tables scroll safely on narrow viewports");
  assert.match(css, /prefers-reduced-motion:\s*reduce/, "reduced motion respected");
});
