"use strict";
// Resolve live records from the same registries used by Academy. Never publish a case snapshot.
const w = require("./catalog");
const { records } = require("../../image-registry.json");
const { idOf } = require("../../lesion-identity");
const { links } = require("../pattern").loadPatternData();
const { verifiedAnnotations } = require("../../image-viewer");
const fs = require("node:fs");
const crypto = require("node:crypto");
const assets = new Map(records.map(a => [a.path,a]));
const read = file => fs.readFileSync(file+".js","utf8");
const exercise = read("pattern-exercise"), transfer = read("transfer-practice");
const terms = {
  "typical-network": /\b(typical|regular) pigment network/,
  "atypical-pigment-network": /atypical (pigment |thickened )?network/,
  "abrupt-cutoff": /abrupt (network )?cutoff/,
  "negative-network": /negative network/,
  "dots-globules": /\b(dots?|globules?)\b/,
  "peripheral-streaks": /peripheral streaks|pseudopods/,
  "blue-white-veil": /blue.white veil/,
  regression: /regression(?!-like)/,
  peppering: /peppering/,
  "shiny-white": /shiny white (structures|areas|lines|streaks)|chrysalis/,
  structureless: /structureless/,
  "angulated-lines": /angulated lines|angular lines/,
  "parallel-ridge-pattern": /parallel ridge/,
  "parallel-furrow-pattern": /parallel furrow/,
  "arborizing-vessels": /arbori[sz]ing vessels/,
  "dotted-vessels": /dotted (and short linear )?vessels/,
  "glomerular-vessels": /glomerular vessels/,
  "polymorphous-vessels": /polymorphous vessels/,
  "hairpin-vessels": /hairpin vessels/,
  "comma-vessels": /comma vessels/,
  lacunae: /lacunae/,
  "milia-like-cysts": /milia.like cyst/,
  "comedo-like-openings": /comedo.like opening/,
  "fissures-ridges": /fissures and ridges|ridges and fissures/,
  "maple-leaf-like-areas": /leaf.like (pigment )?areas/,
  "spoke-wheel": /spoke.wheel/,
  "blue-gray-ovoid-nests": /blue.gr[ae]y ovoid nests/
};
const clues = w.DOCUTIS_INSITU_CLUE_MEDIA;
function inventory() {
  const rows = new Map();
  function add(src,caseId,imageId,diagnosis,verification,origin) {
    const a = assets.get(src);
    if (!a) throw Error("Unregistered asset "+src);
    if (rows.has(src)) {
      const prior = rows.get(src);
      prior.aliases.push({origin,caseId,imageId});
      return prior;
    }
    const exclusions = [];
    if (!a.permittedUses.includes("free-academy") || a.reviewStatus.copyright!=="evidence-checked" ||
        !a.sourceUrl || !a.license || !a.attributionText) exclusions.push("rights");
    if (w.DOCUTIS_QUARANTINE.isHidden(src)) exclusions.push("hold");
    if (w.DOCUTIS_QUARANTINE.list.review.includes(src)) exclusions.push("owner-review");
    if (!fs.existsSync(src) || crypto.createHash("sha256").update(fs.readFileSync(src)).digest("hex")!==a.SHA256)
      exclusions.push("revision");
    const row = {caseId,imageId:imageId||a.assetId,assetId:a.assetId,origin,aliases:[],
      diagnosis:diagnosis||null,verification:verification||"unspecified",lesion:idOf(caseId),
      src,revision:a.SHA256,duplicateGroup:a.duplicateGroup,source:a.sourceUrl,figure:a.sourceFigure,
      license:[a.license,a.licenseVersion].join(" "),licenseUrl:a.licenseUrl,credit:a.attributionText,
      privacy:a.privacyReviewStatus,permittedUses:a.permittedUses,exclusions,
      eligible:!exclusions.length,exercises:[...a.modules],evidence:[],annotations:[],
      review:["confirm image-specific finding","check lesion independence","review natural-pixel boundary"],
      contrasts:[],transfers:[]};
    rows.set(src,row);
    return row;
  }
  for (const c of [...w.DOCUTIS_CASES.cases,...w.DOCUTIS_EARLY_CASES]) {
    for (const im of c.images.filter(i=>i.type==="dermoscopy")) {
      const gt=c.diagnosticGroundTruth;
      const r=add(im.src,c.id,im.id,gt.confirmedDiagnosis,gt.confirmationMethod,"case");
      r.verificationDetail=gt.histopathologySource||gt.confirmationNotes;
      if (!w.DOCUTIS_QUARANTINE.playable(c.images)) {
        r.exclusions.push("case-hold");
        r.eligible=false;
      }
      if (w.DOCUTIS_GUIDED_DATA.ids.includes(c.id)) r.exercises.push("Guided Dermoscopy");
      if (exercise.includes('"'+c.id+'"')) r.exercises.push("Pattern Exercise");
      if (transfer.includes('"'+c.id+'"')) r.exercises.push("Transfer Practice");
      for (const p of w.DOCUTIS_SUBTLE_CLUES.filter(p=>p.cases.includes(c.id))) r.exercises.push("subtle/"+p.id);
      for (const p of c.patterns||[]) if (p.modality==="dermoscopy")
        r.evidence.push({level:"B",ref:p.id,text:p.label,certainty:p.certainty,
          canonical:links.find(l=>l.casePatternId===p.id)?.canonicalId});
      for (const f of c.dermoscopicFeatures||[])
        r.evidence.push({level:"B",ref:c.id+"/"+f.token,text:f.label,certainty:"token"});
      for (const o of c.observations||[]) if (o.modality==="dermoscopy" || c.images.length===1)
        r.evidence.push({level:"B",ref:o.id,text:o.text,certainty:"description"});
    }
  }
  for (const c of w.DOCUTIS_SOURCE_STUDIES) for (const i of c.images||[]) if (i.type==="dermoscopy") {
    const r=add(i.src,c.id,i.id,c.diagnosis.en,c.evidence.en,"source-study");
    r.evidence.push({level:"B",ref:c.id+"/observations",text:c.observations.en,certainty:"source description"});
  }
  for (const i of w.DOCUTIS_INSITU_IMAGES) add(i.file,i.id,i.id,i.diagnosis.en,i.confirmType,"insitu");
  for (const p of w.DOCUTIS_CONTRAST_LAB) for (const side of p.sides) {
    const r=add(side.image.src,side.id,side.image.id,side.label.en,side.confirmationMethod,"contrast");
    r.exercises.push("pattern-lab/"+p.id);
    r.evidence.push({level:"A",ref:p.id+"/"+side.id,text:side.observation.en,certainty:"draft"});
    if (side.region) r.annotations.push({ref:"contrast-lab-data/"+p.id+"/"+side.id,status:"suggested"});
  }
  for (const c of w.DOCUTIS_PINK_CASES) for (const i of c.images.filter(i=>i.type==="dermoscopy")) {
    const r=add(i.src,c.id,i.id,c.label.en,c.confirmationMethod,"pink");
    r.evidence.push({level:"B",ref:c.id+"/findings",text:c.findings.en,certainty:"draft"});
  }
  for (const p of w.DOCUTIS_PATTERN_CONTEXT) for (const c of p.cases) {
    const r=add(c.image.src,assets.get(c.image.src).assetId,c.image.id,c.diagnosis[0],c.evidence[0],"context");
    r.exercises.push("context/"+p.id);
    r.evidence.push({level:"B",ref:p.id+"/"+r.assetId,text:c.feedback[0],certainty:"draft"});
  }
  for (const [key,group] of Object.entries(clues.clues)) for (const item of group.items) {
    const i=clues.images[item.imageId];
    if (i.id==="PMC3663390_fig1") continue; // clinical overview
    const r=add(i.file,i.id,i.id,i.diagnosisLabel.en,i.confirmType,"clue");
    const ref="insitu-clue-media/"+key+"/"+i.id;
    r.evidence.push({level:"A",ref,text:item.caption.en,certainty:"draft",role:item.role});
    if (item.markers?.length) r.annotations.push({ref,status:"teaching overlay only"});
  }
  for (const c of w.DOCUTIS_HAIRNAIL_CASES.cases) for (const i of c.images) if (/^(trichoscopy|onychoscopy)$/.test(i.role)) {
    const r=add(i.src,c.id,i.id,c.differentials[0]?.en,"differential only",i.role);
    r.evidence.push({level:"A",ref:c.id+"/"+i.role,text:i.caption.en,certainty:"draft"});
  }
  for (const r of rows.values()) {
    r.byteAliases=records.filter(a=>a.SHA256===r.revision&&a.assetId!==r.assetId).map(a=>a.assetId);
    if (verifiedAnnotations[r.imageId]?.length) throw Error("Re-audit new annotations before counting");
    for (const e of r.evidence) {
      e.source=r.source;
      e.patterns=[];
      if (["not_visible","uncertain"].includes(e.certainty)) continue;
      if (Object.hasOwn(terms,e.canonical)) e.patterns.push(e.canonical);
      // Conservative lexical index for physician retrieval only. Keep original wording.
      if (e.ref.endsWith("/arborizing_vessels")) e.patterns.push("arborizing-vessels");
      for (const sentence of (e.text||"").toLowerCase().split(/[.!?;]/)) {
        if (/\b(no|not|without|absent|rather|unlike|unclear|cannot|avoid|than|may|could|if|neither|lack|versus)\b/.test(sentence)) continue;
        for (const [id,re] of Object.entries(terms)) if (re.test(sentence) && !e.patterns.includes(id)) e.patterns.push(id);
      }
    }
  }
  return [...rows.values()];
}
module.exports={inventory,terms};
