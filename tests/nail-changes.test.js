"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

function loadNailData() {
  const src = fs.readFileSync(path.join(root, "nail-data.js"), "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  return ctx.window.DOCUTIS_NAIL_DATA;
}

test("nail-data.js and nail-app.js are lazy-loaded inside <template id=\"nailScripts\">", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const eager = html.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.doesNotMatch(eager, /nail-data\.js|nail-app\.js/, "nail scripts must stay out of first load");
  const tpl = html.match(/<template id="nailScripts">([\s\S]*?)<\/template>/);
  assert.ok(tpl, "nailScripts template must exist");
  assert.match(tpl[1], /nail-data\.js/);
  assert.match(tpl[1], /nail-app\.js/);
});

test("DOCUTIS_NAIL_DATA has valid trilingual schema, sources, red flags and licensed images", () => {
  const data = loadNailData();
  assert.ok(data && typeof data === "object");

  for (const lang of ["tr", "de", "en"]) {
    assert.ok(data.disclaimer[lang] && data.disclaimer[lang].length > 30, `missing disclaimer.${lang}`);
    assert.ok(data.redFlags.title[lang], `missing redFlags.title.${lang}`);
    assert.ok(data.redFlags.intro[lang], `missing redFlags.intro.${lang}`);
  }

  assert.ok(Array.isArray(data.sources) && data.sources.length >= 8);
  const sourceIds = new Set(data.sources.map(s => s.id));
  for (const s of data.sources) {
    assert.ok(Number.isInteger(s.id) && s.id > 0);
    assert.ok(s.citation && s.citation.length > 20);
    assert.match(s.url, /^https:\/\//);
  }

  assert.ok(Array.isArray(data.redFlags.items) && data.redFlags.items.length >= 4);
  for (const item of data.redFlags.items) {
    for (const lang of ["tr", "de", "en"]) {
      assert.ok(item.label[lang] && item.text[lang]);
    }
    assert.ok(item.sourceIds.every(id => sourceIds.has(id)));
  }

  assert.ok(Array.isArray(data.records) && data.records.length >= 25);
  assert.ok(data.records.filter(r => r.group === "color").length >= 6);
  assert.ok(data.records.filter(r => r.group === "shape").length >= 9);
  assert.ok(data.records.filter(r => r.group === "diagnosis").length >= 10);
  const ids = new Set();
  const allowedLic = /^(CC BY|CC-BY|CC0|Public domain|PD)/i;

  for (const rec of data.records) {
    assert.ok(rec.id && !ids.has(rec.id), `duplicate or missing id: ${rec.id}`);
    ids.add(rec.id);
    assert.ok(["color", "shape", "diagnosis"].includes(rec.group), `invalid group on ${rec.id}`);

    const textFields = [
      "title", "subtitle", "definition", "typicalAppearance",
      "onychodermoscopy", "whenToBiopsyOrRefer", "management", "patientExplanation"
    ];
    for (const field of textFields) {
      for (const lang of ["tr", "de", "en"]) {
        const val = rec[field]?.[lang];
        assert.ok(typeof val === "string" && val.trim().length > 5, `${rec.id}.${field}.${lang} missing`);
        assert.doesNotMatch(val, /\([A-Z][a-z]+ et al\.,\s*\d{4}\)/, `${rec.id}.${field}.${lang} must use superscripts, not (Author, year)`);
      }
    }

    for (const lang of ["tr", "de", "en"]) {
      assert.ok(Array.isArray(rec.differentials?.[lang]) && rec.differentials[lang].length >= 3, `${rec.id}.differentials.${lang}`);
      assert.ok(Array.isArray(rec.compareTable?.headers?.[lang]) && rec.compareTable.headers[lang].length >= 2, `${rec.id}.compareTable.headers.${lang}`);
      assert.ok(Array.isArray(rec.compareTable?.rows) && rec.compareTable.rows.length >= 2, `${rec.id}.compareTable.rows`);
      for (const row of rec.compareTable.rows) {
        assert.equal(row[lang].length, rec.compareTable.headers[lang].length, `${rec.id} table column mismatch in ${lang}`);
      }
    }

    assert.ok(Array.isArray(rec.sourceIds) && rec.sourceIds.length >= 1);
    for (const sid of rec.sourceIds) {
      assert.ok(sourceIds.has(sid), `${rec.id} references unknown sourceId ${sid}`);
    }

    if (rec.image !== null) {
      assert.match(rec.image.src, /^assets\/media\/nails\/[\w-]+\.webp$/);
      assert.ok(fs.existsSync(path.join(root, rec.image.src)), `missing image file ${rec.image.src}`);
      assert.ok(rec.image.author && rec.image.author.length > 1);
      assert.match(rec.image.license, allowedLic, `disallowed license on ${rec.id}: ${rec.image.license}`);
      assert.doesNotMatch(rec.image.license, /NC|ND/i, `non-open license on ${rec.id}: ${rec.image.license}`);
      assert.match(rec.image.sourceUrl, /^https:\/\//);
      for (const lang of ["tr", "de", "en"]) {
        assert.ok(rec.image.alt?.[lang] && rec.image.caption?.[lang], `${rec.id} image alt/caption missing in ${lang}`);
      }
    }
  }
});

test("headings have no inline citation superscripts and superscripts use bare comma-separated numbers without brackets", () => {
  const nailApp = fs.readFileSync(path.join(root, "nail-app.js"), "utf8");
  const biopsyApp = fs.readFileSync(path.join(root, "biopsy-app.js"), "utf8");
  const insituApp = fs.readFileSync(path.join(root, "insitu-app.js"), "utf8");
  const studioCss = fs.readFileSync(path.join(root, "studio.css"), "utf8");

  assert.doesNotMatch(nailApp, /appendCitations\(\s*titleH/, "nail detail title must not carry citation superscripts");
  assert.doesNotMatch(nailApp, /`\[\$\{id\}\]`/, "nail citations must not use square brackets");
  assert.doesNotMatch(biopsyApp, /`\[\$\{num\}\]`/, "biopsy citations must not use square brackets");
  assert.doesNotMatch(insituApp, /"\["\s*\+\s*num\s*\+\s*"\]"/, "insitu citations must not use square brackets");
  assert.doesNotMatch(insituApp, /supRefs\(\s*(?:stTitle|h)\s*,/, "insitu headings must not carry citation superscripts");
  assert.match(studioCss, /\.nail-detail-title\[tabindex="-1"\]:focus[^{]*\{[^}]*outline:\s*none/, "programmatic heading focus outline must be suppressed");
});
