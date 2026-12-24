"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const { loadCaseData, validateCaseData } = require("../scripts/case");
const { loadLedger, validateLedger } = require("../scripts/acquisition");
const { validateValueGates } = require("../scripts/value-gate");
const { buildPublicStatus } = require("../scripts/review-governance");
const root = path.join(__dirname, "..");
const data = loadCaseData();
const batch = data.cases.filter(item => item.id.startsWith("case-m20261224-"));
const copy = value => JSON.parse(JSON.stringify(value));

test("the 24 early melanoma cases match their CC0 sources and stored image bytes", () => {
  const ledger = loadLedger();
  const status = new Map(buildPublicStatus().assets.map(item => [item.id, item.status]));
  const sources = new Set();
  assert.equal(batch.length, 24);
  assert.doesNotThrow(() => validateCaseData(data));
  assert.doesNotThrow(() => validateLedger(ledger, data));
  for (const item of batch) {
    const row = ledger.candidates.find(entry => entry.caseId === item.id);
    assert.equal(row.status, "accepted");
    assert.equal(status.get(item.id), "review required");
    assert.equal(item.clinicalReview, null);
    assert.equal(item.images.length, 1);
    const [image] = item.images;
    sources.add(image.sourceUrl);
    assert.equal(image.license, "CC0 1.0");
    const bytes = fs.readFileSync(path.join(root, image.src));
    assert.equal(bytes.includes(Buffer.from("Exif\0")), false, `${image.id} keeps metadata`);
    const hash = createHash("sha256").update(bytes).digest("hex");
    assert.ok(image.modificationsNotes.includes(hash), image.id);
    assert.equal(row.extraction[0].assetSha256, hash);
  }
  assert.equal(sources.size, 24);
});

test("labels follow the tissue record, and depth is never read from the image", () => {
  const count = label => batch.filter(item => item.diagnosisLabel === label).length;
  assert.equal(count("Melanoma in situ"), 12);
  assert.equal(count("Invasive melanoma"), 8);
  for (const item of batch) {
    const truth = item.diagnosticGroundTruth;
    assert.equal(truth.confirmationMethod, "histopathology");
    assert.equal(truth.histopathologySource, "dataset_metadata");
    assert.match(truth.confirmationNotes, /report and slides are not provided/);
    const meaning = item.teachingPoints[1].text;
    if (item.diagnosisLabel === "Invasive melanoma") {
      const thickness = truth.confirmationNotes.match(/Breslow thickness ([\d.]+) mm/)[1];
      assert.ok(Number(thickness) > 0);
      assert.ok(meaning.includes(`${thickness} mm`), item.id);
      assert.match(meaning, /measured in tissue, not in the image/);
    } else {
      assert.doesNotMatch(truth.confirmationNotes, /Breslow/);
      if (item.diagnosisLabel === "Melanoma in situ") assert.match(meaning, /cannot reliably separate/);
    }
    const before = [item.title, item.slug, item.patientContext.presentationNotes, ...item.images.flatMap(image => [image.alt, image.caption, image.src])].join(" ");
    assert.doesNotMatch(before, /melanoma|in situ|invasive|nevus|lentigo|keratosis/i, item.id);
  }
});

test("eight comparisons link in situ with invasive melanoma and four link in situ with a benign lesion", () => {
  const rows = data.comparisons.filter(row => row.id.startsWith("cmp-m20261224-"));
  assert.equal(rows.length, 12);
  const label = id => batch.find(item => item.id === id).diagnosisLabel;
  assert.ok(rows.every(row => label(row.caseIdA) === "Melanoma in situ"));
  assert.equal(rows.filter(row => label(row.caseIdB) === "Invasive melanoma").length, 8);
  const gated = batch.filter(item => item.valueGate.criteria.includes("in_situ_invasive_contrast"));
  assert.equal(gated.length, 16);
  assert.doesNotThrow(() => validateValueGates(data));
  const broken = copy(data);
  broken.cases.find(item => item.id === "case-m20261224-02").diagnosisLabel = "Melanoma in situ";
  assert.throws(() => validateValueGates(broken), /in_situ_invasive_contrast/);
});

test("the early melanoma cases read completely in English, Turkish and German", () => {
  const context = { window: { DOCUTIS_LOCALE: { refresh() {} } } };
  for (const name of ["case-prose-locale.js", "how-to-think-data.js", "german-locale.js", "german-case-locale.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context);
  }
  const tr = context.window.DOCUTIS_CASE_PROSE_LOCALE;
  const de = context.window.DOCUTIS_GERMAN_LOCALE;
  const notes = context.window.DOCUTIS_HOW_TO_THINK;
  for (const item of batch) {
    const comparison = data.comparisons.find(row => row.id === item.compareWith[0]);
    const prose = [item.title, item.diagnosisLabel, item.diagnosticGroundTruth.confirmationNotes, item.diagnosticGroundTruth.confidenceNote,
      item.clinicalAction, item.patientContext.anatomicalSite, item.patientContext.presentationNotes, ...item.observations.map(x => x.text), ...item.interpretations.map(x => x.text),
      ...item.differentials.flatMap(x => [x.diagnosis, x.teachingDistinction, ...x.supportingFeatures, ...x.contradictingFeatures]),
      ...item.teachingPoints.flatMap(x => [x.title, x.text]),
      ...comparison.sharedFeatures, ...comparison.favouringA, ...comparison.favouringB, comparison.commonTrap, comparison.limits];
    for (const text of prose) {
      assert.ok(tr[text], `Turkish missing ${item.id}: ${text}`);
      assert.ok(de[text], `German missing ${item.id}: ${text}`);
    }
    for (const lang of ["en", "tr", "de"]) {
      const words = notes[item.id][lang].trim().split(/\s+/u).length;
      assert.ok(words >= 80 && words <= 150, `${item.id} ${lang}: ${words}`);
    }
    assert.equal(de[notes[item.id].en], notes[item.id].de);
  }
});
