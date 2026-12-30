"use strict";

/**
 * Builds the image-led diagnosis pages (dependency-free Node).
 *
 *   node scripts/diagnosis-pages.js           Check that diagnosis-pages/ matches its sources; exit 1 when it does not.
 *   node scripts/diagnosis-pages.js --write   Rebuild diagnosis-pages/.
 *
 * Disease text, references, case images, credits and picture descriptions come from the existing records and their Turkish and
 * German versions. Only the teaching layer in scripts/diagnosis-pages/ is written by hand. Nothing here changes a review status.
 */

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { SOURCES, PAGES, FOLLOW, SITES } = require("./diagnosis-pages/content.js");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "diagnosis-pages");
const UPDATED = "2026-12-29";
const MIN_PAIRS = 2;

function load() {
  const window = {};
  const box = vm.createContext({ window, self: window, console, document: { documentElement: { lang: "en" } } });
  for (const file of ["data.js", "case-data.js", "followup-data.js", "image-quarantine.js", "clinical-locale.js", "remainder-locale.js", "training-locale.js", "case-prose-locale.js", "german-reference-locale.js"]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), "utf8"), box, { filename: file });
  }
  // german-locale.js also registers page behaviour at its end; only its dictionaries are needed here.
  for (const file of ["german-locale.js", "german-case-locale.js"]) {
    try { vm.runInContext(fs.readFileSync(path.join(ROOT, file), "utf8"), box, { filename: file }); }
    catch (error) { if (!window.DOCUTIS_GERMAN_LOCALE) throw error; }
  }
  return window;
}

function build() {
  const w = load();
  const turkish = Object.assign({}, w.DOCUTIS_REMAINDER_LOCALE, w.DOCUTIS_CLINICAL_LOCALE, w.DOCUTIS_TRAINING_LOCALE, w.DOCUTIS_CASE_PROSE_LOCALE);
  const german = Object.assign({}, w.DOCUTIS_GERMAN_REFERENCE, w.DOCUTIS_GERMAN_LOCALE);
  const cases = new Map(w.DOCUTIS_CASES.cases.map(item => [item.id, item]));
  const review = new Set(w.DOCUTIS_QUARANTINE.list.review || []);
  const three = (english, where) => {
    const all = SITES[english] || [english, turkish[english], german[english]];
    all.forEach((text, n) => { if (!text) throw new Error(`${where}: no ${["English", "Turkish", "German"][n]} text for "${english.slice(0, 80)}"`); });
    return all;
  };
  const tidy = text => text.replace(/ (No diagnosis is included|Tanı yer almaz|Es ist keine Diagnose enthalten)\.$/, "");
  // A sentence ends at . ! ? or ; before a capital letter, but not after a short form such as "z. B." or "e.g.".
  const sentences = text => text.replace(/([.!?;])\s+(?=[A-ZÇĞİÖŞÜÄ"(])/g, (match, mark, at) => /(?:\b(?:z|B|d|h|u|a|e\.g|i\.e|bzw|ca|vs|Dr|Nr|Abb|Std)|\b\d)$/.test(text.slice(0, at)) ? match : `${mark}\n`).split("\n").map(part => part.trim().replace(/;$/, ".")).filter(Boolean);

  const registry = new Map((JSON.parse(fs.readFileSync(path.join(ROOT, "image-registry.json"), "utf8")).records || []).map(item => [item.path, item]));
  const classifyModification = mod => {
    const m = (mod || "").trim();
    if (!m) return "adapted";
    if (/^no crop, annotation, color change, resizing or recompression\./i.test(m) || /^none$/i.test(m)) return "unchanged";
    const cropped = /\b(?:cropped|crop\b|box left [1-9]|box left 0, top [1-9])/i.test(m) && !/\bfull frame\b/i.test(m);
    const reencoded = /\b(?:jpeg quality|re-encod|recompress|resized|long edge|orientation normalized|metadata stripped|metadata omitted)\b/i.test(m);
    if (cropped && reencoded) return "croppedReencoded";
    if (cropped) return "cropped";
    if (reencoded) return "reencoded";
    return "adapted";
  };

  function image(caseId) {
    const record = cases.get(caseId);
    if (!record) throw new Error(`Unknown case ${caseId}`);
    const pick = type => record.images.find(item => item.type === type);
    const clinical = pick("clinical"), dermoscopy = pick("dermoscopy");
    if (!clinical || !dermoscopy) throw new Error(`${caseId}: not a clinical and dermoscopic pair`);
    for (const item of [clinical, dermoscopy]) {
      if (w.DOCUTIS_QUARANTINE.isHidden(item.src) || review.has(item.src)) throw new Error(`${caseId}: image on hold`);
      if (item.license !== "CC BY 4.0") throw new Error(`${caseId}: licence ${item.license}`);
    }
    const own = item => item.attribution.split(/,? (?:https?:|doi:)|\. CC BY/)[0].trim().replace(/\.$/, "");
    const creditOf = item => {
      const reg = registry.get(item.src);
      const isic = (item.attribution.match(/ISIC_\d+/) || [])[0];
      const fig = !isic && item.attribution.match(/\bFigure\s+\d+[^.,;]*/i)?.[0];
      let text = own(item);
      if (fig && !text.includes(fig)) text = `${text}, ${fig}`;
      const doi = item.attribution.match(/10\.\d{4,}\/[^\s,;]+[^\s,;.]/);
      const url = reg?.sourceUrl || (doi ? `https://doi.org/${doi[0]}` : "");
      if (!url) throw new Error(`${caseId}: no recorded source URL for ${item.src}`);
      const licenseUrl = reg?.licenseUrl || "https://creativecommons.org/licenses/by/4.0/";
      const change = classifyModification(reg?.modifications);
      return { credit: text, url, license: item.license, licenseUrl, change };
    };
    return {
      caseId, diseaseId: record.diseaseId, clinical: clinical.src, dermoscopy: dermoscopy.src,
      credits: { clinical: creditOf(clinical), dermoscopy: creditOf(dermoscopy) },
      ...(record.diagnosticGroundTruth.confirmationMethod === "histopathology" ? {} : { unconfirmed: true }),
      label: three(record.diagnosisLabel, caseId), look: three(dermoscopy.alt, caseId).map(tidy)
    };
  }

  const out = {};
  for (const [id, page] of Object.entries(PAGES)) {
    const disease = w.DOCUTIS_DATA.diseases.find(item => item.id === id);
    const sources = [], order = [];
    const number = key => {
      if (key === "record") return "r";
      if (typeof key === "number") return key;
      if (!SOURCES[key]) throw new Error(`${id}: unknown source ${key}`);
      if (!order.includes(key)) { order.push(key); sources.push({ title: SOURCES[key][0], url: SOURCES[key][1] }); }
      return order.indexOf(key) + 1;
    };
    const say = entry => entry && ({ text: entry.text, cite: entry.cite.map(number) });
    const images = {};
    const use = caseId => { if (caseId && !images[caseId]) images[caseId] = image(caseId); return caseId || ""; };
    // Sentences that point to something only the full record shows are left out.
    const field = name => three(disease[name], `${id}.${name}`).map(text => sentences(text).filter(part => !/\bbelow\b|Aşağıdaki|unten aufgeführt/.test(part)));
    const result = { id, reviewStatus: "clinician review required", updated: UPDATED, names: page.names, aka: page.aka || [disease.alternative, disease.alternative, disease.alternative], cover: page.cover || page.gallery[0], images };

    if (page.handwritten) {
      const m = require(path.join(__dirname, "diagnosis-pages", page.handwritten));
      const caseOf = key => key && use(m.IMAGES[key].caseId);
      sources.push(...m.SOURCES.slice(0));
      Object.assign(result, {
        aka: m.TEXT.aka.text, lead: m.TEXT.lead.text,
        gallery: m.GALLERY.map(row => ({ image: caseOf(row.image), title: row.title.text, look: row.look.text })),
        abcde: m.ABCDE.map(([letter, name, note]) => [letter, name.text, note.text]), clinicIntro: say(m.TEXT.clinicIntro), clinicMiss: [m.TEXT.missTitle.text, m.TEXT.miss.text],
        chartIntro: say(m.TEXT.dermIntro), chartUse: say(m.TEXT.dermUse),
        charts: [{ title: m.TEXT.specTitle.text, hint: m.TEXT.specHint.text, rows: m.SPECIFIC.map(([n, name]) => [n, name.text]) }, { title: m.TEXT.sensTitle.text, hint: m.TEXT.sensHint.text, dark: true, rows: m.SENSITIVE.map(([n, name]) => [n, name.text]) }],
        mimics: m.MIMICS.map(row => ({ tab: row.tab.text, left: caseOf(row.left), right: caseOf(row.right), leftName: row.leftName.text, rightName: row.rightName.text, forLeft: row.forLeft.map(say), forRight: row.forRight.map(say), unsure: say(row.unsure) })),
        quiz: m.QUIZ.map(row => ({ image: caseOf(row.image), stem: row.stem.text, answer: row.answer, options: row.options.map(item => item.text), why: row.why.map(item => item && say(item)), reveal: row.reveal.text })),
        steps: m.STEPS.map(([name, text]) => [name.text, say(text)]), stepsIntro: say(m.TEXT.stepsIntro), coding: m.TEXT.coding.text
      });
    } else {
      if (page.gallery.length < MIN_PAIRS) throw new Error(`${id}: fewer than ${MIN_PAIRS} pairs`);
      // Keep the curated set intact. Exclude held pairs from every public projection.
      const available = key => !key || w.DOCUTIS_QUARANTINE.playable(cases.get(key).images);
      const gallery = page.gallery.filter(available);
      if (!gallery.length) throw new Error(`${id}: no publishable pair`);
      if (!available(result.cover)) result.cover = gallery[0];
      const chartIntro = say(page.chartIntro);
      Object.assign(result, {
        lead: three(disease.description, `${id}.description`),
        gallery: gallery.map(caseId => {
          const record = cases.get(use(caseId));
          return { image: caseId, title: three(record.patientContext.anatomicalSite, caseId), look: three(record.images.find(item => item.type === "dermoscopy").alt, caseId).map(tidy) };
        }),
        clinic: field("clinical"), dermoscopyText: field("dermoscopy"), chartIntro,
        charts: page.charts.map(chart => ({ title: chart.title.text, hint: chart.hint.text, dark: chart.dark, unit: chart.unit, max: chart.max, rows: chart.rows.map(([n, name]) => [n, name.text]) })),
        chartUse: say(page.chartUse),
        mimics: page.mimics.filter(row => available(row.left) && available(row.right)).map(row => ({ tab: row.tab.text, left: use(row.left), right: use(row.right), leftName: row.leftName.text, rightName: row.rightName.text, forLeft: row.forLeft.map(say), forRight: row.forRight.map(say), unsure: say(row.unsure) })),
        differential: field("differential"), care: field("treatment"), followText: field("followup"),
        quiz: page.quiz.map(row => ({ image: use(row.image), stem: row.stem.text, answer: row.answer, options: row.options.map(item => item.text), why: row.why.map(item => item && say(item)) })),
        coding: (() => { const line = disease.coding.diagnoses.filter(item => /WHO/.test(item.system)).map(item => `${item.system} ${item.version}: ${item.code}`).join(" · "); const o = disease.coding.icdo; const icdo = o ? ` · ICD-O ${o.version}: ${[o.topography?.code, ...(o.morphologies || []).map(item => item.code)].filter(Boolean).join(", ")}` : ""; return [line + icdo, line + icdo, line + icdo]; })()
      });
    }
    result.sources = sources;
    result.recordSources = disease.references.map(item => ({ title: item.title, url: item.url }));
    const protocol = w.DOCUTIS_FOLLOW_UP_DATA.protocols.find(item => item.diseaseId === id && item.groups.some(group => group.periods.some(period => period.recommendations.some(row => row.frequency))));
    if (protocol) {
      result.protocol = protocol.id;
      const melanoma = { "melanoma-in-situ": ["In situ", "In situ", "In situ"], "stage-ia": ["Stage IA", "Evre IA", "Stadium IA"], "stage-ib-iib": ["Stage IB–IIB", "Evre IB–IIB", "Stadium IB–IIB"], "stage-iic-iv-r0": ["Stage IIC–IV", "Evre IIC–IV", "Stadium IIC–IV"] };
      result.groups = protocol.groups.map(group => { const name = melanoma[group.id] || FOLLOW[group.id]?.text; if (!name) throw new Error(`${id}: no name for follow-up group ${group.id}`); return [group.id, name]; });
      const g = protocol.guideline, year = g.publishedAt.slice(0, 4), kind = g.guidelineSystem.replace("DE_", "").replace("S2K", "S2k");
      result.guideline = [`German ${kind} guideline, version ${g.version} (${year}).`, `Almanya ${kind} kılavuzu, sürüm ${g.version} (${year}).`, `Deutsche ${kind}-Leitlinie, Version ${g.version} (${year}).`];
      result.guidelineUrl = g.sourceUrl;
    }
    out[id] = result;
  }

  const covers = Object.values(out).map(page => ({ id: page.id, names: page.names, pairs: page.gallery.length, cover: page.images[page.cover].dermoscopy }));
  const files = {};
  const head = "/* Generated by node scripts/diagnosis-pages.js --write. Do not edit by hand. Draft, clinician review required. */\n";
  for (const [id, page] of Object.entries(out)) files[`${id}.js`] = `${head}window.DOCUTIS_DIAGNOSIS_PAGE = ${JSON.stringify(page, null, 1).replace(/(\d) %/g, "$1\\u00a0%")};\n`;
  files["index.js"] = `${head}window.DOCUTIS_DIAGNOSIS_PAGES = ${JSON.stringify(covers, null, 1)};\n`;
  return { pages: out, files };
}

module.exports = { build, load, OUT };

if (require.main === module) {
  const { files } = build();
  if (process.argv.includes("--write")) {
    fs.mkdirSync(OUT, { recursive: true });
    for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), text);
    console.log(`Wrote ${Object.keys(files).length} files to diagnosis-pages/.`);
  } else {
    const stale = Object.entries(files).filter(([name, text]) => { try { return fs.readFileSync(path.join(OUT, name), "utf8") !== text; } catch { return true; } }).map(([name]) => name);
    if (stale.length) { console.error(`Out of date: ${stale.join(", ")}. Run node scripts/diagnosis-pages.js --write.`); process.exit(1); }
    console.log(`${Object.keys(files).length} diagnosis page files match their sources.`);
  }
}
