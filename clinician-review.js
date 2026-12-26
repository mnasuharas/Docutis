"use strict";
document.addEventListener("DOMContentLoaded", () => {
  try {
    document.documentElement.classList.toggle("ac-dark", localStorage.getItem("docutis-ac-mode") === "dark");
  } catch { /* Review storage failures are reported in the workbench. */ }
  const P = window.DOCUTIS_REVIEW_POLICY;
  const words = window.DOCUTIS_REVIEW_WORDS;
  const pilot = window.DOCUTIS_REASONING_PILOT;
  const cases = window.DOCUTIS_CASES?.cases || [];
  const status = window.DOCUTIS_REVIEW_STATUS;
  const get = id => document.getElementById(id);
  const language = get("docutisLanguage");
  const main = get("reviewMain");
  const filter = get("queueFilter");
  const search = get("queueSearch");
  const tr = key => words[key]?.[["en","tr","de"].indexOf(language.value)] || key;
  const local = text => language.value === "en" ? text : window.DOCUTIS_LOCALE.translate(text) || (language.value === "tr" && window.DOCUTIS_REVIEW_TR[text]) || text;
  const errorText = e => tr(Object.hasOwn(words, e.message) ? e.message : "storage");
  const melanoma = new Set(["Melanocytic malignancies", "Melanoma", "Malignant melanocytic", "Melanocytic malignancy"]);
  const initialId = new URLSearchParams(location.search).get("case");
  const imageURLs = new Set();
  let active, request = 0, dirty = false, busy = false;

  function el(tag, text, props = {}) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    return Object.assign(node, props);
  }
  function details(label, value) {
    const d = el("details");
    d.append(el("summary", label), el("pre", typeof value === "string" ? value : JSON.stringify(value, null, 2), {tabIndex:0}));
    return d;
  }
  function card(title) {
    const box = el("section", null, {className:"card"});
    box.append(el("h2", title));
    main.append(box);
    return box;
  }
  function button(key, onclick) {
    return el("button", tr(key), {type:"button", onclick});
  }
  function link(text, href) {
    if (!/^https:\/\//i.test(href)) return el("span", text);
    return el("a",text,{href, target:"_blank", rel:"noopener noreferrer"});
  }
  function download(name, data) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
    el("a", null, {href:url, download:name+".json"}).click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function stored(key) {
    const value = JSON.parse(localStorage.getItem(key) ?? "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("storage");
    return value;
  }
  function records(id) {
    return P.history(localStorage).filter(row => row.caseId === id);
  }
  function discard() {
    return !busy && (!dirty || confirm(tr("discard")));
  }
  function queue() {
    const ids = new Set();
    try {
      P.history(localStorage).forEach(r => ids.add(r.caseId));
      Object.keys(stored(P.legacy)).forEach(id => ids.add(id));
    } catch (e) { get("backupResult").textContent = errorText(e); }
    const query = search.value.trim().toLocaleLowerCase(language.value);
    const list = cases.filter(c => {
      if (filter.value === "pilot" && !pilot?.getByCaseId(c.id)) return false;
      if (filter.value === "decided" && !ids.has(c.id)) return false;
      if (filter.value === "melanoma_missing" && (!melanoma.has(c.category) || c.whyNot?.length)) return false;
      return [c.id, c.diagnosisLabel, local(c.diagnosisLabel)].some(v => v.toLocaleLowerCase(language.value).includes(query));
    });
    get("queueStats").textContent = list.length ? list.length + " / " + cases.length : tr("empty");
    get("caseList").replaceChildren(...list.map(c => {
      const item = el("button",local(c.diagnosisLabel),{className:"crw-item",type:"button"});
      item.append(el("small", c.id + (ids.has(c.id) ? " · " + tr("history") : "")));
      item.setAttribute("aria-current", String(c.id === active?.id));
      item.onclick = () => { if (discard()) open(c,true); };
      return item;
    }));
    return list;
  }

  async function binding(c, blobs = new Map()) {
    if (!pilot || !status || status.attestationVersion !== P.attestationVersion ||
        (pilot.getByCaseId(c.id) && !pilot.getSections)) throw new Error("unverified");
    const asset = status.assets.find(a => a.assetType === "case" && a.id === c.id);
    const images = await Promise.all(c.images.map(async im => {
      const response = await fetch(im.src, {cache:"no-store"});
      if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) throw new Error("unverified");
      const bytes = await response.arrayBuffer();
      if (!bytes.byteLength) throw new Error("unverified");
      const blob = new Blob([bytes],{type:response.headers.get("content-type")});
      const decoded = await createImageBitmap(blob);
      const match = decoded.width === im.dimensions.width && decoded.height === im.dimensions.height;
      decoded.close();
      if (!match) throw new Error("unverified");
      blobs.set(im.id,blob);
      return [im.id, "sha256:" + await P.digest(bytes)];
    }));
    const raw = localStorage.getItem(P.annotationKey);
    const map = JSON.parse(raw ?? "[]");
    if (!Array.isArray(map) || map.some(a => !a || typeof a !== "object")) throw new Error("badAnnotations");
    const annotations = map.filter(a => c.images.some(im => im.id === a.imageId));
    if (annotations.some(a => !window.DOCUTIS_VIEWER.validateAnnotationRecord(a,a.imageId,{allowDraft:true}))) {
      throw new Error("badAnnotations");
    }
    const current = await P.bind(c, asset, pilot.getByCaseId(c.id), annotations, Object.fromEntries(images));
    if (raw !== localStorage.getItem(P.annotationKey)) throw new Error("changed");
    return current;
  }

  function showContent(c, binding, blobs) {
    const source = card(local(c.title));
    source.append(el("code", c.id),el("h3",tr("diagnostic-ground-truth")),el("strong", local(c.diagnosisLabel)),
      el("p",local(c.diagnosticGroundTruth.confirmationNotes)));
    source.append(el("h3",tr("images")+" · "+tr("provenance")));
    c.images.forEach(im => {
      const fig = el("figure");
      const annotations = binding?.snapshot.annotations.filter(a => a.imageId === im.id) || [];
      // An image on hold keeps its own address, so image-quarantine.js replaces it with the placeholder.
      const src = binding && !window.DOCUTIS_QUARANTINE?.isHidden(im.src) ? URL.createObjectURL(blobs.get(im.id)) : im.src;
      if (src.startsWith("blob:")) imageURLs.add(src);
      const viewer = window.DOCUTIS_VIEWER.create({...im,src,alt:local(im.alt),annotations,
        sourceFingerprint:binding?.snapshot.imageDigests[im.id]}, {disclosed:true,eager:true,allowDraftAnnotations:true,lang:language.value});
      const cap = el("figcaption");
      cap.append(link(im.source,im.sourceUrl), " · ", link(im.license,im.licenseUrl),el("small",im.attribution));
      fig.append(viewer,cap);
      if (annotations.length) fig.append(details(tr("annotations"), annotations));
      source.append(fig);
    });
    source.append(el("a",tr("annotations"), {href:"annotation-workbench.html?case="+encodeURIComponent(c.id)+"&lang="+language.value,
      target:"_blank",rel:"noopener noreferrer"}));
    const sections = {
      observations:c.observations.map(o => o.text), interpretations:c.interpretations.map(o => o.text),
      "dermoscopic-features":c.dermoscopicFeatures.map(f => f.label),
      differentials:c.differentials.map(d => d.teachingDistinction),
      "teaching-points":c.teachingPoints.map(p => p.text),
      "safety-notice":[c.clinicalAction,c.managementBrief].filter(Boolean)
    };
    for (const [name, values] of Object.entries(sections)) {
      source.append(el("h3",tr(name)));
      if (!values.length) source.append(el("p",tr("unavailable")));
      const list = el("ul");
      for (const value of values) list.append(el("li", local(value)));
      source.append(list);
    }
    source.append(details(tr("original"), P.clinicalContent(c)));
    if (pilot?.getByCaseId(c.id) && pilot.getSections) {
      const draft = card(tr("pilot"));
      draft.append(el("p",tr("draftWarning"),{className:"notice"}));
      for (const section of pilot.getSections(c.id, language.value)) {
        draft.append(el("h3",section.heading));
        for (const item of section.items) {
          draft.append(el("small",tr(item.tier)), el("p",item.text));
        }
      }
      draft.append(details(tr("record"),pilot.getByCaseId(c.id)));
    }
  }

  function field(parent, name, tag = "input", props = {}) {
    const id = "crw"+name[0].toUpperCase()+name.slice(1);
    const box = el(tag, null, {id, name, ...props});
    const label = el("label",tr(name));
    label.append(box);
    parent.append(label);
    return box;
  }
  function check(parent, name, value, label) {
    const box = el("input",null,{type:"checkbox",name,value});
    const line = el("label",null,{className:"check"});
    line.append(box,label);
    parent.append(line);
    return box;
  }
  function showForm(c, current, rows, log) {
    const expectedHeads = P.heads(rows);
    const section = card(tr("decision"));
    const form = el("form",null,{noValidate:true,autocomplete:"off"});
    const fields = el("div",null,{className:"fields"});
    const identity = ["reviewerId","displayName","professionalRole","specialtyOrField"];
    identity.forEach(name => field(fields,name));
    field(fields,"reviewDate","input",{type:"date",max:P.today()});
    const verdict = field(fields,"verdict","select");
    P.verdicts.forEach(value => verdict.append(el("option",tr(value),{value})));
    form.append(fields,el("small",tr("roleHint")),el("p",tr("allRequired")));
    const scope = el("fieldset");
    scope.append(el("legend",tr("scope")));
    for (const value of current.snapshot.sections) check(scope,"reviewedSections",value,tr(value));
    for (const value of current.extra) check(scope,"supplementalSections",value,tr(value));
    const evidence = el("fieldset");
    evidence.append(el("legend",tr("evidence")));
    for (const url of current.snapshot.evidence) {
      const line = el("div");
      line.append(link(url,url));
      check(evidence,"evidenceSourcesChecked",url,line);
    }
    form.append(scope,evidence,el("p",tr("correctionFlow")));
    const corrections = field(form,"requiredCorrections","textarea",{rows:3});
    const notes = field(form,"reviewerNotes","textarea",{rows:3});
    const consent = check(form,"consent","yes",tr("consent"));
    const attest = check(form,"attestation","yes",tr("attestation"));
    attest.id = "crwAttestation";
    const actions = el("div",null,{className:"actions"});
    const save = el("button",tr("save"),{className:"primary",type:"submit"});
    const exportBtn = button("export",() => process(true));
    exportBtn.id = "exportDecisionsBtn";
    const message = el("p",null,{role:"alert"});
    actions.append(save,exportBtn);
    form.append(actions,message,el("small",tr("exportHint")));
    section.append(form);
    const latest = rows[0];
    const exportable = expectedHeads.length === 1 && latest?.bundle === current.bundle &&
      latest.reviewer.publicDisplayConsent === true && [...P.approvals,"changes_requested"].includes(latest.verdict);
    exportBtn.disabled = !exportable;
    let attested = false;
    function reset() {
      attested = false;
      attest.checked = false;
    }
    form.addEventListener("input", event => {
      dirty = true;
      message.textContent = "";
      if (event.target === attest) attested = event.isTrusted && attest.checked;
      else reset();
    });
    rows.forEach(row => {
      const resume = button("resume", () => {
        if (!discard()) return;
        form.reset();
        reset();
        dirty = true;
        corrections.value = row.requiredCorrections.join("\n");
        notes.value = row.reviewerNotes;
        corrections.focus();
      });
      log.get(row.id).append(resume);
    });
    form.onsubmit = event => {event.preventDefault(); process(false);};
    async function process(exporting) {
      if (busy) return;
      busy = true;
      save.disabled = exportBtn.disabled = true;
      message.textContent = tr("checking");
      try {
        const values = new FormData(form);
        const value = key => values.get(key).trim();
        const row = {...current,caseId:c.id, reviewer:{id:value("reviewerId"), displayName:value("displayName"),
          professionalRole:value("professionalRole"), specialtyOrField:value("specialtyOrField"),
          publicDisplayConsent:consent.checked}, reviewDate:value("reviewDate"), verdict:verdict.value,
          reviewedSections:values.getAll("reviewedSections"), supplementalSections:values.getAll("supplementalSections"),
          evidenceSourcesChecked:values.getAll("evidenceSourcesChecked"),
          requiredCorrections:corrections.value.split("\n").map(s => s.trim()).filter(Boolean), reviewerNotes:notes.value.trim()};
        if (attested && attest.checked && verdict.value !== "draft") {
          Object.assign(row,{attestationVersion:P.attestationVersion,attestationText:P.attestationText,provenance:"human-submitted"});
        }
        reset();
        if (!exporting) P.validate(row,current);
        form.inert = true;
        const fresh = await binding(c);
        if (fresh.bundle !== current.bundle) throw new Error("changed");
        if (exporting) {
          const now = records(c.id);
          if (!exportable || JSON.stringify(now) !== JSON.stringify(rows)) throw new Error("changed");
          download("docutis-review-"+c.id, P.candidate(now[0],fresh));
          message.textContent = tr("exportHint");
        } else {
          P.append(localStorage,row,fresh,expectedHeads);
          dirty = false;
          await open(c,false,true);
        }
      } catch (e) { message.textContent = errorText(e); }
      finally {
        form.inert = false;
        busy = false;
        save.disabled = false;
        exportBtn.disabled = !exportable;
      }
    }
  }

  async function open(c, focus = false, saved = false) {
    const token = ++request;
    active = c;
    dirty = false;
    main.querySelectorAll(".dv-viewer").forEach(v => v.dispose?.());
    const checkStatus = el("p",tr("checking"),{role:"status"});
    main.replaceChildren(checkStatus);
    queue();
    if (focus) main.focus();
    if (!c) {checkStatus.textContent = tr("empty");return;}
    for (const url of imageURLs) URL.revokeObjectURL(url);
    imageURLs.clear();
    const blobs = new Map();
    let current;
    try { current = await binding(c,blobs); }
    catch (e) {
      checkStatus.textContent = Object.hasOwn(words,e.message) ? tr(e.message) : tr("unverified");
      checkStatus.role = "alert";
    }
    if (token !== request) return;
    if (current) {
      checkStatus.textContent = saved ? tr("saved") : "";
      main.append(el("code",tr("fingerprint")+" · "+current.fingerprint),el("code",tr("bundle")+" · "+current.bundle));
    }
    showContent(c,current,blobs);
    const panel = card(tr("history"));
    const log = new Map();
    try {
      const rows = records(c.id);
      const old = stored(P.legacy)[c.id];
      if (old) panel.append(details(tr("legacy"),old));
      if (!rows.length && !old) panel.append(el("p",tr("none")));
      if (P.heads(rows).length > 1) panel.append(el("p",tr("changed")));
      for (const row of rows) {
        const stale = !current || row.bundle !== current.bundle;
        const div = el("article");
        div.append(el("h3",["v"+row.version, tr(row.verdict),row.reviewDate].join(" · ")));
        if (stale) div.append(el("strong",tr("invalidated")));
        div.append(el("p",row.reviewer.displayName+" · "+row.reviewer.professionalRole),
          el("p",row.reviewedSections.concat(row.supplementalSections).map(tr).join(", ")),
          el("p",row.requiredCorrections.join(" · ")),el("p",row.reviewerNotes));
        if (current) {
          const changes = P.differences(row.snapshot,current.snapshot);
          div.append(details(tr("previous"),changes.length ? changes.map(d =>
            d.path+"\n− "+JSON.stringify(d.before ?? null)+"\n+ "+JSON.stringify(d.after ?? null)).join("\n\n") : tr("unchanged")));
        }
        div.append(details(tr("record"),row));
        panel.append(div);
        log.set(row.id,div);
      }
      if (current) showForm(c,current,rows,log);
    } catch (e) {panel.append(el("p",errorText(e),{role:"alert"}));}
    if (saved) {checkStatus.tabIndex = -1;checkStatus.focus();}
  }

  function translate() {
    document.title = tr("title")+" · Docutis Academy";
    document.querySelectorAll("[data-word]").forEach(node => {node.textContent = tr(node.dataset.word);});
    get("backupResult").textContent = "";
  }
  const requested = new URLSearchParams(location.search).get("lang");
  if (["en","tr","de"].includes(requested) && language.value !== requested) {
    language.value = requested;
    language.dispatchEvent(new Event("change"));
  }
  language.addEventListener("change", e => {
    if (!discard()) {language.value = document.documentElement.lang;e.stopImmediatePropagation();}
  },true);
  language.addEventListener("change", () => {translate();open(active);});
  filter.onchange = search.oninput = queue;
  get("backup").onclick = () => {
    try {
      const history = P.history(localStorage), legacy = stored(P.legacy);
      if (!history.length && !Object.keys(legacy).length) throw new Error("none");
      download("docutis-private-history-"+P.today(),{schemaVersion:2,localOnly:true,history,legacy});
    } catch (e) {get("backupResult").textContent = errorText(e);}
  };
  window.addEventListener("beforeunload", e => { if (dirty) {e.preventDefault();e.returnValue = true;} });
  window.addEventListener("storage", e => {
    if (e.key === "docutis-ac-mode") document.documentElement.classList.toggle("ac-dark", e.newValue === "dark");
    if (!e.key || e.key === P.annotationKey || e.key.startsWith(P.prefix)) {
      const attestation = get("crwAttestation");
      if (attestation) attestation.checked = false;
      main.prepend(el("p",tr("changed"),{role:"alert"}));
      queue();
    }
  });
  translate();
  const initial = cases.find(c => c.id === initialId);
  if (initial || !pilot) filter.value = "all";
  open(initial || queue()[0]);
});
