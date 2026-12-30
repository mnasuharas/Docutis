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

test("every listed file still exists, is listed once, and fully held structured cases leave the learner pool", () => {
  const { api } = load();
  const all = [...api.list.hidden, ...api.list.review];
  assert.equal(new Set(all).size, all.length);
  for (const file of all) assert.ok(fs.existsSync(path.join(root, file)), file);
  const { loadCaseData } = require("../scripts/case");
  const cases = loadCaseData().cases;
  const holds = cases.filter(item => item.images.every(image => api.isHidden(image.src)));
  assert.equal(holds.length, 15);
  assert.equal(holds.flatMap(item => item.images).length, 30);
  for (const item of cases) assert.equal(api.available(item), !holds.includes(item), item.id);
  assert.ok(holds.some(item => item.id === "case-i20261224-03"));
  assert.match(fs.readFileSync(path.join(root, "_config.yml"), "utf8"), /^  - "sprechstunde"$/m);
});

test("the quarantine loads before every other page script that can show an image", () => {
  const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(page.indexOf("image-quarantine.js") < page.indexOf("clinical-schema.js"));
  for (const name of ["clinician-review-workbench.html", "annotation-workbench.html"]) {
    const html = fs.readFileSync(path.join(root, name), "utf8");
    assert.equal(html.match(/<script src="([^"?]+)/)[1], "image-quarantine.js", name);
  }
  // Both workbenches show blob copies of the images, which the list cannot recognise by address.
  for (const name of ["clinician-review.js", "annotation-workbench.js"]) {
    assert.match(fs.readFileSync(path.join(root, name), "utf8"), /DOCUTIS_QUARANTINE\?\.isHidden\(/, name);
  }
});

test("the images the owner put on hold on 2026-12-26 are hidden, and the case that needs one is not offered", () => {
  const { api } = load();
  for (const file of ["hair/scalp-psoriasis.webp", "hairnail-cases/hn-hair-05-psoriasis.webp", "hairnail-cases/hn-hair-05-sebderm.webp", "cases/case-38-clinical.jpg", "cases/case-53-clinical.jpg"]) {
    assert.ok(api.isHidden("assets/media/" + file), file);
  }
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "hairnail-case-data.js"), "utf8"), context);
  const held = context.window.DOCUTIS_HAIRNAIL_CASES.cases.filter(item => !api.playable(item.images)).map(item => item.id);
  assert.equal(held.join(), "hn-hair-05");
});

test("GitHub Pages leaves out exactly the hidden images, and no page needs one of them", () => {
  const { api } = load();
  const { render } = require("../scripts/pages-exclude");
  assert.equal(fs.readFileSync(path.join(root, "_config.yml"), "utf8"), render([...api.list.hidden]), "run node scripts/pages-exclude.js --write");
  assert.ok(!fs.existsSync(path.join(root, ".nojekyll")), "without Jekyll the exclude list has no effect");
  // Markup and styles request an image before any script can replace it.
  for (const name of fs.readdirSync(root).filter(file => /\.(html|css|webmanifest)$/.test(file))) {
    const text = fs.readFileSync(path.join(root, name), "utf8");
    for (const match of text.matchAll(/(?:(?:src|srcset|href|content|data-src)=["']|url\(["']?|"src":\s*")([^"')]+)/g)) assert.ok(!api.isHidden(match[1]), `${name}: ${match[1]}`);
  }
});

test("the list is loaded without a cache stamp, so a new entry reaches returning visitors at once", () => {
  for (const name of ["index.html", "annotation-workbench.html", "clinician-review-workbench.html"]) {
    assert.match(fs.readFileSync(path.join(root, name), "utf8"), /src="image-quarantine\.js"/, name);
  }
  assert.match(fs.readFileSync(path.join(root, "sw.js"), "utf8"), /^importScripts\("image-quarantine\.js"\);$/m);
});
