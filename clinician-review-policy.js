/* Local review boundary. No writes to published review data. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DOCUTIS_REVIEW_POLICY = factory();
})(globalThis, function () {
  "use strict";
  const prefix = "docutis-clinician-review-history-v2:";
  const legacy = "docutis-clinician-review-drafts-v1";
  const annotationKey = "docutis-draft-annotations-v1";
  const attestationVersion = "docutis-human-clinical-review-v1";
  const attestationText = "I confirm that I am a human reviewer and that I assessed only the content versions and sections identified by the recorded fingerprints. My decisions apply only to the recorded scope. Clinically meaningful future changes may invalidate the decisions. This educational governance review does not make Docutis an individual diagnostic or treatment service and does not guarantee completeness or universal applicability.";
  const approvals = ["approved", "approved_with_minor_corrections"];
  const verdicts = ["draft", "changes_requested", "rejected", ...approvals];
  const validHash = x => /^sha256-v1:[a-f0-9]{64}$/.test(x);
  const text = value => typeof value === "string" && !!value.trim();
  const assert = (condition, key) => { if (!condition) throw new Error(key); };
  const today = () => new Date().toISOString().slice(0, 10);

  function canonical(value) {
    if (Array.isArray(value)) return value.map(canonical);
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])]));
  }
  const serialize = value => JSON.stringify(canonical(value));
  async function digest(bytes) {
    assert(globalThis.crypto?.subtle, "unverified");
    const result = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(result), n => n.toString(16).padStart(2, "0")).join("");
  }
  async function hash(value) {
    return "sha256-v1:" + await digest(new TextEncoder().encode(serialize(value)));
  }

  // Mirror scripts/case.js. The parity test uses all production cases.
  function clinicalContent({reviewStatus, clinicalReview, images, valueGate, ...record}) {
    return {...record, images: images.map(({accessDate, metadataCheckedAt, ...image}) => image)};
  }

  function validScope(values, allowed) {
    return Array.isArray(values) && new Set(values).size === values.length &&
      values.every(v => text(v) && allowed.includes(v));
  }
  async function bind(record, asset, pilot, annotations, imageDigests) {
    const content = clinicalContent(record);
    const fingerprint = await hash(content);
    assert(asset?.id === record.id && asset.assetType === "case" && asset.schemaVersion === 1 &&
      asset.currentFingerprint === fingerprint && validHash(fingerprint), "unverified");
    const mandatory = ["images","observations","interpretations","dermoscopic-features","differentials",
      "diagnostic-ground-truth","teaching-points","safety-notice","provenance"];
    assert(Array.isArray(asset.sections) && validScope(mandatory, asset.sections) && validScope(asset.sections, mandatory) &&
      serialize(asset.evidenceSources) === serialize([...new Set(record.images.map(i => i.sourceUrl))]) &&
      Array.isArray(asset.evidenceSources) && asset.evidenceSources.every(text), "unverified");
    assert(!pilot || pilot.caseId === record.id, "unverified");
    assert(record.images.length && record.images.every(im => /^sha256:[a-f0-9]{64}$/.test(imageDigests[im.id])), "unverified");
    assert(Array.isArray(annotations) && annotations.every(a => {
      const im = record.images.find(i => i.id === a.imageId);
      return im && a.caseId === record.id && a.source === im.src &&
        a.imageDimensions?.width === im.dimensions.width && a.imageDimensions?.height === im.dimensions.height &&
        a.reviewStatus === "draft — clinician review required" && a.decision === "draft" && text(a.id) &&
        a.sourceFingerprint === imageDigests[im.id] && Number.isSafeInteger(a.version) && a.version > 0;
    }), "badAnnotations");
    const extra = [...(pilot ? ["pilot"] : []), ...(annotations.length ? ["annotations"] : [])];
    const snapshot = {content, pilot, annotations, imageDigests, sections: asset.sections, evidence: [...new Set(asset.evidenceSources)]};
    return {fingerprint, bundle: await hash(snapshot), snapshot, extra};
  }

  function validate(entry, binding) {
    const {reviewer, verdict, reviewedSections, supplementalSections, evidenceSourcesChecked,
      reviewDate, requiredCorrections, reviewerNotes} = entry;
    assert(binding && validHash(binding.fingerprint) && validHash(binding.bundle) &&
      entry.bundle === binding.bundle && entry.fingerprint === binding.fingerprint &&
      entry.caseId === binding.snapshot.content.id && serialize(entry.snapshot) === serialize(binding.snapshot), "invalidated");
    assert(verdicts.includes(verdict), "invalid");
    assert(text(reviewer?.id) && text(reviewer.displayName) && text(reviewer.professionalRole) &&
      text(reviewer.specialtyOrField), "identity");
    assert(/^\d{4}-\d\d-\d\d$/.test(reviewDate) && Number.isFinite(Date.parse(reviewDate)) &&
      new Date(reviewDate).toISOString().slice(0,10) === reviewDate && reviewDate <= today(), "dateError");
    assert(reviewedSections?.length && validScope(reviewedSections, binding.snapshot.sections) &&
      validScope(supplementalSections, binding.extra) && validScope(evidenceSourcesChecked, binding.snapshot.evidence), "scopeError");
    assert(Array.isArray(requiredCorrections) && requiredCorrections.every(text) && typeof reviewerNotes === "string", "invalid");
    if (verdict === "draft") return;
    assert(/^(?:Physician\b|Arzt in Weiterbildung\b)/i.test(reviewer.professionalRole), "roleHint");
    if (approvals.includes(verdict)) {
      assert(reviewedSections.length === binding.snapshot.sections.length &&
        supplementalSections.length === binding.extra.length &&
        evidenceSourcesChecked.length === binding.snapshot.evidence.length, "allRequired");
      assert(!requiredCorrections.length, "openCorrections");
      if (verdict === "approved_with_minor_corrections") assert(text(reviewerNotes), "explain");
    } else assert(requiredCorrections.length, "correctionError");
    assert(entry.attestationVersion === attestationVersion && entry.attestationText === attestationText &&
      entry.provenance === "human-submitted", "attestError");
  }

  // Project only the fields permitted by review-governance. A local rejection or
  // draft has no public schema equivalent. Never coerce it to another verdict.
  function candidate(entry, binding) {
    validate(entry, binding);
    assert([...approvals, "changes_requested"].includes(entry.verdict), "localOnly");
    assert(text(entry.id) && entry.reviewer.publicDisplayConsent === true, "consentError");
    const {id, displayName, professionalRole, specialtyOrField} = entry.reviewer;
    const decision = {
      id: entry.id, assetId: entry.caseId, assetType: "case", contentFingerprint: binding.fingerprint,
      schemaVersion: 1, reviewerId: id, reviewerRole: professionalRole, reviewDate: entry.reviewDate,
      reviewedSections: entry.reviewedSections, evidenceSourcesChecked: entry.evidenceSourcesChecked,
      verdict: entry.verdict, requiredCorrections: entry.requiredCorrections,
      ...(text(entry.reviewerNotes) ? {reviewerNotes:entry.reviewerNotes} : {}),
      attestationText, attestationVersion, provenance: entry.provenance, supersededBy: null
    };
    return {schemaVersion:1, attestationVersion, reviewers:[{id, displayName, professionalRole,
      specialtyOrField, publicDisplayConsent:true}], decisions:[decision]};
  }

  // One new key per revision. Never rewrite an earlier value. Simultaneous
  // branches are detectable and block export until deliberately reconciled.
  function history(storage) {
    const records = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (!key?.startsWith(prefix)) continue;
      const row = JSON.parse(storage.getItem(key));
      assert(row?.schemaVersion === 2 && text(row.id) && prefix + row.id === key &&
        text(row.caseId) && row.caseId === row.snapshot?.content?.id &&
        Number.isSafeInteger(row.version) && row.version > 0 && verdicts.includes(row.verdict) &&
        validHash(row.bundle) && validHash(row.fingerprint) && Array.isArray(row.parents), "storage");
      records.push(row);
    }
    return records.sort((a,b) => b.version - a.version || b.id.localeCompare(a.id));
  }
  function heads(rows) {
    const prior = new Set(rows.flatMap(r => r.parents));
    return rows.filter(r => !prior.has(r.id)).map(r => r.id).sort();
  }
  function append(storage, entry, binding, expectedHeads) {
    validate(entry, binding);
    const rows = history(storage).filter(r => r.caseId === entry.caseId);
    const parents = heads(rows);
    assert(serialize(parents) === serialize(expectedHeads), "changed");
    const row = {...entry, parents, version: (rows[0]?.version || 0) + 1,
      schemaVersion: 2, id: "local-" + crypto.randomUUID(), savedAt: new Date().toISOString()};
    assert(!storage.getItem(prefix + row.id), "storage");
    storage.setItem(prefix + row.id, JSON.stringify(row));
    return row;
  }
  function differences(before, after, path = "") {
    if (before === after) return [];
    if (before && after && typeof before === "object" && typeof after === "object") {
      return [...new Set([...Object.keys(before), ...Object.keys(after)])].flatMap(key =>
        differences(before[key], after[key], path ? path + "." + key : key));
    }
    return [{path, before, after}];
  }
  return {prefix, legacy, annotationKey, verdicts, approvals, attestationVersion, attestationText,
    today, digest, hash, clinicalContent, bind, validate, candidate, history, heads, append, differences};
});
