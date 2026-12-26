/* Private clinician review dashboard. Local files only: no network, no analytics, no upload. */
(async function () {
  "use strict";
  const M = window.P23_MODEL, S = window.P23_STORE, W = window.P23_WORDS, D = window.P23_DATA, P = window.DOCUTIS_REVIEW_POLICY;
  const cryptoMode = M.ensureCrypto();
  const $ = id => document.getElementById(id);
  const byId = new Map(D.cases.map(c => [c.caseId, c]));
  const ordered = [...D.cases].sort((a, b) => (a.queue || 9) - (b.queue || 9) || a.rank - b.rank);
  const CARD = {images: ["images"], diagnosis: ["diagnostic-ground-truth"], documented: ["observations", "dermoscopic-features"],
    interpretation: ["interpretations"], differentials: ["differentials"], teachingPoints: ["teaching-points"], safety: ["safety-notice"], source: ["provenance"]};
  let ui = "tr", textLang = "tr", view = "first", filters = {}, reviewer = null, active = null, cur = null, form = null, urls = [], busy = false, storageOk = false, session = null, imageTab = "case", openEditor = null, saveTimer = 0;
  const formKey = id => `form:${reviewer?.id || "-"}:${id}`;   // unfinished forms belong to one reviewer
  const same = x => !!reviewer && M.samePerson(x, reviewer);
  const cache = new Map();   // caseId -> {bundle, lang hashes, privacy hash} for the current content

  const t = (key, v = {}) => (W[key]?.[["tr", "de", "en"].indexOf(ui)] ?? key).replace(/\{(\w)\}/g, (_, k) => v[k] ?? "");
  const term = s => !s || ui === "en" ? s : D.terms[s]?.[ui === "tr" ? 0 : 1] || s;
  function h(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "class") n.className = v;
      else if (k === "data") Object.assign(n.dataset, v);
      else if (k in n && (typeof v !== "string" || k === "value")) n[k] = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    n.append(...kids.flat(9).filter(x => x != null && x !== false));
    return n;
  }
  const btn = (label, onclick, cls = "", props = {}) => h("button", {type: "button", class: "btn " + cls, onclick, ...props}, label);
  const link = (label, href) => /^https:\/\//.test(href || "") ?
    h("a", {href, target: "_blank", rel: "noopener noreferrer", title: t("opens")}, label) : h("span", {}, label);
  const more = (label, ...body) => h("details", {}, h("summary", {}, label), ...body);
  const facts = rows => h("dl", {class: "facts"}, rows.filter(Boolean).map(([k, ...v]) => [h("dt", {}, k), h("dd", {}, ...v)]));
  const when = iso => new Date(iso).toLocaleString(ui === "en" ? "en-GB" : ui, {dateStyle: "medium", timeStyle: "short"});
  function banner(text, kind = "ok") {
    $("banner").replaceChildren(text ? h("p", {class: "note " + kind}, text, btn(t("close"), () => banner(""), "link")) : "");
  }
  const errorText = e => t({changed: "changed", identity: "needIdentity", roleHint: "roleHint", attestError: "needAttest", allRequired: "needSections",
    scopeError: "needOne", openCorrections: "openCorrections", correctionError: "needCorrections", unverified: "imageFail"}[e.message] || "errorSave", {a: e.message});
  function ask(body, confirmLabel) {
    return new Promise(done => {
      const box = $("ask"), finish = v => { box.onclose = null; if (box.open) box.close(); done(v); };
      box.replaceChildren(...[].concat(body), h("div", {class: "row"}, btn(t("cancel"), () => finish(false)), btn(confirmLabel, () => finish(true), "primary", {id: "askYes"})));
      box.onclose = () => done(false);
      box.showModal();
    });
  }

  // ---- state of one case -------------------------------------------------
  function imageBytes(id, which) {
    const b = window.P23_IMG?.[id]?.[which];
    if (!b) throw new Error("unverified");
    return {mime: b.mime, bytes: Uint8Array.from(atob(b.b64), x => x.charCodeAt(0))};
  }
  function loadImage(id) {
    if (window.P23_IMG?.[id]) return Promise.resolve();
    return new Promise((ok, no) => {
      const s = h("script", {src: `dashboard/data/img/${id}.js`, onload: ok, onerror: () => no(new Error("unverified"))});
      document.head.append(s);
    });
  }
  // List status uses the packaged fingerprint; the open case is bound to the bytes that are really displayed.
  async function summary(base, digest) {
    const events = S.events(), c = M.effective(base, events), im = M.chosenImage(c);
    const binding = await M.binding(c, digest || im.sha256);
    const hashes = {tr: await M.languageHash(c, "tr"), de: await M.languageHash(c, "de"), en: await M.languageHash(c, "en"), privacy: await M.privacyHash(c)};
    const one = {c, binding, hashes};
    cache.set(base.caseId, one);
    return one;
  }
  function statusOf(base) {
    const {c, binding, hashes} = cache.get(base.caseId), seen = M.sight(c, S.rows(), S.events(), binding, reviewer), {rows, events} = seen;
    const clinical = M.clinicalStatus(c, rows, events, binding);
    const languages = Object.fromEntries(M.LANGS.map(l => [l, M.languageStatus(events, base.caseId, l, hashes[l])]));
    const privacy = M.privacyStatus(events, base.caseId, hashes.privacy), flags = M.openFlags(events, base.caseId);
    return {seen, clinical, languages, privacy, flags, gates: M.gates(c, {clinical, languages, privacy, flags})};
  }

  // ---- header and case list ----------------------------------------------
  function header() {
    document.documentElement.lang = ui; document.title = t("title"); $("skip").textContent = t("skip");
    const pick = h("select", {id: "uiLang", "aria-label": t("language"), onchange: async e => { ui = e.target.value; await S.setMeta("ui", ui); all(); }},
      [["tr", "Türkçe"], ["de", "Deutsch"], ["en", "English"]].map(([v, l]) => h("option", {value: v, selected: v === ui}, l)));
    const pool = D.cases.filter(c => !c.excluded), done = pool.filter(c => ["approved", "partial", "changes", "rejected", "conflict", "redecide"].includes(statusOf(c).clinical.state)).length;
    $("top").replaceChildren(
      btn(t("menu"), () => { document.body.classList.toggle("menu"); $("queue").querySelector("select")?.focus(); }, "menu-btn", {id: "menuBtn"}),
      h("div", {class: "brand"}, h("strong", {}, t("title")), h("small", {}, t("sub"))),
      h("div", {class: "progress"}, h("progress", {max: pool.length, value: done, "aria-label": t("progress", {a: done, b: pool.length})}), h("span", {id: "progressText"}, t("progress", {a: done, b: pool.length}))),
      h("details", {class: "transfer", id: "transfer"}, h("summary", {class: "btn"}, t("data")), h("div", {class: "pop"},
        btn(t("exportBtn"), exportAll, "primary", {id: "exportBtn"}), btn(t("csvBtn"), exportCsv, "", {id: "csvBtn"}),
        h("label", {class: "btn file"}, t("importBtn"), h("input", {type: "file", id: "importFile", accept: ".json,application/json", onchange: importFile})), btn(t("reportBtn"), () => report(), "", {id: "reportBtn"}),
        h("p", {}, t("exportHint")), h("small", {}, `${t("packageVersion")} ${D.package.version} · ${D.package.generated}`))),
      h("label", {class: "ui"}, h("span", {}, t("language")), pick));
  }
  function visible() {
    const q = (filters.q || "").trim().toLocaleLowerCase(ui);
    return ordered.filter(c => {
      if (view === "first" ? !c.firstSession : /^q\d$/.test(view) && c.queue !== +view[1]) return false;
      if (filters.category && c.diseaseClassification !== filters.category) return false;
      if (filters.risk && !c.risks.includes(filters.risk)) return false;
      if (filters.status && statusOf(c).clinical.state !== filters.status) return false;
      const now = cache.get(c.caseId).c.diagnosis;
      return !q || [c.caseId, now.tr, now.de, now.en].some(s => s.toLocaleLowerCase(ui).includes(q));
    });
  }
  function queue(keepFocus) {
    const list = visible(), count = v => ordered.filter(c => v === "all" || (v === "first" ? c.firstSession : c.queue === +v[1])).length;
    const select = (id, label, key, values) => h("label", {}, label, h("select", {id, onchange: e => { filters[key] = e.target.value; queue(id); }},
      h("option", {value: ""}, t("any")), values.map(([v, l]) => h("option", {value: v, selected: filters[key] === v}, l))));
    const cats = [...new Map(D.cases.map(c => [c.diseaseClassification, c.clinicalCategory[ui]])).entries()].sort((a, b) => a[1].localeCompare(b[1], ui));
    const states = ["pending", "approved", "partial", "conflict", "redecide", "changes", "rejected", "later", "invalidated", "outdated", "reopened"];
    const risks = [...new Set(D.cases.flatMap(c => c.risks))];
    const items = list.map(c => {
      const s = statusOf(c).clinical.state;
      return h("li", {}, h("button", {type: "button", class: "item", "aria-current": c.caseId === active ? "true" : null, data: {id: c.caseId}, onclick: () => { document.body.classList.remove("menu"); open(c.caseId, true); }},
        h("span", {class: "dx"}, cache.get(c.caseId).c.diagnosis[ui]),
        h("span", {class: "sub"}, `${c.caseId} · ${c.confirmation.verificationCategory} · ${c.quality.total}`, h("i", {class: "light " + c.consentRegister.light, title: t("light_" + c.consentRegister.light)}), h("span", {class: "sr"}, t("light_" + c.consentRegister.light))),
        h("span", {class: "state " + s}, t("s_" + s))));
    });
    const top = $("queue").querySelector("ul")?.scrollTop || 0;
    $("queue").setAttribute("aria-label", t("cases"));
    $("queue").replaceChildren(
      h("label", {}, t("queue"), h("select", {id: "viewSelect", onchange: e => { view = e.target.value; S.setMeta("view", view); queue("viewSelect"); }},
        [["first", "first"], ["q1", "q1"], ["q2", "q2"], ["q3", "q3"], ["q4", "q4"], ["q5", "q5"], ["q0", "q0"], ["all", "all"]].map(([v, k]) => h("option", {value: v, selected: v === view}, `${t(k)} (${count(v)})`)))),
      h("label", {}, t("search"), h("input", {id: "search", type: "search", value: filters.q || "", oninput: e => { filters.q = e.target.value; queue("search"); }})),
      h("details", {class: "filters", open: !!(filters.category || filters.risk || filters.status || $("filterBox")?.open), id: "filterBox"}, h("summary", {}, `${t("category")} · ${t("status")} · ${t("priority")}`),
        select("fCategory", t("category"), "category", cats), select("fStatus", t("status"), "status", states.map(s => [s, t("s_" + s)])), select("fRisk", t("priority"), "risk", risks.map(r => [r, t("r_" + r)])),
        btn(t("reset"), () => { filters = {}; queue("viewSelect"); }, "link")),
      h("p", {class: "count", id: "count"}, t("of", {a: list.length, b: D.cases.length})), list.length ? h("ul", {}, items) : h("p", {id: "empty"}, t("none")));
    const ul = $("queue").querySelector("ul"); if (ul) ul.scrollTop = top;
    if (typeof keepFocus === "string") { const n = $(keepFocus); n?.focus(); if (n?.type === "search") n.setSelectionRange(n.value.length, n.value.length); }
  }

  // ---- open a case -------------------------------------------------------
  const blankForm = () => ({sections: [], source: false, corrections: "", note: "", flag: "", flagType: "image_unsuitable", privacyNote: "", privateNote: null, editor: null});
  function persist() {   // interrupted-session recovery; the attestation is never stored
    clearTimeout(saveTimer);
    const key = formKey(active), copy = M.clone(form);
    saveTimer = setTimeout(() => { S.setMeta(key, copy).then(() => { const n = $("draftState"); if (n) n.textContent = t("draftSaved") + " · " + new Date().toLocaleTimeString(ui); }).catch(e => banner(errorText(e), "bad")); }, 200);
  }
  async function flush() { if (saveTimer) { clearTimeout(saveTimer); saveTimer = 0; if (active && storageOk) await S.setMeta(formKey(active), form); } }
  const hasDraft = f => !!f && (f.sections.length || f.source || f.corrections || f.note || f.flag || f.privacyNote || f.editor || f.privateNote != null);
  async function open(id, focus) {
    if (busy) return;
    await flush();
    active = id; openEditor = null; imageTab = "case";
    loadForm(id);
    if (storageOk) await S.setMeta("last", id);
    await render();
    if (focus) { $("case").focus(); window.scrollTo(0, 0); }
  }
  async function render() {
    const id = active, base = byId.get(id);
    urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
    let blobs = {}, verified = true;
    try {
      await loadImage(id);
      const probe = M.effective(base, S.events()), digest = {};
      for (const which of base.privacyCrop ? ["case", "privacy"] : ["case"]) {
        const {mime, bytes} = imageBytes(id, which);
        digest[which] = await P.digest(bytes);
        blobs[which] = URL.createObjectURL(new Blob([bytes], {type: mime})); urls.push(blobs[which]);
        if (digest[which] !== (which === "case" ? base.image : base.privacyCrop).sha256) throw new Error("unverified");
      }
      await summary(base, digest[probe.imageChoice]);
    } catch (e) { if (e.message !== "unverified") throw e; verified = false; await summary(base); }
    if (id !== active) return;
    cur = {base, ...cache.get(id), blobs, verified, status: statusOf(base)};
    caseView(); panel(); header(); queue();
  }
  async function after(message, work) {
    if (busy) return; busy = true;
    try { await work(); busy = false; await render(); banner(message); }
    catch (e) { busy = false; if (e.message === "changed") { await S.refresh(); await render(); } banner(errorText(e), "bad"); }
  }
  const actor = () => { if (!reviewer) throw new Error("identity"); return {reviewerId: reviewer.id, reviewerName: reviewer.displayName, caseId: active}; };
  const event = (kind, data) => S.addEvents([{...actor(), kind, data}]);

  // ---- case content ------------------------------------------------------
  function card(key, kids, {tick = true, cls = ""} = {}) {
    const head = h("header", {}, h("h2", {}, t(key)));
    if (tick) {
      const box = h("input", {type: "checkbox", id: "tick-" + key, checked: CARD[key].every(s => form.sections.includes(s)), onchange: e => {
        const set = new Set(form.sections); CARD[key].forEach(s => e.target.checked ? set.add(s) : set.delete(s));
        form.sections = M.SECTIONS.filter(s => set.has(s)); unattest(); scope(); persist();
      }});
      head.append(h("label", {class: "tick"}, box, t("reviewed")));
    }
    return h("section", {class: "card " + cls, id: "card-" + key}, head, ...[].concat(kids));
  }
  const shownLangs = () => textLang === "all" ? M.LANGS : [textLang];
  const name = l => ({tr: "Türkçe", de: "Deutsch", en: "English"})[l];
  function field(path, label, {claim} = {}) {
    const now = M.at(cur.c, path), old = M.at(cur.base, path), changed = cur.c.edited[path];
    if (!now) return null;
    const box = h("div", {class: "field", data: {path}});
    if (label) box.append(h("h3", {}, label, changed && h("span", {class: "chip"}, t("edited"))));
    if (openEditor?.path === path) box.append(editor(path, now, old));
    else {
      box.append(h("div", {class: textLang === "all" ? "langs" : ""}, shownLangs().map(l => h("p", {lang: l}, textLang === "all" && h("b", {class: "tag"}, l.toUpperCase()), now[l]))));
      const tools = h("div", {class: "tools"}, btn(t("edit"), () => { openEditor = form.editor = {path, values: M.clone(now)}; persist(); caseView(); $("edit-" + shownLangs()[0])?.focus(); }, "link", {"aria-label": `${t("edit")}: ${label || path}`}));
      box.append(tools);
      const moved = M.LANGS.filter(l => cur.c.baseMoved[path]?.[l] && changed?.[l]);
      if (moved.length) box.append(h("div", {class: "note warn", data: {moved: path}}, h("p", {}, t("baseMoved")), moved.map(l => h("p", {lang: l}, h("b", {class: "tag"}, l.toUpperCase()), old[l]))));
      if (changed) box.append(more(t("original"), M.LANGS.map(l => old[l] !== now[l] && h("p", {lang: l}, h("b", {class: "tag"}, l.toUpperCase()), old[l]))));
    }
    if (claim) box.append(evidence(claim) || "");
    return box;
  }
  function editor(path, now, old) {
    const v = openEditor.values, msg = h("p", {role: "alert", class: "bad-text"});
    const save = () => {
      const list = M.LANGS.filter(l => v[l] !== now[l]);
      if (list.some(l => !v[l].trim())) { msg.textContent = t("emptyText"); return; }
      if (!list.length) { msg.textContent = t("noChange"); return; }
      after(t("savedEdit"), async () => {
        const who = actor();
        await S.addEvents(list.map(l => ({...who, kind: "edit", data: {path, lang: l, before: now[l], value: v[l].trim()}})));
        openEditor = form.editor = null; await S.setMeta(formKey(active), form);
      });
    };
    return h("div", {class: "editor"}, M.LANGS.map(l => h("label", {}, name(l), h("textarea", {id: "edit-" + l, lang: l, rows: 3, value: v[l], oninput: e => { v[l] = e.target.value; persist(); }}))),
      msg, h("small", {}, t("editNote")), h("div", {class: "row"}, btn(t("save"), save, "primary", {id: "editSave"}), btn(t("cancel"), () => { openEditor = form.editor = null; persist(); caseView(); }),
        cur.c.edited[path] && btn(t("restore"), () => { M.LANGS.forEach(l => { v[l] = old[l]; $("edit-" + l).value = old[l]; }); persist(); }, "link")));
  }
  function evidence(key) {
    const c = key === "takeHome" ? cur.c.takeHomeEvidence : cur.c.claims[key]; if (!c) return null;
    return h("details", {class: "evidence"}, h("summary", {}, h("span", {class: "chip " + (c.judgement === "supported" ? "good" : "warn")}, t("evidence") + ": " + t("j_" + c.judgement))),
      h("small", {}, t("evidenceAI")), c.sources.map(s => h("blockquote", {lang: "en"}, h("p", {}, s.passage), h("cite", {}, s.reference, " ", s.doi && link("doi:" + s.doi, "https://doi.org/" + s.doi), s.pmid && [" · ", link("PubMed " + s.pmid, `https://pubmed.ncbi.nlm.nih.gov/${s.pmid}/`)]))));
  }
  function images() {
    const {base, c} = cur, im = base.image, o = base.original, p = base.privacyCrop;
    const whole = o.box && o.box[0] < 3 && o.box[1] < 3 && o.box[2] > o.width - 4 && o.box[3] > o.height - 4;
    const tabs = [["case", "caseImage"], ["original", "originalImage"], p && ["privacy", "privacyImage"]].filter(Boolean);
    const holder = h("div", {id: "imageHolder"});
    const show = which => {
      imageTab = which;
      const src = which === "original" ? o.file : cur.blobs[which], id = `${base.caseId}-${which}`, size = {case: im, original: o, privacy: p}[which];
      if (which !== "original" && !cur.verified) { holder.replaceChildren(h("p", {class: "note bad"}, t("imageFail"))); return; }
      const viewer = DOCUTIS_VIEWER.create({id, src, alt: c.neutralAlt[ui], type: "clinical"}, {disclosed: true, eager: true, lang: ui, allowDraftAnnotations: true, allowFullscreen: true});
      const note = [];
      if (which === "original") {
        const b = o.box;
        if (b && !whole) {
          DOCUTIS_VIEWER.stateFor(id).marks = true;
          const mark = {id: "crop", imageId: id, coordinateSpace: "natural-pixels", type: "polygon", points: [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]].map(([x, y]) => [Math.min(Math.max(x, 0), o.width), Math.min(Math.max(y, 0), o.height)])};
          viewer.setDraftAnnotations([mark], false);
          viewer.querySelector("img").addEventListener("load", () => viewer.setDraftAnnotations([mark], false));
          note.push(t("cropNote"));
        } else note.push(t(whole || !/figure/.test(o.kind) ? "fullFrame" : "noBox"));
        note.push(t("viewCopy"));
      }
      holder.replaceChildren(viewer, h("p", {class: "small"}, `${size.width} × ${size.height} px`, note.length ? " · " + note.join(" ") : ""));
      if (which === "privacy") holder.append(h("div", {class: "note warn"}, facts([[t("identifiability"), p.identifiability[ui]], [t("teaching"), p.teaching[ui]]]), h("p", {}, t("privacyCropNote")),
        btn(t(c.imageChoice === "privacy" ? "useCase" : "usePrivacy"), () => after(t("saved"), () => event("image", {choice: c.imageChoice === "privacy" ? "case" : "privacy"})), "", {id: "choosePrivacy"})));
      box.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === which)));
    };
    const box = h("div", {}, h("div", {class: "tabs", role: "group", "aria-label": t("images")}, tabs.map(([k, l]) => btn(t(l), () => show(k), "tab", {data: {tab: k}}))), holder,
      facts([[t("cropRes"), `${im.width} × ${im.height} px`, im.lowResolution && h("span", {class: "chip warn"}, t("r_low_resolution"))], [t("origRes"), `${o.width} × ${o.height} px`], p && [t("privacyImage"), `${p.width} × ${p.height} px`], im.note && [t("limits"), term(im.note)]]),
      field("neutralAlt", t("neutralAlt")), more(t("modifications"), h("p", {lang: "en"}, base.source.modifications), h("p", {class: "mono"}, "sha256 " + M.chosenImage(c).sha256)));
    show(imageTab);
    return box;
  }
  function caseView() {
    const {c, base, status} = cur, s = c.source, r = c.consentRegister, V = c.confirmation.verificationCategory, list = visible(), i = list.findIndex(x => x.caseId === base.caseId);
    const go = d => { const n = list[i + d]; if (n) open(n.caseId, true); };
    const nav = where => h("div", {class: "row nav"}, btn("← " + t("prev"), () => go(-1), "", {disabled: i < 1, id: "prev" + where}), i >= 0 && h("span", {}, t("of", {a: i + 1, b: list.length})), btn(t("next") + " →", () => go(1), "", {disabled: i < 0 || i >= list.length - 1, id: "next" + where}));
    const langTabs = h("div", {class: "tabs", role: "group", "aria-label": t("textLang")}, h("span", {}, t("textLang")), [["tr", "TR"], ["de", "DE"], ["en", "EN"], ["all", t("sideBySide")]].map(([v, l]) =>
      btn(l, async () => { textLang = v; await S.setMeta("textLang", v); caseView(); }, "tab", {"aria-pressed": String(textLang === v), data: {text: v}})));
    const notices = [c.excluded && h("p", {class: "note bad", id: "excludedNote"}, t("excludedNote")), c.approvalsNeeded === 2 && !c.excluded && h("p", {class: "note", id: "blindNote"}, t(status.seen.sealed ? "sealed" : "unsealed")),
      status.clinical.added.length > 0 && h("p", {class: "note warn", id: "addedNote"}, t("addedNote"))];
    const title = h("section", {class: "title"}, h("div", {}, h("h1", {}, c.diagnosis[ui]), h("p", {class: "small"}, `${c.caseId} · ${t("q" + c.queue)} ${c.excluded ? "" : " · #" + c.rank} · ${c.clinicalCategory[ui]} · ${c.difficultyLabel[ui]}`),
      h("div", {class: "chips"}, h("span", {class: "state " + status.clinical.state, id: "caseState"}, t("s_" + status.clinical.state)), h("span", {class: "chip light-" + r.light}, t("light_" + r.light)), c.risks.filter(x => !x.startsWith("privacy_")).map(x => h("span", {class: "chip warn"}, t("r_" + x))))), nav("Top"));

    const diagnosis = card("diagnosis", [field("diagnosis", t("correct")),
      facts([[t("method"), c.confirmation.label[ui]], [t("strength"), t("v" + V)], c.confirmation.note && [t("limits"), term(c.confirmation.note)], [t("certainty"), c.uncertainty.sourceCertainty[ui]], [t("imageEvidence"), c.uncertainty.imageEvidence[ui]]]),
      c.uncertainty.resolve && field("uncertainty.resolve", t("resolve")), c.proposeInsufficientInformationOption && h("p", {class: "note warn"}, t("insufficient")),
      h("h3", {}, t("options")), h("ul", {class: "options"}, c.options.map((o, n) => h("li", {class: o.correct ? "right" : ""}, h("span", {class: "chip " + (o.correct ? "good" : "")}, t(o.correct ? "correct" : "distractor")), o.correct ? h("div", {}, shownLangs().map(l => h("p", {lang: l}, o.name[l]))) : field(`options.${n}.name`)))),
      h("label", {class: "inline"}, t("changeCorrect"), h("select", {id: "correctKey", onchange: async e => {
        const value = e.target.value;
        if (await ask(h("p", {}, t("changeCorrectWarn")), t("save"))) after(t("savedEdit"), () => event("edit", {path: "correctKey", before: c.options.find(o => o.correct).key, value}));
        else e.target.value = c.options.find(o => o.correct).key;
      }}, c.options.map(o => h("option", {value: o.key, selected: o.correct}, o.name[ui]))))]);

    const documented = card("documented", [facts([[t("skin"), c.documentedSkinType || t("notStated")]]), field("patient", t("patient")), field("anatomicalSite", t("site")), field("content.visibleMorphology", t("visible")), field("content.sourceDiagnosticFindings", t("sourceFindings")),
      h("h3", {}, t("caption")), c.context.caption ? h("blockquote", {lang: "en"}, c.context.caption) : h("p", {}, t("captionNone")), h("h3", {}, t("history")), c.context.history.length ? c.context.history.map(x => h("blockquote", {lang: "en"}, x)) : h("p", {}, t("historyNone")), h("p", {class: "small"}, t("derm"))], {cls: "own"});
    const general = key => h("p", {class: "kicker"}, t("general"));
    const interpretation = card("interpretation", [general(), field("content.draftInterpretation", null, {claim: "draftInterpretation"})]);
    const differentials = card("differentials", [general(), c.content.alternatives.map((a, n) => field(`content.alternatives.${n}.feature`, a.name[textLang === "all" ? ui : textLang], {claim: "alternatives." + n}))]);
    const teaching = card("teachingPoints", [general(), field("content.takeHome", t("takeHome"), {claim: "takeHome"}), field("content.commonPitfall", t("pitfall"), {claim: "commonPitfall"})]);
    const safety = card("safety", [field("content.nextStep", t("nextStep"), {claim: "nextStep"}), field("content.photographCannotDetermine", t("cannot")), h("h3", {}, t("helpful")), c.content.helpfulAdditionalInformation.map((_, n) => field("content.helpfulAdditionalInformation." + n)),
      h("h3", {}, t("nonspecific")), c.content.nonSpecificFindings.map((_, n) => field("content.nonSpecificFindings." + n)), h("p", {class: "note"}, t("notice"))]);
    const pmc = s.pmcid && `https://pmc.ncbi.nlm.nih.gov/articles/${s.pmcid}/`;
    const source = card("source", [h("p", {class: "article"}, h("strong", {lang: "en"}, s.title), h("br"), `${s.journal || ""} ${s.year || ""}`),
      h("p", {class: "links"}, s.doi && link("DOI " + s.doi, "https://doi.org/" + s.doi), s.pmid && link("PubMed " + s.pmid, `https://pubmed.ncbi.nlm.nih.gov/${s.pmid}/`), pmc && link(s.pmcid, pmc), !s.doi && link(t("article"), s.publicationUrl || s.articleUrl)), h("small", {}, t("online")),
      facts([[t("figure"), s.figure || "–"], [t("licence"), link(s.license, s.licenseUrl)], [t("attribution"), h("span", {lang: "en"}, c.attribution)]]), more(t("licenceEvidence"), h("blockquote", {lang: "en"}, s.licenseEvidence)),
      h("label", {class: "tick wide"}, h("input", {type: "checkbox", id: "sourceTick", checked: form.source, onchange: e => { form.source = e.target.checked; unattest(); persist(); }}), t("sourceChecked")),
      more(`${t("references")} (${c.references.length})`, h("ol", {lang: "en"}, c.references.map(x => h("li", {}, `${x.title}. ${x.journal} ${x.year}. `, x.doi && link("doi:" + x.doi, "https://doi.org/" + x.doi), x.pmid && [" · ", link("PubMed", `https://pubmed.ncbi.nlm.nih.gov/${x.pmid}/`)], h("small", {}, " " + x.use)))))]);
    const languages = card("langReview", [h("p", {class: "small"}, t("langHint")), M.LANGS.map(l => h("div", {class: "langrow"}, h("strong", {}, name(l)), h("span", {class: "chip " + ({ok: "good", pending: ""}[status.languages[l]] ?? "warn"), id: "lang-" + l}, t("l_" + status.languages[l])),
      btn(l.toUpperCase(), () => { textLang = l; caseView(); $("card-documented").scrollIntoView(); }, "link", {"aria-label": `${t("textLang")}: ${name(l)}`}),
      btn(t("langOk"), () => after(t("saved"), () => event("language", {lang: l, verdict: "ok", hash: cur.hashes[l]})), "", {id: `langOk-${l}`}), btn(t("langChange"), () => after(t("saved"), () => event("language", {lang: l, verdict: "changes", hash: cur.hashes[l]})), "", {id: `langChange-${l}`})))], {tick: false});
    const pv = status.privacy;
    const privacy = card("privacy", [h("p", {class: "note light-" + r.light}, t("light_" + r.light)), facts([[t("publicationConsent"), term(r.publicationConsent)], [t("imageConsent"), term(r.explicitImageConsent)], [t("identifiability"), term(r.identifiabilityRisk)], [t("minor"), t(c.minor ? "yes" : "no")], [t("third"), term(r.figureException)], [t("reuse"), term(r.secondaryReuse)], [t("openQuestion"), term(r.openQuestions)]]),
      h("h3", {}, t("consentText")), h("blockquote", {lang: "en"}, c.consentStatement || "–"), h("p", {}, h("span", {class: "chip " + (pv === "clear" ? "good" : pv === "pending" ? "" : "warn"), id: "privacyState"}, t("p_" + pv))),
      h("label", {}, t("privacyNote"), h("textarea", {id: "privacyNote", rows: 2, value: form.privacyNote, oninput: e => { form.privacyNote = e.target.value; persist(); }})),
      h("div", {class: "row"}, ["clear", "not_clear", "needs_evidence"].map(v => btn(t("p_" + v), () => {
        if (!form.privacyNote.trim()) { banner(t("privacyNote"), "bad"); $("privacyNote").focus(); return; }
        after(t("saved"), async () => { await event("privacy", {verdict: v, hash: cur.hashes.privacy, note: form.privacyNote.trim()}); form.privacyNote = ""; await S.setMeta(formKey(active), form); });
      }, "", {id: "privacy-" + v}))), h("small", {}, t("privacyKeep"))], {tick: false, cls: "privacy"});
    const max = {evidence: 25, image: 20, differential: 15, reasoning: 15, multilingual: 10, metadata: 10, integration: 5};
    const quality = card("quality", [h("p", {class: "score"}, h("strong", {}, String(c.quality.total)), " / 100 ", h("small", {}, t("qualityNote"))), h("table", {}, h("tbody", {}, Object.entries(max).map(([k, m]) => h("tr", {}, h("th", {scope: "row"}, t("qs_" + k)), h("td", {}, h("meter", {min: 0, max: m, value: c.quality[k], "aria-hidden": "true"})), h("td", {class: "num"}, `${c.quality[k]} / ${m}`))))),
      h("h3", {}, t("issues")), h("ul", {class: "issues"}, [...c.issues.map(term), r.openQuestions !== "none known" && term(r.openQuestions), ...Object.entries(c.claims).filter(([, x]) => x.judgement !== "supported").map(([k, x]) => `${t("evidence")} (${k.startsWith("alt") ? c.content.alternatives[+k.split(".")[1]].name[ui] : t({commonPitfall: "pitfall", nextStep: "nextStep", draftInterpretation: "interpretation"}[k])}): ${t("j_" + x.judgement)}`)].filter(Boolean).map(x => h("li", {}, x))), !c.issues.length && r.openQuestions === "none known" && h("p", {class: "small"}, t("noIssues"))], {tick: false});
    const y = window.scrollY;
    $("case").replaceChildren(title, ...notices.filter(Boolean), card("images", images()), langTabs, diagnosis, documented, interpretation, differentials, teaching, safety, source, languages, privacy, quality, flags(), history(), nav("Bottom"));
    window.scrollTo(0, y);
  }
  function flags() {
    const last = M.latest(S.events().filter(same), active, "note");
    return card("flags", [cur.status.flags.map(f => h("div", {class: "note warn"}, h("strong", {}, t("f_" + f.data.type)), " ", f.data.text, h("small", {}, ` ${f.reviewerName}, ${when(f.at)} `), btn(t("closeFlag"), () => after(t("saved"), () => event("flag_close", {flagId: f.id})), "link"))),
      h("div", {class: "row"}, h("label", {}, t("flagType"), h("select", {id: "flagType", onchange: e => { form.flagType = e.target.value; persist(); }}, M.FLAGS.map(f => h("option", {value: f, selected: f === form.flagType}, t("f_" + f))))),
        h("label", {class: "grow"}, t("flagText"), h("input", {id: "flagText", value: form.flag, oninput: e => { form.flag = e.target.value; persist(); }})),
        btn(t("addFlag"), () => { if (!form.flag.trim()) { $("flagText").focus(); return; } after(t("saved"), async () => { await event("flag", {type: form.flagType, text: form.flag.trim()}); form.flag = ""; await S.setMeta(formKey(active), form); }); }, "", {id: "addFlag"})),
      h("label", {}, t("privateNote"), h("textarea", {id: "privateNote", rows: 2, value: form.privateNote ?? last?.data.text ?? "", oninput: e => { form.privateNote = e.target.value; persist(); }})),
      btn(t("saveNote"), () => after(t("saved"), async () => { await event("note", {text: form.privateNote ?? ""}); form.privateNote = null; await S.setMeta(formKey(active), form); }), "", {id: "saveNote"})], {tick: false});
  }
  function history() {
    const {seen, clinical} = cur.status, b = cur.binding, standing = new Set(M.standing(active, seen.rows, seen.events).map(x => x.id));
    const rows = seen.rows.filter(r => r.caseId === active).map(r => ({at: r.savedAt, r})), events = seen.events.filter(e => e.caseId === active).map(e => ({at: e.at, e}));
    const who = x => seen.sealed && !same(x) ? t("someone") : M.nameOf(x);
    const list = [...rows, ...events].sort((a, b) => b.at.localeCompare(a.at));
    const show = v => typeof v === "string" ? v : JSON.stringify(v);
    return card("log", list.length ? h("ol", {class: "log", id: "log"}, list.map(({at, r, e}) => {
      if (r) {
        const ok = M.covers(b, r), diff = ok ? [] : P.differences(r.snapshot, b.earlier.snapshot), over = !standing.has(r.id);
        return h("li", {}, h("strong", {}, t({approved: "approve", approved_with_minor_corrections: "approve", changes_requested: "request", rejected: "reject"}[r.verdict] || r.verdict)), ` · ${t("version")} ${r.version} · ${r.reviewer.displayName} (${r.reviewer.professionalRole}) · ${when(at)} `, h("span", {class: "chip " + (ok && !over ? "good" : "warn")}, t(!ok ? "invalid" : over ? "superseded" : "valid")), ok && r.bundle !== b.bundle && h("span", {class: "chip warn"}, t("addedChip")),
          h("small", {}, ` ${r.reviewer.id} · ${r.session ? `${t("sessionWord")} ${r.session.id.slice(0, 8)} · ${t(r.session.independent ? "independentYes" : "independentNo")}` : t("independentUnknown")}`),
          r.requiredCorrections.length > 0 && h("ul", {}, r.requiredCorrections.map(x => h("li", {}, x))), r.reviewerNotes && h("p", {}, r.reviewerNotes),
          !ok && more(`${t("differences")} (${diff.length})`, diff.slice(0, 40).map(d => h("div", {class: "diff"}, h("code", {}, d.path), h("del", {}, show(d.before)), h("ins", {}, show(d.after))))), h("p", {class: "mono"}, r.bundle));
      }
      const d = e.data, what = {edit: () => [`${t("edit")}: ${d.path}${d.lang ? " (" + d.lang.toUpperCase() + ")" : ""}`, h("div", {class: "diff"}, h("del", {}, d.before), h("ins", {}, d.value))],
        image: () => [`${t("imageChoice")}: ${t(d.choice === "privacy" ? "privacyImage" : "caseImage")}`], flag: () => [`${t("f_" + d.type)}: ${d.text}`], flag_close: () => [t("closeFlag") + ": " + (S.events().find(x => x.id === d.flagId)?.data.text || "")],
        note: () => [t("privateNote"), h("p", {}, d.text)], language: () => [`${t("langReview")} ${name(d.lang)}: ${t("l_" + d.verdict)}`], privacy: () => [`${t("g_privacy")}: ${t("p_" + d.verdict)}`, h("p", {}, d.note)], later: () => [t("later"), d.text && h("p", {}, d.text)], resolution: () => [`${t("resolutionTitle")}: ${t("o_" + d.outcome)}`, h("p", {}, d.reason)], reopen: () => [t("reopen"), h("p", {}, d.reason)]}[e.kind]();
      return h("li", {}, what[0], h("small", {}, ` · ${who(e)} · ${when(at)}`), what.slice(1));
    })) : h("p", {id: "log"}, t("noLog")), {tick: false});
  }

  // ---- decision panel ----------------------------------------------------
  let attested = false;
  function unattest() { attested = false; const n = $("attest"); if (n) n.checked = false; }
  function scope() { const n = $("scopeCount"); if (n) n.textContent = t("scopeCount", {a: form.sections.length, b: M.SECTIONS.length}); }
  function identity() {
    const v = reviewer || {displayName: "", professionalRole: "", specialtyOrField: "", publicDisplayConsent: false};
    const input = (id, label, value, hint) => h("label", {}, label, h("input", {id, value, autocomplete: "off", required: true}), hint && h("small", {}, hint));
    const consent = h("input", {type: "checkbox", id: "revConsent", checked: v.publicDisplayConsent}), msg = h("p", {role: "alert", class: "bad-text"});
    return h("form", {id: "identity", novalidate: true, onsubmit: async e => {
      e.preventDefault();
      const displayName = $("revName").value.trim(), professionalRole = $("revRole").value.trim(), specialtyOrField = $("revField").value.trim();
      if (!displayName || !specialtyOrField) { msg.textContent = t("needIdentity"); return; }
      if (!/^(?:Physician\b|Arzt in Weiterbildung\b)/i.test(professionalRole)) { msg.textContent = t("roleHint"); return; }
      const next = {displayName, professionalRole, specialtyOrField, publicDisplayConsent: consent.checked}, people = S.meta("people") || [];
      // A stored identifier never changes with the spelling of the name.
      let id = people.find(x => M.samePerson(x, next))?.id, other = !!reviewer && !same(next);
      if (other) {
        const pick = await choose([h("p", {}, t("whoAsk", {a: reviewer.displayName, b: displayName})), h("p", {class: "small"}, t("notAuthenticated"))], [["same", t("whoSame")], ["other", t("whoOther")]]);
        if (!pick) return;
        if (pick === "same") { id = reviewer.id; other = false; }
      }
      const known = M.person(next) === "murat nasuh aras";
      id ||= known ? "reviewer-mna-001" : "reviewer-" + (await P.hash(M.reviewerId(displayName))).slice(-12);
      const first = !reviewer; await flush();
      const from = first && S.meta(formKey(active));
      reviewer = {id, ...next};
      after(t("identitySaved"), async () => {
        await S.setMeta("people", [...people.filter(x => x.id !== id || !M.samePerson(x, next)), {id, displayName}]); await S.setMeta("reviewer", reviewer);
        if (first || other) await newSession();
        if (first && hasDraft(from) && !hasDraft(S.meta(formKey(active)))) { await S.setMeta(formKey(active), from); await S.setMeta("form:-:" + active, null); }
        loadForm(active);
      });
    }}, btn(t("ownerProfile"), () => { $("revName").value = "Murat Nasuh Aras"; $("revRole").value = "Physician in dermatology specialty training"; $("revField").value = "Dermatology and Venereology — physician in specialty training"; }, "", {id: "ownerProfile"}),
      input("revName", t("name"), v.displayName), input("revRole", t("role"), v.professionalRole, t("roleHint")), input("revField", t("specialty"), v.specialtyOrField), h("label", {class: "tick wide"}, consent, t("publicConsent")), msg, h("button", {class: "btn primary", type: "submit", id: "saveIdentity"}, t("save")));
  }
  async function newSession() { session = reviewer && {id: crypto.randomUUID(), startedAt: new Date().toISOString()}; await S.setMeta("session", session); }
  async function endSession() {
    if (!await ask(h("p", {}, t("endSessionAsk")), t("endSession"))) return;
    await flush(); reviewer = null; await S.setMeta("reviewer", null); await newSession(); loadForm(active); await render(); banner(t("sessionEnded"));
  }
  function conflictBox() {
    const {split} = cur.status.clinical;
    if (!split.last || split.ok && !split.open) return null;
    const lines = split.last.map(x => h("li", {}, `${M.nameOf(x)}: ${t("o_" + M.side(x))}`, x.requiredCorrections.length > 0 && h("ul", {}, x.requiredCorrections.map(y => h("li", {}, y))), x.reviewerNotes && h("p", {}, x.reviewerNotes)));
    const outcome = h("select", {id: "resolveOutcome"}, h("option", {value: ""}, "–"), M.OUTCOMES.map(o => h("option", {value: o}, t("o_" + o)))), reason = h("textarea", {id: "resolveReason", rows: 3}), msg = h("p", {role: "alert", class: "bad-text"});
    return h("div", {class: "note warn conflict", id: "conflict"}, h("h3", {}, t("conflictTitle")), h("ul", {}, lines), split.resolution ? h("p", {id: "resolved"}, `${t("resolutionTitle")}: ${t("o_" + split.resolution.data.outcome)}. ${split.resolution.data.reason}`) : null,
      split.resolution ? h("p", {}, t(split.resolution.data.outcome === "approve" ? "resolveNext" : "resolveKept")) : [h("p", {}, t("conflictHint")), h("label", {}, t("resolveOutcome"), outcome), h("label", {}, t("resolveReason"), reason), msg,
        btn(t("resolveSave"), () => {
          if (!reviewer) return say("needIdentity");
          if (!outcome.value || !reason.value.trim()) { msg.textContent = t("resolveNeed"); return; }
          after(t("saved"), () => event("resolution", {outcome: outcome.value, reason: reason.value.trim(), decisionIds: split.last.map(x => x.id).sort(), bundle: cur.binding.bundle}));
        }, "primary", {id: "resolveSave"})]);
  }
  function panel() {
    const {c, status} = cur, V = c.confirmation.verificationCategory, stand = M.standing(active, status.seen.rows, status.seen.events).find(same), off = !!c.excluded;
    unattest();
    const missing = status.gates.filter(g => !g.ok);
    const attest = h("input", {type: "checkbox", id: "attest", onchange: e => { attested = e.isTrusted && e.target.checked; }});
    const area = (id, key, rows) => h("label", {}, t(id), h("textarea", {id, rows, value: form[key], oninput: e => { form[key] = e.target.value; unattest(); persist(); }}));
    $("panel").setAttribute("aria-label", t("decision"));
    $("panel").replaceChildren(h("section", {class: "card"}, h("header", {}, h("h2", {}, t("decision"))),
      h("details", {open: !reviewer, id: "identityBox"}, h("summary", {}, reviewer ? `${t("identity")}: ${reviewer.displayName}` : t("identity")), identity(), reviewer && btn(t("endSession"), endSession, "", {id: "endSession"})),
      h("p", {class: "small"}, reviewer && h("span", {class: "mono", id: "reviewerId"}, reviewer.id), " ", h("span", {id: "notAuth"}, t("notAuthenticated"))),
      facts([[t("required"), String(c.approvalsNeeded ?? "–")], [t("status"), h("span", {class: "state " + status.clinical.state}, t("s_" + status.clinical.state))], c.approvalsNeeded === 2 && [t("g_independence"), status.seen.sealed ? "–" : status.clinical.independence.map(x => `${x.name}: ${t(x.ok ? "yes" : "independentOpen")}`).join("; ") || "–"]]),
      conflictBox(),
      V === "D" && h("p", {class: "note warn"}, t("blockedD")), c.consentRegister.light === "RED" && h("p", {class: "note bad"}, t("blockedRed")), !cur.verified && h("p", {class: "note bad"}, t("imageFail")),
      h("p", {id: "scopeCount"}), h("label", {class: "tick wide"}, h("input", {type: "checkbox", id: "markAll", checked: form.sections.length === M.SECTIONS.length, onchange: e => { form.sections = e.target.checked ? [...M.SECTIONS] : []; document.querySelectorAll('[id^="tick-"]').forEach(x => { x.checked = e.target.checked; }); unattest(); scope(); persist(); }}), t("markAll")),
      area("corrections", "corrections", 3), area("decisionNote", "note", 2),
      h("label", {class: "tick wide"}, attest, t("attest")), more(t("attestFull"), h("p", {lang: "en", class: "small"}, P.attestationText)),
      h("div", {class: "verdicts"}, btn(t("approve"), () => decide("approved"), "approve", {id: "approve", disabled: V === "D" || !cur.verified || off}), btn(t("request"), () => decide("changes_requested"), "request", {id: "request", disabled: !cur.verified || off}), btn(t("reject"), () => decide("rejected"), "reject", {id: "reject", disabled: !cur.verified || off}),
        btn(t("later"), () => after(t("s_later"), async () => { await event("later", {text: form.note.trim()}); }), "later", {id: "later", disabled: off})),
      stand && stand.verdict && btn(t("reopen"), reopen, "link", {id: "reopen"}), h("p", {id: "decisionMessage", role: "alert", class: "bad-text"}), h("small", {id: "draftState"})),
      h("section", {class: "card"}, h("header", {}, h("h2", {}, t("gates"))), h("ul", {class: "gates", id: "gates"}, status.gates.map(g => h("li", {class: g.ok ? "ok" : "no", data: {gate: g.key, ok: String(g.ok)}}, h("span", {"aria-hidden": "true"}, g.ok ? "✓" : "–"), t("g_" + g.key), g.detail && h("small", {}, " " + g.detail), !g.ok && g.fixed && h("small", {}, " · " + t("fixedGate"))))),
        h("p", {id: "readiness", class: "note"}, missing.length ? t("notReady", {a: missing.length}) : t("ready"))));
    scope();
  }
  function say(key) { const n = $("decisionMessage"); n.textContent = t(key); n.scrollIntoView({block: "nearest"}); }
  async function reopen() {
    const box = h("textarea", {id: "reopenReason", rows: 3});
    if (await ask(h("label", {}, t("reopenReason"), box), t("reopen"))) {
      if (!box.value.trim()) { say("reopenReason"); return; }
      after(t("s_reopened"), () => event("reopen", {reason: box.value.trim()}));
    }
  }
  async function decide(verdict) {
    if (!reviewer) { $("identityBox").open = true; $("revName").focus(); return say("needIdentity"); }
    const corrections = form.corrections.split("\n").map(x => x.trim()).filter(Boolean), approve = verdict === "approved";
    if (approve) {
      if (cur.c.confirmation.verificationCategory === "D") return say("blockedD");
      if (cur.status.flags.length) return say("openFlags");
      if (form.sections.length < M.SECTIONS.length) return say("needSections");
      if (!form.source) return say("needSource");
      if (corrections.length) return say("openCorrections");
      const mine = cur.status.clinical.current.find(x => same(x) && P.approvals.includes(x.verdict));
      if (mine && mine.bundle === cur.binding.bundle) return say(cur.c.approvalsNeeded > 1 ? "sameReviewer" : "alreadyApproved");
    } else {
      if (!form.sections.length) return say("needOne");
      if (!corrections.length) return say("needCorrections");
    }
    if (!attested) return say("needAttest");
    if (cur.c.excluded) return say("excludedNote");
    const rows = S.rows().filter(r => r.caseId === active), {earlier, ...b} = cur.binding;
    if (!session) await newSession();
    // Independent = no other person's decision on this case was visible in this profile before this one.
    const mark = {id: session.id, startedAt: session.startedAt, independent: !cur.status.seen.rows.some(r => r.caseId === active && !same(r))};
    after(t("savedDecision"), async () => {
      await S.decide({caseId: active, fingerprint: b.fingerprint, bundle: b.bundle, snapshot: b.snapshot, reviewer: {...reviewer}, reviewDate: P.today(), reviewedSections: [...form.sections], supplementalSections: [],
        evidenceSourcesChecked: form.source ? [...b.snapshot.evidence] : [], verdict, requiredCorrections: corrections, reviewerNotes: form.note.trim(), attestationVersion: P.attestationVersion, attestationText: P.attestationText, provenance: "human-submitted", session: mark}, b, P.heads(rows));
      form = blankForm(); await S.setMeta(formKey(active), form);
    });
  }

  // ---- export and import -------------------------------------------------
  function download(nameText, body, type) {
    const url = URL.createObjectURL(new Blob([body], {type}));
    const a = h("a", {href: url, download: nameText}); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  const fileStamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
  async function exportAll() {
    await flush(); await S.refresh();
    const clinical = S.rows(), events = S.events(), candidates = [];
    // Full private history stays in the file; candidates are only approvals of cases that pass every check and the current production rule.
    for (const c of D.cases) {
      const now = cache.get(c.caseId), st = statusOf(c);
      if (!c.confirmation.meetsCurrentProductionRule || st.gates.some(g => !g.ok)) continue;
      for (const row of st.clinical.current.filter(r => P.approvals.includes(r.verdict))) { try { candidates.push(P.candidate(row, M.bindingFor(now.binding, row))); } catch { /* no public consent or local-only verdict */ } }
    }
    const pack = {format: M.FORMAT, package: D.package, exportedAt: new Date().toISOString(), exportedBy: reviewer?.displayName || null, notice: "Private clinician review data. Do not publish.", identityAssurance: "Reviewer names and IDs were typed on the local computer. They are self-declared and not independently authenticated.", clinical, events, productionCandidates: candidates};
    download(`docutis-review-export-${fileStamp()}.json`, JSON.stringify(pack, null, 1), "application/json");
    banner(t("exported", {a: clinical.length, b: events.length}));
  }
  function exportCsv() {
    const q = v => `"${String(v ?? "").replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`;
    const rows = [["case_id", t("diagnosis"), t("queue"), t("g_verification"), t("g_consent"), t("status"), t("required"), "TR", "DE", "EN", t("g_privacy"), t("g_flags"), t("gates")]];
    ordered.forEach(c => { const s = statusOf(c), m = s.gates.filter(g => !g.ok); rows.push([c.caseId, cache.get(c.caseId).c.diagnosis[ui], c.queue, c.confirmation.verificationCategory, c.consentRegister.light, t("s_" + s.clinical.state), `${s.clinical.approvals}/${c.approvalsNeeded ?? "-"}`, ...M.LANGS.map(l => t("l_" + s.languages[l])), t("p_" + s.privacy), s.flags.length, m.map(g => t("g_" + g.key)).join(", ")]); });
    download(`docutis-review-summary-${fileStamp()}.csv`, "\ufeff" + rows.map(r => r.map(q).join(";")).join("\r\n"), "text/csv");
  }
  async function importFile(e) {
    const file = e.target.files[0]; e.target.value = "";
    if (!file) return;
    let plan;
    try { plan = await M.plan(JSON.parse(await file.text()), {rows: S.rows(), events: S.events()}, byId); }
    catch { banner(t("importFail"), "bad"); return; }
    const n = {a: plan.rows.length, b: plan.events.length, c: plan.same, d: plan.rejected.length};
    const bad = plan.rejected.length ? h("ul", {}, plan.rejected.slice(0, 8).map(r => h("li", {}, `${r.caseId}: ${r.reason}`))) : "";
    if (!n.a && !n.b) { banner(t("importNothing", n), n.d ? "bad" : "ok"); return; }
    if (!await ask([h("p", {}, t("importPlan", n)), bad], t("confirm"))) return;
    try { await S.merge(plan); await recompute(); await render(); banner(t("imported", n)); } catch (x) { banner(errorText(x), "bad"); }
  }

  function choose(body, options) {
    return new Promise(done => {
      const box = $("ask"), finish = v => { box.onclose = null; if (box.open) box.close(); done(v); };
      box.replaceChildren(...body, h("div", {class: "row"}, options.map(([v, l]) => btn(l, () => finish(v), "", {id: "pick-" + v})), btn(t("cancel"), () => finish(null), "link")));
      box.onclose = () => done(null); box.showModal();
    });
  }
  function loadForm(id) { form = {...blankForm(), ...(S.meta(formKey(id)) || {})}; openEditor = form.editor; }
  // Decisions from earlier packages: which still count, which got additional evidence, which need another look.
  function report(extra = []) {
    const list = M.migration(D.cases, c => ({...statusOf(c).seen, binding: cache.get(c.caseId).binding})), box = $("ask");
    const group = kind => { const l = list.filter(x => x.kind === kind); return h("section", {data: {kind, n: String(l.length)}}, h("h3", {}, `${t("m_" + kind)}: ${l.length}`), l.length > 0 && h("ul", {}, l.map(x => h("li", {}, btn(`${x.caseId} · ${byId.get(x.caseId).diagnosis[ui]}`, () => { box.close(); view = "all"; open(x.caseId, true); }, "link"), ` ${x.name}, ${when(x.at)}`, x.paths.length > 0 && h("small", {}, " · " + x.paths.slice(0, 6).join(", ")))))); };
    box.onclose = null;
    box.replaceChildren(h("h2", {}, t("reportBtn")), ...extra, h("div", {id: "report"}, ["kept", "added", "again", "archived"].map(group)), h("p", {class: "small"}, t("reportNote")), h("div", {class: "row"}, btn(t("close"), () => box.close(), "primary", {id: "reportClose"})));
    box.showModal();
  }
  // One-way copy from the store of an earlier package. Every record passes the same checks as an imported file.
  async function adopt() {
    const old = await S.earlier(); if (!old) return null;
    const plan = await M.plan({format: M.FORMATS[0], clinical: old.clinical, events: old.events}, {rows: S.rows(), events: S.events()}, byId);
    if (plan.rows.length || plan.events.length) await S.merge(plan);
    if (!S.meta("adopted")) {
      for (const k of ["reviewer", "ui", "textLang", "view", "last"]) if (old.meta[k] != null && S.meta(k) == null) await S.setMeta(k, old.meta[k]);
      const id = old.meta.reviewer?.id || "-";
      for (const [k, v] of Object.entries(old.meta)) if (k.startsWith("form:") && v) await S.setMeta(`form:${id}:${k.slice(5)}`, v);
      if (old.meta.reviewer) await S.setMeta("people", [{id, displayName: old.meta.reviewer.displayName}]);
      await S.setMeta("adopted", new Date().toISOString());
    }
    return {a: plan.rows.length, b: plan.events.length, d: plan.rejected.length};
  }
  async function recompute() { for (const c of D.cases) await summary(c); }
  function all() { caseView(); panel(); header(); queue(); }
  try { await S.open(); storageOk = true; } catch { /* reported below */ }
  if (!storageOk) { $("case").replaceChildren(h("p", {class: "note bad", id: "storageFail"}, t("storageFail"))); return; }
  let adopted = null, adoptError = false;
  try { adopted = await adopt(); } catch (e) { adoptError = true; console.warn(e); await S.refresh(); }
  session = S.meta("session");
  ui = S.meta("ui") || "tr"; textLang = S.meta("textLang") || "tr"; reviewer = S.meta("reviewer"); view = S.meta("view") || "first";
  await recompute();
  const last = S.meta("last"), resumed = byId.has(last) && last;
  const draft = resumed && hasDraft(S.meta(formKey(last)));
  if (resumed && !visible().some(c => c.caseId === last)) view = "all";
  await open(resumed || ordered[0].caseId);
  if (resumed) banner(t(draft ? "resumed" : "resumedCase", {a: `${last} – ${cur.c.diagnosis[ui]}`}));
  if (adoptError) banner(t("adoptFail"), "bad");
  else if (adopted && (adopted.a || adopted.b || adopted.d)) { banner(t("adopted", adopted), adopted.d ? "warn" : "ok"); if (adopted.a) report([h("p", {}, t("adopted", adopted))]); }
  document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
  document.documentElement.dataset.ready = cryptoMode;
})().catch(e => { document.getElementById("case").textContent = "Error: " + e.message; console.error(e); });
