/* Checks that run inside any browser without tools: open tests/browser.html on a server and press the button (?auto=1 starts by itself, ?only=<text> selects).
   For phones and for browsers that cannot be automated here. The module runs in a frame of the wanted width. Mouse, keyboard and touch input are not simulated. */
(function () {
  "use strict";
  const f = document.getElementById("f"), out = document.getElementById("out"), sum = document.getElementById("sum"), only = new URLSearchParams(location.search).get("only"), jobs = [], results = [];
  const CASES = window.DDX_CASES, REVIEW = "docutis-ddx-trainer-review-v1", MARK = "ddx-check-foreign";
  const sleep = ms => new Promise(done => setTimeout(done, ms)), must = (ok, what) => { if (!ok) throw new Error(what); };
  const until = async (test, what, tries = 700) => { for (let i = 0; i < tries; i += 1) { if (test()) return; await sleep(20); } throw new Error(`timeout: ${what}`); };
  const $ = s => f.contentDocument.querySelector(s), $$ = s => [...f.contentDocument.querySelectorAll(s)], W = () => f.contentWindow;
  const open = async (query, width = 1100, page = "index.html") => { f.style.width = `${width}px`; await new Promise(done => { f.onload = done; f.src = `../${page}${query}`; }); W().problems = []; W().addEventListener("error", event => W().problems.push(event.message)); };
  const ready = () => until(() => { const s = $$("main .ddx-stage"); return s.length === 2 && s.every(x => x.dataset.ready === "true"); }, "images");
  const begin = (mode, group = "") => { $(`[name=ddx-mode][value=${mode}]`).click(); const g = $("#ddx-group"); g.value = group; g.dispatchEvent(new (W().Event)("change", { bubbles: true })); if ($("#ddx-start").disabled) return false; $("#ddx-start").click(); return true; };
  const start = async (mode, group) => { const ok = begin(mode, group); if (ok) await ready(); return ok; };
  const pick = (value, conf = "medium") => { $(`[name=ddx-answer][value="${value}"]`).click(); $(`[name=ddx-confidence][value=${conf}]`).click(); };
  const send = () => $(".ddx-form [type=submit]").click();
  const answer = async (value, conf) => { pick(value, conf); send(); await until(() => $(".ddx-verdict"), "verdict"); };
  const isLast = () => { const p = $(".ddx-progress progress"); return p.value === p.max; };
  const next = async () => { const last = isLast(); $("#ddx-next").click(); if (last) await until(() => $(".ddx-summary"), "summary"); else await ready(); return !last; };
  const steps = async () => { for (;;) { const step = $(".ddx-form").dataset.step; $("[name=ddx-answer]").click(); if (step === "e5") $("[name=ddx-confidence]").click(); send(); if (step === "e6") break; await until(() => $(".ddx-form").dataset.step !== step, "next step"); } await until(() => $(".ddx-verdict"), "verdict E"); };
  const fits = () => { const d = f.contentDocument.documentElement; return d.scrollWidth <= d.clientWidth; };
  const clean = () => must(!W().problems.length, W().problems.join());
  const events = kind => W().DDX_SESSION_LOG.events.filter(e => e.kind === kind);
  /* Replaces the image loader of the frame. */
  const images = change => { const Real = W().Image, src = Object.getOwnPropertyDescriptor(W().HTMLImageElement.prototype, "src"); W().Image = function () { const image = new Real(); Object.defineProperty(image, "src", { set: value => change(value, to => src.set.call(image, to)), get: () => src.get.call(image) }); return image; }; };
  const add = (name, fn) => jobs.push([name, fn]);

  for (const lang of ["tr", "de", "en"]) add(`five modes from question to answer, no disclosure before, no script error (${lang})`, async () => {
    const q = `?seed=7&lang=${lang}`;
    for (const mode of ["A", "B", "C", "D"]) { await open(q); await start(mode); must(!/assets\/media|case-[a-z0-9]+-|ddx-0\d\d|<img|https?:/i.test($("#ddx-main").innerHTML), `leak ${mode}`); await answer(mode === "B" ? "0" : "U"); must($$("[data-recorded]").length === 2 && $$(".ddx-source").length === 2, `feedback ${mode}`); clean(); }
    await open(q); await start("E"); await steps(); must($$(".ddx-steps li[data-step]").length >= 5, "step review"); clean();
  });
  add("all 48 comparisons in guided comparison: pixels belong to the named cases, pictures are released", async () => {
    await open("?seed=4", 390); await start("C"); const seen = new Set(), heap = []; let peak = 0, compared = 0, plain = 0;
    for (let done = 0; done < 48;) {
      await answer("U"); await ready(); plain += $(".ddx-verdict").textContent.includes(W().DDX_I18N.en.ui.unscoredNote); seen.add($(".ddx-evidence").textContent.match(/ddx-0\d\d/)[0]);
      if (done % 8 === 0) for (const side of ["A", "B"]) { const id = $$(".ddx-source")[side === "A" ? 0 : 1].dataset.case, canvas = $(`main .ddx-viewer[data-side=${side}] canvas`), img = new Image(); img.src = `../../../${CASES[id].image.src}`; await img.decode(); const copy = document.createElement("canvas"); copy.width = canvas.width; copy.height = canvas.height; copy.getContext("2d").drawImage(img, 0, 0, copy.width, copy.height); let same = null; try { same = copy.toDataURL() === canvas.toDataURL(); } catch { /* a host that redirects images to another domain does not let pages read pixels */ } must(same !== false, `pixels ${id}`); if (same) compared += 1; }
      peak = Math.max(peak, $$("canvas").reduce((n, c) => n + c.width * c.height * 4 / 1e6, 0)); done += 1; if (performance.memory && done % 12 === 1) heap.push((performance.memory.usedJSHeapSize / 1e6).toFixed(1));
      if (!await next() && done < 48) { $("#ddx-held").click(); await ready(); }
    }
    must(seen.size === 48, `${seen.size} different pairs`); must(plain === W().DDX_COMPARISONS.filter(p => !p.scored).length, `${plain} pairs carry the note`); must(peak < 40, `${peak} MB of pixels`); clean(); return `${plain} marked as not graded, ${compared ? `${compared} images compared` : "this host does not allow comparing pixels"}, canvases ${peak.toFixed(1)} MB at most${heap.length ? `, JS heap ${heap.join(" > ")} MB` : ""}`;
  });
  add("modes A, B and D offer exactly the graded pairs that fit; held pairs never appear there", async () => {
    const counts = [];
    for (const mode of ["A", "B", "D"]) {
      await open("?seed=4&lang=en"); const wanted = W().DDX_ENGINE.pool(W().DDX_COMPARISONS, { mode }).map(p => p.id).sort(), seen = []; await start(mode); let first = 0;
      while (seen.length < wanted.length) { await answer(mode === "B" ? "0" : "U"); seen.push($(".ddx-evidence").textContent.match(/ddx-0\d\d/)[0]); if (!await next()) { first ||= seen.length; if (seen.length < wanted.length) { $("#ddx-held").click(); await ready(); } } }
      must(seen.sort().join() === wanted.join(), `${mode}: ${seen}`); must(wanted.every(id => W().DDX_COMPARISONS.find(p => p.id === id).scored), `${mode} offers an ungraded pair`); counts.push(`${mode} ${wanted.length} (first session ${first})`);
    }
    return counts.join(", ");
  });
  add("ddx-005 is offered in guided comparison only, says that it is not graded and sends no attempt", async () => {
    for (const mode of ["A", "D"]) { await open("?seed=7&lang=tr"); if (!await start(mode, "mel-sk")) continue; do { await answer("U"); must(!$(".ddx-evidence").textContent.includes("ddx-005"), `graded in ${mode}`); } while (await next()); must(!$("#ddx-held"), "held back pairs not checked"); }
    await open("?seed=7&lang=tr"); await start("C", "mel-sk"); let seen = false;
    for (let round = 0; round < 3 && !seen; round += 1) { do { const before = events("attempt").length; await answer("A"); if ($(".ddx-evidence").textContent.includes("ddx-005")) { seen = true; must($(".ddx-verdict").textContent.includes("Puanlanmaz"), "note"); must(events("attempt").length === before, "attempt sent"); } } while (await next()); if (!seen) { $("#ddx-held").click(); await ready(); } }
    must(seen, "never shown");
  });
  for (const theme of ["light", "dark"]) add(`layout fits 320, 375, 430, 768, 1024 and 1280 px in three languages (${theme})`, async () => {
    for (const [i, width] of [320, 375, 430, 768, 1024, 1280].entries()) { const lang = i < 3 ? "de" : ["tr", "en", "de"][i % 3]; for (const l of i ? [lang] : ["tr", "en", "de"]) { await open(`?seed=7&lang=${l}&theme=${theme}`, width); must(fits(), `start ${width} ${l}`); await start("B"); must(fits(), `question ${width} ${l}`); await answer("0"); must(fits(), `answer ${width} ${l}`); } }
  });
  add("zoom, shared zoom, enlarged view and focus return", async () => {
    await open("?seed=7"); await start("A"); const level = side => $(`main .ddx-viewer[data-side=${side}] .ddx-level`).textContent;
    $("main .ddx-viewer[data-side=A] [data-tool=in]").click(); must(level("A") === "140%" && level("B") === "100%", "separate zoom"); $("main [data-sync]").click(); must(level("B") === "140%", "shared zoom");
    $("main .ddx-viewer[data-side=A] [data-tool=enlarge]").focus(); $("main .ddx-viewer[data-side=A] [data-tool=enlarge]").click(); await until(() => $("dialog[open] .ddx-stage[data-ready=true]"), "dialog"); must(fits(), "dialog width"); $("dialog [autofocus]").click(); await until(() => !$("dialog"), "closed"); must(f.contentDocument.activeElement.dataset.tool === "enlarge", "focus");
  });
  add("slow connection: no answer before both images are there, then everything continues", async () => {
    await open("?lang=en"); const waiting = []; images((value, go) => waiting.push(() => go(value))); begin("A"); pick("A"); send(); must($(".ddx-need").textContent === W().DDX_I18N.en.ui.needImages && !$(".ddx-verdict"), "answered without images");
    waiting.forEach(go => go()); await ready(); await sleep(50); send(); await until(() => $(".ddx-verdict"), "verdict"); must(events("attempt").length === 2, "attempts");
  });
  add("unstable connection: a failed image is requested again", async () => { await open("?lang=en"); let failed = 0; images((value, go) => { if (failed < 2) { failed += 1; go("data:image/png;base64,AA"); } else go(value); }); begin("A"); await ready(); must(failed === 2, String(failed)); });
  add("without images there is a message and no attempt is reported", async () => { await open("?lang=en"); images((value, go) => go("data:image/png;base64,AA")); begin("A"); await until(() => $$("main .ddx-stage[data-ready=error]").length === 2, "error state"); must($$(".ddx-stage-error").length === 2, "message"); await answer("A"); must(!events("attempt").length && !events("image").length, "reported"); });
  add("interrupted session starts clean and leaves all stored records alone", async () => {
    localStorage.setItem(MARK, "keep"); const all = () => JSON.stringify(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)])), before = all();
    try { await open("?seed=7"); await start("E"); $("[name=ddx-answer]").click(); send(); await new Promise(done => { f.onload = done; W().location.reload(); }); must($("#ddx-start") && !$(".ddx-form"), "not clean"); await start("A"); await answer("A"); must(all() === before, "storage changed"); } finally { localStorage.removeItem(MARK); }
  });
  add("review page: heading order, width, saved decision survives reload, foreign records untouched", async () => {
    const own = [REVIEW, `${REVIEW}-damaged`].map(k => [k, localStorage.getItem(k)]); own.forEach(([k]) => localStorage.removeItem(k)); localStorage.setItem(MARK, "keep");
    const order = where => { let last = 0; for (const node of $$("h1,h2,h3,h4,h5,h6")) { const n = Number(node.tagName[1]); must(n <= last + 1, `heading jump in ${where}: ${node.textContent}`); last = n; } };
    try {
      await open("?lang=tr", 390, "review.html"); must(fits(), "list width"); order("list"); must($$("[data-open]").length === 48, "48 pairs");
      for (const id of ["ddx-005", "ddx-016", "ddx-022"]) { $(`[data-open=${id}]`).click(); must(fits(), `width ${id}`); order(id); $("#r-back").click(); }
      if ($("#r-keep")) { $("#r-keep").click(); $("[data-open=ddx-001]").click(); $("#r-reviewer").value = "Test"; $("[data-verdict=changes_requested]").click(); await new Promise(done => { f.onload = done; W().location.reload(); }); must($("#r-keep").checked && JSON.parse(localStorage.getItem(REVIEW)).history.length === 1, "decision lost"); }
      must(localStorage.getItem(MARK) === "keep", "foreign record");
    } finally { localStorage.removeItem(MARK); own.forEach(([k, v]) => (v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v))); }
  });

  async function run() {
    document.getElementById("go").disabled = true; document.getElementById("agent").textContent = navigator.userAgent;
    for (const [name, fn] of jobs.filter(([name]) => !only || name.includes(only))) {
      sum.textContent = `… ${name}`; let note = "", ok = true; const from = performance.now(); try { note = await fn() || ""; } catch (error) { ok = false; note = error.message; }
      results.push(ok); const li = document.createElement("li"); li.dataset.ok = ok; li.textContent = `${ok ? "ok" : "FAIL"} · ${name}${note ? ` · ${note}` : ""} (${((performance.now() - from) / 1000).toFixed(1)} s)`; out.append(li);
    }
    sum.textContent = `Bitti: ${results.filter(Boolean).length} geçti, ${results.filter(ok => !ok).length} kaldı`;
  }
  document.getElementById("go").addEventListener("click", run); if (new URLSearchParams(location.search).get("auto")) run();
}());
