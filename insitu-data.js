/* In Situ Hunter content (English and Turkish), source list and decision card.
   Educational draft: every unit below carries reviewStatus "clinician review required" until a physician signs it off.
   Statements are limited to what the cited sources report. Per-image descriptions live in insitu-notes.js and are drafts pending physician review. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_INSITU = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const L = (en, tr) => ({ en, tr });
  const PENDING = "clinician review required";
  const unit = fields => Object.assign({ reviewStatus: PENDING, clinicalReview: null }, fields);

  const sources = {
    "rosendahl2012": {
      "id": "rosendahl2012",
      "authors": "Rosendahl C, Cameron A, McColl I, Wilkinson D",
      "year": 2012,
      "title": "Dermatoscopy in routine practice - 'chaos and clues'",
      "journal": "Australian family physician",
      "volume": "41",
      "issue": "7",
      "pages": "482-7",
      "doi": null,
      "pmid": "22762066",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22762066/",
      "doiUrl": null,
      "type": "article"
    },
    "kittler2016": {
      "id": "kittler2016",
      "authors": "Kittler H, Marghoob AA, Argenziano G et al.",
      "year": 2016,
      "title": "Standardization of terminology in dermoscopy/dermatoscopy: Results of the third consensus conference of the International Society of Dermoscopy",
      "journal": "Journal of the American Academy of Dermatology",
      "volume": "74",
      "issue": "6",
      "pages": "1093-106",
      "doi": "10.1016/j.jaad.2015.12.038",
      "pmid": "26896294",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26896294/",
      "doiUrl": "https://doi.org/10.1016/j.jaad.2015.12.038",
      "type": "article"
    },
    "rogers2016": {
      "id": "rogers2016",
      "authors": "Rogers T, Marino ML, Dusza SW et al.",
      "year": 2016,
      "title": "A Clinical Aid for Detecting Skin Cancer: The Triage Amalgamated Dermoscopic Algorithm (TADA)",
      "journal": "Journal of the American Board of Family Medicine : JABFM",
      "volume": "29",
      "issue": "6",
      "pages": "694-701",
      "doi": "10.3122/jabfm.2016.06.160079",
      "pmid": "28076252",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28076252/",
      "doiUrl": "https://doi.org/10.3122/jabfm.2016.06.160079",
      "type": "article"
    },
    "soyer2004": {
      "id": "soyer2004",
      "authors": "Soyer HP, Argenziano G, Zalaudek I et al.",
      "year": 2004,
      "title": "Three-point checklist of dermoscopy. A new screening method for early detection of melanoma",
      "journal": "Dermatology (Basel, Switzerland)",
      "volume": "208",
      "issue": "1",
      "pages": "27-31",
      "doi": "10.1159/000075042",
      "pmid": "14730233",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14730233/",
      "doiUrl": "https://doi.org/10.1159/000075042",
      "type": "article"
    },
    "lallas2018": {
      "id": "lallas2018",
      "authors": "Lallas A, Longo C, Manfredini M et al.",
      "year": 2018,
      "title": "Accuracy of Dermoscopic Criteria for the Diagnosis of Melanoma In Situ",
      "journal": "JAMA dermatology",
      "volume": "154",
      "issue": "4",
      "pages": "414-419",
      "doi": "10.1001/jamadermatol.2017.6447",
      "pmid": "29466542",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29466542/",
      "doiUrl": "https://doi.org/10.1001/jamadermatol.2017.6447",
      "type": "article"
    },
    "seidenari2010": {
      "id": "seidenari2010",
      "authors": "Seidenari S, Ferrari C, Borsari S et al.",
      "year": 2010,
      "title": "Reticular grey-blue areas of regression as a dermoscopic marker of melanoma in situ",
      "journal": "The British journal of dermatology",
      "volume": "163",
      "issue": "2",
      "pages": "302-9",
      "doi": "10.1111/j.1365-2133.2010.09821.x",
      "pmid": "20426776",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20426776/",
      "doiUrl": "https://doi.org/10.1111/j.1365-2133.2010.09821.x",
      "type": "article"
    },
    "balagula2012": {
      "id": "balagula2012",
      "authors": "Balagula Y, Braun RP, Rabinovitz HS et al.",
      "year": 2012,
      "title": "The significance of crystalline/chrysalis structures in the diagnosis of melanocytic and nonmelanocytic lesions",
      "journal": "Journal of the American Academy of Dermatology",
      "volume": "67",
      "issue": "2",
      "pages": "194.e1-8",
      "doi": "10.1016/j.jaad.2011.04.039",
      "pmid": "22030020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22030020/",
      "doiUrl": "https://doi.org/10.1016/j.jaad.2011.04.039",
      "type": "article"
    },
    "gaudy2017": {
      "id": "gaudy2017",
      "authors": "Gaudy-Marqueste C, Wazaefi Y, Bruneu Y et al.",
      "year": 2017,
      "title": "Ugly Duckling Sign as a Major Factor of Efficiency in Melanoma Detection",
      "journal": "JAMA dermatology",
      "volume": "153",
      "issue": "4",
      "pages": "279-284",
      "doi": "10.1001/jamadermatol.2016.5500",
      "pmid": "28196213",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28196213/",
      "doiUrl": "https://doi.org/10.1001/jamadermatol.2016.5500",
      "type": "article"
    },
    "ramji2021": {
      "id": "ramji2021",
      "authors": "Ramji R, Oakley A, Rademaker M",
      "year": 2021,
      "title": "Morphological evolution in melanoma in situ using revised pattern analysis",
      "journal": "Pigment cell & melanoma research",
      "volume": "34",
      "issue": "2",
      "pages": "163-173",
      "doi": "10.1111/pcmr.12923",
      "pmid": "32860494",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32860494/",
      "doiUrl": "https://doi.org/10.1111/pcmr.12923",
      "type": "article"
    },
    "menzies2001": {
      "id": "menzies2001",
      "authors": "Menzies SW, Gutenev A, Avramidis M et al.",
      "year": 2001,
      "title": "Short-term digital surface microscopic monitoring of atypical or changing melanocytic lesions",
      "journal": "Archives of dermatology",
      "volume": "137",
      "issue": "12",
      "pages": "1583-9",
      "doi": "10.1001/archderm.137.12.1583",
      "pmid": "11735708",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11735708/",
      "doiUrl": "https://doi.org/10.1001/archderm.137.12.1583",
      "type": "article"
    },
    "altamura2008": {
      "id": "altamura2008",
      "authors": "Altamura D, Avramidis M, Menzies SW",
      "year": 2008,
      "title": "Assessment of the optimal interval for and sensitivity of short-term sequential digital dermoscopy monitoring for the diagnosis of melanoma",
      "journal": "Archives of dermatology",
      "volume": "144",
      "issue": "4",
      "pages": "502-6",
      "doi": "10.1001/archderm.144.4.502",
      "pmid": "18427044",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18427044/",
      "doiUrl": "https://doi.org/10.1001/archderm.144.4.502",
      "type": "article"
    },
    "argenziano2008": {
      "id": "argenziano2008",
      "authors": "Argenziano G, Mordente I, Ferrara G et al.",
      "year": 2008,
      "title": "Dermoscopic monitoring of melanocytic skin lesions: clinical outcome and patient compliance vary according to follow-up protocols",
      "journal": "The British journal of dermatology",
      "volume": "159",
      "issue": "2",
      "pages": "331-6",
      "doi": "10.1111/j.1365-2133.2008.08649.x",
      "pmid": "18510663",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18510663/",
      "doiUrl": "https://doi.org/10.1111/j.1365-2133.2008.08649.x",
      "type": "article"
    },
    "argenziano2010": {
      "id": "argenziano2010",
      "authors": "Argenziano G, Kittler H, Ferrara G et al.",
      "year": 2010,
      "title": "Slow-growing melanoma: a dermoscopy follow-up study",
      "journal": "The British journal of dermatology",
      "volume": "162",
      "issue": "2",
      "pages": "267-73",
      "doi": "10.1111/j.1365-2133.2009.09416.x",
      "pmid": "19785607",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19785607/",
      "doiUrl": "https://doi.org/10.1111/j.1365-2133.2009.09416.x",
      "type": "article"
    },
    "schiffner2000": {
      "id": "schiffner2000",
      "authors": "Schiffner R, Schiffner-Rohe J, Vogt T et al.",
      "year": 2000,
      "title": "Improvement of early recognition of lentigo maligna using dermatoscopy",
      "journal": "Journal of the American Academy of Dermatology",
      "volume": "42",
      "issue": "1 Pt 1",
      "pages": "25-32",
      "doi": "10.1016/s0190-9622(00)90005-7",
      "pmid": "10607316",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10607316/",
      "doiUrl": "https://doi.org/10.1016/s0190-9622(00)90005-7",
      "type": "article"
    },
    "pralong2012": {
      "id": "pralong2012",
      "authors": "Pralong P, Bathelier E, Dalle S et al.",
      "year": 2012,
      "title": "Dermoscopy of lentigo maligna melanoma: report of 125 cases",
      "journal": "The British journal of dermatology",
      "volume": "167",
      "issue": "2",
      "pages": "280-7",
      "doi": "10.1111/j.1365-2133.2012.10932.x",
      "pmid": "22404578",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22404578/",
      "doiUrl": "https://doi.org/10.1111/j.1365-2133.2012.10932.x",
      "type": "article"
    },
    "tiodorovic2015": {
      "id": "tiodorovic2015",
      "authors": "Tiodorovic-Zivkovic D, Argenziano G, Lallas A et al.",
      "year": 2015,
      "title": "Age, gender, and topography influence the clinical and dermoscopic appearance of lentigo maligna",
      "journal": "Journal of the American Academy of Dermatology",
      "volume": "72",
      "issue": "5",
      "pages": "801-8",
      "doi": "10.1016/j.jaad.2015.01.030",
      "pmid": "25774013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25774013/",
      "doiUrl": "https://doi.org/10.1016/j.jaad.2015.01.030",
      "type": "article"
    },
    "saida2004": {
      "id": "saida2004",
      "authors": "Saida T, Miyazaki A, Oguchi S et al.",
      "year": 2004,
      "title": "Significance of dermoscopic patterns in detecting malignant melanoma on acral volar skin: results of a multicenter study in Japan",
      "journal": "Archives of dermatology",
      "volume": "140",
      "issue": "10",
      "pages": "1233-8",
      "doi": "10.1001/archderm.140.10.1233",
      "pmid": "15492186",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15492186/",
      "doiUrl": "https://doi.org/10.1001/archderm.140.10.1233",
      "type": "article"
    },
    "lallas2015": {
      "id": "lallas2015",
      "authors": "Lallas A, Kyrgidis A, Koga H et al.",
      "year": 2015,
      "title": "The BRAAFF checklist: a new dermoscopic algorithm for diagnosing acral melanoma",
      "journal": "The British journal of dermatology",
      "volume": "173",
      "issue": "4",
      "pages": "1041-9",
      "doi": "10.1111/bjd.14045",
      "pmid": "26211689",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26211689/",
      "doiUrl": "https://doi.org/10.1111/bjd.14045",
      "type": "article"
    },
    "lallas2016": {
      "id": "lallas2016",
      "authors": "Lallas A, Tschandl P, Kyrgidis A et al.",
      "year": 2016,
      "title": "Dermoscopic clues to differentiate facial lentigo maligna from pigmented actinic keratosis",
      "journal": "The British journal of dermatology",
      "volume": "174",
      "issue": "5",
      "pages": "1079-85",
      "doi": "10.1111/bjd.14355",
      "pmid": "26784739",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26784739/",
      "doiUrl": "https://doi.org/10.1111/bjd.14355",
      "type": "article"
    },
    "lallas2021": {
      "id": "lallas2021",
      "authors": "Lallas A, Lallas K, Tschandl P et al.",
      "year": 2021,
      "title": "The dermoscopic inverse approach significantly improves the accuracy of human readers for lentigo maligna diagnosis",
      "journal": "Journal of the American Academy of Dermatology",
      "volume": "84",
      "issue": "2",
      "pages": "381-389",
      "doi": "10.1016/j.jaad.2020.06.085",
      "pmid": "32592885",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32592885/",
      "doiUrl": "https://doi.org/10.1016/j.jaad.2020.06.085",
      "type": "article"
    },
    "nascimento2014": {
      "id": "nascimento2014",
      "authors": "Nascimento MM, Shitara D, Enokihara MM et al.",
      "year": 2014,
      "title": "Inner gray halo, a novel dermoscopic feature for the diagnosis of pigmented actinic keratosis: clues for the differential diagnosis with lentigo maligna",
      "journal": "Journal of the American Academy of Dermatology",
      "volume": "71",
      "issue": "4",
      "pages": "708-15",
      "doi": "10.1016/j.jaad.2014.05.025",
      "pmid": "24947988",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24947988/",
      "doiUrl": "https://doi.org/10.1016/j.jaad.2014.05.025",
      "type": "article"
    },
    "dermoscopedia_lm": {
      "id": "dermoscopedia_lm",
      "type": "web",
      "authors": "Braun RP, Thomas L, Usatine R, Stolz W",
      "year": null,
      "title": "Lentigo Maligna",
      "journal": "Dermoscopedia",
      "url": "https://dermoscopedia.org/Lentigo_Maligna",
      "accessed": "2026-11-29",
      "doi": null,
      "doiUrl": null,
      "pmid": null,
      "note": "Descriptive reference chapter, not a diagnostic accuracy study."
    },
    "dermoscopedia_3pt": {
      "id": "dermoscopedia_3pt",
      "type": "web",
      "authors": "Dermoscopedia contributors",
      "year": null,
      "title": "Three Point Checklist",
      "journal": "Dermoscopedia",
      "url": "https://dermoscopedia.org/Three_point_checklist",
      "accessed": "2026-11-29",
      "doi": null,
      "doiUrl": null,
      "pmid": null,
      "note": {
        "en": "Source for the scoring cut-off of the checklist.",
        "tr": "Kontrol listesinin puan eşiği için kaynak."
      }
    },
    "dermnet_annular": {
      "id": "dermnet_annular",
      "type": "web",
      "authors": "Ashman N, Oakley A",
      "year": 2020,
      "title": "Annular Granular Pattern Dermoscopy",
      "journal": "DermNet",
      "url": "https://dermnetnz.org/topics/annular-granular-pattern",
      "accessed": "2026-11-29",
      "doi": null,
      "doiUrl": null,
      "pmid": null,
      "note": "Descriptive reference page, not a diagnostic accuracy study."
    },
    "isic": {
      "id": "isic",
      "type": "web",
      "authors": "International Skin Imaging Collaboration",
      "year": null,
      "title": "ISIC Archive",
      "journal": "International Skin Imaging Collaboration",
      "url": "https://www.isic-archive.com/",
      "accessed": "2026-11-29",
      "doi": null,
      "doiUrl": null,
      "pmid": null,
      "note": "Source of all quiz images; licences and attribution are recorded per image."
    }
  };

  const trunkClues = [
    unit({
      id: "focal-atypical-network",
      title: L("Focal Irregular (Atypical) Network", "Odaksal Düzensiz (Atipik) Ağ"),
      looks: L(
        "A pigment network whose lines differ in thickness, spacing or colour, usually in one part of the lesion rather than throughout. Network lines that are thicker than the spaces they enclose count as a clue.",
        "Çizgilerinin kalınlığı, aralığı veya rengi değişen bir pigment ağı. Genellikle lezyonun tamamında değil, bir bölümünde görülür. Çizgileri çevrelediği boşluklardan daha kalın olan ağ bir ipucu sayılır."),
      why: L(
        "In 325 melanomas in situ an atypical network was the second most frequent criterion (85.5%) and raised the odds of in situ melanoma 3.7-fold in the multivariate model. Compared with excised nevi alone it was no longer among the strongest indicators, so look for further clues before you decide.",
        "325 melanoma in situ olgusunda atipik ağ ikinci en sık kriterdi (%85,5) ve çok değişkenli modelde melanoma in situ olasılığını 3,7 kat artırdı. Yalnızca eksize edilmiş nevüslerle karşılaştırıldığında en güçlü göstergeler arasında değildi. Karar vermeden önce başka ipuçlarını da ara."),
      sources: ["lallas2018", "rosendahl2012", "kittler2016"]
    }),
    unit({
      id: "peripheral-dots-globules",
      title: L("Irregular Dots or Globules, Especially Peripheral", "Düzensiz Nokta veya Globüller, Özellikle Periferde"),
      looks: L(
        "Dots or globules that differ in size, shape or colour and are spread unevenly. Black dots or clods at the edge of the lesion are the form named in Chaos and Clues.",
        "Boyutu, şekli veya rengi farklı olan ve düzensiz dağılan nokta ya da globüller. Chaos and Clues algoritmasında lezyonun kenarındaki siyah nokta veya globüller tarif edilir."),
      why: L(
        "They were present in half of the melanomas in situ (50.2%) in the same series. Chaos and Clues explains that black dots or clods at the periphery may reflect pagetoid spread of melanocytes, while central black structures also occur in nevi. Irregular dots and globules were not among the five strongest independent indicators, so treat them as a supporting clue.",
        "Aynı seride melanoma in situ olgularının yarısında (%50,2) bulundular. Chaos and Clues, periferdeki siyah nokta veya globüllerin melanositlerin pagetoid yayılımını yansıtabileceğini, merkezdeki siyah yapıların ise nevüslerde de görülebildiğini belirtir. Düzensiz nokta ve globüller en güçlü beş bağımsız göstergeden biri değildi. Bu nedenle destekleyici bir ipucu olarak değerlendir."),
      sources: ["lallas2018", "rosendahl2012"]
    }),
    unit({
      id: "regression",
      title: L("Regression: Grey Areas and Peppering", "Regresyon: Gri Alanlar ve Peppering"),
      looks: L(
        "Grey-blue areas, often with a fine network-like (reticular) texture, and fine grey-blue granules known as peppering. Light brown areas can accompany them.",
        "Çoğu zaman ince ağ benzeri (retiküler) dokuda gri-mavi alanlar ve peppering adı verilen ince gri-mavi tanecikler. Açık kahverengi alanlar eşlik edebilir."),
      why: L(
        "Regression was the most frequent criterion in melanoma in situ (92.9%) and raised the odds 4.7-fold. Reticular blue regression was a significant discriminator and reliable predictor of in situ melanoma. Peppering occurred in similar proportions of in situ and invasive melanomas.",
        "Regresyon melanoma in situda en sık kriterdi (%92,9) ve olasılığı 4,7 kat artırdı. Retiküler mavi regresyon, melanoma in situ için anlamlı bir ayırt edici ve güvenilir bir öngörücüydü. Peppering, in situ ve invaziv melanomlarda benzer oranlarda görüldü."),
      sources: ["lallas2018", "seidenari2010"]
    }),
    unit({
      id: "white-lines",
      title: L("White Lines (Shiny White Streaks)", "Beyaz Çizgiler (Parlak Beyaz Çizgilenmeler)"),
      looks: L(
        "Short, bright lines that are clearly whiter than the surrounding skin. Some lie at right angles to each other without crossing. They are brighter, and often only visible, with polarised light.",
        "Çevre deriden belirgin biçimde daha beyaz, kısa ve parlak çizgiler. Bazıları birbirini kesmeden dik açıyla uzanır. Polarize ışıkta daha parlaktırlar ve çoğu zaman yalnızca bu ışıkta görülürler."),
      why: L(
        "Chaos and Clues rates white lines as specific for melanoma and pigmented basal cell carcinoma when they appear in a chaotic lesion. They are uncommon in thin lesions: crystalline structures were found in 17% of melanomas in situ and 41% of invasive melanomas, and in none of 9,750 clinically diagnosed Clark nevi. Their absence therefore does not argue against an in situ melanoma.",
        "Chaos and Clues, kaotik bir lezyonda görülen beyaz çizgileri melanom ve pigmente bazal hücreli karsinom için spesifik sayar. İnce lezyonlarda seyrektirler: kristalin yapılar melanoma in situların %17'sinde, invaziv melanomların %41'inde ve klinik olarak Clark nevüsü tanısı konan 9.750 lezyonun hiçbirinde bulundu. Bu nedenle yokluğu melanoma in situ aleyhine kanıt sayılmaz."),
      sources: ["rosendahl2012", "balagula2012"]
    }),
    unit({
      id: "asymmetry-multicomponent",
      title: L("Asymmetry and Multiple Components (Chaos)", "Asimetri ve Çok Bileşenli Görünüm (Chaos)"),
      looks: L(
        "An uneven distribution of colours or structures: the pattern in one part of the lesion differs from the pattern in another. Judge the pattern, not the outline. A lesion with an irregular border can still be orderly.",
        "Renklerin veya yapıların düzensiz dağılımı: lezyonun bir bölümündeki patern başka bir bölümündekinden farklıdır. Dış çizgiyi değil paterni değerlendir. Sınırı düzensiz bir lezyon yine de düzenli olabilir."),
      why: L(
        "Chaos, defined as asymmetry of structure or colour, is the first step of Chaos and Clues. Without chaos, and without one of the listed exceptions, the examiner moves on to the next lesion. TADA uses the same idea as architectural disorder, and the 3-point checklist counts asymmetry as one of its three criteria.",
        "Yapı veya renk asimetrisi olarak tanımlanan chaos, Chaos and Clues algoritmasının ilk adımıdır. Chaos yoksa ve sayılan istisnalardan biri de yoksa hekim bir sonraki lezyona geçer. TADA aynı fikri mimari düzensizlik olarak kullanır ve 3 noktalı kontrol listesi asimetriyi üç ölçütünden biri sayar."),
      sources: ["rosendahl2012", "rogers2016", "soyer2004"]
    }),
    unit({
      id: "ugly-duckling",
      title: L("Ugly Duckling (Lesion That Differs from the Rest)", "Çirkin Ördek Yavrusu (Diğerlerinden Farklı Lezyon)"),
      looks: L(
        "A lesion that clearly differs from the patient's other nevi in colour, structure or size. Compare it with its neighbours before you judge it alone.",
        "Hastanın diğer nevüslerinden renk, yapı veya boyut bakımından belirgin biçimde ayrılan bir lezyon. Tek başına değerlendirmeden önce komşu lezyonlarla karşılaştır."),
      why: L(
        "In a study in which nine dermatologists reviewed the nevi of 80 patients, every melanoma was labelled as an ugly duckling nevus. The sign needs the patient's other lesions for comparison, so a single quiz image cannot show it.",
        "Dokuz dermatoloğun 80 hastanın nevüslerini değerlendirdiği bir çalışmada, tüm melanomlar çirkin ördek yavrusu nevüs olarak etiketlendi. Bu bulgu karşılaştırma için hastanın diğer lezyonlarını gerektirir. Bu yüzden tek bir sınav görüntüsü onu gösteremez."),
      sources: ["gaudy2017"]
    }),
    unit({
      id: "change-over-time",
      title: L("Change Over Time", "Zaman İçinde Değişim"),
      looks: L(
        "A difference between two images of the same lesion taken at different times: size, number of colours, a new structure. Compare the images side by side instead of relying on memory.",
        "Aynı lezyonun farklı zamanlarda çekilmiş iki görüntüsü arasındaki fark: boyut, renk sayısı, yeni bir yapı. Hafızana güvenmek yerine görüntüleri yan yana karşılaştır."),
      why: L(
        "Some in situ melanomas show no classic features and are found only through change. In short-term monitoring, 5 in situ and 2 thin invasive melanomas developed no classic melanoma features and were identified only by morphological change. In 124 in situ melanomas followed for a mean of 41 months, the lesions predominantly became more complex over time, but a clinically relevant minority stayed unchanged or lost features.",
        "Bazı melanoma in sitular klasik özellik göstermez ve yalnızca değişimle fark edilir. Kısa süreli izlemde 5 in situ ve 2 ince invaziv melanom klasik melanom özelliği geliştirmedi ve yalnızca morfolojik değişimle tanındı. Ortalama 41 ay izlenen 124 melanoma in situda lezyonlar zamanla ağırlıklı olarak daha karmaşık hale geldi. Klinik açıdan önemli bir azınlık ise değişmedi veya özelliklerini kaybetti."),
      sources: ["menzies2001", "argenziano2010", "ramji2021"]
    }),
    unit({
      id: "changing-lesion-adult",
      title: L("Changing Lesion in an Adult", "Yetişkinde Değişen Lezyon"),
      looks: L(
        "A lesion that is growing or changing, including one the patient noticed only recently. This is a history item rather than a structure: ask when it appeared and what changed.",
        "Büyüyen veya değişen bir lezyon; hastanın yakın zamanda fark ettiği lezyon da buna dahildir. Bu bir yapı değil, öykü bulgusudur: ne zaman ortaya çıktığını ve neyin değiştiğini sor."),
      why: L(
        "Chaos and Clues lists any changing lesion on an adult as an exception to the rule that a lesion without chaos is benign. Such a lesion should be considered for biopsy unless an unequivocal seborrhoeic keratosis can be diagnosed. The sources used in this module give no numeric age cut-off (for example 50 years), so none is stated here.",
        "Chaos and Clues, yetişkindeki her değişen lezyonu, chaos içermeyen lezyonun benign olduğu kuralının bir istisnası olarak sayar. Kesin bir seboreik keratoz tanısı konamıyorsa böyle bir lezyonda biyopsi düşünülmelidir. Bu modülde kullanılan kaynaklar sayısal bir yaş sınırı (örneğin 50 yaş) vermez. Bu yüzden burada da bir sınır belirtilmez."),
      sources: ["rosendahl2012"]
    })
  ];

  const faceIntro = L(
    "On the face a pigment network is usually absent, so lentigo maligna is recognised by other criteria. Most of them are built around the hair follicle openings.",
    "Yüzde pigment ağı genellikle bulunmaz. Bu yüzden lentigo maligna başka kriterlerle tanınır. Bunların çoğu kıl folikülü açıklıkları çevresinde kurulur.");

  const faceClues = [
    unit({
      id: "asymmetric-follicular-openings",
      title: L("Asymmetric Pigmented Follicular Openings", "Asimetrik Pigmente Foliküler Açıklıklar"),
      looks: L(
        "Hair follicle openings whose pigment is heavier on one side, forming a crescent, half ring or ring of uneven thickness. In a solar lentigo such crescents tend to match the colour of the surrounding skin. In lentigo maligna the colour tends to be darker, often with a grey hue.",
        "Pigmenti bir yanda daha yoğun olan, düzensiz kalınlıkta hilal, yarım halka veya halka oluşturan kıl folikülü açıklıkları. Solar lentigoda bu hilaller çevre derinin rengine benzer. Lentigo malignada renk daha koyudur ve çoğu zaman grimsi bir ton taşır."),
      why: L(
        "It was one of the two criteria that Schiffner and colleagues found specific for lentigo maligna. Together with dark rhomboidal structures and slate-grey dots and globules it reached 89% sensitivity and 96% specificity in 87 patients with facial lesions.",
        "Schiffner ve arkadaşlarının lentigo maligna için spesifik bulduğu iki kriterden biriydi. Koyu romboid yapılar ile arduvaz-gri nokta ve globüllerle birlikte, yüzde lezyonu olan 87 hastada %89 duyarlılık ve %96 özgüllüğe ulaştı."),
      sources: ["schiffner2000", "dermoscopedia_lm"]
    }),
    unit({
      id: "grey-dots-circles",
      title: L("Grey Dots, Globules and Circles", "Gri Noktalar, Globüller ve Halkalar"),
      looks: L(
        "Slate-grey dots or globules, sometimes arranged as circles, on a brown background. The grey comes from melanin in the dermis, either in melanophages or in tumour cells.",
        "Kahverengi zeminde, bazen halkalar halinde dizilen arduvaz-gri nokta veya globüller. Gri renk, dermiste melanofajlarda veya tümör hücrelerinde bulunan melaninden kaynaklanır."),
      why: L(
        "On the face, slate-grey colour carried location-specific weight. In 201 lentigo maligna cases grey colour, irrespective of pattern, was the most prevalent finding (88.6%). Chaos and Clues lists dermoscopic grey on the head or neck as an exception: such a lesion should be considered for biopsy even without chaos.",
        "Yüzde arduvaz-gri renk, bölgeye özgü bir ağırlık taşıdı. 201 lentigo maligna olgusunda patern fark etmeksizin gri renk en sık bulguydu (%88,6). Chaos and Clues, baş ve boyundaki dermoskopik gri görünümü bir istisna olarak sayar: chaos olmasa bile böyle bir lezyonda biyopsi düşünülmelidir."),
      sources: ["schiffner2000", "tiodorovic2015", "rosendahl2012"]
    }),
    unit({
      id: "annular-granular",
      title: L("Annular-Granular Pattern", "Annüler-Granüler Patern"),
      looks: L(
        "Fine grey or brown dots clustered around the follicular openings so that each opening looks ringed, like a circle within a circle. In lentigo maligna the dots are fine and focal. In lichenoid keratosis the grey dots around follicles tend to be coarser, regular and widespread.",
        "Kıl folikülü açıklıklarının çevresinde kümelenen ince gri veya kahverengi noktalar. Her açıklık halkalı, yani çemberin içinde çember gibi görünür. Lentigo malignada noktalar ince ve odaksaldır. Likenoid keratozda foliküllerin çevresindeki gri noktalar daha kaba, düzenli ve yaygın olma eğilimindedir."),
      why: L(
        "It is one of the four classic criteria described by Stolz. At least one of them was present in 87% of 125 lentigo maligna melanomas. In situ lesions more often showed one or two colours and few distinctive features, so a subtle pattern still counts.",
        "Stolz tarafından tanımlanan dört klasik kriterden biridir. Bu kriterlerden en az biri 125 lentigo maligna melanomun %87'sinde vardı. In situ lezyonlar daha sık bir veya iki renk ve az sayıda ayırt edici özellik gösterdi. Bu yüzden silik bir patern de önemlidir."),
      sources: ["pralong2012", "dermoscopedia_lm", "dermnet_annular"]
    }),
    unit({
      id: "angulated-lines-polygons",
      title: L("Angulated Lines and Polygons", "Açılı Çizgiler ve Poligonlar"),
      looks: L(
        "Short, angular or zigzag lines that form polygonal shapes around and between the follicular openings. They appear as the brown dots become denser and run together.",
        "Kıl folikülü açıklıklarının çevresinde ve arasında poligonal şekiller oluşturan kısa, açılı veya zikzak çizgiler. Kahverengi noktalar sıklaştıkça ve birleştikçe ortaya çıkarlar."),
      why: L(
        "Angulated lines were an independent indicator of melanoma in situ (2.2-fold) in the multicentre series of flat pigmented tumours. On the face they sit between the annular-granular pattern and the rhomboidal structures in the progression model.",
        "Düz pigmentli tümörlerin çok merkezli serisinde açılı çizgiler melanoma in situ için bağımsız bir göstergeydi (2,2 kat). Yüzde, ilerleme modelinde annüler-granüler patern ile romboid yapılar arasında yer alırlar."),
      sources: ["lallas2018", "dermoscopedia_lm"]
    }),
    unit({
      id: "rhomboidal-structures",
      title: L("Rhomboidal Structures", "Romboid Yapılar"),
      looks: L(
        "Thickened, merged polygonal lines that form rhomboid or lozenge-shaped pigmented areas around the follicular openings, grey or brown. Red rhomboids have also been described.",
        "Kıl folikülü açıklıklarının çevresinde, kalınlaşmış ve birleşmiş poligonal çizgilerin oluşturduğu, gri veya kahverengi romboid ya da baklava biçimli pigmentli alanlar. Kırmızı romboidler de tarif edilmiştir."),
      why: L(
        "Grey rhomboids carried a sixfold increased probability of lentigo maligna compared with pigmented actinic keratosis. Dark rhomboidal structures were specific for lentigo maligna. They were more frequent in invasive lesions, so their absence does not exclude an in situ lesion.",
        "Gri romboidler, pigmente aktinik keratoza kıyasla lentigo maligna olasılığını altı kat artırdı. Koyu romboid yapılar lentigo maligna için spesifikti. İnvaziv lezyonlarda daha sık görüldükleri için yokluğu in situ lezyonu dışlamaz."),
      sources: ["lallas2016", "schiffner2000", "pralong2012"]
    }),
    unit({
      id: "obliterated-follicles",
      title: L("Obliterated Follicular Openings", "Silinmiş Foliküler Açıklıklar"),
      looks: L(
        "Follicular openings that disappear under dark, homogeneous brown to black pigment. Early on the openings can remain as light holes inside the blotch. Later they are obliterated.",
        "Koyu, homojen kahverengi-siyah pigment altında kaybolan kıl folikülü açıklıkları. Erken evrede açıklıklar lekenin içinde açık renkli delikler olarak kalabilir. Daha sonra tamamen silinirler."),
      why: L(
        "Non-evident follicles carried a fourfold probability of lentigo maligna, and the absence of evident follicles characterised 71% of lentigo maligna lesions. Obliterated follicles were significantly more frequent in invasive lentigo maligna melanoma, so treat them as a sign of advanced growth rather than as a requirement.",
        "Belirgin olmayan foliküller lentigo maligna olasılığını dört kat artırdı ve belirgin folikül bulunmaması lentigo maligna lezyonlarının %71'ini niteledi. Silinmiş foliküller invaziv lentigo maligna melanomda anlamlı olarak daha sıktı. Bu yüzden onları bir koşul olarak değil, ileri büyümenin işareti olarak değerlendir."),
      sources: ["lallas2016", "pralong2012", "dermoscopedia_lm"]
    })
  ];

  const inverse = {
    title: L("The Inverse Approach: Rule Out the Benign Look-Alikes", "Ters Yaklaşım: Benign Taklitçileri Dışla"),
    intro: L(
      "Instead of only searching for lentigo maligna clues, ask whether the lesion shows the prevalent pattern of a pigmented actinic keratosis or of a solar lentigo or flat seborrheic keratosis. The inverse approach is based on the absence of those patterns. In a masterclass study, mean sensitivity for lentigo maligna rose from 51.5% without training to 56.7% after training on pattern analysis and to 83.6% after training on the inverse approach.",
      "Yalnızca lentigo maligna ipuçlarını aramak yerine, lezyonun pigmente aktinik keratozun veya solar lentigo ya da düz seboreik keratozun baskın paternini gösterip göstermediğini sor. Ters yaklaşım bu paternlerin yokluğuna dayanır. Bir masterclass çalışmasında lentigo maligna için ortalama duyarlılık eğitimsiz %51,5 iken patern analizi eğitiminden sonra %56,7'ye, ters yaklaşım eğitiminden sonra %83,6'ya yükseldi."),
    sources: ["lallas2021"],
    mimics: [
      unit({
        id: "pigmented-ak",
        title: L("Pigmented Actinic Keratosis", "Pigmente Aktinik Keratoz"),
        looks: L(
          "White circles, scales and red colour point towards pigmented actinic keratosis. An inner grey halo has been proposed as a further feature.",
          "Beyaz halkalar, skuam ve kırmızı renk pigmente aktinik keratoza işaret eder. İç gri halo ek bir özellik olarak öne sürülmüştür."),
        why: L(
          "In 70 lentigo maligna, 56 pigmented actinic keratosis and 18 solar lentigo or early seborrheic keratosis lesions, white circles, scales and red colour raised the probability of pigmented actinic keratosis 14-fold, 8-fold and 4-fold.",
          "70 lentigo maligna, 56 pigmente aktinik keratoz ve 18 solar lentigo ya da erken seboreik keratoz lezyonunda beyaz halkalar, skuam ve kırmızı renk pigmente aktinik keratoz olasılığını sırasıyla 14, 8 ve 4 kat artırdı."),
        sources: ["lallas2016", "nascimento2014"]
      }),
      unit({
        id: "solar-lentigo-flat-sk",
        title: L("Solar Lentigo and Flat Seborrheic Keratosis", "Solar Lentigo ve Düz Seboreik Keratoz"),
        looks: L(
          "If no melanoma-specific structure is present, look for features diagnostic of basal cell carcinoma, solar lentigo or seborrheic keratosis. If the lesion offers no such features, the algorithm in the cited chapter suggests biopsy or digital monitoring.",
          "Melanoma özgü bir yapı yoksa bazal hücreli karsinom, solar lentigo veya seboreik keratoz için tanısal özellikleri ara. Lezyon bu tür özellikler sunmuyorsa anılan bölümdeki algoritma biyopsi veya dijital izlem önerir."),
        why: L(
          "Docutis does not list individual solar lentigo or flat seborrheic keratosis patterns because the sources reviewed describe them mainly through the absence of lentigo maligna clues. Use the cited chapter and study for the full description.",
          "Docutis, incelenen kaynaklar bu lezyonları esas olarak lentigo maligna ipuçlarının yokluğu üzerinden tarif ettiği için solar lentigo ya da düz seboreik keratozun tek tek paternlerini listelemez. Tam tarif için anılan kitap bölümüne ve çalışmaya bak."),
        sources: ["dermoscopedia_lm", "lallas2021"]
      }),
      unit({
        id: "lichenoid-keratosis",
        title: L("Lichen Planus-Like (Lichenoid) Keratosis", "Likenoid Keratoz (Liken Planus Benzeri)"),
        looks: L(
          "Grey dots around follicular openings can also occur here. They tend to be coarse, regular and widespread, whereas in lentigo maligna they are finer and focal.",
          "Folikül açıklıklarının çevresindeki gri noktalar burada da görülebilir. Bunlar kaba, düzenli ve yaygın olma eğilimindedir. Lentigo malignada ise daha ince ve odaksaldır."),
        why: L(
          "This distinction comes from a descriptive reference page, not from a diagnostic accuracy study. Treat it as a prompt to look closer, not as a rule.",
          "Bu ayrım bir tanısal doğruluk çalışmasından değil, tanımlayıcı bir başvuru sayfasından gelir. Daha yakından bakmak için bir uyarı olarak kullan, kural olarak değil."),
        sources: ["dermnet_annular", "dermoscopedia_lm"]
      })
    ]
  };

  const decisionCard = {
    title: L("Bedside Decision Card", "Muayene Karar Kartı"),
    intro: L(
      "A checklist for the examination room. It supports a decision about biopsy or short-interval follow-up. It does not name a diagnosis.",
      "Muayene odası için bir kontrol listesi. Biyopsi veya kısa aralıklı takip kararını destekler. Tanı koymaz."),
    steps: [
      unit({
        id: "compare-and-ask",
        title: L("Compare and Ask", "Karşılaştır ve Sor"),
        items: [
          L("Does this lesion differ from the patient's other lesions (ugly duckling)?", "Bu lezyon hastanın diğer lezyonlarından farklı mı (çirkin ördek yavrusu)?"),
          L("Has it changed, or has the patient noticed it only recently? Is a previous image available for side-by-side comparison?", "Değişti mi veya hasta onu yakın zamanda mı fark etti? Yan yana karşılaştırma için önceki bir görüntü var mı?"),
          L("Note the site. Head and neck lesions need the facial clues and the inverse approach.", "Bölgeyi not et. Baş ve boyun lezyonları için yüz ipuçları ve ters yaklaşım gerekir.")
        ],
        sources: ["gaudy2017", "rosendahl2012", "argenziano2010"]
      }),
      unit({
        id: "tada",
        title: L("TADA: Any Criterion Present?", "TADA: Herhangi Bir Ölçüt Var mı?"),
        items: [
          L("First rule out an unequivocal benign lesion: angioma, dermatofibroma or seborrheic keratosis.", "Önce kesin benign lezyonu dışla: anjiyom, dermatofibrom veya seboreik keratoz."),
          L("Then look for architectural disorder (a disorganised or asymmetric distribution of colours or structures), starburst pattern, blue-black or grey colour, white structures, negative network, ulcer and vessels.", "Sonra mimari düzensizliği (renklerin veya yapıların düzensiz ya da asimetrik dağılımı), yıldız patlaması paternini, mavi-siyah veya gri rengi, beyaz yapıları, negatif ağı, ülseri ve damarları ara."),
          L("Any one criterion: biopsy or specialist referral. None: monitoring. In the validation study, sensitivity was 94.8% and specificity 72.3%.", "Herhangi bir ölçüt: biyopsi veya uzmana yönlendirme. Hiçbiri yoksa: izlem. Doğrulama çalışmasında duyarlılık %94,8, özgüllük %72,3 idi.")
        ],
        sources: ["rogers2016"]
      }),
      unit({
        id: "chaos-and-clues",
        title: L("Chaos and Clues", "Kaos ve İpuçları (Chaos and Clues)"),
        items: [
          L("Is there chaos, an asymmetry of structure or colour judged by pattern and not by shape?", "Chaos var mı? Yani şekle değil paterne göre değerlendirilen yapı veya renk asimetrisi."),
          L("If yes, search for the eight clues: eccentric structureless area, thick reticular lines, grey dots, peripheral black dots or clods, segmental radial lines or pseudopods, white lines, polymorphous vessels and parallel ridge pattern.", "Varsa sekiz ipucunu ara: eksantrik yapısız alan, kalın retiküler çizgiler, gri noktalar, periferik siyah nokta veya globüller, segmental radyal çizgiler ya da psödopodlar, beyaz çizgiler, polimorf damarlar ve paralel sırt paterni."),
          L("Chaos with at least one clue: an adequate, preferably excisional, biopsy, unless an unequivocal seborrheic keratosis can be diagnosed.", "En az bir ipucu ile chaos: kesin bir seboreik keratoz tanısı konamıyorsa yeterli, tercihen eksizyonel biyopsi."),
          L("No chaos does not end the assessment. Four exceptions still call for biopsy consideration: a changing lesion in an adult, dermoscopic grey on the head or neck, a nodular pigmented lesion and an acral parallel ridge pattern.", "Chaos olmaması değerlendirmeyi bitirmez. Dört istisna yine de biyopsi düşünmeyi gerektirir: yetişkinde değişen lezyon, baş ve boyunda dermoskopik gri görünüm, nodüler pigmentli lezyon ve akral paralel sırt paterni.")
        ],
        sources: ["rosendahl2012"]
      }),
      unit({
        id: "three-point",
        title: L("Three-Point Checklist", "Üç Noktalı Kontrol Listesi"),
        items: [
          L("Score asymmetry of colour and structure, atypical network and blue-white structures.", "Renk ve yapı asimetrisini, atipik ağı ve mavi-beyaz yapıları puanla."),
          L("A score of 2 or more is the usual cut-off for a suspicious lesion. It is a screening aid: sensitivity was 96.3% but specificity only 32.8% in non-experts.", "Şüpheli lezyon için olağan eşik 2 veya daha fazla puandır. Bu bir tarama yardımıdır: uzman olmayanlarda duyarlılık %96,3, özgüllük ise yalnızca %32,8 idi.")
        ],
        sources: ["soyer2004", "dermoscopedia_3pt"]
      }),
      unit({
        id: "face",
        title: L("Face: Lentigo Maligna Clues and the Inverse Approach", "Yüz: Lentigo Maligna İpuçları ve Ters Yaklaşım"),
        items: [
          L("Look for asymmetric pigmented follicular openings, grey dots or circles, annular-granular pattern, angulated lines, rhomboids and obliterated follicles.", "Asimetrik pigmente foliküler açıklıkları, gri nokta veya halkaları, annüler-granüler paterni, açılı çizgileri, romboidleri ve silinmiş folikülleri ara."),
          L("Then ask whether white circles, scales or red colour point to a pigmented actinic keratosis, or whether the lesion shows the pattern of a solar lentigo or flat seborrheic keratosis.", "Sonra beyaz halka, skuam veya kırmızı rengin pigmente aktinik keratoza işaret edip etmediğini ya da lezyonun solar lentigo veya düz seboreik keratoz paternini gösterip göstermediğini sor."),
          L("A lesion with neither the clues nor a convincing benign pattern should not be reassured on a single look.", "İpuçları da inandırıcı bir benign patern de göstermeyen lezyon tek bakışla güvenle sınıflandırılmamalıdır.")
        ],
        sources: ["schiffner2000", "lallas2016", "lallas2021", "dermoscopedia_lm"]
      })
    ],
    outcomes: [
      unit({
        id: "biopsy",
        title: L("Biopsy Indication", "Biyopsi Endikasyonu"),
        summary: L(
          "Consider biopsy when the examination points that way. The checklist cannot confirm or exclude melanoma.",
          "Muayene bu yönü gösteriyorsa biyopsi düşün. Kontrol listesi melanomu doğrulayamaz veya dışlayamaz."),
        items: [
          L("Chaos with at least one clue (Chaos and Clues), or one of its four exceptions.", "En az bir ipucuyla chaos (Chaos and Clues) veya dört istisnasından biri."),
          L("At least one TADA criterion in a lesion that is not an unequivocal benign pattern.", "Kesin benign patern olmayan bir lezyonda en az bir TADA ölçütü."),
          L("A three-point checklist score of 2 or more, as a screening result that calls for a closer look.", "Daha yakından bakmayı gerektiren bir tarama sonucu olarak 2 veya daha yüksek üç noktalı kontrol listesi puanı."),
          L("Facial lesions with lentigo maligna clues, dermoscopic grey, or neither clues nor a convincing benign pattern.", "Lentigo maligna ipuçları, dermoskopik gri görünüm taşıyan veya ne ipucu ne de inandırıcı bir benign patern gösteren yüz lezyonları.")
        ],
        sources: ["rosendahl2012", "rogers2016", "soyer2004", "dermoscopedia_lm"]
      }),
      unit({
        id: "follow-up",
        title: L("Short-Interval Digital Dermoscopic Follow-Up (e.g., 3 Months)", "Kısa Aralıklı Dijital Dermoskopik Takip (Ör. 3 Ay)"),
        summary: L(
          "For mildly or moderately atypical flat melanocytic lesions without melanoma-specific features, short-term sequential digital dermoscopic imaging (SDDI) at 3 months is the documented interval.",
          "Melanoma özgü özellik taşımayan, hafif veya orta derecede atipik düz melanositik lezyonlarda belgelenmiş aralık, 3. ayda kısa süreli ardışık dijital dermoskopik görüntülemedir (SDDI)."),
        items: [
          L("Interval: 3 months (observed range 2.5 to 4.5 months, median 3.0) in the Sydney series. In a study of 2,602 lesions, 3 months remained the standard interval and 6 weeks did not replace it.", "Aralık: Sidney serisinde 3 ay (gözlenen aralık 2,5 ile 4,5 ay, ortanca 3,0). 2.602 lezyonluk bir çalışmada 3 ay standart aralık olarak kaldı ve 6 hafta onun yerini almadı."),
          L("Any morphological change leads to excision. In that study, lesions unchanged at 3 months were benign on later follow-up in 99.2%.", "Herhangi bir morfolojik değişiklik eksizyona yol açar. Bu çalışmada 3. ayda değişmeyen lezyonların %99,2'si sonraki izlemde benign bulundu."),
          L("A graded schedule exists for patients with multiple atypical lesions: 3 months for short-term, 6 months for medium-term and annual for long-term monitoring. Patient compliance was 84%, 63% and 30% respectively.", "Çok sayıda atipik lezyonu olan hastalar için dereceli bir program vardır: kısa vadede 3 ay, orta vadede 6 ay, uzun vadede yıllık izlem. Hasta uyumu sırasıyla %84, %63 ve %30 idi."),
          L("Slow-growing melanomas can change only slightly over a year or more, so long follow-up still matters.", "Yavaş büyüyen melanomlar bir yıl veya daha uzun sürede yalnızca hafifçe değişebilir. Bu yüzden uzun süreli izlem yine de önemlidir.")
        ],
        cautions: [
          L("Follow-up is not meant for lesions that already show melanoma-specific features.", "Takip, melanoma özgü özellikleri zaten gösteren lezyonlar için düşünülmemiştir."),
          L("Short-term follow-up detected only 75% of lentigo maligna melanomas (93% of other in situ melanomas), so do not rely on a 3-month interval for suspicious facial lesions.", "Kısa süreli takip lentigo maligna melanomların yalnızca %75'ini saptadı (diğer in situ melanomların %93'ünü). Bu yüzden şüpheli yüz lezyonlarında 3 aylık aralığa güvenme."),
          L("Some in situ melanomas develop no classic features and are found only through change. Keep images and compare them side by side.", "Bazı in situ melanomlar klasik özellik geliştirmez ve yalnızca değişimle fark edilir. Görüntüleri sakla ve yan yana karşılaştır.")
        ],
        sources: ["menzies2001", "altamura2008", "argenziano2008", "argenziano2010"]
      })
    ],
    caution: L(
      "The final decision rests with the treating physician. Histopathology remains the reference standard.",
      "Son karar tedaviyi yapan hekime aittir. Referans standart histopatolojidir.")
  };

  // Class-level "look for" guidance shown after an answer. It never describes the structures of the image itself.
  const feedback = {
    in_situ: {
      head_neck: unit({
        id: "feedback-in-situ-head-neck",
        lookFor: L(
          "Look for asymmetric pigmented follicular openings, grey dots or circles, an annular-granular pattern, angulated lines or rhomboids and obliterated follicles (Part 2). In situ lentigo maligna often shows only one or two colours and few distinctive features, so a subtle picture can still be an in situ melanoma.",
          "Asimetrik pigmente foliküler açıklıkları, gri nokta veya halkaları, annüler-granüler paterni, açılı çizgileri veya romboidleri ve silinmiş folikülleri ara (2. Bölüm). In situ lentigo maligna çoğu zaman yalnızca bir veya iki renk ve az sayıda ayırt edici özellik gösterir. Bu yüzden silik bir görünüm de melanoma in situ olabilir."),
        sources: ["schiffner2000", "pralong2012", "lallas2016"]
      }),
      trunk_limb: unit({
        id: "feedback-in-situ-trunk-limb",
        lookFor: L(
          "Look for chaos (asymmetry of colour or structure) together with at least one clue: focal atypical network, regression with grey areas or peppering, irregular dots or globules at the edge, white lines (Part 1). If no clue is visible, ask about change and compare the lesion with the patient's other lesions.",
          "Chaos (renk veya yapı asimetrisi) ile birlikte en az bir ipucu ara: odaksal atipik ağ, gri alanlı veya ince noktalı regresyon, kenarda düzensiz nokta ya da globüller, beyaz çizgiler (1. Bölüm). Hiçbir ipucu görünmüyorsa değişimi sor ve lezyonu hastanın diğer lezyonlarıyla karşılaştır."),
        sources: ["rosendahl2012", "lallas2018", "seidenari2010"]
      }),
      acral: unit({
        id: "feedback-in-situ-acral",
        lookFor: L(
          "Look for the parallel ridge pattern, the dermoscopic hallmark of acral melanoma, and for irregular diffuse pigmentation. In a Japanese series of 712 acral volar lesions the parallel ridge pattern had a specificity of 99.0% for melanoma and was more accurate for melanoma in situ than irregular diffuse pigmentation. About one third of acral melanomas show no parallel ridge pattern, so also check for irregular blotches and for asymmetry of structures and of colours, which the BRAAFF checklist counts as positive predictors.",
          "Akral melanomanın dermoskopik belirteci olan paralel sırt paternini ve düzensiz yaygın pigmentasyonu ara. 712 akral volar lezyonluk bir Japon serisinde paralel sırt paterni melanom için %99,0 özgüllüğe sahipti ve melanoma in situ için düzensiz yaygın pigmentasyondan daha doğruydu. Akral melanomların yaklaşık üçte birinde paralel sırt paterni görülmez. Bu yüzden BRAAFF kontrol listesinin pozitif belirleyici saydığı düzensiz blokları ve yapı ile renk asimetrisini de kontrol et."),
        sources: ["saida2004", "lallas2015"]
      })
    },
    benign: {
      head_neck: unit({
        id: "feedback-benign-head-neck",
        lookFor: L(
          "First check for lentigo maligna clues (Part 2). If none is convincing, apply the inverse approach: look for the prevalent pattern of a pigmented actinic keratosis (white circles, scales, red colour) or of a solar lentigo or flat seborrheic keratosis. Grey dots can also occur in lichenoid keratosis, where they tend to be coarser, regular and widespread.",
          "Önce lentigo maligna ipuçlarına bak (2. Bölüm). Hiçbiri ikna edici değilse ters yaklaşımı uygula: pigmente aktinik keratozun (beyaz halkalar, skuam, kırmızı renk) veya solar lentigo ya da düz seboreik keratozun baskın paternini ara. Gri noktalar likenoid keratozda da görülebilir. Orada daha kaba, düzenli ve yaygın olma eğilimindedirler."),
        sources: ["lallas2016", "lallas2021", "dermnet_annular"]
      }),
      trunk_limb: unit({
        id: "feedback-benign-trunk-limb",
        lookFor: L(
          "Look for an orderly pattern: the same colours and structures distributed evenly, without chaos and without a clue. Without chaos, Chaos and Clues moves on to the next lesion unless the lesion is a changing lesion in an adult or another listed exception.",
          "Düzenli bir patern ara: aynı renk ve yapılar eşit dağılmış, chaos ve ipucu yok. Chaos yoksa Chaos and Clues, değişen yetişkin lezyonu veya sayılan başka bir istisna değilse bir sonraki lezyona geçer."),
        sources: ["rosendahl2012", "rogers2016"]
      }),
      acral: unit({
        id: "feedback-benign-acral",
        lookFor: L(
          "Look for a parallel furrow pattern or a lattice-like pattern. In melanocytic nevi on acral volar skin they had a specificity of 93.2% and a positive predictive value of 98.3% in a Japanese series. The BRAAFF checklist counts the furrow pattern and the fibrillar pattern as negative predictors, but a lesion with a ridge pattern or irregular blotches still needs a biopsy decision. Benign acral lesions are not always melanocytic.",
          "Paralel oluk paternini veya kafes benzeri paterni ara. Akral volar deride melanositik nevüslerde bir Japon serisinde bunların özgüllüğü %93,2, pozitif prediktif değeri %98,3 idi. BRAAFF kontrol listesi oluk paternini ve fibriler paterni negatif belirleyici sayar. Ancak sırt paterni veya düzensiz blokları olan bir lezyon için yine biyopsi kararı gerekir. Benign akral lezyonlar her zaman melanositik değildir."),
        sources: ["saida2004", "lallas2015"]
      })
    },
    classLevelNote: L(
      "This is class-level guidance from the cited sources. Docutis has not annotated the structures in this particular image.",
      "Bu, anılan kaynaklardan alınmış sınıf düzeyinde bir rehberdir. Docutis bu görüntüdeki yapıları işaretlemedi."),
    classLevelNoteDetailed: L(
      "The guidance above is class-level and comes from the cited sources. The description of this image is a separate educational draft.",
      "Yukarıdaki rehber sınıf düzeyindedir ve anılan kaynaklardan gelir. Bu görüntünün betimlemesi ayrı bir eğitim taslağıdır.")
  };

  const quiz = {
    title: L("Melanoma in Situ and Its Mimics", "Melanom İn Situ ve Benzerleri"),
    intro: L(
      "Real histopathology-labelled ISIC images. First describe visible structures, then the pattern and main clue, then record a diagnosis group and a separate management choice. The other-diagnosis group includes nevi, lentigines and keratoses, including actinic keratosis. It is not a clearance for routine care. Missed classifications return sooner.",
      "Histopatoloji etiketli gerçek ISIC görüntüleri. Önce görülen yapıları, sonra paterni ve belirleyici bulguyu seç; ardından tanı grubunu ve ayrı olarak yönetim tercihini kaydet. Diğer tanılar grubunda nevüsler, lentigolar ve aktinik keratoz dahil keratozlar vardır. Bu grup rutin kontrol için güvence değildir. Yanlış sınıflandırdığın görüntüler daha erken geri gelir."),
    questionPrompt: L("What Would You Do with This Lesion?", "Bu Lezyon için Ne Yapardın?"),
    answers: { in_situ: L("In Situ", "In Situ"), benign: L("Other diagnoses", "Diğer tanılar") },
    decisions: {
      biopsy: L("Biopsy", "Biyopsi"),
      followup: L("Short-Interval Follow-Up (e.g., 3 Months)", "Kısa Aralıklı Takip (ör. 3 Ay)"),
      routine: L("Routine Check", "Rutin Kontrol")
    },
    decisionNote: L(
      "Only the diagnosis group is scored against the source label. Management is recorded separately and is not graded as appropriate or inappropriate from a single image. Biopsy does not mean that you diagnosed melanoma.",
      "Yalnızca tanı grubu kaynak etiketiyle karşılaştırılarak puanlanır. Yönetim ayrı kaydedilir; tek görüntüye göre uygun veya uygunsuz diye puanlanmaz. Biyopsi seçmek melanom tanısı koyduğun anlamına gelmez."),
    decisionNames: { biopsy: L("biopsy", "biyopsi"), followup: L("short-interval follow-up", "kısa aralıklı takip"), routine: L("routine check", "rutin kontrol") },
    yourDecision: L("Your decision", "Kararın"),
    confidence: {
      prompt: L("How Sure Are You?", "Ne Kadar Eminsin?"),
      sure: L("Sure", "Emin"),
      unsure: L("Not Sure", "Emin Değilim"),
      hint: L("Optional. Pick it before you decide. It feeds your calibration statistics.", "İsteğe bağlı. Karar vermeden önce seç. Kalibrasyon istatistiklerini besler."),
      names: { sure: L("sure", "emin"), unsure: L("not sure", "emin değil") }
    },
    filters: {
      toggle: L("Practice Settings", "Çalışma Ayarları"),
      region: L("Body region", "Vücut bölgesi"),
      mode: L("Practice mode", "Çalışma modu"),
      regions: {
        all: L("All regions", "Tüm bölgeler"),
        head_neck: L("Face, head and neck", "Yüz, baş ve boyun"),
        trunk_limb: L("Trunk and extremities", "Gövde ve ekstremiteler"),
        acral: L("Palms and soles (acral)", "Avuç içi ve ayak tabanı (akral)")
      },
      modes: {
        all: L("All images (spaced repetition)", "Tüm görüntüler (aralıklı tekrar)"),
        easy: L("Easy only", "Yalnızca kolaylar"),
        medium: L("Medium only", "Yalnızca ortalar"),
        hard: L("Hard only", "Sadece zorlar"),
        missed: L("Missed only", "Kaçırdıklarım")
      },
      count: L("Images in this selection", "Bu seçimdeki görüntüler"),
      empty: L("No images match these settings.", "Bu ayarlara uyan görüntü yok."),
      emptyMissed: L("You have not missed an image in this selection yet. Answer a few cards first.", "Bu seçimde henüz kaçırdığın görüntü yok. Önce birkaç kart yanıtla.")
    },
    difficulty: {
      label: L("Difficulty", "Zorluk"),
      levels: { 1: L("Easy", "Kolay"), 2: L("Medium", "Orta"), 3: L("Hard", "Zor") }
    },
    cost: {
      delayed: L(
        "Cost of this miss: a melanoma in situ sent to follow-up or a routine check is diagnosed later. In a study of short-term follow-up, only 75% of lentigo maligna melanomas were detected, compared with 93% of other in situ melanomas.",
        "Bu kaçırmanın maliyeti: takibe veya rutin kontrole yönlendirilen melanoma in situ daha geç tanı alır. Kısa süreli takibin incelendiği bir çalışmada lentigo maligna melanomların yalnızca %75'i saptandı; diğer in situ melanomlarda bu oran %93 idi."),
      unnecessary: L(
        "Cost of this answer: an unnecessary biopsy of a benign lesion, with a scar and a small risk of complications. In practice a doctor may still biopsy a lesion that looks suspicious. Here the aim is to practise telling them apart.",
        "Bu cevabın maliyeti: benign bir lezyona gereksiz biyopsi; yara izi ve küçük bir komplikasyon riski. Pratikte şüpheli görünen bir lezyona yine de biyopsi yapılabilir. Burada amaç ikisini ayırt etmeyi çalışmaktır."),
      goodBiopsy: L("A biopsy was the right call: this lesion was a melanoma in situ.", "Biyopsi doğru karardı: bu lezyon melanoma in situ idi."),
      goodBenign: L("Follow-up or a routine check was an acceptable call for this benign lesion.", "Bu benign lezyon için takip veya rutin kontrol kabul edilebilir bir karardı."),
      sources: ["altamura2008"]
    },
    notes: {
      heading: L("What Can Be Seen in This Image?", "Bu Görüntüde Neler Görülüyor?"),
      pattern: L("Overall pattern", "Genel patern"),
      structures: L("Structures", "Yapılar"),
      symmetry: L("Symmetry", "Simetri"),
      caveats: L("Image quality", "Görüntü kalitesi"),
      general: L("General Hint", "Genel İpucu"),
      generalText: L(
        "No structure-level description could be written for this image with enough confidence, so only the general guidance below applies.",
        "Bu görüntü için yapı düzeyinde bir betimleme yeterli güvenle yazılamadı; bu yüzden yalnızca aşağıdaki genel rehber geçerlidir."),
      methodSummary: L("How Were These Descriptions Written?", "Bu Betimlemeler Nasıl Yazıldı?"),
      metadata: L("ISIC metadata", "ISIC üst verisi"),
      dermoscopy: L("Dermoscopy type", "Dermoskopi tipi"),
      size: L("Size", "Boyut"),
      age: L("Age", "Yaş"),
      sex: L("Sex", "Cinsiyet"),
      melanocytic: L("Melanocytic", "Melanositik"),
      yes: L("yes", "evet"),
      no: L("no", "hayır"),
      sexes: { female: L("female", "kadın"), male: L("male", "erkek") }
    },
    compare: {
      open: L("Compare with a Similar Case", "Benzer Bir Vakayla Karşılaştır"),
      close: L("Hide the Comparison", "Karşılaştırmayı Gizle"),
      heading: L("Side by Side", "Yan Yana"),
      note: L(
        "A similar-looking image from the other class, chosen by colour and by the draft descriptions. Compare the two yourself.",
        "Renge ve taslak betimlemelere göre seçilmiş, karşı sınıftan benzer görünümlü bir görüntü. İkisini kendin karşılaştır."),
      thisImage: L("This image", "Bu görüntü"),
      otherImage: L("Similar case", "Benzer vaka"),
      none: L("No similar case from the other class is available for this image.", "Bu görüntü için karşı sınıftan benzer bir vaka yok.")
    },
    zoom: {
      open: L("Enlarge and Zoom", "Büyüt ve Yakınlaştır"),
      title: L("Zoom", "Yakınlaştırma"),
      zoomIn: L("Zoom in", "Yakınlaştır"),
      zoomOut: L("Zoom out", "Uzaklaştır"),
      reset: L("Reset view", "Görünümü sıfırla"),
      close: L("Close", "Kapat"),
      hint: L(
        "Pinch or scroll to zoom, drag to move, double-tap to switch between fit and close-up. The picture itself is never altered.",
        "Yakınlaştırmak için kıstır veya kaydır, taşımak için sürükle, sığdırma ile yakın görünüm arasında geçmek için çift dokun. Görüntünün kendisi hiçbir zaman değiştirilmez."),
      original: L("Load the full-resolution original from ISIC", "Tam çözünürlüklü özgün görüntüyü ISIC'ten yükle"),
      originalNote: L("This contacts the ISIC image server and loads about", "Bu, ISIC görüntü sunucusuna bağlanır ve yaklaşık şu kadar veri yükler:"),
      originalLoading: L("Loading the original…", "Özgün görüntü yükleniyor…"),
      originalFailed: L("The original could not be loaded. The copy on this page is still shown.", "Özgün görüntü yüklenemedi. Bu sayfadaki kopya gösterilmeye devam ediyor."),
      level: L("Zoom level", "Yakınlaştırma düzeyi")
    },
    boxIntervals: { unit: "minutes", values: [10, 1440, 4320, 10080, 30240] },
    boxNote: L(
      "Spaced repetition (Leitner boxes): a missed image returns in about 10 minutes. A correct answer moves the image up one box, to a longer interval of 1, 3, 7 or 21 days. Progress stays in this browser only.",
      "Aralıklı tekrar (Leitner kutuları): kaçırılan görüntü yaklaşık 10 dakika içinde geri gelir. Doğru cevap görüntüyü bir kutu yukarı taşır; aralık 1, 3, 7 veya 21 güne uzar. İlerleme yalnızca bu tarayıcıda saklanır."),
    stats: {
      calibration: L("How Well Does Your Confidence Match?", "Eminliğin Ne Kadar Örtüşüyor?"),
      calibrationIntro: L(
        "Compare how often you are right when you say you are sure with how often you are right when you are not.",
        "Emin olduğunda ne sıklıkla doğru olduğunu, emin olmadığında ne sıklıkla doğru olduğunla karşılaştır."),
      whenSure: L("When sure", "Emin olduğunda"),
      whenUnsure: L("When not sure", "Emin olmadığında"),
      overconfident: L("Wrong while sure", "Eminken yanlış"),
      unrated: L("Answers without a confidence rating", "Eminlik işaretlenmemiş cevaplar"),
      tracks: L("Your confidence tracks your accuracy: you are right more often when you feel sure.", "Eminliğin doğruluğunla örtüşüyor: emin hissettiğinde daha sık haklısın."),
      noGap: L("Feeling sure does not predict being right in your answers yet. Slow down on the cases that feel obvious.", "Emin hissetmek henüz cevaplarında haklı olmayı öngörmüyor. Bariz görünen vakalarda biraz yavaşla."),
      tooFew: L("Rate your confidence on more answers (about 8 for each level) to see this comparison.", "Bu karşılaştırmayı görmek için daha fazla cevapta eminliğini işaretle (her düzey için yaklaşık 8)."),
      costs: L("Management Choices in This Quiz", "Bu Çalışmadaki Yönetim Tercihleri"),
      delayedCount: L("In situ images selected for follow-up or routine review (potential delay)", "Takip veya rutin kontrol seçilen in situ görüntüler (olası gecikme)"),
      unnecessaryCount: L("Other-diagnosis lesions selected for biopsy (descriptive count)", "Biyopsi seçilen diğer tanılı lezyonlar (betimleyici sayı)"),
      yield: L("Biopsy yield in this quiz", "Bu testte biyopsi verimi"),
      yieldNote: L("The yield depends on the mix of images in this quiz and says nothing about clinical practice.", "Verim bu testteki görüntü karışımına bağlıdır ve klinik pratik hakkında bir şey söylemez."),
      decisions: L("Your Decisions", "Kararların"),
      byDiagnosis: L("Accuracy by Diagnosis", "Tanıya Göre Doğruluk"),
      byDifficulty: L("Accuracy by Difficulty", "Zorluğa Göre Doğruluk"),
      byRegion: L("Accuracy by Body Region", "Vücut Bölgesine Göre Doğruluk"),
      weakest: L("Weakest first. Groups with fewer than 3 answers are hidden.", "En zayıf olan başta. 3'ten az cevabı olan gruplar gizlendi."),
      inSituImages: L("In situ images", "In situ görüntüler"),
      benignImages: L("Other-diagnosis images", "Diğer tanılı görüntüler"),
      sensitivity: L("Sensitivity (in situ called in situ)", "Duyarlılık (in situ, in situ olarak bulundu)"),
      specificity: L("Specificity (benign called benign)", "Özgüllük (benign, benign olarak bulundu)")
    }
  };

  quiz.cost.unnecessary = L("A biopsy of a lesion with another source diagnosis is not automatically unnecessary. Clinical uncertainty can justify tissue examination.", "Başka kaynak tanısı olan lezyonda biyopsi otomatik olarak gereksiz değildir. Klinik belirsizlik doku incelemesini gerektirebilir.");
  quiz.cost.goodBenign = L("The source gives another diagnosis. It does not by itself validate follow-up or routine review.", "Kaynakta başka bir tanı vardır. Bu sonuç tek başına takip veya rutin kontrolü doğrulamaz.");
  quiz.stats.benignImages = L("Other-diagnosis images", "Diğer tanılı görüntüler");
  const ui = {
    moduleTitle: L("In Situ Hunter", "In Situ Avcısı"),
    moduleSubtitle: L(
      "Train your eye to catch melanoma in situ at dermoscopy.",
      "Dermoskopide melanoma in situ'yu kaçırmamak için gözünü eğit."),
    disclaimer: L("Educational use only. Not a substitute for diagnosis.", "Eğitim amaçlı. Tanı yerine geçmez."),
    draft: L("Educational draft pending physician review.", "Hekim incelemesi bekleyen eğitim taslağı."),
    draftDetail: L(
      "These clinical statements were drafted from the cited sources. No physician has reviewed them yet.",
      "Bu klinik ifadeler anılan kaynaklardan hazırlandı. Henüz hiçbir hekim tarafından incelenmedi."),
    sourcesHeading: L("Sources", "Kaynaklar"),
    looksHeading: L("What Does It Look Like?", "Nasıl Görünür?"),
    whyHeading: L("Why Does It Matter?", "Neden Önemli?"),
    headings: {
      lookFor: L("What Should You Look For?", "Nelere Bakmalı?"),
      checklistLeads: L("Where Does the Checklist Lead?", "Kontrol Listesi Nereye Götürür?"),
      yourStats: L("Your Statistics", "İstatistiklerin"),
      missedCases: L("Missed Cases to Review", "Gözden Geçirilecek Kaçırılan Vakalar"),
      cautions: L("Cautions", "Uyarılar"),
      practiceSettings: L("Practice Settings", "Çalışma Ayarları"),
      imageNotes: L("What Can Be Seen in This Image?", "Bu Görüntüde Neler Görülüyor?"),
      compare: L("Side by Side", "Yan Yana"),
      calibration: L("How Well Does Your Confidence Match?", "Eminliğin Ne Kadar Örtüşüyor?"),
      costs: L("Management Choices in This Quiz", "Bu Çalışmadaki Yönetim Tercihleri"),
      decisions: L("Your Decisions", "Kararların"),
      byDiagnosis: L("Accuracy by Diagnosis", "Tanıya Göre Doğruluk"),
      byDifficulty: L("Accuracy by Difficulty", "Zorluğa Göre Doğruluk"),
      byRegion: L("Accuracy by Body Region", "Vücut Bölgesine Göre Doğruluk"),
      decisionQuestion: L("What Would You Do with This Lesion?", "Bu Lezyon için Ne Yapardın?"),
      confidence: L("How Sure Are You?", "Ne Kadar Eminsin?"),
      zoom: L("Zoom", "Yakınlaştırma")
    },
    trunkIntro: L(
      "Eight clues for flat pigmented lesions on the trunk and extremities. Each card says what to look for, why it matters, and where the statement comes from.",
      "Gövde ve ekstremitedeki düz pigmentli lezyonlar için sekiz ipucu. Her kart neye bakılacağını, neden önemli olduğunu ve ifadenin nereden geldiğini söyler."),
    parts: [
      { id: "clues", title: L("Trunk and Extremity Clues", "Gövde ve Ekstremite İpuçları") },
      { id: "face", title: L("Facial Lentigo Maligna Clues", "Yüz – Lentigo Maligna İpuçları") },
      { id: "quiz", title: L("Melanoma in Situ and Its Mimics", "Melanom İn Situ ve Benzerleri") },
      { id: "card", title: L("Bedside Decision Card", "Muayene Karar Kartı") }
    ]
  };

  return Object.freeze({
    schemaVersion: 2,
    reviewStatus: PENDING,
    clinicalReview: null,
    ui, sources, trunkClues, faceIntro, faceClues, inverse, decisionCard, feedback, quiz
  });
});
