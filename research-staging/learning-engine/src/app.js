/* Interface. Starts from the small catalogue; the record of a case and the large dictionaries load only when a screen shows them.
   Production files are read through <script>. All learner data stays in the prototype namespace. */
(function () {
  "use strict";
  const { h, icon } = DLE.dom, { bars, trend } = DLE.charts;
  const ROOT = "../../";
  const VIEWS = ["today", "mistakes", "progress", "confidence", "settings"];
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const demo = params.get("demo") === "1", suite = /^[a-z0-9]{1,12}$/.test(params.get("suite") || "") ? params.get("suite") : null;
  // Test hooks: a fixed date and seed make screenshots and browser tests repeatable.
  const offset = Number.isFinite(Date.parse(params.get("now"))) ? Date.parse(params.get("now")) - Date.now() : 0;
  const now = () => Date.now() + offset;
  const seed = params.get("seed");
  const rng = seed ? DLE.scheduler.seeded(DLE.registry.hash(seed)) : Math.random;

  let storage = null;
  try { storage = params.get("storage") === "off" ? null : window.localStorage; storage && storage.getItem(DLE.store.NAMESPACE); } catch { storage = null; }
  const store = DLE.store.create(storage, { demo, suite });
  let engine, registry, dicts = {}, view = "today", message = "";
  const ui = { days: 30, mdays: 0, scope: "all", mview: "sure", mgroup: "", mhigh: false, mmarked: false, pairOpen: null, custom: {}, parsed: null, parseError: "", more: {}, open: {}, side: "clinical", site: false };

  /* ---------- language, theme, formatting ---------- */
  const guess = () => { const l = (navigator.language || "en").slice(0, 2); return ["tr", "de"].includes(l) ? l : "en"; };
  let lang = ["tr", "de", "en"].includes(params.get("lang")) ? params.get("lang") : store.state.settings.lang || guess();
  let theme = params.get("theme") || store.state.settings.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const t = (key, vars) => {
    let text = DLE.i18n[lang][key] ?? DLE.i18n.en[key] ?? key;
    if (vars) text = text.replace(/\{(\w+)\|([^|}]*)\|([^}]*)\}/g, (all, k, one, many) => Number(vars[k]) === 1 ? one : many); // {n|case|cases}
    if (vars) for (const [k, v] of Object.entries(vars)) text = text.split("{" + k + "}").join(v);
    return text;
  };
  const pct = v => t("pct", { n: Math.round(v * 100) });
  const date = (key, opts = { day: "numeric", month: "short", year: "numeric" }) => key ? new Intl.DateTimeFormat(lang, Object.assign({ timeZone: "UTC" }, opts)).format(new Date(key + "T00:00:00Z")) : t("not_due");
  /* Production dictionaries first, then the small supplement. Untranslated text stays English and is marked as such. */
  const tr = text => {
    if (!text || lang === "en") return { text: text || "", lang: "en" };
    const names = DLE.catalogue.names[lang];
    const found = (dicts[lang] && dicts[lang](text)) || (Object.hasOwn(names, text) ? names[text] : null) || DLE.labels[lang][text];
    return found ? { text: found, lang } : { text, lang: "en" };
  };
  const prose = (tag, text, attrs = {}) => { const r = tr(text); return h(tag, Object.assign({ lang: r.lang === lang ? null : r.lang }, attrs), r.text); };
  function groupName(id) {
    const names = DLE.taxonomy.named(id);
    if (names) return names[{ en: 0, tr: 1, de: 2 }[lang]];
    return tr(registry.labelOfGroup(id) || id).text;
  }
  const detailName = id => (DLE.levels.named(id) || [id, id, id])[{ en: 0, tr: 1, de: 2 }[lang]];
  const familyName = id => (DLE.taxonomy.familyName(id) || [id, id, id])[{ en: 0, tr: 1, de: 2 }[lang]];
  const patternName = id => { const p = registry.patternById.get(id); return lang === "de" && p.displayNameDe ? p.displayNameDe : tr(p.displayName).text; };
  const say = text => { $("dle-live").textContent = ""; setTimeout(() => { $("dle-live").textContent = text; }, 30); };

  /* ---------- loading ---------- */
  // A download that neither finishes nor fails must not leave the learner waiting: after 20 seconds it counts as failed and can be tried again.
  const script = src => new Promise((resolve, reject) => {
    const stop = setTimeout(() => reject(new Error("slow " + src)), 20000);
    document.head.append(h("script", { src: ROOT + src, onload: () => { clearTimeout(stop); resolve(); }, onerror: event => { clearTimeout(stop); event.target.remove(); reject(new Error(src)); } }));
  });
  const languages = {};
  /* The production dictionaries (1 to 2 MB) hold the case texts. Names of diagnoses and patterns come with the catalogue. */
  function loadLanguage(code) {
    if (code === "en" || dicts[code]) return Promise.resolve();
    if (!languages[code]) languages[code] = (async () => {
      window.DOCUTIS_LOCALE = window.DOCUTIS_LOCALE || { refresh() {}, extend() {} };
      const own = (a, b) => text => Object.hasOwn(a, text) ? a[text] : Object.hasOwn(b, text) ? b[text] : null;
      if (code === "tr") {
        await Promise.all(["case-prose-locale.js", "training-locale.js"].map(source.once));
        dicts.tr = own(window.DOCUTIS_CASE_PROSE_LOCALE || {}, window.DOCUTIS_TRAINING_LOCALE || {});
      } else {
        await source.once("german-locale.js"); await source.once("german-case-locale.js");
        dicts.de = own(window.DOCUTIS_GERMAN_CASE_LOCALE || {}, window.DOCUTIS_GERMAN_LOCALE || {});
      }
    })().catch(error => { delete languages[code]; throw error; });
    return languages[code];
  }
  const source = DLE.source.create({ win: window, addScript: path => script(path), chunkOf: id => (registry.cases.get(id) || {}).chunk });
  const textReady = () => lang === "en" || Boolean(dicts[lang]);
  /* Shows a part of the screen as soon as its data is there. A failed download says so and can be tried again. */
  function lazy(ready, need, build) {
    if (ready()) return build();
    const box = h("div", { class: "dle-lazy" });
    const run = () => {
      box.replaceChildren(h("p", { role: "status" }, t("loading_case")));
      need().then(() => { if (box.isConnected) box.replaceWith(...[build()].flat(3).filter(Boolean)); },
        () => box.replaceChildren(h("p", { role: "alert" }, t("load_case_error")), button(t("try_again"), run, "is-small", { "data-retry": "1" })));
    };
    run();
    return box;
  }
  const withRecord = (id, build) => lazy(() => Boolean(source.peek(id)), () => source.load(id), build);
  const withText = (id, build) => lazy(() => Boolean(source.peek(id)) && textReady(), () => Promise.all([source.load(id), loadLanguage(lang)]), build);
  /* While the learner looks at a picture: the next case and the dictionary for the explanation. Not on a data saver. */
  function prefetch() {
    const link = navigator.connection, s = store.state.session;
    if (link && (link.saveData || /(^|-)(2g|3g)$/.test(link.effectiveType || "")) || !s) return;
    const quiet = () => {}, idle = window.requestIdleCallback || (f => setTimeout(f, 300));
    idle(() => { loadLanguage(lang).catch(quiet); const id = s.queue[s.index + 1]; if (id) source.load(id).catch(quiet); }, { timeout: 2000 });
  }
  function load() {
    registry = DLE.registry.open(DLE.catalogue, { links: window.DOCUTIS_LESIONS ? window.DOCUTIS_LESIONS.LINKS : DLE.lesionLinks, peek: source.peek });
    engine = DLE.engine.create({ store, registry, now, rng });
    if (demo && !store.state.events.length && store.health !== "corrupt") {
      const built = DLE.demo.build({ registry, now: now() });
      if (!store.commit(built, { withoutBackup: true }).ok) { store.state.historyBasis = "demo"; }
    }
  }

  /* ---------- frame ---------- */
  function paintFrame() {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("ac-dark", theme === "dark");
    document.title = t(view === "review" ? "review" : view) + " · Docutis Academy";
    $("dle-logo").src = ROOT + (theme === "dark" ? "assets/brand/academy-pro.svg" : "assets/brand/academy.svg");
    $("dle-skip").textContent = t("skip"); $("dle-proto").textContent = t("prototype"); $("dle-lang-label").textContent = t("language"); $("dle-lang").value = lang;
    $("dle-theme").setAttribute("aria-label", t("theme")); $("dle-theme").replaceChildren(icon("theme"));
    $("dle-disclaimer").textContent = t("disclaimer"); $("dle-privacy").textContent = t("privacy");
    const link = new URL(location.href); link.hash = ""; if (demo) link.searchParams.delete("demo"); else link.searchParams.set("demo", "1");
    $("dle-demo-link").replaceChildren(h("a", { href: link.href }, t(demo ? "demo_leave" : "demo_open")));
    $("dle-nav").setAttribute("aria-label", t("nav"));
    $("dle-nav").replaceChildren(...VIEWS.map(v => h("a", { href: "#" + v, "aria-current": view === v ? "page" : null, "aria-label": t(v) }, icon(v), h("span", { class: "dle-long" }, t(v)), h("span", { class: "dle-short" }, t(v + "_s")))));
    paintNotices();
  }
  const notice = (kind, text, ...actions) => h("div", { class: "dle-notice is-" + kind, role: kind === "warn" ? "alert" : null }, icon(kind === "warn" ? "mistakes" : "info"), h("p", {}, text), actions.length ? h("div", { class: "dle-row" }, actions) : null);
  const button = (label, onclick, cls = "", attrs = {}) => h("button", Object.assign({ type: "button", class: "dle-btn " + cls, onclick }, attrs), label);
  function paintNotices() {
    const list = [];
    if (demo) list.push(notice("demo", t("demo_on")));
    if (store.health === "disabled") list.push(notice("warn", t("health_disabled")));
    if (store.health === "quota") list.push(notice("warn", t("health_quota"), button(t("export"), exportProgress)));
    if (store.health === "full") list.push(notice("warn", t("health_full"), button(t("export"), exportProgress), button(t("open_storage"), () => go("settings"))));
    else if (store.health === "ok" && store.usage().near) list.push(notice("info", t("health_near", { n: Math.round(store.usage().ratio * 100) }), button(t("open_storage"), () => go("settings"))));
    if (store.health === "newer") list.push(notice("warn", t("health_newer")));
    if (store.health === "corrupt") list.push(notice("warn", t("health_corrupt"),
      button(t("download_original"), () => download(store.rawCorrupt() || "", "docutis-learning-original.txt")),
      store.hasBackup() ? button(t("restore"), doRestore) : null, button(t("start_fresh"), () => { store.reset({ withoutBackup: true }); engine.setBasis("unknown"); render(); })));
    if (store.health === "ok" && store.dropped) list.push(notice("warn", t("health_dropped", { n: store.dropped }), button(t("download_original"), () => download(store.rawCorrupt() || "", "docutis-learning-original.txt"))));
    if (engine && engine.clockBehind()) list.push(notice("info", t("clock_behind")));
    if (message) list.push(h("div", { class: "dle-notice is-ok", role: "status" }, icon("check"), h("p", {}, message)));
    $("dle-notices").replaceChildren(...list);
  }
  function render(focus) {
    const screens = { today: todayView, mistakes: mistakesView, progress: progressView, confidence: confidenceView, settings: settingsView, review: reviewView };
    const main = $("dle-main");
    main.className = "dle-main is-" + view;
    main.replaceChildren(...[screens[view]()].flat().filter(Boolean));
    paintFrame(); message = "";
    if (focus) { (typeof focus === "string" && main.querySelector(focus) || main.querySelector("h1") || main).focus({ preventScroll: focus !== true }); if (focus === true) scrollTo(0, 0); }
  }
  function go(next) { if (location.hash === "#" + next) { view = next; render(true); } else location.hash = next; }
  function route() {
    const next = location.hash.slice(1);
    view = VIEWS.includes(next) ? next : next === "review" && engine.resume() ? "review" : "today";
    render(true);
  }
  const head = (title, text) => h("div", { class: "dle-head" }, h("h1", { tabindex: "-1" }, title), text ? h("p", {}, text) : null);
  const card = (title, ...kids) => h("section", { class: "dle-card" }, title ? h("h2", {}, title) : null, kids);
  const segmented = (label, items, value, onpick) => h("div", { class: "dle-seg", role: "group", "aria-label": label }, items.map(([key, name]) => h("button", { type: "button", "aria-pressed": String(key === value), "data-key": key, onclick: () => { onpick(key); render('.dle-seg [data-key="' + key + '"]'); } }, name)));
  const field = (label, control, hint) => h("label", { class: "dle-field" }, h("span", {}, label), control, hint ? h("small", {}, hint) : null);
  const select = (items, value, onchange, name) => { const s = h("select", { name, onchange: e => onchange(e.target.value) }, items.map(([v, n]) => h("option", { value: v }, n))); s.value = value; return s; };
  const empty = (title, text) => h("div", { class: "dle-empty" }, icon("info"), h("h2", {}, title), text ? h("p", {}, text) : null);

  /* ---------- today ---------- */
  function begin(options) {
    started(options.ids ? engine.begin(options.ids, options) : engine.start(options));
  }
  function started(session) {
    if (!session) { message = t("none_now"); paintNotices(); say(t("none_now")); message = ""; return; }
    resetImage(); go("review");
  }
  function basisCard() {
    if (store.state.historyBasis !== "unset") return null;
    const set = basis => () => { engine.setBasis(basis); render(true); };
    return h("section", { class: "dle-card dle-basis" }, h("h2", {}, t("basis_title")), h("p", {}, t("basis_text")),
      h("div", { class: "dle-row" }, button(t("basis_none"), set("none_declared")), button(t("basis_import"), () => go("settings")), button(t("basis_unknown"), set("unknown"))));
  }
  /* One thing to do first, then what the learner's own answers suggest. Everything else is folded away. */
  function todayView() {
    const o = engine.overview(), pace = engine.pace(), session = engine.resume(), size = store.state.settings.sessionSize;
    const minutes = n => t("minutes", { n: Math.max(1, Math.round(n * pace.seconds / 60)) }), count = opts => engine.queue(opts).length;
    const ids = session ? [] : engine.queue({ mode: "quick", size }), old = ids.filter(id => engine.card(id)).length, topics = engine.weak();
    const all = count({ mode: "quick" }), row = (id, title, text, n, action) => n ? h("button", { type: "button", class: "dle-go", id, onclick: action }, h("span", { class: "dle-go-text" }, h("strong", {}, title), h("small", {}, text)), h("span", { class: "dle-go-n" }, t("cases_n", { n })), icon("arrow")) : null;
    const save = value => { store.state.settings.sessionSize = value; store.save(); };
    const hero = session
      ? [h("p", { class: "dle-hero-n" }, t("resume_title")), h("p", {}, t("resume_at", { a: session.index + 1, b: session.queue.length })), button([t("resume"), icon("arrow")], () => go("review"), "is-light is-main", { id: "dle-resume" }), button(t("discard"), () => { engine.stop(); render(true); }, "is-ghost")]
      : ids.length ? [h("p", { class: "dle-hero-n" }, t("daily")), h("p", {}, t("daily_mix", { a: old, b: ids.length - old }) + " · " + minutes(ids.length)),
          segmented(t("daily_size"), DLE.model.SIZES.map(n => [n, String(n)]), size, save),
          button([t("daily_start"), icon("arrow")], () => begin({ mode: "quick", size }), "is-light is-main", { id: "dle-start" }),
          ids.length < size ? h("p", {}, t("daily_less", { n: ids.length })) : all > ids.length && o.due.length + o.overdue.length > ids.length ? h("p", {}, t("daily_more", { n: o.due.length + o.overdue.length - ids.length })) : null]
        : [h("p", { class: "dle-hero-n" }, t("daily_none")), h("p", {}, t("daily_none_text"))];
    const own = [row("dle-sure", t("sure_title"), t("sure_text"), o.high.length, () => begin({ mode: "high_confidence", size })),
      row("dle-weak", t("weak_title"), topics.slice(0, 3).map(g => groupName(g.key)).join(", "), topics.length ? engine.weakQueue(size).length : 0, () => started(engine.startWeak(size))),
      row("dle-mist", t("mist_title"), t("mist_text"), count({ mode: "mistakes" }), () => begin({ mode: "mistakes", size })),
      row("dle-later", t("t_later"), t("later_text"), o.later.length, () => begin({ ids: o.later, mode: "custom" }))].filter(Boolean);
    return [head(t("today"), date(engine.today(), { weekday: "long", day: "numeric", month: "long" })), basisCard(),
      h("section", { class: "dle-hero" }, hero),
      own.length ? h("section", { class: "dle-own" }, h("h2", {}, t("for_you")), own) : null,
      h("details", { class: "dle-card dle-more", open: ui.open.more, ontoggle: e => { ui.open.more = e.target.open; } }, h("summary", {}, h("h2", {}, t("more_options"))),
        h("div", { class: "dle-level" }, h("div", {}, h("h3", {}, t("al_title")), h("p", { class: "dle-hint" }, t("al_" + store.state.settings.assessment + "_text"))),
          segmented(t("al_title"), DLE.levels.LEVELS.map(l => [l, t("al_" + l)]), store.state.settings.assessment, l => { store.state.settings.assessment = l; store.save(); })), customCard())
    ];
  }
  function customCard() {
    const f = ui.custom, sorted = (ids, name) => [["", t("f_all")], ...ids.map(id => [id, name(id)]).sort((a, b) => a[1].localeCompare(b[1], lang))];
    const info = h("p", { class: "dle-count", role: "status" }), warn = h("p", { class: "dle-hint" }, t("custom_hint"));
    const go2 = button([t("start"), icon("arrow")], () => begin(options()), "is-primary", { id: "dle-custom-start" });
    function options() {
      const { size = "10", fresh = true, marked = false, ...filter } = f;
      return { mode: "custom", size: Number(size), filter, includeNew: fresh, only: marked ? engine.overview().bookmarked : null };
    }
    function update() {
      const n = engine.queue(options()).length;
      info.textContent = n ? t("cases_n", { n }) : engine.registry.filter(options().filter).length ? t("none_now") : t("none_match");
      go2.disabled = !n; warn.hidden = !engine.registry.targeted(options().filter);
    }
    const pick = (key, items) => field(t("f_" + key), select(items, f[key] || "", v => { f[key] = v; update(); }, key));
    const check = (key, label, fallback) => h("label", { class: "dle-check" }, h("input", { type: "checkbox", checked: f[key] ?? fallback, onchange: e => { f[key] = e.target.checked; update(); } }), label);
    const box = h("div", { class: "dle-custom" }, h("h3", {}, t("custom")), h("p", { class: "dle-hint" }, t("custom_text")),
      h("div", { class: "dle-fields" },
        pick("group", sorted(registry.groups, groupName)), pick("family", sorted(registry.families, familyName)), pick("pattern", sorted(registry.patternIds, patternName)),
        pick("modality", [["", t("f_all")], ["clinical", t("clinical")], ["dermoscopy", t("dermoscopy")]]), pick("level", [["", t("f_all")], ...registry.levels.map(l => [l, t(l)])]), pick("module", [["", t("f_all")], ...registry.modules.map(m => [m, t("m_" + m)])]),
        field(t("f_size"), select([...DLE.model.SIZES.map(n => [String(n), String(n)]), ["0", t("f_all")]], f.size || "10", v => { f.size = v; update(); }, "size"))),
      check("fresh", t("f_new"), true), check("marked", t("f_only_marked"), false), warn, h("div", { class: "dle-row" }, go2, info));
    update();
    return box;
  }

  /* ---------- review session ---------- */
  function resetImage() { ui.side = null; ui.site = false; }
  const imageOf = (record, type) => record.images.find(i => i.type === type);
  function photo(caseId, side, disclosed) {
    const c = registry.cases.get(caseId), img = imageOf(c.record, side), note = h("p", { class: "dle-hint", hidden: true }, t("image_error"));
    const alt = t(side) + ". " + (disclosed ? groupName(c.group) : t("img_alt"));
    const picture = h("img", { src: ROOT + img.src, alt, width: img.dimensions && img.dimensions.width, height: img.dimensions && img.dimensions.height, decoding: "async", onload: () => { if (!disclosed) { engine.seen(); prefetch(); } }, onerror: () => { note.hidden = false; } });
    return h("div", { class: "dle-photo" }, picture, h("span", { class: "dle-photo-tag" }, t(side)),
      h("button", { type: "button", class: "dle-iconbtn dle-zoom", "aria-label": t("enlarge"), onclick: () => enlarge(img, alt, disclosed) }, icon("zoom")), note);
  }
  async function enlarge(img, alt, disclosed) {
    try { if (!window.DOCUTIS_VIEWER) await script("image-viewer.js"); } catch { return; }
    window.DOCUTIS_VIEWER.openModal([{ id: img.id, src: ROOT + img.src, type: img.type, alt, blindAlt: alt }], { lang, disclosed, title: t(img.type) });
  }
  function reviewView() {
    const s = store.state.session;
    if (!s) return ui.results ? summaryView() : todayView();
    ui.results = null;
    return s.item.eventId ? feedbackView(s) : questionView(s);
  }
  const sessionBar = s => h("div", { class: "dle-bar-top" }, h("h1", { tabindex: "-1" }, t("resume_at", { a: s.index + 1, b: s.queue.length })), s.index >= s.retryFrom ? h("span", { class: "dle-tag" }, t("retry_tag")) : null, h("progress", { max: s.queue.length, value: s.index, "aria-label": t("review") }), button(t("discard"), () => { ui.results = engine.stop(); ui.results.length ? render(true) : go("today"); }, "is-small"));
  function questionView(s) {
    const item = s.item, c = registry.cases.get(item.caseId), both = c.clinical && c.dermoscopy, final = Boolean(item.first);
    const side = ui.side && c[ui.side] ? ui.side : c.clinical ? "clinical" : "dermoscopy";
    const answer = (id, label) => h("button", { type: "button", class: "dle-answer", "aria-pressed": String(item.pick === id), "data-pick": id, onclick: () => { engine.choose(id); render('[data-pick="' + id + '"]'); say(t("final_step")); } }, label);
    const site = item.help.includes("site"), split = engine.detailChoices(item), context = DLE.rules.context(item.caseId, lang), told = item.help.includes("context");
    return [sessionBar(s), withRecord(item.caseId, () => h("div", { class: "dle-split" },
      h("div", {}, photo(item.caseId, side, false),
        final ? h("div", { class: "dle-row" },
          both ? button(t(side === "clinical" ? "show_derm" : "show_clin"), () => { ui.side = side === "clinical" ? "dermoscopy" : "clinical"; if (ui.side === "dermoscopy") engine.help("dermoscopy"); render("#dle-side"); }, "", { id: "dle-side" }) : null,
          site ? h("p", { class: "dle-site" }, withText(item.caseId, () => prose("span", c.record.patientContext.anatomicalSite))) : button(t("show_site"), () => { engine.help("site"); render("#dle-check"); }),
          !context ? null : told ? h("p", { class: "dle-context", id: "dle-told" }, h("strong", {}, t("history") + ": "), context) : button(t("show_context"), () => { engine.help("context"); render("#dle-check"); }, "", { id: "dle-context" })) : null),
      h("section", { class: "dle-card dle-form" }, h("p", { class: "dle-eyebrow" }, t(final ? "final_step" : "first_step")), h("h2", {}, t("question")), h("p", { class: "dle-hint" }, t(final ? "final_text" : "first_text")),
        final ? h("p", { class: "dle-hint" }, t("your_first") + ": ", h("strong", {}, item.first.pick ? groupName(item.first.pick) : t("insufficient"))) : null,
        h("div", { class: "dle-answers", role: "group", "aria-label": t("question") }, item.options.map(g => answer(g, groupName(g))), answer("?", t("insufficient"))),
        final && split.length ? h("div", { class: "dle-detail" }, h("h3", {}, t("detail_q")), h("p", { class: "dle-hint" }, t("detail_hint")),
          h("div", { class: "dle-answers is-detail", role: "group", "aria-label": t("detail_q") }, split.concat("?").map(id => h("button", { type: "button", class: "dle-answer", "aria-pressed": String(item.detail === id), "data-detail": id, onclick: () => { engine.specify(id); render('[data-detail="' + id + '"]'); } }, id === "?" ? t("detail_unsure") : detailName(id))))) : null,
        final ? [h("div", { class: "dle-conf", role: "group", "aria-label": t("conf_q") }, h("p", {}, t("conf_q"), " ", h("small", {}, t("optional"))), h("div", { class: "dle-seg" }, DLE.confidence.LEVELS.map(l => h("button", { type: "button", "aria-pressed": String(item.confidence === l), "data-key": l, onclick: () => { engine.rate(l); render('.dle-conf [data-key="' + l + '"]'); } }, t(l))))),
          button([t("check"), icon("arrow")], () => { engine.submit(); render(true); say(resultText()); }, "is-primary is-wide", { id: "dle-check" })] : null)))];
  }
  const resultText = () => { const s = store.state.session, e = s && store.state.events.find(x => x.id === s.item.eventId); return e ? t(e.outcome === "insufficient" ? "insufficient_r" : e.outcome) : ""; };
  function explanation(caseId, pick) {
    return withText(caseId, () => explain(caseId, pick));
  }
  function explain(caseId, pick) {
    const c = registry.cases.get(caseId), r = c.record, why = pick && pick !== c.group ? registry.distinction(caseId, pick) : null;
    const list = rows => h("ul", {}, rows.map(x => prose("li", x)));
    const obs = (r.observations || []).map(o => o.text).filter(Boolean), points = (r.teachingPoints || []).map(p => p.text).filter(Boolean);
    return h("div", { class: "dle-explain" },
      why ? [h("h3", {}, t("versus", { x: groupName(pick) })), prose("p", why)] : null, obs.length ? [h("h3", {}, t("clues")), list(obs)] : null, points.length ? [h("h3", {}, t("points")), list(points)] : null,
      !why && !obs.length && !points.length ? h("p", {}, t("no_explain")) : null, r.reviewStatus !== "clinician reviewed" ? h("p", { class: "dle-hint" }, t("draft")) : null,
      h("details", {}, h("summary", {}, t("credits")), r.images.map(i => h("p", { lang: "en" }, i.attribution, " ", h("a", { href: i.sourceUrl, target: "_blank", rel: "noopener noreferrer" }, i.license)))));
  }
  function planText(event) {
    const c = engine.card(event.caseId), day = event.day;
    const before = store.state.events.filter(e => e.kind === "attempt" && e.id !== event.id && registry.lesionOf(e.caseId) === registry.lesionOf(event.caseId)).slice(-1)[0];
    const g = DLE.scheduler.grade(event), fine = event.outcome === "correct" || g === "open", same = before && before.day >= day && fine, early = !same && before && fine && !event.hard && c.due !== DLE.calendar.addDays(day, c.interval);
    return [date(c.due), " · ", t(same ? "why_same" : early ? "why_early" : "why_" + g)];
  }
  const marks = caseId => {
    const toggle = (kind, on, off, until) => { const m = engine.mark(kind, caseId); return button(m ? t(on) : t(off), () => { engine.toggle(kind, caseId, until && !m ? DLE.calendar.addDays(engine.today(), until) : null); render('[data-mark="' + kind + caseId + '"]'); }, "is-small", { "aria-pressed": String(Boolean(m)), "data-mark": kind + caseId }); };
    return [toggle("bookmarks", "bookmarked", "bookmark"), toggle("later", "latered", "later"), toggle("suspended", "reintroduce", "suspend", 30)];
  };
  function feedbackView(s) {
    const event = store.state.events.find(e => e.id === s.item.eventId), c = registry.cases.get(event.caseId), both = c.clinical && c.dermoscopy;
    const good = event.outcome === "correct", side = ui.side && c[ui.side] ? ui.side : c.clinical ? "clinical" : "dermoscopy";
    const row = (a, b) => h("div", {}, h("dt", {}, a), h("dd", {}, b)), last = s.index + 1 >= s.queue.length;
    const name = p => p ? groupName(p) : t("insufficient");
    return [sessionBar(s), h("div", { class: "dle-split" },
      h("div", {}, withRecord(event.caseId, () => photo(event.caseId, side, true)), both ? button(t(side === "clinical" ? "show_derm" : "show_clin"), () => { ui.side = side === "clinical" ? "dermoscopy" : "clinical"; render("#dle-side"); }, "", { id: "dle-side" }) : null),
      h("section", { class: "dle-card" }, h("p", { class: "dle-verdict is-" + event.outcome }, icon(good ? "check" : event.outcome === "incorrect" ? "x" : "info"), t(event.outcome === "insufficient" ? "insufficient_r" : event.outcome)),
        event.limited ? h("p", { id: "dle-open-ok" }, t("open_ok")) : null,
        h("p", { class: "dle-eyebrow" }, t("recorded")), prose("h2", c.label, { class: "dle-serif" }),
        tr(c.label).text !== groupName(c.group) ? h("p", { class: "dle-hint" }, t("group_is", { x: groupName(c.group) })) : null,
        DLE.rules.URGENT.has(c.group) ? h("p", { class: "dle-urgent", id: "dle-urgent" }, icon("mistakes"), h("span", {}, t("urgent"))) : null,
        c.decision ? h("div", { class: "dle-note", id: "dle-note" }, h("h3", {}, t("case_note")), h("p", {}, c.decision.note[{ en: 0, tr: 1, de: 2 }[lang]])) : null,
        h("dl", { class: "dle-facts" }, row(t("your_first"), name(event.first && event.first.pick)), row(t("your_final"), name(event.pick)), event.detail ? row(t("detail_yours"), [event.detail.pick ? detailName(event.detail.pick) : t("detail_unsure"), h("small", { class: "dle-sub" }, t("detail_" + event.detail.outcome))]) : null, row(t("your_conf"), t(event.confidence || "unavailable")), c.evidence ? row(t("evidence"), t("ev_" + c.evidence)) : null, row(t("next_review"), planText(event))),
        c.limited && !c.decision ? h("p", { class: "dle-hint", id: "dle-limited" }, t("lim_" + c.limited)) : null,
        event.level === "advanced" && c.specific && !c.specific.entity && !c.decision ? h("p", { class: "dle-hint", id: "dle-support" }, t("support_" + c.specific.support)) : null,
        h("p", { class: "dle-hint" }, event.blind ? t("blind_yes") : t("blind_no") + ": " + event.reasons.map(r => t("r_" + r)).join(", ") + "."),
        good ? h("label", { class: "dle-check" }, h("input", { type: "checkbox", id: "dle-hard", checked: event.hard, onchange: e => { engine.hard(e.target.checked); render("#dle-hard"); } }), t("was_hard")) : null,
        button([t(last ? "finish" : "next"), icon("arrow")], () => { const r = engine.next(); resetImage(); if (r && r.finished) ui.results = r.results; render(true); }, "is-primary is-wide", { id: "dle-next" }),
        h("div", { class: "dle-row" }, marks(event.caseId)))),
      card(t("explain"), explanation(event.caseId, event.pick))];
  }
  function summaryView() {
    const rows = ui.results.filter(r => !r.retry), graded = rows.filter(r => r.outcome !== "insufficient"), ins = rows.length - graded.length, retries = ui.results.length - rows.length;
    return [head(t("summary")), card(null, h("p", { class: "dle-lead" }, t("summary_text", { c: graded.filter(r => r.outcome === "correct").length, n: graded.length })), ins ? h("p", {}, t("summary_ins", { n: ins })) : null, retries ? h("p", { class: "dle-hint" }, t("summary_retry", { n: retries })) : null,
      h("ul", { class: "dle-list" }, rows.map(r => h("li", {}, h("span", { class: "dle-verdict is-" + r.outcome }, icon(r.outcome === "correct" ? "check" : r.outcome === "incorrect" ? "x" : "info"), t("o_" + r.outcome)), prose("span", registry.cases.get(r.caseId).label), h("small", {}, t("next_review") + ": " + date((engine.card(r.caseId) || {}).due))))),
      button(t("back_today"), () => { ui.results = null; go("today"); }, "is-primary"))];
  }

  /* ---------- mistakes ---------- */
  const pairName = key => key.split("|").map(groupName).join(" " + t("versus_short") + " ");
  function mistakeCard(m) {
    const c = registry.cases.get(m.caseId), e = m.last, id = m.lesion, shown = ui.open["img" + id], text = ui.open["exp" + id];
    const row = (a, b) => h("div", {}, h("dt", {}, a), h("dd", {}, b));
    const flip = key => () => { ui.open[key + id] = !ui.open[key + id]; render('[data-flip="' + key + id + '"]'); };
    const susp = engine.mark("suspended", m.caseId);
    return h("li", { class: "dle-card dle-mistake" }, h("div", { class: "dle-mistake-head" }, prose("h3", c.label), e.confidence === "high" ? h("span", { class: "dle-tag is-warn" }, t("incorrect_high")) : null, susp ? h("span", { class: "dle-tag" }, t("suspended") + (susp.until ? " " + t("until", { d: date(susp.until) }) : "")) : null),
      shown ? withRecord(m.caseId, () => photo(m.caseId, c.clinical ? "clinical" : "dermoscopy", true)) : null,
      h("dl", { class: "dle-facts" }, row(t("picked"), e.pick ? groupName(e.pick) : t("picked_unknown")), row(t("your_conf"), t(e.confidence || "unavailable")), row(t("date"), date(e.day)), row(t("err_count"), t("errors_n", { n: m.count })), row(t("source"), t("s_" + e.source)), row(t("next_review"), date(m.card && m.card.due))),
      text ? explanation(m.caseId, e.pick) : null,
      h("div", { class: "dle-row" }, button(t("repeat_case"), () => begin({ ids: [m.caseId], mode: "single" }), "is-small is-primary"), button(t(shown ? "close_image" : "open_image"), flip("img"), "is-small", { "aria-expanded": String(Boolean(shown)), "data-flip": "img" + id }), button(t("show_explain"), flip("exp"), "is-small", { "aria-expanded": String(Boolean(text)), "data-flip": "exp" + id }), marks(m.caseId)));
  }
  function mistakesView() {
    const open = m => m.high && m.card && m.card.step < 2 ? 1 : 0, all = engine.mistakes();
    if (ui.mview === "sure") all.sort((a, b) => open(b) - open(a) || Boolean(b.high) - Boolean(a.high) || b.last.at - a.last.at);
    if (!all.length) return [head(t("mistakes"), t("m_intro")), empty(t("m_empty"), t("m_empty_text"))];
    const groups = [...new Set(all.map(m => registry.groupOfCase(m.caseId)))].map(g => [g, groupName(g)]).sort((a, b) => a[1].localeCompare(b[1], lang));
    const list = all.filter(m => (!ui.mgroup || registry.groupOfCase(m.caseId) === ui.mgroup) && (!ui.mhigh || m.high) && (!ui.mmarked || engine.mark("bookmarks", m.caseId)));
    const check = (key, label) => h("label", { class: "dle-check" }, h("input", { type: "checkbox", id: "dle-" + key, checked: ui[key], onchange: e => { ui[key] = e.target.checked; render("#dle-" + key); } }), label);
    const cards = rows => h("ul", { class: "dle-cards" }, rows.map(mistakeCard));
    const limit = ui.more.m ? list.length : 12;
    let body;
    if (ui.mview === "pairs") {
      const keys = new Map(); list.forEach(m => m.pairs.forEach(p => keys.set(p, (keys.get(p) || []).concat(m))));
      const loose = list.filter(m => !m.pairs.length);
      body = [...keys].sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1)).map(([key, rows]) => h("details", { class: "dle-pair", open: ui.pairOpen === key, ontoggle: e => { if (e.target.open) ui.pairOpen = key; else if (ui.pairOpen === key) ui.pairOpen = null; } }, h("summary", {}, h("strong", {}, pairName(key)), h("span", {}, t("cases_n", { n: rows.length }))), cards(rows)));
      if (loose.length) body.push(h("details", { class: "dle-pair" }, h("summary", {}, h("strong", {}, t("no_pair")), h("span", {}, t("cases_n", { n: loose.length }))), h("p", {}, t("no_pair_text")), cards(loose)));
    } else body = [cards(list.slice(0, limit)), list.length > limit ? button(t("show_more", { n: list.length }), () => { ui.more.m = true; render(); }) : null];
    return [head(t("mistakes"), t("m_intro")), h("div", { class: "dle-filters" }, segmented(t("m_view"), [["sure", t("m_sure")], ["list", t("m_list")], ["pairs", t("m_pairs")]], ui.mview, v => { ui.mview = v; }), field(t("f_group"), select([["", t("f_all")], ...groups], ui.mgroup, v => { ui.mgroup = v; render("select"); })), check("mhigh", t("m_only_high")), check("mmarked", t("m_only_marked"))),
      h("p", { class: "dle-count", role: "status" }, t("m_shown", { n: list.length, t: all.length })), ...body];
  }

  /* ---------- progress ---------- */
  const periods = () => DLE.analytics.PERIODS.map(d => [d, t("p" + d)]);
  const range = r => r.interval ? t("range", { a: Math.round(r.interval.low * 100), b: Math.round(r.interval.high * 100) }) : "";
  function accuracy(title, text, r) {
    return h("div", { class: "dle-acc" }, h("h3", {}, title), h("p", { class: "dle-big" }, r.enough ? pct(r.value) : "–"), h("p", {}, r.enough ? t("ratio", { c: r.correct, n: r.n }) : t("few") + (r.n ? " (" + r.correct + "/" + r.n + ")" : "")), r.enough ? h("p", { class: "dle-hint" }, range(r)) : null, r.insufficient ? h("p", { class: "dle-hint" }, t("plus_ins", { n: r.insufficient })) : null, h("p", { class: "dle-hint" }, text));
  }
  function table(key, title, rows, name, note) {
    const show = ui.more[key] ? rows : rows.slice(0, 6), cell = r => h("td", {}, r.n ? [r.enough ? h("strong", {}, pct(r.value)) : h("em", {}, t("few_s")), " ", h("span", { class: "dle-nowrap" }, r.correct + "/" + r.n)] : "–", r.insufficient ? h("small", { class: "dle-sub" }, t("ins_s", { n: r.insufficient })) : null);
    return card(title, note ? h("p", { class: "dle-hint" }, note) : null, rows.length ? [h("div", { class: "dle-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", { scope: "col" }, t("f_" + (key === "source" ? "module" : key))), h("th", { scope: "col" }, t("col_first")), h("th", { scope: "col" }, t("col_review")))), h("tbody", {}, show.map(r => h("tr", {}, h("th", { scope: "row" }, name(r.key)), cell(r.first), cell(r.review)))))),
      rows.length > show.length ? button(t("show_more", { n: rows.length }), () => { ui.more[key] = true; render(); }, "is-small") : null] : h("p", {}, t("none_yet")));
  }
  const spanName = (p, days) => days === 0 ? date(p.from, { month: "long", year: "numeric" }) : p.from === p.to ? date(p.from, { day: "numeric", month: "long" }) : date(p.from, { day: "numeric", month: "short" }) + " – " + date(p.to, { day: "numeric", month: "short" });
  const spanShort = (p, days) => date(p.from, days === 0 ? { month: "short" } : { day: "numeric", month: "short" });
  function patternRow(p) {
    const vars = { r: p.recorded ? groupName(p.recorded) : "", p: p.picked ? groupName(p.picked) : "" };
    return h("li", { "data-pattern": p.type }, h("strong", {}, t("pt_" + p.type, vars)), button(t("pt_start"), () => started(engine.startPattern(p.lesions)), "is-small", { "aria-label": t("pt_start") + ": " + t("pt_" + p.type, vars) }), h("small", {}, t("pt_count", { n: p.n, c: p.lesions.length, h: p.high })));
  }
  function progressView() {
    const d = engine.dashboard(ui.days), tile = (n, label, extra) => h("div", { class: "dle-tile" }, h("strong", {}, n), h("span", {}, label), extra ? h("small", {}, extra) : null);
    const top = [head(t("progress")), h("div", { class: "dle-filters" }, segmented(t("period"), periods(), ui.days, v => { ui.days = v; }))];
    if (!d.recent.length) return top.concat(empty(t("p_empty"), t("p_empty_text")));
    const gap = g => g.to === Infinity ? t("days_plus", { a: g.from }) : t("days_ft", { a: g.from, b: g.to }), topics = engine.weak(ui.days || 3650), found = engine.patterns(ui.days || 3650);
    const pairs = d.pairs.list.slice(0, 5), lesionsOf = p => p.cases;
    return top.concat([
      card(null, h("div", { class: "dle-accs" }, accuracy(t("acc_first"), t("acc_first_text"), d.first), accuracy(t("acc_review"), t("acc_review_text"), d.review)), d.firstOpen.n ? h("p", { class: "dle-hint" }, t("open_first", { n: d.firstOpen.n, c: d.firstOpen.correct })) : null, d.practice ? h("p", { class: "dle-hint" }, t("practice_n", { n: d.practice })) : null, h("p", { class: "dle-hint" }, t("lesion_note"))),
      card(t("trend"), h("p", { class: "dle-hint" }, t("trend_text")), trend(d.series.map(p => ({ first: p.first, review: p.review, label: spanName(p, ui.days), short: spanShort(p, ui.days) })), { t, pct })),
      h("div", { class: "dle-two" },
        card(t("patterns_title"), found.length ? h("ul", { class: "dle-list", id: "dle-patterns" }, found.slice(0, ui.more.pat ? 12 : 4).map(patternRow)) : h("p", {}, t("patterns_none")), found.length > 4 && !ui.more.pat ? button(t("show_more", { n: Math.min(12, found.length) }), () => { ui.more.pat = true; render(); }, "is-small") : null),
        card(t("weak_title"), topics.length ? [h("ol", { class: "dle-list", id: "dle-topics" }, topics.slice(0, 5).map(g => h("li", {}, h("strong", {}, groupName(g.key)), h("small", {}, t("weak_row", { w: g.wrong, n: g.n, h: g.high }))))), h("p", { class: "dle-hint" }, t("weak_text")), button([t("weak_start"), icon("arrow")], () => started(engine.startWeak()), "is-primary", { id: "dle-weak-start" })] : h("p", {}, t("weak_none")))),
      card(t("pairs"), pairs.length ? h("ol", { class: "dle-list", id: "dle-pairs" }, pairs.map(p => h("li", {}, h("strong", {}, pairName(p.key)), button(t("pt_start"), () => started(engine.startPattern(lesionsOf(p))), "is-small", { "aria-label": t("pt_start") + ": " + pairName(p.key) }), Object.entries(p.directions).map(([dir, n]) => { const [r, k] = dir.split(">"); return h("small", {}, t("pair_row", { r: groupName(r), p: groupName(k), n })); })))) : h("p", {}, t("none_yet")), d.pairs.unrecorded ? h("p", { class: "dle-hint" }, t("pairs_un", { n: d.pairs.unrecorded })) : null),
      h("section", { class: "dle-tiles is-four" }, tile(d.studied, t("k_studied"), t("k_of", { n: d.total })), tile(d.reviewed, t("k_reviewed")), tile(d.unseen, t("k_unseen"), t("k_of", { n: d.total })), tile(d.timing.due + d.timing.overdue, t("k_dueover"))),
      h("details", { class: "dle-card dle-more", id: "dle-details", open: ui.open.details, ontoggle: e => { ui.open.details = e.target.open; } }, h("summary", {}, h("h2", {}, t("details_title"))),
        h("div", { class: "dle-two" }, card(t("ret_title"), h("p", { class: "dle-hint" }, t("ret_text")), bars(d.retentionByGap.map(g => ({ label: gap(g), rate: g })), { t, pct })),
          card(t("missed"), d.missed.length ? h("ol", { class: "dle-list" }, d.missed.slice(0, 6).map(m => h("li", {}, h("strong", {}, groupName(m.key)), h("small", {}, t("missed_row", { n: m.misses, c: m.cases }))))) : h("p", {}, t("none_yet")))),
        table("family", t("by_family"), d.byFamily, familyName), table("group", t("by_group"), d.byGroup, groupName), table("pattern", t("by_pattern"), d.byPattern, patternName, t("by_pattern_text")), table("source", t("by_source"), d.bySource, s => t("s_" + s)),
        d.detail.any ? card(t("detail_card"), h("p", { class: "dle-hint" }, t("detail_card_text")), h("p", { class: "dle-big" }, d.detail.rate.enough ? pct(d.detail.rate.value) : "–"), h("p", {}, d.detail.rate.enough ? t("ratio", { c: d.detail.rate.correct, n: d.detail.rate.n }) : t("few") + " (" + d.detail.rate.correct + "/" + d.detail.rate.n + ")"),
          h("p", { class: "dle-hint" }, t("detail_card_rest", { a: d.detail.rate.insufficient, b: d.detail.notAssessed }))) : null,
        card(t("recent"), h("ul", { class: "dle-list" }, d.recent.map(r => h("li", {}, h("span", { class: "dle-verdict is-" + r.event.outcome }, icon(r.event.outcome === "correct" ? "check" : r.event.outcome === "incorrect" ? "x" : "info"), t("o_" + r.event.outcome)), registry.cases.has(r.event.caseId) ? prose("span", registry.cases.get(r.event.caseId).label) : h("span", {}, "–"), h("small", {}, date(r.event.day) + " · " + t("s_" + r.event.source)))))))
    ].filter(Boolean));
  }

  /* ---------- confidence ---------- */
  function confidenceView() {
    const r = engine.confidenceReport(ui.mdays, ui.scope);
    const top = [head(t("confidence"), t("c_intro")), h("div", { class: "dle-filters" }, segmented(t("period"), periods(), ui.mdays, v => { ui.mdays = v; }), segmented(t("c_scope"), [["all", t("c_all")], ["first", t("c_first")]], ui.scope, v => { ui.scope = v; }))];
    if (!r.total) return top.concat(empty(t("p_empty"), t("p_empty_text")));
    const cell = (key, label, extra) => h("div", { class: "dle-cell is-" + key }, h("strong", {}, r.counts[key]), h("span", {}, label), extra || null);
    const L = r.byLevel, shift = ["stayed_correct", "corrected", "lost", "stayed_incorrect"];
    return top.concat([
      h("section", { class: "dle-card" }, h("div", { class: "dle-matrix" }, cell("correct_high", t("correct_high")), cell("correct_low", t("correct_low")),
        cell("incorrect_high", t("incorrect_high"), r.counts.incorrect_high ? button(t("c_open"), () => { ui.mhigh = true; ui.mview = "sure"; ui.mgroup = ""; ui.mmarked = false; go("mistakes"); }, "is-small") : null), cell("incorrect_low", t("incorrect_low"))),
        h("div", { class: "dle-matrix is-three" }, cell("medium", t("c_medium")), cell("unavailable", t("c_unavailable")), cell("insufficient", t("c_ins")))),
      card(t("c_levels"), h("p", { class: "dle-lead" }, t("c_pattern_" + r.pattern)), bars([["low", L.low], ["medium", L.medium], ["high", L.high], ["unavailable", L.unavailable]].map(([k, rate]) => ({ label: t(k), rate, note: rate.enough ? range(rate) : null })), { t, pct }), h("p", { class: "dle-hint" }, t("c_levels_text") + " " + t("c_descr"))),
      h("div", { class: "dle-two" }, card(t("c_months"), h("ul", { class: "dle-list" }, r.months.map(m => h("li", {}, h("strong", {}, date(m.month + "-01", { month: "long", year: "numeric" })), h("small", {}, t("c_month_row", { w: m.highWrong, n: m.high })))))),
        card(t("c_shift"), h("dl", { class: "dle-facts" }, [...shift, r.shift.other ? "other" : null, r.shift.none ? "none" : null].filter(Boolean).map(k => h("div", {}, h("dt", {}, t(shift.includes(k) ? k : "shift_" + k)), h("dd", {}, r.shift[k])))))),
      card(t("c_practice"), r.practice.length ? h("ol", { class: "dle-list" }, r.practice.slice(0, 6).map(g => h("li", {}, h("strong", {}, familyName(g.key)), h("small", {}, t("c_practice_row", { w: g.wrong, n: g.n, h: g.highWrong }))))) : h("p", {}, t("c_practice_none")), r.tooSmall ? h("p", { class: "dle-hint" }, t("c_small", { n: r.tooSmall })) : null)
    ]);
  }

  /* ---------- settings ---------- */
  function download(text, name) {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" })), a = h("a", { href: url, download: name });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportProgress() { download(engine.exportText(), "docutis-learning-" + (demo ? "synthetic-" : "") + engine.today() + ".json"); }
  function finish(result, done) { message = result.ok ? done : t("e_" + result.error); ui.parsed = result.ok ? null : ui.parsed; engine.resume(); render(true); }
  function doRestore() { finish(store.restore(), t("restored")); }
  function confirmBox(title, text, yes, action) {
    const box = h("dialog", { class: "dle-dialog", "aria-labelledby": "dle-dialog-title", onclose: () => box.remove() }, h("h2", { id: "dle-dialog-title" }, title), h("p", {}, text), h("div", { class: "dle-row" }, button(t("cancel"), () => box.close(), "", { autofocus: true }), button(yes, () => { box.close(); action(); }, "is-primary", { id: "dle-confirm" })));
    document.body.append(box); box.showModal();
  }
  function settingsView() {
    const s = store.state.settings, number = (name, value, min, max) => h("input", { type: "number", name, value, min, max, inputmode: "numeric", required: true });
    const form = h("form", { novalidate: true, onsubmit: event => {
      event.preventDefault();
      const v = name => Number(form.elements[name].value), whole = n => Number.isInteger(n) && n >= 1 && n <= 365;
      const intervals = { ladder: form.elements.ladder.value.split(/[\s,;]+/).filter(Boolean).map(Number) };
      for (const k of ["incorrect", "insufficient", "hard", "uncertain", "confident"]) intervals[k] = v(k);
      const l = intervals.ladder, ok = ["incorrect", "insufficient", "hard", "uncertain", "confident"].every(k => whole(intervals[k])) && l.length >= 1 && l.length <= 8 && l.every((x, i) => whole(x) && (!i || x >= l[i - 1]));
      if (!ok) { error.hidden = false; error.focus(); return; }
      store.state.settings = DLE.model.cleanSettings(Object.assign({}, s, { intervals, newPerDay: v("newPerDay"), reviewsPerDay: v("reviewsPerDay"), startHour: v("startHour"), retryInSession: form.elements.retry.checked }));
      store.save(); message = t("saved"); render(true);
    } });
    const error = h("p", { class: "dle-error", role: "alert", tabindex: "-1", hidden: true }, t("invalid"));
    form.append(card(t("set_plan"), h("p", {}, t("set_plan_text")), h("div", { class: "dle-fields" }, ["incorrect", "insufficient", "hard", "uncertain", "confident"].map(k => field(t("i_" + k), number(k, s.intervals[k], 1, 365))), field(t("i_ladder"), h("input", { type: "text", name: "ladder", value: s.intervals.ladder.join(", "), inputmode: "text" }), t("i_ladder_hint")))),
      card(t("set_limits"), h("div", { class: "dle-fields" }, field(t("l_new"), number("newPerDay", s.newPerDay, 0, 200)), field(t("l_reviews"), number("reviewsPerDay", s.reviewsPerDay, 0, 500)), field(t("l_start"), number("startHour", s.startHour, 0, 6), t("l_start_text"))), h("label", { class: "dle-check" }, h("input", { type: "checkbox", name: "retry", checked: s.retryInSession }), t("l_retry")), error,
        h("div", { class: "dle-row" }, h("button", { type: "submit", class: "dle-btn is-primary" }, t("save")), button(t("defaults"), () => { const d = DLE.model.defaults(); store.state.settings = Object.assign(d, { lang: s.lang, theme: s.theme, assessment: s.assessment }); store.save(); message = t("saved"); render(true); }))));
    const answers = store.state.events.filter(e => e.kind === "attempt").length, suspended = Object.entries(store.state.suspended);
    const file = h("input", { type: "file", accept: ".json,application/json,text/plain", onchange: async e => { if (e.target.files[0]) readImport(await e.target.files[0].text()); } }), paste = h("textarea", { rows: 4, spellcheck: "false", id: "dle-paste" });
    return [head(t("settings")), form,
      card(t("basis_now"), h("p", {}, t("basis_state_" + store.state.historyBasis)), demo ? null : h("div", { class: "dle-row" }, button(t("basis_none"), () => { engine.setBasis("none_declared"); render("h2"); }, "is-small"), button(t("basis_unknown"), () => { engine.setBasis("unknown"); render("h2"); }, "is-small"))),
      card(t("set_data"), h("p", {}, t("data_text", { e: store.state.events.length, a: answers })), h("div", { class: "dle-row" }, button(t("export"), exportProgress, "is-primary"), store.hasBackup() ? button(t("restore"), doRestore) : null),
        h("h3", {}, t("import")), demo ? h("p", { id: "dle-demo-import" }, t("demo_no_import")) : [h("p", {}, t("import_text") + " " + t("import_no_names")), field(t("import_file"), file), field(t("import_paste"), paste), button(t("import_check"), () => readImport(paste.value), "", { id: "dle-import-check" })],
        ui.parseError ? h("p", { class: "dle-error", role: "alert" }, t("e_" + ui.parseError)) : null, ui.parsed ? previewBox(ui.parsed) : null,
        storageBox(),
        h("h3", {}, t("reset")), button(t("reset"), () => confirmBox(t("reset_q"), t("reset_text", { a: answers }), t("reset_yes"), () => finish(store.reset(), t("reset_done"))), "", { id: "dle-reset" })),
      card(t("set_suspended"), suspended.length ? h("ul", { class: "dle-list" }, suspended.map(([id, m]) => { const c = registry.cases.get(id), open = c && store.state.events.some(e => e.kind === "reveal" && registry.lesionOf(e.caseId) === id); return h("li", {}, h("span", {}, open ? t("seen_case", { x: tr(c.label).text }) : t("unseen_case")), m.until ? h("small", {}, t("until", { d: date(m.until) })) : null, button(t("reintroduce"), () => { engine.toggle("suspended", id); render(true); }, "is-small")); })) : h("p", {}, t("none_suspended")))];
  }
  function storageBox() {
    const u = store.usage(), size = n => new Intl.NumberFormat(lang, { maximumFractionDigits: n < 10240 ? 1 : 0 }).format(n / 1024) + " KB", share = Math.min(100, Math.round(u.ratio * 100));
    return h("div", { class: "dle-storage", id: "dle-storage" }, h("h3", {}, t("st_title")), h("progress", { max: 100, value: share, "aria-label": t("st_title") }),
      h("p", {}, t("st_text", { a: size(u.state), b: size(u.limit), p: share, n: new Intl.NumberFormat(lang).format(u.room - u.room % (u.room > 1000 ? 100 : 10)) })), h("p", { class: "dle-hint" }, t("st_rule")),
      u.near || store.health === "full" ? button(t("st_new"), () => confirmBox(t("st_new"), t("st_new_text"), t("st_new_yes"), () => { exportProgress(); confirmBox(t("st_sure"), t("st_sure_text"), t("st_sure_yes"), () => finish(engine.startNewLog(), t("st_done"))); }), "", { id: "dle-newlog" }) : null);
  }
  function readImport(text) {
    const parsed = engine.importText(text);
    ui.parsed = parsed.ok ? parsed : null; ui.parseError = parsed.ok ? "" : parsed.error;
    render(parsed.ok ? "#dle-preview" : ".dle-error"); ui.parseError = "";
  }
  function previewBox(p) {
    const v = p.preview, row = (k, val) => h("div", {}, h("dt", {}, t(k)), h("dd", {}, val)), pick = { conflicts: "own" };
    const run = mode => finish(engine.applyImport(p, { mode, conflicts: pick.conflicts }), t("imported"));
    return h("div", { class: "dle-preview", id: "dle-preview", tabindex: "-1" }, h("h3", {}, t("pv_title") + ": " + t("pv_type_" + p.type)), p.synthetic ? h("p", { class: "dle-hint" }, t("demo_on")) : null, p.createdAt ? h("p", { class: "dle-hint" }, t("pv_created", { d: new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }).format(new Date(p.createdAt)) })) : null,
      h("dl", { class: "dle-facts" }, row("pv_total", v.total + " (" + v.attempts + ")"), row("pv_period", v.from ? date(v.from) + " – " + date(v.to) : "–"), row("pv_new", v.added), row("pv_same", v.same + p.duplicates), row("pv_conflicts", v.conflicts.length), row("pv_prior", v.prior), p.dropped ? row("pv_dropped", p.dropped) : null, p.future ? row("pv_future", p.future) : null, p.unknownCases ? row("pv_unknown", p.unknownCases) : null),
      v.conflicts.length ? field(t("conflict_q"), select([["own", t("conflict_own")], ["incoming", t("conflict_incoming")]], "own", x => { pick.conflicts = x; })) : null,
      h("p", { class: "dle-hint" }, t("replace_warn")), h("div", { class: "dle-row" }, button(t("merge"), () => run("merge"), "is-primary", { id: "dle-merge" }), button(t("replace"), () => confirmBox(t("replace"), t("replace_warn"), t("replace"), () => run("replace")), "", { id: "dle-replace" }), button(t("cancel"), () => { ui.parsed = null; render(true); })));
  }

  /* ---------- start ---------- */
  $("dle-lang").addEventListener("change", e => {
    lang = e.target.value; store.state.settings.lang = lang; store.save();
    render(); $("dle-lang").focus();
  });
  $("dle-theme").addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; store.state.settings.theme = theme; store.save(); paintFrame(); $("dle-theme").focus(); });
  $("dle-skip").addEventListener("click", e => { e.preventDefault(); $("dle-main").focus(); });
  addEventListener("hashchange", () => { if (engine) route(); });
  addEventListener("storage", e => { if (engine && (e.key === store.KEYS.state || e.key === null)) { store.load(); render(); } });
  paintFrame();
  $("dle-main").replaceChildren(h("p", { role: "status" }, t("loading")));
  setTimeout(() => {
    try { load(); route(); document.documentElement.dataset.ready = "1"; }
    catch (error) { console.error(error); $("dle-main").replaceChildren(empty(t("load_error"))); document.documentElement.dataset.ready = "error"; }
  }, 0);
  DLE.app = Object.freeze({ store, source, get engine() { return engine; }, get registry() { return registry; }, t: (l, k) => DLE.i18n[l][k] });
})();
