/* Read-only view of the production cases. Lists, filters and answer options come from a small catalogue;
   the full record of a case is looked up only when a screen shows that case. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("../data/taxonomy"), require("../data/diagnosis-levels"), require("../data/answer-rules"), require("./integrity"), require("./scheduler"));
  else (root.DLE = root.DLE || {}).registry = factory(root.DLE.taxonomy, root.DLE.levels, root.DLE.rules, root.DLE.integrity, root.DLE.scheduler);
})(typeof window !== "undefined" ? window : globalThis, function (taxonomy, levels, rules, integrity, scheduler) {
  "use strict";
  function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  const LEVELS = ["introductory", "intermediate", "advanced"];
  // How the source says the diagnosis was confirmed.
  const EVIDENCE = ["histopathology", "laboratory_test", "clinical_diagnosis", "expert_diagnosis", "source_dataset_diagnosis"];
  const SIZE = { standard: 3, advanced: 5 }; // wrong answers offered at each level
  const FLAG = { clinical: 1, dermoscopy: 2, blick: 4, academy: 8, comparison: 16 };

  /* Boils the production files down to what lists, filters, schedules and answer options need. Runs at build time
     (tools/build-catalogue.js) and in the tests. Images, findings and explanations stay in the case records. */
  function describe({ index, details, patterns, blickPool = [] }) {
    const blick = new Set(blickPool.flat(3));
    const linkOf = new Map(((patterns && patterns.links) || []).map(l => [l.casePatternId, l.canonicalId]));
    const tokens = (patterns && patterns.dermoscopicTokenLinks) || {};
    const patternById = new Map(((patterns && patterns.patterns) || []).map(p => [p.id, p]));
    const usable = id => { const p = patternById.get(id); return p && (p.educationalRole === "diagnostic_structure" || p.educationalRole === "descriptive_morphology") && p.modality !== "none"; };
    const cases = new Map(), groupLabel = new Map();
    for (const row of index.cases) {
      const record = details[row.id];
      if (!record || !record.diagnosisLabel) continue;
      const types = new Set(record.images.map(i => i.type));
      const ids = [...(record.dermoscopicFeatures || []).map(f => tokens[f.token]),
        ...(record.patterns || []).filter(p => p.certainty === "clearly_visible").map(p => linkOf.get(p.id))].filter(usable);
      const group = taxonomy.groupOf(record.diagnosisLabel) || taxonomy.slug(record.diagnosisLabel);
      if (!groupLabel.has(group)) groupLabel.set(group, record.diagnosisLabel);
      const flags = (types.has("clinical") ? FLAG.clinical : 0) + (types.has("dermoscopy") ? FLAG.dermoscopy : 0) + (blick.has(row.id) ? FLAG.blick : 0) + (row.academy ? FLAG.academy : 0) + ((row.compareWith || []).length ? FLAG.comparison : 0);
      cases.set(row.id, { id: row.id, chunk: row.chunk, label: record.diagnosisLabel, group, also: taxonomy.also(record.diagnosisLabel), family: taxonomy.familyOf(record.category), level: record.educationalLevel, flags, patterns: [...new Set(ids)], record });
    }
    for (const c of cases.values()) for (const d of c.record.differentials || []) {
      const g = taxonomy.groupOf(d.diagnosis);
      if (g && !groupLabel.has(g)) groupLabel.set(g, d.diagnosis);
    }
    /* The recorded group plus others: first the differentials of the case itself, then realistic alternatives for the site
       (data/answer-rules.js). Left out: relatives of the right answer, and groups that the photograph could not prove wrong.
       Standard shows three alternatives in varied order, advanced up to five with the nearest first. */
    function options(c, level) {
      const rec = c.record, site = rules.SITE_GROUPS.has(c.group) ? rules.siteOf((rec.patientContext || {}).anatomicalSite) : null, size = SIZE[level];
      const never = new Set([...(rules.BLOCK.get(c.group) || []), ...(rules.CASE_BLOCK.get(c.id) || [])]);
      const taken = new Set([taxonomy.lineage(c.group), ...c.also.map(taxonomy.lineage)]), picks = [];
      const add = group => {
        if (!group || picks.length >= size || never.has(group) || taken.has(taxonomy.lineage(group))) return;
        taken.add(taxonomy.lineage(group)); picks.push(group);
      };
      const rng = scheduler.seeded(hash(c.id)), near = rules.CASE_NEAR.get(c.id) || rules.SITE_NEAR[site] || rules.NEAR.get(c.group) || [];
      add(rec.closestMimic && taxonomy.groupOf(rec.closestMimic.name));
      for (const d of rec.differentials || []) add(taxonomy.groupOf(d.diagnosis));
      (level === "advanced" ? near : scheduler.shuffle(near, rng)).forEach(add);
      return scheduler.shuffle([c.group, ...picks], rng);
    }
    const table = () => { const list = [], at = new Map(); return { list, ref: v => { if (!at.has(v)) { at.set(v, list.length); list.push(v); } return at.get(v); } }; };
    const chunks = table(), labels = table(), groups = table(), families = table(), used = table();
    const rows = [...cases.values()].map(c => [c.id, chunks.ref(c.chunk), labels.ref(c.label), groups.ref(c.group), families.ref(c.family), LEVELS.indexOf(c.level), c.flags, c.patterns.map(used.ref), options(c, "standard").map(groups.ref), options(c, "advanced").map(groups.ref), EVIDENCE.indexOf((c.record.diagnosticGroundTruth || {}).confirmationMethod)]);
    return {
      schema: 2, chunks: chunks.list, labels: labels.list, families: families.list,
      groups: groups.list.map(g => [g, groupLabel.get(g) || null]),
      patterns: used.list.map(id => { const p = patternById.get(id); return [id, p.displayName, p.displayNameDe || null]; }),
      cases: rows
    };
  }

  /* catalogue: result of describe(). peek(id): the full record if it is already loaded, otherwise null. */
  function open(catalogue, { links = [], peek = () => null } = {}) {
    const lesionOf = integrity.lesionIndex(links), cases = new Map();
    const groupLabel = new Map(catalogue.groups);
    const patternById = new Map(catalogue.patterns.map(([id, displayName, displayNameDe]) => [id, { id, displayName, displayNameDe }]));
    for (const [id, chunk, label, group, family, level, flags, patterns, options, hard, evidence] of catalogue.cases) {
      const text = catalogue.labels[label];
      cases.set(id, Object.freeze({
        id, lesion: lesionOf(id), chunk: catalogue.chunks[chunk], label: text, group: catalogue.groups[group][0], also: taxonomy.also(text), family: catalogue.families[family], level: LEVELS[level],
        clinical: Boolean(flags & FLAG.clinical), dermoscopy: Boolean(flags & FLAG.dermoscopy), patterns: patterns.map(p => catalogue.patterns[p][0]),
        modules: ["focus", flags & FLAG.blick && "blick", flags & FLAG.academy && "academy", flags & FLAG.comparison && "comparison"].filter(Boolean),
        options: options.map(g => catalogue.groups[g][0]), hardOptions: hard.map(g => catalogue.groups[g][0]), evidence: EVIDENCE[evidence] || null,
        limited: rules.limited(id, catalogue.groups[group][0]), decision: rules.DECISIONS[id] || null, relation: taxonomy.RELATIONS[catalogue.groups[group][0]] || null, specific: levels.forLabel(text), get record() { return peek(id); }
      }));
    }
    const lesions = [...new Set([...cases.values()].map(c => c.lesion))];
    const options = (caseId, level) => cases.get(caseId)[level === "advanced" ? "hardOptions" : "options"].slice();
    /* Documented reason why the chosen group differs from this case. Needs the loaded record. */
    function distinction(caseId, group) {
      const record = cases.get(caseId).record;
      const row = ((record && record.differentials) || []).find(d => taxonomy.groupOf(d.diagnosis) === group);
      return row ? row.teachingDistinction || null : null;
    }
    const metadata = test => [...new Set([...cases.values()].flatMap(test))].filter(Boolean);
    function filter(f = {}) {
      return lesions.filter(id => {
        const c = cases.get(id);
        return (!f.group || c.group === f.group) && (!f.groups || f.groups.includes(c.group)) && (!f.family || c.family === f.family) && (!f.pattern || c.patterns.includes(f.pattern)) &&
          (!f.modality || c[f.modality]) && (!f.level || c.level === f.level) && (!f.module || c.modules.includes(f.module));
      });
    }
    /* Filters that name a disease, family or pattern tell the learner something about the answer. */
    const targeted = f => Boolean(f && (f.group || f.groups || f.family || f.pattern));
    return Object.freeze({
      current: taxonomy.current, cases, lesions, lesionOf, patternById, options, distinction, filter, targeted,
      groups: metadata(c => [c.group]), families: metadata(c => [c.family]), patternIds: metadata(c => c.patterns), levels: LEVELS, modules: metadata(c => c.modules),
      groupOfCase: id => cases.has(id) ? cases.get(id).group : null, labelOfGroup: g => groupLabel.get(g) || null
    });
  }
  const create = ({ index, details, patterns, blickPool, links }) => open(describe({ index, details, patterns, blickPool }), { links, peek: id => details[id] || null });
  return Object.freeze({ EVIDENCE, describe, open, create, hash });
});
