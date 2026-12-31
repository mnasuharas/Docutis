/* Rendering only. All decisions come from the engine; nothing that reveals a solution enters the DOM before the learner commits. */
import { strings } from "./strings.mjs";
export function mount(api, doc, { storageKey = "docutis-therapy-v1" } = {}) {
  const root = doc.documentElement, win = doc.defaultView, $ = s => doc.querySelector(s);
  const store = { read() { try { return JSON.parse(win.localStorage.getItem(storageKey)) || {}; } catch { return {}; } }, write(v) { try { win.localStorage.setItem(storageKey, JSON.stringify(v)); } catch { /* private mode: keep going without storage */ } } };
  const saved = store.read();
  const LANGS = ["de", "tr", "en"];
  let lang = LANGS.includes(saved.lang) ? saved.lang : LANGS.includes((win.navigator.language || "").slice(0, 2)) ? win.navigator.language.slice(0, 2) : "de";
  let done = saved.done && typeof saved.done === "object" ? saved.done : {};
  let picks = [], session = null, sessionId = null, view = {}, medFilter = "all", query = "";
  const persist = () => store.write({ ...store.read(), lang, done, ...(theme ? { theme } : {}) });
  let theme = ["light", "dark"].includes(saved.theme) ? saved.theme : null;
  if (theme) root.dataset.theme = theme;

  const t = k => strings[lang][k] ?? k;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tx = n => esc(n[lang]);
  /* claim text plus a source button; statements without a source stay plain */
  const cl = n => tx(n) + (n.refs?.length ? ` <button type="button" class="ref" data-refs="${esc(n.refs.map(r => `${r.source}@${r.locator}`).join("|"))}"${n.basis === "calculated" ? " data-calc" : ""} aria-label="${esc(t("sourceFor"))}">${esc(t("source"))}</button>` : "");
  const list = (items, cls = "") => `<ul class="points ${cls}">${items.map(i => `<li>${cl(i)}</li>`).join("")}</ul>`;
  const sec = (k, body) => body ? `<h2>${esc(t(k))}</h2>${body}` : "";
  const fold = (k, body, open) => body ? `<details${open ? " open" : ""}><summary>${esc(t(k))}</summary><div class="in">${body}</div></details>` : "";
  const tag = (cls, label) => `<span class="tag t-${cls}">${esc(label)}</span>`;
  const row = (href, label, meta = "") => `<li><a class="row" href="#${href}"><span>${label}</span>${meta ? `<span class="meta">${meta}</span>` : ""}</a></li>`;
  const back = (href, k) => `<a class="back" href="#${href}">← ${esc(t(k))}</a>`;
  const cap = v => v.charAt(0).toLocaleUpperCase(lang) + v.slice(1);
  const foot = x => `<p class="small muted">${esc(cap(t("status")))}. ${esc(t("verified"))} ${esc(x.verified)}. ${esc(t("generalNote"))}</p>`;
  const notice = () => `<p class="notice">${esc(t("notice"))}</p>`;
  const exMeta = id => done[id] ? esc(t("doneMark")) : "";
  const titleOf = id => { const k = id.slice(0, 2); return k === "tf" ? api.getTreatmentFailureExercise(id)?.title : k === "td" ? api.getDecisionExercise(id)?.title : api.getComparison(id)?.title; };
  const exRows = ids => `<ul class="rows">${ids.map(id => row(id, tx(titleOf(id)), exMeta(id))).join("")}</ul>`;

  const pages = {
    therapy() {
      const groups = ["face", "eczema", "psoriasis", "infection", "urticaria"], all = api.list("condition").map(api.getConditionTherapy);
      const block = g => `<div><h2 class="grp">${esc(t("grp_" + g))}</h2><ul class="rows">${all.filter(x => x.group === g).map(x => row("c-" + x.id, tx(x.name), `${x.options.length} ${esc(t("options"))}`)).join("")}</ul></div>`;
      const count = Object.keys(done).length;
      return `<h1>${esc(t("tagline"))}</h1>${notice()}<label class="search"><span>${esc(t("searchLabel"))}</span><input type="search" id="q" autocomplete="off" spellcheck="false" value="${esc(query)}"></label><div id="hits" aria-live="polite"></div>
        <div id="browse"><div class="cols"><div>${["face", "eczema", "psoriasis"].map(block).join("")}</div><div>${["infection", "urticaria"].map(block).join("")}<h2 class="grp">${esc(t("lessons"))}</h2><ul class="rows">${row("master", esc(t("master")), "18 + 10")}${row("progress", esc(t("progress")), String(count))}</ul></div></div></div>`;
    },
    meds() {
      const all = api.list("medication").map(api.getMedication).sort((a, b) => a.inn[lang].localeCompare(b.inn[lang], lang));
      const shown = all.filter(m => medFilter === "all" || m.route === medFilter);
      return `<h1>${esc(t("navMeds"))}</h1><div class="chips" role="group" aria-label="${esc(t("filterRoute"))}">${["all", "topical", "oral", "subcutaneous"].map(r => `<button type="button" data-filter="${r}" aria-pressed="${medFilter === r}">${esc(t(r))}</button>`).join("")}</div><ul class="rows">${shown.map(m => row("m-" + m.id, `${tx(m.inn)}<br><small class="muted">${tx(m.cls)}</small>`, esc(t(m.supply)))).join("")}</ul>`;
    },
    failure() { return `<h1>${esc(t("failTitle"))}</h1><p>${esc(t("failIntro"))}</p>${notice()}${exRows(api.list("failure"))}`; },
    decide() { return `<h1>${esc(t("decideTitle"))}</h1><p>${esc(t("decideIntro"))}</p>${notice()}${exRows(api.list("decision"))}`; },
    master() { return `${back("therapy", "navTherapy")}<h1>${esc(t("master"))}</h1><p>${esc(t("masterIntro"))}</p><div class="cols"><div><h2>${esc(t("lessons"))}</h2><ul class="rows">${api.list("topic").map(id => row("t-" + id, tx(api.getTopic(id).title))).join("")}</ul></div><div><h2>${esc(t("comparisons"))}</h2>${exRows(api.list("comparison"))}</div></div>`; },
    progress() {
      const ids = Object.keys(done).filter(titleOf);
      return `${back("therapy", "navTherapy")}<h1>${esc(t("progress"))}</h1><p class="muted">${esc(t("progressNote"))}</p>${ids.length ? `<ul class="rows">${ids.map(id => row(id, tx(titleOf(id)), done[id].v ? tag(done[id].v, t("v_" + done[id].v)) : "")).join("")}</ul><div class="actions"><button type="button" class="btn" data-clear>${esc(t("clear"))}</button></div>` : `<p>${esc(t("progressEmpty"))}</p>`}`;
    },
  };
  function condition(id) {
    const x = api.getConditionTherapy(id); if (!x) return null;
    const rel = api.getRelated(id), ex = [...rel.failures, ...rel.decisions];
    const opts = x.options.map(o => `<div class="opt"><div><h3><a href="#m-${o.med}">${tx(o.name)}</a></h3><div class="meta"><b>${esc(t("role_" + o.role))}</b><span>${esc(t(o.route))}, ${esc(t(o.supply))}</span>${tag(o.licence, t("st_" + o.licence))}</div></div><label class="pick"><input type="checkbox" data-pick="${o.med}"${picks.includes(o.med) ? " checked" : ""} aria-label="${esc(t("compareSel"))}: ${tx(o.name)}"></label><p class="why">${cl(o.why)}</p></div>`).join("");
    const d = x.doc, docu = `<p class="small muted">${esc(t("docuNote"))}</p><dl class="fields docu">${["befund", "beurteilung", "therapie", "aufklaerung", "procedere"].map(k => `<div><dt>${esc(t(k))}</dt><dd lang="de">${esc(d[k])}</dd></div>`).join("")}</dl>`;
    return `${back("therapy", "navTherapy")}<h1>${tx(x.name)}</h1><p><b>${esc(t("goal"))}:</b> ${cl(x.goal)}</p>
      ${sec("therapy", `<p class="small muted">${esc(t("compareHint"))} ${esc(t("statusHelp"))}</p>${opts}<div class="actions"><button type="button" class="btn" data-compare="${id}">${esc(t("compareNow"))}</button></div><p class="msg" id="msg" role="status"></p>`)}
      ${fold("assess", list(x.assess), true)}${fold("avoid", list(x.avoid, "avoid"), true)}${x.nonDrug ? fold("nonDrug", list(x.nonDrug)) : ""}${fold("monitor", list([...x.monitor, x.followUp]))}${fold("fail", list(x.fail))}${fold("reconsider", list(x.reconsider))}${x.differences ? fold("differences", list(x.differences)) : ""}${fold("practice", list(x.practice))}${fold("docu", docu)}${x.gaps ? fold("gaps", `<p>${tx(x.gaps)}</p>`) : ""}${fold("sources", evidence(id))}
      ${ex.length ? sec("relatedEx", exRows(ex)) : ""}${foot(x)}`;
  }
  const evidence = id => `<ul class="points">${api.getEvidence(id).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a><br><span class="small muted">${esc(s.locators.join("; "))}. ${esc(t("published"))} ${esc(s.date)}${s.state !== "current" ? `, ${esc(t(s.state))}` : ""}</span></li>`).join("")}</ul>`;
  function medication(id) {
    const m = api.getMedication(id); if (!m) return null;
    const field = k => m[k] ? `<div><dt>${esc(t("f_" + k))}</dt><dd>${cl(m[k])}</dd></div>` : "";
    const dl = ks => { const b = ks.map(field).join(""); return b ? `<dl class="fields">${b}</dl>` : ""; };
    const uses = `<dl class="fields">${m.uses.map(u => `<div><dt><a href="#c-${u.condition}">${tx(api.getConditionTherapy(u.condition).name)}</a></dt><dd>${tag(u.status, t("st_" + u.status))}<br>${cl(u.note)}</dd></div>`).join("")}</dl>`;
    const rel = api.getRelated(id), ex = [...rel.failures, ...rel.decisions, ...rel.comparisons];
    return `${back("meds", "navMeds")}<h1>${tx(m.inn)}</h1><p class="muted">${tx(m.cls)}, ${esc(t(m.route))}, ${esc(t(m.supply))}${m.potency ? `, ${esc(t("potency"))} ${esc(m.potency)}` : ""}</p>${m.partial ? `<div class="key"><p>${esc(t("partial"))}</p></div>` : ""}
      ${sec("safety", dl(["contra", "caution", "interactions", "preg", "lact", "renal", "hepatic", "baseline", "monitoring", "aeCommon", "aeSerious", "stop"]))}${sec("f_uses", uses)}${sec("use", dl(["forms", "dose", "apply", "duration", "response", "paed", "escalate", "counsel"]))}${sec("background", dl(["mech", "regulatory"]))}
      <p class="small muted">${esc(t("notStated"))}</p>${fold("sources", evidence(id))}${ex.length ? sec("relatedEx", exRows(ex)) : ""}${foot(m)}`;
  }
  function topic(id) {
    const x = api.getTopic(id); if (!x) return null; const ids = api.list("topic"), n = ids[ids.indexOf(id) + 1], ex = api.list("comparison").filter(c => api.getComparison(c).topic === id);
    return `${back("master", "master")}<h1>${tx(x.title)}</h1>${list(x.points)}<div class="key"><h3>${esc(t("pitfall"))}</h3><p>${cl(x.pitfall)}</p></div>${x.meds ? `<ul class="rows">${x.meds.map(m => row("m-" + m, tx(api.getMedication(m).inn))).join("")}</ul>` : ""}${ex.length ? sec("comparisons", exRows(ex)) : ""}${n ? `<div class="actions"><a class="btn" href="#t-${n}">${tx(api.getTopic(n).title)} →</a></div>` : ""}${foot(x)}`;
  }
  function compareView() {
    const [cid, ids] = [view.condition, view.ids], c = api.getConditionTherapy(cid), ms = api.compare(ids, cid);
    const rows = ["dose", "duration", "response", "contra", "preg", "baseline", "monitoring", "aeCommon"];
    const cell = (m, h) => `<td data-name="${tx(m.name)}">${h}</td>`;
    return `${back("c-" + cid, "back")}<h1>${esc(t("compareTitle"))}</h1><p class="muted">${tx(c.name)}</p><div class="cmp"><table><thead><tr><th></th>${ms.map(m => `<th scope="col"><a href="#m-${m.id}">${tx(m.name)}</a></th>`).join("")}</tr></thead><tbody><tr><th scope="row">${esc(t("f_uses"))}</th>${ms.map(m => cell(m, m.use ? tag(m.use.status, t("st_" + m.use.status)) : esc(t("noData")))).join("")}</tr>${rows.map(k => `<tr><th scope="row">${esc(t("f_" + k))}</th>${ms.map(m => cell(m, m[k] ? cl(m[k]) : `<span class="muted">${esc(t("noData"))}</span>`)).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  /* exercises */
  const start = id => { if (sessionId !== id) { sessionId = id; view = {}; session = id.startsWith("tf") ? api.startFailureSession(id) : id.startsWith("td") ? api.startDecisionSession(id) : null; } };
  const asks = (items, asked) => `<h2>${esc(t("ask"))}</h2><p class="small muted">${esc(t("askHint"))}</p><div class="asks">${items.map(a => `<div><button type="button" class="btn" data-ask="${a.id}" aria-expanded="${!!asked[a.id]}">${tx(a.q)}</button>${asked[a.id] ? `<p class="ans">${tx(asked[a.id])}</p>` : ""}</div>`).join("")}</div>`;
  const feedback = (options, mine) => options.map(o => `<div class="fb${o.id === mine ? " mine" : ""}"><div class="head">${tag(o.verdict, t("v_" + o.verdict))}<b>${tx(o.label)}</b>${o.id === mine ? `<span class="small muted">${esc(t("yours"))}</span>` : ""}</div><p>${cl(o.why)}</p></div>`).join("");
  const ending = (id, kind) => { const ids = api.list(kind), n = ids[(ids.indexOf(id) + 1) % ids.length], home = { failure: "failure", decision: "decide", comparison: "master" }[kind]; return `<div class="actions"><a class="btn primary" href="#${n}">${esc(t("next"))}</a><button type="button" class="btn" data-again>${esc(t("again"))}</button><a class="btn" href="#${home}">${esc(t("toList"))}</a></div><p class="small muted" style="margin-top:1rem">${esc(cap(t("status")))}. ${esc(t("generalNote"))}</p>`; };
  const complete = (id, v) => { done[id] = { v }; persist(); };

  function failure(id) {
    const x = api.getTreatmentFailureExercise(id); if (!x) return null; start(id);
    const st = session.state, asked = view.asked || {};
    let h = `${back("failure", "failTitle")}<h1>${tx(x.title)}</h1><div class="split"><section class="case"><h3>${esc(t("complaint"))}</h3><p>${tx(x.complaint)}</p><h3>${esc(t("prescribed"))}</h3><p>${tx(x.prescribed)}</p><h3>${esc(t("course"))}</h3><ul class="time">${x.timeline.map(e => `<li><b>${esc(t("day"))} ${e.day}</b><span>${tx(e.text)}</span></li>`).join("")}</ul><h3>${esc(t("exam"))}</h3><p>${tx(x.exam)}</p></section><div>${asks(x.ask, asked)}`;
    if (st.stage === "gather") h += `<form id="commit"><fieldset><legend>${esc(t("explain"))}</legend>${x.hypotheses.map(o => `<label class="choice"><input type="radio" name="hyp" value="${o.id}"${view.hyp === o.id ? " checked" : ""}><span>${tx(o.label)}</span></label>`).join("")}</fieldset><fieldset><legend>${esc(t("culprit"))}</legend>${["process", "drug"].map(p => `<label class="choice"><input type="radio" name="proc" value="${p}"${view.proc === p ? " checked" : ""}><span>${esc(t("c_" + p))}</span></label>`).join("")}</fieldset><button class="btn primary">${esc(t("commit"))}</button><p class="msg" id="msg" role="status"></p></form>`;
    else {
      const r = view.result;
      h += `<section id="res" tabindex="-1"><div class="key"><h3>${esc(t("causeTitle"))}</h3><p>${tx(r.cause)}</p></div><p>${esc(r.processRight ? t("processRight") : t("processWrong"))} ${r.processRight ? "" : esc(t("w_" + (st.process === "drug" ? "process" : "drug")))}</p>${r.missed.map(m => `<p><b>${esc(t("missed"))}:</b> ${tx(m.q)}</p>`).join("")}${r.hypotheses.map(o => `<div class="fb${o.id === st.hypothesis ? " mine" : ""}"><div class="head">${tag(o.fit, t("fit_" + o.fit))}<b>${tx(o.label)}</b>${o.id === st.hypothesis ? `<span class="small muted">${esc(t("yours"))}</span>` : ""}</div><p>${cl(o.why)}</p></div>`).join("")}</section>`;
      if (st.stage === "decide") h += `<fieldset><legend>${tx(x.decision.q)}</legend>${x.decision.options.map(o => `<button type="button" class="choice" data-decide="${o.id}">${tx(o.label)}</button>`).join("")}</fieldset>`;
      else { const d = view.decided; h += `<section id="end" tabindex="-1"><h2>${tx(x.decision.q)}</h2><p class="small muted">${esc(t("multiOk"))}</p>${feedback(d.options, st.decision)}<h2>${esc(t("counterfactual"))}</h2><p><i>${tx(d.counterfactual.change)}</i></p><p>${cl(d.counterfactual.effect)}</p><div class="key"><h3>${esc(t("lesson"))}</h3><p>${cl(d.lesson)}</p></div>${ending(id, "failure")}</section>`; }
    }
    return h + "</div></div>";
  }
  function decision(id) {
    const x = api.getDecisionExercise(id); if (!x) return null; start(id);
    const st = session.state, asked = view.asked || {}, log = view.log || [];
    let h = `${back("decide", "decideTitle")}<h1>${tx(x.title)}</h1><div class="split"><section class="case"><h3>${esc(t("scene"))}</h3><p>${tx(x.scene)}</p></section><div>${asks(x.info, asked)}`;
    log.forEach((l, i) => { h += `<section${i === log.length - 1 && !view.tried ? ' id="res" tabindex="-1"' : ""}><h2>${esc(t("stepOf"))} ${i + 1}: ${tx(l.q)}</h2>${feedback(l.options, l.mine)}</section>`; });
    if (st.stage !== "done") { const s = session.current(); h += `<fieldset id="step" tabindex="-1"><legend>${esc(t("stepOf"))} ${log.length + 1}: ${tx(s.q)}</legend>${s.options.map(o => { const tr = view.tried?.[o.id]; return `<button type="button" class="choice" data-choose="${o.id}"${tr ? " disabled" : ""}>${tx(o.label)}</button>${tr ? `<div class="fb mine"><div class="head">${tag(tr.verdict, t("v_" + tr.verdict))}</div><p>${cl(tr.why)}</p></div>` : ""}`; }).join("")}</fieldset><p class="msg" id="msg" role="status"></p>`; }
    else h += `<div class="key"><h3>${esc(t("lesson"))}</h3><p>${cl(view.lesson)}</p></div>${ending(id, "decision")}`;
    return h + "</div></div>";
  }
  function comparison(id) {
    const x = api.getComparison(id); if (!x) return null; start(id);
    let h = `${back("master", "master")}<h1>${tx(x.title)}</h1><div class="split"><section class="case"><h3>${esc(t("scene"))}</h3><p>${tx(x.scene)}</p></section><div>`;
    if (!view.mine) h += `<form id="cmpform"><fieldset style="margin-top:0"><legend>${esc(t("decideNow"))}</legend>${x.options.map(o => `<label class="choice"><input type="radio" name="opt" value="${o.id}"${view.opt === o.id ? " checked" : ""}><span>${tx(o.label)}</span></label>`).join("")}</fieldset><label class="search"><span>${esc(t("justify"))}</span><textarea name="why" maxlength="400">${esc(view.text || "")}</textarea><small class="muted">${esc(t("justifyHint"))}</small></label><button class="btn primary">${esc(t("reveal"))}</button><p class="msg" id="msg" role="status"></p></form>`;
    else h += `<section id="res" tabindex="-1">${view.text ? `<h3>${esc(t("justify"))}</h3><p class="ans">${esc(view.text)}</p>` : ""}<h2 style="margin-top:.5rem">${esc(t("allOptions"))}</h2><p class="small muted">${esc(t("multiOk"))}</p>${feedback(x.options, view.mine)}</section>${ending(id, "comparison")}`;
    return h + "</div></div>";
  }
  /* routing */
  const hash = () => { try { return decodeURIComponent(win.location.hash.slice(1)); } catch { return ""; } };
  function resolve(h) {
    if (!h) return [pages.therapy(), "therapy"];
    if (Object.hasOwn(pages, h)) return [pages[h](), { master: "therapy", progress: "therapy" }[h] || h];
    if (h === "compare") return view.ids ? [compareView(), "therapy"] : [pages.therapy(), "therapy"];
    if (h.startsWith("c-")) return [condition(h.slice(2)), "therapy"];
    if (h.startsWith("m-")) return [medication(h.slice(2)), "meds"];
    if (h.startsWith("t-")) return [topic(h.slice(2)), "therapy"];
    if (/^tf-\d\d$/.test(h)) return [failure(h), "failure"];
    if (/^td-\d\d$/.test(h)) return [decision(h), "decide"];
    if (/^tv-\d\d$/.test(h)) return [comparison(h), "therapy"];
    return [null, "therapy"];
  }
  function render({ focus, keep } = {}) {
    const y = win.scrollY, [html, area] = resolve(hash());
    root.lang = lang;
    $("#app").innerHTML = `<a class="skip" href="#main" data-skip>${esc(t("skip"))}</a><header class="top"><div class="wrap"><a class="brand" href="#therapy">Docutis<small>${esc(t("appTitle"))}</small></a><div class="langs" role="group" aria-label="${esc(t("lang"))}">${LANGS.map(l => `<button type="button" data-lang="${l}" lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join("")}</div><button type="button" class="iconbtn" data-theme-toggle aria-label="${esc(t("theme"))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg></button></div></header>
      <nav class="main" aria-label="${esc(t("nav"))}"><ul>${[["therapy", "navTherapy"], ["meds", "navMeds"], ["failure", "navFailureShort"], ["decide", "navDecide"]].map(([h, k]) => `<li><a href="#${h}"${h === area ? ' aria-current="page"' : ""}>${esc(t(k))}</a></li>`).join("")}</ul></nav>
      <main id="main" class="wrap" tabindex="-1">${html ?? `<h1>${esc(t("notFound"))}</h1><p><a href="#therapy">${esc(t("home"))}</a></p>`}</main><dialog id="src" aria-labelledby="srch"></dialog>`;
    doc.title = `${doc.querySelector("main h1")?.textContent || ""} · Docutis ${t("appTitle")}`;
    if (query && $("#q")) hits();
    if (keep) win.scrollTo({ top: y, behavior: "instant" });
    if (focus) { const e = $(focus); if (e) { e.focus({ preventScroll: true }); e.scrollIntoView({ block: "start" }); } }
  }
  function hits() {
    const r = api.search(query, lang), box = $("#hits"), on = query.trim().length >= 2;
    $("#browse").hidden = on;
    box.innerHTML = !on ? "" : r.length ? `<p class="grp">${esc(t("results"))}: ${r.length}</p><ul class="rows">${r.map(x => row({ condition: "c-", medication: "m-", topic: "t-" }[x.kind] + x.id, esc(x.label), esc(t({ condition: "navTherapy", medication: "navMeds", topic: "lessons" }[x.kind])))).join("")}</ul>` : `<p>${esc(t("searchNone"))}</p>`;
  }
  function showSources(btn) {
    const d = $("#src");
    d.innerHTML = `<h2 id="srch">${esc(t("sources"))}</h2>${"calc" in btn.dataset ? `<p>${esc(t("calcNote"))}</p>` : ""}${btn.dataset.refs.split("|").map(r => { const i = r.indexOf("@"), s = api.getEvidence(r.slice(0, i))[0]; return `<div class="src"><p><b>${esc(s.title)}</b></p><p>${esc(t("locator"))}: ${esc(r.slice(i + 1))}</p><p class="small muted">${esc(s.publisher)}. ${esc(t("published"))} ${esc(s.date)}${s.validUntil ? `, ${esc(t("validUntil"))} ${esc(s.validUntil)}` : ""}${s.state !== "current" ? ` (${esc(t(s.state))})` : ""}, ${esc(t("accessed"))} ${esc(s.accessed)}. ${esc(t("region"))}: ${esc(s.region)}. ${esc(t("scope"))}: ${esc(t("scope_" + s.scope))}.</p>${s.limits ? `<p class="small muted" lang="de">${esc(s.limits)}</p>` : ""}<p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(t("openSource"))}</a></p></div>`; }).join("")}<form method="dialog"><button class="btn">${esc(t("close"))}</button></form>`;
    d.showModal();
  }
  const msg = s => { const m = $("#msg"); if (m) m.textContent = s; };
  doc.addEventListener("click", e => {
    const b = e.target.closest("button, a, input"); if (!b) { if (e.target.id === "src") e.target.close(); return; }
    const d = b.dataset;
    if ("skip" in d) { e.preventDefault(); $("#main").focus(); }
    else if (d.lang) { saveChoices(); lang = d.lang; persist(); render({ keep: true }); $(`[data-lang="${lang}"]`).focus({ preventScroll: true }); }
    else if ("themeToggle" in d) { const dark = theme ? theme === "dark" : root.dataset.theme ? root.dataset.theme === "dark" : win.matchMedia("(prefers-color-scheme: dark)").matches; theme = dark ? "light" : "dark"; root.dataset.theme = theme; persist(); }
    else if (d.refs) showSources(b);
    else if (d.filter) { medFilter = d.filter; render({ keep: true }); $(`[data-filter="${medFilter}"]`).focus({ preventScroll: true }); }
    else if ("clear" in d) { done = {}; persist(); render({ focus: "#main" }); }
    else if (d.pick) { if (b.checked) { if (picks.length === 3) { b.checked = false; msg(t("compareHint")); return; } picks.push(d.pick); } else picks = picks.filter(p => p !== d.pick); msg(""); }
    else if (d.compare) { if (picks.length < 2) return msg(t("compareHint")); sessionId = null; view = { condition: d.compare, ids: [...picks] }; win.location.hash = "compare"; }
    else if (d.ask) { view.asked = { ...view.asked, [d.ask]: view.asked?.[d.ask] || session.ask(d.ask) }; saveChoices(); render({ keep: true }); $(`[data-ask="${d.ask}"]`).focus({ preventScroll: true }); }
    else if (d.decide) { view.decided = session.decide(d.decide); complete(sessionId, view.decided.verdict); render({ focus: "#end" }); }
    else if (d.choose) choose(d.choose);
    else if ("again" in d) { sessionId = null; render({ focus: "#main" }); }
  });
  const checked = n => $(`input[name="${n}"]:checked`)?.value;
  const saveChoices = () => { if ($("#commit")) { view.hyp = checked("hyp"); view.proc = checked("proc"); } if ($("#cmpform")) { view.opt = checked("opt"); view.text = $("#cmpform textarea").value; } };
  function choose(id) {
    const q = session.current().q, r = session.choose(id);
    if (r.blocked) return msg(r.missing === 1 ? t("missing1") : `${t("missingN")} ${r.missing}`);
    if (r.retry) { view.tried = { ...view.tried, [id]: r }; render({ keep: true }); msg(t("tryAnother")); return; }
    if (view.tried) view.stumbled = true;
    view.first ??= session.state.path[0].verdict; view.tried = null;
    view.log = [...(view.log || []), { q, options: r.options, mine: id }];
    if (r.end) { view.lesson = r.lesson; complete(sessionId, view.first); }
    render({ focus: "#res" });
  }
  doc.addEventListener("submit", e => {
    if (e.target.id === "commit") { e.preventDefault(); saveChoices(); if (!session.canCommit()) return msg(t("needAsk")); if (!view.hyp || !view.proc) return msg(t("needBoth")); view.result = session.commit(view.hyp, view.proc); render({ focus: "#res" }); }
    if (e.target.id === "cmpform") { e.preventDefault(); saveChoices(); if (!view.opt) return msg(t("tryAnother")); view.mine = view.opt; complete(sessionId, api.getComparison(sessionId).options.find(o => o.id === view.mine).verdict); render({ focus: "#res" }); }
  });
  doc.addEventListener("input", e => { if (e.target.id === "q") { query = e.target.value; hits(); } });
  win.addEventListener("hashchange", () => { const h = hash(); if (h === "main") return; if (h.startsWith("c-")) { if (view.lastCondition !== h) picks = []; } if (h !== "compare" && !/^t[fdv]-/.test(h)) { sessionId = null; view = { lastCondition: h }; } render(); win.scrollTo({ top: 0, behavior: "instant" }); $("#main").focus({ preventScroll: true }); });
  render();
  return { render };
}
