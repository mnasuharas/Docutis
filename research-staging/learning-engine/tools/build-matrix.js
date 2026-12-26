/* Builds the clinician-review matrix from the production case records, the draft mapping and the draft reasoning.
   Run: node tools/build-matrix.js          writes review/clinician-review-matrix.{csv,tr.md,en.md} and review/physician-questions.tr.md
        node tools/build-matrix.js --check  fails if the files are out of date
   The decision columns are always empty. Nothing here may fill them. */
"use strict";
const fs = require("node:fs"), path = require("node:path");
const taxonomy = require("../data/taxonomy"), levels = require("../data/diagnosis-levels"), reasoning = require("../review/clinical-review-data"), questions = require("../review/open-questions"), { names } = require("../data/case-catalogue");
const { load } = require("../tests/helpers");
const out = path.join(__dirname, "../review");
const { registry } = load();
// One physician is enough: one decision, one name, one date.
const DECISION = ["physician_decision", "physician_comment", "physician_name", "review_date"];
const asked = id => questions.filter(q => q.groups.includes(id)).map(q => q.id);
const SUPPORT = {
  en: { site: "askable: site is visible", morphology: "askable: visible form", tissue: "not askable: tissue finding", history: "not askable: history or course", unspecified: "not askable: source gives nothing finer", overlap: "not askable: overlaps or only a feature", reference: "not askable: evidence too weak", single: "nothing finer recorded" },
  tr: { site: "sorulabilir: yer görülüyor", morphology: "sorulabilir: biçim görülüyor", tissue: "sorulmaz: doku bulgusu", history: "sorulmaz: öykü veya seyir", unspecified: "sorulmaz: kaynak daha ince tanı vermiyor", overlap: "sorulmaz: örtüşüyor veya yalnızca özellik", reference: "sorulmaz: kanıt zayıf", single: "kayıtta daha ince tanı yok" }
};
const METHOD = { histopathology: "histopathology", expert_diagnosis: "expert label", source_dataset_diagnosis: "source label", clinical_diagnosis: "clinical", laboratory_test: "laboratory" };
const METHOD_TR = { histopathology: "histopatoloji", "expert label": "uzman etiketi", "source label": "kaynak etiketi", clinical: "klinik", laboratory: "laboratuvar" };

function groups() {
  const map = new Map();
  for (const c of registry.cases.values()) {
    if (!map.has(c.group)) map.set(c.group, new Map());
    const labels = map.get(c.group), key = c.record.diagnosisLabel;
    if (!labels.has(key)) labels.set(key, []);
    labels.get(key).push(c);
  }
  return reasoning.map(([id, priority, en, tr], i) => {
    const labels = [...map.get(id)].sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1)).map(([label, cases]) => {
      const methods = {};
      cases.forEach(c => { const m = METHOD[c.record.diagnosticGroundTruth.confirmationMethod]; methods[m] = (methods[m] || 0) + 1; });
      const level = levels.forLabel(label) || { entity: null, support: "single" };
      return { label, ids: cases.map(c => c.id), methods, entity: level.entity, support: level.support, images: { clinical: cases.filter(c => c.clinical).length, dermoscopy: cases.filter(c => c.dermoscopy).length } };
    });
    return { id, order: i, priority, labels, multi: labels.length > 1, names: taxonomy.named(id) || [labels[0].label, names.tr[labels[0].label], names.de[labels[0].label]], reason: { en, tr }, questions: asked(id), open: [...registry.cases.values()].filter(c => c.group === id && c.limited).length, n: labels.reduce((n, l) => n + l.ids.length, 0) };
  }).sort((a, b) => Number(b.multi) - Number(a.multi) || (a.multi ? a.order - b.order : a.priority - b.priority || a.order - b.order));
}
const all = groups(), multi = all.filter(g => g.multi);
const methods = (m, lang) => Object.entries(m).map(([k, n]) => (lang === "tr" ? METHOD_TR[k] : k) + " " + n).join(", ");

function csv() {
  const head = ["no", "part", "priority", "group_id", "standard_answer_en", "standard_answer_tr", "standard_answer_de", "recorded_label", "cases", "case_ids", "evidence", "clinical_images", "dermoscopy_images", "advanced_answer_en", "advanced_answer_tr", "advanced_basis", "cases_where_open_answer_is_accepted", "rationale_en", "rationale_tr", "question_number", "mapping_status", ...DECISION];
  const cell = v => /[",\n;]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
  const rows = all.flatMap((g, i) => g.labels.map(l => [i + 1, g.multi ? "A" : "B", g.priority, g.id, ...g.names, l.label, l.ids.length, l.ids.join(" "), methods(l.methods, "en"), l.images.clinical, l.images.dermoscopy,
    l.entity ? levels.named(l.entity)[0] : "", l.entity ? levels.named(l.entity)[1] : "", SUPPORT.en[l.support], l.ids.filter(id => registry.cases.get(id).limited).length, g.reason.en, g.reason.tr, g.questions.join(" "), levels.STATUS, "", "", "", ""]));
  return "\ufeff" + [head, ...rows].map(r => r.map(cell).join(",")).join("\r\n") + "\r\n";
}
function markdown(lang) {
  const T = lang === "tr" ? {
    title: `Tanı grupları tablosu (v0.3): ${all.length} yanıt grubu`, status: "**Durum: taslak. Hiçbir hekim incelemedi.** Karar satırları bilerek boş. Tek hekimin onayı yeterlidir. Bu tablo başvuru içindir; yanıt bekleyen sorular physician-questions.tr.md dosyasında.",
    scope: `${all.length} grup, ${registry.cases.size} vaka, ${multi.length} grupta birden fazla kayıtlı etiket. Vaka kayıtları değiştirilmedi; tablo yalnızca yanıt seçeneklerinin nasıl gruplandığını sorar.`,
    how: "**Standart** düzey dört seçenekle hastalık grubunu sorar. **İleri** düzey en çok altı seçenek sunar, en çok benzeyenleri öne alır ve görüntüde dayanağı varsa alt tipi de sorar.",
    a: `A. Birden fazla etiketli ${multi.length} grup`, b: `B. Tek etiketli ${all.length - multi.length} grup`, standard: "Standart yanıt", cols: "| Kayıtlı etiket | Vaka | Kanıt | İleri düzey önerisi |\n|---|---|---|---|", why: "Gerekçe", ask: "Hekime soru", none: "yok", accepted: "\"Görüntüden belirlenemez\" kabul edilen vaka", decision: "Hekim kararı", blank: "☐ onay ☐ değişiklik ☐ sorudan çıkar. Not:            Ad, tarih:", pr: "Öncelik", ids: "Vakalar"
  } : {
    title: `Answer group matrix (v0.3): ${all.length} groups`, status: "**Status: draft. No clinician has reviewed it.** The decision lines are blank on purpose. One physician is enough. This table is for reference; the open questions are in review/open-questions.js.",
    scope: `${all.length} groups, ${registry.cases.size} cases, ${multi.length} groups with more than one recorded label. No case record was changed; the matrix only asks how answers are grouped.`,
    how: "The **standard** level asks for the disease group among four answers. The **advanced** level offers up to six, nearest look-alikes first, and also asks for the type where the images can support it.",
    a: `A. The ${multi.length} groups with several labels`, b: `B. The ${all.length - multi.length} groups with one label`, standard: "Standard answer", cols: "| Recorded label | Cases | Evidence | Advanced level proposal |\n|---|---|---|---|", why: "Rationale", ask: "Question for a physician", none: "none", accepted: "Cases where \"cannot be determined\" is accepted", decision: "Clinician's decision", blank: "☐ approve ☐ change ☐ remove from quiz. Note:            Name, date:", pr: "Priority", ids: "Cases"
  };
  const block = (g, i) => {
    const name = lang === "tr" ? g.names[1] : g.names[0];
    const rows = g.labels.map(l => `| ${l.label} | ${l.ids.length}: ${l.ids.join(", ")} | ${methods(l.methods, lang)} | ${l.entity ? "**" + levels.named(l.entity)[lang === "tr" ? 1 : 0] + "** (" + SUPPORT[lang][l.support] + ")" : SUPPORT[lang][l.support]} |`);
    return `### ${i + 1}. ${name}\n\n${T.pr} ${g.priority} · ${T.standard}: **${name}** · \`${g.id}\`\n\n${T.cols}\n${rows.join("\n")}\n\n**${T.why}:** ${g.reason[lang]}\n\n**${T.accepted}:** ${g.open} / ${g.n}. **${T.ask}:** ${g.questions.map(n => "S" + n).join(", ") || T.none}\n\n**${T.decision}:** ${T.blank}\n`;
  };
  return `# ${T.title}\n\n${T.status}\n\n${T.scope}\n\n${T.how}\n\n## ${T.a}\n\n${all.map((g, i) => g.multi ? block(g, i) : "").filter(Boolean).join("\n")}\n## ${T.b}\n\n${all.map((g, i) => g.multi ? "" : block(g, i)).filter(Boolean).join("\n")}`;
}
/* The short list for a phone: only what needs a physician, one plain question each. */
function questionList() {
  const n = questions.length, block = q => `## ${q.id}. ${q.title[1]}\n\n**${q.ask[1]}**\n\n${q.options.map((o, i) => `- ${"ABC"[i]}: ${o[1]}`).join("\n")}\n\n${q.now[1]} ${q.cases.length === 1 ? "Vaka" : "Vakalar"}: ${q.cases.join(", ")}.\n`;
  return `# Hekim kararı gereken ${n} soru\n\nYalnızca klinik karar isteyen noktalar burada. Her soruyu harfle yanıtlayabilirsin, örneğin \"1A, 2C\". Tek hekimin yanıtı yeterli.\n\nHenüz hiçbiri yanıtlanmadı. Her soru için çalışan bir varsayılan var, bu yüzden hiçbir şey beklemiyor.\n\n${questions.map(block).join("\n")}\nYanıtlayan hekim, tarih:\n`;
}
const files = { "clinician-review-matrix.csv": csv(), "clinician-review-matrix.tr.md": markdown("tr"), "clinician-review-matrix.en.md": markdown("en"), "physician-questions.tr.md": questionList() };
module.exports = { all, multi, files, questions, DECISION };
if (require.main === module) {
  const stale = [];
  for (const [name, text] of Object.entries(files)) {
    const file = path.join(out, name);
    if (process.argv.includes("--check")) { if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) stale.push(name); } else fs.writeFileSync(file, text);
  }
  if (stale.length) { console.error("Out of date: " + stale.join(", ")); process.exit(1); }
  console.log(all.length + " groups, " + multi.length + " with several labels, " + registry.cases.size + " cases");
}
