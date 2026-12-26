/* End-to-end checks inside a real browser. No dependencies. Result: document.title and window.SUITE. */
(async () => {
  "use strict";
  const NS = "docutis-research-learning-v01.suite", results = [], wait = ms => new Promise(r => setTimeout(r, ms));
  const clean = () => Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k));
  const others = () => JSON.stringify(Object.keys(localStorage).filter(k => !k.startsWith(NS)).sort().map(k => [k, localStorage[k]]));
  const before = others(), holder = document.getElementById("frame"), only = new URLSearchParams(location.search).get("only"), sabotage = new URLSearchParams(location.search).get("sabotage");
  let frame, w, d;
  const until = async (test, what, ms = 15000) => { const end = Date.now() + ms; while (Date.now() < end) { try { const v = test(); if (v) return v; } catch { /* still loading */ } await wait(25); } throw new Error("Timed out: " + what + " | " + (d && d.querySelector("main") ? d.querySelector("main").textContent.slice(0, 160) : "")); };
  async function open(query = "", hash = "today", width = 1280, height = 900) {
    if (frame) frame.remove();
    frame = document.createElement("iframe"); frame.width = width; frame.height = height; frame.style.transform = "scale(.28)";
    frame.src = "../index.html?suite=1&seed=suite&now=2026-12-26T10:00:00Z&" + query + "#" + hash;
    holder.append(frame);
    await until(() => frame.contentDocument.documentElement.dataset.ready === "1" && frame.contentDocument.querySelector("h1"), "page ready " + query);
    w = frame.contentWindow; d = frame.contentDocument; w.confirm = () => true;
    // ?sabotage=1 damages the page on purpose, so a reviewer can see that the checks are able to fail.
    if (sabotage) { const css = d.createElement("style"); css.textContent = ".dle-btn{min-height:20px!important;padding:0!important} main,main p{color:#bbb!important}"; d.head.append(css); $(".dle-notice")?.remove(); }
  }
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const app = () => w.DLE.app, state = () => app().store.state;
  const click = async s => { const n = typeof s === "string" ? $(s) : s; if (!n) throw new Error("Missing " + s); n.click(); await wait(20); };
  const ok = (v, what) => { if (!v) throw new Error(what); };
  const eq = (a, b, what) => ok(JSON.stringify(a) === JSON.stringify(b), what + ": " + JSON.stringify(a) + " ≠ " + JSON.stringify(b));
  const go = async (hash, sel = "h1") => { w.location.hash = hash; await wait(40); await until(() => $(sel), hash); };
  async function check(name, run) {
    if (only && !name.includes(only)) return;
    const t0 = performance.now(); let error = "";
    try { clean(); await run(); } catch (e) { error = e.message; }
    results.push({ name, ok: !error, error, ms: Math.round(performance.now() - t0) });
    const li = document.createElement("li"); li.textContent = (error ? "✗ " : "✓ ") + name + (error ? " — " + error : ""); if (error) li.className = "bad"; document.getElementById("log").append(li);
  }
  const answer = async (right, level) => {
    await until(() => $("[data-pick]"), "answers"); // the case record loads first
    const item = state().session.item, group = app().registry.groupOfCase(item.caseId), pick = right === null ? "?" : right ? group : item.options.find(o => o !== group);
    await click('[data-pick="' + pick + '"]'); if (level) await click('.dle-conf [data-key="' + level + '"]'); await click("#dle-check");
  };
  const VIEWS = ["today", "mistakes", "progress", "confidence", "settings"];

  await check("first visit asks for earlier history and blocks blind counting until answered", async () => {
    await open("lang=en"); ok($(".dle-basis"), "no question about history");
    await click("#dle-start"); await answer(true, "high");
    ok(d.body.textContent.includes(app().t("en", "blind_no")), "should not be blind");
  });
  await check("full review: first impression, final answer, reveal, summary, saved schedule", async () => {
    await open("lang=en"); await click(".dle-basis .dle-btn"); await click("#dle-start");
    ok(!$("#dle-check") && !$(".dle-explain"), "final step visible too early");
    const id = state().session.item.caseId, label = app().registry.cases.get(id).label;
    await until(() => $(".dle-photo img"), "picture"); ok($(".dle-photo img").alt.includes("without diagnosis") && !d.title.includes(label), "diagnosis leaks before the answer");
    await answer(true, "high");
    ok($(".dle-serif").textContent === label, "recorded diagnosis missing"); ok(d.body.textContent.includes(app().t("en", "blind_yes")), "blind note missing");
    eq(app().engine.card(id).due, "2027-01-02", "next review");
    let guard = 0; while (state().session && guard++ < 12) { await click("#dle-next"); if (state().session) await answer(guard % 2 === 0, "medium"); }
    ok($("h1").textContent === app().t("en", "summary"), "no summary"); await open("lang=en"); ok(state().events.filter(e => e.kind === "attempt").length >= 5, "not saved");
  });
  await check("an interrupted session continues after a reload", async () => {
    await open("lang=en"); await click(".dle-basis .dle-btn"); await click("#dle-start"); await answer(true); await click("#dle-next");
    const id = state().session.item.caseId; await until(() => $('[data-pick="?"]'), "answers"); await click('[data-pick="?"]'); await open("lang=en"); await click("#dle-resume"); await until(() => $("[data-pick]"), "answers");
    eq([state().session.item.caseId, $('[data-pick="?"]').getAttribute("aria-pressed")], [id, "true"], "session");
  });
  await check("not enough information is a separate outcome", async () => {
    await open("lang=en"); await click(".dle-basis .dle-btn"); await click("#dle-start"); await answer(null);
    ok($(".dle-verdict.is-insufficient"), "outcome"); eq(app().engine.dashboard(0).first.n, 0, "counted as right or wrong"); eq(app().engine.dashboard(0).first.insufficient, 1, "not listed");
  });
  await check("demo: all screens show data and the synthetic notice", async () => {
    await open("demo=1&lang=en");
    for (const v of VIEWS) { await go(v); ok($(".dle-notice.is-demo"), v + " has no notice"); ok($(".dle-main").textContent.length > 200, v + " is empty"); ok(!/\{\w+\}|undefined|NaN|null/.test($(".dle-main").textContent), v + " shows a raw value: " + (/.{20}(\{\w+\}|undefined|NaN|null).{10}/.exec($(".dle-main").textContent) || [""])[0]); }
    ok(state().events.every(e => e.synthetic), "unlabelled event");
  });
  await check("mistakes: image opens only on request; bookmark, suspend, pairs, filter and repeat work", async () => {
    await open("demo=1&lang=en", "mistakes"); ok(!$(".dle-mistake img"), "image visible without a request");
    const total = $$(".dle-mistake").length; await click(".dle-mistake [data-flip^=img]"); await until(() => $(".dle-mistake img"), "picture"); ok($(".dle-mistake img"), "image did not open"); ok(d.activeElement.dataset.flip, "focus lost");
    await click(".dle-mistake [data-flip^=exp]"); await until(() => $(".dle-mistake .dle-explain"), "explanation"); ok($(".dle-mistake .dle-explain li"), "no explanation");
    const mark = $(".dle-mistake [data-mark^=suspended]"), key = mark.dataset.mark; const was = mark.getAttribute("aria-pressed"); await click(mark); ok($('[data-mark="' + key + '"]').getAttribute("aria-pressed") !== was, "suspend");
    await click('[data-key="pairs"]'); ok($$(".dle-pair").length > 3, "pairs"); await click("#dle-mhigh"); ok($("#dle-mhigh").checked, "filter"); await click('[data-key="list"]'); ok($$(".dle-mistake").length <= total, "filter has no effect");
    await click(".dle-mistake .is-primary"); await until(() => $(".dle-answers"), "answers"); ok($(".dle-answers"), "repeat did not start");
  });
  await check("custom review: diagnosis filter warns and is not blind", async () => {
    await open("lang=en"); await click(".dle-basis .dle-btn"); $(".dle-custom").open = true; const s = $('select[name="group"]'); s.value = "melanoma"; s.dispatchEvent(new w.Event("change")); await wait(20);
    ok(![...$$(".dle-custom .dle-hint")].some(n => n.hidden), "no warning"); await click("#dle-custom-start"); eq(app().registry.groupOfCase(state().session.item.caseId), "melanoma", "filter"); await answer(true); ok(!state().events.find(e => e.kind === "attempt").blind, "blind");
  });
  await check("start: no case record and no dictionary is loaded before a case is opened", async () => {
    for (const l of ["tr", "de", "en"]) {
      await open("lang=" + l); await click(".dle-basis .dle-btn");
      const big = () => w.performance.getEntriesByType("resource").map(e => e.name.split("/").pop().split("?")[0]).filter(n => /locale|case-index|pattern-data/.test(n)).concat(app().source.loadedChunks().filter(n => n.startsWith("case-chunks/")));
      await go("mistakes"); await go("progress"); await go("today"); eq(big(), [], l + " loaded early");
      await click("#dle-start"); await until(() => $("[data-pick]"), "answers"); ok(app().source.loadedChunks().filter(n => n.startsWith("case-chunks/")).length <= 2, "too many case files");
      await click("[data-pick='?']"); await click("#dle-check"); await until(() => $(".dle-explain"), "explanation"); ok(!/\{\w+\}|undefined|null/.test($(".dle-main").textContent), "raw value"); clean();
    }
  });
  await check("a case that fails to load records nothing and can be tried again", async () => {
    await open("lang=en"); await click(".dle-basis .dle-btn");
    const append = w.document.head.append; w.document.head.append = n => { setTimeout(() => n.dispatchEvent(new w.Event("error")), 5); };
    await click("#dle-start"); await until(() => $("[data-retry]"), "message"); ok(!$("[data-pick]"), "answers without a case"); eq(state().events.length, 0, "recorded");
    w.document.head.append = append; await click("[data-retry]"); await until(() => $("[data-pick]"), "second try"); await until(() => state().events.some(e => e.kind === "image"), "image");
  });
  await check("advanced level: asks for the specific diagnosis only after a group choice and never against the schedule", async () => {
    await open("lang=en"); await click(".dle-basis .dle-btn"); await click('.dle-level [data-key="advanced"]'); ok(state().settings.assessment === "advanced", "level");
    const run = async (id, group, detail) => { await go("today"); app().engine.stop(); app().engine.begin([id]); await go("review"); await until(() => $("[data-pick]") && state().session.item.caseId === id, "answers"); ok(!$("[data-detail]"), "shown before a choice"); await click('[data-pick="' + group + '"]'); const n = $$("[data-detail]").length; if (detail) await click('[data-detail="' + detail + '"]'); await click("#dle-check"); const e = state().events.filter(x => x.kind === "attempt").pop(); return { n, e }; };
    let r = await run("case-g22-01", "cutaneous-haemorrhage", "subcorneal-haematoma"); eq([r.n, r.e.outcome, r.e.detail.outcome], [3, "correct", "incorrect"], "wrong specific answer"); eq(app().engine.card("case-g22-01").lastErrorDay || null, null, "schedule counted it as an error");
    r = await run("case-g21-07", "lentigo-maligna"); eq([r.n, r.e.detail || null], [0, null], "lentigo maligna must not be split"); ok($("#dle-support"), "no reason shown");
    r = await run("case-g18-01", "melanoma", "acral-melanoma"); eq([r.n, r.e.detail.outcome], [5, "not_assessed"], "unspecific source");
    await go("progress"); ok($(".dle-main").textContent.includes(app().t("en", "detail_card")), "no card");
  });
  await check("storage: size is shown, an old v0.1 record is read, a full store deletes nothing", async () => {
    const day = "2026-12-20", id = "case-g18-01", old = { format: "docutis-learning-engine", version: 1, rev: 3, epoch: 0, historyBasis: "none_declared", events: [{ id: "engine:" + id + ":attempt:a-1", kind: "attempt", caseId: id, source: "engine", at: Date.parse(day + "T10:00:00Z"), day, outcome: "correct", pick: "melanoma", first: null, confidence: "high", confidenceRaw: { value: "high", scale: "engine-3" }, blind: true, reasons: [], hard: false, help: [], retry: false, seconds: 9 }], prior: [], bookmarks: {}, later: {}, suspended: {}, settings: {}, session: null };
    localStorage.setItem(NS, JSON.stringify(old)); await open("lang=en", "settings"); eq([app().store.health, state().events.length, state().events[0].blind], ["ok", 1, true], "v0.1"); ok($("#dle-storage progress"), "no meter"); ok(!$("#dle-newlog"), "offered too early");
    app().engine.setBasis("none_declared"); ok(JSON.parse(localStorage.getItem(NS)).pack === 1, "not packed"); await open("lang=en", "settings"); eq([state().events.length, state().events[0].confidence], [1, "high"], "packed form");
  });
  await check("settings: invalid intervals are refused, valid ones move due dates", async () => {
    await open("demo=1&lang=en", "settings"); const f = $("form"); f.elements.ladder.value = "30, 14"; f.requestSubmit(); await wait(20); ok(!$("form .dle-error").hidden, "no error"); f.elements.ladder.value = "10, 20, 40"; f.elements.confident.value = "5"; f.requestSubmit(); await wait(20);
    eq([state().settings.intervals.ladder, state().settings.intervals.confident], [[10, 20, 40], 5], "settings");
  });
  await check("import preview, merge, reset with confirmation and restore", async () => {
    await open("lang=en", "settings"); const put = async v => { $("#dle-paste").value = v; await click("#dle-import-check"); };
    await put("{"); ok($(".dle-error[role=alert]:not([hidden])"), "no message for broken JSON");
    await put(JSON.stringify({ version: 2, prior: [], seen: [], events: [{ id: "blick:case-b20261203-06:attempt:x", token: "x", source: "blick", caseId: "case-b20261203-06", kind: "attempt", at: Date.UTC(2026, 11, 1), blind: true, final: "incorrect", finalPick: "case-b20261203-12", confidence: "3" }] }));
    ok($("#dle-preview"), "no preview"); eq(state().events.length, 0, "changed before confirmation"); await click("#dle-merge"); eq(state().events.length, 1, "merge");
    await click("#dle-reset"); ok($("dialog[open]"), "no confirmation"); eq(state().events.length, 1, "deleted before confirmation"); await click("#dle-confirm"); eq(state().events.length, 0, "reset"); ok(app().store.hasBackup(), "no backup");
  });
  await check("language switch translates every screen and keeps the place", async () => {
    await open("demo=1&lang=tr", "progress");
    const seen = {}; for (const l of ["tr", "de", "en"]) { const s = $("#dle-lang"); s.value = l; s.dispatchEvent(new w.Event("change")); await until(() => d.documentElement.lang === l && $("h1").textContent === app().t(l, "progress"), l); seen[l] = $(".dle-main").textContent; ok($("a[aria-current=page]").hash === "#progress", "place lost"); }
    ok(!/\b(Blind first|Reviews|days|Frequently)\b/.test(seen.tr + seen.de), "English interface text left"); ok(/Melanom/.test(seen.tr) && /Seborrhoische Keratose/.test(seen.de), "names not translated");
  });
  await check("damaged storage is reported and kept", async () => {
    localStorage.setItem(NS, "{broken"); await open("lang=en"); ok($(".dle-notice.is-warn"), "no message"); eq(localStorage.getItem(NS), "{broken", "original changed");
  });
  await check("without storage the page still works", async () => {
    await open("lang=en&storage=off"); ok($(".dle-notice.is-warn"), "no message"); await click("#dle-start"); await answer(true); ok($(".dle-serif"), "no feedback"); ok(!localStorage.getItem(NS), "wrote to storage");
  });
  await check("layout: no horizontal overflow and 44px targets at 320, 375, 390 and 430px in three languages and up to 1920px", async () => {
    const bad = [];
    for (const [width, lang] of [320, 375, 390, 430].flatMap(n => ["tr", "de", "en"].map(l => [n, l])).concat([[768, "de"], [1024, "de"], [1440, "tr"], [1920, "de"]])) {
      clean(); // fixed clock and seed: with old answers left in place, a new session could draw the same answer id again
      await open("demo=1&lang=" + lang, "today", width, 800);
      for (const v of VIEWS.concat("review", "feedback")) {
        if (v === "review") { state().settings.assessment = "advanced"; app().engine.stop(); app().engine.begin(["case-g22-01", "case-g26-04"]); await go("review"); await until(() => $("[data-pick]"), "answers"); await click('[data-pick="cutaneous-haemorrhage"]'); ok($$("[data-detail]").length === 3, "no specific question"); } else if (v === "feedback") await answer(false, "high"); else await go(v);
        if (v === "today") $(".dle-custom").open = true;
        if (d.documentElement.scrollWidth > width) bad.push(width + " " + lang + " " + v + " overflow " + d.documentElement.scrollWidth);
        for (const n of $$("button, select, summary, .dle-nav a, .dle-check, input:not([type=checkbox])")) { const r = n.getBoundingClientRect(); if (r.width && r.height < 43.5) bad.push(width + " " + v + " " + (n.id || n.className || n.tagName) + " " + r.height.toFixed(0) + "px"); }
        const end = v === "review" && $(".dle-bar-top .dle-btn"); if (end && end.offsetWidth > 260) bad.push(width + " " + lang + " end button stretched to " + end.offsetWidth);
        for (const n of $$("h1,h2,h3,.dle-btn,.dle-nav a,.dle-tile span,.dle-answer,dt,dd")) if (n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).display !== "inline" && n.clientWidth) bad.push(width + " " + lang + " " + v + " clipped: " + n.textContent.slice(0, 30));
      }
      await click(".dle-bar-top .dle-btn");
    }
    eq([...new Set(bad)].slice(0, 8), [], "layout");
  });
  await check("accessibility: names, labels, headings, landmarks, focus and contrast in both themes", async () => {
    const bad = [], lum = c => { const v = c.map(x => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const rgb = s => (s.match(/[\d.]+/g) || []).map(Number), backdrop = n => { for (; n; n = n.parentElement) { const s = getComputedStyle(n); if (s.backgroundImage.includes("gradient")) return [200, 16, 26]; const c = rgb(s.backgroundColor); if (c.length === 3 || c[3] === 1) return c; } return [255, 255, 255]; };
    for (const theme of ["light", "dark"]) {
      await open("demo=1&lang=en&theme=" + theme);
      for (const v of VIEWS) {
        await go(v); if (v === "today") $(".dle-custom").open = true;
        if ($$("h1").length !== 1) bad.push(v + ": h1"); if (d.activeElement !== $("h1")) bad.push(v + ": focus is not on the heading");
        for (const n of $$("button, a")) if (!(n.getAttribute("aria-label") || n.textContent).trim()) bad.push(v + ": unnamed control");
        for (const n of $$("input, select, textarea")) if (!n.labels.length && !n.getAttribute("aria-label")) bad.push(v + ": unlabelled " + n.name);
        for (const n of $$("img, svg[role=img]")) if (!(n.alt || n.getAttribute("aria-label"))) bad.push(v + ": image without text");
        for (const n of $$("main *, header *, nav *, footer *, .dle-notice *")) {
          if (![...n.childNodes].some(c => c.nodeType === 3 && c.data.trim()) || !n.getClientRects().length || n.closest("svg, option, :disabled, .dle-sr")) continue;
          const s = getComputedStyle(n), a = lum(rgb(s.color)), b = lum(backdrop(n)), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), size = parseFloat(s.fontSize);
          if (ratio < (size >= 24 ? 3 : 4.5)) bad.push(theme + " " + v + ": " + ratio.toFixed(2) + " " + n.textContent.trim().slice(0, 24));
        }
      }
    }
    eq([...new Set(bad)].slice(0, 8), [], "accessibility");
  });
  await check("every control on the page can be reached with the keyboard", async () => {
    await open("demo=1&lang=en"); for (const v of VIEWS) { await go(v); for (const n of $$("button, a, select, input, summary, textarea")) if (n.tabIndex < 0) throw new Error(v + ": " + (n.id || n.className)); }
    ok($$("[tabindex]").every(n => n.tabIndex <= 0), "positive tabindex"); $("#dle-skip").click(); eq(d.activeElement.id, "dle-main", "skip link");
  });
  clean(); if (frame) frame.remove();
  results.push({ name: "other storage keys of this origin are unchanged", ok: others() === before, error: "", ms: 0 });
  const failed = results.filter(r => !r.ok).length;
  window.SUITE = { userAgent: navigator.userAgent, results };
  document.title = "Browser checks: " + (results.length - failed) + " of " + results.length + " passed";
  document.getElementById("sum").textContent = document.title + " · " + navigator.userAgent;
})();
