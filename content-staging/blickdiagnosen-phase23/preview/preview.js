(function () {
  "use strict";
  const D = window.P23, cases = D.cases, ui = D.ui, $ = s => document.querySelector(s);
  const S = {
    title: ["Blickdiagnosen Faz 2.3 – inceleme önizlemesi", "Blickdiagnosen Phase 2.3 – Prüfvorschau", "Blickdiagnosen Phase 2.3 – review preview"],
    sub: ["Yalnızca yerel kullanım. Canlı uygulamaya bağlı değildir.", "Nur zur lokalen Nutzung. Nicht mit der Live-App verbunden.", "Local use only. Not connected to the live app."],
    banner: ["Tüm metinler klinisyen incelemesi bekleyen taslaktır. Eğitim amaçlıdır; hekim değerlendirmesinin yerine geçmez.", "Alle Texte sind Entwürfe, die ärztliche Prüfung steht aus. Nur zu Lehrzwecken; kein Ersatz für ärztliches Urteil.", "All texts are drafts awaiting clinician review. For education only; not a substitute for professional judgment."],
    category: ["Kategori", "Kategorie", "Category"], level: ["Zorluk", "Schwierigkeit", "Difficulty"], conf: ["Doğrulama yöntemi", "Bestätigungsmethode", "Confirmation method"], rule: ["Mevcut kurala uygunluk", "Nach aktueller Regel zulässig", "Eligible under current rule"], lic: ["Lisans ve onam", "Lizenz und Einwilligung", "Licence and consent"], work: ["İnceleme durumu", "Prüfstand", "Review state"],
    all: ["Tümü", "Alle", "All"], yes: ["Uygun", "Zulässig", "Eligible"], no: ["Öneri gerekli", "Vorschlag nötig", "Needs proposed rule"], pass: ["Tüm kapılar geçti", "Alle Prüfungen bestanden", "All gates passed"], cond: ["Onam netleşmeli", "Einwilligung zu klären", "Consent to be clarified"], corr: ["Düzeltme gerekli", "Korrektur nötig", "Needs correction"], clear: ["Bilinen sorun yok", "Kein bekannter Mangel", "No known issue"],
    count: ["vaka gösteriliyor", "Fälle angezeigt", "cases shown"], open: ["Vaka", "Fall", "Case"], back: ["Listeye dön", "Zur Liste", "Back to list"], prev: ["Önceki", "Zurück", "Previous"], next: ["Sonraki", "Weiter", "Next"], right: ["Kaynakta kayıtlı tanı", "In der Quelle dokumentierte Diagnose", "Diagnosis recorded in the source"], show: ["Yanıtı göster", "Antwort zeigen", "Show answer"],
    ev: ["Lisans, onam ve kaynak kanıtı", "Belege zu Lizenz, Einwilligung und Quelle", "Licence, consent and source evidence"], rel: ["Atlas ve Focus ilişkisi", "Bezug zu Atlas und Focus", "Atlas and Focus links"], refs: ["Hastalık düzeyi kaynaklar", "Literatur zur Erkrankung", "Disease-level references"], qual: ["İç kalite puanı (klinik doğrulama değildir)", "Interne Qualitätspunkte (keine klinische Validierung)", "Internal quality score (not clinical validation)"],
    author: ["Yazarlar", "Autoren", "Authors"], art: ["Makale", "Artikel", "Article"], fig: ["Şekil", "Abbildung", "Figure"], licence: ["Lisans", "Lizenz", "Licence"], licev: ["Lisans kanıtı", "Lizenznachweis", "Licence evidence"], cons: ["Onam metni (özgün)", "Einwilligung (Originaltext)", "Consent statement (original)"], mod: ["Görüntü değişikliği", "Bildbearbeitung", "Image changes"], att: ["Atıf", "Quellenangabe", "Attribution"], orig: ["Özgün görüntü", "Originalbild", "Original image"],
    review: ["İnceleme notu (yalnız bu tarayıcıda saklanır)", "Prüfnotiz (nur in diesem Browser gespeichert)", "Review note (stored only in this browser)"], none: ["Karar verilmedi", "Keine Entscheidung", "No decision"], change: ["Değişiklik gerekli", "Änderung nötig", "Change needed"], ready: ["Resmî onaya aday", "Kandidat für formale Freigabe", "Candidate for formal approval"], drop: ["Çıkarılmalı", "Entfernen", "Remove"], exp: ["Notları indir (JSON)", "Notizen herunterladen (JSON)", "Download notes (JSON)"], decision: ["Karar", "Entscheidung", "Decision"], note: ["Not", "Notiz", "Note"], insufN: ["Önerilen ek seçenek; klinisyen karar verir", "Vorgeschlagene Zusatzoption; ärztliche Entscheidung", "Proposed extra option; clinician decides"], low: ["Düşük çözünürlük", "Geringe Auflösung", "Low resolution"], ctx: ["Hasta ve bölge", "Person und Lokalisation", "Person and site"], existing: ["Kütüphanedeki vaka sayısı", "Fälle in der Bibliothek", "Cases in the library"], pairs: ["Focus için önerilen karşılaştırma", "Vorgeschlagener Vergleich für Focus", "Suggested comparison for Focus"]
  };
  let L = "tr", cur = null, answered = null; const ix = { tr: 0, de: 1, en: 2 };
  const t = k => S[k][ix[L]], g = o => o[L];
  const KEY = "docutis-p23-review"; let notes = {}; try { notes = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { notes = {}; }
  const el = (tag, a, ...kids) => { const e = document.createElement(tag); for (const k in a || {}) k === "class" ? e.className = a[k] : k.startsWith("on") ? e.addEventListener(k.slice(2), a[k]) : a[k] !== null && e.setAttribute(k, a[k]); kids.flat().forEach(c => c !== null && e.append(c)); return e; };
  const needs = c => c.image.lowResolution || c.gates.consent !== "pass" || !!c.image.note;
  const F = { category: "", level: "", conf: "", rule: "", lic: "", work: "" };
  const defs = () => ({
    category: [...new Map(cases.map(c => [c.diseaseClassification, g(c.clinicalCategory)]))], level: [...new Map(cases.map(c => [c.difficulty, g(c.difficultyLabel)]))],
    conf: [...new Map(cases.map(c => [c.confirmation.method, g(c.confirmation.label)]))], rule: [["y", t("yes")], ["n", t("no")]], lic: [["pass", t("pass")], ["conditional", t("cond")]], work: [["c", t("corr")], ["ok", t("clear")]] });
  const match = c => (!F.category || c.diseaseClassification === F.category) && (!F.level || c.difficulty === F.level) && (!F.conf || c.confirmation.method === F.conf) && (!F.rule || c.confirmation.meetsCurrentProductionRule === (F.rule === "y")) && (!F.lic || c.gates.consent === F.lic) && (!F.work || needs(c) === (F.work === "c"));
  const shown = () => cases.filter(match);
  function filters() {
    const d = defs(); $("#filters").replaceChildren(...Object.keys(F).map(k => el("label", {}, t(k), (() => { const s = el("select", { id: "f-" + k, onchange: e => { F[k] = e.target.value; list(); } }, el("option", { value: "" }, t("all")), d[k].map(([v, n]) => el("option", { value: v }, n))); s.value = F[k]; return s; })())));
  }
  function list() {
    const s = shown(); $("#count").textContent = s.length + " " + t("count");
    $("#list").replaceChildren(...s.map(c => el("li", {}, el("button", { type: "button", "data-id": c.caseId, onclick: () => open(c.caseId) }, el("img", { src: "../" + c.image.file, alt: g(c.neutralAlt), loading: "lazy" }), el("span", {}, t("open") + " " + c.caseId.slice(4)), el("span", { class: "mute" }, g(c.anatomicalSite)), el("span", { class: "mute" }, g(c.difficultyLabel))))));
  }
  const ulist = a => el("ul", {}, a.map(x => el("li", {}, x)));
  const link = (u, n) => el("a", { href: u, target: "_blank", rel: "noopener" }, n || u);
  function open(id) { cur = id; answered = null; view(); window.scrollTo(0, 0); $("#caseview h2").focus(); }
  function close() { const id = cur; cur = null; view(); const b = document.querySelector(`[data-id="${id}"]`); if (b) b.focus(); }
  function step(n) { const s = shown(), i = s.findIndex(c => c.caseId === cur); if (s.length) open(s[(i + n + s.length) % s.length].caseId); }
  function answer(k) { answered = k; view(); $("#result").focus(); }
  function reveal(c) {
    const x = c.content, s = c.source, dl = a => el("dl", {}, a.flatMap(([k, v]) => [el("dt", {}, k), el("dd", {}, v || "–")])), h = (k, v) => [el("h3", {}, g(ui[k])), v];
    const n = notes[c.caseId] || {}, save = (k, v) => { notes[c.caseId] = Object.assign({}, notes[c.caseId], { [k]: v }); try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch (e) { /* storage may be blocked */ } };
    const sel = el("select", { id: "dec", onchange: e => save("decision", e.target.value) }, [["", "none"], ["change", "change"], ["candidate", "ready"], ["remove", "drop"]].map(([v, k]) => el("option", { value: v }, t(k)))); sel.value = n.decision || "";
    const ta = el("textarea", { id: "nt", rows: 3, oninput: e => save("note", e.target.value) }); ta.value = n.note || "";
    return el("div", { id: "result", tabindex: "-1" },
      h("h1", el("p", {}, el("strong", {}, g(c.diagnosis)), " · " + t("right") + " · " + g(c.confirmation.label))), h("h2", el("p", {}, g(x.visibleMorphology))), h("h3", el("p", {}, g(x.draftInterpretation))), h("srcf", el("p", {}, g(x.sourceDiagnosticFindings))),
      h("h4", ulist(x.alternatives.map(a => el("span", {}, el("strong", {}, g(a.name) + ": "), g(a.feature))))), h("h5", el("p", {}, g(x.photographCannotDetermine))), h("nonsp", ulist(x.nonSpecificFindings.map(g))), h("helpi", ulist(x.helpfulAdditionalInformation.map(g))),
      el("div", { class: "take" }, el("strong", {}, g(ui.h6)), el("br"), g(x.takeHome)),
      el("h3", {}, ""), el("details", {}, el("summary", {}, t("ev")), dl([[t("author"), s.authors.slice(0, 8).join(", ") + (s.authors.length > 8 ? " et al." : "")], [t("art"), link(s.publicationUrl, s.title || s.publicationUrl)], [t("fig"), s.figure], [t("licence"), s.licenseUrl ? link(s.licenseUrl, s.license) : s.license], [t("licev"), s.licenseEvidence], [t("cons"), s.consent], [t("lic"), c.gates.consent === "pass" ? t("pass") : t("cond") + ": " + c.gates.consentFlag], [t("mod"), s.modifications], [t("orig"), link(s.imageUrl)], ["SHA-256", s.outputSha256], [t("att"), c.attribution]])),
      el("details", {}, el("summary", {}, t("refs")), ulist(c.references.map(r => el("span", {}, r.title + " " + r.journal + " " + r.year + ". ", link("https://pubmed.ncbi.nlm.nih.gov/" + r.pmid + "/", "PMID " + r.pmid))))),
      el("details", {}, el("summary", {}, t("rel")), dl([[t("existing"), String(c.atlasRelationship.existingLibraryCases)], [t("pairs"), c.content.alternatives.map(a => g(c.diagnosis) + " / " + g(a.name)).join("; ")]])),
      el("details", {}, el("summary", {}, t("qual") + ": " + c.quality.total + "/100"), dl(["evidence", "image", "differential", "reasoning", "multilingual", "metadata", "integration"].map(k => [k, String(c.quality[k])]))),
      el("details", {}, el("summary", {}, t("review")), el("div", { class: "rev" }, el("label", { for: "dec" }, t("decision")), sel, el("label", { for: "nt" }, t("note")), ta, el("button", { type: "button", onclick: exportNotes }, t("exp")))));
  }
  function exportNotes() { const a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify({ kind: "reviewer notes, not a clinical approval", notes }, null, 1)], { type: "application/json" })), download: "p23-review-notes.json" }); document.body.append(a); a.click(); a.remove(); }
  function view() {
    $("#listview").hidden = !!cur; $("#caseview").hidden = !cur; if (!cur) { filters(); list(); return; }
    const c = cases.find(x => x.caseId === cur);
    const tags = answered === null ? [] : [el("span", { class: "tag" }, g(ui.draft)), c.image.lowResolution ? el("span", { class: "tag warn" }, t("low")) : null, c.gates.consent !== "pass" ? el("span", { class: "tag warn" }, t("cond")) : null, el("span", { class: "tag " + (c.confirmation.meetsCurrentProductionRule ? "ok" : "warn") }, t("rule") + ": " + (c.confirmation.meetsCurrentProductionRule ? t("yes") : t("no")))];
    const opts = c.options.map(o => el("button", { type: "button", "data-k": o.key, class: answered === null ? "" : o.correct ? "right" : o.key === answered ? "wrong" : "", disabled: answered === null ? null : "", onclick: () => answer(o.key) }, (answered !== null && o.correct ? "✓ " : answered === o.key && !o.correct ? "✗ " : "") + g(o.name)));
    if (c.proposeInsufficientInformationOption) opts.push(el("button", { type: "button", "data-k": "insuf", class: answered === "insuf" ? "wrong" : "", disabled: answered === null ? null : "", onclick: () => answer("insuf") }, g(ui.insuf), el("br"), el("small", { class: "mute" }, t("insufN"))));
    $("#caseview").replaceChildren(el("div", { class: "nav" }, el("button", { type: "button", onclick: close }, t("back")), el("button", { type: "button", onclick: () => step(-1) }, t("prev")), el("button", { type: "button", id: "next", onclick: () => step(1) }, t("next"))),
      el("div", { class: "cols" }, el("div", { class: "pic" }, el("img", { src: "../" + c.image.file, alt: g(c.neutralAlt) })), el("div", {}, el("h2", { tabindex: "-1" }, t("open") + " " + c.caseId.slice(4)), el("p", { class: "mute" }, g(c.patient) + " · " + g(c.anatomicalSite)), el("div", {}, tags), el("p", {}, el("strong", {}, g(ui.q))), el("div", { class: "opts" }, opts), answered === null ? el("button", { type: "button", onclick: () => answer("") }, t("show")) : reveal(c))));
  }
  function lang(l) { L = l; document.documentElement.lang = l; $("#title").textContent = t("title"); $("#sub").textContent = t("sub"); $("#banner").textContent = t("banner"); document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l)); view(); }
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => lang(b.dataset.l)));
  lang("tr");
})();
