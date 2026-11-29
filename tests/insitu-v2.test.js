"use strict";

// In Situ Hunter v2: the stronger mimic set, per-image notes, difficulty, compare partners,
// decision scoring, calibration, filters and the zoom maths.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const images = require("../insitu-images.js");
const notes = require("../insitu-notes.js");
const data = require("../insitu-data.js");
const engine = require("../insitu-engine.js");

const byId = new Map(images.map(image => [image.id, image]));
const PENDING = "clinician review required";
const GERMAN = /(?<![\p{L}\p{N}])(?:und|oder|nicht|mit|bei|ist|sind|eine|einer|einem|ein|zu|von|für|auf|wird|werden|kann|sollte|soll|Haut|Befund|Befunde|Nachsorge|Behandlung|Untersuchung|Läsion|Hautkrebs|dem|den|der|die|das|des|auch|nach|aus|über|wenn|oder|Zeichen|Muster)(?![\p{L}\p{N}])|[äß]/iu;
const count = predicate => images.filter(predicate).length;

// ---- The image set -----------------------------------------------------------
test("the set is large enough, roughly 45/55 in situ to benign, and covers head and neck as well as trunk and limbs", () => {
  assert.ok(images.length >= 140 && images.length <= 230, `images ${images.length}`);
  const inSitu = count(i => i.cls === "in_situ");
  const share = inSitu / images.length;
  assert.ok(share >= 0.4 && share <= 0.5, `in situ share ${share}`);
  for (const cls of ["in_situ", "benign"]) for (const group of ["head_neck", "trunk_limb"]) assert.ok(count(i => i.cls === cls && i.siteGroup === group) >= 20, `${cls} ${group}`);
  for (const [cls, minimum] of [["in_situ", 8], ["benign", 10]]) assert.ok(count(i => i.cls === cls && i.siteGroup === "acral") >= minimum, `${cls} acral`);
  assert.equal(new Set(images.map(i => i.id)).size, images.length);
});

test("the added mimics and hard in situ groups are present", () => {
  assert.ok(count(i => i.subtype === "atypical_nevus") >= 15, "atypical or dysplastic nevi");
  assert.ok(count(i => i.subtype === "spitz") >= 4, "Spitz nevi");
  assert.ok(count(i => i.subtype === "ak" && i.siteGroup === "head_neck") >= 5, "pigmented actinic keratosis on the head and neck");
  assert.ok(count(i => i.subtype === "lplk" && i.siteGroup === "head_neck") >= 5, "lichen planus-like keratosis on the head and neck");
  assert.ok(count(i => i.subtype === "solar_lentigo" && i.siteGroup === "head_neck") >= 5, "solar lentigo on the face");
  assert.ok(count(i => i.subtype === "nevus_assoc") >= 5, "nevus-associated melanoma in situ");
  assert.ok(count(i => i.subtype === "acral") >= 8, "acral melanoma in situ");
  assert.ok(count(i => i.subtype === "lm") >= 15, "lentigo maligna");
  for (const image of images) {
    assert.equal(image.confirmType, "histopathology", image.id);
    assert.equal(image.cls === "in_situ", image.diagnosisSource.diagnosis_3 === "Melanoma in situ", image.id);
  }
});

test("licences and contributors are recorded for every image and no non-commercial licence is used", () => {
  const licences = new Set(images.map(i => i.license.isicValue));
  assert.deepEqual([...licences].sort(), ["CC-0", "CC-BY"]);
  assert.equal(count(i => i.license.isicValue === "CC-0") + count(i => i.license.isicValue === "CC-BY"), images.length);
  assert.ok(images.every(i => i.attribution && i.attribution.trim().length > 1));
  const table = read("assets/media/insitu/ATTRIBUTION.md");
  for (const image of images) assert.ok(table.includes(image.id), image.id);
  assert.doesNotMatch(read("insitu-images.js"), /BY-NC|NonCommercial|"CC-BY-SA"/i);
});

test("no contributor's imaging style is tied to one class", () => {
  const groups = new Map();
  for (const image of images) {
    const entry = groups.get(image.attribution) || { in_situ: 0, benign: 0 };
    entry[image.cls] += 1;
    groups.set(image.attribution, entry);
  }
  for (const [name, entry] of groups) {
    const total = entry.in_situ + entry.benign;
    if (total >= 8) assert.ok(Math.min(entry.in_situ, entry.benign) / total >= 0.25, `${name} ${JSON.stringify(entry)}`);
  }
  const typed = images.filter(i => i.dermoscopicType);
  for (const type of new Set(typed.map(i => i.dermoscopicType))) {
    const subset = typed.filter(i => i.dermoscopicType === type);
    if (subset.length >= 8) assert.ok(subset.some(i => i.cls === "in_situ") && subset.some(i => i.cls === "benign"), type);
  }
});

// ---- Difficulty and compare partners -------------------------------------------------
test("difficulty is 1 to 3, uses all levels, and follows the documented floors", () => {
  for (const image of images) assert.ok([1, 2, 3].includes(image.difficulty), image.id);
  for (const level of [1, 2, 3]) assert.ok(count(i => i.difficulty === level) >= 20, `level ${level}`);
  for (const image of images) {
    if (["lm", "nevus_assoc", "atypical_nevus", "spitz", "lplk", "ak"].includes(image.subtype)) assert.ok(image.difficulty >= 2, `${image.id} ${image.subtype}`);
    if (image.subtype === "solar_lentigo" && image.siteGroup === "head_neck") assert.ok(image.difficulty >= 2, image.id);
    if (image.subtype === "acral") assert.equal(image.difficulty, 3, image.id);
  }
  assert.match(notes.difficultyRule.en, /not been calibrated/);
  assert.match(notes.difficultyRule.tr, /kalibre edilmedi/);
});

test("compare partners exist, belong to the other class and are never the image itself", () => {
  for (const image of images) {
    assert.ok(Array.isArray(image.compare) && image.compare.length >= 1 && image.compare.length <= 2, image.id);
    assert.equal(new Set(image.compare).size, image.compare.length);
    for (const id of image.compare) {
      const partner = byId.get(id);
      assert.ok(partner, `${image.id} -> ${id}`);
      assert.notEqual(id, image.id);
      assert.notEqual(partner.cls, image.cls, `${image.id} -> ${id}`);
    }
  }
  // A partner may not be reused without limit, or a few images would stand in for the whole class.
  const uses = new Map();
  for (const image of images) for (const id of image.compare) uses.set(id, (uses.get(id) || 0) + 1);
  assert.ok(Math.max(...uses.values()) <= 5, `most used partner ${Math.max(...uses.values())}`);
});

// ---- Per-image notes -------------------------------------------------------------------
function* pairs(value, trail) {
  if (value && typeof value === "object" && typeof value.en === "string" && typeof value.tr === "string") { yield [trail, value]; return; }
  if (value && typeof value === "object") for (const [key, item] of Object.entries(value)) yield* pairs(item, `${trail}.${key}`);
}

test("every image has a note: a conservative description from a fixed vocabulary, or a general hint", () => {
  assert.deepEqual(Object.keys(notes.notes).sort(), images.map(i => i.id).sort());
  const v = notes.vocabulary;
  let detailed = 0, general = 0;
  for (const [id, note] of Object.entries(notes.notes)) {
    assert.ok([1, 2, 3].includes(note.rating), id);
    if (note.level === "detailed") {
      detailed += 1;
      assert.ok(note.pattern === null || v.patterns[note.pattern], `${id} pattern`);
      assert.ok(note.structures.length >= 1 && note.structures.length <= 4, `${id} structures`);
      note.structures.forEach(key => assert.ok(v.structures[key], `${id} ${key}`));
      assert.equal(new Set(note.structures).size, note.structures.length, id);
      assert.ok(note.symmetry === null || v.symmetry[note.symmetry], id);
    } else {
      general += 1;
      assert.equal(note.level, "general", id);
      assert.equal(note.pattern, null, id);
      assert.deepEqual(note.structures, [], id);
    }
    note.caveats.forEach(key => assert.ok(v.caveats[key], `${id} ${key}`));
  }
  assert.ok(detailed >= 120, `detailed ${detailed}`);
  assert.ok(general >= 1, "uncertain images are marked as general hints, not guessed");
  assert.equal(detailed + general, images.length);
});

test("the note vocabulary and method text exist in both languages, TR has no German and nothing claims histology", () => {
  const all = [...pairs(notes.vocabulary, "vocabulary"), ...pairs({ status: notes.status, method: notes.method, difficultyRule: notes.difficultyRule }, "notes")];
  assert.ok(all.length > 40);
  for (const [where, pair] of all) {
    assert.ok(pair.en.trim() && pair.tr.trim(), where);
    assert.doesNotMatch(pair.tr, GERMAN, `${where}: ${pair.tr}`);
    assert.doesNotMatch(pair.en, /[ğışİçöü]/i, where);
  }
  const wording = JSON.stringify([notes.vocabulary.patterns, notes.vocabulary.structures, notes.vocabulary.symmetry]);
  assert.doesNotMatch(wording, /histolog|biops|melanoma|carcinoma|diagnos|malignan|benign|nevus|naevus/i, "descriptions name structures only");
  for (const [key, entry] of Object.entries(notes.vocabulary.subtypes)) assert.ok(["in_situ", "benign"].includes(entry.class), key);
  for (const image of images) assert.equal(notes.vocabulary.subtypes[image.subtype].class, image.cls, `${image.id} subtype class`);
});

test("per-image notes are marked as an unreviewed educational draft and the clinical text stays free of image ids", () => {
  assert.equal(notes.reviewStatus, PENDING);
  assert.equal(notes.clinicalReview, null);
  assert.match(notes.status.en, /draft/i);
  assert.match(notes.method.en, /No physician has checked/);
  assert.match(notes.method.tr, /hiçbir hekim/i);
  assert.doesNotMatch(JSON.stringify(data), /ISIC_\d{7}/, "class-level guidance never refers to an individual image");
  const app = read("insitu-app.js");
  assert.match(app, /data\.ui\.draft/);
  assert.match(app, /insitu-draft-tag/);
  assert.match(app, /insitu-badge-general/);
  assert.equal(data.reviewStatus, PENDING);
  assert.equal(data.clinicalReview, null);
});

test("learner-facing v2 strings are paired, title-cased and free of German in Turkish", () => {
  const all = [...pairs(data.quiz, "quiz")];
  assert.ok(all.length > 60, `pairs ${all.length}`);
  for (const [where, pair] of all) {
    assert.ok(pair.en.trim() && pair.tr.trim(), where);
    if (pair.en.length > 40) assert.notEqual(pair.en, pair.tr, `${where}: untranslated`);
    assert.doesNotMatch(pair.tr, GERMAN, `${where}: ${pair.tr}`);
    assert.doesNotMatch(pair.en, /[ğışİçöü]/i, where);
  }
  assert.equal(data.quiz.decisions.biopsy.tr, "Biyopsi");
  assert.match(data.quiz.decisions.followup.tr, /^Kısa Aralıklı Takip/);
  assert.equal(data.quiz.confidence.sure.tr, "Emin");
  assert.equal(data.quiz.confidence.unsure.tr, "Emin Değilim");
  assert.equal(data.quiz.filters.modes.hard.tr, "Sadece zorlar");
  assert.equal(data.quiz.filters.modes.missed.tr, "Kaçırdıklarım");
  assert.equal(data.quiz.filters.regions.head_neck.tr, "Yüz, baş ve boyun");
  assert.equal(data.quiz.filters.regions.trunk_limb.tr, "Gövde ve ekstremiteler");
  assert.equal(data.quiz.filters.regions.acral.tr, "Avuç içi ve ayak tabanı (akral)");
  // The cost wording carries the one sourced figure and invents no numbers of its own.
  assert.match(data.quiz.cost.delayed.en, /75%/);
  assert.match(data.quiz.cost.delayed.en, /93%/);
  assert.deepEqual(data.quiz.cost.sources, ["altamura2008"]);
  assert.doesNotMatch(data.quiz.cost.unnecessary.en, /\d/);
});

// ---- Decisions, confidence, calibration -----------------------------------------------------
const inSitu = images.find(i => i.cls === "in_situ");
const benign = images.find(i => i.cls === "benign");
const T0 = Date.UTC(2026, 10, 29);

test("a biopsy calls the lesion in situ; follow-up and a routine check call it benign", () => {
  assert.deepEqual(engine.DECISIONS, ["biopsy", "followup", "routine"]);
  assert.equal(engine.answerOf("biopsy"), "in_situ");
  assert.equal(engine.answerOf("followup"), "benign");
  assert.equal(engine.answerOf("routine"), "benign");
  assert.equal(engine.isDecisionCorrect(inSitu, "biopsy"), true);
  assert.equal(engine.isDecisionCorrect(inSitu, "followup"), false);
  assert.equal(engine.isDecisionCorrect(inSitu, "routine"), false);
  assert.equal(engine.isDecisionCorrect(benign, "biopsy"), false);
  assert.equal(engine.isDecisionCorrect(benign, "followup"), true);
  assert.equal(engine.isDecisionCorrect(benign, "routine"), true);
});

test("the log keeps the decision and confidence, and ignores a decision that contradicts the answer", () => {
  let state = engine.record(engine.emptyState(), inSitu, "in_situ", T0, { decision: "biopsy", confidence: "sure" });
  assert.equal(state.log[0].decision, "biopsy");
  assert.equal(state.log[0].confidence, "sure");
  state = engine.record(state, benign, "benign", T0 + 1, { decision: "biopsy", confidence: "maybe" });
  assert.equal(state.log[1].decision, null, "a biopsy cannot be a benign answer");
  assert.equal(state.log[1].confidence, null);
  const reloaded = engine.sanitize(JSON.parse(JSON.stringify(state)), images);
  assert.deepEqual(reloaded.log, state.log);
});

test("calibration compares accuracy when sure with accuracy when unsure", () => {
  let state = engine.emptyState();
  const answers = [
    [inSitu, "biopsy", "sure"], [inSitu, "biopsy", "sure"], [benign, "biopsy", "sure"],
    [inSitu, "followup", "unsure"], [benign, "routine", "unsure"], [benign, "followup", null]
  ];
  answers.forEach(([image, decision, confidence], index) => {
    state = engine.record(state, Object.assign({}, image, { id: image.id + "" }), engine.answerOf(decision), T0 + index, { decision, confidence });
  });
  const { calibration } = engine.stats(state);
  assert.deepEqual([calibration.sure.n, calibration.sure.ok], [3, 2]);
  assert.deepEqual([calibration.unsure.n, calibration.unsure.ok], [2, 1]);
  assert.equal(calibration.unrated, 1);
  assert.equal(calibration.overconfidentMisses, 1);
  assert.ok(Math.abs(calibration.sure.rate - 2 / 3) < 1e-9);
  assert.ok(calibration.sure.ci.low < calibration.sure.rate && calibration.sure.ci.high > calibration.sure.rate);
});

test("costs count delayed diagnoses, unnecessary biopsies and the biopsy yield, and retries are left out", () => {
  let state = engine.emptyState();
  const run = (image, decision, retry) => { state = engine.record(state, image, engine.answerOf(decision), T0 + state.log.length, { decision, retry }); };
  run(inSitu, "followup"); run(inSitu, "routine"); run(inSitu, "biopsy");
  run(benign, "biopsy"); run(benign, "followup"); run(benign, "biopsy", true);
  const s = engine.stats(state);
  assert.equal(s.cost.delayed, 2);
  assert.equal(s.cost.unnecessaryBiopsies, 1);
  assert.equal(s.cost.biopsies, 2);
  assert.equal(s.cost.biopsyYield, 0.5);
  assert.equal(s.retries, 1);
  assert.deepEqual(s.decisions.biopsy, { in_situ: 1, benign: 1 });
  assert.equal(engine.stats(engine.emptyState()).cost.biopsyYield, null);
});

test("progress saved by version 1 still loads, and its answers count as unrecorded decisions", () => {
  const v1 = { version: 1, items: { [inSitu.id]: { box: 2, due: T0, seen: 1, correct: 1, missed: 0, lastCorrect: true, lastAt: T0 } },
    log: [{ id: inSitu.id, cls: "in_situ", answer: "in_situ", ok: true, at: T0, retry: false }, { id: "ISIC_0000000", answer: "benign", at: T0 }] };
  const storage = { getItem: () => JSON.stringify(v1) };
  const state = engine.load(storage, images);
  assert.equal(state.version, engine.VERSION);
  assert.equal(state.items[inSitu.id].box, 2);
  assert.equal(state.log.length, 1);
  const s = engine.stats(state);
  assert.equal(s.answered, 1);
  assert.equal(s.decisions.unrecorded, 1);
  assert.equal(s.calibration.unrated, 1);
  assert.equal(engine.load({ getItem: () => JSON.stringify({ version: 99, items: {}, log: [] }) }, images).log.length, 0);
});

// ---- Filters, modes and breakdowns ----------------------------------------------------------------
test("region filters and modes narrow the practice pool", () => {
  const state = engine.emptyState();
  assert.equal(engine.filterImages(images, state, {}).length, images.length);
  const face = engine.filterImages(images, state, { region: "head_neck" });
  assert.ok(face.length > 20 && face.every(i => i.siteGroup === "head_neck"));
  const trunk = engine.filterImages(images, state, { region: "trunk_limb" });
  const palms = engine.filterImages(images, state, { region: "acral" });
  assert.ok(palms.length >= 18 && palms.every(i => i.siteGroup === "acral"));
  assert.equal(face.length + trunk.length + palms.length, images.length);
  assert.ok(engine.filterImages(images, state, { mode: "hard" }).every(i => i.difficulty === 3));
  assert.ok(engine.filterImages(images, state, { mode: "easy" }).every(i => i.difficulty === 1));
  assert.ok(engine.filterImages(images, state, { mode: "medium", region: "trunk_limb" }).every(i => i.difficulty === 2 && i.siteGroup === "trunk_limb"));
  assert.equal(engine.filterImages(images, state, { mode: "missed" }).length, 0);
  assert.equal(engine.filterImages(images, state, { region: "elsewhere", mode: "nonsense" }).length, images.length, "unknown values fall back to all");
  const after = engine.record(engine.record(state, inSitu, "benign", T0), benign, "benign", T0 + 1);
  assert.deepEqual(engine.filterImages(images, after, { mode: "missed" }).map(i => i.id), [inSitu.id]);
  assert.deepEqual(engine.filterImages(images, after, { mode: "missed", region: inSitu.siteGroup === "head_neck" ? "trunk_limb" : "head_neck" }), []);
});

test("the next card comes from the filtered pool and an empty pool gives no card", () => {
  const hard = engine.filterImages(images, engine.emptyState(), { mode: "hard", region: "head_neck" });
  const session = engine.newSession();
  for (let i = 0; i < 20; i += 1) {
    const pick = engine.pickNext(engine.emptyState(), hard, T0, session, () => i / 20);
    assert.ok(hard.some(image => image.id === pick.image.id));
  }
  assert.equal(engine.pickNext(engine.emptyState(), [], T0, session), null);
});

test("accuracy breaks down by diagnosis group, difficulty and body region, first answers only", () => {
  let state = engine.emptyState();
  const pickOf = subtype => images.filter(i => i.subtype === subtype);
  const [a, b, c] = pickOf("atypical_nevus");
  state = engine.record(state, a, "benign", T0);
  state = engine.record(state, b, "in_situ", T0 + 1);
  state = engine.record(state, c, "benign", T0 + 2);
  state = engine.record(state, b, "benign", T0 + 3, { retry: true });
  const rows = engine.breakdown(state, images, "subtype");
  assert.equal(rows.length, 1);
  assert.deepEqual([rows[0].key, rows[0].n, rows[0].ok], ["atypical_nevus", 3, 2]);
  assert.ok(rows[0].ci.low < rows[0].rate && rows[0].rate < rows[0].ci.high);
  assert.ok(engine.breakdown(state, images, "difficulty").every(r => [1, 2, 3].includes(r.key)));
  assert.ok(engine.breakdown(state, images, "siteGroup").every(r => ["head_neck", "trunk_limb", "acral"].includes(r.key)));
  const mixed = engine.record(state, inSitu, "benign", T0 + 4);
  const sorted = engine.breakdown(mixed, images, "subtype");
  assert.ok(sorted[0].rate <= sorted[sorted.length - 1].rate, "weakest group first");
});

// ---- Zoom maths ---------------------------------------------------------------------------------------
test("zoom keeps the picture inside its frame, centres it at fit size and caps the scale", () => {
  const frame = { width: 400, height: 600 }, content = { width: 400, height: 300 };
  const start = engine.initialView(content, frame);
  assert.deepEqual(start, { scale: 1, x: 0, y: 150 }, "centred when smaller than the frame");
  assert.equal(engine.clampView({ scale: 0.2, x: 50, y: 50 }, content, frame).scale, 1);
  assert.equal(engine.clampView({ scale: 99, x: 0, y: 0 }, content, frame).scale, engine.MAX_ZOOM);
  const big = engine.clampView({ scale: 3, x: 500, y: 500 }, content, frame);
  assert.deepEqual([big.x, big.y], [0, 0], "cannot drag the corner past the frame");
  const far = engine.clampView({ scale: 3, x: -9999, y: -9999 }, content, frame);
  assert.deepEqual([far.x, far.y], [400 - 1200, 600 - 900]);
  assert.equal(engine.clampView({ scale: NaN, x: NaN, y: NaN }, content, frame).scale, 1);
});

test("zooming keeps the point under the finger fixed, and panning stays clamped", () => {
  const frame = { width: 400, height: 400 }, content = { width: 400, height: 400 };
  const view = engine.zoomAt(engine.initialView(content, frame), 2, 300, 100, content, frame);
  const sourceBefore = { x: 300, y: 100 };
  const sourceAfter = { x: (300 - view.x) / view.scale, y: (100 - view.y) / view.scale };
  assert.ok(Math.abs(sourceAfter.x - sourceBefore.x) < 1e-9 && Math.abs(sourceAfter.y - sourceBefore.y) < 1e-9);
  const back = engine.zoomAt(view, 1, 200, 200, content, frame);
  assert.deepEqual(back, { scale: 1, x: 0, y: 0 });
  const panned = engine.panBy(view, 10000, 10000, content, frame);
  assert.deepEqual([panned.x, panned.y], [0, 0]);
  assert.equal(engine.zoomAt(view, 50, 0, 0, content, frame).scale, engine.MAX_ZOOM);
});

test("the zoom viewer only moves and scales the picture and offers the original as an opt-in link", () => {
  const app = read("insitu-app.js");
  assert.match(app, /style\.transform/);
  assert.doesNotMatch(app, /getImageData|createImageData|canvas|\bfilter\s*:/i, "the picture is never redrawn or filtered");
  assert.match(app, /image\.original\.url/);
  assert.match(app, /referrerPolicy/);
  assert.match(app, /aria-modal/);
  assert.match(app, /Escape/);
  for (const image of images) assert.ok(image.original.url.startsWith("https://isic-archive.s3.us-east-1.amazonaws.com/images/"), image.id);
});

// ---- Version 3: palms and soles, low-pigment melanoma in situ and harder facial mimics ------------------
test("acral skin is its own region with matched in situ and benign cases and sourced class-level guidance", () => {
  const acral = images.filter(i => i.siteGroup === "acral");
  assert.ok(acral.filter(i => i.cls === "in_situ").length >= 8);
  assert.ok(acral.filter(i => i.cls === "benign").length >= 10);
  assert.ok(acral.filter(i => i.cls === "benign").some(i => i.subtype === "acral_nevus" || i.subtype === "nevus"));
  assert.ok(acral.every(i => i.cls === "benign" || i.subtype === "acral"), "acral in situ cases carry the acral subtype");
  assert.ok(acral.filter(i => i.cls === "in_situ").every(i => i.difficulty === 3));
  assert.ok(acral.filter(i => i.cls === "benign").every(i => i.difficulty >= 2));
  for (const image of acral) assert.ok(image.compare.every(id => byId.get(id).siteGroup === "acral" && byId.get(id).cls !== image.cls), `${image.id} compare partners`);
  for (const cls of ["in_situ", "benign"]) {
    const unit = data.feedback[cls].acral;
    assert.equal(unit.reviewStatus, PENDING);
    assert.equal(unit.clinicalReview, null);
    assert.deepEqual([...unit.sources].sort(), ["lallas2015", "saida2004"]);
    assert.ok(unit.lookFor.en.length > 100 && unit.lookFor.tr.length > 100);
  }
  assert.equal(data.sources.saida2004.pmid, "15492186");
  assert.equal(data.sources.saida2004.doi, "10.1001/archderm.140.10.1233");
  assert.equal(data.sources.lallas2015.pmid, "26211689");
  assert.equal(data.sources.lallas2015.doi, "10.1111/bjd.14045");
});

test("low-pigment melanoma in situ is grouped by appearance and flagged as a Docutis grouping, not an ISIC diagnosis", () => {
  const hypo = images.filter(i => i.subtype === "hypo");
  assert.ok(hypo.length >= 6);
  for (const image of hypo) {
    assert.equal(image.cls, "in_situ", image.id);
    assert.equal(image.diagnosisSource.diagnosis_3, "Melanoma in situ", image.id);
    assert.equal(image.difficulty, 3, image.id);
  }
  assert.equal(notes.vocabulary.subtypes.hypo.class, "in_situ");
  assert.ok(images.every(i => !/amelanotic|hypomelanotic/i.test(i.diagnosis.en)), "ISIC does not record amelanotic status, so no diagnosis claims it");
});

test("the facial mimic groups for lentigo maligna are larger and every added image is histopathology-confirmed and licensed", () => {
  const faceMimics = images.filter(i => i.cls === "benign" && i.siteGroup === "head_neck" && ["ak", "lplk", "solar_lentigo", "atypical_nevus"].includes(i.subtype));
  assert.ok(faceMimics.length >= 40, `facial mimics ${faceMimics.length}`);
  assert.ok(faceMimics.filter(i => i.difficulty >= 2).length >= 30);
  assert.ok(images.filter(i => i.cls === "in_situ" && i.siteGroup === "head_neck").length >= 30);
  for (const image of images) {
    assert.equal(image.confirmType, "histopathology", image.id);
    assert.ok(image.ageApprox == null || image.ageApprox >= 18, image.id);
  }
});
