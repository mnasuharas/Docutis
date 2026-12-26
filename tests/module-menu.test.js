"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const source = read("academy.js");
const groups = vm.runInNewContext(source.match(/const groups = (\[[\s\S]*?\n  \]);/)[1]);
const ids = groups.flatMap(([, list]) => list);

test("the module menu starts with Home, ends with About and lists each module once", () => {
  assert.equal(ids[0], "mainContent");
  assert.equal(ids.at(-1), "about");
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(groups.slice(1).every(([title]) => title.length === 3 && title.every(Boolean)), "headings exist in English, Turkish and German");
});

test("every module linked from the page or added by the menu has a place in a group", () => {
  const nav = [...read("index.html").match(/<div class="primary-links">([\s\S]*?)<\/div>/)[1].matchAll(/<a href="([^"]+)"/g)].map(match => match[1]);
  const courses = [...read("studio.js").matchAll(/\{ id: "(\w+)", (?:target: "(\w+)", )?group: "/g)].map(match => match[2] || match[1]);
  const linked = [...nav.map(href => href.split("#")[1] || "praxis"), ...courses];
  const extras = [...source.match(/const extras = \{([\s\S]*?)\};/)[1].matchAll(/(\w+):\[/g)].map(match => match[1]);
  assert.ok(nav.length >= 9 && courses.length >= 12 && extras.length >= 5);
  assert.deepEqual([...new Set([...linked, ...extras])].filter(id => !ids.includes(id)), []);
});
