"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function loadInSituGlobals() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "insitu-data.js"), "utf8"), ctx);
  vm.runInNewContext(fs.readFileSync(path.join(root, "insitu-clue-media.js"), "utf8"), ctx);
  return ctx.window;
}

test("every In Situ trunk and face clue has at least 2 verified, licensed images", () => {
  const win = loadInSituGlobals();
  const data = win.DOCUTIS_INSITU;
  const media = win.DOCUTIS_INSITU_CLUE_MEDIA;
  assert.ok(data && media, "Expected DOCUTIS_INSITU and DOCUTIS_INSITU_CLUE_MEDIA");

  const allClues = [...(data.trunkClues || []), ...(data.faceClues || [])];
  assert.equal(allClues.length, 14);

  function assertImageRec(rec) {
    assert.ok(rec, "Missing image record");
    assert.ok(rec.file && fs.existsSync(path.join(root, rec.file)), `Missing file ${rec.file}`);
    if (rec.file.startsWith("assets/media/insitu-clues/")) {
      const size = fs.statSync(path.join(root, rec.file)).size;
      assert.ok(size <= 120 * 1024, `${rec.file} exceeds 120 KB (${size} bytes)`);
    }
    assert.ok(rec.width > 0 && rec.height > 0, `Invalid dimensions for ${rec.id}`);
    assert.ok(rec.license && rec.license.name && rec.license.url, `Missing license for ${rec.id}`);
    assert.ok(rec.attribution, `Missing attribution for ${rec.id}`);
    assert.ok(rec.sourceUrl && rec.sourceUrl.startsWith("https://"), `Missing sourceUrl for ${rec.id}`);
    for (const lang of ["en", "tr", "de"]) {
      assert.ok(rec.diagnosisLabel && rec.diagnosisLabel[lang], `Missing diagnosisLabel.${lang} for ${rec.id}`);
    }
  }

  for (const clue of allClues) {
    const entry = media.clues[clue.id];
    assert.ok(entry, `Missing clue media entry for ${clue.id}`);
    assert.ok(Array.isArray(entry.items) && entry.items.length >= 2, `Expected >= 2 images for ${clue.id}`);

    for (const item of entry.items) {
      const rec = media.images[item.imageId];
      assertImageRec(rec);
      for (const lang of ["en", "tr", "de"]) {
        assert.ok(item.caption && item.caption[lang], `Missing caption.${lang} for ${clue.id}/${item.imageId}`);
      }
    }
  }
});

test("every In Situ inverse mimic card has >= 3 images (>= 600px long side) plus a comparison row", () => {
  const win = loadInSituGlobals();
  const data = win.DOCUTIS_INSITU;
  const media = win.DOCUTIS_INSITU_CLUE_MEDIA;
  const mimics = data.inverse && data.inverse.mimics;
  assert.ok(Array.isArray(mimics) && mimics.length === 3, "Expected 3 inverse mimic cards");

  for (const mimic of mimics) {
    const entry = media.inverse && media.inverse[mimic.id];
    assert.ok(entry, `Missing inverse media entry for ${mimic.id}`);
    assert.ok(Array.isArray(entry.items) && entry.items.length >= 3, `Expected >= 3 images for ${mimic.id}`);
    assert.ok(entry.compare && entry.compare.mimic && entry.compare.lm, `Missing comparison row for ${mimic.id}`);

    const allItems = [...entry.items, entry.compare.mimic, entry.compare.lm];
    for (const item of allItems) {
      const rec = media.images[item.imageId];
      assert.ok(rec, `Missing image record ${item.imageId} in ${mimic.id}`);
      assert.ok(rec.file && fs.existsSync(path.join(root, rec.file)), `Missing file ${rec.file}`);
      assert.ok(Math.max(rec.width, rec.height) >= 600, `Expected >= 600px long side for ${rec.id} (${rec.width}x${rec.height})`);
      assert.ok(rec.license && rec.license.name && rec.license.url, `Missing license for ${rec.id}`);
      assert.ok(rec.attribution, `Missing attribution for ${rec.id}`);
      assert.ok(rec.sourceUrl && rec.sourceUrl.startsWith("https://"), `Missing sourceUrl for ${rec.id}`);
      for (const lang of ["en", "tr", "de"]) {
        assert.ok(rec.diagnosisLabel && rec.diagnosisLabel[lang], `Missing diagnosisLabel.${lang} for ${rec.id}`);
        assert.ok(item.caption && item.caption[lang], `Missing caption.${lang} for ${mimic.id}/${item.imageId}`);
      }
    }
  }
});

test("insitu-app.js lazy-loads insitu-clue-media.js in BASE_SCRIPTS", () => {
  const src = fs.readFileSync(path.join(root, "insitu-app.js"), "utf8");
  assert.match(src, /const BASE_SCRIPTS = \[[^\]]*"insitu-clue-media\.js"/);
});

test("decisionFlow provides complete EN/TR/DE algorithm content and print pocket card CSS", () => {
  const win = loadInSituGlobals();
  const flow = win.DOCUTIS_INSITU_CLUE_MEDIA.decisionFlow;
  assert.ok(flow && flow.entry && flow.branches.length === 2 && flow.outcomes.length === 3);

  const css = fs.readFileSync(path.join(root, "insitu.css"), "utf8");
  assert.match(css, /@page docutis-pocket-card\s*\{\s*size:\s*A5 portrait;/);
  assert.match(css, /\.insitu-flow\s*\{[^}]*page:\s*docutis-pocket-card;/);
  assert.match(css, /#biopsyPocketCard\s*\{\s*page:\s*docutis-pocket-card;\s*\}/);
  assert.match(css, /@media print/);
  assert.match(css, /\.insitu-flow-branches/);

  const trAll = [];
  const deAll = [];
  const enAll = [];
  function collect(obj) {
    if (!obj || typeof obj !== "object") return;
    if ("en" in obj && "tr" in obj && "de" in obj) {
      assert.ok(obj.en && obj.tr && obj.de, "Missing translation in decisionFlow");
      enAll.push(obj.en);
      trAll.push(obj.tr);
      deAll.push(obj.de);
      return;
    }
    Object.values(obj).forEach(collect);
  }
  collect(flow);

  const trText = trAll.join(" ");
  const enText = enAll.join(" ");
  const deText = deAll.join(" ");
  assert.doesNotMatch(trText, /\b(Taschenkarte|Untersuchungszimmer|Verlaufskontrolle|Lokalisation)\b/);
  assert.doesNotMatch(enText, /\b(Taschenkarte|Cep kartını|Untersuchungszimmer|Muayene)\b/);
  assert.doesNotMatch(deText, /\b(Print pocket card|Short-Interval Digital Follow-Up|Cep kartını)\b/);
});

test("German pocket card retains the clinical qualifications from the source", () => {
  const win = loadInSituGlobals();
  const flow = win.DOCUTIS_INSITU_CLUE_MEDIA.decisionFlow;
  assert.match(flow.intro.de, /kurzfristiger Verlaufskontrolle.*keine Diagnose/);
  assert.match(flow.entry.bullets[0].text.de, /übrigen Läsionen derselben Person/);
  const trunk = flow.branches.find(branch => branch.id === "trunk");
  assert.match(trunk.steps[1].body.de, /segmentale.*außer bei eindeutiger seborrhoischer Keratose/);
  assert.match(trunk.steps[2].body.de, /bei Untersuchenden ohne Expertenkenntnisse/);
  const followup = flow.outcomes.find(outcome => outcome.id === "follow-up");
  assert.match(followup.points[0].de, /6 Wochen ersetzten das 3-Monats-Intervall nicht/);
  assert.match(followup.points[1].de, /99,2 % im weiteren Verlauf/);
  assert.match(followup.points[3].de, /suspekten Gesichtsläsionen/);
});
