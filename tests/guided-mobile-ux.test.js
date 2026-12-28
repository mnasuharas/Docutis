"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");

test("guided.html provides native schematic lightbox dialog and mobile viewport metadata", () => {
  const html = read("guided.html");
  assert.match(html, /<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">/);
  assert.match(html, /<meta name="color-scheme" content="light dark">/);
  assert.match(html, /<dialog id="schematicDialog" class="gdp-dialog" closedby="any" aria-labelledby="schematicDialogTitle"><\/dialog>/);
});

test("guided.css eliminates mobile sticky overlays, preserves image integrity, and styles colour swatches", () => {
  const css = read("guided.css");
  // Photographic integrity & full aspect ratio preservation
  assert.match(css, /img\s*\{\s*filter:\s*none\s*!important\s*\}/);
  assert.match(css, /\.gd-media\s+\.dv-stage\s+img\s*\{[^}]*object-fit:\s*contain/);
  // No sticky bottom action bar obscuring answers
  assert.doesNotMatch(css, /\.gd-actions\s*\{[^}]*position:\s*(?:sticky|fixed)/);
  // Mobile media is non-sticky so scrolled answers are never obscured
  assert.match(css, /@media\s*\(max-width:860px\)[\s\S]*\.gd-media\s*\{[^}]*position:\s*static/);
  // All 8 dermoscopic colour swatches defined
  for (const id of ["light_brown", "dark_brown", "black", "gray", "blue", "red_pink", "white", "yellow_orange"]) {
    assert.match(css, new RegExp(`\\.gd-swatch\\[data-colour="${id}"\\]`), `Missing swatch style for ${id}`);
  }
  // Overflow guard
  assert.match(css, /overflow-x:\s*clip/);
});

test("guided-patterns.css and guided-regions.css provide interactive schematic zoom and modal scroll containment", () => {
  const pcss = read("guided-patterns.css");
  const rcss = read("guided-regions.css");
  assert.match(pcss, /\.gd-schematic-btn\s*\{/);
  assert.match(pcss, /dialog\.gdp-dialog:modal\s*\{\s*overscroll-behavior:\s*contain\s*\}/);
  assert.match(pcss, /dialog\.gdp-dialog::backdrop\s*\{[^}]*overscroll-behavior:\s*contain/);
  assert.match(rcss, /\.gd-region-bar\s+button\s*\{[^}]*min-height:\s*44px/);
});

test("guided.js implements colour swatches, schematic lightbox, grouped notJudged, collapsed results, and trilingual search", () => {
  const js = read("guided.js");
  // Colour swatch grid
  assert.match(js, /const isColourQuestion = q\.id === "colours"/);
  assert.match(js, /gd-colour-grid/);
  assert.match(js, /gd-swatch/);
  // Schematic lightbox
  assert.match(js, /function openSchematicDialog\(/);
  assert.match(js, /function schematicButton\(/);
  // Grouped notJudged in one expandable details section
  assert.match(js, /gd-fold gd-not-judged/);
  assert.match(js, /result\.notJudged\.find\(r => r\.code === "not_judged"\)/);
  // Primary Next case button appended before secondary collapsed folds
  const nextIdx = js.indexOf("workPanel.append(navBar);");
  const foldsIdx = js.indexOf('t("Case explanation & limits"');
  assert.ok(nextIdx > 0 && foldsIdx > nextIdx, "Next case action must appear before collapsed secondary explanations");
  // Differentials stay collapsed by default
  assert.doesNotMatch(js, /diffDet\.open\s*=\s*!ok/);
  // Trilingual Pattern Library search
  assert.match(js, /function normalizeSearch\(/);
  assert.match(js, /function buildSearchText\(/);
  assert.match(js, /searchInput\.id = "gd-lib-search"/);
  assert.match(js, /for \(const l of \["en", "tr", "de"\]\)/);
  // No gamification wording
  assert.doesNotMatch(js, /\bXP\b|experience points|reward badge|daily streak/i);
});
