"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadLocale() {
  const root = path.join(__dirname, "..");
  const context = {
    window: {},
    document: {
      title: "Docutis | Dermatology Reference Toolkit",
      documentElement: {},
      body: {},
      getElementById() { return null; },
      readyState: "loading",
      addEventListener() {}
    },
    localStorage: { getItem() { return null; }, setItem() {} },
    MutationObserver: function () { this.observe = function () {}; }
  };
  for (const name of ["clinical-schema.js", "data.js", "differential-locale.js", "clinical-locale.js", "locale.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context);
  }
  return context;
}

test("templated interface strings translate and leave the stored value intact", () => {
  const { window } = loadLocale();
  const translate = window.DOCUTIS_LOCALE.translate;
  assert.equal(translate("1 condition shown."), "1 tanı gösteriliyor.");
  assert.equal(translate("62 conditions shown."), "62 tanı gösteriliyor.");
  assert.equal(translate("Alternative name: AK; solar keratosis"), "Diğer ad: AK; solar keratoz");
  assert.equal(translate("Close details for Actinic Keratosis"), "Ayrıntıları kapat: Aktinik keratoz");
  assert.equal(translate("Open details for Basal Cell Carcinoma"), "Bazal hücreli karsinom ayrıntılarını aç");
  assert.equal(translate("Clinical review status: Clinical review pending"), "Klinik inceleme durumu: Hekim incelemesi bekleniyor");
  assert.equal(translate("3 linked source(s)"), "3 bağlantılı kaynak");
  assert.equal(translate("This article has not yet completed human physician review."), "Bu kayıt henüz hekim incelemesini tamamlamamıştır.");
  assert.equal(translate("Review details"), "İnceleme ayrıntıları");
  assert.equal(translate("Coding"), "Kodlama");
  assert.equal(translate("First Line"), "İlk basamak");
  assert.equal(translate("15 sources attached"), "15 kaynak eklendi");
  assert.equal(translate("Physician review applies to this content version. It does not guarantee correctness or replace professional medical judgment."), "Hekim incelemesi bu içerik sürümü için geçerlidir. Doğruluğu garanti etmez ve mesleki tıbbi değerlendirmenin yerine geçmez.");
  assert.equal(translate("No valid human approval is bound to this exact content version. Automated tests and source checks are not clinical review."), "Bu içerik sürümüne bağlı geçerli bir hekim onayı yoktur. Otomatik testler ve kaynak kontrolleri klinik inceleme değildir.");
  assert.equal(translate("Case 1 · clinical impression"), "Vaka 1 · klinik izlenim");
  assert.equal(translate("Case 2 · Melanoma"), "Vaka 2 · Melanom");
  assert.equal(translate("Finding 2 (optional)"), "Bulgu 2 (isteğe bağlı)");
  assert.equal(translate("Finding 1 marked 25% from the left, 25% from the top."), "Bulgu 1 işaretlendi: soldan %25, üstten %25.");
  assert.equal(translate("Finding 1 has no mark."), "Bulgu 1 için işaret yok.");
  assert.equal(translate("25% from the left, 25% from the top"), "soldan %25, üstten %25");
  assert.equal(translate("Tap the image to place mark 1. The location menu is available for keyboard entry."), "1. işareti yerleştirmek için görüntüye dokun. Klavye için konum menüsü de kullanılabilir.");
  assert.equal(translate("Vincenzo De Giorgi and coauthors · cropped image · "), "Vincenzo De Giorgi ve diğer yazarlar · kırpılmış görüntü ·");
  assert.equal(translate("Vincenzo De Giorgi and coauthors · cropped image ·"), "Vincenzo De Giorgi ve diğer yazarlar · kırpılmış görüntü ·");
});

test("every structured differential name and gloss has a separate Turkish draft", () => {
  const { window } = loadLocale();
  const dictionary = window.DOCUTIS_DIFFERENTIAL_LOCALE;
  const translate = window.DOCUTIS_LOCALE.translate;
  const seen = new Set();
  for (const disease of window.DOCUTIS_DATA.diseases) {
    for (const item of disease.clinicalProfile?.differentials || []) {
      for (const field of ["diagnosis", "distinguishingClue"]) {
        const english = item[field];
        if (!english || seen.has(english)) continue;
        seen.add(english);
        assert.equal(typeof dictionary[english], "string", english);
        if (english !== "Lentigo maligna") assert.notEqual(dictionary[english], english);
        assert.equal(translate(english), dictionary[english]);
      }
    }
  }
  assert.ok(seen.size >= 19);
});


test("reference aliases, coding chips, photo metadata and numeric patient ages stay Turkish", () => {
  const { window } = loadLocale(), translate = window.DOCUTIS_LOCALE.translate;
  for (const disease of window.DOCUTIS_DATA.diseases) {
    assert.equal(translate("Alternative name: " + disease.alternative), "Diğer ad: " + translate(disease.alternative));
    if (/[a-z]{3} [a-z]{3}/i.test(disease.alternative)) assert.notEqual(translate(disease.alternative), disease.alternative, disease.alternative);
  }
  assert.equal(translate("ICD-O 3.2 morphology: 8832/1"), "ICD-O 3.2 morfoloji: 8832/1");
  assert.equal(translate("Anatomical site: Thigh"), "Anatomik yerleşim: Uyluk");
  assert.equal(translate("clinical-photo · Diagnosis: Melanoma in situ"), "Klinik fotoğraf · Tanı: Melanom in situ");
  assert.equal(translate("Age: 54 years, per the figure caption"), "Yaş: 54 (şekil açıklamasına göre)");
  assert.equal(translate("Age: 32 years at these photographs, per the source case text"), "Yaş: 32 (fotoğraflar çekildiğinde) (kaynak vaka metnine göre)");
});

test("Turkish clinical quiz covers all questions, feedback, and image accessibility labels", () => {
  const context = loadLocale();
  const repo = path.join(__dirname, "..");
  for (const name of ["quiz-data.js", "media-data.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(repo, name), "utf8"), context);
  }
  const { DOCUTIS_LOCALE: { translate }, DOCUTIS_QUIZ: quiz, DOCUTIS_MEDIA: media } = context.window;
  function expectTranslation(english) {
    const turkish = translate(english);
    assert.ok(turkish && turkish !== english, english);
    return turkish;
  }
  for (const [index, question] of quiz.questions.entries()) {
    assert.equal(translate(`Question ${index + 1} of 8`), `Soru ${index + 1} / 8`);
    for (const english of [question.prompt, ...question.options, question.explanation]) expectTranslation(english);
    const answer = question.options[question.correctIndex];
    assert.ok(translate(`Not quite. The best answer is: ${answer}.`).includes(expectTranslation(answer)));
    for (const id of question.mediaIds || (question.mediaId ? [question.mediaId] : [])) {
      const item = media.items.find(entry => entry.id === id);
      assert.equal(translate("Enlarge image: " + item.alt), "Görseli büyüt: " + expectTranslation(item.alt));
      expectTranslation(item.caption);
      expectTranslation(item.attribution);
    }
  }
  assert.equal(translate("Correct."), "Doğru.");
  assert.equal(translate("7 of 8 correct"), "8 sorudan 7 doğru");
  assert.match(translate("Educational pattern recognition only. This quiz is not clinical decision support and does not replace professional judgment. Check the review status shown with each quiz item."), /Klinik karar desteği değildir ve mesleki değerlendirmenin yerine geçmez/);
});
