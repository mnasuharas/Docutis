/* Docutis offline support. Static GitHub Pages site, so this worker only caches what the page already fetches.
   - Pages: network first (fresh when online), the last good copy when offline.
   - Assets with a ?v= stamp: served from the cache at once and revalidated in the background, so a file edited without a new
     stamp is fresh on the next visit instead of staying stale.
   - Images: served from cache at once, revalidated in the background, and kept across UI releases.
   - Other same-origin files without a stamp: network first, cached copy as the offline fallback.
   - Images on hold (image-quarantine.js): never served, and cached copies from earlier visits are deleted.
   Cross-origin requests (for example the optional full-size ISIC download) are never touched. No learner data passes through here. */
"use strict";

// A change to this list alone also installs a new worker, because browsers compare imported scripts.
importScripts("image-quarantine.js");
const onHold = url => self.DOCUTIS_QUARANTINE.isHidden(url);

const VERSION = "docutis-sw-de-atlas-alternative-20270102";
const SHELL_CACHE = VERSION + "-shell";
// Photographs have stable URLs: a UI release must not discard the image library.
const IMAGE_CACHE = "docutis-sw-media-v1-images";
const IMAGE_LIMIT = 700;
const SHELL_LIMIT = 400;
const IMAGE_PATTERN = /\.(?:jpe?g|png|webp|gif|svg|avif)$/i;
const NAVIGATION_TIMEOUT_MS = 5000;
const PRECACHE_BATCH = 6;

async function dropHeld() {
  for (const name of await caches.keys()) {
    if (!name.startsWith("docutis-sw-")) continue;
    const cache = await caches.open(name);
    for (const request of await cache.keys()) if (onHold(request.url)) await cache.delete(request);
  }
}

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
function constrainedConnection() {
  const connection = typeof self.navigator === "object" && self.navigator ? self.navigator.connection : null;
  return Boolean(connection && (connection.saveData || /(^|-)(2g|3g)$/.test(String(connection.effectiveType || ""))));
}

async function precache() {
  const cache = await caches.open(SHELL_CACHE);
  const page = await fetch("index.html", { cache: "reload" });
  if (!page.ok) return;
  const html = await page.clone().text();
  await cache.put("index.html", page);
  const eager = new Set(assetsFromHtml(html.replace(/<template[\s\S]*?<\/template>/g, "")));
  const lazy = new Set(assetsFromHtml(html));
  // The review note and core brand icons must be available offline even when data saver skips optional modules.
  eager.add("how-to-think-data.js?v=bvl-20261226");
  eager.add("offline.html");
  eager.add("assets/brand/icon-32.png");
  eager.add("assets/brand/icon-180.png");
  eager.add("assets/brand/docutis-logo-header.webp");
  eager.add("assets/fonts/instrument-serif-latin.woff2?v=atlas-20261225");
  lazy.add("assets/brand/docutis-logo-hero.webp");
  lazy.add("assets/brand/icon-512.png");
  lazy.add("manifest.webmanifest");
  // The small recognition shell uses the same stamped dependencies as the Academy.
  // Large case and workbench records remain demand-driven.
  for (const path of ["blickdiagnosen.html","blick.js?v=confirmation-20261226","blick.css?v=integration-221",
    "blick-pool.js","vergleich.html","vergleich.css?v=vergleich-20270102b","vergleich-media.js?v=vergleich-20270102b","vergleich-data.js?v=vergleich-20270102b","vergleich-engine.js?v=vergleich-20270102b","vergleich-app.js?v=vergleich-20270102b",
    "assets/brand/academy.svg","annotation-workbench.html","clinician-review-workbench.html",
    "scores.html","scores.css?v=scores-header-20261231","scores-engine.js?v=scores-20261226","scores-app.js?v=scores-compact-20261231",
    "scores-words.js?v=scores-compact-20261231","scores-art.js?v=scores-20261226",
    "diagnosis.html","melanoma-page.html","diagnosis-page.css?v=credits-20261229","diagnosis-page-words.js?v=credits-20261229","diagnosis-page.js?v=credits-20261229",
    ...["index","cutaneous-melanoma","basal-cell-carcinoma","acral-melanoma","seborrheic-keratosis","cutaneous-squamous-cell-carcinoma","dermatofibroma",
      "actinic-keratosis","squamous-cell-carcinoma-in-situ","lentigo-maligna"].map(name => `diagnosis-pages/${name}.js?v=credits-20261229`)]) lazy.add(path);
  eager.forEach(url => lazy.delete(url));
  // Avoid even fetching the optional shell to discover its dependencies on slow links.
  const constrained = constrainedConnection();
  try {
    if (!constrained) {
      const shell = await fetch("insitu-app.js?v=" + ((html.match(/insitu-app\.js\?v=([\w-]+)/) || [])[1] || ""), { cache: "reload" });
      if (shell.ok) assetsFromInsitu(await shell.text()).forEach(url => { if (!eager.has(url)) lazy.add(url); });
    }
  } catch (error) { /* The In Situ data caches the first time the screen opens. */ }
  // One failing file must not abort the rest, so each is added on its own.
  // The page fetched its own files moments ago, so they come from the browser cache instead of the network a second time.
  // The on-demand files were not fetched yet, so they are always requested fresh.
  const previous = (await caches.keys()).filter(name => name.startsWith("docutis-sw-") && name.endsWith("-shell") && name !== SHELL_CACHE);
  const add = async (url, mode) => {
    try {
      // Reuse only an exact stamped URL. Unstamped and changed URLs must be fetched.
      // Normal page requests still revalidate reused assets in the background.
      if (/[?&]v=/.test(url)) {
        for (const name of previous) {
          const hit = await (await caches.open(name)).match(url);
          if (hit && hit.ok) { await cache.put(url, hit.clone()); return; }
        }
      }
      await cache.add(new Request(url, { cache: mode }));
    } catch (error) { /* One missing file must not abort offline setup. */ }
  };
  const addBatch = async (urls, mode) => {
    for (let index = 0; index < urls.length; index += PRECACHE_BATCH) {
      await Promise.all(urls.slice(index, index + PRECACHE_BATCH).map(url => add(url, mode)));
    }
  };
  await addBatch([...eager], "default");
  if (constrained) return;
  await addBatch([...lazy], "reload");
}

self.addEventListener("install", event => {
  event.waitUntil(precache().catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    await dropHeld();
    const keep = new Set([SHELL_CACHE, IMAGE_CACHE, CLINIC_CACHE]);
    const images = await caches.open(IMAGE_CACHE);
    for (const key of await caches.keys()) {
      if (!key.startsWith("docutis-sw-") || keep.has(key)) continue;
      if (key.endsWith("-images")) {
        // Migrate earlier releases once, without downloading the photos again.
        const old = await caches.open(key);
        try {
          for (const request of await old.keys()) {
            if (await images.match(request)) continue;
            const response = await old.match(request);
            if (response) await images.put(request, response);
          }
        } catch (error) { continue; } // Retain the old cache if storage is temporarily full.
      }
      await caches.delete(key);
    }
    await trim(images, IMAGE_LIMIT);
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
async function staleWhileRevalidate(event, cacheName, limit = SHELL_LIMIT, onlyStamped = true) {
  const request = event.request;
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  const refresh = fetch(new Request(request.url, { cache: "no-cache" })).then(async response => {
    if (response && response.ok && response.type === "basic") { await cache.put(request, response.clone()).catch(() => {}); trim(cache, limit, onlyStamped).catch(() => {}); }
    return response;
  });
  if (hit) { event.waitUntil(refresh.catch(() => {})); return hit; }
  return refresh;
}

// Explicit, all-or-nothing download. Keep it separate from the rolling photo cache.
const CLINIC_CACHE = "docutis-sw-clinic-v1";
const clinicFiles = ["offline.html", "consultations.html", "assets/fonts/instrument-serif-latin.woff2",
  "assets/media/consultations/w781.png", "assets/media/consultations/w782.png", "assets/media/consultations/w783.png"];
const localPath = path => new URL(path, self.location.href || self.location.origin).href;
async function clinicStatus(cache) {
  const files = await Promise.all(clinicFiles.map(path => cache.match(localPath(path))));
  if (clinicFiles.some(onHold) || files.some(r => !r || !r.ok)) return null;
  const html = await files[1].text();
  const count = new Set(Array.from(html.matchAll(/\bid:\s*["'](sim-\d{3})["']/g), m => m[1])).size;
  if (!count || !html.includes("docutis.sprechstunde") || !html.includes("</html>")) return null;
  const figures = [...html.matchAll(/['"]sim-\d{3}['"]:\s*\[['"](w\d+)['"]/g)].map(m => m[1]);
  if (figures.length !== clinicFiles.length - 3 || figures.some(f => !clinicFiles.includes("assets/media/consultations/" + f + ".png"))) return null;
  if (!files[0].headers.get("content-type")?.includes("text/html") ||
      files.slice(2).some(r => r.headers.get("content-type")?.includes("text/html"))) return null;
  return { count, photos: figures.length, date: files[1].headers.get("date") };
}
let clinicQueue = Promise.resolve();
async function clinicCommand(action) {
  if (action === "remove") {
    await caches.delete(CLINIC_CACHE);
    return null;
  }
  const cache = await caches.open(CLINIC_CACHE);
  if (action === "save") {
    if (clinicFiles.some(onHold)) throw Error("Unavailable");
    // Cache.addAll is atomic if the connection drops mid-download.
    await cache.addAll(clinicFiles.map(p => new Request(localPath(p), { cache: "reload", redirect: "error" })));
  }
  const result = await clinicStatus(cache);
  if (!result && action === "save") throw Error("Incomplete package");
  return result;
}
self.addEventListener("message", event => {
  const { type, action } = event.data || {};
  if (type !== "clinic-pack" || !event.ports[0] || !["save", "check", "remove"].includes(action)) return;
  const port = event.ports[0];
  clinicQueue = clinicQueue.then(() => clinicCommand(action)).then(
    pack => port.postMessage({ pack }), () => port.postMessage({ error: true }));
  event.waitUntil(clinicQueue);
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!sameOrigin(url)) return;
  if (onHold(url.pathname)) { event.respondWith(new Response("", { status: 404, statusText: "Not Found" })); return; }
  if (request.headers.has("range")) return;
  if (request.mode === "navigate" && url.href === localPath("consultations.html?offline=1")) {
    event.respondWith(caches.open(CLINIC_CACHE).then(async cache => {
      if (await clinicStatus(cache)) return cache.match(localPath("consultations.html"));
      return Response.redirect(localPath("offline.html"));
    }));
    return;
  }
  if (request.mode === "navigate" && url.href === localPath("offline.html")) {
    event.respondWith(fetch(request).catch(async () =>
      await caches.match(request, { cacheName: CLINIC_CACHE }) ||
      await caches.match(request, { cacheName: SHELL_CACHE }) || Response.error()));
    return;
  }
  if (clinicFiles.slice(2).some(p => url.href === localPath(p))) {
    event.respondWith((async () => {
      const client = event.clientId && await self.clients.get(event.clientId);
      if (client?.url === localPath("consultations.html?offline=1")) {
        const saved = await caches.match(request, { cacheName: CLINIC_CACHE });
        if (saved) return saved;
      }
      const cache = await caches.open(IMAGE_PATTERN.test(url.pathname) ? IMAGE_CACHE : SHELL_CACHE);
      return networkFirst(request, cache, request, NAVIGATION_TIMEOUT_MS, false);
    })());
    return;
  }
  if (request.mode === "navigate") {
    // Deep links such as ?insitu=daily share one cached shell; other pages (praxis.html) keep their own copy.
    const home = /\/(?:index\.html)?$/.test(url.pathname);
    const key = home ? "index.html" : new Request(url.origin + url.pathname);
    event.respondWith(caches.open(SHELL_CACHE).then(cache => networkFirst(request, cache, key, NAVIGATION_TIMEOUT_MS, true)));
    return;
  }
  if (IMAGE_PATTERN.test(url.pathname)) { event.respondWith(staleWhileRevalidate(event, IMAGE_CACHE, IMAGE_LIMIT, false)); return; }
  if (url.pathname.endsWith("/sw.js")) return;
  if (url.searchParams.has("v")) { event.respondWith(staleWhileRevalidate(event, SHELL_CACHE)); return; }
  event.respondWith(caches.open(SHELL_CACHE).then(cache => networkFirst(request, cache, request, 0, !url.search && url.pathname.endsWith(".js"))));
});
