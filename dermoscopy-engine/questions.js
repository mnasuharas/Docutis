/* Question bank of the dermoscopy engine. Data only; engine.js decides what to ask.
   No question, option or hint depends on the recorded diagnosis.
   Educational draft. Clinician review required. Needs knowledge-base.js. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB;
  const t = (en, tr, de) => Object.freeze({ en, tr, de });

  const SCREENS = Object.freeze([
    { id: "context", level: 0, title: t("Image and site", "Görüntü ve bölge", "Bild und Lokalisation") },
    { id: "overview", level: 1, title: t("Overall impression", "Genel görünüm", "Gesamteindruck") },
    { id: "structures", level: 2, title: t("Structures", "Yapılar", "Strukturen") },
    { id: "detail", level: 3, title: t("Closer look", "Yakından bakış", "Genauer hinsehen") },
    { id: "synthesis", level: 4, title: t("Putting it together", "Bir araya getirme", "Zusammenführung") }
  ].map(Object.freeze));

  // Answers that every question accepts besides its own options.
  const STATES = Object.freeze({
    unsure: t("Unsure", "Emin değilim", "Unsicher"),
    not_assessable: t("Cannot be assessed here", "Bu görüntüde değerlendirilemez", "Hier nicht beurteilbar"),
    not_applicable: t("Does not apply", "Uygun değil", "Trifft nicht zu")
  });
  const YES_NO = Object.freeze([
    Object.freeze({ id: "yes", label: t("Yes", "Evet", "Ja") }),
    Object.freeze({ id: "no", label: t("No", "Hayır", "Nein") })
  ]);
  const NONE = Object.freeze({ id: "none", exclusive: true, label: t("None of these", "Hiçbiri", "Nichts davon") });

  const option = (id, label, extra) => Object.freeze({ id, label, ...extra });
  const seen = ids => ids.map(id => {
    const row = KB.get(id);
    if (!row) throw new Error("Unknown structure in question bank: " + id);
    return option(id, row.name, { structureId: id });
  });

  const ALL = "all";
  const rows = [];
  function Q(id, screen, type, pathways, text, d = {}) {
    rows.push(Object.freeze({
      id, screen, level: SCREENS.find(row => row.id === screen).level, type, pathways: pathways === ALL ? ALL : Object.freeze(pathways),
      text, hint: d.hint || null,
      options: Object.freeze(type === "yes_no" ? YES_NO : [...d.options, ...(type === "multiple" && !d.noNone ? [NONE] : [])]),
      when: Object.freeze((d.when || []).map(Object.freeze)), context: d.context || null, deep: !!d.deep,
      // A yes/no question can stand for one structure.
      structureId: d.structureId || null, reviewStatus: KB.reviewStatus
    }));
  }

  // ---------------------------------------------------------------- level 0
  Q("image-quality", "context", "single", ALL,
    t("Is the image good enough to assess?", "Görüntü değerlendirme için yeterli mi?", "Reicht das Bild für eine Beurteilung aus?"), {
      options: [
        option("adequate", t("Sharp enough", "Yeterince net", "Ausreichend scharf")),
        option("limited", t("Usable with limits", "Sınırlı kullanılabilir", "Eingeschränkt nutzbar")),
        option("inadequate", t("Not usable", "Kullanılamaz", "Nicht verwertbar"))
      ],
      hint: t("Check focus, the visible border and reflections.", "Netliğe, görünen sınıra ve yansımalara bak.", "Prüfe Schärfe, sichtbaren Rand und Reflexe.")
    });
  Q("artefacts", "context", "multiple", ALL,
    t("What disturbs the view?", "Görüşü ne bozuyor?", "Was stört die Sicht?"), {
      deep: true, options: [
        option("bubbles", t("Air bubbles", "Hava kabarcıkları", "Luftblasen")),
        option("hair", t("Hair", "Kıl", "Haare")),
        option("ink_scale", t("Ink, arrows or scale marks", "Mürekkep, ok veya ölçek çizgisi", "Tinte, Pfeile oder Skala")),
        option("reflection", t("Reflections", "Yansıma", "Reflexe")),
        option("cut_off", t("Lesion cut off by the frame", "Lezyon çerçeve dışında kalmış", "Läsion vom Bildrand abgeschnitten"))
      ]
    });
  Q("site-seen", "context", "single", ALL,
    t("The site is not recorded. Does the skin itself show a special site?", "Bölge kayıtlı değil. Derinin kendisi özel bir bölgeyi gösteriyor mu?", "Die Lokalisation ist nicht angegeben. Zeigt die Haut selbst eine besondere Stelle?"), {
      context: "site_unknown", options: [
        option("skin_markings", t("Parallel ridges with sweat pores", "Ter gözenekli paralel sırtlar", "Parallele Leisten mit Schweißporen")),
        option("follicles", t("Many wide follicular openings", "Çok sayıda geniş folikül açıklığı", "Viele weite Follikelöffnungen")),
        option("nail_plate", t("Nail plate", "Tırnak plağı", "Nagelplatte")),
        option("mucosa", t("Moist mucosa", "Nemli mukoza", "Feuchte Schleimhaut")),
        option("no_sign", t("No special site visible", "Özel bölge bulgusu yok", "Keine besondere Stelle erkennbar"))
      ]
    });

  // ---------------------------------------------------------------- level 1
  const SKIN = ["general_pigmented", "nonpigmented", "facial_pigmented", "acral", "keratinising", "vascular"];
  Q("pigment", "overview", "single", SKIN,
    t("Which color group dominates?", "Hangi renk grubu baskın?", "Welche Farbgruppe überwiegt?"), {
      options: [
        option("melanin", t("Brown, black, gray or blue", "Kahverengi, siyah, gri veya mavi", "Braun, Schwarz, Grau oder Blau")),
        option("red_purple", t("Red to purple only", "Yalnızca kırmızı-mor", "Nur Rot bis Violett")),
        option("no_pigment", t("Pink or skin-colored, no brown", "Pembe veya ten rengi, kahverengi yok", "Rosa oder hautfarben, kein Braun"))
      ],
      hint: t("Look for small brown or gray remnants at the edge before you exclude pigment.", "Pigmenti dışlamadan önce kenarda küçük kahverengi veya gri kalıntı ara.", "Suche am Rand kleine braune oder graue Reste, bevor du Pigment ausschließt.")
    });
  Q("keratin-visible", "overview", "yes_no", ["nonpigmented", "keratinising"],
    t("Is thick scale, a horny plug or a white ring visible?", "Kalın skuam, boynuzsu tıkaç veya beyaz halka görülüyor mu?", "Sind dicke Schuppen, ein Hornpfropf oder ein weißer Ring sichtbar?"),
    { when: [{ question: "pigment", in: ["no_pigment"] }] });
  Q("symmetry-structure", "overview", "yes_no", ["general_pigmented", "facial_pigmented", "acral", "mucosal"],
    t("Are the structures arranged symmetrically?", "Yapılar simetrik dağılıyor mu?", "Sind die Strukturen symmetrisch angeordnet?"),
    { hint: t("Judge what lies inside, not the outline.", "Dış sınırı değil, iç yapıyı değerlendir.", "Beurteile das Innere, nicht den Umriss.") });
  Q("symmetry-colour", "overview", "yes_no", ["general_pigmented", "facial_pigmented", "acral", "mucosal"],
    t("Are the colors arranged symmetrically?", "Renkler simetrik dağılıyor mu?", "Sind die Farben symmetrisch verteilt?"));
  Q("colours", "overview", "multiple", ["general_pigmented", "facial_pigmented", "mucosal"],
    t("Which colors do you see?", "Hangi renkleri görüyorsun?", "Welche Farben siehst du?"), {
      noNone: true, options: [
        option("light_brown", t("Light brown", "Açık kahverengi", "Hellbraun")),
        option("dark_brown", t("Dark brown", "Koyu kahverengi", "Dunkelbraun")),
        option("black", t("Black", "Siyah", "Schwarz")),
        option("gray", t("Gray", "Gri", "Grau")),
        option("blue", t("Blue", "Mavi", "Blau")),
        option("red_pink", t("Red or pink", "Kırmızı veya pembe", "Rot oder Rosa")),
        option("white", t("White", "Beyaz", "Weiß")),
        option("yellow_orange", t("Yellow or orange", "Sarı veya turuncu", "Gelb oder Orange"))
      ]
    });
  Q("pattern-count", "overview", "single", ["general_pigmented"],
    t("How many different patterns make up the lesion?", "Lezyon kaç farklı paternden oluşuyor?", "Aus wie vielen verschiedenen Mustern besteht die Läsion?"), {
      deep: true, options: [
        option("one", t("One", "Bir", "Eines")), option("two", t("Two", "İki", "Zwei")),
        option("three_plus", t("Three or more", "Üç veya daha fazla", "Drei oder mehr"))
      ]
    });

  // ---------------------------------------------------------------- level 2
  Q("elements", "structures", "multiple", ["general_pigmented"],
    t("Which basic elements can you find?", "Hangi temel öğeleri buluyorsun?", "Welche Grundelemente findest du?"), {
      options: [
        option("lines", KB.FAMILIES.lines), option("pseudopods", KB.FAMILIES.pseudopods),
        option("clods", KB.FAMILIES.globules), option("dots", KB.FAMILIES.dots),
        option("circles", t("Circles", "Halkalar", "Kreise")),
        option("structureless", KB.FAMILIES.structureless), option("white", KB.FAMILIES.white), option("vessels", KB.FAMILIES.vessels)
      ],
      hint: t("Move from the center to the edge and name elements only.", "Merkezden kenara ilerle ve yalnızca öğeleri adlandır.", "Gehe vom Zentrum zum Rand und benenne nur Elemente.")
    });
  Q("facial-follicles", "structures", "multiple", ["facial_pigmented"],
    t("What do you see at and between the follicles?", "Foliküllerin çevresinde ve arasında ne görüyorsun?", "Was siehst du an und zwischen den Follikeln?"),
    { options: seen(["facial-pseudonetwork", "asymmetric-follicular-openings", "perifollicular-gray-dots", "gray-circles", "rhomboidal-structures", "follicular-obliteration"]) });
  Q("acral-pores", "structures", "single", ["acral"],
    t("Where do the white sweat pores lie?", "Beyaz ter gözenekleri nerede?", "Wo liegen die weißen Schweißporen?"), {
      options: [
        option("on_pigment", t("On the pigmented bands", "Pigmentli bantların üzerinde", "Auf den pigmentierten Bändern")),
        option("between_pigment", t("On pale bands between the lines", "Çizgiler arasındaki açık bantlarda", "Auf hellen Bändern zwischen den Linien")),
        option("no_pores", t("No pores visible", "Gözenek görünmüyor", "Keine Poren sichtbar"))
      ],
      hint: t("Pores mark the ridges.", "Gözenekler sırtları gösterir.", "Poren markieren die Leisten.")
    });
  // Several acral patterns can lie in one lesion, and that combination matters. One answer only would hide it.
  Q("acral-lines", "structures", "multiple", ["acral"],
    t("Which line patterns do you see?", "Hangi çizgi paternlerini görüyorsun?", "Welche Linienmuster siehst du?"), {
      noNone: true, hint: t("Check every part of the lesion. More than one pattern can be present.", "Lezyonun her bölümüne bak. Birden fazla patern bulunabilir.", "Prüfe alle Anteile der Läsion. Mehrere Muster können zugleich vorliegen."),
      options: [...seen(["parallel-furrow-pattern", "parallel-ridge-pattern", "lattice-like-pattern", "fibrillar-pattern"]),
        option("no_order", t("No ordered lines", "Düzenli çizgi yok", "Keine geordneten Linien"), { exclusive: true })]
    });
  Q("nail-lines", "structures", "yes_no", ["nail"],
    t("Do pigmented lines run along the nail plate?", "Tırnak plağı boyunca pigmentli çizgiler uzanıyor mu?", "Verlaufen pigmentierte Linien längs in der Nagelplatte?"),
    { structureId: "longitudinal-nail-plate-lines", hint: t("Ignore the natural ridges of the plate.", "Plağın doğal çizgilerini hesaba katma.", "Lass natürliche Rillen der Platte außer Acht.") });
  Q("nail-blood", "structures", "yes_no", ["nail"],
    t("Is there a red to black area without lines?", "Çizgi içermeyen kırmızı-siyah alan var mı?", "Gibt es ein rotes bis schwarzes Areal ohne Linien?"),
    { structureId: "hemorrhagic-structureless-area" });
  Q("ulcer-seen", "structures", "yes_no", ["nonpigmented", "keratinising"],
    t("Is the surface ulcerated?", "Yüzeyde ülserasyon var mı?", "Ist die Oberfläche ulzeriert?"),
    { structureId: "ulceration", hint: t("Adherent fibers suggest leaking serum.", "Yapışmış lifler serum sızıntısını düşündürür.", "Haftende Fasern deuten auf Serumaustritt hin.") });
  Q("white-clues", "structures", "multiple", ["nonpigmented"],
    t("Which white or pink structures do you see?", "Hangi beyaz veya pembe yapıları görüyorsun?", "Welche weißen oder rosa Strukturen siehst du?"),
    { options: seen(["shiny-white-streaks", "shiny-white-blotches-strands", "scar-like-depigmentation", "milky-red-areas", "milky-red-globules", "yellow-white-lobules"]) });
  Q("keratin-signs", "structures", "multiple", ["keratinising"],
    t("Which keratin signs do you see?", "Hangi keratin bulgularını görüyorsun?", "Welche Keratinzeichen siehst du?"),
    { options: seen(["surface-scale", "white-circles", "keratin-white-structureless-area", "central-keratin-mass", "blood-spots-in-keratin", "strawberry-pattern", "targetoid-hair-follicles", "rosettes"]) });
  Q("lacunae-seen", "structures", "yes_no", ["vascular"],
    t("Do you see sharply bordered red to purple clods?", "Keskin sınırlı kırmızı-mor kümeler görüyor musun?", "Siehst du scharf begrenzte rote bis violette Schollen?"),
    { structureId: "red-lacunae" });
  Q("mucosal-area", "structures", "yes_no", ["mucosal"],
    t("Is there an area without structure that contains blue, gray or white?", "Mavi, gri veya beyaz içeren yapısız bir alan var mı?", "Gibt es ein strukturloses Areal mit Blau, Grau oder Weiß?"),
    { structureId: "mucosal-blue-gray-white-area" });

  // ---------------------------------------------------------------- level 3
  const G = ["general_pigmented"];
  Q("lines-kind", "detail", "multiple", G,
    t("What kind of lines are they?", "Bunlar ne tür çizgiler?", "Welche Art von Linien ist es?"), {
      when: [{ question: "elements", in: ["lines"] }],
      options: seen(["typical-pigment-network", "atypical-pigment-network", "negative-pigment-network", "angulated-lines", "fingerprint-structures", "cerebriform-surface"])
    });
  Q("edge-kind", "detail", "multiple", G,
    t("What do you see at the edge?", "Kenarda ne görüyorsun?", "Was siehst du am Rand?"), {
      when: [{ question: "elements", in: ["lines", "pseudopods"] }],
      options: seen(["segmental-radial-lines", "pseudopods", "starburst-pattern", "maple-leaf-like-areas", "abrupt-network-termination", "moth-eaten-border"])
    });
  Q("clods-kind", "detail", "multiple", G,
    t("What kind of clods are they?", "Bunlar ne tür kümeler?", "Welche Art von Schollen ist es?"), {
      when: [{ question: "elements", in: ["clods"] }],
      options: seen(["regular-globules", "irregular-globules", "peripheral-globules", "cobblestone-globules", "blue-gray-ovoid-nests", "blue-gray-dots-globules", "concentric-structures", "comedo-like-openings", "red-lacunae"])
    });
  Q("dots-kind", "detail", "multiple", G,
    t("How are the dots placed and colored?", "Noktaların yeri ve rengi nasıl?", "Wie sind die Punkte verteilt und gefärbt?"), {
      when: [{ question: "elements", in: ["dots"] }],
      options: seen(["regular-dots", "irregular-dots", "peripheral-black-dots-clods", "peppering", "linear-dots"])
    });
  Q("circles-kind", "detail", "multiple", G,
    t("What do the circles belong to?", "Halkalar neye ait?", "Wozu gehören die Kreise?"), {
      when: [{ question: "elements", in: ["circles"] }],
      options: seen(["white-circles", "spoke-wheel-areas", "gray-circles"])
    });
  Q("structureless-kind", "detail", "multiple", G,
    t("What kind of structureless area is it?", "Bu ne tür bir yapısız alan?", "Welche Art von strukturlosem Areal ist es?"), {
      when: [{ question: "elements", in: ["structureless"] }],
      options: seen(["blue-white-veil", "homogeneous-blue-pattern", "peripheral-tan-structureless-area", "central-blotch", "irregular-blotch", "milky-red-areas", "central-white-patch"])
    });
  Q("white-kind", "detail", "multiple", G,
    t("What kind of white structure is it?", "Bu ne tür bir beyaz yapı?", "Welche weiße Struktur ist es?"), {
      when: [{ question: "elements", in: ["white"] }],
      options: seen(["shiny-white-streaks", "shiny-white-blotches-strands", "scar-like-depigmentation", "milia-like-cysts", "rosettes"])
    });
  const VESSELS = ["dotted-vessels", "glomerular-vessels", "comma-vessels", "hairpin-vessels", "arborizing-vessels", "telangiectasia", "linear-irregular-vessels", "corkscrew-vessels", "crown-vessels", "polymorphous-vessels"];
  Q("vessels-general", "detail", "multiple", G,
    t("Which vessels do you recognize?", "Hangi damarları tanıyorsun?", "Welche Gefäße erkennst du?"),
    { when: [{ question: "elements", in: ["vessels"] }], options: seen(VESSELS) });
  Q("vessels-kind", "detail", "multiple", ["nonpigmented", "keratinising"],
    t("Which vessels do you recognize?", "Hangi damarları tanıyorsun?", "Welche Gefäße erkennst du?"),
    { options: seen(VESSELS), hint: t("If two or more types are clearly present, say so.", "İki veya daha fazla tip belirginse bunu belirt.", "Nenne es, wenn zwei oder mehr Typen klar vorhanden sind.") });
  Q("vessel-arrangement", "detail", "single", ["nonpigmented"],
    t("How are the vessels arranged?", "Damarlar nasıl dizilmiş?", "Wie sind die Gefäße angeordnet?"), {
      options: [
        option("unordered", t("Without order", "Düzensiz", "Ungeordnet")), option("clustered", t("In clusters", "Kümeler halinde", "In Gruppen")),
        option("rows", t("In rows", "Sıralar halinde", "In Reihen")), option("radial", t("From the edge inwards", "Kenardan içe doğru", "Vom Rand nach innen")),
        option("branched", t("Branched", "Dallanan", "Verzweigt")), option("no_vessels", t("No vessels visible", "Damar görünmüyor", "Keine Gefäße sichtbar"))
      ]
    });
  Q("facial-other", "detail", "multiple", ["facial_pigmented"],
    t("Which of these additional signs are visible?", "Bu ek bulgulardan hangileri görülüyor?", "Welche dieser weiteren Zeichen sind sichtbar?"), {
      options: seen(["surface-scale", "white-circles", "fingerprint-structures", "moth-eaten-border", "milia-like-cysts", "comedo-like-openings"]),
      hint: t("Signs of benign and keratinocytic lesions matter as much as suspicious ones.", "İyi huylu ve keratinositik lezyon bulguları, kuşkulu bulgular kadar önemlidir.", "Zeichen gutartiger und keratinozytärer Läsionen zählen so viel wie verdächtige.")
    });
  Q("acral-areas", "detail", "multiple", ["acral"],
    t("Which areas interrupt the line pattern?", "Çizgi paternini hangi alanlar bozuyor?", "Welche Areale unterbrechen das Linienmuster?"),
    { options: seen(["irregular-blotch", "irregular-acral-pigmentation", "hemorrhagic-structureless-area"]) });
  Q("nail-regularity", "detail", "single", ["nail"],
    t("How regular are the lines?", "Çizgiler ne kadar düzenli?", "Wie regelmäßig sind die Linien?"), {
      when: [{ question: "nail-lines", in: ["yes"] }], options: seen(["regular-nail-lines", "irregular-nail-lines"]),
      hint: t("Compare color, width, spacing and direction one by one.", "Renk, kalınlık, aralık ve yönü tek tek karşılaştır.", "Vergleiche Farbe, Breite, Abstand und Richtung einzeln.")
    });
  Q("nail-surroundings", "detail", "multiple", ["nail"],
    t("What do plate and surrounding skin show?", "Tırnak plağında ve çevre deride ne var?", "Was zeigen Platte und umgebende Haut?"),
    { options: seen(["micro-hutchinson-sign", "nail-plate-destruction", "onycholytic-spikes"]) });
  Q("vascular-checks", "detail", "multiple", ["vascular"],
    t("Does anything speak against red clods as the only structure?", "Kırmızı kümelerin tek yapı olmasına karşı bir bulgu var mı?", "Spricht etwas dagegen, dass rote Schollen die einzige Struktur sind?"), {
      options: [
        option("brown_pigment", t("Brown or gray pigment", "Kahverengi veya gri pigment", "Braunes oder graues Pigment")),
        option("vessels_in_clods", t("Vessels inside the clods", "Kümelerin içinde damar", "Gefäße in den Schollen")),
        ...seen(["ulceration", "white-collarette", "shiny-white-streaks"])
      ]
    });

  // ---------------------------------------------------------------- level 4
  Q("distribution", "synthesis", "single", ["general_pigmented"],
    t("Where do the most striking structures lie?", "En dikkat çeken yapılar nerede?", "Wo liegen die auffälligsten Strukturen?"), {
      options: [
        option("even", t("Evenly throughout", "Her yerde eşit", "Gleichmäßig verteilt")), option("central", t("In the center", "Merkezde", "Im Zentrum")),
        option("all_around", t("All around the edge", "Tüm kenar boyunca", "Rundum am Rand")), option("segment", t("In one segment", "Tek bir bölümde", "In einem Segment")),
        option("scattered", t("Scattered without order", "Düzensiz dağılmış", "Ungeordnet verstreut"))
      ]
    });
  Q("limits", "synthesis", "multiple", ALL,
    t("What limits your assessment?", "Değerlendirmeni ne sınırlıyor?", "Was begrenzt deine Beurteilung?"), {
      deep: true, options: [
        option("image", t("Image quality", "Görüntü kalitesi", "Bildqualität")), option("light", t("Unknown light mode", "Bilinmeyen ışık türü", "Unbekannter Lichtmodus")),
        option("history", t("Missing history", "Öykü eksikliği", "Fehlende Anamnese")), option("overlap", t("Overlapping structures", "Örtüşen yapılar", "Überlappende Strukturen"))
      ]
    });
  Q("description-confidence", "synthesis", "single", ALL,
    t("How sure are you of your description?", "Tanımından ne kadar eminsin?", "Wie sicher bist du dir bei deiner Beschreibung?"), {
      options: [
        option("low", t("Low", "Düşük", "Niedrig")), option("medium", t("Medium", "Orta", "Mittel")), option("high", t("High", "Yüksek", "Hoch"))
      ]
    });

  // Compact pilot presentation. Keep one observation per illustrated structure.
  // These sets depend only on the resolved pathway, never on a record or its findings.
  const vascular = ["dotted-vessels","glomerular-vessels","arborizing-vessels","telangiectasia","polymorphous-vessels"];
  const decks = {
    general_pigmented: ["typical-pigment-network","atypical-pigment-network","pseudopods","blue-white-veil","polymorphous-vessels"],
    facial_pigmented: ["facial-pseudonetwork","perifollicular-gray-dots","rhomboidal-structures","milia-like-cysts","comedo-like-openings"],
    acral: ["parallel-ridge-pattern","parallel-furrow-pattern","fibrillar-pattern","irregular-acral-pigmentation","hemorrhagic-structureless-area"],
    nail: ["longitudinal-nail-plate-lines","hemorrhagic-structureless-area","nail-plate-destruction"],
    nonpigmented: [...vascular,"shiny-white-streaks"],
    vascular, keratinising: ["milia-like-cysts","comedo-like-openings","dotted-vessels","glomerular-vessels"],
    mucosal: ["blue-white-veil","polymorphous-vessels"]
  };
  /* Text questions that follow the cards. They cover the step that a pathway depends on where no drawing exists yet.
     Their own "when" rules apply, so they follow the learner's answers and never the record. */
  const followUps = { nail: ["nail-regularity"], keratinising: ["keratin-signs"], vascular: ["vascular-checks"] };
  const cardFollowUps = pathway => (followUps[pathway] || []).map(id => rows.find(row => row.id === id));
  const cards = new Map();
  function recognitionCards(pathway) {
    return (decks[pathway] || []).map(structureId => {
      const key = pathway + ":" + structureId;
      if (!cards.has(key)) {
        const existing = rows.find(q => (q.pathways === ALL || q.pathways.includes(pathway)) && q.structureId === structureId && q.type === "yes_no");
        cards.set(key, existing || Object.freeze({
          id: "recognise-" + structureId, structureId, type: "yes_no", screen: "structures",
          level: SCREENS.find(s => s.id === "structures").level, text: KB.get(structureId).name,
          options: YES_NO, when: Object.freeze([]), reviewStatus: KB.reviewStatus
        }));
      }
      return cards.get(key);
    });
  }

  const byId = new Map(rows.map(row => [row.id, row]));
  root.DOCUTIS_DERMO_QUESTIONS = Object.freeze({
    schemaVersion: 1, reviewStatus: KB.reviewStatus, SCREENS, STATES, recognitionCards, cardFollowUps, questions: Object.freeze(rows), get: id => byId.get(id) || null
  });
})(typeof window !== "undefined" ? window : globalThis);
