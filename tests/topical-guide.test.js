"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const BRAND_RE = /\b(Efudix|Actikerall|Aldara|AKSUNIM|Zyclara|Klisyri|Solaraze|Solacutan|Ameluz|Metvix|Erivedge|Odomzo|Libtayo|Ecural|Elocom|Elocon|Dermoxin|Advantan|Dermatop|Fucidine|Protopic|Elidel|Soolantra|Skinoren|Scabioral|InfectoScab|Lamisil|Loceryl|Ciclopoli|Canesten|Daivobet|Enstilar|Enstillar|Terzolin|Epiduo|Dupixent|Humira|Cosentyx|Skyrizi|Roaccutan|Roaccutane|Tolak|Veregen|Aknemycin|octenisept|Axhidrox|InfectoPyoderm|Verrumal|Opzelura|Fastjekt|Quensyl|NYDA|InfectoPedicul|Tardocillin|Multilind|Diprosone|Nerisona|Nerisone|Betnesol|Alphosyl|Locoid|Eumovate|Trimovate|Synalar|Metosyn)\b/i;

function loadGuide() {
  const ctx = { window: {}, globalThis: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "topical-guide-data.js"), "utf8"), ctx);
  return ctx.window;
}

function walkStrings(value, visit, pathLabel) {
  if (typeof value === "string") visit(value, pathLabel);
  else if (Array.isArray(value)) value.forEach((item, idx) => walkStrings(item, visit, pathLabel + "[" + idx + "]"));
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) walkStrings(item, visit, pathLabel + "." + key);
  }
}

test("topical guide scripts stay out of the home first load", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const eager = html.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.doesNotMatch(eager, /topical-guide-data\.js|topical-guide-app\.js/);
  const tpl = html.match(/<template id="topicalGuideScripts">([\s\S]*?)<\/template>/);
  assert.ok(tpl);
  assert.match(tpl[1], /topical-guide-data\.js/);
  assert.match(tpl[1], /topical-guide-app\.js/);
  assert.match(html, /id="topicalGuideModule"/);
  assert.match(html, /href="#topicalGuideModule"/);
});

test("topical guide covers EN/TR/DE, Niedner classes, vehicles, safety and collapsed sources", () => {
  const data = loadGuide().DOCUTIS_TOPICAL_GUIDE;
  for (const lang of ["en", "tr", "de"]) {
    assert.ok(data.disclaimer[lang] && data.disclaimer[lang].length > 40, lang);
  }
  assert.ok(data.sources.length >= 6);
  const ids = new Set(data.sources.map(src => src.id));
  for (const src of data.sources) {
    assert.ok(src.citation.length > 20);
    assert.match(src.url, /^https:\/\//);
  }
  const classes = data.sections.find(section => section.id === "classes");
  assert.equal(classes.classes.length, 4);
  const inns = classes.classes.flatMap(row => row.inns);
  for (const inn of ["hydrocortisone", "prednicarbate", "methylprednisolone aceponate", "mometasone furoate", "clobetasol propionate"]) {
    assert.ok(inns.includes(inn), inn);
  }
  const vehicle = data.sections.find(section => section.id === "vehicle");
  assert.ok(vehicle.rows.length >= 5);
  const safety = data.sections.find(section => section.id === "safety");
  assert.ok(safety.items.length >= 5);
  for (const section of data.sections) {
    for (const lang of ["en", "tr", "de"]) {
      assert.ok(section.title[lang] && section.intro[lang], section.id + "." + lang);
      assert.doesNotMatch(section.title[lang], /\d/, "headings must not carry citation numbers");
    }
    assert.ok(section.sourceIds.every(id => ids.has(id)));
  }
  const app = fs.readFileSync(path.join(root, "topical-guide-app.js"), "utf8");
  assert.match(app, /topicalSourcesDetails/);
  assert.match(app, /details\.open = true/);
});

test("topical guide public copy uses INN names and no brand names", () => {
  const win = loadGuide();
  const hits = [];
  walkStrings(win.DOCUTIS_TOPICAL_GUIDE, (text, label) => {
    if (label.includes("sources") || label.includes("citation") || label.includes("url")) return;
    const match = text.match(BRAND_RE);
    if (match) hits.push(label + ": " + match[0]);
  }, "guide");
  const app = fs.readFileSync(path.join(root, "topical-guide-app.js"), "utf8");
  const appHit = app.match(BRAND_RE);
  if (appHit) hits.push("app: " + appHit[0]);
  assert.deepEqual(hits, []);
});

test("FTU calculator math matches published adult and child charts", () => {
  const api = loadGuide().DOCUTIS_TOPICAL_FTU;
  const adultMaleFace = api.calculate({
    ageBand: "adult", sex: "male",
    areas: [{ id: "faceNeck" }],
    applicationsPerDay: 1, days: 1
  });
  assert.equal(adultMaleFace.ftu, 2.5);
  assert.equal(adultMaleFace.gramsPerFtu, 0.5);
  assert.equal(adultMaleFace.grams, 1.3);

  const adultFemaleArms = api.calculate({
    ageBand: "adult", sex: "female",
    areas: [{ id: "arm", count: 2 }],
    applicationsPerDay: 2, days: 7
  });
  assert.equal(adultFemaleArms.ftu, 6);
  assert.equal(adultFemaleArms.gramsPerFtu, 0.4);
  assert.equal(adultFemaleArms.grams, 33.6);

  const child = api.calculate({
    ageBand: "6-10y", sex: "male",
    areas: [{ id: "faceNeck" }, { id: "armHand", count: 2 }, { id: "trunkFront" }],
    applicationsPerDay: 2, days: 14
  });
  assert.equal(child.ftu, 10.5);
  assert.equal(child.gramsPerFtu, 0.5);
  assert.equal(child.grams, 147);

  assert.throws(() => api.calculate({ ageBand: "adult", areas: [{ id: "armHand" }], applicationsPerDay: 1, days: 1 }));
  assert.throws(() => api.calculate({ ageBand: "adult", areas: [{ id: "faceNeck" }], applicationsPerDay: 0, days: 1 }));
});

test("FTU body-area labels render cleanly in EN, TR and DE without language mixing", () => {
  function makeNode(tag) {
    return {
      tagName: tag.toUpperCase(), className: "", textContent: "", value: "", checked: false,
      children: [], attrs: {}, listeners: {},
      setAttribute(k, v) { this.attrs[k] = v; },
      appendChild(child) { this.children.push(child); return child; },
      replaceChildren() { this.children = []; },
      addEventListener(ev, fn) { this.listeners[ev] = fn; }
    };
  }
  function collectText(node, out = []) {
    if (node.textContent) out.push(node.textContent);
    for (const child of node.children) collectText(child, out);
    return out;
  }
  const expected = {
    en: { must: ["Left arm · 3 FTU", "Right arm · 3 FTU", "Face and neck · 2.5 FTU"], forbid: /\b(Sol|Sağ|Links:|Rechts:|kol|Arm)\b/ },
    tr: { must: ["Sol kol · 3 FTU", "Sağ kol · 3 FTU", "Yüz ve boyun · 2,5 FTU"], forbid: /\b(Left|Right|Links:|Rechts:|arm|Arm)\b/ },
    de: { must: ["Links: Arm · 3 FTU", "Rechts: Arm · 3 FTU", "Gesicht und Hals · 2,5 FTU"], forbid: /\b(Left|Right|Sol|Sağ|kol|hand)\b/ }
  };
  for (const [lang, check] of Object.entries(expected)) {
    const appRoot = makeNode("div");
    const head = makeNode("head");
    const doc = {
      documentElement: { lang },
      head,
      getElementById(id) { return id === "topicalGuideApp" ? appRoot : null; },
      createElement(tag) { return makeNode(tag); }
    };
    const win = { document: doc, addEventListener() {} };
    const ctx = { window: win, globalThis: win, document: doc };
    vm.runInNewContext(fs.readFileSync(path.join(root, "topical-guide-data.js"), "utf8"), ctx);
    vm.runInNewContext(fs.readFileSync(path.join(root, "topical-guide-app.js"), "utf8"), ctx);
    const texts = collectText(appRoot);
    const areaLabels = texts.filter(text => text.endsWith(" FTU"));
    for (const label of check.must) assert.ok(areaLabels.includes(label), `${lang} missing ${label}`);
    for (const label of areaLabels) assert.doesNotMatch(label, check.forbid, `${lang} mixed language in ${label}`);
  }
});
