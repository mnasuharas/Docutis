/* Review model for the private Phase 2.3 dashboard. Clinical decisions use the unchanged production policy
   (vendor/clinician-review-policy.js). Edits, language, privacy, flags and notes are separate append-only events. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.P23_MODEL = factory();
})(globalThis, function () {
  "use strict";
  const LANGS = ["tr", "de", "en"];
  const FORMAT = "docutis-p23-review-export/2", FORMATS = ["docutis-p23-review-export/1", FORMAT];   // files from 2.3.1 and 2.3.2 stay readable
  const EVENT = "docutis-p23-event/1";
  const KINDS = ["edit", "image", "flag", "flag_close", "note", "language", "privacy", "later", "reopen", "resolution"];
  const OUTCOMES = ["approve", "changes", "reject"];
  const SECTIONS = ["images", "observations", "interpretations", "dermoscopic-features", "differentials",
    "diagnostic-ground-truth", "teaching-points", "safety-notice", "provenance"];
  const FLAGS = ["image_unsuitable", "diagnosis_doubt", "evidence_needed", "other"];
  const TEXTS = ["visibleMorphology", "sourceDiagnosticFindings", "draftInterpretation", "photographCannotDetermine",
    "takeHome", "commonPitfall", "nextStep"];
  const P = () => globalThis.DOCUTIS_REVIEW_POLICY;
  const clone = v => JSON.parse(JSON.stringify(v));
  const text = v => typeof v === "string" && !!v.trim();
  const fail = (ok, key) => { if (!ok) throw new Error(key); };
  const byTime = (a, b) => (a.at || a.savedAt).localeCompare(b.at || b.savedAt) || a.id.localeCompare(b.id);

  // Small synchronous SHA-256, used only where the browser offers no Web Crypto for local files.
  function sha256(bytes) {
    const K = [], H = []; let n = 2;
    const frac = x => ((x - Math.floor(x)) * 4294967296) | 0;
    while (K.length < 64) {
      let prime = true;
      for (let i = 2; i * i <= n; i++) if (n % i === 0) { prime = false; break; }
      if (prime) { if (H.length < 8) H.push(frac(Math.sqrt(n))); K.push(frac(Math.cbrt(n))); }
      n++;
    }
    const len = bytes.length, total = ((len + 9 + 63) >> 6) << 6, m = new Uint8Array(total), w = new Int32Array(64);
    m.set(bytes); m[len] = 128;
    const view = new DataView(m.buffer);
    view.setUint32(total - 8, Math.floor(len / 536870912)); view.setUint32(total - 4, (len << 3) >>> 0);
    const r = (x, k) => (x >>> k) | (x << (32 - k));
    for (let o = 0; o < total; o += 64) {
      for (let i = 0; i < 64; i++) {
        if (i < 16) { w[i] = view.getInt32(o + i * 4); continue; }
        const a = w[i - 15], b = w[i - 2];
        w[i] = (w[i - 16] + (r(a, 7) ^ r(a, 18) ^ (a >>> 3)) + w[i - 7] + (r(b, 17) ^ r(b, 19) ^ (b >>> 10))) | 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
    }
    const out = new DataView(new ArrayBuffer(32));
    H.forEach((v, i) => out.setInt32(i * 4, v));
    return out.buffer;
  }
  function ensureCrypto() {
    const c = globalThis.crypto || {};
    if (c.subtle && c.randomUUID) return "webcrypto";
    const uuid = () => {
      const b = c.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
      const h = Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
      return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join("-");
    };
    const subtle = c.subtle || {digest: async (_, data) => sha256(new Uint8Array(data.buffer || data))};
    Object.defineProperty(globalThis, "crypto", {configurable: true, value: {subtle,
      randomUUID: c.randomUUID ? c.randomUUID.bind(c) : uuid, getRandomValues: a => c.getRandomValues(a)}});
    return "fallback";
  }

  // ---- effective content -------------------------------------------------
  function at(target, path) {
    return path.split(".").reduce((v, k) => v == null ? undefined : v[k], target);
  }
  function editable(c) {
    const list = ["diagnosis", "patient", "anatomicalSite", "neutralAlt", ...TEXTS.map(k => "content." + k)];
    c.content.alternatives.forEach((_, i) => list.push(`content.alternatives.${i}.feature`));
    c.content.nonSpecificFindings.forEach((_, i) => list.push(`content.nonSpecificFindings.${i}`));
    c.content.helpfulAdditionalInformation.forEach((_, i) => list.push(`content.helpfulAdditionalInformation.${i}`));
    c.options.forEach((o, i) => { if (!o.correct) list.push(`options.${i}.name`); });
    if (c.uncertainty.resolve) list.push("uncertainty.resolve");
    return list;
  }
  function effective(base, events) {
    const c = clone(base);
    c.imageChoice = "case"; c.edited = {}; c.baseMoved = {};
    for (const e of events.filter(e => e.caseId === base.caseId && (e.kind === "edit" || e.kind === "image")).sort(byTime)) {
      if (e.kind === "image") { if (e.data.choice === "case" || base.privacyCrop) c.imageChoice = e.data.choice; continue; }
      const {path, lang, value, before} = e.data;
      // The packaged text changed after this reviewer's first edit: the edit stays, the reader is told.
      if (path !== "correctKey" && !c.edited[path]?.[lang] && typeof before === "string" && at(base, path)?.[lang] !== before && at(base, path)?.[lang] !== value) (c.baseMoved[path] ||= {})[lang] = before;
      if (path === "correctKey") {
        const o = c.options.find(o => o.key === value);
        if (!o) continue;
        c.options.forEach(x => { x.correct = x.key === value; });
        c.diagnosis = clone(o.name); c.diagnosisKey = value;
      } else {
        const node = at(c, path);
        if (!node || typeof node[lang] !== "string") continue;
        node[lang] = value;
        if (path === "diagnosis") { const o = c.options.find(o => o.correct); if (o) o.name[lang] = value; }
        const option = /^options\.(\d+)\.name$/.exec(path);
        if (option) c.content.alternatives.forEach(a => {
          if (a.compareWith === c.options[option[1]].key) a.name[lang] = value;
        });
      }
      (c.edited[path] ||= {})[lang || "all"] = e.id;
    }
    for (const [path, langs] of Object.entries(c.edited)) {
      const same = LANGS.filter(l => langs[l]).every(l => at(c, path)[l] === at(base, path)?.[l]);
      if (path === "correctKey" ? c.options.find(o => o.correct).key === base.options.find(o => o.correct).key : same) delete c.edited[path];
    }
    // A claim whose English or local wording changed is no longer covered by the recorded evidence check.
    for (const [key, claim] of Object.entries(c.claims)) {
      const path = key.startsWith("alternatives.") ? `content.${key}.feature` : "content." + key;
      if (c.edited[path] || c.edited.correctKey) claim.judgement = "recheck after edit";
    }
    if (c.takeHomeEvidence && (c.edited["content.takeHome"] || c.edited.correctKey)) c.takeHomeEvidence.judgement = "recheck after edit";
    return c;
  }
  const chosenImage = c => c.imageChoice === "privacy" ? c.privacyCrop : c.image;

  // Same record layout as a production case; every reviewed text, option, source and evidence passage is included.
  // Consent wording, privacy status, score and queue are deliberately outside: those are separate decisions.
  function record(c) {
    const im = chosenImage(c), t = c.content;
    return {
      id: c.caseId, title: c.diagnosis.en, diagnosisLabel: c.diagnosis.en, diagnosis: c.diagnosis,
      category: c.diseaseClassification, difficulty: c.difficulty, patient: c.patient, anatomicalSite: c.anatomicalSite,
      images: [{id: c.caseId + "-image", src: im.file, type: "clinical", alt: c.neutralAlt,
        dimensions: {width: im.width, height: im.height}, source: c.source.title, sourceUrl: c.source.publicationUrl || c.source.articleUrl,
        license: c.source.license, licenseUrl: c.source.licenseUrl, attribution: c.attribution, modifications: c.source.modifications,
        choice: c.imageChoice, originalSha256: c.original.sourceSha256}],
      observations: [t.visibleMorphology, t.sourceDiagnosticFindings], interpretations: [t.draftInterpretation],
      dermoscopicFeatures: [], differentials: t.alternatives, options: c.options,
      diagnosticGroundTruth: {method: c.confirmation.method, category: c.confirmation.verificationCategory, note: c.confirmation.note,
        caption: c.context.caption, history: c.context.history},
      teachingPoints: [t.takeHome, t.commonPitfall], clinicalAction: t.nextStep,
      limits: {uncertainty: c.uncertainty, insufficientInformationOption: c.proposeInsufficientInformationOption,
        photographCannotDetermine: t.photographCannotDetermine, nonSpecificFindings: t.nonSpecificFindings,
        helpfulAdditionalInformation: t.helpfulAdditionalInformation},
      evidence: {claims: c.claims, references: c.references}
    };
  }
  // Since 2.3.3 a decision also covers the sources of the take-home message. The earlier record layout is still
  // computed: a decision made on it stays valid as long as every part it covered is unchanged.
  async function binding(c, digest) {
    const old = record(c), full = c.takeHomeEvidence ? {...old, evidence: {...old.evidence, takeHome: c.takeHomeEvidence}} : old;
    const now = await bindRecord(full, digest);
    return {...now, earlier: full === old ? now : await bindRecord(old, digest)};
  }
  const covers = (b, x) => x.bundle === b.bundle || x.bundle === b.earlier?.bundle;
  const bindingFor = (b, row) => row.bundle === b.bundle ? b : b.earlier;
  async function bindRecord(rec, digest) {
    const policy = P();
    const asset = {id: rec.id, assetType: "case", schemaVersion: 1, sections: SECTIONS,
      currentFingerprint: await policy.hash(policy.clinicalContent(rec)), evidenceSources: [rec.images[0].sourceUrl]};
    return policy.bind(rec, asset, null, [], {[rec.images[0].id]: "sha256:" + digest});
  }
  // Everything a reader sees in one language. A change in German does not touch the Turkish review.
  function languageContent(c, lang) {
    return Object.fromEntries([...editable(c), ...c.options.map((_, i) => `options.${i}.name`)].sort()
      .map(p => [p, at(c, p)?.[lang]]));
  }
  const languageHash = (c, lang) => P().hash({caseId: c.caseId, lang, content: languageContent(c, lang)});
  const privacyHash = c => P().hash({caseId: c.caseId, image: chosenImage(c).sha256, consent: c.consentRegister,
    statement: c.consentStatement, license: c.source.license, evidence: c.source.licenseEvidence});

  // ---- status ------------------------------------------------------------
  // Names are typed locally and are not authenticated. Two entries count as one person when the ID or the name matches;
  // titles, word order, initials and missing middle names are ignored, so that doubt never creates a second approval.
  const TITLES = new Set("dr prof professor med doc doç doçent uzm uzman op pd priv doz dozent phd msc md mr mrs ms herr frau sayın dipl arzt ärztin asst assoc".split(" "));
  const nameOf = r => r.reviewer?.displayName || r.reviewerName || r.displayName || "";
  const idOf = r => r.reviewer?.id || r.reviewerId || "";
  const words = r => nameOf(r).toLocaleLowerCase("tr").normalize("NFC").split(/[^\p{L}\p{N}]+/u).filter(w => w && !TITLES.has(w));
  const person = r => words(r).join(" ");
  function samePerson(a, b) {
    if (idOf(a) && idOf(a) === idOf(b)) return true;
    let [x, y] = [words(a), words(b)].sort((p, q) => p.length - q.length); y = [...y];
    const take = test => { x = x.filter(w => { const i = y.findIndex(v => test(w, v)); if (i < 0) return true; y.splice(i, 1); return false; }); };
    const any = x.length > 0;
    take((w, v) => w === v); take((w, v) => (w.length === 1 || v.length === 1) && w[0] === v[0]);
    return any && !x.length;
  }
  const isVerdict = x => !!x.verdict;
  const LOUD = ["note", "flag", "flag_close", "language", "privacy", "later", "reopen", "resolution"];
  // Independent review of category C: until the signed-in reviewer has decided on the current version, other people's
  // decisions, notes, flags and checks are left out of everything the interface computes or shows. Text edits stay,
  // because everybody must review the same version; only their author is withheld.
  function sight(c, rows, events, b, me) {
    const mine = x => !!me && samePerson(x, me), own = rows.filter(r => r.caseId === c.caseId && mine(r));
    const all = {rows, events, sealed: false, any: false};
    if (c.approvalsNeeded !== 2 || own.some(r => covers(b, r))) return all;
    const last = own.map(r => r.savedAt).sort().at(-1) || "";
    const hide = x => x.caseId === c.caseId && !mine(x) && (isVerdict(x) ? !last || covers(b, x) : LOUD.includes(x.kind) && x.at > last);
    const seen = {rows: rows.filter(r => !hide(r)), events: events.filter(e => !hide(e)), sealed: true};
    return {...seen, any: seen.rows.length < rows.length || seen.events.length < events.length};
  }
  // Latest standing decision of each reviewer. "reopen" and "later" replace an earlier decision without deleting it.
  function replay(caseId, rows, events, each = () => {}) {
    const list = [...rows.filter(r => r.caseId === caseId), ...events.filter(e => e.caseId === caseId && (e.kind === "later" || e.kind === "reopen"))];
    let now = [];
    for (const x of list.sort(byTime)) { now = [...now.filter(y => !samePerson(x, y)), x]; each(now); }
    return now;
  }
  const standing = (caseId, rows, events) => replay(caseId, rows, events);
  const side = x => P().approvals.includes(x.verdict) ? "approve" : x.verdict === "rejected" ? "reject" : "changes";
  // Different decisions on the same version. A resolution records how it was settled; it is never counted as an approval.
  function disagreement(c, rows, events, b) {
    const pick = now => now.filter(x => isVerdict(x) && covers(b, x));
    const differ = now => new Set(now.map(side)).size > 1, key = now => now.map(x => x.id).sort().join(" ");
    let last = null;
    const now = pick(replay(c.caseId, rows, events, n => { const x = pick(n); if (differ(x)) last = x; }));
    const settled = last && latest(events, c.caseId, "resolution", e => [...e.data.decisionIds].sort().join(" ") === key(last));
    return {open: differ(now), last, resolution: settled || null, ok: !last || !!settled && !differ(now)};
  }
  // The second opinion counts as independent only if it was given before any other decision on the case was visible.
  function independence(c, rows, b) {
    const list = rows.filter(r => r.caseId === c.caseId).sort(byTime);
    const free = r => r.session ? r.session.independent === true : !list.some(x => x.savedAt < r.savedAt && !samePerson(x, r));
    const people = [];
    for (const r of list.filter(r => covers(b, r) && P().approvals.includes(r.verdict))) if (!people.some(p => samePerson(p, r))) people.push(r);
    return people.map(p => ({name: nameOf(p), ok: list.some(r => samePerson(r, p) && free(r))}));
  }
  function clinicalStatus(c, rows, events, b) {
    const need = c.approvalsNeeded, now = standing(c.caseId, rows, events), split = disagreement(c, rows, events, b);
    const current = now.filter(x => isVerdict(x) && covers(b, x)), stale = now.filter(x => isVerdict(x) && !covers(b, x));
    const approvals = current.filter(x => P().approvals.includes(x.verdict)), out = split.open && split.resolution?.data.outcome;
    let state = "pending";
    if (split.open && !out) state = "conflict";
    else if (out === "approve") state = "redecide";
    else if (out) state = out === "reject" ? "rejected" : "changes";
    else if (current.some(x => x.verdict === "rejected")) state = "rejected";
    else if (current.some(x => x.verdict === "changes_requested")) state = "changes";
    else if (approvals.length) state = need && approvals.length >= need ? "approved" : "partial";
    else if (stale.some(x => P().approvals.includes(x.verdict))) state = "invalidated";
    else if (stale.length) state = "outdated";
    else if (now.some(x => x.kind === "reopen")) state = "reopened";
    else if (now.some(x => x.kind === "later")) state = "later";
    return {state, approvals: approvals.length, need, stale, current, split, independence: independence(c, rows, b),
      added: current.filter(x => x.bundle !== b.bundle)};
  }
  // What happened to decisions that were made on an earlier package. Nothing is changed here, only described.
  function migration(cases, look) {
    const out = [];
    for (const c of cases) {
      const {rows, events, binding: b} = look(c), P1 = P();
      for (const x of standing(c.caseId, rows, events).filter(isVerdict)) {
        const kind = c.excluded ? "archived" : x.bundle === b.bundle ? "kept" : covers(b, x) ? "added" : "again";
        out.push({caseId: c.caseId, id: x.id, name: nameOf(x), verdict: x.verdict, at: x.savedAt, kind,
          paths: kind === "again" ? [...new Set(P1.differences(x.snapshot, b.earlier.snapshot).map(d => d.path))] : []});
      }
    }
    return out;
  }
  function latest(events, caseId, kind, match = () => true) {
    return events.filter(e => e.caseId === caseId && e.kind === kind && match(e)).sort(byTime).at(-1);
  }
  function openFlags(events, caseId) {
    const closed = new Set(events.filter(e => e.kind === "flag_close").map(e => e.data.flagId));
    return events.filter(e => e.caseId === caseId && e.kind === "flag" && !closed.has(e.id)).sort(byTime);
  }
  function languageStatus(events, caseId, lang, hash) {
    const e = latest(events, caseId, "language", e => e.data.lang === lang);
    return !e ? "pending" : e.data.hash !== hash ? "invalidated" : e.data.verdict;
  }
  function privacyStatus(events, caseId, hash) {
    const e = latest(events, caseId, "privacy");
    return !e ? "pending" : e.data.hash !== hash ? "invalidated" : e.data.verdict;
  }
  // Publication readiness is a report, never an action. Consent light, face and category D stay blocking
  // whatever is approved here; only an updated evidence register in a new package can change them.
  function gates(c, {clinical, languages, privacy, flags}) {
    const d = c.confirmation.verificationCategory === "D", light = c.consentRegister.light;
    return [
      {key: "clinical", ok: clinical.state === "approved", detail: `${clinical.approvals}/${clinical.need || "–"}`},
      ...LANGS.map(l => ({key: "lang_" + l, ok: languages[l] === "ok"})),
      {key: "privacy", ok: privacy === "clear"},
      {key: "consent", ok: light === "GREEN", fixed: true, detail: light},
      {key: "face", ok: !c.privacyCrop, fixed: true},
      {key: "verification", ok: !d, fixed: true, detail: c.confirmation.verificationCategory},
      {key: "flags", ok: !flags.length, detail: String(flags.length)},
      ...(clinical.need > 1 ? [{key: "independence", ok: clinical.independence.filter(x => x.ok).length >= clinical.need, detail: `${clinical.independence.filter(x => x.ok).length}/${clinical.need}`}] : []),
      {key: "conflict", ok: clinical.split.ok},
      ...(c.excluded ? [{key: "pool", ok: false, fixed: true}] : [])
    ];
  }

  // ---- events, export, import --------------------------------------------
  function checkEvent(e, cases) {
    fail(e && e.schema === EVENT && KINDS.includes(e.kind) && text(e.id) && text(e.at) && Number.isFinite(Date.parse(e.at)) &&
      text(e.reviewerId) && text(e.reviewerName) && e.data && typeof e.data === "object", "badEvent");
    const c = cases.get(e.caseId), d = e.data;
    fail(c, "unknownCase");
    if (e.kind === "edit") fail(d.path === "correctKey" ? c.options.some(o => o.key === d.value) :
      LANGS.includes(d.lang) && text(d.value) && typeof at(c, d.path)?.[d.lang] === "string" &&
      (editable(c).includes(d.path) || /^options\.\d+\.name$/.test(d.path)), "badEvent");
    if (e.kind === "image") fail(d.choice === "case" || d.choice === "privacy" && c.privacyCrop, "badEvent");
    if (e.kind === "flag") fail(FLAGS.includes(d.type) && text(d.text), "badEvent");
    if (e.kind === "note") fail(typeof d.text === "string", "badEvent");
    if (e.kind === "language") fail(LANGS.includes(d.lang) && ["ok", "changes"].includes(d.verdict) && text(d.hash), "badEvent");
    if (e.kind === "privacy") fail(["clear", "not_clear", "needs_evidence"].includes(d.verdict) && text(d.hash) && text(d.note), "badEvent");
    if (e.kind === "reopen") fail(text(d.reason), "badEvent");
    if (e.kind === "resolution") fail(OUTCOMES.includes(d.outcome) && text(d.reason) && text(d.bundle) && Array.isArray(d.decisionIds) && d.decisionIds.length > 1 && d.decisionIds.every(text), "badEvent");
  }
  async function checkRow(row, cases) {
    const policy = P(), s = row?.snapshot;
    fail(row?.schemaVersion === 2 && text(row.id) && text(row.savedAt) && Array.isArray(row.parents) && Number.isSafeInteger(row.version) &&
      row.version > 0 && s?.content?.id === row.caseId, "badRow");
    fail(cases.has(row.caseId), "unknownCase");
    fail(row.session === undefined || text(row.session?.id) && typeof row.session.independent === "boolean", "badRow");
    // Recompute both fingerprints: a changed snapshot cannot keep its approval.
    fail(await policy.hash(s.content) === row.fingerprint && await policy.hash(s) === row.bundle, "badHash");
    policy.validate(row, {fingerprint: row.fingerprint, bundle: row.bundle, snapshot: s, extra: []});
    fail(cases.get(row.caseId).confirmation.verificationCategory !== "D" || !policy.approvals.includes(row.verdict), "categoryD");
  }
  const reviewerId = name => name.trim().toLocaleLowerCase("tr").replace(/\s+/g, " ");
  async function plan(pack, state, cases) {
    fail(pack && FORMATS.includes(pack.format) && Array.isArray(pack.clinical) && Array.isArray(pack.events), "badFormat");
    const known = new Map([...state.rows, ...state.events].map(x => [x.id, x])), out = {rows: [], events: [], same: 0, rejected: [], package: pack.package};
    for (const [list, target, check] of [[pack.clinical, out.rows, checkRow], [pack.events, out.events, checkEvent]]) {
      for (const x of list) {
        try {
          await check(x, cases);
          const old = known.get(x.id);
          if (old) { fail(await P().hash(old) === await P().hash(x), "conflict"); out.same++; continue; }
          known.set(x.id, x); target.push(x);
        } catch (e) { out.rejected.push({id: x?.id || "?", caseId: x?.caseId || "?", reason: e.message}); }
      }
    }
    return out;
  }
  return {LANGS, FORMAT, FORMATS, EVENT, KINDS, OUTCOMES, covers, bindingFor, samePerson, nameOf, sight, side, disagreement, migration, SECTIONS, FLAGS, TEXTS, sha256, ensureCrypto, at, editable, effective, chosenImage, record, binding,
    languageContent, languageHash, privacyHash, standing, person, clinicalStatus, latest, openFlags, languageStatus, privacyStatus, gates,
    checkEvent, checkRow, reviewerId, plan, clone, byTime};
});
