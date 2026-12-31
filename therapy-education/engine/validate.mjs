/* Content validator. Pure functions: takes data, returns { errors, warnings }. No I/O. */
export const LANGS = ["de", "tr", "en"];
export const REVIEW_STATUSES = ["clinician review required"];
export const EVIDENCE_LABELS = ["approved", "offlabel", "limited", "consensus", "unverified"];
/* Tokens that contain digits but are names, not quantities. */
const NAMES = /CYP\d\w*|IL-?\d+\w*|IL-\d+(?:\/\d+)*|\bH1\w*(?:'e)?|JAK-?\d\w*|\bT4\b|\bB12\b|HLA-\w+|TNF-?\w*|PDE-?4|5-(?:Fluorouracil|fluorouracil|florourasil)|SGB V|Q-?10|M2\b|G6PD|HIV-?1|COVID-19|tf-\d+|td-\d+|tv-\d+/gi;
export function numbersIn(text) {
  let t = String(text).replace(NAMES, " ").replace(/⁹/g, "e9").replace(/(\d)[ ,.](?=000\b)/g, "$1");
  t = t.replace(/(\d),(\d)/g, "$1.$2");
  return (t.match(/\d+(?:\.\d+)?/g) || []).map(n => String(Number(n)));
}
const uniq = a => [...new Set(a)];
const sorted = a => uniq(a).sort((x, y) => Number(x) - Number(y));

/* Walks any content object and yields every trilingual text with its path. */
export function* texts(node, path = "") {
  if (!node || typeof node !== "object") return;
  if (LANGS.some(l => typeof node[l] === "string")) { yield { path, node }; return; }
  if (Array.isArray(node)) { for (let i = 0; i < node.length; i++) yield* texts(node[i], `${path}[${i}]`); return; }
  for (const [k, v] of Object.entries(node)) yield* texts(v, path ? `${path}.${k}` : k);
}
export function validate(data, today) {
  const errors = [], warnings = [];
  const err = (rule, where, msg) => errors.push({ rule, where, msg });
  const warn = (rule, where, msg) => warnings.push({ rule, where, msg });
  const { sources, medications, conditions, topics, comparisons, failures, decisions } = data;
  const collections = { medications, conditions, topics, comparisons, failures, decisions };

  /* duplicate ids */
  const seen = new Map();
  for (const [name, list] of Object.entries(collections)) for (const x of list) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(x.id || "")) err("id-format", `${name}/${x.id}`, "invalid id");
    if (seen.has(x.id)) err("duplicate-id", `${name}/${x.id}`, `also in ${seen.get(x.id)}`);
    seen.set(x.id, name);
  }
  /* sources */
  const factNumbers = {};
  for (const [id, s] of Object.entries(sources)) {
    if (s.id !== id) err("duplicate-id", `sources/${id}`, "key and id differ");
    for (const k of ["title", "document", "publisher", "url", "accessed", "region", "scope"]) if (!s[k]) err("source-incomplete", `sources/${id}`, `missing ${k}`);
    if (!s.date) err("source-date", `sources/${id}`, "missing source date");
    if (!/^https:\/\//.test(s.url || "")) err("source-incomplete", `sources/${id}`, "url must be https");
    if (s.validUntil && s.validUntil < today) {
      if (!s.expiredAck) err("source-expired", `sources/${id}`, `expired ${s.validUntil} without acknowledgement`);
      else warn("source-expired", `sources/${id}`, `expired ${s.validUntil}, acknowledged`);
    } else if (s.validUntil && (new Date(s.validUntil) - new Date(today)) / 864e5 < 60) warn("source-expiring", `sources/${id}`, `valid until ${s.validUntil}`);
    factNumbers[id] = Object.fromEntries(Object.entries(s.facts || {}).map(([loc, t]) => [loc, new Set(numbersIn(`${t} ${loc} ${s.document} ${s.title?.en ?? s.title}`))]));
  }
  /* every text: languages, evidence, numbers */
  for (const [name, list] of Object.entries(collections)) for (const x of list) for (const { path, node } of texts(x)) {
    const where = `${name}/${x.id}/${path}`;
    for (const l of LANGS) if (typeof node[l] !== "string" || !node[l].trim()) err("translation-missing", where, l);
    const nums = LANGS.map(l => sorted(numbersIn(node[l] || "")));
    if (node.basis !== undefined || nums[0].length) {
      if (nums.some(n => n.join() !== nums[0].join())) err("translation-numbers", where, nums.map(n => n.join("/")).join(" | "));
    }
    if (node.basis === "source") {
      if (!node.refs?.length) err("evidence-missing", where, "claim without reference");
      const allowed = new Set();
      for (const r of node.refs || []) {
        const s = sources[r.source];
        if (!s) { err("reference-broken", where, `unknown source ${r.source}`); continue; }
        if (!r.locator) err("locator-missing", where, r.source);
        const f = factNumbers[r.source][r.locator];
        if (!f) { err("reference-broken", where, `${r.source} has no recorded locator "${r.locator}"`); continue; }
        f.forEach(n => allowed.add(n));
      }
      for (const n of nums[0]) if (!allowed.has(n)) err("number-unsupported", where, `${n} not in cited source notes (${node.refs.map(r => r.source + "@" + r.locator).join("; ")})`);
    } else if (node.basis === "calculated") {
      const f = (node.refs || []).map(r => factNumbers[r.source]?.[r.locator]);
      if (!f.length || f.some(x => !x)) err("reference-broken", where, "calculation without a valid base value");
    } else if (node.basis === "general") {
      if (nums[0].length) err("number-unsupported", where, `uncited number ${nums[0].join(", ")}`);
    } else if (node.basis === undefined && nums[0].length && !/^(inn|cls|name|title)$/.test(path)) err("number-unsupported", where, `number ${nums[0].join(", ")} outside a sourced claim`);
  }
  /* German teaching documentation: every number must come from its cited sources */
  for (const x of conditions) {
    const w = `conditions/${x.id}/doc`, allowed = new Set();
    if (!x.doc) { err("explanation-missing", w, "no documentation example"); continue; }
    for (const r of x.doc.refs) { const f = factNumbers[r.source]?.[r.locator]; if (!f) err("reference-broken", w, `${r.source}@${r.locator}`); else f.forEach(n => allowed.add(n)); }
    for (const k of ["befund", "beurteilung", "therapie", "aufklaerung", "procedere"]) { if (!x.doc[k]) err("translation-missing", w, k); for (const n of numbersIn((x.doc[k] || "").replace(/F6050|Th 6/g, ""))) if (!allowed.has(n)) err("number-unsupported", `${w}/${k}`, n); }
  }
  /* review status */
  for (const [name, list] of Object.entries(collections)) for (const x of list) if (!REVIEW_STATUSES.includes(x.reviewStatus)) err("review-status", `${name}/${x.id}`, String(x.reviewStatus));
  /* medications: names, concentrations, uses */
  const medIds = new Set(medications.map(m => m.id)), condIds = new Set(conditions.map(c => c.id)), inn = new Map();
  for (const m of medications) {
    if (!sources[m.main]) err("reference-broken", `medications/${m.id}`, `main ${m.main}`);
    for (const l of LANGS) { const k = `${l}:${m.inn[l].toLowerCase()}`; if (inn.has(k)) err("medication-name", `medications/${m.id}`, `same name as ${inn.get(k)}`); inn.set(k, m.id); }
    for (const u of m.uses) { if (!condIds.has(u.condition)) err("reference-broken", `medications/${m.id}`, `condition ${u.condition}`); if (!EVIDENCE_LABELS.includes(u.status)) err("evidence-label", `medications/${m.id}`, u.status); }
    const stated = numbersIn((m.strengths || []).join(" ")), form = new Set(numbersIn(m.forms.de));
    for (const n of stated) if (!form.has(n)) err("concentration-conflict", `medications/${m.id}`, `strength ${n} not in formulation text`);
  }
  /* percent strengths next to a medication name must match the profile */
  const strengthOf = Object.fromEntries(medications.map(m => [m.id, numbersIn((m.strengths || []).join(" ") + " " + m.forms.de)]));
  for (const c of conditions) for (const o of c.options) {
    if (!medIds.has(o.med)) err("reference-broken", `conditions/${c.id}`, `medication ${o.med}`);
    const m = medications.find(k => k.id === o.med), use = m?.uses.find(u => u.condition === c.id);
    if (m && !use) err("medication-use", `conditions/${c.id}`, `${o.med} has no entry for this condition`);
    for (const n of (o.why?.de.match(/\d+(?:,\d+)?(?= ?%[ -](?:Creme|Gel|Salbe|Shampoo|Nagellack))/g) || []).map(n => String(Number(n.replace(",", "."))))) if (!strengthOf[o.med].includes(n)) err("concentration-conflict", `conditions/${c.id}/${o.med}`, n);
  }
  for (const list of [topics, comparisons, failures, decisions]) for (const x of list) {
    for (const id of x.conditions || (x.condition ? [x.condition] : [])) if (!condIds.has(id)) err("reference-broken", x.id, `condition ${id}`);
    for (const id of x.meds || []) if (!medIds.has(id)) err("reference-broken", x.id, `medication ${id}`);
  }
  /* exercises */
  const VERDICTS = ["preferred", "defensible", "not-now", "unsafe"];
  const checkOptions = (where, options) => {
    const ids = options.map(o => o.id); if (uniq(ids).length !== ids.length) err("duplicate-id", where, "option ids");
    if (options.length < 3) err("branching", where, "fewer than three options");
    for (const o of options) { if (!o.why) err("explanation-missing", `${where}/${o.id}`, "no rationale"); if (!VERDICTS.includes(o.verdict)) err("branching", `${where}/${o.id}`, `verdict ${o.verdict}`); }
    if (!options.some(o => o.verdict === "preferred" || o.verdict === "defensible")) err("branching", where, "no acceptable option");
    if (!options.some(o => o.verdict === "not-now" || o.verdict === "unsafe")) err("branching", where, "no unsuitable option");
  };
  for (const x of comparisons) checkOptions(`comparisons/${x.id}`, x.options);
  for (const x of failures) {
    const w = `failures/${x.id}`; checkOptions(w, x.decision.options);
    if (!["drug", "process"].includes(x.process)) err("branching", w, "process");
    if (x.hypotheses.length < 3) err("branching", w, "fewer than three explanations");
    if (!x.hypotheses.some(h => h.fit === "best")) err("branching", w, "no leading explanation");
    for (const h of x.hypotheses) if (!h.why) err("explanation-missing", w, h.id);
    if (!x.counterfactual) err("explanation-missing", w, "counterfactual"); if (!x.lesson) err("explanation-missing", w, "lesson");
    if (!x.ask.some(a => a.key)) err("branching", w, "no key question");
    const days = x.timeline.map(t => t.day); if (days.some((d, i) => i && d <= days[i - 1]) || days[0] !== 0) err("timeline", w, days.join(","));
    if (x.duration !== undefined && days.at(-1) < x.duration) err("timeline", w, "treatment lasts longer than the timeline");
    /* leakage: the hidden cause must not be readable before the learner commits */
    for (const [field, node] of blindTexts(x)) for (const l of LANGS) for (const word of x.leak[l] || []) if (node[l].toLowerCase().includes(word.toLowerCase())) err("leakage", `${w}/${field}`, `${l}: "${word}"`);
    if (!LANGS.every(l => x.leak[l]?.length)) err("leakage", w, "leak words missing");
  }
  for (const x of decisions) {
    const w = `decisions/${x.id}`, steps = new Map(x.steps.map(s => [s.id, s])); if (steps.size !== x.steps.length) err("duplicate-id", w, "step ids");
    if (!x.info.some(i => i.critical)) err("branching", w, "no critical information");
    const reach = new Set(), queue = [x.steps[0].id];
    while (queue.length) { const id = queue.pop(); if (reach.has(id)) { continue; } reach.add(id); const s = steps.get(id); if (!s) { err("branching", w, `missing step ${id}`); continue; } for (const o of s.options) if (o.next && o.next !== "end") queue.push(o.next); }
    for (const s of x.steps) { checkOptions(`${w}/${s.id}`, s.options); if (!reach.has(s.id)) err("branching", w, `unreachable ${s.id}`); if (!s.options.some(o => o.next)) err("branching", w, `${s.id} has no way on`); }
    /* no loops: every path must end */
    const visit = (id, trail) => { if (trail.includes(id)) return err("branching", w, `loop ${[...trail, id].join(">")}`); for (const n of uniq((steps.get(id)?.options || []).map(o => o.next).filter(n => n && n !== "end"))) visit(n, [...trail, id]); };
    visit(x.steps[0].id, []);
    for (const s of x.steps) for (const o of s.options) if (["unsafe", "not-now"].includes(o.verdict) && o.next && o.next !== s.retry) { /* allowed: a consequence step */ }
    if (!x.lesson) err("explanation-missing", w, "lesson");
  }
  return { errors, warnings };
}
export function blindTexts(x) {
  const out = [["title", x.title], ["complaint", x.complaint], ["prescribed", x.prescribed], ["exam", x.exam]];
  x.timeline.forEach((t, i) => out.push([`timeline[${i}]`, t.text]));
  x.ask.forEach(a => out.push([`ask.${a.id}.q`, a.q]));
  return out;
}
