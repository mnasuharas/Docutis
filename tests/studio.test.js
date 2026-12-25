"use strict";
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const root = path.join(__dirname, "..");
class Element {
  constructor(tag, id = "") { this.tagName = tag.toUpperCase(); this.id = id; this.children = []; this.attrs = {}; this.listeners = {}; this.dataset = {}; this.hidden = false; this.className = ""; this._text = ""; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map(x => x.textContent).join(" "); }
  prepend(c) { this.children.unshift(c); c.parent = this; }
  querySelector(tag) { return this.children.find(child => child.tagName === tag.toUpperCase()) || null; }
  appendChild(c) { this.children.push(c); c.parent = this; return c; }
  replaceChildren() { this.children = []; this._text = ""; }
  setAttribute(k,v) { this.attrs[k] = v; }
  getAttribute(k) { return k === "href" ? this.href : this.attrs[k] ?? null; }
  hasAttribute(k) { return k in this.attrs; }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener(type, cb) { (this.listeners[type] ||= []).push(cb); }
  dispatch(type) { (this.listeners[type] || []).forEach(cb => cb({ target: this })); }
  contains(el) { return this === el || this.children.some(c => c.contains(el)); }
  matches(s) { if (s === "a[href]") return this.tagName === "A" && Boolean(this.href); return s.split(", ").some(q => q.startsWith(".") && this.className.split(" ").includes(q.slice(1))); }
  closest(s) { return this.matches(s) ? this : this.parent?.closest(s); }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); }
  focus() { this.focused = true; }
  scrollIntoView() { this.scrolled = true; }
}
function harness(url = "https://example.org/Docutis/", loading = false) {
  const elements = {}, body = new Element("body"), library = new Element("section"), events = {}, windowEvents = {}, nav = [];
  const statSpans = [new Element("span"),new Element("span"),new Element("span")];
  library.className = "reference-library"; body.appendChild(library);
  for (const id of ["studioHome","learn","patterns","searchPanel","mainContent","trainingModule","generalPracticeModule","caseModule","contrastLabModule","pinkCaseModule","subtleClueModule","patternModule","patternExercise","quizModule","followUpModule","nachsorgeModule","inSituModule","evidenceStatus","about","studioToolbar","studioBack","studioScreenLabel","docutisLanguage","cards"]) { const el = new Element(id === "studioBack" ? "a" : "section",id); elements[id] = el; (id === "patternExercise" ? elements.patternModule : id === "cards" ? library : body).appendChild(el); }
  ["home","learn","patterns","reference"].forEach(name => { const el = new Element("a"); el.href = name === "home" ? "#mainContent" : name === "reference" ? "#searchPanel" : "#"+name; el.setAttribute("data-studio-nav",name); nav.push(el); body.appendChild(el); });
  const win = { location: { href:url, hash:new URL(url).hash }, history: { state:{ keep:true }, pushState(state,title,value) { win.location.href=value;win.location.hash=new URL(value).hash; } }, addEventListener(type,cb) { (windowEvents[type] ||= []).push(cb); } };
  const doc = { body, readyState: loading ? "loading" : "complete", documentElement: {lang:"en"}, getElementById:id=>elements[id] || null, createElement:tag=>new Element(tag), createElementNS:(ns,tag)=>Object.assign(new Element(tag), {namespaceURI: ns}), querySelector:selector=>selector === ".reference-library" ? library : null, querySelectorAll:selector=>selector === ".primary-links a" ? nav : selector === "#libraryStats .stat-item > span" ? statSpans : [], addEventListener(type,cb) { (events[type] ||= []).push(cb); } };
  const context = { window:win, document:doc, URL }; vm.runInNewContext(fs.readFileSync(path.join(root,"studio.js"),"utf8"),context);
  function click(hash, options = {}) { const el = new Element("a");el.href=hash; if(options.learning)el.className="learning-path-link";if(options.skip)el.className="skip-link";const e={target:el,button:0,preventDefault(){this.prevented=true;},...options}; (events.click||[]).forEach(cb=>cb(e));return e; }
  function history(value) {win.location.href=value;win.location.hash=new URL(value).hash;(windowEvents.popstate||[]).forEach(cb=>cb());}
  return {elements,library,events,windowEvents,win,doc,click,history,body,nav,statSpans};
}
test("home shows only the landing screen; module routing preserves existing DOM state",()=>{
 const h=harness();assert.equal(h.elements.studioHome.hidden,false);assert.equal(h.elements.caseModule.hidden,true);assert.equal(h.library.hidden,true);
 h.click("#learn");assert.equal(h.elements.learn.hidden,false);assert.ok(h.elements.learn.textContent.includes("One Lesion"));
 h.elements.trainingModule.session="retained";h.click("#trainingModule");assert.equal(h.elements.trainingModule.hidden,false);assert.equal(h.elements.learn.hidden,true);
 h.click("#patterns");h.click("#trainingModule");assert.equal(h.elements.trainingModule.session,"retained");h.click("#mainContent",{skip:true});assert.equal(h.elements.trainingModule.hidden,false);
 h.click("#patternExercise");assert.equal(h.elements.patternModule.hidden,false);assert.equal(h.elements.caseModule.hidden,true);
});
test("reference entry, browser history, legacy anchors and search shortcut reveal the correct screen",()=>{
 const h=harness("https://example.org/Docutis/?condition=cutaneous-melanoma#detail-sources");assert.equal(h.library.hidden,false);assert.equal(h.elements.searchPanel.hidden,false);
 h.click("#patterns");assert.ok(!new URL(h.win.location.href).searchParams.has("condition"));
 h.history("https://example.org/Docutis/?condition=cutaneous-melanoma#detail-sources");assert.equal(h.library.hidden,false);
 h.click("#mainContent");assert.equal(h.elements.studioHome.hidden,false);
 (h.events.keydown||[]).forEach(cb=>cb({key:"/",target:{tagName:"BODY"}}));assert.equal(h.elements.searchPanel.hidden,false);
 assert.equal(h.nav.find(el=>el.attrs["data-studio-nav"]==="reference").attrs["aria-current"],"page");
 h.click("#mainContent");(h.events.keydown||[]).forEach(cb=>cb({key:"/",target:{tagName:"INPUT"}}));assert.equal(h.elements.studioHome.hidden,false);
});
test("learning links reveal a module before its own handler; modified clicks keep browser semantics",()=>{
 const h=harness();h.click("#caseModule",{learning:true});assert.equal(h.elements.caseModule.hidden,false);assert.ok(!h.elements.caseModule.focused);
 const old=h.win.location.href;const e=h.click("#quizModule",{ctrlKey:true});assert.equal(h.win.location.href,old);assert.ok(!e.prevented);
});
test("Turkish hubs change immediately without resetting an active module",()=>{
 const h=harness();h.click("#contrastLabModule");h.elements.contrastLabModule.session="ongoing";h.doc.documentElement.lang="tr";h.elements.docutisLanguage.dispatch("change");
 assert.equal(h.elements.contrastLabModule.hidden,false);assert.equal(h.elements.contrastLabModule.session,"ongoing");assert.match(h.elements.patterns.textContent,/Melanom ve Taklitçileri/);assert.match(h.elements.studioBack.textContent,/Patern Eğitimleri/);assert.equal(h.statSpans[0].textContent," tanı kaydı");
});
test("deferred initialization and unknown fragments keep a usable home",()=>{
 const h=harness("https://example.org/Docutis/#unknown",true);assert.equal(h.events.click,undefined);h.events.DOMContentLoaded.forEach(cb=>cb());assert.equal(h.elements.studioHome.hidden,false);
});
test("presentation has three primary landing paths, responsive grids and preserved medical disclosure",()=>{
 const html=fs.readFileSync(path.join(root,"index.html"),"utf8"), css=fs.readFileSync(path.join(root,"studio.css"),"utf8");
 assert.equal((html.match(/class="studio-path"/g)||[]).length,3);assert.match(html,/id="patternModule"/);assert.match(html,/studio-context[\s\S]*case-disclaimer/);
 assert.match(css,/@media \(max-width: 700px\)/);assert.match(css,/\.studio-paths, \.studio-course-grid \{ grid-template-columns: minmax\(0, 1fr\)/);assert.match(css,/\[hidden\] \{ display: none !important/);
});

test("nachsorge query and hash open the follow-up screen and other tabs clear the query", () => {
  const h = harness("https://example.org/Docutis/?nachsorge=cutaneous-melanoma");
  assert.equal(h.elements.nachsorgeModule.hidden, false);
  assert.equal(h.elements.studioHome.hidden, true);
  h.click("#patterns");
  assert.equal(h.elements.patterns.hidden, false);
  assert.ok(!new URL(h.win.location.href).searchParams.has("nachsorge"));
  h.history("https://example.org/Docutis/?nachsorge=merkel-cell-carcinoma#nachsorgeModule");
  assert.equal(h.elements.nachsorgeModule.hidden, false);
});
test("in situ query and hash open In Situ Hunter and other tabs clear the query", () => {
  const h = harness("https://example.org/Docutis/?insitu=quiz");
  assert.equal(h.elements.inSituModule.hidden, false);
  assert.equal(h.elements.studioHome.hidden, true);
  assert.equal(h.elements.studioScreenLabel.textContent, "In Situ Hunter");
  h.click("#patterns");
  assert.equal(h.elements.patterns.hidden, false);
  assert.equal(h.elements.inSituModule.hidden, true);
  assert.ok(!new URL(h.win.location.href).searchParams.has("insitu"));
  h.click("#inSituModule");
  assert.equal(h.elements.inSituModule.hidden, false);
  assert.equal(h.body.dataset.studioView, "inSituModule");
  h.doc.documentElement.lang = "tr";
  h.elements.docutisLanguage.dispatch("change");
  h.click("#mainContent");
  assert.equal(h.elements.studioHome.hidden, false);
  h.click("#inSituModule");
  assert.equal(h.elements.studioScreenLabel.textContent, "In Situ Avcısı");
  h.history("https://example.org/Docutis/?insitu=card#inSituModule");
  assert.equal(h.elements.inSituModule.hidden, false);
});
test("the retired Dermato-Oncology Follow-Up address opens Follow-Up (Tümör Takibi)",()=>{
 const h=harness("https://example.org/Docutis/#followUpModule");
 assert.equal(h.elements.nachsorgeModule.hidden,false);
 const studio=fs.readFileSync(path.join(root,"studio.js"),"utf8");
 assert.doesNotMatch(studio,/Oncology Follow-Up|Onkolojik Takip/);
});

test("every screen except the landing page has one level-1 heading and the landing page keeps its own", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /<h1 id="studioScreenTitle" class="visually-hidden" data-no-translate hidden><\/h1>/);
  const h = harness();
  const title = new Element("h1"); h.elements.studioScreenTitle = title;
  h.click("#learn"); assert.equal(title.hidden, false); assert.equal(title.textContent, "Case Studio");
  h.click("#caseModule"); assert.equal(title.hidden, false); assert.ok(title.textContent.length > 3);
  h.click("#mainContent"); assert.equal(title.hidden, true);
});


test("protected module landmarks have separate Turkish accessible names", () => {
 const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
 const labels = [...html.matchAll(/<section[^>]*data-en-aria-label="([^"]+)" data-tr-aria-label="([^"]+)"/g)];
 assert.ok(labels.length >= 7);
 for (const [, en, tr] of labels) { assert.notEqual(en, tr); assert.doesNotMatch(tr, /Hunter|Practice|Comparisons|Patterns/); }
});


test("supplemental studies load only on opening, retry after failure and stay loaded", async () => {
  const h = harness("https://example.org/Docutis/", true);
  const papers = h.elements.sourceStudyDisclosure = new Element("details");
  const holder = h.elements.sourceStudyApp = new Element("div");
  papers.appendChild(holder);
  const requests = [];
  h.win.DOCUTIS_LOAD_CASES = groups => new Promise((resolve, reject) => requests.push({ groups, resolve, reject }));
  h.events.DOMContentLoaded.forEach(callback => callback());
  assert.equal(requests.length, 0);
  papers.open = true; papers.dispatch("toggle");
  assert.equal(requests.length, 1);
  assert.equal(requests[0].groups.join(","), "sources");
  papers.open = false; papers.dispatch("toggle");
  papers.open = true; papers.dispatch("toggle");
  assert.equal(requests.length, 1, "opening during a load does not start another request");
  requests[0].reject(new Error("temporary failure"));
  await new Promise(resolve => setImmediate(resolve));
  assert.match(holder.textContent, /could not load/);
  const retry = holder.children[0].children.find(node => node.tagName === "BUTTON");
  assert.ok(retry);
  retry.dispatch("click");
  assert.equal(requests.length, 2);
  requests[1].resolve();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(holder.children.length, 0, "loading status is removed after success");
  papers.open = false; papers.dispatch("toggle");
  papers.open = true; papers.dispatch("toggle");
  assert.equal(requests.length, 2, "loaded papers retain their own state");
});

test("course hubs focus their headings and render a distinct decorative icon per module", () => {
  const h = harness(), paths = new Map();
  function visit(el) {
    if (el.matches(".studio-course")) {
      const svg = el.children[0].children[0].querySelector("svg");
      assert.equal(svg.namespaceURI, "http://www.w3.org/2000/svg");
      assert.equal(svg.getAttribute("aria-hidden"), "true");
      const d = svg.querySelector("path").getAttribute("d");
      assert.match(d, /^M/);
      if (paths.has(el.href)) assert.equal(paths.get(el.href), d);
      paths.set(el.href, d);
    }
    el.children.forEach(visit);
  }
  for (const id of ["learn", "patterns"]) {
    const hub = h.elements[id];
    hub.className = "studio-hub";
    h.click("#" + id);
    assert.ok(hub.querySelector("h2").focused);
    assert.ok(!hub.focused);
    visit(hub);
  }
  assert.equal(paths.size, 12);
  assert.equal(new Set(paths.values()).size, paths.size);
});
