import test from "node:test";
import assert from "node:assert/strict";
import { content } from "../content/index.mjs";
import { validate, texts, numbersIn, blindTexts } from "../engine/validate.mjs";
import { VERIFIED } from "../content/helpers.mjs";
const base = validate(content, VERIFIED);
const copy = () => JSON.parse(JSON.stringify(content));
const broken = (rule, change) => { const d = copy(); change(d); return validate(d, VERIFIED).errors.filter(e => e.rule === rule).length; };

test("all content passes the validator", () => assert.deepEqual(base.errors, []));
test("scope: 15 conditions, 18 topics, at least 12 failure exercises", () => {
  assert.equal(content.conditions.length, 15); assert.equal(content.topics.length, 18); assert.ok(content.failures.length >= 12);
  assert.deepEqual(content.conditions.map(c => c.id).sort(), ["acne", "atopic-dermatitis", "chronic-spontaneous-urticaria", "hand-eczema", "herpes-zoster", "impetigo", "onychomycosis", "perioral-dermatitis", "plaque-psoriasis", "rosacea", "scabies", "seborrhoeic-dermatitis", "tinea-capitis", "tinea-corporis", "tinea-pedis"]);
});
test("failure lab covers every requested cause", () => {
  const themes = new Set(content.failures.map(f => f.theme));
  for (const k of ["application", "duration", "adherence", "formulation", "irritation", "diagnosis", "allergy", "reinfection", "contacts", "interaction", "confirmation", "resistance"]) assert.ok(themes.has(k), k);
  assert.ok(content.failures.some(f => f.process === "drug") && content.failures.some(f => f.process === "process"));
});
/* Each rule is proved by breaking a copy of the real content. */
const cases = {
  "evidence-missing": d => { d.medications[0].dose.refs = []; },
  "number-unsupported": d => { for (const l of ["de", "tr", "en"]) d.medications[0].dose[l] += " 777"; },
  "duplicate-id": d => { d.failures[1].id = d.failures[0].id; },
  "reference-broken": d => { d.conditions[0].options[0].med = "nonexistent"; },
  "translation-missing": d => { d.decisions[0].lesson.tr = ""; },
  "translation-numbers": d => { d.medications.find(m => m.id === "cetirizine").dose.en = "From age 12, 20 mg once daily; 6–12 years 5 mg twice daily"; },
  "medication-name": d => { d.medications[1].inn = d.medications[0].inn; },
  "concentration-conflict": d => { d.medications.find(m => m.id === "permethrin").strengths = ["10%"]; },
  "source-date": d => { d.sources["ll-akne"].date = null; },
  "source-expired": d => { d.sources["ll-zoster"].expiredAck = false; },
  "review-status": d => { d.conditions[0].reviewStatus = "approved"; },
  leakage: d => { d.failures[0].exam.de += " Anwendungsfehler"; },
  "explanation-missing": d => { delete d.decisions[0].steps[0].options[0].why; },
  branching: d => { d.decisions[0].steps[0].options[0].next = "nowhere"; },
  timeline: d => { d.failures[0].timeline[2].day = 3; },
  "locator-missing": d => { d.medications[0].dose.refs[0].locator = ""; },
};
for (const [rule, change] of Object.entries(cases)) test(`validator reports ${rule}`, () => assert.ok(broken(rule, change) > 0));

test("a decision path can never loop", () => assert.ok(broken("branching", d => { const s = d.decisions[0].steps; s.at(-1).options[0].next = s[0].id; }) > 0));
test("number extraction ignores names and normalises decimals", () => {
  assert.deepEqual(numbersIn("CYP3A4, IL-17A, H1, 0,1 % und 1,0 mg"), ["0.1", "1"]);
  assert.deepEqual(numbersIn("bis 1000 mg"), ["1000"]);
});
test("general statements never carry a number and are counted, not hidden", () => {
  let general = 0; for (const list of [content.medications, content.conditions, content.topics, content.comparisons, content.failures, content.decisions]) for (const { node } of texts(list)) if (node.basis === "general") { general++; assert.deepEqual(numbersIn(node.de), []); }
  assert.ok(general > 0);
});
test("no commercial brand names in learner-facing text (HWG policy of this repository)", async () => {
  const { readFileSync } = await import("node:fs");
  const list = readFileSync(new URL("../../tests/hwg-no-brand-names.test.js", import.meta.url), "utf8").match(/const BRAND_RE = \/(.+)\/([a-z]*);/);
  const re = new RegExp(list[1], list[2].replace("g", "")), hits = [];
  for (const [k, v] of Object.entries(content)) if (k !== "sources") for (const { path, node } of texts(v)) for (const l of ["de", "tr", "en"]) { const m = node[l].match(re); if (m) hits.push(`${k}${path}.${l}: ${m[0]}`); }
  for (const c of content.conditions) for (const v of Object.values(c.doc)) if (typeof v === "string" && re.test(v)) hits.push(c.id);
  for (const s of Object.values(content.sources)) if (re.test(typeof s.title === "string" ? s.title : JSON.stringify(s.title))) hits.push(s.id);
  assert.deepEqual(hits, []);
});
test("nothing claims a clinical approval", () => { for (const list of [content.medications, content.conditions, content.topics, content.comparisons, content.failures, content.decisions]) for (const x of list) assert.equal(x.reviewStatus, "clinician review required"); });
test("every failure exercise hides its cause in all blind texts", () => { for (const x of content.failures) assert.ok(blindTexts(x).length >= 7); });
