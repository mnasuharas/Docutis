"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const base = path.join(__dirname, "..");

class Element {
  constructor(tag) { this.tag = tag; this.children = []; this.events = {}; this.style = {}; }
  appendChild(child) { this.children.push(child); }
  replaceChildren() { this.children = []; }
  addEventListener(name, handler) { this.events[name] = handler; }
  dispatch(name) { this.events[name]?.({ preventDefault() {} }); }
  findAll(tag) { return [...(this.tag === tag ? [this] : []), ...this.children.flatMap(child => child.findAll(tag))]; }
}
function boot(quarantine) {
  const root = new Element("div"), language = new Element("select"), memory = new Map();
  const document = {
    documentElement: { lang: "en" },
    createElement: tag => new Element(tag),
    getElementById: id => ({ transferPracticeApp: root, docutisLanguage: language })[id]
  };
  const window = { DOCUTIS_QUARANTINE: quarantine, localStorage: { getItem: key => memory.get(key), setItem: (key, value) => memory.set(key, value) } };
  for (const name of ["case-data.js", "transfer-practice.js"]) vm.runInNewContext(fs.readFileSync(path.join(base, name), "utf8"), { window, document });
  const button = name => root.findAll("button").find(node => node.textContent === name);
  const sources = () => root.findAll("a").filter(node => node.textContent === "Open source publication" || node.textContent === "Kaynak yayını aç");
  return { root, language, document, memory, window, button, sources };
}

test("blind transfer uses ten distinct histology-linked cases absent from guided pairs", () => {
  const { root, window, button, sources } = boot();
  const usedInGuided = new Set(["early-micro-1", "early-micro-2", "case-g25-02", "case-g30-02", "case-g25-05", "case-g25-06", "case-g27-03", "case-g26-02"]);
  const seen = new Set(), labels = [];
  button("Start the round").dispatch("click");
  for (let i = 0; i < 10; i += 1) {
    const images = root.findAll("img");
    assert.equal(images.length, 2);
    const clinical = window.DOCUTIS_CASES.cases.find(item => item.images.some(image => image.src === images[0].src));
    assert.ok(clinical && !usedInGuided.has(clinical.id) && !seen.has(clinical.id));
    assert.equal(clinical.diagnosticGroundTruth.confirmationMethod, "histopathology");
    assert.equal(clinical.reviewStatus, "clinician review required");
    assert.deepEqual(images.map(image => image.alt), ["Clinical image", "Dermoscopic image"]);
    for (const image of images) assert.ok(fs.existsSync(path.join(base, image.src)));
    seen.add(clinical.id); labels.push(clinical.diagnosisLabel);
    assert.equal(sources().length, 0);
    root.findAll("form")[0].dispatch("submit");
    assert.equal(sources().length, 0);
    for (const select of root.findAll("select")) { select.value = "0"; select.dispatch("change"); }
    root.findAll("form")[0].dispatch("submit");
    assert.equal(sources().length, 1);
    assert.ok(sources()[0].href.startsWith("https://"));
    button(i === 9 ? "Finish round" : "Next unseen case").dispatch("click");
  }
  assert.equal(seen.size, 10);
  assert.equal(labels.filter(value => /melanoma|melanom/i.test(value)).length, 5);
  assert.ok(labels.some(value => /amelanotic/i.test(value)));
  assert.ok(labels.some(value => /in situ/i.test(value)));
  assert.equal(sources().length, 0);
});

test("choices survive Turkish switching and a missed structure returns in the repeat round", () => {
  const { root, language, document, memory, button, sources } = boot();
  button("Start the round").dispatch("click");
  let selects = root.findAll("select");
  selects[0].value = "1"; selects[0].dispatch("change");
  selects.slice(1).forEach(select => { select.value = "0"; select.dispatch("change"); });
  document.documentElement.lang = "tr";
  language.dispatch("change");
  selects = root.findAll("select");
  assert.deepEqual(selects.map(select => select.value), ["1", "0", "0", "0"]);
  root.findAll("form")[0].dispatch("submit");
  assert.equal(sources().length, 1);
  assert.ok(root.findAll("p").some(node => node.textContent.includes("tekrar çalış")));
  button("Sonraki görülmemiş vaka").dispatch("click");
  for (let i = 1; i < 10; i += 1) {
    root.findAll("select").forEach(select => { select.value = "0"; select.dispatch("change"); });
    root.findAll("form")[0].dispatch("submit");
    button(i === 9 ? "Turu bitir" : "Sonraki görülmemiş vaka").dispatch("click");
  }
  assert.ok(button("Kaçırılan vakaları tekrarla (1)"));
  assert.equal(JSON.parse(memory.get("docutis-transfer-missed-v1")).length, 1);
  button("Kaçırılan vakaları tekrarla (1)").dispatch("click");
  assert.ok(root.findAll("p").some(node => node.textContent.includes("Vaka 1 / 1")));
  root.findAll("select").forEach(select => { select.value = "0"; select.dispatch("change"); });
  root.findAll("form")[0].dispatch("submit");
  button("Turu bitir").dispatch("click");
  assert.equal(button("Kaçırılan vakaları tekrarla (1)"), undefined);
});

test("a transfer case with a hidden image leaves the round", () => {
  const hidden = "assets/media/cases/case-53-clinical.jpg";
  const { root, button } = boot({ playable: images => images.every(image => image.src !== hidden) });
  button("Start the round").dispatch("click");
  for (let i = 0; i < 9; i += 1) {
    assert.ok(root.findAll("img").every(image => image.src !== hidden));
    for (const select of root.findAll("select")) { select.value = "0"; select.dispatch("change"); }
    root.findAll("form")[0].dispatch("submit");
    button(i === 8 ? "Finish round" : "Next unseen case").dispatch("click");
  }
  assert.equal(root.findAll("img").length, 0);
});
