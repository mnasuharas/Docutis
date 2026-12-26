/* Clinical Reasoning Quality Pilot (Phase 2.2 — Task 5)
   10 representative melanoma / melanocytic cases from CLINICAL_REVIEW_BACKLOG.md (51-case queue).
   STRICT GOVERNANCE:
   - All new synthesis is marked as unreviewed educational draft (reviewStatus: "clinician review required").
   - Every statement carries an explicit provenance tier:
     "source_documented" | "clinician_reviewed" | "draft_observation" | "disease_level" | "unavailable"
   - Zero items are marked "clinician_reviewed" until an authorized human clinician reviews and approves them. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_REASONING_PILOT = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function () {
  "use strict";

  const PROVENANCE_TIERS = Object.freeze({
    source_documented: {
      en: "Source-documented finding",
      tr: "Kaynakta belgelenmiş bulgu",
      de: "In der Quelle dokumentiert"
    },
    clinician_reviewed: {
      en: "Clinician-reviewed finding",
      tr: "Hekim tarafından incelenmiş bulgu",
      de: "Ärztlich geprüfter Befund"
    },
    draft_observation: {
      en: "Draft educational synthesis (unreviewed)",
      tr: "Eğitim amaçlı yorum (henüz incelenmedi)",
      de: "Didaktische Einordnung (ungeprüft)"
    },
    disease_level: {
      en: "General disease-level knowledge",
      tr: "Hastalığa ilişkin genel bilgi",
      de: "Allgemeines Krankheitswissen"
    },
    unavailable: {
      en: "Unavailable in current record",
      tr: "Mevcut kayıtta yok",
      de: "Im aktuellen Datensatz nicht verfügbar"
    }
  });

  const RECORDS = [
    {
      caseId: "case-g18-01", diagnosisLabel: "Cutaneous melanoma", modality: "clinical-only",
      confirmationMethod: "source_dataset_diagnosis", histopathologySource: null,
      imageIds: ["img-g18-01"],
      observationIds: ["obs-g18-01a","obs-g18-01b","obs-g18-01c"]
    },
    {
      caseId: "case-g18-06", diagnosisLabel: "Superficial spreading melanoma with a contiguous nodule", modality: "clinical-only",
      confirmationMethod: "source_dataset_diagnosis", histopathologySource: null,
      imageIds: ["img-g18-06"],
      observationIds: ["obs-g18-06a","obs-g18-06b","obs-g18-06c"]
    },
    {
      caseId: "case-g18-07", diagnosisLabel: "Superficial spreading melanoma arising from a dysplastic nevus", modality: "clinical-only",
      confirmationMethod: "source_dataset_diagnosis", histopathologySource: null,
      imageIds: ["img-g18-07"],
      observationIds: ["obs-g18-07a","obs-g18-07b","obs-g18-07c"]
    },
    {
      caseId: "case-b20261202-01", diagnosisLabel: "Lentigo maligna (melanoma in situ)", modality: "clinical+dermoscopy",
      confirmationMethod: "histopathology", histopathologySource: "case_text",
      imageIds: ["img-b20261202-01a","img-b20261202-01b"],
      observationIds: ["obs-b20261202-01a","obs-b20261202-01b"]
    },
    {
      caseId: "case-b20261202-03", diagnosisLabel: "Melanoma in situ", modality: "clinical+dermoscopy",
      confirmationMethod: "histopathology", histopathologySource: "case_text",
      imageIds: ["img-b20261202-03a","img-b20261202-03b"],
      observationIds: ["obs-b20261202-03a","obs-b20261202-03b"]
    },
    {
      caseId: "case-b20261202-04", diagnosisLabel: "Invasive cutaneous melanoma", modality: "clinical+dermoscopy",
      confirmationMethod: "histopathology", histopathologySource: "case_text",
      imageIds: ["img-b20261202-04a","img-b20261202-04b"],
      observationIds: ["obs-b20261202-04a","obs-b20261202-04b"]
    },
    {
      caseId: "case-b20261202-11", diagnosisLabel: "Acral melanoma in situ", modality: "clinical+dermoscopy",
      confirmationMethod: "histopathology", histopathologySource: "case_text",
      imageIds: ["img-b20261202-11a","img-b20261202-11b"],
      observationIds: ["obs-b20261202-11a","obs-b20261202-11b"]
    },
    {
      caseId: "case-b20261203-01", diagnosisLabel: "Subungual melanoma in situ", modality: "clinical+dermoscopy",
      confirmationMethod: "histopathology", histopathologySource: "case_text",
      imageIds: ["img-b20261203-01a","img-b20261203-01b"],
      observationIds: ["obs-b20261203-01-clinical","obs-b20261203-01-dermoscopy"]
    },
    {
      caseId: "case-b20261203-09", diagnosisLabel: "Melanoma, subtype not specified", modality: "clinical+dermoscopy",
      confirmationMethod: "histopathology", histopathologySource: "dataset_metadata",
      imageIds: ["img-b20261203-09-clinical","img-b20261203-09-dermoscopy"],
      observationIds: ["obs-b20261203-09-clinical","obs-b20261203-09-dermoscopy"]
    },
    {
      caseId: "case-s20261204-01", diagnosisLabel: "Cutaneous melanoma", modality: "clinical+dermoscopy",
      confirmationMethod: "histopathology", histopathologySource: "dataset_metadata",
      imageIds: ["img-s20261204-01-clinical","img-s20261204-01-dermoscopy"],
      observationIds: ["obs-s20261204-01-clinical","obs-s20261204-01-dermoscopy"]
    }
  ];

  const QUESTIONS = {
    whySupported: ["What is the basis for the recorded diagnosis?", "Kayıtlı tanı neye dayanıyor?", "Worauf beruht die dokumentierte Diagnose?"],
    whyAlternativesLessLikely: ["How do the alternatives compare?", "Ayırıcı tanıda nelere dikkat edilmeli?", "Was ist bei der Differenzialdiagnose zu beachten?"],
    mostUsefulFindings: ["Which findings are most useful?", "Hangi bulgular yol gösteriyor?", "Welche Befunde sind besonders hilfreich?"],
    nonSpecificFindings: ["Which findings are non-specific?", "Hangi bulgular özgül değil?", "Welche Befunde sind unspezifisch?"],
    cannotBeDetermined: ["What cannot be determined from the images?", "Görüntülerden hangi sonuçlar çıkarılamaz?", "Was lässt sich anhand der Bilder nicht beurteilen?"],
    additionalExamNeeded: ["What other information matters?", "Hangi ek bilgiler önemli?", "Welche weiteren Angaben sind wichtig?"]
  };

  // Evidence keys refer to fields of the enclosing case, never to a different lesion.
  // The case-level IDs above pin the exact image set and the observations being translated.
  const source = (text, tr, de, evidence = ["diagnosticGroundTruth"]) => ({ tier: "source_documented", text, tr, de, evidence });
  const observation = (text, tr, de) => ({ tier: "draft_observation", text, tr, de, evidence: ["observations"] });
  const comparison = (text, tr, de) => ({ tier: "draft_observation", text, tr, de, evidence: ["observations", "differentials"] });
  const missing = (text, tr, de) => ({ tier: "unavailable", text, tr, de, evidence: ["diagnosticGroundTruth", "images"] });

  const ANSWERS = {
    "case-g18-01": {
      whySupported: [source(
        "The NCI catalogue describes an asymmetric cutaneous melanoma. The caption does not specify histological confirmation.",
        "NCI kataloğunda lezyon asimetrik kutanöz melanom olarak tanımlanıyor. Görsel açıklamasında histolojik doğrulamadan söz edilmiyor.",
        "Der NCI-Katalog beschreibt ein asymmetrisches kutanes Melanom. Die Bildlegende enthält keine Angabe zur histologischen Sicherung.")],
      whyAlternativesLessLikely: [comparison(
        "The asymmetric elevation draws attention, but the clinical photograph alone cannot exclude a pigmented keratinocyte tumour.",
        "Kabarıklığın asimetrik olması dikkat çekiyor. Klinik fotoğraf tek başına pigmente keratinositik bir tümörü dışlamaya yetmiyor.",
        "Die unterschiedlich starke Erhabenheit fällt auf. Ein pigmentierter keratinozytärer Tumor lässt sich klinisch anhand dieses Fotos nicht ausschließen.")],
      mostUsefulFindings: [observation(
        "One side of the dark brown to black lesion appears thicker than the other. No measurement was taken from the scale at the lower edge.",
        "Koyu kahverengi ile siyah arasındaki lezyonun bir yarısı diğerinden kalın görünüyor. Alt kenardaki cetvelden ölçüm yapılmamış.",
        "Eine Hälfte der dunkelbraunen bis schwarzen Läsion wirkt dicker als die andere. Am Maßstab am unteren Bildrand wurde kein Messwert abgelesen.")],
      nonSpecificFindings: [comparison(
        "The intensity of the dark colour alone does not establish bleeding within a benign lesion.",
        "Rengin koyuluğu tek başına iyi huylu bir lezyon içinde kanama olduğunu göstermez.",
        "Die dunkle Farbe allein belegt keine Einblutung in eine gutartige Läsion.")],
      cannotBeDetermined: [missing(
        "Neither Breslow thickness nor histological subtype can be read from this clinical photograph.",
        "Bu klinik fotoğraftan Breslow kalınlığı veya histolojik alt tip belirlenemez.",
        "Aus dem klinischen Foto lassen sich weder die Breslow-Tumordicke noch der histologische Subtyp ableiten.")],
      additionalExamNeeded: [missing(
        "No dermoscopic image or biopsy report is available for comparison.",
        "Karşılaştırma için dermoskopi görüntüsü veya biyopsi raporu bulunmuyor.",
        "Zum Abgleich liegen weder eine dermatoskopische Aufnahme noch ein Biopsiebefund vor.")]
    },
    "case-g18-06": {
      whySupported: [source(
        "The NCI caption describes superficial spreading melanoma with a contiguous amelanotic nodule. It does not cite a pathology report.",
        "NCI görsel açıklamasında bitişiğinde amelanotik bir nodül bulunan yüzeyel yayılan melanom tarif ediliyor. Patoloji raporuna atıf yok.",
        "Die NCI-Bildlegende beschreibt ein superfiziell spreitendes Melanom mit angrenzendem amelanotischem Knoten. Sie nennt keinen histologischen Befund.")],
      whyAlternativesLessLikely: [comparison(
        "When considering a separate angioma, note that the nodule directly abuts the pigmented macule. Contact alone cannot establish a common origin.",
        "Ayrı bir anjiyom olasılığını değerlendirirken nodülün pigmente maküle bitişik olduğuna dikkat edin. Bitişik olmaları tek başına ortak kökeni göstermez.",
        "Bei der Frage nach einem eigenständigen Angiom fällt auf, dass der Knoten direkt an die pigmentierte Makula grenzt. Die Nachbarschaft allein belegt keinen gemeinsamen Ursprung.")],
      mostUsefulFindings: [observation(
        "Clinically, a shiny red nodule is adjacent to a smaller dark brown macule. The black outline is marker ink.",
        "Klinik fotoğrafta parlak kırmızı bir nodülün yanında daha küçük, koyu kahverengi bir makül görülüyor. Siyah çizgi kalemle yapılmış bir işaret.",
        "Klinisch liegt neben einem glänzend roten Knoten eine kleinere dunkelbraune Makula. Die schwarze Umrandung stammt von einem Markierstift.")],
      nonSpecificFindings: [comparison(
        "The reddish nodule alone does not distinguish this lesion from nodular basal cell carcinoma.",
        "Kırmızımsı nodül tek başına bu lezyonu nodüler bazal hücreli karsinomdan ayırt ettirmez.",
        "Der rötliche Knoten allein erlaubt keine Abgrenzung vom nodulären Basalzellkarzinom.")],
      cannotBeDetermined: [missing(
        "The photograph does not establish Breslow thickness or the individual prognosis.",
        "Fotoğraftan Breslow kalınlığı veya hastaya özgü prognoz belirlenemez.",
        "Breslow-Tumordicke und individuelle Prognose lassen sich aus dem Foto nicht ableiten.")],
      additionalExamNeeded: [missing(
        "The record lacks both a histology report and follow-up for this person.",
        "Kayıtta histopatoloji raporu ve hastanın izlem bilgileri bulunmuyor.",
        "Ein histologischer Befund und Angaben zum individuellen Verlauf fehlen.")]
    },
    "case-g18-07": {
      whySupported: [source(
        "The NCI caption describes superficial spreading melanoma arising in a dysplastic nevus. It interprets the grey area as regression.",
        "NCI görsel açıklamasında displastik nevüsten gelişen yüzeyel yayılan melanom tarif ediliyor. Gri alan regresyon olarak yorumlanıyor.",
        "Die NCI-Bildlegende beschreibt ein superfiziell spreitendes Melanom auf dem Boden eines dysplastischen Nävus und deutet das graue Areal als Regression.")],
      whyAlternativesLessLikely: [comparison(
        "To consider melanoma with or without a precursor nevus, examine the flatter component as well. The photograph alone cannot establish the lesion’s origin.",
        "Melanomun bir nevüsten gelişip gelişmediğini değerlendirirken daha düz olan bölüme de bakın. Fotoğraf tek başına lezyonun kökenini göstermez.",
        "Bei der Frage nach einem vorbestehenden Nävus ist auch der flachere Anteil zu beachten. Die Entstehung lässt sich anhand des Fotos allein nicht klären.")],
      mostUsefulFindings: [observation(
        "The printed arrow points to a flatter pink-brown area beside an elevated blue-black area with an uneven edge. Grey is visible at the lower left.",
        "Basılı ok, kenarı düzensiz mavi-siyah kabarıklığın yanındaki daha düz pembe-kahverengi alanı gösteriyor. Sol altta gri bir alan seçiliyor.",
        "Der aufgedruckte Pfeil markiert einen flacheren rosa-braunen Bereich neben einem unregelmäßig begrenzten, erhabenen blauschwarzen Areal. Links unten ist ein grauer Bezirk zu erkennen.")],
      nonSpecificFindings: [comparison(
        "Clinical colour alone cannot exclude pigmented basal cell carcinoma.",
        "Klinik fotoğraftaki renk tek başına pigmente bazal hücreli karsinomu dışlamaz.",
        "Die klinisch sichtbare Farbe allein schließt ein pigmentiertes Basalzellkarzinom nicht aus.")],
      cannotBeDetermined: [missing(
        "This clinical image alone cannot confirm invasion or regression, or assess dermoscopic leaf-like areas.",
        "Bu klinik görüntü tek başına invazyonu veya regresyonu doğrulamaz. Dermoskopik yaprak benzeri alanlar değerlendirilemez.",
        "Das klinische Foto allein belegt weder Invasion noch Regression. Dermatoskopische blattartige Strukturen sind damit nicht beurteilbar.")],
      additionalExamNeeded: [missing(
        "Neither dermoscopy nor a histology report is available to check the caption’s interpretation.",
        "Görsel açıklamasındaki yorumu değerlendirmek için dermoskopi görüntüsü veya histopatoloji raporu bulunmuyor.",
        "Zur Überprüfung der Bildinterpretation fehlen eine dermatoskopische Aufnahme und ein histologischer Befund.")]
    },
    "case-b20261202-01": {
      whySupported: [source(
        "The article reports histological confirmation of lentigo maligna (melanoma in situ) in the cheek lesion, including SOX-10 and MART-1 staining.",
        "Makaleye göre yanaktaki lezyonda SOX-10 ve MART-1 boyamalarını da içeren histopatolojik inceleme lentigo maligna (in situ melanom) tanısını doğrulamış.",
        "Laut Fallbericht wurde die Lentigo maligna (Melanoma in situ) an der Wange histologisch gesichert. Dabei kamen auch SOX-10- und MART-1-Färbungen zum Einsatz.")],
      whyAlternativesLessLikely: [comparison(
        "Compare the faint facial patch with a solar lentigo. The closer view adds fine speckling, but this finding alone does not resolve the differential.",
        "Yüzdeki silik lekeyi solar lentigo ile karşılaştırın. Dermoskopide ince beneklenme seçilse de bu bulgu tek başına ayrım için yeterli değil.",
        "Als Differenzialdiagnose des blassen Gesichtsflecks kommt eine Lentigo solaris infrage. Die dermatoskopisch erkennbare feine Sprenkelung allein klärt die Abgrenzung nicht.")],
      mostUsefulFindings: [observation(
        "Clinically, a faint light-brown patch is visible on the cheek. Dermoscopy shows fine speckling. The purple ink and scale are external markings.",
        "Klinik fotoğrafta yanakta silik, açık kahverengi bir leke görülüyor. Dermoskopide ince beneklenme seçiliyor. Mor mürekkep ve cetvel dışarıdan eklenmiş işaretler.",
        "Klinisch zeigt sich an der Wange ein blasser hellbrauner Fleck, dermatoskopisch eine feine Sprenkelung. Violette Tinte und Maßstab sind externe Markierungen.")],
      nonSpecificFindings: [comparison(
        "A light-brown colour alone does not distinguish lentigo maligna from solar lentigo.",
        "Açık kahverengi renk tek başına lentigo maligna ile solar lentigoyu ayırt ettirmez.",
        "Die hellbraune Farbe allein erlaubt keine Unterscheidung zwischen Lentigo maligna und Lentigo solaris.")],
      cannotBeDetermined: [missing(
        "The images do not show the histological findings. No tissue sections are included.",
        "Görüntüler histopatolojik bulguları göstermiyor. Doku kesitleri kayıtta yer almıyor.",
        "Der histologische Befund ist anhand der Bilder nicht nachvollziehbar. Schnittpräparate liegen nicht vor.")],
      additionalExamNeeded: [source(
        "The case history gives a duration of several months. This information comes from the article.",
        "Makalede aktarılan öyküye göre lezyon birkaç aydır mevcutmuş.",
        "Der im Artikel wiedergegebenen Anamnese zufolge bestand die Läsion seit mehreren Monaten.", ["patientContext.presentationNotes"])]
    },
    "case-b20261202-03": {
      whySupported: [source(
        "The article reports melanoma in situ confined to the epidermis, with no dermal invasion on histology.",
        "Makalede histopatolojik incelemede dermal invazyon saptanmadığı ve melanomun epidermisle sınırlı olduğu (in situ melanom) bildiriliyor.",
        "Der Fallbericht beschreibt histologisch ein auf die Epidermis begrenztes Melanoma in situ ohne dermale Invasion.")],
      whyAlternativesLessLikely: [comparison(
        "Compare the irregular clinical outline and the distribution of dark areas with a melanocytic nevus. Neither finding rules out a nevus.",
        "Klinik fotoğraftaki düzensiz sınırı ve koyu alanların dağılımını melanositik nevüsle karşılaştırın. Bu bulgular nevüsü dışlamaz.",
        "Vergleichen Sie die unregelmäßige Begrenzung und die Verteilung dunkler Areale mit einem melanozytären Nävus. Beide Befunde schließen einen Nävus nicht aus.")],
      mostUsefulFindings: [observation(
        "A small brown-black plaque has an uneven outline on the abdomen. Dermoscopy shows irregular dark areas and a red-brown area below, with scattered white specks.",
        "Karında sınırları düzensiz küçük, kahverengi-siyah bir plak görülüyor. Dermoskopide düzensiz koyu alanlar, altta kırmızı-kahverengi bir bölge ve dağınık beyaz benekler seçiliyor.",
        "Am Bauch zeigt sich eine kleine unregelmäßig begrenzte braunschwarze Plaque. Dermatoskopisch fallen unregelmäßige dunkle Areale, unten ein rotbrauner Bereich und verstreute weiße Sprenkel auf.")],
      nonSpecificFindings: [comparison(
        "Several colours within this plaque do not establish melanoma. The scale and triangle are printed marks.",
        "Plakta birden çok rengin bulunması melanom tanısı koydurmaz. Cetvel ve üçgen basılı işaretlerdir.",
        "Die Mehrfarbigkeit der Plaque allein belegt kein Melanom. Maßstab und Dreieck sind aufgedruckt.")],
      cannotBeDetermined: [missing(
        "The image pair cannot establish whether dermal invasion is present. The histology slide is unavailable.",
        "İki görüntüden dermal invazyon olup olmadığı belirlenemez. Histopatoloji preparatı mevcut değil.",
        "Ob eine dermale Invasion vorliegt, lässt sich am Bildpaar nicht beurteilen. Das histologische Präparat fehlt.")],
      additionalExamNeeded: [source(
        "A change in the lesion was reported in the history. These images represent only one time point.",
        "Öyküde lezyonda değişiklik bildiriliyor. Bu görüntüler yalnızca tek bir zaman noktasını gösteriyor.",
        "In der Anamnese wird eine Veränderung der Läsion beschrieben. Die Bilder zeigen nur einen Zeitpunkt.", ["patientContext.presentationNotes", "images"])]
    },
    "case-b20261202-04": {
      whySupported: [source(
        "The case report describes histologically confirmed invasive melanoma with vertical growth on the scalp.",
        "Olgu sunumuna göre saçlı derideki lezyonda vertikal büyüme gösteren invaziv melanom histopatolojik olarak doğrulanmış.",
        "Der Fallbericht beschreibt ein histologisch gesichertes invasives Melanom mit vertikalem Wachstum an der Kopfhaut.")],
      whyAlternativesLessLikely: [comparison(
        "The authors initially considered seborrhoeic keratosis because the lesion looked stuck on. Compare that impression with the grey-blue centre and pigment concentrated on one side.",
        "Yazarlar deriye yapışmış gibi görünmesi nedeniyle önce seboreik keratoz düşünmüş. Bu izlenimi gri-mavi merkez ve bir tarafta yoğunlaşan pigmentle birlikte değerlendirin.",
        "Der wie aufgeklebt wirkende Befund ließ die Autoren zunächst an eine seborrhoische Keratose denken. Vergleichen Sie diesen Eindruck mit dem graublauen Zentrum und der einseitigen Pigmentverteilung.")],
      mostUsefulFindings: [observation(
        "Hair partly obscures a dark crusted spot clinically. Dermoscopy shows a grey-blue centre, brown pigment on one side and reddish-brown crust nearby.",
        "Klinik fotoğrafta saçlar koyu renkli, krutlu lezyonu kısmen örtüyor. Dermoskopide gri-mavi bir merkez, bir yanda kahverengi pigment ve yakınında kırmızımsı kahverengi krut seçiliyor.",
        "Klinisch verdecken Haare teilweise einen dunklen verkrusteten Fleck. Dermatoskopisch zeigen sich ein graublaues Zentrum, seitlich braunes Pigment und daneben eine rotbraune Kruste.")],
      nonSpecificFindings: [comparison(
        "The crust alone does not resolve the diagnosis. The circle, arrows, chevrons and scale are printed markings.",
        "Krut tek başına tanı koydurmaz. Daire, oklar, köşeli işaretler ve cetvel basılı işaretlerdir.",
        "Die Kruste allein klärt die Diagnose nicht. Kreis, Pfeile, Winkelzeichen und Maßstab sind aufgedruckt.")],
      cannotBeDetermined: [missing(
        "Breslow thickness and Clark level cannot be measured from either image. No histology slide is provided.",
        "Breslow kalınlığı ve Clark düzeyi bu görüntülerden belirlenemez. Histopatoloji preparatı paylaşılmamış.",
        "Breslow-Tumordicke und Clark-Level lassen sich aus diesen Bildern nicht bestimmen. Das histologische Präparat liegt nicht vor.")],
      additionalExamNeeded: [source(
        "The case history describes a symptom-free lesion present for six months.",
        "Olgu öyküsüne göre lezyon altı aydır varmış ve yakınmaya yol açmamış.",
        "Anamnestisch bestand die symptomlose Läsion seit sechs Monaten.", ["patientContext.presentationNotes"])]
    },
    "case-b20261202-11": {
      whySupported: [source(
        "The article reports residual acral melanoma in situ on histology of the plantar macule.",
        "Makaleye göre ayak tabanındaki makülün histopatolojik incelemesinde rezidüel akral in situ melanom saptanmış.",
        "Im Fallbericht wird histologisch ein residuelles akrales Melanoma in situ in der plantaren Makula beschrieben.")],
      whyAlternativesLessLikely: [comparison(
        "The dots can look orderly, as in an acral melanocytic nevus. Their relationship to the skin ridges is too unclear to settle the distinction.",
        "Noktalar akral melanositik nevüsteki gibi düzenli görünebilir. Deri sırtlarıyla ilişkileri ayrım yapmaya yetecek kadar net değil.",
        "Die Punkte können wie bei einem akralen melanozytären Nävus geordnet wirken. Ihre Lage zu den Hautleisten ist für eine Abgrenzung zu undeutlich.")],
      mostUsefulFindings: [observation(
        "Clinically, a small brown macule lies beside a pale scar on the sole. Dermoscopy shows small dark brown dots on ridged skin.",
        "Klinik fotoğrafta ayak tabanında açık renkli bir skarın yanında küçük kahverengi bir makül görülüyor. Dermoskopide deri çizgileri ve küçük koyu kahverengi noktalar seçiliyor.",
        "Klinisch liegt an der Fußsohle eine kleine braune Makula neben einer hellen Narbe. Dermatoskopisch zeigen sich kleine dunkelbraune Punkte auf der Leistenhaut.")],
      nonSpecificFindings: [comparison(
        "The presence of dark dots alone is not diagnostic of melanoma.",
        "Koyu renkli noktalar tek başına melanom tanısı koydurmaz.",
        "Dunkle Punkte allein belegen kein Melanom.")],
      cannotBeDetermined: [missing(
        "No reliable ridge pattern can be identified in this image. Histological sections are unavailable.",
        "Bu görüntüde sırt paterni güvenilir biçimde tanımlanamıyor. Histopatolojik kesitler mevcut değil.",
        "Ein Leistenmuster lässt sich hier nicht sicher bestimmen. Histologische Schnitte liegen nicht vor.")],
      additionalExamNeeded: [source(
        "These images preceded topical treatment. The article reports persistent in situ disease in a later punch biopsy.",
        "Görüntüler topikal tedaviden önce çekilmiş. Makalede daha sonraki punch biyopside in situ hastalığın sürdüğü bildiriliyor.",
        "Die Bilder entstanden vor der Lokaltherapie. Laut Artikel zeigte eine spätere Stanzbiopsie weiterhin ein Melanoma in situ.", ["diagnosticGroundTruth", "patientContext.presentationNotes"])]
    },
    "case-b20261203-01": {
      whySupported: [source(
        "The article reports subungual melanoma in situ on biopsy. The authors localize most of the histological atypia to the nail fold.",
        "Makalede biyopside subungual in situ melanom saptandığı bildiriliyor. Yazarlara göre histolojik atipi ağırlıklı olarak tırnak kıvrımında.",
        "Laut Artikel ergab die Biopsie ein subunguales Melanoma in situ. Die histologischen Atypien lagen nach Angaben der Autoren überwiegend im Nagelfalz.")],
      whyAlternativesLessLikely: [comparison(
        "When considering a nail matrix nevus, look beyond the band to the adjacent pigment on the nail fold. The image does not resolve the differential.",
        "Tırnak matriksi nevüsünü değerlendirirken bandın yanı sıra komşu tırnak kıvrımındaki pigmente de bakın. Görüntü kesin ayrım sağlamıyor.",
        "Achten Sie bei der Frage nach einem Nagelmatrixnävus neben dem Streifen auch auf das Pigment am angrenzenden Nagelfalz. Das Bild allein klärt die Differenzialdiagnose nicht.")],
      mostUsefulFindings: [observation(
        "Clinically, a brown patch by the proximal nail fold touches a darker streak in the nail plate. Dermoscopy shows uneven light and dark brown pigmentation extending across the junction.",
        "Klinik fotoğrafta proksimal tırnak kıvrımı yanındaki kahverengi leke, tırnak plağındaki daha koyu banda bitişik. Dermoskopide kıvrım ile plak arasında devamlılık gösteren açık ve koyu kahverengi pigment düzensiz dağılmış.",
        "Klinisch grenzt ein brauner Fleck am proximalen Nagelfalz an einen dunkleren Streifen der Nagelplatte. Dermatoskopisch geht die ungleichmäßige hell- und dunkelbraune Pigmentierung des Falzes in die der Platte über.")],
      nonSpecificFindings: [comparison(
        "A pigmented nail band alone does not distinguish a matrix nevus from melanoma.",
        "Tırnaktaki pigmente bant tek başına matriks nevüsü ile melanomu ayırt ettirmez.",
        "Ein pigmentierter Nagelstreifen allein erlaubt keine Abgrenzung zwischen Matrixnävus und Melanom.")],
      cannotBeDetermined: [missing(
        "The distribution of cellular atypia cannot be read from these photographs.",
        "Hücresel atipinin dağılımı bu fotoğraflardan belirlenemez.",
        "Die Verteilung der Zellatypien ist auf diesen Fotos nicht beurteilbar.")],
      additionalExamNeeded: [missing(
        "Optical coherence tomography images are not part of this exercise.",
        "Bu alıştırmada optik koherens tomografi görüntüleri yer almıyor.",
        "Aufnahmen der optischen Kohärenztomografie sind in dieser Übung nicht enthalten.")]
    },
    "case-b20261203-09": {
      whySupported: [source(
        "The ISIC records link both images to the same lesion and list melanoma confirmed by histopathology. They do not specify the subtype.",
        "ISIC kayıtları her iki görüntüyü aynı lezyonla ilişkilendiriyor ve melanom tanısının histopatolojik olarak doğrulandığını belirtiyor. Alt tip belirtilmemiş.",
        "Die ISIC-Datensätze ordnen beide Bilder derselben Läsion zu und nennen ein histologisch gesichertes Melanom ohne Angabe des Subtyps.")],
      whyAlternativesLessLikely: [comparison(
        "In the comparison with pigmented basal cell carcinoma, examine the overall asymmetry and distribution of dark areas. These findings do not exclude either diagnosis.",
        "Pigmente bazal hücreli karsinomla karşılaştırırken genel asimetriye ve koyu alanların dağılımına bakın. Bu bulgular iki tanıdan birini dışlamaya yetmez.",
        "Achten Sie beim Vergleich mit einem pigmentierten Basalzellkarzinom auf die Asymmetrie und die Verteilung dunkler Areale. Diese Befunde schließen keine der beiden Diagnosen aus.")],
      mostUsefulFindings: [observation(
        "Clinically, uneven dark areas curve around a paler area on the back. Dermoscopy shows irregular dark areas among blue-grey, brown and pink tones.",
        "Klinik fotoğrafta sırttaki düzensiz koyu alanlar daha açık bir alanın çevresinde kıvrılıyor. Dermoskopide mavi-gri, kahverengi ve pembe tonlar arasında düzensiz koyu alanlar seçiliyor.",
        "Klinisch ziehen sich ungleichmäßige dunkle Areale um einen helleren Bezirk am Rücken. Dermatoskopisch zeigen sich unregelmäßige dunkle Areale zwischen blaugrauen, braunen und rosafarbenen Anteilen.")],
      nonSpecificFindings: [comparison(
        "The blue-grey colour alone cannot distinguish these lesions.",
        "Mavi-gri renk tek başına bu lezyonları ayırt ettirmez.",
        "Die blaugraue Farbe allein ermöglicht keine Unterscheidung der Läsionen.")],
      cannotBeDetermined: [missing(
        "A single pair of images cannot establish change over time or the histological subtype.",
        "Tek bir görüntü çifti zaman içindeki değişimi veya histolojik alt tipi göstermez.",
        "An einem einzelnen Bildpaar lassen sich weder der zeitliche Verlauf noch der histologische Subtyp ablesen.")],
      additionalExamNeeded: [missing(
        "The histopathology report and slides are unavailable for independent assessment.",
        "Bağımsız değerlendirme için histopatoloji raporu ve preparatlar mevcut değil.",
        "Für eine unabhängige Beurteilung fehlen der histologische Befundbericht und die Schnittpräparate.")]
    },
    "case-s20261204-01": {
      whySupported: [source(
        "The matching ISIC records identify cutaneous melanoma in the same lesion and list histopathology as the confirmation method.",
        "Birbiriyle eşleşen ISIC kayıtları aynı lezyon için kutanöz melanom tanısını ve doğrulama yöntemi olarak histopatolojiyi bildiriyor.",
        "Die übereinstimmenden ISIC-Datensätze nennen für dieselbe Läsion ein kutanes Melanom und als Sicherungsmethode die Histopathologie.")],
      whyAlternativesLessLikely: [comparison(
        "Compare the compact asymmetric blotch with the broader tan plaque in the seborrhoeic keratosis example. This difference describes the examples and cannot exclude keratosis.",
        "Sınırlı bir alandaki asimetrik pigment lekesini seboreik keratoz örneğindeki daha geniş, açık kahverengi plakla karşılaştırın. İki örnek arasındaki bu fark keratozu dışlamaz.",
        "Vergleichen Sie den kompakten asymmetrischen Pigmentfleck mit der breiteren hellbraunen Plaque im Beispiel der seborrhoischen Keratose. Dieser Unterschied zwischen den Beispielen schließt eine Keratose nicht aus.")],
      mostUsefulFindings: [observation(
        "Clinically, a small grey-brown spot is inconspicuous on sun-damaged back skin. Polarized dermoscopy shows a central asymmetric brown-grey blotch with a darker focus.",
        "Sırttaki güneş hasarlı deride küçük gri-kahverengi leke klinik fotoğrafta güç seçiliyor. Polarize dermoskopide merkezde daha koyu bir odak içeren asimetrik kahverengi-gri bir pigment lekesi görülüyor.",
        "Klinisch fällt der kleine graubraune Fleck auf lichtgeschädigter Rückenhaut kaum auf. Die polarisierte Dermatoskopie zeigt zentral einen asymmetrischen braungrauen Pigmentfleck mit einem dunkleren Fokus.")],
      nonSpecificFindings: [comparison(
        "Small size alone does not exclude melanoma in this example.",
        "Bu örnekte lezyonun küçük olması tek başına melanomu dışlamaz.",
        "Die geringe Größe allein schließt in diesem Beispiel ein Melanom nicht aus.")],
      cannotBeDetermined: [missing(
        "Neither histological subtype nor Breslow thickness can be inferred from these photographs.",
        "Bu fotoğraflardan histolojik alt tip veya Breslow kalınlığı belirlenemez.",
        "Histologischer Subtyp und Breslow-Tumordicke lassen sich aus diesen Fotos nicht ableiten.")],
      additionalExamNeeded: [missing(
        "The dataset does not provide a pathology report or tissue sections for comparison.",
        "Veri kümesinde karşılaştırma için patoloji raporu veya doku kesiti yok.",
        "Der Datensatz enthält weder einen histologischen Befundbericht noch Schnittpräparate zum Abgleich.")]
    }
  };

  const CASES = RECORDS.map(record => ({
    ...record,
    contentVersion: 2,
    reviewStatus: "clinician review required",
    clinicalReview: null,
    provenance: "ai-draft-awaiting-clinician-review",
    ...ANSWERS[record.caseId]
  }));
  const BY_ID = new Map(CASES.map(c => [c.caseId, c]));

  function getSections(caseId, lang = "en") {
    const entry = BY_ID.get(caseId);
    if (!entry) return [];
    const index = lang === "tr" ? 1 : lang === "de" ? 2 : 0;
    return Object.entries(QUESTIONS).map(([field, labels]) => ({
      field,
      heading: labels[index],
      items: entry[field].map(item => ({ tier: item.tier, text: index ? item[lang] : item.text }))
    }));
  }

  return {
    schemaVersion: "docutis-reasoning-pilot-v1",
    reviewStatus: "clinician review required",
    clinicalReview: null,
    provenance: "ai-draft-awaiting-clinician-review",
    provenanceTiers: PROVENANCE_TIERS,
    cases: CASES,
    getSections,
    getByCaseId(caseId) {
      return BY_ID.get(caseId) || null;
    }
  };
});
