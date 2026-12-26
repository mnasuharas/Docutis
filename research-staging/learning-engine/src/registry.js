/* Read-only view of the production case files. Copies no findings: it keeps references to the loaded records. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("../data/taxonomy"), require("./integrity"), require("./scheduler"));
  else (root.DLE = root.DLE || {}).registry = factory(root.DLE.taxonomy, root.DLE.integrity, root.DLE.scheduler);
})(typeof window !== "undefined" ? window : globalThis, function (taxonomy, integrity, scheduler) {
  "use strict";
  function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function create({ index, details, patterns, blickPool = [], links = [] }) {
    const lesionOf = integrity.lesionIndex(links);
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
      cases.set(row.id, {
        id: row.id, lesion: lesionOf(row.id), group, also: taxonomy.also(record.diagnosisLabel), family: taxonomy.familyOf(record.category), level: record.educationalLevel,
        clinical: types.has("clinical"), dermoscopy: types.has("dermoscopy"), patterns: [...new Set(ids)],
        modules: ["focus", blick.has(row.id) && "blick", row.academy && "academy", (row.compareWith || []).length && "comparison"].filter(Boolean), record
      });
    }
    for (const c of cases.values()) for (const d of c.record.differentials || []) {
      const g = taxonomy.groupOf(d.diagnosis);
      if (g && !groupLabel.has(g)) groupLabel.set(g, d.diagnosis);
    }
    const lesions = [...new Set([...cases.values()].map(c => c.lesion))];
    const broad = f => ["infection", "inflammatory", "other"].includes(f) ? "general" : "tumour";

    /* Four answers: the recorded group plus three others. First from the case's own differentials,
       then from recorded diagnoses of the same family. Close relatives of the right answer are left out. */
    function options(caseId) {
      const c = cases.get(caseId);
      const blocked = new Set([taxonomy.lineage(c.group), ...c.also.map(taxonomy.lineage)]);
      const picks = [];
      const add = group => {
        if (!group || picks.length >= 3 || blocked.has(taxonomy.lineage(group))) return;
        blocked.add(taxonomy.lineage(group)); picks.push(group);
      };
      const rec = c.record;
      add(rec.closestMimic && taxonomy.groupOf(rec.closestMimic.name));
      for (const d of rec.differentials || []) add(taxonomy.groupOf(d.diagnosis));
      const rng = scheduler.seeded(hash(caseId));
      const pool = test => scheduler.shuffle([...new Set([...cases.values()].filter(test).map(o => o.group))].sort(), rng);
      if (picks.length < 3) pool(o => o.family === c.family).forEach(add);
      if (picks.length < 3) pool(o => broad(o.family) === broad(c.family)).forEach(add);
      return scheduler.shuffle([c.group, ...picks], rng);
    }
    /* Documented reason why the chosen group differs from this case, if the record has one. */
    function distinction(caseId, group) {
      const row = (cases.get(caseId).record.differentials || []).find(d => taxonomy.groupOf(d.diagnosis) === group);
      return row ? row.teachingDistinction || null : null;
    }
    const metadata = test => [...new Set([...cases.values()].flatMap(test))].filter(Boolean);
    function filter(f = {}) {
      return lesions.filter(id => {
        const c = cases.get(id);
        return (!f.group || c.group === f.group) && (!f.family || c.family === f.family) && (!f.pattern || c.patterns.includes(f.pattern)) &&
          (!f.modality || c[f.modality]) && (!f.level || c.level === f.level) && (!f.module || c.modules.includes(f.module));
      });
    }
    /* Filters that name a disease, family or pattern tell the learner something about the answer. */
    const targeted = f => Boolean(f && (f.group || f.family || f.pattern));
    return Object.freeze({
      cases, lesions, lesionOf, patternById, options, distinction, filter, targeted,
      groups: metadata(c => [c.group]), families: metadata(c => [c.family]), patternIds: metadata(c => c.patterns), levels: ["introductory", "intermediate", "advanced"], modules: metadata(c => c.modules),
      groupOfCase: id => cases.has(id) ? cases.get(id).group : null, labelOfGroup: g => groupLabel.get(g) || null
    });
  }
  return Object.freeze({ create, hash });
});
