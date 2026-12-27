"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const workflow = require("../guided-workflow.js");
const regions = require("../guided-regions.js");
const createHistory = require("../learning-history.js");

function loadGuidedFixture() {
  const w = {};
  const element = tag => ({
    tag, children: [], attrs: {},
    setAttribute(k, v) { this.attrs[k] = String(v); },
    appendChild(c) { this.children.push(c); },
    append(...c) { this.children.push(...c); }
  });
  const doc = { createElement: element, createElementNS: (_ns, tag) => element(tag) };
  const ctx = vm.createContext({ window: w, document: doc });
  const read = f => fs.readFileSync(path.join(root, f), "utf8");
  const run = f => vm.runInContext(read(f), ctx, { filename: f });
  for (const f of ["case-index", "image-quarantine", "pattern-data", "guided-data",
    "guided-patterns", "guided-workflow", "case-prose-locale", "german-case-locale"]) {
    run(f + ".js");
  }
  w.DOCUTIS_LOAD_CASE_RECORD = async id => {
    const entry = w.DOCUTIS_CASE_INDEX.cases.find(c => c.id === id);
    if (!w.DOCUTIS_CASE_DETAILS?.[id]) run("case-chunks/" + entry.chunk + ".js");
    return w.DOCUTIS_CASE_DETAILS[id];
  };
  return w;
}

test("location-specific branching selects pathways A-E from anatomical metadata and pigmentation only", () => {
  const { siteGroupFromMetadata } = require("../guided-data.js");
  assert.equal(siteGroupFromMetadata("Face, periorbital region"), "facial");
  assert.equal(siteGroupFromMetadata("Volar fingertip, acral skin"), "acral");
  assert.equal(siteGroupFromMetadata("Palmar crease of the left fifth digit, palm side"), "acral");
  assert.equal(siteGroupFromMetadata("Fingernail, nail unit"), "nail");
  assert.equal(siteGroupFromMetadata("Great toe, nail unit"), "nail");
  assert.equal(siteGroupFromMetadata("Right thigh"), "general");
  assert.equal(siteGroupFromMetadata(""), "general");
  assert.equal(siteGroupFromMetadata(null), "general");

  assert.equal(workflow.detectPathway("general", undefined), "pigmented");
  assert.equal(workflow.detectPathway("general", "yes"), "pigmented");
  assert.equal(workflow.detectPathway("general", "no"), "non_pigmented");
  assert.equal(workflow.detectPathway("facial", "yes"), "facial");
  assert.equal(workflow.detectPathway("acral", "yes"), "acral");
  assert.equal(workflow.detectPathway("nail", "yes"), "nail");

  // Facial pathway must never ask nail or acral questions.
  const facial = workflow.getSteps("facial", "yes", "en");
  assert.ok(facial.steps.length >= 3 && facial.steps.length <= 6);
  for (const s of facial.steps) {
    assert.doesNotMatch(s.question, /nail plate|palms and soles|parallel ridge/i);
  }
  // General trunk pathway must never ask acral or nail questions.
  const general = workflow.getSteps("general", "yes", "en");
  assert.ok(general.steps.length >= 3 && general.steps.length <= 6);
  for (const s of general.steps) {
    assert.doesNotMatch(s.question, /nail plate|palms and soles|follicular opening/i);
  }
  // Non-pigmented pathway focuses on vessels & white structures.
  const pink = workflow.getSteps("general", "no", "en");
  assert.equal(pink.pathway, "non_pigmented");
  assert.ok(pink.steps.some(s => s.id === "vessel_morphology"));
  assert.ok(pink.steps.some(s => s.id === "white_structures"));
});

test("step-by-step progression, previous-step navigation, and state preservation", () => {
  const flow = workflow.getSteps("acral", undefined, "en");
  const state = { subStep: 0, answers: {}, signs: {} };

  // Step 0: answer "no" to hemorrhagic area
  state.answers[flow.steps[0].id] = "no";
  workflow.syncStepToSigns(flow.steps[0], "no", state.signs);
  state.subStep = 1;

  // Step 1: answer "furrow" on ridges vs furrows
  state.answers[flow.steps[1].id] = "furrow";
  workflow.syncStepToSigns(flow.steps[1], "furrow", state.signs);
  state.subStep = 2;

  // Navigate back to Step 1 and Step 0 — previous selections remain intact.
  state.subStep = 1;
  assert.equal(state.answers[flow.steps[1].id], "furrow");
  assert.equal(state.signs["parallel-furrow-pattern"], 0);
  state.subStep = 0;
  assert.equal(state.answers[flow.steps[0].id], "no");
  assert.equal(state.signs["hemorrhagic-structureless-area"], 1);
});

test("diagnosis leakage prevention across all pathways, questions, and 27 schematics in EN/TR/DE", () => {
  const w = loadGuidedFixture();
  const lib = w.GUIDED_PATTERNS;
  const diagPattern = /melanom|carcinom|karzinom|nev[uü]s|nävus|lentigo maligna|haematoma|hematom|onychomykos|onikomikoz/i;

  assert.ok(lib.allIds.length >= 25, "expanded schematic library should have >= 25 original diagrams");
  for (const id of lib.allIds) {
    for (const lang of ["en", "tr", "de"]) {
      const tip = lib.tip(id, lang);
      assert.ok(tip.length > 20, `${id} (${lang}) missing tip`);
      assert.doesNotMatch(tip, diagPattern, `${id} (${lang}) tip leaks diagnosis`);
      assert.doesNotMatch(lib.label(id, lang), diagPattern, `${id} (${lang}) label leaks diagnosis`);
    }
    const svg = lib.icon(id);
    assert.ok(svg.children.length > 0, `${id} SVG must render shapes`);
  }

  for (const site of ["general", "facial", "acral", "nail"]) {
    for (const pig of ["yes", "no"]) {
      for (const lang of ["en", "tr", "de"]) {
        const flow = workflow.getSteps(site, pig, lang);
        for (const s of flow.steps) {
          assert.doesNotMatch(s.title, diagPattern, `${site}/${s.id}/${lang} title leaks`);
          assert.doesNotMatch(s.question, diagPattern, `${site}/${s.id}/${lang} question leaks`);
          assert.doesNotMatch(s.why, diagPattern, `${site}/${s.id}/${lang} explanation leaks`);
        }
      }
    }
  }
});

test("unknown versus absent findings: never classify undocumented or uncertain items as mistakes", () => {
  const result = workflow.evaluateStructures(
    ["atypical-pigment-network", "polymorphous-vessels", "parallel-furrow-pattern", "fibrillar-pattern"],
    {
      "atypical-pigment-network": 0, // seen -> recognised
      "polymorphous-vessels": 1,     // not seen -> missed
      "parallel-furrow-pattern": 2,  // unsure -> uncertain (NOT missed)
      // fibrillar-pattern omitted -> unanswered (NOT missed)
      "shiny-white-lines": 0         // undocumented -> unassessed (NOT wrong/absent)
    }
  );
  assert.deepEqual(result.recognised, ["atypical-pigment-network"]);
  assert.deepEqual(result.missed, ["polymorphous-vessels"]);
  assert.deepEqual(result.uncertain, ["parallel-furrow-pattern"]);
  assert.deepEqual(result.unanswered, ["fibrillar-pattern"]);
  assert.deepEqual(result.unassessed, ["shiny-white-lines"]);
});

test("optional histopathology and missing annotation fallback across all 10 pilot cases in EN/TR/DE", async () => {
  const w = loadGuidedFixture();
  const { ids, load } = w.DOCUTIS_GUIDED_DATA;
  for (const id of ids) {
    const en = await load(id, "en");
    const tr = await load(id, "tr");
    const de = await load(id, "de");
    assert.equal(en.histopathology, null, `${id} has no histopathology image and loads cleanly without one`);
    assert.equal(en.regions.length, 0, `${id} has no fabricated regions`);
    assert.ok(["general", "facial", "acral", "nail"].includes(en.siteGroup));
    assert.ok(en.anatomicalSite.length > 0);
    assert.ok(tr.anatomicalSite.length > 0 && tr.anatomicalSite !== en.anatomicalSite, `${id} TR site translated`);
    assert.ok(de.anatomicalSite.length > 0 && de.anatomicalSite !== en.anatomicalSite, `${id} DE site translated`);
    // Stage 2 candidates are deterministically sorted and include all documented clearly_visible structures
    const cands = workflow.stage2Candidates(en.siteGroup, "yes", en.structures);
    assert.deepEqual(cands, [...cands].sort(), "Stage 2 candidates must be alphabetically sorted to avoid order leakage");
    for (const s of en.structures) {
      assert.ok(cands.includes(s.id), `${id} Stage 2 candidates must include documented structure ${s.id}`);
    }
  }
});

test("zoom and marker alignment helpers compute exact natural-pixel anchors", () => {
  assert.deepEqual(regions.annotationAnchor({ type: "point", x: 120, y: 240 }), [120, 240]);
  assert.deepEqual(regions.annotationAnchor({ type: "arrow", x1: 10, y1: 10, x2: 300, y2: 150 }), [300, 150]);
  assert.deepEqual(regions.annotationAnchor({ type: "polygon", points: [[0, 0], [100, 0], [100, 100], [0, 100]] }), [50, 50]);
  assert.equal(regions.annotationAnchor({ type: "unknown" }), null);
});

test("guided reveal isolates cases from blind assessment statistics", () => {
  const map = new Map();
  const storage = {
    getItem: k => map.has(k) ? map.get(k) : null,
    setItem: (k, v) => map.set(k, String(v))
  };
  const history = createHistory(storage);
  assert.equal(history.status("case-g25-01").blind, true);
  history.expose("case-g25-01", "case");
  assert.equal(history.status("case-g25-01").exposed, true);
  assert.equal(history.status("case-g25-01").blind, false);
});

test("guided.html and guided.css enforce photographic integrity and no gamification", () => {
  const html = fs.readFileSync(path.join(root, "guided.html"), "utf8");
  const css = fs.readFileSync(path.join(root, "guided.css"), "utf8");
  const js = fs.readFileSync(path.join(root, "guided.js"), "utf8");
  assert.match(html, /meta name="color-scheme" content="light dark"/);
  assert.match(html, /viewport-fit=cover/);
  assert.match(html, /guided-workflow\.js/);
  assert.match(css, /img\s*\{\s*filter:\s*none\s*!important/);
  assert.doesNotMatch(js, /\bXP\b|experience points|reward badge|daily streak/i);
});
