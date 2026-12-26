/* DRAFT — CLINICIAN REVIEW REQUIRED. Evidence audit: what was read for each reference, and which reference carries which statement.
   Access "abstract": the full text was not reachable from the research environment, so only the PubMed abstract was read. The reason is listed below. */
(function (root) {
  "use strict";
  const f = (read, strength, limits) => ({ access: "full text", read, strength, limits }), a = (strength, limits) => ({ access: "abstract", read: "PubMed abstract", strength, limits });
  root.DDX_EVIDENCE = {
    garbe2025: a("Guideline, consensus based", "Recommendation level and wording of the full guideline not checked."),
    stratigos2026: a("Guideline, consensus based", "Recommendation level and wording of the full guideline not checked."),
    lallas2018: f("Abstract, methods, results and tables 1 to 3", "Retrospective diagnostic accuracy study, 1285 lesions, blinded readers", "Flat lesions only. Nevi that were not excised (262) rest on at least one year of follow-up. Sensitivity and specificity are not reported."),
    menzies2008: a("Retrospective multicenter study with separate test set", "Glass-plate dermoscopy; polarized features not covered."),
    carrera2017: f("Abstract, methods, results and tables", "Retrospective series, 134 melanomas with histopathology", "No comparison group of true keratoses. Agreement between the two observers was 77.6%; the second observer recognized 88.1% of the melanomas. Comedo-like openings are 30.5% in the abstract and 30.6% in the table."),
    menzies2000: a("Case-control study with separate test set", "142 lesions per group, immersion technique, older imaging."),
    reiter2021: f("Results, sections on vessels, white structures and pigmented versus non-pigmented BCC", "Systematic review and meta-analysis, 31 studies", "Considerable heterogeneity between studies. Frequencies in BCC only; they do not show specificity."),
    schiffner2000: a("Retrospective series, 87 facial lesions", "37 malignant lesions, single center."),
    tiodorovic2015: a("Retrospective series, 201 lentigo maligna", "No control group."),
    lallas2016: a("Retrospective multicenter comparison, 144 lesions", "56 pigmented actinic keratoses; reader agreement not in the abstract."),
    zaballos2008: a("Prospective morphological series, 412 lesions", "No comparison with melanoma."),
    argenziano2004: a("Retrospective series, 531 excised lesions with vessels", "Only lesions in which vessels were visible; percentages do not apply to all lesions."),
    lin2023: f("Abstract, methods and results", "Small descriptive series, 31 patients", "All lesions were facial; the case used here is on the chest. The abstract speaks of histological diagnosis, but the methods state pathological examination in only four patients."),
    rosendahl2012: a("Observer-masked study, 206 raised non-pigmented lesions", "One practice."),
    nirenberg2021: a("Narrative review", "Opinion on an open debate. A correction is listed in PubMed."),
    zalaudek2012: a("Retrospective series, 243 facial tumors", "Facial lesions only; sensitivity and specificity were not assessed."),
    zaballos2007: a("Retrospective multicenter comparison, 256 lesions", "32 lesions per group. Values apply to solitary angiokeratoma."),
    mun2013: a("Comparison of 90 hemorrhages with 16 nail-unit melanomas", "Few melanomas. A correction is listed in PubMed."),
    wu2026: f("Methods, results and limitations", "Large retrospective series, 420 patients", "None of the hemorrhages was confirmed by histopathology."),
    koga2011: a("Expert review", "No frequencies."),
    sawada2014: a("Prospective follow-up of 137 patients", "Most lesions were judged benign by follow-up, not by tissue."),
    saida2004: a("Retrospective multicenter study, 712 lesions with histopathology", "Japanese hospitals; values apply to volar skin. Correspondence on the article exists."),
    slawinska2022: f("Results and figure legends", "Retrospective comparison, 502 BCC and 61 trichoblastic tumors", "No polarized images; groups of very different size."),
    papageorgiou2021: a("Retrospective comparison, 165 lesions with histopathology", "Covers irritated keratoses only. The keratoses used here are not recorded as irritated."),
    bugatti2007: a("Descriptive series, 16 lesions", "Very small; no control group."),
    watanabe2016: f("Results and discussion", "Follow-up series, 17 cases", "Very small; most diagnoses rest on dermoscopy."),
    elmas2020: f("Results and discussion", "Descriptive series, 20 patients", "No melanoma control group."),
    won2023: a("Descriptive series, 50 lesions", "No journal DOI is recorded in PubMed. Comparison with melanoma relies on known patterns."),
    pgks2019: f("Methods and results", "Retrospective comparison, 30 and 30 lesions", "Small; nodular Kaposi sarcoma only."),
    zaballos2018: a("Multicenter series, 45 lesions with histopathology", "No comparison with Kaposi sarcoma."),
    ks2026: f("Results and table of findings by stage", "Retrospective series, 254 lesions", "Frequencies in Kaposi sarcoma only; no benign control group."),
    ozdemir2026: a("Systematic review, 45 lesions", "Mostly case reports, so conspicuous findings may be over-represented."),
    bottoni2013: a("Case series, 5 patients", "Description, not a diagnostic study."),
    peris2023: a("Guideline, consensus based", "Recommendation level and wording of the full guideline not checked."),
    bccs2k2024: f("Short version, section on dermoscopic diagnosis", "Guideline, S2k (consensus based)", "The detailed dermoscopy chapter is only in the German long version, which could not be opened."),
    argenziano2011: a("Retrospective study, 283 nodular lesions", "Nodular lesions with little or no flat part. Blue-black color alone is not specific."),
    stojkovic2021: a("Retrospective multicenter comparison, 243 lesions", "Studies combined blue nevi; the case used here is a common blue nevus."),
    idslm2026: f("Section on dermoscopy and table of criteria", "Expert consensus of the International Dermoscopy Society", "Consensus and literature review, not a new accuracy study."),
    pan2008: a("Retrospective study, 300 lesions", "Convenience sample; no test of reader agreement."),
    lallas2017: a("Data synthesis of 15 studies and expert consensus", "Management part is consensus. Pigmented Spitz and Reed nevi are grouped together.")
  };
  /* Why a full text could not be read (checked 2026-12-26 through PubMed Central and Europe PMC).
     A host name means: a free copy exists, but this environment may not open the host. Everything else read as abstract needs a subscription. */
  root.DDX_FULLTEXT_BLOCKED = { menzies2008: "docusalut.com", menzies2000: "jamanetwork.com", tiodorovic2015: "arts.units.it", koga2011: "soar-ir.repo.nii.ac.jp", won2023: "www.researchsquare.com (preprint)", peris2023: "www.ejcancer.com" };
  /* Reference for each sentence of the general section, in order. */
  root.DDX_GENERAL_REFS = {
    "001": "lallas2018 lallas2018", "002": "garbe2025 garbe2025", "003": "menzies2008 menzies2008", "004": "carrera2017 carrera2017", "005": "carrera2017 carrera2017", "006": "menzies2000 menzies2000", "007": "schiffner2000 tiodorovic2015",
    "008": "lallas2016 lallas2016 lallas2016", "009": "tiodorovic2015 tiodorovic2015", "010": "zaballos2008 zaballos2008", "011": "argenziano2004+reiter2021 lin2023", "012": "argenziano2004 argenziano2004", "013": "rosendahl2012 nirenberg2021 stratigos2026",
    "014": "zalaudek2012 zalaudek2012 rosendahl2012", "015": "zalaudek2012 stratigos2026", "016": "zaballos2007 zaballos2007", "017": "mun2013 mun2013 wu2026", "018": "koga2011 sawada2014", "019": "saida2004 -", "020": "slawinska2022 slawinska2022",
    "021": "zalaudek2012 rosendahl2012", "022": "argenziano2004 menzies2008", "023": "menzies2008 argenziano2004", "024": "carrera2017 carrera2017", "025": "zaballos2008 garbe2025", "026": "lallas2018", "027": "bugatti2007 bugatti2007 watanabe2016",
    "028": "menzies2000 reiter2021", "029": "menzies2000 menzies2000", "030": "lallas2018 garbe2025", "031": "reiter2021 rosendahl2012", "032": "papageorgiou2021 papageorgiou2021", "033": "saida2004", "034": "saida2004", "035": "elmas2020 won2023",
    "036": "koga2011 sawada2014", "037": "pgks2019 pgks2019", "038": "zaballos2018 ks2026", "039": "ozdemir2026 zaballos2008", "040": "bottoni2013 garbe2025", "041": "peris2023 bccs2k2024", "042": "carrera2017 garbe2025", "043": "papageorgiou2021 stratigos2026",
    "044": "menzies2000 reiter2021", "045": "argenziano2011 stojkovic2021", "046": "idslm2026 lallas2016", "047": "pan2008 pan2008", "048": "lallas2017 lallas2017"
  };
  /* Wording changed after the audits of v0.1 and v0.2. */
  root.DDX_REVISIONS = {
    "ddx-005.whySimilar": "Sun damage and gray removed; each is recorded for one side only.", "ddx-005.shared.1": "Gray removed; recorded for one side only.",
    "ddx-007.whySimilar": "Flat surface removed; recorded for one side only.", "ddx-007.shared.1": "Sun damage removed; recorded for one side only.",
    "ddx-022.target.1": "Raised pink-purple nodule comes from the clinical photograph, not from this image.", "ddx-022.other.2": "Branching vessels removed; not in the case record.", "ddx-022.uncertainty": "States that branching and caliber are not recorded and that line thickness alone does not decide.", "ddx-022.takeHome": "Pair rated uncertain.", "ddx-034.uncertainty": "Not to be called a parallel ridge pattern without confirmation.", "ddx-007.clue": "Marked as probable.", "ddx-008.clue": "Marked as probable.", "ddx-008.weighs": "Marked as probable.",
    "ddx-023.target.2": "Brown pigment at the base removed from the findings; not in the case record.", "ddx-023.other.2": "Curved vessels removed from the findings; not in the case record.", "ddx-023.uncertainty": "Unrecorded observations named as questions for the clinician.",
    "ddx-024.shared.1": "Dark brown reduced to brown.", "ddx-024.other.2": "Dark round openings removed from the findings; not in the case record.", "ddx-024.weighs": "Pale specks are not treated as milia-like cysts.", "ddx-024.uncertainty": "Unrecorded observations named as questions for the clinician.",
    "ddx-028.shared.1": "Sharp border removed for both; recorded on this image for one side only.", "ddx-028.shared.2": "Source is the clinical photograph.",
    "ddx-042.whySimilar": "Notched outline removed; recorded for one side only.", "ddx-042.shared.1": "Clear border removed as a shared finding; recorded for one side only.", "ddx-042.weighs": "Strength of the statement reduced.",
    "ddx-048.shared.2": "Source is the clinical photograph.", "ddx-048.uncertainty": "Statement on the weight of age reduced.",
    "ddx-026.takeHome": "Continuum replaced by overlap; no source for a continuum.", "ddx-029.general.1": "Subject corrected: the model has the specificity, not the tumor.", "ddx-045.takeHome": "Rule on colors reduced.", "ddx-045.uncertainty": "Advanced removed; the stage is not recorded.",
    "ddx-011.general.2": "Site (face) added, because the cited series contains facial lesions only.",
    "ddx-017.general.1": "Number of melanomas (16) added, so that 81% is read correctly.",
    "ddx-007.takeHome": "Advice on biopsy removed; it had no source in this pair.", "ddx-010.takeHome": "Advice on examination removed.", "ddx-012.takeHome": "Advice on biopsy removed; it had no source in this pair.",
    "ddx-013.takeHome": "Management advice replaced by what the image can show.", "ddx-014.takeHome": "Advice on biopsy removed.", "ddx-015.takeHome": "Management advice removed.", "ddx-016.takeHome": "Advice on tissue sampling removed.", "ddx-017.takeHome": "Follow-up advice removed."
  };
  const sentences = text => text.split(/(?<=\.)\s+(?=[A-Z])/);
  /* A documented in the case, B general knowledge from literature, C seen on the image only, D needs clinician confirmation. */
  root.DDX_CLAIMS = function (pair, copy, cases) {
    const out = [], kind = key => Object.entries(pair.basis).find(([, keys]) => keys.includes(key))?.[0] || "A";
    const add = claim => out.push({ ...claim, id: `${pair.id}.${claim.id}`, revised: root.DDX_REVISIONS[`${pair.id}.${claim.id}`] || null });
    const record = { shared: [pair.target, pair.other], target: [pair.target], other: [pair.other] };
    const note = { A: "Recorded observation", C: "Seen by the author on the image; not in the case record", D: "Uncertain in the record or on the image" };
    for (const list of ["shared", "target", "other"]) copy[list].forEach((text, i) => { const c = kind(`${list}.${i}`); add({ id: `${list}.${i + 1}`, class: c, text, source: note[c], cases: record[list], refs: [] }); });
    const refs = root.DDX_GENERAL_REFS[pair.id.slice(4)].split(" ");
    sentences(copy.general).forEach((text, i) => { const ids = refs[i] === "-" ? [] : refs[i].split("+"); add({ id: `general.${i + 1}`, class: ids.length ? "B" : "D", text, source: ids.length ? "Literature" : "Note by the author", cases: [], refs: ids }); });
    for (const key of ["whySimilar", "clue", "weighs", "trap", "uncertainty", "limits", "takeHome"]) if (copy[key]) add({ id: key, class: "D", text: copy[key], source: "Teaching statement by the author", cases: [], refs: [] });
    copy.misleading.forEach((text, i) => add({ id: `misleading.${i + 1}`, class: "D", text, source: "Teaching statement by the author", cases: [], refs: [] }));
    if (cases) for (const claim of out) claim.applies = claim.class === "B" ? "Disease level only; not a finding of these two cases" : claim.cases.length ? claim.cases.join(", ") : "This comparison";
    return out;
  };
  root.DDX_SENTENCES = sentences;
}(typeof window === "undefined" ? globalThis : window));
