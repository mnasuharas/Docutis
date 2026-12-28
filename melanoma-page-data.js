/* Content of the image-led melanoma page. Every text is [English, Turkish, German].
   Draft: no clinician has reviewed these texts. Numbers in `cite` point to SOURCES.
   Image facts (file, license, attribution) repeat case-data.js so the page need not load the case library;
   tests/melanoma-page.test.js fails when the two differ. */
(function () {
  "use strict";
  const t = (en, tr, de, ...cite) => Object.freeze({ text: Object.freeze([en, tr, de]), cite: Object.freeze(cite) });
  const HIBA = "https://doi.org/10.34970/587329";
  const image = (caseId, stem, clinical, dermoscopy, credit, url) => Object.freeze({
    caseId,
    clinical: `assets/media/cases/${stem}-clinical.jpg`,
    dermoscopy: `assets/media/cases/${stem}-dermoscopy.jpg`,
    credit: credit || `Hospital Italiano de Buenos Aires, ISIC Archive, ${clinical}, ${dermoscopy}`,
    creditUrl: url || HIBA
  });

  const IMAGES = Object.freeze({
    trunkDark: image("case-t20261203-01", "batch-20261203-trilingual/01", "ISIC_0094098", "ISIC_1452632"),
    legBlue: image("case-d20261224-27", "batch-20261224-diversity/27", "ISIC_3311204", "ISIC_7465137"),
    backFolded: image("case-b20261203-09", "case-85", "ISIC_4237289", "ISIC_5363974"),
    trunkPink: image("case-x20261203-05", "batch-20261203-contrast/05", "ISIC_4079825", "ISIC_3176105"),
    trunkUneven: image("case-x20261203-04", "batch-20261203-contrast/04", "ISIC_1112864", "ISIC_2505335"),
    thigh: image("case-g25-01", "case-33", "", "", "De Giorgi and coauthors, Cancers 2026, Figure 2", "https://doi.org/10.3390/cancers18142183"),
    forehead: image("case-b20261202-02", "case-60", "", "", "Hosseini, Kravvas and Jerkovic Gulin, Life 2026, Figures 1 and 2", "https://doi.org/10.3390/life16050863"),
    hand: image("case-g27-04", "case-49", "", "", "Money and coauthors, JAAD Case Reports 2024, Figures 1 and 2", "https://doi.org/10.1016/j.jdcr.2024.09.025"),
    trunkNotched: image("case-d20261224-15", "batch-20261224-diversity/15", "ISIC_4661821", "ISIC_4719387"),
    nevus: image("case-b20261203-13", "case-89", "ISIC_6038442", "ISIC_3566586"),
    keratosis: image("case-b20261203-21", "case-97", "ISIC_2436138", "ISIC_6284148"),
    basal: image("case-b20261203-07", "case-83", "ISIC_2845345", "ISIC_7709870"),
    quizOne: image("case-x20261203-03", "batch-20261203-contrast/03", "ISIC_0799918", "ISIC_6486288"),
    quizTwo: image("case-s20261204-03", "batch-20261204-screening/03", "ISIC_1135829", "ISIC_5033005")
  });

  const SOURCES = Object.freeze([
    ["Garbe C et al. European guideline for melanoma, part 1: diagnostics, update 2024. Eur J Cancer 2025", "https://doi.org/10.1016/j.ejca.2024.115152"],
    ["Garbe C et al. European guideline for melanoma, part 2: treatment, update 2024. Eur J Cancer 2025", "https://doi.org/10.1016/j.ejca.2024.115153"],
    ["Williams NM et al. Dermoscopic structures and patterns for melanoma, meta-analysis. JAMA Dermatol 2021", "https://doi.org/10.1001/jamadermatol.2021.2845"],
    ["Janowska A et al. Seborrheic keratosis-like melanoma. Melanoma Res 2021", "https://doi.org/10.1097/CMR.0000000000000756"],
    ["Reiter O et al. Dermoscopic features of basal cell carcinoma, systematic review. J Am Acad Dermatol 2021", "https://doi.org/10.1016/j.jaad.2019.11.008"],
    ["Lallas A et al. Facial lentigo maligna and pigmented actinic keratosis. Br J Dermatol 2016", "https://doi.org/10.1111/bjd.14355"],
    ["Tschandl P et al. Dermatoscopy of flat pigmented facial lesions. J Eur Acad Dermatol Venereol 2015", "https://doi.org/10.1111/jdv.12483"],
    ["Soyer HP et al. Three-point checklist of dermoscopy. Dermatology 2004", "https://doi.org/10.1159/000075042"],
    ["Scope A et al. The \"ugly duckling\" sign. Arch Dermatol 2008", "https://doi.org/10.1001/archdermatol.2007.15"],
    ["DermNet: seborrhoeic keratosis", "https://dermnetnz.org/topics/seborrhoeic-keratosis"],
    ["S2k-Leitlinie Basalzellkarzinom der Haut, AWMF 032-021", "https://register.awmf.org/assets/guidelines/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07.pdf"],
    ["S3-Leitlinie Melanom 3.3, AWMF 032/024OL, 2020", "https://www.leitlinienprogramm-onkologie.de/fileadmin/user_upload/Downloads/Leitlinien/Melanom/Melanom_Version_3/LL_Melanom_Langversion_3.3.pdf"]
  ].map(row => Object.freeze({ title: row[0], url: row[1] })));

  const GALLERY = Object.freeze([
    ["trunkDark", t("Back, dark and irregular", "Sırt, koyu ve düzensiz", "Rücken, dunkel und unregelmäßig"),
      t("A very dark area off center, with unequal brown extensions around it.", "Merkez dışında çok koyu bir alan ve çevresinde eşit olmayan kahverengi uzantılar.", "Ein sehr dunkles Areal außerhalb der Mitte, umgeben von ungleichen braunen Ausläufern.")],
    ["legBlue", t("Leg, blue-black in one place", "Bacak, tek yerde mavi siyah", "Bein, an einer Stelle blauschwarz"),
      t("A notched blue-black area lies off center in a light brown patch. A bright pink zone sits beside it.", "Açık kahverengi yamanın içinde merkez dışı, çentikli mavi siyah alan. Yanında parlak pembe bir bölge var.", "In einem hellbraunen Fleck liegt exzentrisch ein gekerbtes blauschwarzes Areal, daneben eine kräftig rosa Zone.")],
    ["backFolded", t("Back, several colors", "Sırt, birçok renk", "Rücken, mehrere Farben"),
      t("Several uneven dark areas among blue-gray, brown and pink tones.", "Mavi gri, kahverengi ve pembe tonların arasında birkaç düzensiz koyu alan.", "Mehrere unregelmäßige dunkle Areale zwischen blaugrauen, braunen und rosa Tönen.")],
    ["trunkPink", t("Trunk, pink nodule", "Gövde, pembe nodül", "Rumpf, rosa Knoten"),
      t("Pink surface, white scale and fine red lines. Pigment is limited to a small area at one edge.", "Pembe yüzey, beyaz pul ve ince kırmızı çizgiler. Pigment yalnızca bir kenarda, küçük bir alanda.", "Rosa Oberfläche, weiße Schuppen und feine rote Linien. Pigment findet sich nur in einem kleinen Areal am Rand.")],
    ["trunkUneven", t("Trunk, uneven brown", "Gövde, eşit olmayan kahverengi", "Rumpf, ungleichmäßig braun"),
      t("Areas of different darkness beside light brown zones, and a small dark focus off center.", "Açık kahverengi bölgelerin yanında farklı koyulukta alanlar ve merkez dışı küçük koyu bir odak.", "Unterschiedlich dunkle Areale neben hellbraunen Zonen und ein kleiner dunkler Fokus außerhalb der Mitte.")],
    ["thigh", t("Thigh, melanoma in situ", "Uyluk, melanom in situ", "Oberschenkel, Melanoma in situ"),
      t("The brown network is thicker and darker in the center, with a few dark dots.", "Kahverengi ağ merkezde daha kalın ve koyu, birkaç koyu nokta eşlik ediyor.", "Das braune Netz ist im Zentrum dicker und dunkler, dazu einzelne dunkle Punkte.")],
    ["forehead", t("Forehead, lentigo maligna", "Alın, lentigo maligna", "Stirn, Lentigo maligna"),
      t("Uneven brown pigment with pale round openings and scattered dark dots.", "Düzensiz kahverengi pigment içinde soluk yuvarlak açıklıklar ve dağınık koyu noktalar.", "Ungleichmäßiges braunes Pigment mit hellen runden Öffnungen und verstreuten dunklen Punkten.")],
    ["hand", t("Hand, acral melanoma in situ", "El, akral melanom in situ", "Hand, akrales Melanoma in situ"),
      t("Thin parallel brown lines and a darker blotch off center. The arrows belong to the source.", "Paralel ince kahverengi çizgiler ve merkez dışı koyu bir leke. Oklar kaynağa ait.", "Dünne parallele braune Linien und ein exzentrischer dunkler Fleck. Die Pfeile stammen aus der Quelle.")]
  ].map(row => Object.freeze({ image: row[0], title: row[1], look: row[2] })));

  const SPECIFIC = Object.freeze([
    [97, t("Pseudopods", "Psödopodlar", "Pseudopodien")],
    [94, t("Shiny white structures", "Parlak beyaz yapılar", "Glänzend weiße Strukturen")],
    [93, t("Peppering", "Biber serpilmiş gibi gri noktalar", "Pfefferartige graue Punkte")],
    [92, t("Streaks", "Işınsal çizgiler", "Radiäre Streifen")]
  ]);
  const SENSITIVE = Object.freeze([
    [62, t("Irregular pigmentation", "Düzensiz pigmentasyon", "Unregelmäßige Pigmentierung")],
    [61, t("Blue-white veil", "Mavi beyaz örtü", "Blauweißer Schleier")],
    [57, t("Atypical network", "Atipik ağ", "Atypisches Netz")],
    [54, t("Multicomponent pattern", "Çok bileşenli patern", "Mehrkomponentenmuster")]
  ]);

  const melanoma = t("Melanoma", "Melanom", "Melanom");
  const MIMICS = Object.freeze([
    { id: "nevus", tab: t("Melanocytic nevus", "Melanositik nevüs", "Melanozytärer Nävus"), left: "trunkNotched", right: "nevus", leftName: melanoma, rightName: t("Nevus", "Nevüs", "Nävus"),
      forLeft: [t("Asymmetry, atypical network or blue-white structures", "Asimetri, atipik ağ veya mavi beyaz yapılar", "Asymmetrie, atypisches Netz oder blauweiße Strukturen", 8),
        t("Pseudopods, peppering or shiny white structures", "Psödopod, gri noktalar veya parlak beyaz yapılar", "Pseudopodien, graue Punkte oder glänzend weiße Strukturen", 3),
        t("Looks different from the patient's other moles", "Hastanın diğer benlerinden farklı görünür", "Unterscheidet sich von den übrigen Muttermalen", 9)],
      forRight: [t("None of the three checklist findings is present", "Üç maddelik listedeki bulguların hiçbiri yoktur", "Keiner der drei Checklistenbefunde liegt vor", 8),
        t("Resembles the patient's other moles", "Hastanın diğer benlerine benzer", "Ähnelt den übrigen Muttermalen", 9)],
      unsure: t("The nevus shown here also has one clearly darker side. If dermoscopy leaves doubt, tissue diagnosis is needed.", "Buradaki nevüsün de bir yanı belirgin koyu. Dermoskopi şüpheyi gidermiyorsa doku tanısı gerekir.", "Auch der hier gezeigte Nävus ist auf einer Seite deutlich dunkler. Lässt die Dermatoskopie Zweifel, ist eine Gewebediagnose nötig.", 1) },
    { id: "keratosis", tab: t("Seborrheic keratosis", "Seboreik keratoz", "Seborrhoische Keratose"), left: "trunkUneven", right: "keratosis", leftName: melanoma, rightName: t("Seborrheic keratosis", "Seboreik keratoz", "Seborrhoische Keratose"),
      forLeft: [t("Irregular dark brown dots or globules", "Düzensiz koyu kahverengi nokta veya globüller", "Unregelmäßige dunkelbraune Punkte oder Globuli", 4),
        t("Blue-gray veil or streaks", "Mavi gri örtü veya ışınsal çizgiler", "Blaugrauer Schleier oder radiäre Streifen", 4),
        t("Irregular pigmentation or network", "Düzensiz pigmentasyon veya ağ", "Unregelmäßige Pigmentierung oder Netz", 4)],
      forRight: [t("Milia-like cysts", "Milia benzeri kistler", "Milienartige Zysten", 10),
        t("Comedo-like openings", "Komedon benzeri açıklıklar", "Komedoartige Öffnungen", 10),
        t("Sharply demarcated, often stuck-on surface", "Keskin sınırlı, çoğu kez üste yapışmış gibi yüzey", "Scharf begrenzte, oft wie aufgeklebte Oberfläche", 10)],
      unsure: t("Cysts and comedo-like openings do not exclude melanoma. They also occur in melanomas that resemble a keratosis.", "Kist ve komedon benzeri açıklık melanomu dışlamaz. Keratoza benzeyen melanomda da görülebilir.", "Zysten und komedoartige Öffnungen schließen ein Melanom nicht aus. Sie kommen auch bei keratoseähnlichen Melanomen vor.", 4) },
    { id: "basal", tab: t("Pigmented basal cell carcinoma", "Pigmente bazal hücreli karsinom", "Pigmentiertes Basalzellkarzinom"), left: "legBlue", right: "basal", leftName: melanoma, rightName: t("Basal cell carcinoma", "Bazal hücreli karsinom", "Basalzellkarzinom"),
      forLeft: [t("A pigment network argues against basal cell carcinoma", "Pigment ağı bazal hücreli karsinoma karşı bir ipucudur", "Ein Pigmentnetz spricht gegen ein Basalzellkarzinom", 11),
        t("Streaks or blue-white veil", "Işınsal çizgiler veya mavi beyaz örtü", "Radiäre Streifen oder blauweißer Schleier", 3),
        t("Multicomponent pattern", "Çok bileşenli patern", "Mehrkomponentenmuster", 3)],
      forRight: [t("Arborizing vessels, in 59%", "Dallanan damarlar, %59'unda", "Baumartig verzweigte Gefäße, bei 59 %", 5),
        t("Large blue-gray ovoid nests, in 34%", "Büyük mavi gri oval yuvalar, %34'ünde", "Große blaugraue ovoide Nester, bei 34 %", 5),
        t("Leaf-like or spoke-wheel areas", "Yaprak benzeri veya tekerlek benzeri alanlar", "Ahornblattartige oder speichenradartige Areale", 5)],
      unsure: t("Shiny white structures occur in both and do not decide the matter alone. They were seen in 49% of basal cell carcinomas.", "Parlak beyaz yapılar ikisinde de görülür ve tek başına ayırt ettirmez. Bazal hücreli karsinomların %49'unda bildirildi.", "Glänzend weiße Strukturen kommen bei beiden vor und entscheiden allein nicht. Sie fanden sich bei 49 % der Basalzellkarzinome.", 5, 3) },
    { id: "face", tab: t("On the face: actinic keratosis", "Yüzde: aktinik keratoz", "Im Gesicht: aktinische Keratose"), left: "forehead", right: "", leftName: t("Lentigo maligna", "Lentigo maligna", "Lentigo maligna"), rightName: t("Pigmented actinic keratosis", "Pigmente aktinik keratoz", "Pigmentierte aktinische Keratose"),
      forLeft: [t("Gray rhomboids: probability 6 times higher", "Gri eşkenar dörtgen yapılar: olasılık 6 kat", "Graue Rhomboide: Wahrscheinlichkeit 6-fach", 6),
        t("Follicles not evident: 4 times", "Foliküllerin seçilememesi: 4 kat", "Follikel nicht erkennbar: 4-fach", 6),
        t("Intense pigmentation: 2 times", "Yoğun pigment: 2 kat", "Intensive Pigmentierung: 2-fach", 6)],
      forRight: [t("White circles: probability 14 times higher", "Beyaz halkalar: olasılık 14 kat", "Weiße Kreise: Wahrscheinlichkeit 14-fach", 6),
        t("Scale: 8 times", "Pul: 8 kat", "Schuppen: 8-fach", 6),
        t("Red color: 4 times", "Kırmızı renk: 4 kat", "Rote Farbe: 4-fach", 6)],
      unsure: t("In a flat facial lesion, gray is a clue to malignancy whatever the pattern. No actinic keratosis image is shown because the matching pair is on hold.", "Yüzdeki düz lezyonda gri renk, patern ne olursa olsun malignite ipucudur. Eşleşen görüntü çifti askıda olduğu için aktinik keratoz görüntüsü yok.", "In einer flachen Gesichtsläsion ist Grau unabhängig vom Muster ein Malignitätshinweis. Ein Bild der aktinischen Keratose fehlt, weil das passende Bildpaar zurückgestellt ist.", 7) }
  ].map(Object.freeze));

  const QUIZ = Object.freeze([
    { image: "quizOne", stem: t("A small, raised, dark lesion on the trunk.", "Gövdede küçük, kabarık, koyu bir lezyon.", "Eine kleine, erhabene, dunkle Läsion am Rumpf."), answer: 2,
      options: [melanoma, MIMICS[0].tab, MIMICS[1].tab, MIMICS[2].tab],
      why: [t("The suspicion is fair, because one lobe is clearly darker. In a real patient, doubt calls for tissue diagnosis.", "Şüphelenmen yerinde, çünkü bir lob belirgin koyu. Gerçek hastada kararsızlık doku tanısı ister.", "Der Verdacht ist berechtigt, denn ein Lappen ist deutlich dunkler. Bei echten Patienten verlangt Zweifel eine Gewebediagnose."),
        t("The textured surface with pale specks points more to a keratosis than to a nevus.", "Soluk noktalı, dokulu yüzey nevüsten çok keratozu düşündürür.", "Die strukturierte Oberfläche mit hellen Flecken spricht eher für eine Keratose als für einen Nävus."),
        null,
        t("Arborizing vessels or separate blue-gray nests are not evident in this image.", "Bu görüntüde dallanan damar veya ayrı mavi gri yuvalar seçilmiyor.", "Verzweigte Gefäße oder getrennte blaugraue Nester sind in diesem Bild nicht erkennbar.")],
      reveal: t("The source records seborrheic keratosis on histopathology. Note the textured brown surface and the small pale specks.", "Kaynakta histopatolojik tanı seboreik keratoz. Dokulu kahverengi yüzeye ve küçük soluk noktalara dikkat et.", "Die Quelle nennt histopathologisch eine seborrhoische Keratose. Achte auf die strukturierte braune Oberfläche und die kleinen hellen Flecken.") },
    { image: "quizTwo", stem: t("A raised red-violet plaque on the leg.", "Bacakta kabarık, kırmızı mor bir plak.", "Eine erhabene rotviolette Plaque am Bein."), answer: 1,
      options: [t("Pyogenic granuloma", "Piyojenik granülom", "Pyogenes Granulom"), melanoma, MIMICS[1].tab, MIMICS[2].rightName],
      why: [t("The raised red look invites this answer. The dark brown area at the edge should raise suspicion of a melanocytic tumor.", "Kırmızı kabarık görünüm bunu düşündürür. Kenardaki koyu kahverengi alan ise melanositik tümörden şüphelendirmeli.", "Das erhabene rote Bild legt diese Antwort nahe. Das dunkelbraune Areal am Rand sollte an einen melanozytären Tumor denken lassen."),
        null,
        t("The surface scale can mislead. The pink-red body and the uneven pigment at the edge need another explanation.", "Yüzeydeki pul yanıltabilir. Pembe kırmızı gövde ve kenardaki düzensiz pigment başka bir açıklama ister.", "Die Schuppen können täuschen. Der rosarote Körper und das unregelmäßige Randpigment brauchen eine andere Erklärung."),
        t("The pink background can fit both. Arborizing vessels are not evident, and uneven brown pigment lies at the edge.", "Pembe zemin ikisine de uyabilir. Dallanan damar seçilmiyor, kenarda düzensiz kahverengi pigment var.", "Der rosa Grund passt zu beiden. Verzweigte Gefäße sind nicht erkennbar, am Rand liegt unregelmäßiges braunes Pigment.")],
      reveal: t("The source records melanoma on histopathology. Most of the lesion is pink-red, and pigment appears only at the edge.", "Kaynakta histopatolojik tanı melanom. Lezyonun çoğu pembe kırmızı, pigment yalnızca kenarda.", "Die Quelle nennt histopathologisch ein Melanom. Der größte Teil ist rosarot, Pigment zeigt sich nur am Rand.") }
  ].map(Object.freeze));

  const STEPS = Object.freeze([
    [t("Tissue diagnosis", "Doku tanısı", "Gewebediagnose"), t("Suspected melanoma always needs histopathological examination.", "Melanom şüphesinde histopatolojik inceleme her zaman gerekir.", "Bei Melanomverdacht ist immer eine histopathologische Untersuchung nötig.", 1)],
    [t("Safety margin", "Güvenlik sınırı", "Sicherheitsabstand"), t("Melanoma is excised with a margin of 1 to 2 cm.", "Melanom 1 ila 2 cm güvenlik sınırıyla çıkarılır.", "Melanome werden mit 1 bis 2 cm Sicherheitsabstand exzidiert.", 2)],
    [t("Sentinel node", "Sentinel nod", "Wächterlymphknoten"), t("Biopsy is offered from 1.0 mm tumor thickness, or from 0.8 mm with additional histological risk factors. A clear survival benefit has not been shown.", "Tümör kalınlığı 1,0 mm'den itibaren, ek histolojik risk varsa 0,8 mm'den itibaren biyopsi önerilir. Net bir sağkalım yararı gösterilmedi.", "Die Biopsie wird ab 1,0 mm Tumordicke angeboten, bei zusätzlichen histologischen Risikofaktoren ab 0,8 mm. Ein klarer Überlebensvorteil ist nicht belegt.", 2)],
    [t("Imaging", "Görüntüleme", "Bildgebung"), t("None is required up to 0.8 mm. Lymph node ultrasound is recommended from stage IB, and CT or PET-CT with brain MRI from stage IIB/C.", "0,8 mm'ye kadar gerekmez. Evre IB'den itibaren lenf nodu ultrasonu, evre IIB/C'den itibaren BT veya PET-BT ile beyin MR önerilir.", "Bis 0,8 mm ist keine nötig. Ab Stadium IB wird Lymphknotensonografie empfohlen, ab Stadium IIB/C CT oder PET-CT mit Hirn-MRT.", 1)],
    [t("Mutation test", "Mutasyon testi", "Mutationstest"), t("Recommended from stage IIB/C, especially for BRAF V600.", "Evre IIB/C'den itibaren, özellikle BRAF V600 için önerilir.", "Ab Stadium IIB/C empfohlen, vor allem auf BRAF V600.", 1)],
    [t("Systemic treatment", "Sistemik tedavi", "Systemtherapie"), t("The tumor board can propose adjuvant treatment in completely resected stage IIB to IV, and neoadjuvant treatment in clinically detected resectable disease.", "Tümör konseyi tam çıkarılmış evre IIB ila IV'te adjuvan, klinik olarak saptanan ve çıkarılabilir hastalıkta neoadjuvan tedavi önerebilir.", "Das Tumorboard kann bei vollständig reseziertem Stadium IIB bis IV eine adjuvante und bei klinisch nachweisbarer, resektabler Erkrankung eine neoadjuvante Therapie vorschlagen.", 2)]
  ]);

  const ABCDE = Object.freeze([
    ["A", t("Asymmetry", "Asimetri", "Asymmetrie"), t("The halves do not match", "İki yarı birbirine benzemez", "Die Hälften gleichen sich nicht")],
    ["B", t("Border", "Sınır", "Begrenzung"), t("Notched or irregular", "Çentikli veya düzensiz", "Gekerbt oder unregelmäßig")],
    ["C", t("Color", "Renk", "Farbe"), t("Several tones together", "Birden çok ton bir arada", "Mehrere Töne nebeneinander")],
    ["D", t("Diameter", "Çap", "Durchmesser"), t("Context, not a rule", "Kural değil, bağlam bilgisi", "Kontext, keine Regel")],
    ["E", t("Evolution", "Değişim", "Entwicklung"), t("Change over time", "Zamanla değişme", "Veränderung im Verlauf")]
  ]);

  const UI = Object.freeze({
    pageTitle: t("Cutaneous melanoma", "Kutanöz melanom", "Kutanes Melanom"),
    skip: t("Skip to content", "İçeriğe geç", "Zum Inhalt springen"),
    nav: t("Primary navigation", "Ana gezinme", "Hauptnavigation"),
    language: t("Language", "Dil", "Sprache"),
    theme: t("Toggle theme", "Görünümü değiştir", "Darstellung wechseln"),
    crumb: t("Diagnoses", "Tanılar", "Diagnosen"),
    group: t("Melanocytic malignancies", "Melanositik maligniteler", "Melanozytäre Malignome"),
    aka: t("Malignant melanoma of skin · ICD-10 C43", "Derinin malign melanomu · ICD-10 C43", "Malignes Melanom der Haut · ICD-10 C43"),
    lead: t("A malignant melanocytic neoplasm that can metastasize. Prognosis is strongly related to the stage at diagnosis.", "Metastaz yapabilen malign melanositik tümör. Prognoz, tanı anındaki evreyle güçlü biçimde ilişkilidir.", "Eine maligne melanozytäre Neubildung, die metastasieren kann. Die Prognose hängt stark vom Stadium bei Diagnose ab."),
    pending: t("Clinical review pending", "Hekim incelemesi bekleniyor", "Ärztliche Prüfung ausstehend"),
    clinical: t("Clinical", "Klinik", "Klinik"), dermoscopy: t("Dermoscopy", "Dermoskopi", "Dermatoskopie"),
    compareCta: t("Compare with mimics", "Taklitçilerle karşılaştır", "Mit Nachahmern vergleichen"),
    clinicTitle: t("What to look for in the clinic", "Klinikte neye bakılır?", "Worauf in der Klinik achten?"),
    clinicIntro: t("No single letter makes the diagnosis. Also ask whether the lesion differs from the patient's other moles.", "Tek harf tanı koydurmaz. Lezyonun hastanın diğer benlerinden farklı olup olmadığına da bak.", "Kein einzelner Buchstabe stellt die Diagnose. Frage auch, ob sich die Läsion von den übrigen Muttermalen unterscheidet.", 9),
    missTitle: t("What ABCDE can miss:", "ABCDE'nin kaçırabildiği:", "Was ABCDE übersehen kann:"),
    miss: t("some melanomas are amelanotic. A new and growing nodule may lack pigment.", "bazı melanomlar amelanotiktir. Yeni ve büyüyen bir nodülde pigment bulunmayabilir.", "manche Melanome sind amelanotisch. Einem neuen, wachsenden Knoten kann Pigment fehlen."),
    dermTitle: t("How strong is each dermoscopic finding?", "Dermoskopide hangi bulgu ne kadar güçlü?", "Wie stark ist welcher dermatoskopische Befund?"),
    dermIntro: t("Meta-analysis of 40 studies and 22,796 lesions. Facial, acral, nail and mucosal lesions are not included.", "40 çalışma ve 22.796 lezyonu birleştiren meta-analiz. Yüz, akral, tırnak ve mukoza lezyonları dahil değil.", "Metaanalyse von 40 Studien und 22.796 Läsionen. Gesicht, akrale Haut, Nägel und Schleimhaut sind nicht enthalten.", 3),
    specTitle: t("Raise suspicion when present", "Görünce şüpheyi artıranlar", "Erhöhen den Verdacht, wenn vorhanden"),
    specHint: t("Specificity: share of non-melanomas without the finding", "Özgüllük: melanom olmayanların bulguyu taşımayan oranı", "Spezifität: Anteil der Nicht-Melanome ohne den Befund"),
    sensTitle: t("Most often present", "En sık bulunanlar", "Am häufigsten vorhanden"),
    sensHint: t("Sensitivity: share of melanomas with the finding", "Duyarlılık: melanomların bulguyu taşıyan oranı", "Sensitivität: Anteil der Melanome mit dem Befund"),
    dermUse: t("Finding none of these does not exclude melanoma. Even the most sensitive one is absent in more than a third of melanomas.", "Hiçbirini görmemek melanomu dışlamaz. En duyarlı bulgu bile melanomların üçte birinden fazlasında yoktur.", "Fehlen alle Befunde, ist ein Melanom nicht ausgeschlossen. Selbst der sensitivste fehlt bei mehr als einem Drittel der Melanome.", 3),
    mimicTitle: t("Melanoma or a mimic?", "Melanom mu, taklitçisi mi?", "Melanom oder Nachahmer?"),
    mimicIntro: t("Choose a mimic. The lists describe general clues, not findings confirmed in these photographs.", "Bir taklitçi seç. Listeler genel ipuçlarıdır, bu fotoğraflarda doğrulanmış bulgular değildir.", "Wähle einen Nachahmer. Die Listen nennen allgemeine Hinweise, keine an diesen Fotos bestätigten Befunde."),
    favours: t("Favors: {x}", "Lehine: {x}", "Spricht für: {x}"),
    unsure: t("If you cannot tell", "Ayırt edemiyorsan", "Wenn du unsicher bist"),
    quizTitle: t("Test yourself", "Kendini sına", "Teste dich"),
    quizCount: t("Question {n} of {m}.", "Soru {n} / {m}.", "Frage {n} von {m}."),
    quizNote: t("Practice only, not scored.", "Yalnızca alıştırma, puanlanmaz.", "Nur Übung, ohne Wertung."),
    right: t("Correct.", "Doğru.", "Richtig."), wrong: t("Not this time.", "Bu kez değil.", "Diesmal nicht."),
    next: t("Next question", "Sonraki soru", "Nächste Frage"), again: t("Start again", "Baştan çöz", "Von vorn beginnen"),
    stepsTitle: t("What follows a suspicion?", "Şüpheden sonra ne olur?", "Was folgt auf den Verdacht?"),
    stepsIntro: t("Outline from the abstracts of the European guideline, valid until the end of 2026. Decisions belong to the tumor board and the current full guideline.", "2026 sonuna kadar geçerli Avrupa kılavuzunun özetlerinden genel çerçeve. Karar, tümör konseyinde ve güncel tam kılavuzla verilir.", "Überblick aus den Abstracts der europäischen Leitlinie, gültig bis Ende 2026. Entscheidungen trifft das Tumorboard anhand der aktuellen Volltextleitlinie.", 1, 2),
    followTitle: t("Follow-up intervals", "Takip aralığı", "Nachsorgeintervalle"),
    followIntro: t("German S3 guideline, version 3.3 (2020). Check for a newer version. Choose a stage.", "Almanya S3 kılavuzu, sürüm 3.3 (2020). Daha yeni sürümü kontrol et. Evreyi seç.", "Deutsche S3-Leitlinie, Version 3.3 (2020). Prüfe, ob es eine neuere gibt. Wähle ein Stadium.", 12),
    period: t("Period", "Dönem", "Zeitraum"), years: t("Years {a}–{b}", "{a}–{b}. yıl", "Jahre {a}–{b}"),
    months: t("{x} months", "{x} ay", "{x} Monate"), notRoutine: t("Not routine", "Rutin değil", "Nicht routinemäßig"),
    stage0: t("The S3 guideline gives no specific interval for stage 0. German expert information supports at least one full-skin examination a year, more often with additional risk factors.", "S3 kılavuzu evre 0 için özel bir aralık vermiyor. Alman uzman bilgisi yılda en az bir tam deri muayenesini, ek risk varsa daha sık muayeneyi destekliyor.", "Die S3-Leitlinie nennt für Stadium 0 kein eigenes Intervall. Deutsche Fachinformationen stützen mindestens eine Ganzkörperuntersuchung pro Jahr, bei weiteren Risikofaktoren häufiger."),
    ultrasoundNote: t("The ultrasound interval assumes correct staging with sentinel lymph node biopsy.", "Ultrason aralığı, sentinel lenf nodu biyopsisiyle doğru evreleme yapıldığını varsayar.", "Das Sonografieintervall setzt ein korrektes Staging mit Wächterlymphknotenbiopsie voraus."),
    r0Note: t("Only for completely resected (R0) disease.", "Yalnızca tam çıkarılmış (R0) hastalık için.", "Nur bei vollständig resezierter (R0) Erkrankung."),
    moreTitle: t("Continue here", "Buradan devam et", "Hier weiterlernen"),
    trustTitle: t("How far can you rely on this page?", "Bu sayfaya ne kadar güvenebilirsin?", "Wie verlässlich ist diese Seite?"),
    reviewLabel: t("Clinical review", "Klinik inceleme", "Ärztliche Prüfung"), reviewValue: t("Not done yet", "Henüz yapılmadı", "Noch nicht erfolgt"),
    draftLabel: t("Text", "Metin", "Text"), draftValue: t("AI-assisted draft from the listed sources", "Listelenen kaynaklardan yapay zekâ destekli taslak", "KI-gestützter Entwurf aus den genannten Quellen"),
    imagesLabel: t("Images", "Görüntüler", "Bilder"), imagesValue: t("Openly licensed, histopathology recorded in each source", "Açık lisanslı, her kaynakta histopatoloji kayıtlı", "Offen lizenziert, Histopathologie in jeder Quelle vermerkt"),
    updatedLabel: t("Last changed", "Son değişiklik", "Zuletzt geändert"),
    sourcesTitle: t("Sources", "Kaynaklar", "Quellen"),
    sourcesIntro: t("Sources 1 to 9 were read as PubMed abstracts, not as full texts.", "1 ila 9 numaralı kaynaklar tam metin olarak değil, PubMed özetinden okundu.", "Die Quellen 1 bis 9 wurden als PubMed-Abstracts gelesen, nicht im Volltext."),
    creditsTitle: t("Image credits", "Görüntü atıfları", "Bildnachweise"), adapted: t("Cropped or re-encoded by Docutis.", "Docutis tarafından kırpıldı veya yeniden kodlandı.", "Von Docutis zugeschnitten oder neu kodiert."),
    codingTitle: t("Coding", "Kodlama", "Kodierung"),
    coding: t("ICD-10 (WHO 2019) C43, with the fourth character by site. ICD-O: topography C44._, morphology 8720/3 when no specific subtype is assigned.", "ICD-10 (WHO 2019) C43, dördüncü karakter anatomik yere göre. ICD-O: topografi C44._, özgül alt tip atanmadığında morfoloji 8720/3.", "ICD-10 (WHO 2019) C43, vierte Stelle nach Lokalisation. ICD-O: Topografie C44._, Morphologie 8720/3, wenn kein spezifischer Subtyp zugeordnet ist."),
    disclaimer: t("For education only. It does not replace professional judgment or current guidelines.", "Eğitim amaçlıdır. Hekim değerlendirmesinin veya güncel kılavuzun yerini tutmaz.", "Nur zu Lernzwecken. Ersetzt weder ärztliches Urteil noch aktuelle Leitlinien.")
  });

  const SECTIONS = Object.freeze([["clinic", t("Clinic", "Klinik", "Klinik")], ["dermoscopy", UI.dermoscopy], ["mimics", t("Mimics", "Taklitçiler", "Nachahmer")], ["quiz", UI.quizTitle],
    ["steps", t("After a suspicion", "Şüpheden sonra", "Nach dem Verdacht")], ["follow", t("Follow-up", "Takip", "Nachsorge")], ["sources", UI.sourcesTitle]]);
  const MORE = Object.freeze([
    ["index.html#learn", t("Case collection", "Vaka koleksiyonu", "Fallsammlung")],
    ["index.html#nachsorgeModule", t("Tumor follow-up", "Tümör takibi", "Tumornachsorge")],
    ["index.html#biopsyExcisionModule", t("Biopsy and excision", "Biyopsi ve eksizyon", "Biopsie und Exzision")]]);
  const MODALITIES = Object.freeze({
    clinical_examination: t("Examination", "Muayene", "Untersuchung"), lymph_node_ultrasound: t("Node ultrasound", "Lenf nodu USG", "LK-Sonografie"),
    s100b: t("S100B", "S100B", "S100B"), cross_sectional_imaging: t("CT, MRI or PET", "BT, MR veya PET", "CT, MRT oder PET") });
  const STAGES = Object.freeze({ "melanoma-in-situ": t("In situ", "In situ", "In situ"), "stage-ia": t("Stage IA", "Evre IA", "Stadium IA"), "stage-ib-iib": t("Stage IB–IIB", "Evre IB–IIB", "Stadium IB–IIB"), "stage-iic-iv-r0": t("Stage IIC–IV", "Evre IIC–IV", "Stadium IIC–IV") });

  const api = Object.freeze({ reviewStatus: "clinician review required", updated: "2026-12-28", IMAGES, SOURCES, GALLERY, SPECIFIC, SENSITIVE, MIMICS, QUIZ, STEPS, ABCDE, UI, SECTIONS, MORE, MODALITIES, STAGES });
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.DOCUTIS_MELANOMA_PAGE = api;
}());
