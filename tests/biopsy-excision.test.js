"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

function makeDom(lang = "en") {
  const listeners = new Map();
  class Node {
    constructor(tag, ns = "") {
      this.tagName = tag.toUpperCase();
      this.ns = ns;
      this.children = [];
      this.attributes = new Map();
      this.style = {};
      this._text = "";
      this.id = "";
      this.className = "";
      this.eventListeners = new Map();
    }
    set textContent(v) { this._text = String(v); }
    get textContent() { return this._text + this.children.map(c => c.textContent).join(""); }
    setAttribute(k, v) {
      this.attributes.set(k, String(v));
      if (k === "id") this.id = String(v);
      if (k === "class") this.className = String(v);
    }
    getAttribute(k) { return this.attributes.get(k) ?? null; }
    appendChild(child) { this.children.push(child); return child; }
    replaceChildren(...nodes) { this.children = nodes; }
    addEventListener(type, fn) {
      if (!this.eventListeners.has(type)) this.eventListeners.set(type, []);
      this.eventListeners.get(type).push(fn);
    }
    focus() {}
    querySelectorAll(selector) {
      const out = [];
      const walk = n => {
        if (selector === "th, td" && (n.tagName === "TH" || n.tagName === "TD")) out.push(n);
        if (selector === '[role="tab"]' && n.getAttribute("role") === "tab") out.push(n);
        if (selector === "svg" && n.tagName === "SVG") out.push(n);
        n.children.forEach(walk);
      };
      walk(this);
      return out;
    }
  }
  const app = new Node("div");
  app.id = "biopsyExcisionApp";
  const langSelect = new Node("select");
  langSelect.id = "docutisLanguage";
  const byId = new Map([["biopsyExcisionApp", app], ["docutisLanguage", langSelect]]);
  const findById = (n, id) => {
    if (n.id === id) return n;
    for (const c of n.children) {
      const hit = findById(c, id);
      if (hit) return hit;
    }
    return null;
  };
  const doc = {
    documentElement: { lang },
    createElement: tag => new Node(tag),
    createElementNS: (ns, tag) => new Node(tag, ns),
    getElementById: id => byId.get(id) || findById(app, id)
  };
  const win = {
    document: doc,
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    }
  };
  win.window = win;
  const ctx = vm.createContext(win);
  return { ctx, app, doc, win };
}

test("biopsy-data.js and biopsy-app.js pass node --check", () => {
  execFileSync(process.execPath, ["--check", path.join(root, "biopsy-data.js")]);
  execFileSync(process.execPath, ["--check", path.join(root, "biopsy-app.js")]);
});

test("index.html links Biopsy & Excision in nav and keeps scripts lazy inside template", () => {
  const html = read("index.html");
  assert.match(html, /<a href="#biopsyExcisionModule" data-studio-nav="biopsyExcisionModule" data-en="Biopsy &amp; Excision" data-tr="Biyopsi ve Eksizyon" data-no-translate>Biopsy &amp; Excision<\/a>/);
  assert.match(html, /<section id="biopsyExcisionModule"[^>]*data-no-translate>/);
  assert.match(html, /<template id="biopsyScripts">[\s\S]*biopsy-data\.js\?v=[\s\S]*biopsy-app\.js\?v=[\s\S]*<\/template>/);
  const eager = html.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.doesNotMatch(eager, /biopsy-data\.js|biopsy-app\.js/);
});

test("every module has at least 1 valid source, tables have citations, and disclaimers match", () => {
  const { ctx } = makeDom("en");
  vm.runInContext(read("biopsy-data.js"), ctx);
  const data = ctx.window.DOCUTIS_BIOPSY_DATA;
  assert.equal(data.disclaimer.en, "Educational use only. Does not replace supervised surgical training or local guidelines.");
  assert.equal(data.disclaimer.tr, "Eğitim amaçlıdır. Gözetimli cerrahi eğitimin ve yerel kılavuzların yerini tutmaz.");
  assert.equal(data.modules.length, 9);

  const sourceMap = new Map(data.sources.map(s => [s.id, s]));
  for (const s of data.sources) {
    assert.ok(s.title && s.year && /^https:\/\//.test(s.url), `invalid source ${s.id}`);
  }
  for (const mod of data.modules) {
    assert.ok(mod.sourceIds.length >= 1, `${mod.id} needs at least one source`);
    const modSources = new Set(mod.sourceIds);
    for (const id of mod.sourceIds) assert.ok(sourceMap.has(id), `unknown source ${id} in ${mod.id}`);
    assert.ok(mod.pitfalls && mod.pitfalls.items.length >= 1, `${mod.id} needs pitfalls`);
    assert.ok(mod.refer && mod.refer.items.length >= 1, `${mod.id} needs when-to-refer`);
    for (const c of mod.cards || []) {
      for (const cid of c.citationIds || []) assert.ok(modSources.has(cid), `card citation ${cid} not in ${mod.id}.sourceIds`);
      for (const l of ["en", "tr"]) assert.doesNotMatch(c.body[l], /\([A-Z][a-z]+(?:\s+et\s+al\.|&\s+[A-Z][a-z]+)?,\s*\d{4}/, `inline citation in ${mod.id}`);
      if (c.body.de) assert.doesNotMatch(c.body.de, /\([A-Z][a-z]+(?:\s+et\s+al\.|&\s+[A-Z][a-z]+)?,\s*\d{4}/, `inline DE citation in ${mod.id}`);
    }
    const tables = [...(mod.table ? [mod.table] : []), ...(mod.tables || [])];
    for (const tbl of tables) {
      assert.ok(tbl.citationIds && tbl.citationIds.length >= 1, `table in ${mod.id} missing citationIds`);
      for (const cid of tbl.citationIds) assert.ok(modSources.has(cid), `table citation ${cid} not in ${mod.id}.sourceIds`);
      for (const row of tbl.rows) {
        assert.ok(row.citationIds && row.citationIds.length >= 1, `table row in ${mod.id} missing citationIds`);
        for (const cid of row.citationIds) assert.ok(sourceMap.has(cid) && modSources.has(cid), `unknown table citation ${cid} in ${mod.id}`);
        for (const l of ["en", "tr", "de"]) {
          if (!row.cells[l]) continue;
          for (const cell of row.cells[l]) assert.doesNotMatch(cell, /Alguire|AWMF|EADO|Grover|Dika/, `inline source in table cell of ${mod.id}`);
        }
      }
    }
    for (const mc of mod.miniCases || []) {
      assert.ok(mc.citationIds && mc.citationIds.length >= 1, `miniCase ${mc.id} missing citationIds`);
      for (const cid of mc.citationIds) assert.ok(modSources.has(cid), `miniCase citation ${cid} not in ${mod.id}.sourceIds`);
      assert.ok(mc.marginOptions.some(o => o.id === mc.correctMarginId), `invalid correctMarginId on ${mc.id}`);
      assert.ok(mc.closureOptions.some(o => o.id === mc.correctClosureId), `invalid correctClosureId on ${mc.id}`);
      for (const l of ["en", "tr", "de"]) {
        assert.doesNotMatch(mc.rationale[l], /\([A-Z][a-z]+(?:\s+et\s+al\.|&\s+[A-Z][a-z]+)?,\s*\d{4}/, `inline citation in miniCase ${mc.id}`);
      }
    }
  }
  const photos = Object.entries(data.photos || {});
  assert.ok(photos.length >= 15, "expected photo-led atlas assets");
  for (const [id, p] of photos) {
    for (const k of ["src", "creator", "title", "sourceUrl", "license", "licenseUrl", "consentBasis"]) assert.ok(p[k], `photo ${id} missing ${k}`);
    assert.ok(p.width > 0 && p.height > 0, `photo ${id} missing dimensions`);
    const fullPath = path.join(root, p.src);
    assert.ok(fs.existsSync(fullPath), `missing local photo ${p.src}`);
    assert.ok(fs.statSync(fullPath).size <= 150 * 1024, `photo ${p.src} exceeds 150 KB`);
  }
});

test("Biopsy & Excision renders in EN, TR, and DE without missing German translations", () => {
  const germanSource = (read("german-locale.js") + read("german-case-locale.js"));
  for (const lang of ["en", "tr", "de"]) {
    const { ctx, app } = makeDom(lang);
    if (lang === "de") {
      ctx.window.DOCUTIS_LOCALE = { translate: s => ctx.window.DOCUTIS_GERMAN_LOCALE[s] || s, refresh: () => {} };
      vm.runInContext(germanSource, ctx);
    }
    vm.runInContext(read("biopsy-data.js"), ctx);
    vm.runInContext(read("biopsy-app.js"), ctx);

    const text = app.textContent;
    if (lang === "en") assert.match(text, /Biopsy & Excision/);
    if (lang === "tr") assert.match(text, /Biyopsi ve Eksizyon/);
    if (lang === "de") {
      assert.match(text, /Biopsie & Exzision/);
      assert.match(text, /Nur zu Ausbildungszwecken/);
    }
    const tabs = app.querySelectorAll('[role="tab"]');
    assert.equal(tabs.length, 9);
    assert.equal(app.querySelectorAll("svg").length, 0, "Module 1 is photo-led without schematic SVG");
    const sourcesBox = app.children.find(c => c.tagName === "SECTION")?.children.find(c => c.tagName === "DETAILS");
    assert.ok(sourcesBox && sourcesBox.getAttribute("open") === null, "Sources details should be collapsed by default");

    // Switch to module 2 and verify ellipse/RSTL SVGs
    tabs[1].eventListeners.get("click")[0]();
    assert.equal(app.querySelectorAll("svg").length, 2, "Module 2 renders 2 schematic SVGs");
  }

  // Verify every English string in biopsy-data.js has a German translation (inline .de or german-locale.js)
  const { ctx } = makeDom("en");
  ctx.window.DOCUTIS_LOCALE = { translate: s => s, refresh: () => {} };
  vm.runInContext(read("biopsy-data.js"), ctx);
  vm.runInContext(germanSource, ctx);
  const dict = ctx.window.DOCUTIS_GERMAN_LOCALE;
  const data = ctx.window.DOCUTIS_BIOPSY_DATA;
  const hasDe = pair => Boolean((pair && pair.de) || dict[pair?.en]);
  assert.ok(hasDe(data.disclaimer), "Missing DE disclaimer");
  for (const mod of data.modules) {
    assert.ok(hasDe(mod.title), `Missing DE title: ${mod.title.en}`);
    assert.ok(hasDe(mod.summary), `Missing DE summary: ${mod.summary.en}`);
    for (const s of mod.steps || []) {
      assert.ok(hasDe(s.caption), `Missing DE step caption: ${s.caption.en}`);
      assert.ok(hasDe(s.alt), `Missing DE step alt: ${s.alt.en}`);
    }
    for (const t of mod.techniques || []) {
      assert.ok(t.title.en && t.title.tr && hasDe(t.title), `Missing translations on technique ${t.id}`);
      assert.ok(t.indication.en && t.indication.tr && hasDe(t.indication), `Missing indication on ${t.id}`);
      assert.ok(t.contraindication.en && t.contraindication.tr && hasDe(t.contraindication), `Missing contraindication on ${t.id}`);
      assert.ok(t.equipment.length >= 2 && t.steps.length >= 3 && t.pitfalls.length >= 3 && t.refer.length >= 1, `Incomplete sections on ${t.id}`);
      for (const s of t.steps) {
        assert.ok(s.caption.en && s.caption.tr && hasDe(s.caption), `Missing step translations on ${t.id}`);
        if (/\d/.test(s.caption.en)) assert.ok(s.citationIds && s.citationIds.length >= 1, `Step with number missing citationIds in ${t.id}`);
        if (s.photoId) assert.ok(data.photos[s.photoId], `Unknown photoId ${s.photoId} in ${t.id}`);
      }
    }
    for (const c of mod.cards || []) {
      assert.ok(hasDe(c.title), `Missing DE card title: ${c.title.en}`);
      assert.ok(hasDe(c.body), `Missing DE card body: ${c.body.en}`);
    }
    for (const p of mod.pitfalls.items) {
      assert.ok(hasDe(p), `Missing DE pitfall: ${p.en}`);
    }
    for (const r of mod.refer.items) {
      assert.ok(hasDe(r), `Missing DE refer: ${r.en}`);
    }
    const tables = [...(mod.table ? [mod.table] : []), ...(mod.tables || [])];
    for (const tbl of tables) {
      assert.ok(hasDe(tbl.title), `Missing DE table title: ${tbl.title.en}`);
      for (const h of tbl.headers.en) assert.ok(tbl.headers.de || dict[h], `Missing DE table header: ${h}`);
      for (const r of tbl.rows) {
        if (r.cells.de) {
          assert.equal(r.cells.de.length, r.cells.en.length, `DE table row length mismatch in ${mod.id}`);
        } else {
          for (const cell of r.cells.en) assert.ok(dict[cell], `Missing DE table cell: ${cell}`);
        }
      }
    }
    for (const mc of mod.miniCases || []) {
      for (const pair of [mc.title, mc.vignette, mc.marginQuestion, mc.closureQuestion, mc.rationale]) {
        assert.ok(pair.en && pair.tr && pair.de, `Missing EN/TR/DE on miniCase ${mc.id}`);
      }
      for (const opt of [...mc.marginOptions, ...mc.closureOptions]) {
        assert.ok(opt.label.en && opt.label.tr && opt.label.de, `Missing EN/TR/DE on option ${opt.id} in ${mc.id}`);
      }
    }
  }
  assert.ok(data.pocketCard && data.pocketCard.cards.length >= 4, "OP-Day pocketCard present");
  assert.ok(hasDe(data.pocketCard.title) && data.pocketCard.title.tr, "pocketCard title TR/DE/EN");
  for (const card of data.pocketCard.cards) {
    assert.ok(card.title.en && card.title.tr && hasDe(card.title), "pocketCard card title TR/DE/EN");
    for (const item of card.items) assert.ok(item.en && item.tr && hasDe(item), "pocketCard item TR/DE/EN");
  }
});

test("German atlas uses dedicated table strings and gallery image labels", () => {
  const { ctx, app } = makeDom("de");
  ctx.window.DOCUTIS_LOCALE = { translate: s => ctx.window.DOCUTIS_GERMAN_LOCALE[s] || s, refresh: () => {} };
  vm.runInContext((read("german-locale.js") + read("german-case-locale.js")), ctx);
  vm.runInContext(read("biopsy-data.js"), ctx);
  vm.runInContext(read("biopsy-app.js"), ctx);
  const data = ctx.window.DOCUTIS_BIOPSY_DATA;
  data.modules.forEach((mod, ix) => {
    const tables = [...(mod.table ? [mod.table] : []), ...(mod.tables || [])].filter(t => t.headers.de);
    if (!tables.length) return;
    app.querySelectorAll('[role="tab"]')[ix].eventListeners.get("click")[0]();
    const actual = app.querySelectorAll("th, td").map(cell => cell.textContent);
    const expected = tables.flatMap(t => Array.from(t.headers.de).concat(t.rows.flatMap(row => Array.from(row.cells.de))));
    assert.deepEqual(actual, expected);
  });

  const gallery = ctx.document.getElementById("biopsyAtlasGallery");
  const cards = gallery.children.find(el => el.className === "insitu-grid").children;
  assert.equal(cards.length, Object.keys(data.photos).length);
  Object.values(data.photos).forEach(({ title, titleDe, creator, license }, i) => {
    assert.ok(titleDe && titleDe !== title);
    assert.equal(cards[i].children.find(el => el.tagName === "H5").textContent, titleDe);
    assert.equal(cards[i].children.find(el => el.tagName === "IMG").getAttribute("alt"), titleDe);
    assert.match(cards[i].textContent, new RegExp(license));
    assert.ok(cards[i].textContent.includes(creator));
  });
});

test("Module 8 (Skin Cancer Surgery) and Module 9 (Reconstruction & Mini-Cases) work interactively in EN, TR, and DE", () => {
  const germanSource = (read("german-locale.js") + read("german-case-locale.js"));
  for (const lang of ["en", "tr", "de"]) {
    const { ctx, app, doc } = makeDom(lang);
    if (lang === "de") {
      ctx.window.DOCUTIS_LOCALE = { translate: s => ctx.window.DOCUTIS_GERMAN_LOCALE[s] || s, refresh: () => {} };
      vm.runInContext(germanSource, ctx);
    }
    vm.runInContext(read("biopsy-data.js"), ctx);
    vm.runInContext(read("biopsy-app.js"), ctx);

    // Module 8: Skin Cancer Surgery
    app.querySelectorAll('[role="tab"]')[7].eventListeners.get("click")[0]();
    const m8Text = app.textContent;
    assert.match(m8Text, /3–5 mm/);
    assert.match(m8Text, /6–10 mm/);
    assert.match(m8Text, /20 mm/);
    assert.match(m8Text, /MKC/);
    assert.match(m8Text, /R1/);
    assert.match(m8Text, /imiquimod|Imiquimod|İmiquimod/i);
    assert.match(m8Text, /5-fluorouracil|5-fluorourasil|5-Fluorouracil/i);

    // Module 9: Reconstruction & Mini-Cases
    app.querySelectorAll('[role="tab"]')[8].eventListeners.get("click")[0]();
    const m9Text = app.textContent;
    assert.match(m9Text, /CN VII|N\. VII/);
    assert.match(m9Text, /CN XI|N\. XI/);
    assert.match(m9Text, /Burow/);
    assert.match(m9Text, /FTSG/);
    assert.match(m9Text, /STSG/);

    // Clicking Check before selecting prompts the user cleanly
    doc.getElementById("biopsy-mc-mc-bcc-cheek-check").eventListeners.get("click")[0]();
    const noticeText = doc.getElementById("biopsy-mc-mc-bcc-cheek").textContent;
    if (lang === "en") assert.match(noticeText, /Select both/);
    if (lang === "tr") assert.match(noticeText, /hem sınır\/yöntem hem de kapatma/);
    if (lang === "de") assert.match(noticeText, /sowohl Abstand\/Verfahren als auch Wundverschluss/);

    // Select correct options on Case 1 and verify concordant self-check + rationale + reset
    doc.getElementById("biopsy-mc-mc-bcc-cheek-margin-std-3-5").eventListeners.get("click")[0]();
    doc.getElementById("biopsy-mc-mc-bcc-cheek-closure-primary-rstl").eventListeners.get("click")[0]();
    doc.getElementById("biopsy-mc-mc-bcc-cheek-check").eventListeners.get("click")[0]();
    const okText = doc.getElementById("biopsy-mc-mc-bcc-cheek").textContent;
    assert.match(okText, /✓/);
    assert.ok(doc.getElementById("biopsy-mc-mc-bcc-cheek-reset"));

    // Select incorrect options on Case 2 (morpheaform nasal tip) and verify corrective review appears
    doc.getElementById("biopsy-mc-mc-bcc-nose-margin-pdt-ce").eventListeners.get("click")[0]();
    doc.getElementById("biopsy-mc-mc-bcc-nose-closure-vertical-primary").eventListeners.get("click")[0]();
    doc.getElementById("biopsy-mc-mc-bcc-nose-check").eventListeners.get("click")[0]();
    const missText = doc.getElementById("biopsy-mc-mc-bcc-nose").textContent;
    assert.match(missText, /!/);
    assert.match(missText, /MKC/);

    // Reset Case 1 clears the feedback
    doc.getElementById("biopsy-mc-mc-bcc-cheek-reset").eventListeners.get("click")[0]();
    assert.equal(doc.getElementById("biopsy-mc-mc-bcc-cheek-reset"), null);
  }
});
