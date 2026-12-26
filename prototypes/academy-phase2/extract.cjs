// Offline projection of approved repository records. Run from this directory with Node.
const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const window = { DOCUTIS_LOCALE: { refresh() {} } };
const read = (name) => fs.readFileSync(__dirname + "/../../" + name + ".js", "utf8");
for (const name of [
  "clinical-schema",
  "data",
  "case-data",
  "case-batches",
  "pattern-data",
  "how-to-think-data",
  "case-prose-locale",
  "clinical-locale",
  "profile-locale",
  "remainder-locale",
  "german-locale",
  "german-case-locale",
  "german-reference-locale",
  "review-status",
  "review-status-cases",
])
  vm.runInNewContext(read(name), { window });
const {
  DOCUTIS_DATA: D,
  DOCUTIS_CASES: C,
  DOCUTIS_PATTERNS: P,
  DOCUTIS_HOW_TO_THINK: T,
  DOCUTIS_REVIEW_STATUS: R,
} = window;
const dict = {};
const block = read("locale")
  .split('Object.assign(translations, {\n    "Asymmetric thickness"')[1]
  .split("\n  });")[0];
Object.assign(dict, vm.runInNewContext('({"Asymmetric thickness"' + block + "})"));
const tr = {
  ...dict,
  ...window.DOCUTIS_REMAINDER_LOCALE,
  ...window.DOCUTIS_CLINICAL_LOCALE,
  ...window.DOCUTIS_PROFILE_LOCALE,
  ...window.DOCUTIS_CASE_PROSE_LOCALE,
};
const de = { ...window.DOCUTIS_GERMAN_REFERENCE, ...window.DOCUTIS_GERMAN_LOCALE };
function local(en) {
  assert(tr[en] && de[en], "Missing translation: " + en);
  return { en, tr: tr[en], de: de[en] };
}
const order = ["15", "24", "16", "25", "13", "09"];
const cases = order.map((n) => {
  const id = "case-d20261224-" + n,
    c = C.cases.find((x) => x.id === id);
  assert.equal(R.assets.find((x) => x.id === id).status, "review required");
  assert.equal(c.annotations.length, 0);
  const pair = C.pairProvenance.find((p) => p.caseId === id);
  if (c.images.length > 1) assert.equal(pair.provenance, "same_lesion_confirmed");
  const images = c.images.map(
    ({
      id,
      type,
      src,
      source,
      sourceUrl,
      creator,
      license,
      licenseUrl,
      attribution,
      modificationsNotes,
      alt,
      sourceVerificationStatus,
      patientIdentifiable,
    }) => {
      assert.equal(sourceVerificationStatus, "verified");
      assert.equal(patientIdentifiable, false);
      assert.equal(license, "CC BY 4.0");
      assert(/^assets\/media\/cases\/batch-20261224-diversity\/\d+-(clinical|dermoscopy)\.jpg$/.test(src));
      if (c.images.length > 1)
        assert((type === "clinical" ? pair.clinicalImageIds : pair.dermoscopicImageIds).includes(id));
      assert(c.observations.some((x) => x.modality === type && x.text === alt));
      return {
        id,
        type,
        src,
        alt: local(alt),
        source,
        sourceUrl,
        creator,
        license,
        licenseUrl,
        attribution,
        modificationsNotes,
      };
    },
  );
  const diff = c.differentials.find((x) => x.diagnosis !== c.diagnosisLabel);
  return {
    id,
    images,
    pair: pair.provenance,
    site: c.patientContext.anatomicalSite,
    context: c.patientContext.presentationNotes ? local(c.patientContext.presentationNotes) : null,
    diagnosis: local(c.diagnosisLabel),
    disease: c.diseaseId,
    method: local(c.diagnosticGroundTruth.confirmationNotes),
    thought: T[id],
    clue: local(c.teachingPoints[0].text),
    observations: c.observations.map((x) => ({ type: x.modality, text: local(x.text) })),
    differential: local(diff.diagnosis),
    contrast: diff.contradictingFeatures.map(local),
    patterns: c.patterns
      .map((x) => P.links.find((l) => l.casePatternId === x.id)?.canonicalId)
      .filter(Boolean),
  };
});
const diseases = {};
for (const d of D.diseases.filter((x) => cases.some((c) => c.disease === x.id))) {
  const fields = ["description", "clinical", "dermoscopy", "differential", "treatment", "followup"];
  const r = R.assets.find((x) => x.id === d.id);
  const article = (diseases[d.id] = {
    id: d.id,
    status: r?.status || d.reviewStatus,
    refs: d.references,
    ...Object.fromEntries(fields.filter((k) => d[k]).map((k) => [k, local(d[k])])),
  });
  if (d.id === "cutaneous-melanoma") {
    article.histology = local(d.clinicalProfile.histopathology);
    article.diagnostics = d.clinicalProfile.diagnostics.map((x) => local(x.indication));
    article.recognition = local(d.clinicalProfile.presentation.morphology.text);
  }
}
const patterns = P.patterns
  .filter((p) => cases.some((c) => c.patterns.includes(p.id)))
  .map((p) => ({
    id: p.id,
    mode: p.modality,
    name: local(p.displayName),
    definition: tr[p.definition] ? local(p.definition) : null,
    refs: p.sourceIds.map((id) => P.sources[id]).filter(Boolean),
  }));
fs.writeFileSync(
  __dirname + "/snapshot.js",
  "// Generated locally by extract.cjs. Original review status and licences apply.\nwindow.phaseData=" +
    JSON.stringify({ cases, diseases, patterns }) +
    ";\n",
);
