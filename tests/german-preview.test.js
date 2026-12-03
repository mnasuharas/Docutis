"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
function fixture(saved = "en") {
  const handlers = {}, scripts = [], nodes = [];
  const control = { value: saved, addEventListener(type, fn) { handlers[type] = fn; } };
  const context = {
    window: {},
    document: { title: "Docutis", documentElement: {}, body: {nodeType: 1, tagName: "BODY", childNodes: nodes, hasAttribute() { return false; }, getAttribute() { return null; }}, head: {appendChild(s) {scripts.push(s);}}, readyState: "loading", addEventListener(type, fn) {handlers[type] = fn;}, createElement() {return {};}, getElementById(id) { return id === "docutisLanguage" ? control : null; }, querySelectorAll() {return [];}, querySelector() {return null;} },
    localStorage: {getItem() {return saved;}, setItem(k,v) {saved=v;}}, MutationObserver: function () {this.observe = function () {}; }
  };
  vm.createContext(context);
  vm.runInContext(read("locale.js"), context);
  handlers.DOMContentLoaded();
  return {context, control, handlers, scripts, nodes, locale: context.window.DOCUTIS_LOCALE};
}
test("German loads on demand, persists, restores English and Turkish, and falls back to English", () => {
  const f = fixture("de");
  f.locale.refresh();
  assert.equal(f.context.document.documentElement.lang, "de");
  assert.equal(f.scripts.length, 1);
  vm.runInContext(read("german-locale.js"), f.context);
  assert.equal(f.locale.translate("Cases"), "Fälle");
  assert.equal(f.locale.translate("not translated"), "");
  f.locale.refresh();
  assert.equal(f.scripts.length, 1);
  const en = fixture("en"); en.locale.refresh(); assert.equal(en.scripts.length, 0);
  const tr = fixture("tr"); tr.locale.refresh(); assert.equal(tr.scripts.length, 0);
  assert.equal(tr.context.document.documentElement.lang, "tr");
  const node = {nodeType: 1, textContent: "Cases", hasAttribute(name) {return ["data-en", "data-tr"].includes(name);}, getAttribute(name) {return name === "data-en" ? "Cases" : name === "data-tr" ? "Vakalar" : null;}};
  f.nodes.push(node);
  for (const [lang, text] of [["de", "Fälle"], ["tr", "Vakalar"], ["en", "Cases"], ["de", "Fälle"]]) {
    f.control.value = lang; f.handlers.change();
    assert.equal(node.textContent, text);
    assert.equal(f.context.localStorage.getItem(), lang);
  }
});
test("all German thought drafts refer to existing English notes without changing review records", () => {
  const f = fixture("de");
  vm.runInContext(read("german-locale.js"), f.context);
  vm.runInContext(read("how-to-think-data.js"), f.context);
  const translated = Object.values(f.context.window.DOCUTIS_HOW_TO_THINK).filter(note => f.locale.translate(note.en));
  assert.equal(translated.length, Object.keys(f.context.window.DOCUTIS_HOW_TO_THINK).length);
  for (const note of translated) {
    assert.match(note.status, /clinician review required/);
    assert.ok(f.locale.translate(note.en).split(/\s+/).length >= 80);
    assert.ok(f.locale.translate(note.en).split(/\s+/).length <= 150);
  }
});

test("German covers the mobile finding-to-explanation controls", () => {
  const f = fixture("de");
  vm.runInContext(read("german-locale.js"), f.context);
  for (const label of ["Choose a finding", "Open explanation", "Mark region (optional)", "Source details", "How to think", "Next case", "Colour variation", "Uneven outline", "Scale or crust", "Vessel pattern", "Pigment structure", "Cannot assess", "Close image", "Zoom in", "Zoom out", "Reset zoom"]) {
    assert.ok(f.locale.translate(label), label);
  }
});
test("explicit bilingual nodes inside opt-out sections refresh after a late dictionary load", () => {
  const f = fixture("de");
  const attributes = {"data-en": "Cases", "data-tr": "Vakalar", "aria-label": "Open explanation", "data-en-aria-label": "Open explanation", "data-tr-aria-label": "Açıklamayı Aç"};
  const child = {nodeType: 1, textContent: "Cases", hasAttribute(name) {return Object.hasOwn(attributes, name);}, getAttribute(name) {return attributes[name] ?? null;}, setAttribute(name, value) {attributes[name] = value;}};
  f.context.document.querySelectorAll = selector => selector === "[data-en][data-tr]" ? [child] : [];
  f.locale.refresh();
  assert.equal(child.textContent, "Cases");
  vm.runInContext(read("german-locale.js"), f.context);
  assert.equal(child.textContent, "Fälle");
  assert.equal(attributes["aria-label"], "Erklärung öffnen");
  f.control.value = "tr"; f.handlers.change();
  assert.equal(child.textContent, "Vakalar");
  assert.equal(attributes["aria-label"], "Açıklamayı Aç");
  f.control.value = "en"; f.handlers.change();
  assert.equal(child.textContent, "Cases");
  assert.equal(attributes["aria-label"], "Open explanation");
});

test("German clinical quiz covers all questions, answers, and accessible image descriptions", () => {
  const f = fixture("de");
  for (const name of ["german-locale.js", "quiz-data.js", "media-data.js"]) vm.runInContext(read(name), f.context);
  const w = f.context.window;
  const translate = f.locale.translate;
  for (const question of w.DOCUTIS_QUIZ.questions) {
    for (const label of [question.prompt, ...question.options, question.explanation]) {
      assert.ok(translate(label) && translate(label) !== label, label);
    }
    const answer = question.options[question.correctIndex];
    assert.equal(translate("Not quite. The best answer is: " + answer + "."), "Nicht ganz. Die beste Antwort lautet: " + translate(answer) + ".");
    for (const id of question.mediaIds || (question.mediaId ? [question.mediaId] : [])) {
      const item = w.DOCUTIS_MEDIA.items.find(entry => entry.id === id);
      assert.ok(translate(item.alt));
      assert.equal(translate("Enlarge image: " + item.alt), "Bild vergrößern: " + translate(item.alt));
      assert.ok(translate(item.caption));
      assert.match(translate(item.attribution), /CC BY 4\.0/);
    }
  }
  assert.equal(translate("Question 1 of 8"), "Frage 1 von 8");
  assert.equal(translate("Correct."), "Richtig.");
  assert.equal(translate("7 of 8 correct"), "7 von 8 richtig");
  assert.equal(translate("Open Basal Cell Carcinoma reference"), "Eintrag öffnen: Basalzellkarzinom");
  assert.equal(translate("An original paper title (opens in a new tab)"), "An original paper title (öffnet sich in einem neuen Tab)");
});
