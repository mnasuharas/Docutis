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
  assert.equal(translate("1. Inspect, step 1 of 5"), "1. İncele, adım 1 / 5");
  assert.equal(translate("2. Observe, step 2 of 5"), "2. Gözlemle, adım 2 / 5");
  assert.equal(translate("3. Differential, step 3 of 5"), "3. Ayırıcı Tanı, adım 3 / 5");
  assert.equal(translate("4. Reveal, step 4 of 5"), "4. Tanıyı aç, adım 4 / 5");
  assert.equal(translate("5. Review, step 5 of 5"), "5. Gözden geçir, adım 5 / 5");
  assert.equal(translate("Why"), "Neden");
  assert.equal(translate("Why it fits: The erosion is the obvious finding."), "Neden uyuyor: Erozyon belirgin bulgudur.");
  assert.equal(translate("pattern: Flat brown macule"), "patern: Düz kahverengi makül");
  assert.equal(translate("Certainty: Clearly visible. Case weight: Major clue."), "Belirginlik: Net görülüyor. Vaka ağırlığı: Başlıca ipucu.");
  assert.equal(translate("Small eroded spot on the ear"), "Kulakta küçük erozyonlu odak");
  assert.equal(translate("Finding 2 (optional)"), "Bulgu 2 (isteğe bağlı)");
  assert.equal(translate("NCI photograph of an ear. The catalog diagnosis stays hidden until reveal."), "NCI'ye ait bir kulak fotoğrafı. Katalogdaki tanı, siz açana kadar gizli kalır.");
  assert.equal(translate("Only a dermoscopic image is stored for this lesion. No clinical photograph is available."), "Bu lezyon için yalnızca dermoskopik görüntü kayıtlıdır. Klinik fotoğraf bulunmamaktadır.");
  assert.equal(translate("Clinical diagnosis or caption label"), "Klinik tanı veya şekil açıklaması etiketi");
  assert.equal(translate("The author states that this polarized dermoscopic image shows a seborrheic keratosis. No histopathology report is attached. The method stays clinical_diagnosis rather than histopathology."), "Yazar, bu polarize dermoskopik görüntüde seboreik keratoz görüldüğünü belirtiyor. Histopatoloji raporu ekli değildir. Doğrulama yöntemi histopatoloji değil, klinik tanı olarak kayıtlıdır.");
  assert.equal(translate("The ridges carry the major weight. The scale is weak because it is not skin. No vessel pattern and no milia-like cyst were encoded."), "Tanısal ağırlığı esas olarak sırtlar taşır. Cetvel deri bulgusu olmadığı için zayıf bir ipucudur. Damar paterni veya milium benzeri kist kaydedilmemiştir.");
  assert.equal(translate("Both are pigmented lesions. Color alone does not separate them."), "Her iki lezyon da pigmentlidir. Yalnızca renk aralarında ayrım yapmaya yetmez.");
  assert.equal(translate("Ridges on the dermoscopic frame are the difference you can see. The millimeter scale is not the discriminator."), "Dermoskopik görüntüde ayırt edilebilen bulgu sırtlardır. Milimetre cetveli ayırt edici özellik değildir.");
  assert.equal(translate("Discriminator: Ridges on the dermoscopic frame are the difference you can see. The millimeter scale is not the discriminator."), "Ayırt edici bulgu: Dermoskopik görüntüde ayırt edilebilen bulgu sırtlardır. Milimetre cetveli ayırt edici özellik değildir.");
  assert.equal(translate("Weak"), "Zayıf");
  assert.equal(translate("A clinical photograph is shown first. A dermoscopic image is stored and can be opened when you are ready."), "Önce klinik fotoğraf gösterilir. Dermoskopik görüntü kayıtlıdır ve hazır olduğunuzda açabilirsiniz.");
  assert.equal(translate("66 years, per the figure caption"), "66 yaşında (şekil açıklamasına göre)");
  assert.equal(translate("Female, per the figure caption"), "Kadın (şekil açıklamasına göre)");
  assert.equal(translate("Histopathology is stated for this lesion in the source figure caption."), "Kaynak şekil açıklamasında bu lezyon için histopatoloji bilgisi veriliyor.");
  assert.equal(translate("The uneven net is clearly visible and is the major clue. The dark dots are probably visible and supportive. The uneven clinical outline is supportive. The ruler and ticks conflict only if read as skin. The histopathology sentence is the confirmation; the dermoscopic look alone did not separate this lesion from a nevus in the same figure."), "Düzensiz pigment ağı net biçimde görülüyor ve başlıca ipucudur. Koyu noktalar muhtemelen görülüyor ve destekleyici niteliktedir. Klinik görüntüdeki düzensiz sınır da destekleyicidir. Cetvel ve çentikler yalnızca deri bulgusu gibi yorumlanırsa çelişki oluşturur. Doğrulama histopatoloji ifadesidir; dermoskopik görünüm tek başına bu lezyonu aynı şeklin nevüsünden ayıramamıştır.");
  assert.equal(translate("Dermoscopy adds support. Educational label, not a metric."), "Dermoskopi ek destek sağlar. Eğitim amaçlı bir etikettir, ölçüm değildir.");
  assert.equal(translate("Your impression before dermoscopy"), "Dermoskopi öncesi izleniminiz");
  assert.equal(translate("Your impression after dermoscopy"), "Dermoskopi sonrası izleniminiz");
  assert.equal(translate("The source labels both panels as one case. The panels are crops from one composite figure at modest resolution. The dark dots are small, so their certainty is probable. A nevus in the same figure has a similar net."), "Kaynak iki paneli aynı vaka olarak tanımlar. Paneller, sınırlı çözünürlüklü tek bir birleşik şekilden kırpılmıştır. Koyu noktalar küçük olduğundan görülme kesinliği olası düzeydedir. Aynı şeklin nevüsünde de benzer bir ağ görülür.");
  assert.equal(translate("Review required. This case is not clinician reviewed."), "Hekim incelemesi gerekli. Bu vaka hekim tarafından değerlendirilmemiştir.");
  assert.equal(translate("Dermoscopy"), "Dermoskopi");
  assert.equal(translate("none"), "yok");
  assert.ok(seen.size > 20);
});
