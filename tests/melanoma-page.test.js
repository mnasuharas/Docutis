"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const load = file => { const window = {}; vm.runInNewContext(read(file), { window, self: window, document: {}, console }); return window; };
const page = require("../melanoma-page-data.js");
const cases = new Map(load("case-data.js").DOCUTIS_CASES.cases.map(item => [item.id, item]));
const held = load("image-quarantine.js").DOCUTIS_QUARANTINE;

function texts(value, trail = "page", found = []) {
  if (!value || typeof value !== "object") return found;
  if (Array.isArray(value.text) && Array.isArray(value.cite)) { found.push([trail, value]); return found; }
  for (const [key, child] of Object.entries(value)) texts(child, `${trail}.${key}`, found);
  return found;
}

test("melanoma page: every text exists in three languages and cites only listed sources", () => {
  const all = texts(page);
  assert.ok(all.length > 100);
  for (const [trail, entry] of all) {
    assert.equal(entry.text.length, 3, trail);
    entry.text.forEach(text => assert.ok(typeof text === "string" && text.trim(), trail));
    entry.cite.forEach(n => assert.ok(page.SOURCES[n - 1], `${trail} cites ${n}`));
  }
  for (const row of page.MIMICS) for (const clue of [...row.forLeft, ...row.forRight, row.unsure]) assert.ok(clue.cite.length, `${row.id}: ${clue.text[0]}`);
  for (const [, text] of page.STEPS) assert.ok(text.cite.length, text.text[0]);
});

test("melanoma page: images match the case library, are openly licensed, on disk and not held", () => {
  const review = new Set(held.list.review || []);
  for (const [key, image] of Object.entries(page.IMAGES)) {
    const record = cases.get(image.caseId);
    assert.ok(record, key);
    for (const type of ["clinical", "dermoscopy"]) {
      const source = record.images.find(item => item.type === type);
      assert.equal(source.src, image[type], `${key} ${type}`);
      assert.equal(source.license, "CC BY 4.0", key);
      assert.ok(fs.existsSync(path.join(root, image[type])), image[type]);
      assert.equal(held.isHidden(image[type]), false, image[type]);
      assert.equal(review.has(image[type]), false, image[type]);
      const isic = source.attribution.match(/ISIC_\d+/);
      if (isic) assert.ok(image.credit.includes(isic[0]), `${key} ${isic[0]}`);
      else assert.equal(source.sourceUrl, image.creditUrl, key);
    }
  }
});

test("melanoma page: labels agree with the recorded diagnosis", () => {
  const disease = key => cases.get(page.IMAGES[key].caseId).diseaseId;
  const melanoma = ["cutaneous-melanoma", "lentigo-maligna", "acral-melanoma"];
  page.GALLERY.forEach(row => assert.ok(melanoma.includes(disease(row.image)), row.image));
  page.MIMICS.forEach(row => assert.ok(melanoma.includes(disease(row.left)), row.id));
  assert.deepEqual(page.MIMICS.filter(row => row.right).map(row => disease(row.right)), ["melanocytic-nevus", "seborrheic-keratosis", "basal-cell-carcinoma"]);
  assert.deepEqual(page.QUIZ.map(row => disease(row.image)), ["seborrheic-keratosis", "cutaneous-melanoma"]);
  assert.deepEqual(page.QUIZ.map(row => row.options[row.answer].text[0]), ["Seborrheic keratosis", "Melanoma"]);
});

test("melanoma page: practice questions are not shown elsewhere on the page and explain every wrong option", () => {
  const open = new Set([...page.GALLERY.map(row => row.image), ...page.MIMICS.flatMap(row => [row.left, row.right])]);
  for (const row of page.QUIZ) {
    assert.equal(open.has(row.image), false, row.image);
    row.options.forEach((option, n) => assert.equal(Boolean(row.why[n]), n !== row.answer, option.text[0]));
  }
});

test("melanoma page: follow-up intervals come from the shared protocol, not a copy", () => {
  const protocol = load("followup-data.js").DOCUTIS_FOLLOW_UP_DATA.protocols.find(row => row.id === "cutaneous-melanoma-de");
  assert.deepEqual([...protocol.groups].map(row => row.id), Object.keys(page.STAGES));
  for (const group of protocol.groups.slice(1)) for (const period of group.periods) for (const item of period.recommendations) {
    assert.ok(page.MODALITIES[item.modality], item.modality);
    if (item.status === "scheduled") assert.equal(item.frequency.kind, "interval_months");
  }
  assert.match(read("melanoma-page.js"), /DOCUTIS_FOLLOW_UP_DATA/);
});

test("melanoma page: stays unreviewed, removes shown cases from blind use and loads its safeguards first", () => {
  assert.equal(page.reviewStatus, "clinician review required");
  const app = read("melanoma-page.js"), html = read("melanoma-page.html");
  assert.match(app, /markAtlasRevealed/);
  assert.match(app, /DOCUTIS_HISTORY\?\.prior/);
  const order = ["image-quarantine.js", "lesion-identity.js", "learning-history.js", "academy-continuity.js", "followup-data.js", "melanoma-page-data.js", "melanoma-page.js"].map(name => html.indexOf(`src="${name}`));
  assert.ok(order.every((at, n) => at > (n ? order[n - 1] : 0)));
  for (const [, file] of html.matchAll(/(?:src|href)="([^"#?]+)/g)) assert.ok(fs.existsSync(path.join(root, file)), file);
  for (const [, stamped] of html.matchAll(/(?:src|href)="(melanoma-page[^"]+)"/g)) assert.ok(read("sw.js").includes(`"${stamped}"`), stamped);
  assert.match(read("app.js"), /melanoma-page\.html/);
});
