"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const images = require("../insitu-images.js");
const data = require("../insitu-data.js");
const engine = require("../insitu-engine.js");

const PENDING = "clinician review required";
const ISIC_ID = /^ISIC_\d{7}$/;
const LICENSE_URLS = { "CC-0": "https://creativecommons.org/publicdomain/zero/1.0/", "CC-BY": "https://creativecommons.org/licenses/by/4.0/" };
const LICENSE_NAMES = { "CC-0": "CC0 1.0", "CC-BY": "CC BY 4.0" };

function imageSize(buffer) {
  if (buffer.slice(0, 4).toString("ascii") === "RIFF" && buffer.slice(8, 12).toString("ascii") === "WEBP") {
    const chunk = buffer.slice(12, 16).toString("ascii");
    if (chunk === "VP8 ") return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buffer.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") {
      return { width: 1 + (buffer[24] | (buffer[25] << 8) | (buffer[26] << 16)), height: 1 + (buffer[27] | (buffer[28] << 8) | (buffer[29] << 16)) };
    }
  }
  assert.equal(buffer[0], 0xff); assert.equal(buffer[1], 0xd8);
  let offset = 2;
  while (offset < buffer.length) {
    assert.equal(buffer[offset], 0xff);
    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);
    if ([0xc0, 0xc1, 0xc2].includes(marker)) return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
    offset += 2 + length;
  }
  throw new Error("no frame header");
}

// ---- Images and provenance -------------------------------------------------
test("every quiz image has an ISIC id, a permitted licence, attribution and histopathology confirmation", () => {
  assert.ok(images.length >= 140 && images.length <= 230, `image count ${images.length}`);
  const seen = new Set();
  for (const image of images) {
    assert.match(image.id, ISIC_ID);
    assert.ok(!seen.has(image.id), `duplicate ${image.id}`);
    seen.add(image.id);
    assert.equal(image.confirmType, "histopathology", image.id);
    assert.ok(Object.hasOwn(LICENSE_URLS, image.license.isicValue), `${image.id} licence ${image.license.isicValue}`);
    assert.equal(image.license.url, LICENSE_URLS[image.license.isicValue], image.id);
    assert.equal(image.license.name, LICENSE_NAMES[image.license.isicValue], image.id);
    assert.ok(image.attribution && image.attribution.trim().length > 1, `${image.id} attribution`);
    assert.equal(image.sourceUrl, `https://api.isic-archive.com/images/${image.id}/`);
    assert.ok(["in_situ", "benign"].includes(image.cls), image.id);
    assert.ok(["head_neck", "trunk_limb", "acral"].includes(image.siteGroup), image.id);
    assert.ok(image.diagnosis.en && image.diagnosis.tr && image.site.en && image.site.tr, image.id);
    assert.ok(image.ageApprox == null || (Number.isInteger(image.ageApprox) && image.ageApprox > 0 && image.ageApprox < 110), image.id);
  }
});

test("licences follow the repository policy: no non-commercial images and an honest CC-BY note", () => {
  const text = read("insitu-images.js");
  assert.doesNotMatch(text, /BY-NC|NonCommercial|Non-Commercial|"CC-BY-SA"/i);
  const policy = read("CASE_LICENSING.md");
  for (const image of images) {
    assert.ok(policy.includes(image.license.name) || image.license.name === "CC0 1.0", image.license.name);
    if (image.license.isicValue === "CC-BY") {
      assert.equal(image.license.verified, false, `${image.id}: the CC-BY version is not stated per image by ISIC`);
      assert.match(image.license.note, /without a version number/);
    } else {
      assert.equal(image.license.verified, true);
    }
  }
  assert.match(read("assets/media/insitu/ATTRIBUTION.md"), /Images listed as CC-BY-NC were not used/);
});

test("classes come from histopathology records and the benign group excludes every in situ and malignant label", () => {
  for (const image of images) {
    const source = image.diagnosisSource;
    if (image.cls === "in_situ") {
      assert.equal(source.diagnosis_3, "Melanoma in situ", image.id);
      assert.match(source.diagnosis_1, /Malignant/);
    } else {
      assert.notEqual(source.diagnosis_3, "Melanoma in situ", image.id);
      assert.doesNotMatch(source.diagnosis_1 || "", /Malignant/, image.id);
      assert.doesNotMatch(image.diagnosis.en, /melanoma/i, image.id);
    }
  }
});

test("the set is balanced across classes and sites and the benign class includes mimics", () => {
  const count = (cls, group) => images.filter(i => i.cls === cls && (!group || i.siteGroup === group)).length;
  const share = count("in_situ") / images.length;
  assert.ok(share >= 0.4 && share <= 0.5, `in situ share ${share}`);
  assert.ok(count("benign") > count("in_situ"), "the benign group is the larger one");
  for (const cls of ["in_situ", "benign"]) {
    assert.ok(count(cls, "head_neck") >= 20, `${cls} head and neck`);
    assert.ok(count(cls, "trunk_limb") >= 20, `${cls} trunk and limb`);
  }
  const benign = new Set(images.filter(i => i.cls === "benign").map(i => i.diagnosisSource.diagnosis_3));
  for (const label of ["Nevus", "Solar lentigo", "Seborrheic keratosis", "Lichen planus like keratosis"]) assert.ok(benign.has(label), label);
  const mimicShare = images.filter(i => i.cls === "benign" && i.diagnosisSource.diagnosis_3 !== "Nevus").length / count("benign");
  assert.ok(mimicShare >= 0.4, `mimic share ${mimicShare}`);
});

test("image files exist, match their recorded checksum and size, and were not enlarged", () => {
  const folder = path.join(root, "assets/media/insitu");
  const files = fs.readdirSync(folder).filter(name => name.endsWith(".jpg")).sort();
  assert.deepEqual(files, images.map(i => `${i.id}.jpg`).sort(), "orphan or missing image files");
  let total = 0;
  for (const image of images) {
    assert.equal(image.file, `assets/media/insitu/${image.id}.jpg`);
    const buffer = fs.readFileSync(path.join(root, image.file));
    total += buffer.length;
    assert.equal(crypto.createHash("sha256").update(buffer).digest("hex"), image.sha256, image.id);
    assert.equal(buffer.length, image.bytes, image.id);
    const size = imageSize(buffer);
    assert.deepEqual({ width: image.width, height: image.height }, size, image.id);
    assert.ok(Math.max(size.width, size.height) <= 1600, `${image.id} edge ${size.width}x${size.height}`);
    assert.ok(buffer.length <= 250 * 1024, `${image.id} ${buffer.length} bytes`);
    // The original is recorded, not shipped: the copy must be at most its original resolution.
    assert.match(image.original.sha256, /^[0-9a-f]{64}$/);
    assert.ok(image.original.width >= size.width && image.original.height >= size.height, image.id);
    assert.ok(image.original.url.startsWith("https://isic-archive.s3.us-east-1.amazonaws.com/images/"), image.id);
    assert.match(image.modification, /(?:Downscaled|WebP) .* No cropping, retouching, colour change or annotation/);
    assert.match(image.id, ISIC_ID); // file names carry no diagnosis
  }
  assert.ok(total < 25 * 1024 * 1024, `image folder ${total} bytes`);
});

test("the attribution table lists every image with its licence and contributor", () => {
  const table = read("assets/media/insitu/ATTRIBUTION.md");
  for (const image of images) {
    const row = table.split("\n").find(line => line.includes(`[${image.id}]`));
    assert.ok(row, image.id);
    assert.ok(row.includes(image.license.name) && row.includes(image.attribution) && row.includes(image.sourceUrl), image.id);
  }
});

// ---- Content, sources, governance -----------------------------------------
const GERMAN = /(?<![\p{L}\p{N}])(?:und|oder|nicht|mit|bei|ist|sind|eine|einer|einem|ein|zu|von|für|auf|wird|werden|kann|sollte|soll|Haut|Befund|Befunde|Nachsorge|Behandlung|Untersuchung|Läsion|Hautkrebs|dem|den|der|die|das|des|auch|nach|aus|über|wenn|oder|Zeichen|Muster)(?![\p{L}\p{N}])|[äß]/iu;

function* walk(value, trail) {
  if (value && typeof value === "object" && typeof value.en === "string" && typeof value.tr === "string") { yield [trail, value]; return; }
  if (Array.isArray(value)) { for (const [i, item] of value.entries()) yield* walk(item, `${trail}[${i}]`); return; }
  if (value && typeof value === "object") for (const [key, item] of Object.entries(value)) if (key !== "sources") yield* walk(item, `${trail}.${key}`);
}
const pairs = [...walk(data, "data")].concat([...walk(images.map(i => ({ d: i.diagnosis, s: i.site })), "images")]);
const GERMAN_ALLOWED_PHRASES = [/Eğitim amaçlı/];

test("every learner-facing string has an English and a Turkish version", () => {
  assert.ok(pairs.length > 150, `pairs ${pairs.length}`);
  for (const [where, pair] of pairs) {
    assert.ok(pair.en.trim().length > 0 && pair.tr.trim().length > 0, where);
    if (pair.en.length > 40) assert.notEqual(pair.en, pair.tr, `${where}: untranslated`);
  }
});

test("Turkish strings contain no German words", () => {
  for (const [where, pair] of pairs) {
    const match = pair.tr.match(GERMAN);
    assert.ok(!match, `${where}: German word "${match && match[0]}" in: ${pair.tr}`);
  }
});

test("English strings contain no Turkish-only letters", () => {
  for (const [where, pair] of pairs) assert.doesNotMatch(pair.en, /[ğışİçöü]/i, where);
});

function headingCase() {
  const context = { window: {} };
  vm.runInNewContext(read("heading-case.js"), context);
  return context.window.DOCUTIS_HEADING_CASE;
}
const heading = headingCase();
const particles = new Set(["mı", "mi", "mu", "mü"]);
function titleCaseOk(text, lang) {
  const masked = text.replace("Chaos and Clues", "ChaosAndClues").replace("(e.g.,", "(Eg");
  let expected = heading[lang](masked);
  if (lang === "tr") {
    const words = masked.split(" "), last = words[words.length - 1];
    const bare = last.replace(/[?!:.,)]+$/, "");
    if (particles.has(bare)) { const out = expected.split(" "); out[out.length - 1] = out[out.length - 1].replace(/^./, c => c.toLocaleLowerCase("tr-TR")); expected = out.join(" "); }
  }
  return expected === masked;
}

test("headings use title case in both languages and question headings end with a question mark", () => {
  const headings = [];
  const add = (where, pair) => headings.push([where, pair]);
  data.ui.parts.forEach(part => add(`part ${part.id}`, part.title));
  [data.ui.moduleTitle, data.ui.sourcesHeading, data.ui.looksHeading, data.ui.whyHeading, ...Object.values(data.ui.headings), data.quiz.title, data.decisionCard.title, data.inverse.title,
    data.quiz.questionPrompt, data.quiz.confidence.prompt, data.quiz.filters.toggle, data.quiz.notes.heading, data.quiz.notes.general, data.quiz.notes.methodSummary,
    data.quiz.compare.open, data.quiz.compare.close, data.quiz.compare.heading, data.quiz.zoom.open, data.quiz.stats.calibration, data.quiz.stats.costs, data.quiz.stats.decisions,
    data.quiz.stats.byDiagnosis, data.quiz.stats.byDifficulty, data.quiz.stats.byRegion].forEach((pair, index) => add(`ui ${index}`, pair));
  [...data.trunkClues, ...data.faceClues, ...data.inverse.mimics, ...data.decisionCard.steps, ...data.decisionCard.outcomes].forEach(unit => add(unit.id, unit.title));
  assert.ok(headings.length >= 55);
  for (const [where, pair] of headings) {
    assert.ok(titleCaseOk(pair.en, "en"), `${where} EN: ${pair.en}`);
    assert.ok(titleCaseOk(pair.tr, "tr"), `${where} TR: ${pair.tr}`);
    assert.equal(pair.en.endsWith("?"), pair.tr.endsWith("?"), `${where}: question mark must match (${pair.en} / ${pair.tr})`);
  }
  assert.equal(data.quiz.title.tr, "Melanom İn Situ ve Benzerleri");
  assert.equal(data.ui.parts[1].title.tr, "Yüz – Lentigo Maligna İpuçları");
  assert.equal(data.decisionCard.outcomes[0].title.tr, "Biyopsi Endikasyonu");
  assert.equal(data.decisionCard.outcomes[1].title.tr, "Kısa Aralıklı Dijital Dermoskopik Takip (Ör. 3 Ay)");
});

test("the educational disclaimer and the draft notice are present exactly", () => {
  assert.equal(data.ui.disclaimer.tr, "Eğitim amaçlı. Tanı yerine geçmez.");
  assert.equal(data.ui.disclaimer.en, "Educational use only. Not a substitute for diagnosis.");
  assert.match(data.ui.draft.tr, /Hekim incelemesi bekleyen eğitim taslağı/);
  assert.match(data.ui.draft.en, /pending physician review/);
  const app = read("insitu-app.js");
  assert.match(app, /data\.ui\.disclaimer/);
  assert.match(app, /insitu-disclaimer-foot/);
});

function units() {
  return [...data.trunkClues, ...data.faceClues, ...data.inverse.mimics, ...data.decisionCard.steps, ...data.decisionCard.outcomes,
    ...Object.values(data.feedback.in_situ), ...Object.values(data.feedback.benign)];
}

test("every new clinical unit starts as clinician review required and none claims a review", () => {
  assert.equal(data.reviewStatus, PENDING);
  assert.equal(data.clinicalReview, null);
  assert.equal(units().length, 8 + 6 + 3 + 5 + 2 + 4 + 2);
  for (const unit of units()) {
    assert.equal(unit.reviewStatus, PENDING, unit.id);
    assert.equal(unit.clinicalReview, null, unit.id);
  }
  assert.doesNotMatch(read("insitu-data.js") + read("insitu-app.js"), /clinician reviewed|physician reviewed|Hekim tarafından incelendi/i);
});

test("existing review records are untouched by this module", () => {
  const status = JSON.parse(read("review-status.json"));
  assert.ok(!JSON.stringify(status).includes("insitu"));
  assert.ok(!status.assets.some(asset => /in-situ-hunter|insitu/i.test(asset.id)));
});

test("clue cards say what it looks like, why it matters and cite a verified source", () => {
  assert.equal(data.trunkClues.length, 8);
  assert.deepEqual(data.trunkClues.map(c => c.id), ["focal-atypical-network", "peripheral-dots-globules", "regression", "white-lines", "asymmetry-multicomponent", "ugly-duckling", "change-over-time", "changing-lesion-adult"]);
  assert.deepEqual(data.faceClues.map(c => c.id), ["asymmetric-follicular-openings", "grey-dots-circles", "annular-granular", "angulated-lines-polygons", "rhomboidal-structures", "obliterated-follicles"]);
  assert.equal(data.inverse.mimics.length, 3);
  for (const clue of [...data.trunkClues, ...data.faceClues, ...data.inverse.mimics]) {
    assert.ok(clue.title.en.length > 5 && clue.title.tr.length > 5, `${clue.id}.title`);
    for (const key of ["looks", "why"]) assert.ok(clue[key].en.length > 40 && clue[key].tr.length > 40, `${clue.id}.${key}`);
    assert.ok(clue.sources.length >= 1, clue.id);
  }
  // The brief asked for an age threshold. No verified source gives one, so the card must say so.
  const adult = data.trunkClues.find(c => c.id === "changing-lesion-adult");
  assert.match(adult.why.en, /no numeric age cut-off/);
  assert.match(adult.why.tr, /sayısal bir yaş sınırı/);
});

test("clue text never describes structures of an individual quiz image", () => {
  const text = JSON.stringify(data.feedback);
  assert.match(data.feedback.classLevelNote.en, /not annotated/);
  for (const guidance of [...Object.values(data.feedback.in_situ), ...Object.values(data.feedback.benign)]) {
    assert.match(guidance.lookFor.en, /^(Look for|First check|Chaos|Asymmetric)/, guidance.id);
    assert.doesNotMatch(guidance.lookFor.en, /\b(this image|this lesion shows|you can see|visible here)\b/i, guidance.id);
  }
  assert.ok(text.length > 500);
  assert.deepEqual(Object.keys(data.feedback.in_situ).sort(), ["acral", "head_neck", "trunk_limb"]);
  assert.deepEqual(Object.keys(data.feedback.benign).sort(), ["acral", "head_neck", "trunk_limb"]);
});

test("sources are real publications with a PubMed id and DOI, or named reference pages", () => {
  const sources = data.sources;
  const cited = new Set(["isic"]);
  for (const unit of units()) unit.sources.forEach(key => cited.add(key));
  data.inverse.sources.forEach(key => cited.add(key));
  assert.deepEqual([...cited].sort(), Object.keys(sources).sort(), "unused or missing sources");
  const required = ["rosendahl2012", "kittler2016", "rogers2016", "soyer2004", "lallas2018", "seidenari2010", "balagula2012", "gaudy2017", "ramji2021", "menzies2001", "altamura2008", "argenziano2008", "argenziano2010", "schiffner2000", "pralong2012", "tiodorovic2015", "lallas2016", "lallas2021", "nascimento2014"];
  for (const key of required) assert.ok(sources[key], key);
  for (const source of Object.values(sources)) {
    assert.ok(source.title && source.journal && source.authors, source.id);
    if (source.type === "article") {
      assert.match(source.pmid, /^\d{7,8}$/, source.id);
      assert.equal(source.url, `https://pubmed.ncbi.nlm.nih.gov/${source.pmid}/`, source.id);
      assert.ok(Number.isInteger(source.year) && source.year >= 1998 && source.year <= 2026, source.id);
      if (source.id === "rosendahl2012") assert.equal(source.doi, null);
      else { assert.match(source.doi, /^10\.\d{4,9}\/\S+$/, source.id); assert.equal(source.doiUrl, `https://doi.org/${source.doi}`, source.id); }
    } else {
      assert.match(source.url, /^https:\/\//, source.id);
      assert.match(source.accessed, /^\d{4}-\d{2}-\d{2}$/, source.id);
      assert.ok(source.note, source.id);
    }
  }
  assert.equal(sources.rogers2016.authors.startsWith("Rogers T"), true, "TADA is by Rogers et al.");
  assert.equal(sources.rogers2016.pmid, "28076252");
  assert.equal(sources.lallas2018.pmid, "29466542");
});

test("the decision card ends in biopsy guidance or 3-month follow-up, with sourced intervals and no diagnosis wording", () => {
  const card = data.decisionCard;
  assert.equal(card.steps.length, 5);
  assert.deepEqual(card.steps.map(s => s.id), ["compare-and-ask", "tada", "chaos-and-clues", "three-point", "face"]);
  const [biopsy, followUp] = card.outcomes;
  assert.equal(biopsy.title.tr, "Biyopsi Endikasyonu");
  assert.match(followUp.title.tr, /Kısa Aralıklı Dijital Dermoskopik Takip \(Ör\. 3 Ay\)/);
  const followText = JSON.stringify(followUp);
  assert.match(followText, /3 months/); assert.match(followText, /2\.5 to 4\.5 months/); assert.match(followText, /99\.2%/);
  assert.match(followText, /75% of lentigo maligna melanomas/);
  assert.match(followText, /6 weeks/); assert.match(followText, /annual/);
  assert.match(JSON.stringify(card.steps[1]), /94\.8%/); assert.match(JSON.stringify(card.steps[1]), /72\.3%/);
  assert.match(JSON.stringify(card.steps[3]), /96\.3%/); assert.match(JSON.stringify(card.steps[3]), /32\.8%/);
  const all = JSON.stringify(card);
  assert.doesNotMatch(all, /\b(is|are) (a |an )?melanoma\b|definitely|confirmed melanoma|rules out melanoma|definitive diagnosis/i);
  assert.doesNotMatch(JSON.stringify(card.steps.map(s => s.items.map(i => i.tr))), /kesin melanom|melanomdur/i);
  assert.match(card.caution.en, /treating physician/);
  assert.match(card.caution.tr, /tedaviyi yapan hekim/);
});

// ---- Engine ----------------------------------------------------------------
const MIN = 60000;
const imgs = [
  { id: "ISIC_0000001", cls: "in_situ" }, { id: "ISIC_0000002", cls: "benign" },
  { id: "ISIC_0000003", cls: "in_situ" }, { id: "ISIC_0000004", cls: "benign" },
  { id: "ISIC_0000005", cls: "in_situ" }, { id: "ISIC_0000006", cls: "benign" }
];

test("Leitner boxes: a miss returns to box 1 in ten minutes, correct answers climb to box 5 and stop", () => {
  let state = engine.emptyState();
  const a = imgs[0], t0 = 1000000;
  state = engine.record(state, a, "benign", t0);
  assert.equal(state.items[a.id].box, 1);
  assert.equal(state.items[a.id].due, t0 + 10 * MIN);
  assert.equal(state.items[a.id].missed, 1);
  const days = [1, 3, 7, 21];
  let now = t0;
  for (const [index, d] of days.entries()) {
    now += 1;
    state = engine.record(state, a, "in_situ", now);
    assert.equal(state.items[a.id].box, index + 2);
    assert.equal(state.items[a.id].due, now + d * 1440 * MIN);
  }
  state = engine.record(state, a, "in_situ", now + 5);
  assert.equal(state.items[a.id].box, 5);
  state = engine.record(state, a, "benign", now + 6);
  assert.equal(state.items[a.id].box, 1, "a late miss falls back to box 1");
  assert.equal(state.items[a.id].seen, 7);
  assert.deepEqual(engine.BOX_MINUTES, [10, 1440, 4320, 10080, 30240]);
});

test("a first correct answer starts in box 2 and recording never mutates the previous state", () => {
  const before = engine.emptyState();
  const after = engine.record(before, imgs[1], "benign", 5);
  assert.equal(after.items[imgs[1].id].box, 2);
  assert.deepEqual(before, engine.emptyState());
  assert.notEqual(before, after);
});

test("selection order: retry after four cards, then due images by lowest box, then new images alternating classes", () => {
  let state = engine.emptyState(), session = engine.newSession();
  const now = 10 * 24 * 60 * MIN;
  const first = engine.pickNext(state, imgs, now, session, () => 0);
  assert.equal(first.reason, "new");
  assert.equal(first.image.cls, "in_situ");
  state = engine.record(state, first.image, "benign", now); // miss
  session = engine.afterAnswer(session, first.image, false, first.reason);
  const reasons = [];
  let t = now;
  for (let i = 0; i < 4; i += 1) {
    t += 1000;
    const pick = engine.pickNext(state, imgs, t, session, () => 0);
    reasons.push(pick.reason + ":" + pick.image.cls);
    state = engine.record(state, pick.image, pick.image.cls, t);
    session = engine.afterAnswer(session, pick.image, true, pick.reason);
  }
  assert.deepEqual(reasons, ["new:benign", "new:in_situ", "new:benign", "new:in_situ"]);
  const retry = engine.pickNext(state, imgs, t + 1000, session, () => 0);
  assert.equal(retry.reason, "retry");
  assert.equal(retry.image.id, first.image.id);

  const due = { version: 1, log: [], items: {
    ISIC_0000001: { box: 3, due: 5, seen: 2, correct: 2, missed: 0, lastCorrect: true, lastAt: 1 },
    ISIC_0000002: { box: 1, due: 9, seen: 2, correct: 1, missed: 1, lastCorrect: false, lastAt: 1 },
    ISIC_0000003: { box: 2, due: 1, seen: 1, correct: 1, missed: 0, lastCorrect: true, lastAt: 1 } } };
  const pick = engine.pickNext(due, imgs, 100, engine.newSession(), () => 0);
  assert.equal(pick.reason, "due");
  assert.equal(pick.image.id, "ISIC_0000002", "lowest box first");
  const notRepeated = engine.pickNext(due, imgs, 100, Object.assign(engine.newSession(), { last: "ISIC_0000002" }), () => 0);
  assert.notEqual(notRepeated.image.id, "ISIC_0000002");
});

test("when nothing is due or new the soonest image is offered and the last image is not repeated", () => {
  const items = {};
  imgs.forEach((image, i) => { items[image.id] = { box: 4, due: 1e15 + i, seen: 1, correct: 1, missed: 0, lastCorrect: true, lastAt: 1 }; });
  const state = { version: 1, items, log: [] };
  const session = Object.assign(engine.newSession(), { last: imgs[0].id });
  const pick = engine.pickNext(state, imgs, 1000, session, () => 0);
  assert.equal(pick.reason, "ahead");
  assert.equal(pick.image.id, imgs[1].id);
  assert.equal(engine.pickNext(state, [], 1000, session, () => 0), null);
});

test("sensitivity, specificity and their intervals are computed from first answers only", () => {
  let state = engine.emptyState();
  const answers = [["ISIC_0000001", "in_situ"], ["ISIC_0000003", "in_situ"], ["ISIC_0000005", "benign"], ["ISIC_0000002", "benign"], ["ISIC_0000004", "in_situ"]];
  answers.forEach(([id, answer], i) => { state = engine.record(state, imgs.find(x => x.id === id), answer, 1000 + i); });
  state = engine.record(state, imgs[4], "in_situ", 2000, { retry: true });
  const s = engine.stats(state);
  assert.deepEqual([s.tp, s.fn, s.tn, s.fp, s.answered, s.retries], [2, 1, 1, 1, 5, 1]);
  assert.equal(s.sensitivity, 2 / 3);
  assert.equal(s.specificity, 1 / 2);
  assert.ok(s.sensitivityCI.low < 2 / 3 && s.sensitivityCI.high > 2 / 3);
  assert.deepEqual(engine.stats(engine.emptyState()).sensitivity, null);
  const ci = engine.wilson(8, 10);
  assert.ok(Math.abs(ci.low - 0.4902) < 0.001 && Math.abs(ci.high - 0.9433) < 0.001, JSON.stringify(ci));
  assert.equal(engine.wilson(0, 0), null);
});

test("the missed-case list holds unsecured misses, in situ first", () => {
  let state = engine.emptyState();
  state = engine.record(state, imgs[1], "in_situ", 1); // benign missed
  state = engine.record(state, imgs[0], "benign", 2); // in situ missed
  state = engine.record(state, imgs[2], "benign", 3); // missed, then learned
  for (let i = 0; i < 4; i += 1) state = engine.record(state, imgs[2], "in_situ", 4 + i);
  state = engine.record(state, imgs[4], "in_situ", 9); // never missed
  const list = engine.missed(state, imgs).map(entry => entry.image.id);
  assert.deepEqual(list, ["ISIC_0000001", "ISIC_0000002"]);
});

test("stored progress survives a reload, drops unknown images and ignores corrupt or foreign data", () => {
  const store = { data: {}, getItem(k) { return k in this.data ? this.data[k] : null; }, setItem(k, v) { this.data[k] = v; }, removeItem(k) { delete this.data[k]; } };
  let state = engine.record(engine.emptyState(), imgs[0], "in_situ", 1000);
  assert.equal(engine.save(store, state), true);
  assert.deepEqual(engine.load(store, imgs), state);
  assert.deepEqual(Object.keys(engine.load(store, [imgs[1]]).items), []);
  store.setItem(engine.STORAGE_KEY, "{not json");
  assert.deepEqual(engine.load(store, imgs), engine.emptyState());
  store.setItem(engine.STORAGE_KEY, JSON.stringify({ version: 99, items: { ISIC_0000001: { box: 3, due: 1 } }, log: [] }));
  assert.deepEqual(engine.load(store, imgs), engine.emptyState());
  store.setItem(engine.STORAGE_KEY, JSON.stringify({ version: 1, items: { ISIC_0000001: { box: 9, due: 1 }, ISIC_0000002: { box: 2, due: "x" }, ISIC_0000003: { box: 2, due: 5, seen: 1, correct: 1, missed: 0, lastCorrect: true, lastAt: 1 } }, log: [{ id: "ISIC_0000003", answer: "maybe", at: 1 }, { id: "ISIC_0000003", answer: "in_situ", at: 2 }] }));
  const loaded = engine.load(store, imgs);
  assert.deepEqual(Object.keys(loaded.items), ["ISIC_0000003"]);
  assert.equal(loaded.log.length, 1);
  assert.equal(engine.clear(store), true);
  assert.equal(store.getItem(engine.STORAGE_KEY), null);
  const broken = { setItem() { throw new Error("quota"); }, getItem() { throw new Error("denied"); }, removeItem() { throw new Error("denied"); } };
  assert.equal(engine.save(broken, state), false);
  assert.deepEqual(engine.load(broken, imgs), engine.emptyState());
  assert.equal(engine.clear(broken), false);
});

test("the log is capped so storage stays small", () => {
  let state = engine.emptyState();
  for (let i = 0; i < engine.MAX_LOG + 50; i += 1) state = engine.record(state, imgs[0], "in_situ", i);
  assert.equal(state.log.length, engine.MAX_LOG);
  assert.ok(JSON.stringify(state).length < 400000);
});

// ---- Page wiring -----------------------------------------------------------
test("the screen is wired into the page, loads its data on demand and keeps the home page light", () => {
  const html = read("index.html");
  assert.match(html, /<section id="inSituModule"[^>]*data-no-translate>/);
  assert.match(html, /<div id="inSituApp" class="js-only"><\/div>/);
  assert.match(html, /<link rel="stylesheet" href="insitu\.css\?v=[\w-]+">/);
  assert.match(html, /<template id="insituScripts">\s*<script src="weak-spot\.js\?v=[\w-]+"><\/script>\s*<script src="insitu-app\.js\?v=[\w-]+"><\/script>\s*<\/template>/, "the shell loads through the idle/on-open loader");
  assert.doesNotMatch(html.replace(/<template[\s\S]+?<\/template>/g, ""), /src="insitu-app\.js/, "the shell stays off the critical path");
  for (const lazy of ["insitu-data.js", "insitu-images.js", "insitu-notes.js", "insitu-engine.js", "insitu-study.js", "insitu-study-ui.js"]) assert.doesNotMatch(html, new RegExp(`<script src="${lazy}`), `${lazy} must load on demand`);
  assert.match(html, /<a href="#inSituModule" data-studio-nav="inSituModule" data-en="In Situ Hunter" data-tr="In Situ Avcısı" data-no-translate>In Situ Hunter<\/a>/);
  assert.match(html, /<a href="#inSituModule" class="studio-secondary-card studio-secondary-insitu">\s*<span>\s*<strong data-en="In Situ Hunter"/);
  const stamp = id => html.match(new RegExp(`${id}\\?v=([\\w-]+)`))[1];
  assert.equal(read("insitu-app.js").match(/const STAMP = "([\w-]+)"/)[1], stamp("insitu-app\\.js"), "on-demand scripts share the app stamp");
  assert.equal(stamp("insitu\\.css"), stamp("insitu-app\\.js"));
  assert.ok(/studio\.js\?v=[\w-]+/.test(html));
  const app = read("insitu-app.js");
  assert.doesNotMatch(app, /innerHTML|outerHTML|insertAdjacentHTML|document\.write/);
  assert.match(app, /loading: "lazy"/, "list thumbnails are lazy loaded");
  assert.match(app, /localStorage/);
});

test("the three-point checklist source note is bilingual", () => {
  const note = data.sources.dermoscopedia_3pt.note;
  assert.equal(note.en, "Source for the scoring cut-off of the checklist.");
  assert.equal(note.tr, "Kontrol listesinin puan eşiği için kaynak.");
});
