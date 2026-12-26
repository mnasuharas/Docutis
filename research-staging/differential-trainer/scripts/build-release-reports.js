#!/usr/bin/env node
/* Writes the v0.2.1 hand-over tables in Turkish. Usage: node scripts/build-release-reports.js [image-registry.json]
   The central image registry is not on this branch yet. Without the argument the two asset tables stay as they are. */
"use strict";
const fs = require("fs"), path = require("path"), here = path.resolve(__dirname, "..");
for (const file of ["data/comparisons.js", "data/cases.js", "data/lesions.js", "data/references.js", "data/evidence.js", "engine.js", "adapter.js", "i18n/en.js", "i18n/en-2.js", "i18n/tr.js", "i18n/tr-2.js"]) require(path.join(here, file));
const { DDX_COMPARISONS: pairs, DDX_REFERENCES: refs, DDX_CASES: cases, DDX_EVIDENCE: EV, DDX_LESIONS: LES, DDX_ENGINE: E, DDX_CLAIMS, DDX_ANNOTATION_REQUESTS: requests, DDX_FULLTEXT_BLOCKED: blocked, DDX_I18N: { en, tr } } = globalThis;
const MARK = "DRAFT — CLINICIAN REVIEW REQUIRED", HEAD = `> ${MARK} (Taslak – klinisyen incelemesi gerekli)\n\n`;
const cell = text => String(text ?? "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map(row => `| ${row.map(cell).join(" | ")} |`)].join("\n");
/* Every row carries the draft mark, because rows get copied out of spreadsheets. */
const csv = (head, rows) => `\uFEFF${[["durum", ...head], ...rows.map(row => [MARK, ...row])].map(row => row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n")}\r\n`;
const write = (name, text) => fs.writeFileSync(path.join(here, "reports", name), text);
const claims = new Map(pairs.map(pair => [pair.id, DDX_CLAIMS(pair, en.pairs[pair.id], cases)])), num = id => Number(id.slice(4));
const TIER = { lesion: "Histopatoloji, bu lezyon", study: "Histopatoloji, çalışma düzeyinde", dataset: "Histopatoloji, veri kümesi kaydı", unspecified: "Histopatoloji, kaynağı kodlanmamış", label: "Yalnızca kaynak etiketi" };
const VERDICT = { separable: "Ayrılabilir", uncertain: "Belirsiz" }, TYPE = { dermoscopy: "Dermoskopi", clinical: "Klinik" };
const open = pair => Object.entries(pair.basis).flatMap(([kind, keys]) => keys.map(key => { const [list, i] = key.split("."); return `${tr.pairs[pair.id][list][i]} (${kind === "C" ? "yalnızca görüntüde fark edildi" : "olası veya doğrulanmamış"})`; }));
const labelOnly = pair => [pair.target, pair.other].filter(id => cases[id].verification.tier === "label");
/* ---- 48 comparisons ---- */
const FIRST = new Set([5, 7, 8, 16, 22, 23, 24, 34, 35, 37, 38, 40, 43, 47]);
const priority = pair => FIRST.has(num(pair.id)) ? "1" : open(pair).length || labelOnly(pair).length || !pair.scored || requests.some(r => r.pair === pair.id) ? "2" : "3";
const HEADS = ["Çift", "Öncelik", "Hedef olgu", "Hedef tanı", "Diğer olgu", "Diğer tanı", "Görüntü", "Düzey", "Karar", "Puanlı", "Modlar", "Hedef doğrulama", "Diğer doğrulama", "Ayırt edici bulgu", "Kalan belirsizlik", "Onay bekleyen bulgular", "Kaynaklar"];
const rows = pairs.map(pair => { const copy = tr.pairs[pair.id]; return [pair.id, priority(pair), pair.target, tr.dx[pair.target], pair.other, tr.dx[pair.other], TYPE[pair.modality], pair.difficulty, VERDICT[pair.verdict], pair.scored ? "Evet" : "Hayır", E.MODES.filter(mode => E.inMode(pair, mode)).join(" "),
  TIER[cases[pair.target].verification.tier], TIER[cases[pair.other].verification.tier], copy.clue || "Yok, görüntüler ayırt ettirmiyor", copy.uncertainty, open(pair).join("; ") || "Yok", pair.refs.map(id => `${refs[id].authors.split(",")[0]} ${refs[id].year} (${EV[id].access === "abstract" ? "özet" : "tam metin"})`).join("; ")]; });
write("REVIEW-TABLE-48.csv", csv([...HEADS, "Hekim kararı", "Not"], rows.map(row => [...row, "", ""])));
const pick = (...names) => names.map(name => HEADS.indexOf(name)), cols = pick("Çift", "Öncelik", "Hedef tanı", "Diğer tanı", "Görüntü", "Karar", "Puanlı", "Ayırt edici bulgu", "Kalan belirsizlik", "Onay bekleyen bulgular");
write("REVIEW-TABLE-48.md", `# 48 karşılaştırmanın inceleme tablosu

${HEAD}\`scripts/build-release-reports.js\` ile üretildi. Olgu kimlikleri, doğrulama düzeyi, modlar, kaynaklar ve boş karar sütunları \`REVIEW-TABLE-48.csv\` dosyasında. Kararın kendisi \`review.html\` ekranında verilir.

- **Öncelik 1:** Geçici ürün kararı var; klinik doğrulama modülün davranışını değiştirebilir. Ayrıntı: \`CLINICAL-DECISIONS.md\`.
- **Öncelik 2:** Doğrulanmamış bulgu, dokuyla doğrulanmamış tanı, puansız çift veya işaretleme isteği var.
- **Öncelik 3:** Olağan inceleme.

Toplam: ${pairs.length} çift; ${pairs.filter(p => p.verdict === "separable").length} ayrılabilir, ${pairs.filter(p => p.verdict === "uncertain").length} belirsiz; ${pairs.filter(p => !p.scored).length} puansız (${pairs.filter(p => !p.scored).map(p => p.id).join(", ")}).

${table(cols.map(i => HEADS[i]), rows.map(row => cols.map(i => row[i])))}
`);
/* ---- Literature ---- */
const LICENCE_FREE = Object.keys(blocked), used = id => pairs.filter(pair => pair.refs.includes(id)).map(pair => pair.id);
const numbers = id => [...new Set(pairs.flatMap(pair => claims.get(pair.id).filter(c => c.class === "B" && c.refs.includes(id) && /\d/.test(c.text)).map(c => c.text)))];
const full = Object.keys(EV).filter(id => EV[id].access === "full text"), short = Object.keys(EV).filter(id => EV[id].access === "abstract");
const cite = id => `${refs[id].authors.split(",")[0]} ${refs[id].year}`, link = id => refs[id].doi ? `[${refs[id].doi}](https://doi.org/${refs[id].doi})` : `[PMID ${refs[id].pmid}](https://pubmed.ncbi.nlm.nih.gov/${refs[id].pmid}/)`;
write("LITERATURE-VERIFICATION.md", `# Literatür doğrulama raporu

${HEAD}\`scripts/build-release-reports.js\` ile üretildi. Kaynak bilgileri PubMed'e göre; okuma tarihi 2026-12-26.

## Sonuç

- v0.2'de yalnızca özeti okunmuş 30 kaynağın 2'sinin tam metnine ulaşıldı: Lallas 2018 ve Carrera 2017. **${full.length} kaynak tam metin, ${short.length} kaynak yalnızca özet** olarak okundu.
- ${LICENCE_FREE.length} kaynağın ücretsiz kopyası var, ancak bu çalışma ortamının ağ ayarları siteyi açmıyor. Kalan ${short.length - LICENCE_FREE.length} kaynak abonelik istiyor.
- Modülde sayı içeren her literatür cümlesi, okunabilen metinle karşılaştırıldı. Özetten alınan sayılar özetle uyumlu; yöntem ayrıntıları ve tablolar bu kaynaklarda denetlenemedi.
- Sayılar yalnızca "genel bilgi" bölümünde geçer. Hiçbiri olgunun bulgusu olarak sunulmaz ve hiçbiri puanlamada kullanılmaz.
- Yayından önce özetle sınırlı kaynaklar tam metinle karşılaştırılmalı. PubMed, Mun 2013 ve Nirenberg 2021 için düzeltme kaydı gösteriyor; düzeltmelerin metnine ulaşılamadı.

## Yeni okunan iki tam metin

| Kaynak | Tam metinde doğrulanan | Sonuç |
|---|---|---|
| Lallas 2018 | 1285 yassı pigmentli lezyon: 325 in situ melanom, 312 çıkarılmış atipik nevüs, 262 çıkarılmamış nevüs ve diğer tanılar. Atipik ağ için OR 3,7 (2,5–5,4), düzensiz hiperpigmente alanlar için 5,4 (3,7–8,0). Yalnızca çıkarılmış nevüslerle karşılaştırıldığında düzensiz hiperpigmente alanlar 4,3 (2,7–6,8), belirgin deri çizgileri 2,7 (1,3–5,7). | Modüldeki ifadeler doğru. Çalışma sensitivite ve spesifisite vermiyor; çıkarılmamış 262 nevüsün tanısı en az bir yıllık izleme dayanıyor. |
| Carrera 2017 | 134 melanomun tümü histopatolojiyle doğrulanmış. 110'u (%82,1) dermoskopiyle tanınmış; %17,9'u keratoza benzemiş. Pigment ağı %55,2, milia benzeri kist %22,4. | Modüldeki ifadeler doğru. Komedon benzeri açıklık özette %30,5, tabloda %30,6. Gerçek keratozlardan oluşan kontrol grubu yok; bu nedenle özgüllük çıkarılamaz. |

## Kaynak kaynak durum

${table(["Kaynak", "DOI veya PMID", "Erişim", "Tam metin neden yok", "Çiftler"], Object.keys(EV).map(id => [cite(id), link(id), EV[id].access === "abstract" ? "Yalnızca özet" : "Tam metin", EV[id].access === "full text" ? "–" : blocked[id] ? `Ücretsiz kopya var, site bu ortamda kapalı: ${blocked[id]}` : "Abonelik gerekli", used(id).join(", ")]))}

## Sayısal ifadeler

Cümleler modüldeki İngilizce metindir; Almanca ve Türkçe metindeki sayılar bir testle bununla karşılaştırılır.

${table(["Kaynak", "Okunan", "Modüldeki ifade", "Çalışmanın sınırı (kayıttaki not)"], Object.keys(EV).flatMap(id => numbers(id).map(text => [cite(id), EV[id].access === "abstract" ? "Özet" : "Tam metin", text, EV[id].limits])))}
`);
/* ---- Annotation requests ---- */
const WISH = [
  ["Folikül açıklıklarının çevresindeki gri noktalar", "Lentigo maligna için en önemli ipucunu yerinde gösterir; ddx-007 ve ddx-008 buna dayanıyor.", "Kayıtta “olası” olarak geçiyor."],
  ["Nodülün tabanındaki kahverengi pigment", "Doğrulanırsa çift ayrılabilir sayılabilir.", "Kayıtta yok; yalnızca metin hazırlanırken fark edildi."],
  ["Kırmızı merkezdeki damarlar", "Damar tipini adlandırmayı öğretir.", "Damar tipi kayıtlı değil."],
  ["Yüzeydeki küçük, koyu, yuvarlak açıklıklar", "Komedon benzeri açıklık olup olmadıklarını netleştirir.", "Kayıtta yok; yalnızca metin hazırlanırken fark edildi."],
  ["Mavi-gri alanlar ve kavisli damarlar", "Hangi yapıların tıkaçlı açıklıklardan daha ağır bastığını gösterir.", "Kayıtlı, ancak yerleri belirtilmemiş."],
  ["Kıvrımlı veya yumak biçimli damarlar", "Damarları telefonda da bulmayı kolaylaştırır.", "Yapılar küçük; yerleri kayıtlı değil."],
  ["Sırtlar ve oluklar", "Pigmentin sırtta mı olukta mı olduğunu gösterir; akral lezyonlarda asıl ayrım budur.", "Kayıt paralel sırt paterninden söz etmiyor."],
  ["Kenardaki damarlar", "Damar biçiminin neden değerlendirilemediğini gösterir.", "Yansımalar alanın çoğunu örtüyor."]
];
write("ANNOTATION-REQUESTS.md", `# İşaretleme istekleri

${HEAD}Hiçbir ok, alan veya yapı çizilmedi. Modül bu işaretler olmadan da eksiksiz çalışır. İşaretin yerini yalnızca bir klinisyen belirleyebilir.

${table(["No", "Çift", "Görüntü (olgu)", "Gösterilecek bulgu", "Eğitim yararı", "Neden henüz işaretlenmedi"], requests.map((r, i) => [i + 1, r.pair, r.caseId, WISH[i][0], WISH[i][1], WISH[i][2]]))}
`);
/* ---- Images ---- */
const paths = Object.values(cases);
if (process.argv[2]) {
  const registry = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), byPath = new Map(registry.records.map(record => [record.path, record]));
  const list = paths.map(item => { const r = byPath.get(item.image.src), own = pairs.filter(pair => [pair.target, pair.other].includes(item.id)).map(pair => pair.id); if (!r) throw new Error(`${item.image.src} is not in the registry`);
    return { item, r, own, same: r.SHA256 === item.image.sha256 }; }).sort((a, b) => a.r.assetId.localeCompare(b.r.assetId));
  const licence = r => [r.license, r.licenseVersion].filter(Boolean).join(" ");
  write("ASSET-CASE-IDS.csv", csv(["assetId", "caseId", "lesionId", "pairIds", "path", "sha256", "sha256_registry_equal", "license_module", "license_registry", "licenseStatus_registry", "consentStatus_registry", "privacyReview_registry", "evidenceReference", "attribution", "sourceUrl", "commercial_approval"], list.map(({ item, r, own, same }) => [r.assetId, item.id, LES.lesionOf(item.id), own.join(" "), item.image.src, item.image.sha256, same ? "yes" : "NO", item.image.license, licence(r), r.commercialLicenseStatus, r.consentStatus, r.reviewStatus.privacy, r.evidenceReference, item.image.attribution, item.image.sourceUrl, "none given by this module"])));
  const odd = list.filter(x => licence(x.r) !== x.item.image.license), twins = list.filter(x => x.r.duplicateGroup);
  write("ASSET-CASE-IDS.md", `# Görüntü ve olgu kimlikleri

${HEAD}\`scripts/build-release-reports.js\` ile üretildi. Kimlikler merkezi görüntü kaydından alındı: \`image-registry.json\`, dal \`fix/commercial-image-compliance-v2-3-registry\`, commit af3a4bf (salt okunur, henüz \`main\` dalında değil). Dosya yolu, SHA-256, atıf ve kaynak \`ASSET-CASE-IDS.csv\` içinde.

- ${list.length} görüntü, ${new Set(list.map(x => x.item.id)).size} olgu, ${pairs.length} karşılaştırma. Tümü merkezi kayıtta bulundu.
- SHA-256 değeri kayıtla aynı olan: ${list.filter(x => x.same).length}/${list.length}.
- Bekletme listesindeki (\`image-quarantine.js\`, dal \`fix/commercial-image-compliance-v2-5-quarantine\`, commit 2373eaa) hiçbir görüntü bu modülde kullanılmıyor.
- **Bu modül hiçbir görüntü için ticari kullanım onayı vermez.** Merkezi kayıtta ${list.filter(x => x.r.reviewStatus.privacy === "pending").length} görüntünün tümünde mahremiyet incelemesi “pending” durumunda.
- Lisans yazımı kayıttan farklı olan ${odd.length} görüntü: ${odd.map(x => `${x.r.assetId} (${x.item.id}; ${x.own.join(", ")})`).join("; ")}. Üretim verisi “CC BY 4.0” diyor, merkezi kayıt sürümün kaynakta belirtilmediğini not ediyor. Modül üretim verisini aynen gösterir; düzeltme üretim kaydında yapılmalı.
${twins.length ? `- Kaydın kopya grubu verdiği görüntü: ${twins.map(x => `${x.r.assetId} (${x.item.id}, ${x.r.duplicateGroup})`).join("; ")}. Aynı gruptaki diğer dosya bu modülde kullanılmıyor.\n` : ""}
Engellenen görüntünün karşılaştırmadan çıkarılması için öneri: \`INTEGRATION-PROPOSAL.md\`, “Image rights”.

${table(["Asset ID", "Olgu", "Karşılaştırmalar", "Lisans (modül)", "Lisans (merkezi kayıt)", "Lisans durumu", "Onam bilgisi (kaynakta)"], list.map(({ item, r, own }) => [r.assetId, item.id, own.join(", "), item.image.license, licence(r), r.commercialLicenseStatus, r.consentStatus]))}
`);
}
console.log(`${full.length} full text, ${short.length} abstract; ${paths.length} images`);
