"use strict";
// CC BY and CC BY-SA ask for author, licence link and a change note wherever an image is shown.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

function loadCredit(lang) {
  const node = tag => ({
    tag, children: [], attributes: {}, className: "",
    append(...items) { this.children.push(...items); }, appendChild(item) { this.children.push(item); return item; },
    setAttribute(key, value) { this.attributes[key] = value; },
    set textContent(value) { this.children = [String(value)]; },
    get text() { return this.children.map(c => (typeof c === "string" ? c : c.text)).join(""); },
    get links() { return this.children.flatMap(c => (typeof c === "string" ? [] : [...(c.href ? [c.href] : []), ...c.links])); }
  });
  const document = { documentElement: { lang }, createElement: node, createTextNode: value => { const n = node("#text"); n.textContent = value; return n; }, addEventListener() {} };
  const window = { addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) };
  const context = { window, document, console, module: undefined };
  context.globalThis = context;
  vm.runInNewContext(read("image-viewer.js"), context);
  return (window.DOCUTIS_VIEWER || context.DOCUTIS_VIEWER).imageCredit;
}

const image = {
  creator: "A. Author", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Some_melanoma.jpg", modificationStatus: "cropped"
};

test("the shared image credit names author, title, source, licence and changes", () => {
  for (const [lang, changed] of [["en", /cropped/], ["tr", /kırpıldı/], ["de", /zugeschnitten/]]) {
    const credit = loadCredit(lang)(image);
    assert.match(credit.text, /A\. Author/);
    assert.match(credit.text, /Some melanoma/);
    assert.match(credit.text, changed);
    assert.deepEqual([...credit.links], [image.sourceUrl, image.licenseUrl]);
  }
});

test("before the answer the credit keeps author and licence but hides the source and title", () => {
  const credit = loadCredit("en")(image, { blind: true });
  assert.match(credit.text, /A\. Author/);
  assert.doesNotMatch(credit.text, /melanoma/i);
  assert.deepEqual([...credit.links], [image.licenseUrl]);
});

test("modules that show images also show their credit", () => {
  for (const file of ["contrastive-app.js", "dermoscopy-atlas-app.js", "general-practice-app.js"]) assert.match(read(file), /imageCredit/, file);
  for (const file of ["contrast-lab-app.js", "pattern-context-app.js", "mimic-app.js", "pink-case-app.js", "pattern-lessons.js", "subtle-clue-app.js"]) assert.match(read(file), /cropped\/re-encoded/, file);
});
