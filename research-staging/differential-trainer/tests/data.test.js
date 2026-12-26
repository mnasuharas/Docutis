"use strict";
/* node --test research-staging/differential-trainer/tests/data.test.js */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const here = path.resolve(__dirname, ".."), root = path.resolve(here, "../..");
for (const file of ["data/comparisons.js", "data/cases.js", "data/references.js", "i18n/en.js", "i18n/de.js", "i18n/tr.js", "engine.js"]) require(path.join(here, file));
const { DDX_COMPARISONS: pairs, DDX_CASES: cases, DDX_REFERENCES: refs, DDX_I18N: i18n, DDX_ENGINE: E, DDX_PRINTED_MARKS: marks } = globalThis;
const registry = new Map(require(path.join(root, "scripts/training.js")).loadAll().caseData.cases.map(item => [item.id, item]));
const { tier } = require(path.join(here, "scripts/build-cases.js"));
const used = [...new Set(pairs.flatMap(pair => [pair.target, pair.other]))];
const LANGS = ["en", "de", "tr"], MARK = "DRAFT — CLINICIAN REVIEW REQUIRED";

test("pair ids are unique and neutral", () => {
  assert.equal(new Set(pairs.map(p => p.id)).size, pairs.length);
  for (const pair of pairs) assert.match(pair.id, /^ddx-\d{3}$/);
  assert.equal(new Set(pairs.map(p => [p.target, p.other].sort().join("|"))).size, pairs.length, "a case combination is used twice");
});
test("every case reference exists in the production registry and in the module data", () => {
  for (const id of used) { assert.ok(registry.has(id), id); assert.ok(cases[id], id); }
  assert.deepEqual(Object.keys(cases).sort(), used.slice().sort());
  for (const id of Object.keys(marks)) assert.ok(cases[id], id);
});
test("both sides of a pair use the declared modality", () => {
  for (const pair of pairs) for (const id of [pair.target, pair.other]) assert.equal(cases[id].modality, pair.modality, `${pair.id} ${id}`);
});
test("images exist, are not duplicated into the module, and have the recorded size", () => {
  for (const id of used) {
    const { src, width, height } = cases[id].image, bytes = fs.readFileSync(path.join(root, src));
    assert.match(src, /^assets\/media\//);
    if (bytes[0] === 0xff && bytes[1] === 0xd8) {
      let at = 2;
      while (!(bytes[at + 1] >= 0xc0 && bytes[at + 1] <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(bytes[at + 1]))) at += 2 + bytes.readUInt16BE(at + 2);
      assert.deepEqual([bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)], [width, height], src);
    }
  }
});
test("source labels, attribution, licence and verification match the registry exactly", () => {
  for (const id of used) {
    const own = cases[id], item = registry.get(id), image = item.images.find(entry => entry.id === own.image.id), truth = item.diagnosticGroundTruth;
    assert.equal(own.sourceLabel, item.diagnosisLabel);
    for (const key of ["src", "creator", "license", "licenseUrl", "source", "sourceUrl", "sourceVerificationStatus", "patientIdentifiable", "consentBasis"]) assert.equal(own.image[key], image[key], `${id} ${key}`);
    assert.equal(own.image.attribution, image.attribution || image.creator);
    assert.ok(own.image.attribution && own.image.license && own.image.sourceUrl, id);
    assert.equal(own.image.sourceVerificationStatus, "verified"); assert.equal(own.image.patientIdentifiable, false); assert.ok(own.image.consentBasis);
    assert.equal(own.verification.confirmationMethod, truth.confirmationMethod); assert.equal(own.verification.confirmationNotes, truth.confirmationNotes);
    assert.equal(own.verification.tier, tier(truth));
    if (truth.confirmationMethod !== "histopathology") assert.equal(own.verification.tier, "label", `${id} was upgraded`);
  }
});
test("displayed diagnosis labels stay consistent with the source label", () => {
  const same = {}; for (const id of used) (same[cases[id].sourceLabel] ||= []).push(id);
  for (const ids of Object.values(same)) for (const lang of LANGS) assert.equal(new Set(ids.map(id => i18n[lang].dx[id])).size, 1, `${lang} ${ids}`);
  const family = [[/melanoma|lentigo maligna/i, /melanom|lentigo maligna/i], [/basal cell/i, /basal cell|basalzell|bazal h/i], [/squamous/i, /squamous|plattenepithel|skuamöz/i], [/n(a)?evus/i, /nevus|nävus|nevüs/i],
    [/seborr/i, /seborr|seboreik/i], [/actinic/i, /actinic|aktini/i], [/angioker/i, /angioker|anjiyoker/i], [/trichobl/i, /trichobl|trikobl/i], [/sebaceous/i, /sebaceous|talgdrüsen|sebase/i], [/dermatofib/i, /dermatofib/i], [/keratoacanth/i, /keratoa/i], [/h(a)?emorrhage|hematoma/i, /haemorrhage|blutung|hemoraji/i]];
  for (const id of used) for (const [source, shown] of family) if (source.test(cases[id].sourceLabel)) for (const lang of LANGS) assert.match(i18n[lang].dx[id], shown, `${id} ${lang}`);
});
test("all three languages have identical structure and no empty text", () => {
  const shape = value => Array.isArray(value) ? value.map(shape) : value && typeof value === "object" ? Object.fromEntries(Object.keys(value).sort().map(key => [key, shape(value[key])])) : typeof value;
  for (const lang of LANGS) {
    assert.deepEqual(shape(i18n[lang]), shape(i18n.en), lang);
    (function walk(value, at) { if (typeof value === "string") assert.ok(value.trim() || at === "en.ui.translation", at); else for (const [key, child] of Object.entries(value)) walk(child, `${at}.${key}`); }(i18n[lang], lang));
    assert.deepEqual(Object.keys(i18n[lang].pairs).sort(), pairs.map(p => p.id).sort());
    for (const id of used) assert.ok(i18n[lang].dx[id] && i18n[lang].sites[id], `${lang} ${id}`);
    for (const pair of pairs) assert.ok(i18n[lang].groups[pair.group]);
  }
  const holes = text => (text.match(/\{\w+\}/g) || []).sort().join();
  for (const lang of ["de", "tr"]) for (const key of Object.keys(i18n.en.ui)) assert.equal(holes(i18n[lang].ui[key]), holes(i18n.en.ui[key]), `${lang}.${key}`);
  for (const lang of ["de", "tr"]) assert.ok(i18n[lang].ui.translation, "translations must be marked as unreviewed");
});
test("numbers in the literature sections are the same in every language", () => {
  const digits = text => (text.replace(/(\d)[.,](\d)/g, "$1.$2").match(/\d+(\.\d+)?/g) || []).sort().join(" ");
  for (const pair of pairs) for (const lang of ["de", "tr"]) assert.equal(digits(i18n[lang].pairs[pair.id].general), digits(i18n.en.pairs[pair.id].general), `${pair.id} ${lang}`);
});
test("separable pairs have a clue and four options, uncertain pairs have neither", () => {
  for (const pair of pairs) for (const lang of LANGS) {
    const copy = i18n[lang].pairs[pair.id];
    if (pair.verdict === "separable") { assert.ok(copy.clue); assert.equal(copy.options.length, 4); }
    else { assert.equal(pair.verdict, "uncertain"); assert.equal(copy.clue, undefined); assert.equal(copy.options, undefined); assert.equal(pair.control, false); }
  }
});
test("mode B options never name a diagnosis", () => {
  const names = /melanom|n(a|ä)?evus|nevüs|karzinom|carcinom|karsinom|keratos|keratoz|lentigo|angioker|anjiyoker|trichobl|trikobl|dermatofib|hyperplas|hemoraj|haemorrh|blutung/i;
  for (const lang of LANGS) for (const [id, copy] of Object.entries(i18n[lang].pairs)) for (const option of copy.options || []) assert.doesNotMatch(option[0], names, `${lang} ${id}`);
});
test("everything authored is marked as a draft and nothing claims review", () => {
  for (const pair of pairs) { assert.equal(pair.reviewStatus, MARK); assert.equal(pair.clinicalReview, null); }
  for (const id of used) assert.match(cases[id].docutisReviewStatus, /review required/i);
  assert.ok(fs.readFileSync(path.join(here, "index.html"), "utf8").includes(MARK));
  for (const file of fs.readdirSync(path.join(here, "reports"))) assert.match(fs.readFileSync(path.join(here, "reports", file), "utf8"), /DRAFT — CLINICIAN REVIEW REQUIRED/, file);
});
test("references resolve, are used, and carry DOI and PubMed id", () => {
  const cited = new Set(pairs.flatMap(p => p.refs));
  for (const pair of pairs) { assert.ok(pair.refs.length, pair.id); for (const id of pair.refs) assert.ok(refs[id], id); }
  for (const [id, ref] of Object.entries(refs)) { assert.ok(cited.has(id), `${id} is never cited`); assert.match(ref.doi, /^10\.\d{4,}\//); assert.match(ref.pmid, /^\d{7,8}$/); }
});

test("randomisation is balanced for side, question and option position", () => {
  const rng = E.seeded(42), pair = pairs.find(p => p.verdict === "separable"), n = 8000;
  let left = 0, asked = 0, best = 0; const place = [0, 0, 0, 0];
  for (let i = 0; i < n; i += 1) {
    const item = E.createItem(pair, "B", rng);
    left += item.sides.A === pair.target; asked += item.ask === pair.target; best += E.sideOf(item, item.ask) === "A"; place[item.optionOrder.indexOf(0)] += 1;
  }
  for (const value of [left, asked, best]) assert.ok(Math.abs(value / n - 0.5) < 0.03, String(value / n));
  for (const value of place) assert.ok(Math.abs(value / n - 0.25) < 0.03);
});
test("the correct answer follows the cases after randomisation", () => {
  const rng = E.seeded(7);
  for (const pair of pairs) for (const mode of E.MODES.filter(m => E.inMode(pair, m))) for (let i = 0; i < 40; i += 1) {
    const item = E.createItem(pair, mode, rng), side = item.sides.A === item.ask ? "A" : "B", wrong = side === "A" ? "B" : "A";
    assert.deepEqual(Object.values(item.sides).sort(), [pair.target, pair.other].sort());
    if (mode === "A") { assert.equal(E.grade(item, pair, side).outcome, "correct"); assert.equal(E.grade(item, pair, wrong).outcome, "incorrect"); assert.equal(E.grade(item, pair, "U").outcome, "cautious"); }
    if (mode === "B") { assert.deepEqual(item.optionOrder.slice().sort(), [0, 1, 2, 3]); assert.equal(E.grade(item, pair, "0").outcome, "correct"); assert.equal(E.grade(item, pair, "2").outcome, "incorrect"); }
    if (mode === "C") for (const value of ["A", "B", "U"]) assert.equal(E.grade(item, pair, value).outcome, "impression");
    if (mode === "D" && pair.verdict === "uncertain") { assert.equal(E.grade(item, pair, "U").outcome, "correct"); assert.deepEqual(E.grade(item, pair, side), { outcome: "overcall", hit: true }); assert.deepEqual(E.grade(item, pair, wrong), { outcome: "overcall", hit: false }); }
    if (mode === "D" && pair.verdict === "separable") assert.equal(E.grade(item, pair, side).outcome, "correct");
    assert.throws(() => E.grade(item, pair, "x"));
  }
});
test("exercise pools, filters and repeat list", () => {
  assert.deepEqual(E.MODES.map(mode => E.pool(pairs, { mode }).length), [13, 13, 20, 12]);
  for (const mode of ["A", "B"]) assert.ok(E.pool(pairs, { mode }).every(p => p.verdict === "separable"), "an uncertain pair is offered as separable");
  assert.ok(E.pool(pairs, { mode: "C", level: "1" }).every(p => p.difficulty === 1));
  assert.ok(E.pool(pairs, { mode: "C", group: "ak-scc" }).every(p => p.group === "ak-scc"));
  const sum = E.summarize([{ pairId: "a", outcome: "correct", hit: true, confidence: "high" }, { pairId: "b", outcome: "incorrect", confidence: "high" }, { pairId: "c", outcome: "cautious", confidence: "low" }, { pairId: "d", outcome: "overcall", hit: false, confidence: "high" }, { pairId: "e", outcome: "overcall", hit: true, confidence: "high" }]);
  assert.deepEqual(sum, { done: 5, correct: 1, cautious: 1, unscored: 0, highMiss: 2, repeat: ["b", "c", "d", "e"] });
});

test("source code uses no storage, network, worker or external resource", () => {
  const code = ["app.js", "engine.js", "index.html", "styles.css"].map(f => fs.readFileSync(path.join(here, f), "utf8")).join("\n");
  assert.doesNotMatch(code, /localStorage|sessionStorage|indexedDB|document\.cookie|\bcaches\b|serviceWorker|\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|innerHTML|\beval\(/);
  for (const match of code.matchAll(/(?:src|href)="([^"]+)"/g)) assert.doesNotMatch(match[1], /^(https?:)?\/\//);
  assert.doesNotMatch(code, /url\(["']?https?:/);
});
test("generated case data is in sync with the registry", () => {
  execFileSync(process.execPath, [path.join(here, "scripts/build-cases.js"), "--check"], { stdio: "pipe" });
});
test("no tracked or untracked change outside the module directory", () => {
  const git = (...args) => execFileSync("git", ["-C", root, ...args], { encoding: "utf8" }).split("\n").filter(Boolean);
  const base = git("merge-base", "HEAD", "origin/main")[0];
  const changed = [...git("diff", "--name-only", base), ...git("ls-files", "--others", "--exclude-standard")];
  assert.deepEqual(changed.filter(file => !file.startsWith("research-staging/differential-trainer/")), []);
});
