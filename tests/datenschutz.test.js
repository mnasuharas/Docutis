"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

test("datenschutz.html exists, is linked from index.html, includes docutis2026@gmail.com, and omits personal name/address placeholders", () => {
  const htmlPath = path.join(root, "datenschutz.html");
  assert.ok(fs.existsSync(htmlPath), "datenschutz.html must exist");

  const datenschutz = fs.readFileSync(htmlPath, "utf8");
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const localeJs = fs.readFileSync(path.join(root, "locale.js"), "utf8");
  const germanLocaleJs = fs.readFileSync(path.join(root, "german-locale.js"), "utf8");

  assert.match(index, /<footer[\s\S]*?<a href="datenschutz\.html">Privacy<\/a>[\s\S]*?<\/footer>/);
  assert.match(localeJs, /"Privacy":\s*"Gizlilik"/);
  assert.match(germanLocaleJs, /"Privacy":\s*"Datenschutz"/);
  assert.match(datenschutz, /<html lang="de">/);
  assert.match(datenschutz, /mailto:docutis2026@gmail\.com/);
  assert.match(datenschutz, /<!-- Name und Anschrift werden später ergänzt -->/);
  assert.match(datenschutz, /Der Hessische Beauftragte für Datenschutz und Informationsfreiheit/);
  assert.match(datenschutz, /Stand:<\/strong>\s*Dezember 2026/);

  const visible = datenschutz
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<[^>]+>/g, " ");

  assert.doesNotMatch(visible, /\[Name\]|\[Adresse\]|\[Anschrift\]|Musterstraße|Max Mustermann|TODO|FIXME/i);
});
