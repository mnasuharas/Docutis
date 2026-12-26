"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData } = require("../scripts/case");
const { loadPatternData } = require("../scripts/pattern");

const root = path.join(__dirname, "..");
const viewer = require("../image-viewer");
const dermAtlas = require("../dermoscopy-atlas-app");

test("Interactive Dermoscopy Atlas integrates all 45 canonical patterns and keeps roles strictly separated", () => {
  const { patterns } = loadPatternData();
  const { cases } = loadCaseData();
  assert.equal(patterns.length, 45);

  const diagnostic = dermAtlas.filterPatterns(patterns, "", "diagnostic_structure", "all");
  const morphology = dermAtlas.filterPatterns(patterns, "", "descriptive_morphology", "all");
  const contextual = dermAtlas.filterPatterns(patterns, "", "contextual_feature", "all");
  const artifacts = dermAtlas.filterPatterns(patterns, "", "image_artifact_or_annotation", "all");
  assert.equal(diagnostic.length + morphology.length + contextual.length + artifacts.length, 45);
  assert.equal(diagnostic.length, 28);
  assert.equal(morphology.length, 12);
  assert.equal(contextual.length, 1);
  assert.equal(artifacts.length, 4);

  // Search works across EN, DE, and synonyms
  const networkHits = dermAtlas.filterPatterns(patterns, "Pigmentnetz", "all", "all");
  assert.ok(networkHits.some(p => p.id === "atypical-pigment-network"), "German search finds atypical pigment network");

  const dermHits = dermAtlas.filterPatterns(patterns, "", "all", "dermoscopic");
  assert.equal(dermHits.length, 15);

  // Artifact patterns do not falsely link unrelated diagnostic cases
  for (const art of artifacts) {
    assert.deepEqual(dermAtlas.findCasesForPattern(art, cases), []);
  }
});

test("Verified annotation engine validates points, arrows, polylines, polygons, and rejects unreviewed drafts in production", () => {
  assert.deepEqual(viewer.verifiedAnnotations, {}, "production registry stays empty until clinician review");

  const baseMeta = {
    imageId: "test-sheet",
    coordinateSpace: "natural-pixels",
    source: "Non-medical geometric fixture",
    reviewId: "rev-001",
    reviewerId: "clinician-1",
    reviewerRole: "Physician — Dermatology",
    reviewedAt: "2026-12-26",
    version: 1,
    imageDimensions: { width: 360, height: 268 },
    reviewStatus: "clinician reviewed"
  };

  const validPoint = { ...baseMeta, type: "point", x: 120, y: 140, label: "Centre" };
  const validArrow = { ...baseMeta, type: "arrow", x1: 40, y1: 50, x2: 110, y2: 130, label: "Arrow" };
  const validPolyline = { ...baseMeta, type: "polyline", points: [[10, 20], [50, 60], [90, 80]], label: "Line" };
  const validPolygon = { ...baseMeta, type: "polygon", points: [[20, 20], [100, 20], [80, 110]], label: "Triangle" };

  // Draft and invalid entries MUST be rejected in production mode
  const draftPoint = { ...validPoint, reviewStatus: "draft — clinician review required" };
  const wrongImage = { ...validPoint, imageId: "img-other" };
  const badCoordSpace = { ...validPoint, coordinateSpace: "percent" };
  const invalidPolygon = { ...validPolygon, points: [[10, 10], [20, 20]] }; // < 3 points
  const badDate = { ...validPoint, reviewedAt: "26/12/2026" };

  const productionAccepted = viewer.filterVerifiedAnnotations("test-sheet", [
    validPoint, validArrow, validPolyline, validPolygon,
    draftPoint, wrongImage, badCoordSpace, invalidPolygon, badDate
  ]);
  assert.equal(productionAccepted.length, 4, "only 4 clinician-reviewed natural-pixel primitives accepted");

  // Local clinician review workbench may preview draft geometry explicitly when allowDraft: true
  const workbenchAccepted = viewer.filterVerifiedAnnotations("test-sheet", [draftPoint], { allowDraft: true });
  assert.equal(workbenchAccepted.length, 1);

  // Workbench HTML exists and explicitly preserves draft/production separation
  const wbHtml = fs.readFileSync(path.join(root, "annotation-workbench.html"), "utf8");
  assert.match(wbHtml, /docutis-draft-annotations-v1/);
  assert.match(wbHtml, /natural-pixels/);
});

test("Browser E2E: Interactive Dermoscopy Atlas navigation and SVG annotation geometry under zoom", async () => {
  const http = require("node:http");
  const { spawnSync } = require("node:child_process");
  const { launchChrome } = require("./support/chrome-start");
  const bin = ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"]
    .find(name => spawnSync("which", [name], { encoding: "utf8" }).status === 0);
  if (!bin) return;

  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp"
  };

  const server = await new Promise(resolve => {
    const s = http.createServer((req, res) => {
      const u = new URL(req.url, "http://127.0.0.1");
      const file = path.normalize(path.join(root, decodeURIComponent(u.pathname === "/" ? "/index.html" : u.pathname)));
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404); res.end("missing"); return;
      }
      res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
      fs.createReadStream(file).pipe(res);
    });
    s.listen(0, "127.0.0.1", () => resolve(s));
  });

  const port = server.address().port;
  let chromeSession;
  try {
    chromeSession = await launchChrome(bin, { attempts: 3 });
    const pageInfo = await new Promise((resolve, reject) => {
      http.get(chromeSession.endpoint + "/json", res => {
        let body = ""; res.on("data", c => { body += c; }); res.on("end", () => resolve(JSON.parse(body)));
      }).on("error", reject);
    });
    const page = pageInfo.find(item => item.type === "page");
    const socket = new WebSocket(page.webSocketDebuggerUrl);
    let id = 0;
    const pending = new Map();
    const waiters = [];
    socket.addEventListener("message", ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) pending.get(msg.id)(msg);
      if (msg.method === "Page.loadEventFired") while (waiters.length) waiters.shift()();
    });
    const send = (method, params = {}) => new Promise(resolve => {
      const mid = ++id; pending.set(mid, resolve);
      socket.send(JSON.stringify({ id: mid, method, params }));
    });
    await new Promise(r => socket.addEventListener("open", r));
    await send("Page.enable");
    await send("Runtime.enable");

    const evalJs = async expr => {
      const res = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
      if (res.result?.exceptionDetails) throw new Error(JSON.stringify(res.result.exceptionDetails));
      return res.result?.result?.value;
    };
    const waitFor = async (expr, label, ms = 15000) => {
      const deadline = Date.now() + ms;
      while (Date.now() < deadline) {
        if (await evalJs(expr)) return;
        await new Promise(r => setTimeout(r, 60));
      }
      throw new Error(`Timed out waiting for ${label}`);
    };

    const loaded = new Promise(r => waiters.push(r));
    await send("Page.navigate", { url: `http://127.0.0.1:${port}/#dermoscopyAtlasModule` });
    await loaded;
    await waitFor(`document.querySelectorAll('#dermoscopyAtlasModule .acd-card').length === 45`, "45 pattern cards");

    // Filter by role and search in German
    await evalJs(`
      const roleSel = document.querySelectorAll('#dermoscopyAtlasModule .acd-filter-bar select')[0];
      roleSel.value = 'diagnostic_structure';
      roleSel.dispatchEvent(new Event('change'));
    `);
    const diagCount = await evalJs(`document.querySelectorAll('#dermoscopyAtlasModule .acd-card').length`);
    assert.equal(diagCount, 28, "diagnostic_structure filter yields 28 cards");

    await evalJs(`
      const inp = document.querySelector('#dermoscopyAtlasModule .acd-search');
      inp.value = 'Pigmentnetz';
      inp.dispatchEvent(new Event('input'));
    `);
    await waitFor(`document.querySelectorAll('#dermoscopyAtlasModule .acd-card').length >= 1`, "German search result");

    // Open pattern detail page by clicking the card button
    await evalJs(`document.querySelector('#dermoscopyAtlasModule .acd-card .acf-btn').click()`);
    await waitFor(`document.querySelector('#dermoscopyAtlasModule .acc-grid') !== null`, "pattern detail page");

    // Verify SVG annotation geometry stays anchored to natural pixels during zoom & toggle
    const geo = await evalJs(`(async () => {
      await window.DOCUTIS_LOAD_VIEWER();
      const host = document.createElement('div');
      host.style.width = '500px';
      host.style.height = '420px';
      document.body.appendChild(host);
      const viewerEl = window.DOCUTIS_VIEWER.create({
        id: 'test-img',
        src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="teal"/></svg>'),
        type: 'dermoscopy',
        alt: 'Test',
        annotations: [{
          imageId: 'test-img',
          coordinateSpace: 'natural-pixels',
          type: 'polygon',
          points: [[20, 20], [100, 20], [80, 100]],
          label: 'Test zone',
          reviewStatus: 'draft — clinician review required'
        }]
      }, { disclosed: true, eager: true, allowDraftAnnotations: true });
      host.appendChild(viewerEl);
      await new Promise(r => setTimeout(r, 450));
      const annoBtn = viewerEl.querySelector('[data-tool="annotation"]');
      annoBtn.click();
      await new Promise(r => setTimeout(r, 80));
      const img = viewerEl.querySelector('img');
      const svg = viewerEl.querySelector('svg.dv-roi-svg');
      const vb1 = svg ? svg.getAttribute('viewBox') : '';
      const rImg1 = img.getBoundingClientRect();
      const rSvg1 = svg.getBoundingClientRect();
      viewerEl.querySelector('[data-tool="zoomIn"]').click();
      await new Promise(r => setTimeout(r, 80));
      const svg2 = viewerEl.querySelector('svg.dv-roi-svg');
      const vb2 = svg2 ? svg2.getAttribute('viewBox') : '';
      const rImg2 = img.getBoundingClientRect();
      const rSvg2 = svg2.getBoundingClientRect();
      annoBtn.click();
      await new Promise(r => setTimeout(r, 40));
      const removedAfterToggle = viewerEl.querySelector('svg.dv-roi-svg') === null;
      host.remove();
      return {
        vb1, vb2,
        nw: img.naturalWidth, nh: img.naturalHeight,
        dx1: Math.abs(rImg1.left - rSvg1.left),
        dw1: Math.abs(rImg1.width - rSvg1.width),
        dx2: Math.abs(rImg2.left - rSvg2.left),
        dw2: Math.abs(rImg2.width - rSvg2.width),
        zoomedWider: rImg2.width > rImg1.width * 1.15,
        removedAfterToggle
      };
    })()`);

    assert.equal(geo.vb1, `0 0 ${geo.nw} ${geo.nh}`, "viewBox uses exact natural pixel dimensions");
    assert.equal(geo.vb2, geo.vb1, "viewBox remains invariant under zoom");
    assert.ok(geo.dx1 < 2 && geo.dw1 < 2, "SVG aligns with image before zoom");
    assert.ok(geo.dx2 < 2 && geo.dw2 < 2, "SVG stays aligned with image after zoom");
    assert.ok(geo.zoomedWider, "image and annotation layer scale together on zoom");
    assert.equal(geo.removedAfterToggle, true, "annotation toggle hides overlay cleanly");

    socket.close();
  } finally {
    if (chromeSession) await chromeSession.dispose();
    await new Promise(r => server.close(r));
  }
});
