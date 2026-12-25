"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const BRAND_RE = /\b(Efudix|Aldara|Dermoxin|Advantan|Protopic|Elidel|Lamisil|Daivobet|Enstilar)\b/i;

function loadTrees() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "decision-trees-data.js"), "utf8"), ctx);
  return ctx.window.DOCUTIS_DECISION_TREES;
}

function collectHrefs(html) {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
}

test("decision-tree scripts stay out of the home first load", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const eager = html.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.doesNotMatch(eager, /decision-trees-data\.js|decision-trees-app\.js/);
  const tpl = html.match(/<template id="decisionTreeScripts">([\s\S]*?)<\/template>/);
  assert.ok(tpl);
  assert.match(tpl[1], /decision-trees-data\.js/);
  assert.match(tpl[1], /decision-trees-app\.js/);
  assert.match(html, /id="decisionTreesModule"/);
});

test("four decision trees have intact graphs, reachable results and no orphan nodes", () => {
  const data = loadTrees();
  assert.equal(data.trees.length, 4);
  const expected = ["scaly-plaque", "bullous", "alopecia", "melanonychia"];
  assert.deepEqual([...data.trees.map(tree => tree.id)], expected);
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const ids = new Set(collectHrefs(html));
  const conditions = new Set();
  for (const file of ["data.js", "outpatient-data.js"]) {
    const text = fs.readFileSync(path.join(root, file), "utf8");
    for (const match of text.matchAll(/id: "([^"]+)"/g)) conditions.add(match[1]);
  }

  for (const tree of data.trees) {
    for (const lang of ["en", "tr", "de"]) {
      assert.ok(tree.title[lang] && tree.lead[lang], tree.id + "." + lang);
      assert.doesNotMatch(tree.title[lang], /\d/);
    }
    assert.ok(tree.nodes[tree.start], tree.id + " start");
    const seen = new Set();
    const stack = [tree.start];
    while (stack.length) {
      const id = stack.pop();
      if (seen.has(id)) continue;
      seen.add(id);
      const node = tree.nodes[id];
      assert.ok(node, tree.id + " missing " + id);
      if (node.type === "question") {
        assert.ok(node.choices.length >= 2, id);
        for (const choice of node.choices) {
          assert.ok(tree.nodes[choice.next], tree.id + " dead link " + choice.next);
          stack.push(choice.next);
        }
      } else {
        assert.equal(node.type, "result");
        assert.ok(node.differential.length >= 2);
        assert.ok(node.redFlags.length >= 1);
        assert.ok(node.actions.length >= 1);
        for (const link of node.links || []) {
          if (link.href.startsWith("#")) assert.ok(ids.has(link.href.slice(1)), link.href);
          const condition = (link.href.match(/condition=([^&]+)/) || [])[1];
          if (condition) assert.ok(conditions.has(condition), condition);
        }
      }
    }
    assert.deepEqual(Object.keys(tree.nodes).filter(id => !seen.has(id)), [], tree.id + " orphans");
    const results = Object.values(tree.nodes).filter(node => node.type === "result");
    assert.ok(results.length >= 2, tree.id);
  }
});

test("decision-tree copy is complete in EN/TR/DE and free of brand names", () => {
  const data = loadTrees();
  const hits = [];
  function check(obj, label) {
    if (!obj || typeof obj !== "object") return;
    if (obj.en || obj.tr || obj.de) {
      for (const lang of ["en", "tr", "de"]) {
        assert.ok(typeof obj[lang] === "string" && obj[lang].trim().length > 0, label + "." + lang);
        const match = obj[lang].match(BRAND_RE);
        if (match) hits.push(label + "." + lang + ": " + match[0]);
      }
      return;
    }
    if (Array.isArray(obj)) obj.forEach((item, idx) => check(item, label + "[" + idx + "]"));
    else for (const [key, value] of Object.entries(obj)) {
      if (key === "sources" || key === "citation" || key === "url" || key === "href" || key === "id" || key === "next" || key === "start" || key === "type") continue;
      check(value, label + "." + key);
    }
  }
  check(data.disclaimer, "disclaimer");
  data.trees.forEach(tree => check(tree, tree.id));
  assert.deepEqual(hits, []);
  const app = fs.readFileSync(path.join(root, "decision-trees-app.js"), "utf8");
  assert.match(app, /backStep/);
  assert.match(app, /Reset/);
  assert.match(app, /treeSourcesDetails/);
});

test("decision-tree shortened breadcrumb trail renders cleanly in EN, TR and DE without language mixing", () => {
  function makeNode(tag) {
    return {
      tagName: tag.toUpperCase(), className: "", textContent: "",
      children: [], attrs: {}, listeners: {},
      setAttribute(k, v) { this.attrs[k] = v; },
      appendChild(child) { this.children.push(child); return child; },
      replaceChildren() { this.children = []; },
      addEventListener(ev, fn) { this.listeners[ev] = fn; },
      focus() {},
      querySelector(sel) {
        const classes = sel.split(",").map(s => s.trim().replace(/^\./, ""));
        const stack = [...this.children];
        while (stack.length) {
          const cur = stack.shift();
          if (classes.some(c => cur.className.split(/\s+/).includes(c))) return cur;
          stack.push(...cur.children);
        }
        return null;
      }
    };
  }
  function findAll(node, cls, out = []) {
    if (node.className.split(/\s+/).includes(cls)) out.push(node);
    for (const child of node.children) findAll(child, cls, out);
    return out;
  }
  const appRoot = makeNode("div");
  const head = makeNode("head");
  const langSelect = makeNode("select");
  const doc = {
    documentElement: { lang: "en" },
    head,
    getElementById(id) {
      if (id === "decisionTreesApp") return appRoot;
      if (id === "docutisLanguage") return langSelect;
      return null;
    },
    createElement(tag) { return makeNode(tag); }
  };
  const win = { document: doc, addEventListener() {} };
  const ctx = { window: win, globalThis: win, document: doc };
  vm.runInNewContext(fs.readFileSync(path.join(root, "decision-trees-data.js"), "utf8"), ctx);
  vm.runInNewContext(fs.readFileSync(path.join(root, "decision-trees-app.js"), "utf8"), ctx);

  // Open first tree and select first choice
  const cards = findAll(appRoot, "nail-card");
  assert.equal(cards.length, 4);
  cards[0].listeners.click();
  const choices = findAll(appRoot, "clinic-tool-choice");
  assert.ok(choices.length >= 2);
  choices[0].listeners.click();

  const checks = {
    en: { start: "Start", forbid: /\b(Başlangıç|Bisherige|Skala|Evet|Hayır|Ja|Nein)\b/ },
    tr: { start: "Başlangıç", forbid: /\b(Start|Choices|Yes|No|Ja|Nein)\b/ },
    de: { start: "Start", forbid: /\b(Başlangıç|Choices|Yes|No|Evet|Hayır)\b/ }
  };
  for (const [lang, rule] of Object.entries(checks)) {
    doc.documentElement.lang = lang;
    langSelect.listeners.change();
    const crumbs = findAll(appRoot, "clinic-tool-crumb").map(n => n.textContent);
    assert.equal(crumbs.length, 2, lang);
    assert.equal(crumbs[0], rule.start, lang);
    assert.match(crumbs[1], / — /, lang);
    const [prefix] = crumbs[1].split(" — ");
    assert.ok(prefix.length <= 43, `${lang} breadcrumb prefix too long: ${prefix}`);
    assert.doesNotMatch(crumbs[1], rule.forbid, `${lang} mixed language in ${crumbs[1]}`);
  }
});
