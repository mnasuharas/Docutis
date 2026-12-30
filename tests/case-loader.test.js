"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const settle = () => new Promise(resolve => setImmediate(resolve));

// A template entry is a path, or { src, group }.
function fakeDocument(templates, requested, listeners, extra) {
  const nodes = list => list.map(item => {
    const entry = typeof item === "string" ? { src: item } : item;
    return { getAttribute: name => name === "src" ? entry.src : name === "data-group" ? entry.group || null : null };
  });
  return Object.assign({
    readyState: "loading",
    getElementById: id => id === "docutisLanguage" ? { addEventListener: (type, fn) => { if (listeners) listeners.push(fn); }, value: "en" }
      : templates[id] ? { content: { querySelectorAll: () => nodes(templates[id]) } } : null,
    createElement: tag => ({ tagName: tag, remove() {} }),
    head: { appendChild: node => requested.push(node) }
  }, extra);
}
const scriptsOf = requested => requested.filter(node => node.tagName === "script");
const preloadsOf = requested => requested.filter(node => node.tagName === "link");
function templateEntries(name) {
  const match = read("index.html").match(new RegExp('<template id="' + name + '">([\\s\\S]+?)</template>'));
  assert.ok(match, name);
  return [...match[1].matchAll(/<script src="([^"]+)"(?: data-group="([a-z]+)")?><\/script>/g)].map(item => ({ src: item[1], group: item[2] }));
}
function boot(templates, options = {}) {
  const requested = [];
  const listeners = [];
  const events = {};
  const window = Object.assign({ addEventListener: (type, fn) => { events[type] = fn; } }, options.window);
  const document = fakeDocument(templates, requested, listeners, options.document);
  vm.runInNewContext(read("case-loader.js"), Object.assign({ window, document, localStorage: { getItem: () => options.language || null } }, options.context));
  return { requested, listeners, events, window, document };
}
// Runs every script request the loader makes, in order, until it has nothing left to ask for.
async function finish(requested, promise) {
  let done = 0;
  let settled = false;
  promise.then(() => { settled = true; }, () => { settled = true; });
  for (let turn = 0; turn < 500 && !settled; turn += 1) {
    await settle();
    const next = scriptsOf(requested)[done];
    if (next) { done += 1; next.onload(); }
  }
  await promise;
}

test("case scripts are inert on the initial page, preload together and run once in page order", async () => {
  const page = read("index.html");
  const bundle = page.match(/<template id="caseScripts">([\s\S]+?)<\/template>/);
  assert.ok(bundle);
  assert.doesNotMatch(page.replace(bundle[0], ""), /<script src="case-data\.js/);
  const entries = templateEntries("caseScripts");
  const paths = entries.map(entry => entry.src);
  const { requested, window } = boot({ caseScripts: entries });
  assert.equal(requested.length, 0);
  const first = window.DOCUTIS_LOAD_CASES();
  assert.equal(window.DOCUTIS_LOAD_CASES(), first);
  await settle();
  assert.deepEqual(preloadsOf(requested).map(link => link.href), paths, "every file is announced to the browser at once");
  assert.ok(preloadsOf(requested).every(link => link.rel === "preload" && link.as === "script"));
  assert.deepEqual(scriptsOf(requested).map(script => script.src), [paths[0]]);
  scriptsOf(requested)[0].onload();
  await settle();
  scriptsOf(requested)[1].onerror();
  await assert.rejects(first, /Could not load/);
  const second = window.DOCUTIS_LOAD_CASES();
  assert.notEqual(second, first);
  await finish(requested, second);
  assert.deepEqual(scriptsOf(requested).map(script => script.src), [paths[0], paths[1], ...paths.slice(1)]);
  assert.equal(window.DOCUTIS_LOAD_CASES(), second);
  assert.equal(preloadsOf(requested).length, paths.length, "a retry announces nothing twice");
});

test("each group loads with the groups it builds on and nothing else", async () => {
  const entries = templateEntries("caseScripts");
  const byGroup = group => entries.filter(entry => entry.group === group).map(entry => entry.src);
  assert.ok(entries.every(entry => entry.group), "every case script names its group");
  const expected = {
    trainkit: ["trainkit"],
    training: ["core", "patterndata", "trainkit", "training"],
    index: ["index"],
    practice: ["index", "trainkit", "practice"],
    cases: ["index", "cases"],
    sources: ["sources"],
    patterndata: ["patterndata"],
    pattern: ["core", "patterndata", "pattern"],
    cluedata: ["core", "cluedata"],
    clues: ["core", "cluedata", "clues"],
    contrastdata: ["core", "cluedata", "contrastdata"],
    contrast: ["core", "cluedata", "contrastdata", "pink-assets", "contrast"],
    pink: ["core", "pink-assets", "pink"],
    context: ["core", "context"],
    mimic: ["core", "pink-assets", "pink", "mimic"],
    lessons: ["core", "cluedata", "contrastdata", "lessons"]
  };
  for (const [group, groups] of Object.entries(expected)) {
    const { requested, window } = boot({ caseScripts: entries });
    await finish(requested, window.DOCUTIS_LOAD_CASES([group]));
    const wanted = entries.filter(entry => groups.includes(entry.group)).map(entry => entry.src);
    assert.deepEqual(scriptsOf(requested).map(script => script.src), wanted, group);
    assert.deepEqual(preloadsOf(requested).map(link => link.href), wanted, group);
  }
  assert.equal(new Set(entries.map(entry => entry.group)).size, Object.keys(expected).length + 1, "the loader knows every group the page names (core is always included)");
  // A second request only adds what is missing and a string works like a one-item list.
  const { requested, window } = boot({ caseScripts: entries });
  await finish(requested, window.DOCUTIS_LOAD_CASES(["training"]));
  const before = scriptsOf(requested).length;
  await finish(requested, window.DOCUTIS_LOAD_CASES("cases"));
  assert.deepEqual(scriptsOf(requested).slice(before).map(script => script.src), [...byGroup("index"), ...byGroup("cases")]);
});

test("a group that builds on another waits for it, even when both are requested at once", async () => {
  const entries = templateEntries("caseScripts");
  const { requested, window } = boot({ caseScripts: entries });
  const training = window.DOCUTIS_LOAD_CASES(["training"]);
  const everything = window.DOCUTIS_LOAD_CASES();
  await finish(requested, Promise.all([training, everything]));
  const order = scriptsOf(requested).map(script => script.src);
  assert.equal(new Set(order).size, order.length, "no file is requested twice");
  assert.deepEqual([...order].sort(), entries.map(entry => entry.src).sort());
  const groupOf = src => entries.find(entry => entry.src === src).group;
  const needs = { cases: ["index"], training: ["core", "trainkit"], practice: ["index", "trainkit"], pattern: ["core"], clues: ["core"], contrast: ["core", "clues", "pink-assets"], "pink-assets": ["core"], pink: ["pink-assets"], context: ["core"], mimic: ["core", "pink"], lessons: ["core", "contrast", "clues"] };
  order.forEach((src, index) => {
    for (const need of needs[groupOf(src)] || []) {
      const lastNeeded = Math.max(...order.map((other, position) => groupOf(other) === need ? position : -1));
      assert.ok(lastNeeded < index, src + " runs after every " + need + " script");
    }
  });
});

test("the template keeps each group after the groups it builds on", () => {
  const entries = templateEntries("caseScripts");
  const first = group => entries.findIndex(entry => entry.group === group);
  const last = group => entries.map(entry => entry.group).lastIndexOf(group);
  for (const [group, needs] of Object.entries({ cases: ["index"], training: ["core", "trainkit"], practice: ["index", "trainkit"], clues: ["cluedata"], contrastdata: ["cluedata"], contrast: ["contrastdata", "pink-assets"], mimic: ["pink"], lessons: ["contrastdata"] })) {
    for (const need of needs) assert.ok(last(need) < first(group), group + " after " + need);
  }
  const studio = read("studio.js");
  const mapped = [...studio.match(/const caseGroups = \{([\s\S]*?)\};/)[1].matchAll(/(\w+Module): \[([^\]]*)\]/g)];
  assert.equal(mapped.length, 10);
  const groups = new Set(entries.map(entry => entry.group));
  for (const item of mapped) for (const group of item[2].match(/"(\w+)"/g)) assert.ok(groups.has(group.slice(1, -1)), item[1] + " " + group);
  assert.match(studio, /const caseViews = new Set\(Object\.keys\(caseGroups\)\)/);
  assert.match(studio, /DOCUTIS_LOAD_CASES\(caseGroups\[name\]\)/);
});

test("a full case record loads once with its chunk, and a failed chunk can be asked for again", async () => {
  const index = { cases: [{ id: "case-a", chunk: "a20260101" }, { id: "case-b", chunk: "a20260101" }] };
  const { requested, window } = boot({ caseScripts: [{ src: "case-index.js", group: "index" }], caseChunkScripts: ["case-chunks/a20260101.js?v=1", "case-chunks/pilot.js?v=1"] }, { window: { DOCUTIS_CASE_INDEX: index } });
  assert.equal(requested.length, 0, "no chunk is requested before a case opens");
  assert.equal(window.DOCUTIS_CASE_RECORD("case-a"), null);
  const failed = window.DOCUTIS_LOAD_CASE_RECORD("case-a");
  scriptsOf(requested)[0].onerror();
  await assert.rejects(failed, /Could not load/);
  const both = Promise.all([window.DOCUTIS_LOAD_CASE_RECORD("case-a"), window.DOCUTIS_LOAD_CASE_RECORD("case-b")]);
  window.DOCUTIS_CASE_DETAILS = { "case-a": { id: "case-a" }, "case-b": { id: "case-b" } };
  scriptsOf(requested)[1].onload();
  assert.deepEqual((await both).map(item => item.id), ["case-a", "case-b"]);
  assert.deepEqual(scriptsOf(requested).map(script => script.src), ["case-chunks/a20260101.js?v=1", "case-chunks/a20260101.js?v=1"], "one retry, then one shared download");
  await assert.rejects(window.DOCUTIS_LOAD_CASE_RECORD("case-missing"), /No case record/);
});

test("the condition detail and learning path ask only for the case app and its data", () => {
  const source = read("app.js");
  assert.doesNotMatch(source, /DOCUTIS_LOAD_CASES\??\.?\(\)/);
  assert.equal([...source.matchAll(/DOCUTIS_LOAD_CASES(?:\?\.)?\(\["cases"\]\)/g)].length, 3);
  assert.match(source, /if \(!window\.DOCUTIS_CASE_APP && window\.DOCUTIS_LOAD_CASES\)/);
});

test("the full Turkish drafts load before the case scripts for a Turkish reader and are merged without overriding", async () => {
  const extended = [];
  const { requested, window } = boot({ caseScripts: ["case-data.js"], localeScripts: ["a-locale.js", "b-locale.js"] }, { language: "tr", window: { DOCUTIS_LOCALE: { extend: map => extended.push(Object.keys(map)) } } });
  assert.equal(requested.length, 0);
  const done = window.DOCUTIS_LOAD_CASES();
  await settle();
  assert.deepEqual(scriptsOf(requested).map(script => script.src), ["a-locale.js"]);
  window.DOCUTIS_TRAINING_LOCALE = { one: "bir" };
  scriptsOf(requested)[0].onload();
  await settle();
  window.DOCUTIS_CASE_PROSE_LOCALE = { two: "iki" };
  scriptsOf(requested)[1].onload();
  await settle();
  assert.deepEqual(extended, [["one"], ["two"]]);
  assert.deepEqual(scriptsOf(requested).map(script => script.src), ["a-locale.js", "b-locale.js", "case-data.js"]);
  scriptsOf(requested)[2].onload();
  await done;
  assert.equal(window.DOCUTIS_LOAD_LOCALE(), window.DOCUTIS_LOAD_LOCALE());
  assert.equal(scriptsOf(requested).length, 3);
});

test("a full dictionary is merged even when the start-up file already defined a short one under its name", async () => {
  const merged = {};
  const { requested, window } = boot({ caseScripts: ["case-data.js"], localeScripts: ["a-locale.js", "case-prose-locale.js"] }, { language: "tr", window: { DOCUTIS_CASE_PROSE_LOCALE: { short: "kısa" }, DOCUTIS_LOCALE: { extend: map => Object.assign(merged, map) } } });
  window.DOCUTIS_LOAD_CASES();
  await settle();
  scriptsOf(requested)[0].onload();
  await settle();
  assert.deepEqual(merged, { short: "kısa" });
  window.DOCUTIS_CASE_PROSE_LOCALE = { short: "kısa", full: "tam" };
  scriptsOf(requested)[1].onload();
  await settle();
  assert.deepEqual(merged, { short: "kısa", full: "tam" });
});

test("an English reader opens case screens without downloading the Turkish drafts", async () => {
  const { requested, window } = boot({ caseScripts: [{ src: "case-data.js", group: "core" }], localeScripts: ["a-locale.js"] }, { window: { DOCUTIS_LOCALE: { extend() {} } } });
  await finish(requested, window.DOCUTIS_LOAD_CASES(["core"]));
  assert.deepEqual(scriptsOf(requested).map(script => script.src), ["case-data.js"]);
  assert.ok(!requested.some(node => node.href === "a-locale.js" || node.src === "a-locale.js"));
});

test("switching to Turkish with a case screen open loads the drafts and redraws once", async () => {
  const changes = [];
  const control = { value: "en", addEventListener: (type, fn) => changes.push(fn), dispatchEvent: event => { dispatched.push(event.type); changes.forEach(fn => fn()); return true; } };
  const dispatched = [];
  const extended = [];
  const requested = [];
  const window = { addEventListener: (type, fn) => { if (type === "load") fn(); }, DOCUTIS_LOCALE: { extend: map => extended.push(Object.keys(map)) } };
  const document = fakeDocument({ caseScripts: [{ src: "case-data.js", group: "core" }], localeScripts: ["a-locale.js"] }, requested);
  document.readyState = "complete";
  document.getElementById = id => id === "docutisLanguage" ? control : id === "caseScripts" ? { content: { querySelectorAll: () => [{ getAttribute: name => name === "src" ? "case-data.js" : "core" }] } } : id === "localeScripts" ? { content: { querySelectorAll: () => [{ getAttribute: () => "a-locale.js" }] } } : null;
  vm.runInNewContext(read("case-loader.js"), { window, document, localStorage: { getItem: () => "en" }, Event: class { constructor(type) { this.type = type; } } });
  await finish(requested, window.DOCUTIS_LOAD_CASES());
  assert.equal(scriptsOf(requested).length, 1);
  control.value = "tr";
  changes.forEach(fn => fn());
  await settle();
  window.DOCUTIS_TRAINING_LOCALE = { one: "bir" };
  scriptsOf(requested)[1].onload();
  await settle();
  await settle();
  assert.deepEqual(extended, [["one"]]);
  assert.deepEqual(dispatched, ["change"], "open screens draw again once the strings are in");
  changes.forEach(fn => fn());
  await settle();
  assert.deepEqual(dispatched, ["change"], "later switches do not repeat it");
});

test("Turkish readers get the full drafts when idle, English readers only on demand", async () => {
  async function run(language, readyState) {
    const idle = [];
    const { requested, listeners, events, window } = boot({ caseScripts: ["case-data.js"], localeScripts: ["a-locale.js"] }, {
      language,
      window: { requestIdleCallback: (fn, options) => idle.push(options), DOCUTIS_LOCALE: { extend() {} } },
      document: { readyState }
    });
    if (events.load) events.load();
    return { requested, idle, changes: listeners, window };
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
  const idle = [];
  const { requested, events, window } = boot({ caseScripts: ["case-data.js"], insituScripts: ["insitu-app.js?v=x"] }, { language: "en", window: { requestIdleCallback: fn => idle.push(fn) } });
  assert.equal(requested.length, 0, "nothing loads before the page is idle");
  events.load();
  assert.equal(idle.length, 1);
  const first = window.DOCUTIS_LOAD_INSITU();
  assert.equal(window.DOCUTIS_LOAD_INSITU(), first);
  await settle();
  assert.deepEqual(scriptsOf(requested).map(script => script.src), ["insitu-app.js?v=x"]);
  scriptsOf(requested)[0].onerror();
  await assert.rejects(first, /Could not load/);
  const again = window.DOCUTIS_LOAD_INSITU();
  assert.notEqual(again, first);
  await settle();
  scriptsOf(requested)[1].onload();
  await again;
  idle[0]();
  await settle();
  assert.equal(scriptsOf(requested).length, 2, "the idle warm-up reuses the finished load");
});

test("idle downloads are skipped on a data saver or a slow connection, and screens still load on demand", async () => {
  for (const connection of [{ saveData: true }, { effectiveType: "3g" }, { effectiveType: "slow-2g" }]) {
    const idle = [];
    const { requested, events, window } = boot({ caseScripts: ["case-data.js"], insituScripts: ["insitu-app.js?v=x"] }, { language: "en", window: { requestIdleCallback: fn => idle.push(fn) }, context: { navigator: { connection } } });
    events.load();
    assert.equal(idle.length, 0, JSON.stringify(connection));
    window.DOCUTIS_LOAD_INSITU();
    await settle();
    assert.deepEqual(scriptsOf(requested).map(script => script.src), ["insitu-app.js?v=x"]);
  }
  const idle = [];
  const { events } = boot({ caseScripts: ["case-data.js"], insituScripts: ["insitu-app.js?v=x"] }, { language: "en", window: { requestIdleCallback: fn => idle.push(fn) }, context: { navigator: { connection: { effectiveType: "4g" } } } });
  events.load();
  assert.equal(idle.length, 1);
});

test("studio.js asks for the In Situ Hunter shell when its screen opens", () => {
  const source = read("studio.js");
  assert.match(source, /if \(name === "inSituModule"\) prepareInSituScreen/);
  assert.match(source, /window\.DOCUTIS_LOAD_INSITU\(\)/);
});

test("switching DE -> EN -> TR loads the lazy Turkish locale scripts only upon switching to TR and merges all 7 globals", async () => {
  const extended = [];
  const changes = [];
  const control = { value: "de", addEventListener: (type, fn) => changes.push(fn), dispatchEvent: () => true };
  const requested = [];
  const events = {};
  const window = {
    addEventListener: (type, fn) => { events[type] = fn; },
    DOCUTIS_LOCALE: { extend: map => extended.push(Object.keys(map)) }
  };
  const document = fakeDocument({ caseScripts: ["case-data.js"], localeScripts: ["clinical-locale.js", "coding-locale.js"] }, requested);
  document.readyState = "complete";
  document.getElementById = id => id === "docutisLanguage" ? control : id === "caseScripts" ? { content: { querySelectorAll: () => [{ getAttribute: name => name === "src" ? "case-data.js" : "core" }] } } : id === "localeScripts" ? { content: { querySelectorAll: () => [{ getAttribute: () => "clinical-locale.js" }, { getAttribute: () => "coding-locale.js" }] } } : null;
  vm.runInNewContext(read("case-loader.js"), { window, document, localStorage: { getItem: () => "de" }, Event: class { constructor(type) { this.type = type; } } });

  assert.equal(requested.length, 0, "DE startup does not request Turkish dictionaries");
  control.value = "en";
  changes.forEach(fn => fn());
  await settle();
  assert.equal(requested.length, 0, "DE -> EN does not request Turkish dictionaries");

  control.value = "tr";
  changes.forEach(fn => fn());
  await settle();
  assert.deepEqual(scriptsOf(requested).map(s => s.src), ["clinical-locale.js"]);
  window.DOCUTIS_CLINICAL_LOCALE = { a: "tr-a" };
  scriptsOf(requested)[0].onload();
  await settle();
  assert.deepEqual(scriptsOf(requested).map(s => s.src), ["clinical-locale.js", "coding-locale.js"]);
  window.DOCUTIS_CODING_LOCALE = { b: "tr-b" };
  scriptsOf(requested)[1].onload();
  await settle();
  await settle();
  // Each dictionary is registered as soon as its script arrives (file order), so Turkish reference text does not
  // wait for the large case dictionaries. No key shared by these dictionaries has conflicting values.
  assert.deepEqual(extended, [["a"], ["b"]], "registers DOCUTIS_CLINICAL_LOCALE as soon as it arrives, then DOCUTIS_CODING_LOCALE");
});

test("an entirely held pair is removed from the index and cannot reopen through cached details", async () => {
  const w = {};
  vm.runInNewContext(read("image-quarantine.js"), { window: w });
  vm.runInNewContext(read("case-index.js"), { window: w });
  const original = w.DOCUTIS_CASE_INDEX.cases;
  const held = original.filter(item => !w.DOCUTIS_QUARANTINE.available(item));
  assert.equal(held.length, 15);
  w.DOCUTIS_CASE_DETAILS = Object.fromEntries(held.map(item => [item.id, item]));
  const { window, requested } = boot({ caseScripts: [{ src: "case-index.js?v=1", group: "index" }] }, { window: w });
  await finish(requested, window.DOCUTIS_LOAD_CASES("index"));
  assert.equal(window.DOCUTIS_CASE_INDEX.cases.length, original.length - held.length);
  for (const item of held) {
    assert.ok(!window.DOCUTIS_CASE_INDEX.cases.includes(item));
    assert.equal(window.DOCUTIS_CASE_RECORD(item.id), null);
    await assert.rejects(window.DOCUTIS_LOAD_CASE_RECORD(item.id), /No case record/);
  }
});
