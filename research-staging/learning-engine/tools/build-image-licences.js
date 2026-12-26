/* Builds reports/IMAGE-LICENCES.csv (one row per image used by the prototype) and reports/IMAGE-LICENCES-TR.md.
   Licence and patient consent are judged separately. This is a record check, not legal advice.
   Source checks (2026-12-26) were made by hand and are listed in CHECK below; nothing is fetched here. */
"use strict";
const fs = require("fs"), path = require("path"), { load } = require("../tests/helpers");
const { registry } = load(), taxonomy = require("../data/taxonomy"), { names } = require("../data/case-catalogue");
const UPLOADER = ["Dermanonymous", "Assafn", "Wawjak", "Nictitate", "Callaleo", "Mohammad2018"];
const OUTSIDE = { "case-g18-01": 1, "case-g18-02": 1, "case-g18-03": 1, "case-g18-09": 1 }, NAMED = { "case-g18-05": "Larry Meyer", "case-g18-13": "Kelly Nelson", "case-g18-14": "Kelly Nelson" };
const NO_SENTENCE = ["10.1016/j.abd.2021.02.012", "10.1016/j.abd.2024.01.005", "10.7759/cureus.83630", "10.1016/j.abd.2019.01.002", "10.3390/diagnostics14161799"];
const FOUND = { "10.1038/s41598-022-17108-z": "Makalede yazılı yayın onamı var (tıbbi bilgiler için). Depo kaydında bu bilgi yoktu.", "10.3390/diagnostics13233590": "Makalede yazılı yayın onamı var. Depo kaydında bu bilgi yoktu." };
const CHECK = i => /isic/.test(i.sourceUrl) ? "ISIC Archive kaydı" : /commons/.test(i.sourceUrl) ? "Wikimedia Commons dosya kaydı" : i.sourceUrl.includes("000524347") ? "Dergi sayfası (Karger)" : "PubMed Central / Europe PMC lisans kaydı";
function licence(id, i) {
  if (/^CC0/.test(i.license)) return UPLOADER.includes(i.creator) ? ["Belirsiz", "CC0 yazıyor, ama yükleyen takma ad kullanıyor; hak sahibi olduğu doğrulanamıyor."] : ["Uygun görünüyor", "CC0: şart yok."];
  if (i.license === "Public domain") {
    if (OUTSIDE[id]) return ["Belirsiz", id === "case-g18-03" ? "Kamu malı yazıyor, ama kaynak olarak özel bir vakıf (Skin Cancer Foundation) geçiyor." : "Kamu malı yazıyor, ama vakıf kaynaklı görselle aynı NCI eğitim serisinden; özgün kaydı açılamadı."];
    if (NAMED[id]) return ["Belirsiz", "Kamu malı yazıyor; fotoğrafçı " + NAMED[id] + " devlet çalışanı mıydı, kayıtta yok."];
    if (/Armed Forces/.test(i.creator)) return ["Belirsiz", "Kamu malı yazıyor; dayanağı yalnızca Commons sayfası, özgün atlas kaydı görülmedi."];
    return ["Uygun görünüyor", "ABD devlet kurumu (NCI) yayını, kamu malı. Kaynak göstermek yerinde olur."];
  }
  const sa = /SA/.test(i.license), base = sa ? "Kaynak gösterilmeli; görsel değiştirilirse yeni hâli de aynı lisansla (CC BY-SA) paylaşılmalı." : "Kaynak gösterilmeli.";
  if (UPLOADER.includes(i.creator)) return ["Belirsiz", "Lisans yazıyor, ama yükleyen takma ad kullanıyor; hak sahibi olduğu doğrulanamıyor. " + base];
  return [sa ? "Koşullu uygun" : "Uygun görünüyor", base];
}
function consent(i) {
  const c = i.consentBasis, doi = Object.keys(FOUND).find(d => i.sourceUrl.includes(d));
  if (doi) return ["Belgelenmiş", FOUND[doi]];
  if (NO_SENTENCE.some(d => i.sourceUrl.includes(d))) return ["Bilinmiyor", "Makalede onam cümlesi bulunamadı."];
  if (/obtained or waived/.test(c)) return ["Belirsiz", "Makale \"onam alındı veya gerekmedi\" diyor; hangisi olduğu yazmıyor."];
  if (/consent waiver|waived consent/.test(c)) return ["Onam aranmamış", "Etik kurul, kimliksizleştirilmiş veri için onam şartını kaldırmış."];
  if (/skin biopsy/.test(c)) return ["Belirsiz", "Katılımcılar biyopsi için onam vermiş; görselin yayımı için onam bilgisi görülmedi."];
  if (/patient consent per its data descriptor/.test(c)) return ["Belgelenmiş", "Veri kümesi yayını etik onay ve hasta onamı bildiriyor."];
  if (/commons/.test(i.sourceUrl) && !/reports written informed consent/.test(c)) return ["Bilinmiyor", "Dosya sayfasında hasta onamı bilgisi yok."];
  if (/consent/i.test(c)) return /publi|photograph|image|picture|sharing|case details/i.test(c.replace(/distributed under.*$/i, "")) ? ["Belgelenmiş", "Makale yayın onamı bildiriyor."] : ["Belgelenmiş", "Makale hasta onamı bildiriyor; yayın izni ayrıca yazmıyor."];
  return ["Bilinmiyor", "Kayıtta onam bilgisi yok."];
}
const rows = [];
for (const [id, c] of registry.cases) for (const i of c.record.images) {
  const l = licence(id, i), p = consent(i);
  rows.push({ vaka: id, tani: (taxonomy.named(c.group) || [])[1] || names.tr[c.record.diagnosisLabel] || c.record.diagnosisLabel, tur: { clinical: "Klinik", dermoscopy: "Dermoskopi", histopathology: "Histopatoloji" }[i.type] || i.type, dosya: i.src, lisans: i.license, ticari: l[0], ticari_not: l[1], onam: p[0], onam_not: p[1], kaynakta_dogrulama: CHECK(i), hak_sahibi: i.creator, atif: i.attribution, kaynak: i.sourceUrl, degisiklik: i.modificationStatus === "unmodified" ? "Değiştirilmemiş" : i.modificationsNotes || i.modificationStatus, depo_kaydi_onam: i.consentBasis });
}
const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"', keys = Object.keys(rows[0]);
const csv = [keys.join(","), ...rows.map(r => keys.map(k => q(r[k])).join(","))].join("\n") + "\n";
const count = (list, key) => list.reduce((o, r) => ({ ...o, [r[key]]: (o[r[key]] || 0) + 1 }), {}), group = (list, key) => { const m = new Map(); for (const r of list) m.set(r[key], [...(m.get(r[key]) || []), r]); return m; };
const ids = list => [...new Set(list.map(r => r.vaka))].join(", ");
function report() {
  const t = count(rows, "ticari"), o = count(rows, "onam"), l = count(rows, "lisans"), pick = (key, value) => rows.filter(r => r[key] === value);
  const block = (key, value, note) => [...group(pick(key, value), note)].map(([text, list]) => `- **${list.length} görsel:** ${text} Vakalar: ${ids(list)}.`).join("\n");
  return `# Görsel lisans ve hasta onamı raporu

Tarih: 26 Aralık 2026. Prototipin kullandığı 340 görselin hepsi kontrol edildi. Bu bir kayıt kontrolüdür, hukuki görüş değildir.

## Kısaca

- Hiçbir görselde ticari kullanımı yasaklayan bir lisans yok.
- **${t.Belirsiz} görselde** lisans açık yazıyor, ama hak sahibi kesinleşmiyor. Ticari kullanımdan önce bunlara bakılmalı.
- **${o.Bilinmiyor} görselde** hasta onamına dair hiçbir bilgi yok, ${o.Belirsiz} görselde bilgi yetersiz.
- Yeni görsel eklenmedi, depo kayıtları değiştirilmedi.

Lisans, fotoğrafın telif hakkıyla ilgilidir. Hasta onamı ayrı bir konudur: açık lisanslı bir fotoğrafta onam bilgisi hiç bulunmayabilir.

## Lisanslar

| Lisans | Görsel | Koşul |
| --- | --- | --- |
| CC BY 4.0 | ${l["CC BY 4.0"]} | Kaynak gösterilir |
| CC BY-SA 4.0 | ${l["CC BY-SA 4.0"]} | Kaynak gösterilir, değiştirilmiş hâli aynı lisansla paylaşılır |
| CC0 1.0 | ${l["CC0 1.0"]} | Yok |
| Kamu malı (ABD kurumu) | ${l["Public domain"]} | Yok, kaynak göstermek yerinde olur |

| Ticari kullanım | Görsel |
| --- | --- |
| Uygun görünüyor | ${t["Uygun görünüyor"]} |
| Koşullu uygun (CC BY-SA) | ${t["Koşullu uygun"]} |
| Belirsiz | ${t.Belirsiz} |

Belirsiz sayılanların 10 tanesi de CC BY-SA lisanslı. Bu lisans kırpılmış veya işaretlenmiş görselin de aynı lisansla paylaşılmasını ister.

## Ticari kullanımı belirsiz görseller

${block("ticari", "Belirsiz", "ticari_not")}

**Öneri:** ücretli bir sürümden önce ya hak sahibine sorulmalı ya da görsel, kaynağı kesin olan bir başkasıyla değiştirilmeli.

## Hasta onamı

| Onam kaydı | Görsel | Ne demek |
| --- | --- | --- |
| Belgelenmiş | ${o["Belgelenmiş"]} | Yayın, hastanın onam verdiğini yazıyor |
| Onam aranmamış | ${o["Onam aranmamış"]} | Etik kurul, kimliksiz veri için onam şartını kaldırmış |
| Belirsiz | ${o.Belirsiz} | Bir ifade var, ama görselin yayımını açıkça kapsamıyor |
| Bilinmiyor | ${o.Bilinmiyor} | Hiçbir bilgi bulunamadı |

### Bilinmiyor

${block("onam", "Bilinmiyor", "onam_not")}

### Belirsiz

${block("onam", "Belirsiz", "onam_not")}

"Onam aranmamış" yazan görseller araştırma verisi olarak yayımlanmış. Ticari bir üründe aynı muafiyetin yetip yetmediğini bir hukukçu değerlendirmeli.

## Nasıl kontrol edildi

- Depodaki kayıt: 340 görselin hepsinde lisans, kaynak, hak sahibi, atıf metni ve erişim tarihi dolu. Dosyaların hepsi yerinde.
- Asıl kaynak: 340 görselin lisansı kaynağın kendi kaydıyla karşılaştırıldı ve hepsi depodaki kayıtla aynı çıktı. ISIC Archive'da 140, Wikimedia Commons'ta 36, dergi makalelerinde 164 görsel. Makalelerin lisansı PubMed Central, Europe PMC veya derginin sayfasından okundu.
- Onam: ifadeler depodaki kayıttan alındı. Kaydında onam bilgisi olmayan yedi makale kaynağında yeniden okundu. İkisinde (case-g25-03 ve case-g33-01) yazılı onam bulundu, bu bilgi depoda eksik.
- ABD Ulusal Kanser Enstitüsü'nün kendi görsel sitesi buradan açılamadı. Bu görsellerde Commons'taki kayda dayanıldı.
- Görüntünün içindeki kişi hakları, marka ve ülkeye özel kurallar değerlendirilmedi.

## Fotoğraf dışındaki dosyalar

- Yazı tipi Instrument Serif: SIL Open Font License 1.1, ticari kullanıma açık. Lisans metni depoda.
- Logo: Docutis'e ait marka dosyası.
- Deponun genel lisans listesinde 37 dosya "UNREGISTERED" görünüyor. Prototip bunların hiçbirini kullanmıyor.

Bütün satırlar: [IMAGE-LICENCES.csv](IMAGE-LICENCES.csv).
`;
}
const md = report(), FILES = { "IMAGE-LICENCES.csv": csv, "IMAGE-LICENCES-TR.md": md };
if (require.main === module) for (const [name, text] of Object.entries(FILES)) fs.writeFileSync(path.join(__dirname, "../reports", name), text);
module.exports = { rows, FILES };
