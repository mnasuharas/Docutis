"use strict";
/* node --test research-staging/differential-trainer/tests/data.test.js */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const here = path.resolve(__dirname, ".."), root = path.resolve(here, "../..");
for (const file of ["data/comparisons.js", "data/cases.js", "data/references.js", "data/lesions.js", "data/evidence.js", "i18n/en.js", "i18n/en-2.js", "i18n/de.js", "i18n/de-2.js", "i18n/tr.js", "i18n/tr-2.js", "i18n/review.js", "engine.js", "adapter.js", "review-core.js"]) require(path.join(here, file));
const { DDX_COMPARISONS: pairs, DDX_CASES: cases, DDX_REFERENCES: refs, DDX_I18N: i18n, DDX_ENGINE: E, DDX_PRINTED_MARKS: marks } = globalThis;
const registry = new Map(require(path.join(root, "scripts/training.js")).loadAll().caseData.cases.map(item => [item.id, item]));
const { tier } = require(path.join(here, "scripts/build-cases.js"));
const used = [...new Set(pairs.flatMap(pair => [pair.target, pair.other]))];
const familyOf = id => globalThis.DDX_LESIONS.familyOf(cases[id]), lesionOf = globalThis.DDX_LESIONS.lesionOf, info = { pairs, familyOf, lesionOf };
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
    [/seborr/i, /seborr|seboreik/i], [/actinic/i, /actinic|aktini/i], [/angioker/i, /angioker|anjiyoker/i], [/trichobl/i, /trichobl|trikobl/i], [/sebaceous/i, /sebaceous|talgdrüsen|sebase/i], [/dermatofib/i, /dermatofib/i], [/keratoacanth/i, /keratoa/i], [/h(a)?emorrhage|h(a)?ematoma/i, /ha?emorrhage|blutung|hemoraji|h(a|ä)?ematoma|hämatom|hematom/i],
    [/kaposi/i, /kaposi/i], [/pyogenic/i, /pyogen|piyojenik/i], [/lymphang/i, /lymphang|lenfanj/i], [/psoriasis/i, /psoria/i], [/spitz/i, /spitz/i], [/blue/i, /blue|blau|mavi/i], [/lichen/i, /lichen|liken/i], [/protuberans/i, /protuberans/i], [/melanosis/i, /melanos|melanoz/i], [/bowen/i, /bowen/i]];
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
  const names = /melanom|n(a|ä)?evus|nevüs|karzinom|carcinom|karsinom|keratos|keratoz|lentigo|angioker|anjiyoker|trichobl|trikobl|dermatofib|hyperplas|hemoraj|ha?emorrh|blutung/i;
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
  for (const [id, ref] of Object.entries(refs)) { assert.ok(cited.has(id), `${id} is never cited`); if (id === "won2023") assert.equal(ref.doi, null); else assert.match(ref.doi, /^10\.\d{4,}\//); assert.match(ref.pmid, /^\d{7,8}$/); }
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
    const item = E.createItem(pair, mode, rng, info), side = item.sides.A === item.ask ? "A" : "B", wrong = side === "A" ? "B" : "A";
    assert.deepEqual(Object.values(item.sides).sort(), [pair.target, pair.other].sort());
    if (mode === "A") { assert.equal(E.grade(item, pair, side).outcome, "correct"); assert.equal(E.grade(item, pair, wrong).outcome, "incorrect"); assert.equal(E.grade(item, pair, "U").outcome, "cautious"); }
    if (mode === "B") { assert.deepEqual(item.optionOrder.slice().sort(), [0, 1, 2, 3]); assert.equal(E.grade(item, pair, "0").outcome, "correct"); assert.equal(E.grade(item, pair, "2").outcome, "incorrect"); }
    if (mode === "C" || mode === "E") for (const value of ["A", "B", "U"]) assert.equal(E.grade(item, pair, value).outcome, "impression");
    if (mode === "D" && pair.verdict === "uncertain") { assert.equal(E.grade(item, pair, "U").outcome, "correct"); assert.deepEqual(E.grade(item, pair, side), { outcome: "overcall", hit: true }); assert.deepEqual(E.grade(item, pair, wrong), { outcome: "overcall", hit: false }); }
    if (mode === "D" && pair.verdict === "separable") assert.equal(E.grade(item, pair, side).outcome, "correct");
    assert.throws(() => E.grade(item, pair, "x"));
  }
});
test("exercise pools, filters and repeat list", () => {
  assert.deepEqual(E.MODES.map(mode => E.pool(pairs, { mode }).length), [22, 22, 48, 21, 48]);
  for (const mode of ["A", "B"]) assert.ok(E.pool(pairs, { mode }).every(p => p.verdict === "separable"), "an uncertain pair is offered as separable");
  assert.ok(E.pool(pairs, { mode: "C", level: "1" }).every(p => p.difficulty === 1));
  assert.ok(E.pool(pairs, { mode: "C", group: "ak-scc" }).every(p => p.group === "ak-scc"));
  const sum = E.summarize([{ pairId: "a", outcome: "correct", hit: true, confidence: "high" }, { pairId: "b", outcome: "incorrect", confidence: "high" }, { pairId: "c", outcome: "cautious", confidence: "low" }, { pairId: "d", outcome: "overcall", hit: false, confidence: "high" }, { pairId: "e", outcome: "overcall", hit: true, confidence: "high" }]);
  assert.deepEqual(sum, { done: 5, reviewed: 0, correct: 1, cautious: 1, unscored: 0, highMiss: 2, repeat: ["b", "c", "d", "e"] });
});

test("source code uses no storage, network, worker or external resource", () => {
  const code = ["app.js", "engine.js", "adapter.js", "index.html", "styles.css", "data/lesions.js"].map(f => fs.readFileSync(path.join(here, f), "utf8")).join("\n");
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

/* ---------- v0.2 ---------- */
const CLAIM = { A: 0, B: 0, C: 0, D: 0 };
test("v0.2: at least 40 pairs; v0.1 pairs keep their ids and cases", () => {
  assert.ok(pairs.length >= 40);
  assert.deepEqual([pairs[0].target, pairs[7].target, pairs[7].other, pairs[19].other], ["case-g25-01", "case-g25-05", "case-g30-01", "case-b20261203-02"]);
});
test("a graded pair has recorded histopathology on its malignant side; others are never graded", () => {
  const malignant = new Set(["melanoma", "lentigo-maligna", "basal-cell-carcinoma", "squamous-cell-carcinoma", "squamous-cell-carcinoma-in-situ", "keratoacanthoma", "kaposi-sarcoma", "dermatofibrosarcoma-protuberans"]);
  for (const pair of pairs) {
    const weak = [pair.target, pair.other].filter(id => malignant.has(familyOf(id)) && cases[id].verification.tier === "label");
    assert.equal(pair.scored, weak.length === 0 && !pair.clinicalHold, `${pair.id} ${weak}`);
    if (!pair.scored) for (const mode of ["A", "B", "D"]) assert.equal(E.inMode(pair, mode), false, pair.id);
  }
  assert.deepEqual(pairs.filter(p => !p.scored).map(p => p.id), ["ddx-005", "ddx-007", "ddx-008", "ddx-011", "ddx-013", "ddx-016", "ddx-017", "ddx-035", "ddx-037", "ddx-038", "ddx-040", "ddx-043", "ddx-047"]);
});
test("lesion links mirror the learning-engine mapping and add nothing", t => {
  let source;
  try { source = execFileSync("git", ["-C", root, "show", "origin/research/personal-learning-engine-v01:research-staging/learning-engine/data/lesion-links.js"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch { t.skip("learning-engine branch not available"); return; }
  const mod = { exports: {} }; new Function("module", source)(mod);
  assert.deepEqual(globalThis.DDX_LESIONS.LINKS.map(x => [x.lesionId, x.caseIds]), mod.exports.filter(x => x.verified).map(x => [x.lesionId, [...x.caseIds]]));
  assert.equal(lesionOf("case-b20261202-12"), "case-g26-01"); assert.equal(lesionOf("case-g25-05"), "case-g25-05");
});
test("one session never shows a lesion twice; held pairs come back only as review", () => {
  for (const mode of E.MODES) for (let seed = 1; seed <= 60; seed += 1) {
    const pool = E.pool(pairs, { mode }), plan = E.planSession(pool, mode, E.seeded(seed), info), seen = new Set();
    for (const item of plan.items) for (const id of Object.values(item.sides)) { assert.ok(!seen.has(lesionOf(id)), `${mode} ${seed} ${id}`); seen.add(lesionOf(id)); }
    assert.ok(plan.items.every(item => !item.review)); assert.equal(plan.items.length + plan.held.length, pool.length);
    const again = E.planSession(plan.held.map(id => pairs.find(p => p.id === id)), mode, E.seeded(seed), info, seen, true); assert.ok(again.items.every(item => item.review)); assert.equal(again.held.length, 0);
  }
});
test("linked cases count as one lesion, and a revealed lesion is always review", () => {
  const twin = { ...pairs.find(p => p.id === "ddx-033"), id: "ddx-998", target: "case-b20261202-12", other: "case-b20261202-13" }, own = pairs.find(p => p.id === "ddx-033");
  const plan = E.planSession([own, twin], "A", E.seeded(1), info); assert.equal(plan.items.length, 1); assert.equal(plan.held.length, 1);
  assert.equal(E.planSession([twin], "A", E.seeded(1), info, new Set(["case-g26-01"])).items[0].review, true);
  const sum = E.summarize([{ pairId: "a", outcome: "correct", hit: true, confidence: "high", review: true }, { pairId: "b", outcome: "correct", hit: true, confidence: "high", review: false }]);
  assert.equal(sum.correct, 1); assert.equal(sum.reviewed, 1);
});
test("mode E: steps fit the evidence and use documented findings only as answers", () => {
  for (const pair of pairs) for (let seed = 1; seed <= 20; seed += 1) {
    const item = E.createItem(pair, "E", E.seeded(seed), info), step = id => item.steps.find(s => s.id === id), open = Object.values(pair.basis).flat();
    assert.deepEqual(item.steps.map(s => s.id), pair.verdict === "separable" ? ["e1", "e2", "e3", "e4", "e5", "e6"] : ["e1", "e2", "e3", "e5", "e6"], pair.id);
    assert.equal(step("e2").model, pair.verdict === "separable" ? "opt.0" : "none"); assert.equal(step("e5").model, pair.verdict === "separable" ? E.sideOf(item, item.ask) : "U");
    const other = item.ask === pair.target ? pair.other : pair.target; assert.equal(step("e3").model, familyOf(other)); assert.equal(new Set(step("e3").options).size, 4); assert.ok(!step("e3").options.includes(familyOf(item.ask)));
    if (step("e4")) { assert.equal(item.sides[step("e4").side], item.ask); assert.ok(step("e4").model.startsWith(item.ask === pair.target ? "target." : "other.")); for (const o of step("e4").options) assert.ok(!open.includes(o), `${pair.id} ${o}`); }
    for (const code of pair.needs) assert.ok(step("e6").options.includes(code));
    if (pair.modality === "dermoscopy") assert.ok(!step("e6").options.includes("derm"));
    for (const lang of LANGS) for (const f of step("e3").options) assert.ok(i18n[lang].families[f], `${lang} ${f}`);
  }
});
test("evidence audit: every claim is classed, every literature sentence has a reference that was read", () => {
  const ids = new Set();
  for (const pair of pairs) {
    const claims = globalThis.DDX_CLAIMS(pair, i18n.en.pairs[pair.id], cases), sentences = globalThis.DDX_SENTENCES(i18n.en.pairs[pair.id].general);
    assert.equal(globalThis.DDX_GENERAL_REFS[pair.id.slice(4)].split(" ").length, sentences.length, pair.id);
    for (const claim of claims) { assert.ok(!ids.has(claim.id)); ids.add(claim.id); CLAIM[claim.class] += 1; for (const id of claim.refs) assert.ok(pair.refs.includes(id) && globalThis.DDX_EVIDENCE[id], claim.id); if (claim.class === "B") assert.ok(claim.refs.length); if (claim.class === "A") assert.ok(claim.cases.every(id => cases[id].observations.length)); }
    assert.deepEqual([...new Set(claims.flatMap(c => c.refs))].sort(), pair.refs.slice().sort(), `${pair.id} lists a reference that carries no statement`);
    for (const [code, keys] of Object.entries(pair.basis)) { assert.match(code, /^[CD]$/); for (const key of keys) { const [list, i] = key.split("."); assert.ok(i18n.en.pairs[pair.id][list][i], `${pair.id} ${key}`); } }
  }
  assert.deepEqual(Object.keys(globalThis.DDX_EVIDENCE).sort(), Object.keys(refs).sort());
  for (const [id, ref] of Object.entries(refs)) assert.equal(ref.scope === "Full text", globalThis.DDX_EVIDENCE[id].access === "full text", id);
  for (const id of Object.keys(globalThis.DDX_REVISIONS)) assert.ok(ids.has(id), id);
});
test("annotation requests refer to used cases and nothing is drawn", () => {
  for (const entry of globalThis.DDX_ANNOTATION_REQUESTS) { const pair = pairs.find(p => p.id === entry.pair); assert.ok([pair.target, pair.other].includes(entry.caseId)); }
  assert.doesNotMatch(fs.readFileSync(path.join(here, "app.js"), "utf8"), /filter\s*=\s*["'`]|strokeRect|\.arc\(|lineTo/);
});
test("quotation marks and percent signs follow the language", () => {
  for (const pair of pairs) { const de = JSON.stringify(i18n.de.pairs[pair.id]), tr = JSON.stringify(i18n.tr.pairs[pair.id]); assert.doesNotMatch(de, /\d%/, pair.id); assert.doesNotMatch(tr, /\d ?%/, pair.id); assert.doesNotMatch(tr, /[äöüß]{1}[a-z]*ung\b/); }
});

/* ---------- v0.2.1 ---------- */
const V021 = ["ddx-022", "ddx-023", "ddx-024", "ddx-028", "ddx-042", "ddx-048"];
test("v0.2.1: scope is frozen, held pairs wait for the clinician, 17 uncertain pairs", () => {
  assert.equal(pairs.length, 48); assert.deepEqual(E.MODES, ["A", "B", "C", "D", "E"]);
  assert.deepEqual(pairs.filter(p => p.verdict === "uncertain").map(p => p.id.slice(4)), ["001", "002", "005", "009", "013", "015", "020", "022", "023", "025", "026", "027", "032", "036", "037", "047", "048"]);
  assert.deepEqual(pairs.filter(p => p.clinicalHold).map(p => p.id.slice(4)), ["005", "007", "008", "016", "035", "037", "038", "040", "043", "047"]);
});
test("product decisions: a graded pair never rests on a benign source label or on a probable key finding", () => {
  for (const pair of pairs.filter(p => p.scored)) assert.ok([pair.target, pair.other].every(id => cases[id].verification.tier !== "label"), pair.id);
  for (const pair of pairs.filter(p => p.clinicalHold)) assert.deepEqual(E.MODES.filter(mode => E.inMode(pair, mode)), ["C", "E"], pair.id);
  for (const id of ["ddx-007", "ddx-008"]) { assert.deepEqual(pairs.find(p => p.id === id).basis, { D: ["target.0"] }); for (const [lang, word] of [["en", /probable/i], ["de", /wahrscheinlich/i], ["tr", /olası/i]]) { const c = i18n[lang].pairs[id]; for (const text of [c.target[0], c.clue, c.weighs, c.options[0][1]]) assert.match(text, word, `${id} ${lang}`); } }
});
test("product decisions: 022 stays uncertain, 034 is described as bands, nothing is recorded as a clinical approval", () => {
  assert.equal(pairs.find(p => p.id === "ddx-022").verdict, "uncertain"); assert.equal(E.inMode(pairs.find(p => p.id === "ddx-022"), "D"), true);
  for (const lang of LANGS) { const c = i18n[lang].pairs["ddx-034"]; for (const text of [c.whySimilar, ...c.shared, ...c.target, ...c.other, c.clue, c.weighs, c.takeHome, ...c.options.flat()]) assert.doesNotMatch(text, /ridge pattern|Leistenmuster|sırt patern/i, `${lang}: ${text}`); }
  for (const pair of pairs) assert.equal(pair.clinicalReview, null);
});
test("v0.2.1: the six reviewed pairs list recorded findings only", () => {
  for (const id of V021) assert.deepEqual(pairs.find(p => p.id === id).basis, {}, id);
  const banned = { "ddx-022": /branch|arboriz/i, "ddx-023": /brown pigment|curved vessels|shiny/i, "ddx-024": /round openings|milia/i, "ddx-028": /raised brown|sharply bordered brown/i, "ddx-042": /notched outline|clear border against/i, "ddx-048": /^small lesion$/i };
  for (const [id, words] of Object.entries(banned)) { const c = i18n.en.pairs[id]; for (const text of [id === "ddx-028" ? "" : c.whySimilar, ...c.shared, ...c.target, ...c.other, c.clue || "", ...(c.options || []).map(o => o[0])]) assert.doesNotMatch(text, words, `${id}: ${text}`); }
});
test("v0.2.1: every abstract-only reference has a recorded reason", () => {
  for (const id of Object.keys(globalThis.DDX_FULLTEXT_BLOCKED)) assert.equal(globalThis.DDX_EVIDENCE[id].access, "abstract", id);
  assert.equal(Object.values(globalThis.DDX_EVIDENCE).filter(e => e.access === "full text").length, 12);
});
test("v0.2.1: one term for one structure in each language", () => {
  const all = lang => JSON.stringify(i18n[lang].pairs);
  assert.doesNotMatch(all("de"), /Vorhersagewert|Parallel-Leisten|Speichenradartig|[^n]blattartige|Nagelfalz|Hautfurchen|Keratinmasse/);
  assert.doesNotMatch(all("tr"), /ispiti|[Kk]eratin boynuzu|pullar|pullanan|ilerleme modeli|mavi-beyaz (örtü|peçe)|çizgisel düzensiz|çizgisel-düzensiz/i);
  assert.doesNotMatch(JSON.stringify(i18n.en).replace(/cutaneous-haemorrhage/g, ""), /colour|centre|tumour|haem|recognis|grey|favour/i);
});
