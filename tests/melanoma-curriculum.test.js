const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { loadCaseData, validateCaseData, caseFingerprint } = require("../scripts/case");

const root = path.join(__dirname, "..");
const PILOTS = [
  "case-acral-melanoma-plantar",
  "case-bcc-nodular-dermoscopy",
  "case-bcc-pigmented-dermoscopy",
  "case-ak-field-hand",
  "case-scc-ak-paraspinal"
];

test("melanoma curriculum keeps prior melanoma cases and does not use a melanoma-share floor", () => {
  const data = loadCaseData();
  assert.doesNotThrow(() => validateCaseData(data));
  const curriculum = data.curriculum;
  assert.equal(curriculum.id, "melanoma-clinical-case-academy");
  assert.equal(curriculum.levels.length, 5);
  assert.equal(curriculum.levels.map(level => level.level).join(","), "1,2,3,4,5");
  const skillIds = new Set(curriculum.skills.map(skill => skill.id));
  assert.equal(curriculum.entries.length, 67);
  const melanoma = curriculum.entries.filter(entry => entry.spectrum === "melanoma");
  const mimics = curriculum.entries.filter(entry => entry.spectrum === "mimic");
  assert.equal(melanoma.length, 39);
  assert.equal(mimics.length, 28);
  const priorMelanoma = ["case-g18-01","case-g18-02","case-g18-03","case-g18-04","case-acral-melanoma-plantar","case-g18-05","case-g18-06","case-g18-07","case-g18-10","case-g18-11","case-g18-09","case-g18-08","case-g18-12"];
  for (const id of priorMelanoma) assert.ok(melanoma.some(entry => entry.caseId === id), id);
  const share = melanoma.length / curriculum.entries.length;
  assert.ok(share < 0.6, share);
  for (const entry of curriculum.entries) {
    entry.skillIds.forEach(id => assert.ok(skillIds.has(id), id));
    assert.ok(data.cases.some(item => item.id === entry.caseId));
  }
  const academyCases = data.cases.filter(item => item.academy);
  assert.equal(academyCases.length, 46);
  assert.equal(data.cases.length, 229);
  for (const item of academyCases) {
    assert.equal(item.reviewStatus, "clinician review required");
    assert.equal(item.clinicalReview, null);
    if (item.id.startsWith("case-g25-") || (/^case-g2[67]-/.test(item.id) && item.diagnosticGroundTruth.confirmationMethod === "histopathology")) {
      assert.equal(item.diagnosticGroundTruth.confirmationMethod, "histopathology", item.id);
      assert.ok(["figure_caption", "case_text", "article_methods"].includes(item.diagnosticGroundTruth.histopathologySource), item.id);
    } else {
      assert.notEqual(item.diagnosticGroundTruth.confirmationMethod, "histopathology");
    }
    assert.match(item.managementBrief, /review required/i);
    assert.ok(item.patterns.every(pattern => pattern.specificityNote));
    if (item.academy.level >= 4) assert.ok(item.whyNot.length >= 2);
    assert.doesNotMatch(item.id, /melanoma|carcinoma|keratoacanthoma|nevus/i);
    assert.doesNotMatch(item.slug, /melanoma|carcinoma|keratoacanthoma|nevus/i);
    assert.equal(item.images[0].patientIdentifiable, false);
    assert.ok(["CC BY 4.0", "CC BY 3.0", "CC BY-SA 4.0", "CC0 1.0", "Public domain"].includes(item.images[0].license));
  }
  const outside = data.cases.filter(item => !curriculum.entries.some(entry => entry.caseId === item.id)).map(item => item.id);
  assert.equal(outside.filter(id => !id.startsWith("case-x20261203-") && !id.startsWith("case-s20261204-") && !/^case-(?:[dim]20261224|[ep]20261225)-/.test(id)).slice().sort().join("|"), "case-ak-field-hand|case-b20261130-01|case-b20261130-04|case-b20261130-05|case-b20261202-01|case-b20261202-02|case-b20261202-03|case-b20261202-04|case-b20261202-05|case-b20261202-06|case-b20261202-07|case-b20261202-08|case-b20261202-09|case-b20261202-10|case-b20261202-11|case-b20261202-12|case-b20261202-13|case-b20261202-14|case-b20261202-15|case-b20261202-16|case-b20261202-17|case-b20261202-18|case-b20261203-01|case-b20261203-02|case-b20261203-03|case-b20261203-04|case-b20261203-05|case-b20261203-06|case-b20261203-07|case-b20261203-08|case-b20261203-09|case-b20261203-10|case-b20261203-11|case-b20261203-12|case-b20261203-13|case-b20261203-14|case-b20261203-15|case-b20261203-16|case-b20261203-17|case-b20261203-18|case-b20261203-19|case-b20261203-20|case-b20261203-21|case-b20261203-22|case-g29-01|case-g30-01|case-g30-02|case-g31-01|case-g32-01|case-g33-01|case-scc-ak-paraspinal|case-t20261203-01|case-t20261203-02|case-t20261203-03|case-t20261203-04|case-t20261203-05");
});

test("pilot case payloads keep their pre-Goal-18 fingerprints", () => {
  const data = loadCaseData();
  const status = JSON.parse(fs.readFileSync(path.join(root, "review-status.json"), "utf8"));
  for (const id of PILOTS) {
    const item = data.cases.find(entry => entry.id === id);
    assert.equal(item.academy, undefined);
    const published = status.assets.find(asset => asset.assetType === "case" && asset.id === id);
    assert.equal(caseFingerprint(item), published.currentFingerprint);
    assert.equal(published.status, "review required");
  }
});

test("Learn Melanoma pathway orders the next case and keeps teacher filters closed", () => {
  const document = {
    activeElement: null,
    createElement(tag) {
      return {
        tagName: String(tag).toUpperCase(),
        children: [],
        attributes: {},
        className: "",
        textContent: "",
        style: {},
        hidden: false,
        disabled: false,
        open: false,
        value: "",
        tabIndex: 0,
        listeners: {},
        appendChild(child) { this.children.push(child); return child; },
        replaceChildren(...children) { this.children = []; children.forEach(child => this.appendChild(child)); },
        setAttribute(name, value) { this.attributes[name] = String(value); },
        getAttribute(name) { return this.attributes[name]; },
        addEventListener(type, listener) { (this.listeners[type] ||= []).push(listener); },
        dispatch(type) {
          const event = { type, target: this, preventDefault() {} };
          for (const listener of this.listeners[type] || []) listener(event);
        },
        focus() {}
      };
    },
    createTextNode(text) { return { nodeType: 3, textContent: String(text), children: [] }; },
    getElementById(id) { return id === "caseApp" ? document.root : null; }
  };
  document.root = document.createElement("div");
  function Option(text, value) {
    const option = document.createElement("option");
    option.textContent = String(text);
    option.value = value == null ? "" : String(value);
    return option;
  }
  const context = { window: {}, document, Option };
  for (const file of ["data.js", "case-data.js", "case-batches.js", "review-status.js", "oss-feedback.js", "review-ui.js", "case-app.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  function walk(node, visit) {
    visit(node);
    for (const child of node.children || []) walk(child, visit);
  }
  function text(node) {
    const own = !node.children || node.children.length === 0 ? (node.textContent || "") : "";
    return [own, ...(node.children || []).map(text)].join(" ");
  }
  function find(predicate) {
    const found = [];
    walk(document.root, node => { if (predicate(node)) found.push(node); });
    return found;
  }
  const teacher = find(node => node.tagName === "DETAILS")[0];
  assert.equal(teacher.open, false);
  assert.match(text(document.root), /229 cases shown/);
  const pathway = find(node => node.tagName === "BUTTON" && node.getAttribute("aria-label") === "Learn Melanoma pathway")[0];
  pathway.dispatch("click");
  assert.match(text(document.root), /67 cases shown/);
  assert.doesNotMatch(text(document.root), /Field change on the dorsum of the hand/);
  const first = find(node => node.tagName === "BUTTON" && node.getAttribute("aria-label") === "Start case: Dark lesion thicker on one side")[0];
  first.dispatch("click");
  assert.match(text(document.root), /First impression/);
  assert.match(text(document.root), /Not a device output/);
  const suspicious = find(node => node.tagName === "BUTTON" && node.textContent === "Suspicious")[0];
  suspicious.dispatch("click");
  assert.equal(find(node => node.tagName === "BUTTON" && node.textContent === "Suspicious")[0].getAttribute("aria-pressed"), "true");
  for (let step = 2; step <= 4; step += 1) {
    find(node => node.getAttribute && node.getAttribute("aria-label") === `${step}. ${["", "", "Observe", "Differential", "Reveal", "Review"][step]}, step ${step} of 5`)[0].dispatch("click");
  }
  find(node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0].dispatch("click");
  find(node => node.getAttribute && node.getAttribute("aria-label") === "5. Review, step 5 of 5")[0].dispatch("click");
  const view = text(document.root);
  assert.match(view, /Cutaneous melanoma/);
  assert.match(view, /Management brief/);
  assert.match(view, /Review required/);
  assert.match(view, /Your first impression was Suspicious/);
  assert.match(view, /not scored/);
  const next = find(node => node.tagName === "BUTTON" && node.textContent === "Next curriculum case: Dark lesion with an uneven edge")[0];
  assert.ok(next);
  next.dispatch("click");
  assert.match(text(document.root), /Dark lesion with an uneven edge/);
  assert.doesNotMatch(text(document.root), /Diagnosis revealed/);
});
