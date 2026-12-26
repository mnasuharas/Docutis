/* Local review dashboard. Decisions live in memory; on request they are kept under one key of this module or exported to a file.
   No key of the production site is read or written, and saving is switched off on the production host. */
(function () {
  "use strict";
  const C = window.DDX_REVIEW, E = window.DDX_ENGINE, PAIRS = window.DDX_COMPARISONS, CASES = window.DDX_CASES, REFS = window.DDX_REFERENCES, EV = window.DDX_EVIDENCE;
  const KEY = "docutis-ddx-trainer-review-v1", ids = new Set(PAIRS.map(pair => pair.id)), $ = id => document.getElementById(id), main = $("r-main");
  const data = { i18n: window.DDX_I18N, cases: CASES, refs: REFS, evidence: EV }, VERSION = new Map(PAIRS.map(pair => [pair.id, C.versions(pair, data)]));
  const canKeep = !/(^|\.)github\.io$|(^|\.)docutis\./i.test(window.location.hostname);
  const params = new URLSearchParams(window.location.search);
  const state = { lang: window.DDX_REVIEW_I18N[params.get("lang")] ? params.get("lang") : "tr", open: null, filter: "", history: [], reviewer: "", keep: false, message: "", draft: {} };
  const t = (key, vars = {}) => window.DDX_REVIEW_I18N[state.lang][key].replace(/\{(\w)\}/g, (all, name) => vars[name] ?? all), L = () => window.DDX_I18N[state.lang];
  function h(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) { if (value === false || value === null || value === undefined) continue; if (key.startsWith("on")) node.addEventListener(key.slice(2), value); else node.setAttribute(key, value === true ? "" : value); }
    node.append(...children.flat(Infinity).filter(child => child !== null && child !== undefined && child !== false)); return node;
  }
  const button = (label, onclick, cls = "ddx-btn", attrs = {}) => h("button", { type: "button", class: cls, onclick, ...attrs }, label);
  const link = (href, text) => h("a", { href, target: "_blank", rel: "noopener noreferrer" }, text);

  function store() {
    if (!state.keep) return;
    try {
      /* A second open tab may have saved decisions in the meantime; an unreadable copy is set aside, never overwritten. */
      const known = new Set(state.history.map(row => row.id)), current = read();
      if (current.damaged) window.localStorage.setItem(`${KEY}-damaged`, current.damaged);
      const missing = current.rows.filter(row => !known.has(row.id)); if (missing.length) state.history = [...state.history, ...missing].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
      window.localStorage.setItem(KEY, JSON.stringify({ ...C.exportFile(state.history, new Date().toISOString()), reviewer: state.reviewer }));
    } catch { state.keep = false; state.message = t("keepFail"); }
  }
  function read() {
    const raw = window.localStorage.getItem(KEY); if (!raw) return { rows: [], damaged: null };
    try { const file = JSON.parse(raw), rows = file.history.map(row => C.clean(row, ids)).filter(Boolean); return { rows, reviewer: file.reviewer, damaged: rows.length === file.history.length ? null : raw }; } catch { return { rows: [], damaged: raw }; }
  }
  if (canKeep) try {
    if (window.localStorage.getItem(KEY)) { const own = read(); Object.assign(state, { keep: true, history: own.rows, reviewer: String(own.reviewer || "").slice(0, 120) }); }
  } catch { /* storage not available: start empty */ }

  const statusOf = (pair, scope) => C.status(state.history, pair.id, scope, VERSION.get(pair.id)[scope]);
  const badge = value => h("span", { class: "ddr-badge", "data-state": value }, t(value));
  function render(focus) {
    document.documentElement.lang = state.lang; document.title = `${t("title")} · Docutis`;
    $("r-proto").textContent = t("proto"); $("r-lang-label").textContent = t("language"); $("r-private").textContent = t("privateNote");
    const pair = PAIRS.find(entry => entry.id === state.open);
    main.replaceChildren(...(pair ? detail(pair) : overview()));
    if (focus) { const node = main.querySelector("h1"); node.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }
  function overview() {
    const file = h("input", { type: "file", accept: "application/json,.json", class: "ddx-sr", id: "r-file", onchange: async event => {
      try { const result = C.merge(state.history, JSON.parse(await event.target.files[0].text()), ids); state.history = result.history; state.message = t("loaded", { n: result.added, d: result.dropped }); store(); } catch { state.message = t("badFile"); }
      render();
    } });
    const rows = PAIRS.filter(pair => !state.filter || statusOf(pair, "content").state === state.filter);
    return [h("h1", { tabindex: "-1" }, t("title")), h("p", { class: "ddr-intro" }, t("oneReview")),
      h("div", { class: "ddr-bar" },
        h("label", {}, h("span", {}, t("reviewer")), h("input", { type: "text", id: "r-name", value: state.reviewer, autocomplete: "off", oninput: event => { state.reviewer = event.target.value.slice(0, 120); }, onchange: store })),
        h("label", {}, h("span", {}, t("filter")), select("r-filter", state.filter, [["", t("all")], ...["open", ...C.VERDICTS, "outdated"].map(key => [key, t(key)])], value => { state.filter = value; render(); $("r-filter").focus(); })),
        button(t("export"), exportFile, "ddx-btn", { id: "r-export", disabled: !state.history.length }), h("label", { class: "ddx-btn ddr-file" }, t("import"), file)),
      canKeep && h("label", { class: "ddx-sync" }, h("input", { type: "checkbox", id: "r-keep", checked: state.keep, onchange: event => { state.keep = event.target.checked; if (state.keep) store(); else for (const key of [KEY, `${KEY}-damaged`]) window.localStorage.removeItem(key); render(); } }), h("span", {}, t("keep"), " ", h("small", {}, t("keepNote")))),
      h("p", { role: "status", class: "ddr-message" }, state.message),
      h("div", { class: "ddx-scroll", tabindex: "0", role: "region", "aria-label": t("list") }, h("table", { class: "ddr-table" }, h("thead", {}, h("tr", {}, [t("list"), t("verdictOf"), t("s_content"), "DE", "TR"].map(text => h("th", { scope: "col" }, text)))),
        h("tbody", {}, rows.map(pair => h("tr", {}, h("th", { scope: "row" }, button(`${pair.id} · ${L().groups[pair.group]}`, () => { state.open = pair.id; state.draft = {}; state.message = ""; render(true); }, "ddx-link", { "data-open": pair.id })), h("td", {}, t(pair.verdict), !pair.scored && ` · ${t("scoredNo")}`), C.scopes.map(scope => h("td", {}, badge(statusOf(pair, scope).state)))))))),
    ].filter(Boolean);
  }
  function select(id, value, options, onchange) { const node = h("select", { id, onchange: event => onchange(event.target.value) }, options.map(([key, text]) => h("option", { value: key }, text))); node.value = value; return node; }
  function exportFile() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(C.exportFile(state.history, new Date().toISOString()), null, 1)], { type: "application/json" }));
    h("a", { href: url, download: `docutis-ddx-review-private-${new Date().toISOString().slice(0, 10)}.json` }).click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  const section = (title, ...body) => h("section", { class: "ddr-section" }, h("h2", {}, title), ...body);
  function detail(pair) {
    const copy = L().pairs[pair.id], index = PAIRS.indexOf(pair), sides = [["target", pair.target], ["other", pair.other]], version = VERSION.get(pair.id), ui = L().ui, flags = new Set(state.draft.flags ||= []);
    const move = step => () => { state.open = PAIRS[(index + step + PAIRS.length) % PAIRS.length].id; state.draft = {}; state.message = ""; render(true); };
    const claims = window.DDX_CLAIMS(pair, copy.general === window.DDX_I18N.en.pairs[pair.id].general ? copy : { ...copy, general: window.DDX_I18N.en.pairs[pair.id].general }, CASES);
    const requests = window.DDX_ANNOTATION_REQUESTS.filter(entry => entry.pair === pair.id), rows = state.history.filter(row => row.pairId === pair.id);
    const picture = id => { const image = CASES[id].image; return h("a", { href: `../../${image.src}`, target: "_blank", rel: "noopener", class: "ddr-image" }, h("img", { src: `../../${image.src}`, alt: `${L().dx[id]} (${id})`, width: image.width, height: image.height })); };
    return [
      h("div", { class: "ddx-go ddr-nav" }, button(t("back"), () => { state.open = null; render(true); }, "ddx-btn", { id: "r-back" }), button(t("prev"), move(-1)), button(t("next"), move(1), "ddx-btn", { id: "r-next" })),
      h("h1", { tabindex: "-1" }, `${pair.id} · ${L().groups[pair.group]}`),
      h("p", {}, `${t("verdictOf")}: ${t(pair.verdict)} · ${t(pair.scored ? "scoredYes" : "scoredNo")} · ${ui["level" + pair.difficulty]}`),
      h("div", { class: "ddx-diff" }, sides.map(([key, id]) => { const record = CASES[id], tier = record.verification.tier; return h("div", { class: "ddr-case", "data-case": id }, picture(id),
        h("h2", {}, L().dx[id]), h("dl", {}, [["recordedDx", h("span", { lang: "en" }, record.sourceLabel)], ["limits", ui["tier" + tier[0].toUpperCase() + tier.slice(1)]]].map(([name, value]) => [h("dt", {}, t(name)), h("dd", {}, value)]), h("dt", {}, ui.caseId), h("dd", {}, id), h("dt", {}, ui.source), h("dd", {}, h("span", { lang: "en" }, record.image.attribution), " ", link(record.image.sourceUrl, ui.source)), h("dt", {}, ui.licence), h("dd", {}, record.image.license)),
        h("h3", {}, t("observations")), h("ul", { lang: "en" }, record.observations.map(text => h("li", {}, text))), h("details", {}, h("summary", {}, ui.sourceNote), h("p", { lang: "en" }, record.verification.confirmationNotes), record.verification.confidenceNote && h("p", { lang: "en" }, record.verification.confidenceNote)),
        h("h3", {}, ui.differences), h("ul", {}, copy[key].map(text => h("li", {}, text)))); })),
      section(ui.shared, h("ul", {}, copy.shared.map(text => h("li", {}, text)))),
      section(t("limits"), h("p", {}, copy.uncertainty), h("p", {}, copy.limits), h("p", { class: "ddx-small" }, `${ui.needsTitle}: ${pair.needs.map(code => ui["n_" + code]).join("; ")}`)),
      section(t("modes"), h("table", { class: "ddr-table ddr-modes" }, h("tbody", {}, E.MODES.map(mode => { const used = E.inMode(pair, mode); return h("tr", { "data-mode": mode, "data-used": String(used) }, h("th", { scope: "row" }, `${mode} · ${ui["mode" + mode]}`), h("td", {}, t(used ? "inMode" : "notInMode")), h("td", {}, used && modeText(pair, mode, copy, ui))); })))),
      section(t("claims"), h("p", { class: "ddx-small" }, ["A", "B", "C", "D"].map(key => t(key)).join(" · ")), h("div", { class: "ddx-scroll", tabindex: "0", role: "region", "aria-label": t("claims") }, h("table", { class: "ddr-table ddr-claims" }, h("thead", {}, h("tr", {}, ["cls", "claim", "source", "flag"].map(key => h("th", { scope: "col" }, t(key))))),
        h("tbody", {}, claims.map(claim => h("tr", {}, h("td", {}, h("span", { class: "ddr-class", "data-class": claim.class }, claim.class)), h("td", {}, h("small", {}, claim.id), h("br"), h("span", { lang: claim.class === "B" ? "en" : state.lang }, claim.text), claim.revised && h("small", { class: "ddr-revised", lang: "en" }, `${t("revised")}: ${claim.revised}`)), h("td", { lang: "en" }, claim.refs.length ? claim.refs.map(id => `${REFS[id].authors} ${REFS[id].year} (${EV[id].access})`).join("; ") : claim.source),
          h("td", {}, h("input", { type: "checkbox", "aria-label": `${t("flag")}: ${claim.id}`, "data-flag": claim.id, checked: flags.has(claim.id), onchange: event => { if (event.target.checked) flags.add(claim.id); else flags.delete(claim.id); state.draft.flags = [...flags]; } })))))))),
      section(t("texts"), C.LANGS.map(lang => h("details", { lang }, h("summary", {}, { en: "English", de: "Deutsch", tr: "Türkçe" }[lang]), allText(window.DDX_I18N[lang], pair)))),
      section(t("refs"), h("ul", { lang: "en" }, pair.refs.map(id => h("li", {}, `${REFS[id].authors} ${REFS[id].title}. ${REFS[id].journal} ${REFS[id].year};${REFS[id].cite}. `, REFS[id].doi && [link(`https://doi.org/${REFS[id].doi}`, `doi:${REFS[id].doi}`), " · "], link(`https://pubmed.ncbi.nlm.nih.gov/${REFS[id].pmid}/`, `PubMed ${REFS[id].pmid}`), h("br"), h("small", {}, `${EV[id].access}: ${EV[id].read}. ${EV[id].strength}. `, h("strong", { lang: state.lang }, `${t("evidenceLimit")}: `), EV[id].limits))))),
      requests.length > 0 && section(t("requests"), h("ul", { lang: "en" }, requests.map(entry => h("li", {}, `${entry.caseId}: ${entry.structure}. ${entry.reason}`)))),
      decisionForm(pair, version),
      section(t("history"), rows.length ? h("ol", { class: "ddr-history" }, rows.map(row => h("li", {}, badge(row.version === version[row.scope] ? row.verdict : "outdated"), ` ${t(row.verdict)} · ${t("s_" + row.scope)} · ${new Date(row.at).toLocaleString(state.lang)} · ${row.reviewer || "–"}`, row.imported && ` (${t("imported")})`, row.flags.length > 0 && h("div", { class: "ddx-small" }, `${t("flag")}: ${row.flags.join(", ")}`), row.note && h("div", { class: "ddr-note" }, row.note)))) : h("p", {}, t("none")), h("p", { class: "ddx-small ddr-hash" }, `${t("version")}: ${version.content}`))
    ].filter(Boolean);
  }
  function modeText(pair, mode, copy, ui) {
    const [a, b] = [L().dx[pair.target], L().dx[pair.other]];
    if (mode === "A" || mode === "C") return [a, b].map(name => h("div", {}, ui["q" + mode].replace("{dx}", name)));
    if (mode === "B") return h("ol", {}, copy.options.map(([text, why], i) => h("li", {}, h("strong", {}, text), i === 0 && ` (${ui.best})`, h("br"), why)));
    if (mode === "D") return `${ui.qD.replace("{dx1}", a).replace("{dx2}", b)} → ${pair.verdict === "uncertain" ? ui.optDU : a}`;
    return h("ul", {}, h("li", {}, `${ui.e2} → ${pair.verdict === "separable" ? copy.options[0][0] : ui.e2none}`), copy.weighs && h("li", {}, `${ui.weighs}: ${copy.weighs}`), h("li", {}, `${ui.e5} → ${pair.verdict === "uncertain" ? ui.optDU : a}`), h("li", {}, `${ui.needsTitle}: ${pair.needs.map(code => ui["n_" + code]).join("; ")}`));
  }
  function allText(lang, pair) {
    const copy = lang.pairs[pair.id], ui = lang.ui, items = value => (Array.isArray(value) ? value.join(" · ") : value);
    return h("dl", { class: "ddr-text" }, h("dt", {}, ui.recorded), h("dd", {}, `${lang.dx[pair.target]} / ${lang.dx[pair.other]}`), [["objective", "objective"], ["whySimilar", "whySimilar"], ["shared", "shared"], ["target", null, lang.dx[pair.target]], ["other", null, lang.dx[pair.other]], ["clue", "clue"], ["weighs", "weighs"], ["misleading", "misleading"], ["trap", "trap"], ["uncertainty", "uncertainty"], ["limits", "limits"], ["takeHome", "takeHome"], ["general", "general"]]
      .filter(([key]) => copy[key]).map(([key, label, own]) => [h("dt", {}, own || ui[label]), h("dd", {}, items(copy[key]))]));
  }
  function decisionForm(pair, version) {
    const draft = state.draft, message = h("p", { role: "alert", class: "ddx-need" }, "");
    const scope = select("r-scope", draft.scope || "content", C.scopes.map(key => [key, t("s_" + key)]), value => { draft.scope = value; });
    const decide = verdict => event => {
      const name = $("r-reviewer").value.trim(); state.reviewer = name;
      if (verdict !== "later" && !name) { message.textContent = t("needName"); $("r-reviewer").focus(); return; }
      if (verdict === "approved" && !$("r-attest").checked) { message.textContent = t("needAttest"); $("r-attest").focus(); return; }
      if (verdict === "approved" && (draft.flags || []).length) { message.textContent = t("needUnflag"); return; }
      const row = C.create({ id: `r-${Date.now().toString(36)}-${window.crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}`, pairId: pair.id, scope: scope.value, verdict, version: version[scope.value], at: new Date().toISOString(), reviewer: name, note: $("r-note").value, flags: draft.flags || [], attestation: $("r-attest").checked ? C.ATTESTATION : null }, event.isTrusted);
      state.history = [...state.history, row]; state.draft = { scope: scope.value }; state.message = ""; store(); render(); const done = $("r-done"); done.textContent = [t("saved", { v: t(verdict) }), state.message].filter(Boolean).join(" "); done.scrollIntoView({ block: "center" });
    };
    return h("section", { class: "ddr-section ddr-decision" }, h("h2", {}, t("decision")), h("p", { class: "ddx-small" }, t("oneReview")),
      h("div", { class: "ddr-status" }, C.scopes.map(key => h("span", {}, `${t("s_" + key)}: `, badge(statusOf(pair, key).state)))),
      h("label", {}, h("span", {}, t("reviewer")), h("input", { type: "text", id: "r-reviewer", value: state.reviewer, autocomplete: "off" })), h("label", {}, h("span", {}, t("scope")), scope),
      h("label", {}, h("span", {}, t("note")), h("textarea", { id: "r-note", rows: "3", oninput: event => { draft.note = event.target.value; } }, draft.note || "")),
      h("label", { class: "ddx-sync" }, h("input", { type: "checkbox", id: "r-attest" }), h("span", {}, t("attest"))),
      h("div", { class: "ddx-go" }, C.VERDICTS.map(verdict => button(t("a_" + verdict), decide(verdict), verdict === "approved" ? "ddx-btn ddx-btn-main" : "ddx-btn", { "data-verdict": verdict }))), message, h("p", { role: "status", id: "r-done", class: "ddr-message" }));
  }
  $("r-lang").value = state.lang;
  $("r-lang").addEventListener("change", event => { state.lang = event.target.value; render(); });
  render();
}());
