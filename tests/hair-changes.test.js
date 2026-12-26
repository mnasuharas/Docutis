"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

const BRAND_RE = /\b(Regaine|Rogaine|Propecia|Proscar|Avodart|Alopexy|Minoxil|Olumiant|Litfulo|Nizoral|Terzolin|Ketozolin|Dermoxin|Ecural|Diprosone|Daivobet|Enstilar|Lamisil|Efudix|Aldara|AKSUNIM|Protopic|Elidel)\b/i;

function loadHairData() {
  const src = fs.readFileSync(path.join(root, "hair-data.js"), "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  return ctx.window.DOCUTIS_HAIR_DATA;
}

test("hair-data.js and hair-app.js are lazy-loaded inside <template id=\"hairScripts\">", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const eager = html.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.doesNotMatch(eager, /hair-data\.js|hair-app\.js/, "hair scripts must stay out of first load");
  const tpl = html.match(/<template id="hairScripts">([\s\S]*?)<\/template>/);
  assert.ok(tpl, "hairScripts template must exist");
  assert.match(tpl[1], /hair-data\.js/);
  assert.match(tpl[1], /hair-app\.js/);
  assert.match(html, /id="clinicalGuidesModule"[\s\S]*href="#scalpHairModule"/);
  assert.match(html, /<section id="scalpHairModule"/);
  assert.match(html, /<div id="scalpHairApp"/);
});

test("DOCUTIS_HAIR_DATA has valid trilingual schema, basics, red flags, sources, no brand names, and valid image licenses", () => {
  const data = loadHairData();
  assert.ok(data && typeof data === "object");

  for (const lang of ["tr", "de", "en"]) {
    assert.ok(data.disclaimer[lang] && data.disclaimer[lang].length > 30, `missing disclaimer.${lang}`);
    assert.ok(data.basics.title[lang] && data.basics.intro[lang], `missing basics header.${lang}`);
    assert.ok(data.redFlags.title[lang] && data.redFlags.intro[lang], `missing redFlags header.${lang}`);
    assert.ok(data.labPanel.title[lang] && data.labPanel.intro[lang], `missing labPanel header.${lang}`);
  }

  assert.ok(Array.isArray(data.sources) && data.sources.length >= 8);
  const sourceIds = new Set(data.sources.map(s => s.id));
  for (const s of data.sources) {
    assert.ok(Number.isInteger(s.id) && s.id > 0);
    assert.ok(s.citation && s.citation.length > 20);
    assert.match(s.url, /^https:\/\//);
  }

  assert.ok(Array.isArray(data.basics.items) && data.basics.items.length >= 3);
  for (const item of data.basics.items) {
    for (const lang of ["tr", "de", "en"]) {
      assert.ok(item.title[lang] && item.text[lang]);
      assert.doesNotMatch(item.text[lang], BRAND_RE, `brand name in basics.${item.id}.${lang}`);
    }
    assert.ok(item.sourceIds.every(id => sourceIds.has(id)));
  }

  assert.ok(Array.isArray(data.redFlags.items) && data.redFlags.items.length >= 4);
  for (const item of data.redFlags.items) {
    for (const lang of ["tr", "de", "en"]) {
      assert.ok(item.label[lang] && item.text[lang]);
      assert.doesNotMatch(item.text[lang], BRAND_RE, `brand name in redFlags.${lang}`);
    }
    assert.ok(item.sourceIds.every(id => sourceIds.has(id)));
  }

  assert.ok(Array.isArray(data.labPanel.items) && data.labPanel.items.length >= 4);
  for (const item of data.labPanel.items) {
    for (const lang of ["tr", "de", "en"]) {
      assert.ok(item.label[lang] && item.text[lang]);
      assert.doesNotMatch(item.text[lang], BRAND_RE, `brand name in labPanel.${lang}`);
    }
    assert.ok(item.sourceIds.every(id => sourceIds.has(id)));
  }

  assert.ok(Array.isArray(data.records) && data.records.length >= 22);
  const findingIds = new Set(data.records.filter(r => r.group === "finding").map(r => r.id));
  const diagnosisIds = new Set(data.records.filter(r => r.group === "diagnosis").map(r => r.id));
  assert.ok(findingIds.size >= 12, "at least 12 trichoscopy finding records required");
  assert.ok(diagnosisIds.size >= 10, "at least 10 diagnosis records required");
  assert.ok(data.records.filter(r => r.image !== null).length >= 15, "at least 15 verified licensed images expected");

  const ids = new Set();
  const allowedLic = /^(CC BY|CC-BY|CC0|Public domain|PD)/i;

  for (const rec of data.records) {
    assert.ok(rec.id && !ids.has(rec.id), `duplicate or missing id: ${rec.id}`);
    ids.add(rec.id);
    assert.ok(["finding", "diagnosis"].includes(rec.group), `invalid group on ${rec.id}`);

    const textFields = rec.group === "diagnosis"
      ? ["title", "subtitle", "clinicalClues", "trichoscopy", "whenToBiopsyOrRefer", "management", "patientExplanation"]
      : ["title", "subtitle", "whatIsSeen", "suggestsDiagnoses", "patientExplanation"];

    for (const field of textFields) {
      for (const lang of ["tr", "de", "en"]) {
        const val = rec[field]?.[lang];
        assert.ok(typeof val === "string" && val.trim().length > 5, `${rec.id}.${field}.${lang} missing`);
        assert.doesNotMatch(val, /\([A-Z][a-z]+ et al\.,\s*\d{4}\)/, `${rec.id}.${field}.${lang} must use superscripts, not (Author, year)`);
        assert.doesNotMatch(val, BRAND_RE, `brand name in ${rec.id}.${field}.${lang}`);
      }
    }

    for (const lang of ["tr", "de", "en"]) {
      assert.ok(Array.isArray(rec.differentials?.[lang]) && rec.differentials[lang].length >= 3, `${rec.id}.differentials.${lang}`);
      for (const d of rec.differentials[lang]) {
        assert.doesNotMatch(d, BRAND_RE, `brand name in ${rec.id}.differentials.${lang}`);
      }
    }

    if (rec.group === "diagnosis" && Array.isArray(rec.findingIds)) {
      for (const fid of rec.findingIds) {
        assert.ok(findingIds.has(fid), `${rec.id} links unknown findingId ${fid}`);
      }
    }

    assert.ok(Array.isArray(rec.sourceIds) && rec.sourceIds.length >= 1);
    for (const sid of rec.sourceIds) {
      assert.ok(sourceIds.has(sid), `${rec.id} references unknown sourceId ${sid}`);
    }

    if (rec.image !== null) {
      assert.match(rec.image.src, /^assets\/media\/hair\/[\w-]+\.webp$/);
      assert.ok(fs.existsSync(path.join(root, rec.image.src)), `missing image file ${rec.image.src}`);
      assert.ok(rec.image.author && rec.image.author.length > 1);
      assert.match(rec.image.license, allowedLic, `disallowed license on ${rec.id}: ${rec.image.license}`);
      assert.doesNotMatch(rec.image.license, /NC|ND/i, `non-open license on ${rec.id}: ${rec.image.license}`);
      assert.match(rec.image.licenseUrl, /^https:\/\//);
      assert.match(rec.image.sourceUrl, /^https:\/\//);
      for (const lang of ["tr", "de", "en"]) {
        assert.ok(rec.image.alt?.[lang] && rec.image.caption?.[lang], `${rec.id} image alt/caption missing in ${lang}`);
      }
    }
  }
});

test("hair-app.js headings have no inline citation superscripts and superscripts use bare numbers without brackets", () => {
  const hairApp = fs.readFileSync(path.join(root, "hair-app.js"), "utf8");
  assert.doesNotMatch(hairApp, /appendCitations\(\s*titleH/, "hair detail title must not carry citation superscripts");
  assert.doesNotMatch(hairApp, /`\[\$\{id\}\]`/, "hair citations must not use square brackets");
  assert.match(hairApp, /#biopsyExcisionModule/, "hair module must link to biopsyExcisionModule");
});

test("the scalp guide accepts German phone spellings without changing English or Turkish matching", () => {
  function element() {
    return {
      children: [], events: {}, value: "", className: "",
      appendChild(child) { this.children.push(child); },
      replaceChildren() { this.children = []; },
      setAttribute(key, value) { this[key] = value; },
      addEventListener(type, cb) { this.events[type] = cb; },
      focus() {}
    };
  }
  const host = element();
  const byClass = (node, name) => node.children.flatMap(child =>
    [...(child.className === name ? [child] : []), ...byClass(child, name)]);
  host.querySelector = selector => byClass(host, selector.slice(1))[0] || null;
  const document = {
    documentElement: { lang: "de" },
    getElementById: id => id === "scalpHairApp" ? host : null,
    createElement: element,
    createTextNode: () => element()
  };
  const window = { DOCUTIS_HAIR_DATA: loadHairData(), addEventListener() {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "hair-app.js"), "utf8"), { document, window });
  function find(lang, query) {
    document.documentElement.lang = lang;
    const input = host.querySelector(".nail-search-input");
    input.value = query;
    input.events.input();
    return byClass(host, "nail-card-title").map(card => card.textContent);
  }
  const results = find("de", "Büschelhaare");
  assert.ok(results.length > 0);
  for (const q of ["Bueschelhaare", "Buschelhaare", "Bu\u0308schelhaare"]) assert.deepEqual(find("de", q), results);
  assert.deepEqual(find("de", "nonexistentword"), []);
  assert.ok(find("en", "tufted").length > 0);
  assert.ok(find("tr", "demet").length > 0);
  for (const lang of ["en", "tr"]) assert.deepEqual(find(lang, "Bueschelhaare"), []);
});
