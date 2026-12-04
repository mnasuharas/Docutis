"use strict";

// Runs insitu-app.js against a small fake DOM: opening the screen, loading data on demand,
// the four parts, a full quiz round with decisions, confidence, per-image notes, compare and zoom, filters,
// statistics, reset and language switching.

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
  dispatch(type, extra) { const event = Object.assign({ type, target: this, currentTarget: this, preventDefault() {} }, extra); (this.listeners[type] || []).forEach(callback => callback(event)); }
  click() { this.dispatch("click"); }
  focus() { this.doc.activeElement = this; }
  scrollIntoView() {}
  get id() { return this.attrs.id; }
  set id(value) { this.setAttribute("id", value); }
  find(predicate, out = []) { if (predicate(this)) out.push(this); this.children.forEach(child => child.find(predicate, out)); return out; }
  byClass(name) { return this.find(node => node.className.split(" ").includes(name)); }
  byTag(tag) { return this.find(node => node.tagName === tag.toUpperCase()); }
  buttons(text) { return this.byTag("button").filter(node => node.textContent.includes(text)); }
  get classList() {
    const node = this;
    const names = () => node.className.split(" ").filter(Boolean);
    const write = list => { node.className = list.join(" "); };
    return {
      add: name => { if (!names().includes(name)) write(names().concat(name)); },
      remove: name => write(names().filter(n => n !== name)),
      toggle: (name, force) => { const has = names().includes(name); const on = force === undefined ? !has : force; write(on ? (has ? names() : names().concat(name)) : names().filter(n => n !== name)); return on; }
    };
  }
  get style() { return this._style || (this._style = {}); }
  getBoundingClientRect() { return { left: 0, top: 0, width: 400, height: 600 }; }
  setPointerCapture() {}
  get isConnected() { let node = this; while (node.parent) node = node.parent; return node.tagName === "BODY" || node.tagName === "DIV" && node.id === "inSituApp"; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); this.parent = null; }
  removeAttribute(key) { delete this.attrs[key]; }
}

function build({ lang = "en", url = "https://example.org/Docutis/", failScripts = false, store = {}, extras = {} } = {}) {
  const doc = { ids: {}, loaded: [], documentElement: { lang }, readyState: "complete", handlers: {} };
  doc.addEventListener = (type, callback) => { (doc.handlers[type] ||= []).push(callback); };
  doc.removeEventListener = (type, callback) => { doc.handlers[type] = (doc.handlers[type] || []).filter(item => item !== callback); };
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
  const windowListeners = {};
  const win = { location: { href: url }, history, addEventListener(type, fn) { (windowListeners[type] ||= []).push(fn); }, removeEventListener(type, fn) { windowListeners[type] = (windowListeners[type] || []).filter(item => item !== fn); }, dispatchEvent(event) { (windowListeners[event.type] || []).forEach(fn => fn(event)); }, localStorage: {
    getItem: key => (key in store ? store[key] : null), setItem: (key, value) => { store[key] = value; }, removeItem: key => { delete store[key]; } },
    confirm: () => true };
  const context = vm.createContext(Object.assign({ window: win, document: doc, URL, MutationObserver, Event, setImmediate, setTimeout, setInterval: (fn, ms) => { const handle = setInterval(fn, ms); handle.unref(); return handle; }, clearInterval, Intl, Date, Math, JSON, Map, Set, Promise, console, Blob, Number, Array, Object, String, Image: class { set src(value) { this._src = value; } } }, extras));
  win.document = doc;
  vm.runInContext(read("insitu-app.js"), context);
  const flush = () => new Promise(resolve => setImmediate(() => setImmediate(() => setImmediate(resolve))));
  const show = async () => { doc.body.dataset.studioView = "inSituModule"; observers.forEach(o => o.callback()); for (let i = 0; i < 6; i += 1) await flush(); };
  const api = () => ({ doc, root: rootNode, win, store, language, show, flush, observers, context });
  return api();
}

const ALL = require("../insitu-images.js").length;
const SCRIPTS_BASE = ["insitu-data.js"];
const SCRIPTS_QUIZ = ["insitu-images.js", "insitu-notes.js", "insitu-engine.js", "insitu-study.js"];
const names = page => page.doc.loaded.map(s => s.split("?")[0]);

// Seeds the stored progress so that only `target` is still unseen: it is the next card.
function seedAllBut(page, target) {
  const images = page.context.window.DOCUTIS_INSITU_IMAGES;
  const items = {};
  for (const image of images) if (!target || image.id !== target.id) items[image.id] = { box: 3, due: Date.now() + 1e10, seen: 1, correct: 1, missed: 0, lastCorrect: true, lastAt: 1 };
  page.store["docutis-insitu-v1"] = JSON.stringify({ version: 2, items, log: [] });
}
async function quizWith(target, options) {
  // Load the data once to find the image, then reopen with progress that leaves only that image unseen.
  const probe = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await probe.show();
  const image = probe.context.window.DOCUTIS_INSITU_IMAGES.find(target);
  const store = {};
  seedAllBut(probe, image); Object.assign(store, probe.store);
  const page = build(Object.assign({ url: "https://example.org/Docutis/?insitu=quiz", store }, options));
  await page.show();
  return { page, image };
}
const currentImage = page => page.context.window.DOCUTIS_INSITU_IMAGES.find(i => page.root.byClass("insitu-stage")[0].byTag("img")[0].getAttribute("src") === i.file);
function assessment(page) {
  const tr = page.doc.documentElement.lang === "tr";
  if (page.root.byClass("insitu-observations").length) {
    const input = page.root.byClass("insitu-observations")[0].byTag("input")[0]; input.checked = true; input.dispatch("change");
    page.root.buttons(tr ? "Paterne Geç" : "Continue to Pattern")[0].click();
  }
  if (page.root.buttons(tr ? "Değerlendirmeye Geç" : "Continue to Assessment").length) {
    for (const [id, value] of [["pattern", "reticular"], ["symmetry", "asymmetric"], ["clue", "network_regular"]]) {
      const input = page.doc.getElementById("insitu-" + id); input.value = value; input.dispatch("change");
    }
    page.root.buttons(tr ? "Değerlendirmeye Geç" : "Continue to Assessment")[0].click();
  }
}
function decide(page, decision, classification) {
  assessment(page);
  page.root.byClass("insitu-classification").find(b => b.dataset.classification === (classification || (decision === "biopsy" ? "in_situ" : "benign"))).click();
  page.root.byClass("insitu-answer").find(b => b.dataset.decision === decision).click();
  page.doc.getElementById("insitu-submit").click();
}
const next = page => page.root.buttons("Next Image")[0].click();

test("nothing loads until the screen opens; the quiz data waits until the quiz tab opens", async () => {
  const page = build();
  await page.flush();
  assert.deepEqual(page.doc.loaded, []);
  assert.equal(page.root.children.length, 0);
  await page.show();
  assert.deepEqual(names(page), SCRIPTS_BASE, "the image list, notes and engine stay out of the first screen");
  const tabs = page.root.byClass("insitu-tab");
  assert.equal(tabs.length, 4);
  assert.deepEqual(tabs.map(t => t.byTag("span")[1].textContent), ["Trunk and Extremity Clues", "Facial Lentigo Maligna Clues", "Melanoma in Situ and Its Mimics", "Bedside Decision Card"]);
  assert.equal(tabs[0].getAttribute("aria-selected"), "true");
  assert.match(page.root.textContent, /Educational use only\. Not a substitute for diagnosis\./);
  assert.match(page.root.textContent, /Educational draft pending physician review\./);
  assert.equal(page.root.byClass("insitu-card").length, 8);
  assert.ok(page.root.byClass("insitu-sources").length >= 8);
  page.root.byClass("insitu-tab")[1].click();
  await page.flush();
  assert.deepEqual(names(page), SCRIPTS_BASE);
  page.root.byClass("insitu-tab")[2].click();
  assert.match(page.root.textContent, /Loading the quiz/);
  for (let i = 0; i < 6; i += 1) await page.flush();
  assert.deepEqual(names(page), SCRIPTS_BASE.concat(SCRIPTS_QUIZ));
  assert.equal(page.root.byClass("insitu-answer").length, 0, "diagnosis and management wait until after observation");
  await page.show();
  assert.equal(page.doc.loaded.length, 1 + SCRIPTS_QUIZ.length, "a second visit does not reload scripts");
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
  assert.deepEqual(names(page), SCRIPTS_BASE);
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

test("the question offers a confidence rating and three decisions, and hides the image id", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  assert.deepEqual(names(page), SCRIPTS_BASE.concat(SCRIPTS_QUIZ));
  assessment(page);
  assert.match(page.root.textContent, /What Would You Do with This Lesion\?/);
  const answers = page.root.byClass("insitu-answer");
  assert.deepEqual(answers.map(b => b.textContent), ["Biopsy", "Short-Interval Follow-Up (e.g., 3 Months)", "Routine Check"]);
  assert.deepEqual(page.root.byClass("insitu-toggle").map(b => b.textContent), ["Sure", "Not Sure"]);
  assert.match(page.root.textContent, /How Sure Are You\?/);
  assert.match(page.root.textContent, /Only the diagnosis group is scored/);
  const img = page.root.byClass("insitu-stage")[0].byTag("img")[0];
  assert.doesNotMatch(img.getAttribute("alt"), /ISIC_/, "the id must not show before the answer");
  assert.doesNotMatch(page.root.textContent, /ISIC_\d{7}/);
  assert.doesNotMatch(page.root.textContent, /Difficulty/, "the difficulty is not shown before the answer");
  assert.equal(page.root.byClass("insitu-zoom-open").length, 1);
  const toggles = page.root.byClass("insitu-toggle");
  toggles[1].click();
  assert.equal(toggles[1].getAttribute("aria-pressed"), "true");
  assert.equal(toggles[0].getAttribute("aria-pressed"), "false");
  toggles[1].click();
  assert.equal(toggles[1].getAttribute("aria-pressed"), "false", "the rating is optional and can be cleared");
});

test("feedback shows the histopathology label, cost, difficulty, a draft description, class guidance and provenance, and saves the decision", async () => {
  const { page, image } = await quizWith(i => i.cls === "in_situ" && i.siteGroup === "head_neck" && page0Notes(i) === "detailed");
  assert.equal(currentImage(page).id, image.id);
  assessment(page);
  page.root.byClass("insitu-toggle")[0].click(); // sure
  decide(page, "followup");
  const text = page.root.textContent;
  assert.match(text, /Missed: this was a melanoma in situ/);
  assert.match(text, /Your decision: Short-Interval Follow-Up \(e\.g\., 3 Months\) · sure/);
  assert.match(text, /follow-up or routine review could delay its diagnosis/);

  assert.ok(page.root.byClass("insitu-sources").some(row => row.textContent.includes("Altamura")));
  assert.match(text, /Histopathology diagnosis \(ISIC\): /);
  assert.ok(text.includes(image.diagnosis.en));
  assert.ok(text.includes(image.id));
  assert.match(text, /Difficulty: (Easy|Medium|Hard)/);
  assert.match(text, /What Can Be Seen in This Image\?/);
  assert.match(text, /Educational draft pending physician review\./);
  assert.match(text, /Overall pattern: /);
  assert.equal(page.root.byClass("insitu-badge-general").length, 0);
  const note = page.context.window.DOCUTIS_INSITU_NOTES.notes[image.id];
  const vocabulary = page.context.window.DOCUTIS_INSITU_NOTES.vocabulary;
  for (const key of note.structures) assert.ok(text.includes(vocabulary.structures[key].en), key);
  assert.ok(text.includes("Contributor: " + image.attribution));
  assert.match(text, /Downscaled by Docutis, no other change\./);
  const guidance = page.context.window.DOCUTIS_INSITU.feedback[image.cls][image.siteGroup].lookFor.en;
  assert.ok(text.includes(guidance));
  assert.match(text, /The description of this image is a separate educational draft\./);
  assert.equal(page.doc.activeElement.id, "insitu-result");
  const saved = JSON.parse(page.store["docutis-insitu-v1"]);
  const entry = saved.log[0];
  assert.deepEqual([entry.id, entry.decision, entry.confidence, entry.answer, entry.ok], [image.id, "followup", "sure", "benign", false]);
  assert.equal(saved.items[image.id].box, 1);
  assert.equal(page.root.byTag("a").filter(a => a.getAttribute("href") === image.sourceUrl || a.getAttribute("href") === image.license.url).length, 2);
  assert.equal(page.root.buttons("Next Image").length, 1);
});
function page0Notes(image) { return require("../insitu-notes.js").notes[image.id].level; }

test("a benign image answered with a routine check is correct and the cost line says so", async () => {
  const { page, image } = await quizWith(i => i.cls === "benign" && page0Notes(i) === "detailed");
  decide(page, "routine");
  assert.match(page.root.textContent, /Correct/);
  assert.match(page.root.textContent, /Histology alone does not establish/);
  assert.doesNotMatch(page.root.textContent, /Your decision: .* · (sure|not sure)/, "no confidence was given");
  const wrong = await quizWith(i => i.cls === "benign");
  decide(wrong.page, "biopsy");
  assert.match(wrong.page.root.textContent, /Not melanoma in situ: another diagnosis/);
  assert.match(wrong.page.root.textContent, /Biopsy may still be appropriate/);
  const right = await quizWith(i => i.cls === "in_situ");
  decide(right.page, "biopsy");
  assert.match(right.page.root.textContent, /You selected biopsy for a source-confirmed melanoma in situ/);
});

test("an image without a confident description shows the General Hint badge and the class-level guidance", async () => {
  const { page, image } = await quizWith(i => page0Notes(i) === "general");
  decide(page, image.cls === "in_situ" ? "biopsy" : "routine");
  const text = page.root.textContent;
  assert.equal(page.root.byClass("insitu-badge-general").length, 1);
  assert.match(text, /General Hint/);
  assert.match(text, /No structure-level description could be written for this image/);
  assert.doesNotMatch(text, /Overall pattern: /);
  assert.ok(text.includes(page.context.window.DOCUTIS_INSITU.feedback[image.cls][image.siteGroup].lookFor.en));
  assert.match(text, /Docutis has not annotated the structures in this particular image\./);
});

test("compare shows a similar case of the other class with its licence, and the zoom viewer opens, scales and closes", async () => {
  const { page, image } = await quizWith(i => i.cls === "in_situ" && i.compare.length >= 1);
  decide(page, "biopsy");
  assert.equal(page.root.byClass("insitu-compare").length, 0);
  page.root.buttons("Compare with a Similar Case")[0].click();
  const panel = page.root.byClass("insitu-compare")[0];
  assert.ok(panel, "the comparison opens");
  assert.match(panel.textContent, /Side by Side/);
  const partner = page.context.window.DOCUTIS_INSITU_IMAGES.find(i => i.id === image.compare[0]);
  assert.notEqual(partner.cls, image.cls);
  assert.ok(panel.textContent.includes(partner.diagnosis.en) && panel.textContent.includes(partner.id) && panel.textContent.includes(partner.attribution));
  assert.equal(panel.byTag("img").length, 2);
  assert.ok(panel.byTag("img").every(i => i.getAttribute("loading") === "lazy"));
  assert.equal(page.doc.activeElement.id, "insitu-compare-toggle");
  page.root.buttons("Hide the Comparison")[0].click();
  assert.equal(page.root.byClass("insitu-compare").length, 0);

  // Zoom
  const opener = page.root.byClass("insitu-zoom-open")[0];
  opener.click();
  const dialog = page.doc.body.byClass("insitu-zoom")[0];
  assert.ok(dialog);
  assert.equal(dialog.getAttribute("role"), "dialog");
  assert.equal(dialog.getAttribute("aria-modal"), "true");
  const level = dialog.byTag("output")[0];
  assert.equal(level.textContent, "×1");
  const plus = dialog.byClass("insitu-zoom-step")[1];
  plus.click(); plus.click();
  assert.equal(level.textContent, "×2.3");
  dialog.buttons("Reset view")[0].click();
  assert.equal(level.textContent, "×1");
  assert.match(dialog.textContent, /The picture itself is never altered\./);
  assert.match(dialog.textContent, /Load the full-resolution original from ISIC/);
  assert.equal(dialog.byTag("img")[0].getAttribute("src"), image.file, "the shipped copy is shown, not a processed one");
  assert.equal(page.doc.activeElement.textContent, "Close");
  page.doc.handlers.keydown.forEach(callback => callback({ key: "Escape", preventDefault() {}, stopPropagation() {} }));
  assert.equal(page.doc.body.byClass("insitu-zoom").length, 0);
  assert.ok(page.doc.activeElement === opener, "focus returns to the button that opened the viewer");
});

test("the practice settings narrow the pool by body region and mode, and say when nothing matches", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  const images = page.context.window.DOCUTIS_INSITU_IMAGES;
  assert.match(page.root.textContent, /Practice Settings/);
  assert.match(page.root.textContent, new RegExp("Images in this selection: " + ALL + " / " + ALL));
  const set = (id, value) => { const select = page.doc.getElementById(id); select.value = value; select.dispatch("change"); };
  set("insitu-mode", "hard");
  for (let i = 0; i < 8; i += 1) { assert.equal(currentImage(page).difficulty, 3); decide(page, "biopsy"); next(page); }
  set("insitu-region", "head_neck");
  const expected = images.filter(i => i.difficulty === 3 && i.siteGroup === "head_neck").length;
  assert.match(page.root.textContent, new RegExp("Images in this selection: " + expected + " / " + ALL));
  assert.match(page.root.textContent, /Practice Settings · Face, head and neck · Hard only/);
  for (let i = 0; i < 6; i += 1) { const shown = currentImage(page); assert.equal(shown.difficulty, 3); assert.equal(shown.siteGroup, "head_neck"); decide(page, "biopsy"); next(page); }
  set("insitu-region", "all"); set("insitu-mode", "easy");
  assert.equal(currentImage(page).difficulty, 1);
  set("insitu-mode", "missed");
  const missedNow = images.filter(i => page0Missed(page, i));
  if (!missedNow.length) assert.match(page.root.textContent, /You have not missed an image in this selection yet/);
  else assert.ok(missedNow.some(i => i.id === currentImage(page).id));
  assert.equal(page.doc.activeElement.id, "insitu-mode", "focus stays on the control that changed");
});
function page0Missed(page, image) {
  const state = JSON.parse(page.store["docutis-insitu-v1"]);
  return state.items[image.id] && state.items[image.id].missed > 0;
}

test("sure-or-not-sure answers and every miss show up in the statistics, with the weak groups and the cost", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  const first = currentImage(page);
  assessment(page);
  page.root.byClass("insitu-toggle")[0].click();
  decide(page, first.cls === "in_situ" ? "followup" : "biopsy"); // wrong on purpose, and sure
  assert.match(page.root.textContent, /Back to box 1/);
  const order = [first.id];
  for (let i = 0; i < 4; i += 1) { next(page); const image = currentImage(page); order.push(image.id); decide(page, image.cls === "in_situ" ? "biopsy" : "routine"); }
  next(page);
  assert.equal(currentImage(page).id, first.id, "the missed image returns after four cards");
  assert.match(page.root.textContent, /Returning: you missed this one/);
  decide(page, first.cls === "in_situ" ? "biopsy" : "routine");
  page.root.buttons("Statistics")[0].click();
  const text = page.root.textContent;
  assert.match(text, /Sensitivity for in situ/);
  assert.match(text, /Specificity/);
  assert.match(text, /Answers counted: 5/);
  assert.match(text, new RegExp("Images seen: 5 / " + ALL));
  assert.match(text, /How Well Does Your Confidence Match\?/);
  assert.match(text, /Wrong while sure: 1/);
  assert.match(text, /Answers without a confidence rating: 4/);
  assert.match(text, /Rate your confidence on more answers/);
  assert.match(text, /Your Decisions/);
  assert.match(text, /Management Choices in This Quiz/);
  assert.match(text, first.cls === "in_situ" ? /potential delay\): 1/ : /descriptive count\): 1/);
  assert.match(text, /Accuracy by Diagnosis/);
  assert.match(text, /Groups with fewer than 3 answers are hidden/);
  assert.ok(/Not enough answers yet|Rate \(95% CI\)/.test(text));
  assert.match(text, /Missed Cases to Review/);
  const thumbs = page.root.byClass("insitu-missed")[0].byTag("img");
  assert.equal(thumbs.length, 1);
  assert.equal(thumbs[0].getAttribute("loading"), "lazy");
  const stats = page.context.window.DOCUTIS_INSITU_ENGINE.stats(JSON.parse(page.store["docutis-insitu-v1"]));
  assert.equal(stats.answered, 5);
  assert.equal(stats.retries, 1);
  assert.equal(stats.calibration.sure.n, 1);
});

test("with enough answers the breakdown tables list groups weakest first", async () => {
  const store = {};
  const probe = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await probe.show();
  const images = probe.context.window.DOCUTIS_INSITU_IMAGES;
  const engine = probe.context.window.DOCUTIS_INSITU_ENGINE;
  let state = engine.emptyState();
  const atypical = images.filter(i => i.subtype === "atypical_nevus").slice(0, 4);
  atypical.forEach((image, index) => { state = engine.record(state, image, index < 1 ? "benign" : "in_situ", 1000 + index, { assessment: "classification", decision: index < 1 ? "routine" : "biopsy", confidence: index % 2 ? "sure" : "unsure" }); });
  images.filter(i => i.subtype === "nevus").slice(0, 3).forEach((image, index) => { state = engine.record(state, image, "benign", 2000 + index, { assessment: "classification", decision: "routine", confidence: "sure" }); });
  store["docutis-insitu-v1"] = JSON.stringify(state);
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await page.show();
  page.root.buttons("Statistics")[0].click();
  const rows = page.root.byTag("table").map(t => t.byTag("tr").map(tr => tr.textContent));
  const diagnosis = rows.find(table => table.some(row => row.includes("Atypical")));
  assert.ok(diagnosis, "a diagnosis table exists");
  assert.ok(diagnosis.findIndex(row => /Atypical/.test(row)) < diagnosis.findIndex(row => /Other nevi/.test(row)), "the weaker group is listed first");
  assert.match(page.root.textContent, /Accuracy by Difficulty/);
  assert.match(page.root.textContent, /Accuracy by Body Region/);
});

test("the Turkish quiz uses the requested labels and no German", async () => {
  const page = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  assessment(page);
  const text = page.root.textContent;
  assert.match(text, /Bu Lezyon için Ne Yapardın\?/);
  assert.deepEqual(page.root.byClass("insitu-answer").map(b => b.textContent), ["Biyopsi", "Kısa Aralıklı Takip (ör. 3 Ay)", "Rutin Kontrol"]);
  assert.deepEqual(page.root.byClass("insitu-toggle").map(b => b.textContent), ["Emin", "Emin Değilim"]);
  assert.match(text, /Çalışma Ayarları/);
  assert.match(text, /Eğitim amaçlı\. Tanı yerine geçmez\./);
  const options = page.doc.getElementById("insitu-mode").children.map(o => o.textContent);
  assert.ok(options.includes("Sadece zorlar") && options.includes("Kaçırdıklarım"));
  assert.ok(page.doc.getElementById("insitu-region").children.map(o => o.textContent).includes("Yüz, baş ve boyun"));
  decide(page, "biopsy");
  assert.match(page.root.textContent, /Bu Görüntüde Neler Görülüyor\?/);
  assert.match(page.root.textContent, /Hekim incelemesi bekleyen eğitim taslağı\./);
});

test("progress persists across page loads and can be reset", async () => {
  const store = {};
  const first = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await first.show();
  decide(first, "biopsy");
  assert.ok(store["docutis-insitu-v1"]);
  const second = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await second.show();
  assert.match(second.root.textContent, new RegExp("New " + (ALL - 1)));
  second.root.buttons("Statistics")[0].click();
  assert.match(second.root.textContent, /Answers counted: 1/);
  second.root.buttons("Reset Progress")[0].click();
  assert.equal(store["docutis-insitu-v1"], undefined);
  assert.match(second.root.textContent, new RegExp("New " + ALL));
});

test("progress saved by version 1 of the quiz still loads", async () => {
  const probe = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await probe.show();
  const image = probe.context.window.DOCUTIS_INSITU_IMAGES[0];
  const store = { "docutis-insitu-v1": JSON.stringify({ version: 1, items: { [image.id]: { box: 2, due: 1, seen: 1, correct: 1, missed: 0, lastCorrect: true, lastAt: 1 } },
    log: [{ id: image.id, cls: image.cls, answer: image.cls, ok: true, at: 1, retry: false }] }) };
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await page.show();
  page.root.buttons("Statistics")[0].click();
  assert.match(page.root.textContent, /Answers counted: 0/);
});

test("a declined reset keeps progress, and unavailable storage does not break the quiz", async () => {
  const store = {};
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz", store });
  await page.show();
  decide(page, "routine");
  page.win.confirm = () => false;
  page.root.buttons("Statistics")[0].click();
  page.root.buttons("Reset Progress")[0].click();
  assert.ok(store["docutis-insitu-v1"]);
  const blocked = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  blocked.win.localStorage.setItem = () => { throw new Error("quota"); };
  await blocked.show();
  decide(blocked, "biopsy");
  assert.match(blocked.root.textContent, /Progress could not be saved in this browser\./);
});

test("a failed script load shows a retry control, for the text and for the quiz data", async () => {
  const page = build({ failScripts: true });
  await page.show();
  assert.match(page.root.textContent, /In Situ Hunter could not load\./);
  assert.equal(page.root.buttons("Retry").length, 1);
  const quiz = build({ url: "https://example.org/Docutis/?insitu=clues" });
  await quiz.show();
  quiz.doc.loadScript = script => { quiz.doc.loaded.push(script.src); setImmediate(() => script.onerror && script.onerror()); };
  quiz.root.byClass("insitu-tab")[2].click();
  for (let i = 0; i < 6; i += 1) await quiz.flush();
  assert.match(quiz.root.textContent, /The quiz could not load\./);
  assert.equal(quiz.root.buttons("Retry").length, 1);
});


test("structures and pattern precede diagnosis, and benign histology does not penalize choosing biopsy", async () => {
  const { page, image } = await quizWith(i => i.cls === "benign");
  assert.equal(page.root.byClass("insitu-classification").length, 0);
  assert.equal(page.root.byClass("insitu-answer").length, 0);
  assert.equal(page.root.buttons("Continue to Pattern")[0].disabled, true);
  assessment(page);
  assert.equal(page.doc.getElementById("insitu-submit").disabled, true);
  decide(page, "biopsy", "benign");
  const saved = JSON.parse(page.store["docutis-insitu-v1"]);
  assert.equal(saved.log[0].ok, true);
  assert.equal(saved.log[0].decision, "biopsy");
  assert.equal(saved.log[0].answer, "benign");
  assert.equal(saved.log[0].assessment, "classification");
  assert.ok(saved.log[0].observation.structures.includes("network_regular"));
  assert.match(page.root.textContent, /Correct/);
  assert.match(page.root.textContent, /Biopsy may still be appropriate/);
  assert.doesNotMatch(page.root.textContent, /an unnecessary biopsy/);
  page.root.buttons("Compare with a Similar Case")[0].click();
  assert.match(page.root.textContent, /Shared Draft Findings|lacks a detailed description/);
  assert.match(page.root.textContent, /not validated diagnostic discriminators/);
});

test("correct classification with a different management choice survives reload", async () => {
  const { page } = await quizWith(i => i.cls === "in_situ");
  decide(page, "followup", "in_situ");
  assert.match(page.root.textContent, /Correct/);
  assert.match(page.root.textContent, /could delay its diagnosis/);
  const saved = JSON.parse(page.store["docutis-insitu-v1"]);
  const engine = page.context.window.DOCUTIS_INSITU_ENGINE;
  const images = page.context.window.DOCUTIS_INSITU_IMAGES;
  const reloaded = engine.sanitize(saved, images);
  assert.equal(reloaded.log[0].answer, "in_situ");
  assert.equal(reloaded.log[0].decision, "followup");
  assert.equal(engine.stats(engine.classificationState(reloaded)).tp, 1);
});

test("localisation hides diagnosis, requires structure and position, reveals drafts without scoring", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz", lang: "tr" });
  await page.show();
  page.root.buttons("İpucunu Görüntüde Bul")[0].click();
  assert.match(page.root.textContent, /Vaka 1 \/ 196/);
  assert.equal(page.root.byClass("insitu-notes").length, 0);
  assert.equal(page.root.buttons("Vaka Notlarını Aç")[0].disabled, true);
  const clue = page.doc.getElementById("insitu-pin-clue"); clue.value = "grey"; clue.dispatch("change");
  assert.equal(page.doc.activeElement.id, "insitu-pin-clue", "focus stays on the structure select after the screen redraws");
  assert.equal(page.root.buttons("Vaka Notlarını Aç")[0].disabled, true);
  page.root.buttons("Merkez")[0].click();
  const marker = page.root.byClass("insitu-pin-marker")[0];
  assert.equal(marker.style.left, "50%"); assert.equal(marker.style.top, "50%");
  assert.equal(page.root.buttons("Vaka Notlarını Aç")[0].disabled, false);
  const before = JSON.stringify(page.store);
  page.root.buttons("Vaka Notlarını Aç")[0].click();
  assert.equal(page.root.byClass("insitu-notes").length, 1);
  assert.match(page.root.textContent, /uzman referansı değildir/);
  const after = Object.assign({}, page.store); const studyAfter = JSON.parse(after["docutis-study-v1"]); delete after["docutis-study-v1"];
  assert.equal(JSON.stringify(after), before, "no answer, location or score is saved");
  assert.equal(studyAfter.days.length, 1, "only the study day (for the streak) is recorded");
  assert.deepEqual(studyAfter, { version: 1, prefs: { adaptive: true, dailySize: 12, examSize: 20 }, days: studyAfter.days, daily: null, exams: [], activeExam: null }, "nothing else is recorded");
  assert.equal(page.doc.getElementById("insitu-pin-clue").disabled, true);
  page.root.buttons("Sonraki Görüntü")[0].click();
  assert.match(page.root.textContent, /Vaka 2 \/ 196/);
  assert.equal(page.root.byClass("insitu-pin-marker")[0].hidden, true);
  assert.equal(page.doc.getElementById("insitu-pin-clue").value, "");
  assert.equal(page.root.byClass("insitu-notes").length, 0);
});

test("localisation uses photo bounds and every detailed case appears once per round", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz" }); await page.show();
  page.root.buttons("Find the Clue")[0].click();
  const photo = page.root.byClass("insitu-pin-photo")[0];
  photo.dispatch("click", { clientX: 100, clientY: 450 });
  assert.equal(page.root.byClass("insitu-pin-marker")[0].style.left, "25%");
  assert.equal(page.root.byClass("insitu-pin-marker")[0].style.top, "75%");
  photo.dispatch("click", { clientX: NaN, clientY: 2 });
  assert.equal(page.root.byClass("insitu-pin-marker")[0].style.left, "25%");
  const seen = new Set();
  const notes = page.context.window.DOCUTIS_INSITU_NOTES.notes;
  for (let i = 0; i < 196; i++) {
    const src = page.root.byClass("insitu-pin-photo")[0].getAttribute("src");
    assert.ok(!seen.has(src), "no image repeats within one round"); seen.add(src);
    const image = page.context.window.DOCUTIS_INSITU_IMAGES.find(item => item.file === src);
    assert.equal(notes[image.id].level, "detailed", "only images with a detailed draft description are offered");
    page.root.buttons("Next Image")[0].click();
  }
  assert.equal(seen.size, 196);
  assert.match(page.root.textContent, /Case 1 \/ 196 · Round 2/);
});

// ---- Study views: smart selection, queues and My Weak Spots ----------------------
const realEngine = require("../insitu-engine.js");
const realImages = require("../insitu-images.js");
function storedState(build) {
  let state = realEngine.emptyState();
  state = build(state);
  return JSON.stringify(state);
}
const miss = (state, image, at, extra) => realEngine.record(state, image, image.cls === "in_situ" ? "benign" : "in_situ", at, Object.assign({ decision: "biopsy", assessment: "classification", observation: null }, extra));

test("My Weak Spots loads its own script on demand, from the deep link or the tab, and starts empty without scores", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=weak" });
  await page.show();
  assert.deepEqual(names(page), SCRIPTS_BASE.concat(SCRIPTS_QUIZ, ["insitu-study-ui.js"]));
  assert.match(page.root.textContent, /My Weak Spots/);
  assert.match(page.root.textContent, /No scored answers yet/);
  assert.match(page.root.textContent, /One-Tap Sessions/);
  assert.match(page.root.textContent, /Revisit Lists in Other Modules/);
  assert.ok(page.root.buttons("Study My Missed In Situ Images")[0].disabled);
  assert.ok(page.root.buttons("Study Confident Misses")[0].disabled);
  assert.equal(page.root.buttons("Study My Weakest Group")[0].disabled, true);
  const practice = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await practice.show();
  assert.ok(!names(practice).includes("insitu-study-ui.js"), "the practice view does not load the study views");
  practice.root.buttons("My Weak Spots")[0].click();
  for (let i = 0; i < 4; i += 1) await practice.flush();
  assert.ok(names(practice).includes("insitu-study-ui.js"));
  assert.match(practice.root.textContent, /My Weak Spots/);
  assert.match(practice.win.location.href, /insitu=weak/);
});

test("weak groups are ranked from first answers and a one-tap session works through only that group", async () => {
  const lm = realImages.filter(image => image.subtype === "lm");
  const store = { "docutis-insitu-v1": storedState(state => {
    const now = Date.now();
    lm.slice(0, 4).forEach((image, index) => { state = miss(state, image, now - (index + 1) * 60000, { confidence: "sure" }); });
    realImages.filter(image => image.subtype === "nevus").slice(0, 4).forEach((image, index) => { state = realEngine.record(state, image, image.cls, now - (index + 1) * 90000, { decision: "routine", assessment: "classification", observation: null }); });
    return state;
  }) };
  const page = build({ url: "https://example.org/Docutis/?insitu=weak", store });
  await page.show();
  const text = page.root.textContent;
  assert.match(text, /Weakest Groups/);
  assert.match(text, /Lentigo maligna type · in situ/);
  assert.match(text, /0 of 4 correct/);
  assert.match(text, /4 of 4 correct/);
  assert.match(text, /Wrong while sure: 4/);
  assert.match(text, /Weekly Trend/);
  assert.match(text, /Last 7 days/);
  const missedButton = page.root.buttons("Study My Missed In Situ Images")[0];
  assert.ok(!missedButton.disabled);
  assert.match(page.root.textContent, /4 waiting/);
  missedButton.click();
  assert.match(page.root.textContent, /Missed Images Session · Card 1 \/ 6/);
  assert.equal(page.root.byClass("insitu-queue-bar").length, 1);
  assert.equal(page.root.buttons("Practice")[0].getAttribute("aria-pressed"), "false");
  assert.equal(page.root.buttons("My Weak Spots")[0].getAttribute("aria-pressed"), "true");
  const shown = new Set();
  for (let i = 0; i < 6; i += 1) {
    const image = currentImage(page);
    shown.add(image.id);
    decide(page, image.cls === "in_situ" ? "biopsy" : "routine", image.cls);
    next(page);
  }
  assert.equal(shown.size, 6);
  assert.ok([...shown].filter(id => lm.some(image => image.id === id)).length === 4, "the four missed images and two others");
  assert.match(page.root.textContent, /Missed Images Session · Finished/);
  assert.match(page.root.textContent, /First tries correct: 6 of 6 \(100%\)/);
  const saved = JSON.parse(page.store["docutis-insitu-v1"]);
  assert.ok(saved.log.length >= 14, "queue answers are saved like normal practice");
  page.root.buttons("Back to My Weak Spots")[0].click();
  assert.match(page.root.textContent, /One-Tap Sessions/);
  assert.equal(page.root.byClass("insitu-queue-bar").length, 0);
  // The weakest-group button starts a session without naming the group on the card.
  page.root.buttons("Study My Weakest Group")[0].click();
  assert.match(page.root.textContent, /Weak-Spot Session · Card 1 \/ 10/);
  assert.doesNotMatch(page.root.byClass("insitu-quiz-meta")[0].textContent, /Lentigo|maligna|nevus/i);
});

test("a miss in a session returns once, and ending a session shows the summary", async () => {
  const lm = realImages.filter(image => image.subtype === "lm");
  const store = { "docutis-insitu-v1": storedState(state => { lm.slice(0, 3).forEach((image, index) => { state = miss(state, image, Date.now() - (index + 1) * 1000); }); return state; }) };
  const page = build({ url: "https://example.org/Docutis/?insitu=weak", store });
  await page.show();
  page.root.buttons("Study My Missed In Situ Images")[0].click();
  assert.match(page.root.textContent, /Card 1 \/ 5/);
  const wrong = currentImage(page).cls === "in_situ" ? "benign" : "in_situ";
  decide(page, wrong === "benign" ? "routine" : "biopsy", wrong);
  assert.match(page.root.textContent, /Missed: this was a melanoma in situ|Not melanoma in situ: another diagnosis/);
  next(page);
  assert.match(page.root.textContent, /Card 2 \/ 6/, "the missed image was queued again");
  page.root.buttons("End Session")[0].click();
  assert.match(page.root.textContent, /First tries correct: 0 of 1 \(0%\)/);
  page.root.buttons("Keep Practising")[0].click();
  assert.equal(page.root.byClass("insitu-queue-bar").length, 0);
  assert.match(page.root.textContent, /Card 1/);
});

test("smart selection can be switched off and the choice is remembered", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  const box = page.doc.getElementById("insitu-adaptive");
  assert.equal(box.checked, true);
  box.checked = false; box.dispatch("change");
  assert.equal(JSON.parse(page.store["docutis-study-v1"]).prefs.adaptive, false);
  const again = build({ url: "https://example.org/Docutis/?insitu=quiz", store: page.store });
  await again.show();
  assert.equal(again.doc.getElementById("insitu-adaptive").checked, false);
});

test("the Turkish weak-spot view uses the requested labels and no German", async () => {
  const lm = realImages.filter(image => image.subtype === "lm");
  const store = { "docutis-insitu-v1": storedState(state => { lm.slice(0, 4).forEach((image, index) => { state = miss(state, image, Date.now() - (index + 1) * 1000, { confidence: "sure" }); }); return state; }) };
  const page = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=weak", store });
  await page.show();
  const text = page.root.textContent;
  for (const phrase of ["Zayıf Noktalarım", "Tek Dokunuşla Çalış", "En Zayıf Gruplar", "Haftalık Gidişat", "Diğer Modüllerdeki Tekrar Listem", "Bunları Çalış", "Kaçırdığım In Situ Görüntülerini Çalış"]) assert.ok(text.includes(phrase), phrase);
  assert.doesNotMatch(text.replace(/Nachsorge/g, ""), /\b(und|nicht|oder|Befund|Verlauf)\b/);
  page.root.buttons("Kaçırdığım In Situ Görüntülerini Çalış")[0].click();
  assert.match(page.root.textContent, /Kaçırdıklarım Oturumu · Kart 1 \/ 6/);
});

// ---- Daily review, streak and backup ----------------------------------------------
async function settle(page, rounds = 4) { for (let i = 0; i < rounds; i += 1) await page.flush(); }
function answerCorrectly(page) { const image = currentImage(page); decide(page, image.cls === "in_situ" ? "biopsy" : "routine", image.cls); return image; }

test("the daily review runs a fixed mixed set, records the day and shows the streak afterwards", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=daily" });
  await page.show();
  assert.match(page.root.textContent, /Daily Review/);
  assert.match(page.root.textContent, /Streak: 0 days/);
  assert.match(page.root.textContent, /Today: not started yet/);
  assert.match(page.root.textContent, new RegExp("Due for repetition: 0 · New images: " + ALL));
  assert.match(page.root.textContent, /Waiting in Other Modules/);
  page.doc.getElementById("insitu-daily-size").value = "10"; page.doc.getElementById("insitu-daily-size").dispatch("change");
  assert.equal(JSON.parse(page.store["docutis-study-v1"]).prefs.dailySize, 10);
  page.doc.getElementById("insitu-daily-start").click();
  assert.match(page.root.textContent, /Daily Review · Card 1 \/ 10/);
  assert.equal(page.root.buttons("Daily Review")[0].getAttribute("aria-pressed"), "true");
  const seen = new Set();
  for (let i = 0; i < 10; i += 1) { seen.add(answerCorrectly(page).id); next(page); }
  assert.equal(seen.size, 10);
  assert.match(page.root.textContent, /Daily Review · Finished/);
  assert.match(page.root.textContent, /First tries correct: 10 of 10 \(100%\)/);
  assert.match(page.root.textContent, /Streak: 1 day · best 1 day/);
  const record = JSON.parse(page.store["docutis-study-v1"]);
  assert.deepEqual(record.daily.correct, 10); assert.equal(record.daily.done, true); assert.equal(record.days.length, 1);
  page.root.buttons("Back to Daily Review")[0].click();
  assert.match(page.root.textContent, /Today: done, 10 of 10 first tries correct/);
  assert.equal(page.root.buttons("One More Round").length, 1);
  assert.match(page.root.textContent, /Streak: 1 day/);
});

test("ending the daily review early does not mark the day as done, and the Turkish view has no German", async () => {
  const page = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=daily" });
  await page.show();
  const text = page.root.textContent;
  for (const phrase of ["Günlük Tekrar", "Seri: 0 gün", "Bugün: henüz başlamadı", "Oturum başına görüntü", "Bugünkü Tekrarı Başlat", "Diğer Modüllerde Bekleyenler"]) assert.ok(text.includes(phrase), phrase);
  assert.doesNotMatch(text, /\b(und|nicht|oder|Befund)\b/);
  page.doc.getElementById("insitu-daily-start").click();
  answerCorrectly(page);
  page.root.buttons("Sonraki Görüntü")[0].click();
  page.root.buttons("Oturumu Bitir")[0].click();
  assert.match(page.root.textContent, /Günlük Tekrar · Tamamlandı/);
  assert.equal(JSON.parse(page.store["docutis-study-v1"] || "{\"daily\":null}").daily, null, "an unfinished review is not a finished day");
  page.root.buttons("Günlük Tekrara Dön")[0].click();
  assert.match(page.root.textContent, /Bugün: çalışıldı, günlük tekrar bitmedi/);
  assert.match(page.root.textContent, /Seri: 1 gün/);
});

test("the streak counts days with answers from an earlier visit and the best run", async () => {
  const day = 86400000, now = Date.now();
  let state = realEngine.emptyState();
  [3, 2, 1].forEach((age, index) => { state = realEngine.record(state, realImages[index], realImages[index].cls, now - age * day, { decision: "routine", assessment: "classification", observation: null }); });
  const page = build({ url: "https://example.org/Docutis/?insitu=daily", store: { "docutis-insitu-v1": JSON.stringify(state) } });
  await page.show();
  assert.match(page.root.textContent, /Streak: 3 days · best 3 days/);
  assert.match(page.root.textContent, /Today: not started yet/);
});

test("a backup can be copied or downloaded, and imported by merge or replace, with clear messages", async () => {
  const captured = {};
  class FakeURL extends URL { static createObjectURL(blob) { captured.blob = blob; return "blob:docutis"; } static revokeObjectURL() { captured.revoked = true; } }
  const written = [];
  const extras = { URL: FakeURL, navigator: { clipboard: { writeText: async text => { written.push(text); } } } };
  let state = realEngine.emptyState();
  realImages.slice(0, 5).forEach((image, index) => { state = realEngine.record(state, image, image.cls, Date.now() - (index + 1) * 60000, { decision: "routine", assessment: "classification", observation: null }); });
  const source = build({ url: "https://example.org/Docutis/?insitu=backup", extras, store: { "docutis-insitu-v1": JSON.stringify(state), "docutis-subtle-revisit-v1": JSON.stringify(["s1"]), "docutis-language": "en", other: "private" } });
  await source.show();
  assert.match(source.root.textContent, /Backup and Transfer/);
  assert.ok(source.root.byClass("insitu-subnav")[0].byTag("button").some(b => b.getAttribute("aria-pressed") === "true" && b.textContent === "Backup"));
  source.root.buttons("Download Backup File")[0].click();
  await settle(source);
  assert.ok(captured.blob && captured.blob.type === "application/json");
  const text = await captured.blob.text();
  const parsed = JSON.parse(text);
  assert.equal(parsed.format, "docutis-progress");
  assert.deepEqual(Object.keys(parsed.keys).sort(), ["docutis-insitu-v1", "docutis-subtle-revisit-v1"]);
  assert.ok(!text.includes("private"));
  assert.match(source.root.textContent, /The backup file was created/);
  source.root.buttons("Copy Backup Text")[0].click();
  await settle(source);
  assert.equal(JSON.parse(written[0]).format, "docutis-progress");
  assert.match(source.root.textContent, /The backup text was copied/);

  // Another device: merge by pasting, then replace by choosing a file.
  const phone = build({ url: "https://example.org/Docutis/?insitu=backup", extras, store: { "docutis-subtle-revisit-v1": JSON.stringify(["s2"]) } });
  await phone.show();
  const area = phone.doc.getElementById("insitu-backup-text");
  area.value = "this is not a backup"; area.dispatch("input");
  phone.root.buttons("Check Backup")[0].click();
  assert.match(phone.root.byClass("insitu-error")[0].textContent, /not a valid backup/);
  assert.equal(phone.doc.getElementById("insitu-backup-status").getAttribute("role"), "status");
  phone.doc.getElementById("insitu-backup-text").value = text; phone.doc.getElementById("insitu-backup-text").dispatch("input");
  phone.root.buttons("Check Backup")[0].click();
  const preview = phone.doc.getElementById("insitu-backup-preview");
  assert.match(preview.textContent, /Images with progress: 5/);
  assert.match(preview.textContent, /Saved answers: 5/);
  assert.equal(phone.store["docutis-insitu-v1"], undefined, "nothing is written before the learner chooses");
  phone.root.buttons("Merge")[0].click();
  assert.match(phone.root.textContent, /merged into the progress on this device/);
  assert.equal(JSON.parse(phone.store["docutis-insitu-v1"]).log.length, 5);
  assert.deepEqual(JSON.parse(phone.store["docutis-subtle-revisit-v1"]).sort(), ["s1", "s2"]);

  // Declining a replace keeps everything.
  phone.doc.getElementById("insitu-backup-text").value = text; phone.doc.getElementById("insitu-backup-text").dispatch("input");
  phone.root.buttons("Check Backup")[0].click();
  const before = JSON.stringify(phone.store);
  phone.win.confirm = () => false;
  phone.root.buttons("Replace")[0].click();
  assert.equal(JSON.stringify(phone.store), before);
  phone.win.confirm = () => true;
  phone.root.buttons("Replace")[0].click();
  assert.match(phone.root.textContent, /Backup restored on this device/);
  assert.deepEqual(JSON.parse(phone.store["docutis-subtle-revisit-v1"]), ["s1"]);

  const viaFile = build({ url: "https://example.org/Docutis/?insitu=backup", extras });
  await viaFile.show();
  const input = viaFile.doc.getElementById("insitu-backup-file");
  input.files = [{ text: async () => text }];
  input.dispatch("change");
  await settle(viaFile);
  assert.match(viaFile.doc.getElementById("insitu-backup-preview").textContent, /Images with progress: 5/);
  viaFile.root.buttons("Cancel")[0].click();
  assert.equal(viaFile.root.byClass("insitu-callout").length, 0);
});

test("the Turkish backup view is complete and the clipboard fallback shows the text", async () => {
  const page = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=backup", extras: { navigator: {} }, store: { "docutis-subtle-revisit-v1": JSON.stringify(["s1"]) } });
  await page.show();
  const text = page.root.textContent;
  for (const phrase of ["Yedekleme ve Aktarma", "Yedek Kaydet", "Yedek Dosyasını İndir", "Yedek Metnini Kopyala", "Yedeği İçe Aktar", "Yedeği Denetle", "Ya da yedek metnini yapıştır"]) assert.ok(text.includes(phrase), phrase);
  assert.doesNotMatch(text, /\b(und|nicht|oder|Befund)\b/);
  page.root.buttons("Yedek Metnini Kopyala")[0].click();
  assert.match(page.root.textContent, /Burada kopyalamaya izin verilmedi/);
  assert.equal(JSON.parse(page.doc.getElementById("insitu-backup-text").value).format, "docutis-progress");
});

// ---- Exam mode ---------------------------------------------------------------------
const examButton = (page, cls) => page.root.byClass("insitu-classification").find(b => b.dataset.classification === cls);
function examAnswer(page, correct) {
  const image = currentImage(page);
  examButton(page, correct ? image.cls : image.cls === "in_situ" ? "benign" : "in_situ").click();
  return image;
}
const examIndex = page => Number(page.root.textContent.match(/Question (\d+) \//)[1]);

test("an exam gives no feedback while it runs, keeps the answers across a reload and shows a full report at the end", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=exam" });
  await page.show();
  assert.match(page.root.textContent, /Exam Mode/);
  assert.match(page.root.textContent, /No exams yet/);
  assert.match(page.root.textContent, /20 images · 15:00 minutes/);
  assert.match(page.root.textContent, /40 images · 30:00 minutes/);
  page.root.buttons("Start Exam")[0].click();
  assert.match(page.root.textContent, /Question 1 \/ 20 · answered 0/);
  const timer = page.doc.getElementById("insitu-exam-timer");
  assert.equal(timer.getAttribute("role"), "timer");
  assert.match(timer.textContent, /Time left (15:00|14:5\d)/);
  assert.equal(page.root.byClass("insitu-answer").length, 0, "no management step in an exam");
  assert.equal(page.doc.getElementById("insitu-exam-sure").disabled, true, "confidence waits for an answer");
  const answered = [];
  answered.push(examAnswer(page, true));
  assert.equal(examButton(page, answered[0].cls).getAttribute("aria-pressed"), "true");
  assert.doesNotMatch(page.root.textContent, /Correct|Wrong|Missed|histopathology/i, "no feedback during the exam");
  page.doc.getElementById("insitu-exam-sure").click();
  assert.equal(page.doc.getElementById("insitu-exam-sure").getAttribute("aria-pressed"), "true");
  assert.equal(page.root.buttons("Previous")[0].disabled, true);
  page.root.buttons("Next")[0].click();
  assert.equal(examIndex(page), 2);
  answered.push(examAnswer(page, false));
  assert.equal(page.root.byClass("insitu-exam-nav")[0].byTag("button")[0].getAttribute("aria-label"), "Question 1, answered");
  assert.equal(page.root.byClass("insitu-exam-nav")[0].byTag("button")[2].getAttribute("aria-label"), "Question 3, not answered");
  assert.equal(page.root.byClass("insitu-exam-nav")[0].byTag("button")[1].getAttribute("aria-current"), "step");
  // Leaving and coming back, even after a reload, resumes the same exam.
  const record = JSON.parse(page.store["docutis-study-v1"]);
  assert.equal(record.activeExam.items.filter(item => item.answer).length, 2);
  const again = build({ url: "https://example.org/Docutis/?insitu=exam", store: page.store });
  await again.show();
  assert.match(again.root.textContent, /Question 2 \/ 20 · answered 2/);
  assert.equal(examButton(again, answered[1].cls === "in_situ" ? "benign" : "in_situ").getAttribute("aria-pressed"), "true");
  // Finish early: unanswered images are named in the confirmation, and counted as wrong.
  again.root.buttons("Finish Exam")[0].click();
  assert.match(again.root.textContent, /18 images are not answered and will count as wrong/);
  again.root.buttons("Keep Working")[0].click();
  assert.equal(again.root.buttons("Finish Exam").length, 1);
  again.root.buttons("Finish Exam")[0].click();
  again.root.buttons("Yes, Show My Report")[0].click();
  const text = again.root.textContent;
  assert.match(text, /Exam Report/);
  assert.match(text, /Correct: 1 of 20 \(5%\)\. 18 not answered, counted as wrong\./);
  assert.match(text, /Sensitivity for in situ/);
  assert.match(text, /Specificity/);
  assert.match(text, /This is your first exam/);
  assert.match(text, /Missed In Situ Images/);
  assert.match(text, /By Diagnosis Group/);
  assert.match(text, /Every Image of This Exam/);
  const saved = JSON.parse(again.store["docutis-study-v1"]);
  assert.equal(saved.activeExam, null);
  assert.equal(saved.exams.length, 1);
  assert.equal(saved.exams[0].items.length, 20);
  const log = JSON.parse(again.store["docutis-insitu-v1"]).log;
  assert.equal(log.length, 2, "only the two answered images enter the answer log");
  assert.ok(log.every(entry => entry.assessment === "classification"));
  // From the report: study the mistakes as a session, then back to the exam page with the history.
  again.root.buttons("Study My Mistakes")[0].click();
  assert.match(again.root.textContent, /Exam Review · Card 1 \/ 19/);
  assert.equal(again.root.buttons("Exam Mode")[0].getAttribute("aria-pressed"), "true");
  again.root.buttons("End Session")[0].click();
  again.root.buttons("Back to Exam Mode")[0].click();
  assert.match(again.root.textContent, /Exam Mode|Exam Report/);
});

test("the second exam is compared with the first, and the history lists both with their reports", async () => {
  const page = build({ url: "https://example.org/Docutis/?insitu=exam" });
  await page.show();
  for (const correct of [false, true]) {
    page.root.buttons("Start Exam")[0].click();
    for (let i = 0; i < 20; i += 1) { examAnswer(page, correct); if (i < 19) page.root.buttons("Next")[0].click(); }
    page.root.buttons("Finish Exam")[0].click();
    assert.match(page.root.textContent, /All images are answered/);
    page.root.buttons("Yes, Show My Report")[0].click();
    if (!correct) { assert.match(page.root.textContent, /Correct: 0 of 20 \(0%\)/); page.root.buttons("New Exam")[0].click(); }
  }
  assert.match(page.root.textContent, /Correct: 20 of 20 \(100%\)/);
  assert.match(page.root.textContent, /Accuracy against the exam before: 0% then, 100% now \(\+100 points\)\./);
  assert.match(page.root.textContent, /Sensitivity for in situ: 0% then, 100% now/);
  assert.match(page.root.textContent, /No melanoma in situ was missed/);
  const ids = exams => exams.map(exam => exam.items.map(item => item.id));
  const [first, second] = ids(JSON.parse(page.store["docutis-study-v1"]).exams);
  assert.equal(second.filter(id => first.includes(id)).length, 0, "the second exam avoids the first exam's images");
  page.root.buttons("New Exam")[0].click();
  const rows = page.root.byTag("table")[0].byTag("tbody")[0].byTag("tr");
  assert.equal(rows.length, 2);
  assert.match(rows[0].textContent, /20 of 20 \(100%\)/);
  assert.match(rows[0].textContent, /\+100 pts/);
  rows[1].byTag("button")[0].click();
  assert.match(page.root.textContent, /Correct: 0 of 20 \(0%\)/);
});

test("an exam whose time ran out while the page was closed ends by itself with its answers, and a running exam can be discarded", async () => {
  const probe = build({ url: "https://example.org/Docutis/?insitu=exam" });
  await probe.show();
  probe.root.buttons("Start Exam")[0].click();
  examAnswer(probe, true);
  const record = JSON.parse(probe.store["docutis-study-v1"]);
  record.activeExam.startedAt = Date.now() - 16 * 60000;
  const store = { "docutis-study-v1": JSON.stringify(record) };
  const late = build({ url: "https://example.org/Docutis/?insitu=exam", store });
  await late.show();
  assert.match(late.root.textContent, /Exam Report/);
  assert.match(late.root.textContent, /Correct: 1 of 20/);
  assert.match(late.root.textContent, /time used 15:00 \/ 15:00/);
  assert.equal(JSON.parse(late.store["docutis-study-v1"]).activeExam, null);

  const running = build({ url: "https://example.org/Docutis/?insitu=exam" });
  await running.show();
  running.root.buttons("40 images")[0]; // radio labels are text only; choose by id
  const radio = running.doc.getElementById("insitu-exam-size-40"); radio.checked = true; radio.dispatch("change");
  assert.equal(JSON.parse(running.store["docutis-study-v1"]).prefs.examSize, 40);
  running.root.buttons("Start Exam")[0].click();
  assert.match(running.root.textContent, /Question 1 \/ 40/);
  assert.match(running.doc.getElementById("insitu-exam-timer").textContent, /Time left (30:00|29:5\d)/);
  running.win.confirm = () => false;
  running.root.buttons("Discard This Exam")[0].click();
  assert.ok(JSON.parse(running.store["docutis-study-v1"]).activeExam, "declining keeps the exam");
  running.win.confirm = () => true;
  running.root.buttons("Discard This Exam")[0].click();
  assert.equal(JSON.parse(running.store["docutis-study-v1"]).activeExam, null);
  assert.match(running.root.textContent, /No exams yet/);
  assert.equal(JSON.parse(running.store["docutis-insitu-v1"] || '{"log":[]}').log.length, 0, "a discarded exam leaves no answers");
});

test("the Turkish exam pages use the requested labels and no German", async () => {
  const page = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=exam" });
  await page.show();
  let text = page.root.textContent;
  for (const phrase of ["Sınav Modu", "Görüntü sayısı", "Sınavı Başlat", "Geçmiş Sınavlar", "Henüz sınav yok", "Cevapsız bırakılan görüntüler yanlış sayılır"]) assert.ok(text.includes(phrase), phrase);
  page.root.buttons("Sınavı Başlat")[0].click();
  text = page.root.textContent;
  for (const phrase of ["Soru 1 / 20", "Kalan süre", "Hangi Tanı Grubu?", "Sınav: bitirene kadar geri bildirim yok.", "Sınavı Bitir", "Bu Sınavı Bırak"]) assert.ok(text.includes(phrase), phrase);
  examAnswer(page, true);
  page.root.buttons("Sınavı Bitir")[0].click();
  page.root.buttons("Evet, Raporu Göster")[0].click();
  text = page.root.textContent;
  for (const phrase of ["Sınav Raporu", "In situ için duyarlılık", "Özgüllük", "Bu ilk sınavın", "Kaçırılan In Situ Görüntüleri", "Tanı Grubuna Göre", "Bu Sınavın Tüm Görüntüleri", "Yanlışlarımı Çalış", "Yeni Sınav"]) assert.ok(text.includes(phrase), phrase);
  assert.doesNotMatch(text, /\b(und|nicht|oder|Befund|richtig|falsch)\b/);
});

test("the backup view can store every image for offline use, reports progress and failures, and needs the service worker", async () => {
  const requested = [];
  let failNext = 2;
  const extras = { navigator: { serviceWorker: { controller: {} } }, caches: { match: async () => ({ ok: true }) }, fetch: async file => { requested.push(file); if (failNext-- > 0) throw new TypeError("offline"); return { ok: true, blob: async () => ({}) }; } };
  const page = build({ url: "https://example.org/Docutis/?insitu=backup", extras });
  await page.show();
  assert.match(page.root.textContent, /Use Without a Connection/);
  const store = page.root.buttons("Store All Images on This Device")[0];
  assert.equal(store.disabled, false);
  store.click();
  await settle(page, 12);
  assert.equal(requested.length, ALL);
  assert.equal(new Set(requested).size, ALL);
  assert.match(page.doc.getElementById("insitu-offline-status").textContent, new RegExp("Stored " + (ALL - 2) + " of " + ALL + " images"));
  const bare = build({ url: "https://example.org/Docutis/?insitu=backup", extras: { navigator: {} } });
  await bare.show();
  assert.equal(bare.root.buttons("Store All Images on This Device")[0].disabled, true);
  assert.match(bare.root.textContent, /Offline storage starts after the page has been open/);
  const tr = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=backup", extras: { navigator: { serviceWorker: { controller: {} } } } });
  await tr.show();
  assert.match(tr.root.textContent, /Çevrimdışı Kullanım/);
  assert.doesNotMatch(tr.root.textContent, /\b(und|nicht|oder|Befund)\b/);
});


test("offline preparation becomes available when the worker takes control and detects cache-write failures", async () => {
  const handlers = {};
  const serviceWorker = { controller: null, addEventListener(type, fn) { handlers[type] = fn; } };
  const page = build({ url: "https://example.org/Docutis/?insitu=backup", extras: {
    navigator: { serviceWorker }, fetch: async () => ({ ok: true, blob: async () => ({}) }),
    caches: { match: async () => undefined }
  } });
  await page.show();
  const start = page.root.buttons("Store All Images on This Device")[0];
  assert.equal(start.disabled, true);
  serviceWorker.controller = {};
  handlers.controllerchange();
  assert.equal(start.disabled, false);
  start.click();
  await settle(page, 12);
  assert.match(page.doc.getElementById("insitu-offline-status").textContent, new RegExp("Stored 0 of " + ALL));
  assert.match(page.root.textContent, /free storage/);
});

function loadGermanUI(page) {
  page.win.DOCUTIS_LOCALE = { refresh() {}, translate(value) {
    return page.win.DOCUTIS_GERMAN_LOCALE?.[value] || page.win.DOCUTIS_GERMAN_FORMAT?.(value.trim()) || "";
  } };
  vm.runInContext(read("german-locale.js"), page.context);
}

test("German quiz refreshes after a late dictionary load and keeps all three steps translated", async () => {
  const page = build({ lang: "de", url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  assert.match(page.root.textContent, /Which Structures Can You See/);
  loadGermanUI(page);
  assert.match(page.root.textContent, /1\. Welche Strukturen sind sichtbar\?/);
  assert.match(page.root.textContent, /Schritt1 \/ 3|Schritt 1 \/ 3/);
  assert.match(page.root.textContent, /Klinische Angaben:/);
  assert.doesNotMatch(page.root.textContent, /Which Structures|Visible structures|Context:|about \d+ years|Step /);
  const input = page.root.byClass("insitu-observations")[0].byTag("input")[0];
  input.checked = true; input.dispatch("change");
  page.root.buttons("Weiter zum Muster")[0].click();
  assert.match(page.root.textContent, /2\. Muster und entscheidender Hinweis/);
  for (const id of ["insitu-pattern", "insitu-symmetry", "insitu-clue"]) {
    const select = page.doc.getElementById(id);
    select.value = select.children.find(node => node.attrs.value).attrs.value;
    select.dispatch("change");
  }
  page.root.buttons("Weiter zur Beurteilung")[0].click();
  assert.match(page.root.textContent, /3\. Diagnosegruppe und weiteres Vorgehen/);
  assert.ok(page.root.buttons("Speichern und auflösen").length);
  assert.doesNotMatch(page.root.textContent, /Classification and Management|Which diagnosis group|Save and Reveal/);
});

test("German study screens localize their controls after loading the dictionary", async () => {
  for (const [view, title] of [["daily", "Tägliche Wiederholung"], ["weak", "Meine Schwachstellen"], ["exam", "Prüfungsmodus"], ["backup", "Sicherung und Übertragung"]]) {
    const page = build({ lang: "de", url: "https://example.org/Docutis/?insitu=" + view });
    await page.show(); loadGermanUI(page);
    assert.ok(page.root.textContent.includes(title), view);
    assert.doesNotMatch(page.root.textContent, /My Weak Spots|Start Today's Review|Start Exam|Backup and Transfer|Built only from/);
  }
});

test("selecting visible structures in step 1 keeps the checklist in place and preserves scroll position", async () => {
  const page = build({ lang: "tr", url: "https://example.org/Docutis/?insitu=quiz" });
  await page.show();
  const fields = page.root.byClass("insitu-observations")[0];
  const inputs = fields.byTag("input");
  const continueBtn = page.root.buttons("Paterne Geç")[0];
  assert.equal(continueBtn.disabled, true);

  fields.scrollTop = 180;
  fields.dispatch("scroll");
  const lower = inputs[inputs.length - 3];
  const second = inputs[inputs.length - 2];
  const cannotAssess = inputs.find(input => input.getAttribute("value") === "cannot_assess");
  lower.focus();
  lower.checked = true;
  lower.dispatch("change");

  assert.equal(page.root.byClass("insitu-observations")[0], fields, "the checklist node is not replaced");
  assert.equal(fields.scrollTop, 180, "scroll offset does not jump back to the top");
  assert.equal(page.doc.activeElement, lower, "focus stays on the checked box instead of jumping to the heading");
  assert.equal(continueBtn.disabled, false);

  second.checked = true;
  second.dispatch("change");
  assert.equal(fields.scrollTop, 180);
  assert.equal(lower.checked, true);
  assert.equal(second.checked, true);

  cannotAssess.checked = true;
  cannotAssess.dispatch("change");
  assert.equal(lower.checked, false, "cannot_assess clears specific structure selections in place");
  assert.equal(second.checked, false);
  assert.equal(cannotAssess.checked, true);
  assert.equal(fields.scrollTop, 180);

  lower.checked = true;
  lower.dispatch("change");
  assert.equal(cannotAssess.checked, false, "choosing a structure clears cannot_assess in place");
  assert.equal(lower.checked, true);

  continueBtn.click();
  assert.equal(page.doc.activeElement.id, "insitu-question", "step transition focuses the new step heading");
  const pattern = page.doc.getElementById("insitu-pattern");
  pattern.focus();
  pattern.value = "reticular";
  pattern.dispatch("change");
  assert.equal(page.doc.activeElement, pattern, "changing a step 2 select keeps focus in place");

  page.root.buttons("Yapılara Dön")[0].click();
  assert.equal(page.root.byClass("insitu-observations")[0].scrollTop, 180, "returning to structures restores scroll position");

  page.root.buttons("Paterne Geç")[0].click();
  for (const [id, value] of [["pattern", "reticular"], ["symmetry", "asymmetric"], ["clue", lower.getAttribute("value")]]) {
    const select = page.doc.getElementById("insitu-" + id);
    select.value = value;
    select.dispatch("change");
  }
  page.root.buttons("Değerlendirmeye Geç")[0].click();

  const sureToggle = page.root.byClass("insitu-toggle")[0];
  sureToggle.click();
  assert.equal(sureToggle.getAttribute("aria-pressed"), "true");
  const inSituBtn = page.root.byClass("insitu-classification")[0];
  inSituBtn.focus();
  inSituBtn.click();
  assert.equal(page.doc.activeElement, inSituBtn, "choosing a diagnosis group keeps focus in place");
  assert.equal(sureToggle.getAttribute("aria-pressed"), "true", "confidence selection stays active");
  const biopsyBtn = page.root.byClass("insitu-answer")[0];
  biopsyBtn.click();
  assert.equal(page.doc.getElementById("insitu-submit").disabled, false);
  page.doc.getElementById("insitu-submit").click();
  page.root.buttons("Sonraki Görüntü")[0].click();
  assert.equal(page.root.byClass("insitu-observations")[0].scrollTop || 0, 0, "next image starts at the top of the checklist");
});
