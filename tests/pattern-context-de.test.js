"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
class Element {
  constructor(tag) { this.tagName = tag.toUpperCase(); this.children = []; this.events = {}; this.style = {}; this.textContent = ""; this.value = ""; }
  append(child) { this.children.push(child); child.parent = this; }
  replaceChildren() { this.children = []; this.textContent = ""; }
  remove() { this.parent.children = this.parent.children.filter(child => child !== this); }
  addEventListener(type, callback) { (this.events[type] ||= []).push(callback); }
  dispatch(type) { (this.events[type] || []).forEach(cb => cb({target: this})); }
  setAttribute(key, value) { this[key] = value; }
  focus() {}
  querySelectorAll(selector) {
    const found = [];
    const walk = parent => parent.children.forEach(child => {
      if (child.tagName === selector.toUpperCase() || child.className === selector.slice(1)) found.push(child);
      walk(child);
    });
    walk(this); return found;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
}
function harness() {
  const root = new Element("div"), control = new Element("select");
  const math = Object.create(Math); math.random = () => .999;
  const context = vm.createContext({Math: math, window: {DOCUTIS_LOCALE: {translate: en => en === "Case source" ? "Fallquelle" : en}}, document: {
    documentElement: {lang: "en"},
    createElement: tag => new Element(tag),
    getElementById: id => id === "patternContextApp" ? root : id === "docutisLanguage" ? control : null
  }});
  for (const file of ["image-quarantine.js", "case-data.js", "pattern-context-data.js", "pattern-context-app.js"]) vm.runInContext(read(file), context, {filename:file});
  const lang = value => { context.document.documentElement.lang = value; control.dispatch("change"); };
  const click = prefix => { const button = root.querySelectorAll("button").find(el => el.textContent.startsWith(prefix)); assert.ok(button, prefix); assert.ok(!button.disabled); button.dispatch("click"); };
  const choose = (index, value) => { const el = root.querySelectorAll("select")[index]; assert.ok(el); el.value = value; el.dispatch("change"); };
  return {root, w:context.window, lang, click, choose};
}
const expected = {
  "Supplementary Figure 1c": "Ergänzende Abb. 1c",
  "ISIC_0009967": "ISIC_0009967",
  "Figure 3D": "Abb. 3D",
  "Supplementary Figure 2a": "Ergänzende Abb. 2a",
  "Figure 2": "Abb. 2",
  "Figure 2D": "Abb. 2D",
  "Figure 1d": "Abb. 1d",
  "Figure 1f": "Abb. 1f",
  "Dermoscopy in the case report": "Dermatoskopie im Fallbericht",
  "Figure 5B": "Abb. 5B"
};
test("Pattern and Context German source figure links render after reveal and final comparison while preserving identifiers, href, EN/TR and quarantine", () => {
  const h = harness();
  const lessons = h.w.DOCUTIS_PATTERN_CONTEXT;
  const active = lessons.filter(l => l.cases.every(item => !h.w.DOCUTIS_QUARANTINE.isHidden(item.image.src)));
  assert.equal(lessons.flatMap(l => l.cases).length, Object.keys(expected).length);
  assert.equal(active.length, 3); assert.equal(active.flatMap(l => l.cases).length, 8);
  assert.equal(h.root.querySelectorAll("button").length, active.length);
  for (const lesson of active) {
    h.click(lesson.title[0]);
    for (const [index, item] of lesson.cases.entries()) {
      assert.ok(!h.root.querySelectorAll("a").some(a => a.href === item.image.sourceUrl));
      h.choose(0, "0"); h.choose(1, "4"); h.click("Reveal age");
      assert.ok(!h.root.querySelectorAll("a").some(a => a.href === item.image.sourceUrl));
      h.choose(0, "0"); h.click("Reveal the source diagnosis");
      for (const [lang, label] of [["de", "Fallquelle · " + expected[item.figure]], ["tr", "Vaka kaynağı · " + item.figure], ["de", "Fallquelle · " + expected[item.figure]], ["en", "Case source · " + item.figure]]) {
        h.lang(lang);
        assert.ok(h.root.querySelectorAll("a").some(a => a.href === item.image.sourceUrl && a.textContent === label), item.figure + " " + lang);
      }
      h.click(index + 1 < lesson.cases.length ? "Next case" : "Compare the cases");
    }
    h.lang("de");
    for (const item of lesson.cases) assert.ok(h.root.querySelectorAll("a").some(a => a.href === item.image.sourceUrl && a.textContent === "Fallquelle · " + expected[item.figure]));
    for (const [label, url] of lesson.references) assert.ok(h.root.querySelectorAll("a").some(a => a.href === url && a.textContent === label));
    h.lang("en"); h.click("Choose another lesson");
  }
  // The held lesson is not opened in this test; inspect its two mappings statically.
  for (const lesson of lessons.filter(l => !active.includes(l))) for (const item of lesson.cases) {
    assert.ok(read("pattern-context-app.js").includes(JSON.stringify(item.figure) + ": " + JSON.stringify(expected[item.figure])));
  }
});
