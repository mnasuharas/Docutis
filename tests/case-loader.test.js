"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function fakeDocument(templates, requested, listeners) {
  return {
    readyState: "loading",
    getElementById: id => id === "docutisLanguage" ? { addEventListener: (type, fn) => { if (listeners) listeners.push(fn); }, value: "en" }
      : templates[id] ? { content: { querySelectorAll: () => templates[id].map(src => ({ getAttribute: () => src })) } } : null,
    createElement: () => ({ remove() {} }),
    head: { appendChild: script => requested.push(script) }
  };
}
const settle = () => new Promise(resolve => setImmediate(resolve));
const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
test("case scripts are inert on the initial page and load once in dependency order", async () => {
  const page = read("index.html");
  const bundle = page.match(/<template id="caseScripts">([\s\S]+?)<\/template>/);
  assert.ok(bundle);
  assert.doesNotMatch(page.replace(bundle[0], ""), /<script src="case-data\.js/);
  const paths = [...bundle[1].matchAll(/src="([^"]+)"/g)].map(match => match[1]);
  const requested = [];
  const window = { addEventListener() {} };
  const document = fakeDocument({ caseScripts: paths }, requested);
  vm.runInNewContext(read("case-loader.js"), { window, document, localStorage: { getItem: () => null } });
  assert.equal(requested.length, 0);
  const first = window.DOCUTIS_LOAD_CASES();
  assert.equal(window.DOCUTIS_LOAD_CASES(), first);
  await settle();
  assert.deepEqual(requested.map(script => script.src), [paths[0]]);
  requested[0].onload();
  await settle();
  requested[1].onerror();
  await assert.rejects(first, /Could not load/);
  const second = window.DOCUTIS_LOAD_CASES();
  await settle();
  for (const [index, expected] of paths.entries()) {
    if (index === 0) continue;
    assert.equal(requested[index + 1].src, expected);
    requested[index + 1].onload();
    await settle();
  }
  await second;
  assert.equal(window.DOCUTIS_LOAD_CASES(), second);
  assert.deepEqual(requested.map(script => script.src), [paths[0], paths[1], ...paths.slice(1)]);
});

test("the full Turkish drafts load before the case scripts and are merged without overriding", async () => {
  const requested = [];
  const extended = [];
  const window = {
    addEventListener() {},
    DOCUTIS_LOCALE: { extend: map => extended.push(Object.keys(map)) }
  };
  const document = fakeDocument({ caseScripts: ["case-data.js"], localeScripts: ["a-locale.js", "b-locale.js"] }, requested);
  vm.runInNewContext(read("case-loader.js"), { window, document, localStorage: { getItem: () => null } });
  assert.equal(requested.length, 0);
  const done = window.DOCUTIS_LOAD_CASES();
  await settle();
  assert.deepEqual(requested.map(script => script.src), ["a-locale.js"]);
  window.DOCUTIS_TRAINING_LOCALE = { one: "bir" };
  requested[0].onload();
  await settle();
  window.DOCUTIS_CASE_PROSE_LOCALE = { two: "iki" };
  requested[1].onload();
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(extended, [["one"], ["two"]]);
  assert.deepEqual(requested.map(script => script.src), ["a-locale.js", "b-locale.js", "case-data.js"]);
  requested[2].onload();
  await done;
  assert.equal(window.DOCUTIS_LOAD_LOCALE(), window.DOCUTIS_LOAD_LOCALE());
  assert.equal(requested.length, 3);
});

test("Turkish readers get the full drafts when idle, English readers only on demand", async () => {
  async function run(language, readyState) {
    const requested = [];
    const idle = [];
    const changes = [];
    const events = {};
    const window = {
      addEventListener: (type, fn) => { events[type] = fn; },
      requestIdleCallback: (fn, options) => idle.push(options),
      DOCUTIS_LOCALE: { extend() {} }
    };
    const document = fakeDocument({ caseScripts: ["case-data.js"], localeScripts: ["a-locale.js"] }, requested, changes);
    document.readyState = readyState;
    vm.runInNewContext(read("case-loader.js"), { window, document, localStorage: { getItem: () => language } });
    if (events.load) events.load();
    return { requested, idle, changes, window };
  }
  const waiting = await run("tr", "loading");
  assert.equal(waiting.idle.length, 1);
  assert.equal(waiting.idle[0].timeout, 4000);
  assert.equal(waiting.requested.length, 0);
  const complete = await run("tr", "complete");
  assert.equal(complete.idle.length, 1);
  const english = await run(null, "complete");
  assert.equal(english.idle.length, 0);
  assert.equal(english.requested.length, 0);
  english.changes[0]();
  assert.equal(english.requested.length, 0);
});

test("the In Situ Hunter shell loads once, on request or when the browser is idle, and can be retried", async () => {
  const requested = [];
  const idle = [];
  const loadListeners = [];
  const window = { addEventListener: (type, fn) => { if (type === "load") loadListeners.push(fn); }, requestIdleCallback: fn => idle.push(fn) };
  const document = fakeDocument({ caseScripts: ["case-data.js"], insituScripts: ["insitu-app.js?v=x"] }, requested);
  vm.runInNewContext(read("case-loader.js"), { window, document, localStorage: { getItem: () => "en" } });
  assert.equal(requested.length, 0, "nothing loads before the page is idle");
  loadListeners.forEach(fn => fn());
  assert.equal(idle.length, 1);
  const first = window.DOCUTIS_LOAD_INSITU();
  assert.equal(window.DOCUTIS_LOAD_INSITU(), first);
  await settle();
  assert.deepEqual(requested.map(script => script.src), ["insitu-app.js?v=x"]);
  requested[0].onerror();
  await assert.rejects(first, /Could not load/);
  const again = window.DOCUTIS_LOAD_INSITU();
  assert.notEqual(again, first);
  await settle();
  requested[1].onload();
  await again;
  idle[0]();
  await settle();
  assert.equal(requested.length, 2, "the idle warm-up reuses the finished load");
});

test("studio.js asks for the In Situ Hunter shell when its screen opens", () => {
  const source = read("studio.js");
  assert.match(source, /if \(name === "inSituModule"\) prepareInSituScreen/);
  assert.match(source, /window\.DOCUTIS_LOAD_INSITU\(\)/);
});
