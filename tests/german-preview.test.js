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
  const node = {nodeType: 1, textContent: "Cases", hasAttribute(name) {return ["data-en", "data-tr"].includes(name);}, getAttribute(name) {return name === "data-en" ? "Cases" : "Vakalar";}};
  f.nodes.push(node);
  for (const [lang, text] of [["de", "Fälle"], ["tr", "Vakalar"], ["en", "Cases"], ["de", "Fälle"]]) {
    f.control.value = lang; f.handlers.change();
    assert.equal(node.textContent, text);
    assert.equal(f.context.localStorage.getItem(), lang);
  }
});
test("fifteen German thought drafts refer to existing English notes without changing review records", () => {
  const f = fixture("de");
  vm.runInContext(read("german-locale.js"), f.context);
  vm.runInContext(read("how-to-think-data.js"), f.context);
  const translated = Object.values(f.context.window.DOCUTIS_HOW_TO_THINK).filter(note => f.locale.translate(note.en));
  assert.equal(translated.length, 15);
  for (const note of translated) {
    assert.match(note.status, /clinician review required/);
    assert.ok(f.locale.translate(note.en).split(/\s+/).length >= 80);
  }
});
