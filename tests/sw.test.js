"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");

const IMAGE_CACHE = read("sw.js").match(/const IMAGE_CACHE = "([^\"]+)"/)[1];
const CACHE_VERSION = read("sw.js").match(/const VERSION = "([^"]+)"/)[1];

class FakeCache {
  constructor() { this.map = new Map(); }
  keyOf(request) { return typeof request === "string" ? new URL(request, "https://example.test/Docutis/").href : request.url; }
  async match(request, options) {
    const key = this.keyOf(request);
    if (this.map.has(key)) return this.map.get(key);
    if (options && options.ignoreSearch) { const bare = key.split("?")[0]; for (const [stored, value] of this.map) if (stored.split("?")[0] === bare) return value; }
    return undefined;
  }
  async put(request, response) { this.map.set(this.keyOf(request), response); }
  async add(request) { FakeCache.log.push([request.url.split('/').pop().split('?')[0], request.init && request.init.cache]); const response = await fetchStub(request); if (!response.ok) throw new Error("bad"); await this.put(request, response); }
  async keys() { return [...this.map.keys()].map(url => ({ url })); }
  async delete(request) { return this.map.delete(typeof request === "string" ? request : request.url); }
}
FakeCache.log = [];
let fetchStub;

function boot(files, options) {
  const caches = new Map();
  const deleted = [];
  const handlers = {};
  const fetched = [];
  fetchStub = async request => {
    const url = new URL(typeof request === "string" ? request : request.url, "https://example.test/Docutis/").href;
    fetched.push(url);
    if (options && options.offline) throw new TypeError("offline");
    const name = url.replace("https://example.test/Docutis/", "").split("?")[0] || "index.html";
    return files[name] == null ? { ok: false, status: 404, type: "basic" } : { ok: true, type: "basic", body: files[name], clone() { return this; }, text: async () => files[name] };
  };
  const context = {
    self: { location: { origin: "https://example.test" }, addEventListener: (type, fn) => { handlers[type] = fn; }, skipWaiting: async () => {}, clients: { claim: async () => {} }, navigator: options && options.navigator },
    caches: { open: async name => { if (!caches.has(name)) caches.set(name, new FakeCache()); return caches.get(name); }, keys: async () => [...new Set([...caches.keys(), "docutis-sw-0-shell", "other"])], delete: async name => { deleted.push(name); caches.delete(name); return true; } },
    fetch: (...args) => fetchStub(...args), Request: class { constructor(url, init) { this.url = new URL(url, "https://example.test/Docutis/").href; this.init = init; this.method = "GET"; } },
    Response: class { constructor(body, init) { this.body = body; this.status = init.status; this.ok = init.status < 400; } static error() { return { error: true }; } },
    importScripts: name => vm.runInContext(read(name), context, { filename: name }), URL, Promise, setTimeout, clearTimeout, console
  };
  vm.createContext(context);
  vm.runInContext(read("sw.js"), context, { filename: "sw.js" });
  return { context, handlers, caches, fetched, deleted };
}
function fire(handlers, request) {
  let result = null;
  handlers.fetch({ request, respondWith: promise => { result = promise; }, waitUntil: promise => { fire.waiting.push(promise); } });
  return result;
}
fire.waiting = [];
const get = (url, extra) => Object.assign({ method: "GET", url, mode: "no-cors", headers: { has: () => false } }, extra);

test("the worker reads scripts and styles from the page and the In Situ shell", () => {
  const { context } = boot({});
  const html = read("index.html");
  const assets = context.assetsFromHtml(html);
  for (const name of ["style.css", "studio.js", "case-data.js", "insitu-app.js", "locale-core.js", "clinical-locale.js", "differential-locale.js", "profile-locale.js", "remainder-locale.js", "coding-locale.js", "training-locale.js", "case-prose-locale.js"]) assert.ok(assets.some(url => url.split("?")[0] === name), name);
  assert.ok(assets.every(url => /\.(js|css)(\?|$)/.test(url)));
  const shell = context.assetsFromInsitu(read("insitu-app.js"));
  const stamp = read("insitu-app.js").match(/const STAMP = "([\w-]+)"/)[1];
  for (const name of ["insitu-data.js", "insitu-images.js", "insitu-notes.js", "insitu-engine.js", "insitu-study.js", "insitu-study-ui.js"]) assert.ok(shell.includes(name + "?v=" + stamp), name);
});

test("install caches the page and its scripts, and tolerates one missing file", async () => {
  const html = '<link rel="stylesheet" href="a.css?v=1"><template><script src="lazy.js?v=2"></script></template><script src="insitu-app.js?v=9"></script><script src="missing.js"></script>';
  const { handlers, caches } = boot({ "index.html": html, "a.css": "x", "lazy.js": "y", "insitu-app.js": 'const STAMP = "9"; ["insitu-data.js"]' , "insitu-data.js": "z" });
  let waited;
  handlers.install({ waitUntil: promise => { waited = promise; } });
  await waited;
  const shell = caches.get(`${CACHE_VERSION}-shell`);
  for (const key of ["index.html", "a.css?v=1", "lazy.js?v=2", "insitu-data.js?v=9"]) assert.ok(await shell.match(key), key);
});

test("install caches the home page's own files first, then the on-demand screens in small batches", async () => {
  const lazy = Array.from({ length: 14 }, (_, index) => "lazy" + index + ".js");
  const html = '<link rel="stylesheet" href="a.css?v=1"><template>' + lazy.map(name => '<script src="' + name + '?v=2"></script>').join("") + '</template><script src="app.js?v=3"></script>';
  const files = { "index.html": html, "a.css": "x", "app.js": "y" };
  lazy.forEach(name => { files[name] = "z"; });
  const { handlers, caches, fetched } = boot(files);
  let active = 0;
  let peak = 0;
  const inner = fetchStub;
  fetchStub = async request => {
    active += 1; peak = Math.max(peak, active);
    await new Promise(resolve => setImmediate(resolve));
    try { return await inner(request); } finally { active -= 1; }
  };
  let waited;
  handlers.install({ waitUntil: promise => { waited = promise; } });
  await waited;
  const names = fetched.map(url => url.replace("https://example.test/Docutis/", "").split("?")[0]);
  const lastEager = Math.max(names.lastIndexOf("a.css"), names.lastIndexOf("app.js"));
  const firstLazy = names.findIndex(name => name.startsWith("lazy"));
  assert.ok(lastEager < firstLazy, "the files the home page loads come first");
  assert.ok(peak <= 6, "at most six downloads at once, saw " + peak);
  const shell = caches.get(`${CACHE_VERSION}-shell`);
  for (const name of lazy) assert.ok(await shell.match(name + "?v=2"), name);
  const modes = Object.fromEntries(FakeCache.log.map(([name, mode]) => [name, mode]));
  assert.equal(modes["a.css"], "default", "files the page just fetched are not downloaded again");
  assert.equal(modes["app.js"], "default");
  assert.equal(modes["lazy0.js"], "reload", "on-demand files are always fetched fresh");
});

test("on a data saver the install keeps to the home page's own files; screens cache the first time they load", async () => {
  const html = '<link rel="stylesheet" href="a.css?v=1"><template><script src="lazy.js?v=2"></script></template><script src="app.js?v=3"></script>';
  const { handlers, caches } = boot({ "index.html": html, "a.css": "x", "app.js": "y", "lazy.js": "z" }, { navigator: { connection: { saveData: true } } });
  let waited;
  handlers.install({ waitUntil: promise => { waited = promise; } });
  await waited;
  const shell = caches.get(`${CACHE_VERSION}-shell`);
  assert.ok(await shell.match("a.css?v=1"));
  assert.ok(await shell.match("app.js?v=3"));
  assert.equal(await shell.match("lazy.js?v=2"), undefined);
  const response = await fire(handlers, get("https://example.test/Docutis/lazy.js?v=2"));
  assert.equal(response.body, "z");
  assert.ok(await shell.match("lazy.js?v=2"), "the first use caches it for offline");
});

test("activate removes old worker caches only", async () => {
  const { handlers, deleted } = boot({});
  let waited;
  handlers.activate({ waitUntil: promise => { waited = promise; } });
  await waited;
  assert.deepEqual(deleted, ["docutis-sw-0-shell"]);
});

test("fetch strategy: pages network first, stamped assets and images stale-while-revalidate, everything else untouched", async () => {
  const { handlers, caches, fetched } = boot({ "index.html": "page", "a.js": "plain", "app.js": "stamped", "img/x.jpg": "pic" });
  assert.equal(fire(handlers, get("https://example.test/Docutis/a.js", { method: "POST" })), null);
  assert.equal(fire(handlers, get("https://other.test/a.js")), null);
  assert.equal(fire(handlers, get("https://example.test/Docutis/a.js", { headers: { has: name => name === "range" } })), null);
  const page = await fire(handlers, get("https://example.test/Docutis/?insitu=daily", { mode: "navigate" }));
  assert.equal(page.body, "page");
  const shell = caches.get(`${CACHE_VERSION}-shell`);
  assert.ok(await shell.match("index.html"));
  const first = await fire(handlers, get("https://example.test/Docutis/app.js?v=1"));
  assert.equal(first.body, "stamped");
  const before = fetched.length;
  const second = await fire(handlers, get("https://example.test/Docutis/app.js?v=1"));
  assert.equal(second.body, "stamped", "a stamped file is served from the cache at once");
  assert.ok(fire.waiting.length > 0, "the background refresh is kept alive with waitUntil");
  await Promise.all(fire.waiting);
  assert.equal(fetched.length, before + 1, "and revalidated in the background");
  await fire(handlers, get("https://example.test/Docutis/img/x.jpg"));
  assert.ok(caches.get(IMAGE_CACHE));
});

test("offline: the cached page and unstamped files are served, an uncached file fails cleanly", async () => {
  const live = boot({ "index.html": "page", "a.js": "plain" });
  await fire(live.handlers, get("https://example.test/Docutis/", { mode: "navigate" }));
  await fire(live.handlers, get("https://example.test/Docutis/a.js"));
  const shell = live.caches.get(`${CACHE_VERSION}-shell`);
  fetchStub = async () => { throw new TypeError("offline"); };
  const page = await fire(live.handlers, get("https://example.test/Docutis/?insitu=exam", { mode: "navigate" }));
  assert.equal(page.body, "page");
  const script = await fire(live.handlers, get("https://example.test/Docutis/a.js"));
  assert.equal(script.body, "plain");
  const missing = await fire(live.handlers, get("https://example.test/Docutis/never.js"));
  assert.ok(missing.error);
  assert.ok(shell);
});

test("the home page registers the worker without blocking load, and sw.js is not itself cached by a stamp", () => {
  const html = read("index.html");
  assert.match(html, /navigator\.serviceWorker\.register\("sw\.js"\)/);
  assert.match(html, /addEventListener\("load"/);
  assert.doesNotMatch(read("sw.js"), /localStorage|indexedDB|docutis-insitu|docutis-study/, "the worker never touches learner progress");
});


test("how-to-think notes are precached for offline review", async () => {
  const html = `<script src="insitu-app.js?v=9"></script>`;
  const { handlers, caches } = boot({ "index.html": html, "how-to-think-data.js": "notes", "insitu-app.js": `const STAMP = "9"; []` });
  let done; handlers.install({ waitUntil: promise => { done = promise; } }); await done;
  const asset = read("case-app.js").match(/script\.src = "(how-to-think-data\.js\?v=[^"]+)"/)[1];
  assert.ok(await caches.get(`${CACHE_VERSION}-shell`).match(asset));
});

test("release installation reuses exact stamped assets but fetches changed and unstamped files", async () => {
  const html = '<script src="same.js?v=1"></script><script src="changed.js?v=2"></script><script src="plain.js"></script>';
  const { handlers, caches, fetched } = boot({ "index.html": html, "same.js": "same", "changed.js": "new", "plain.js": "new plain" });
  const previous = new FakeCache();
  const response = body => ({ ok: true, body, clone() { return this; } });
  await previous.put("same.js?v=1", response("cached same"));
  await previous.put("changed.js?v=1", response("old"));
  await previous.put("plain.js", response("old plain"));
  caches.set("docutis-sw-previous-shell", previous);
  let done;
  handlers.install({ waitUntil: promise => { done = promise; } });
  await done;
  const shell = caches.get(`${CACHE_VERSION}-shell`);
  assert.equal((await shell.match("same.js?v=1")).body, "cached same");
  assert.equal((await shell.match("changed.js?v=2")).body, "new");
  assert.equal((await shell.match("plain.js")).body, "new plain");
  assert.ok(!fetched.some(url => url.includes("same.js")), "unchanged file avoids a download");
  assert.equal((await fire(handlers, get("https://example.test/Docutis/same.js?v=1"))).body, "cached same");
  await Promise.all(fire.waiting);
  assert.equal((await shell.match("same.js?v=1")).body, "same", "reuse preserves background freshness checks");
});

test("image cache survives releases and old photographs migrate without network requests", async () => {
  const { handlers, caches, fetched, deleted } = boot({});
  const previous = new FakeCache();
  await previous.put("img/old.jpg", { ok: true, body: "offline photo" });
  caches.set("docutis-sw-previous-images", previous);
  const current = new FakeCache();
  await current.put("img/current.jpg", { ok: true, body: "current photo" });
  caches.set(IMAGE_CACHE, current);
  let done;
  handlers.activate({ waitUntil: promise => { done = promise; } });
  await done;
  assert.ok(deleted.includes("docutis-sw-previous-images"));
  assert.ok(!deleted.includes(IMAGE_CACHE));
  assert.equal(fetched.length, 0, "migration makes no network requests");
  for (const name of ["old", "current"]) {
    const response = await fire(handlers, get(`https://example.test/Docutis/img/${name}.jpg`));
    assert.ok(response.ok);
  }
  await Promise.all(fire.waiting);
});

test("images on hold leave every cache of an earlier worker and are never served again", async () => {
  const { handlers, caches, fetched } = boot({ "assets/media/hair/tinea-capitis.webp": "still on the server" });
  const held = "assets/media/hair/tinea-capitis.webp", other = "assets/media/hair/telogen-effluvium.webp";
  for (const name of ["docutis-sw-previous-images", "docutis-sw-previous-shell", IMAGE_CACHE]) {
    const cache = new FakeCache();
    await cache.put(held, { ok: true, body: "held" });
    await cache.put(held + "?v=2", { ok: true, body: "held" });
    await cache.put(other, { ok: true, body: "photo" });
    caches.set(name, cache);
  }
  let done;
  handlers.activate({ waitUntil: promise => { done = promise; } });
  await done;
  for (const cache of caches.values()) assert.ok((await cache.keys()).every(request => !request.url.includes("tinea-capitis")));
  assert.ok(await caches.get(IMAGE_CACHE).match(other), "other photographs stay available offline");
  for (const extra of [{}, { mode: "navigate" }]) {
    const response = await fire(handlers, get("https://example.test/Docutis/" + held + "?x=1", extra));
    assert.equal(response.status, 404);
  }
  assert.ok(!fetched.some(url => url.includes(held)));
});

test("slow connections skip optional precaching and shell discovery", async () => {
  for (const effectiveType of ["slow-2g", "2g", "3g"]) {
    const html = '<script src="app.js?v=1"></script><template><script src="insitu-app.js?v=2"></script></template>';
    const { handlers, caches, fetched } = boot({ "index.html": html, "app.js": "app" }, { navigator: { connection: { effectiveType } } });
    let done;
    handlers.install({ waitUntil: promise => { done = promise; } });
    await done;
    assert.ok(await caches.get(`${CACHE_VERSION}-shell`).match("app.js?v=1"));
    assert.ok(!fetched.some(url => url.includes("insitu-app.js")), effectiveType);
  }
});

test("persisted photographs refresh in the background and remain available offline", async () => {
  const { handlers, caches } = boot({ "img/lesion.jpg": "updated photo" });
  const photos = new FakeCache();
  await photos.put("img/lesion.jpg", { ok: true, body: "cached photo" });
  caches.set(IMAGE_CACHE, photos);
  const url = "https://example.test/Docutis/img/lesion.jpg";
  assert.equal((await fire(handlers, get(url))).body, "cached photo");
  await Promise.all(fire.waiting);
  assert.equal((await photos.match(url)).body, "updated photo");
  fetchStub = async () => { throw new TypeError("offline"); };
  assert.equal((await fire(handlers, get(url))).body, "updated photo");
  await Promise.all(fire.waiting);
});

test("home-page precaching also limits concurrent downloads to six", async () => {
  const scripts = Array.from({ length: 30 }, (_, index) => `eager${index}.js`);
  const files = { "index.html": scripts.map(name => `<script src="${name}"></script>`).join("") };
  scripts.forEach(name => { files[name] = name; });
  const { handlers } = boot(files);
  const inner = fetchStub;
  let active = 0;
  let peak = 0;
  fetchStub = async request => {
    active += 1; peak = Math.max(peak, active);
    await new Promise(resolve => setImmediate(resolve));
    try { return await inner(request); } finally { active -= 1; }
  };
  let done;
  handlers.install({ waitUntil: promise => { done = promise; } });
  await done;
  assert.equal(peak, 6);
});

test("offline Blick can reuse the exact case chunk cached by the Academy shell", async () => {
  const {handlers,caches} = boot({"index.html":'<template><script src="case-chunks/pilot.js?v=1"></script></template>',
    "blickdiagnosen.html":"recognition","case-chunks/pilot.js":"case"});
  let install;
  handlers.install({waitUntil:p=>{install=p}});
  await install;
  const shell = caches.get(CACHE_VERSION+"-shell");
  assert.ok(await shell.match("blickdiagnosen.html"));
  fetchStub = async()=>{throw Error("offline")};
  const base = "https://example.test/Docutis/";
  assert.equal((await fire(handlers,get(base+"blickdiagnosen.html?lang=tr",{mode:"navigate"}))).body,"recognition");
  assert.equal((await fire(handlers,get(base+"case-chunks/pilot.js"))).body,"case");
});
