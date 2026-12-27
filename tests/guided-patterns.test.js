"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {loadPatternData} = require("../scripts/pattern");

function element(tag) {
  return {
    tag, children:[], attrs:{},
    setAttribute(key,value) { this.attrs[key] = String(value); },
    appendChild(child) { this.children.push(child); },
    append(...children) { this.children.push(...children); }
  };
}
const document = {createElement:element, createElementNS:(ns,tag) => element(tag)};
const registry = loadPatternData();
const window = {DOCUTIS_PATTERNS:registry};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"..","guided-patterns.js"),"utf8"),{window,document});
const lib = window.GUIDED_PATTERNS;
const flatten = n => [n,...n.children.flatMap(flatten)];

test("guided cards use canonical dermoscopic records and withhold diagnosis-bearing references during practice", () => {
  assert.equal(new Set(lib.ids).size,10);
  for (const id of lib.ids) {
    const pattern = registry.patterns.find(p=>p.id===id);
    assert.equal(pattern.modality,"dermoscopic");
    assert.equal(lib.label(id,"en"),pattern.displayName);
    assert.equal(lib.label(id,"de"),pattern.displayNameDe);
    assert.notEqual(lib.label(id,"tr"),pattern.displayName);
    const hints = new Set();
    for (const lang of ["en","de","tr"]) {
      const card = lib.card(id,lang);
      assert.equal(card.tag,"details");
      assert.equal(card.children[0].tag,"summary");
      const nodes = flatten(card);
      assert.ok(nodes.some(node=>node.textContent===lib.label(id,lang)));
      assert.ok(!nodes.some(node=>node.tag==="a" || node.tag==="img" || node.tag==="image"));
      const hint = nodes.find(node=>node.tag==="p").textContent;
      assert.ok(hint.length>35);
      assert.doesNotMatch(hint,/melanom|carcinom|karzinom|nev[uü]s/i);
      hints.add(hint);
      const links = flatten(lib.card(id,lang,true)).filter(n=>n.tag==="a");
      assert.ok(links.length);
      assert.ok(links.every(a=>pattern.sourceIds.some(key=>registry.sources[key].url===a.href)));
    }
    assert.equal(hints.size,3);
  }
});

test("guided SVGs have independent local IDs on repeat render and never fetch photographs", () => {
  const seen = new Set();
  for (const id of [...lib.ids,...lib.ids]) {
    const svg = lib.icon(id);
    assert.equal(svg.attrs["aria-hidden"],"true");
    const nodes = flatten(svg);
    const refs = nodes.map(n=>n.attrs.id).filter(Boolean);
    for (const ref of refs) {
      assert.ok(!seen.has(ref));
      seen.add(ref);
    }
    assert.ok(nodes.some(n=>n.tag==="path" || n.tag==="circle" && n.attrs.r<15));
    for (const n of nodes) {
      assert.ok(!n.href && !n.attrs.href);
      for (const attr of Object.values(n.attrs)) {
        assert.doesNotMatch(attr,/NaN|undefined|https?:/);
        if (attr.startsWith("url(")) assert.ok(refs.includes(attr.slice(5,-1)));
      }
    }
  }
  assert.equal(lib.icon("unknown").children.length,0);
  assert.equal(lib.label("__proto__","de"),"Andere Struktur");
});
