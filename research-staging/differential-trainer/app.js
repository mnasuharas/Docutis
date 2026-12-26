/* Interface of the trainer. All state lives in memory; nothing is stored, sent or registered. */
(function () {
  "use strict";
  const E = window.DDX_ENGINE, CASES = window.DDX_CASES, REFS = window.DDX_REFERENCES, MARKS = window.DDX_PRINTED_MARKS, LES = window.DDX_LESIONS;
  const PAIRS = window.DDX_COMPARISONS, pairById = new Map(PAIRS.map(pair => [pair.id, pair]));
  const ASSET_ROOT = "../../";
  const params = new URLSearchParams(window.location.search);
  const rng = params.has("seed") ? E.seeded(Number(params.get("seed")) || 1) : () => window.crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
  const familyOf = id => LES.familyOf(CASES[id]), lesionOf = LES.lesionOf, INFO = { pairs: PAIRS, familyOf, lesionOf };
  const lesionsOf = pair => [lesionOf(pair.target), lesionOf(pair.other)];
  const $ = id => document.getElementById(id);
  const main = $("ddx-main");

  const state = {
    lang: Object.keys(window.DDX_I18N).includes(params.get("lang")) ? params.get("lang") : "en",
    screen: "start", filter: { mode: "A", level: "", group: "" }, items: [], held: [], index: 0, results: [], work: null, sync: false,
    theme: ["light", "dark"].includes(params.get("theme")) ? params.get("theme") : "auto",
    revealed: new Set() /* lesions whose diagnosis was shown in this tab */
  };
  /* Learning events stay in memory. The adapter is the only place that knows the schema of the learning engine. */
  const log = window.DDX_ADAPTER.create({ token: Math.floor(rng() * 1e9).toString(36), familyOf: id => LES.groupOf(CASES[id]) });
  window.DDX_SESSION_LOG = { records: log.records, events: log.events };
  const L = () => window.DDX_I18N[state.lang];
  const t = (key, vars = {}) => L().ui[key].replace(/\{(\w+)\}/g, (all, name) => (name in vars ? vars[name] : all));
  const dx = id => L().dx[id];

  function h(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === false || value === null || value === undefined) continue;
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    }
    node.append(...children.flat(Infinity).filter(child => child !== null && child !== undefined && child !== false));
    return node;
  }
  const list = (items, cls) => h("ul", { class: cls }, items.map(text => h("li", {}, text)));
  const button = (label, onclick, cls = "ddx-btn", attrs = {}) => h("button", { type: "button", class: cls, onclick, ...attrs }, label);

  /* ---------- Viewer ----------
     Pictures are drawn onto a canvas: production filenames can name the diagnosis, so no file path ever reaches the page. */
  const MAX = 6, pictures = new Map();
  class Viewer {
    constructor(side, view, opts) {
      this.side = side; this.view = view; this.caseId = state.work.item.sides[side];
      const record = CASES[this.caseId], name = t("case" + side), modality = t(record.modality);
      this.canvas = h("canvas", { role: "img", width: record.image.width, height: record.image.height });
      this.stage = h("div", { class: "ddx-stage", tabindex: "0", role: "group", "aria-label": `${name}, ${modality}`, "aria-describedby": opts.helpId }, this.canvas);
      const tool = (glyph, key, fn, name2) => button(glyph, fn, "ddx-tool", { "aria-label": `${t(key)}, ${name}`, title: t(key), "data-tool": name2 });
      this.outBtn = tool("−", "zoomOut", () => this.zoom(1 / 1.4), "out");
      this.inBtn = tool("+", "zoomIn", () => this.zoom(1.4), "in");
      this.level = h("span", { class: "ddx-level", "aria-live": "polite" });
      this.resetBtn = tool("↺", "reset", () => this.reset(), "reset");
      const enlarge = opts.dialog ? null : button(t("enlarge"), () => openDialog(side), "ddx-tool ddx-tool-wide", { "aria-label": `${t("enlarge")}, ${name}`, "data-tool": "enlarge" });
      this.root = h("figure", { class: "ddx-viewer", "data-side": side },
        h("figcaption", {}, h("strong", {}, name), h("span", { class: "ddx-modality" }, modality)),
        this.stage, h("div", { class: "ddx-tools" }, this.outBtn, this.level, this.inBtn, this.resetBtn, enlarge));
      this.label();
      this.load(ASSET_ROOT + record.image.src);
      this.bind(opts.dialog);
      this.apply();
    }
    label() {
      const vars = { case: t("case" + this.side), modality: t(CASES[this.caseId].modality), dx: dx(this.caseId) };
      this.canvas.setAttribute("aria-label", t(state.work.done ? "imageAltDone" : "imageAlt", vars));
    }
    load(source) { /* a path, or a promise of one */
      let settle; this.ready = new Promise(done => { settle = done; });
      if (typeof source === "string") this.paint(source, settle); else source.then(src => this.paint(src, settle));
    }
    paint(src, settle) {
      const draw = picture => { this.canvas.getContext("2d").drawImage(picture, 0, 0, this.canvas.width, this.canvas.height); this.stage.dataset.ready = "true"; settle(true); };
      if (pictures.has(src)) { draw(pictures.get(src)); return; } /* no blank frame when the answer replaces the form */
      const picture = new Image(); let tries = 0;
      picture.onload = () => { pictures.set(src, picture); draw(picture); };
      picture.onerror = () => { if ((tries += 1) < 3) { setTimeout(() => { picture.src = src; }, 700 * tries); return; } /* an unstable connection gets two more attempts */ settle(false); this.stage.dataset.ready = "error"; this.stage.append(h("p", { class: "ddx-stage-error", role: "alert" }, t("imageError"))); };
      picture.src = src;
    }
    apply(quiet = false) {
      const v = this.view;
      v.s = Math.min(MAX, Math.max(1, v.s));
      const limit = (v.s - 1) / 2; /* in fractions of the stage, so that inline and enlarged views agree */
      v.x = Math.min(limit, Math.max(-limit, v.x)); v.y = Math.min(limit, Math.max(-limit, v.y));
      this.canvas.style.transform = `translate(${v.x * 100}%, ${v.y * 100}%) scale(${v.s})`;
      this.stage.classList.toggle("is-zoomed", v.s > 1);
      this.level.textContent = `${Math.round(v.s * 100)}%`;
      this.outBtn.setAttribute("aria-disabled", String(v.s <= 1));
      this.inBtn.setAttribute("aria-disabled", String(v.s >= MAX));
      if (!quiet && state.sync) mirror(this);
    }
    zoom(factor, cx = 0, cy = 0) {
      const v = this.view, next = Math.min(MAX, Math.max(1, v.s * factor)), k = next / v.s;
      v.x = cx - (cx - v.x) * k; v.y = cy - (cy - v.y) * k; v.s = next;
      this.apply();
    }
    move(dx2, dy2) { this.view.x += dx2; this.view.y += dy2; this.apply(); }
    reset() { Object.assign(this.view, { s: 1, x: 0, y: 0 }); this.apply(); }
    point(event) {
      const box = this.stage.getBoundingClientRect();
      return { x: (event.clientX - box.left) / box.width - 0.5, y: (event.clientY - box.top) / box.height - 0.5 };
    }
    bind(wheel) {
      const stage = this.stage, active = new Map();
      stage.addEventListener("keydown", event => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const step = { ArrowLeft: [0.1, 0], ArrowRight: [-0.1, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[event.key];
        if (event.key === "+" || event.key === "=") this.zoom(1.4);
        else if (event.key === "-") this.zoom(1 / 1.4);
        else if (event.key === "0") this.reset();
        else if (step && this.view.s > 1) this.move(...step);
        else return;
        event.preventDefault();
      });
      if (wheel) stage.addEventListener("wheel", event => { event.preventDefault(); const p = this.point(event); this.zoom(event.deltaY < 0 ? 1.15 : 1 / 1.15, p.x, p.y); }, { passive: false });
      stage.addEventListener("pointerdown", event => { active.set(event.pointerId, this.point(event)); if (this.view.s > 1 || active.size > 1) stage.setPointerCapture(event.pointerId); });
      stage.addEventListener("pointermove", event => {
        if (!active.has(event.pointerId)) return;
        const before = active.get(event.pointerId), now = this.point(event);
        if (active.size === 2) {
          const other = [...active].find(([id]) => id !== event.pointerId)[1];
          const from = Math.hypot(before.x - other.x, before.y - other.y), to = Math.hypot(now.x - other.x, now.y - other.y);
          if (from > 0.01) this.zoom(to / from, (now.x + other.x) / 2, (now.y + other.y) / 2);
        } else if (this.view.s > 1) this.move(now.x - before.x, now.y - before.y);
        active.set(event.pointerId, now);
      });
      for (const name of ["pointerup", "pointercancel", "pointerleave"]) stage.addEventListener(name, event => { if (name !== "pointerleave" || !stage.hasPointerCapture(event.pointerId)) active.delete(event.pointerId); });
    }
  }

  /* Synchronised zoom: the other picture takes over position and scale. The pictures themselves are never changed. */
  function mirror(from) {
    const work = state.work, side = from.side === "A" ? "B" : "A";
    Object.assign(work.views[side], from.view);
    for (const viewer of [...work.viewers, ...work.dialog]) if (viewer !== from && (viewer.side === side)) viewer.apply(true);
  }
  function syncControl(cls) {
    return h("label", { class: `ddx-sync ${cls}` }, h("input", { type: "checkbox", checked: state.sync, "data-sync": true, onchange: event => {
      state.sync = event.target.checked;
      for (const box of document.querySelectorAll("[data-sync]")) box.checked = state.sync;
      const lead = (state.work.dialog[0] || state.work.viewers.find(viewer => viewer.side === state.work.active));
      if (state.sync && lead) mirror(lead);
    } }), h("span", {}, t("syncZoom")));
  }

  function openDialog(first) {
    let side = first, both = false;
    const dialog = h("dialog", { class: "ddx-dialog" }), body = h("div", { class: "ddx-dialog-body" });
    const title = h("h2", { id: "ddx-dialog-title" });
    dialog.setAttribute("aria-labelledby", "ddx-dialog-title");
    const swap = button("", () => { both = false; side = side === "A" ? "B" : "A"; show(); }, "ddx-btn ddx-btn-dark", { "data-tool": "swap" });
    const pair = button(t("showBoth"), () => { both = !both; show(); }, "ddx-btn ddx-btn-dark ddx-both", { "aria-pressed": "false", "data-tool": "both" });
    const show = () => {
      const other = side === "A" ? "B" : "A";
      title.textContent = both ? `${t("caseA")} · ${t("caseB")}` : t("case" + side);
      pair.setAttribute("aria-pressed", String(both)); dialog.classList.toggle("is-both", both);
      swap.textContent = t("switchTo", { case: t("case" + other) });
      state.work.dialog = (both ? ["A", "B"] : [side]).map(name => new Viewer(name, state.work.views[name], { dialog: true, helpId: "ddx-dialog-help" }));
      body.replaceChildren(...state.work.dialog.map(viewer => viewer.root));
    };
    dialog.append(h("div", { class: "ddx-dialog-bar" }, title, syncControl("ddx-sync-dark"), pair, swap, button(t("close"), () => dialog.close(), "ddx-btn ddx-btn-dark", { autofocus: true })), body, h("p", { id: "ddx-dialog-help" }, t("viewerHelp")));
    dialog.addEventListener("close", () => {
      dialog.remove();
      if (state.work) state.work.dialog = [];
      for (const viewer of state.work ? state.work.viewers : []) viewer.apply(true);
      const opener = main.querySelector(`.ddx-viewer[data-side="${first}"] [data-tool="enlarge"]`);
      if (opener) opener.focus();
    });
    show();
    $("ddx").append(dialog);
    dialog.showModal();
  }

  /* ---------- Start ---------- */
  const matches = () => E.pool(PAIRS, state.filter);
  function renderStart() {
    const count = h("p", { class: "ddx-count", role: "status" });
    const start = button(t("start"), () => { state.targeted = Boolean(state.filter.group); begin(matches()); }, "ddx-btn ddx-btn-main", { id: "ddx-start" });
    const update = () => { const n = matches().length; count.textContent = n ? t("available", { n }) : t("none"); start.disabled = !n; };
    const select = (id, key, all, options) => {
      const node = h("select", { id, onchange: event => { state.filter[key] = event.target.value; update(); } },
        h("option", { value: "" }, all), options.map(([value, text]) => h("option", { value }, text)));
      node.value = state.filter[key];
      return node;
    };
    const groups = [...new Set(PAIRS.map(pair => pair.group))].map(id => [id, L().groups[id]]);
    main.replaceChildren(
      h("section", { class: "ddx-hero" }, h("h1", { tabindex: "-1" }, t("title")), h("p", {}, t("tagline"))),
      h("section", { class: "ddx-setup" },
        h("fieldset", { class: "ddx-modes" }, h("legend", {}, t("mode")), E.MODES.map(mode => h("label", { class: "ddx-mode" },
          h("input", { type: "radio", name: "ddx-mode", value: mode, checked: state.filter.mode === mode, onchange: () => { state.filter.mode = mode; update(); } }),
          h("span", {}, h("strong", {}, t("mode" + mode)), h("small", {}, t(`mode${mode}d`)))))),
        h("div", { class: "ddx-filters" },
          h("label", {}, h("span", {}, t("difficulty")), select("ddx-level", "level", t("allLevels"), [1, 2, 3].map(n => [String(n), t("level" + n)]))),
          h("label", {}, h("span", {}, t("group")), select("ddx-group", "group", t("allGroups"), groups))),
        h("div", { class: "ddx-go" }, start, count)));
    update();
  }

  /* ---------- Exercise ---------- */
  function begin(pairs, review = false) {
    const plan = E.planSession(pairs, state.filter.mode, rng, INFO, state.revealed, review);
    Object.assign(state, { screen: "exercise", items: plan.items, held: plan.held, index: 0, results: [] });
    log.sessionStarted({ mode: state.filter.mode, exercises: plan.items.length, heldBack: plan.held.length });
    openItem();
  }
  /* Only the pictures of the current exercise stay in memory; a long session would otherwise strain phones. */
  const release = viewers => { for (const viewer of viewers || []) { const canvas = viewer.root.querySelector("canvas"); if (canvas) canvas.width = canvas.height = 0; } };
  function openItem() {
    release(state.work && state.work.viewers); pictures.clear();
    const item = state.items[state.index], pair = pairById.get(item.pairId), view = () => ({ s: 1, x: 0, y: 0 });
    item.review ||= lesionsOf(pair).some(id => state.revealed.has(id));
    state.work = { item, answer: null, confidence: null, done: false, grade: null, hint: false, active: "A", views: { A: view(), B: view() }, viewers: [], dialog: [], step: 0, picks: {}, opened: Date.now(), log: log.comparisonStarted(item, pair, state.targeted) };
    render(); focusHeading();
  }
  const heading = () => main.querySelector("[data-focus]") || main.querySelector("h1");
  function focusHeading(node = heading()) { if (node) { node.focus({ preventScroll: true }); node.scrollIntoView({ block: "start" }); } }

  function answerText(item, value) {
    if (item.mode === "B") return L().pairs[item.pairId].options[Number(value)][0];
    if (item.mode === "D" || item.mode === "E") return value === "U" ? t("optDU") : t("optD" + value, { dx: dx(item.ask) });
    return value === "U" ? t("optUnsure") : t("opt" + value);
  }
  function question(item) {
    const other = item.sides.A === item.ask ? item.sides.B : item.sides.A;
    if (item.mode === "E") return t("e1", { dx: dx(item.ask) });
    return t("q" + item.mode, { dx: dx(item.ask), dx1: dx(item.ask), dx2: dx(other) });
  }
  function renderExercise() {
    const work = state.work, item = work.item, pair = pairById.get(item.pairId), total = state.items.length;
    const marks = ["A", "B"].map(side => MARKS[item.sides[side]] || []).flat();
    work.viewers = ["A", "B"].map(side => new Viewer(side, work.views[side], { helpId: "ddx-help" }));
    const images = h("div", { class: "ddx-pair", "data-active": work.active }, work.viewers.map(viewer => viewer.root));
    const tabs = h("div", { class: "ddx-ab", role: "group", "aria-label": t("showCase") }, ["A", "B"].map(side => button(t("case" + side), event => {
      work.active = images.dataset.active = side;
      for (const node of tabs.children) node.setAttribute("aria-pressed", String(node === event.currentTarget));
    }, "ddx-ab-btn", { "aria-pressed": String(work.active === side), "data-side": side })));
    const step = item.mode === "E" && !work.done ? item.steps[work.step] : null;
    main.replaceChildren(
      h("div", { class: "ddx-progress" },
        h("div", { class: "ddx-progress-row" }, h("p", {}, h("strong", {}, t("mode" + item.mode)), " · ", t("progress", { i: state.index + 1, n: total }), step && ` · ${t("step", { i: work.step + 1, n: item.steps.length })}`), button(t("exit"), finish, "ddx-link")),
        h("progress", { max: total, value: state.index + (work.done ? 1 : 0), "aria-label": t("progress", { i: state.index + 1, n: total }) })),
      ...(item.review ? [h("p", { class: "ddx-review" }, t("reviewFlag"))] : []),
      h("h1", { class: "ddx-question", tabindex: "-1", "data-focus": true }, step ? stepText(step, item) : item.mode === "E" ? t("modeE") : question(item)),
      tabs, images,
      h("div", { class: "ddx-under" }, syncControl(""), h("details", { class: "ddx-help" }, h("summary", {}, t("helpToggle")), h("p", { id: "ddx-help" }, t("viewerHelp")), !work.done && h("p", {}, t("creditLater")))),
      h("div", { class: "ddx-notes" }, marks.includes("letter") && h("p", {}, t("letterNote")), marks.includes("arrows") && h("p", {}, t("arrowNote")), marks.includes("ink") && h("p", {}, t("inkNote"))),
      work.done ? renderFeedback(item, pair) : item.mode === "E" ? renderStep(item, pair, step) : renderForm(item, pair));
    const displayed = work;
    if (!work.log.shown) Promise.all(work.viewers.map(viewer => viewer.ready)).then(ok => { if (ok.every(Boolean) && state.work === displayed) log.imagesDisplayed(displayed.log); });
  }
  /* Shared findings only. They never separate the two cases. */
  function hintBox(pair) {
    const work = state.work, box = h("div", { class: "ddx-hint", role: "status" });
    const show = () => box.replaceChildren(h("strong", {}, t("hintTitle")), list(L().pairs[pair.id].shared), h("p", { class: "ddx-small" }, t("hintNote")));
    const open = button(t("hint"), () => { work.hint = true; log.hint(work.log); open.remove(); show(); }, "ddx-link", { id: "ddx-hint" });
    if (work.hint) show();
    return h("div", {}, !work.hint && open, box);
  }
  /* No answer before both pictures are there. A picture that finally failed does not block, but the adapter then reports no attempt. */
  const loading = () => state.work.viewers.some(viewer => !viewer.stage.dataset.ready);
  const radio = (name, value, text, cls, checked, onchange, type = "radio") => h("label", { class: cls }, h("input", { type, name, value, checked, onchange }), h("span", {}, text));
  function reveal(pair, answer) {
    const work = state.work, item = work.item;
    work.answer = answer; work.done = true; work.grade = E.grade(item, pair, answer);
    if (item.mode === "C") log.firstImpression(work.log, answer);
    log.finalAnswer(work.log, answer, work.confidence, work.grade, Math.min(3600, Math.max(1, Math.round((Date.now() - work.opened) / 1000))));
    log.answerRevealed(work.log);
    lesionsOf(pair).forEach(id => state.revealed.add(id));
    state.results.push({ pairId: pair.id, outcome: work.grade.outcome, hit: work.grade.hit, confidence: work.confidence, review: item.review });
    render(); focusHeading(main.querySelector(".ddx-verdict h2"));
  }

  /* ---------- Mode E: one question at a time, no feedback before the end ---------- */
  const otherOf = item => (item.sides.A === item.ask ? item.sides.B : item.sides.A);
  function stepText(step, item) {
    return t(step.id, { dx: dx(item.ask), case: step.side ? t("case" + step.side) : "", alt: dx(otherOf(item)) });
  }
  function stepOption(step, item, value) {
    const copy = L().pairs[item.pairId];
    if (step.id === "e1") return value === "U" ? t("optUnsure") : t("opt" + value);
    if (step.id === "e5") return answerText(item, value);
    if (step.id === "e3") return L().families[value];
    if (step.id === "e6") return t("n_" + value);
    if (value === "none") return t("e2none");
    const [key, index] = value.split(".");
    return key === "opt" ? copy.options[index][0] : copy[key][index];
  }
  function renderStep(item, pair, step) {
    const work = state.work, message = h("p", { class: "ddx-need", role: "alert" }), last = work.step === item.steps.length - 1, picks = work.picks;
    const chosen = value => (step.multiple ? (picks[step.id] || []).includes(value) : picks[step.id] === value);
    const pick = event => {
      message.textContent = "";
      if (!step.multiple) picks[step.id] = event.target.value;
      else picks[step.id] = step.options.filter(value => event.target.form.querySelector(`[value="${value}"]`).checked);
    };
    return h("form", { class: "ddx-form", "data-step": step.id, onsubmit: event => {
      event.preventDefault();
      if (loading()) { message.textContent = t("needImages"); return; }
      if (!step.multiple && picks[step.id] === undefined || step.id === "e5" && work.confidence === null) {
        message.textContent = t("needBoth");
        event.currentTarget.querySelector(picks[step.id] === undefined ? "[name=ddx-answer]" : "[name=ddx-confidence]").focus();
        return;
      }
      if (step.id === "e1") log.firstImpression(work.log, picks.e1);
      if (last) { reveal(pair, picks.e5); return; }
      work.step += 1; render(); focusHeading();
    } },
      h("fieldset", { class: "ddx-options", "data-count": step.options.length > 3 ? "many" : "few" }, h("legend", { class: "ddx-sr" }, stepText(step, item)),
        step.options.map(value => radio("ddx-answer", value, stepOption(step, item, value), "ddx-option", chosen(value), pick, step.multiple ? "checkbox" : "radio"))),
      step.id === "e5" && confidence(message),
      h("div", { class: "ddx-go" }, h("button", { type: "submit", class: "ddx-btn ddx-btn-main" }, t(last ? "stepReveal" : "stepNext")), message),
      work.step === 0 && hintBox(pair));
  }
  function stepReview(item, pair) {
    const picks = state.work.picks, show = (step, value) => (value === null || value === undefined || value.length === 0 ? t("eNone") : Array.isArray(value) ? value.map(x => stepOption(step, item, x)).join("; ") : stepOption(step, item, value));
    const model = step => (step.id === "e1" ? t("opt" + E.sideOf(item, item.ask)) : show(step, step.model));
    return h("section", { class: "ddx-steps" }, h("h2", {}, t("eSteps")), h("ol", {}, item.steps.map(step => h("li", { "data-step": step.id },
      h("h3", {}, stepText(step, item)), h("dl", {}, h("dt", {}, t("eYour")), h("dd", {}, show(step, picks[step.id])), h("dt", {}, step.id === "e1" ? t("recorded") : t("eModel")), h("dd", {}, model(step))),
      step.id === "e3" && h("p", { class: "ddx-small" }, t("e3note"))))),
      pair.verdict === "uncertain" && h("p", { class: "ddx-small" }, t("eShort")));
  }
  function confidence(message) {
    const work = state.work;
    return h("fieldset", { class: "ddx-confidence" }, h("legend", {}, t("confidence")), h("div", {}, ["low", "medium", "high"].map(value => radio("ddx-confidence", value, t(value), "ddx-chip", work.confidence === value, () => { work.confidence = value; message.textContent = ""; }))));
  }
  function renderForm(item, pair) {
    const work = state.work, message = h("p", { class: "ddx-need", role: "alert" });
    return h("form", { class: "ddx-form", onsubmit: event => {
      event.preventDefault();
      if (loading()) { message.textContent = t("needImages"); return; }
      if (work.answer === null || work.confidence === null) {
        message.textContent = t("needBoth");
        event.currentTarget.querySelector(work.answer === null ? "[name=ddx-answer]" : "[name=ddx-confidence]").focus();
        return;
      }
      reveal(pair, work.answer);
    } },
      h("fieldset", { class: "ddx-options", "data-mode": item.mode }, h("legend", { class: "ddx-sr" }, question(item)), E.answersFor(item).map(value => radio("ddx-answer", value, answerText(item, value), "ddx-option", work.answer === value, () => { work.answer = value; message.textContent = ""; }))),
      confidence(message),
      h("div", { class: "ddx-go" }, h("button", { type: "submit", class: "ddx-btn ddx-btn-main" }, t("check")), message),
      item.mode !== "B" && hintBox(pair));
  }

  /* ---------- Feedback and guided comparison ---------- */
  const block = (key, content, cls = "") => h("section", { class: `ddx-block ${cls}` }, h("h3", {}, t(key)), typeof content === "string" ? h("p", {}, content) : content);
  function outcomeText(grade) {
    const key = { correct: "correct", incorrect: "incorrect", cautious: "cautious", overcall: "overcall", impression: "impression" }[grade.outcome];
    if (grade.outcome === "impression" && state.work && state.work.item.mode === "E") return { title: t("impressionNoted"), detail: "" };
    const detail = { cautious: t("cautiousText"), impression: t("impressionText"), overcall: t(grade.hit ? "overcallHit" : "overcallMiss") }[grade.outcome] || "";
    return { title: t(key), detail };
  }
  function renderFeedback(item, pair) {
    const work = state.work, copy = L().pairs[pair.id], text = outcomeText(work.grade), last = state.index + 1 === state.items.length;
    const highMiss = E.isHighMiss(state.results[state.index]);
    const side = name => (item.sides[name] === pair.target ? "target" : "other");
    const kind = key => Object.keys(pair.basis).find(code => pair.basis[code].includes(key));
    const findings = key => h("ul", {}, copy[key].map((entry, i) => { const code = kind(`${key}.${i}`); return h("li", {}, entry, code && h("span", { class: "ddx-basis" }, t("basis" + code))); }));
    const next = () => { if (last) finish(); else { state.index += 1; openItem(); } };
    return h("div", { class: "ddx-result" },
      h("section", { class: "ddx-verdict", "data-outcome": work.grade.outcome },
        h("h2", { tabindex: "-1" }, text.title), text.detail && h("p", {}, text.detail), !pair.scored && h("p", {}, t("unscoredNote")), highMiss && h("p", {}, t("highWrong")),
        h("dl", {}, h("dt", {}, t("yourAnswer")), h("dd", {}, `${answerText(item, work.answer)} · ${t("conf")}: ${t(work.confidence)}`),
          ["A", "B"].map(name => [h("dt", {}, `${t("case" + name)} · ${t("recorded")}`), h("dd", { "data-recorded": name }, dx(item.sides[name]))]))),
      item.mode === "E" && stepReview(item, pair),
      item.mode === "B" && h("section", { class: "ddx-why" }, h("h2", {}, t("whyOptions")), h("ol", {}, item.optionOrder.map(index => h("li", { "data-best": index === 0 ? "true" : false },
        h("p", { class: "ddx-why-head" }, h("strong", {}, copy.options[index][0]), h("span", { class: "ddx-tag" }, t(index === 0 ? "best" : "notBest")), String(index) === work.answer && h("span", { class: "ddx-tag ddx-tag-own" }, t("chosen"))), h("p", {}, copy.options[index][1]))))),
      h("article", { class: "ddx-compare" }, h("h2", {}, t("compare")),
        h("p", { class: "ddx-objective" }, h("strong", {}, t("objective"), ": "), copy.objective),
        block("whySimilar", copy.whySimilar), block("shared", findings("shared")),
        h("section", { class: "ddx-block ddx-wide" }, h("h3", {}, t("differences")), h("div", { class: "ddx-diff" }, ["A", "B"].map(name => h("div", {}, h("h4", {}, h("span", {}, t("case" + name)), dx(item.sides[name])), findings(side(name))))), h("p", { class: "ddx-small" }, t("basisNote"))),
        h("section", { class: "ddx-block ddx-wide ddx-clue" }, h("h3", {}, t("clue")), h("p", {}, pair.verdict === "separable" ? copy.clue : t("noClue")), copy.weighs && h("p", { class: "ddx-weighs" }, copy.weighs)),
        block("misleading", list(copy.misleading)), block("trap", copy.trap), block("uncertainty", copy.uncertainty), block("limits", copy.limits), block("needsTitle", list(pair.needs.map(code => t("n_" + code)))),
        h("section", { class: "ddx-block ddx-wide ddx-take" }, h("h3", {}, t("takeHome")), h("p", {}, copy.takeHome)),
        h("section", { class: "ddx-block ddx-wide ddx-general" }, h("h3", {}, t("general")), h("p", { class: "ddx-small" }, t("generalNote")), h("p", {}, copy.general), h("h4", {}, t("references")), h("ul", { class: "ddx-refs" }, pair.refs.map(reference)))),
      h("section", { class: "ddx-evidence" }, h("h2", {}, t("evidence")), h("div", { class: "ddx-diff" }, ["A", "B"].map(name => source(name, item.sides[name]))), h("p", { class: "ddx-small" }, `${t("pairId")}: ${pair.id} · ${t("review")}: ${t("notReviewed")}`)),
      h("div", { class: "ddx-go" }, button(t(last ? "finish" : "next"), next, "ddx-btn ddx-btn-main", { id: "ddx-next" })));
  }
  const link = (href, text) => h("a", { href, target: "_blank", rel: "noopener noreferrer" }, text);
  const reference = id => { const r = REFS[id]; return h("li", { lang: "en" }, `${r.authors} ${r.title}. ${r.journal}. ${r.year};${r.cite}. `, r.doi && [link(`https://doi.org/${r.doi}`, `doi:${r.doi}`), " · "], link(`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`, `PubMed ${r.pmid}`)); };
  function source(name, id) {
    const record = CASES[id], image = record.image, check = record.verification;
    const row = (key, ...value) => [h("dt", {}, t(key)), h("dd", {}, ...value)];
    const tier = "tier" + check.tier[0].toUpperCase() + check.tier.slice(1);
    return h("div", { class: "ddx-source", "data-case": id }, h("h3", {}, `${t("case" + name)}: ${dx(id)}`), h("dl", {},
      row("verification", t(tier)), row("site", L().sites[id]), row("modality", t(record.modality)),
      row("source", h("span", { lang: "en", class: "ddx-credit" }, image.attribution), " ", link(image.sourceUrl, t("source"))),
      row("licence", image.licenseUrl ? link(image.licenseUrl, image.license) : image.license), row("caseId", id)),
    h("details", {}, h("summary", {}, t("sourceNote")), h("div", { lang: "en" }, h("p", {}, check.confirmationNotes), check.confidenceNote && h("p", {}, check.confidenceNote)),
      image.modificationsNotes && h("h4", {}, t("changes")), image.modificationsNotes && h("p", { lang: "en" }, image.modificationsNotes)));
  }

  /* ---------- Summary ---------- */
  function finish() {
    if (state.results.length) log.sessionCompleted(E.summarize(state.results));
    state.work = null;
    state.screen = state.results.length ? "summary" : "start";
    render(); focusHeading();
  }
  function renderSummary() {
    const sum = E.summarize(state.results), unscored = ["C", "E"].includes(state.filter.mode);
    const cell = (key, value) => h("div", {}, h("dt", {}, t(key)), h("dd", {}, String(value)));
    main.replaceChildren(h("section", { class: "ddx-summary" }, h("h1", { tabindex: "-1", "data-focus": true }, t("summary")),
      h("dl", { class: "ddx-stats" }, cell("sumDone", `${sum.done} / ${state.items.length}`), unscored ? cell("sumUnscored", sum.unscored) : [cell("sumCorrect", sum.correct), cell("sumCautious", sum.cautious), cell("sumHigh", sum.highMiss), cell("sumReview", sum.repeat.length)], sum.reviewed > 0 && cell("sumReviewed", sum.reviewed)),
      h("div", { class: "ddx-scroll", tabindex: "0", role: "region", "aria-label": t("summary") }, h("table", {}, h("thead", {}, h("tr", {}, ["item", "result", "conf"].map(key => h("th", { scope: "col" }, t(key))))),
        h("tbody", {}, state.results.map(result => h("tr", {}, h("th", { scope: "row" }, L().groups[pairById.get(result.pairId).group]), h("td", {}, outcomeText(result).title), h("td", {}, t(result.confidence))))))),
      h("p", { class: "ddx-small" }, t("sumNote")),
      !unscored && !sum.repeat.length && h("p", {}, t("allClear")),
      state.held.length > 0 && h("p", {}, t("held", { n: state.held.length })),
      h("div", { class: "ddx-go" },
        state.held.length > 0 && button(t("heldStart", { n: state.held.length }), () => begin(state.held.map(id => pairById.get(id)), true), "ddx-btn", { id: "ddx-held" }),
        sum.repeat.length > 0 && button(t("repeat", { n: sum.repeat.length }), () => begin(sum.repeat.map(id => pairById.get(id)), true), "ddx-btn ddx-btn-main", { id: "ddx-repeat" }),
        button(t("newSession"), () => { Object.assign(state, { screen: "start", results: [], items: [] }); render(); focusHeading(); }, "ddx-btn", { id: "ddx-new" }))));
  }

  /* ---------- Shell ---------- */
  function render() {
    document.documentElement.lang = state.lang;
    document.title = `${t("title")} · Docutis`;
    $("ddx-skip").textContent = t("skip"); $("ddx-proto").textContent = t("prototype"); $("ddx-lang-label").textContent = t("language");
    $("ddx-draft-text").textContent = [t("draftLocal"), t("translation")].filter(Boolean).join(" ");
    $("ddx-disclaimer").textContent = t("disclaimer"); $("ddx-session").textContent = t("sessionOnly");
    $("ddx").dataset.theme = state.theme; $("ddx-theme-label").textContent = t("theme");
    for (const option of $("ddx-theme").options) option.textContent = t("theme" + option.value[0].toUpperCase() + option.value.slice(1));
    ({ start: renderStart, exercise: renderExercise, summary: renderSummary })[state.screen]();
  }
  $("ddx-theme").value = state.theme;
  $("ddx-theme").addEventListener("change", event => { state.theme = $("ddx").dataset.theme = event.target.value; });
  $("ddx-lang").value = state.lang;
  $("ddx-lang").addEventListener("change", event => { state.lang = event.target.value; render(); });
  render();
}());
