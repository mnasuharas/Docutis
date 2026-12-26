"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

function loadGlobal(file, globalName) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), ctx);
  return ctx.window[globalName];
}

const BRAND_RE = /\b(Efudix|Actikerall|Aldara|AKSUNIM|Zyclara|Klisyri|Solaraze|Solacutan|Ameluz|Metvix|Erivedge|Odomzo|Libtayo|Ecural|Elocom|Elocon|Dermoxin|Advantan|Dermatop|Fucidine|Protopic|Elidel|Soolantra|Skinoren|Scabioral|InfectoScab|Lamisil|Loceryl|Ciclopoli|Canesten|Daivobet|Enstilar|Enstillar|Terzolin|Epiduo|Dupixent|Humira|Cosentyx|Skyrizi|Roaccutan|Roaccutane|Tolak|Veregen|Aknemycin|octenisept|Axhidrox|InfectoPyoderm|Verrumal|Opzelura|Fastjekt|Quensyl|NYDA|InfectoPedicul|Tardocillin|Multilind|Regaine|Propecia|Olumiant|Litfulo)\b/i;

test("hairnail-case-data.js has >= 8 trilingual cases with >= 1 verified CC image, >= 3 differentials, 3 questions, and zero NC/ND or brand names", () => {
  const data = loadGlobal("hairnail-case-data.js", "DOCUTIS_HAIRNAIL_CASES");
  const hairData = loadGlobal("hair-data.js", "DOCUTIS_HAIR_DATA");
  const nailData = loadGlobal("nail-data.js", "DOCUTIS_NAIL_DATA");

  assert.ok(data && Array.isArray(data.cases), "DOCUTIS_HAIRNAIL_CASES.cases must be an array");
  assert.ok(data.cases.length >= 8, `Expected >= 8 cases, got ${data.cases.length}`);

  const hairCount = data.cases.filter(c => c.domain === "hair").length;
  const nailCount = data.cases.filter(c => c.domain === "nail").length;
  assert.ok(hairCount >= 4, `Expected >= 4 hair cases, got ${hairCount}`);
  assert.ok(nailCount >= 4, `Expected >= 4 nail cases, got ${nailCount}`);

  const hairIds = new Set(hairData.records.map(r => r.id));
  const nailIds = new Set(nailData.records.map(r => r.id));
  const sourceIds = new Set(data.sources.map(s => s.id));
  const seenIds = new Set();

  for (const lang of ["tr", "de", "en"]) {
    assert.ok(data.disclaimer[lang] && data.disclaimer[lang].length > 20, `Missing disclaimer.${lang}`);
  }

  for (const c of data.cases) {
    assert.ok(c.id && !seenIds.has(c.id), `Duplicate or missing id: ${c.id}`);
    seenIds.add(c.id);
    assert.ok(c.domain === "hair" || c.domain === "nail", `Invalid domain on ${c.id}`);
    if (c.domain === "hair") {
      assert.ok(hairIds.has(c.relatedRecordId), `Unknown hair relatedRecordId on ${c.id}: ${c.relatedRecordId}`);
    } else {
      assert.ok(nailIds.has(c.relatedRecordId), `Unknown nail relatedRecordId on ${c.id}: ${c.relatedRecordId}`);
    }

    for (const lang of ["tr", "de", "en"]) {
      assert.ok(c.title[lang] && c.title[lang].length > 5, `Missing title.${lang} on ${c.id}`);
      assert.doesNotMatch(c.title[lang], /\[\d+\]/, `Citation marker in heading on ${c.id}.${lang}`);
      assert.ok(c.history[lang] && c.history[lang].length > 20, `Missing history.${lang} on ${c.id}`);
      assert.ok(c.explanation[lang] && c.explanation[lang].length > 40, `Missing explanation.${lang} on ${c.id}`);
      assert.doesNotMatch(c.explanation[lang], BRAND_RE, `Brand name in ${c.id}.explanation.${lang}`);
    }

    assert.ok(Array.isArray(c.differentials) && c.differentials.length >= 3, `Expected >= 3 differentials on ${c.id}`);
    for (const d of c.differentials) {
      for (const lang of ["tr", "de", "en"]) {
        assert.ok(d[lang] && d[lang].length > 2, `Missing differential.${lang} on ${c.id}`);
      }
    }

    assert.ok(Array.isArray(c.questions) && c.questions.length === 3, `Expected 3 questions on ${c.id}`);
    for (const q of c.questions) {
      assert.ok(Array.isArray(q.options) && q.options.length >= 3, `Expected >= 3 options on ${c.id}`);
      assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length, `Invalid correctIndex on ${c.id}`);
      for (const lang of ["tr", "de", "en"]) {
        assert.ok(q.prompt[lang], `Missing prompt.${lang} on ${c.id}`);
        assert.doesNotMatch(q.prompt[lang], BRAND_RE, `Brand name in ${c.id} prompt.${lang}`);
        for (const opt of q.options) {
          assert.ok(opt[lang], `Missing option.${lang} on ${c.id}`);
          assert.doesNotMatch(opt[lang], BRAND_RE, `Brand name in ${c.id} option.${lang}`);
        }
      }
    }

    assert.ok(Array.isArray(c.images) && c.images.length >= 1, `Expected >= 1 image on ${c.id}`);
    for (const img of c.images) {
      assert.ok(img.src && img.author && img.license && img.licenseUrl && img.sourceUrl, `Missing image attribution on ${c.id}`);
      assert.ok(fs.existsSync(path.join(root, img.src)), `Missing image file ${img.src} for ${c.id}`);
      assert.doesNotMatch(img.license, /NC|ND/i, `NC/ND license prohibited on ${c.id}: ${img.license}`);
      assert.doesNotMatch(img.licenseUrl, /by-nc|by-nd/i, `NC/ND licenseUrl prohibited on ${c.id}: ${img.licenseUrl}`);
      for (const lang of ["tr", "de", "en"]) {
        assert.ok(img.alt[lang] && img.caption[lang], `Missing alt/caption.${lang} on ${c.id}`);
      }
    }

    assert.ok(Array.isArray(c.sourceIds) && c.sourceIds.length >= 1, `Missing sourceIds on ${c.id}`);
    for (const sid of c.sourceIds) {
      assert.ok(sourceIds.has(sid), `Unknown sourceId ${sid} on ${c.id}`);
    }
  }
});

test("index.html lazy-loads hairnailCaseScripts and exposes #hairnailCasesModule", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /id="hairnailCasesModule"/);
  assert.match(html, /id="hairnailCasesApp"/);
  assert.match(html, /<template id="hairnailCaseScripts">[\s\S]*hairnail-case-data\.js[\s\S]*hairnail-case-app\.js[\s\S]*<\/template>/);
  const eager = html.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.doesNotMatch(eager, /hairnail-case-data\.js|hairnail-case-app\.js/, "hairnail case scripts must be lazy-loaded");
});

test("hair and nail cases show the panels their text describes", () => {
  const data = loadGlobal("hairnail-case-data.js", "DOCUTIS_HAIRNAIL_CASES");
  const byId = Object.fromEntries(data.cases.map(c => [c.id, c]));
  // These crops hold other panels than their file names say (see THIRD_PARTY_LICENSES.md).
  const wrongCrops = ["hn-hair-05-sebderm.webp", "hn-hair-04-trichoscopy.webp", "hn-hair-03-trichoscopy.webp"];
  for (const c of data.cases) for (const img of c.images) {
    assert.ok(!wrongCrops.some(name => img.src.endsWith(name)), `${c.id} shows the mislabelled crop ${img.src}`);
  }
  // hn-hair-05 has no seborrheic dermatitis image, so no text may point to one.
  assert.equal(byId["hn-hair-05"].images.length, 1);
  assert.doesNotMatch(JSON.stringify(byId["hn-hair-05"]), /Image 2|Bild 2|Görsel 2/);
  // The source key of Fig. 1B names a salmon patch as number 2, not spikes.
  const caption = byId["hn-nail-02"].images[1].caption;
  assert.match(caption.en, /2 = salmon patch/);
  assert.match(caption.de, /2 = Lachsfleck/);
  assert.match(caption.tr, /2 = somon lekesi/);
});

test("a case on hold is kept in the data but the app never offers it", () => {
  const data = loadGlobal("hairnail-case-data.js", "DOCUTIS_HAIRNAIL_CASES");
  assert.equal(data.cases.filter(c => c.onHold).map(c => c.id).join(), "hn-hair-05");
  const app = fs.readFileSync(path.join(root, "hairnail-case-app.js"), "utf8");
  assert.match(app, /source\.cases\.filter\(c => !c\.onHold\)/);
  assert.equal(app.match(/DOCUTIS_HAIRNAIL_CASES/g).length, 1, "the app reads the cases only through the filter");
});
