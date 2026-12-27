"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function fixture() {
  const w = {};
  const context = vm.createContext({ window: w });
  const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  const run = file => vm.runInContext(read(file), context, { filename: file });
  for (const file of ["case-index", "image-quarantine", "pattern-data", "guided-data",
    "guided-patterns", "case-prose-locale", "german-case-locale"]) run(file + ".js");
  const html = read("guided.html");
  const chunks = new Set([...html.matchAll(/src="(case-chunks\/[^"?]+)/g)].map(m => m[1]));
  w.DOCUTIS_LOAD_CASE_RECORD = async id => {
    const entry = w.DOCUTIS_CASE_INDEX.cases.find(c => c.id === id);
    const file = "case-chunks/" + entry.chunk + ".js";
    assert.ok(chunks.has(file), file + " missing from guided reader");
    if (!w.DOCUTIS_CASE_DETAILS?.[id]) run(file);
    return w.DOCUTIS_CASE_DETAILS[id];
  };
  return w;
}

test("guided pilot uses documented dermoscopic observations and source differentials only", async () => {
  const w = fixture();
  const { ids, load } = w.DOCUTIS_GUIDED_DATA;
  assert.equal(ids.length, 10);
  assert.equal(new Set(ids).size, 10);
  const methods = new Set();
  const correctSlots = new Set();
  for (const id of ids) {
    const data = await load(id, "en");
    const source = w.DOCUTIS_CASE_DETAILS[id];
    methods.add(source.diagnosticGroundTruth.confirmationMethod);
    assert.equal(data.image.type, "dermoscopy");
    assert.ok(fs.existsSync(path.join(__dirname, "..", data.image.src)));
    assert.ok(w.DOCUTIS_QUARANTINE.playable(source.images));
    assert.equal(data.sourceUrl, data.image.sourceUrl);
    assert.equal(data.diagnosis, source.diagnosisLabel);
    assert.equal(data.regions.length, 0);
    assert.ok(data.structures.length > 0);
    for (const s of data.structures) {
      assert.ok(source.patterns.some(p =>
        p.modality === "dermoscopy" && p.certainty === "clearly_visible" && p.specificityNote === s.note &&
        w.DOCUTIS_PATTERNS.links.some(l => l.casePatternId === p.id && l.canonicalId === s.id)));
    }
    assert.equal(data.options.length, source.differentials.length);
    assert.equal(data.differentials.length, data.options.length - 1);
    const answer = data.options.find(o => o.id === data.correctId);
    assert.equal(answer.label, id === "case-g25-05" ? "Lentigo maligna" : data.diagnosis);
    correctSlots.add(answer.id);
    for (const row of data.differentials) {
      assert.notEqual(row.id, answer.id);
      assert.equal(row.reason, source.differentials.find(x => x.diagnosis === row.label).teachingDistinction);
    }
    assert.ok(data.verification.includes(source.teachingPoints.at(-1).text));
    for (const lang of ["de", "tr"]) {
      const local = await load(id, lang);
      assert.equal(local.correctId, data.correctId);
      assert.notEqual(local.reasoning, data.reasoning);
      assert.ok(!local.verification.includes(source.teachingPoints.at(-1).text));
      assert.equal(new Set(local.options.map(o => o.label)).size, data.options.length);
      local.structures.forEach((s, i) => assert.notEqual(s.note, data.structures[i].note));
      local.differentials.forEach((d, i) => assert.notEqual(d.reason, data.differentials[i].reason));
    }
  }
  assert.ok(correctSlots.size > 1);
  assert.ok(methods.has("clinical_diagnosis"));
});

test("guided reader rejects outside IDs, quarantined images and ambiguous dermoscopy frames", async () => {
  const w = fixture();
  const { ids, load } = w.DOCUTIS_GUIDED_DATA;
  await assert.rejects(load("case-g25-06"), /Unknown guided case/);
  const source = await w.DOCUTIS_LOAD_CASE_RECORD(ids[0]);
  const image = source.images.find(i => i.type === "dermoscopy");
  w.DOCUTIS_LOAD_CASE_RECORD = async () => ({ ...source, images: [image, image] });
  await assert.rejects(load(ids[0]), /image unavailable/);
  w.DOCUTIS_LOAD_CASE_RECORD = async () => ({ ...source, images: [{ ...image, src: w.DOCUTIS_QUARANTINE.list.hidden[0] }] });
  await assert.rejects(load(ids[0]), /image unavailable/);
});
