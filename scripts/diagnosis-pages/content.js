/* Hand-written teaching layer of the image-led diagnosis pages: which cases are shown, how a mimic differs, practice questions.
   Every text is [English, Turkish, German] followed by the keys of the sources that support it. Draft, clinician review required.
   Disease text, follow-up, image facts and picture descriptions are not written here; scripts/diagnosis-pages.js takes them from the
   existing records. Run `node scripts/diagnosis-pages.js --write` after a change. */
"use strict";

const t = (en, tr, de, ...cite) => ({ text: [en, tr, de], cite });
const pub = doi => `https://doi.org/${doi}`;

const SOURCES = {
  eado1: ["Garbe C et al. European guideline for melanoma, part 1: diagnostics, update 2024. Eur J Cancer 2025", pub("10.1016/j.ejca.2024.115152")],
  williams: ["Williams NM et al. Dermoscopic structures and patterns for melanoma, meta-analysis. JAMA Dermatol 2021", pub("10.1001/jamadermatol.2021.2845")],
  reiter: ["Reiter O et al. Dermoscopic features of basal cell carcinoma, systematic review. J Am Acad Dermatol 2021", pub("10.1016/j.jaad.2019.11.008")],
  lallas: ["Lallas A et al. Facial lentigo maligna and pigmented actinic keratosis. Br J Dermatol 2016", pub("10.1111/bjd.14355")],
  tschandl: ["Tschandl P et al. Dermatoscopy of flat pigmented facial lesions. J Eur Acad Dermatol Venereol 2015", pub("10.1111/jdv.12483")],
  sahin: ["Sahin MT et al. Dermoscopy of pigmented facial lesions. J Dermatol 2004", pub("10.1111/j.1346-8138.2004.tb00621.x")],
  scope: ["Scope A et al. The \"ugly duckling\" sign. Arch Dermatol 2008", pub("10.1001/archdermatol.2007.15")],
  rosendahl: ["Rosendahl C et al. Dermoscopy of squamous cell carcinoma and keratoacanthoma. Arch Dermatol 2012", pub("10.1001/archdermatol.2012.2974")],
  zaballos: ["Zaballos P et al. Dermoscopy of dermatofibromas, 412 cases. Arch Dermatol 2008", pub("10.1001/archdermatol.2007.8")],
  saida: ["Saida T et al. Dermoscopic patterns of acral melanoma, multicenter study. Arch Dermatol 2004", pub("10.1001/archderm.140.10.1233")],
  braaff: ["Lallas A et al. The BRAAFF checklist for acral melanoma. Br J Dermatol 2015", pub("10.1111/bjd.14045")],
  ronger: ["Ronger S et al. Dermoscopic examination of nail pigmentation. Arch Dermatol 2002", pub("10.1001/archderm.138.10.1327")],
  huerta: ["Huerta-Brogeras M et al. Validation of dermoscopy for actinic keratosis. Arch Dermatol 2012", pub("10.1001/archdermatol.2012.1060")],
  bowen: ["Zalaudek I et al. Dermoscopy of Bowen's disease. Br J Dermatol 2004", pub("10.1111/j.1365-2133.2004.05924.x")],
  pan: ["Pan Y et al. Dermatoscopy of the solitary red scaly patch or plaque. J Am Acad Dermatol 2008", pub("10.1016/j.jaad.2008.05.013")],
  braun: ["Braun RP et al. Dermoscopy of pigmented seborrheic keratosis. Arch Dermatol 2002", pub("10.1001/archderm.138.12.1556")],
  carrera: ["Carrera C et al. Melanomas that resemble seborrheic keratosis. JAMA Dermatol 2017", pub("10.1001/jamadermatol.2017.0129")],
  soyer: ["Soyer HP et al. Three-point checklist of dermoscopy. Dermatology 2004", pub("10.1159/000075042")],
  zalaudek: ["Zalaudek I et al. Dermoscopic nevus subtypes by age and body site. Arch Dermatol 2011", pub("10.1001/archdermatol.2011.149")],
  framingham: ["Scope A et al. Stability and volatility of nevi in children, Framingham school system. J Invest Dermatol 2011", pub("10.1038/jid.2011.107")],
  s2kbcc: ["S2k-Leitlinie Basalzellkarzinom der Haut, AWMF 032-021", "https://register.awmf.org/assets/guidelines/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07.pdf"]
};

const N = {
  melanoma: t("Melanoma", "Melanom", "Melanom"),
  acral: t("Acral melanoma", "Akral melanom", "Akrales Melanom"),
  acralNevus: t("Acral nevus", "Akral nevüs", "Akraler Nävus"),
  nailMelanoma: t("Nail unit melanoma", "Tırnak ünitesi melanomu", "Melanom der Nageleinheit"),
  nailNevus: t("Nail unit nevus", "Tırnak ünitesi nevüsü", "Nävus der Nageleinheit"),
  nevus: t("Melanocytic nevus", "Melanositik nevüs", "Melanozytärer Nävus"),
  bcc: t("Basal cell carcinoma", "Bazal hücreli karsinom", "Basalzellkarzinom"),
  scc: t("Squamous cell carcinoma", "Skuamöz hücreli karsinom", "Plattenepithelkarzinom"),
  bowen: t("Bowen disease", "Bowen hastalığı", "Morbus Bowen"),
  ak: t("Actinic keratosis", "Aktinik keratoz", "Aktinische Keratose"),
  sk: t("Seborrheic keratosis", "Seboreik keratoz", "Seborrhoische Keratose"),
  df: t("Dermatofibroma", "Dermatofibrom", "Dermatofibrom"),
  lm: t("Lentigo maligna", "Lentigo maligna", "Lentigo maligna"),
  psoriasis: t("Plaque psoriasis", "Plak psoriasis", "Plaque-Psoriasis")
};

// Clues that several pages share. One wording, one source.
const C = {
  arborizing: t("Arborizing vessels, seen in 59%", "Dallanan damarlar, %59'unda görülür", "Baumartig verzweigte Gefäße, bei 59 %", "reiter"),
  nests: t("Large blue-gray ovoid nests, seen in 34%", "Büyük mavi gri oval yuvalar, %34'ünde görülür", "Große blaugraue ovoide Nester, bei 34 %", "reiter"),
  noNetwork: t("A pigment network argues against basal cell carcinoma", "Pigment ağı bazal hücreli karsinoma karşı bir ipucudur", "Ein Pigmentnetz spricht gegen ein Basalzellkarzinom", "s2kbcc"),
  veil: t("Streaks, pseudopods or blue-white veil", "Işınsal çizgiler, psödopod veya mavi beyaz örtü", "Radiäre Streifen, Pseudopodien oder blauweißer Schleier", "williams"),
  whiteCircles: t("White circles", "Beyaz halkalar", "Weiße Kreise", "rosendahl"),
  bloodSpots: t("Keratin and blood spots", "Keratin ve kan noktaları", "Keratin und Blutpunkte", "rosendahl"),
  skCysts: t("Milia-like cysts or comedo-like openings", "Milia benzeri kistler veya komedon benzeri açıklıklar", "Milienartige Zysten oder komedoartige Öffnungen", "braun"),
  skEdge: t("Fissures, hairpin vessels, sharp or moth-eaten edge", "Fissürler, firkete damarlar, keskin veya güve yeniği kenar", "Fissuren, Haarnadelgefäße, scharfer oder mottenfraßartiger Rand", "braun"),
  akFollicles: t("Follicular openings with a red pseudonetwork", "Kırmızı psödoağ ile birlikte folikül açıklıkları", "Follikelöffnungen mit rotem Pseudonetz", "huerta"),
  glomerular: t("Glomerular vessels in clusters", "Kümelenmiş glomerüler damarlar", "Glomeruläre Gefäße in Gruppen", "pan"),
  hyperkeratosis: t("Hyperkeratosis", "Hiperkeratoz", "Hyperkeratose", "pan")
};
const depends = t("The weight of white circles and keratin depends on the clinical picture. If doubt remains, tissue diagnosis decides.", "Beyaz halka ve keratinin ağırlığı klinik tabloya bağlıdır. Şüphe sürerse kararı doku tanısı verir.", "Wie schwer weiße Kreise und Keratin wiegen, hängt vom klinischen Bild ab. Bleibt ein Zweifel, entscheidet die Gewebediagnose.", "rosendahl");

const PAGES = {
  "cutaneous-melanoma": { handwritten: "./melanoma.js", names: ["Cutaneous melanoma", "Kutanöz melanom", "Kutanes Melanom"], cover: "case-t20261203-01" },

  "basal-cell-carcinoma": {
    names: ["Basal cell carcinoma", "Bazal hücreli karsinom", "Basalzellkarzinom"],
    gallery: ["case-b20261203-07", "case-b20261203-08", "case-d20261224-17", "case-s20261204-05", "case-b20261202-05", "case-b20261203-06", "case-t20261203-02"],
    charts: [{ title: t("How often each finding was reported", "Hangi bulgu ne sıklıkta bildirildi", "Wie häufig jeder Befund beschrieben wurde"), hint: t("Share of basal cell carcinomas", "Bazal hücreli karsinomlardaki oranı", "Anteil der Basalzellkarzinome"),
      rows: [[59, t("Arborizing vessels", "Dallanan damarlar", "Baumartig verzweigte Gefäße")], [49, t("Shiny white structures", "Parlak beyaz yapılar", "Glänzend weiße Strukturen")], [34, t("Large blue-gray ovoid nests", "Büyük mavi gri oval yuvalar", "Große blaugraue ovoide Nester")]] }],
    chartIntro: t("Systematic review of 31 studies and 5,950 basal cell carcinomas. The studies differed considerably.", "31 çalışma ve 5.950 bazal hücreli karsinomu kapsayan sistematik derleme. Çalışmalar birbirinden belirgin farklıydı.", "Systematische Übersicht aus 31 Studien mit 5.950 Basalzellkarzinomen. Die Studien unterschieden sich deutlich.", "reiter"),
    mimics: [
      { tab: N.melanoma, left: "case-b20261203-07", right: "case-d20261224-27", leftName: N.bcc, rightName: N.melanoma,
        forLeft: [C.arborizing, C.nests, t("Leaf-like or spoke-wheel areas", "Yaprak benzeri veya tekerlek benzeri alanlar", "Ahornblattartige oder speichenradartige Areale", "reiter")],
        forRight: [C.noNetwork, C.veil],
        unsure: t("Shiny white structures occur in both and do not decide the matter alone.", "Parlak beyaz yapılar ikisinde de görülür ve tek başına ayırt ettirmez.", "Glänzend weiße Strukturen kommen bei beiden vor und entscheiden allein nicht.", "reiter", "williams") },
      { tab: N.scc, left: "case-b20261203-08", right: "case-x20261203-06", leftName: N.bcc, rightName: N.scc,
        forLeft: [C.arborizing, C.nests],
        forRight: [t("Keratin: predictive value 92% against basal cell carcinoma", "Keratin: bazal hücreli karsinoma karşı öngörü değeri %92", "Keratin: prädiktiver Wert 92 % gegenüber Basalzellkarzinom", "rosendahl"), t("White circles: 89%", "Beyaz halkalar: %89", "Weiße Kreise: 89 %", "rosendahl"), t("Blood spots", "Kan noktaları", "Blutpunkte", "rosendahl")],
        unsure: depends },
      { tab: N.bowen, left: "case-s20261204-05", right: "case-g32-01", leftName: N.bcc, rightName: N.bowen,
        forLeft: [t("Scattered fine or arborizing vessels on a milky pink ground", "Süt pembesi zeminde dağınık ince veya dallanan damarlar", "Verstreute feine oder verzweigte Gefäße auf milchig rosa Grund", "pan"), t("Brown dots or globules", "Kahverengi nokta veya globüller", "Braune Punkte oder Globuli", "pan")],
        forRight: [C.glomerular, C.hyperkeratosis],
        unsure: t("These clues come from 300 selected solitary red plaques. They guide the biopsy decision and do not replace it.", "Bu ipuçları seçilmiş 300 tek kırmızı plaktan geliyor. Biyopsi kararına yol gösterir, yerini tutmaz.", "Diese Hinweise stammen von 300 ausgewählten einzelnen roten Plaques. Sie leiten die Biopsieentscheidung und ersetzen sie nicht.", "pan") }
    ],
    quiz: [
      { image: "case-x20261203-09", stem: t("A small raised pink lesion with a dark center, head and neck.", "Baş boyun bölgesinde, ortası koyu, küçük kabarık pembe bir lezyon.", "Eine kleine erhabene rosa Läsion mit dunkler Mitte, Kopf-Hals-Bereich."), answer: 0, options: [N.bcc, N.scc, N.sk, N.melanoma],
        why: [null, t("A central crust can suggest it. No keratin mass or white circles stand out here, and winding vessels dominate.", "Ortadaki krut bunu düşündürebilir. Burada belirgin keratin kitlesi veya beyaz halka yok, kıvrımlı damarlar baskın.", "Die zentrale Kruste kann daran denken lassen. Eine Keratinmasse oder weiße Kreise fallen hier nicht auf, gewundene Gefäße überwiegen."),
          t("Milia-like cysts or comedo-like openings are not evident.", "Milia benzeri kist veya komedon benzeri açıklık seçilmiyor.", "Milienartige Zysten oder komedoartige Öffnungen sind nicht erkennbar."),
          t("The dark center deserves attention. No network or streaks are evident, and doubt would call for tissue diagnosis.", "Koyu merkez dikkat ister. Ağ veya ışınsal çizgi seçilmiyor, kararsızlık doku tanısı gerektirir.", "Die dunkle Mitte verdient Aufmerksamkeit. Netz oder Streifen sind nicht erkennbar, Zweifel verlangt eine Gewebediagnose.")] },
      { image: "case-d20261224-14", stem: t("A small raised brown lesion between gray hairs.", "Gri saçların arasında küçük, kabarık, kahverengi bir lezyon.", "Eine kleine erhabene braune Läsion zwischen grauen Haaren."), answer: 1, options: [N.bcc, N.sk, N.melanoma, N.ak],
        why: [t("Blue-gray nests or arborizing vessels are not evident.", "Mavi gri yuva veya dallanan damar seçilmiyor.", "Blaugraue Nester oder verzweigte Gefäße sind nicht erkennbar."), null,
          t("The brown areas are even and sharply edged. In a real patient, doubt still calls for tissue diagnosis.", "Kahverengi alanlar eşit ve keskin kenarlı. Gerçek hastada kararsızlık yine doku tanısı ister.", "Die braunen Areale sind gleichmäßig und scharf begrenzt. Bei echten Patienten verlangt Zweifel dennoch eine Gewebediagnose."),
          t("Several raised, sharply edged brown areas fit a seborrheic keratosis better.", "Keskin kenarlı, kabarık birkaç kahverengi alan seboreik keratoza daha uygun.", "Mehrere erhabene, scharf begrenzte braune Areale passen besser zu einer seborrhoischen Keratose.")] }
    ]
  },

  // The cases carry the library's own id "melanocytic-nevus". The Atlas already files them under this record. Shown here are only
  // cases that the source calls a melanocytic nevus with recorded histopathology, without atypia, recurrence or another qualifier.
  "common-acquired-melanocytic-nevus": {
    names: ["Melanocytic nevus", "Melanositik nevüs", "Melanozytärer Nävus"], aka: ["Common acquired nevus, mole", "Sıradan edinsel nevüs, ben", "Gewöhnlicher erworbener Nävus, Muttermal"],
    gallery: ["case-t20261203-05", "case-x20261203-10", "case-b20261203-13", "case-b20261203-12", "case-s20261204-04", "case-b20261202-13", "case-b20261202-15", "case-g27-05"],
    charts: [
      { title: t("On palms and soles: parallel furrow or lattice-like pattern", "Avuç ve tabanda: paralel oluk veya kafes benzeri patern", "An Handflächen und Fußsohlen: paralleles Furchen- oder Gittermuster"), hint: t("712 lesions, 609 of them nevi", "712 lezyon, 609'u nevüs", "712 Läsionen, davon 609 Nävi"),
        rows: [[98, t("Predictive value for nevus", "Nevüs için öngörü değeri", "Prädiktiver Wert für Nävus")], [93, t("Specificity for nevus", "Nevüs için özgüllük", "Spezifität für Nävus")]] },
      { title: t("Children followed from age 11 to 14", "11 yaşından 14 yaşına izlenen çocuklar", "Kinder, verfolgt von 11 bis 14 Jahren"), hint: t("936 nevi on the back, 366 children", "Sırtta 936 nevüs, 366 çocuk", "936 Nävi am Rücken, 366 Kinder"), dark: true,
        rows: [[75, t("Children with at least one new nevus", "En az bir yeni nevüsü çıkan çocuklar", "Kinder mit mindestens einem neuen Nävus")], [69, t("Nevi that kept the same pattern", "Paterni aynı kalan nevüsler", "Nävi mit unverändertem Muster")]] }],
    chartIntro: t("The usual pattern changes with age. Among 5,481 nevi on the trunk, globules were most common in children and adolescents. After the second decade the reticular pattern led.", "Beklenen patern yaşla değişir. Gövdedeki 5.481 nevüste globüller en çok çocuk ve ergenlerde görüldü. Yirmi yaşından sonra retiküler patern öne geçti.", "Das übliche Muster ändert sich mit dem Alter. Unter 5.481 Nävi am Rumpf waren Globuli bei Kindern und Jugendlichen am häufigsten. Nach dem zweiten Lebensjahrzehnt überwog das retikuläre Muster.", "zalaudek"),
    chartUse: t("A rim of globules became rare after the third decade and was not seen after the sixth. In an older adult it is unusual, so look twice.", "Kenarda globül halkası otuz yaşından sonra seyrekleşti, altmış yaşından sonra görülmedi. İleri yaşta alışılmadıktır, bir kez daha bak.", "Ein Randsaum aus Globuli wurde nach dem dritten Lebensjahrzehnt selten und kam nach dem sechsten nicht mehr vor. Im höheren Alter ist er ungewöhnlich, also genau hinsehen.", "zalaudek"),
    mimics: [
      { tab: N.melanoma, left: "case-x20261203-10", right: "case-d20261224-15", leftName: N.nevus, rightName: N.melanoma,
        forLeft: [t("None of the three checklist findings is present", "Üç maddelik listedeki bulguların hiçbiri yoktur", "Keiner der drei Checklistenbefunde liegt vor", "soyer"), t("Resembles the patient's other moles", "Hastanın diğer benlerine benzer", "Ähnelt den übrigen Muttermalen", "scope")],
        forRight: [t("Asymmetry, atypical network or blue-white structures", "Asimetri, atipik ağ veya mavi beyaz yapılar", "Asymmetrie, atypisches Netz oder blauweiße Strukturen", "soyer"), t("Pseudopods, peppering or shiny white structures", "Psödopod, gri noktalar veya parlak beyaz yapılar", "Pseudopodien, graue Punkte oder glänzend weiße Strukturen", "williams"), t("Looks different from the patient's other moles", "Hastanın diğer benlerinden farklı görünür", "Unterscheidet sich von den übrigen Muttermalen", "scope")],
        unsure: t("A new or changing pigmented lesion in an adult needs a closer look. If dermoscopy leaves doubt, tissue diagnosis is needed.", "Erişkinde yeni veya değişen pigmentli lezyon daha yakından incelenmelidir. Dermoskopi şüpheyi gidermiyorsa doku tanısı gerekir.", "Eine neue oder veränderte pigmentierte Läsion bei Erwachsenen verlangt eine genauere Beurteilung. Lässt die Dermatoskopie Zweifel, ist eine Gewebediagnose nötig.", "record", "eado1") },
      { tab: N.sk, left: "case-t20261203-05", right: "case-b20261203-21", leftName: N.nevus, rightName: N.sk,
        forLeft: [t("Regular network or uniform globules", "Düzenli ağ veya eşit globüller", "Regelmäßiges Netz oder gleichförmige Globuli", "record")],
        forRight: [C.skCysts, C.skEdge],
        unsure: t("Asymmetric structure, an atypical network or progressive change calls for excision to exclude melanoma.", "Asimetrik yapı, atipik ağ veya ilerleyen değişim, melanomu dışlamak için eksizyon gerektirir.", "Asymmetrische Struktur, ein atypisches Netz oder fortschreitende Veränderung verlangt eine Exzision zum Ausschluss eines Melanoms.", "record") },
      { tab: N.df, left: "case-b20261203-12", right: "case-x20261203-02", leftName: N.nevus, rightName: N.df,
        forLeft: [t("Regular network without a white center", "Ortasında beyaz alan olmayan düzenli ağ", "Regelmäßiges Netz ohne weißes Zentrum", "record", "zaballos")],
        forRight: [t("White center with a fine network around it, seen in 35%", "Ortada beyaz alan, çevresinde ince ağ, %35'inde görülür", "Weißes Zentrum mit feinem Netz darum, bei 35 %", "zaballos")],
        unsure: t("A network alone does not decide, because 72% of dermatofibromas also show one.", "Tek başına ağ ayırt ettirmez, çünkü dermatofibromların %72'sinde de vardır.", "Ein Netz allein entscheidet nicht, denn auch 72 % der Dermatofibrome zeigen eines.", "zaballos") },
      { tab: t("On the sole: melanoma", "Tabanda: melanom", "An der Fußsohle: Melanom"), left: "case-b20261202-13", right: "case-g25-04", leftName: N.acralNevus, rightName: N.acral,
        forLeft: [t("Pigment in the furrows or a lattice-like pattern", "Oluklarda pigment veya kafes benzeri patern", "Pigment in den Furchen oder Gittermuster", "saida"), t("Fibrillar pattern", "Fibriler patern", "Fibrilläres Muster", "braaff")],
        forRight: [t("Pigment on the ridges, specificity 99%", "Sırtlarda pigment, özgüllük %99", "Pigment auf den Leisten, Spezifität 99 %", "saida"), t("Irregular blotches", "Düzensiz lekeler", "Unregelmäßige Flecken", "braaff")],
        unsure: t("If you cannot tell whether the pigment lies on the ridge or in the furrow, tissue diagnosis is needed.", "Pigmentin sırtta mı olukta mı olduğunu ayırt edemiyorsan doku tanısı gerekir.", "Ist unklar, ob das Pigment auf der Leiste oder in der Furche liegt, ist eine Gewebediagnose nötig.", "saida", "eado1") },
      { tab: t("In the nail: melanoma", "Tırnakta: melanom", "Im Nagel: Melanom"), left: "case-g27-05", right: "case-g26-07", leftName: N.nailNevus, rightName: N.nailMelanoma,
        forLeft: [t("Brown background with regular lines", "Kahverengi zeminde düzenli çizgiler", "Brauner Hintergrund mit regelmäßigen Linien", "ronger")],
        forRight: [t("Brown background with irregular longitudinal lines", "Kahverengi zeminde düzensiz boyuna çizgiler", "Brauner Hintergrund mit unregelmäßigen Längslinien", "ronger"), t("Micro-Hutchinson sign, rare but seen only in melanoma in this series", "Mikro Hutchinson belirtisi: nadir, bu seride yalnızca melanomda görüldü", "Mikro-Hutchinson-Zeichen, selten, in dieser Serie nur beim Melanom", "ronger")],
        unsure: t("In doubtful bands histopathology remains the reference.", "Şüpheli bantta ölçüt histopatolojidir.", "Bei zweifelhaften Streifen bleibt die Histopathologie der Maßstab.", "ronger") }
    ],
    quiz: [
      { image: "case-b20261203-14", stem: t("A small oval brown spot on the leg.", "Bacakta küçük, oval, kahverengi bir leke.", "Ein kleiner ovaler brauner Fleck am Bein."), answer: 0, options: [N.nevus, N.melanoma, N.df, N.sk],
        why: [null, t("The color is fairly uniform and the shape regular. Compare with the patient's other moles before you decide.", "Renk oldukça eşit, şekil düzenli. Karar vermeden önce hastanın diğer benleriyle karşılaştır.", "Die Farbe ist recht einheitlich, die Form regelmäßig. Vor der Entscheidung mit den übrigen Muttermalen vergleichen.", "scope"),
          t("A white center is not evident. The brown center is fairly uniform.", "Ortada beyaz alan seçilmiyor. Kahverengi merkez oldukça eşit.", "Ein weißes Zentrum ist nicht erkennbar. Die braune Mitte ist recht einheitlich."),
          t("Milia-like cysts or comedo-like openings are not evident.", "Milia benzeri kist veya komedon benzeri açıklık seçilmiyor.", "Milienartige Zysten oder komedoartige Öffnungen sind nicht erkennbar.")] },
      { image: "case-s20261204-01", stem: t("A small brown-gray spot on the back.", "Sırtta küçük, kahverengi gri bir leke.", "Ein kleiner braungrauer Fleck am Rücken."), answer: 1, options: [N.nevus, N.melanoma, N.df, N.sk],
        why: [t("The small size could reassure you. The gray tone and the asymmetric darker focus do not fit a quiet nevus, so tissue diagnosis is needed.", "Küçük olması seni rahatlatabilir. Gri ton ve asimetrik koyu odak sakin bir nevüse uymuyor, bu yüzden doku tanısı gerekir.", "Die geringe Größe kann beruhigen. Der graue Ton und der asymmetrische dunklere Fokus passen nicht zu einem unauffälligen Nävus, daher ist eine Gewebediagnose nötig."), null,
          t("A central white patch with a peripheral network is not evident.", "Ortada beyaz alan ve çevresinde ağ seçilmiyor.", "Ein zentrales weißes Areal mit peripherem Netz ist nicht erkennbar."),
          t("Milia-like cysts or comedo-like openings are not evident.", "Milia benzeri kist veya komedon benzeri açıklık seçilmiyor.", "Milienartige Zysten oder komedoartige Öffnungen sind nicht erkennbar.")] }
    ]
  },

  "acral-melanoma": {
    names: ["Acral melanoma", "Akral melanom", "Akrales Melanom"],
    gallery: ["case-g25-04", "case-g27-03", "case-b20261202-12", "case-g27-04", "case-g26-07", "case-b20261202-14", "case-b20261202-11"],
    charts: [
      { title: t("Raise suspicion on palms and soles", "Avuç ve tabanda şüpheyi artıranlar", "Erhöhen den Verdacht an Handflächen und Fußsohlen"), hint: t("Specificity for melanoma", "Melanom için özgüllük", "Spezifität für Melanom"), rows: [[99, t("Parallel ridge pattern", "Paralel sırt paterni", "Paralleles Leistenmuster")], [97, t("Irregular diffuse pigmentation", "Düzensiz yaygın pigmentasyon", "Unregelmäßige diffuse Pigmentierung")]] },
      { title: t("Point to a nevus", "Nevüsü düşündürenler", "Sprechen für einen Nävus"), hint: t("Specificity for nevus", "Nevüs için özgüllük", "Spezifität für Nävus"), dark: true, rows: [[93, t("Parallel furrow or lattice-like pattern", "Paralel oluk veya kafes benzeri patern", "Paralleles Furchen- oder Gittermuster")]] }],
    chartIntro: t("712 melanocytic lesions of the palms and soles from three Japanese hospitals, 103 of them melanomas.", "Üç Japon hastanesinden, avuç ve tabandaki 712 melanositik lezyon. Bunların 103'ü melanom.", "712 melanozytäre Läsionen der Handflächen und Fußsohlen aus drei japanischen Kliniken, davon 103 Melanome.", "saida"),
    chartUse: t("A missing ridge pattern does not exclude melanoma. About one third of acral melanomas do not show it.", "Sırt paterninin olmaması melanomu dışlamaz. Akral melanomların yaklaşık üçte birinde görülmez.", "Ein fehlendes Leistenmuster schließt ein Melanom nicht aus. Etwa ein Drittel der akralen Melanome zeigt es nicht.", "braaff"),
    mimics: [
      { tab: N.acralNevus, left: "case-g25-04", right: "case-b20261202-13", leftName: N.acral, rightName: N.acralNevus,
        forLeft: [t("Pigment on the ridges, specificity 99%", "Sırtlarda pigment, özgüllük %99", "Pigment auf den Leisten, Spezifität 99 %", "saida"), t("Irregular blotches", "Düzensiz lekeler", "Unregelmäßige Flecken", "braaff"), t("Asymmetry of structures and colors", "Yapı ve renklerde asimetri", "Asymmetrie von Strukturen und Farben", "braaff")],
        forRight: [t("Pigment in the furrows or a lattice-like pattern", "Oluklarda pigment veya kafes benzeri patern", "Pigment in den Furchen oder Gittermuster", "saida"), t("Fibrillar pattern", "Fibriler patern", "Fibrilläres Muster", "braaff")],
        unsure: t("Both images show parallel lines. What matters is whether the pigment lies on the ridge or in the furrow. If you cannot tell, tissue diagnosis is needed.", "İki görüntüde de paralel çizgiler var. Önemli olan, pigmentin sırtta mı olukta mı olduğudur. Ayırt edemiyorsan doku tanısı gerekir.", "Beide Bilder zeigen parallele Linien. Entscheidend ist, ob das Pigment auf der Leiste oder in der Furche liegt. Ist das unklar, ist eine Gewebediagnose nötig.", "saida", "eado1") },
      { tab: t("In the nail: nevus", "Tırnakta: nevüs", "Im Nagel: Nävus"), left: "case-g26-07", right: "case-g27-05", leftName: N.nailMelanoma, rightName: N.nailNevus,
        forLeft: [t("Brown background with irregular longitudinal lines", "Kahverengi zeminde düzensiz boyuna çizgiler", "Brauner Hintergrund mit unregelmäßigen Längslinien", "ronger"), t("Micro-Hutchinson sign, rare but seen only in melanoma in this series", "Mikro Hutchinson belirtisi: nadir, bu seride yalnızca melanomda görüldü", "Mikro-Hutchinson-Zeichen, selten, in dieser Serie nur beim Melanom", "ronger")],
        forRight: [t("Brown background with regular lines", "Kahverengi zeminde düzenli çizgiler", "Brauner Hintergrund mit regelmäßigen Linien", "ronger")],
        unsure: t("Blood spots do not exclude melanoma. In doubtful bands histopathology remains the reference.", "Kan noktaları melanomu dışlamaz. Şüpheli bantta ölçüt histopatolojidir.", "Blutpunkte schließen ein Melanom nicht aus. Bei zweifelhaften Streifen bleibt die Histopathologie der Maßstab.", "ronger") }
    ],
    quiz: [
      { image: "case-g26-03", stem: t("A small dark spot on the sole.", "Ayak tabanında küçük koyu bir leke.", "Ein kleiner dunkler Fleck an der Fußsohle."), answer: 0, options: [N.acral, N.acralNevus, N.df],
        why: [null, t("Lines on the sole can look like a nevus. Here strokes and dots are spread unevenly, without an orderly furrow or lattice pattern.", "Tabandaki çizgiler nevüsü düşündürebilir. Burada çizgi ve noktalar düzensiz dağılmış, düzenli oluk veya kafes paterni yok.", "Linien an der Fußsohle können wie ein Nävus aussehen. Hier sind Striche und Punkte ungleichmäßig verteilt, ohne geordnetes Furchen- oder Gittermuster."),
          t("A central white patch with a peripheral network is not evident.", "Ortada beyaz alan ve çevresinde ağ seçilmiyor.", "Ein zentrales weißes Areal mit peripherem Netz ist nicht erkennbar.")] },
      { image: "case-g27-02", stem: t("A brown spot on the left sole.", "Sol ayak tabanında kahverengi bir leke.", "Ein brauner Fleck an der linken Fußsohle."), answer: 1, options: [N.acral, N.acralNevus, N.sk],
        why: [t("Asking the question is right, because many dark dots are visible. The thin lines run in parallel with pale bands between them. In a real patient, doubt calls for tissue diagnosis.", "Bunu düşünmen yerinde, çünkü çok sayıda koyu nokta var. İnce çizgiler ise paralel ilerliyor, aralarında soluk bantlar var. Gerçek hastada kararsızlık doku tanısı ister.", "Der Gedanke ist richtig, denn viele dunkle Punkte sind sichtbar. Die dünnen Linien verlaufen jedoch parallel mit blassen Bändern dazwischen. Bei echten Patienten verlangt Zweifel eine Gewebediagnose."), null,
          t("Milia-like cysts or comedo-like openings are not evident.", "Milia benzeri kist veya komedon benzeri açıklık seçilmiyor.", "Milienartige Zysten oder komedoartige Öffnungen sind nicht erkennbar.")] }
    ]
  },

  "seborrheic-keratosis": {
    names: ["Seborrheic keratosis", "Seboreik keratoz", "Seborrhoische Keratose"], aka: ["Seborrhoeic keratosis", "", ""],
    gallery: ["case-t20261203-04", "case-b20261203-21", "case-d20261224-14", "case-x20261203-03", "case-s20261204-02"],
    charts: [{ title: t("How often each finding was seen", "Hangi bulgu ne sıklıkta görüldü", "Wie häufig jeder Befund vorkam"), hint: t("Share of 203 pigmented seborrheic keratoses", "203 pigmente seboreik keratozdaki oranı", "Anteil von 203 pigmentierten seborrhoischen Keratosen"),
      rows: [[71, t("Comedo-like openings", "Komedon benzeri açıklıklar", "Komedoartige Öffnungen")], [67, t("Milia-like cysts", "Milia benzeri kistler", "Milienartige Zysten")], [46, t("Network or network-like structures", "Ağ veya ağ benzeri yapılar", "Netz oder netzartige Strukturen")]] }],
    chartIntro: t("Prospective series from two centers.", "İki merkezden ileriye dönük seri.", "Prospektive Serie aus zwei Zentren.", "braun"),
    chartUse: t("The classic findings do not exclude melanoma. Among 134 melanomas that resembled a keratosis, 31% had comedo-like openings and 22% milia-like cysts.", "Klasik bulgular melanomu dışlamaz. Keratoza benzeyen 134 melanomun %31'inde komedon benzeri açıklık, %22'sinde milia benzeri kist vardı.", "Die klassischen Befunde schließen ein Melanom nicht aus. Von 134 keratoseähnlichen Melanomen hatten 31 % komedoartige Öffnungen und 22 % milienartige Zysten.", "carrera"),
    mimics: [
      { tab: N.melanoma, left: "case-b20261203-21", right: "case-x20261203-04", leftName: N.sk, rightName: N.melanoma,
        forLeft: [C.skCysts, C.skEdge],
        forRight: [t("Blue-black sign", "Mavi siyah belirti", "Blauschwarzes Zeichen", "carrera"), t("Blue-white veil, pseudopods or streaks", "Mavi beyaz örtü, psödopod veya ışınsal çizgiler", "Blauweißer Schleier, Pseudopodien oder radiäre Streifen", "carrera"), t("Pigment network", "Pigment ağı", "Pigmentnetz", "carrera")],
        unsure: t("One discordant finding outweighs several cysts. If in doubt, plan tissue diagnosis before any destructive treatment.", "Uyumsuz tek bir bulgu birçok kistten ağır basar. Şüphede, yok edici işlemden önce doku tanısı planla.", "Ein einziger unpassender Befund wiegt schwerer als mehrere Zysten. Im Zweifel vor jeder destruktiven Behandlung eine Gewebediagnose planen.", "carrera", "record") },
      { tab: N.bcc, left: "case-t20261203-04", right: "case-b20261203-07", leftName: N.sk, rightName: N.bcc,
        forLeft: [C.skCysts, C.skEdge], forRight: [C.arborizing, C.nests],
        unsure: t("Irritation can change the surface of a keratosis and hide its typical features. Judge the whole lesion, edge included.", "İrritasyon keratozun yüzeyini değiştirip tipik bulguları örtebilir. Kenar dahil bütün lezyonu değerlendir.", "Irritation kann die Oberfläche einer Keratose verändern und typische Merkmale verdecken. Die ganze Läsion samt Rand beurteilen.", "record") },
      { tab: N.scc, left: "case-s20261204-02", right: "case-b20261203-15", leftName: N.sk, rightName: N.scc,
        forLeft: [C.skCysts, C.skEdge], forRight: [C.whiteCircles, C.bloodSpots], unsure: depends }
    ],
    quiz: [
      { image: "case-b20261203-20", stem: t("A well-delimited, rough, brown bump on the leg.", "Bacakta iyi sınırlı, pürtüklü, kahverengi bir kabarıklık.", "Eine gut begrenzte, raue, braune Erhebung am Bein."), answer: 0, options: [N.sk, N.scc, N.melanoma, N.bcc],
        why: [null, t("The crust makes this a fair thought. Brown surface recesses favor a keratosis, but a crusted growing lesion in a real patient needs histology.", "Krut nedeniyle yerinde bir düşünce. Kahverengi yüzey çukurları keratozu destekler, ama gerçek hastada krutlu ve büyüyen lezyon histoloji ister.", "Wegen der Kruste ein berechtigter Gedanke. Braune Oberflächenvertiefungen sprechen für eine Keratose, doch eine verkrustete wachsende Läsion braucht bei echten Patienten Histologie."),
          t("Blue-black color, streaks or a network are not evident. The crust hides part of the surface, so doubt would call for tissue diagnosis.", "Mavi siyah renk, ışınsal çizgi veya ağ seçilmiyor. Krut yüzeyin bir kısmını örtüyor, kararsızlık doku tanısı gerektirir.", "Blauschwarze Farbe, Streifen oder ein Netz sind nicht erkennbar. Die Kruste verdeckt einen Teil der Oberfläche, Zweifel verlangt eine Gewebediagnose."),
          t("Blue-gray nests or arborizing vessels are not evident.", "Mavi gri yuva veya dallanan damar seçilmiyor.", "Blaugraue Nester oder verzweigte Gefäße sind nicht erkennbar.")] },
      { image: "case-d20261224-27", stem: t("A brown patch on the leg with one much darker part.", "Bacakta, bir bölümü çok daha koyu olan kahverengi bir yama.", "Ein brauner Fleck am Bein mit einem deutlich dunkleren Anteil."), answer: 2, options: [N.sk, N.df, N.melanoma, N.nevus],
        why: [t("The light brown part could mislead. The notched blue-black area off center is the discordant finding.", "Açık kahverengi bölüm yanıltabilir. Merkez dışındaki çentikli mavi siyah alan uyumsuz bulgudur.", "Der hellbraune Anteil kann täuschen. Das gekerbte blauschwarze Areal außerhalb der Mitte ist der unpassende Befund."),
          t("A central white patch with a peripheral network is not evident.", "Ortada beyaz alan ve çevresinde ağ seçilmiyor.", "Ein zentrales weißes Areal mit peripherem Netz ist nicht erkennbar."), null,
          t("Colors and structure are clearly asymmetric.", "Renkler ve yapı belirgin asimetrik.", "Farben und Struktur sind deutlich asymmetrisch.")] }
    ]
  },

  "cutaneous-squamous-cell-carcinoma": {
    names: ["Cutaneous squamous cell carcinoma", "Kutanöz skuamöz hücreli karsinom", "Kutanes Plattenepithelkarzinom"],
    gallery: ["case-x20261203-06", "case-b20261203-15", "case-s20261204-06", "case-b20261203-16", "case-t20261203-03", "case-x20261203-07"],
    charts: [
      { title: t("Against basal cell carcinoma", "Bazal hücreli karsinoma karşı", "Gegenüber Basalzellkarzinom"), hint: t("Positive predictive value", "Pozitif öngörü değeri", "Positiver prädiktiver Wert"), rows: [[92, t("Keratin", "Keratin", "Keratin")], [89, t("White circles", "Beyaz halkalar", "Weiße Kreise")]] },
      { title: t("Against actinic keratosis and Bowen disease", "Aktinik keratoz ve Bowen hastalığına karşı", "Gegenüber aktinischer Keratose und Morbus Bowen"), hint: t("Positive predictive value", "Pozitif öngörü değeri", "Positiver prädiktiver Wert"), dark: true, rows: [[92, t("White circles", "Beyaz halkalar", "Weiße Kreise")], [50, t("Keratin", "Keratin", "Keratin")]] }],
    chartIntro: t("206 raised nonpigmented lesions from one Australian practice. The values apply to squamous cell carcinoma and keratoacanthoma together.", "Avustralya'da tek merkezden 206 kabarık, pigmentsiz lezyon. Değerler skuamöz hücreli karsinom ile keratoakantomu birlikte kapsar.", "206 erhabene, nicht pigmentierte Läsionen aus einer australischen Praxis. Die Werte gelten für Plattenepithelkarzinom und Keratoakanthom zusammen.", "rosendahl"),
    chartUse: t("Keratin alone does not separate invasive carcinoma from its precursors. White circles were the strongest clue.", "Keratin tek başına invaziv karsinomu öncüllerinden ayırmaz. En güçlü ipucu beyaz halkalardı.", "Keratin allein trennt das invasive Karzinom nicht von seinen Vorstufen. Weiße Kreise waren der stärkste Hinweis.", "rosendahl"),
    mimics: [
      { tab: N.ak, left: "case-b20261203-16", right: "case-b20261203-18", leftName: N.scc, rightName: N.ak,
        forLeft: [C.whiteCircles, C.bloodSpots], forRight: [C.akFollicles],
        unsure: t("Keratin occurs in both. A persistent, recurrent or changing lesion needs histology.", "Keratin ikisinde de olur. Kalıcı, nükseden veya değişen lezyon histoloji ister.", "Keratin kommt bei beiden vor. Eine persistierende, rezidivierende oder sich verändernde Läsion braucht Histologie.", "rosendahl", "record") },
      { tab: N.bcc, left: "case-x20261203-06", right: "case-b20261203-08", leftName: N.scc, rightName: N.bcc,
        forLeft: [C.whiteCircles, C.bloodSpots], forRight: [C.arborizing, C.nests], unsure: depends },
      { tab: N.sk, left: "case-b20261203-15", right: "case-b20261203-20", leftName: N.scc, rightName: N.sk,
        forLeft: [C.whiteCircles, C.bloodSpots], forRight: [C.skCysts, C.skEdge], unsure: depends }
    ],
    quiz: [
      { image: "case-b20261203-17", stem: t("A narrow yellow projection on a small pink base, trunk.", "Gövdede, küçük pembe bir taban üzerinde dar sarı bir çıkıntı.", "Ein schmaler gelber Fortsatz auf kleiner rosa Basis, Rumpf."), answer: 0, options: [N.scc, N.ak, N.bcc, N.sk],
        why: [null, t("A keratin horn can also sit on a precursor lesion. The image does not decide this, histology of the base does.", "Keratin boynuzu öncül lezyonun üzerinde de olabilir. Bunu görüntü değil, tabanın histolojisi belirler.", "Ein Keratinhorn kann auch auf einer Vorstufe sitzen. Das klärt nicht das Bild, sondern die Histologie der Basis."),
          t("Marked keratin argues against it. Arborizing vessels are not evident.", "Belirgin keratin buna karşı bir ipucudur. Dallanan damar seçilmiyor.", "Deutliches Keratin spricht dagegen. Verzweigte Gefäße sind nicht erkennbar."),
          t("Milia-like cysts or comedo-like openings are not evident.", "Milia benzeri kist veya komedon benzeri açıklık seçilmiyor.", "Milienartige Zysten oder komedoartige Öffnungen sind nicht erkennbar.")] },
      { image: "case-b20261203-19", stem: t("A flat pink area with thin white flakes, head and neck.", "Baş boyun bölgesinde ince beyaz pullu, düz pembe bir alan.", "Ein flaches rosa Areal mit dünnen weißen Schuppen, Kopf-Hals-Bereich."), answer: 1, options: [N.scc, N.ak, N.bcc, N.bowen],
        why: [t("The flat shape and fine scale fit a precursor better. If the lesion thickens, hurts or persists, histology is needed.", "Düz yapı ve ince pul öncül lezyona daha uygun. Lezyon kalınlaşır, ağrır veya geçmezse histoloji gerekir.", "Die flache Form und die feine Schuppung passen eher zu einer Vorstufe. Wird die Läsion dicker, schmerzhaft oder bleibt sie bestehen, ist Histologie nötig."), null,
          t("Arborizing vessels or blue-gray nests are not evident.", "Dallanan damar veya mavi gri yuva seçilmiyor.", "Verzweigte Gefäße oder blaugraue Nester sind nicht erkennbar."),
          t("Scale occurs in both. Clustered glomerular vessels are not evident here.", "Pul ikisinde de olur. Burada kümelenmiş glomerüler damar seçilmiyor.", "Schuppen kommen bei beiden vor. Gruppierte glomeruläre Gefäße sind hier nicht erkennbar.")] }
    ]
  },

  dermatofibroma: {
    names: ["Dermatofibroma", "Dermatofibrom", "Dermatofibrom"], aka: ["Benign fibrous histiocytoma", "Benign fibröz histiyositom", "Benignes fibröses Histiozytom"],
    gallery: ["case-b20261130-01", "case-x20261203-02", "case-d20261224-08", "case-d20261224-28", "case-b20261202-10"],
    charts: [{ title: t("How often each finding was seen", "Hangi bulgu ne sıklıkta görüldü", "Wie häufig jeder Befund vorkam"), hint: t("Share of 412 dermatofibromas", "412 dermatofibromdaki oranı", "Anteil von 412 Dermatofibromen"),
      rows: [[72, t("Pigment network", "Pigment ağı", "Pigmentnetz")], [57, t("White scar-like patch", "Skar benzeri beyaz alan", "Weißes narbenartiges Areal")], [50, t("Vascular structures", "Damar yapıları", "Gefäßstrukturen")], [18, t("White network", "Beyaz ağ", "Weißes Netz")]] }],
    chartIntro: t("Prospective series from two Spanish hospitals.", "İki İspanyol hastanesinden ileriye dönük seri.", "Prospektive Serie aus zwei spanischen Kliniken.", "zaballos"),
    chartUse: t("The classic picture, a white center with a surrounding network, was present in 35%. The other 65% showed different patterns, some of them like melanoma.", "Klasik görünüm, yani ortada beyaz alan ve çevresinde ağ, %35'inde vardı. Kalan %65'i farklı paternler gösterdi, bazıları melanoma benziyordu.", "Das klassische Bild, weißes Zentrum mit umgebendem Netz, fand sich bei 35 %. Die übrigen 65 % zeigten andere Muster, manche ähnelten einem Melanom.", "zaballos"),
    mimics: [
      { tab: N.melanoma, left: "case-x20261203-02", right: "case-x20261203-04", leftName: N.df, rightName: N.melanoma,
        forLeft: [t("White center with a fine network around it", "Ortada beyaz alan, çevresinde ince ağ", "Weißes Zentrum mit feinem Netz darum", "zaballos"), t("Firm on palpation, may dimple when squeezed from the sides", "Ele sert gelir, yandan sıkınca çökebilir", "Derb tastbar, kann sich bei seitlichem Druck eindellen", "record")],
        forRight: [t("Atypical network, present in only 3% of dermatofibromas", "Atipik ağ, dermatofibromların yalnızca %3'ünde var", "Atypisches Netz, nur bei 3 % der Dermatofibrome", "zaballos"), C.veil],
        unsure: t("Asymmetry, atypical structures or progressive growth call the benign diagnosis into question. Then tissue diagnosis is needed.", "Asimetri, atipik yapı veya ilerleyen büyüme iyi huylu ön tanıyı sorgulatır. O zaman doku tanısı gerekir.", "Asymmetrie, atypische Strukturen oder fortschreitendes Wachstum stellen die gutartige Diagnose infrage. Dann ist eine Gewebediagnose nötig.", "record") },
      { tab: N.bcc, left: "case-d20261224-08", right: "case-b20261203-08", leftName: N.df, rightName: N.bcc,
        forLeft: [t("Pigment network, seen in 72%", "Pigment ağı, %72'sinde görülür", "Pigmentnetz, bei 72 %", "zaballos"), t("White scar-like patch, seen in 57%", "Skar benzeri beyaz alan, %57'sinde görülür", "Weißes narbenartiges Areal, bei 57 %", "zaballos")],
        forRight: [C.arborizing, C.nests],
        unsure: t("White shiny areas and vessels occur in both. Palpation helps, and a growing lesion needs histology.", "Parlak beyaz alan ve damar ikisinde de olur. Palpasyon yardımcıdır, büyüyen lezyon histoloji ister.", "Glänzend weiße Areale und Gefäße kommen bei beiden vor. Tasten hilft, und eine wachsende Läsion braucht Histologie.", "zaballos", "reiter", "record") }
    ],
    quiz: [
      { image: "case-b20261203-22", stem: t("A small round pink-brown papule on the leg.", "Bacakta küçük, yuvarlak, pembe kahverengi bir papül.", "Eine kleine runde rosabraune Papel am Bein."), answer: 0, options: [N.df, N.nevus, N.melanoma, N.bcc],
        why: [null, t("The pale round center within an even brown halo points to a dermatofibroma.", "Eşit kahverengi hale içindeki soluk yuvarlak merkez dermatofibromu düşündürür.", "Das blasse runde Zentrum in einem gleichmäßigen braunen Hof spricht für ein Dermatofibrom."),
          t("Color and structure are fairly even here. Growth or an atypical network would change that judgment.", "Burada renk ve yapı oldukça eşit. Büyüme veya atipik ağ bu yargıyı değiştirir.", "Farbe und Struktur sind hier recht gleichmäßig. Wachstum oder ein atypisches Netz würden dieses Urteil ändern."),
          t("Arborizing vessels or blue-gray nests are not evident.", "Dallanan damar veya mavi gri yuva seçilmiyor.", "Verzweigte Gefäße oder blaugraue Nester sind nicht erkennbar.")] },
      { image: "case-b20261203-14", stem: t("A small oval brown spot on the leg.", "Bacakta küçük, oval, kahverengi bir leke.", "Ein kleiner ovaler brauner Fleck am Bein."), answer: 1, options: [N.df, N.nevus, N.melanoma, N.sk],
        why: [t("A white center is not evident. The brown center is fairly uniform.", "Ortada beyaz alan seçilmiyor. Kahverengi merkez oldukça eşit.", "Ein weißes Zentrum ist nicht erkennbar. Die braune Mitte ist recht einheitlich."), null,
          t("The color is fairly uniform and the shape regular. Compare with the patient's other moles before you decide.", "Renk oldukça eşit, şekil düzenli. Karar vermeden önce hastanın diğer benleriyle karşılaştır.", "Die Farbe ist recht einheitlich, die Form regelmäßig. Vor der Entscheidung mit den übrigen Muttermalen vergleichen.", "scope"),
          t("Milia-like cysts or comedo-like openings are not evident.", "Milia benzeri kist veya komedon benzeri açıklık seçilmiyor.", "Milienartige Zysten oder komedoartige Öffnungen sind nicht erkennbar.")] }
    ]
  },

  "actinic-keratosis": {
    names: ["Actinic keratosis", "Aktinik keratoz", "Aktinische Keratose"],
    gallery: ["case-b20261203-18", "case-x20261203-01"],
    charts: [{ title: t("Follicular openings plus red pseudonetwork", "Folikül açıklıkları ve kırmızı psödoağ birlikte", "Follikelöffnungen plus rotes Pseudonetz"), hint: t("Performance of this pair of findings", "Bu iki bulgunun birlikte başarısı", "Leistung dieser Befundkombination"), rows: [[96, t("Sensitivity", "Duyarlılık", "Sensitivität")], [95, t("Specificity", "Özgüllük", "Spezifität")]] }],
    chartIntro: t("178 lesions from one Spanish hospital, all clinically suspected to be actinic keratosis and checked by histopathology.", "Tek bir İspanyol hastanesinden 178 lezyon. Hepsinde klinik ön tanı aktinik keratozdu ve histopatolojiyle doğrulandı.", "178 Läsionen aus einer spanischen Klinik, alle klinisch als aktinische Keratose eingeschätzt und histopathologisch geprüft.", "huerta"),
    chartUse: t("The patients were already suspected of having actinic keratosis. In unselected lesions the values may be lower.", "Hastalarda zaten aktinik keratoz düşünülüyordu. Seçilmemiş lezyonlarda değerler daha düşük olabilir.", "Bei den Patienten bestand bereits der Verdacht auf aktinische Keratose. Bei nicht ausgewählten Läsionen können die Werte niedriger sein.", "huerta"),
    mimics: [
      { tab: N.scc, left: "case-b20261203-18", right: "case-b20261203-16", leftName: N.ak, rightName: N.scc,
        forLeft: [C.akFollicles], forRight: [C.whiteCircles, C.bloodSpots],
        unsure: t("Keratin occurs in both. A persistent, recurrent or changing lesion needs histology.", "Keratin ikisinde de olur. Kalıcı, nükseden veya değişen lezyon histoloji ister.", "Keratin kommt bei beiden vor. Eine persistierende, rezidivierende oder sich verändernde Läsion braucht Histologie.", "rosendahl", "record") },
      { tab: N.bowen, left: "case-x20261203-01", right: "case-g32-01", leftName: N.ak, rightName: N.bowen,
        forLeft: [C.akFollicles], forRight: [t("Glomerular vessels, seen in 90%", "Glomerüler damarlar, %90'ında görülür", "Glomeruläre Gefäße, bei 90 %", "bowen")],
        unsure: t("Scale occurs in both, so it does not separate them. If in doubt, take a biopsy.", "Pul ikisinde de olur, bu yüzden ayırt ettirmez. Şüphede biyopsi al.", "Schuppen kommen bei beiden vor und trennen sie nicht. Im Zweifel biopsieren.", "bowen", "record") },
      { tab: t("Pigmented on the face: lentigo maligna", "Yüzde pigmentliyse: lentigo maligna", "Pigmentiert im Gesicht: Lentigo maligna"), left: "", right: "case-b20261202-02", leftName: t("Pigmented actinic keratosis", "Pigmente aktinik keratoz", "Pigmentierte aktinische Keratose"), rightName: N.lm,
        forLeft: [t("White circles: probability 14 times higher", "Beyaz halkalar: olasılık 14 kat", "Weiße Kreise: Wahrscheinlichkeit 14-fach", "lallas"), t("Scale: 8 times", "Pul: 8 kat", "Schuppen: 8-fach", "lallas"), t("Red color: 4 times", "Kırmızı renk: 4 kat", "Rote Farbe: 4-fach", "lallas")],
        forRight: [t("Gray rhomboids: probability 6 times higher", "Gri eşkenar dörtgen yapılar: olasılık 6 kat", "Graue Rhomboide: Wahrscheinlichkeit 6-fach", "lallas"), t("Follicles not evident: 4 times", "Foliküllerin seçilememesi: 4 kat", "Follikel nicht erkennbar: 4-fach", "lallas")],
        unsure: t("Gray in a flat facial lesion is a clue to malignancy whatever the pattern. The matching keratosis pair is on hold, so only lentigo maligna is shown.", "Yüzdeki düz lezyonda gri renk, patern ne olursa olsun malignite ipucudur. Eşleşen keratoz görüntüsü askıda olduğu için yalnızca lentigo maligna gösteriliyor.", "Grau in einer flachen Gesichtsläsion ist unabhängig vom Muster ein Malignitätshinweis. Das passende Keratosebild ist zurückgestellt, daher ist nur die Lentigo maligna zu sehen.", "tschandl") }
    ],
    quiz: [
      { image: "case-b20261203-19", stem: t("A flat pink area with thin white flakes, head and neck.", "Baş boyun bölgesinde ince beyaz pullu, düz pembe bir alan.", "Ein flaches rosa Areal mit dünnen weißen Schuppen, Kopf-Hals-Bereich."), answer: 1, options: [N.scc, N.ak, N.bcc, N.bowen],
        why: [t("The flat shape and fine scale fit a precursor better. If the lesion thickens, hurts or persists, histology is needed.", "Düz yapı ve ince pul öncül lezyona daha uygun. Lezyon kalınlaşır, ağrır veya geçmezse histoloji gerekir.", "Die flache Form und die feine Schuppung passen eher zu einer Vorstufe. Wird die Läsion dicker, schmerzhaft oder bleibt sie bestehen, ist Histologie nötig."), null,
          t("Arborizing vessels or blue-gray nests are not evident.", "Dallanan damar veya mavi gri yuva seçilmiyor.", "Verzweigte Gefäße oder blaugraue Nester sind nicht erkennbar."),
          t("Scale occurs in both. Clustered glomerular vessels are not evident here.", "Pul ikisinde de olur. Burada kümelenmiş glomerüler damar seçilmiyor.", "Schuppen kommen bei beiden vor. Gruppierte glomeruläre Gefäße sind hier nicht erkennbar.")] },
      { image: "case-b20261203-17", stem: t("A narrow yellow projection on a small pink base, trunk.", "Gövdede, küçük pembe bir taban üzerinde dar sarı bir çıkıntı.", "Ein schmaler gelber Fortsatz auf kleiner rosa Basis, Rumpf."), answer: 0, options: [N.scc, N.ak, N.bcc, N.sk],
        why: [null, t("A keratin horn can also sit on a precursor lesion. The image does not decide this, histology of the base does.", "Keratin boynuzu öncül lezyonun üzerinde de olabilir. Bunu görüntü değil, tabanın histolojisi belirler.", "Ein Keratinhorn kann auch auf einer Vorstufe sitzen. Das klärt nicht das Bild, sondern die Histologie der Basis."),
          t("Marked keratin argues against it. Arborizing vessels are not evident.", "Belirgin keratin buna karşı bir ipucudur. Dallanan damar seçilmiyor.", "Deutliches Keratin spricht dagegen. Verzweigte Gefäße sind nicht erkennbar."),
          t("Milia-like cysts or comedo-like openings are not evident.", "Milia benzeri kist veya komedon benzeri açıklık seçilmiyor.", "Milienartige Zysten oder komedoartige Öffnungen sind nicht erkennbar.")] }
    ]
  },

  "squamous-cell-carcinoma-in-situ": {
    names: ["Squamous cell carcinoma in situ (Bowen disease)", "Skuamöz hücreli karsinom in situ (Bowen hastalığı)", "Plattenepithelkarzinom in situ (Morbus Bowen)"], aka: ["", "", ""],
    gallery: ["case-g32-01", "case-b20261202-16"],
    charts: [
      { title: t("In Bowen disease overall", "Bowen hastalığının genelinde", "Bei Morbus Bowen insgesamt"), hint: t("Share with the finding", "Bulguyu taşıyanların oranı", "Anteil mit dem Befund"), rows: [[90, t("Glomerular vessels", "Glomerüler damarlar", "Glomeruläre Gefäße")], [90, t("Scaly surface", "Pullu yüzey", "Schuppige Oberfläche")]] },
      { title: t("In pigmented Bowen disease", "Pigmente Bowen hastalığında", "Bei pigmentiertem Morbus Bowen"), hint: t("Share with the finding", "Bulguyu taşıyanların oranı", "Anteil mit dem Befund"), dark: true, rows: [[90, t("Small brown globules in patches", "Yama tarzında küçük kahverengi globüller", "Kleine braune Globuli in Gruppen")], [80, t("Structureless gray to brown pigment", "Yapısız gri kahverengi pigment", "Strukturloses graues bis braunes Pigment")]] }],
    chartIntro: t("Small series of 21 histopathologically proven lesions, so read the percentages with caution.", "Histopatolojiyle kanıtlı yalnızca 21 lezyonluk küçük bir seri. Yüzdeleri temkinli oku.", "Kleine Serie mit 21 histopathologisch gesicherten Läsionen, die Prozentwerte also vorsichtig lesen.", "bowen"),
    mimics: [
      { tab: N.bcc, left: "case-g32-01", right: "case-s20261204-05", leftName: N.bowen, rightName: N.bcc,
        forLeft: [C.glomerular, C.hyperkeratosis],
        forRight: [t("Scattered fine or arborizing vessels on a milky pink ground", "Süt pembesi zeminde dağınık ince veya dallanan damarlar", "Verstreute feine oder verzweigte Gefäße auf milchig rosa Grund", "pan"), t("Brown dots or globules", "Kahverengi nokta veya globüller", "Braune Punkte oder Globuli", "pan")],
        unsure: t("Clustered vessels, glomerular vessels and hyperkeratosis together gave a 98% probability of Bowen disease in 300 selected plaques. One finding alone is weaker.", "Seçilmiş 300 plakta kümelenmiş damar, glomerüler damar ve hiperkeratoz birlikteyse Bowen olasılığı %98'di. Tek bulgu daha zayıftır.", "Gruppierte Gefäße, glomeruläre Gefäße und Hyperkeratose zusammen ergaben bei 300 ausgewählten Plaques 98 % Wahrscheinlichkeit für Morbus Bowen. Ein Befund allein ist schwächer.", "pan") },
      { tab: N.psoriasis, left: "case-g32-01", right: "case-i20261224-02", leftName: N.bowen, rightName: N.psoriasis,
        forLeft: [C.glomerular, C.hyperkeratosis],
        forRight: [t("Evenly distributed vessels", "Eşit dağılmış damarlar", "Gleichmäßig verteilte Gefäße", "pan"), t("Red dots on a light red ground", "Açık kırmızı zeminde kırmızı noktalar", "Rote Punkte auf hellrotem Grund", "pan")],
        unsure: t("These clues come from 300 selected single plaques. A plaque that does not fit clearly needs histology.", "Bu ipuçları seçilmiş 300 tek plaktan geliyor. Açıkça uymayan plak histoloji ister.", "Diese Hinweise stammen von 300 ausgewählten einzelnen Plaques. Eine Plaque, die nicht eindeutig passt, braucht Histologie.", "pan") },
      { tab: N.ak, left: "case-g32-01", right: "case-x20261203-01", leftName: N.bowen, rightName: N.ak,
        forLeft: [t("Glomerular vessels, seen in 90%", "Glomerüler damarlar, %90'ında görülür", "Glomeruläre Gefäße, bei 90 %", "bowen")], forRight: [C.akFollicles],
        unsure: t("Scale occurs in both, so it does not separate them. If in doubt, take a biopsy.", "Pul ikisinde de olur, bu yüzden ayırt ettirmez. Şüphede biyopsi al.", "Schuppen kommen bei beiden vor und trennen sie nicht. Im Zweifel biopsieren.", "bowen", "record") }
    ],
    quiz: []
  },

  "lentigo-maligna": {
    names: ["Lentigo maligna", "Lentigo maligna", "Lentigo maligna"], aka: ["Melanoma in situ on chronically sun-damaged skin", "Kronik güneş hasarlı deride in situ melanom", "Melanoma in situ auf chronisch lichtgeschädigter Haut"],
    gallery: ["case-b20261202-02", "case-b20261202-01"],
    charts: [
      { title: t("Point to lentigo maligna", "Lentigo malignayı düşündürenler", "Sprechen für Lentigo maligna"), hint: t("How many times the probability rises", "Olasılığı kaç kat artırdığı", "Um das Wievielfache die Wahrscheinlichkeit steigt"), unit: "x", max: 14, rows: [[6, t("Gray rhomboids", "Gri eşkenar dörtgen yapılar", "Graue Rhomboide")], [4, t("Follicles not evident", "Foliküllerin seçilememesi", "Follikel nicht erkennbar")], [2, t("Intense pigmentation", "Yoğun pigment", "Intensive Pigmentierung")]] },
      { title: t("Point to pigmented actinic keratosis", "Pigmente aktinik keratozu düşündürenler", "Sprechen für pigmentierte aktinische Keratose"), hint: t("How many times the probability rises", "Olasılığı kaç kat artırdığı", "Um das Wievielfache die Wahrscheinlichkeit steigt"), unit: "x", max: 14, dark: true, rows: [[14, t("White circles", "Beyaz halkalar", "Weiße Kreise")], [8, t("Scale", "Pul", "Schuppen")], [4, t("Red color", "Kırmızı renk", "Rote Farbe")]] }],
    chartIntro: t("144 facial lesions with histopathology: 70 lentigo maligna, 56 pigmented actinic keratoses, 18 solar lentigines or early seborrheic keratoses.", "Histopatolojili 144 yüz lezyonu: 70 lentigo maligna, 56 pigmente aktinik keratoz, 18 solar lentigo veya erken seboreik keratoz.", "144 Gesichtsläsionen mit Histopathologie: 70 Lentigo maligna, 56 pigmentierte aktinische Keratosen, 18 solare Lentigines oder frühe seborrhoische Keratosen.", "lallas"),
    chartUse: t("Gray in a flat facial lesion is a clue to malignancy whatever the pattern.", "Yüzdeki düz lezyonda gri renk, patern ne olursa olsun malignite ipucudur.", "Grau in einer flachen Gesichtsläsion ist unabhängig vom Muster ein Malignitätshinweis.", "tschandl"),
    mimics: [
      { tab: t("Pigmented actinic keratosis", "Pigmente aktinik keratoz", "Pigmentierte aktinische Keratose"), left: "case-b20261202-02", right: "", leftName: N.lm, rightName: t("Pigmented actinic keratosis", "Pigmente aktinik keratoz", "Pigmentierte aktinische Keratose"),
        forLeft: [t("Gray rhomboids", "Gri eşkenar dörtgen yapılar", "Graue Rhomboide", "lallas"), t("Follicles not evident", "Foliküllerin seçilememesi", "Follikel nicht erkennbar", "lallas"), t("Intense pigmentation", "Yoğun pigment", "Intensive Pigmentierung", "lallas")],
        forRight: [t("White circles", "Beyaz halkalar", "Weiße Kreise", "lallas"), t("Scale and red color", "Pul ve kırmızı renk", "Schuppen und rote Farbe", "lallas"), t("Sharply demarcated border", "Keskin sınır", "Scharfe Begrenzung", "tschandl")],
        unsure: t("The findings overlap, so a doubtful facial lesion needs tissue diagnosis. The matching keratosis pair is on hold and not shown.", "Bulgular örtüşür, bu yüzden kararsız kalınan yüz lezyonu doku tanısı ister. Eşleşen keratoz görüntüsü askıda olduğu için gösterilmiyor.", "Die Befunde überlappen, eine unklare Gesichtsläsion braucht daher eine Gewebediagnose. Das passende Keratosebild ist zurückgestellt und wird nicht gezeigt.", "tschandl", "eado1") },
      { tab: N.sk, left: "case-b20261202-01", right: "case-d20261224-14", leftName: N.lm, rightName: N.sk,
        forLeft: [t("Pattern of circles, the highest risk of facial melanoma", "Halka paterni, yüzde melanom riski en yüksek olan", "Kreismuster, das höchste Risiko für ein Melanom im Gesicht", "tschandl"), t("Gray color", "Gri renk", "Graue Farbe", "tschandl")],
        forRight: [t("Milia-like cysts or pseudofollicular openings", "Milia benzeri kistler veya psödofoliküler açıklıklar", "Milienartige Zysten oder pseudofollikuläre Öffnungen", "sahin")],
        unsure: t("Other patterns do not exclude melanoma on the face. Look at the follicles one by one.", "Diğer paternler yüzde melanomu dışlamaz. Foliküllere tek tek bak.", "Andere Muster schließen ein Melanom im Gesicht nicht aus. Die Follikel einzeln ansehen.", "tschandl") }
    ],
    quiz: []
  }
};

// Titles of follow-up groups and periods that are not a plain range of years.
const FOLLOW = {
  "isolated-low-risk": t("Single, operated, low risk", "Tek, ameliyat edilmiş, düşük risk", "Einzeln, operiert, niedriges Risiko"),
  "intensive-risk-group": t("Multiple or high risk", "Çok sayıda veya yüksek risk", "Multipel oder hohes Risiko"),
  "low-risk": t("Low risk", "Düşük risk", "Niedriges Risiko"),
  "high-risk": t("High risk", "Yüksek risk", "Hohes Risiko"),
  immunosuppressed: t("Immunosuppression", "Bağışıklık baskılanması", "Immunsuppression"),
  "locally-advanced-metastatic": t("Locally advanced or metastatic", "Lokal ileri veya metastatik", "Lokal fortgeschritten oder metastasiert")
};
// The source cases use a word that has another meaning in German. "Back" is the body site here.
const SITES = { Back: ["Back", "Sırt", "Rücken"] };

module.exports = { t, SOURCES, PAGES, FOLLOW, SITES };
