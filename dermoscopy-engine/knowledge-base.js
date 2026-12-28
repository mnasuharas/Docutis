/* Supplementary dermoscopic knowledge base for education.
   It extends pattern-data.js and never copies its records: `canonicalId` points to the existing pattern.
   Every entry describes literature (evidence level 1) or a diagnosis association (level 2).
   Nothing here says that a structure is present in a case or an image.
   Educational draft. Clinician review required. */
(function (root) {
  "use strict";
  const REVIEW = "clinician review required";
  const LANGS = Object.freeze(["en", "tr", "de"]);
  const t = (en, tr, de) => Object.freeze({ en, tr, de });
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };

  const FAMILIES = freeze({
    network: t("Pigment network", "Pigment ağı", "Pigmentnetz"),
    lines: t("Lines", "Çizgiler", "Linien"),
    pseudopods: t("Pseudopods", "Psödopodlar", "Pseudopodien"),
    dots: t("Dots", "Noktalar", "Punkte"),
    globules: t("Globules and clods", "Globüller ve kümeler", "Globuli und Schollen"),
    structureless: t("Structureless areas", "Yapısız alanlar", "Strukturlose Areale"),
    white: t("White structures", "Beyaz yapılar", "Weiße Strukturen"),
    vessels: t("Vessels", "Damarlar", "Gefäße"),
    bcc: t("Pigmented nests and related structures", "Pigmentli yuvalar ve ilişkili yapılar", "Pigmentierte Nester und verwandte Strukturen"),
    surface: t("Surface defects", "Yüzey kayıpları", "Oberflächendefekte"),
    keratin: t("Keratin-related structures", "Keratinle ilişkili yapılar", "Keratinassoziierte Strukturen"),
    border: t("Border", "Kenar", "Rand"),
    facial: t("Facial skin", "Yüz derisi", "Gesichtshaut"),
    acral: t("Palms and soles", "Avuç içi ve ayak tabanı", "Handflächen und Fußsohlen"),
    nail: t("Nail unit", "Tırnak ünitesi", "Nageleinheit"),
    mucosal: t("Mucosa", "Mukoza", "Schleimhaut")
  });

  const LOCATIONS = freeze({
    trunk_extremity: t("Trunk and limbs", "Gövde ve ekstremiteler", "Stamm und Extremitäten"),
    face: t("Face", "Yüz", "Gesicht"),
    scalp: t("Scalp", "Saçlı deri", "Kopfhaut"),
    acral: t("Palms and soles", "Avuç içi ve ayak tabanı", "Handflächen und Fußsohlen"),
    nail: t("Nail unit", "Tırnak ünitesi", "Nageleinheit"),
    mucosa: t("Mucosa", "Mukoza", "Schleimhaut"),
    any: t("Any site", "Tüm bölgeler", "Jede Lokalisation")
  });

  const WHERE = freeze({
    whole: t("Across the whole lesion", "Lezyonun tümünde", "In der gesamten Läsion"),
    centre: t("In the center", "Merkezde", "Im Zentrum"),
    periphery: t("Along the edge", "Kenar boyunca", "Entlang des Randes"),
    within: t("Anywhere inside the lesion", "Lezyon içinde herhangi bir yerde", "An beliebiger Stelle in der Läsion"),
    network_lines: t("On the network lines", "Ağ çizgilerinin üzerinde", "Auf den Netzlinien"),
    follicles: t("At the follicular openings", "Folikül açıklıklarında", "An den Follikelöffnungen"),
    ridges_furrows: t("On the ridges and furrows of palm or sole skin", "Avuç içi veya ayak tabanının sırt ve oluklarında", "Auf Leisten und Furchen von Handfläche oder Fußsohle"),
    nail_plate: t("In the nail plate", "Tırnak plağında", "In der Nagelplatte"),
    nail_fold: t("On the nail folds and cuticle", "Tırnak kıvrımları ve kütikülde", "An Nagelfalz und Kutikula"),
    surface: t("On the surface of the lesion", "Lezyon yüzeyinde", "An der Oberfläche der Läsion"),
    raised: t("In raised parts", "Kabarık bölümlerde", "In erhabenen Anteilen")
  });

  // diseaseId points to an existing data.js or case record topic where one exists.
  const D = (en, tr, de, diseaseId) => ({ label: t(en, tr, de), diseaseId: diseaseId || null });
  const DIAGNOSES = freeze({
    melanoma: D("Melanoma", "Melanom", "Melanom", "cutaneous-melanoma"),
    melanoma_in_situ: D("Melanoma in situ", "Melanoma in situ", "Melanoma in situ", "cutaneous-melanoma"),
    amelanotic_melanoma: D("Amelanotic or hypomelanotic melanoma", "Amelanotik veya hipomelanotik melanom", "Amelanotisches oder hypomelanotisches Melanom", "cutaneous-melanoma"),
    melanoma_metastasis: D("Cutaneous melanoma metastasis", "Kutanöz melanom metastazı", "Kutane Melanommetastase"),
    lentigo_maligna: D("Lentigo maligna", "Lentigo maligna", "Lentigo maligna", "lentigo-maligna"),
    acral_melanoma: D("Acral melanoma", "Akral melanom", "Akrales Melanom", "acral-melanoma"),
    nail_melanoma: D("Nail-unit melanoma", "Tırnak ünitesi melanomu", "Melanom der Nageleinheit"),
    mucosal_melanoma: D("Mucosal melanoma", "Mukozal melanom", "Schleimhautmelanom"),
    nevus: D("Melanocytic nevus", "Melanositik nevüs", "Melanozytärer Nävus", "melanocytic-nevus"),
    atypical_nevus: D("Atypical nevus", "Atipik nevüs", "Atypischer Nävus", "melanocytic-nevus"),
    dermal_nevus: D("Dermal nevus", "Dermal nevüs", "Dermaler Nävus", "melanocytic-nevus"),
    spitz_nevus: D("Spitz nevus", "Spitz nevüs", "Spitz-Nävus", "spitz-nevus"),
    reed_nevus: D("Reed nevus", "Reed nevüs", "Reed-Nävus"),
    recurrent_nevus: D("Recurrent nevus", "Nüks nevüs", "Rezidivnävus"),
    blue_nevus: D("Blue nevus", "Mavi nevüs", "Blauer Nävus", "blue-nevus"),
    combined_blue_nevus: D("Combined blue nevus", "Kombine mavi nevüs", "Kombinierter blauer Nävus"),
    acral_nevus: D("Acral nevus", "Akral nevüs", "Akraler Nävus"),
    nail_nevus: D("Nail matrix nevus", "Tırnak matriks nevüsü", "Nagelmatrixnävus"),
    nail_lentigo: D("Nail lentigo", "Tırnak lentigosu", "Nagellentigo"),
    melanocytic_activation: D("Melanocytic activation", "Melanosit aktivasyonu", "Melanozytäre Aktivierung"),
    solar_lentigo: D("Solar lentigo", "Solar lentigo", "Solare Lentigo", "solar-lentigo"),
    seborrheic_keratosis: D("Seborrheic keratosis", "Seboreik keratoz", "Seborrhoische Keratose", "seborrheic-keratosis"),
    lichen_planus_like_keratosis: D("Lichen planus-like keratosis", "Liken planus benzeri keratoz", "Lichen-planus-artige Keratose", "lichen-planus-like-keratosis"),
    actinic_keratosis: D("Actinic keratosis", "Aktinik keratoz", "Aktinische Keratose", "actinic-keratosis"),
    pigmented_actinic_keratosis: D("Pigmented actinic keratosis", "Pigmentli aktinik keratoz", "Pigmentierte aktinische Keratose", "actinic-keratosis"),
    bowen_disease: D("Bowen disease", "Bowen hastalığı", "Morbus Bowen", "squamous-cell-carcinoma-in-situ"),
    squamous_cell_carcinoma: D("Squamous cell carcinoma", "Skuamöz hücreli karsinom", "Plattenepithelkarzinom", "cutaneous-squamous-cell-carcinoma"),
    keratoacanthoma: D("Keratoacanthoma", "Keratoakantom", "Keratoakanthom"),
    basal_cell_carcinoma: D("Basal cell carcinoma", "Bazal hücreli karsinom", "Basalzellkarzinom", "basal-cell-carcinoma"),
    merkel_cell_carcinoma: D("Merkel cell carcinoma", "Merkel hücreli karsinom", "Merkelzellkarzinom"),
    adnexal_tumor: D("Adnexal tumor", "Adneks tümörü", "Adnextumor"),
    cyst: D("Cyst", "Kist", "Zyste"),
    dermatofibroma: D("Dermatofibroma", "Dermatofibrom", "Dermatofibrom", "dermatofibroma"),
    hemangioma: D("Hemangioma", "Hemanjiyom", "Hämangiom"),
    angiokeratoma: D("Angiokeratoma", "Anjiyokeratom", "Angiokeratom", "angiokeratoma"),
    pyogenic_granuloma: D("Pyogenic granuloma", "Piyojenik granülom", "Pyogenes Granulom", "pyogenic-granuloma"),
    sebaceous_hyperplasia: D("Sebaceous hyperplasia", "Sebase hiperplazi", "Talgdrüsenhyperplasie", "sebaceous-hyperplasia"),
    molluscum_contagiosum: D("Molluscum contagiosum", "Molluskum kontagiozum", "Molluscum contagiosum"),
    clear_cell_acanthoma: D("Clear cell acanthoma", "Berrak hücreli akantom", "Klarzellakanthom"),
    viral_wart: D("Viral wart", "Viral siğil", "Virale Warze"),
    subcorneal_hematoma: D("Subcorneal hematoma", "Subkorneal hematom", "Subkorneales Hämatom", "subcorneal-haemorrhage"),
    subungual_hemorrhage: D("Subungual hemorrhage", "Subungual kanama", "Subunguale Blutung", "subungual-haemorrhage"),
    onychomycosis: D("Onychomycosis", "Onikomikoz", "Onychomykose"),
    inflammatory_dermatosis: D("Inflammatory skin disease", "İnflamatuvar deri hastalığı", "Entzündliche Hauterkrankung"),
    scar: D("Scar", "Skar", "Narbe"),
    trauma: D("Injury", "Yaralanma", "Verletzung"),
    sun_damaged_skin: D("Sun-damaged skin", "Güneş hasarlı deri", "Lichtgeschädigte Haut")
  });

  const DIFFICULTY = Object.freeze({ 1: "introductory", 2: "intermediate", 3: "advanced" });
  const structures = [];
  const byId = new Map();
  function S(id, family, d) {
    const consensus = d.refs.includes("kittler-terminology-2016");
    const row = freeze({
      id,
      canonicalId: d.canon ? id : null,
      name: d.n,
      synonyms: d.syn || [],
      descriptiveTerm: d.desc,
      traditionalTerm: d.trad || d.n,
      family,
      anatomicalLocations: d.loc,
      definition: d.def,
      recognition: d.look,
      whereToLook: d.at,
      commonMistake: d.trap,
      similarStructures: d.sim,
      distinguishingFeature: d.diff || null,
      associatedDiagnoses: d.dx,
      limitation: d.lim,
      explanation: d.why ? { text: d.why, status: d.whyStatus || "described", referenceIds: d.whyRefs, scope: "general_textbook_explanation" } : null,
      specificity: d.spec,
      nonSpecific: d.spec === "non_specific",
      polarisedOnly: !!d.polarisedOnly,
      siteFeature: !!d.siteFeature,
      variantOf: d.variantOf || null,
      composedOf: d.composedOf || [],
      // Existing canonical patterns that already include a second structure of this list.
      overlapsWith: d.overlaps || [],
      difficulty: DIFFICULTY[d.lvl],
      referenceIds: d.refs,
      evidenceStatus: d.ev || (consensus && d.refs.length > 1 ? "consensus_and_study" : consensus ? "consensus" : "study"),
      evidenceLevel: 2,
      reviewStatus: REVIEW,
      clinicalReview: null,
      questionEligible: true,
      // Case feedback needs a link from a case record, and those links use canonical pattern ids.
      caseFeedbackEligible: !!d.canon
    });
    if (byId.has(id)) throw new Error("Duplicate structure: " + id);
    structures.push(row);
    byId.set(id, row);
  }

  // ---------------------------------------------------------------- pigment network
  S("typical-pigment-network", "network", {
    n: t("Typical pigment network", "Tipik pigment ağı", "Typisches Pigmentnetz"),
    syn: ["regular pigment network", "delicate network"],
    desc: t("Thin brown reticular lines", "İnce, kahverengi, ağsı çizgiler", "Dünne, braune, retikuläre Linien"),
    loc: ["trunk_extremity"], at: ["whole"],
    def: t("A brown mesh whose lines and holes vary little in color, width and spacing and are spread symmetrically.",
      "Çizgileri ve boşlukları renk, kalınlık ve aralık bakımından pek değişmeyen, simetrik dağılan kahverengi ağ.",
      "Braunes Netz, dessen Linien und Maschen in Farbe, Breite und Abstand kaum schwanken und symmetrisch verteilt sind."),
    look: t("Follow the lines from one side to the other. Width and color should stay almost the same.",
      "Çizgileri bir uçtan diğerine izle. Kalınlık ve renk neredeyse aynı kalmalı.",
      "Folge den Linien von einer Seite zur anderen. Breite und Farbe sollten nahezu gleich bleiben."),
    trap: t("Reading every network as melanocytic. Dermatofibroma and solar lentigo can show one too.",
      "Her ağı melanositik saymak. Dermatofibrom ve solar lentigoda da ağ görülebilir.",
      "Jedes Netz als melanozytär zu deuten. Auch Dermatofibrom und solare Lentigo können eines zeigen."),
    lim: t("Regularity is a judgement, and agreement between readers is limited.",
      "Düzenlilik bir yorumdur ve gözlemciler arası uyum sınırlıdır.",
      "Regelmäßigkeit ist eine Einschätzung, und die Übereinstimmung zwischen Untersuchern ist begrenzt."),
    why: t("The lines follow pigmented rete ridges at the junction. The holes lie over the dermal papillae, where less pigment is in the light path.",
      "Çizgiler dermoepidermal bileşkedeki pigmentli rete uzantılarını izler. Boşluklar, ışık yolunda daha az pigment bulunan dermal papillaların üzerindedir.",
      "Die Linien folgen den pigmentierten Reteleisten an der Junktionszone. Die Maschen liegen über den dermalen Papillen, wo weniger Pigment im Lichtweg liegt."),
    whyRefs: ["marghoob-afp-2013", "dermnet-correlation"],
    sim: ["atypical-pigment-network", "facial-pseudonetwork"], dx: ["nevus", "dermatofibroma", "solar_lentigo"],
    spec: "supportive", lvl: 1, refs: ["kittler-terminology-2016", "zaballos-dermatofibroma-2008", "carrera-criteria-2016"]
  });
  S("atypical-pigment-network", "network", {
    canon: true,
    n: t("Atypical pigment network", "Atipik pigment ağı", "Atypisches Pigmentnetz"),
    syn: ["irregular pigment network"],
    desc: t("Reticular lines, thick or varying in color", "Kalın veya rengi değişen ağsı çizgiler", "Retikuläre Linien, dick oder in der Farbe wechselnd"),
    loc: ["trunk_extremity"], at: ["whole", "periphery"],
    def: t("A brown mesh whose lines vary in color, width or spacing and are spread unevenly across the lesion.",
      "Çizgileri renk, kalınlık veya aralık bakımından değişen ve lezyona eşit dağılmayan kahverengi ağ.",
      "Braunes Netz, dessen Linien in Farbe, Breite oder Abstand wechseln und ungleichmäßig über die Läsion verteilt sind."),
    look: t("Compare two distant fields. Are the lines thicker, darker or broken in one of them?",
      "Birbirinden uzak iki alanı karşılaştır. Birinde çizgiler daha kalın, daha koyu veya kesintili mi?",
      "Vergleiche zwei entfernte Felder. Sind die Linien in einem davon dicker, dunkler oder unterbrochen?"),
    trap: t("Treating atypia of the network as a diagnosis. Atypical nevi show it as well.",
      "Ağdaki atipiyi tanı saymak. Atipik nevüslerde de görülür.",
      "Die Netzatypie als Diagnose zu werten. Auch atypische Nävi zeigen sie."),
    lim: t("Pooled data associate it with melanoma, but reader agreement for this single criterion is poor.",
      "Birleştirilmiş verilerde melanomla ilişkilidir; ancak bu tek ölçüt için gözlemci uyumu düşüktür.",
      "Gepoolte Daten verbinden sie mit dem Melanom, die Übereinstimmung für dieses Einzelkriterium ist aber gering."),
    why: t("Uneven lines can reflect rete ridges widened by melanocytes and heavily pigmented keratinocytes.",
      "Düzensiz çizgiler, melanositlerle genişlemiş rete uzantılarını ve yoğun pigmentli keratinositleri yansıtabilir.",
      "Ungleiche Linien können durch Melanozyten verbreiterte Reteleisten und stark pigmentierte Keratinozyten widerspiegeln."),
    whyRefs: ["rezze-histology-2006", "dermnet-correlation"],
    sim: ["typical-pigment-network", "broadened-pigment-network", "negative-pigment-network"], dx: ["melanoma", "melanoma_in_situ", "atypical_nevus"],
    spec: "supportive", lvl: 2, refs: ["kittler-terminology-2016", "williams-structures-2021", "lallas-mis-2018", "carrera-criteria-2016"]
  });
  S("broadened-pigment-network", "network", {
    variantOf: "atypical-pigment-network",
    n: t("Broadened network", "Kalın çizgili pigment ağı", "Verbreitertes Pigmentnetz"),
    syn: ["thick reticular lines", "broad network lines"],
    desc: t("Thick reticular lines", "Kalın ağsı çizgiler", "Dicke retikuläre Linien"),
    loc: ["trunk_extremity"], at: ["whole", "periphery"],
    def: t("Network lines that are clearly wider than the neighboring lines, usually in one part of the lesion.",
      "Genellikle lezyonun bir bölümünde, komşu çizgilerden belirgin biçimde kalın ağ çizgileri.",
      "Netzlinien, die deutlich breiter sind als die benachbarten, meist in einem Teil der Läsion."),
    look: t("Compare line width with hole size. In thick lines the line takes up more room than the hole.",
      "Çizgi kalınlığını boşlukla karşılaştır. Kalın çizgiler boşluktan daha fazla yer kaplar.",
      "Vergleiche Linienbreite und Maschengröße. Dicke Linien nehmen mehr Raum ein als die Maschen."),
    trap: t("Counting broad lines and atypical network as two separate findings. One is a variant of the other.",
      "Kalın çizgileri ve atipik ağı iki ayrı bulgu saymak. Biri diğerinin alt biçimidir.",
      "Breite Linien und atypisches Netz als zwei Befunde zu zählen. Das eine ist eine Variante des anderen."),
    lim: t("It is one clue of chaos and clues and is read together with asymmetry, not alone.",
      "Kaos ve ipuçları yönteminin ipuçlarından biridir; tek başına değil, asimetriyle birlikte yorumlanır.",
      "Es ist einer der Hinweise bei Chaos and Clues und wird zusammen mit Asymmetrie gelesen, nicht allein."),
    why: t("Wider lines may correspond to rete ridges expanded by melanocytes.",
      "Kalın çizgiler, melanositlerle genişlemiş rete uzantılarına karşılık gelebilir.",
      "Breitere Linien können durch Melanozyten aufgeweiteten Reteleisten entsprechen."),
    whyRefs: ["dermnet-correlation"],
    diff: t("Width is the criterion here; an atypical network may also differ only in color or spacing.",
      "Burada ölçüt kalınlıktır; atipik ağ yalnızca renk veya aralık bakımından da farklı olabilir.",
      "Hier zählt die Breite; ein atypisches Netz kann auch nur in Farbe oder Abstand abweichen."),
    sim: ["atypical-pigment-network"], dx: ["melanoma"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "weber-dermatoscopy-2018"]
  });
  S("negative-pigment-network", "network", {
    n: t("Negative pigment network", "Negatif pigment ağı", "Negatives Pigmentnetz"),
    syn: ["inverse network", "reticular depigmentation"],
    desc: t("Hypopigmented reticular lines around brown clods", "Kahverengi kümeler çevresinde açık renkli ağsı çizgiler", "Hypopigmentierte retikuläre Linien um braune Schollen"),
    loc: ["trunk_extremity"], at: ["whole", "periphery"],
    def: t("Pale, winding, connected lines that surround elongated, curved brown globules.",
      "Uzamış, kıvrık kahverengi globülleri çevreleyen, birbirine bağlı, kıvrımlı açık renkli çizgiler.",
      "Helle, gewundene, verbundene Linien, die längliche, gebogene braune Globuli umgeben."),
    look: t("Ask what is connected. Here the pale lines join up and the brown parts stand apart.",
      "Neyin birbirine bağlı olduğunu sor. Burada açık çizgiler birleşir, kahverengi bölümler ayrı durur.",
      "Frage, was zusammenhängt. Hier verbinden sich die hellen Linien, die braunen Teile stehen einzeln."),
    trap: t("Taking the brown parts for a normal network or the pale lines for shiny white streaks.",
      "Kahverengi bölümleri normal ağ, açık çizgileri parlak beyaz çizgi sanmak.",
      "Die braunen Anteile für ein normales Netz oder die hellen Linien für glänzend weiße Streifen zu halten."),
    lim: t("Seen in melanoma, Spitz nevus, other nevi and dermatofibroma. Uneven, peripheral distribution was more frequent in melanoma.",
      "Melanom, Spitz nevüs, diğer nevüsler ve dermatofibromda görülür. Düzensiz ve periferik dağılım melanomda daha sıktı.",
      "Kommt bei Melanom, Spitz-Nävus, anderen Nävi und Dermatofibrom vor. Eine unregelmäßige, periphere Verteilung war beim Melanom häufiger."),
    why: t("The exact correlate is unknown. Bridging rete ridges or large nests that compress the ridges have been proposed.",
      "Kesin karşılığı bilinmiyor. Rete uzantılarının köprüleşmesi veya bunları sıkıştıran büyük yuvalar öne sürülmüştür.",
      "Das genaue Korrelat ist unbekannt. Vermutet werden brückenbildende Reteleisten oder große Nester, die sie zusammendrücken."),
    whyStatus: "uncertain", whyRefs: ["marghoob-afp-2013"],
    sim: ["typical-pigment-network", "shiny-white-streaks"], dx: ["melanoma", "spitz_nevus", "dermatofibroma", "nevus"],
    spec: "supportive", lvl: 3, refs: ["pizzichetta-negative-network-2013", "kittler-terminology-2016"]
  });
  S("abrupt-network-termination", "network", {
    n: t("Abrupt network termination", "Pigment ağının ani sonlanması", "Abrupter Netzabbruch"),
    syn: ["network with sharp margins", "sharp network cut-off"],
    desc: t("Reticular lines ending sharply at the edge", "Kenarda keskin biten ağsı çizgiler", "Am Rand scharf endende retikuläre Linien"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("A pigment network that stops suddenly at part of the border instead of fading out.",
      "Kenarın bir bölümünde solarak değil, aniden biten pigment ağı.",
      "Pigmentnetz, das an einem Teil des Randes plötzlich endet, statt auszulaufen."),
    look: t("Go round the whole edge. Note where the lines fade and where they stop.",
      "Tüm kenarı dolaş. Çizgilerin nerede solduğunu, nerede kesildiğini not et.",
      "Gehe den gesamten Rand ab. Notiere, wo die Linien ausbleichen und wo sie abbrechen."),
    trap: t("Mistaking the edge of the picture or a pressure artefact for a lesion border.",
      "Görüntü kenarını veya bası artefaktını lezyon sınırı sanmak.",
      "Den Bildrand oder ein Druckartefakt für die Läsionsgrenze zu halten."),
    lim: t("Supported mainly by one comparison of atypical nevi and thin melanomas.",
      "Dayanağı başlıca atipik nevüs ile ince melanomu karşılaştıran tek bir çalışmadır.",
      "Hauptsächlich durch einen Vergleich atypischer Nävi mit dünnen Melanomen gestützt."),
    diff: t("The network itself can be regular; only its ending is sharp.",
      "Ağın kendisi düzenli olabilir; keskin olan yalnızca bitişidir.",
      "Das Netz selbst kann regelmäßig sein; nur sein Ende ist scharf."),
    sim: ["atypical-pigment-network"], dx: ["melanoma"], spec: "supportive", lvl: 2, ev: "study",
    refs: ["annessi-algorithms-2007"]
  });
  S("facial-pseudonetwork", "network", {
    canon: true, siteFeature: true,
    n: t("Facial pseudo-network", "Yüzde psödoağ", "Pseudonetz im Gesicht"),
    syn: ["pseudonetwork"],
    desc: t("Brown structureless area interrupted by follicular openings", "Folikül açıklıklarıyla kesilen kahverengi yapısız alan", "Braunes strukturloses Areal, unterbrochen von Follikelöffnungen"),
    loc: ["face"], at: ["follicles"],
    def: t("Even facial pigment broken up by pale follicular openings, so that it resembles a net.",
      "Açık renkli folikül açıklıklarıyla kesildiği için ağa benzeyen düz yüz pigmenti.",
      "Flächiges Pigment im Gesicht, das durch helle Follikelöffnungen unterbrochen wird und netzartig wirkt."),
    look: t("Check the holes. Round openings of similar size, some with a hair, are follicles.",
      "Boşluklara bak. Benzer büyüklükte, bazılarında kıl bulunan yuvarlak açıklıklar foliküldür.",
      "Prüfe die Löcher. Runde, ähnlich große Öffnungen, teils mit Haar, sind Follikel."),
    trap: t("Calling it a melanocytic network. It is a feature of the site.",
      "Bunu melanositik ağ olarak adlandırmak. Bu, bölgeye ait bir özelliktir.",
      "Es als melanozytäres Netz zu bezeichnen. Es ist ein Merkmal der Lokalisation."),
    lim: t("Non-specific: seen in solar lentigo, pigmented actinic keratosis and lentigo maligna alike.",
      "Özgül değildir: solar lentigo, pigmentli aktinik keratoz ve lentigo malignada görülebilir.",
      "Unspezifisch: bei solarer Lentigo, pigmentierter aktinischer Keratose und Lentigo maligna gleichermaßen möglich."),
    why: t("Facial rete ridges are flat, so pigment does not form a true mesh. The follicular openings make the gaps.",
      "Yüzde rete uzantıları düzdür; pigment gerçek bir ağ oluşturmaz. Boşlukları folikül açıklıkları yapar.",
      "Im Gesicht sind die Reteleisten flach, daher bildet Pigment kein echtes Netz. Die Lücken stammen von Follikelöffnungen."),
    whyRefs: ["marghoob-afp-2013", "dermnet-correlation"],
    sim: ["typical-pigment-network", "strawberry-pattern"], dx: ["solar_lentigo", "pigmented_actinic_keratosis", "lentigo_maligna"],
    spec: "non_specific", lvl: 1, refs: ["kittler-terminology-2016", "carvalho-facial-2015", "akay-pak-2010"]
  });
  // ---------------------------------------------------------------- dots and globules
  S("regular-dots", "dots", {
    n: t("Regular dots", "Düzenli noktalar", "Regelmäßige Punkte"),
    syn: ["target network (dots within the network holes)"],
    desc: t("Brown or black dots, central or on network lines", "Merkezde veya ağ çizgileri üzerinde kahverengi ya da siyah noktalar", "Braune oder schwarze Punkte, zentral oder auf Netzlinien"),
    loc: ["trunk_extremity"], at: ["centre", "network_lines"],
    def: t("Tiny round points of similar size, grouped centrally or sitting on the network lines.",
      "Merkezde toplanan veya ağ çizgilerinin üzerinde duran, benzer büyüklükte çok küçük yuvarlak noktalar.",
      "Winzige runde Punkte ähnlicher Größe, zentral gruppiert oder auf den Netzlinien gelegen."),
    look: t("Judge size first, then position. Dots are no wider than a terminal hair.",
      "Önce boyuta, sonra yere bak. Noktalar terminal kıldan geniş değildir.",
      "Beurteile erst die Größe, dann die Lage. Punkte sind nicht breiter als ein Terminalhaar."),
    trap: t("Calling larger round clods dots.", "Daha büyük yuvarlak kümelere nokta demek.", "Größere runde Schollen als Punkte zu bezeichnen."),
    lim: t("Position decides the reading. A few dots alone carry little weight.",
      "Yorumu yerleşim belirler. Tek başına birkaç noktanın ağırlığı azdır.",
      "Die Lage bestimmt die Deutung. Einzelne Punkte allein haben wenig Gewicht."),
    why: t("Dots are small collections of melanin or pigmented cells. Dark dots lie high in the epidermis.",
      "Noktalar küçük melanin veya pigmentli hücre birikimleridir. Koyu noktalar epidermisin üst bölümündedir.",
      "Punkte sind kleine Ansammlungen von Melanin oder pigmentierten Zellen. Dunkle Punkte liegen hoch in der Epidermis."),
    whyRefs: ["marghoob-afp-2013", "rezze-histology-2006", "dermnet-correlation"],
    diff: t("Position separates them: central or on network lines is regular, scattered elsewhere is irregular.", "Ayrımı yerleşim belirler: merkezde veya ağ çizgisinde düzenli, başka yerde dağınık ise düzensizdir.", "Die Lage trennt sie: zentral oder auf Netzlinien gilt als regelmäßig, sonst verstreut als unregelmäßig."),
    sim: ["irregular-dots", "regular-globules"], dx: ["nevus"], spec: "non_specific", lvl: 1, refs: ["kittler-terminology-2016"]
  });
  S("irregular-dots", "dots", {
    n: t("Irregular dots", "Düzensiz noktalar", "Unregelmäßige Punkte"),
    syn: ["atypical dots"],
    desc: t("Brown or black dots outside the regular positions", "Düzenli yerleşimin dışında kahverengi veya siyah noktalar", "Braune oder schwarze Punkte außerhalb der regelmäßigen Positionen"),
    loc: ["trunk_extremity"], at: ["periphery", "within"],
    def: t("Small points scattered without order, away from the center and off the network lines.",
      "Merkezin uzağında ve ağ çizgilerinin dışında, düzensiz dağılan küçük noktalar.",
      "Kleine Punkte, ungeordnet verstreut, abseits des Zentrums und neben den Netzlinien."),
    look: t("Map the dots in quadrants. Uneven density between quadrants argues against a regular pattern.",
      "Noktaları dört çeyreğe göre değerlendir. Çeyrekler arasındaki yoğunluk farkı düzenli paterne uymaz.",
      "Ordne die Punkte den Quadranten zu. Ungleiche Dichte spricht gegen ein regelmäßiges Muster."),
    trap: t("Scoring dirt, dried blood or tiny bubbles as dots.", "Kir, kurumuş kan veya küçük hava kabarcıklarını nokta saymak.", "Schmutz, getrocknetes Blut oder kleine Luftblasen als Punkte zu werten."),
    lim: t("Associated with melanoma in situ in a large series, but reader agreement is limited.",
      "Geniş bir seride melanoma in situ ile ilişkilidir; ancak gözlemci uyumu sınırlıdır.",
      "In einer großen Serie mit Melanoma in situ assoziiert, die Übereinstimmung der Untersucher ist aber begrenzt."),
    why: t("In melanoma, dark dots corresponded to pigmented tumor cells at the junction and within the epidermis.",
      "Melanomda koyu noktalar, bileşkede ve epidermis içinde pigmentli tümör hücrelerine karşılık gelmiştir.",
      "Beim Melanom entsprachen dunkle Punkte pigmentierten Tumorzellen an der Junktion und in der Epidermis."),
    whyRefs: ["rezze-histology-2006"],
    diff: t("Dots are uniform and tiny; globules are larger and vary in shape.", "Noktalar çok küçük ve benzerdir; globüller daha büyüktür ve şekilleri değişir.", "Punkte sind winzig und einheitlich; Globuli sind größer und variieren in der Form."),
    sim: ["regular-dots", "irregular-globules", "peppering"], dx: ["melanoma", "melanoma_in_situ", "atypical_nevus"],
    spec: "supportive", lvl: 2, refs: ["kittler-terminology-2016", "lallas-mis-2018", "carrera-criteria-2016"]
  });
  S("peripheral-black-dots-clods", "dots", {
    n: t("Peripheral black dots or clods", "Periferik siyah nokta veya kümeler", "Periphere schwarze Punkte oder Schollen"),
    syn: ["black dots at the periphery"],
    desc: t("Black dots or clods, peripheral", "Periferde siyah nokta veya kümeler", "Schwarze Punkte oder Schollen, peripher"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("Black points or small clods in the outer part of the lesion.", "Lezyonun dış bölümünde siyah nokta veya küçük kümeler.", "Schwarze Punkte oder kleine Schollen im äußeren Teil der Läsion."),
    look: t("Look for true black, then check whether it lies near the edge.", "Gerçek siyahı ara, sonra kenara yakın olup olmadığına bak.", "Suche echtes Schwarz und prüfe dann die Lage am Rand."),
    trap: t("Using the clue without first judging asymmetry.", "Asimetriyi değerlendirmeden bu ipucunu kullanmak.", "Den Hinweis zu verwenden, ohne zuvor die Asymmetrie zu beurteilen."),
    lim: t("It is a clue within chaos and clues, not a stand-alone criterion.", "Kaos ve ipuçları içinde bir ipucudur, tek başına ölçüt değildir.", "Es ist ein Hinweis innerhalb von Chaos and Clues, kein eigenständiges Kriterium."),
    diff: t("Color and position define it. Brown dots at the edge do not meet the description.",
      "Tanımı renk ve yerleşim belirler. Kenardaki kahverengi noktalar bu tanıma uymaz.",
      "Farbe und Lage sind entscheidend. Braune Punkte am Rand erfüllen die Beschreibung nicht."),
    sim: ["irregular-dots", "peripheral-globules"], dx: ["melanoma"], spec: "supportive", lvl: 2, ev: "review",
    refs: ["weber-dermatoscopy-2018"]
  });
  S("regular-globules", "globules", {
    n: t("Regular globules", "Düzenli globüller", "Regelmäßige Globuli"),
    syn: ["globular pattern"],
    desc: t("Brown clods, similar in size, shape and color", "Boyutu, şekli ve rengi benzer kahverengi kümeler", "Braune Schollen, ähnlich in Größe, Form und Farbe"),
    loc: ["trunk_extremity"], at: ["whole"],
    def: t("Round to oval brown clods that differ little in size, shape and color.", "Boyut, şekil ve renk bakımından pek değişmeyen yuvarlak-oval kahverengi kümeler.", "Runde bis ovale braune Schollen mit geringen Unterschieden in Größe, Form und Farbe."),
    look: t("Compare several globules side by side before you judge the pattern.", "Paterni yorumlamadan önce birkaç globülü yan yana karşılaştır.", "Vergleiche mehrere Globuli nebeneinander, bevor du das Muster beurteilst."),
    trap: t("Calling a lesion regular after looking at one half only.", "Yalnızca bir yarıya bakıp lezyonu düzenli saymak.", "Eine Läsion nach Ansicht nur einer Hälfte als regelmäßig einzustufen."),
    lim: t("Globules occur in many diagnoses. Regularity supports but does not prove a nevus.", "Globüller birçok tanıda görülür. Düzenlilik nevüsü destekler, kanıtlamaz.", "Globuli kommen bei vielen Diagnosen vor. Regelmäßigkeit stützt einen Nävus, beweist ihn aber nicht."),
    why: t("Brown globules usually correspond to nests of melanocytes at the junction or in the upper dermis.", "Kahverengi globüller çoğunlukla bileşkede veya üst dermiste melanosit yuvalarına karşılık gelir.", "Braune Globuli entsprechen meist Melanozytennestern an der Junktion oder in der oberen Dermis."),
    whyRefs: ["marghoob-afp-2013", "dermnet-correlation"],
    sim: ["irregular-globules", "cobblestone-globules", "regular-dots"], dx: ["nevus"], spec: "supportive", lvl: 1, refs: ["kittler-terminology-2016"]
  });
  S("irregular-globules", "globules", {
    n: t("Irregular globules", "Düzensiz globüller", "Unregelmäßige Globuli"),
    syn: ["atypical globules"],
    desc: t("Clods varying in size, shape or color, asymmetrically placed", "Boyutu, şekli veya rengi değişen, asimetrik yerleşen kümeler", "Schollen mit wechselnder Größe, Form oder Farbe, asymmetrisch verteilt"),
    loc: ["trunk_extremity"], at: ["within", "periphery"],
    def: t("Clods that differ in size, shape, color or spacing and are placed unevenly.", "Boyut, şekil, renk veya aralık bakımından farklı ve eşit dağılmayan kümeler.", "Schollen, die sich in Größe, Form, Farbe oder Abstand unterscheiden und ungleich verteilt sind."),
    look: t("Find the largest and the smallest globule. Then see whether one side holds more of them.", "En büyük ve en küçük globülü bul. Sonra bir tarafta daha fazla olup olmadığına bak.", "Suche den größten und den kleinsten Globulus. Prüfe dann, ob eine Seite mehr davon enthält."),
    trap: t("Overcalling slight variation. Some variation is normal in nevi.", "Hafif değişkenliği abartmak. Nevüslerde bir miktar değişkenlik olağandır.", "Geringe Schwankungen überzubewerten. Etwas Variation ist bei Nävi normal."),
    lim: t("Reader agreement is limited, and the finding is weighed with the overall pattern.", "Gözlemci uyumu sınırlıdır; bulgu genel paternle birlikte değerlendirilir.", "Die Übereinstimmung ist begrenzt; der Befund wird mit dem Gesamtmuster gewichtet."),
    sim: ["regular-globules", "peripheral-globules", "irregular-dots"], dx: ["melanoma", "melanoma_in_situ", "atypical_nevus"],
    spec: "supportive", lvl: 2, refs: ["kittler-terminology-2016", "lallas-mis-2018", "annessi-algorithms-2007", "carrera-criteria-2016"]
  });
  S("peripheral-globules", "globules", {
    n: t("Rim of peripheral globules", "Periferik globül halkası", "Peripherer Globulisaum"),
    syn: ["peripheral globules", "rim of brown globules"],
    desc: t("Brown clods, circumferential", "Çevreyi dolanan kahverengi kümeler", "Braune Schollen, zirkumferentiell"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("Brown globules lined up along the outer edge of the lesion.", "Lezyonun dış kenarı boyunca dizilen kahverengi globüller.", "Braune Globuli, aufgereiht entlang des Außenrandes der Läsion."),
    look: t("Check whether the rim is complete and whether the globules resemble each other.", "Halkanın tam olup olmadığına ve globüllerin birbirine benzeyip benzemediğine bak.", "Prüfe, ob der Saum vollständig ist und ob sich die Globuli gleichen."),
    trap: t("Equating the rim with a benign nevus. It mainly suggests growth.", "Halkayı iyi huylu nevüsle eş tutmak. Öncelikle büyümeyi düşündürür.", "Den Saum mit einem gutartigen Nävus gleichzusetzen. Er weist vor allem auf Wachstum hin."),
    lim: t("Studies disagree on distribution and age. A partial rim, irregular globules and asymmetry were linked to melanoma in some series.",
      "Çalışmalar dağılım ve yaş konusunda çelişir. Bazı serilerde kısmi halka, düzensiz globül ve asimetri melanomla ilişkilidir.",
      "Studien widersprechen sich zu Verteilung und Alter. Ein unvollständiger Saum, unregelmäßige Globuli und Asymmetrie waren in einigen Serien mit Melanomen verbunden."),
    sim: ["irregular-globules", "starburst-pattern"], dx: ["nevus", "atypical_nevus", "melanoma"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "pampin-peripheral-2021", "carbone-peripheral-2021", "avci-peripheral-2024"]
  });
  S("cobblestone-globules", "globules", {
    n: t("Cobblestone pattern", "Kaldırım taşı paterni", "Pflastersteinmuster"),
    syn: ["cobblestone globules"],
    desc: t("Large polygonal brown or skin-colored clods", "Büyük, köşeli, kahverengi veya ten renginde kümeler", "Große polygonale, braune oder hautfarbene Schollen"),
    loc: ["trunk_extremity", "scalp"], at: ["whole"],
    def: t("Large, closely packed globules with angular outlines, spread evenly through the lesion.", "Lezyona eşit dağılan, sıkışık, köşeli sınırlı büyük globüller.", "Große, dicht gepackte, kantig begrenzte Globuli, gleichmäßig in der Läsion verteilt."),
    look: t("Look for clods that press against each other like paving stones.", "Kaldırım taşları gibi birbirine dayanan kümeleri ara.", "Suche Schollen, die wie Pflastersteine aneinandergrenzen."),
    trap: t("Confusing the clods with the ridges of a seborrheic keratosis.", "Kümeleri seboreik keratozun kabartılarıyla karıştırmak.", "Die Schollen mit den Wülsten einer seborrhoischen Keratose zu verwechseln."),
    lim: t("The term describes a pattern of dermal nevi and does not exclude other findings elsewhere in the lesion.", "Terim dermal nevüs paternini tanımlar; lezyonun başka yerindeki bulguları dışlamaz.", "Der Begriff beschreibt ein Muster dermaler Nävi und schließt andere Befunde in der Läsion nicht aus."),
    diff: t("Angular, touching clods; ordinary globules are round and stand apart.", "Köşeli ve birbirine değen kümeler; sıradan globüller yuvarlak ve ayrıktır.", "Kantige, sich berührende Schollen; gewöhnliche Globuli sind rund und stehen einzeln."),
    sim: ["regular-globules", "cerebriform-surface"], dx: ["dermal_nevus"], spec: "supportive", lvl: 1, ev: "consensus", refs: ["kittler-terminology-2016", "tanaka-dermoscopy-2006"]
  });
  S("milky-red-globules", "globules", {
    n: t("Milky-red globules", "Süt kırmızısı globüller", "Milchig-rote Globuli"),
    syn: ["pink clods"],
    desc: t("Small pink clods", "Küçük pembe kümeler", "Kleine rosa Schollen"),
    loc: ["any"], at: ["raised", "within"],
    def: t("Blurred pink to milky-red rounded areas, usually in a raised part.", "Çoğunlukla kabarık bölümde, sınırları bulanık, pembe-süt kırmızısı yuvarlak alanlar.", "Unscharfe rosa bis milchig-rote rundliche Areale, meist in einem erhabenen Anteil."),
    look: t("Use polarized light and little pressure. Look for a hazy pink without sharp edges.", "Polarize ışık kullan ve az bastır. Keskin sınırı olmayan puslu pembeyi ara.", "Nutze polarisiertes Licht und wenig Druck. Achte auf ein trübes Rosa ohne scharfe Kanten."),
    trap: t("Reading them as hemangioma lacunae, which are sharply bordered and darker.", "Keskin sınırlı ve daha koyu olan hemanjiyom lakünleriyle karıştırmak.", "Sie als Lakunen eines Hämangioms zu lesen, die scharf begrenzt und dunkler sind."),
    lim: t("The most predictive vascular feature of melanoma in one series, but also seen in other tumors.", "Bir seride melanom için en belirleyici damarsal bulguydu; başka tümörlerde de görülür.", "In einer Serie das aussagekräftigste vaskuläre Melanommerkmal, kommt aber auch bei anderen Tumoren vor."),
    sim: ["red-lacunae", "milky-red-areas"], dx: ["melanoma", "amelanotic_melanoma", "spitz_nevus"], spec: "supportive", lvl: 3,
    refs: ["argenziano-vessels-2004", "ayhan-vessels-2015", "kittler-terminology-2016"]
  });
  S("peppering", "dots", {
    n: t("Peppering", "Biberleme", "Pfefferung"),
    syn: ["granularity", "blue-grey granules"],
    desc: t("Fine gray dots", "İnce gri noktalar", "Feine graue Punkte"),
    loc: ["trunk_extremity", "face"], at: ["within"],
    def: t("Many fine blue-gray points, like pepper sprinkled on the skin.", "Deriye serpilmiş biber gibi, çok sayıda ince mavi-gri nokta.", "Viele feine blaugraue Punkte, wie auf die Haut gestreuter Pfeffer."),
    look: t("Zoom in on gray zones and check whether they break up into points.", "Gri alanları büyüt ve noktalara ayrılıp ayrılmadığına bak.", "Vergrößere graue Zonen und prüfe, ob sie sich in Punkte auflösen."),
    trap: t("Assuming melanoma. Lichen planus-like keratosis and regressing nevi look the same.", "Doğrudan melanom varsaymak. Liken planus benzeri keratoz ve gerileyen nevüs aynı görünebilir.", "Ein Melanom vorauszusetzen. Lichen-planus-artige Keratose und regrediente Nävi sehen gleich aus."),
    lim: t("Specific for melanoma in pooled data, yet it cannot separate the causes of regression by itself.", "Birleştirilmiş verilerde melanom için özgüllüğü yüksektir; ancak gerilemenin nedenini tek başına ayırt etmez.", "In gepoolten Daten spezifisch für Melanome, trennt aber die Ursachen einer Regression nicht allein."),
    why: t("The points correspond to melanin in macrophages or lying free in the upper dermis.", "Noktalar, üst dermiste makrofajlar içindeki veya serbest melanine karşılık gelir.", "Die Punkte entsprechen Melanin in Makrophagen oder frei in der oberen Dermis."),
    whyRefs: ["marghoob-afp-2013", "rezze-histology-2006", "lallas-regression-2012"],
    sim: ["blue-gray-dots-globules", "irregular-dots", "regression-structures", "perifollicular-gray-dots"], dx: ["melanoma", "lichen_planus_like_keratosis", "nevus"],
    spec: "supportive", lvl: 2, refs: ["kittler-terminology-2016", "williams-structures-2021", "bugatti-lplk-2007", "lallas-regression-2012"]
  });
  S("linear-dots", "dots", {
    n: t("Dots arranged in lines", "Çizgisel dizilmiş noktalar", "Linear angeordnete Punkte"),
    syn: ["linear dots"],
    desc: t("Brown or gray dots in lines", "Çizgi halinde kahverengi veya gri noktalar", "Braune oder graue Punkte in Linien"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("Small brown or gray points lined up like beads, mostly towards the edge.", "Çoğunlukla kenara doğru, boncuk gibi dizilen küçük kahverengi veya gri noktalar.", "Kleine braune oder graue Punkte, perlschnurartig aufgereiht, meist zum Rand hin."),
    look: t("Look for rows of dots without a network between them.", "Aralarında ağ bulunmayan nokta sıralarını ara.", "Suche Punktreihen ohne Netz dazwischen."),
    trap: t("Mistaking a broken network line for a row of dots.", "Kesintili bir ağ çizgisini nokta sırası sanmak.", "Eine unterbrochene Netzlinie für eine Punktreihe zu halten."),
    lim: t("Described in a retrospective series of pigmented Bowen disease; found in about one in five lesions.", "Pigmentli Bowen hastalığının retrospektif bir serisinde tanımlandı; yaklaşık her beş lezyondan birinde bulundu.", "In einer retrospektiven Serie pigmentierter Bowen-Läsionen beschrieben, bei etwa jeder fünften."),
    diff: t("The arrangement in rows is the point, not the color or size of the dots.", "Önemli olan noktaların rengi veya boyutu değil, sıra halinde dizilmesidir.", "Entscheidend ist die Anordnung in Reihen, nicht Farbe oder Größe der Punkte."),
    sim: ["irregular-dots", "glomerular-vessels"], dx: ["bowen_disease"], spec: "strong_in_context", lvl: 3, refs: ["cameron-bowen-2010", "kittler-terminology-2016"]
  });
  // ---------------------------------------------------------------- lines and projections
  S("segmental-radial-lines", "lines", {
    n: t("Segmental radial lines", "Segmental radyal çizgiler", "Segmentale radiale Linien"),
    syn: ["radial streaming", "streaks", "radial lines"],
    trad: t("Radial streaming", "Radyal akım", "Radiales Strömen"),
    desc: t("Radial lines, segmental, at the periphery", "Periferde, segmental radyal çizgiler", "Radiale Linien, segmental, peripher"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("Lines that run outwards at the edge and occupy only part of the circumference.", "Kenardan dışa uzanan ve çevrenin yalnızca bir bölümünü kaplayan çizgiler.", "Linien, die am Rand nach außen ziehen und nur einen Teil des Umfangs einnehmen."),
    look: t("Follow the whole edge and ask whether the lines form a full ring or a segment.", "Tüm kenarı izle; çizgiler tam halka mı, yoksa bir bölüm mü oluşturuyor?", "Folge dem ganzen Rand und frage, ob die Linien einen Ring oder nur ein Segment bilden."),
    trap: t("Taking the leaf-like projections of a basal cell carcinoma for radial streaming.", "Bazal hücreli karsinomun yaprak benzeri uzantılarını radyal çizgi sanmak.", "Blattartige Ausläufer eines Basalzellkarzinoms für radiales Strömen zu halten."),
    lim: t("Also seen in recurrent nevi. History of earlier surgery changes the interpretation.", "Nüks nevüslerde de görülür. Önceki cerrahi girişim yorumu değiştirir.", "Auch bei rezidivierten Nävi möglich. Eine frühere Operation verändert die Deutung."),
    why: t("Streaks have been linked to confluent junctional nests of melanocytes.", "Bu çizgiler, bileşkedeki birleşik melanosit yuvalarıyla ilişkilendirilmiştir.", "Die Streifen wurden mit konfluierenden junktionalen Melanozytennestern in Verbindung gebracht."),
    whyRefs: ["marghoob-afp-2013", "rezze-histology-2006"],
    sim: ["pseudopods", "starburst-pattern", "maple-leaf-like-areas"], dx: ["melanoma", "recurrent_nevus"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "williams-structures-2021", "weber-dermatoscopy-2018"]
  });
  S("pseudopods", "pseudopods", {
    n: t("Pseudopods", "Psödopodlar", "Pseudopodien"),
    syn: ["bulbous projections"],
    desc: t("Pseudopods", "Psödopodlar", "Pseudopodien"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("Finger-like projections at the edge that end in a small knob and stay joined to the lesion.", "Kenarda, küçük bir topuzla biten ve lezyona bağlı kalan parmaksı uzantılar.", "Fingerförmige Ausläufer am Rand mit kleinem Kolben am Ende, die mit der Läsion verbunden bleiben."),
    look: t("Look at the tip. A bulb at the end separates a pseudopod from a radial line.", "Uca bak. Uçtaki topuz, psödopodu radyal çizgiden ayırır.", "Achte auf die Spitze. Ein Kolben am Ende unterscheidet das Pseudopodium von der radialen Linie."),
    trap: t("Ignoring distribution. A full, even ring has a different meaning from a segment.", "Dağılımı göz ardı etmek. Tam ve düzenli halka, segmental yerleşimden farklı anlam taşır.", "Die Verteilung zu ignorieren. Ein vollständiger, gleichmäßiger Ring bedeutet etwas anderes als ein Segment."),
    lim: t("Specific for melanoma in pooled data, but Reed and Spitz nevi can show them all around.", "Birleştirilmiş verilerde melanom için özgüldür; ancak Reed ve Spitz nevüste çepeçevre görülebilir.", "In gepoolten Daten spezifisch für Melanome, bei Reed- und Spitz-Nävi aber zirkulär möglich."),
    why: t("They have been linked to nests of pigmented cells at the edge of the lesion.", "Lezyon kenarındaki pigmentli hücre yuvalarıyla ilişkilendirilmiştir.", "Sie wurden mit Nestern pigmentierter Zellen am Läsionsrand in Verbindung gebracht."),
    whyRefs: ["rezze-histology-2006", "dermnet-correlation"],
    sim: ["segmental-radial-lines", "starburst-pattern"], dx: ["melanoma", "reed_nevus", "spitz_nevus"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "williams-structures-2021"]
  });
  S("starburst-pattern", "pseudopods", {
    n: t("Starburst pattern", "Yıldız patlaması paterni", "Starburst-Muster"),
    syn: ["circumferential radial lines or pseudopods"],
    desc: t("Circumferential pseudopods or radial lines", "Çepeçevre psödopodlar veya radyal çizgiler", "Zirkumferentielle Pseudopodien oder radiale Linien"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("Projections or globules around the entire edge of a lesion, usually with a dark center.", "Çoğunlukla koyu merkezli bir lezyonun tüm çevresinde uzantılar veya globüller.", "Ausläufer oder Globuli am gesamten Rand einer Läsion, meist mit dunklem Zentrum."),
    look: t("Check that the ring is complete and even on all sides.", "Halkanın her yönde tam ve eşit olduğunu denetle.", "Prüfe, ob der Ring überall vollständig und gleichmäßig ist."),
    trap: t("Regarding the pattern as proof of a benign lesion.", "Paterni iyi huylu lezyonun kanıtı saymak.", "Das Muster als Beweis für eine gutartige Läsion zu werten."),
    lim: t("Melanoma can imitate it. Consensus advice depends on symmetry, elevation and age.", "Melanom bu paterni taklit edebilir. Uzlaşı önerileri simetriye, kabarıklığa ve yaşa bağlıdır.", "Ein Melanom kann es nachahmen. Konsensusempfehlungen hängen von Symmetrie, Erhabenheit und Alter ab."),
    sim: ["pseudopods", "segmental-radial-lines", "peripheral-globules"], dx: ["reed_nevus", "spitz_nevus", "melanoma"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "lallas-spitz-2017", "argenziano-spitz-1999"]
  });
  S("angulated-lines", "lines", {
    n: t("Angulated lines", "Açılı çizgiler", "Gewinkelte Linien"),
    syn: ["polygons", "polygonal lines", "zig-zag lines (non-facial)"],
    desc: t("Angulated or polygonal lines, non-facial skin", "Yüz dışı deride açılı veya poligonal çizgiler", "Gewinkelte oder polygonale Linien, nichtfaziale Haut"),
    loc: ["trunk_extremity", "scalp"], at: ["within"],
    def: t("Gray-brown lines that meet at angles or close to form polygons larger than network holes.", "Açı yaparak birleşen veya ağ boşluklarından büyük çokgenler oluşturan gri-kahverengi çizgiler.", "Graubraune Linien, die in Winkeln aufeinandertreffen oder Polygone bilden, die größer als Netzmaschen sind."),
    look: t("Search flat lesions on sun-damaged trunk and limbs for straight segments with corners.", "Güneş hasarlı gövde ve ekstremitelerdeki düz lezyonlarda köşeli, düz parçaları ara.", "Suche in flachen Läsionen an lichtgeschädigtem Rumpf und Extremitäten nach geraden Abschnitten mit Ecken."),
    trap: t("Using the name for facial lesions, where the related term is rhomboidal structures.", "Terimi yüz lezyonlarında kullanmak; yüzde ilgili terim romboidal yapılardır.", "Den Begriff im Gesicht zu verwenden; dort heißt das verwandte Merkmal rhomboidale Strukturen."),
    lim: t("The first series had no control group or reader agreement data. Later work supports it for melanoma in situ.", "İlk seride kontrol grubu ve gözlemci uyumu verisi yoktu. Sonraki çalışma melanoma in situ için destek sağladı.", "Die erste Serie hatte weder Kontrollgruppe noch Daten zur Übereinstimmung. Spätere Daten stützen das Merkmal beim Melanoma in situ."),
    sim: ["rhomboidal-structures", "atypical-pigment-network"], dx: ["melanoma", "melanoma_in_situ"], spec: "supportive", lvl: 3,
    refs: ["jaimes-sun-damaged-2015", "lallas-mis-2018", "kittler-terminology-2016"]
  });
  S("shiny-white-streaks", "white", {
    polarisedOnly: true,
    n: t("Shiny white streaks", "Parlak beyaz çizgiler", "Glänzend weiße Streifen"),
    syn: ["shiny white lines", "chrysalis", "crystalline structures", "perpendicular white lines"],
    desc: t("White lines, perpendicular", "Birbirine dik beyaz çizgiler", "Weiße Linien, senkrecht zueinander"),
    loc: ["any"], at: ["within"],
    def: t("Short, separate, bright white lines that run parallel or at right angles to each other.", "Birbirine paralel veya dik uzanan, kısa, ayrı, parlak beyaz çizgiler.", "Kurze, einzelne, hell weiße Linien, die parallel oder rechtwinklig zueinander verlaufen."),
    look: t("Switch to polarized light and rotate the dermatoscope. The lines change in brightness.", "Polarize ışığa geç ve dermatoskopu döndür. Çizgilerin parlaklığı değişir.", "Schalte auf polarisiertes Licht und drehe das Dermatoskop. Die Linien ändern ihre Helligkeit."),
    trap: t("Recording them as absent when the image was taken without polarized light.", "Polarize olmayan görüntüde çizgiler için yok demek.", "Sie als fehlend zu notieren, obwohl ohne polarisiertes Licht aufgenommen wurde."),
    lim: t("Also seen in basal cell carcinoma, dermatofibroma, scars and Spitz nevus.", "Bazal hücreli karsinom, dermatofibrom, skar ve Spitz nevüste de görülür.", "Auch bei Basalzellkarzinom, Dermatofibrom, Narben und Spitz-Nävus."),
    why: t("Polarized light is probably altered by dermal collagen. In one study the streaks went with deeper fibroplasia.", "Polarize ışığın dermal kolajenle değişmesi olasıdır. Bir çalışmada çizgiler derin fibroplaziyle birlikteydi.", "Polarisiertes Licht wird vermutlich durch dermales Kollagen verändert. In einer Studie gingen die Streifen mit tieferer Fibroplasie einher."),
    whyStatus: "proposed", whyRefs: ["verzi-white-2018", "marghoob-afp-2013", "benvenuto-polarised-2007"],
    sim: ["negative-pigment-network", "shiny-white-blotches-strands", "scar-like-depigmentation"], dx: ["melanoma", "basal_cell_carcinoma", "dermatofibroma", "spitz_nevus", "scar"],
    spec: "supportive", lvl: 2, refs: ["kittler-terminology-2016", "verzi-white-2018", "balagula-crystalline-2012", "shitara-white-2014", "williams-structures-2021"]
  });
  S("fingerprint-structures", "lines", {
    n: t("Fingerprint-like structures", "Parmak izi benzeri yapılar", "Fingerabdruckartige Strukturen"),
    syn: ["fingerprinting", "fingerprint pattern"],
    desc: t("Thin, curved, parallel brown lines", "İnce, kavisli, paralel kahverengi çizgiler", "Dünne, gebogene, parallele braune Linien"),
    loc: ["trunk_extremity", "face"], at: ["within", "periphery"],
    def: t("Fine light-brown lines that run side by side without joining into a mesh.", "Ağ oluşturmadan yan yana uzanan ince açık kahverengi çizgiler.", "Feine hellbraune Linien, die nebeneinander verlaufen, ohne ein Netz zu bilden."),
    look: t("Check whether the lines cross. Fingerprint lines run parallel and stay separate.", "Çizgilerin kesişip kesişmediğine bak. Parmak izi çizgileri paralel ve ayrı kalır.", "Prüfe, ob sich Linien kreuzen. Fingerabdrucklinien verlaufen parallel und bleiben getrennt."),
    trap: t("Calling them a pigment network and concluding that the lesion is melanocytic.", "Pigment ağı deyip lezyonu melanositik saymak.", "Sie als Pigmentnetz zu bezeichnen und auf eine melanozytäre Läsion zu schließen."),
    lim: t("A lentigo maligna can adjoin a solar lentigo, so the finding clears only the area where it is seen.", "Lentigo maligna solar lentigoya komşu olabilir; bulgu yalnızca görüldüğü alan için anlam taşır.", "Eine Lentigo maligna kann an eine solare Lentigo grenzen; der Befund gilt nur für das Areal, in dem er sichtbar ist."),
    why: t("The lines correspond to thin epidermal ridges.", "Çizgiler ince epidermal kabartılara karşılık gelir.", "Die Linien entsprechen schmalen epidermalen Leisten."),
    whyRefs: ["marghoob-afp-2013"],
    diff: t("The lines never join; in a pigment network they enclose holes.", "Çizgiler birleşmez; pigment ağında ise boşlukları çevreler.", "Die Linien verbinden sich nicht; beim Pigmentnetz umschließen sie Maschen."),
    sim: ["typical-pigment-network", "cerebriform-surface"], dx: ["solar_lentigo", "seborrheic_keratosis"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "carvalho-facial-2015", "weber-dermatoscopy-2018"]
  });
  S("prominent-skin-markings", "lines", {
    n: t("Prominent skin markings", "Belirgin deri çizgileri", "Betonte Hautfelderung"),
    syn: ["linear intersecting furrows"],
    desc: t("Pale intersecting furrows across pigment", "Pigmenti kesen açık renkli oluklar", "Helle, sich kreuzende Furchen im Pigment"),
    loc: ["trunk_extremity"], at: ["within"],
    def: t("Normal skin furrows that stand out as pale lines crossing the pigmented area.", "Pigmentli alanı kesen açık çizgiler olarak öne çıkan normal deri olukları.", "Normale Hautfurchen, die als helle Linien im pigmentierten Areal hervortreten."),
    look: t("Compare the furrows inside the lesion with those in the surrounding skin.", "Lezyon içindeki olukları çevre derideki oluklarla karşılaştır.", "Vergleiche die Furchen in der Läsion mit denen der umgebenden Haut."),
    trap: t("Confusing them with a negative network.", "Negatif ağ ile karıştırmak.", "Sie mit einem negativen Netz zu verwechseln."),
    lim: t("Supported by one multicenter comparison of melanoma in situ with its mimics.", "Melanoma in situ ile taklitçilerini karşılaştıran çok merkezli tek bir çalışmaya dayanır.", "Durch einen multizentrischen Vergleich des Melanoma in situ mit seinen Nachahmern gestützt."),
    diff: t("The lines continue into normal skin; those of a negative network end with the lesion.", "Çizgiler normal deride devam eder; negatif ağın çizgileri lezyonla biter.", "Die Linien setzen sich in der normalen Haut fort; die eines negativen Netzes enden mit der Läsion."),
    sim: ["negative-pigment-network"], dx: ["melanoma_in_situ"], spec: "supportive", lvl: 3, refs: ["lallas-mis-2018", "weber-dermatoscopy-2018"]
  });
  // ---------------------------------------------------------------- structureless areas
  S("blue-white-veil", "structureless", {
    n: t("Blue-white veil", "Mavi-beyaz peçe", "Blau-weißer Schleier"),
    syn: ["blue-whitish veil"],
    desc: t("Blue structureless zone", "Mavi yapısız alan", "Blaue strukturlose Zone"),
    loc: ["trunk_extremity"], at: ["raised", "within"],
    def: t("An irregular blue area covered by a whitish, ground-glass haze that hides other structures.", "Üzerinde buzlu cam gibi beyazımsı bir pus bulunan, diğer yapıları örten düzensiz mavi alan.", "Unregelmäßiges blaues Areal mit weißlichem, milchglasartigem Schleier, der andere Strukturen verdeckt."),
    look: t("Ask whether the blue covers part of the lesion only and whether that part is raised.", "Mavinin yalnızca bir bölümü mü kapladığını ve o bölümün kabarık olup olmadığını sor.", "Frage, ob das Blau nur einen Teil bedeckt und ob dieser Teil erhaben ist."),
    trap: t("Labeling an evenly blue lesion as veil. A homogeneous blue pattern is a different finding.", "Tümüyle eşit mavi lezyona peçe demek. Homojen mavi patern farklı bir bulgudur.", "Eine gleichmäßig blaue Läsion als Schleier zu bezeichnen. Das homogene blaue Muster ist ein anderer Befund."),
    lim: t("Associated with melanoma, but blue areas also occur in basal cell carcinoma, seborrheic keratosis and combined nevi.", "Melanomla ilişkilidir; mavi alanlar bazal hücreli karsinom, seboreik keratoz ve kombine nevüste de olur.", "Mit Melanomen assoziiert, blaue Areale kommen aber auch bei Basalzellkarzinom, seborrhoischer Keratose und kombinierten Nävi vor."),
    why: t("Deep melanin looks blue. The whitish haze has been attributed to a compact, thickened stratum corneum.", "Derindeki melanin mavi görünür. Beyazımsı pus, sıkı ve kalınlaşmış stratum korneuma bağlanır.", "Tiefes Melanin wirkt blau. Der weißliche Schleier wird einem kompakten, verdickten Stratum corneum zugeschrieben."),
    whyRefs: ["marghoob-afp-2013", "yadav-histology-1993", "dermnet-correlation"],
    sim: ["homogeneous-blue-pattern", "regression-structures", "scar-like-depigmentation"], dx: ["melanoma", "basal_cell_carcinoma", "seborrheic_keratosis", "combined_blue_nevus"],
    spec: "supportive", lvl: 2, refs: ["kittler-terminology-2016", "williams-structures-2021", "popadic-blue-2017", "menzies-hypomelanotic-2008"]
  });
  S("homogeneous-blue-pattern", "structureless", {
    n: t("Homogeneous blue pattern", "Homojen mavi patern", "Homogenes blaues Muster"),
    syn: ["blue structureless area (whole lesion)"],
    desc: t("Blue structureless area across the lesion", "Lezyonun tümünde mavi yapısız alan", "Blaues strukturloses Areal in der gesamten Läsion"),
    loc: ["any"], at: ["whole"],
    def: t("Blue to blue-gray color that fills the lesion without lines, dots or clods.", "Çizgi, nokta veya küme içermeden lezyonu dolduran mavi-mavi gri renk.", "Blaue bis blaugraue Farbe, die die Läsion ohne Linien, Punkte oder Schollen ausfüllt."),
    look: t("Look for any second color or structure, above all at the edge.", "Özellikle kenarda ikinci bir renk veya yapı ara.", "Suche nach einer zweiten Farbe oder Struktur, vor allem am Rand."),
    trap: t("Reassurance from color alone, without asking about recent change.", "Yakın zamanda değişim olup olmadığını sormadan yalnızca renge güvenmek.", "Sich allein auf die Farbe zu verlassen, ohne nach kürzlicher Veränderung zu fragen."),
    lim: t("In one series entirely blue lesions were few; partly blue ones were often melanomas. Metastases can also be homogeneous.", "Bir seride tümüyle mavi lezyon azdı; kısmen mavi olanlar sıklıkla melanomdu. Metastazlar da homojen olabilir.", "In einer Serie waren vollständig blaue Läsionen selten, teilweise blaue oft Melanome. Auch Metastasen können homogen sein."),
    why: t("Blue results from melanin lying deep in the dermis.", "Mavi renk, dermisin derinindeki melaninden kaynaklanır.", "Blau entsteht durch tief in der Dermis gelegenes Melanin."),
    whyRefs: ["dermnet-correlation"],
    sim: ["blue-white-veil", "blue-gray-ovoid-nests"], dx: ["blue_nevus", "melanoma_metastasis", "combined_blue_nevus"], spec: "supportive", lvl: 2,
    refs: ["popadic-blue-2017", "kittler-terminology-2016", "donghia-metastases-2026"]
  });
  S("peripheral-tan-structureless-area", "structureless", {
    n: t("Eccentric light brown structureless area", "Eksantrik açık kahverengi yapısız alan", "Exzentrisches hellbraunes strukturloses Areal"),
    syn: ["tan structureless area", "eccentric structureless pigmentation"],
    desc: t("Light brown structureless zone, eccentric", "Eksantrik açık kahverengi yapısız alan", "Hellbraune strukturlose Zone, exzentrisch"),
    loc: ["trunk_extremity"], at: ["periphery"],
    def: t("An even tan area near the edge that contains no network, dots or globules.", "Kenara yakın, ağ, nokta veya globül içermeyen, düz açık kahverengi alan.", "Gleichmäßig hellbraunes Areal nahe dem Rand ohne Netz, Punkte oder Globuli."),
    look: t("After looking at the dark parts, deliberately inspect the palest pigmented edge.", "Koyu bölümlere baktıktan sonra en açık pigmentli kenarı özellikle incele.", "Betrachte nach den dunklen Anteilen gezielt den hellsten pigmentierten Rand."),
    trap: t("Overlooking it because the color is faint.", "Rengi soluk olduğu için gözden kaçırmak.", "Es wegen der blassen Farbe zu übersehen."),
    lim: t("Its strong link to thin melanoma comes from one series of excised lesions that were hard to judge.", "İnce melanomla güçlü ilişkisi, eksize edilmiş zor lezyonların tek bir serisine dayanır.", "Der starke Bezug zum dünnen Melanom stammt aus einer einzelnen Serie exzidierter, schwieriger Läsionen."),
    why: t("Flattened rete ridges with junctional pigment have been described in these areas.", "Bu alanlarda düzleşmiş rete uzantıları ve bileşke pigmenti tanımlanmıştır.", "In diesen Arealen wurden abgeflachte Reteleisten mit junktionalem Pigment beschrieben."),
    whyRefs: ["marghoob-afp-2013"],
    sim: ["irregular-blotch"], dx: ["melanoma", "atypical_nevus"], spec: "supportive", lvl: 3,
    diff: t("A blotch is dark; this area is light brown.", "Blotch koyudur; bu alan açık kahverengidir.", "Ein Blotch ist dunkel; dieses Areal ist hellbraun."),
    refs: ["annessi-algorithms-2007", "kittler-terminology-2016", "weber-dermatoscopy-2018"]
  });
  S("central-blotch", "structureless", {
    n: t("Regular central blotch", "Düzenli merkezi blotch", "Regelmäßiger zentraler Blotch"),
    syn: ["regular blotch", "central hyperpigmentation"],
    desc: t("Dark structureless zone, central", "Merkezde koyu yapısız alan", "Dunkle strukturlose Zone, zentral"),
    loc: ["trunk_extremity"], at: ["centre"],
    def: t("One dark, even area in the middle of a lesion, surrounded by regular structures.", "Lezyonun ortasında, düzenli yapılarla çevrili tek bir koyu, homojen alan.", "Ein dunkles, homogenes Areal in der Mitte, umgeben von regelmäßigen Strukturen."),
    look: t("Check that it is single, centered and evenly framed.", "Tek, ortalanmış ve eşit çevrelenmiş olup olmadığına bak.", "Prüfe, ob es einzeln, zentriert und gleichmäßig umrahmt ist."),
    trap: t("Missing small eccentric structures next to the dominant dark center.", "Baskın koyu merkezin yanındaki küçük eksantrik yapıları kaçırmak.", "Kleine exzentrische Strukturen neben dem dunklen Zentrum zu übersehen."),
    lim: t("A central position lowers concern but does not settle the diagnosis.", "Merkezi yerleşim kaygıyı azaltır, tanıyı kesinleştirmez.", "Die zentrale Lage mindert den Verdacht, klärt die Diagnose aber nicht."),
    why: t("Dark areas reflect dense melanin in the stratum corneum or through several skin layers.", "Koyu alanlar, stratum korneumda veya birden çok deri katmanında yoğun melanini yansıtır.", "Dunkle Areale spiegeln dichtes Melanin im Stratum corneum oder in mehreren Hautschichten wider."),
    whyRefs: ["marghoob-afp-2013", "yadav-histology-1993"],
    sim: ["irregular-blotch"], dx: ["nevus"], spec: "non_specific", lvl: 1, ev: "consensus", refs: ["kittler-terminology-2016"]
  });
  S("irregular-blotch", "structureless", {
    n: t("Irregular blotch", "Düzensiz blotch", "Unregelmäßiger Blotch"),
    syn: ["off-centre blotch", "irregular hyperpigmented area", "eccentric dark structureless area"],
    desc: t("Dark structureless zone, eccentric or multiple", "Eksantrik veya birden fazla koyu yapısız alan", "Dunkle strukturlose Zone, exzentrisch oder multipel"),
    loc: ["trunk_extremity", "acral"], at: ["periphery", "within"],
    def: t("A dark area without structure that lies off center, or more than one such area.", "Merkez dışında yer alan yapısız koyu alan veya birden fazla böyle alan.", "Dunkles Areal ohne Struktur außerhalb des Zentrums oder mehrere solche Areale."),
    look: t("Draw an imaginary cross through the lesion. Which quadrant holds the darkest area?", "Lezyona hayali bir artı çiz. En koyu alan hangi çeyrekte?", "Lege ein gedachtes Kreuz über die Läsion. In welchem Quadranten liegt das dunkelste Areal?"),
    trap: t("Counting a hemorrhagic crust as a blotch.", "Kanamalı kabuğu blotch saymak.", "Eine hämorrhagische Kruste als Blotch zu zählen."),
    lim: t("Useful for melanoma in situ in one large study, but agreement on this local feature was poor in another.", "Geniş bir çalışmada melanoma in situ için yararlıydı; başka bir çalışmada bu yerel bulguda uyum düşüktü.", "In einer großen Studie beim Melanoma in situ hilfreich, in einer anderen war die Übereinstimmung für dieses lokale Merkmal gering."),
    sim: ["central-blotch", "peripheral-tan-structureless-area", "hemorrhagic-structureless-area"], dx: ["melanoma", "melanoma_in_situ", "atypical_nevus"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "lallas-mis-2018", "lallas-braaff-2015", "weber-dermatoscopy-2018"]
  });
  S("scar-like-depigmentation", "structureless", {
    n: t("Scar-like depigmentation", "Skar benzeri depigmentasyon", "Narbenartige Depigmentierung"),
    syn: ["white scar-like area"],
    desc: t("White structureless zone", "Beyaz yapısız alan", "Weiße strukturlose Zone"),
    loc: ["trunk_extremity"], at: ["within"],
    def: t("A white area, paler than the surrounding normal skin, without shiny lines or vessels.", "Çevre normal deriden daha beyaz, parlak çizgi veya damar içermeyen alan.", "Weißes Areal, heller als die umgebende normale Haut, ohne glänzende Linien oder Gefäße."),
    look: t("Use the skin outside the lesion as reference. Merely lighter brown is not enough.", "Lezyon dışındaki deriyi ölçüt al. Yalnızca daha açık kahverengi olması yetmez.", "Nimm die Haut außerhalb der Läsion als Maßstab. Nur helleres Braun reicht nicht."),
    trap: t("Calling every pale area regression.", "Her soluk alana regresyon demek.", "Jedes helle Areal als Regression zu bezeichnen."),
    lim: t("A real scar, earlier biopsy or dermatofibroma can look similar.", "Gerçek skar, önceki biyopsi veya dermatofibrom benzer görünebilir.", "Eine echte Narbe, eine frühere Biopsie oder ein Dermatofibrom kann ähnlich aussehen."),
    why: t("Fibrosis of the papillary dermis was found under such areas.", "Bu alanların altında papiller dermiste fibroz bulunmuştur.", "Unter solchen Arealen fand sich eine Fibrose der papillären Dermis."),
    whyRefs: ["rezze-histology-2006", "marghoob-afp-2013"],
    sim: ["central-white-patch", "regression-structures", "shiny-white-blotches-strands"], dx: ["melanoma", "nevus", "scar"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "menzies-hypomelanotic-2008", "lallas-regression-2012"]
  });
  S("regression-structures", "structureless", {
    composedOf: ["scar-like-depigmentation", "peppering"],
    n: t("Regression structures", "Regresyon yapıları", "Regressionsstrukturen"),
    syn: ["regression"],
    desc: t("White structureless zones with gray dots or blue areas", "Gri nokta veya mavi alanların eşlik ettiği beyaz yapısız alanlar", "Weiße strukturlose Zonen mit grauen Punkten oder blauen Arealen"),
    loc: ["trunk_extremity"], at: ["within"],
    def: t("A combination of scar-like white areas and blue-gray granules or areas in one lesion.", "Aynı lezyonda skar benzeri beyaz alanlar ile mavi-gri granül veya alanların birlikteliği.", "Kombination aus narbenartigen weißen Arealen und blaugrauen Granula oder Arealen in einer Läsion."),
    look: t("Name the components one by one, then estimate how much of the lesion they cover.", "Bileşenleri tek tek adlandır, sonra lezyonun ne kadarını kapladıklarını tahmin et.", "Benenne die Bestandteile einzeln und schätze dann, wie viel der Läsion sie einnehmen."),
    trap: t("Counting the combination and each component as separate findings.", "Birlikteliği ve her bileşeni ayrı bulgu olarak saymak.", "Die Kombination und jede Komponente als getrennte Befunde zu zählen."),
    lim: t("Extensive regression can hide the original lesion. Histopathologists also disagree more often on such lesions.", "Yaygın regresyon asıl lezyonu gizleyebilir. Bu lezyonlarda patologlar arasında da görüş ayrılığı daha sıktır.", "Eine ausgedehnte Regression kann die ursprüngliche Läsion verdecken. Auch Pathologen sind sich bei solchen Läsionen häufiger uneinig."),
    why: t("White areas go with fibrosis, blue-gray areas with melanin and macrophages in the dermis.", "Beyaz alanlar fibrozla, mavi-gri alanlar dermisteki melanin ve makrofajlarla ilişkilidir.", "Weiße Areale gehen mit Fibrose einher, blaugraue mit Melanin und Makrophagen in der Dermis."),
    whyRefs: ["lallas-regression-2012", "marghoob-afp-2013"],
    sim: ["blue-white-veil", "scar-like-depigmentation", "peppering"], dx: ["melanoma", "melanoma_in_situ", "lichen_planus_like_keratosis", "nevus"], spec: "supportive", lvl: 3,
    refs: ["kittler-terminology-2016", "lallas-mis-2018", "seidenari-regression-2010", "lallas-regression-2012", "bugatti-lplk-2007"]
  });
  S("milky-red-areas", "structureless", {
    n: t("Milky-red areas", "Süt kırmızısı alanlar", "Milchig-rote Areale"),
    syn: ["pink structureless area"],
    desc: t("Pink structureless zone", "Pembe yapısız alan", "Rosa strukturlose Zone"),
    loc: ["any"], at: ["raised", "within"],
    def: t("Pink to milky-red areas without distinct vessels.", "Seçilebilen damar içermeyen pembe-süt kırmızısı alanlar.", "Rosa bis milchig-rote Areale ohne abgrenzbare Gefäße."),
    look: t("Reduce pressure to a minimum. Pressing empties the vessels and the pink disappears.", "Basıyı en aza indir. Bastırınca damarlar boşalır ve pembe renk kaybolur.", "Verringere den Druck auf ein Minimum. Druck leert die Gefäße und das Rosa verschwindet."),
    trap: t("Dismissing pink as inflammation because no brown is present.", "Kahverengi yok diye pembeyi iltihap saymak.", "Rosa als Entzündung abzutun, weil kein Braun vorhanden ist."),
    lim: t("The significance depends on context. Vascular signs are weaker than pigmented ones.", "Anlamı bağlama göre değişir. Damarsal bulgular pigmentli yapılardan daha zayıf kanıttır.", "Die Bedeutung hängt vom Kontext ab. Vaskuläre Zeichen sind schwächer als pigmentierte."),
    sim: ["milky-red-globules", "hemorrhagic-structureless-area"], dx: ["melanoma", "amelanotic_melanoma"], spec: "supportive", lvl: 3,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "weber-dermatoscopy-2018"]
  });
  S("central-white-patch", "structureless", {
    n: t("Central white patch", "Merkezi beyaz alan", "Zentrales weißes Areal"),
    syn: ["white scar-like patch"],
    desc: t("White structureless zone, central", "Merkezde beyaz yapısız alan", "Weiße strukturlose Zone, zentral"),
    loc: ["trunk_extremity"], at: ["centre"],
    def: t("A white area in the center of a lesion, often with a fine network around it.", "Lezyonun merkezinde, sıklıkla ince bir ağla çevrili beyaz alan.", "Weißes Areal im Zentrum einer Läsion, oft von einem zarten Netz umgeben."),
    look: t("Look for the pair: white center and delicate peripheral network. Palpation adds information.", "İkiliyi ara: beyaz merkez ve ince periferik ağ. Palpasyon ek bilgi verir.", "Suche das Paar aus weißem Zentrum und zartem peripherem Netz. Die Palpation liefert Zusatzinformation."),
    trap: t("Applying it to an eccentric white area.", "Eksantrik beyaz alan için kullanmak.", "Den Begriff auf ein exzentrisches weißes Areal anzuwenden."),
    lim: t("Only about a third of dermatofibromas showed the classic pair; some looked like melanoma.", "Dermatofibromların yalnızca yaklaşık üçte biri klasik ikiliyi gösterdi; bazıları melanoma benziyordu.", "Nur etwa ein Drittel der Dermatofibrome zeigte das klassische Paar; einige ähnelten Melanomen."),
    sim: ["scar-like-depigmentation"], dx: ["dermatofibroma"], spec: "strong_in_context", lvl: 1, refs: ["kittler-terminology-2016", "zaballos-dermatofibroma-2008"]
  });
  S("shiny-white-blotches-strands", "white", {
    polarisedOnly: true,
    n: t("Shiny white blotches and strands", "Parlak beyaz alan ve şeritler", "Glänzend weiße Flecken und Stränge"),
    syn: ["shiny white areas", "shiny white clods"],
    desc: t("Shiny white clods or structureless areas", "Parlak beyaz kümeler veya yapısız alanlar", "Glänzend weiße Schollen oder strukturlose Areale"),
    loc: ["any"], at: ["within"],
    def: t("Bright white patches or long, loosely bordered bands seen with polarized light.", "Polarize ışıkta görülen parlak beyaz alanlar veya uzun, sınırı belirsiz şeritler.", "Hell weiße Flecken oder lange, unscharf begrenzte Bänder im polarisierten Licht."),
    look: t("Compare polarized and non-polarized views of the same field.", "Aynı alanı polarize ve polarize olmayan ışıkta karşılaştır.", "Vergleiche dasselbe Feld mit und ohne Polarisation."),
    trap: t("Merging them with the short perpendicular streaks.", "Kısa, birbirine dik çizgilerle bir tutmak.", "Sie mit den kurzen, senkrechten Streifen gleichzusetzen."),
    lim: t("Both together were specific for non-pigmented basal cell carcinoma in one study, but sensitivity was low.", "Bir çalışmada ikisinin birlikteliği pigmentsiz bazal hücreli karsinom için özgüldü; duyarlılığı düşüktü.", "Beide zusammen waren in einer Studie spezifisch für nicht pigmentierte Basalzellkarzinome, die Sensitivität war gering."),
    why: t("They have been attributed to an altered stroma around the tumor.", "Tümör çevresindeki değişmiş stromaya bağlanmıştır.", "Sie wurden einem veränderten Stroma um den Tumor zugeschrieben."),
    whyStatus: "proposed", whyRefs: ["marghoob-afp-2013"],
    sim: ["shiny-white-streaks", "scar-like-depigmentation"], dx: ["basal_cell_carcinoma"], spec: "strong_in_context", lvl: 2,
    refs: ["kittler-terminology-2016", "navarrete-white-blotches-2016", "reiter-bcc-features-2020"]
  });
  // ---------------------------------------------------------------- vascular structures
  S("dotted-vessels", "vessels", {
    n: t("Dotted vessels", "Noktasal damarlar", "Punktförmige Gefäße"),
    syn: ["pinpoint vessels", "red dots"],
    desc: t("Vessels as dots", "Nokta biçimli damarlar", "Gefäße als Punkte"),
    loc: ["any"], at: ["within"],
    def: t("Tiny red points without visible length or loops.", "Uzunluğu veya kıvrımı seçilmeyen çok küçük kırmızı noktalar.", "Winzige rote Punkte ohne sichtbare Länge oder Schlingen."),
    look: t("Zoom in. If a point uncoils into a ball of loops, it is a glomerular vessel.", "Yakınlaştır. Nokta bir kıvrım yumağına açılıyorsa glomerüler damardır.", "Vergrößere. Löst sich ein Punkt in ein Knäuel auf, ist es ein glomeruläres Gefäß."),
    trap: t("Pressing too hard and missing them.", "Fazla bastırıp damarları kaçırmak.", "Zu fest zu drücken und sie zu übersehen."),
    lim: t("Seen in Spitz nevi, thin amelanotic melanoma, Bowen disease and inflammation. Not specific alone.", "Spitz nevüs, ince amelanotik melanom, Bowen hastalığı ve inflamasyonda görülür. Tek başına özgül değildir.", "Bei Spitz-Nävi, dünnen amelanotischen Melanomen, Morbus Bowen und Entzündungen möglich. Allein nicht spezifisch."),
    why: t("Dermoscopy looks from above. A capillary loop standing upright is seen end-on and appears as a dot.", "Dermatoskopi yukarıdan bakar. Dik duran kapiller halka uçtan görülür ve nokta gibi görünür.", "Die Dermatoskopie blickt von oben. Eine senkrecht stehende Kapillarschlinge erscheint von der Spitze her als Punkt."),
    whyRefs: ["ayhan-vessels-2015", "dermnet-correlation"],
    sim: ["glomerular-vessels", "comma-vessels"], dx: ["spitz_nevus", "melanoma", "amelanotic_melanoma", "bowen_disease", "inflammatory_dermatosis"], spec: "non_specific", lvl: 1,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "ayhan-vessels-2015"]
  });
  S("glomerular-vessels", "vessels", {
    n: t("Glomerular vessels", "Glomerüler damarlar", "Glomeruläre Gefäße"),
    syn: ["coiled vessels"],
    desc: t("Coiled vessels", "Yumak biçimli damarlar", "Geknäuelte Gefäße"),
    loc: ["any"], at: ["within"],
    def: t("Tightly wound vessels that look like small balls of wool.", "Küçük yün yumağı gibi görünen, sıkıca kıvrılmış damarlar.", "Eng gewundene Gefäße, die wie kleine Wollknäuel aussehen."),
    look: t("Look for clusters and for surface scale in the same field.", "Kümeleri ve aynı alanda yüzey skuamını ara.", "Achte auf Gruppen und auf Schuppen im selben Feld."),
    trap: t("Diagnosing psoriasis or Bowen disease from vessel shape while ignoring arrangement.", "Dizilime bakmadan damar şeklinden psoriasis veya Bowen tanısı koymak.", "Allein aus der Gefäßform Psoriasis oder Morbus Bowen abzuleiten, ohne die Anordnung zu beachten."),
    lim: t("Typical of Bowen disease in small series, but also found in psoriasis, basal cell and invasive squamous cell carcinoma.", "Küçük serilerde Bowen hastalığı için tipiktir; psoriasis, bazal hücreli ve invaziv skuamöz hücreli karsinomda da bulunur.", "In kleinen Serien typisch für Morbus Bowen, aber auch bei Psoriasis, Basalzell- und invasivem Plattenepithelkarzinom."),
    why: t("Coils reflect winding vessels in the superficial dermis.", "Yumaklar, yüzeyel dermisteki kıvrımlı damarları yansıtır.", "Die Knäuel spiegeln gewundene Gefäße in der oberen Dermis wider."),
    whyRefs: ["dermnet-correlation"],
    sim: ["dotted-vessels", "string-of-pearls-vessels"], dx: ["bowen_disease", "squamous_cell_carcinoma", "clear_cell_acanthoma", "inflammatory_dermatosis"], spec: "supportive", lvl: 1,
    refs: ["kittler-terminology-2016", "zalaudek-bowen-2004", "cameron-bowen-2010", "argenziano-vessels-2004", "ayhan-vessels-2015"]
  });
  S("comma-vessels", "vessels", {
    n: t("Comma vessels", "Virgül damarlar", "Kommaförmige Gefäße"),
    syn: ["curved vessels"],
    desc: t("Curved vessels", "Kavisli damarlar", "Gebogene Gefäße"),
    loc: ["any"], at: ["within"],
    def: t("Short, gently curved vessels with little branching.", "Çok az dallanan, kısa ve hafif kavisli damarlar.", "Kurze, leicht gebogene Gefäße mit kaum Verzweigung."),
    look: t("Check for one gentle bend and similar shapes across the lesion.", "Tek bir hafif kavis ve lezyon boyunca benzer şekiller olup olmadığına bak.", "Prüfe auf eine einzelne sanfte Biegung und ähnliche Formen in der ganzen Läsion."),
    trap: t("Ignoring a second vessel type next to the comma vessels.", "Virgül damarların yanındaki ikinci damar tipini göz ardı etmek.", "Einen zweiten Gefäßtyp neben den Kommagefäßen zu übersehen."),
    lim: t("Regular comma vessels argued against melanoma in one study. They do not exclude it.", "Bir çalışmada düzenli virgül damarlar melanoma karşıt bulguydu. Melanomu dışlamaz.", "Regelmäßige Kommagefäße sprachen in einer Studie gegen ein Melanom. Sie schließen es nicht aus."),
    why: t("The bend is the visible part of a vessel that curves within the lesion.", "Kavis, lezyon içinde kıvrılan damarın görünen bölümüdür.", "Die Biegung ist der sichtbare Teil eines Gefäßes, das sich in der Läsion krümmt."),
    whyRefs: ["ayhan-vessels-2015"],
    sim: ["hairpin-vessels", "dotted-vessels"], dx: ["dermal_nevus", "nevus"], spec: "supportive", lvl: 1,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "menzies-hypomelanotic-2008", "ayhan-vessels-2015"]
  });
  S("hairpin-vessels", "vessels", {
    n: t("Hairpin vessels", "Firkete damarlar", "Haarnadelgefäße"),
    syn: ["looped vessels"],
    desc: t("Looped vessels", "Halka biçimli damarlar", "Schleifenförmige Gefäße"),
    loc: ["any"], at: ["raised", "periphery"],
    def: t("Two parallel limbs joined at one end like a hairpin.", "Bir ucu firkete gibi birleşen iki paralel kol.", "Zwei parallele Schenkel, an einem Ende wie eine Haarnadel verbunden."),
    look: t("Look for the turn and for a whitish halo, which points to keratinizing tumors.", "Dönüş yerini ve keratinize tümörü düşündüren beyazımsı haleyi ara.", "Suche die Umkehrstelle und einen weißlichen Hof, der auf verhornende Tumoren hinweist."),
    trap: t("Assuming seborrheic keratosis without looking for its other features.", "Diğer bulguları aramadan seboreik keratoz varsaymak.", "Ohne weitere Merkmale von einer seborrhoischen Keratose auszugehen."),
    lim: t("Also seen in squamous cell carcinoma, keratoacanthoma and thick amelanotic melanoma.", "Skuamöz hücreli karsinom, keratoakantom ve kalın amelanotik melanomda da görülür.", "Auch bei Plattenepithelkarzinom, Keratoakanthom und dicken amelanotischen Melanomen."),
    why: t("Vessels are drawn out into long loops by the thickened epidermis of a raised lesion.", "Kabarık lezyonun kalınlaşmış epidermisi damarları uzun halkalar halinde uzatır.", "Die verdickte Epidermis einer erhabenen Läsion zieht die Gefäße zu langen Schlingen aus."),
    whyRefs: ["dermnet-correlation"],
    sim: ["comma-vessels", "linear-irregular-vessels", "corkscrew-vessels"], dx: ["seborrheic_keratosis", "squamous_cell_carcinoma", "keratoacanthoma", "viral_wart", "amelanotic_melanoma"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "zalaudek-progression-2012", "ayhan-vessels-2015"]
  });
  S("arborizing-vessels", "vessels", {
    canon: true,
    n: t("Arborizing vessels", "Dallanan damarlar", "Arborisierende Gefäße"),
    syn: ["arborising vessels", "branched vessels", "tree-like telangiectasia"],
    desc: t("Branched vessels", "Dallanan damarlar", "Verzweigte Gefäße"),
    loc: ["any"], at: ["surface"],
    def: t("Bright red, sharply focused thick vessels that divide into finer branches.", "Daha ince dallara ayrılan, parlak kırmızı, net odaklı kalın damarlar.", "Hellrote, scharf abgebildete dicke Gefäße, die sich in feinere Äste teilen."),
    look: t("Find the stem and follow it to the thin end branches. Check the focus.", "Ana dalı bul ve ince uç dallara kadar izle. Netliğe dikkat et.", "Suche den Stamm und folge ihm bis zu den dünnen Endästen. Achte auf die Schärfe."),
    trap: t("Calling the blurred, dull vessels of sun-damaged skin arborizing.", "Güneş hasarlı derinin bulanık, soluk damarlarına dallanan damar demek.", "Die unscharfen, matten Gefäße lichtgeschädigter Haut als arborisierend zu bezeichnen."),
    lim: t("Common in basal cell carcinoma, but also in cysts, Merkel cell carcinoma and adnexal tumors.", "Bazal hücreli karsinomda sıktır; kist, Merkel hücreli karsinom ve adneks tümörlerinde de olur.", "Häufig beim Basalzellkarzinom, aber auch bei Zysten, Merkelzellkarzinom und Adnextumoren."),
    why: t("The vessels run just under the epidermis over the tumor and parallel to the surface, so stem and branches stay in focus.", "Damarlar tümörün üzerinde, epidermisin hemen altında yüzeye paralel uzanır; gövde ve dallar net görünür.", "Die Gefäße verlaufen dicht unter der Epidermis über dem Tumor und parallel zur Oberfläche, daher bleiben Stamm und Äste scharf."),
    whyRefs: ["ayhan-vessels-2015"],
    sim: ["linear-irregular-vessels", "telangiectasia", "crown-vessels"], dx: ["basal_cell_carcinoma", "merkel_cell_carcinoma", "adnexal_tumor", "cyst"], spec: "strong_in_context", lvl: 1,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "reiter-bcc-features-2020", "altamura-bcc-2010", "ayhan-vessels-2015"]
  });
  S("telangiectasia", "vessels", {
    canon: true,
    n: t("Fine telangiectasias", "İnce telenjiektaziler", "Teleangiektasien"),
    syn: ["short fine telangiectasias", "microarborizing vessels", "Telenjiektazi", "Teleangiectasia"],
    desc: t("Thin, short linear vessels with few branches", "Az dallanan, ince ve kısa çizgisel damarlar", "Dünne, kurze lineare Gefäße mit wenigen Ästen"),
    loc: ["any"], at: ["surface"],
    def: t("Thin, short red vessels with few or no branches.", "Hiç dallanmayan veya az dallanan ince, kısa kırmızı damarlar.", "Dünne, kurze rote Gefäße mit wenigen oder keinen Ästen."),
    look: t("Compare caliber with arborizing vessels. No thick stem is present here.", "Çapı dallanan damarlarla karşılaştır. Burada kalın bir ana dal yoktur.", "Vergleiche das Kaliber mit arborisierenden Gefäßen. Ein dicker Stamm fehlt hier."),
    trap: t("Giving them too much weight in sun-damaged skin, where similar vessels are normal.", "Benzer damarların olağan olduğu güneş hasarlı deride onlara gereğinden fazla anlam yüklemek.", "Sie in lichtgeschädigter Haut überzubewerten, wo ähnliche Gefäße normal sind."),
    lim: t("More frequent in superficial basal cell carcinoma, yet common in normal sun-damaged skin.", "Yüzeyel bazal hücreli karsinomda daha sıktır; normal güneş hasarlı deride de yaygındır.", "Häufiger beim superfiziellen Basalzellkarzinom, aber auch in normaler lichtgeschädigter Haut verbreitet."),
    diff: t("Thin and short without a thick stem; arborizing vessels have a stem and ordered branches.", "İnce ve kısadır, kalın ana dalı yoktur; dallanan damarda ana dal ve düzenli dallar vardır.", "Dünn und kurz ohne dicken Stamm; arborisierende Gefäße haben Stamm und geordnete Äste."),
    sim: ["arborizing-vessels", "linear-irregular-vessels"], dx: ["basal_cell_carcinoma", "sun_damaged_skin"], spec: "non_specific", lvl: 2,
    refs: ["reiter-bcc-features-2020", "altamura-bcc-2010", "ayhan-vessels-2015"]
  });
  S("linear-irregular-vessels", "vessels", {
    n: t("Linear irregular vessels", "Düzensiz çizgisel damarlar", "Linear-irreguläre Gefäße"),
    syn: ["serpentine vessels"],
    desc: t("Serpentine vessels", "Yılansı damarlar", "Serpentine Gefäße"),
    loc: ["any"], at: ["within"],
    def: t("Red lines with several bends that differ in length, width and direction.", "Uzunluğu, kalınlığı ve yönü değişen, birkaç kıvrımlı kırmızı çizgiler.", "Rote Linien mit mehreren Biegungen und wechselnder Länge, Breite und Richtung."),
    look: t("Look for lack of order: no common direction, no common caliber.", "Düzensizliği ara: ortak yön ve ortak çap yoktur.", "Achte auf fehlende Ordnung: keine gemeinsame Richtung, kein gemeinsames Kaliber."),
    trap: t("Describing any single winding vessel as this pattern.", "Tek bir kıvrımlı damarı bu patern olarak tanımlamak.", "Ein einzelnes gewundenes Gefäß als dieses Muster zu beschreiben."),
    lim: t("Frequent in melanoma, but also in flat basal cell carcinoma, squamous cell carcinoma and others.", "Melanomda sıktır; düz bazal hücreli karsinom, skuamöz hücreli karsinom ve başka tümörlerde de olur.", "Häufig beim Melanom, aber auch bei flachem Basalzellkarzinom, Plattenepithelkarzinom und anderen."),
    sim: ["arborizing-vessels", "hairpin-vessels", "corkscrew-vessels", "telangiectasia"], dx: ["melanoma", "amelanotic_melanoma", "basal_cell_carcinoma", "squamous_cell_carcinoma"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "zalaudek-progression-2012", "ayhan-vessels-2015"]
  });
  S("corkscrew-vessels", "vessels", {
    n: t("Corkscrew vessels", "Tirbuşon damarlar", "Korkenziehergefäße"),
    syn: ["helical vessels"],
    desc: t("Helical vessels", "Sarmal damarlar", "Helikale Gefäße"),
    loc: ["any"], at: ["raised"],
    def: t("Vessels twisted around a long axis like a corkscrew.", "Uzun bir eksen çevresinde tirbuşon gibi dönen damarlar.", "Gefäße, die sich korkenzieherartig um eine Längsachse winden."),
    look: t("Look for repeated turns along one axis instead of a tight ball.", "Sıkı yumak yerine tek eksen boyunca yinelenen dönüşleri ara.", "Achte auf wiederholte Windungen entlang einer Achse statt auf ein enges Knäuel."),
    trap: t("Calling a twisted hairpin vessel corkscrew after seeing one bend.", "Tek kıvrım görüp bükülmüş firkete damara tirbuşon demek.", "Ein verdrehtes Haarnadelgefäß nach einer Windung als Korkenzieher zu bezeichnen."),
    lim: t("Reported in thick melanoma and metastasis. Findings in basal cell carcinoma differ between studies.", "Kalın melanom ve metastazda bildirilmiştir. Bazal hücreli karsinomdaki sıklığı çalışmalara göre değişir.", "Bei dicken Melanomen und Metastasen berichtet. Angaben zum Basalzellkarzinom schwanken zwischen Studien."),
    sim: ["hairpin-vessels", "glomerular-vessels", "linear-irregular-vessels"], dx: ["amelanotic_melanoma", "melanoma_metastasis", "basal_cell_carcinoma"], spec: "supportive", lvl: 3,
    diff: t("Turns follow a long axis; glomerular vessels are wound into a ball.", "Dönüşler uzun eksen boyuncadır; glomerüler damarlar yumak oluşturur.", "Die Windungen folgen einer Längsachse; glomeruläre Gefäße bilden ein Knäuel."),
    refs: ["kittler-terminology-2016", "ayhan-vessels-2015"]
  });
  S("crown-vessels", "vessels", {
    n: t("Crown vessels", "Taç damarlar", "Kronengefäße"),
    syn: ["radial peripheral vessels"],
    desc: t("Radial vessels", "Radyal damarlar", "Radial angeordnete Gefäße"),
    loc: ["face", "any"], at: ["periphery"],
    def: t("Vessels at the edge that run towards the center and do not cross it.", "Kenardan merkeze uzanan ve merkezi geçmeyen damarlar.", "Gefäße am Rand, die zum Zentrum ziehen und es nicht kreuzen."),
    look: t("Check that the vessels stop before the center and look for yellow-white lobules.", "Damarların merkezden önce bittiğini doğrula ve sarı-beyaz lobülleri ara.", "Prüfe, ob die Gefäße vor dem Zentrum enden, und suche gelb-weiße Läppchen."),
    trap: t("Confusing them with arborizing vessels, which cross the lesion.", "Lezyonu geçen dallanan damarlarla karıştırmak.", "Sie mit arborisierenden Gefäßen zu verwechseln, die die Läsion kreuzen."),
    lim: t("Typical of sebaceous hyperplasia, also described in molluscum contagiosum.", "Sebase hiperplazide tipiktir; molluskum kontagiozumda da tanımlanmıştır.", "Typisch für Talgdrüsenhyperplasie, auch bei Mollusca contagiosa beschrieben."),
    sim: ["arborizing-vessels"], dx: ["sebaceous_hyperplasia", "molluscum_contagiosum"], spec: "strong_in_context", lvl: 2,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "ayhan-vessels-2015"]
  });
  S("string-of-pearls-vessels", "vessels", {
    n: t("String-of-pearls vessels", "İnci dizisi damarlar", "Perlschnurartige Gefäße"),
    syn: ["serpiginous arrangement"],
    desc: t("Dotted or coiled vessels in winding lines", "Kıvrımlı çizgiler halinde dizilen noktasal veya yumak damarlar", "Punkt- oder knäuelförmige Gefäße in gewundenen Linien"),
    loc: ["trunk_extremity"], at: ["whole"],
    def: t("Dotted or coiled vessels lined up in curved rows.", "Kavisli sıralar halinde dizilen noktasal veya yumak damarlar.", "Punkt- oder knäuelförmige Gefäße, in gebogenen Reihen angeordnet."),
    look: t("Step back from the single vessel and look at the row.", "Tek damardan uzaklaşıp sıralanışa bak.", "Löse dich vom Einzelgefäß und betrachte die Reihe."),
    trap: t("Naming the vessel type and forgetting the arrangement.", "Damar tipini söyleyip dizilimi unutmak.", "Den Gefäßtyp zu nennen und die Anordnung zu vergessen."),
    lim: t("The term belongs to clear cell acanthoma, a rare lesion.", "Terim, nadir görülen berrak hücreli akantom için kullanılır.", "Der Begriff gehört zum seltenen Klarzellakanthom."),
    diff: t("Arrangement in lines separates it from the clustered coils of Bowen disease.", "Çizgisel dizilim, Bowen hastalığındaki kümelenmiş yumaklardan ayırır.", "Die lineare Anordnung trennt sie von den gruppierten Knäueln des Morbus Bowen."),
    sim: ["glomerular-vessels", "dotted-vessels"], dx: ["clear_cell_acanthoma"], spec: "strong_in_context", lvl: 3,
    refs: ["kittler-terminology-2016", "ayhan-vessels-2015", "rosendahl-prediction-2014"]
  });
  S("polymorphous-vessels", "vessels", {
    canon: true,
    n: t("Polymorphous vessels", "Polimorf damarlar", "Polymorphe Gefäße"),
    syn: ["more than one vessel shape", "Birden fazla damar biçimi"],
    desc: t("Several vessel types together", "Birden fazla damar tipi bir arada", "Mehrere Gefäßtypen nebeneinander"),
    loc: ["any"], at: ["within"],
    def: t("Two or more vessel types in one lesion, none clearly dominant.", "Aynı lezyonda, hiçbiri belirgin baskın olmayan iki veya daha fazla damar tipi.", "Zwei oder mehr Gefäßtypen in einer Läsion, ohne dass einer klar überwiegt."),
    look: t("Name each vessel type. You need at least two before using the term.", "Her damar tipini adlandır. Bu terim için en az iki tip gerekir.", "Benenne jeden Gefäßtyp. Für den Begriff brauchst du mindestens zwei."),
    trap: t("Using the term when vessels merely vary in length.", "Damarların yalnızca uzunluğu farklıyken bu terimi kullanmak.", "Den Begriff zu verwenden, wenn Gefäße nur unterschiedlich lang sind."),
    lim: t("A warning sign in the right context, not specific for one tumor. A single stray vessel does not count.", "Uygun bağlamda uyarı bulgusudur, tek bir tümöre özgü değildir. Tek bir farklı damar yeterli değildir.", "Im passenden Kontext ein Warnzeichen, aber nicht spezifisch für einen Tumor. Ein einzelnes abweichendes Gefäß zählt nicht."),
    diff: t("Several types coexist; linear irregular vessels are one type with variable form.", "Birden fazla tip bir aradadır; düzensiz çizgisel damarlar ise değişken biçimli tek tiptir.", "Mehrere Typen bestehen nebeneinander; linear-irreguläre Gefäße sind ein einziger, variabler Typ."),
    sim: ["linear-irregular-vessels", "dotted-vessels"], dx: ["melanoma", "amelanotic_melanoma", "basal_cell_carcinoma", "squamous_cell_carcinoma"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "argenziano-vessels-2004", "rosendahl-prediction-2014", "ayhan-vessels-2015"]
  });
  S("red-lacunae", "vessels", {
    n: t("Red lacunae", "Kırmızı lakünler", "Rote Lakunen"),
    syn: ["red-purple clods", "red lagoons", "dark lacunae"],
    desc: t("Red or purple clods", "Kırmızı veya mor kümeler", "Rote oder violette Schollen"),
    loc: ["any"], at: ["whole"],
    def: t("Sharply bordered round to oval red, maroon or blue-black areas separated by pale tissue.", "Soluk doku ile ayrılan, keskin sınırlı, yuvarlak-oval kırmızı, bordo veya mavi-siyah alanlar.", "Scharf begrenzte runde bis ovale rote, weinrote oder blauschwarze Areale, durch helles Gewebe getrennt."),
    look: t("Check inside the clods. There should be no separate vessels in them.", "Kümelerin içine bak. İçlerinde ayrı damar bulunmamalı.", "Schau in die Schollen hinein. Einzelne Gefäße sollten darin fehlen."),
    trap: t("Accepting lacuna-like areas despite brown pigment, vessels inside or a history of change.", "Kahverengi pigment, içeride damar veya değişim öyküsüne karşın lakün benzeri alanları kabul etmek.", "Lakunenartige Areale trotz braunem Pigment, innenliegender Gefäße oder Veränderung in der Anamnese zu akzeptieren."),
    lim: t("Typical of hemangioma and angiokeratoma. Melanoma metastases can show lacuna-like areas.", "Hemanjiyom ve anjiyokeratomda tipiktir. Melanom metastazlarında lakün benzeri alanlar görülebilir.", "Typisch für Hämangiom und Angiokeratom. Melanommetastasen können lakunenartige Areale zeigen."),
    why: t("The clods are dilated blood spaces. Their color changes with the oxygen content of the blood.", "Kümeler genişlemiş kan boşluklarıdır. Renkleri kanın oksijen içeriğine göre değişir.", "Die Schollen sind erweiterte Bluträume. Ihre Farbe ändert sich mit dem Sauerstoffgehalt des Blutes."),
    whyRefs: ["marghoob-afp-2013", "dermnet-correlation"],
    sim: ["milky-red-globules", "hemorrhagic-structureless-area", "blue-gray-ovoid-nests"], dx: ["hemangioma", "angiokeratoma", "melanoma_metastasis"], spec: "strong_in_context", lvl: 1,
    refs: ["kittler-terminology-2016", "zaballos-angiokeratoma-2007", "zaballos-thh-2015", "rosendahl-prediction-2014", "donghia-metastases-2026"]
  });
  S("hemorrhagic-structureless-area", "structureless", {
    canon: true, siteFeature: true,
    n: t("Red to black structureless blood area", "Kırmızı-siyah yapısız kanama alanı", "Rot-schwarze strukturlose Blutung"),
    syn: ["homogeneous haemorrhagic pigmentation", "blood spots"],
    desc: t("Red to black structureless zone", "Kırmızı-siyah yapısız alan", "Rote bis schwarze strukturlose Zone"),
    loc: ["acral", "nail"], at: ["within", "nail_plate"],
    def: t("An even red, maroon or red-black area without lines, as seen with blood under horn or nail.", "Boynuzsu tabaka veya tırnak altındaki kana uyan, çizgi içermeyen kırmızı, bordo veya kırmızı-siyah alan.", "Gleichmäßig rotes, weinrotes oder rot-schwarzes Areal ohne Linien, wie bei Blut unter Hornschicht oder Nagel."),
    look: t("Look for a red tone at the edge and separate round globules nearby. In the nail, also check for streaks at the distal end.", "Kenarda kırmızı ton ve yakınında ayrı yuvarlak globüller ara. Tırnakta distal uçtaki çizgilenmeye de bak.", "Achte auf einen Rotton am Rand und einzelne runde Globuli in der Nähe. Am Nagel auch auf Streifen am distalen Ende achten."),
    trap: t("Regarding visible blood as proof that no tumor lies beneath.", "Görülen kanı, altında tümör olmadığının kanıtı saymak.", "Sichtbares Blut als Beweis dafür zu werten, dass kein Tumor darunter liegt."),
    lim: t("Blood spots did not exclude nail melanoma. Subcorneal blood can also follow the ridges.", "Kan lekeleri tırnak melanomunu dışlamamıştır. Subkorneal kan sırtları da izleyebilir.", "Blutflecken schlossen ein Nagelmelanom nicht aus. Subkorneales Blut kann auch den Leisten folgen."),
    why: t("The color comes from blood pigment, not melanin.", "Renk melaninden değil, kan pigmentinden kaynaklanır.", "Die Farbe stammt von Blutfarbstoff, nicht von Melanin."),
    whyRefs: ["elmas-hematoma-2020", "rosendahl-prediction-2014"],
    sim: ["red-lacunae", "irregular-blotch", "parallel-ridge-pattern", "irregular-nail-lines"], dx: ["subcorneal_hematoma", "subungual_hemorrhage"], spec: "strong_in_context", lvl: 2,
    refs: ["elmas-hematoma-2020", "ronger-nail-2002", "bertanha-nail-2024"], ev: "study"
  });
  S("white-collarette", "white", {
    n: t("White collarette", "Beyaz yakalık", "Weiße Collerette"),
    syn: ["peripheral white scale rim"],
    desc: t("White ring at the edge", "Kenarda beyaz halka", "Weißer Ring am Rand"),
    loc: ["any"], at: ["periphery"],
    def: t("A white rim around a reddish, usually raised lesion.", "Çoğunlukla kabarık, kırmızımsı bir lezyonun çevresindeki beyaz halka.", "Weißer Randsaum um eine rötliche, meist erhabene Läsion."),
    look: t("Follow the base of the nodule and look for a complete white ring.", "Nodülün tabanını izle ve tam bir beyaz halka ara.", "Folge der Basis des Knotens und suche einen vollständigen weißen Ring."),
    trap: t("Accepting the pattern when vessels are also visible.", "Damarlar da görünürken paterni yeterli saymak.", "Das Muster zu akzeptieren, obwohl auch Gefäße sichtbar sind."),
    lim: t("Supports pyogenic granuloma in combination. The authors stress that dermoscopy does not replace histology.", "Diğer bulgularla birlikte piyojenik granülomu destekler. Yazarlar dermatoskopinin histolojinin yerini tutmadığını vurgular.", "Stützt in Kombination ein pyogenes Granulom. Die Autoren betonen, dass die Dermatoskopie die Histologie nicht ersetzt."),
    diff: t("The ring follows the border; white lines cross the interior.", "Halka sınırı izler; beyaz çizgiler iç bölümü keser.", "Der Ring folgt dem Rand; weiße Linien durchqueren das Innere."),
    sim: ["shiny-white-streaks", "white-circles"], dx: ["pyogenic_granuloma"], spec: "supportive", lvl: 2, ev: "study", refs: ["zaballos-pyogenic-2010"]
  });
  // ---------------------------------------------------------------- basal cell carcinoma
  S("maple-leaf-like-areas", "bcc", {
    canon: true,
    n: t("Maple-leaf-like areas", "Akçaağaç yaprağı benzeri alanlar", "Ahornblattartige Areale"),
    syn: ["leaf-like areas"],
    desc: t("Radial lines joined at a common base", "Ortak bir tabanda birleşen radyal çizgiler", "Radiale Linien an gemeinsamer Basis"),
    loc: ["any"], at: ["periphery"],
    def: t("Brown to gray-blue bulbous projections that join at a base off the center, like a leaf.", "Merkez dışı bir tabanda yaprak gibi birleşen, kahverengiden gri-maviye değişen topuzlu uzantılar.", "Braune bis graublaue kolbige Ausläufer, die sich blattartig an einer exzentrischen Basis verbinden."),
    look: t("Look for a leaf that is not connected to a pigment network.", "Pigment ağıyla bağlantısı olmayan bir yaprak ara.", "Suche ein Blatt ohne Verbindung zu einem Pigmentnetz."),
    trap: t("Reading the projections as pseudopods or radial streaming.", "Uzantıları psödopod veya radyal çizgi sanmak.", "Die Ausläufer als Pseudopodien oder radiales Strömen zu deuten."),
    lim: t("Reliable for expert readers but found in only a minority of basal cell carcinomas.", "Deneyimli gözlemcilerde güvenilirdir; ancak bazal hücreli karsinomların azınlığında bulunur.", "Bei erfahrenen Untersuchern verlässlich, aber nur bei einer Minderheit der Basalzellkarzinome vorhanden."),
    why: t("They correspond to pigmented tumor nests near the junction or in the upper dermis.", "Bileşkeye yakın veya üst dermisteki pigmentli tümör yuvalarına karşılık gelir.", "Sie entsprechen pigmentierten Tumornestern nahe der Junktion oder in der oberen Dermis."),
    whyRefs: ["reiter-bcc-features-2020", "marghoob-afp-2013"],
    sim: ["segmental-radial-lines", "spoke-wheel-areas"], dx: ["basal_cell_carcinoma"], spec: "strong_in_context", lvl: 1,
    refs: ["kittler-terminology-2016", "menzies-bcc-2000", "altamura-bcc-2010", "reiter-bcc-features-2020"]
  });
  S("spoke-wheel-areas", "bcc", {
    n: t("Spoke-wheel areas", "Tekerlek benzeri yapılar", "Speichenradartige Areale"),
    syn: ["spoke wheel-like structures"],
    desc: t("Radial lines converging on a central dot or clod", "Merkezi bir nokta veya kümede birleşen radyal çizgiler", "Radiale Linien, die auf einen zentralen Punkt oder eine Scholle zulaufen"),
    loc: ["any"], at: ["within"],
    def: t("Well-defined projections around a darker central hub.", "Daha koyu merkezi bir göbeğin çevresinde iyi sınırlı uzantılar.", "Gut begrenzte Ausläufer um eine dunklere zentrale Nabe."),
    look: t("Find the hub first, then the spokes. Incomplete wheels are common.", "Önce göbeği, sonra uzantıları bul. Eksik tekerlekler sıktır.", "Suche erst die Nabe, dann die Speichen. Unvollständige Räder sind häufig."),
    trap: t("Expecting a perfect wheel and missing partial forms.", "Kusursuz bir tekerlek bekleyip kısmi biçimleri kaçırmak.", "Ein perfektes Rad zu erwarten und Teilformen zu übersehen."),
    lim: t("Found in fewer than one in ten basal cell carcinomas in one large series.", "Geniş bir seride bazal hücreli karsinomların onda birinden azında bulundu.", "In einer großen Serie bei weniger als jedem zehnten Basalzellkarzinom gefunden."),
    why: t("Tumor nests that radiate from the junction have been described as the correlate.", "Karşılığı olarak bileşkeden ışınsal uzanan tümör yuvaları tanımlanmıştır.", "Als Korrelat wurden von der Junktion ausstrahlende Tumornester beschrieben."),
    whyRefs: ["marghoob-afp-2013"],
    sim: ["concentric-structures", "maple-leaf-like-areas"], dx: ["basal_cell_carcinoma"], spec: "strong_in_context", lvl: 2,
    refs: ["kittler-terminology-2016", "menzies-bcc-2000", "altamura-bcc-2010", "reiter-bcc-features-2020"]
  });
  S("concentric-structures", "bcc", {
    n: t("Concentric structures", "Konsantrik yapılar", "Konzentrische Strukturen"),
    syn: ["concentric globules", "clod within a clod"],
    desc: t("Clod within a clod", "Küme içinde küme", "Scholle in Scholle"),
    loc: ["any"], at: ["within"],
    def: t("Round brown, blue or gray clods with a darker center and no spokes.", "Merkezi daha koyu olan, uzantısı bulunmayan yuvarlak kahverengi, mavi veya gri kümeler.", "Runde braune, blaue oder graue Schollen mit dunklerem Zentrum ohne Speichen."),
    look: t("Look for a target shape and check whether any radial lines are present.", "Hedef benzeri şekli ara ve radyal çizgi olup olmadığına bak.", "Suche eine Zielscheibenform und prüfe, ob radiale Linien vorhanden sind."),
    trap: t("Counting one structure both as concentric and as spoke-wheel.", "Aynı yapıyı hem konsantrik hem tekerlek yapısı saymak.", "Eine Struktur sowohl als konzentrisch als auch als Speichenrad zu zählen."),
    lim: t("The consensus terms overlap: concentric clods are sometimes counted as a variant of spoke-wheel areas.", "Uzlaşı metninde terimler örtüşür; bazı kaynaklar bunları tekerlek yapılarının bir türü sayar.", "Im Konsens überschneiden sich die Begriffe; teils gelten sie als Variante der Speichenradareale."),
    why: t("Tumor nests at the junction and upper dermis are the described correlate.", "Bileşke ve üst dermisteki tümör yuvaları karşılık olarak tanımlanmıştır.", "Als Korrelat sind Tumornester an der Junktion und in der oberen Dermis beschrieben."),
    whyRefs: ["marghoob-afp-2013"],
    sim: ["spoke-wheel-areas", "blue-gray-dots-globules"], dx: ["basal_cell_carcinoma"], spec: "strong_in_context", lvl: 2,
    refs: ["kittler-terminology-2016", "altamura-bcc-2010", "reiter-bcc-features-2020"]
  });
  S("blue-gray-ovoid-nests", "bcc", {
    canon: true,
    n: t("Large blue-gray ovoid nests", "Büyük mavi-gri oval yuvalar", "Blaugraue ovaläre Nester"),
    syn: ["blue-gray ovoid nests", "Mavi-gri oval yuvalar"],
    desc: t("Large blue clods", "Büyük mavi kümeler", "Große blaue Schollen"),
    loc: ["any"], at: ["within"],
    def: t("Well-defined, large, oval blue-gray areas that are not linked to a pigment network.", "Pigment ağıyla bağlantısı olmayan, iyi sınırlı, büyük, oval mavi-gri alanlar.", "Gut begrenzte, große, ovale blaugraue Areale ohne Bezug zu einem Pigmentnetz."),
    look: t("Compare size. Nests are clearly larger than globules.", "Boyutu karşılaştır. Yuvalar globüllerden belirgin biçimde büyüktür.", "Vergleiche die Größe. Nester sind deutlich größer als Globuli."),
    trap: t("Calling a large blue nest a blue-white veil.", "Büyük mavi yuvaya mavi-beyaz peçe demek.", "Ein großes blaues Nest als blau-weißen Schleier zu bezeichnen."),
    lim: t("Supports basal cell carcinoma. Nodular melanoma can also contain blue areas.", "Bazal hücreli karsinomu destekler. Nodüler melanom da mavi alanlar içerebilir.", "Stützt ein Basalzellkarzinom. Auch ein noduläres Melanom kann blaue Areale enthalten."),
    why: t("They correspond to large pigmented tumor nests in the dermis; depth gives the blue color.", "Dermisteki büyük pigmentli tümör yuvalarına karşılık gelir; mavi rengi derinlik verir.", "Sie entsprechen großen pigmentierten Tumornestern in der Dermis; die Tiefe erzeugt das Blau."),
    whyRefs: ["reiter-bcc-features-2020", "marghoob-afp-2013", "dermnet-correlation"],
    sim: ["blue-gray-dots-globules", "homogeneous-blue-pattern", "blue-white-veil", "red-lacunae"], dx: ["basal_cell_carcinoma"], spec: "strong_in_context", lvl: 1,
    refs: ["kittler-terminology-2016", "menzies-bcc-2000", "altamura-bcc-2010", "reiter-bcc-features-2020"]
  });
  S("blue-gray-dots-globules", "bcc", {
    n: t("Multiple blue-gray dots and globules", "Çok sayıda mavi-gri nokta ve globül", "Multiple blaugraue Punkte und Globuli"),
    syn: ["blue-gray globules", "multiple in-focus blue-gray dots"],
    desc: t("Small blue clods and dots", "Küçük mavi küme ve noktalar", "Kleine blaue Schollen und Punkte"),
    loc: ["any"], at: ["within"],
    def: t("Several small, sharply seen blue-gray points or rounded clods.", "Net seçilen, çok sayıda küçük mavi-gri nokta veya yuvarlak küme.", "Mehrere kleine, scharf sichtbare blaugraue Punkte oder rundliche Schollen."),
    look: t("Look for sharp focus and scattered placement, and then for other basal cell carcinoma features.", "Net odak ve dağınık yerleşim ara; sonra diğer bazal hücreli karsinom bulgularına bak.", "Achte auf scharfe Abbildung und lockere Verteilung, dann auf weitere Basaliommerkmale."),
    trap: t("Calling them peppering, or the reverse.", "Bunlara biberleme demek veya tersini yapmak.", "Sie als Pfefferung zu bezeichnen oder umgekehrt."),
    lim: t("Blue clods favored basal cell carcinoma in one series, but melanoma can show blue-gray dots.", "Bir seride mavi kümeler bazal hücreli karsinom lehineydi; melanomda da mavi-gri nokta görülebilir.", "Blaue Schollen sprachen in einer Serie für ein Basalzellkarzinom, Melanome können aber blaugraue Punkte zeigen."),
    why: t("They correspond to small pigmented tumor nests in the dermis.", "Dermisteki küçük pigmentli tümör yuvalarına karşılık gelir.", "Sie entsprechen kleinen pigmentierten Tumornestern in der Dermis."),
    whyRefs: ["marghoob-afp-2013"],
    sim: ["peppering", "blue-gray-ovoid-nests", "concentric-structures"], dx: ["basal_cell_carcinoma"], spec: "supportive", lvl: 2,
    refs: ["menzies-bcc-2000", "altamura-bcc-2010", "popadic-blue-2017", "kittler-terminology-2016"]
  });
  S("ulceration", "surface", {
    n: t("Ulceration", "Ülserasyon", "Ulzeration"),
    syn: ["erosion with crust"],
    desc: t("Loss of surface with blood or serum crust", "Kan veya serum kabuğuyla yüzey kaybı", "Oberflächenverlust mit Blut- oder Serumkruste"),
    loc: ["any"], at: ["surface"],
    def: t("A defect of the surface, often covered by red to orange-brown crust.", "Çoğunlukla kırmızıdan turuncu-kahverengiye değişen kabukla örtülü yüzey kaybı.", "Oberflächendefekt, oft von rötlicher bis orangebrauner Kruste bedeckt."),
    look: t("Look for fibers or hairs stuck to the surface. They suggest leaking serum.", "Yüzeye yapışmış lif veya kıl ara. Serum sızıntısını düşündürür.", "Achte auf haftende Fasern oder Haare. Sie deuten auf austretendes Serum hin."),
    trap: t("Explaining it by trauma without a clear history.", "Açık öykü olmadan travmaya bağlamak.", "Sie ohne klare Anamnese auf ein Trauma zurückzuführen."),
    lim: t("Not specific: basal cell carcinoma, squamous cell carcinoma, melanoma and injury can ulcerate.", "Özgül değildir: bazal ve skuamöz hücreli karsinom, melanom ve yaralanma ülsere olabilir.", "Unspezifisch: Basalzell- und Plattenepithelkarzinom, Melanom und Verletzungen können ulzerieren."),
    diff: t("One larger defect; multiple small erosions are tiny and superficial.", "Tek ve daha büyük bir kayıp; küçük erozyonlar çok küçük ve yüzeyeldir.", "Ein größerer Defekt; multiple Erosionen sind winzig und oberflächlich."),
    sim: ["small-erosions", "blood-spots-in-keratin"], dx: ["basal_cell_carcinoma", "squamous_cell_carcinoma", "melanoma", "trauma"], spec: "non_specific", lvl: 1,
    refs: ["menzies-bcc-2000", "reiter-bcc-features-2020", "rosendahl-prediction-2014", "zalaudek-progression-2012"], ev: "study"
  });
  S("small-erosions", "surface", {
    n: t("Multiple small erosions", "Çok sayıda küçük erozyon", "Multiple kleine Erosionen"),
    syn: ["microerosions"],
    desc: t("Small orange to brown clods on the surface", "Yüzeyde küçük turuncu-kahverengi kümeler", "Kleine orange bis braune Schollen an der Oberfläche"),
    loc: ["any"], at: ["surface"],
    def: t("Several tiny superficial crusts, usually orange to brown.", "Çoğunlukla turuncu-kahverengi, çok sayıda küçük yüzeyel kabuk.", "Mehrere winzige oberflächliche Krusten, meist orange bis braun."),
    look: t("Look for scattered crusts in a flat pink lesion.", "Düz pembe bir lezyonda dağınık kabukları ara.", "Suche verstreute Krusten in einer flachen rosa Läsion."),
    trap: t("Mistaking them for comedo-like openings.", "Komedon benzeri açıklık sanmak.", "Sie für komedoartige Öffnungen zu halten."),
    lim: t("More common in superficial basal cell carcinoma; also described in facial intraepidermal carcinoma.", "Yüzeyel bazal hücreli karsinomda daha sıktır; yüzde intraepidermal karsinomda da tanımlanmıştır.", "Häufiger beim superfiziellen Basalzellkarzinom; auch beim fazialen intraepidermalen Karzinom beschrieben."),
    diff: t("Crusts sit on the surface; comedo-like openings are plugs inside pits.", "Kabuklar yüzeydedir; komedon benzeri açıklıklar çukur içindeki tıkaçlardır.", "Krusten sitzen auf der Oberfläche; komedoartige Öffnungen sind Pfröpfe in Vertiefungen."),
    sim: ["ulceration", "comedo-like-openings"], dx: ["basal_cell_carcinoma", "bowen_disease"], spec: "supportive", lvl: 2, ev: "study",
    refs: ["reiter-bcc-features-2020", "altamura-bcc-2010", "zalaudek-progression-2012"]
  });
  // ---------------------------------------------------------------- keratinising lesions
  S("white-circles", "keratin", {
    n: t("White circles", "Beyaz halkalar", "Weiße Kreise"),
    syn: ["perifollicular white circles"],
    desc: t("White circles", "Beyaz daireler", "Weiße Kreise"),
    loc: ["any"], at: ["follicles", "within"],
    def: t("Bright white rings, often around a yellowish or orange plug.", "Çoğunlukla sarımsı veya turuncu bir tıkacın çevresinde parlak beyaz halkalar.", "Hell weiße Ringe, oft um einen gelblichen oder orangefarbenen Pfropf."),
    look: t("In a raised pink lesion, look for rings before you turn to the vessels.", "Kabarık pembe bir lezyonda damarlara geçmeden önce halkaları ara.", "Suche in einer erhabenen rosa Läsion erst nach Ringen, dann nach Gefäßen."),
    trap: t("Confusing them with milia-like cysts, which are filled white dots.", "İçi dolu beyaz noktalar olan milia benzeri kistlerle karıştırmak.", "Sie mit milienartigen Zysten zu verwechseln, die gefüllte weiße Punkte sind."),
    lim: t("Specific for squamous cell carcinoma and keratoacanthoma among raised non-pigmented lesions. On the flat face they also suggest actinic keratosis.", "Kabarık pigmentsiz lezyonlarda skuamöz hücreli karsinom ve keratoakantom için özgüldür. Yüzde düz lezyonda aktinik keratozu da düşündürür.", "Bei erhabenen nicht pigmentierten Läsionen spezifisch für Plattenepithelkarzinom und Keratoakanthom. In flachen Gesichtsläsionen sprechen sie auch für eine aktinische Keratose."),
    sim: ["milia-like-cysts", "targetoid-hair-follicles"], dx: ["squamous_cell_carcinoma", "keratoacanthoma", "pigmented_actinic_keratosis"], spec: "strong_in_context", lvl: 2,
    refs: ["rosendahl-scc-2012", "lin-nodular-scc-2014", "tschandl-facial-2015", "lallas-lm-pak-2016", "kittler-terminology-2016"]
  });
  S("keratin-white-structureless-area", "keratin", {
    n: t("White structureless area in a raised lesion", "Kabarık lezyonda beyaz yapısız alan", "Weißes strukturloses Areal in erhabener Läsion"),
    syn: ["white structureless zones"],
    desc: t("White structureless zone", "Beyaz yapısız alan", "Weiße strukturlose Zone"),
    loc: ["any"], at: ["raised"],
    def: t("An even white area in a raised lesion, not made of shiny lines.", "Kabarık bir lezyonda, parlak çizgilerden oluşmayan homojen beyaz alan.", "Homogen weißes Areal in einer erhabenen Läsion, das nicht aus glänzenden Linien besteht."),
    look: t("Use it only when the lesion is raised. In flat lesions white has other causes.", "Yalnızca lezyon kabarıksa kullan. Düz lezyonda beyazın nedeni farklıdır.", "Nutze das Merkmal nur bei erhabenen Läsionen. In flachen hat Weiß andere Ursachen."),
    trap: t("Applying it to the scar-like area of a flat pigmented lesion.", "Düz pigmentli lezyondaki skar benzeri alan için kullanmak.", "Es auf das narbenartige Areal einer flachen pigmentierten Läsion anzuwenden."),
    lim: t("Common in squamous cell carcinoma and keratoacanthoma, not specific alone.", "Skuamöz hücreli karsinom ve keratoakantomda sıktır, tek başına özgül değildir.", "Häufig bei Plattenepithelkarzinom und Keratoakanthom, allein nicht spezifisch."),
    diff: t("Elevation and other keratin signs separate it from scar-like depigmentation.", "Kabarıklık ve diğer keratin bulguları onu skar benzeri depigmentasyondan ayırır.", "Erhabenheit und weitere Keratinzeichen trennen es von der narbenartigen Depigmentierung."),
    sim: ["scar-like-depigmentation", "white-circles"], dx: ["squamous_cell_carcinoma", "keratoacanthoma"], spec: "supportive", lvl: 2, ev: "study",
    refs: ["rosendahl-scc-2012", "lin-nodular-scc-2014", "zalaudek-progression-2012"]
  });
  S("central-keratin-mass", "keratin", {
    n: t("Central keratin mass", "Merkezi keratin kitlesi", "Zentrale Keratinmasse"),
    syn: ["central keratin plug"],
    desc: t("Yellow to brown central structureless mass", "Merkezde sarı-kahverengi yapısız kitle", "Gelbe bis braune zentrale strukturlose Masse"),
    loc: ["any"], at: ["centre"],
    def: t("A large yellow-brown horny plug filling the center of a raised lesion.", "Kabarık lezyonun merkezini dolduran büyük, sarı-kahverengi boynuzsu tıkaç.", "Großer gelbbrauner Hornpfropf, der das Zentrum einer erhabenen Läsion ausfüllt."),
    look: t("Look at the wall around the plug for white circles and vessels.", "Tıkacın çevresindeki duvarda beyaz halka ve damar ara.", "Untersuche den Wall um den Pfropf auf weiße Kreise und Gefäße."),
    trap: t("Assuming that a central plug rules out squamous cell carcinoma.", "Merkezi tıkacın skuamöz hücreli karsinomu dışladığını sanmak.", "Anzunehmen, ein zentraler Pfropf schließe ein Plattenepithelkarzinom aus."),
    lim: t("More common in keratoacanthoma, but the two diagnoses overlap clearly.", "Keratoakantomda daha sıktır; ancak iki tanı belirgin biçimde örtüşür.", "Häufiger beim Keratoakanthom, die beiden Diagnosen überschneiden sich aber deutlich."),
    diff: t("One large central plug, not many small ones as in comedo-like openings.", "Komedon benzeri açıklıklardaki gibi çok sayıda küçük değil, tek büyük merkezi tıkaç.", "Ein großer zentraler Pfropf statt vieler kleiner wie bei komedoartigen Öffnungen."),
    sim: ["comedo-like-openings", "surface-scale"], dx: ["keratoacanthoma", "squamous_cell_carcinoma"], spec: "supportive", lvl: 1, ev: "study",
    refs: ["rosendahl-scc-2012", "lin-nodular-scc-2014", "zalaudek-progression-2012"]
  });
  S("blood-spots-in-keratin", "keratin", {
    n: t("Blood spots in keratin", "Keratin içinde kan noktaları", "Blutpunkte im Keratin"),
    syn: ["blood spots"],
    desc: t("Red to black dots or clods in keratin", "Keratin içinde kırmızı-siyah nokta veya kümeler", "Rote bis schwarze Punkte oder Schollen im Keratin"),
    loc: ["any"], at: ["surface", "raised"],
    def: t("Small red, brown or black spots of blood within a horny mass.", "Boynuzsu kitle içinde kırmızı, kahverengi veya siyah küçük kan noktaları.", "Kleine rote, braune oder schwarze Blutpunkte innerhalb einer Hornmasse."),
    look: t("Look inside thick keratin, not only next to it.", "Yalnızca çevresine değil, kalın keratinin içine bak.", "Schau in das dicke Keratin hinein, nicht nur daneben."),
    trap: t("Reading dark blood as melanin.", "Koyu kanı melanin sanmak.", "Dunkles Blut als Melanin zu deuten."),
    lim: t("Independent predictor in one study of raised lesions; injury can also cause bleeding.", "Kabarık lezyonların bir çalışmasında bağımsız öngörücüydü; yaralanma da kanamaya yol açar.", "In einer Studie erhabener Läsionen unabhängiger Prädiktor; auch Verletzungen können bluten."),
    diff: t("Blood lies in keratin; in ulceration the surface itself is missing.", "Kan keratinin içindedir; ülserasyonda yüzeyin kendisi kayıptır.", "Das Blut liegt im Keratin; bei einer Ulzeration fehlt die Oberfläche selbst."),
    sim: ["ulceration", "central-keratin-mass"], dx: ["squamous_cell_carcinoma", "keratoacanthoma"], spec: "supportive", lvl: 2, ev: "study",
    refs: ["rosendahl-scc-2012", "lin-nodular-scc-2014"]
  });
  S("surface-scale", "keratin", {
    n: t("Surface scale", "Yüzey skuamı", "Oberflächenschuppung"),
    syn: ["scale"],
    desc: t("White to yellow structureless scale", "Beyaz-sarı yapısız skuam", "Weiße bis gelbe strukturlose Schuppen"),
    loc: ["any"], at: ["surface"],
    def: t("White to yellow flakes on the surface of the lesion.", "Lezyon yüzeyinde beyaz-sarı pullar.", "Weiße bis gelbe Schuppen auf der Läsionsoberfläche."),
    look: t("Look dry first. Contact fluid can make scale invisible.", "Önce sıvısız bak. Kontakt sıvısı skuamı görünmez kılabilir.", "Betrachte die Läsion zuerst trocken. Kontaktflüssigkeit kann Schuppen unsichtbar machen."),
    trap: t("Recording scale as absent after applying fluid.", "Sıvı uyguladıktan sonra skuam yok demek.", "Nach Auftragen von Flüssigkeit Schuppen als fehlend zu notieren."),
    lim: t("Non-specific. On the face it favors pigmented actinic keratosis over lentigo maligna.", "Özgül değildir. Yüzde lentigo malignaya karşı pigmentli aktinik keratozu destekler.", "Unspezifisch. Im Gesicht spricht sie eher für eine pigmentierte aktinische Keratose als für eine Lentigo maligna."),
    diff: t("Flakes lie on the surface; keratin plugs sit in openings.", "Pullar yüzeydedir; keratin tıkaçları açıklıkların içindedir.", "Schuppen liegen auf der Oberfläche; Keratinpfröpfe sitzen in Öffnungen."),
    sim: ["central-keratin-mass"], dx: ["actinic_keratosis", "pigmented_actinic_keratosis", "bowen_disease", "inflammatory_dermatosis"], spec: "non_specific", lvl: 1, ev: "study",
    refs: ["tschandl-facial-2015", "lallas-lm-pak-2016", "zalaudek-bowen-2004", "zalaudek-facial-ak-2006", "rosendahl-prediction-2014"]
  });
  S("rosettes", "white", {
    polarisedOnly: true,
    n: t("Rosettes", "Rozetler", "Rosetten"),
    syn: ["four-dot clods", "four-leaf clover"],
    desc: t("Four white dots arranged in a square", "Kare biçiminde dizilmiş dört beyaz nokta", "Vier weiße Punkte im Quadrat"),
    loc: ["any"], at: ["follicles"],
    def: t("Four bright white points placed together like a four-leaf clover.", "Dört yapraklı yonca gibi bir arada duran dört parlak beyaz nokta.", "Vier hell weiße Punkte, angeordnet wie ein vierblättriges Kleeblatt."),
    look: t("Use polarized light. Several rosettes in one field share the same angle.", "Polarize ışık kullan. Aynı alandaki rozetlerin açısı aynıdır.", "Nutze polarisiertes Licht. Mehrere Rosetten in einem Feld haben denselben Winkel."),
    trap: t("Using them as proof of actinic keratosis or squamous cell carcinoma.", "Aktinik keratoz veya skuamöz hücreli karsinom kanıtı saymak.", "Sie als Beweis für aktinische Keratose oder Plattenepithelkarzinom zu nutzen."),
    lim: t("An optical effect that is not lesion-specific.", "Lezyona özgü olmayan optik bir etkidir.", "Ein optischer Effekt, der nicht läsionsspezifisch ist."),
    why: t("Crossed polarization at horny plugs or at fibrosis around follicles creates the four points.", "Dört noktayı, boynuzsu tıkaçlarda veya folikül çevresi fibrozda çapraz polarizasyon oluşturur.", "Gekreuzte Polarisation an Hornpfröpfen oder perifollikulärer Fibrose erzeugt die vier Punkte."),
    whyRefs: ["haspeslagh-rosettes-2016"],
    diff: t("Always four points in a square; shiny white streaks are lines.", "Her zaman kare biçiminde dört noktadır; parlak beyaz çizgiler çizgidir.", "Immer vier Punkte im Quadrat; glänzend weiße Streifen sind Linien."),
    sim: ["shiny-white-streaks", "white-circles"], dx: ["actinic_keratosis", "squamous_cell_carcinoma", "sun_damaged_skin"], spec: "non_specific", lvl: 1,
    refs: ["haspeslagh-rosettes-2016", "kittler-terminology-2016", "rosendahl-prediction-2014"]
  });
  S("strawberry-pattern", "keratin", {
    n: t("Strawberry pattern", "Çilek paterni", "Erdbeermuster"),
    syn: ["red pseudonetwork"],
    desc: t("Red structureless area interrupted by follicular openings", "Folikül açıklıklarıyla kesilen kırmızı yapısız alan", "Rotes strukturloses Areal, unterbrochen von Follikelöffnungen"),
    loc: ["face"], at: ["follicles"],
    def: t("Pink to red skin around prominent follicular openings with yellow plugs and a pale halo.", "Sarı tıkaçlı ve soluk haleli belirgin folikül açıklıklarının çevresinde pembe-kırmızı zemin.", "Rosa bis rote Haut um betonte Follikelöffnungen mit gelben Pfröpfen und hellem Hof."),
    look: t("Look for three parts: red background, pale ring and plugged follicle.", "Üç öğeyi ara: kırmızı zemin, soluk halka, tıkalı folikül.", "Suche drei Anteile: roter Grund, heller Ring, verstopfter Follikel."),
    trap: t("Looking for it outside the face, where follicles are less prominent.", "Foliküllerin daha az belirgin olduğu yüz dışı alanda aramak.", "Es außerhalb des Gesichts zu suchen, wo Follikel weniger auffallen."),
    lim: t("The first series did not test specificity. Later, red pseudonetwork with follicular openings performed well in one study.", "İlk seri özgüllüğü sınamadı. Daha sonra bir çalışmada kırmızı psödoağ ile folikül açıklıkları iyi sonuç verdi.", "Die erste Serie prüfte die Spezifität nicht. Später schnitt das rote Pseudonetz mit Follikelöffnungen in einer Studie gut ab."),
    diff: t("The background is red; in the pigmented pseudo-network it is brown.", "Zemin kırmızıdır; pigmentli psödoağda kahverengidir.", "Der Grund ist rot; beim pigmentierten Pseudonetz ist er braun."),
    sim: ["facial-pseudonetwork", "targetoid-hair-follicles"], dx: ["actinic_keratosis"], spec: "strong_in_context", lvl: 1,
    refs: ["kittler-terminology-2016", "zalaudek-facial-ak-2006", "huerta-ak-2012", "zalaudek-progression-2012"]
  });
  S("targetoid-hair-follicles", "keratin", {
    n: t("Targetoid hair follicles", "Hedef benzeri kıl folikülleri", "Targetoide Haarfollikel"),
    syn: ["targetoid follicles"],
    desc: t("White circle around a yellow clod", "Sarı kümeyi çevreleyen beyaz halka", "Weißer Kreis um eine gelbe Scholle"),
    loc: ["face"], at: ["follicles"],
    def: t("Follicular openings with a yellow keratin plug and a white ring.", "Sarı keratin tıkacı ve beyaz halkası olan folikül açıklıkları.", "Follikelöffnungen mit gelbem Keratinpfropf und weißem Ring."),
    look: t("Compare the plug size with neighboring follicles.", "Tıkacın boyutunu komşu foliküllerle karşılaştır.", "Vergleiche die Größe des Pfropfes mit benachbarten Follikeln."),
    trap: t("Counting the same ring as white circle and as targetoid follicle.", "Aynı halkayı hem beyaz halka hem hedef benzeri folikül saymak.", "Denselben Ring als weißen Kreis und als targetoiden Follikel zu zählen."),
    lim: t("Linked to invasive squamous cell carcinoma of the face in a retrospective series without accuracy testing.", "Yüzün invaziv skuamöz hücreli karsinomuyla ilişkisi, doğruluk testi içermeyen retrospektif bir seriye dayanır.", "Bezug zum invasiven Plattenepithelkarzinom des Gesichts aus einer retrospektiven Serie ohne Genauigkeitsprüfung."),
    diff: t("The plug is part of the definition; a white circle needs only the ring.", "Tıkaç tanımın parçasıdır; beyaz halka için yalnızca halka yeterlidir.", "Der Pfropf gehört zur Definition; für einen weißen Kreis genügt der Ring."),
    sim: ["white-circles", "strawberry-pattern"], dx: ["squamous_cell_carcinoma", "actinic_keratosis"], spec: "supportive", lvl: 3, ev: "study",
    refs: ["zalaudek-progression-2012", "ayhan-vessels-2015"]
  });
  // ---------------------------------------------------------------- seborrhoeic keratosis and sebaceous lesions
  S("milia-like-cysts", "keratin", {
    n: t("Milia-like cysts", "Milia benzeri kistler", "Milienartige Zysten"),
    syn: ["white dots or clods", "cloudy or starry cysts"],
    desc: t("White dots or clods, clustered or scattered", "Kümelenmiş veya dağınık beyaz nokta ya da kümeler", "Weiße Punkte oder Schollen, gruppiert oder verstreut"),
    loc: ["trunk_extremity", "face", "scalp"], at: ["within"],
    def: t("Round white to yellowish points or small clods that seem to glow inside the lesion.", "Lezyon içinde parlıyormuş gibi görünen yuvarlak beyaz-sarımsı nokta veya küçük kümeler.", "Runde weiße bis gelbliche Punkte oder kleine Schollen, die in der Läsion zu leuchten scheinen."),
    look: t("Use non-polarized contact dermoscopy, where they stand out better.", "Daha belirgin göründükleri polarize olmayan kontakt dermatoskopiyi kullan.", "Nutze nicht polarisierte Kontaktdermatoskopie, dort sind sie besser sichtbar."),
    trap: t("Letting a few cysts overrule clear signs of melanoma.", "Birkaç kiste bakıp melanomun açık bulgularını göz ardı etmek.", "Wenige Zysten schwerer zu gewichten als klare Melanomzeichen."),
    lim: t("Also reported in melanoma and other tumors. Multiple cysts weigh more than a single one.", "Melanom ve diğer tümörlerde de bildirilmiştir. Çok sayıda kist, tek kistten daha anlamlıdır.", "Auch bei Melanomen und anderen Tumoren berichtet. Mehrere Zysten wiegen mehr als eine einzelne."),
    why: t("They are small keratin-filled cysts within the epidermis.", "Epidermis içinde keratin dolu küçük kistlerdir.", "Es sind kleine keratingefüllte Zysten in der Epidermis."),
    whyRefs: ["marghoob-afp-2013", "kittler-terminology-2016"],
    sim: ["comedo-like-openings", "white-circles"], dx: ["seborrheic_keratosis"], spec: "supportive", lvl: 1,
    refs: ["kittler-terminology-2016", "braun-sk-2002", "benvenuto-polarised-2007", "menzies-hypomelanotic-2008", "rosendahl-prediction-2014"]
  });
  S("comedo-like-openings", "keratin", {
    n: t("Comedo-like openings", "Komedon benzeri açıklıklar", "Komedoartige Öffnungen"),
    syn: ["pseudofollicular openings"],
    desc: t("Brown, yellow or orange clods", "Kahverengi, sarı veya turuncu kümeler", "Braune, gelbe oder orange Schollen"),
    loc: ["trunk_extremity", "face", "scalp"], at: ["surface"],
    def: t("Round to oval pits filled with yellow-brown to dark keratin.", "Sarı-kahverengiden koyuya değişen keratinle dolu yuvarlak-oval çukurlar.", "Runde bis ovale Vertiefungen, gefüllt mit gelbbraunem bis dunklem Keratin."),
    look: t("Tilt the light or look without contact to see that the plug sits in a pit.", "Tıkacın çukurda olduğunu görmek için ışığı eğ veya temassız bak.", "Neige das Licht oder schaue ohne Kontakt, um die Vertiefung zu erkennen."),
    trap: t("Calling dark plugs irregular globules.", "Koyu tıkaçlara düzensiz globül demek.", "Dunkle Pfröpfe als unregelmäßige Globuli zu bezeichnen."),
    lim: t("Supports seborrheic keratosis. Not every seborrheic keratosis shows it.", "Seboreik keratozu destekler. Her seboreik keratozda bulunmaz.", "Stützt eine seborrhoische Keratose. Nicht jede zeigt dieses Merkmal."),
    why: t("Keratin fills folds of the epidermis that open to the surface.", "Keratin, yüzeye açılan epidermis girintilerini doldurur.", "Keratin füllt Einstülpungen der Epidermis, die zur Oberfläche offen sind."),
    whyRefs: ["marghoob-afp-2013"],
    sim: ["milia-like-cysts", "irregular-globules", "small-erosions"], dx: ["seborrheic_keratosis"], spec: "supportive", lvl: 1,
    refs: ["kittler-terminology-2016", "braun-sk-2002", "benvenuto-polarised-2007"]
  });
  S("cerebriform-surface", "keratin", {
    canon: true,
    n: t("Cerebriform pattern", "Serebriform patern", "Zerebriformes Muster"),
    syn: ["cerebriform ridges", "fissures and ridges", "gyri and sulci", "fat fingers"],
    desc: t("Thick curved lines", "Kalın kavisli çizgiler", "Dicke gebogene Linien"),
    loc: ["trunk_extremity", "scalp", "face"], at: ["surface", "whole"],
    def: t("Thick, winding ridges separated by dark, keratin-filled furrows, like the surface of a brain.", "Beyin yüzeyi gibi, koyu ve keratin dolu oluklarla ayrılan kalın, kıvrımlı kabartılar.", "Dicke, gewundene Wülste, getrennt durch dunkle, keratingefüllte Furchen, ähnlich einer Hirnoberfläche."),
    look: t("Follow one ridge. It should wind and end bluntly.", "Bir kabartıyı izle. Kıvrılmalı ve küt bitmelidir.", "Folge einem Wulst. Er sollte sich winden und stumpf enden."),
    trap: t("Taking the thick ridges for a broadened pigment network.", "Kalın kabartıları kalınlaşmış pigment ağı sanmak.", "Die dicken Wülste für ein verbreitertes Pigmentnetz zu halten."),
    lim: t("Fissures, ridges and fat fingers are parts of this pattern and are not counted separately.", "Fissür, kabartı ve \"kalın parmak\" görünümü bu paternin öğeleridir, ayrı sayılmaz.", "Fissuren, Wülste und \"fat fingers\" sind Teile dieses Musters und werden nicht einzeln gezählt."),
    why: t("Ridges are thickened epidermis. Keratin fills the furrows between them.", "Kabartılar kalınlaşmış epidermistir. Aralarındaki olukları keratin doldurur.", "Die Wülste sind verdickte Epidermis. Keratin füllt die Furchen dazwischen."),
    whyRefs: ["marghoob-afp-2013"],
    sim: ["broadened-pigment-network", "cobblestone-globules", "fingerprint-structures"], dx: ["seborrheic_keratosis"], spec: "strong_in_context", lvl: 1,
    diff: t("Keratin-filled furrows lie between the ridges; network holes are pale skin.", "Kabartılar arasında keratin dolu oluklar vardır; ağ boşlukları ise açık renkli deridir.", "Zwischen den Wülsten liegen keratingefüllte Furchen; Netzmaschen sind helle Haut."),
    refs: ["kittler-terminology-2016", "braun-sk-2002"]
  });
  S("moth-eaten-border", "border", {
    n: t("Moth-eaten border", "Güve yeniği kenar", "Mottenfraßartiger Rand"),
    syn: ["scalloped sharp border"],
    desc: t("Sharply demarcated, scalloped border", "Keskin sınırlı, çentikli kenar", "Scharf begrenzter, bogig ausgesparter Rand"),
    loc: ["trunk_extremity", "face"], at: ["periphery"],
    def: t("A sharp edge with small concave bites.", "Küçük içbükey girintileri olan keskin kenar.", "Scharfer Rand mit kleinen konkaven Aussparungen."),
    look: t("Look for punched-out curves along an otherwise crisp edge.", "Keskin kenar boyunca zımba ile alınmış gibi duran girintileri ara.", "Suche ausgestanzte Bögen entlang eines sonst klaren Randes."),
    trap: t("Calling a notched melanoma border moth-eaten.", "Melanomun çentikli kenarına güve yeniği demek.", "Den gekerbten Rand eines Melanoms als mottenfraßartig zu bezeichnen."),
    lim: t("Supports solar lentigo or flat seborrheic keratosis when the rest of the lesion agrees.", "Lezyonun geri kalanı da uyumluysa solar lentigo veya düz seboreik keratozu destekler.", "Stützt eine solare Lentigo oder flache seborrhoische Keratose, wenn der Rest der Läsion dazu passt."),
    diff: t("It describes the outline; abrupt network termination describes how a network ends.", "Sınırın biçimini tanımlar; ani ağ sonlanması ise ağın nasıl bittiğini anlatır.", "Es beschreibt die Kontur; ein abrupter Netzabbruch beschreibt, wie ein Netz endet."),
    sim: ["abrupt-network-termination", "fingerprint-structures"], dx: ["solar_lentigo", "seborrheic_keratosis"], spec: "supportive", lvl: 1,
    refs: ["kittler-terminology-2016", "braun-sk-2002"]
  });
  S("yellow-white-lobules", "globules", {
    canon: true,
    n: t("Yellow-white lobules", "Sarı-beyaz lobüller", "Gelb-weiße Läppchen"),
    syn: ["sebaceous lobules", "yellow-white clods"],
    desc: t("Yellow to white clods, central or clustered", "Merkezde veya kümelenmiş sarı-beyaz kümeler", "Gelbe bis weiße Schollen, zentral oder gruppiert"),
    loc: ["face", "any"], at: ["centre"],
    def: t("Grouped yellow-white rounded clods, sometimes around a small central pit.", "Bazen küçük merkezi bir çukur çevresinde, bir arada duran sarı-beyaz yuvarlak kümeler.", "Gruppierte gelb-weiße rundliche Schollen, manchmal um eine kleine zentrale Vertiefung."),
    look: t("Look for lobules first, then for vessels that stop between them.", "Önce lobülleri, sonra aralarında biten damarları ara.", "Suche zuerst die Läppchen, dann Gefäße, die zwischen ihnen enden."),
    trap: t("Missing arborizing vessels because the yellow color seems reassuring.", "Sarı rengin güven vermesi nedeniyle dallanan damarları kaçırmak.", "Arborisierende Gefäße zu übersehen, weil die gelbe Farbe beruhigt."),
    lim: t("Supports sebaceous hyperplasia. A single central pale clod also fits molluscum contagiosum.", "Sebase hiperplaziyi destekler. Tek merkezi soluk küme molluskum kontagiozuma da uyar.", "Stützt eine Talgdrüsenhyperplasie. Eine einzelne zentrale helle Scholle passt auch zu Mollusca contagiosa."),
    why: t("The clods correspond to enlarged sebaceous glands.", "Kümeler büyümüş sebase bezlere karşılık gelir.", "Die Schollen entsprechen vergrößerten Talgdrüsen."),
    whyRefs: ["dermnet-correlation", "ayhan-vessels-2015"],
    diff: t("Larger and yellower than milia-like cysts, and grouped around a center.", "Milia benzeri kistlerden daha büyük ve sarıdır, bir merkez çevresinde toplanır.", "Größer und gelber als milienartige Zysten und um ein Zentrum gruppiert."),
    sim: ["milia-like-cysts", "crown-vessels"], dx: ["sebaceous_hyperplasia", "molluscum_contagiosum"], spec: "strong_in_context", lvl: 1, ev: "review",
    refs: ["ayhan-vessels-2015", "rosendahl-prediction-2014"]
  });
  // ---------------------------------------------------------------- facial skin
  S("perifollicular-gray-dots", "facial", {
    canon: true, overlaps: ["peppering"],
    n: t("Gray dots around follicular openings", "Folikül açıklıkları çevresinde gri noktalar", "Graue Punkte um Follikelöffnungen"),
    syn: ["annular-granular pattern", "annular-granular structures"],
    trad: t("Annular-granular pattern", "Anüler-granüler patern", "Annulär-granuläres Muster"),
    desc: t("Gray dots and gray circles", "Gri noktalar ve gri halkalar", "Graue Punkte und graue Kreise"),
    loc: ["face"], at: ["follicles"],
    def: t("Gray to blue-gray points gathered around follicular openings.", "Folikül açıklıklarının çevresinde toplanan gri-mavi gri noktalar.", "Graue bis blaugraue Punkte, die sich um Follikelöffnungen sammeln."),
    look: t("Pick three follicles and check how completely the dots surround each.", "Üç folikül seç ve noktaların her birini ne ölçüde çevrelediğine bak.", "Wähle drei Follikel und prüfe, wie vollständig die Punkte sie umgeben."),
    trap: t("Reading the pattern as proof of lentigo maligna.", "Paterni lentigo maligna kanıtı saymak.", "Das Muster als Beweis für eine Lentigo maligna zu werten."),
    lim: t("Also frequent in pigmented actinic keratosis and lichen planus-like keratosis.", "Pigmentli aktinik keratoz ve liken planus benzeri keratozda da sıktır.", "Auch bei pigmentierter aktinischer Keratose und Lichen-planus-artiger Keratose häufig."),
    sim: ["peppering", "asymmetric-follicular-openings", "gray-circles"], dx: ["lentigo_maligna", "pigmented_actinic_keratosis", "lichen_planus_like_keratosis"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "schiffner-lm-2000", "akay-pak-2010", "tanaka-lm-2011", "carvalho-facial-2015"]
  });
  S("asymmetric-follicular-openings", "facial", {
    n: t("Asymmetric pigmented follicular openings", "Asimetrik pigmentli folikül açıklıkları", "Asymmetrisch pigmentierte Follikelöffnungen"),
    syn: ["incomplete circles", "signet-ring images"],
    desc: t("Incomplete circles", "Tamamlanmamış halkalar", "Unvollständige Kreise"),
    loc: ["face"], at: ["follicles"],
    def: t("Pigment that surrounds a follicular opening only in part or as a crescent.", "Folikül açıklığını yalnızca kısmen veya hilal biçiminde çevreleyen pigment.", "Pigment, das eine Follikelöffnung nur teilweise oder sichelförmig umgibt."),
    look: t("Inspect single follicles at high magnification. Look for a thick side and a thin side.", "Tek tek folikülleri yüksek büyütmede incele. Kalın ve ince tarafı ara.", "Untersuche einzelne Follikel stark vergrößert. Suche eine dicke und eine dünne Seite."),
    trap: t("Judging the overall outline and skipping the follicles.", "Genel sınıra bakıp folikülleri atlamak.", "Nur die Gesamtkontur zu beurteilen und die Follikel auszulassen."),
    lim: t("One of the more specific features of lentigo maligna, yet found in a quarter of facial pigmented actinic keratoses in one series.", "Lentigo malignanın daha özgül bulgularındandır; yine de bir seride yüzdeki pigmentli aktinik keratozların dörtte birinde bulundu.", "Eines der spezifischeren Merkmale der Lentigo maligna, in einer Serie aber auch bei einem Viertel der pigmentierten aktinischen Keratosen im Gesicht."),
    why: t("The finding correlated with atypical cells located around follicles.", "Bulgu, folikül çevresinde yerleşen atipik hücrelerle ilişkili bulunmuştur.", "Der Befund korrelierte mit atypischen Zellen um die Follikel."),
    whyRefs: ["gomez-facial-2017"],
    sim: ["gray-circles", "perifollicular-gray-dots"], dx: ["lentigo_maligna", "pigmented_actinic_keratosis"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "schiffner-lm-2000", "tanaka-lm-2011", "akay-pak-2010", "gomez-facial-2017"]
  });
  S("rhomboidal-structures", "facial", {
    n: t("Rhomboidal structures", "Romboidal yapılar", "Rhomboidale Strukturen"),
    syn: ["rhomboids", "zig-zag pattern (facial)"],
    desc: t("Angulated lines, facial skin", "Yüz derisinde açılı çizgiler", "Gewinkelte Linien, Gesichtshaut"),
    loc: ["face"], at: ["follicles"],
    def: t("Gray-brown to black angled lines that form polygons around follicular openings.", "Folikül açıklıklarının çevresinde çokgen oluşturan gri-kahverengi veya siyah açılı çizgiler.", "Graubraune bis schwarze gewinkelte Linien, die Polygone um Follikelöffnungen bilden."),
    look: t("Look at the pigment between follicles and search for corners.", "Foliküller arasındaki pigmente bak ve köşeleri ara.", "Betrachte das Pigment zwischen den Follikeln und suche Ecken."),
    trap: t("Overcalling the round meshes of a normal facial pseudo-network.", "Normal yüz psödoağının yuvarlak gözlerini romboid saymak.", "Die runden Maschen eines normalen Pseudonetzes im Gesicht überzubewerten."),
    lim: t("Gray rhomboids favored lentigo maligna in one comparison, but pigmented actinic keratosis can show them.", "Bir karşılaştırmada gri romboidler lentigo maligna lehineydi; pigmentli aktinik keratozda da görülebilir.", "Graue Rhomben sprachen in einem Vergleich für eine Lentigo maligna, kommen aber auch bei pigmentierter aktinischer Keratose vor."),
    sim: ["angulated-lines", "facial-pseudonetwork"], dx: ["lentigo_maligna", "pigmented_actinic_keratosis"], spec: "supportive", lvl: 3,
    refs: ["kittler-terminology-2016", "schiffner-lm-2000", "lallas-lm-pak-2016", "akay-pak-2010"]
  });
  S("gray-circles", "facial", {
    n: t("Gray circles", "Gri halkalar", "Graue Kreise"),
    syn: ["circle within a circle", "pattern of circles"],
    desc: t("Gray circles, single or concentric", "Tek veya iç içe gri halkalar", "Graue Kreise, einzeln oder konzentrisch"),
    loc: ["face"], at: ["follicles"],
    def: t("Thin gray rings around follicular openings, sometimes one inside another.", "Folikül açıklıklarının çevresinde, bazen iç içe duran ince gri halkalar.", "Dünne graue Ringe um Follikelöffnungen, manchmal ineinanderliegend."),
    look: t("Judge color first. Gray matters more than brown on the face.", "Önce rengi değerlendir. Yüzde gri, kahverengiden daha önemlidir.", "Beurteile zuerst die Farbe. Grau zählt im Gesicht mehr als Braun."),
    trap: t("Treating an absence of circles as reassurance.", "Halka olmamasını güven verici saymak.", "Fehlende Kreise als Entwarnung zu deuten."),
    lim: t("The pattern of circles had the highest predictive value for lentigo maligna in one practice series, but that value was still low.", "Bir muayenehane serisinde halka paterni lentigo maligna için en yüksek öngörü değerine sahipti; bu değer yine de düşüktü.", "Das Kreismuster hatte in einer Praxisserie den höchsten Vorhersagewert für Lentigo maligna, der Wert war dennoch niedrig."),
    diff: t("The ring is complete; in asymmetric follicular openings it is partial.", "Halka tamdır; asimetrik folikül açıklıklarında kısmidir.", "Der Ring ist vollständig; bei asymmetrischen Follikelöffnungen ist er unvollständig."),
    sim: ["asymmetric-follicular-openings", "perifollicular-gray-dots"], dx: ["lentigo_maligna"], spec: "supportive", lvl: 3,
    refs: ["tschandl-facial-2015", "kittler-terminology-2016", "weber-dermatoscopy-2018"]
  });
  S("follicular-obliteration", "facial", {
    n: t("Obliterated follicular openings", "Silinmiş folikül açıklıkları", "Verlegte Follikelöffnungen"),
    syn: ["obliterated hair follicles", "non-evident follicles"],
    desc: t("Pigment covering the follicular openings", "Folikül açıklıklarını örten pigment", "Pigment, das die Follikelöffnungen überdeckt"),
    loc: ["face"], at: ["follicles"],
    def: t("Dark pigment that has covered the follicular openings, so that they can no longer be seen.", "Folikül açıklıklarını örterek görünmez kılan koyu pigment.", "Dunkles Pigment, das die Follikelöffnungen überdeckt, sodass sie nicht mehr sichtbar sind."),
    look: t("Compare the lesion with nearby skin, where follicles should be visible.", "Lezyonu, foliküllerin görülmesi gereken komşu deriyle karşılaştır.", "Vergleiche mit der Nachbarhaut, in der Follikel sichtbar sein sollten."),
    trap: t("Calling follicles obliterated in a blurred or low-resolution image.", "Bulanık veya düşük çözünürlüklü görüntüde foliküllere silinmiş demek.", "Follikel in einem unscharfen oder gering aufgelösten Bild als verlegt zu bezeichnen."),
    lim: t("More frequent in invasive lentigo maligna melanoma than in situ in one retrospective series.", "Retrospektif bir seride invaziv lentigo maligna melanomda in situ olandan daha sıktı.", "In einer retrospektiven Serie beim invasiven Lentigo-maligna-Melanom häufiger als in situ."),
    diff: t("Openings are missing; in the pseudo-network they are clearly visible.", "Açıklıklar kaybolmuştur; psödoağda belirgin görünürler.", "Die Öffnungen fehlen; beim Pseudonetz sind sie klar sichtbar."),
    sim: ["facial-pseudonetwork", "rhomboidal-structures"], dx: ["lentigo_maligna"], spec: "supportive", lvl: 3, ev: "study",
    refs: ["pralong-lmm-2012", "lallas-lm-pak-2016"]
  });
  // ---------------------------------------------------------------- acral skin
  S("parallel-ridge-pattern", "acral", {
    canon: true,
    n: t("Parallel ridge pattern", "Paralel sırt paterni", "Parallel-Leisten-Muster"),
    syn: ["parallel lines on the ridges"],
    desc: t("Thick parallel lines on the ridges, volar skin", "Volar deride sırtlar üzerinde kalın paralel çizgiler", "Dicke parallele Linien auf den Leisten, Volarhaut"),
    loc: ["acral"], at: ["ridges_furrows"],
    def: t("Pigment in broad parallel bands on the ridges of palm or sole skin.", "Avuç içi veya ayak tabanında sırtlar boyunca geniş paralel bantlar halinde pigment.", "Pigment in breiten parallelen Bändern auf den Leisten der Handflächen oder Fußsohlen."),
    look: t("Find the sweat pores. If they lie on the pigmented band, the band is a ridge.", "Ter gözeneklerini bul. Pigmentli bandın üzerindeyseler o bant sırttır.", "Suche die Schweißporen. Liegen sie auf dem pigmentierten Band, ist es eine Leiste."),
    trap: t("Swapping ridge and furrow when the pores are not visible.", "Gözenekler görünmediğinde sırt ile oluğu karıştırmak.", "Leiste und Furche zu vertauschen, wenn keine Poren sichtbar sind."),
    lim: t("Highly specific for acral melanoma in studies, but about a third or more of these melanomas lack it. Blood and some nevi can imitate it.", "Çalışmalarda akral melanom için özgüllüğü çok yüksektir; ancak bu melanomların en az üçte birinde yoktur. Kan ve bazı nevüsler taklit edebilir.", "In Studien hochspezifisch für akrale Melanome, fehlt aber bei mindestens einem Drittel. Blut und manche Nävi können es nachahmen."),
    why: t("In early acral melanoma, melanocytes were found mainly in the epidermal ridge beneath the surface ridge.", "Erken akral melanomda melanositler başlıca yüzey sırtının altındaki epidermal çıkıntıda bulunmuştur.", "Beim frühen akralen Melanom fanden sich Melanozyten vor allem in der Epidermisleiste unter der Oberflächenleiste."),
    whyRefs: ["ishihara-acral-2006", "tanaka-dermoscopy-2006", "dermnet-correlation"],
    sim: ["parallel-furrow-pattern", "hemorrhagic-structureless-area"], dx: ["acral_melanoma", "subcorneal_hematoma", "acral_nevus"], spec: "strong_in_context", lvl: 2,
    refs: ["kittler-terminology-2016", "saida-acral-2004", "saida-acral-2011", "lallas-braaff-2015", "elmas-hematoma-2020", "panasiti-plantar-2007"]
  });
  S("parallel-furrow-pattern", "acral", {
    canon: true,
    n: t("Parallel furrow pattern", "Paralel oluk paterni", "Parallel-Furchen-Muster"),
    syn: ["parallel lines in the furrows"],
    desc: t("Thin parallel lines in the furrows, volar skin", "Volar deride oluklarda ince paralel çizgiler", "Dünne parallele Linien in den Furchen, Volarhaut"),
    loc: ["acral"], at: ["ridges_furrows"],
    def: t("Thin pigmented lines, solid, dotted or double, that follow the furrows.", "Olukları izleyen, düz, noktalı veya çift ince pigmentli çizgiler.", "Dünne pigmentierte Linien, durchgehend, gepunktet oder doppelt, entlang der Furchen."),
    look: t("Look for pale, broader bands with pores between the thin lines.", "İnce çizgilerin arasında, gözenekli, daha geniş açık renkli bantları ara.", "Suche zwischen den dünnen Linien hellere, breitere Bänder mit Poren."),
    trap: t("Stopping at the benign pattern and missing an irregular blotch elsewhere.", "İyi huylu paternle yetinip başka yerdeki düzensiz blotchu kaçırmak.", "Beim gutartigen Muster stehenzubleiben und einen unregelmäßigen Blotch zu übersehen."),
    lim: t("The commonest pattern of acral nevi, yet a diffuse furrow pattern was also reported in a palmar melanoma in situ. Several colors, asymmetry or a second pattern need attention.", "Akral nevüslerin en sık paternidir; ancak yaygın oluk paterni palmar bir in situ melanomda da bildirilmiştir. Birden fazla renk, asimetri veya ikinci bir patern dikkat gerektirir.", "Häufigstes Muster akraler Nävi, doch auch bei einem palmaren Melanoma in situ wurde ein diffuses Furchenmuster beschrieben. Mehrere Farben, Asymmetrie oder ein zweites Muster verlangen Beachtung."),
    why: t("Nevus cells lie mainly under the furrows, and their melanin rises in columns to the surface.", "Nevüs hücreleri başlıca olukların altında yer alır ve melaninleri sütunlar halinde yüzeye çıkar.", "Nävuszellen liegen vor allem unter den Furchen, ihr Melanin steigt in Säulen zur Oberfläche."),
    whyRefs: ["tanaka-dermoscopy-2006", "dermnet-correlation"],
    sim: ["parallel-ridge-pattern", "lattice-like-pattern"], dx: ["acral_nevus"], spec: "strong_in_context", lvl: 1,
    refs: ["kittler-terminology-2016", "saida-acral-2004", "saida-acral-2011", "lallas-braaff-2015", "money-palm-2024"]
  });
  S("lattice-like-pattern", "acral", {
    n: t("Lattice-like pattern", "Kafes benzeri patern", "Gitterartiges Muster"),
    syn: ["latticelike pattern"],
    desc: t("Thin lines in the furrows and across the ridges", "Oluklarda ve sırtları kesen ince çizgiler", "Dünne Linien in den Furchen und quer über die Leisten"),
    loc: ["acral"], at: ["ridges_furrows"],
    def: t("Lines along the furrows joined by lines that cross the ridges at right angles.", "Oluklar boyunca uzanan ve sırtları dik kesen çizgilerle birleşen çizgiler.", "Linien entlang der Furchen, verbunden durch Linien, die die Leisten rechtwinklig kreuzen."),
    look: t("Look for furrow lines joined by short crossings at right angles, like a ladder.", "Oluk çizgilerini dik açıyla birleştiren kısa geçişleri, merdiven benzeri görünümü ara.", "Suche Furchenlinien, die durch kurze rechtwinklige Querlinien wie bei einer Leiter verbunden sind."),
    trap: t("Confusing the grid with an ordinary pigment network.", "Kafesi sıradan pigment ağıyla karıştırmak.", "Das Gitter mit einem gewöhnlichen Pigmentnetz zu verwechseln."),
    lim: t("Regarded as a benign acral pattern when it is even throughout the lesion. A focal area next to other patterns does not count as such; it was reported in a palmar melanoma in situ.", "Tüm lezyonda düzenliyse iyi huylu akral patern kabul edilir. Başka paternlerin yanındaki odaksal alan bu anlama gelmez; palmar bir in situ melanomda bildirilmiştir.", "Gilt als gutartiges akrales Muster, wenn es in der ganzen Läsion gleichmäßig ist. Ein fokales Areal neben anderen Mustern zählt nicht dazu; es wurde bei einem palmaren Melanoma in situ beschrieben."),
    sim: ["parallel-furrow-pattern", "fibrillar-pattern"], dx: ["acral_nevus"], spec: "strong_in_context", lvl: 2,
    refs: ["kittler-terminology-2016", "saida-acral-2004", "costello-volar-2018", "money-palm-2024"]
  });
  S("fibrillar-pattern", "acral", {
    canon: true,
    n: t("Fibrillar pattern", "Fibriler patern", "Fibrilläres Muster"),
    syn: ["filamentous pattern"],
    desc: t("Short parallel lines crossing the ridges", "Sırtları kesen kısa paralel çizgiler", "Kurze parallele Linien, die die Leisten kreuzen"),
    loc: ["acral"], at: ["ridges_furrows"],
    def: t("Many fine, short lines of similar length that run obliquely across the ridges.", "Sırtları eğik kesen, benzer uzunlukta çok sayıda ince kısa çizgi.", "Viele feine, kurze Linien ähnlicher Länge, die schräg über die Leisten ziehen."),
    look: t("Check that all lines share direction, length and color.", "Tüm çizgilerin yön, uzunluk ve renk bakımından benzediğini denetle.", "Prüfe, ob alle Linien Richtung, Länge und Farbe teilen."),
    trap: t("Taking any fibrillar lesion as benign without judging regularity.", "Düzenliliği değerlendirmeden her fibriler lezyonu iyi huylu saymak.", "Jede fibrilläre Läsion ohne Prüfung der Regelmäßigkeit als gutartig einzustufen."),
    lim: t("The regular form is a benign pattern but was often biopsied in one cohort. Uneven lines are judged differently, and on the palm, where body weight does not act, the pattern calls for caution.", "Düzenli biçim iyi huylu paterndir; yine de bir kohortta sık biyopsi yapılmıştır. Düzensiz çizgiler farklı değerlendirilir; vücut ağırlığının etkilemediği avuç içinde bu patern temkin gerektirir.", "Die regelmäßige Form ist gutartig, wurde in einer Kohorte aber oft biopsiert. Ungleichmäßige Linien werden anders bewertet, und an der Handfläche, auf der kein Körpergewicht lastet, ist bei diesem Muster Vorsicht geboten."),
    why: t("Slanting columns of pigmented horny cells were found in one nevus examined in transverse sections. Pressure from body weight is thought to tilt them.", "Enine kesitlerle incelenen bir nevüste eğik pigmentli boynuzsu hücre sütunları bulunmuştur. Eğimin vücut ağırlığının basısından kaynaklandığı düşünülür.", "In einem quer geschnittenen Nävus fanden sich schräg verlaufende Säulen pigmentierter Hornzellen. Als Ursache der Neigung gilt der Druck des Körpergewichts."),
    whyStatus: "proposed", whyRefs: ["palleschi-fibrillar-2006", "park-acral-2022"],
    sim: ["lattice-like-pattern", "parallel-ridge-pattern"], dx: ["acral_nevus"], spec: "supportive", lvl: 2,
    refs: ["kittler-terminology-2016", "costello-volar-2018", "lallas-braaff-2015", "money-palm-2024"]
  });
  S("irregular-acral-pigmentation", "acral", {
    canon: true, overlaps: ["irregular-blotch"],
    n: t("Irregular acral pigmentation", "Düzensiz akral pigmentasyon", "Irreguläre akrale Pigmentierung"),
    syn: ["irregular diffuse pigmentation"],
    desc: t("Structureless areas in several shades of brown to black", "Kahverengiden siyaha değişen tonlarda yapısız alanlar", "Strukturlose Areale in mehreren Braun- bis Schwarztönen"),
    loc: ["acral"], at: ["within"],
    def: t("Uneven brown to black pigment on palm or sole without an ordered line pattern.", "Avuç içi veya ayak tabanında, düzenli çizgi paterni göstermeyen, eşit dağılmamış kahverengi-siyah pigment.", "Ungleichmäßiges braunes bis schwarzes Pigment an Handfläche oder Fußsohle ohne geordnetes Linienmuster."),
    look: t("Compare shades from one end of the lesion to the other.", "Lezyonun bir ucundan diğerine renk tonlarını karşılaştır.", "Vergleiche die Farbtöne von einem Ende der Läsion zum anderen."),
    trap: t("Ignoring it because part of the lesion shows a furrow pattern.", "Lezyonun bir bölümünde oluk paterni var diye bunu göz ardı etmek.", "Es zu ignorieren, weil ein Teil der Läsion ein Furchenmuster zeigt."),
    lim: t("High specificity in the Japanese multicenter study. For melanoma in situ the ridge pattern had the higher predictive value.", "Japon çok merkezli çalışmasında özgüllüğü yüksekti. Melanoma in situ için sırt paterninin öngörü değeri daha yüksekti.", "Hohe Spezifität in der japanischen Multizenterstudie. Beim Melanoma in situ hatte das Leistenmuster den höheren Vorhersagewert."),
    diff: t("No ordered lines; ridge and furrow patterns are defined by parallel lines.", "Düzenli çizgi yoktur; sırt ve oluk paternlerini paralel çizgiler tanımlar.", "Keine geordneten Linien; Leisten- und Furchenmuster sind durch parallele Linien definiert."),
    sim: ["irregular-blotch", "parallel-ridge-pattern", "hemorrhagic-structureless-area"], dx: ["acral_melanoma"], spec: "strong_in_context", lvl: 2, ev: "study",
    refs: ["saida-acral-2004", "lallas-braaff-2015", "costello-volar-2018"]
  });
  // ---------------------------------------------------------------- nail unit
  S("longitudinal-nail-plate-lines", "nail", {
    canon: true,
    n: t("Longitudinal pigmented lines", "Tırnak plağında boyuna pigmentli çizgiler", "Longitudinale pigmentierte Linien in der Nagelplatte"),
    syn: ["longitudinal melanonychia", "longitudinal pigmented lines in the nail plate"],
    desc: t("Parallel longitudinal lines, nail plate", "Tırnak plağında boyuna paralel çizgiler", "Parallele Längslinien, Nagelplatte"),
    loc: ["nail"], at: ["nail_plate"],
    def: t("Pigmented lines that run lengthwise in the nail plate and together form a band.", "Tırnak plağında boyuna uzanan ve birlikte bir bant oluşturan pigmentli çizgiler.", "Pigmentierte Linien, die längs in der Nagelplatte verlaufen und zusammen ein Band bilden."),
    look: t("First separate line from no line. Only then judge regularity.", "Önce çizgi var mı yok mu ayırt et. Düzenliliği sonra değerlendir.", "Trenne zuerst Linie von keiner Linie. Beurteile erst danach die Regelmäßigkeit."),
    trap: t("Mistaking the natural ridges of the plate for pigment lines.", "Plağın doğal çizgilerini pigment çizgisi sanmak.", "Natürliche Längsrillen der Platte für Pigmentlinien zu halten."),
    lim: t("The term says nothing about cause. Nevus, lentigo, activation and melanoma can all form bands.", "Terim neden hakkında bilgi vermez. Nevüs, lentigo, aktivasyon ve melanom bant oluşturabilir.", "Der Begriff sagt nichts über die Ursache. Nävus, Lentigo, Aktivierung und Melanom können Bänder bilden."),
    diff: t("Lines run the length of the plate; blood forms areas or globules.", "Çizgiler plak boyunca uzanır; kan ise alan veya globül oluşturur.", "Linien verlaufen in Längsrichtung; Blut bildet Areale oder Globuli."),
    sim: ["hemorrhagic-structureless-area"], dx: ["nail_nevus", "nail_melanoma", "melanocytic_activation", "nail_lentigo"], spec: "non_specific", lvl: 1, ev: "study",
    refs: ["ronger-nail-2002", "benati-nail-2017", "koga-nail-2011", "braun-nail-2007"]
  });
  S("regular-nail-lines", "nail", {
    variantOf: "longitudinal-nail-plate-lines",
    n: t("Regular longitudinal lines", "Düzenli boyuna çizgiler", "Regelmäßige Längslinien"),
    syn: ["regular nail lines"],
    desc: t("Parallel lines, similar in color, width and spacing", "Rengi, kalınlığı ve aralığı benzer paralel çizgiler", "Parallele Linien, ähnlich in Farbe, Breite und Abstand"),
    loc: ["nail"], at: ["nail_plate"],
    def: t("Nail lines that keep the same color, width, spacing and direction.", "Renk, kalınlık, aralık ve yönü değişmeyen tırnak çizgileri.", "Nagellinien mit gleichbleibender Farbe, Breite, Abstand und Richtung."),
    look: t("Check four things in turn: color, width, spacing, parallel course.", "Sırayla dört özelliğe bak: renk, kalınlık, aralık, paralellik.", "Prüfe nacheinander vier Punkte: Farbe, Breite, Abstand, Parallelität."),
    trap: t("Calling the band regular after checking color only.", "Yalnızca renge bakıp bandı düzenli saymak.", "Das Band nur nach der Farbe als regelmäßig einzustufen."),
    lim: t("Associated with nevi of the nail unit. Judging regularity is partly subjective.", "Tırnak ünitesi nevüsleriyle ilişkilidir. Düzenlilik değerlendirmesi kısmen özneldir.", "Mit Nävi der Nageleinheit assoziiert. Die Beurteilung der Regelmäßigkeit ist teils subjektiv."),
    sim: ["irregular-nail-lines"], dx: ["nail_nevus"], spec: "supportive", lvl: 2, ev: "study",
    refs: ["ronger-nail-2002", "koga-nail-2011"]
  });
  S("irregular-nail-lines", "nail", {
    variantOf: "longitudinal-nail-plate-lines",
    n: t("Irregular longitudinal lines", "Düzensiz boyuna çizgiler", "Unregelmäßige Längslinien"),
    syn: ["irregular nail lines"],
    desc: t("Lines varying in color, width, spacing or direction", "Rengi, kalınlığı, aralığı veya yönü değişen çizgiler", "Linien mit wechselnder Farbe, Breite, Abstand oder Richtung"),
    loc: ["nail"], at: ["nail_plate"],
    def: t("Nail lines that differ in color, width or spacing, or lose their parallel course.", "Renk, kalınlık veya aralık bakımından değişen ya da paralelliğini yitiren tırnak çizgileri.", "Nagellinien, die sich in Farbe, Breite oder Abstand unterscheiden oder nicht mehr parallel verlaufen."),
    look: t("Compare color, width, spacing and course at both edges of the band with its middle.", "Bandın iki kenarındaki renk, kalınlık, aralık ve gidişi ortasıyla karşılaştır.", "Vergleiche Farbe, Breite, Abstand und Verlauf an beiden Rändern des Bandes mit der Mitte."),
    trap: t("Applying adult criteria to children, whose nevi can look irregular.", "Yetişkin ölçütlerini, nevüsleri düzensiz görünebilen çocuklara uygulamak.", "Kriterien für Erwachsene auf Kinder anzuwenden, deren Nävi unregelmäßig wirken können."),
    lim: t("Associated with nail melanoma, but benign lesions can be irregular, and in children this is common. Histology settles doubtful cases.", "Tırnak melanomuyla ilişkilidir; iyi huylu lezyonlar da düzensiz olabilir ve bu çocuklarda sıktır. Kuşkulu olguda histoloji belirleyicidir.", "Mit Nagelmelanomen assoziiert, aber auch gutartige Läsionen können unregelmäßig sein, bei Kindern sogar häufig. Im Zweifel klärt die Histologie."),
    sim: ["regular-nail-lines", "hemorrhagic-structureless-area"], dx: ["nail_melanoma", "nail_nevus"], spec: "supportive", lvl: 2, ev: "study",
    refs: ["ronger-nail-2002", "benati-nail-2017", "koga-nail-2011", "weber-dermatoscopy-2018", "morato-childhood-2022"]
  });
  S("micro-hutchinson-sign", "nail", {
    n: t("Micro-Hutchinson sign", "Mikro-Hutchinson bulgusu", "Mikro-Hutchinson-Zeichen"),
    syn: ["micro-Hutchinson"],
    desc: t("Pigment on the cuticle or nail fold seen only by dermoscopy", "Yalnızca dermatoskopiyle görülen kütikül veya tırnak kıvrımı pigmenti", "Pigment an Kutikula oder Nagelfalz, nur dermatoskopisch sichtbar"),
    loc: ["nail"], at: ["nail_fold"],
    def: t("Pigment on the skin around the nail that is visible with the dermatoscope but not with the naked eye.", "Çıplak gözle değil, dermatoskopla görülen tırnak çevresi deri pigmenti.", "Pigment der Haut um den Nagel, das mit dem Dermatoskop, aber nicht mit bloßem Auge sichtbar ist."),
    look: t("Check that the pigment lies in the skin and does not merely shine through a clear cuticle.", "Pigmentin deride olduğunu, saydam kütikülün altından yansımadığını doğrula.", "Prüfe, ob das Pigment in der Haut liegt und nicht nur durch eine klare Kutikula scheint."),
    trap: t("Reading nail matrix pigment seen through the cuticle as fold pigment.", "Kütikülün altından görünen matriks pigmentini kıvrım pigmenti sanmak.", "Matrixpigment, das durch die Kutikula schimmert, als Falzpigment zu deuten."),
    lim: t("Associated with melanoma but rare, so its accuracy is uncertain. Its absence proves nothing.", "Melanomla ilişkilidir ama nadirdir; bu nedenle doğruluğu belirsizdir. Yokluğu bir şey kanıtlamaz.", "Mit Melanomen assoziiert, aber selten; die Genauigkeit ist daher unsicher. Sein Fehlen beweist nichts."),
    diff: t("Pigment lies on the surrounding skin; nail lines lie in the plate.", "Pigment çevre deridedir; tırnak çizgileri plaktadır.", "Das Pigment liegt in der umgebenden Haut; Nagellinien liegen in der Platte."),
    sim: ["longitudinal-nail-plate-lines"], dx: ["nail_melanoma"], spec: "supportive", lvl: 3, ev: "study",
    refs: ["ronger-nail-2002", "benati-nail-2017", "koga-nail-2011", "thomas-special-sites-2013"]
  });
  S("nail-plate-destruction", "nail", {
    canon: true,
    n: t("Nail plate destruction", "Tırnak plağı yıkımı", "Zerstörte Nagelplatte"),
    syn: ["nail dystrophy", "destroyed nail plate"],
    desc: t("Loss, split or thinning of the nail plate", "Tırnak plağında kayıp, yarık veya incelme", "Verlust, Spaltung oder Verdünnung der Nagelplatte"),
    loc: ["nail"], at: ["nail_plate"],
    def: t("A nail plate that is split, thinned, crumbling or partly missing.", "Yarılmış, incelmiş, ufalanan veya kısmen kaybolmuş tırnak plağı.", "Gespaltene, verdünnte, bröckelnde oder teilweise fehlende Nagelplatte."),
    look: t("Relate the defect to the pigment. Do they share the same position?", "Hasarı pigmentle karşılaştır. Aynı yerde mi bulunuyorlar?", "Setze den Defekt in Beziehung zum Pigment. Liegen beide an derselben Stelle?"),
    trap: t("Explaining it with fungal infection or injury before testing that assumption.", "Sınamadan mantar enfeksiyonu veya yaralanmaya bağlamak.", "Es ungeprüft auf Pilzinfektion oder Verletzung zurückzuführen."),
    lim: t("Associated with nail melanoma in one international study. Many benign conditions also damage the plate.", "Uluslararası bir çalışmada tırnak melanomuyla ilişkiliydi. Birçok iyi huylu durum da plağı bozar.", "In einer internationalen Studie mit Nagelmelanomen assoziiert. Viele gutartige Erkrankungen schädigen die Platte ebenfalls."),
    diff: t("Splits and loss of the whole plate; onychomycosis shows spikes at the detached edge.", "Tüm plakta yarık ve kayıp; onikomikozda ayrılan kenarda sivri çıkıntılar görülür.", "Spalten und Verlust der gesamten Platte; Onychomykose zeigt Zacken am abgelösten Rand."),
    sim: ["onycholytic-spikes"], dx: ["nail_melanoma", "onychomycosis", "trauma"], spec: "non_specific", lvl: 1, ev: "study",
    refs: ["benati-nail-2017", "weber-dermatoscopy-2018"]
  });
  S("onycholytic-spikes", "nail", {
    n: t("Jagged proximal edge with spikes", "Sivri çıkıntılı, tırtıklı proksimal kenar", "Gezackter proximaler Rand mit Spikes"),
    syn: ["spiked pattern", "jagged proximal edge"],
    desc: t("White to yellow longitudinal spikes at the edge of detachment", "Ayrılma kenarında beyaz-sarı boyuna çıkıntılar", "Weiße bis gelbe Längszacken am Rand der Ablösung"),
    loc: ["nail"], at: ["nail_plate"],
    def: t("A detached nail area whose inner edge is jagged and sends spikes towards the nail fold.", "İç kenarı tırtıklı olan ve tırnak kıvrımına doğru sivri çıkıntılar gönderen ayrılmış tırnak alanı.", "Abgelöstes Nagelareal, dessen innerer Rand gezackt ist und Spitzen in Richtung Nagelfalz bildet."),
    look: t("Look at the inner border of the detached area, not at the free edge.", "Serbest kenara değil, ayrılan alanın iç sınırına bak.", "Betrachte die innere Grenze der Ablösung, nicht den freien Rand."),
    trap: t("Skipping laboratory confirmation because the picture looks typical.", "Görünüm tipik diye laboratuvar doğrulamasını atlamak.", "Auf den Labornachweis zu verzichten, weil das Bild typisch wirkt."),
    lim: t("Reported in about 10 to 30 percent of onychomycosis cases in a systematic review, depending on the term used.", "Sistematik derlemede, kullanılan terime göre onikomikoz olgularının yaklaşık yüzde 10-30'unda bildirilmiştir.", "In einer systematischen Übersicht je nach Begriff bei etwa 10 bis 30 Prozent der Onychomykosen berichtet."),
    diff: t("The defect is a jagged detachment; the plate itself can be intact.", "Bulgu tırtıklı bir ayrılmadır; plağın kendisi sağlam olabilir.", "Der Befund ist eine gezackte Ablösung; die Platte selbst kann intakt sein."),
    sim: ["nail-plate-destruction"], dx: ["onychomycosis"], spec: "supportive", lvl: 2, ev: "study", refs: ["lim-onychomycosis-2022"]
  });
  // ---------------------------------------------------------------- mucosa
  S("mucosal-blue-gray-white-area", "mucosal", {
    n: t("Structureless zone with blue, gray or white (mucosa)", "Mukozada mavi, gri veya beyaz yapısız alan", "Strukturlose Zone mit Blau, Grau oder Weiß (Schleimhaut)"),
    syn: ["mucosal structureless zone"],
    desc: t("Blue, gray or white structureless zone, mucosa", "Mukozada mavi, gri veya beyaz yapısız alan", "Blaue, graue oder weiße strukturlose Zone, Schleimhaut"),
    loc: ["mucosa"], at: ["within"],
    def: t("An area without structure in a mucosal lesion that contains blue, gray or white color.", "Mukozal lezyonda mavi, gri veya beyaz renk içeren yapısız alan.", "Areal ohne Struktur in einer Schleimhautläsion, das blaue, graue oder weiße Farbe enthält."),
    look: t("Name every color first, then look for areas without lines, circles or dots.", "Önce tüm renkleri adlandır, sonra çizgi, halka veya nokta içermeyen alanları ara.", "Benenne zuerst alle Farben, suche dann Areale ohne Linien, Kreise oder Punkte."),
    trap: t("Using skin criteria on mucosa without adjustment.", "Deri ölçütlerini olduğu gibi mukozaya uygulamak.", "Hautkriterien unverändert auf die Schleimhaut zu übertragen."),
    lim: t("Based mainly on one multicenter study with few melanomas. Accuracy figures are therefore unstable.", "Başlıca, az sayıda melanom içeren tek bir çok merkezli çalışmaya dayanır. Doğruluk değerleri bu nedenle kararsızdır.", "Beruht vor allem auf einer Multizenterstudie mit wenigen Melanomen. Angaben zur Genauigkeit sind daher unsicher."),
    diff: t("The site defines the criterion; on skin the same colors are read as veil or regression.", "Ölçütü bölge belirler; deride aynı renkler peçe veya regresyon olarak yorumlanır.", "Die Lokalisation bestimmt das Kriterium; an der Haut gelten dieselben Farben als Schleier oder Regression."),
    sim: ["blue-white-veil", "regression-structures"], dx: ["mucosal_melanoma"], spec: "supportive", lvl: 3, ev: "study", refs: ["blum-mucosa-2011"]
  });

  // Dermoscopic patterns of pattern-data.js that stay outside this layer, with the reason.
  const canonicalNotCovered = freeze({
    "surface-vessels": "Umbrella term for several vessel types. The specific vessel entries are used instead."
  });
  // Terms from the literature or the brief that are not separate structures here.
  const notSeparate = freeze([
    { term: "Peripheral network fading", handledBy: "typical-pigment-network", reason: "A property of a regular network. No checked source supports it as a separate structure." },
    { term: "Radial streaming / streaks", handledBy: "segmental-radial-lines", reason: "Same structure in metaphoric terms." },
    { term: "Annular-granular pattern", handledBy: "perifollicular-gray-dots", reason: "Existing canonical pattern describes the same finding." },
    { term: "Polygonal lines", handledBy: "angulated-lines", reason: "Consensus dictionary lists both as one finding on non-facial skin." },
    { term: "Fissures and ridges / fat fingers", handledBy: "cerebriform-surface", reason: "Consensus dictionary treats them as parts of the cerebriform pattern." },
    { term: "Blue structureless areas", handledBy: "homogeneous-blue-pattern", reason: "Split by extent into homogeneous blue pattern and blue-white veil." },
    { term: "Blue-grey globules", handledBy: "blue-gray-dots-globules", reason: "Same finding in the BCC literature." },
    { term: "Short fine telangiectasias", handledBy: "telangiectasia", reason: "Existing canonical pattern describes the same vessels." },
    { term: "Large structureless blood spots of the nail", handledBy: "hemorrhagic-structureless-area", reason: "Existing canonical pattern covers blood under horn or nail." }
  ]);

  const lang = value => LANGS.includes(value) ? value : "en";
  const get = id => byId.get(id) || null;
  const search = structures.flatMap(row => [row.id, ...LANGS.flatMap(l => [row.name[l], row.traditionalTerm[l]]), ...row.synonyms].map(term => [term.toLowerCase(), row.id]));
  function find(term) {
    const wanted = String(term || "").trim().toLowerCase();
    return wanted ? get((search.find(row => row[0] === wanted) || [])[1]) : null;
  }
  // A plain, single-language view for a user interface.
  function localise(id, language) {
    const row = get(id), l = lang(language);
    if (!row) return null;
    return {
      ...row,
      name: row.name[l], descriptiveTerm: row.descriptiveTerm[l], traditionalTerm: row.traditionalTerm[l],
      familyLabel: FAMILIES[row.family][l], definition: row.definition[l], recognition: row.recognition[l],
      whereToLook: row.whereToLook.map(code => ({ code, label: WHERE[code][l] })),
      anatomicalLocations: row.anatomicalLocations.map(code => ({ code, label: LOCATIONS[code][l] })),
      commonMistake: row.commonMistake[l], limitation: row.limitation[l],
      distinguishingFeature: row.distinguishingFeature && row.distinguishingFeature[l],
      associatedDiagnoses: row.associatedDiagnoses.map(code => ({ code, label: DIAGNOSES[code].label[l] })),
      similarStructures: row.similarStructures.map(other => ({ id: other, name: get(other).name[l] })),
      explanation: row.explanation && { ...row.explanation, text: row.explanation.text[l] },
      language: l
    };
  }

  root.DOCUTIS_DERMO_KB = Object.freeze({
    schemaVersion: 1, reviewStatus: REVIEW, clinicalReview: null, languages: LANGS,
    disclaimer: t("Educational draft. Not for diagnosing patients. Clinician review required.",
      "Eğitim amaçlı taslaktır. Hastada tanı koymak için kullanılamaz. Hekim incelemesi gerekir.",
      "Lehrentwurf. Nicht zur Diagnose bei Patienten bestimmt. Ärztliche Prüfung erforderlich."),
    FAMILIES, LOCATIONS, WHERE, DIAGNOSES,
    structures: Object.freeze(structures), canonicalNotCovered, notSeparate,
    ids: Object.freeze(structures.map(row => row.id)), get, find, localise,
    byCanonical: id => structures.find(row => row.canonicalId === id) || null
  });
})(typeof window !== "undefined" ? window : globalThis);
