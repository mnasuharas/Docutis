/* Docutis offline support. Static GitHub Pages site, so this worker only caches what the page already fetches.
   - Pages: network first (fresh when online), the last good copy when offline.
   - Assets with a ?v= stamp: served from the cache at once and revalidated in the background, so a file edited without a new
     stamp is fresh on the next visit instead of staying stale.
   - Images: cache first, trimmed to the most recent entries.
   - Other same-origin files without a stamp: network first, cached copy as the offline fallback.
   Cross-origin requests (for example the optional full-size ISIC download) are never touched. No learner data passes through here. */
"use strict";

const VERSION = "docutis-sw-german-reference-profiles-complete-20261203";
const SHELL_CACHE = VERSION + "-shell";
const IMAGE_CACHE = VERSION + "-images";
const IMAGE_LIMIT = 700;
const SHELL_LIMIT = 400;
const IMAGE_PATTERN = /\.(?:jpe?g|png|webp|gif|svg|avif)$/i;
const NAVIGATION_TIMEOUT_MS = 5000;
const PRECACHE_BATCH = 6;

function sameOrigin(url) { return url.origin === self.location.origin; }

// Every script and stylesheet the home page names, including the ones it loads on demand from <template> blocks.
function assetsFromHtml(html) {
  const found = new Set();
  for (const match of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css)(?:\?[^"#]*)?)"/g)) found.add(match[1]);
  return [...found];
}
// The In Situ Hunter loads its own data scripts by name with the shell's stamp.
function assetsFromInsitu(source) {
  const stamp = (source.match(/const STAMP = "([\w-]+)"/) || [])[1];
  if (!stamp) return [];
  return [...new Set(source.match(/"insitu-[\w-]+\.js"/g) || [])].map(name => name.slice(1, -1) + "?v=" + stamp);
}

// Files the home page loads itself come first; the on-demand screens follow in small batches so the download does not crowd out
// what the reader is doing. On a data saver the on-demand files are left to cache the first time a screen asks for them.
function dataSaver() {
  const connection = typeof self.navigator === "object" && self.navigator ? self.navigator.connection : null;
  return Boolean(connection && connection.saveData);
}

async function precache() {
  const cache = await caches.open(SHELL_CACHE);
  const page = await fetch("index.html", { cache: "reload" });
  if (!page.ok) return;
  const html = await page.clone().text();
  await cache.put("index.html", page);
  const eager = new Set(assetsFromHtml(html.replace(/<template[\s\S]*?<\/template>/g, "")));
  const lazy = new Set(assetsFromHtml(html));
  // The review note must be available offline even when data saver skips optional modules.
  eager.add("how-to-think-data.js?v=trilingual-five-20261203");
  eager.forEach(url => lazy.delete(url));
  try {
    const shell = await fetch("insitu-app.js?v=" + ((html.match(/insitu-app\.js\?v=([\w-]+)/) || [])[1] || ""), { cache: "reload" });
    if (shell.ok) assetsFromInsitu(await shell.text()).forEach(url => { if (!eager.has(url)) lazy.add(url); });
  } catch (error) { /* The In Situ data caches the first time the screen opens. */ }
  // One failing file must not abort the rest, so each is added on its own.
  // The page fetched its own files moments ago, so they come from the browser cache instead of the network a second time.
  // The on-demand files were not fetched yet, so they are always requested fresh.
  const add = (url, mode) => cache.add(new Request(url, { cache: mode })).catch(() => {});
  await Promise.all([...eager].map(url => add(url, "default")));
  if (dataSaver()) return;
  const rest = [...lazy];
  for (let index = 0; index < rest.length; index += PRECACHE_BATCH) await Promise.all(rest.slice(index, index + PRECACHE_BATCH).map(url => add(url, "reload")));
}

self.addEventListener("install", event => {
  event.waitUntil(precache().catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, IMAGE_CACHE]);
    for (const key of await caches.keys()) if (key.startsWith("docutis-sw-") && !keep.has(key)) await caches.delete(key);
    await self.clients.claim();
  })());
});

// Oldest entries go first, so files from earlier releases do not pile up.
async function trim(cache, limit, onlyStamped) {
  const keys = (await cache.keys()).filter(key => !onlyStamped || /[?&]v=/.test(key.url));
  for (const key of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(key);
}

function networkFirst(request, cache, key, timeoutMs, ignoreSearch) {
  return new Promise(resolve => {
    let settled = false;
    const fallback = async () => (await cache.match(key, { ignoreSearch: Boolean(ignoreSearch) })) || null;
    const timer = timeoutMs ? setTimeout(async () => { const hit = await fallback(); if (hit && !settled) { settled = true; resolve(hit); } }, timeoutMs) : null;
    fetch(request).then(async response => {
      if (timer) clearTimeout(timer);
      if (response && response.ok) cache.put(key, response.clone()).catch(() => {});
      if (!settled) { settled = true; resolve(response); }
    }, async error => {
      if (timer) clearTimeout(timer);
      const hit = await fallback();
      if (!settled) { settled = true; resolve(hit || Response.error()); }
    });
  });
}

// The refresh runs inside event.waitUntil: without it the browser may stop the worker as soon as the cached copy has been
// returned, and the cache would never catch up with an edited file.
async function staleWhileRevalidate(event, cacheName) {
  const request = event.request;
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  const refresh = fetch(new Request(request.url, { cache: "no-cache" })).then(async response => {
    if (response && response.ok && response.type === "basic") { await cache.put(request, response.clone()).catch(() => {}); trim(cache, SHELL_LIMIT, true).catch(() => {}); }
    return response;
  });
  if (hit) { event.waitUntil(refresh.catch(() => {})); return hit; }
  return refresh;
}

async function cacheFirst(request, cacheName, shouldTrim) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response && response.ok && response.type === "basic") {
    await cache.put(request, response.clone()).catch(() => {});
    if (shouldTrim) trim(cache, IMAGE_LIMIT).catch(() => {});
  }
  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!sameOrigin(url)) return;
  if (request.headers.has("range")) return;
  if (request.mode === "navigate") {
    // Deep links such as ?insitu=daily share one cached shell; other pages (praxis.html) keep their own copy.
    const home = /\/(?:index\.html)?$/.test(url.pathname);
    const key = home ? "index.html" : new Request(url.origin + url.pathname);
    event.respondWith(caches.open(SHELL_CACHE).then(cache => networkFirst(request, cache, key, NAVIGATION_TIMEOUT_MS, true)));
    return;
  }
  if (IMAGE_PATTERN.test(url.pathname)) { event.respondWith(cacheFirst(request, IMAGE_CACHE, true)); return; }
  if (url.pathname.endsWith("/sw.js")) return;
  if (url.searchParams.has("v")) { event.respondWith(staleWhileRevalidate(event, SHELL_CACHE)); return; }
  event.respondWith(caches.open(SHELL_CACHE).then(cache => networkFirst(request, cache, request, 0)));
});
