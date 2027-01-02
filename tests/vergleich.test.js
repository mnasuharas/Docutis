"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { launchChrome } = require("./support/chrome-start");
const engine = require("../vergleich-engine");
const data = require("../vergleich-data");
const media = require("../vergleich-media");
const { loadCaseData } = require("../scripts/case");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const byId = new Map(media.map(m => [m.id, m]));
const registry = new Map(JSON.parse(read("image-registry.json")).records.map(r => [r.path, r]));
const trials = data.stations.flatMap(s => s.trials.map((t, n) => ({ ...t, station: s, n })));

test("every photograph has a record with an accepted licence, a consent statement for the image and the same credit data as the registry", () => {
  assert.deepEqual(media.map(m => m.id).sort(), Object.keys(data.photos).sort());
  assert.equal(new Set(media.map(m => m.src)).size, media.length);
  for (const m of media) {
    const r = registry.get(m.src);
    assert.ok(r, m.src);
    assert.ok(fs.existsSync(path.join(root, m.src)), m.src);
    assert.equal(m.license, `${r.license} ${r.licenseVersion}`, m.id);
    assert.equal(m.license, "CC BY 4.0", m.id);
    assert.equal(m.licenseUrl, r.licenseUrl, m.id);
    assert.equal(m.sourceUrl, r.sourceUrl, m.id);
    assert.ok(r.modules.includes("Fine Distinctions"), m.id);
    assert.match(m.credit, /\D+ \d{4}, Figure( \d| arm panel)?/, m.id);
    if (m.id.startsWith("v")) {
      assert.equal(r.consentStatus, "image-publication-consent", m.id);
      assert.match(r.consentEvidence, /image|photo|picture|figure/i, m.id);
      assert.doesNotMatch(r.consentEvidence, /waived/i, m.id);
      assert.ok(read("SOURCE_AUDIT_20261230_VERGLEICH.md").includes("`" + m.id + "`"), m.id);
    }
  }
});

test("a library photograph is the clinical image of its case, and no photograph is on hold", () => {
  const window = {};
  require("node:vm").runInNewContext(read("image-quarantine.js"), { window });
  const cases = new Map(loadCaseData().cases.map(c => [c.id, c]));
  for (const m of media) {
    assert.equal(window.DOCUTIS_QUARANTINE.isHidden(m.src), false, m.id);
    if (!m.caseId) continue;
    const image = cases.get(m.caseId).images.find(i => i.src === m.src);
    assert.equal(image.type, "clinical", m.id);
    assert.equal(image.license, m.license, m.id);
  }
});

test("file names and ids give no diagnosis away", () => {
  for (const m of media) if (m.id.startsWith("v")) assert.match(m.src, /^assets\/media\/vergleich\/v\d\d\.jpg$/);
  assert.ok(media.every(m => /^[vc]\d\d$/.test(m.id)));
});

test("all texts exist in German, Turkish and English", () => {
  let count = 0;
  const three = (text, where) => {
    assert.ok(Array.isArray(text) && text.length === 3 && text.every(x => typeof x === "string" && x.trim()), where);
    count++;
  };
  for (const s of data.stations) {
    for (const key of ["title", "a", "b", "trap", "next"]) three(s[key], s.id + key);
    for (const c of s.cues) { three(c.text, s.id); three(c.why, s.id); }
    for (const r of s.rows) for (const key of ["name", "a", "b"]) three(r[key], s.id);
    for (const t of s.trials) if (t.note) three(t.note, s.id);
    assert.ok(s.refs.length >= 2 && s.refs.every(r => /^10\.\d{4,}\//.test(data.refs[r][1])), s.id);
  }
  for (const [id, p] of Object.entries(data.photos)) three(p.note, id);
  for (const label of Object.values(data.other)) three(label, "other");
  assert.ok(count > 250);
  assert.equal(data.reviewStatus, "clinician review required");
});

test("each pair has one separating, one shared and one weak feature and marks the shared row", () => {
  assert.equal(data.stations.length, 13);
  for (const s of data.stations) {
    assert.deepEqual(s.cues.map(c => c.role).sort(), ["key", "shared", "weak"], s.id);
    assert.equal(s.rows.length, 4, s.id);
    assert.equal(s.rows.filter(r => r.same).length, 1, s.id);
  }
});

test("each round is consistent with the documented diagnoses", () => {
  for (const t of trials) {
    const dx = t.photos.map(id => data.photos[id].dx), label = `${t.station.id} ${t.n + 1}`;
    assert.equal(new Set(t.photos).size, 2, label);
    if (t.kind === "find") { assert.equal(dx[0], t.ask, label); assert.notEqual(dx[1], t.ask, label); }
    else if (t.kind === "twins") assert.ok(dx.every(d => d === t.ask), label);
    else { assert.equal(t.kind, "open", label); assert.ok(t.note, label + " explains what is missing"); }
    // A third diagnosis is only used where the round explains it.
    if (dx.some(d => d !== "a" && d !== "b")) assert.ok(t.note, label);
  }
  assert.ok(new Set(trials.map(t => t.kind)).size === 3);
});

test("the transfer check shows photographs from other articles than the first attempt", () => {
  // Same patient, second body region: the only wheals with consent. The round is an "open" one, so the picture cannot be memorised as an answer.
  const allowed = new Set(["wheal"]);
  for (const s of data.stations) {
    const [first, second] = s.trials;
    assert.ok(first && second, s.id);
    assert.equal(first.photos.filter(id => second.photos.includes(id)).length, 0, s.id);
    if (allowed.has(s.id)) { assert.ok(s.trials.every(t => t.kind === "open")); continue; }
    const sources = t => t.photos.map(id => byId.get(id).sourceUrl);
    // Two patients of one case series are allowed, the same figure is not.
    const figure = t => t.photos.map(id => byId.get(id).credit);
    assert.equal(figure(first).filter(c => figure(second).includes(c)).length, 0, s.id);
    assert.ok(new Set([...sources(first), ...sources(second)]).size >= 3, s.id);
  }
});

test("judging: right, cautious, too early and wrong", () => {
  const photos = { x: { dx: "a" }, y: { dx: "b" }, z: { dx: "a" }, o: { dx: "other" } };
  const find = { kind: "find", ask: "a", photos: ["x", "y"] }, twins = { kind: "twins", ask: "a", photos: ["x", "z"] }, open = { kind: "open", ask: "a", photos: ["x", "y"] };
  assert.deepEqual(["x", "y", "both", "open"].map(p => engine.judge(find, p, photos)), ["right", "wrong", "wrong", "cautious"]);
  assert.deepEqual(["x", "z", "both", "open"].map(p => engine.judge(twins, p, photos)), ["wrong", "wrong", "right", "cautious"]);
  assert.deepEqual(["x", "y", "both", "open"].map(p => engine.judge(open, p, photos)), ["bold", "wrong", "wrong", "right"]);
  assert.equal(engine.judge({ kind: "open", ask: "a", photos: ["o", "y"] }, "o", photos), "wrong");
});

test("other pairs come between the first attempt and the transfer check", () => {
  for (const n of [2, 3, 5, 13]) {
    const ids = Array.from({ length: n }, (_, i) => "s" + i), order = engine.interleave(ids);
    assert.equal(order.length, 2 * n);
    for (const id of ids) {
      const at = t => order.findIndex(o => o[0] === id && o[1] === t);
      assert.ok(at(1) - at(0) >= 2, `${n} ${id}`);
    }
  }
  assert.deepEqual(engine.interleave(["a"]), [["a", 0], ["a", 1]]);
});

test("overdue pairs come first, then new ones, then the ones due soonest", () => {
  const stations = ["late", "weak", "new", "soon", "far"].map(id => ({ id }));
  const progress = { late: { box: 3, due: 5 }, weak: { box: 0, due: 9 }, soon: { box: 1, due: 20 }, far: { box: 4, due: 90 } };
  assert.deepEqual(engine.choose(stations, progress, 10, 5), ["weak", "late", "new", "soon", "far"]);
});

test("only sure and right answers lengthen the interval, and a wrong last answer brings the pair back the next day", () => {
  const item = (outcome, sure) => ({ outcome, sure }), day = 86400000, days = e => e.due / day;
  assert.equal(days(engine.update(undefined, [item("right", true), item("right", true)], 0)), 3);
  assert.equal(days(engine.update({ box: 1 }, [item("right", true), item("right", true)], 0)), 7);
  assert.equal(days(engine.update({ box: 4 }, [item("right", true), item("right", true)], 0)), 60);
  assert.equal(days(engine.update({ box: 3 }, [item("right", true), item("right", false)], 0)), 3);
  assert.equal(days(engine.update({ box: 3 }, [item("right", true), item("wrong", true)], 0)), 1);
  assert.equal(days(engine.update({ box: 3 }, [item("right", true), item("bold", false)], 0)), 1);
});

test("the review starts with sure and wrong answers and holds no points", () => {
  const item = (s, outcome, sure) => ({ s, outcome, sure });
  const rows = engine.summary({ items: [item("fine", "right", true), item("unsure", "right", false), item("slip", "wrong", true), item("miss", "wrong", false), item("slip", "right", true)] });
  assert.deepEqual(rows.map(r => r.id), ["slip", "miss", "unsure", "fine"]);
  assert.equal(rows[0].slip, true);
  assert.doesNotMatch(read("vergleich-app.js"), /\b(score|points|streak|badge|Punkte|puan|rozet)\b/i);
});

test("damaged or outdated stored data is dropped without an error", () => {
  const s = data.stations, run = engine.mixed(s, {}, 0, 5, () => 0.4);
  const good = { version: 1, progress: { ring: { box: 2, due: 7, last: "right" } }, run };
  assert.deepEqual(engine.clean(JSON.parse(JSON.stringify(good)), s), good);
  for (const raw of [null, 3, {}, { version: 2, run }, { version: 1, run: { at: 99, items: run.items } }, { version: 1, run: { at: 0, items: [{ s: "gone", t: 0 }] } },
    { version: 1, progress: { ring: { box: 9, due: 1, last: "right" }, gone: { box: 1, due: 1, last: "right" }, leg: null } }]) {
    assert.deepEqual(engine.clean(raw, s), { version: 1, progress: {}, run: null }, JSON.stringify(raw)?.slice(0, 60));
  }
});

test("photographs keep their colours and are never cut by the layout", () => {
  assert.doesNotMatch(read("vergleich.css"), /filter\s*:|object-fit:\s*cover|mix-blend/);
});

const chrome = ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"].find(name => spawnSync("which", [name]).status === 0);
test("browser: no leak before the answer, reload keeps the round, library cases count as seen", { skip: !chrome && !process.env.CI ? "no Chrome" : false }, async t => {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    fs.readFile(file, (error, body) => { res.writeHead(error ? 404 : 200, { "content-type": types[path.extname(file)] || "application/octet-stream" }); res.end(error ? "" : body); });
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const session = await launchChrome(chrome);
  t.after(() => session.dispose());
  const page = (await (await fetch(session.endpoint + "/json")).json()).find(p => p.type === "page");
  const socket = new WebSocket(page.webSocketDebuggerUrl), pending = new Map(), errors = [];
  let id = 0, loaded = () => {};
  socket.addEventListener("message", event => {
    const message = JSON.parse(event.data);
    pending.get(message.id)?.(message.result);
    if (message.method === "Page.loadEventFired") loaded();
    if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.exception?.description);
  });
  await new Promise(resolve => socket.addEventListener("open", resolve));
  t.after(() => socket.close());
  const send = (method, params = {}) => new Promise(resolve => { pending.set(++id, resolve); socket.send(JSON.stringify({ id, method, params })); });
  const js = async expression => {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    assert.equal(result.exceptionDetails, undefined, JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  const go = async query => {
    const done = new Promise(resolve => { loaded = resolve; });
    await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/vergleich.html${query}` });
    await done;
  };
  const size = width => send("Emulation.setDeviceMetricsOverride", { width, height: 844, deviceScaleFactor: 1, mobile: width < 600 });
  const click = selector => js(`(() => { const n = document.querySelector(${JSON.stringify(selector)}); if (!n || n.hidden || n.closest("[hidden]")) return false; n.click(); return true; })()`);
  const wide = () => js("document.documentElement.scrollWidth - document.documentElement.clientWidth");
  await send("Page.enable");
  await send("Runtime.enable");

  await size(390);
  for (const [lang, title] of [["de", "Trennschärfe"], ["tr", "İnce Ayrım"], ["en", "Fine Distinctions"]]) {
    await go("?lang=" + lang);
    assert.equal(await js("document.querySelector('h1').textContent"), title);
    assert.equal(await js("document.querySelectorAll('.vg-list li').length"), 13);
  }

  // Before the answer: neither the notes nor an article link.
  await go("?lang=en");
  const index = data.stations.findIndex(s => s.id === "blister"), station = data.stations[index];
  assert.ok(await click(`.vg-list li:nth-child(${index + 1}) button`));
  const before = await js("document.querySelector('main').outerHTML");
  for (const p of Object.values(data.photos)) assert.ok(!before.includes(p.note[2]), p.note[2]);
  assert.doesNotMatch(before, /doi\.org/i);
  assert.ok(before.includes(station[station.trials[0].ask][2]));
  assert.equal(await js("document.querySelector('.vg-steps').hidden"), true);
  assert.ok(await click(".vg-frame"));
  const dialog = await js("document.querySelector('.dv-dialog').outerHTML");
  assert.doesNotMatch(dialog, /doi\.org|pemphig/i);
  await js("document.querySelector('.dv-dialog').close()");
  assert.equal(await click(".vg-commit button"), false, "a commitment needs a feature first");

  // The choice survives a reload.
  assert.ok(await click(".vg-others button:last-child"));
  assert.ok(await click(".vg-steps .vg-choice"));
  await go("?lang=en");
  assert.match(await js("document.querySelector('.vg-intro .primary').textContent"), /1\/3/);
  assert.ok(await click(".vg-intro .primary"));
  assert.equal(await js("document.querySelector('.vg-others button:last-child').getAttribute('aria-pressed')"), "true");
  assert.ok(await click(".vg-commit .primary"));
  await js("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))");
  assert.equal(await js("document.activeElement.id"), "vg-result");
  assert.match(await js("document.querySelector('.vg-result').textContent"), /^The images favour one response, without establishing the diagnosis\. Pemphigus vulgaris: photo [AB]\./);
  assert.equal(await js("document.querySelectorAll('figcaption strong').length"), 2);
  assert.equal(await js("document.querySelectorAll('.vg-photo a[href^=\"https://doi.org/\"]').length"), 2);
  assert.ok((await js("DOCUTIS_HISTORY.read().seen")).includes("case-e20261225-08"), "a library case shown with its diagnosis is no longer blind");

  // Finish the pair with the right answers and look at the review.
  for (let n = 1; n < 3; n++) {
    assert.ok(await click(".vg-next button"));
    const trial = station.trials[n];
    const flip = await js(`JSON.parse(localStorage.getItem("docutis-vergleich-v1")).run.items[${n}].flip`);
    assert.ok(await click(trial.kind === "open" ? ".vg-others button:last-child" : `.vg-photo:nth-child(${flip ? 2 : 1}) .vg-choice`));
    assert.ok(await click(".vg-steps .vg-choice"));
    assert.ok(await click(".vg-commit .primary"));
    assert.match(await js("document.querySelector('.vg-result').textContent"), /^Correct\./);
  }
  assert.ok(await click(".vg-next button"));
  assert.match(await js("document.querySelector('.vg-results').textContent"), /Too careful.*Right and sure.*Right and sure/);
  const stored = JSON.parse(await js('localStorage.getItem("docutis-vergleich-v1")'));
  assert.equal(stored.run, null);
  assert.equal(stored.progress.blister.last, "right");

  // v34: the crop is insufficient. Show the exposure history only after the answer.
  await go("?lang=tr");
  const handsIndex = data.stations.findIndex(s => s.id === "hands");
  assert.ok(await click(`.vg-list li:nth-child(${handsIndex + 1}) button`));
  for (let n = 0; n < 2; n++) {
    assert.ok(!(await js("document.querySelector('main').textContent")).includes("kolofonyum"));
    assert.ok(await click(".vg-others button:last-child"));
    assert.ok(await click(".vg-steps .vg-choice"));
    assert.ok(await click(".vg-commit .primary"));
    if (!n) assert.ok(await click(".vg-next button"));
  }
  const feedback = await js("document.querySelector('.vg-result').textContent");
  assert.match(feedback, /^Doğru\. Fotoğraflar karar için yetmiyor\./);
  assert.match(feedback, /kolofonyum/);
  assert.ok(await wide() <= 0, "hands feedback on phone");

  // No sideways scrolling, also with long German words.
  for (const width of [320, 768, 1920]) {
    await size(width);
    await go("?lang=de");
    assert.ok(await wide() <= 0, `home ${width}`);
    for (let n = 1; n <= data.stations.length; n++) {
      assert.ok(await click(`.vg-list li:nth-child(${n}) button:last-child`));
      assert.ok(await wide() <= 0, `${data.stations[n - 1].id} ${width}`);
      assert.ok(await click(".vg-bar button"));
    }
    assert.ok(await click(".vg-list li button"));
    assert.ok(await wide() <= 0, `round ${width}`);
  }
  await size(320);
  for (const lang of ["de", "tr", "en"]) {
    await go("?lang=" + lang);
    assert.ok(await click(".vg-short button"));
    assert.equal(await js("document.querySelectorAll('.vg-quick img').length"), 2);
    assert.equal(await js("document.querySelectorAll('main .vg-study,main .dv-credit').length"), 0);
    await js("Promise.all([...document.querySelectorAll('.vg-quick img')].map(img => img.decode()))");
    assert.ok(await click(".vg-quick .vg-choice"));
    assert.equal(await js("document.querySelectorAll('.vg-study').length"), 2);
    assert.ok(await click(".vg-study"));
    assert.ok(await js("document.querySelector('.vg-card').open"));
    assert.ok(await click(".vg-all"));
    assert.ok(await js("document.querySelectorAll('.vg-strip img').length >= 4"));
    assert.ok(await click(".vg-times button"));
    assert.ok(await js("!!document.querySelector('.vg-match')"));
    assert.ok(await wide() <= 0);
  }
  assert.deepEqual(errors, []);
});

test("no oral-family-consent image, and the new zoster comparison uses two documented cases", () => {
  assert.ok(!byId.has("v42"));
  const t = data.stations.find(s => s.id === "vesicle").trials[1];
  assert.deepEqual(t.photos, ["c06", "c10"]);
  assert.equal(t.kind, "twins");
  assert.notEqual(byId.get("c06").caseId, byId.get("c10").caseId);
});

test("a correct guess with a non-discriminating cue gets another review tomorrow", () => {
  const s = data.stations[0];
  const run = {items:[{s:s.id, cue:s.cues.findIndex(c => c.role === "shared"), outcome:"right", sure:true}]};
  const r = engine.finish(run, {[s.id]:{box:3}}, 0, data.stations);
  assert.equal(r[s.id].due, 86400000);
  assert.equal(r[s.id].box, 0);
});

test("v34 cannot establish hand eczema from its crop, even when the source reports eczema", () => {
  const trial = data.stations.find(s => s.id === "hands").trials.find(t => t.photos.includes("v34"));
  assert.equal(trial.kind, "open");
  assert.equal(engine.judge(trial, "open", data.photos), "right");
  assert.equal(engine.judge(trial, "v34", data.photos), "bold");
  assert.equal(data.photos.v34.basis, "patch");
  assert.match(trial.note[1], /eklemler/);
});

test("quick pairs use distinct photographs and labels, without recycling a detailed trial", () => {
  const keys = new Set(trials.map(t => [...t.photos].sort().join()));
  const labels = new Map(), used = new Set();
  for (const t of trials) for (const id of t.photos) {
    const dx = data.photos[id].dx;
    labels.set(id, t.station[dx] || data.other[dx]);
  }
  const pool = Object.values(data.quickGroups).flatMap(group => group.split(" "));
  assert.equal(pool.length, 132);
  for (const key of pool) {
    const ids = key.split("-");
    assert.equal(ids.length, 2);
    const canonical = [...ids].sort().join();
    assert.ok(!keys.has(canonical), key);
    keys.add(canonical);
    const names = ids.map(id => {
      used.add(id);
      assert.ok(byId.has(id));
      return labels.get(id) || data.photos[id].label;
    });
    for (let n = 0; n < 3; n++) {
      assert.ok(names.every(name => name[n].trim()));
      assert.notEqual(names[0][n], names[1][n], key);
    }
  }
  assert.equal(used.size, media.length);
  const seen = new Set();
  while (seen.size < pool.length) {
    const deck = engine.quickDeck(pool, seen, () => .42);
    assert.ok(deck.length && deck.length <= 10);
    assert.equal(new Set(deck.flatMap(k => k.split("-"))).size, deck.length * 2);
    for (const key of deck) { assert.ok(!seen.has(key)); seen.add(key); }
  }
});

test("additional quick photos match the consent, pixels and evidence of the original clinical case", () => {
  const cases = new Map(loadCaseData().cases.map(c => [c.id, c]));
  const extra = media.filter(m => m.caseId && data.photos[m.id].label);
  assert.equal(extra.length, 23);
  for (const m of extra) {
    const r = registry.get(m.src);
    const i = cases.get(m.caseId).images.find(i => i.src === m.src);
    assert.equal(i.patientIdentifiable, false);
    assert.ok(i.consentBasis && r.consentEvidence);
    assert.equal(r.consentStatus, "image-publication-consent");
    assert.ok(r.permittedUses.includes("free-academy"));
    assert.equal(i.sourceUrl, m.sourceUrl);
    assert.equal(i.dimensions.width, m.width);
    assert.equal(i.dimensions.height, m.height);
    assert.equal(require("node:crypto").createHash("sha256").update(fs.readFileSync(path.join(root, m.src))).digest("hex"), r.SHA256);
    assert.notEqual(data.photos[m.id].basis, "doc");
  }
});

test("the three approved figure selections are separate patients with intact credits and hashes", () => {
  const sources = new Set();
  for (const id of ["v52", "v53", "v54"]) {
    const m = byId.get(id), r = registry.get(m.src);
    sources.add(r.sourceUrl);
    assert.deepEqual(r.permittedUses, ["free-academy"]);
    assert.equal(r.privacyReviewStatus, "approved");
    assert.equal(require("node:crypto").createHash("sha256").update(fs.readFileSync(path.join(root, m.src))).digest("hex"), r.SHA256);
  }
  assert.equal(sources.size, 3);
  assert.equal(data.photos.v54.basis, "clin");
});
