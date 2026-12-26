/* Interface of the trainer. All state lives in memory; nothing is stored, sent or registered. */
(function () {
  "use strict";
  const E = window.DDX_ENGINE, CASES = window.DDX_CASES, REFS = window.DDX_REFERENCES, MARKS = window.DDX_PRINTED_MARKS;
  const PAIRS = window.DDX_COMPARISONS, pairById = new Map(PAIRS.map(pair => [pair.id, pair]));
  const ASSET_ROOT = "../../";
  const params = new URLSearchParams(window.location.search);
  const rng = params.has("seed") ? E.seeded(Number(params.get("seed")) || 1) : () => window.crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
  const $ = id => document.getElementById(id);
  const main = $("ddx-main");

  const state = {
    lang: Object.keys(window.DDX_I18N).includes(params.get("lang")) ? params.get("lang") : "en",
    screen: "start", filter: { mode: "A", level: "", group: "" }, items: [], index: 0, results: [], work: null
  };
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
    load(src) {
      const draw = picture => { this.canvas.getContext("2d").drawImage(picture, 0, 0, this.canvas.width, this.canvas.height); this.stage.dataset.ready = "true"; };
      if (pictures.has(src)) { draw(pictures.get(src)); return; } /* no blank frame when the answer replaces the form */
      const picture = new Image();
      picture.onload = () => { pictures.set(src, picture); draw(picture); };
      picture.onerror = () => { this.stage.dataset.ready = "error"; this.stage.append(h("p", { class: "ddx-stage-error", role: "alert" }, t("imageError"))); };
      picture.src = src;
    }
    apply() {
      const v = this.view;
      v.s = Math.min(MAX, Math.max(1, v.s));
      const limit = (v.s - 1) / 2; /* in fractions of the stage, so that inline and enlarged views agree */
      v.x = Math.min(limit, Math.max(-limit, v.x)); v.y = Math.min(limit, Math.max(-limit, v.y));
      this.canvas.style.transform = `translate(${v.x * 100}%, ${v.y * 100}%) scale(${v.s})`;
      this.stage.classList.toggle("is-zoomed", v.s > 1);
      this.level.textContent = `${Math.round(v.s * 100)}%`;
      this.outBtn.setAttribute("aria-disabled", String(v.s <= 1));
      this.inBtn.setAttribute("aria-disabled", String(v.s >= MAX));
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

  function openDialog(first) {
    let side = first;
    const dialog = h("dialog", { class: "ddx-dialog" }), body = h("div", { class: "ddx-dialog-body" });
    const title = h("h2", { id: "ddx-dialog-title" });
    dialog.setAttribute("aria-labelledby", "ddx-dialog-title");
    const swap = button("", () => { side = side === "A" ? "B" : "A"; show(); }, "ddx-btn ddx-btn-dark");
    const show = () => {
      const other = side === "A" ? "B" : "A";
      title.textContent = t("case" + side);
      swap.textContent = t("switchTo", { case: t("case" + other) });
      body.replaceChildren(new Viewer(side, state.work.views[side], { dialog: true, helpId: "ddx-dialog-help" }).root);
    };
    dialog.append(h("div", { class: "ddx-dialog-bar" }, title, swap, button(t("close"), () => dialog.close(), "ddx-btn ddx-btn-dark", { autofocus: true })), body, h("p", { id: "ddx-dialog-help" }, t("viewerHelp")));
    dialog.addEventListener("close", () => {
      dialog.remove();
      for (const viewer of state.work ? state.work.viewers : []) viewer.apply();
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
    const start = button(t("start"), () => begin(matches()), "ddx-btn ddx-btn-main", { id: "ddx-start" });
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
  function begin(pairs) {
    Object.assign(state, { screen: "exercise", items: E.createSession(pairs, state.filter.mode, rng), index: 0, results: [] });
    openItem();
  }
  function openItem() {
    state.work = { item: state.items[state.index], answer: null, confidence: null, done: false, grade: null, active: "A", views: { A: { s: 1, x: 0, y: 0 }, B: { s: 1, x: 0, y: 0 } }, viewers: [] };
    render(); focusHeading();
  }
  const heading = () => main.querySelector("[data-focus]") || main.querySelector("h1");
  function focusHeading(node = heading()) { if (node) { node.focus({ preventScroll: true }); node.scrollIntoView({ block: "start" }); } }

  function answerText(item, value) {
    if (item.mode === "B") return L().pairs[item.pairId].options[Number(value)][0];
    if (item.mode === "D") return value === "U" ? t("optDU") : t("optD" + value, { dx: dx(item.ask) });
    return value === "U" ? t("optUnsure") : t("opt" + value);
  }
  function question(item) {
    const other = item.sides.A === item.ask ? item.sides.B : item.sides.A;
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
    main.replaceChildren(
      h("div", { class: "ddx-progress" },
        h("div", { class: "ddx-progress-row" }, h("p", {}, h("strong", {}, t("mode" + item.mode)), " · ", t("progress", { i: state.index + 1, n: total }), " · ", t("level" + pair.difficulty)), button(t("exit"), finish, "ddx-link")),
        h("progress", { max: total, value: state.index + (work.done ? 1 : 0), "aria-label": t("progress", { i: state.index + 1, n: total }) })),
      h("h1", { class: "ddx-question", tabindex: "-1", "data-focus": true }, question(item)),
      tabs, images,
      h("div", { class: "ddx-notes" }, h("p", { id: "ddx-help" }, t("viewerHelp")),
        marks.includes("letter") && h("p", {}, t("letterNote")), marks.includes("arrows") && h("p", {}, t("arrowNote")),
        !work.done && h("p", {}, t("creditLater"))),
      work.done ? renderFeedback(item, pair) : renderForm(item, pair));
  }
  function renderForm(item, pair) {
    const work = state.work, message = h("p", { class: "ddx-need", role: "alert" });
    const radio = (name, value, text, cls, key) => h("label", { class: cls }, h("input", { type: "radio", name, value, checked: work[key] === value, onchange: () => { work[key] = value; message.textContent = ""; } }), h("span", {}, text));
    return h("form", { class: "ddx-form", onsubmit: event => {
      event.preventDefault();
      if (work.answer === null || work.confidence === null) {
        message.textContent = t("needBoth");
        event.currentTarget.querySelector(work.answer === null ? "[name=ddx-answer]" : "[name=ddx-confidence]").focus();
        return;
      }
      work.done = true; work.grade = E.grade(item, pair, work.answer);
      state.results.push({ pairId: pair.id, outcome: work.grade.outcome, hit: work.grade.hit, confidence: work.confidence });
      render(); focusHeading(main.querySelector(".ddx-verdict h2"));
    } },
      h("fieldset", { class: "ddx-options", "data-mode": item.mode }, h("legend", { class: "ddx-sr" }, question(item)), E.answersFor(item).map(value => radio("ddx-answer", value, answerText(item, value), "ddx-option", "answer"))),
      h("fieldset", { class: "ddx-confidence" }, h("legend", {}, t("confidence")), h("div", {}, ["low", "medium", "high"].map(value => radio("ddx-confidence", value, t(value), "ddx-chip", "confidence")))),
      h("div", { class: "ddx-go" }, h("button", { type: "submit", class: "ddx-btn ddx-btn-main" }, t("check")), message));
  }

  /* ---------- Feedback and guided comparison ---------- */
  const block = (key, content, cls = "") => h("section", { class: `ddx-block ${cls}` }, h("h3", {}, t(key)), typeof content === "string" ? h("p", {}, content) : content);
  function outcomeText(grade) {
    const key = { correct: "correct", incorrect: "incorrect", cautious: "cautious", overcall: "overcall", impression: "impression" }[grade.outcome];
    const detail = { cautious: t("cautiousText"), impression: t("impressionText"), overcall: t(grade.hit ? "overcallHit" : "overcallMiss") }[grade.outcome] || "";
    return { title: t(key), detail };
  }
  function renderFeedback(item, pair) {
    const work = state.work, copy = L().pairs[pair.id], text = outcomeText(work.grade), last = state.index + 1 === state.items.length;
    const highMiss = E.isHighMiss(state.results[state.index]);
    const side = name => (item.sides[name] === pair.target ? copy.target : copy.other);
    const next = () => { if (last) finish(); else { state.index += 1; openItem(); } };
    return h("div", { class: "ddx-result" },
      h("section", { class: "ddx-verdict", "data-outcome": work.grade.outcome },
        h("h2", { tabindex: "-1" }, text.title), text.detail && h("p", {}, text.detail), highMiss && h("p", {}, t("highWrong")),
        h("dl", {}, h("dt", {}, t("yourAnswer")), h("dd", {}, `${answerText(item, work.answer)} · ${t("conf")}: ${t(work.confidence)}`),
          ["A", "B"].map(name => [h("dt", {}, `${t("case" + name)} · ${t("recorded")}`), h("dd", { "data-recorded": name }, dx(item.sides[name]))]))),
      item.mode === "B" && h("section", { class: "ddx-why" }, h("h2", {}, t("whyOptions")), h("ol", {}, item.optionOrder.map(index => h("li", { "data-best": index === 0 ? "true" : false },
        h("p", { class: "ddx-why-head" }, h("strong", {}, copy.options[index][0]), h("span", { class: "ddx-tag" }, t(index === 0 ? "best" : "notBest")), String(index) === work.answer && h("span", { class: "ddx-tag ddx-tag-own" }, t("chosen"))), h("p", {}, copy.options[index][1]))))),
      h("article", { class: "ddx-compare" }, h("h2", {}, t("compare")),
        h("p", { class: "ddx-objective" }, h("strong", {}, t("objective"), ": "), copy.objective),
        block("whySimilar", copy.whySimilar), block("shared", list(copy.shared)),
        h("section", { class: "ddx-block ddx-wide" }, h("h3", {}, t("differences")), h("div", { class: "ddx-diff" }, ["A", "B"].map(name => h("div", {}, h("h4", {}, h("span", {}, t("case" + name)), dx(item.sides[name])), list(side(name)))))),
        h("section", { class: "ddx-block ddx-wide ddx-clue" }, h("h3", {}, t("clue")), h("p", {}, pair.verdict === "separable" ? copy.clue : t("noClue"))),
        block("misleading", list(copy.misleading)), block("trap", copy.trap), block("uncertainty", copy.uncertainty), block("limits", copy.limits),
        h("section", { class: "ddx-block ddx-wide ddx-take" }, h("h3", {}, t("takeHome")), h("p", {}, copy.takeHome)),
        h("section", { class: "ddx-block ddx-wide ddx-general" }, h("h3", {}, t("general")), h("p", { class: "ddx-small" }, t("generalNote")), h("p", {}, copy.general), h("h4", {}, t("references")), h("ul", { class: "ddx-refs" }, pair.refs.map(reference)))),
      h("section", { class: "ddx-evidence" }, h("h2", {}, t("evidence")), h("div", { class: "ddx-diff" }, ["A", "B"].map(name => source(name, item.sides[name]))), h("p", { class: "ddx-small" }, `${t("pairId")}: ${pair.id} · ${t("review")}: ${t("notReviewed")}`)),
      h("div", { class: "ddx-go" }, button(t(last ? "finish" : "next"), next, "ddx-btn ddx-btn-main", { id: "ddx-next" })));
  }
  const link = (href, text) => h("a", { href, target: "_blank", rel: "noopener noreferrer" }, text);
  const reference = id => { const r = REFS[id]; return h("li", { lang: "en" }, `${r.authors} ${r.title}. ${r.journal}. ${r.year};${r.cite}. `, link(`https://doi.org/${r.doi}`, `doi:${r.doi}`), " · ", link(`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`, `PubMed ${r.pmid}`)); };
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
    state.work = null;
    state.screen = state.results.length ? "summary" : "start";
    render(); focusHeading();
  }
  function renderSummary() {
    const sum = E.summarize(state.results), unscored = state.filter.mode === "C";
    const cell = (key, value) => h("div", {}, h("dt", {}, t(key)), h("dd", {}, String(value)));
    main.replaceChildren(h("section", { class: "ddx-summary" }, h("h1", { tabindex: "-1", "data-focus": true }, t("summary")),
      h("dl", { class: "ddx-stats" }, cell("sumDone", `${sum.done} / ${state.items.length}`), unscored ? cell("sumUnscored", sum.unscored) : [cell("sumCorrect", sum.correct), cell("sumCautious", sum.cautious), cell("sumHigh", sum.highMiss), cell("sumReview", sum.repeat.length)]),
      h("div", { class: "ddx-scroll", tabindex: "0", role: "region", "aria-label": t("summary") }, h("table", {}, h("thead", {}, h("tr", {}, ["item", "result", "conf"].map(key => h("th", { scope: "col" }, t(key))))),
        h("tbody", {}, state.results.map(result => h("tr", {}, h("th", { scope: "row" }, L().groups[pairById.get(result.pairId).group]), h("td", {}, outcomeText(result).title), h("td", {}, t(result.confidence))))))),
      h("p", { class: "ddx-small" }, t("sumNote")),
      !unscored && !sum.repeat.length && h("p", {}, t("allClear")),
      h("div", { class: "ddx-go" },
        sum.repeat.length > 0 && button(t("repeat", { n: sum.repeat.length }), () => begin(sum.repeat.map(id => pairById.get(id))), "ddx-btn ddx-btn-main", { id: "ddx-repeat" }),
        button(t("newSession"), () => { Object.assign(state, { screen: "start", results: [], items: [] }); render(); focusHeading(); }, "ddx-btn", { id: "ddx-new" }))));
  }

  /* ---------- Shell ---------- */
  function render() {
    document.documentElement.lang = state.lang;
    document.title = `${t("title")} · Docutis`;
    $("ddx-skip").textContent = t("skip"); $("ddx-proto").textContent = t("prototype"); $("ddx-lang-label").textContent = t("language");
    $("ddx-draft-text").textContent = [t("draftLocal"), t("translation")].filter(Boolean).join(" ");
    $("ddx-disclaimer").textContent = t("disclaimer"); $("ddx-session").textContent = t("sessionOnly");
    ({ start: renderStart, exercise: renderExercise, summary: renderSummary })[state.screen]();
  }
  $("ddx-lang").value = state.lang;
  $("ddx-lang").addEventListener("change", event => { state.lang = event.target.value; render(); });
  render();
}());
