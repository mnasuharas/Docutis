"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function load() {
  const root = path.join(__dirname, "..");
  const context = {
    window: {},
    document: { title: "Docutis | Dermatology Reference Toolkit", documentElement: {}, body: {}, getElementById() { return null; }, readyState: "loading", addEventListener() {} },
    localStorage: { getItem() { return null; }, setItem() {} },
    MutationObserver: function () { this.observe = function () {}; }
  };
  for (const name of ["training-data.js", "training-locale.js", "clinical-locale.js", "differential-locale.js", "profile-locale.js", "locale.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context);
  }
  return context.window;
}

test("training data and learning-module sentences have Turkish drafts", () => {
  const window = load();
  const translate = window.DOCUTIS_LOCALE.translate;
  const seen = new Set();
  function need(value) {
    if (typeof value !== "string" || !/[A-Za-z]/.test(value) || /^[a-z0-9-]+$/.test(value) || seen.has(value)) return;
    seen.add(value);
    const turkish = translate(value);
    assert.equal(typeof turkish, "string", value.slice(0, 140));
    assert.notEqual(turkish, value, value.slice(0, 140));
  }
  function walk(value) {
    if (typeof value === "string") need(value);
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
  }
  walk(window.DOCUTIS_TRAINING_DATA);
  assert.equal(translate("Mixed screening · Lesion 2 of 8"), "Karma tarama · Lezyon 2 / 8");
  assert.equal(translate("Lesion 2 of 8"), "Lezyon 2 / 8");
  assert.equal(translate("Short, 5 lesions"), "Kısa, 5 lezyon");
  assert.equal(translate("Standard, 8 lesions"), "Standart, 8 lezyon");
  assert.match(translate("A qualitative recap of the lesions you revealed. It is not a score, a grade, or a competence statement."), /puan|not değildir|değildir/);
  assert.equal(translate("Clinical photograph · Ear. Diagnostic caption stays hidden until you reveal the diagnosis."), "Klinik fotoğraf · Kulak. Tanısal açıklama, tanıyı açana kadar gizli kalır.");
  assert.equal(translate("Step 4 of 5: Reveal diagnosis. Diagnosis revealed: Ulcerated basal cell carcinoma."), "Adım 4 / 5: Tanıyı aç. Tanı açıldı: Ülsere bazal hücreli karsinom (BHK).");
  assert.equal(translate("Why"), "Neden");
  assert.equal(translate("Why it fits: The erosion is the obvious finding."), "Neden uyuyor: Erozyon belirgin bulgudur.");
  assert.equal(translate("pattern: Flat brown macule"), "patern: Düz kahverengi makül");
  assert.equal(translate("Certainty: Clearly visible. Case weight: Major clue."), "Belirginlik: Net görülüyor. Vaka ağırlığı: Başlıca ipucu.");
  assert.equal(translate("Small eroded spot on the ear"), "Kulakta küçük erozyonlu odak");
  assert.equal(translate("Finding 2 (optional)"), "Bulgu 2 (isteğe bağlı)");
  assert.equal(translate("NCI photograph of an ear. The catalog diagnosis stays hidden until reveal."), "NCI'ye ait bir kulak fotoğrafı. Katalogdaki tanı, siz açana kadar gizli kalır.");
  assert.ok(seen.size > 20);
});
