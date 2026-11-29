"use strict";

// Runs insitu-app.js against a small fake DOM: opening the screen, loading data on demand,
// the four parts, a full quiz round with feedback, statistics, reset and language switching.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");

class Node {
  constructor(tag, doc) { this.tagName = tag.toUpperCase(); this.doc = doc; this.children = []; this.attrs = {}; this.listeners = {}; this.dataset = {}; this.className = ""; this._text = ""; this.hidden = false; }
  set textContent(value) { this._text = String(value); this.children = []; }
  get textContent() { return this._text + this.children.map(child => child.textContent).join(""); }
  appendChild(child) { this.children.push(child); child.parent = this; if (child.tagName === "SCRIPT" && child.src) this.doc.loadScript(child); return child; }
  replaceChildren() { this.children = []; this._text = ""; }
  setAttribute(key, value) { this.attrs[key] = String(value); if (key === "id") this.doc.ids[value] = this; }
  getAttribute(key) { return this.attrs[key] ?? null; }
  addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); }
  dispatch(type, extra) { const event = Object.assign({ type, target: this, preventDefault() {} }, extra); (this.listeners[type] || []).forEach(callback => callback(event)); }
  click() { this.dispatch("click"); }
  focus() { this.doc.activeElement = this; }
  scrollIntoView() {}
  get id() { return this.attrs.id; }
  set id(value) { this.setAttribute("id", value); }
  find(predicate, out = []) { if (predicate(this)) out.push(this); this.children.forEach(child => child.find(predicate, out)); return out; }
  byClass(name) { return this.find(node => node.className.split(" ").includes(name)); }
  byTag(tag) { return this.find(node => node.tagName === tag.toUpperCase()); }
  buttons(text) { return this.byTag("button").filter(node => node.textContent.includes(text)); }
  classList() { return { toggle() {} }; }
}

function build({ lang = "en", url = "https://example.org/Docutis/", failScripts = false, store = {} } = {}) {
  const doc = { ids: {}, loaded: [], documentElement: { lang }, readyState: "complete" };
  doc.body = new Node("body", doc);
  doc.head = new Node("head", doc);
  doc.createElement = tag => new Node(tag, doc);
  doc.getElementById = id => doc.ids[id] || null;
  doc.loadScript = script => {
    const name = script.src.split("?")[0];
    doc.loaded.push(script.src);
    setImmediate(() => {
      if (failScripts) { script.onerror && script.onerror(); return; }
      vm.runInContext(read(name), context);
      script.onload && script.onload();
    });
  };
  const rootNode = doc.createElement("div"); rootNode.id = "inSituApp";
  const language = doc.createElement("select"); language.id = "docutisLanguage";
  doc.querySelector = () => null;
  const observers = [];
  class MutationObserver { constructor(callback) { this.callback = callback; observers.push(this); } observe() {} }
  const history = { replaceState(state, title, value) { win.location.href = value; } };
  const win = { location: { href: url }, history, localStorage: {
    getItem: key => (key in store ? store[key] : null), setItem: (key, value) => { store[key] = value; }, removeItem: key => { delete store[key]; } },
    confirm: () => true };
  const context = vm.createContext({ window: win, document: doc, URL, MutationObserver, setImmediate, Intl, Date, Math, JSON, Map, Set, Promise, console });
  win.document = doc;
  vm.runInContext(read("insitu-app.js"), context);
  const flush = () => new Promise(resolve => setImmediate(() => setImmediate(() => setImmediate(resolve))));
  const show = async () => { doc.body.dataset.studioView = "inSituModule"; observers.forEach(o => o.callback()); for (let i = 0; i < 6; i += 1) await flush(); };
  const api = () => ({ doc, root: rootNode, win, store, language, show, flush, observers, context });
  return api();
}

test("nothing loads until the screen opens; then data loads once and the four parts appear", async () => {
  const page = build();
  await page.flush();
  assert.deepEqual(page.doc.loaded, []);
  assert.equal(page.root.children.length, 0);
  await page.show();
  assert.deepEqual(page.doc.loaded.map(s => s.split("?")[0]), ["insitu-data.js", "insitu-images.js", "insitu-engine.js"]);
  const tabs = page.root.byClass("insitu-tab");
  assert.equal(tabs.length, 4);
  assert.deepEqual(tabs.map(t => t.byTag("span")[1].textContent), ["Trunk and Extremity Clues", "Facial Lentigo Maligna Clues", "In Situ or Nevus?", "Bedside Decision Card"]);
  assert.equal(tabs[0].getAttribute("aria-selected"), "true");
  assert.match(page.root.textContent, /Educational use only\. Not a substitute for diagnosis\./);
  assert.match(page.root.textContent, /Educational draft pending physician review\./);
  assert.equal(page.root.byClass("insitu-card").length, 8);
  assert.ok(page.root.byClass("insitu-sources").length >= 8);
  await page.show();
  assert.equal(page.doc.loaded.length, 3, "a second visit does not reload scripts");
});

test("the Turkish interface shows the requested titles, disclaimer and facial clue cards", async () => {
  const page = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=face" });
  await page.show();
  const text = page.root.textContent;
  assert.match(text, /Eğitim amaçlı\. Tanı yerine geçmez\./);
  assert.match(text, /Yüz – Lentigo Maligna İpuçları/);
  assert.match(text, /Ters Yaklaşım: Benign Taklitçileri Dışla/);
  assert.equal(page.root.byClass("insitu-card").length, 6 + 3);
  assert.equal(page.root.byTag("button").find(b => b.getAttribute("aria-selected") === "true").byTag("span")[1].textContent, "Yüz – Lentigo Maligna İpuçları");
  page.language.dispatch("change");
  page.doc.documentElement.lang = "en";
  page.language.dispatch("change");
  assert.match(page.root.textContent, /Facial Lentigo Maligna Clues/);
});

test("the deep link picks the part and tab changes update the address", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=card" });
  await page.show();
  assert.match(page.root.textContent, /Bedside Decision Card/);
  assert.equal(page.root.byTag("input").length, 3 + 3 + 4 + 2 + 3);
  assert.match(page.root.textContent, /Biopsy Indication/);
  assert.match(page.root.textContent, /Short-Interval Digital Dermoscopic Follow-Up \(e\.g\., 3 Months\)/);
  page.root.byClass("insitu-tab")[2].click();
  assert.match(page.win.location.href, /[?&]insitu=quiz/);
  const tab = page.root.byClass("insitu-tab")[3];
  tab.dispatch("keydown", { key: "ArrowLeft" });
  assert.match(page.win.location.href, /insitu=quiz/);
  page.root.byClass("insitu-tab")[2].dispatch("keydown", { key: "End" });
  assert.match(page.win.location.href, /insitu=card/);
});

test("a quiz round gives feedback with the histopathology label, generic guidance and provenance, and saves progress", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  const answers = page.root.byClass("insitu-answer");
  assert.equal(answers.length, 2);
  const stage = page.root.byClass("insitu-stage")[0];
  const img = stage.byTag("img")[0];
  assert.doesNotMatch(img.getAttribute("alt"), /ISIC_/, "the id must not show before the answer");
  assert.match(page.root.textContent, /Context: /);
  const images = page.context.window.DOCUTIS_INSITU_IMAGES;
  const shown = images.find(i => img.getAttribute("src") === i.file);
  assert.ok(shown, "the image comes from the data file");
  answers[0].click(); // answer "in situ"
  const text = page.root.textContent;
  assert.match(text, /Histopathology diagnosis \(ISIC\): /);
  assert.ok(text.includes(shown.diagnosis.en));
  assert.ok(text.includes(shown.id));
  assert.ok(text.includes("Contributor: " + shown.attribution));
  assert.match(text, /Downscaled by Docutis, no other change\./);
  const guidance = page.context.window.DOCUTIS_INSITU.feedback[shown.cls][shown.siteGroup].lookFor.en;
  assert.ok(text.includes(guidance));
  assert.match(text, /Docutis has not annotated the structures in this particular image\./);
  assert.match(text, shown.cls === "in_situ" ? /Correct/ : /Not in situ: this lesion was benign/);
  assert.equal(page.doc.activeElement.id, "insitu-result");
  const saved = JSON.parse(page.store["docutis-insitu-v1"]);
  assert.equal(saved.log.length, 1);
  assert.equal(saved.log[0].id, shown.id);
  assert.equal(saved.items[shown.id].box, shown.cls === "in_situ" ? 2 : 1);
  const links = page.root.byTag("a").filter(a => a.getAttribute("href") === shown.sourceUrl || a.getAttribute("href") === shown.license.url);
  assert.equal(links.length, 2);
  assert.equal(page.root.buttons("Next Image").length, 1);
});

test("a missed in situ image comes back after four other cards and statistics show sensitivity and specificity", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  const imagesData = page.context.window.DOCUTIS_INSITU_IMAGES;
  const currentImage = () => imagesData.find(i => page.root.byClass("insitu-stage")[0].byTag("img")[0].getAttribute("src") === i.file);
  const answer = which => page.root.byClass("insitu-answer")[which === "in_situ" ? 0 : 1].click();
  const next = () => page.root.buttons("Next Image")[0].click();
  const first = currentImage();
  answer(first.cls === "in_situ" ? "benign" : "in_situ"); // wrong on purpose
  assert.match(page.root.textContent, first.cls === "in_situ" ? /Missed: this was a melanoma in situ/ : /Not in situ/);
  assert.match(page.root.textContent, /Back to box 1/);
  const order = [first.id];
  for (let i = 0; i < 4; i += 1) { next(); const image = currentImage(); order.push(image.id); answer(image.cls); }
  next();
  assert.equal(currentImage().id, first.id, "the missed image returns after four cards");
  assert.match(page.root.textContent, /Returning: you missed this one/);
  answer(first.cls);
  const statsButton = page.root.buttons("Statistics")[0];
  statsButton.click();
  const text = page.root.textContent;
  assert.match(text, /Sensitivity for in situ/);
  assert.match(text, /Specificity/);
  assert.match(text, /Answers counted: 5/);
  assert.match(text, /Images seen: 5 \/ 80/);
  assert.match(text, /Missed Cases to Review/);
  const thumbs = page.root.byClass("insitu-missed")[0].byTag("img");
  assert.equal(thumbs.length, 1);
  assert.equal(thumbs[0].getAttribute("loading"), "lazy");
  const stats = page.context.window.DOCUTIS_INSITU_ENGINE.stats(JSON.parse(page.store["docutis-insitu-v1"]));
  assert.equal(stats.answered, 5);
  assert.equal(stats.retries, 1);
});

test("progress persists across page loads and can be reset", async () => {
  const store = {};
  const first = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await first.show();
  first.root.byClass("insitu-answer")[0].click();
  assert.ok(store["docutis-insitu-v1"]);
  const second = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await second.show();
  assert.match(second.root.textContent, /New 79/);
  second.root.buttons("Statistics")[0].click();
  assert.match(second.root.textContent, /Answers counted: 1/);
  second.root.buttons("Reset Progress")[0].click();
  assert.equal(store["docutis-insitu-v1"], undefined);
  assert.match(second.root.textContent, /New 80/);
});

test("a declined reset keeps progress, and unavailable storage does not break the quiz", async () => {
  const store = {};
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await page.show();
  page.root.byClass("insitu-answer")[1].click();
  page.win.confirm = () => false;
  page.root.buttons("Statistics")[0].click();
  page.root.buttons("Reset Progress")[0].click();
  assert.ok(store["docutis-insitu-v1"]);
  const blocked = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  blocked.win.localStorage.setItem = () => { throw new Error("quota"); };
  await blocked.show();
  blocked.root.byClass("insitu-answer")[0].click();
  assert.match(blocked.root.textContent, /Progress could not be saved in this browser\./);
});

test("a failed script load shows a retry control", async () => {
  const page = build({ failScripts: true });
  await page.show();
  assert.match(page.root.textContent, /In Situ Hunter could not load\./);
  assert.equal(page.root.buttons("Retry").length, 1);
});
