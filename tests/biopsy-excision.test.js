"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

function makeDom(lang = "en") {
  const listeners = new Map();
  class Node {
    constructor(tag, ns = "") {
      this.tagName = tag.toUpperCase();
      this.ns = ns;
      this.children = [];
      this.attributes = new Map();
      this.style = {};
      this._text = "";
      this.id = "";
      this.className = "";
      this.eventListeners = new Map();
    }
    set textContent(v) { this._text = String(v); }
    get textContent() { return this._text + this.children.map(c => c.textContent).join(""); }
    setAttribute(k, v) {
      this.attributes.set(k, String(v));
      if (k === "id") this.id = String(v);
      if (k === "class") this.className = String(v);
    }
    getAttribute(k) { return this.attributes.get(k) ?? null; }
    appendChild(child) { this.children.push(child); return child; }
    replaceChildren(...nodes) { this.children = nodes; }
    addEventListener(type, fn) {
      if (!this.eventListeners.has(type)) this.eventListeners.set(type, []);
      this.eventListeners.get(type).push(fn);
    }
    focus() {}
    querySelectorAll(selector) {
      const out = [];
      const walk = n => {
        if (selector === "th, td" && (n.tagName === "TH" || n.tagName === "TD")) out.push(n);
        if (selector === '[role="tab"]' && n.getAttribute("role") === "tab") out.push(n);
        if (selector === "svg" && n.tagName === "SVG") out.push(n);
        n.children.forEach(walk);
      };
      walk(this);
      return out;
    }
  }
  const app = new Node("div");
  app.id = "biopsyExcisionApp";
  const langSelect = new Node("select");
  langSelect.id = "docutisLanguage";
  const byId = new Map([["biopsyExcisionApp", app], ["docutisLanguage", langSelect]]);
  const findById = (n, id) => {
    if (n.id === id) return n;
    for (const c of n.children) {
      const hit = findById(c, id);
      if (hit) return hit;
    }
    return null;
  };
  const doc = {
    head: new Node("head"),
    documentElement: { lang },
    createElement: tag => new Node(tag),
    createElementNS: (ns, tag) => new Node(tag, ns),
    getElementById: id => byId.get(id) || findById(app, id)
  };
  const win = {
    document: doc,
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    }
  };
  win.window = win;
  const ctx = vm.createContext(win);
  return { ctx, app, doc, win };
}

test("biopsy-data.js and biopsy-app.js pass node --check", () => {
  execFileSync(process.execPath, ["--check", path.join(root, "biopsy-data.js")]);
  execFileSync(process.execPath, ["--check", path.join(root, "biopsy-app.js")]);
});

test("index.html links Biopsy & Excision in nav and keeps scripts lazy inside template", () => {
  const html = read("index.html");
  assert.match(html, /<a href="#biopsyExcisionModule" data-studio-nav="biopsyExcisionModule" data-en="Biopsy &amp; Excision" data-tr="Biyopsi ve Eksizyon" data-no-translate>Biopsy &amp; Excision<\/a>/);
  assert.match(html, /<section id="biopsyExcisionModule"[^>]*data-no-translate>/);
  assert.match(html, /<template id="biopsyScripts">[\s\S]*biopsy-data\.js\?v=[\s\S]*biopsy-app\.js\?v=[\s\S]*<\/template>/);
  const eager = html.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.doesNotMatch(eager, /biopsy-data\.js|biopsy-app\.js/);
});

function all(node, tag) {
  return [node, ...node.children.flatMap(child => all(child))].filter(n => !tag || n.tagName === tag);
}
function fire(node, event = "click", key) {
  assert.ok(node.eventListeners.has(event), event);
  node.eventListeners.get(event).forEach(fn => fn({key, preventDefault() {}}));
}
function mount(language = "en") {
  const {ctx, doc, app, win} = makeDom(language);
  for (const file of ["image-quarantine.js","biopsy-data.js","biopsy-app.js"]) vm.runInContext(read(file), ctx);
  const tabs = () => app.querySelectorAll('[role="tab"]');
  const select = i => fire(tabs()[i]);
  return {app, tabs, select, doc, data: win.DOCUTIS_BIOPSY_DATA, quarantine: win.DOCUTIS_QUARANTINE};
}

test("five pills use roving focus with arrow wrap, Home and End", () => {
  const {app,tabs} = mount();
  assert.deepEqual(tabs().map(n=>n.textContent), ["Plan & Risk","Anaesthesia & Procedures","Closure & Complications","Oncologic Surgery & Pathology","Cases & Pocket Card"]);
  assert.equal(all(app).filter(n=>n.getAttribute("role")==="tablist").length,1);
  for (const [key,expected] of [["ArrowLeft",4],["ArrowRight",0],["End",4],["Home",0],["ArrowRight",1]]) {
    fire(tabs().find(n=>n.getAttribute("tabindex")==="0"),"keydown",key);
    assert.deepEqual(tabs().filter(n=>n.getAttribute("aria-selected")==="true"),[tabs()[expected]]);
    const panel = all(app).find(n=>n.getAttribute("role")==="tabpanel");
    assert.equal(panel.getAttribute("aria-labelledby"),tabs()[expected].id);
  }
});

test("dose outputs respect weight, concentrations, caps and invalid input", () => {
  const {app,select} = mount();
  select(1);
  const [input, slider] = all(app,"INPUT");
  function dose(node,weight) {
    node.value = weight;
    fire(node,"input");
    return all(app,"TD").map(n=>n.textContent);
  }
  assert.deepEqual(dose(input,"50"),["225","22.5","225","11.25","350","35","350","17.5","100–125","40–50","150","75","300","30"]);
  assert.match(app.textContent,/Lidocaine 1% \+ epinephrine/);
  assert.deepEqual(dose(slider,"110"),["300","30","300","15","500","50","500","25","175","70","200","100","400","40"]);
  assert.equal(input.value,"110");
  assert.deepEqual(dose(input,"40.1").slice(0,4),["180.45","18.04","180.45","9.02"]);
  for (const w of ["", "NaN", "-5", "0", "201", "65.49"]) assert.deepEqual(dose(input,w),[]);
  assert.match(app.textContent,/LAST/);
  assert.match(app.textContent,/12 mL\/kg/);
});

test("all site selections replace four closure fields", () => {
  const {app,select} = mount();
  select(2);
  const [menu] = all(app,"SELECT");
  const times = ["3–5","3–5","7–10","10–14","7–10","10–14","10–14","14–21"];
  assert.equal(all(menu,"OPTION").length,times.length);
  times.forEach((days,i)=>{
    menu.value = String(i);
    fire(menu,"change");
    const fields = all(app,"DD").map(n=>n.textContent);
    assert.equal(fields.length,4);
    assert.ok(fields[0]);
    assert.match(fields[1],/\d-0/);
    assert.match(fields[2],/Reverse cutting/);
    assert.equal(fields[3],days);
  });
});

for (const lang of ["en","tr","de"]) {
  test(lang+" seven cases allow revision with feedback, rationale and source", () => {
    const {app,select,data} = mount(lang);
    select(4);
    const items = all(app).filter(n=>n.className==="options");
    assert.equal(items.length,7);
    const results = all(app).filter(n=>n.className==="result");
    [1,0,1,0,0,1,1].forEach((correct,i)=>{
      assert.equal(results[i].textContent,"");
      fire(items[i].children[1-correct]);
      assert.ok(results[i].textContent.startsWith(data.labels.no[lang]));
      fire(items[i].children[correct]);
      assert.ok(results[i].textContent.startsWith(data.labels.yes[lang]));
      assert.ok(results[i].textContent.includes(data.cases[i][2][lang].split("|")[3]));
      assert.equal(all(results[i],"SUP").length,1);
    });
    assert.ok(all(app).some(n=>n.id==="biopsyPocketCard"));
  });

  test(lang+" localized captions, sources and headings on every tab, no held image assigned", () => {
    const {app,select,doc,data,quarantine} = mount(lang);
    const foreign = {
      en:/\b(?:Haut|Gevşek|Kesi|Wundverschluss|Kaynaklar|Quellen|Lidocain|Lidokain)\b/i,
      de:/\b(?:sample|wound|closure|punch|bleeding|Kaynaklar|Dikiş|Lidocaine|Lidokain|Sources)\b/i,
      tr:/\b(?:sample|wound|closure|punch|bleeding|Haut|Lidocain|Lidocaine|Quellen|Sources)\b/i
    };
    const seen = [];
    for (let i=0;i<5;i++) {
      select(i);
      assert.doesNotMatch(app.textContent,foreign[lang]);
      const sources = app.children.at(-1);
      assert.equal(sources.tagName,"DETAILS");
      assert.equal(sources.children[0].textContent,data.labels.sources[lang]);
      assert.ok(!sources.open);
      const links = all(app,"SUP").flatMap(s=>all(s,"A"));
      assert.ok(links.length);
      for (const link of links) {
        assert.match(link.textContent,/^\d+$/);
        const item = doc.getElementById(link.getAttribute("href").slice(1));
        assert.match(item.children[0].getAttribute("href"),/^https:\/\//);
      }
      fire(links[0]);
      assert.equal(sources.open,true);
      for (const n of all(app).filter(n=>/^(H2|H3|SUMMARY)$/.test(n.tagName))) assert.equal(all(n,"SUP").length,0);
      for (const image of all(app,"IMG")) {
        const src = image.getAttribute("src");
        assert.ok(!quarantine.isHidden(src));
        const photo = Object.values(data.photos).find(p=>p.src===src);
        assert.ok(app.textContent.includes(photo.creator) && app.textContent.includes(photo.license));
        seen.push(src);
      }
      if (i===0 || i===2) assert.equal(all(app,"SVG").length,3);
    }
    assert.equal(seen.length,Object.values(data.photos).filter(p=>!quarantine.isHidden(p.src)).length);
    quarantine.list.hidden.forEach(src=>assert.ok(!seen.includes(src)));
  });
}

test("trilingual teaching strings have equivalent fields and no commercial names", () => {
  const {data} = mount();
  function verify(node) {
    if (!node || typeof node!=="object") return;
    if ("en" in node) {
      for (const locale of ["en","tr","de"]) {
        assert.ok(node[locale]?.trim());
        assert.equal(node[locale].split("|").length,node.en.split("|").length);
      }
      assert.notEqual(node.de,node.en);
      assert.notEqual(node.tr,node.en);
    } else Object.values(node).forEach(verify);
  }
  verify(data);
  assert.doesNotMatch(read("biopsy-data.js")+read("biopsy-app.js"),/\b(?:Xylocaine|Marcain|Marcaine|Naropin|Citanest|Eliquis|Pradaxa|Xarelto|Lixiana|Marcumar|Coumadin|Plavix|Aspirin|Ultracain)\b/i);
});

test("the printable reference and educational disclaimer are available from every tab", () => {
  const {select,doc,data} = mount();
  for (let i=0;i<5;i++) {
    select(i);
    const card = doc.getElementById("biopsyPocketCard");
    assert.equal(card.className, i===4 ? "" : "print-only");
    assert.ok(card.textContent.includes(data.labels.note.en));
  }
});
