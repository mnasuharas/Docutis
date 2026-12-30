"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const { build, load } = require("../scripts/diagnosis-pages.js");
const words = require("../diagnosis-page-words.js");
const { pages, files } = build();
const w = load();
const cases = new Map(w.DOCUTIS_CASES.cases.map(item => [item.id, item]));
const ids = Object.keys(pages);
const all = Object.values(pages);

test("diagnosis pages: the committed files match their sources", () => {
  assert.deepEqual(fs.readdirSync(path.join(root, "diagnosis-pages")).sort(), Object.keys(files).sort());
  for (const [name, text] of Object.entries(files)) assert.equal(read(`diagnosis-pages/${name}`), text, `${name}: run node scripts/diagnosis-pages.js --write`);
});

test("diagnosis pages: every text exists in three languages and cites a listed source", () => {
  for (const [key, list] of Object.entries(words)) { assert.equal(list.length, 3, key); list.forEach(text => assert.ok(text.trim(), key)); }
  const check = (page, entry, cited = true) => {
    assert.equal(entry.text.length, 3); entry.text.forEach(text => assert.ok(text.trim(), page.id));
    if (cited) assert.ok(entry.cite.length, `${page.id}: ${entry.text[0]}`);
    entry.cite.forEach(n => assert.ok(n === "r" ? page.recordSources.length : page.sources[n - 1], `${page.id} cites ${n}`));
  };
  for (const page of all) {
    check(page, page.chartIntro); if (page.chartUse) check(page, page.chartUse);
    for (const m of page.mimics) [...m.forLeft, ...m.forRight, m.unsure].forEach(entry => check(page, entry));
    for (const q of page.quiz) q.why.filter(Boolean).forEach(entry => check(page, entry, false));
    for (const key of ["names", "lead", "coding"]) { assert.equal(page[key].length, 3); page[key].forEach(text => assert.ok(text.trim(), `${page.id}.${key}`)); }
    for (const key of ["clinic", "dermoscopyText", "differential", "care", "followText"]) if (page[key]) page[key].forEach(list => { assert.ok(list.length, `${page.id}.${key}`); list.forEach(text => assert.ok(text.length > 8, `${page.id}.${key}: ${text}`)); });
    for (const chart of page.charts) chart.rows.forEach(([n, name]) => { assert.ok(n > 0 && n <= (chart.max || 100)); assert.equal(name.length, 3); });
    assert.doesNotMatch(JSON.stringify(page), /undefined|kaynak bekliyor/);
  }
});

test("diagnosis pages: images come from the case library, are openly licensed, on disk, not held and marked when histopathology is missing", () => {
  const review = new Set(w.DOCUTIS_QUARANTINE.list.review || []);
  const registry = new Map((JSON.parse(read("image-registry.json")).records || []).map(item => [item.path, item]));
  for (const page of all) for (const image of Object.values(page.images)) {
    const record = cases.get(image.caseId);
    assert.equal(image.credit, undefined, `${image.caseId}: combined credit removed`);
    assert.equal(image.creditUrl, undefined, `${image.caseId}: combined creditUrl removed`);
    for (const type of ["clinical", "dermoscopy"]) {
      const source = record.images.find(item => item.type === type);
      const reg = registry.get(source.src);
      const c = image.credits && image.credits[type];
      assert.ok(c, `${image.caseId}.${type}: missing per-image credit`);
      assert.equal(source.src, image[type]);
      assert.equal(source.license, "CC BY 4.0", image.caseId);
      assert.equal(c.license, "CC BY 4.0", `${image.caseId}.${type}`);
      assert.equal(c.licenseUrl, "https://creativecommons.org/licenses/by/4.0/", `${image.caseId}.${type}`);
      assert.ok(c.credit && c.credit.trim(), `${image.caseId}.${type}: empty credit`);
      assert.ok(/^https:\/\//.test(c.url), `${image.caseId}.${type}: missing source URL`);
      assert.ok(words[c.change], `${image.caseId}.${type}: unknown modification key ${c.change}`);
      assert.ok(fs.existsSync(path.join(root, image[type])), image[type]);
      assert.ok(!w.DOCUTIS_QUARANTINE.isHidden(image[type]) && !review.has(image[type]), image[type]);
      if (reg?.sourceUrl) assert.equal(c.url, reg.sourceUrl, `${image.caseId}.${type}: must use recorded registry URL`);
      const isic = source.attribution.match(/ISIC_\d+/);
      if (isic) {
        assert.ok(c.credit.includes(isic[0]), `${image.caseId}.${type}: credit must name ${isic[0]}`);
        assert.ok(c.url.includes(isic[0]), `${image.caseId}.${type}: ISIC URL must point to individual record ${isic[0]}`);
      }
    }
    assert.equal(Boolean(image.unconfirmed), record.diagnosticGroundTruth.confirmationMethod !== "histopathology", image.caseId);
  }
  const app = read("diagnosis-page.js");
  assert.match(app, /href="\$\{esc\(c\.url\)\}"/, "diagnosis-page.js must link each image source URL");
  assert.match(app, /href="\$\{esc\(c\.licenseUrl\)\}"/, "diagnosis-page.js must link each image license URL");
  assert.match(app, /\$\{done \? `[\s\S]*credit\(q\.image\)[\s\S]*` : ""\}/, "quiz credit must remain hidden before answer reveal");
});

test("diagnosis pages: labels agree with the recorded diagnosis", () => {
  const same = { "cutaneous-melanoma": ["cutaneous-melanoma", "lentigo-maligna", "acral-melanoma"] };
  const name = { "cutaneous-melanoma": /melanoma/i, "acral-melanoma": /melanoma/i, "lentigo-maligna": /lentigo maligna|melanoma/i, "basal-cell-carcinoma": /basal cell/i, "cutaneous-squamous-cell-carcinoma": /squamous/i, "squamous-cell-carcinoma-in-situ": /bowen/i, "actinic-keratosis": /actinic/i, "seborrheic-keratosis": /seborrheic/i, dermatofibroma: /dermatofibroma/i, "melanocytic-nevus": /nevus/i, "plaque-psoriasis": /psoriasis/i };
  for (const page of all) {
    for (const row of page.gallery) assert.ok((same[page.id] || [page.id]).includes(page.images[row.image].diseaseId), `${page.id} ${row.image}`);
    for (const m of page.mimics) for (const [key, label] of [[m.left, m.leftName], [m.right, m.rightName]]) if (key) assert.match(label[0], name[page.images[key].diseaseId], `${page.id} ${key}`);
    for (const q of page.quiz) assert.match(q.options[q.answer][0], name[page.images[q.image].diseaseId], `${page.id} ${q.image}`);
  }
});

test("diagnosis pages: a practice case is not shown elsewhere on its page and every wrong option is explained", () => {
  for (const page of all) {
    const curated = require("../scripts/diagnosis-pages/content.js").PAGES[page.id].gallery;
    if (curated) {
      assert.ok(curated.length >= 2, page.id);
      assert.deepEqual(page.gallery.map(row => row.image), curated.filter(id => w.DOCUTIS_QUARANTINE.playable(cases.get(id).images)));
    } else assert.ok(page.gallery.length >= 2, page.id);
    assert.ok(page.gallery.some(row => row.image === page.cover), page.id);
    assert.ok(page.mimics.length, page.id);
    const lesion = require("../lesion-identity.js").idOf;
    const open = new Set([...page.gallery.map(row => row.image), ...page.mimics.flatMap(m => [m.left, m.right])].filter(Boolean).map(lesion));
    assert.equal(new Set(page.gallery.map(row => lesion(row.image))).size, page.gallery.length, page.id);
    for (const q of page.quiz) {
      assert.equal(open.has(lesion(q.image)), false, `${page.id} ${q.image}`);
      q.options.forEach((option, n) => assert.equal(Boolean(q.why[n]), n !== q.answer, `${page.id}: ${option[0]}`));
    }
  }
});

test("diagnosis pages: follow-up tables name every group, period and method of the shared protocol", () => {
  for (const page of all.filter(item => item.protocol)) {
    const protocol = w.DOCUTIS_FOLLOW_UP_DATA.protocols.find(row => row.id === page.protocol);
    assert.equal(page.groups.map(row => row[0]).join(), Array.from(protocol.groups, row => row.id).join());
    for (const group of protocol.groups) for (const period of group.periods) {
      if (group.id === "melanoma-in-situ") continue;
      assert.ok(words[period.id] || (period.range?.fromYear && period.range?.toYear), `${page.id} ${period.id}`);
      for (const item of period.recommendations) {
        assert.ok(words[item.modality], item.modality);
        if (item.frequency) assert.ok(["interval_months", "single_timepoint_month", "occurrences_per_year"].includes(item.frequency.kind), item.frequency.kind);
      }
    }
  }
  assert.ok(!JSON.stringify(all).includes("interval_months"));
});

test("diagnosis pages: unreviewed, out of blind use, reachable from the site and available offline", () => {
  all.forEach(page => assert.equal(page.reviewStatus, "clinician review required"));
  const app = read("diagnosis-page.js"), html = read("diagnosis.html"), sw = read("sw.js");
  assert.match(app, /markAtlasRevealed/);
  assert.match(app, /DOCUTIS_HISTORY\?\.prior/);
  const order = ["image-quarantine.js", "lesion-identity.js", "learning-history.js", "academy-continuity.js", "followup-data.js", "diagnosis-page-words.js", "diagnosis-pages/index.js", "diagnosis-page.js"].map(name => html.indexOf(`src="${name}`));
  assert.ok(order.every((at, n) => at > (n ? order[n - 1] : 0)));
  for (const [, file] of html.matchAll(/(?:src|href)="([^"#?]+)/g)) assert.ok(fs.existsSync(path.join(root, file)), file);
  const stamp = html.match(/data-version="([^"]+)"/)[1];
  assert.equal(new Set([...html.matchAll(/diagnosis-page[^"]*\?v=([^"]+)"/g)].map(m => m[1]).concat(stamp)).size, 1);
  assert.ok(sw.includes(`diagnosis-pages/\${name}.js?v=${stamp}`));
  for (const id of ids) assert.ok(sw.includes(`"${id}"`), id);
  for (const file of ["app.js", "atlas-app.js"]) {
    const list = JSON.parse(read(file).match(/diagnosis-pages\/index\.js\.\n\s+if \((\[[^\]]+\])\.includes/)[1]);
    assert.deepEqual(list, ids, file);
  }
  assert.match(read("index.html"), /href="diagnosis\.html"/);
  assert.match(read("academy.js"), /"diagnosis\.html"/);
  assert.match(read("melanoma-page.html"), /location\.replace\("diagnosis\.html\?d=cutaneous-melanoma"/, "the published address keeps working");
});
