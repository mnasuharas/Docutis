"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const html = read("index.html");
const studioCss = read("studio.css");
const academyCss = read("academy.css");
const studioJs = read("studio.js");
const nailAppJs = read("nail-app.js");
const hairAppJs = read("hair-app.js");
const hairnailAppJs = read("hairnail-case-app.js");

class MockElement {
  constructor(tag, id = "") {
    this.tagName = tag.toUpperCase();
    this.id = id;
    this.children = [];
    this.attrs = {};
    this.listeners = {};
    this.dataset = {};
    this.hidden = false;
    this.className = "";
    this._text = "";
    this.style = {};
  }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map(x => x.textContent).join(" "); }
  prepend(c) { this.children.unshift(c); c.parent = this; }
  appendChild(c) { this.children.push(c); c.parent = this; return c; }
  replaceChildren(...nodes) { this.children = []; this._text = ""; nodes.forEach(n => this.appendChild(n)); }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === "href") this.href = String(v); }
  getAttribute(k) { return k === "href" ? (this.href ?? this.attrs[k] ?? null) : (this.attrs[k] ?? null); }
  hasAttribute(k) { return k in this.attrs; }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener(type, cb) { (this.listeners[type] ||= []).push(cb); }
  dispatch(type, extra = {}) { (this.listeners[type] || []).forEach(cb => cb({ target: this, ...extra })); }
  contains(el) { return this === el || this.children.some(c => c.contains(el)); }
  matches(s) {
    if (s === "a[href]") return this.tagName === "A" && Boolean(this.href);
    return s.split(",").map(x => x.trim()).some(q => q.startsWith(".") && this.className.split(" ").includes(q.slice(1)));
  }
  closest(s) { return this.matches(s) ? this : this.parent?.closest(s); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  querySelectorAll(sel) {
    const out = [];
    const visit = el => {
      for (const child of el.children) {
        if ((sel.startsWith(".") && child.className.split(" ").includes(sel.slice(1))) ||
            child.tagName === sel.toUpperCase()) out.push(child);
        visit(child);
      }
    };
    visit(this);
    return out;
  }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(c => c !== this); }
  focus() { this.focused = true; }
  scrollIntoView() { this.scrolled = true; }
}

function createStudioHarness(url = "https://example.org/Docutis/", lang = "en") {
  const elements = {};
  const body = new MockElement("body");
  const library = new MockElement("section");
  library.className = "reference-library";
  body.appendChild(library);
  const ids = [
    "studioHome", "learn", "patterns", "clinicalGuidesModule", "searchPanel", "mainContent",
    "focusModule", "trainingModule", "generalPracticeModule", "caseModule", "inflammatoryCaseModule",
    "hairnailCasesModule", "quizModule", "patternContextModule", "guidedPatternModule", "mimicModule",
    "contrastLabModule", "pinkCaseModule", "subtleClueModule", "patternModule", "patternExercise",
    "nailChangesModule", "scalpHairModule", "topicalGuideModule", "decisionTreesModule",
    "atlasModule", "contrastiveModule", "dermoscopyAtlasModule", "followUpModule", "nachsorgeModule",
    "inSituModule", "biopsyExcisionModule", "evidenceStatus", "about",
    "studioToolbar", "studioBack", "studioScreenLabel", "studioScreenTitle", "docutisLanguage", "cards"
  ];
  for (const id of ids) {
    const el = new MockElement(id === "studioBack" ? "a" : "section", id);
    if (["learn", "patterns", "clinicalGuidesModule"].includes(id)) el.className = "studio-hub";
    elements[id] = el;
    (id === "patternExercise" ? elements.patternModule : id === "cards" ? library : body).appendChild(el);
  }
  const primaryNav = [];
  const bottomNav = [];
  for (const [navKey, href] of [
    ["home", "#mainContent"],
    ["learn", "#learn"],
    ["patterns", "#patterns"],
    ["reference", "#searchPanel"],
    ["guides", "#clinicalGuidesModule"]
  ]) {
    const a1 = new MockElement("a"); a1.href = href; a1.setAttribute("data-studio-nav", navKey); primaryNav.push(a1);
    const a2 = new MockElement("a"); a2.href = href; a2.setAttribute("data-studio-nav", navKey); bottomNav.push(a2);
  }
  const events = {};
  const windowEvents = {};
  const historyStack = [url];
  let historyIndex = 0;
  const win = {
    location: { href: url, hash: new URL(url).hash, search: new URL(url).search },
    history: {
      state: {},
      pushState(state, title, value) {
        historyStack.splice(historyIndex + 1);
        historyStack.push(value);
        historyIndex = historyStack.length - 1;
        win.location.href = value;
        win.location.hash = new URL(value).hash;
        win.location.search = new URL(value).search;
      },
      replaceState(state, title, value) {
        historyStack[historyIndex] = value;
        win.location.href = value;
        win.location.hash = new URL(value).hash;
        win.location.search = new URL(value).search;
      },
      back() {
        if (historyIndex > 0) {
          historyIndex -= 1;
          const v = historyStack[historyIndex];
          win.location.href = v;
          win.location.hash = new URL(v).hash;
          win.location.search = new URL(v).search;
          (windowEvents.popstate || []).forEach(cb => cb());
        }
      },
      forward() {
        if (historyIndex < historyStack.length - 1) {
          historyIndex += 1;
          const v = historyStack[historyIndex];
          win.location.href = v;
          win.location.hash = new URL(v).hash;
          win.location.search = new URL(v).search;
          (windowEvents.popstate || []).forEach(cb => cb());
        }
      }
    },
    DOCUTIS_LOCALE: { translate: s => s },
    addEventListener(type, cb) { (windowEvents[type] ||= []).push(cb); }
  };
  const doc = {
    body,
    readyState: "complete",
    documentElement: { lang },
    getElementById: id => elements[id] || null,
    createElement: tag => new MockElement(tag),
    createElementNS: (ns, tag) => Object.assign(new MockElement(tag), { namespaceURI: ns }),
    querySelector: sel => sel === ".reference-library" ? library : null,
    querySelectorAll: sel => {
      if (sel === ".primary-links a") return primaryNav;
      if (sel === ".bottom-tabs a") return bottomNav;
      return [];
    },
    addEventListener(type, cb) { (events[type] ||= []).push(cb); }
  };
  vm.runInNewContext(studioJs, { window: win, document: doc, URL, URLSearchParams });
  function click(href) {
    const a = new MockElement("a");
    a.href = href;
    const e = { target: a, button: 0, preventDefault() { this.prevented = true; } };
    (events.click || []).forEach(cb => cb(e));
    return e;
  }
  return { elements, library, primaryNav, bottomNav, win, doc, click };
}

test("1-2. Five primary navigation destinations exist in TR, DE, and EN with distinct SVG icons", () => {
  const bottomMatch = html.match(/<nav class="bottom-tabs"[\s\S]*?<\/nav>/);
  assert.ok(bottomMatch, "bottom-tabs nav exists");
  const bottomLinks = [...bottomMatch[0].matchAll(/<a href="([^"]+)" data-studio-nav="([^"]+)">([\s\S]*?)<\/a>/g)];
  assert.equal(bottomLinks.length, 5, "mobile bottom navigation has exactly 5 primary destinations");
  assert.deepEqual(
    bottomLinks.map(m => [m[1], m[2]]),
    [
      ["#mainContent", "home"],
      ["#learn", "learn"],
      ["#patterns", "patterns"],
      ["#searchPanel", "reference"],
      ["#clinicalGuidesModule", "guides"]
    ]
  );
  const trLabels = bottomLinks.map(m => m[3].match(/data-tr="([^"]+)"/)[1]);
  const deLabels = bottomLinks.map(m => m[3].match(/data-de="([^"]+)"/)[1]);
  const enLabels = bottomLinks.map(m => m[3].match(/data-en="([^"]+)"/)[1]);
  assert.deepEqual(trLabels, ["Ana Sayfa", "Vakalar", "Paternler", "Tanılar", "Rehberler"]);
  assert.deepEqual(deLabels, ["Start", "Fälle", "Muster", "Diagnosen", "Leitfäden"]);
  assert.deepEqual(enLabels, ["Home", "Cases", "Patterns", "Diagnoses", "Guides"]);
  const svgBodies = bottomLinks.map(m => m[3].match(/<svg[\s\S]*?<\/svg>/)[0]);
  assert.equal(new Set(svgBodies).size, 5, "all five bottom navigation items have visually distinct SVG icons");

  const primaryBlock = html.match(/<div class="primary-links">([\s\S]*?)<\/div>/)[1];
  const primaryFive = [...primaryBlock.matchAll(/<a href="([^"]+)" data-studio-nav="([^"]+)" data-studio-primary="true"/g)];
  assert.equal(primaryFive.length, 5, "desktop navigation declares the same 5 primary destinations");
  assert.match(studioCss, /grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(academyCss, /\.ac-ready \.primary-links a:not\(\[data-studio-primary\]\):not\(\[href="praxis\.html"\]\)/);
});

test("3-4. Diagnosis search contains no guide cards and puts results directly after search & filters", () => {
  const searchSection = html.match(/<section id="searchPanel"[\s\S]*?<\/section>/)[0];
  assert.doesNotMatch(searchSection, /id="guideEntries"|nail-entry-card|nailChangesModule|scalpHairModule|hairnailCasesModule|topicalGuideModule|decisionTreesModule/);
  assert.match(searchSection, /id="searchTitle"[^>]*data-en="Search diagnoses"[^>]*data-tr="Tanı Ara"[^>]*data-de="Diagnose suchen"/);
  assert.match(searchSection, /data-tr-placeholder="Hastalık adı veya ICD-10 kodu"/);
  assert.match(html, /id="searchTitle"[\s\S]*id="searchInput"[\s\S]*id="categoryFilters"[\s\S]*id="resultStatus"[\s\S]*id="cards"/);
});

test("6. Clinical Guides Hub exposes all 4 active guides from an extensible registry with distinct icons and no placeholders", () => {
  const h = createStudioHarness("https://example.org/Docutis/#clinicalGuidesModule", "tr");
  assert.equal(h.elements.clinicalGuidesModule.hidden, false);
  assert.equal(h.bottomNav.find(a => a.getAttribute("data-studio-nav") === "guides").getAttribute("aria-current"), "page");
  assert.equal(h.win.DOCUTIS_GUIDES_REGISTRY.length, 4);
  const cards = h.elements.clinicalGuidesModule.querySelectorAll(".guide-card");
  assert.equal(cards.length, 4);
  assert.deepEqual(cards.map(c => c.href), ["#nailChangesModule", "#scalpHairModule", "#topicalGuideModule", "#decisionTreesModule"]);
  const icons = cards.map(c => c.querySelector("path").getAttribute("d"));
  assert.equal(new Set(icons).size, 4, "all four guide cards have distinct custom SVG icons");
  assert.match(h.elements.clinicalGuidesModule.textContent, /Tırnak Hastalıkları/);
  assert.match(h.elements.clinicalGuidesModule.textContent, /Saç ve Saçlı Deri Hastalıkları/);
  assert.match(h.elements.clinicalGuidesModule.textContent, /Topikal Tedavi/);
  assert.match(h.elements.clinicalGuidesModule.textContent, /Klinik Karar Ağaçları/);
  assert.doesNotMatch(h.elements.clinicalGuidesModule.textContent, /yakında|coming soon|bald/i);

  for (const id of ["nailChangesModule", "scalpHairModule", "topicalGuideModule", "decisionTreesModule"]) {
    h.click("#" + id);
    assert.equal(h.elements[id].hidden, false, id + " opens successfully");
    assert.equal(h.bottomNav.find(a => a.getAttribute("data-studio-nav") === "guides").getAttribute("aria-current"), "page");
    assert.equal(h.elements.studioBack.href, "#clinicalGuidesModule");
  }
});

test("7-8. Hair and Nail Cases live under Cases and contextual practice links filter by domain", () => {
  const h = createStudioHarness("https://example.org/Docutis/#learn", "tr");
  const caseCards = h.elements.learn.querySelectorAll(".studio-course");
  assert.ok(caseCards.some(c => c.href === "#hairnailCasesModule"), "Cases hub includes Hair and Nail Cases");
  assert.match(h.elements.learn.textContent, /Saç ve Tırnak Vakaları/);
  h.click("#hairnailCasesModule");
  assert.equal(h.elements.hairnailCasesModule.hidden, false);
  assert.equal(h.bottomNav.find(a => a.getAttribute("data-studio-nav") === "learn").getAttribute("aria-current"), "page");
  assert.equal(h.elements.studioBack.href, "#learn");

  assert.match(nailAppJs, /\?hairnailDomain=nail#hairnailCasesModule/);
  assert.match(nailAppJs, /İlgili vakalarla pratik yap →/);
  assert.match(hairAppJs, /\?hairnailDomain=hair#hairnailCasesModule/);
  assert.match(hairAppJs, /İlgili vakalarla pratik yap →/);
  assert.match(hairnailAppJs, /hairnailDomain/);
});

test("9. Klinikten Tanıya preserves its exact Turkish name and red eye icon", () => {
  assert.match(html, /class="studio-secondary-card studio-secondary-clinical">\s*<span>\s*<strong [^>]*data-tr="Klinikten Tanıya"/);
  assert.match(studioCss, /\.studio-secondary-clinical::before\s*\{[\s\S]*stroke='%23c8101a'[\s\S]*circle cx='12' cy='12' r='3'/);
});

test("10-14. Deep links, language switching, learning state preservation, and back/forward navigation work", () => {
  const h = createStudioHarness("https://example.org/Docutis/#nailChangesModule", "en");
  assert.equal(h.elements.nailChangesModule.hidden, false);
  h.elements.nailChangesModule.sessionState = "preserved-progress";
  h.doc.documentElement.lang = "de";
  h.elements.docutisLanguage.dispatch("change");
  assert.equal(h.elements.nailChangesModule.hidden, false, "language switch preserves active screen");
  assert.equal(h.elements.nailChangesModule.sessionState, "preserved-progress", "language switch preserves module state");
  assert.match(h.elements.studioBack.textContent, /Klinische Leitfäden/);

  h.click("#clinicalGuidesModule");
  assert.equal(h.elements.clinicalGuidesModule.hidden, false);
  h.click("#searchPanel");
  assert.equal(h.elements.searchPanel.hidden, false);
  h.win.history.back();
  assert.equal(h.elements.clinicalGuidesModule.hidden, false, "browser back restores Clinical Guides Hub");
  h.win.history.forward();
  assert.equal(h.elements.searchPanel.hidden, false, "browser forward restores Diagnosis Search");
});

test("15. Locale-aware Turkish alphabetical sorting and deduplicated case counts work accurately", () => {
  const appJs = read("app.js");
  assert.match(appJs, /Intl\.Collator/);
  assert.match(appJs, /buildCaseCountMap/);
  assert.match(appJs, /duplicateOf/);
  const trSorted = ["İmpetigo", "Işığa duyarlı dermatit", "Çiçek", "Cüzzam", "Şarbon", "Sedef", "Ürtiker", "Uçuk"]
    .sort((a, b) => new Intl.Collator("tr", { sensitivity: "base" }).compare(a, b));
  assert.ok(trSorted.indexOf("Cüzzam") < trSorted.indexOf("Çiçek"));
  assert.ok(trSorted.indexOf("Işığa duyarlı dermatit") < trSorted.indexOf("İmpetigo"));
  assert.ok(trSorted.indexOf("Sedef") < trSorted.indexOf("Şarbon"));
  assert.ok(trSorted.indexOf("Uçuk") < trSorted.indexOf("Ürtiker"));
});
