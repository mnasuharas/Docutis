"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");

function load() {
  class Element { constructor() { this.attributes = {}; } setAttribute(name, value) { this.attributes[name] = String(value); } }
  class HTMLImageElement extends Element {
    constructor() { super(); this.dataset = {}; this.alt = ""; }
    get src() { return this.attributes.src; }
    set src(value) { this.attributes.src = String(value); }
  }
  const window = {};
  const document = { documentElement: { lang: "de" } };
  vm.runInNewContext(fs.readFileSync(path.join(root, "image-quarantine.js"), "utf8"), { window, document, Element, HTMLImageElement, queueMicrotask, encodeURIComponent });
  return { api: window.DOCUTIS_QUARANTINE, HTMLImageElement };
}

test("a hidden image is replaced before the browser can request it, and its description too", async () => {
  const { api, HTMLImageElement } = load();
  for (const set of [(img, v) => { img.src = v; }, (img, v) => img.setAttribute("src", v)]) {
    const img = new HTMLImageElement();
    set(img, `https://example.org/Docutis/${api.list.hidden[0]}?v=2`);
    img.alt = "Original description";
    await null;
    assert.match(img.src, /^data:image\/svg/);
    assert.equal(img.alt, "Bild wird geprüft");
    set(img, "assets/media/cases/case-01-clinical.jpg");
    img.alt = "Other image";
    await null;
    assert.equal(img.src, "assets/media/cases/case-01-clinical.jpg");
    assert.equal(img.alt, "Other image");
  }
});

test("exercises that need a hidden image are left out, others stay", () => {
  const { api } = load();
  assert.equal(api.playable([{ src: api.list.hidden[0] }, { src: "assets/a.jpg" }]), false);
  assert.equal(api.playable([{ src: api.list.review[0] }]), true);
  assert.equal(api.playable([]), true);
});

test("every listed file still exists, is listed once, and no structured case would lose its only image", () => {
  const { api } = load();
  const all = [...api.list.hidden, ...api.list.review];
  assert.equal(new Set(all).size, all.length);
  for (const file of all) assert.ok(fs.existsSync(path.join(root, file)), file);
  const { loadCaseData } = require("../scripts/case");
  for (const item of loadCaseData().cases) assert.ok(item.images.some(image => !api.isHidden(image.src)), item.id);
});

test("the quarantine loads before every other page script that can show an image", () => {
  const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(page.indexOf("image-quarantine.js") < page.indexOf("clinical-schema.js"));
});
