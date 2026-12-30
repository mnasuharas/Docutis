const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const {
  caseFingerprint, loadCaseData, validateCaseData, allowedLicenses
} = require("../scripts/case");
const { buildPublicStatus, buildAssets } = require("../scripts/review-governance");

const root = path.join(__dirname, "..");

test("case registry validates unique IDs, disease links, provenance and local assets", () => {
  const cases = loadCaseData();
  assert.equal(cases.schemaVersion, 1);
  assert.ok(cases.cases.length >= 3);
  assert.doesNotThrow(() => validateCaseData(cases));
  const ids = new Set();
  for (const item of cases.cases) {
    assert.ok(!ids.has(item.id));
    ids.add(item.id);
    assert.equal(item.reviewStatus, "clinician review required");
    assert.equal(item.clinicalReview, null);
    assert.ok(item.observations.length >= 2);
    assert.ok(item.differentials.length >= 1);
    assert.ok(item.diseaseId);
    for (const image of item.images) {
      assert.ok(allowedLicenses.has(image.license));
      assert.equal(image.sourceVerificationStatus, "verified");
      assert.equal(image.patientIdentifiable, false);
      assert.ok(fs.existsSync(path.join(root, image.src)));
      assert.notEqual(image.license, "Project-owned");
    }
    assert.ok(/^sha256-v1:[0-9a-f]{64}$/.test(caseFingerprint(item)));
  }
});

test("case fingerprints ignore metadata check dates and review fields", () => {
  const item = structuredClone(loadCaseData().cases[0]);
  const base = caseFingerprint(item);
  item.images[0].metadataCheckedAt = "2099-01-01";
  item.images[0].accessDate = "2099-01-01";
  item.reviewStatus = "clinician review required";
  item.clinicalReview = null;
  assert.equal(caseFingerprint(item), base);
  item.observations[0].text = "Changed observation";
  assert.notEqual(caseFingerprint(item), base);
});

test("case image src participates in the clinical fingerprint", () => {
  const item = structuredClone(loadCaseData().cases[0]);
  const base = caseFingerprint(item);
  item.images[0].src = "assets/media/cases/case-01-clinical.jpg";
  assert.notEqual(caseFingerprint(item), base);
});

test("cases join Goal 9 public assets as review-required case units", () => {
  const status = buildPublicStatus();
  const caseAssets = status.assets.filter(item => item.assetType === "case");
  assert.equal(caseAssets.length, loadCaseData().cases.length);
  assert.ok(caseAssets.every(item => item.status === "review required"));
  assert.ok(buildAssets().some(item => item.assetType === "case"));
});

test("case UI shell and progressive disclosure controls exist", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "case-app.js"), "utf8");
  assert.match(html, /id="caseModule"/);
  assert.match(html, /href="#caseModule"/);
  assert.match(html, /src="case-data\.js(?:\?v=[^"\s]+)?"/);
  assert.match(html, /src="case-app\.js/);
  assert.match(app, /Reveal diagnosis/);
  assert.match(app, /aria-expanded/);
  assert.match(app, /aria-live/);
  assert.match(app, /progressive|observations|differentials|teachingPoints/i);
});

test("case modules pass node syntax checks", () => {
  const { execFileSync } = require("node:child_process");
  for (const file of ["case-data.js", "case-app.js", "scripts/case.js"]) {
    execFileSync(process.execPath, ["--check", file], { cwd: root });
  }
});

const vm = require("node:vm");

class CaseElement {
  constructor(tag, document) {
    this.tagName = String(tag).toUpperCase();
    this.ownerDocument = document;
    this.children = [];
    this.attributes = {};
    this.className = "";
    this.textContent = "";
    this.style = {};
    this.hidden = false;
    this.disabled = false;
    this.open = false;
    this.value = "";
    this.tabIndex = 0;
    this.listeners = {};
  }
  appendChild(child) {
    this.children.push(child);
    if (child && typeof child === "object") child.parentElement = this;
    return child;
  }
  replaceChildren(...children) {
    this.children = [];
    children.forEach(child => this.appendChild(child));
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name]; }
  addEventListener(type, listener) { (this.listeners[type] ||= []).push(listener); }
  dispatch(type, extra = {}) {
    const event = { type, key: extra.key, target: this, preventDefault() {} };
    for (const listener of this.listeners[type] || []) listener(event);
    return event;
  }
  focus() { this.ownerDocument.activeElement = this; }
  setSelectionRange(start, end) {
    this.selectionStart = start;
    this.selectionEnd = end;
  }
  scrollBy() {}
}

function caseText(node) {
  if (!node) return "";
  const own = node.nodeType === 3 || !node.children || node.children.length === 0 ? (node.textContent || "") : "";
  return [own, ...(node.children || []).map(caseText)].join(" ");
}

function caseWalk(node, visit) {
  visit(node);
  for (const child of node.children || []) caseWalk(child, visit);
}

function caseFind(node, predicate) {
  const found = [];
  caseWalk(node, item => { if (predicate(item)) found.push(item); });
  return found;
}

function caseHarness(files) {
  const document = {
    activeElement: null,
    createElement(tag) { return new CaseElement(tag, document); },
    createTextNode(text) { return { nodeType: 3, textContent: String(text), children: [] }; },
    getElementById(id) { return id === "caseApp" ? document.root : null; }
  };
  document.root = new CaseElement("div", document);
  function Option(text, value) {
    const option = new CaseElement("option", document);
    option.textContent = String(text);
    option.value = value == null ? "" : String(value);
    return option;
  }
  const context = { window: {}, document, Option };
  if (files.includes("locale.js")) {
    Object.assign(document, { title: "Docutis", documentElement: { lang: "en" }, body: {}, readyState: "loading", addEventListener() {} });
    context.localStorage = { getItem() { return null; }, setItem() {} };
    context.MutationObserver = function () { this.observe = function () {}; };
  }
  for (const file of files) {
    vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return { document, root: document.root, window: context.window };
}

const caseUiFiles = ["data.js", "case-data.js", "case-batches.js", "review-status.js", "oss-feedback.js", "review-ui.js", "case-app.js"];

test("case learning flow hides diagnosis until reveal and keeps five cases review required", () => {
  const harness = caseHarness(caseUiFiles);
  const cases = harness.window.DOCUTIS_CASES.cases;
  assert.equal(cases.length, 223);
  assert.ok(cases.every(item => item.reviewStatus === "clinician review required" && item.clinicalReview === null));
  const listText = caseText(harness.root);
  for (const item of cases) assert.equal(listText.includes(item.diagnosisLabel), false);
  const diseaseNames = harness.window.DOCUTIS_DATA.diseases.map(item => item.name).filter(Boolean);
  for (const name of diseaseNames) assert.equal(listText.includes(name), false, `case list leaked disease name: ${name}`);
  assert.doesNotMatch(listText, /Linked condition/);
  assert.match(listText, /Review required/);
  assert.match(listText, /223 cases shown/);

  const start = caseFind(harness.root, node => node.tagName === "BUTTON" && node.getAttribute("aria-label") === "Start case: Large plantar pigmented macule")[0];
  start.dispatch("click");
  let view = caseText(harness.root);
  assert.match(view, /Step 1 of 5: Inspect the image/);
  assert.match(view, /Zoom in/);
  assert.match(view, /Zoom out/);
  assert.match(view, /CC BY 4.0/);
  assert.doesNotMatch(view, /download|share image|reshare/i);
  assert.equal(view.includes("Acral lentiginous melanoma"), false);
  const zoomOut = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Zoom out")[0];
  const zoomIn = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Zoom in")[0];
  assert.equal(zoomOut.disabled, true);
  zoomIn.dispatch("click");
  assert.match(caseText(harness.root), /Image zoom 125 percent/);
  const viewport = caseFind(harness.root, node => node.className === "case-zoom-viewport")[0];
  viewport.dispatch("keydown", { key: "ArrowDown" });

  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "2. Observe, step 2 of 5")[0].dispatch("click");
  view = caseText(harness.root);
  assert.match(view, /Observation/);
  assert.match(view, /Interpretation/);
  assert.match(view, /No dermoscopic features are recorded for this case/);
  assert.equal(view.includes("Acral lentiginous melanoma"), false);

  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "3. Differential, step 3 of 5")[0].dispatch("click");
  const details = caseFind(harness.root, node => node.tagName === "DETAILS" && node.className === "case-disclosure")[0];
  assert.equal(details.open, false);
  assert.match(caseText(details), /Show recorded differentials/);
  assert.match(caseText(harness.root), /not a scored quiz/);

  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "5. Review, step 5 of 5")[0].dispatch("click");
  view = caseText(harness.root);
  assert.match(view, /still hidden/);
  assert.equal(view.includes("Acral lentiginous melanoma"), false);

  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "4. Reveal, step 4 of 5")[0].dispatch("click");
  const reveal = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0];
  assert.equal(reveal.getAttribute("aria-expanded"), "false");
  assert.equal(reveal.tagName, "BUTTON");
  assert.equal(caseText(harness.root).includes("Acral lentiginous melanoma"), false);
  reveal.dispatch("click");
  view = caseText(harness.root);
  assert.match(view, /Acral lentiginous melanoma/);
  assert.match(view, /Histopathology is the confirmation method recorded for this case/);
  const revealed = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Hide diagnosis")[0];
  assert.equal(revealed.getAttribute("aria-expanded"), "true");

  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "5. Review, step 5 of 5")[0].dispatch("click");
  view = caseText(harness.root);
  assert.match(view, /Teaching points/);
  assert.match(view, /Notice first/);
  assert.match(view, /Evidence type on record: Histopathology/);
  assert.match(view, /Review required/);
  assert.match(view, /Observation/);
  assert.match(view, /Interpretation/);

  caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0].dispatch("click");
  const bcc = caseFind(harness.root, node => node.tagName === "BUTTON" && node.getAttribute("aria-label") === "Start case: Nodular lesion dermatoscopy with vessels")[0];
  bcc.dispatch("click");
  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "2. Observe, step 2 of 5")[0].dispatch("click");
  view = caseText(harness.root);
  assert.match(view, /Arborizing \/ branching vessels/);
  assert.doesNotMatch(view, /No dermoscopic features are recorded/);
  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "4. Reveal, step 4 of 5")[0].dispatch("click");
  caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0].dispatch("click");
  caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "5. Review, step 5 of 5")[0].dispatch("click");
  view = caseText(harness.root);
  assert.match(view, /Evidence type on record: Expert diagnosis/);
  assert.doesNotMatch(view, /Histopathology is the confirmation method recorded/);
  assert.match(view, /Review required/);
});

test("openCase starts at inspect with the diagnosis hidden", () => {
  const harness = caseHarness(caseUiFiles);
  assert.equal(harness.window.DOCUTIS_CASE_APP.openCase("case-bcc-nodular-dermoscopy"), true);
  const view = caseText(harness.root);
  assert.match(view, /Step 1 of 5: Inspect the image/);
  assert.equal(view.includes("Nodular basal cell carcinoma"), false);
  assert.equal(harness.window.DOCUTIS_CASE_APP.openCase("missing-case"), false);
});

test("missing case data shows an empty state instead of invented content", () => {
  const document = {
    activeElement: null,
    createElement(tag) { return new CaseElement(tag, document); },
    createTextNode(text) { return { nodeType: 3, textContent: String(text), children: [] }; },
    getElementById(id) { return id === "caseApp" ? document.root : null; }
  };
  document.root = new CaseElement("div", document);
  const context = { window: { DOCUTIS_DATA: { diseases: [] } }, document, Option: function Option() { return new CaseElement("option", document); } };
  vm.runInNewContext(fs.readFileSync(path.join(root, "case-app.js"), "utf8"), context, { filename: "case-app.js" });
  const view = caseText(document.root);
  assert.match(view, /Case data did not load/);
  assert.doesNotMatch(view, /melanoma|basal cell|actinic/i);
});

test("case UI keeps zoom, reveal and noscript guards without a scored quiz", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "case-app.js"), "utf8");
  const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
  assert.match(html, /class="module-preview" data-for="caseApp"[^>]*>[^<]*<p>Choose a guided lesson/);
  assert.match(app, /=== "histopathology"/);
  assert.match(app, /aria-expanded/);
  assert.match(app, /Zoom in/);
  assert.match(app, /No dermoscopic features are recorded/);
  assert.doesNotMatch(app, /\.download|navigator\.share|your score|correct answer/i);
  assert.match(css, /\.case-step-tab:focus-visible/);
  assert.match(css, /\.case-zoom-viewport/);
  const statusFile = JSON.parse(fs.readFileSync(path.join(root, "review-status.json"), "utf8"));
  const built = buildPublicStatus();
  for (const id of ["actinic-keratosis", "basal-cell-carcinoma"]) {
    const published = statusFile.assets.find(item => item.id === id);
    const current = built.assets.find(item => item.id === id);
    assert.equal(current.status, "clinician reviewed");
    assert.equal(current.currentFingerprint, published.currentFingerprint);
    assert.equal(current.activeDecisionId, published.activeDecisionId);
  }
  const caseAssets = built.assets.filter(item => item.assetType === "case");
  assert.equal(caseAssets.length, 223);
  assert.ok(caseAssets.every(item => item.status === "review required"));
  assert.ok(caseAssets.every(item => {
    const published = statusFile.assets.find(asset => asset.assetType === "case" && asset.id === item.id);
    return item.id.startsWith("case-x20261203-") || item.id.startsWith("case-s20261204-") || (published && published.currentFingerprint === item.currentFingerprint && published.status === "review required");
  }));
});

function accessibleCaseNames(node) {
  const names = [];
  caseWalk(node, item => {
    if (!item || item.nodeType === 3) return;
    if (item.tagName === "IMG" && item.alt) names.push(item.alt);
    if (item.tagName === "FIGCAPTION") names.push(item.textContent || "");
    const aria = item.getAttribute && item.getAttribute("aria-label");
    if (aria) names.push(aria);
    if (item.tagName === "BUTTON" || item.tagName === "SUMMARY") names.push(item.textContent || "");
  });
  return names.join("\n");
}

function assertTextAbsent(blob, phrase, context) {
  const needle = String(phrase || "").trim();
  if (needle.length < 4) return;
  assert.equal(
    blob.toLocaleLowerCase("en").includes(needle.toLocaleLowerCase("en")),
    false,
    `${context} exposed "${needle}"`
  );
}

test("inspect image alts and control names hide diagnosis variants until reveal", () => {
  const harness = caseHarness(caseUiFiles);
  const cases = harness.window.DOCUTIS_CASES.cases;
  const diseases = harness.window.DOCUTIS_DATA.diseases;
  const sharedVariants = [
    "actinic keratosis",
    "actinic keratoses",
    "field cancerization",
    "squamous cell carcinoma",
    "basal cell carcinoma",
    "acral lentiginous melanoma"
  ];
  const publishedDiagnosisAlts = {
    "case-ak-field-hand": "Clinical photograph of the dorsum of a hand showing multiple rough erythematous and keratotic spots consistent with actinic keratoses and field cancerization.",
    "case-scc-ak-paraspinal": "Clinical photograph of the left upper paraspinal back showing a marked lesion labeled as well-differentiated squamous cell carcinoma beside an adjacent actinic keratosis."
  };

  function openCase(item) {
    const back = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0];
    if (back) back.dispatch("click");
    const start = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === `Start case: ${item.title}`)[0];
    assert.ok(start, item.id);
    start.dispatch("click");
  }

  for (const item of cases) {
    const disease = diseases.find(entry => entry.id === item.diseaseId);
    openCase(item);
    const names = accessibleCaseNames(harness.root);
    const img = caseFind(harness.root, node => node.tagName === "IMG")[0];
    assert.ok(img && img.alt, `${item.id} image alt`);
    assert.notEqual(img.alt, "");
    assert.notEqual(img.getAttribute("role"), "presentation");
    const forbidden = [
      item.diagnosisLabel,
      item.diagnosticGroundTruth && item.diagnosticGroundTruth.confirmedDiagnosis,
      disease && disease.name,
      ...sharedVariants
    ];
    const recordedName = [item.diagnosisLabel, item.diagnosticGroundTruth && item.diagnosticGroundTruth.confirmedDiagnosis, disease && disease.name].join(" ");
    if (/\bmelanoma\b/i.test(recordedName)) forbidden.push("melanoma");
    for (const phrase of forbidden) assertTextAbsent(names, phrase, item.id);

    if (item.id === "case-acral-melanoma-plantar") {
      assert.equal(img.alt, item.images[0].alt);
    }
    if (publishedDiagnosisAlts[item.id]) {
      assert.notEqual(img.alt, item.images[0].alt);
      assert.notEqual(img.alt, publishedDiagnosisAlts[item.id]);
      const kind = item.images[0].type === "clinical" ? "Clinical photograph" : "Image";
      const site = item.patientContext.anatomicalSite;
      assert.ok(img.alt.startsWith(`${kind}, ${site}. Recorded observations: `), img.alt);
      for (const observation of item.observations) assert.ok(img.alt.includes(observation.text), observation.text);
      for (const interpretation of item.interpretations || []) {
        assert.equal(img.alt.includes(interpretation.text), false, interpretation.text);
      }
      assert.match(img.alt, /keratotic/);
      assert.doesNotMatch(img.alt, /\bkeratosis(?:es)?\b/i);
    }

    caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "4. Reveal, step 4 of 5")[0].dispatch("click");
    assert.equal(caseText(harness.root).includes(item.diagnosisLabel), false, `${item.id} label visible before reveal`);
    caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0].dispatch("click");
    const revealed = caseText(harness.root);
    assert.match(revealed, /Diagnosis revealed/);
    assert.ok(revealed.includes(item.diagnosisLabel), item.id);
  }
});

test("site filter keeps focus and typed characters across list refresh", () => {
  const harness = caseHarness(caseUiFiles);
  const siteFilter = () => caseFind(harness.root, node => node.getAttribute && node.getAttribute("data-filter-key") === "anatomicalSite")[0];
  let filter = siteFilter();
  assert.equal(filter.getAttribute("aria-label"), "Site contains");
  filter.focus();
  filter.value = "h";
  filter.selectionStart = 1;
  filter.selectionEnd = 1;
  filter.dispatch("input");
  filter = siteFilter();
  assert.equal(harness.document.activeElement, filter);
  assert.equal(filter.getAttribute("data-filter-key"), "anatomicalSite");
  assert.equal(filter.value, "h");
  assert.equal(filter.selectionStart, 1);
  filter.value = "ha";
  filter.selectionStart = 2;
  filter.selectionEnd = 2;
  filter.dispatch("input");
  filter = siteFilter();
  assert.equal(harness.document.activeElement, filter);
  assert.equal(filter.value, "ha");
  assert.equal(filter.selectionStart, 2);
  filter.value = "hand";
  filter.selectionStart = 4;
  filter.selectionEnd = 4;
  filter.dispatch("input");
  filter = siteFilter();
  assert.equal(filter.value, "hand");
  assert.match(caseText(harness.root), /3 cases shown/);
  assert.match(caseText(harness.root), /Field change on the dorsum of the hand/);
  assert.match(caseText(harness.root), /Many brown spots on the back of a hand/);
  const diseaseNames = harness.window.DOCUTIS_DATA.diseases.map(item => item.name).filter(Boolean);
  const listText = caseText(harness.root);
  for (const name of diseaseNames) assert.equal(listText.includes(name), false, name);

  filter.value = "";
  filter.selectionStart = 0;
  filter.selectionEnd = 0;
  filter.dispatch("input");
  const typeFilter = () => caseFind(harness.root, node => node.getAttribute && node.getAttribute("data-filter-key") === "caseType")[0];
  let select = typeFilter();
  select.focus();
  select.value = "dermoscopic";
  select.dispatch("change");
  select = typeFilter();
  assert.equal(harness.document.activeElement, select);
  assert.equal(select.getAttribute("data-filter-key"), "caseType");
  assert.equal(select.value, "dermoscopic");
  assert.match(caseText(harness.root), /41 cases shown/);
  assert.doesNotMatch(caseText(harness.root), /Linked condition|Actinic Keratosis|Basal Cell Carcinoma|Squamous Cell Carcinoma|Acral Melanoma/);
});

test("case filters stay in place and returning from a paired case restores focus", () => {
  const { document, root } = caseHarness(caseUiFiles);
  const find = predicate => caseFind(root, predicate)[0];
  const filter = key => find(node => node.getAttribute?.("data-filter-key") === key);
  const teacher = find(node => node.className === "case-teacher-filters");
  teacher.open = true;
  const modality = filter("modality");
  modality.value = "paired";
  modality.focus();
  modality.dispatch("change");
  assert.equal(document.activeElement, modality);
  assert.equal(filter("modality"), modality);
  assert.match(caseText(root), /115 cases shown/);
  const site = filter("anatomicalSite");
  site.value = "back of ";
  site.dispatch("input");
  assert.equal(filter("anatomicalSite"), site);
  assert.equal(site.value, "back of ");
  site.value = "";
  site.dispatch("input");

  const start = find(node => node.textContent === "Start case");
  const label = start.getAttribute("aria-label");
  start.dispatch("click");
  find(node => node.textContent === "Back to case list").dispatch("click");
  assert.equal(document.activeElement.getAttribute("aria-label"), label);
  assert.equal(find(node => node.className === "case-teacher-filters").open, true);
  assert.equal(filter("modality").value, "paired");

  const reset = find(node => node.textContent === "Reset case filters");
  reset.dispatch("click");
  assert.match(caseText(root), /223 cases shown/);
  assert.equal(document.activeElement.textContent, "Reset case filters");
});

test("explicit diagnosis confirmations stay hidden until reveal and remain available afterward", () => {
  const harness = caseHarness(caseUiFiles);
  const cases = harness.window.DOCUTIS_CASES.cases;
  const expectations = [
    {
      id: "case-acral-melanoma-plantar",
      hidden: [
        "This published case was histopathologically confirmed as acral lentiginous melanoma."
      ],
      kept: ["Acral lentiginous melanoma", "raises concern for acral melanoma"]
    },
    {
      id: "case-bcc-nodular-dermoscopy",
      hidden: [
        "Author-labeled nodular BCC; vascular clues are the teaching focus.",
        "Classic arborizing BCC-type vessels and translucent BCC pattern favor BCC in this labeled example"
      ],
      kept: [
        "Basal cell carcinoma (nodular)",
        "associated with basal cell carcinoma",
        "Vascular clues are the teaching focus.",
        "Classic arborizing BCC-type vessels and translucent BCC pattern favor BCC"
      ]
    },
    {
      id: "case-bcc-pigmented-dermoscopy",
      hidden: [
        "Author-labeled pigmented BCC; emphasize BCC pigment structures vs melanocytic network."
      ],
      kept: [
        "Pigmented basal cell carcinoma",
        "Pigmented BCC often shows",
        "Emphasize BCC pigment structures vs melanocytic network."
      ]
    },
    {
      id: "case-ak-field-hand",
      hidden: [
        "Multiple AKs on a sun-damaged field illustrate field cancerization rather than an isolated keratosis.",
        "Discrete grit-like keratotic AKs on photoaged skin differ from diffuse eczematous plaques"
      ],
      kept: [
        "Actinic keratoses / field cancerization",
        "Multiple rough spots on a sun-damaged field illustrate field change rather than an isolated lesion.",
        "Discrete grit-like keratotic spots on photoaged skin differ from diffuse eczematous plaques"
      ]
    },
    {
      id: "case-scc-ak-paraspinal",
      hidden: [
        "The pairing illustrates the AK\u2013SCC continuum: a more concerning hypertrophic focus beside an adjacent actinic keratosis in damaged skin.",
        "Uploader SCC label",
        "Primary teaching diagnosis for the marked lesion per source caption.",
        "Source caption specifies well-differentiated SCC for the marked lesion",
        "Adjacent AK supports continuum teaching without merging both labels into one lesion."
      ],
      kept: [
        "Cutaneous squamous cell carcinoma",
        "Actinic keratosis (adjacent)",
        "A more concerning hypertrophic focus sits beside an adjacent flatter keratotic change in damaged skin.",
        "Hypertrophic marked focus",
        "A neighboring flatter keratotic change supports continuum teaching without merging both findings into one lesion."
      ]
    }
  ];

  function openCase(item) {
    const back = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0];
    if (back) back.dispatch("click");
    const start = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === `Start case: ${item.title}`)[0];
    assert.ok(start, item.id);
    start.dispatch("click");
  }

  function showStep(label) {
    const tab = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === label)[0];
    assert.ok(tab, label);
    tab.dispatch("click");
    return caseText(harness.root);
  }

  assert.equal(expectations.length, 5);
  for (const expected of expectations) {
    const item = cases.find(entry => entry.id === expected.id);
    assert.ok(item, expected.id);
    openCase(item);
    const before = [
      showStep("1. Inspect, step 1 of 5"),
      showStep("2. Observe, step 2 of 5"),
      showStep("3. Differential, step 3 of 5")
    ].join("\n");
    for (const phrase of expected.hidden) {
      assert.equal(before.includes(phrase), false, `${expected.id} showed "${phrase}" before reveal`);
    }
    for (const phrase of expected.kept) {
      assert.equal(before.includes(phrase), true, `${expected.id} lost "${phrase}" before reveal`);
    }
    showStep("4. Reveal, step 4 of 5");
    assert.equal(caseText(harness.root).includes(item.diagnosisLabel), false, `${expected.id} label visible before reveal`);
    for (const phrase of expected.hidden) {
      assert.equal(caseText(harness.root).includes(phrase), false, `${expected.id} showed "${phrase}" on the closed reveal step`);
    }
    const reveal = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0];
    assert.ok(reveal, expected.id);
    reveal.dispatch("click");
    const revealed = caseText(harness.root);
    assert.equal(revealed.includes(item.diagnosisLabel), true, `${expected.id} diagnosis label`);
    for (const phrase of expected.hidden) {
      assert.equal(revealed.includes(phrase), true, `${expected.id} dropped "${phrase}" after reveal`);
    }
    const review = showStep("5. Review, step 5 of 5");
    assert.equal(review.includes(item.diagnosisLabel), true, `${expected.id} review label`);
    for (const phrase of expected.hidden) {
      assert.equal(review.includes(phrase), true, `${expected.id} review dropped "${phrase}"`);
    }
  }
});

function controlLeakSurface(node) {
  const chunks = [];
  caseWalk(node, item => {
    if (!item || item.nodeType === 3 || typeof item.getAttribute !== "function") return;
    const tag = item.tagName;
    const href = item.href || item.getAttribute("href") || "";
    const download = item.download || item.getAttribute("download") || "";
    const title = item.title || item.getAttribute("title") || "";
    const aria = item.getAttribute("aria-label") || "";
    const description = item.getAttribute("aria-description") || "";
    const interactive = tag === "A" || tag === "BUTTON" || tag === "AREA" || tag === "SUMMARY" || href || download || title;
    if (!interactive && tag !== "IMG") return;
    const label = interactive ? (item.textContent || "") : "";
    const alt = tag === "IMG" ? (item.alt || "") : "";
    chunks.push([href, download, title, aria, description, label, alt].join("\n"));
  });
  const raw = chunks.join("\n").replace(/\+/g, " ");
  try {
    return decodeURIComponent(raw);
  } catch (error) {
    return raw;
  }
}

test("diagnosis-bearing source links stay off interactive controls until reveal", () => {
  const harness = caseHarness(caseUiFiles);
  const cases = harness.window.DOCUTIS_CASES.cases;
  assert.equal(cases.length, 223);
  const filenameFragments = [
    "Photography_of_a_large_acral_lentiginous_melanoma",
    "Dermatoskopie_eines_nodulären_Basalzellkarzinoms",
    "pigmentierten_Basalzellkarzinoms",
    "Aktinische_Keratosen",
    "Feldkanzerisierung",
    "Squamous_Cell_Carcinoma_well_differentiated_",
    "adjacent_actinic_keratosis"
  ];
  const decodedSources = cases.flatMap(item => item.images.map(image => decodeURIComponent(image.sourceUrl)));
  for (const fragment of filenameFragments) {
    assert.ok(decodedSources.some(url => url.includes(fragment)), `fixture missing ${fragment}`);
  }

  function openCase(item) {
    const back = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0];
    if (back) back.dispatch("click");
    const start = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === `Start case: ${item.title}`)[0];
    assert.ok(start, item.id);
    start.dispatch("click");
  }

  function showStep(label) {
    const tab = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === label)[0];
    assert.ok(tab, label);
    tab.dispatch("click");
  }

  const preRevealSteps = [
    "1. Inspect, step 1 of 5",
    "2. Observe, step 2 of 5",
    "3. Differential, step 3 of 5",
    "4. Reveal, step 4 of 5",
    "5. Review, step 5 of 5"
  ];

  for (const item of cases) {
    openCase(item);
    const leaks = [];
    for (const image of item.images) {
      leaks.push(decodeURIComponent(image.sourceUrl).split("/").filter(Boolean).pop());
      leaks.push(image.src.split("/").pop());
    }
    leaks.push(item.id);
    for (const step of preRevealSteps) {
      showStep(step);
      const surface = controlLeakSurface(harness.root);
      for (const leak of leaks) {
        assert.equal(surface.includes(leak), false, `${item.id} ${step} exposed ${leak}`);
      }
      const sourceAnchors = caseFind(harness.root, node => node.tagName === "A" && node.href && item.images.some(image => node.href === image.sourceUrl));
      assert.equal(sourceAnchors.length, 0, `${item.id} ${step} activated a source link`);
    }

    showStep("4. Reveal, step 4 of 5");
    caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0].dispatch("click");
    for (const image of item.images) {
      const revealedLink = caseFind(harness.root, node => node.tagName === "A" && node.href === image.sourceUrl)[0];
      assert.ok(revealedLink, `${item.id} source link missing after reveal`);
      assert.equal(revealedLink.textContent, "Source page (opens in a new tab)");
    }
    assert.match(caseText(harness.root), /Source notes|Recorded diagnosis|Diagnosis revealed/);

    showStep("5. Review, step 5 of 5");
    for (const image of item.images) {
      assert.ok(
        caseFind(harness.root, node => node.tagName === "A" && node.href === image.sourceUrl)[0],
        `${item.id} source link missing in review`
      );
    }

    showStep("1. Inspect, step 1 of 5");
    for (const image of item.images) {
      assert.ok(
        caseFind(harness.root, node => node.tagName === "A" && node.href === image.sourceUrl)[0],
        `${item.id} source link missing when inspect is reopened after reveal`
      );
    }

    showStep("4. Reveal, step 4 of 5");
    caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Hide diagnosis")[0].dispatch("click");
    const hiddenAgain = controlLeakSurface(harness.root);
    for (const leak of leaks) {
      assert.equal(hiddenAgain.includes(leak), false, `${item.id} still exposed ${leak} after hiding the diagnosis`);
    }
  }
});

test("pre-reveal case images use diagnosis-neutral public paths", () => {
  const harness = caseHarness(caseUiFiles);
  const cases = harness.window.DOCUTIS_CASES.cases;
  const expectedPublicSrc = {
    "case-acral-melanoma-plantar": "assets/media/cases/case-01-clinical.jpg",
    "case-bcc-nodular-dermoscopy": "assets/media/cases/case-02-dermoscopy.jpg",
    "case-bcc-pigmented-dermoscopy": "assets/media/cases/case-03-dermoscopy.jpg",
    "case-ak-field-hand": "assets/media/cases/case-04-clinical.jpg",
    "case-scc-ak-paraspinal": "assets/media/cases/case-05-clinical.jpg"
  };
  const governedSrc = {
    "case-acral-melanoma-plantar": "assets/media/cases/acral-melanoma-plantar-clinical.jpg",
    "case-bcc-nodular-dermoscopy": "assets/media/cases/bcc-nodular-wikiderm-dermoscopy.jpg",
    "case-bcc-pigmented-dermoscopy": "assets/media/cases/bcc-pigmented-wikiderm-dermoscopy.jpg",
    "case-ak-field-hand": "assets/media/cases/ak-field-hand-clinical.jpg",
    "case-scc-ak-paraspinal": "assets/media/cases/scc-ak-paraspinal-clinical.jpg"
  };
  const answerBearing = /(?:^|[\/_.-])(?:melanoma|bcc|scc|ak|actinic-keratosis|actinic-keratoses|basal-cell|squamous-cell)(?=$|[\/_.-])/i;

  function openCase(item) {
    const back = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0];
    if (back) back.dispatch("click");
    const start = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === `Start case: ${item.title}`)[0];
    assert.ok(start, item.id);
    start.dispatch("click");
  }

  function showStep(label) {
    const tab = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === label)[0];
    assert.ok(tab, label);
    tab.dispatch("click");
  }

  assert.equal(cases.length, 223);
  const histoBatchCases = new Set(["case-b20261130-04", "case-b20261130-05"]);
  const pairedImageCases = new Set(["case-b20261130-01", "case-g21-08", "case-g24-01", "case-g24-02", "case-g25-01", "case-g25-02", "case-g25-03", "case-g25-04", "case-g25-05", "case-g25-06", "case-g26-01", "case-g26-02", "case-g26-03", "case-g26-04", "case-g26-05", "case-g26-06", "case-g26-07", "case-g27-01", "case-g27-02", "case-g27-03", "case-g27-04", "case-g27-05", "case-g27-06", "case-g30-01", "case-g30-02", "case-g31-01", "case-g32-01", "case-g33-01", "case-b20261202-01", "case-b20261202-02", "case-b20261202-03", "case-b20261202-04", "case-b20261202-05", "case-b20261202-06", "case-b20261202-07", "case-b20261202-08", "case-b20261202-09", "case-b20261202-10", "case-b20261202-11", "case-b20261202-12", "case-b20261202-13", "case-b20261202-14", "case-b20261202-15", "case-b20261202-16", "case-b20261202-17", "case-b20261202-18", "case-b20261203-01", "case-b20261203-02", "case-b20261203-03", "case-b20261203-04", "case-b20261203-05", "case-b20261203-06", "case-b20261203-07", "case-b20261203-08", "case-b20261203-09", "case-b20261203-10", "case-b20261203-11", "case-b20261203-12", "case-b20261203-13", "case-b20261203-14", "case-b20261203-15", "case-b20261203-16", "case-b20261203-17", "case-b20261203-18", "case-b20261203-19", "case-b20261203-20", "case-b20261203-21", "case-b20261203-22", "case-t20261203-01", "case-t20261203-02", "case-t20261203-03", "case-t20261203-04", "case-t20261203-05"]);
  for (const item of cases) {
    const twoImages = pairedImageCases.has(item.id) || histoBatchCases.has(item.id) || /^case-[xs]2026/.test(item.id) || (/^case-(?:[dim]20261224|[ep]20261225)-/.test(item.id) && Boolean(item.pairedModality));
    assert.equal(item.images.length, twoImages ? 2 : 1, item.id);
    if (!governedSrc[item.id]) continue;
    assert.equal(item.images[0].src, governedSrc[item.id], item.id);
    assert.equal(item.reviewStatus, "clinician review required");
    assert.equal(item.clinicalReview, null);
    const governedBytes = fs.readFileSync(path.join(root, governedSrc[item.id]));
    const publicBytes = fs.readFileSync(path.join(root, expectedPublicSrc[item.id]));
    assert.deepEqual(publicBytes, governedBytes, item.id);
    assert.doesNotMatch(expectedPublicSrc[item.id], answerBearing, item.id);
    assert.match(expectedPublicSrc[item.id], /^assets\/media\/cases\/case-0[1-5]-(?:clinical|dermoscopy)\.jpg$/);

    openCase(item);
    const imgs = caseFind(harness.root, node => node.tagName === "IMG");
    assert.equal(imgs.length, 1, item.id);
    const img = imgs[0];
    assert.equal(img.src, expectedPublicSrc[item.id], item.id);
    assert.doesNotMatch(img.src, answerBearing, item.id);
    assert.notEqual(img.src, item.images[0].src);
    assert.equal(img.getAttribute("download") || "", "");
    assert.equal(img.download || "", "");
    assert.equal(img.getAttribute("title") || "", "");
    assert.ok(img.alt, item.id);
    assert.equal(img.alt.includes(item.diagnosisLabel), false, item.id);
    const localName = governedSrc[item.id].split("/").pop();
    const hrefs = caseFind(harness.root, node => node.tagName === "A").map(node => node.href || node.getAttribute("href") || "");
    for (const href of hrefs) {
      assert.equal(String(href).includes(localName), false, `${item.id} href ${href}`);
      assert.doesNotMatch(String(href), answerBearing, `${item.id} href ${href}`);
    }

    showStep("4. Reveal, step 4 of 5");
    caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0].dispatch("click");
    assert.ok(
      caseFind(harness.root, node => node.tagName === "A" && node.href === item.images[0].sourceUrl)[0],
      `${item.id} source link missing after reveal`
    );
    showStep("1. Inspect, step 1 of 5");
    const after = caseFind(harness.root, node => node.tagName === "IMG")[0];
    assert.equal(after.src, expectedPublicSrc[item.id], `${item.id} src changed after reveal`);
    assert.equal(after.getAttribute("download") || "", "");
    assert.ok(
      caseFind(harness.root, node => node.tagName === "A" && node.href === item.images[0].sourceUrl)[0],
      `${item.id} source link missing when inspect is reopened after reveal`
    );
  }
});

test("new academy images use diagnosis-neutral paths before and after reveal", () => {
  const harness = caseHarness(caseUiFiles);
  const cases = harness.window.DOCUTIS_CASES.cases.filter(item => item.id.startsWith("case-g18-"));
  const answerBearing = /(?:^|[\/_.-])(?:melanoma|bcc|scc|ak|actinic|basal-cell|squamous-cell|keratoacanthoma|nevus|lentigo)(?=$|[\/_.-])/i;
  assert.equal(cases.length, 16);
  function openCase(item) {
    const back = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0];
    if (back) back.dispatch("click");
    const start = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === `Start case: ${item.title}`)[0];
    assert.ok(start, item.id);
    start.dispatch("click");
  }
  for (const item of cases) {
    assert.match(item.images[0].src, /^assets\/media\/cases\/case-(?:0[6-9]|1\d|2[01])-(?:clinical|dermoscopy)\.jpg$/);
    assert.doesNotMatch(item.id, answerBearing);
    assert.doesNotMatch(item.slug, answerBearing);
    assert.doesNotMatch(item.images[0].src, answerBearing);
    assert.equal(item.reviewStatus, "clinician review required");
    assert.equal(item.clinicalReview, null);
    openCase(item);
    const img = caseFind(harness.root, node => node.tagName === "IMG")[0];
    assert.equal(img.src, item.images[0].src);
    assert.equal(img.loading, "lazy");
    assert.equal(img.alt.includes(item.diagnosisLabel), false);
    assert.doesNotMatch(img.alt, /\bmelanoma\b|\bcarcinoma\b|\bkeratoacanthoma\b/i);
    const revealTab = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "4. Reveal, step 4 of 5")[0];
    revealTab.dispatch("click");
    caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0].dispatch("click");
    const after = caseFind(harness.root, node => node.tagName === "IMG");
    assert.equal(after.length, 0);
    const backInspect = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "1. Inspect, step 1 of 5")[0];
    backInspect.dispatch("click");
    const still = caseFind(harness.root, node => node.tagName === "IMG")[0];
    assert.equal(still.src, item.images[0].src);
    assert.equal(still.alt.includes(item.diagnosisLabel), false);
  }
});

test("guided Bowen cases require reasoning and the paired view before revealing", () => {
  const { root, window } = caseHarness(caseUiFiles);
  const find = predicate => caseFind(root, predicate)[0];
  const button = label => find(node => node.tagName === "BUTTON" && node.textContent === label);
  const buttons = ["Melanoma and its mimics", "Cutaneous SCC and keratinocytic mimics", "Bowen disease and scaly plaque mimics"];
  for (const label of buttons) assert.ok(button(label), label);
  assert.equal(window.DOCUTIS_CASE_APP.openPathway("missing"), false);
  button(buttons[2]).dispatch("click");
  assert.match(caseText(root), /Case 1 of 3/);
  assert.doesNotMatch(caseText(root), /Recorded diagnosis:|Histopathology confirmed lichen planus-like keratosis|Actinic keratosis/);
  assert.equal(button("Show dermoscopy"), undefined);
  const revealTab = find(node => node.getAttribute?.("aria-label") === "4. Reveal, step 4 of 5");
  assert.equal(revealTab.disabled, true);
  button("Next step").dispatch("click");
  button("Next step").dispatch("click");
  assert.match(caseText(root), /Record your observations before continuing/);
  const observation = find(node => node.className === "case-answer");
  observation.value = "Scale or crust";
  observation.dispatch("change");
  button("Next step").dispatch("click");
  const completeReasoning = () => caseFind(root, node => node.className === "case-answer").forEach((field, i) => {
    field.value = ["Uncertain", "Melanoma", "Identify the missing evidence"][i];
    field.dispatch("change");
  });
  completeReasoning();
  button("Next step").dispatch("click");
  assert.match(caseText(root), /Open the dermoscopic image/);
  button("Show dermoscopy").dispatch("click");
  button("Next step").dispatch("click");
  button("Next step").dispatch("click");
  assert.match(caseText(root), /Reveal the source diagnosis before continuing/);
  button("Reveal diagnosis").dispatch("click");
  button("Next step").dispatch("click");
  assert.match(caseText(root), /Compare your reasoning with the source/);
  assert.match(caseText(root), /Identify the missing evidence/);
  assert.match(caseText(root), /Source evidence on record/);
  assert.match(caseText(root), /These answers stay in this tab/);
  button("Start next comparison case").dispatch("click");
  assert.match(caseText(root), /Case 2 of 3/);
  assert.match(caseText(root), /An oval pink plaque with central crust/);
  assert.doesNotMatch(caseText(root), /Recorded diagnosis:|Identify the missing evidence/);
  button("Next step").dispatch("click");
  button("Next step").dispatch("click");
  assert.match(caseText(root), /Record your observations before continuing/);
  find(node => node.className === "case-answer").value = "Scale or crust";
  find(node => node.className === "case-answer").dispatch("change");
  button("Next step").dispatch("click");
  completeReasoning();
  button("Next step").dispatch("click");
  assert.match(caseText(root), /Open the dermoscopic image/);
  button("Show dermoscopy").dispatch("click");
  button("Next step").dispatch("click");
  button("Next step").dispatch("click");
  button("Reveal diagnosis").dispatch("click");
  button("Next step").dispatch("click");
  const bowenReview = caseText(root);
  assert.match(bowenReview, /Source evidence on record/);
  assert.match(bowenReview, /Stored views: Clinical photograph and Dermoscopic image/);
  assert.match(bowenReview, /Histopathology is the confirmation method recorded for this case/);
  assert.match(bowenReview, /figure caption/);
  assert.match(bowenReview, /Clinical review pending|clinician review required/i);
});

test("guided SCC compares paired Bowen, invasive SCC and AK, with evidence held until reveal", () => {
  const { root, window } = caseHarness(caseUiFiles);
  const find = predicate => caseFind(root, predicate)[0];
  const button = label => find(node => node.tagName === "BUTTON" && node.textContent === label);
  const path = "cutaneous-squamous-cell-carcinoma";
  assert.equal(window.DOCUTIS_CASE_APP.pathwayFor(path).count, 3);
  assert.equal(window.DOCUTIS_CASE_APP.openPathway(path), true);
  const views = () => caseFind(root, node => node.tagName === "IMG").map(image => image.src);
  const reasonAndReveal = () => {
    assert.equal(views().length, 1);
    assert.doesNotMatch(caseText(root), /Recorded diagnosis:|Evidence type on record:/);
    button("Next step").dispatch("click");
    button("Show dermoscopy").dispatch("click");
    assert.equal(views().length, 2);
    const field = find(node => node.className === "case-answer");
    field.value = "Cannot assess";
    field.dispatch("change");
    button("Next step").dispatch("click");
    assert.ok(find(node => node.tagName === "LABEL" && /What do the images leave uncertain about invasion/.test(node.textContent)));
    caseFind(root, node => node.className === "case-answer").forEach((answer, index) => {
      answer.value = ["Uncertain", "Bowen disease", "Review histopathology"][index];
      answer.dispatch("change");
    });
    button("Next step").dispatch("click");
    button("Reveal diagnosis").dispatch("click");
    button("Next step").dispatch("click");
  };
  assert.match(caseText(root), /Case 1 of 3/);
  reasonAndReveal();
  assert.match(caseText(root), /Recorded diagnosis: Squamous cell carcinoma in situ/);

  button("Start next comparison case").dispatch("click");
  assert.match(caseText(root), /Case 2 of 3/);
  assert.match(views()[0], /case-57-clinical\.jpg$/);
  assert.doesNotMatch(caseText(root), /Invasive cutaneous squamous cell carcinoma/);
  assert.equal(caseFind(root, node => node.tagName === "A" && (node.href || "").includes("diagnostics13233590")).length, 0);
  reasonAndReveal();
  const review = caseText(root);
  assert.match(review, /Stored views: Clinical photograph and Dermoscopic image/);
  assert.match(review, /Histopathology is the confirmation method recorded for this case/);
  assert.match(review, /Figure 3/);
  assert.match(review, /Recorded diagnosis: Invasive cutaneous squamous cell carcinoma/);
  assert.match(review, /Clinical review pending|clinician review required/i);
  assert.ok(caseFind(root, node => node.tagName === "A" && (node.href || "").includes("diagnostics13233590")).length);

  button("Start next comparison case").dispatch("click");
  assert.match(caseText(root), /Case 3 of 3/);
  assert.match(views()[0], /case-53-clinical\.jpg$/);
  reasonAndReveal();
  assert.match(caseText(root), /Recorded diagnosis: Pigmented actinic keratosis/);
  button("Finish learning path").dispatch("click");
  assert.match(caseText(root), /Completed: Cutaneous SCC and keratinocytic mimics/);
});

test("the original clinical-only SCC retains its source-caption evidence", () => {
  const { root, window } = caseHarness(caseUiFiles);
  assert.equal(window.DOCUTIS_CASE_APP.openCase("case-scc-ak-paraspinal"), true);
  const find = predicate => caseFind(root, predicate)[0];
  find(node => node.getAttribute?.("aria-label") === "4. Reveal, step 4 of 5").dispatch("click");
  find(node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis").dispatch("click");
  const review = caseText(root);
  assert.match(review, /Evidence type on record: Expert diagnosis/);
  assert.match(review, /histopathology report is not linked/);
  assert.doesNotMatch(review, /Histopathology is the confirmation method recorded for this case/);
});

const localeCaseFiles = ["clinical-schema.js", "data.js", "case-data.js", "case-batches.js", "review-status.js", "oss-feedback.js", "review-ui.js",
  "clinical-locale.js", "differential-locale.js", "profile-locale.js", "remainder-locale.js", "coding-locale.js", "training-locale.js", "case-prose-locale.js", "heading-case.js", "locale.js", "case-app.js"];

function siteResults(query, lang = "en") {
  const harness = caseHarness(localeCaseFiles);
  harness.document.documentElement.lang = lang;
  const filter = caseFind(harness.root, node => node.getAttribute && node.getAttribute("data-filter-key") === "anatomicalSite")[0];
  filter.value = query;
  filter.dispatch("input");
  const text = caseText(harness.root);
  const match = text.match(/(\d+) cases? shown/);
  const ids = caseFind(harness.root, node => node.getAttribute && /^Start case: /.test(node.getAttribute("aria-label") || "")).map(node => node.getAttribute("aria-label"));
  return { count: match ? Number(match[1]) : null, text, ids: [...new Set(ids)] };
}

test("location search ignores case and language: El sırtı, EL SIRTI and Dorsum of the hand find the same cases", () => {
  const english = siteResults("Dorsum of the hand");
  assert.equal(english.count, 3);
  for (const query of ["El sırtı", "EL SIRTI", "el sirti", "el SIRTI", "  El   Sırtı "]) {
    const result = siteResults(query);
    assert.equal(result.count, 3, query);
    assert.deepEqual(result.ids, english.ids, query);
  }
  assert.match(english.text, /Field change on the dorsum of the hand/);
  assert.match(english.text, /Many brown spots on the back of a hand/);
});

test("location search handles Turkish İ/ı casing and diacritics for other sites", () => {
  const { DOCUTIS_CASE_APP: app } = caseHarness(localeCaseFiles).window;
  assert.equal(app.foldSearch("SIRT"), "sirt");
  assert.equal(app.foldSearch("İKİ"), "iki");
  assert.equal(app.foldSearch("IŞIK"), "isik");
  assert.equal(app.foldSearch("Yüz, periorbital"), "yuz periorbital");
  assert.equal(app.foldSearch("ÇENE ğ ö"), "cene g o");
  const expectSame = (turkish, english, minimum) => {
    const a = siteResults(turkish);
    const b = siteResults(english);
    assert.ok(a.count >= minimum, `${turkish} ${a.count}`);
    assert.ok(a.ids.length >= minimum, turkish);
    for (const id of b.ids) assert.ok(a.ids.includes(id), `${turkish} should include ${id} from ${english}`);
  };
  expectSame("YÜZ", "face", 3);
  expectSame("yuz", "Face", 3);
  expectSame("sırt", "back", 5);
  expectSame("SIRT", "Back", 5);
  expectSame("kulak", "ear", 1);
  expectSame("KULAK", "EAR", 1);
  assert.equal(siteResults("zzz-no-match").count, 0);
  assert.equal(siteResults("").count, 223);
});

test("Turkish case filters label the all option Tümü and leave no English filter option", () => {
  const harness = caseHarness(localeCaseFiles);
  const translate = harness.window.DOCUTIS_LOCALE.translate;
  assert.equal(translate("All"), "Tümü");
  assert.equal(translate("Mimic"), "Taklitçi");
  assert.equal(translate("1 case shown. Diagnosis stays hidden until you reveal it inside a case."), "1 vaka gösteriliyor. Tanı, vakanın içinde siz açana kadar gizli kalır.");
  assert.equal(translate("8 cases shown. Diagnosis stays hidden until you reveal it inside a case."), "8 vaka gösteriliyor. Tanı, vakanın içinde siz açana kadar gizli kalır.");
  const selects = caseFind(harness.root, node => node.getAttribute && node.getAttribute("data-filter-key") && node.tagName === "SELECT");
  assert.ok(selects.length >= 8);
  const allOptions = selects.map(select => select.children[0]).filter(option => option.textContent === "All");
  assert.ok(allOptions.length >= 7);
  for (const option of allOptions) assert.equal(option.value, "");
});

test("batch B histopathology stays hidden until the diagnosis is revealed", () => {
  const harness = caseHarness(caseUiFiles);
  for (const id of ["case-b20261130-04", "case-b20261130-05"]) {
    const item = harness.window.DOCUTIS_CASES.cases.find(entry => entry.id === id);
    const back = caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0];
    if (back) back.dispatch("click");
    const start = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === `Start case: ${item.title}`)[0];
    assert.ok(start, id);
    start.dispatch("click");
    const inspectText = caseText(harness.root);
    assert.equal(inspectText.includes(item.diagnosisLabel), false, id);
    const before = caseFind(harness.root, node => node.tagName === "IMG");
    assert.equal(before.length, 1, id);
    assert.equal(before[0].src, item.images[0].src, id);
    assert.match(inspectText, /The microscopy image opens after the diagnosis is revealed/);
    const revealTab = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "4. Reveal, step 4 of 5")[0];
    revealTab.dispatch("click");
    assert.equal(caseText(harness.root).includes(item.diagnosisLabel), false, `${id} label before reveal`);
    caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Reveal diagnosis")[0].dispatch("click");
    assert.ok(caseText(harness.root).includes(item.diagnosisLabel), `${id} label after reveal`);
    const inspectTab = caseFind(harness.root, node => node.getAttribute && node.getAttribute("aria-label") === "1. Inspect, step 1 of 5")[0];
    inspectTab.dispatch("click");
    const after = caseFind(harness.root, node => node.tagName === "IMG");
    assert.equal(after.length, 2, `${id} images after reveal`);
    assert.equal(after[0].src, item.images[0].src, id);
    assert.equal(after[1].src, item.images[1].src, id);
  }
});

test("case step tabs include the visible label at the start of the accessible name", () => {
  const harness = caseHarness(caseUiFiles);
  const start = caseFind(harness.root, node => node.tagName === "BUTTON" && node.getAttribute("aria-label") === "Start case: Large plantar pigmented macule")[0];
  start.dispatch("click");
  const tabs = caseFind(harness.root, node => node.tagName === "BUTTON" && node.className === "case-step-tab");
  assert.equal(tabs.length, 5);
  const expected = ["Inspect", "Observe", "Differential", "Reveal", "Review"];
  tabs.forEach((tab, index) => {
    const visible = `${index + 1}. ${expected[index]}`;
    const accessible = tab.getAttribute("aria-label");
    assert.equal(tab.textContent, visible);
    assert.equal(accessible, `${visible}, step ${index + 1} of 5`);
    assert.equal(accessible.startsWith(visible), true);
  });
});

test("starter route completes twelve unique paired cases without revealing the next case", () => {
  const { root, window } = caseHarness(caseUiFiles);
  const find = predicate => caseFind(root, predicate)[0];
  const button = label => find(node => node.tagName === "BUTTON" && node.textContent === label);
  const before = window.DOCUTIS_CASES.cases.map(item => caseFingerprint(item));
  const expected = ["case-g25-02", "case-g25-01", "case-g25-06", "case-g25-05", "case-g30-01", "case-g26-02", "case-g26-01", "case-x20261203-01", "case-g32-01", "case-g33-01", "case-g27-05", "case-b20261203-01"];
  assert.equal(new Set(expected).size, 12);
  assert.equal(window.DOCUTIS_CASE_APP.pathwayFor("starter-foundations").count, 12);
  assert.equal(caseFind(root, node => node.id?.startsWith("guided-path-starter-")).length, 6);
  button("Start all 12 cases").dispatch("click");
  for (const [index, id] of expected.entries()) {
    const item = window.DOCUTIS_CASES.cases.find(entry => entry.id === id);
    assert.equal(item.diagnosticGroundTruth.confirmationMethod, "histopathology");
    assert.match(caseText(root), new RegExp(`Starter path · Case ${index + 1} of 12`));
    assert.equal(caseFind(root, node => node.tagName === "IMG")[0].src, item.images.find(image => image.type === "clinical").src);
    assert.equal(caseFind(root, node => node.className === "case-starter-comparison").length, 0);
    assert.doesNotMatch(caseText(root), /Recorded diagnosis:|Evidence type on record:/);
    const revealTab = find(node => node.getAttribute?.("aria-label") === "4. Reveal, step 4 of 5");
    assert.equal(revealTab.disabled, true);
    button("Next step").dispatch("click");
    // The existing observation and reasoning gates still apply.
    button("Next step").dispatch("click");
    assert.match(caseText(root), /Record your observations before continuing/);
    const field = find(node => node.className === "case-answer");
    field.value = "Describe the visible distribution; keep uncertainty.";
    field.dispatch("change");
    button("Show dermoscopy").dispatch("click");
    const paired = item.pairedModality;
    assert.ok(!caseText(root).includes(paired.reasoningImpact), "source interpretation held until reveal");
    button("Next step").dispatch("click");
    assert.ok(!caseText(root).includes(paired.reasoningImpact), "differential does not give the verdict away");
    caseFind(root, node => node.className === "case-answer").forEach(answer => {
      answer.value = "Uncertain";
      answer.dispatch("change");
    });
    button("Next step").dispatch("click");
    button("Reveal diagnosis").dispatch("click");
    button("Next step").dispatch("click");
    const summary = find(node => node.className === "case-starter-summary");
    assert.match(caseText(summary), /What do I see\?|What does dermoscopy add\?|What remains uncertain\?/);
    const full = find(node => node.tagName === "DETAILS" && node.children.some(child => child.textContent === "Full case explanation and sources"));
    assert.ok(full);
    assert.equal(full.open, false);
    const comparison = find(node => node.className === "case-starter-comparison");
    if ([1, 3, 4, 6, 9, 11].includes(index)) {
      assert.ok(comparison, `comparison at case ${index + 1}`);
      assert.equal(caseFind(comparison, node => node.tagName === "IMG").length, 2);
      const allowedImages = new Set(expected.slice(0, index + 1).flatMap(caseId => window.DOCUTIS_CASES.cases.find(entry => entry.id === caseId).images.map(image => image.src)));
      caseFind(comparison, node => node.tagName === "IMG").forEach(image => assert.ok(allowedImages.has(image.src)));
    } else assert.equal(comparison, undefined);
    button(index === 11 ? "Finish learning path" : "Start next comparison case").dispatch("click");
  }
  assert.match(caseText(root), /Completed: Start here: 12 cases in five lessons/);
  assert.deepEqual(window.DOCUTIS_CASES.cases.map(item => caseFingerprint(item)), before);
});

test("each starter lesson launches independently and bilingual goals survive without answer-bearing labels", () => {
  const { root, window } = caseHarness(caseUiFiles);
  for (const [id, count] of [["network", 2], ["face", 3], ["acral", 2], ["plaques", 3], ["nails", 2]]) {
    assert.equal(window.DOCUTIS_CASE_APP.pathwayFor(`starter-${id}`).count, count);
    assert.equal(window.DOCUTIS_CASE_APP.openPathway(`starter-${id}`), true);
    const goal = caseFind(root, node => node.className === "case-starter-goal")[0];
    assert.ok(goal.getAttribute("data-en"));
    assert.ok(goal.getAttribute("data-tr"));
    assert.doesNotMatch(caseText(root), /Recorded diagnosis:|Evidence type on record:/);
    caseFind(root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[0].dispatch("click");
  }
});

test("phone cases require exactly one finding and one reveal after opening, never a marker or source tap", () => {
  const cases = [
    ["starter-network", "case-g25-02"], ["starter-face", "case-g25-06"], ["starter-acral", "case-g26-02"],
    [null, "case-g25-03"], [null, "case-g32-01"], [null, "case-bcc-nodular-dermoscopy"]
  ];
  for (const [lesson, id] of cases) {
    const harness = caseHarness([...caseUiFiles.slice(0, -1), "how-to-think-data.js", "case-app.js"]);
    const item = harness.window.DOCUTIS_CASES.cases.find(entry => entry.id === id);
    harness.window.matchMedia = query => ({ matches: query === "(max-width: 700px)" });
    harness.document.documentElement = { lang: lesson ? "tr" : "en" };
    const find = predicate => caseFind(harness.root, predicate)[0];
    const byText = (tag, text) => find(node => node.tagName === tag && node.textContent === text);
    const launch = lesson
      ? find(node => node.id === "guided-path-" + lesson)
      : find(node => node.getAttribute?.("aria-label") === "Start case: " + item.title);
    let taps = 0;
    const tap = node => { assert.ok(node); assert.equal(node.disabled, false); taps++; node.dispatch("click"); };
    tap(launch);
    assert.ok(find(node => node.tagName === "IMG"));
    const mark = byText("BUTTON", lesson ? "İstersen işaretle" : "Mark region (optional)");
    assert.equal(mark.getAttribute("aria-expanded"), "false");
    assert.equal(find(node => node.id === "caseQuickRegionGrid").hidden, true);
    assert.equal(find(node => node.tagName === "SELECT"), undefined);
    const reveal = byText("BUTTON", lesson ? "Açıklamayı Aç" : "Open explanation");
    assert.equal(reveal.disabled, true);
    assert.ok(!caseText(harness.root).includes(item.diagnosisLabel));
    assert.equal(find(node => node.className === "case-how-to-think"), undefined);

    tap(byText("BUTTON", lesson ? "Renk farklılığı" : "Colour variation"));
    assert.equal(reveal.disabled, false);
    assert.ok(!caseText(harness.root).includes(item.diagnosisLabel));
    tap(reveal);
    assert.equal(taps, 3);
    assert.ok(caseText(harness.root).includes(item.diagnosisLabel));
    const details = find(node => node.className === "case-disclosure case-quick-sources");
    assert.equal(details.open, false);
    assert.ok(caseFind(details, node => node.tagName === "A").some(link => link.href === item.images[0].sourceUrl));
    assert.ok(byText("SUMMARY", lesson ? "Nasıl düşünmeli?" : "How to think"));
    assert.equal(harness.document.activeElement.className, "case-quick-result");
  }
});

test("phone region marking is visible, keyboard-focusable, optional and cleared between cases", () => {
  const harness = caseHarness(caseUiFiles);
  harness.window.matchMedia = () => ({ matches: true });
  assert.equal(harness.window.DOCUTIS_CASE_APP.openPathway("starter-network"), true);
  const find = predicate => caseFind(harness.root, predicate)[0];
  const button = text => find(node => node.tagName === "BUTTON" && node.textContent === text);
  const mark = button("Mark region (optional)");
  assert.ok(mark);
  mark.dispatch("click");
  const grid = find(node => node.id === "caseQuickRegionGrid");
  assert.equal(grid.hidden, false);
  assert.equal(grid.children.length, 9);
  assert.equal(harness.document.activeElement, grid.children[0]);
  grid.children[4].dispatch("click");
  assert.equal(grid.children[4].getAttribute("aria-pressed"), "true");
  assert.equal(find(node => node.className === "case-quick-marker").hidden, false);
  assert.equal(button("Open explanation").disabled, true, "a region is not a finding");
  button("Cannot assess").dispatch("click");
  assert.equal(button("Open explanation").disabled, false);
  button("Open explanation").dispatch("click");
  button("Next case").dispatch("click");
  assert.equal(find(node => node.id === "caseQuickRegionGrid").hidden, true);
  assert.equal(find(node => node.className === "case-quick-marker").hidden, true);
  assert.equal(button("Open explanation").disabled, true);
});

test("regular phone cases continue in filtered list order with a fresh hidden diagnosis and stop at the last result", () => {
  const harness = caseHarness([...caseUiFiles.slice(0, -1), "how-to-think-data.js", "case-app.js"]);
  harness.window.matchMedia = () => ({ matches: true });
  const find = predicate => caseFind(harness.root, predicate)[0];
  const button = text => find(node => node.tagName === "BUTTON" && node.textContent === text);
  const title = () => find(node => node.tagName === "H3").textContent;
  const siteField = () => find(node => node.getAttribute?.("data-filter-key") === "anatomicalSite");
  siteField().value = "scalp";
  siteField().dispatch("input");
  const starts = caseFind(harness.root, node => node.getAttribute?.("aria-label")?.startsWith("Start case: "));
  assert.equal(starts.length, 8);
  starts[0].dispatch("click");
  const expected = ["A pink papule in the scalp", "A dark plaque on the scalp", "A small dark spot on the scalp", "A swollen, crusted bald area on the scalp", "Several smooth bald patches in dark hair",
    "Many plugged openings on the scalp, close up", "A crusted scalp plaque with hair loss in a child", "A blue-gray hairless spot on a baby’s scalp"];
  expected.forEach((name, i) => {
    assert.equal(title(), name);
    assert.equal(button("Next case"), undefined, "finish the case before continuing");
    assert.equal(button("Open explanation").disabled, true, "the finding does not carry over");
    assert.equal(find(node => node.className === "case-quick-explanation case-diagnosis-panel"), undefined);
    assert.equal(find(node => node.className === "case-how-to-think"), undefined);
    assert.equal(find(node => node.id === "caseQuickRegionGrid").hidden, true);
    button("Colour variation").dispatch("click");
    button("Open explanation").dispatch("click");
    assert.ok(find(node => node.className === "case-how-to-think"));
    if (i < expected.length - 1) {
      button("Next case").dispatch("click");
      assert.equal(harness.document.activeElement.textContent, "Inspect the images");
    } else {
      assert.equal(button("Next case"), undefined, "do not wrap or leave the filter");
      assert.equal(caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list").length, 2);
    }
  });
  caseFind(harness.root, node => node.tagName === "BUTTON" && node.textContent === "Back to case list")[1].dispatch("click");
  assert.equal(siteField().value, "scalp");
  assert.equal(harness.document.activeElement.getAttribute("aria-label"), "Start case: " + expected.at(-1));
});

test("the optional mobile image viewer magnifies without touching the finding, marker, or reveal", () => {
  const harness = caseHarness(caseUiFiles);
  harness.window.matchMedia = () => ({ matches: true });
  harness.window.addEventListener = () => {};
  harness.window.removeEventListener = () => {};
  harness.document.documentElement = { lang: "tr" };
  harness.document.body = new CaseElement("body", harness.document);
  const originalCreate = harness.document.createElement;
  harness.document.createElement = tag => {
    const node = originalCreate(tag);
    node.isConnected = true;
    if (tag === "dialog") {
      node.showModal = () => { node.open = true; };
      node.close = () => { node.open = false; node.dispatch("close"); };
      node.remove = () => { node.parentElement.children = node.parentElement.children.filter(child => child !== node); };
    }
    node.offsetWidth = node.clientWidth = 250;
    node.offsetHeight = node.clientHeight = 250;
    return node;
  };
  assert.equal(harness.window.DOCUTIS_CASE_APP.openCase("case-bcc-nodular-dermoscopy"), true);
  const find = predicate => caseFind(harness.root, predicate)[0];
  const button = text => find(node => node.tagName === "BUTTON" && node.textContent === text);
  const trigger = find(node => node.className === "case-quick-image-trigger");
  assert.equal(trigger.getAttribute("aria-label"), "Dermoskopik Görüntüyü Tam Ekran Aç");
  button("İstersen işaretle").dispatch("click");
  find(node => node.id === "caseQuickRegionGrid").children[4].dispatch("click");
  const mark = find(node => node.className === "case-quick-marker");
  const finding = button("Damar paterni");
  finding.dispatch("click");
  const reveal = button("Açıklamayı Aç");

  trigger.dispatch("click");
  const dialog = harness.document.body.children[0];
  assert.equal(dialog.open, true);
  const viewerFind = predicate => caseFind(dialog, predicate)[0];
  assert.equal(viewerFind(node => node.tagName === "IMG").src, trigger.children[0].src);
  const zoomOutBtn = viewerFind(node => node.tagName === "BUTTON" && node.textContent === "Uzaklaştır");
  const zoomInBtn = viewerFind(node => node.tagName === "BUTTON" && node.textContent === "Yakınlaştır");
  const resetZoomBtn = viewerFind(node => node.tagName === "BUTTON" && node.textContent === "Yakınlaştırmayı Sıfırla");
  assert.equal(zoomOutBtn.disabled, true);
  assert.equal(zoomInBtn.disabled, false);
  assert.equal(resetZoomBtn.disabled, true);
  zoomInBtn.dispatch("click");
  assert.equal(viewerFind(node => node.tagName === "OUTPUT").textContent, "150%");
  assert.equal(zoomOutBtn.disabled, false);
  assert.equal(resetZoomBtn.disabled, false);
  resetZoomBtn.dispatch("click");
  assert.equal(viewerFind(node => node.tagName === "OUTPUT").textContent, "100%");
  assert.equal(zoomOutBtn.disabled, true);
  assert.equal(resetZoomBtn.disabled, true);
  viewerFind(node => node.tagName === "BUTTON" && node.textContent === "Görüntüyü Kapat").dispatch("click");
  assert.equal(harness.document.body.children.length, 0);
  assert.equal(harness.document.activeElement, trigger);
  assert.equal(finding.getAttribute("aria-pressed"), "true");
  assert.equal(mark.hidden, false);
  assert.equal(reveal.disabled, false);
  assert.equal(find(node => node.className === "case-quick-explanation case-diagnosis-panel"), undefined);
  reveal.dispatch("click");
  assert.ok(find(node => node.className === "case-quick-explanation case-diagnosis-panel"));

  harness.document.documentElement.lang = "de";
  harness.window.DOCUTIS_LOCALE = {
    translate: text => ({
      "Open dermoscopic image full screen": "Dermatoskopisches Bild im Vollbild öffnen",
      "Use the arrow keys to pan around the image.": "Verschiebe den Bildausschnitt mit den Pfeiltasten."
    }[text] || text)
  };
  assert.equal(harness.window.DOCUTIS_CASE_APP.openCase("case-bcc-nodular-dermoscopy"), true);
  const deTrigger = find(node => node.className === "case-quick-image-trigger");
  assert.equal(deTrigger.getAttribute("aria-label"), "Dermatoskopisches Bild im Vollbild öffnen");
  deTrigger.dispatch("click");
  assert.equal(deTrigger.getAttribute("aria-label"), "Dermatoskopisches Bild im Vollbild öffnen");
  const deViewport = caseFind(harness.document.body.children[0], node => node.getAttribute?.("role") === "region")[0];
  assert.equal(deViewport.getAttribute("data-en-aria-label"), "Use the arrow keys to pan around the image.");
  assert.equal(deViewport.getAttribute("aria-label"), "Verschiebe den Bildausschnitt mit den Pfeiltasten.");
});

test("the case list reads the same from the case index as from the full registry", () => {
  const full = caseHarness(caseUiFiles);
  const light = caseHarness(caseUiFiles.map(file => file === "case-data.js" ? "case-index.js" : file).filter(file => file !== "case-batches.js"));
  const list = harness => caseText(harness.root);
  assert.equal(light.window.DOCUTIS_CASES, undefined);
  assert.equal(list(light), list(full));
  const filters = harness => caseFind(harness.root, node => node.tagName === "SELECT" && node.getAttribute("data-filter-key"));
  filters(full).forEach((select, at) => {
    const key = select.getAttribute("data-filter-key");
    for (const option of select.children.slice(0, 12)) {
      for (const harness of [full, light]) {
        const field = filters(harness)[at];
        field.value = option.value;
        field.dispatch("change");
      }
      assert.equal(list(light), list(full), `${key}: ${option.value}`);
    }
    for (const harness of [full, light]) caseFind(harness.root, node => node.textContent === "Reset case filters")[0].dispatch("click");
  });
});

test("a case opened from the index waits for its record, then shows it; a late record cannot replace a newer view", async () => {
  const settle = () => new Promise(resolve => setImmediate(resolve));
  const { root, window, document } = caseHarness(["data.js", "case-index.js", "review-status.js", "oss-feedback.js", "review-ui.js", "case-app.js"]);
  const records = {};
  const waiting = [];
  window.DOCUTIS_CASE_RECORD = id => records[id] || null;
  window.DOCUTIS_LOAD_CASE_RECORD = id => new Promise((resolve, reject) => waiting.push({ reject, deliver() { records[id] = loadCaseData().cases.find(item => item.id === id); resolve(records[id]); } }));
  const button = text => caseFind(root, node => node.tagName === "BUTTON" && node.textContent === text)[0];
  assert.equal(window.DOCUTIS_CASE_APP.openCase("case-p20261225-02"), true);
  assert.match(caseText(root), /Loading case exercises/);
  assert.doesNotMatch(caseText(root), /basal cell carcinoma/i);
  button("Back to case list").dispatch("click");
  waiting[0].deliver();
  await settle();
  assert.match(caseText(root), /223 cases shown/, "the reader had already gone back");

  window.DOCUTIS_CASE_APP.openCase("case-p20261225-02");
  assert.match(caseText(root), /Step 1 of 5/, "a loaded record opens at once");
  window.DOCUTIS_CASE_APP.openPathway("cutaneous-melanoma", "step");
  assert.equal(document.activeElement.getAttribute("role"), "status");
  waiting[1].deliver();
  await settle();
  assert.match(caseText(root), /Step 1 of 5/);
  assert.equal(document.activeElement.id, "caseStepHeading");
});

test("comparison headings that carry a case title are translated in Turkish and German", () => {
  const rules = fs.readFileSync(path.join(__dirname, "..", "locale.js"), "utf8");
  const german = fs.readFileSync(path.join(__dirname, "..", "german-locale.js"), "utf8");
  for (const heading of ["Compare with: ", "Features favouring "]) {
    assert.ok(rules.includes(`[/^${heading}(.+)$/`), `Turkish rule for ${heading}`);
    assert.ok(german.includes(`/^${heading}(.+)$/.exec(value)`), `German rule for ${heading}`);
  }
});

test("the case index carries the picture each list card shows", () => {
  const vm = require("node:vm");
  const context = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "case-index.js"), "utf8"), context);
  const pictures = item => item.images.map(({ type, src, dimensions }) => [type, src, dimensions?.width, dimensions?.height]);
  const plain = value => JSON.parse(JSON.stringify(value));
  const index = new Map(context.window.DOCUTIS_CASE_INDEX.cases.map(item => [item.id, item]));
  for (const item of require("../scripts/case").loadCaseData().cases) {
    assert.deepEqual(plain(pictures(index.get(item.id))), plain(pictures(item)), item.id);
    assert.ok(item.images.some(image => image.src), item.id);
  }
});

test("the pattern section fills in when the late pattern library arrives and leaves the rest of the case alone", async () => {
  const settle = () => new Promise(resolve => setImmediate(resolve));
  const files = ["data.js", "case-data.js", "review-status.js", "oss-feedback.js", "review-ui.js", "case-app.js"];
  const library = caseHarness(["pattern-data.js"]).window.DOCUTIS_PATTERNS;
  const open = () => {
    const { root, window } = caseHarness(files);
    const requests = [];
    window.DOCUTIS_LOAD_CASES = group => new Promise((resolve, reject) => requests.push({ group, resolve, reject }));
    const next = () => caseFind(root, node => node.tagName === "BUTTON" && /^Next step|^Next:/.test(node.textContent))[0].dispatch("click");
    window.DOCUTIS_CASE_APP.openCase("case-g18-01");
    next();
    return { root, window, requests, next };
  };
  const loaded = open();
  assert.match(caseText(loaded.root), /Step 2 of 5/);
  assert.equal(loaded.requests[0].group, "patterndata");
  assert.match(caseText(loaded.root), /Loading case exercises/);
  const note = caseFind(loaded.root, node => node.tagName === "SELECT")[0];
  loaded.window.DOCUTIS_PATTERNS = library;
  loaded.requests[0].resolve();
  await settle();
  assert.doesNotMatch(caseText(loaded.root), /Loading case exercises/);
  assert.match(caseText(loaded.root), /A named look is not a diagnosis/);
  assert.equal(caseFind(loaded.root, node => node.tagName === "SELECT")[0], note, "the learner's own fields are not redrawn");

  const moved = open();
  moved.next();
  moved.window.DOCUTIS_PATTERNS = library;
  moved.requests[0].resolve();
  await settle();
  assert.match(caseText(moved.root), /Step 3 of 5/);
  assert.doesNotMatch(caseText(moved.root), /A named look is not a diagnosis/, "a late library cannot write into a newer step");

  const failed = open();
  failed.requests[0].reject(new Error("offline"));
  await settle();
  assert.doesNotMatch(caseText(failed.root), /Loading case exercises/);
});
