"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const zlib = require("node:zlib");
const { spawnSync } = require("node:child_process");
const { launchChrome } = require("./support/chrome-start");
const viewer = require("../image-viewer.js");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

// Synthetic fixture: coordinates of a generated 1000 x 800 test card, not of any clinical photograph.
const base = {
  imageId: "synthetic-card", source: "synthetic test card", reviewId: "fixture-only", reviewStatus: "clinician reviewed",
  coordinateSpace: "natural-pixels", imageDimensions: { width: 1000, height: 800 }
};
const circle = { ...base, type: "circle", x: 250, y: 200, r: 80, label: { en: "Ring", tr: "Halka", de: "Ring" } };
const marker = { ...base, type: "marker", x: 750, y: 600, number: 2, label: { en: "Dot", tr: "Nokta", de: "Punkt" }, description: { en: "Test", tr: "Deneme", de: "Probe" } };
const arrow = { ...base, type: "arrow", x1: 100, y1: 700, x2: 500, y2: 400, label: "Tip" };

test("circle and numbered-marker annotations are validated in natural pixels and need a reviewed, labelled record", () => {
  const ok = item => viewer.validateAnnotationRecord(item, "synthetic-card");
  for (const item of [circle, marker, arrow]) assert.equal(ok(item), true, item.type);
  for (const bad of [{ r: 0 }, { r: -4 }, { r: NaN }, { r: 501 }, { x: 1001 }, { y: -1 }, { label: "" }, { label: null }]) assert.equal(ok({ ...circle, ...bad }), false, JSON.stringify(bad));
  for (const bad of [{ number: 0 }, { number: 1.5 }, { number: 100 }, { number: "2" }, { x: null }, { label: " " }]) assert.equal(ok({ ...marker, ...bad }), false, JSON.stringify(bad));
  for (const bad of [{ reviewStatus: "clinician review required" }, { reviewStatus: undefined }, { reviewId: "" }, { source: "" }, { decision: "draft" }, { coordinateSpace: "percent" }, { imageId: "other" }]) {
    for (const item of [circle, marker, arrow]) assert.equal(ok({ ...item, ...bad }), false, JSON.stringify(bad));
  }
  assert.deepEqual(Object.keys(viewer.verifiedAnnotations), [], "no annotation is published for a clinical image");
});

test("each annotation has a text equivalent with its number, label and position in three languages", () => {
  assert.equal(viewer.describeAnnotation(marker, 1000, 800, "en"), "Marker 2 (lower right): Dot. Test");
  assert.equal(viewer.describeAnnotation(marker, 1000, 800, "tr"), "İşaret 2 (sağ alt): Nokta. Deneme");
  assert.equal(viewer.describeAnnotation(marker, 1000, 800, "de"), "Marker 2 (unten rechts): Punkt. Probe");
  assert.equal(viewer.describeAnnotation(circle, 1000, 800, "en"), "Circle (upper left): Ring");
  assert.equal(viewer.describeAnnotation(arrow, 1000, 800, "en"), "Arrow (centre): Tip");
  assert.equal(viewer.describeAnnotation({ path: "M900 100 L950 120" }, 1000, 800, "en"), "Outline (upper right)");
});

test("the Lab loads on demand and names every interface string in three languages", () => {
  const page = read("index.html"), app = read("pattern-lab-app.js");
  assert.doesNotMatch(page.replace(/<template[\s\S]*?<\/template>/g, ""), /pattern-lab-app\.js/);
  assert.match(page, /<template id="patternLabScripts">[\s\S]*?pattern-lab-app\.js\?v=/);
  assert.ok(zlib.gzipSync(app, { level: 9 }).length < 10 * 1024, "the Lab script stays under 10 KB gzipped");
  // Every string array in the word tables holds English, Turkish and German.
  const tables = app.slice(app.indexOf("const W = {"), app.indexOf("let pairs = null"));
  const triples = [...tables.matchAll(/\[\s*("(?:[^"\\]|\\.)*")\s*,\s*("(?:[^"\\]|\\.)*")(?:\s*,\s*("(?:[^"\\]|\\.)*"))?\s*\]/g)];
  assert.ok(triples.length > 60);
  for (const [all, , , german] of triples) assert.ok(german, "German missing: " + all.slice(0, 80));
  for (const target of ["guided.html", "#patternExercise", "#subtleClueModule", "#patternContextModule", "#contrastLabModule", "#pinkCaseModule", "#transferPracticeApp"]) {
    assert.ok(app.includes(`"${target}"`), target);
    assert.ok(target.startsWith("#") ? page.includes(`id="${target.slice(1)}"`) : fs.existsSync(path.join(root, target)), target);
  }
});

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };
const bin = ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"].find(name => spawnSync("which", [name]).status === 0);

async function withPage(run) {
  const requested = [];
  const server = http.createServer((req, res) => {
    const name = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const file = path.normalize(path.join(root, name === "/" ? "index.html" : name));
    requested.push(name);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let session, socket;
  try {
    session = await launchChrome(bin);
    const pages = await (await fetch(session.endpoint + "/json")).json();
    socket = new WebSocket(pages.find(item => item.type === "page").webSocketDebuggerUrl);
    const pending = new Map(), errors = [];
    let id = 0;
    socket.addEventListener("message", event => {
      const message = JSON.parse(event.data);
      if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
      pending.get(message.id)?.(message);
      pending.delete(message.id);
    });
    await new Promise(resolve => socket.addEventListener("open", resolve, { once: true }));
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      id += 1;
      pending.set(id, message => message.error ? reject(new Error(method + ": " + message.error.message)) : resolve(message.result));
      socket.send(JSON.stringify({ id, method, params }));
    });
    const js = async expression => {
      const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (result.exceptionDetails) throw new Error((result.exceptionDetails.exception?.description || result.exceptionDetails.text) + "\n" + expression);
      return result.result.value;
    };
    const until = async (expression, label) => {
      const deadline = Date.now() + 20000;
      while (Date.now() < deadline) {
        if (await js(`Boolean(${expression})`)) return;
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      throw new Error("Timed out: " + label);
    };
    const size = (width, height = 800) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 2, mobile: width < 700 });
    await send("Page.enable");
    await send("Runtime.enable");
    const go = async (hash, lang) => {
      const url = `http://127.0.0.1:${server.address().port}/index.html`;
      await send("Page.navigate", { url: url + "?boot=" + Math.random() });
      await until(`document.readyState === "complete" && location.search.startsWith("?boot")`, "boot page");
      await js(`localStorage.setItem("docutis-language", ${JSON.stringify(lang)})`);
      await send("Page.navigate", { url: url + "?r=" + Math.random() + hash });
      await until(`document.readyState === "complete" && location.search.startsWith("?r") && document.documentElement.lang === ${JSON.stringify(lang)}`, "page in " + lang);
    };
    await run({ js, until, size, go, send, requested });
    assert.deepEqual(errors, [], "no uncaught page errors");
  } finally {
    socket?.close();
    await session?.dispose();
    server.close();
  }
}

test("annotations stay on their natural pixels during zoom, pan and resize, and only reviewed marks on revealed images show", { skip: !bin && process.env.CI !== "true" }, async () => {
  await withPage(async ({ js, until, size, go }) => {
    await size(1200);
    await go("", "en");
    await js(`DOCUTIS_LOAD_VIEWER().then(() => {
      const paper = document.createElement("canvas"); paper.width = 1000; paper.height = 800;
      paper.getContext("2d").fillRect(0, 0, 1000, 800);
      window.mountCard = (disclosed, extra = {}) => {
        document.getElementById("cardBox")?.remove();
        const box = document.createElement("div"); box.id = "cardBox"; box.style.cssText = "width:min(900px,92vw);margin:0 auto";
        document.getElementById("mainContent").prepend(box);
        DOCUTIS_VIEWER.resetAll();
        window.card = DOCUTIS_VIEWER.create({ id: "synthetic-card", src: paper.toDataURL(), type: "dermoscopy",
          annotations: ${JSON.stringify([circle, marker, arrow])}.map(item => ({ ...item, ...extra })) }, { disclosed, eager: true });
        box.append(window.card);
      };
      window.offset = () => {
        const img = card.querySelector(".dv-plane img").getBoundingClientRect();
        const at = (x, y) => [img.left + x / 1000 * img.width, img.top + y / 800 * img.height];
        const mid = node => { const r = node.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; };
        const rings = [...card.querySelectorAll(".dv-roi-svg circle")];
        const ring = mid(rings[0]), disc = mid(rings.at(-1));
        const c = at(250, 200), m = at(750, 600);
        return { error: Math.max(Math.hypot(ring[0] - c[0], ring[1] - c[1]), Math.hypot(disc[0] - m[0], disc[1] - m[1])),
          disc: disc[2], ring: ring[2] / img.width };
      };
    })`);
    const ready = `card.querySelector("img").naturalWidth && card.querySelector(".dv-plane").style.width`;
    const toggle = `card.querySelector('[data-tool="annotation"]').click()`;

    await js(`mountCard(false)`); await until(ready, "blind card");
    assert.equal(await js(`Boolean(card.querySelector('[data-tool="annotation"],svg.dv-roi-svg,.dv-marks li'))`), false, "a blind image has no annotation control or text");
    await js(`mountCard(true, { reviewStatus: "clinician review required" })`); await until(ready, "unreviewed card"); await js(toggle);
    assert.equal(await js(`Boolean(card.querySelector("svg.dv-roi-svg,.dv-marks li"))`), false, "unreviewed marks never show");
    await js(`mountCard(true, { imageDimensions: { width: 1000, height: 801 } })`); await until(ready, "other size"); await js(toggle);
    assert.equal(await js(`Boolean(card.querySelector("svg.dv-roi-svg"))`), false, "marks drawn for another image size never show");

    await js(`mountCard(true)`); await until(ready, "reviewed card");
    assert.equal(await js(`Boolean(card.querySelector("svg.dv-roi-svg"))`), false, "marks start hidden");
    await js(toggle);
    assert.deepEqual(await js(`[...card.querySelectorAll(".dv-marks li")].map(li => li.textContent)`),
      ["Circle (upper left): Ring", "Marker 2 (lower right): Dot. Test", "Arrow (centre): Tip"]);
    const check = async label => {
      const o = await js(`offset()`);
      assert.ok(o.error < 1, `${label}: off by ${o.error}px`);
      assert.ok(o.disc > 20 && o.disc < 28, `${label}: marker is ${o.disc}px wide`);
      assert.ok(o.ring > 0.155 && o.ring < 0.18, `${label}: ring covers ${o.ring} of the image width`);
    };
    await check("100%");
    await js(`card.querySelector('[data-tool="zoomIn"]').click(); card.querySelector('[data-tool="zoomIn"]').click()`);
    await check("200%");
    await js(`for (const key of ["ArrowLeft", "ArrowLeft", "ArrowUp"]) card.querySelector(".dv-stage").dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }))`);
    assert.notEqual(await js(`card.getState().x`), 0, "the image was panned");
    await check("panned");
    for (const width of [320, 430, 1200]) {
      await size(width);
      await js(`new Promise(done => requestAnimationFrame(() => setTimeout(done, 80)))`);
      await check(width + "px");
    }
    await js(toggle);
    assert.equal(await js(`Boolean(card.querySelector("svg.dv-roi-svg,.dv-marks li"))`), false, "marks hide again");
  });
});

test("the five-step round keeps answers hidden, compares side by side, resumes and fits phones in EN, TR and DE", { skip: !bin && process.env.CI !== "true" }, async () => {
  await withPage(async ({ js, until, size, go, requested }) => {
    const step = n => until(`document.querySelectorAll(".apl-step")[${n}]?.hasAttribute("aria-current")`, "step " + (n + 1));
    const primary = () => js(`document.querySelector(".apl .is-primary").click()`);
    const pick = i => js(`document.querySelectorAll(".apl-identify .apl-chip")[${i}].click()`);
    const fits = async label => assert.ok(await js(`document.documentElement.scrollWidth <= innerWidth`), label + " scrolls sideways");
    // Every diagnosis of the pair, the comparison lesion and the transfer lesion, in the language on screen.
    const names = `(() => {
      const s = DOCUTIS_CONTINUITY.readSession().patternLab, all = DOCUTIS_CONTRAST_LAB.flatMap(p => p.sides);
      const pair = DOCUTIS_CONTRAST_LAB.find(p => p.id === s.order[s.at]).sides, [a, b] = s.flip ? [pair[1], pair[0]] : pair;
      const text = v => document.documentElement.lang === "tr" ? v.tr : document.documentElement.lang === "de" ? DOCUTIS_LOCALE.translate(v.en) : v.en;
      const show = side => side && { label: text(side.label), observation: text(side.observation), source: side.source };
      return { a: show(a), b: show(b), c: show(all.find(side => side.id === s.transfer)) };
    })()`;
    const hidden = async (side, area, label) => {
      const html = await js(`document.querySelector(${JSON.stringify(area)}).outerHTML.replaceAll("&amp;", "&")`);
      for (const value of [side.label, side.observation, side.source]) assert.ok(!html.includes(value), `${label} leaks "${value}"`);
    };
    for (const [lang, widths] of [["en", [1280, 390]], ["tr", [320, 375, 430]], ["de", [320, 430]]]) {
      await size(widths[0]);
      const before = requested.length;
      await go("#patternLabModule", lang);
      await until(`document.querySelector(".apl-map a")`, "Lab entry");
      assert.equal(await js(`document.querySelectorAll(".apl-map a").length`), 7);
      assert.ok(!requested.slice(before).some(name => /case-data\.js|contrast-lab-data\.js|image-viewer\.js/.test(name)), "the entry downloads no case records");
      for (const width of widths) { await size(width); await fits(`${lang} entry ${width}`); }
      await size(widths[0]);
      await js(`sessionStorage.clear(); document.querySelector(".apl-start").click()`);
      await step(0);
      const lesion = await js(names);
      if (lang !== "en") assert.equal(await js(`DOCUTIS_CONTRAST_LAB.some(p => p.sides.some(s => s.observation.en === ${JSON.stringify(lesion.a.observation)}))`), false, "stored text is translated");
      await hidden(lesion.a, "#patternLabApp", "observe");
      assert.equal(await js(`document.querySelectorAll(".apl-step:disabled").length`), 4);
      await primary(); await step(1);
      await hidden(lesion.a, "#patternLabApp", "identify");
      assert.equal(await js(`document.querySelector(".apl .is-primary").disabled`), true, "a description comes before the answer");
      await pick(0); await pick(7);
      assert.equal(await js(`document.querySelectorAll('.apl-identify [aria-pressed="true"]').length`), 1, "cannot assess excludes findings");
      await pick(1);
      for (const width of widths) { await size(width); await fits(`${lang} identify ${width}`); }
      await primary(); await step(2);
      const shown = await js(`document.querySelector(".apl-facts").textContent`);
      assert.ok(shown.includes(lesion.a.label) && shown.includes(lesion.a.observation));
      assert.equal(await js(`document.activeElement.className`), "apl-heading", "focus moves to the new step");
      for (const side of [lesion.b, lesion.c].filter(Boolean)) assert.ok(!shown.includes(side.observation), "the reveal shows lesion A only");

      await primary(); await step(3);
      await until(`document.querySelectorAll(".dv-pair .dv-viewer").length === 2`, "pair");
      await hidden(lesion.b, ".dv-pair-cell:nth-child(2)", "unrevealed lesion B");
      assert.equal(await js(`document.querySelectorAll(".dv-pair-cell")[1].querySelector(".dv-viewer").dataset.reveal`), "0");
      assert.equal(await js(`document.querySelectorAll(".dv-pair .dv-credit").length`), 2, "both images are credited");
      await until(`[...document.querySelectorAll(".dv-pair img")].every(img => img.naturalWidth)`, "pair images");
      const zooms = () => js(`[...document.querySelectorAll(".dv-pair .dv-viewer")].map(v => v.getState().z)`);
      const zoomIn = i => js(`document.querySelectorAll('.dv-pair [data-tool="zoomIn"]')[${i}].click()`);
      await js(`document.querySelectorAll('.dv-pair [data-tool="reset"]').forEach(b => b.click())`);
      await zoomIn(0); assert.deepEqual(await zooms(), [1.5, 1], "zoom is independent by default");
      await js(`document.querySelector(".dv-sync-btn").click()`); assert.deepEqual(await zooms(), [1.5, 1.5]);
      await zoomIn(1); assert.deepEqual(await zooms(), [2, 2]);
      await js(`document.querySelector(".dv-pair .dv-stage").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }))`);
      assert.equal(await js(`document.querySelectorAll(".dv-pair .dv-viewer")[1].getState().x`), 0, "pan stays independent");
      await js(`document.querySelector('.dv-pair-cell:nth-child(2) [data-tool="fullscreen"]').click(); document.querySelector('.dv-tab[data-mode="compare"]').click()`);
      await hidden(lesion.b, ".dv-dialog-cell:nth-child(2)", "fullscreen lesion B");
      assert.equal(await js(`document.querySelectorAll(".dv-dialog-credit").length`), 2);
      await js(`document.querySelector(".dv-dialog").close()`);
      for (const width of widths) {
        await size(width); await fits(`${lang} compare ${width}`);
        const tops = await js(`[...document.querySelectorAll(".dv-pair-cell")].map(c => Math.round(c.getBoundingClientRect().top))`);
        assert.equal(tops[0] === tops[1], width > 640, `${width}px layout`);
        const small = await js(`[...document.querySelectorAll(".dv-pair .dv-bar")].filter(b => b.scrollWidth > b.clientWidth + 1).length`);
        assert.equal(small, 0, `${width}px toolbar is not clipped`);
      }
      await pick(2); await primary();
      await until(`document.querySelectorAll(".apl-facts").length === 2`, "lesion B revealed");
      assert.ok((await js(`document.querySelectorAll(".apl-facts")[1].textContent`)).includes(lesion.b.label));

      await primary(); await step(4);
      assert.ok(lesion.c, "a transfer lesion was drawn");
      await hidden(lesion.c, "#patternLabApp", "transfer");
      if (lang === "en") {
        const key = await js(`JSON.stringify(DOCUTIS_CONTINUITY.readSession().patternLab)`);
        assert.doesNotMatch(key, /melanom|nev|kerato|lentigo|haemor|hemor/i, "the session keeps ids only");
        await js(`location.reload()`);
        await until(`document.querySelector(".apl-resume")`, "resume offer");
        await js(`document.querySelector(".apl-resume").click()`); await step(4);
        assert.equal(await js(`document.querySelectorAll(".apl-facts").length`), 0, "resuming does not reveal");
        // Switching language keeps the step and the learner's choice.
        await pick(3);
        await js(`(() => { const s = document.getElementById("docutisLanguage"); s.value = "tr"; s.dispatchEvent(new Event("change", { bubbles: true })); })()`);
        await until(`document.querySelector(".apl-heading")?.textContent === "Uygula"`, "Turkish step name");
        assert.equal(await js(`document.querySelectorAll('.apl-identify [aria-pressed="true"]').length`), 1);
      } else await pick(3);
      await primary();
      await until(`document.querySelector(".apl-facts")`, "transfer revealed");
      await fits(lang + " transfer");
    }
    // An exercise opened from the Lab leads back to it; the hub keeps its own way back.
    await js(`document.querySelector(".apl-leave").click(); document.querySelector('.apl-map a[href="#subtleClueModule"]').click()`);
    await until(`!document.getElementById("subtleClueModule").hidden`, "subtle clue exercise");
    assert.equal(await js(`document.getElementById("studioBack").getAttribute("href")`), "#patternLabModule");
    await js(`document.getElementById("studioBack").click()`);
    assert.equal(await js(`document.getElementById("patternLabModule").hidden`), false);
    await js(`location.hash = "#patterns"`);
    await until(`!document.getElementById("patterns").hidden`, "hub");
    await js(`document.querySelector('#patterns a[href="#subtleClueModule"]').click()`);
    assert.equal(await js(`document.getElementById("studioBack").getAttribute("href")`), "#patterns");
    await js(`history.back()`);
    await until(`!document.getElementById("patterns").hidden`, "browser back");
  });
});

test("a damaged saved round never opens an unearned answer", { skip: !bin && process.env.CI !== "true" }, async () => {
  await withPage(async ({ js, until, go }) => {
    await go("", "en");
    await js(`sessionStorage.setItem("docutis-academy-continuity-v1", JSON.stringify({ schemaVersion: 1, patternLab: {
      version: 1, theme: "all", order: ["contrast-05"], at: 0, step: 2, reached: 2, used: [], transfer: "", flip: false, openB: false, openC: false, notes: { a: [], b: [], c: [] } } }))`);
    await js(`location.hash = "#patternLabModule"`);
    await until(`document.querySelector(".apl-map")`, "Lab entry");
    assert.equal(await js(`Boolean(document.querySelector(".apl-resume"))`), false);
  });
});

test("the local workbench drafts circles and numbered markers without approving them", { skip: !bin && process.env.CI !== "true" }, async () => {
  await withPage(async ({ js, until, go }) => {
    await go("", "en");
    await js(`location.href = "annotation-workbench.html"`);
    await until(`document.getElementById("wbAddPoint")?.disabled === false`, "verified workbench image");
    const draft = (tool, points) => js(`(() => {
      const $ = id => document.getElementById(id);
      $("wbTool").value = ${JSON.stringify(tool)};
      for (const [x, y] of ${JSON.stringify(points)}) { $("wbX").value = x; $("wbY").value = y; $("wbAddPoint").click(); }
    })()`);
    await draft("marker", [[40, 50]]);
    await draft("marker", [[60, 70]]);
    await draft("circle", [[100, 100], [130, 140]]);
    const saved = await js(`JSON.parse(localStorage.getItem("docutis-draft-annotations-v1"))`);
    assert.deepEqual(saved.map(item => [item.type, item.number ?? item.r]), [["marker", 1], ["marker", 2], ["circle", 50]]);
    assert.ok(saved.every(item => item.decision === "draft" && !viewer.validateAnnotationRecord(item, item.imageId)), "drafts never pass as reviewed");
    assert.equal(await js(`document.querySelectorAll("#wbStage .dv-roi-item").length`), 3);
  });
});

test("saved transfer must be independent of every pair and prior transfer, including aliases", () => {
  const source = read("pattern-lab-app.js");
  const body = source.slice(source.indexOf("function validRound("), source.indexOf("async function load()"));
  const pairs = [["a","b"],["c","d"],["e","alias"],["f","g"]].map((ids,i) => ({
    id: String(i), sides: ids.map(id => ({id}))
  }));
  const valid = require("node:vm").runInNewContext(body + ";validRound", {
    pairs, pairById: id => pairs.find(p => p.id === id),
    members: id => ["a","alias"].includes(id) ? ["a","alias"] : [id]
  });
  const s = {theme:"all",order:["0","1"],at:0,flip:false};
  for (const transfer of ["a","alias","d","missing","e"]) {
    assert.equal(valid({...s,transfer,used:[transfer]}),transfer === "e");
  }
  assert.equal(valid({...s,at:1,transfer:"e",used:["e","e"]}),false);
});
