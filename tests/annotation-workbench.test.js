"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { createHash } = require("node:crypto");
const { spawnSync } = require("node:child_process");
const { launchChrome } = require("./support/chrome-start");
const viewer = require("../image-viewer");

const sheet = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="teal"/><circle cx="300" cy="200" r="50"/></svg>';
const sourceFingerprint = "sha256:" + createHash("sha256").update(sheet).digest("hex");
const fixture = { id: "test-sheet", chunk: "pilot", images: ["a", "b"].map(id => ({
  id, src: id + ".svg", dimensions: { width: 600, height: 400 }, type: "clinical"
})) };
const meta = {
  imageId: "a", imageDimensions: fixture.images[0].dimensions, sourceFingerprint,
  type: "point", x: 300, y: 200, coordinateSpace: "natural-pixels", source: "a.svg",
  version: 1, reviewStatus: "draft — clinician review required", decision: "draft"
};

test("Geometry bounds, source binding and draft isolation on a synthetic sheet", () => {
  const chunks = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8")
    .match(/<template id="caseChunkScripts">[\s\S]*?<\/template>/)[0].match(/case-chunks\/[^"?]+/g).sort();
  assert.deepEqual(chunks("annotation-workbench.html"), chunks("index.html"), "editor must load all canonical case chunks");
  const valid = changes => viewer.validateAnnotationRecord({ ...meta, ...changes }, "a", {allowDraft:true, sourceFingerprint});
  assert.ok(valid({}));
  for (const changes of [
    { imageId: "b" }, { sourceFingerprint: "sha256:" + "1".repeat(64) }, { x: -1 }, { y: 401 },
    { type: "arrow", x1: 10, y1: 10, x2: 10, y2: 10 }, { type: "path", path: "bad" },
    { type: "path", path: "M0 0 L1" },
    { type: "path", path: "M1 1 L2 2", points: [[1,1],[3,3]] },
    { type: "polygon", points: [[1,1],[1,1],[2,2]] }
  ]) assert.equal(valid(changes), false);
  assert.deepEqual(viewer.filterVerifiedAnnotations("a", [meta, {
    ...meta, reviewStatus: "clinician reviewed", reviewId: "test-only"
  }]), []);
});

// Only geometric fixtures are served in place of the case catalogue and photographs.
function serve(req, res) {
  const url = new URL(req.url, "http://localhost").pathname;
  const files = {
    "/case-index.js": "window.DOCUTIS_CASE_INDEX=" + JSON.stringify({cases:[fixture]}),
    "/case-chunks/pilot.js": "window.DOCUTIS_CASE_DETAILS=" + JSON.stringify({[fixture.id]:fixture}),
    "/a.svg": sheet, "/b.svg": sheet
  };
  const type = {".svg":"image/svg+xml", ".html":"text/html", ".js":"text/javascript", ".css":"text/css"}[path.extname(url)];
  const content = files[url] ?? (/^\/(annotation-workbench\.(html|js|css)|image-viewer\.js|case-loader\.js|academy\.css)$/.test(url)
    ? fs.readFileSync(path.join(__dirname, "..", url)) : null);
  if (!content) { res.writeHead(404); res.end(); return; }
  res.setHeader("Content-Type", type + "; charset=utf-8");
  res.end(content);
}

test("Local drafts and geometry across zoom, pan, fullscreen, comparison, orientation and DPR", { timeout: 90000 }, async t => {
  const bin = ["chromium","chromium-browser","google-chrome","google-chrome-stable"].find(
    name => spawnSync("which", [name]).status === 0
  );
  if (!bin || typeof WebSocket === "undefined") return t.skip("Chromium and Node WebSocket required");
  const server = http.createServer(serve);
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  t.after(() => server.close());
  const session = await launchChrome(bin);
  t.after(() => session.dispose());
  const pages = await (await fetch(session.endpoint + "/json")).json();
  const socket = new WebSocket(pages.find(p => p.type === "page").webSocketDebuggerUrl);
  t.after(() => socket.close());
  await new Promise(resolve => socket.onopen = resolve);
  const pending = new Map();
  socket.onmessage = ({data}) => {
    const msg = JSON.parse(data);
    if (!pending.has(msg.id)) return;
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  };
  let id = 0;
  const send = (method, params) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, msg => msg.error ? reject(Error(msg.error.message)) : resolve(msg.result));
    socket.send(JSON.stringify({id:mid,method,params}));
  });
  const run = async expression => {
    const result = await send("Runtime.evaluate", {expression, returnByValue:true, awaitPromise:true});
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  async function wait(expression) {
    const end = Date.now()+15000;
    while (Date.now() < end) {
      if (await run(expression)) return;
      await new Promise(resolve => setTimeout(resolve, 60));
    }
    assert.fail(expression);
  }
  const navigate = async () => {
    await send("Page.navigate", {url:"http://127.0.0.1:" + server.address().port + "/annotation-workbench.html?lang=tr"});
    await wait("document.getElementById('wbImg')?.naturalWidth === 600");
  };
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await navigate();
  assert.equal(await run("document.title"), "Docutis · Görsel işaretleme alanı");
  const key = "docutis-draft-annotations-v1";
  const list = () => run("JSON.parse(localStorage.getItem('" + key + "'))");
  // Real pointer input at the centre of the displayed sheet, including letterboxing.
  const { x, y } = await run(`(() => {
    wbImg.scrollIntoView({block:"center"});
    const r = wbImg.getBoundingClientRect();
    return {x:r.left+r.width/2,y:r.top+r.height/2};
  })()`);
  for (const type of ["mousePressed","mouseReleased"]) {
    await send("Input.dispatchMouseEvent", {type,x,y,button:"left",clickCount:1});
  }
  const first = (await list())[0];
  assert.deepEqual([first.x,first.y,first.imageId,first.sourceFingerprint], [300,200,"a",sourceFingerprint]);

  await run(`(() => {
    for (const type of ["arrow","polyline","polygon","path"]) {
      wbTool.value = type;
      wbTool.dispatchEvent(new Event("change"));
      wbLabelInput.value = "<em>" + type + "</em>";
      for (const [x,y] of [[10,10],[110,30],[150,130]].slice(0,type==="arrow"?2:3)) {
        wbX.value=x; wbY.value=y; wbAddPoint.click();
      }
      if (type!=="arrow") wbFinishShape.click();
    }
  })()`);
  assert.deepEqual((await list()).map(item => item.type), ["point","arrow","polyline","polygon","path"]);
  assert.equal(await run("wbDraftList.querySelectorAll('em').length"), 0);
  assert.equal(await run("wbStage.querySelector('path[d^=M10]').getAttribute('d')"), "M10 10 L110 30 L150 130");
  assert.equal(await run("wbStage.querySelectorAll('svg.dv-roi-svg text').length"), 4);
  assert.equal(await run("wbToggleLabels.click(); wbStage.querySelectorAll('svg.dv-roi-svg text').length"), 0);
  assert.equal(await run("wbToggleOverlay.click(); wbStage.querySelector('svg.dv-roi-svg')"), null);
  await run(`wbToggleOverlay.click(); wbToggleLabels.click(); wbDraftList.querySelector("button").click();
    wbLabelInput.value="marker"; wbX.value=216; wbY.value=172; wbAddPoint.click(); wbFinishShape.click(); wbExportBtn.click()`);
  const edited = await run("JSON.parse(wbExportOut.value)");
  assert.deepEqual([edited.annotations[0].x,edited.annotations[0].y],[216,172]);
  assert.equal(edited.annotations[0].version,2);
  assert.equal(edited.annotations[0].id,first.id);
  assert.equal(edited.annotations[0].label,"marker");
  assert.ok(edited.annotations.every(a=>a.decision==="draft" && !a.reviewedAt));
  await run("wbReviewerId.value='fixture'; wbExportBtn.click()");
  assert.equal(await run("wbExportOut.value"), "");
  await run("wbReviewerRole.value='test-only'; wbReviewDate.value='2020-01-01'; wbExportBtn.click()");
  assert.ok((await run("JSON.parse(wbExportOut.value)")).annotations.every(a =>
    a.reviewerId === "fixture" && a.reviewedAt === "2020-01-01" && a.decision === "draft"));
  assert.ok((await list()).every(a=>!a.reviewedAt), "export metadata cannot approve or change stored drafts");
  await run("wbDraftList.querySelectorAll('button')[1].click(); wbUndo.click(); wbRedo.click()");
  assert.equal((await list()).length,4);
  await run("wbUndo.click(); wbStage.querySelector('[data-tool=zoomIn]').click(); wbStage.querySelector('.dv-stage').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))");
  assert.deepEqual(await run("Object.values(wbStage.firstChild.getState()).slice(0,2)"),[1.5,28]);

  async function aligned(selector, count) {
    const ok = `(() => {
      const cells = Array.from(document.querySelectorAll('${selector}'));
      return cells.length === ${count} && cells.every(el => {
        const img = el.querySelector("img").getBoundingClientRect();
        const circle = el.querySelector("svg.dv-roi-svg circle");
        if (!circle || !img.width || !img.height) return false;
        const c = new DOMPoint(216,172).matrixTransform(circle.getScreenCTM());
        return Math.abs(c.x-img.left-img.width*216/600)<1 && Math.abs(c.y-img.top-img.height*172/400)<1;
      });
    })()`;
    await wait(ok);
  }
  await aligned("#wbStage .dv-viewer",1);
  await run("wbStage.querySelector('[data-tool=fullscreen]').click()");
  await aligned("dialog .dv-viewer",1);
  await run("document.querySelector('dialog').close()");
  await wait("!document.querySelector('dialog .dv-viewer')");
  await run(`(() => {
    const items=JSON.parse(localStorage.getItem("${key}"));
    const pair=["a","b"].map(id=>({id,src:id+".svg",sourceFingerprint:items[0].sourceFingerprint,annotations:[{...items[0],imageId:id,source:id+".svg"}]}));
    DOCUTIS_VIEWER.stateFor("b").marks=true;
    DOCUTIS_VIEWER.openModal(pair,{disclosed:true,allowDraftAnnotations:true,initialIndex:"compare"});
  })()`);
  await aligned("dialog .dv-viewer",2);
  for (const [width,height,deviceScaleFactor] of [[390,844,1],[390,844,3],[844,390,3],[1280,900,2]]) {
    await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor,mobile:true});
    await run("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))");
    assert.equal(await run("devicePixelRatio"),deviceScaleFactor);
    await aligned("dialog .dv-viewer",2);
  }
  await run(`document.querySelector("dialog").close(); wbLanguage.value="de";wbLanguage.dispatchEvent(new Event("change"));
    wbImageSelect.value="1";wbImageSelect.dispatchEvent(new Event("change"))`);
  await wait("document.getElementById('wbImg')?.naturalWidth && wbImgMeta.textContent.startsWith('b ')");
  assert.equal(await run("wbDraftList.textContent"), "Keine Entwürfe für dieses Bild.");
  assert.equal((await list()).length,5);
  const stored = await list();
  stored[0].sourceFingerprint = "sha256:" + "0".repeat(64);
  await run(`localStorage.setItem("${key}",JSON.stringify(${JSON.stringify(stored)}));
    wbImageSelect.value="0";wbImageSelect.dispatchEvent(new Event("change"))`);
  await wait("document.getElementById('wbImg')?.naturalWidth && wbImgMeta.textContent.startsWith('a ')");
  assert.equal(await run("wbDraftList.children.length"),4);
  await run("wbClearDraftsBtn.click()");
  assert.deepEqual(await list(),[stored[0]]);
  await run(`localStorage.setItem("${key}","invalid"); wbUndo.click()`);
  assert.equal(await run("localStorage.getItem('" + key + "')"),"invalid");
  assert.match(await run("wbNotice.textContent"),/Entwurfsspeicher/);
});
