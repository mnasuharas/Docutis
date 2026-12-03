"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm"), crypto = require("node:crypto");
const root = path.join(__dirname, "..");
class Element {
  constructor(tag) { this.tagName = tag.toUpperCase(); this.children = []; this.listeners = {}; this.dataset = {}; this._text = ""; this.value = ""; this.disabled = false; }
  set textContent(value) { this._text = String(value); this.children = []; }
  get textContent() { return this._text + this.children.map(child => child.textContent).join(" "); }
  appendChild(child) { this.children.push(child); return child; }
  replaceChildren() { this.children = []; this._text = ""; }
  setAttribute(key, value) { this[key] = value; }
  addEventListener(type, cb) { (this.listeners[type] ||= []).push(cb); }
  dispatch(type) { (this.listeners[type] || []).forEach(cb => cb({ target: this })); }
  focus() { this.focused = true; }
  all(tag) { return this.children.flatMap(child => [...(child.tagName === tag.toUpperCase() ? [child] : []), ...child.all(tag)]); }
}
function harness(lang = "en") {
  const app = new Element("section"), control = new Element("select");
  const context = { window: {}, document: { readyState: "complete", documentElement: { lang }, createElement: tag => new Element(tag), getElementById: id => id === "sourceStudyApp" ? app : id === "docutisLanguage" ? control : null } };
  for (const name of ["source-study-data.js", "source-study-app.js"]) vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context, { filename: name });
  const button = part => app.all("button").find(el => el.textContent.includes(part));
  const click = part => { const el = button(part); assert.ok(el, part); assert.equal(el.disabled, false); el.dispatch("click"); };
  const choose = (key, value) => { const el = app.all("select").find(el => el.dataset.answer === key); assert.ok(el, key); el.value = value; el.dispatch("change"); };
  return { app, context, control, click, choose, button };
}
test("twenty-five studies preserve honest review status and source-linked figures remain external", () => {
  const h = harness();
  const data = h.context.window.DOCUTIS_SOURCE_STUDIES;
  assert.equal(data.length, 25); assert.equal(new Set(data.map(item => item.id)).size, 25);
  assert.match(h.app.textContent, /25 supplemental published-case studies, alongside 105 cases/);
  for (const item of data) {
    assert.equal(item.reviewStatus, "clinician review required"); assert.equal(item.clinicalReview, null);
    for (const key of ["title", "context", "question", "figure", "accessNote", "observations", "diagnosis", "evidence", "lesson"]) assert.ok(item[key].en && item[key].tr, item.id + key);
    assert.ok(item.source.startsWith("https://")); assert.ok(item.doi);
    if (item.mode === "source_link") { assert.equal(item.images.length, 0); continue; }
    assert.equal(item.license, "CC BY 4.0"); assert.equal(item.patientIdentifiable, false);
    assert.match(item.modificationStatus, /^(unmodified|resized|cropped|cropped\/resized)$/);
    assert.match(item.verificationMethod, /not human verification/);
    assert.ok(item.creator && item.consentBasis);
    if (item.id === "study-20261202-05") assert.match(item.consentBasis, /No separate explicit written-consent/);
    else assert.match(item.consentBasis, /consent/i);
    const spoilers = ["melanoma", "melanom", "carcinoma", "karsinom", "merkel", "hematoma", "hematom", "hemangioma", "hemanjiyom", "keratosis", "keratoz", "paget", "fibroxanthoma", "fibroksantom"];
    for (const asset of item.images) {
      assert.match(asset.src, /^assets\/media\/cases\/batch-20261202\/\d{2}-(clinical|dermoscopy|histopathology)(?:-\d+)?\.jpg$/);
      const bytes = fs.readFileSync(path.join(root, asset.src));
      assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"), asset.sha256);
      assert.ok(asset.width <= 1600 && asset.height <= 1600, asset.src);
      assert.ok(asset.originalUrl.startsWith("https://"));
      assert.ok(asset.alt.en && asset.alt.tr && asset.attribution.en && asset.attribution.tr, asset.src);
      assert.match(asset.attribution.en, /doi:|doi\.org/);
      assert.doesNotMatch(asset.src, /melanoma|carcinoma|merkel|hematoma|paget|keratosis|hemangioma/i);
      if (asset.type === "histopathology") continue;
      const visible = [asset.alt.en, asset.alt.tr, asset.attribution.en, asset.attribution.tr, asset.src].join(" ").toLowerCase();
      for (const word of spoilers) assert.ok(!visible.includes(word), item.id + " " + asset.src + " " + word);
    }
  }
  assert.equal(data.filter(item => item.mode === "source_link").length, 19);
  assert.equal(data.filter(item => item.mode === "local_images").length, 6);
});
test("every study separates observations, alternatives and source diagnosis without simulated scores", () => {
  const h = harness(); const cases = h.context.window.DOCUTIS_SOURCE_STUDIES;
  for (let i = 0; i < cases.length; i++) {
    if (i === 0) h.click("Open study");
    assert.ok(!h.app.textContent.includes(cases[i].diagnosis.en));
    assert.ok(!h.app.textContent.includes(cases[i].evidence.en));
    assert.equal(h.button("Save observations").disabled, true);
    assert.equal(h.app.all("img").filter(img => img.src.includes("histopathology")).length, 0);
    if (cases[i].mode === "source_link") {
      assert.equal(h.app.all("img").length, 0);
      const link = h.app.all("a").find(link => link.href === cases[i].source);
      assert.ok(link); assert.match(link.textContent, /may reveal diagnosis/);
      assert.match(link.rel, /noopener/);
    } else {
      const clinical = cases[i].images.filter(asset => asset.type === "clinical");
      const derm = cases[i].images.filter(asset => asset.type === "dermoscopy");
      assert.equal(h.app.all("img").length, clinical.length);
      if (derm.length) {
        h.click("Show dermoscopy");
        assert.equal(h.app.all("img").length, clinical.length + derm.length);
      } else {
        assert.equal(h.button("Show dermoscopy"), undefined);
      }
      const broken = h.app.all("img")[0]; broken.dispatch("error");
      assert.equal(broken.hidden, true); assert.match(h.app.textContent, /Image unavailable/);
    }
    h.choose("color", "uncertain"); h.choose("structure", "uncertain"); h.click("Save observations");
    assert.equal(h.button("Reveal source").disabled, true);
    h.choose("leading", "nevus"); h.choose("alternative", "nevus"); assert.equal(h.button("Reveal source").disabled, true);
    h.choose("leading", "uncertain"); h.choose("alternative", "uncertain");
    h.click("Reveal source");
    assert.ok(h.app.textContent.includes(cases[i].diagnosis.en));
    assert.ok(h.app.textContent.includes(cases[i].evidence.en));
    if (i < cases.length - 1) h.click("Next study");
  }
  h.click("Back to studies"); assert.match(h.app.textContent, /Reviewed: 25 \/ 25/);
  assert.equal(h.app.all("img").length, 0);
  h.click("Study again"); assert.ok(!h.app.textContent.includes(cases[0].diagnosis.en));
});
test("Turkish switching preserves phase and selections without revealing an answer", () => {
  const h = harness(); h.click("Open study"); h.choose("color", "uneven"); h.choose("structure", "vessels");
  h.context.document.documentElement.lang = "tr"; h.control.dispatch("change");
  assert.match(h.app.textContent, /Büyüyen Pembe Nodül/); assert.doesNotMatch(h.app.textContent, /Growing|Choose|Cannot assess|Source images/);
  assert.equal(h.app.all("select")[0].value, "uneven");
  h.click("Gözlemleri Kaydet"); h.choose("leading", "bcc"); h.choose("alternative", "uncertain");
  h.control.dispatch("change"); assert.equal(h.app.all("select")[0].value, "bcc");
  assert.ok(!h.app.textContent.includes(h.context.window.DOCUTIS_SOURCE_STUDIES[0].diagnosis.tr));
  h.click("Kaynak Tanısını Aç"); assert.match(h.app.textContent, /İnvaziv Amelanotik Melanom/);
  h.click("Önceki Adım"); assert.equal(h.app.all("select")[0].value, "bcc");
});
test("studies are lazily loaded inside the existing case collection", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const template = html.match(/<template id="caseScripts">([\s\S]*?)<\/template>/)[1];
  assert.match(template, /source-study-data\.js\?v=20261202-6/); assert.match(template, /source-study-app\.js\?v=german-source-studies-20261203/);
  const section = html.slice(html.indexOf('<section id="caseModule"'), html.indexOf('<section id="inSituModule"'));
  assert.match(section, /id="sourceStudyApp" data-no-translate/);
});
