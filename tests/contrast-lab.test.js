"use strict";
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm"), crypto = require("node:crypto");
const root = path.join(__dirname, "..");
function load(context, app = false) {
  for (const name of ["case-data.js", "early-clue-data.js", "contrast-lab-media.js", "contrast-lab-data.js", "pink-media.js", "pink-case-data.js", "contrast-pink-data.js", ...(app ? ["contrast-lab-app.js"] : [])]) vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context, { filename: name });
}
test("comparisons preserve source confirmation, limits, sets and legal editorial review regions", () => {
  const context = { window: {} }; load(context);
  const lessons = context.window.DOCUTIS_CONTRAST_LAB;
  assert.equal(lessons.length, 17);
  assert.equal(new Set(lessons.flatMap(item => item.cases).filter(id => id.startsWith("contrast-new"))).size, 2);
  const sets = { face: 0, acral: 0, trunk: 0 };
  for (const lesson of lessons) {
    assert.ok(lesson.set in sets, `unexpected set ${lesson.set}`);
    sets[lesson.set]++;
    assert.equal(lesson.reviewStatus, "clinician review required"); assert.equal(lesson.clinicalReview, null);
    for (const side of lesson.sides) {
      assert.equal(side.confirmationMethod, "histopathology"); assert.equal(side.reviewStatus, "clinician review required");
      for (const key of ["label", "evidence", "observation"]) assert.ok(side[key].en && side[key].tr, `${lesson.id} ${side.id} ${key}`);
      assert.ok(fs.existsSync(path.join(root, side.image.src)), side.image.src); assert.ok(side.image.license && side.image.licenseUrl && side.image.creator);
      assert.match(side.source, /^https:\/\/(doi\.org|api\.isic-archive\.com|pmc\.ncbi\.nlm\.nih\.gov)\//); assert.ok(side.originalConfirmation);
      const [x, y, w, h] = side.region; assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1 && y + h <= 1);
    }
  }
  assert.equal(sets.face, 5);
  assert.equal(sets.acral, 4);
  assert.equal(sets.trunk, 8);
  assert.match(lessons[3].sides[0].evidence.en, /3 mm.*4 mm.*unresolved/);
  assert.match(lessons[4].sides[0].evidence.en, /study-level/);
  assert.match(lessons[5].sides[0].evidence.en, /probable/);
});
test("new MIS source panels have matching manifest hashes and reproducible crops", () => {
  const context = { window: {} }; load(context);
  const rows = JSON.parse(fs.readFileSync(path.join(root, "contrast-lab-media.json"), "utf8"));
  assert.equal(JSON.stringify(rows), JSON.stringify(context.window.DOCUTIS_CONTRAST_MEDIA));
  for (const row of rows) {
    assert.equal(crypto.createHash("sha256").update(fs.readFileSync(path.join(root, row.src))).digest("hex"), row.sha256);
    if (row.crop) {
      assert.equal(row.crop[2] - row.crop[0], row.dimensions.width); assert.equal(row.crop[3] - row.crop[1], row.dimensions.height);
      assert.ok(row.crop[2] <= row.sourceDimensions[0] && row.crop[3] <= row.sourceDimensions[1]);
      assert.match(row.sourceSha256, /^[a-f0-9]{64}$/);
    }
  }
});
class Element {
  constructor(tag) { this.tagName = tag.toUpperCase(); this.children = []; this.listeners = {}; this.style = {}; this._text = ""; this.value = ""; this.disabled = false; this.open = false; this.className = ""; }
  set textContent(value) { this._text = String(value); this.children = []; }
  get textContent() { return this._text + this.children.map(child => child.textContent).join(" "); }
  get classList() {
    const self = this;
    return {
      add(...names) { const set = new Set(self.className.split(/\s+/).filter(Boolean)); names.forEach(n => set.add(n)); self.className = [...set].join(" "); }
    };
  }
  appendChild(child) { this.children.push(child); child.parent = this; return child; }
  replaceChildren() { this.children = []; this._text = ""; }
  remove() { this.parent.children = this.parent.children.filter(child => child !== this); }
  addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); }
  dispatch(type) { (this.listeners[type] || []).forEach(callback => callback({ target: this })); }
  setAttribute(key, value) { this[key] = value; }
  focus() { this.focused = true; }
  querySelectorAll(selector) { const all = []; const visit = p => p.children.forEach(child => { if (child.tagName === selector.toUpperCase() || (child.className || "").split(" ").includes(selector.slice(1))) all.push(child); visit(child); }); visit(this); return all; }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
}
function harness(stored = null, failStorage = false, reverse = false) {
  const app = new Element("div"), language = new Element("select"), store = new Map(stored ? [["docutis-contrast-lab-revisit-v1", stored]] : []);
  const localStorage = { getItem: key => store.get(key), setItem: (key, value) => { if (failStorage) throw Error("blocked"); store.set(key, value); }, removeItem: key => store.delete(key) };
  const math = Object.create(Math); math.random = () => reverse ? 0 : .999;
  const context = { Math: math, window: { localStorage }, document: { readyState: "complete", documentElement: { lang: "en" }, createElement: tag => new Element(tag), getElementById: id => id === "contrastLabApp" ? app : id === "docutisLanguage" ? language : null } };
  load(context, true);
  const button = part => app.querySelectorAll("button").find(el => el.textContent.includes(part));
  const click = part => { const el = button(part); assert.ok(el, part); assert.equal(el.disabled, false, part); el.dispatch("click"); };
  const choose = (label, value) => { const el = app.querySelectorAll("select").find(el => el["aria-label"] === label); assert.ok(el, label); assert.equal(el.disabled, false, label); el.value = value; el.dispatch("change"); };
  return { app, context, store, language, button, click, choose };
}
function observe(h, uncertain = false) {
  for (const letter of ["A", "B"]) { h.choose("Finding " + letter, "white"); h.choose("Visibility " + letter, uncertain ? "uncertain" : "possible"); if (!uncertain) h.choose("Region " + letter, "5"); }
}
test("one-tap biopsy choice reveals immediately with suggested-region outlines on original images", () => {
  const h = harness();
  assert.ok(h.app.textContent.includes("Which one is melanoma? Compare two look-alike lesions"));
  assert.ok(h.app.textContent.includes("Educational use only. Not a substitute for diagnosis."));
  assert.ok(h.app.querySelector(".contrast-about"));
  assert.ok(h.button("Face / lentigo maligna · 5 pairs"));
  assert.ok(h.button("Acral (palm & sole) · 4 pairs"));
  assert.ok(h.button("Trunk & limb · 8 pairs"));
  assert.ok(h.button("Pink / amelanotic · 5 pairs"));
  assert.ok(h.button("All comparisons · 22 pairs"));
  h.click("Trunk & limb");
  const first = h.context.window.DOCUTIS_CONTRAST_LAB[0];
  assert.ok(!h.app.textContent.includes(first.sides[0].label.en));
  assert.equal(h.app.querySelectorAll(".contrast-suggested-marker").length, 0);
  assert.equal(h.app.querySelector(".contrast-detailed").open, false, "detailed mode is collapsed by default");
  assert.ok(h.app.textContent.includes("Which lesion would you biopsy?"));
  assert.equal(h.app.querySelectorAll(".contrast-biopsy-btn").length, 4);
  h.click("Both");
  assert.ok(h.app.textContent.includes(first.sides[0].label.en));
  assert.ok(h.app.textContent.includes(first.sides[0].observation.en));
  assert.equal(h.app.querySelectorAll(".contrast-suggested-marker").length, 2, "suggested regions outline the original images");
  assert.equal(h.app.querySelectorAll(".contrast-zoom").length, 0, "images are not redrawn or cropped into separate zoom boxes");
  assert.ok(h.app.textContent.includes("Choosing both is a reasonable safety-first option"));
  assert.equal(h.app.querySelector(".contrast-feedback").focused, true);
  h.click("Next comparison");
  assert.ok(h.app.textContent.includes("2 / 8"));
  assert.equal(h.store.size, 0);
});
test("optional detailed mode preserves selections across language switches and drives opt-in revisit list", () => {
  const h = harness(); const checkbox = h.app.querySelector("input"); checkbox.checked = true; checkbox.dispatch("change"); h.click("Trunk & limb");
  const detailed = h.app.querySelector(".contrast-detailed");
  detailed.open = true; detailed.dispatch("toggle");
  observe(h);
  assert.equal(h.app.querySelectorAll(".contrast-user-marker").length, 2);
  h.context.document.documentElement.lang = "tr"; h.language.dispatch("change");
  assert.equal(h.app.querySelector(".contrast-detailed").open, true);
  assert.equal(h.app.querySelectorAll("select").find(el => el["aria-label"] === "Bölge A").value, "5");
  h.context.document.documentElement.lang = "en"; h.language.dispatch("change");
  h.click("Lesion A");
  assert.equal(h.app.querySelectorAll(".contrast-user-marker").length, 2);
  assert.equal(h.app.querySelectorAll(".contrast-suggested-marker").length, 2);
  assert.ok(h.app.querySelectorAll("select").filter(el => el["aria-label"].startsWith("Finding")).every(el => el.disabled));
  h.choose("What will you revisit?", "weight");
  h.click("Next comparison");
  const stored = JSON.parse(h.store.get("docutis-contrast-lab-revisit-v1")); assert.deepEqual(stored.ids, ["contrast-01"]); assert.deepEqual(Object.keys(stored).sort(), ["ids", "version"]);
  const resumed = harness(JSON.stringify(stored)); resumed.click("Practise my revisit"); assert.ok(resumed.app.textContent.includes("1 / 1"));
});
test("pair order and side placement can reverse, and invalid or blocked storage does not break practice", () => {
  const h = harness('{"version":1,"ids":["unknown","contrast-01","contrast-01"]}', true, true);
  h.click("Practise my revisit");
  const asset = h.app.querySelector("img").src;
  assert.equal(asset, "assets/media/cases/case-54-dermoscopy.jpg");
  h.click("Can't decide from these images");
  assert.ok(h.app.textContent.includes("marked this pair as uncertain"));
  h.click("Next comparison");
  assert.ok(h.app.textContent.includes("Browser storage unavailable")); assert.ok(h.button("Repeat my revisit"));
  const corrupted = harness("bad-json"); assert.ok(corrupted.button("Trunk & limb"));
});
test("pink track compares existing licensed panels with distinct mimics and preserves supplied evidence", () => {
  const context = { window: {} }; load(context);
  const originals = new Map(context.window.DOCUTIS_PINK_CASES.map(item => [item.id, item]));
  const docutisCases = new Map(context.window.DOCUTIS_CASES.cases.map(item => [item.id, item]));
  const lessons = context.window.DOCUTIS_PINK_CONTRASTS;
  assert.equal(lessons.length, 5);
  assert.equal(new Set(lessons.flatMap(lesson => lesson.cases)).size, 10);
  for (const lesson of lessons) {
    assert.equal(lesson.set, "pink");
    assert.equal(lesson.reviewStatus, "clinician review required");
    assert.equal(lesson.clinicalReview, null);
    assert.ok(lesson.lesson.en && lesson.lesson.tr);
    assert.doesNotMatch(lesson.sides[0].label.en, /in situ/i);
    for (const side of lesson.sides) {
      const original = originals.get(side.id);
      if (original) {
        const asset = original.images.find(image => image.type === "dermoscopy");
        for (const key of ["src", "license", "licenseUrl"]) assert.equal(side.image[key], asset[key]);
        assert.equal(side.image.creator, asset.credit);
        assert.equal(side.source, original.source);
        assert.equal(side.evidence, original.evidence);
        assert.equal(side.limit, original.limit);
      } else {
        const dCase = docutisCases.get(side.id);
        assert.ok(dCase, side.id);
        const asset = dCase.images.find(image => image.type === "dermoscopy");
        assert.equal(side.image.src, asset.src);
        assert.equal(side.source, asset.sourceUrl);
      }
      const [x, y, w, h] = side.region; assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1 && y + h <= 1);
      assert.ok(fs.existsSync(path.join(root, side.image.src)));
    }
  }
});
test("pink track stays blind, reveals on one tap, and shows sources and limitations only on reveal", () => {
  const h = harness();
  h.click("Pink / amelanotic");
  const pair = h.context.window.DOCUTIS_PINK_CONTRASTS[0];
  assert.ok(h.app.textContent.includes("1 / 5"));
  assert.ok(!h.app.textContent.includes(pair.sides[0].label.en));
  assert.ok(!h.app.querySelectorAll("a").some(link => link.href === pair.sides[0].source));
  h.click("Both");
  assert.ok(h.app.textContent.includes(pair.sides[0].label.en));
  assert.ok(h.app.textContent.includes(pair.sides[1].limit.en));
  assert.ok(h.app.querySelectorAll("a").some(link => link.href === pair.sides[0].source));
  assert.equal(h.app.querySelectorAll(".contrast-suggested-marker").length, 2);
  h.context.document.documentElement.lang = "tr"; h.language.dispatch("change");
  assert.ok(h.app.textContent.includes(pair.sides[0].label.tr));
  assert.ok(h.app.textContent.includes(pair.sides[1].limit.tr));
  h.click("Sonraki karşılaştırma");
  for (let i = 0; i < 4; i++) h.click("Tanıları açmadan geç");
  h.click("Bu seriyi yeniden başlat"); assert.ok(h.app.textContent.includes("1 / 5"));
});

test("pink nodule takeaway matches its source pair and keeps the histopathology caveat in all three languages", () => {
  const context = { window: {} }; load(context);
  const pair = context.window.DOCUTIS_PINK_CONTRASTS.find(item => item.id === "contrast-pink-nodule");
  assert.deepEqual(Array.from(pair.sides, side => side.source), [
    "https://doi.org/10.3390/life14091200", "https://doi.org/10.3390/cancers18010153"
  ]);
  assert.equal(pair.reviewStatus, "clinician review required");
  assert.equal(pair.clinicalReview, null);
  const german = "german-case-locale.js";
  context.window.DOCUTIS_LOCALE = { refresh() {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, german), "utf8"), context, { filename: german });
  assert.match(pair.lesson.en, /amelanotic melanoma \(Figure 3\).*does not report Breslow thickness.*do not replace histopathology/);
  assert.match(pair.lesson.tr, /Amelanotik melanom.*Şekil 3.*Breslow kalınlığı belirtilmiyor.*histopatolojinin yerini tutmaz/);
  assert.match(context.window.DOCUTIS_GERMAN_CASE_LOCALE[pair.lesson.en], /amelanotisches Melanom.*Abb\. 3.*keine Breslow-Dicke.*keine Histopathologie/);
});
