"use strict";
// Three-language leakage scanner (EN / TR / DE). One heuristic, reused by tests/language-leak-sweep.test.js.
//   node scripts/language-leak-scan.js        scan the translation dictionaries and print counts per direction
// A string "leaks" when it is written for one language but reads as another one: German in Turkish or English text,
// English in Turkish or German text, Turkish in German or English text. Function words and language-specific letters
// are counted; Latin/INN names, codes, URLs, brand names and the fixed phrases in STRIPPED are ignored.
// Official German classification and guideline titles (ICD-10-GM labels, S3-Leitlinie …, Fachinformation) are German by design
// in EN/TR text, and English citation titles are English by design in DE/TR text. Those are source titles, not UI copy.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

const TR_WORDS = "ve ile için bir bu şu olan olarak veya ya gibi daha çok değil kadar sonra önce her ise mi mı mu mü ancak ama hasta hastalar doktor tedavi tedavisi lezyon lezyonlar olabilir yapılır yapılmalıdır gerekir gerekli özellikle genellikle bazı tüm bunun bunlar ki nasıl neden kullanılır görülür görülebilir vardır yoktur olmalı olmalıdır deri cilt tanı bulgu bulgular önemli dikkat sadece yalnızca ayrıca hem arasında üzerinde altında içinde dışında sırasında nedeniyle yoluyla ilgili göre karşı başka diğer aynı farklı birlikte".split(" ");
const DE_WORDS = "in an der die das und mit bei nicht ist ein eine einer einem einen eines von zu zur zum für auf oder den dem des werden wird sind kann können auch nach vor ohne bis nur noch sehr diese dieser dieses jede jeder oft häufig meist bitte sollte sollten muss müssen kein keine haut behandlung patient patienten arzt ärztin befund untersuchung wenn sowie sich aus durch über".split(" ");
const EN_WORDS = "the and with of is are for to in an or be may can not by from that this which as on at it its these those when should would could have has been into than more less often usually typically only also between after before without within there their lesion lesions skin patient patients treatment clinical biopsy if but all any each other such most some".split(" ");
const sets = { tr: new Set(TR_WORDS), de: new Set(DE_WORDS), en: new Set(EN_WORDS) };
const shared = word => ["tr", "de", "en"].filter(code => sets[code].has(word)).length > 1;

// Removed before scoring: they are the same in every language or are source titles that stay as published.
const STRIPPED = [
  /https?:\/\/\S+/giu,
  /\bdoi:\S+/giu,
  /\bin[ -]situ\b/giu,
  /\b(?:ICD-10(?:-GM|-CM)?|ICD-O(?:-3\.2| 3\.2)?|AWMF|AJCC|DDG|DKG|DKH|EADO|EDF|SmPC|BK 5103)\b/gu,
  /\bS[23]k?-Leitlinie[^.;·]*/giu,
  /\b(?:Leitlinienprogramm Onkologie|Fachinformation|Lippenhaut|Langfassung)\b/giu,
  /Lösung zur Anwendung auf der Haut/gu,
  /\b(?:Tolak|Efudix|Actikerall|Klisyri|Solaraze|Solacutan|Aldara|Zyclara|Ameluz|Metvix|Erivedge|Odomzo|Libtayo)\b/gu
];

function cleaned(text) {
  let value = String(text);
  for (const pattern of STRIPPED) value = value.replace(pattern, " ");
  return value;
}

function tokens(text) {
  return cleaned(text).toLowerCase().normalize("NFC").split(/[^\p{L}]+/u).filter(Boolean);
}

function score(text) {
  const found = tokens(text);
  const result = { tr: 0, de: 0, en: 0, n: found.length };
  for (const word of found) {
    if (shared(word)) continue;
    for (const code of ["tr", "de", "en"]) if (sets[code].has(word)) result[code] += 1;
  }
  const lower = cleaned(text).toLowerCase();
  const turkishLetters = (lower.match(/[ğışİ]/gu) || []).length; // ö, ü and ç are shared with German, so only these count
  const germanLetters = (lower.match(/[äß]/gu) || []).length;
  if (turkishLetters) result.tr += Math.min(turkishLetters, 3) * 0.7;
  if (germanLetters) result.de += Math.min(germanLetters, 3) * 0.7;
  return result;
}

// Returns the foreign languages a string written for `declared` appears to be in, or null.
function leak(text, declared) {
  if (typeof text !== "string" || text.length < 4) return null;
  const s = score(text);
  const long = s.n >= 6;
  const found = [];
  for (const code of ["tr", "de", "en"]) {
    if (code === declared) continue;
    if (s[code] >= 1.4 && s[code] > s[declared] + (long ? 0.9 : 0.1)) found.push(code);
  }
  return found.length ? found : null;
}

function load(files, extra = {}) {
  const context = { window: { DOCUTIS_LOCALE: { refresh() {}, extend() {} } }, ...extra };
  vm.createContext(context);
  for (const file of files) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  return context.window;
}

const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const normal = text => String(text).replace(/\s+/g, " ").trim();

// TR dictionaries are keyed by English source text. Each one needs a German entry too, otherwise German mode shows English.
const TR_DICTIONARIES = ["DOCUTIS_CODING_LOCALE", "DOCUTIS_PROFILE_LOCALE", "DOCUTIS_REMAINDER_LOCALE"];
// Strings that are already German (official ICD-10-GM labels) or the same word in both languages.
const SAME_IN_GERMAN = new Set(["Plaque", "Erosion", "Staging", "Anogenital"]);
// ICD labels whose Latin or international name is also the German one.
const SAME_LABELS = new Set(["Melanoma in situ", "Mycosis fungoides", "Psoriasis vulgaris", "Vitiligo", "Erythrasma", "Tinea corporis", "Tinea cruris", "Tinea pedis", "Tinea unguium", "Pityriasis versicolor", "Molluscum contagiosum", "Pemphigoid", "Pemphigus vulgaris", "Dermatitis herpetiformis"]);
const sameInGerman = source => SAME_IN_GERMAN.has(source) || /^ICD-10-GM /.test(source) || SAME_LABELS.has(source.split(" — ").slice(1).join(" — "));

function scan() {
  const window = load(["german-locale.js", "german-case-locale.js", "german-reference-locale.js", "coding-locale.js", "profile-locale.js", "remainder-locale.js"]);
  const german = { ...window.DOCUTIS_GERMAN_LOCALE, ...window.DOCUTIS_GERMAN_REFERENCE };
  const germanKeys = new Set(Object.keys(german).map(normal));
  const report = { "DE-in-TR": [], "EN-in-TR": [], "EN-in-DE": [], "TR-in-DE": [], "missing-DE-key": [] };
  for (const name of TR_DICTIONARIES) {
    for (const [source, turkish] of Object.entries(window[name])) {
      const bad = leak(turkish, "tr") || [];
      if (bad.includes("de")) report["DE-in-TR"].push([name, source, turkish]);
      if (bad.includes("en")) report["EN-in-TR"].push([name, source, turkish]);
      const german_ = leak(source, "en") || [];
      const isGermanSource = german_.includes("de");
      if (!isGermanSource && !sameInGerman(source) && !germanKeys.has(normal(source))) report["missing-DE-key"].push([name, source]);
    }
  }
  for (const [source, value] of Object.entries(german)) {
    const bad = leak(value, "de") || [];
    if (bad.includes("en")) report["EN-in-DE"].push(["german", source, value]);
    if (bad.includes("tr")) report["TR-in-DE"].push(["german", source, value]);
  }
  return report;
}

module.exports = { score, leak, load, scan, normal, has, TR_DICTIONARIES, SAME_IN_GERMAN, SAME_LABELS, sameInGerman, STRIPPED };

if (require.main === module) {
  const report = scan();
  for (const [direction, rows] of Object.entries(report)) {
    console.log(`${direction}: ${rows.length}`);
    for (const row of rows.slice(0, 8)) console.log("  " + row.map(part => String(part).slice(0, 90)).join(" | "));
  }
  if (process.argv.includes("--fail") && Object.values(report).some(rows => rows.length)) process.exitCode = 1;
}
