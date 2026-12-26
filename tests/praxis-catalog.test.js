"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const context = vm.createContext({ window: {} });
for (const name of ["data.js", "outpatient-data.js", "praxis-pilot-data.js", "praxis-catalog-data.js"]) {
  vm.runInContext(read(name), context);
}
const { DOCUTIS_DATA: diseases, DOCUTIS_PRAXIS_CATALOG: catalog, DOCUTIS_PRAXIS_PILOT: pilot } = context.window;
const rows = JSON.parse(JSON.stringify(catalog.chapters));
const notes = JSON.parse(JSON.stringify(catalog.handouts));

test("the Praxis catalogue covers all 92 source chapters with valid related condition links", () => {
  const ids = [...Array.from({ length: 53 }, (_, i) => "1." + (i + 1)),
    ...Array.from({ length: 39 }, (_, i) => "2." + (i + 1))];
  assert.deepEqual(Object.keys(rows), ids);
  const validConditions = new Set(diseases.diseases.map(row => row.id));
  const linked = Object.values(rows).flatMap(row => row.conditions);
  assert.equal(new Set(linked).size, linked.length);
  assert.ok(linked.every(id => validConditions.has(id)));
  let previousPage = 0;
  for (const row of Object.values(rows)) {
    assert.ok(row.guidePage > previousPage);
    assert.ok(row.germanName && row.turkishName);
    previousPage = row.guidePage;
  }
});

test("every handbook page is represented, including non-disease notes and the two-page isotretinoin note", () => {
  const represented = [...Object.values(notes).flatMap(note => {
    const [first, last] = String(note.page).split("–").map(Number);
    assert.ok(note.about && note.treatment && note.daily && note.contact);
    return last ? Array.from({ length: last - first + 1 }, (_, i) => first + i) : [first];
  }), ...Object.values(pilot).filter(row => row.patient).map(row => row.handoutPage)];
  assert.deepEqual(represented.sort((a, b) => a - b), Array.from({ length: 22 }, (_, i) => i + 1));
  assert.equal(Object.keys(notes).length + Object.values(pilot).filter(row => row.patient).length, 21);
  assert.match(read("praxis-pilot.css"), /@media print\s*\{[^}]*#detail-patient-info[^}]*display:\s*none/);
});

test("source-derived chapters do not gain product-specific prescriptions by import", () => {
  for (const [id, row] of Object.entries(rows)) {
    if (row.verifiedCard) {
      assert.ok(pilot[row.verifiedCard].example.length);
      assert.ok(pilot[row.verifiedCard].sources.some(([name]) => /Fachinformation|Produktinformation/.test(name)));
      continue;
    }
    assert.ok(row.appearance && row.diagnosis && row.approach, id);
    assert.equal(Object.hasOwn(row, "example"), false, id);
    assert.doesNotMatch([row.appearance, row.diagnosis, row.approach, row.alerts].join(" "),
      /\d+\s*(?:mg|µg)\b|\[OFF-LABEL\]|\bRp\./i, id);
  }
});

test("praxis catalogue topic cards remove default link underlines and keep visible keyboard focus", () => {
  const css = read("praxis-pilot.css");
  assert.match(css, /\.praxis-catalog-list a\s*\{[^}]*text-decoration:\s*none;/);
  assert.match(css, /\.praxis-catalog-list a:focus-visible/);
});

test("praxis page reuses the main site header, nav links and compact language switch", () => {
  const html = read("praxis.html");
  const home = read("index.html");
  assert.match(html, /<link rel="stylesheet" href="studio\.css\?v=[\w-]+">/);
  assert.match(html, /<header class="site-header">\s*<nav class="nav"/);
  assert.match(html, /<a href="praxis\.html" data-nav="practice" aria-current="page">/);
  for (const hash of ["mainContent", "learn", "patterns", "inSituModule", "nachsorgeModule", "biopsyExcisionModule", "searchPanel", "about"]) {
    assert.ok(html.includes(`href="index.html#${hash}"`), hash);
    assert.ok(home.includes(`href="#${hash}"`), hash);
  }
  // Same compact pill as the home page; the select keeps its id and values.
  assert.match(html, /<select id="praxisLanguage"/);
  for (const value of ["tr", "en", "de"]) assert.match(html, new RegExp(`<option value="${value}"`));
  assert.match(html, /class="language-pill"[\s\S]*class="language-code"/);
  assert.match(html, /class="language-label"/);
  const script = read("praxis-catalog.js");
  assert.match(script, /navLabels/);
  assert.match(script, /\.language-code/);
  const css = read("praxis-pilot.css");
  assert.match(css, /\.praxis-hero\b/);
  assert.match(css, /\.praxis-back:focus-visible/);
  assert.match(css, /\.praxis-catalog-tabs a\s*\{[^}]*min-height:\s*44px/);
});

test("every patient handout has complete German and English versions wired into the language-neutral handout area", () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(read("praxis-handouts-de.js"), ctx);
  vm.runInContext(read("praxis-handouts-en.js"), ctx);
  const german = ctx.window.DOCUTIS_PRAXIS_HANDOUTS_DE;
  const english = ctx.window.DOCUTIS_PRAXIS_HANDOUTS_EN;
  const handoutIds = [...Object.keys(context.window.DOCUTIS_PRAXIS_CATALOG.handouts),
    ...Object.entries(rows).filter(([, row]) => pilot[row.verifiedCard]?.patient).map(([id]) => id)];
  assert.equal(handoutIds.length, 21);
  for (const id of handoutIds) {
    for (const [label, map] of [["de", german], ["en", english]]) {
      const note = map[id];
      assert.ok(note, `${id} ${label}`);
      for (const field of ["title", "about", "treatment", "daily", "contact"]) {
        assert.ok(note[field] && note[field].length > 10 || field === "title" && note.title, `${id} ${label} ${field}`);
        assert.doesNotMatch(note[field], /[çğışİ]/u, `${id} ${label} ${field} contains Turkish characters`);
      }
    }
    // Sie-form, not du-form.
    assert.doesNotMatch([german[id].about, german[id].treatment, german[id].daily, german[id].contact].join(" "), /\b(?:du|dich|dir|dein\w*)\b/i, id);
  }
  assert.deepEqual(Object.keys(german).sort(), [...handoutIds].sort());
  assert.deepEqual(Object.keys(english).sort(), [...handoutIds].sort());
  const script = read("praxis-pilot.js");
  assert.match(script, /DOCUTIS_PRAXIS_HANDOUTS_DE/);
  assert.match(script, /DOCUTIS_PRAXIS_HANDOUTS_EN/);
  assert.match(script, /praxis-handouts-de\.js\?v=[\w-]+/);
  assert.match(script, /praxis-handouts-en\.js\?v=[\w-]+/);
  const praxisHtml = read("praxis.html");
  assert.match(praxisHtml, /praxis-handouts-de\.js\?v=[\w-]+/);
  assert.match(praxisHtml, /praxis-handouts-en\.js\?v=[\w-]+/);
});

test("every adapted Praxis chapter has a complete English translation wired into praxis-pilot", () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(read("praxis-chapters-en.js"), ctx);
  const english = ctx.window.DOCUTIS_PRAXIS_EN;
  const adaptedIds = Object.entries(rows).filter(([, row]) => !row.verifiedCard).map(([id]) => id);
  assert.equal(adaptedIds.length, 88);
  assert.deepEqual(Object.keys(english).sort(), [...adaptedIds].sort());
  for (const id of adaptedIds) {
    const entry = english[id];
    for (const field of ["appearance", "diagnosis", "approach"]) {
      assert.ok(entry[field] && entry[field].length > 15, `${id} en ${field}`);
      assert.doesNotMatch(entry[field], /[çğışİ]/u, `${id} en ${field} contains Turkish characters`);
    }
    if (rows[id].alerts) {
      assert.ok(entry.alerts && entry.alerts.length > 10, `${id} en alerts`);
      assert.doesNotMatch(entry.alerts, /[çğışİ]/u, `${id} en alerts contains Turkish characters`);
    }
  }
  const script = read("praxis-pilot.js");
  assert.match(script, /DOCUTIS_PRAXIS_EN/);
  assert.match(script, /praxis-chapters-en\.js\?v=[\w-]+/);
  assert.match(read("praxis.html"), /praxis-chapters-en\.js\?v=[\w-]+/);
});

test("Praxis treatment blocks are complete in Turkish, German, and English, with dosing fields and sources", () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(read("praxis-treatments.js"), ctx);
  const treatments = ctx.window.DOCUTIS_PRAXIS_TREATMENTS;
  const ids = Object.keys(treatments);
  assert.ok(ids.length >= 12, "batch 1 covers at least 12 chapters");
  let prescriptions = 0;
  for (const [id, entry] of Object.entries(treatments)) {
    assert.ok(Object.hasOwn(rows, id), id + " is a Praxis chapter");
    assert.ok(entry.sources.length >= 1, id + " has sources");
    for (const [label, href] of entry.sources) assert.ok(label && /^https:\/\//.test(href), id + " source");
    for (const field of ["therapy", "escalate"]) {
      for (const language of ["tr", "de", "en"]) assert.ok(entry[field][language]?.length > 20, `${id} ${field} ${language}`);
      const deMarkers = [...entry[field].de.matchAll(/\[(\d+)\]/g)].map(m => m[1]);
      const enMarkers = [...entry[field].en.matchAll(/\[(\d+)\]/g)].map(m => m[1]);
      assert.deepEqual(enMarkers, deMarkers, `${id} ${field} en markers match de`);
      // Markers must point into the chapter's source list; no inline citation text in the body.
      for (const language of ["tr", "de", "en"]) {
        for (const [, n] of entry[field][language].matchAll(/\[(\d+)\]/g)) assert.ok(Number(n) >= 1 && Number(n) <= entry.sources.length, `${id} ${field} marker ${n}`);
        assert.doesNotMatch(entry[field][language], /Fachinformation|et al\.|\(\d{4}\)|AWMF|https?:/, `${id} ${field} ${language} inline citation`);
      }
    }
    assert.ok(entry.prescriptions.length >= 1, id);
    for (const item of entry.prescriptions) {
      prescriptions += 1;
      assert.ok(item.product, id + " product example");
      for (const field of ["substance", "use", "frequency", "duration", "cautions"]) {
        for (const language of ["tr", "de", "en"]) assert.ok(item[field]?.[language]?.length > 2, `${id} ${field} ${language}`);
      }
      if (item.maintenance) for (const language of ["tr", "de", "en"]) assert.ok(item.maintenance[language], `${id} maintenance ${language}`);
      assert.ok(item.refs.length >= 1 && item.refs.every(ref => entry.sources.includes(ref)), id + " prescription refs in chapter sources");
    }
  }
  assert.ok(prescriptions >= 16);
  const pilot = read("praxis-pilot.js");
  assert.match(pilot, /praxis-treatments\.js\?v=[\w-]+/);
  assert.match(pilot, /praxis-treatments-b1\.js\?v=[\w-]+/);
  assert.doesNotMatch(pilot, /TODO\(en\)/);
  assert.doesNotMatch(pilot, /currently available in Turkish and German/);
});

test("Praxis Batch 1-4 treatment blocks (79 chapters) are complete in TR/DE/EN without language leakage", () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(read("praxis-treatments.js"), ctx);
  vm.runInContext(read("praxis-treatments-b1.js"), ctx);
  vm.runInContext(read("praxis-treatments-b2.js"), ctx);
  vm.runInContext(read("praxis-treatments-b3.js"), ctx);
  vm.runInContext(read("praxis-treatments-b4.js"), ctx);
  const treatments = ctx.window.DOCUTIS_PRAXIS_TREATMENTS;
  const batchIds = [
    "1.1", "1.2", "1.3", "1.4", "1.5", "1.8", "1.9", "1.10", "1.11", "1.12",
    "1.13", "1.14", "1.15", "1.18", "1.19", "1.20", "1.21", "1.22", "1.25", "1.26",
    "1.28", "1.29", "1.30", "1.31", "1.32", "1.33", "1.34", "1.35", "1.36", "1.38",
    "1.40", "1.42", "1.44", "1.45", "1.46", "1.47", "1.50", "1.51", "1.52", "1.53",
    "2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "2.10",
    "2.11", "2.12", "2.13", "2.14", "2.15", "2.16", "2.17", "2.18", "2.19", "2.20",
    "2.21", "2.22", "2.23", "2.24", "2.25", "2.26", "2.27", "2.28", "2.29", "2.30",
    "2.31", "2.32", "2.33", "2.34", "2.35", "2.36", "2.37", "2.38", "2.39"
  ];
  for (const id of batchIds) {
    const entry = treatments[id];
    assert.ok(entry, `Missing Batch 1 treatment block ${id}`);
    assert.ok(Object.hasOwn(rows, id), `${id} is a Praxis chapter`);
    assert.ok(Array.isArray(entry.sources) && entry.sources.length >= 1, `${id} has sources`);
    for (const [label, href] of entry.sources) assert.ok(label && /^https:\/\//.test(href), `${id} source`);
    for (const field of ["therapy", "escalate"]) {
      for (const language of ["tr", "de", "en"]) assert.ok(entry[field][language]?.length > 20, `${id} ${field} ${language}`);
      const deMarkers = [...entry[field].de.matchAll(/\[(\d+)\]/g)].map(m => m[1]);
      const enMarkers = [...entry[field].en.matchAll(/\[(\d+)\]/g)].map(m => m[1]);
      assert.deepEqual(enMarkers, deMarkers, `${id} ${field} en markers match de`);
      for (const language of ["tr", "de", "en"]) {
        for (const [, n] of entry[field][language].matchAll(/\[(\d+)\]/g)) assert.ok(Number(n) >= 1 && Number(n) <= entry.sources.length, `${id} ${field} marker ${n}`);
        assert.doesNotMatch(entry[field][language], /Fachinformation|et al\.|\(\d{4}\)|AWMF|https?:/, `${id} ${field} ${language} inline citation`);
      }
      assert.doesNotMatch(entry[field].tr, /\b(Zweimal|Einmal|Wochen|Tage|Überempfindlichkeit|Schwangerschaft)\b/);
      assert.doesNotMatch(entry[field].en, /\b(Zweimal|Einmal|Wochen|Tage|Günde|kez|hafta)\b/);
    }
    assert.ok(Array.isArray(entry.prescriptions), `${id} prescriptions is array`);
    for (const item of entry.prescriptions) {
      assert.ok(item.product, `${id} product`);
      for (const field of ["substance", "use", "frequency", "duration", "cautions"]) {
        for (const language of ["tr", "de", "en"]) assert.ok(item[field]?.[language]?.length > 2, `${id} ${field} ${language}`);
      }
      assert.ok(item.refs.length >= 1 && item.refs.every(ref => entry.sources.includes(ref)), `${id} prescription refs in chapter sources`);
    }
  }
});

function praxisNode(tag) {
  const node = {
    tagName: String(tag).toUpperCase(),
    children: [],
    attributes: {},
    className: "",
    lang: "",
    href: "",
    value: "",
    type: "",
    hidden: false,
    listeners: {},
    classList: { toggle() {} },
    appendChild(child) { this.children.push(child); child.parent = this; return child; },
    replaceChildren(...children) { this.children = []; children.forEach(child => this.appendChild(child)); },
    setAttribute(name, value) { this.attributes[name] = String(value); if (name === "lang") this.lang = String(value); },
    getAttribute(name) { return this.attributes[name]; },
    addEventListener(type, listener) { (this.listeners[type] ||= []).push(listener); },
    querySelector() { return null; },
    querySelectorAll() { return []; }
  };
  Object.defineProperty(node, "textContent", {
    get() {
      if (this.children.length) return this.children.map(child => child.textContent).join("");
      return this._text || "";
    },
    set(value) { this._text = String(value); this.children = []; }
  });
  Object.defineProperty(node, "childElementCount", { get() { return this.children.length; } });
  Object.defineProperty(node, "isConnected", { get() { return true; } });
  return node;
}

function renderPraxisCatalogue(language, search = "") {
  const rootNode = praxisNode("div");
  const languageSelect = praxisNode("select");
  languageSelect.value = language;
  const ids = {
    praxisCatalogApp: rootNode,
    praxisLanguage: languageSelect,
    praxisLanguageLabel: praxisNode("span"),
    praxisNav: praxisNode("nav"),
    praxisSkipLink: praxisNode("a"),
    praxisFooterDisclaimer: praxisNode("p")
  };
  const document = {
    documentElement: { lang: language },
    title: "",
    head: praxisNode("head"),
    body: praxisNode("body"),
    createElement: praxisNode,
    getElementById: id => ids[id] || null,
    querySelector: () => null,
    querySelectorAll: () => []
  };
  const context = {
    window: {
      location: { search: "" },
      DOCUTIS_DATA: { diseases: [] }
    },
    document,
    localStorage: { getItem: () => language, setItem() {} },
    URLSearchParams
  };
  context.window.window = context.window;
  vm.createContext(context);
  for (const name of ["praxis-pilot-data.js", "praxis-catalog-data.js", "praxis-title-tr.js", "praxis-chapters-en.js"]) {
    vm.runInContext(read(name), context);
  }
  context.window.DOCUTIS_PRAXIS = {
    chapters: context.window.DOCUTIS_PRAXIS_CATALOG.chapters,
    handouts: context.window.DOCUTIS_PRAXIS_CATALOG.handouts,
    handoutFor: id => ({ note: context.window.DOCUTIS_PRAXIS_CATALOG.handouts[id], language: "tr" }),
    mountChapter() {},
    mountOnlyHandout() {}
  };
  vm.runInContext(read("praxis-catalog.js"), context);
  if (search) {
    const input = [];
    (function walk(node) {
      if (node.tagName === "INPUT") input.push(node);
      for (const child of node.children || []) walk(child);
    })(rootNode);
    input[0].value = search;
    for (const listener of input[0].listeners.input || []) listener();
  }
  return { root: rootNode, titlesEn: context.window.DOCUTIS_PRAXIS_TITLES_EN, chapters: context.window.DOCUTIS_PRAXIS_CATALOG.chapters };
}

function collect(node, predicate, found = []) {
  if (predicate(node)) found.push(node);
  for (const child of node.children || []) collect(child, predicate, found);
  return found;
}

test("every Praxis catalogue chapter has an English title covering all 92 source chapters", () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(read("praxis-catalog-data.js"), ctx);
  vm.runInContext(read("praxis-pilot-data.js"), ctx);
  vm.runInContext(read("praxis-chapters-en.js"), ctx);
  const chapters = ctx.window.DOCUTIS_PRAXIS_CATALOG.chapters;
  const titles = ctx.window.DOCUTIS_PRAXIS_TITLES_EN;
  const english = ctx.window.DOCUTIS_PRAXIS_EN;
  const ids = Object.keys(chapters);
  assert.equal(ids.length, 92);
  assert.deepEqual(Object.keys(titles).sort(), [...ids].sort());
  const german = /(?<!\p{L})(und|inkl\.?|der|die|das|dem|den|des|mit|bei|oder|von|vom|zur|zum|für|nicht|auch|Neurodermitis|Gürtelrose|Krätze|Warzen|Nagelpilz|Dellwarzen|Altersfleck|Alterswarze|Windpocken|Kopflaus|Hautmaulwurf|Feldkanzerisierung)(?!\p{L})/iu;
  for (const id of ids) {
    assert.ok(titles[id] && titles[id].length > 2, id);
    assert.doesNotMatch(titles[id], /[çğıöşüÇĞİÖŞÜ]/u, `${id} English title contains Turkish characters`);
    assert.doesNotMatch(titles[id], german, `${id} English title contains German words`);
    if (english[id]) assert.equal(english[id].title, titles[id], id);
  }
  for (const id of ["1.1", "1.2", "1.33", "1.40"]) {
    assert.equal(english[id], undefined, `${id} remains a verified practice card`);
    assert.ok(titles[id], `${id} still has an English title`);
  }
});

test("English Praxis chapter list and detail heading render only the English title", () => {
  const { root, titlesEn, chapters } = renderPraxisCatalogue("en");
  const links = collect(root, node => node.tagName === "A" && String(node.href).startsWith("?chapter="));
  assert.equal(links.length, 92);
  for (const link of links) {
    const id = decodeURIComponent(link.href.slice("?chapter=".length));
    assert.equal(link.lang, "en", id);
    assert.equal(link.textContent, titlesEn[id], id);
    assert.equal(link.children.length, 0, `${id} has no subtitle`);
    if (chapters[id].germanName !== titlesEn[id]) assert.notEqual(link.textContent, chapters[id].germanName, id);
    if (chapters[id].turkishName !== titlesEn[id]) assert.notEqual(link.textContent, chapters[id].turkishName, id);
  }
  const visible = collect(root, () => true).map(node => node._text || "").join(" ");
  assert.equal(visible.includes("Aktinische Keratose"), false);
  assert.equal(visible.includes("Akne vulgaris (sivilce)"), false);

  const detail = (() => {
    const rootNode = praxisNode("div");
    const languageSelect = praxisNode("select");
    languageSelect.value = "en";
    const ids = {
      praxisCatalogApp: rootNode,
      praxisLanguage: languageSelect,
      praxisLanguageLabel: praxisNode("span"),
      praxisNav: praxisNode("nav"),
      praxisSkipLink: praxisNode("a"),
      praxisFooterDisclaimer: praxisNode("p")
    };
    const document = {
      documentElement: { lang: "en" },
      title: "",
      head: praxisNode("head"),
      createElement: praxisNode,
      getElementById: id => ids[id] || null,
      querySelector: () => null,
      querySelectorAll: () => []
    };
    const context = {
      window: { location: { search: "?chapter=1.6" }, DOCUTIS_DATA: { diseases: [] } },
      document,
      localStorage: { getItem: () => "en", setItem() {} },
      URLSearchParams
    };
    vm.createContext(context);
    for (const name of ["praxis-pilot-data.js", "praxis-catalog-data.js", "praxis-title-tr.js", "praxis-chapters-en.js"]) {
      vm.runInContext(read(name), context);
    }
    context.window.DOCUTIS_PRAXIS = {
      chapters: context.window.DOCUTIS_PRAXIS_CATALOG.chapters,
      handouts: context.window.DOCUTIS_PRAXIS_CATALOG.handouts,
      handoutFor: id => ({ note: context.window.DOCUTIS_PRAXIS_CATALOG.handouts[id], language: "tr" }),
      mountChapter() {},
      mountOnlyHandout() {}
    };
    vm.runInContext(read("praxis-catalog.js"), context);
    return { root: rootNode, titlesEn: context.window.DOCUTIS_PRAXIS_TITLES_EN };
  })();
  const heading = collect(detail.root, node => node.tagName === "H1")[0];
  assert.equal(heading.lang, "en");
  assert.equal(heading.textContent, detail.titlesEn["1.6"]);
  assert.notEqual(heading.textContent, "Atopische Dermatitis (Neurodermitis)");
});

test("Praxis chapter search still matches English, German, and Turkish titles", () => {
  const english = renderPraxisCatalogue("en", "shingles");
  const englishLinks = collect(english.root, node => node.tagName === "A" && String(node.href).includes("chapter=1.17"));
  assert.equal(englishLinks.length, 1);
  assert.equal(englishLinks[0].textContent, english.titlesEn["1.17"]);

  const german = renderPraxisCatalogue("en", "Gürtelrose");
  const germanLinks = collect(german.root, node => node.tagName === "A" && String(node.href).includes("chapter=1.17"));
  assert.equal(germanLinks.length, 1);

  const turkish = renderPraxisCatalogue("en", "zona");
  const turkishLinks = collect(turkish.root, node => node.tagName === "A" && String(node.href).includes("chapter=1.17"));
  assert.equal(turkishLinks.length, 1);
});
