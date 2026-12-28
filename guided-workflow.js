/* Guided Dermoscopy 2.0 educational workflow engine.
   Location-specific pathways derived strictly from documented anatomical metadata
   and the learner's own pigmentation assessment — never from the diagnosis.
   Grounded in Kittler's revised pattern analysis, Chaos and Clues, IDS 2016
   consensus terminology, and established special-site dermoscopy principles. */
(function (root) {
  "use strict";

  const langIdx = lang => lang === "tr" ? 1 : lang === "de" ? 2 : 0;
  const pick = (tuple, lang) => tuple[langIdx(lang)];

  const BINARY_OPTIONS = Object.freeze([
    { value: "yes", label: ["Yes, I see it", "Görüyorum", "Ja, erkennbar"] },
    { value: "no", label: ["No", "Görmüyorum", "Nein"] },
    { value: "unsure", label: ["I am not sure", "Emin değilim", "Unsicher"] }
  ]);

  const PATHWAY_LABELS = Object.freeze({
    pigmented: ["General pigmented skin", "Genel pigmentli deri", "Allgemeine pigmentierte Haut"],
    non_pigmented: ["Non-pigmented / pink lesion", "Pigmentsiz / pembe lezyon", "Nicht-pigmentierte / rötliche Läsion"],
    facial: ["Facial skin", "Yüz derisi", "Gesichtshaut"],
    acral: ["Acral volar skin", "Akral deri (avuç içi / ayak tabanı)", "Akrale Haut (Handfläche / Fußsohle)"],
    nail: ["Nail unit", "Tırnak ünitesi", "Nageleinheit"]
  });

  // Scientific framework references shown in the Pattern Library / About Methodology disclosure.
  const REFERENCES = Object.freeze([
    {
      id: "isd-2016",
      authors: "Kittler H, Marghoob AA, Argenziano G, et al.",
      year: 2016,
      title: "Standardization of terminology in dermoscopy/dermatoscopy: Results of the third consensus conference of the International Society of Dermoscopy",
      journal: "J Am Acad Dermatol",
      url: "https://pubmed.ncbi.nlm.nih.gov/26896294/"
    },
    {
      id: "chaos-clues-2012",
      authors: "Rosendahl C, Cameron A, McColl I, Wilkinson D.",
      year: 2012,
      title: "Dermatoscopy in routine practice — 'Chaos and Clues'",
      journal: "Aust Fam Physician",
      url: "https://pubmed.ncbi.nlm.nih.gov/22585745/"
    },
    {
      id: "two-step-2003",
      authors: "Argenziano G, Soyer HP, Chimenti S, et al.",
      year: 2003,
      title: "Dermoscopy of pigmented skin lesions: results of a consensus meeting via the Internet",
      journal: "J Am Acad Dermatol",
      url: "https://pubmed.ncbi.nlm.nih.gov/12734525/"
    },
    {
      id: "schiffner-2000",
      authors: "Schiffner R, Schiffner-Rohe J, Vogt T, et al.",
      year: 2000,
      title: "Improvement of early recognition of lentigo maligna using dermatoscopy",
      journal: "J Am Acad Dermatol",
      url: "https://pubmed.ncbi.nlm.nih.gov/10607316/"
    },
    {
      id: "saida-2004",
      authors: "Saida T, Miyazaki A, Oguchi S, et al.",
      year: 2004,
      title: "Significance of dermoscopic patterns in detecting malignant melanoma on acral volar skin",
      journal: "Arch Dermatol",
      url: "https://pubmed.ncbi.nlm.nih.gov/15492186/"
    },
    {
      id: "ronger-2002",
      authors: "Ronger S, Touzet S, Ligeron C, et al.",
      year: 2002,
      title: "Dermoscopic examination of nail pigmentation",
      journal: "Arch Dermatol",
      url: "https://pubmed.ncbi.nlm.nih.gov/12374538/"
    },
    {
      id: "elmas-2019",
      authors: "Elmas ÖF, Metin MS, Özyurt K, Atasoy M.",
      year: 2019,
      title: "Subcorneal hematoma as an imitator of acral melanoma: Dermoscopic diagnosis",
      journal: "North Clin Istanb",
      url: "https://pubmed.ncbi.nlm.nih.gov/32232204/"
    }
  ]);

  // Text follow-ups belong to the same stage as the structure cards.
  function questionStage(q) {
    if (!q) return 2;
    return q.structureId || ["structures", "detail"].includes(q.screen.id) ? 1 : 0;
  }

  function ageLabel(ageBand, lang) {
    const match = /^(\d{1,3}) years?(?:,|$)/.exec(ageBand || "");
    if (!match) return "";
    const age = Number(match[1]);
    return pick([`Age ${age}`, `${age} yaş`, `${age} ${age === 1 ? "Jahr" : "Jahre"}`], lang);
  }

  // In the integrated reader the engine owns routing, answers and scoring.
  // Legacy grouped drawings stay independent unless their meaning is exact.
  if (root.DOCUTIS_DERMOSCOPY_ENGINE) {
    const assets = new Map(visualLibrary.items.map(row => [row.id, row]));
    const aliases = {
      "typical-network":"typical-pigment-network", pseudopods:"pseudopods",
      dotted:"dotted-vessels", glomerular:"glomerular-vessels", "blue-white-veil":"blue-white-veil",
      "milia-like":"milia-like-cysts", "homogeneous-blue":"homogeneous-blue-pattern",
      "fine-telangiectasias":"telangiectasia", comedo:"comedo-like-openings",
      "spoke-wheel":"spoke-wheel-areas"
    };
    const map = new Map();
    for (const row of assets.values()) {
      const id = row.canonicalPatternId || aliases[row.id];
      if (id && root.DOCUTIS_DERMO_KB.get(id)) map.set(id, row);
    }
    const ag = { "shiny-white-streaks":"shiny-white-lines", peppering:"regression-pepper-granules" };
    const agId = id => ag[id] || id;
    // The streaming drawing is a contrast example, not a new canonical synonym.
    const name = (row, lang) => {
      const id = row.canonicalPatternId || aliases[row.id];
      return root.DOCUTIS_DERMOSCOPY_ENGINE.getRecognitionTips(id,lang)?.name || row.name[lang];
    };
    function visual(row, detailed = false) {
      const img = document.createElement("img");
      img.className = "gdp-icon";
      img.src = "visual-library/" + (detailed ? row.detailed : row.thumbnail);
      img.alt = "";
      img.loading = detailed ? "lazy" : "eager";
      return img;
    }
    function icon(id, detailed = false) {
      if (map.has(id)) return visual(map.get(id),detailed);
      if (root.GUIDED_PATTERNS.allIds.includes(agId(id))) return root.GUIDED_PATTERNS.icon(agId(id));
      return null;
    }
    root.DOCUTIS_GUIDED_WORKFLOW = Object.freeze({
      questionStage, ageLabel, REFERENCES, icon, visual, name, paired: id => {
        const row = map.get(id);
        return row ? [row, assets.get(row.related)] : null;
      },
      ids: Object.freeze([...new Set([...root.GUIDED_PATTERNS.allIds.map(id =>
        Object.keys(ag).find(key => ag[key] === id) || id), ...map.keys()])])
    });
    return;
  }

  // Preserve the CommonJS 2.0 contract only. Never run a fallback decision path in the reader.
  if (typeof module === "undefined" || !module.exports) return;
  // Pathway selection depends ONLY on documented anatomical site and learner's pigmentation observation.
  function detectPathway(siteGroup, pigmentationAnswer) {
    if (siteGroup === "nail") return "nail";
    if (siteGroup === "acral") return "acral";
    if (siteGroup === "facial") return "facial";
    if (pigmentationAnswer === "no") return "non_pigmented";
    return "pigmented";
  }

  function stepDef(raw, lang) {
    const out = {
      id: raw.id,
      kind: raw.kind,
      title: pick(raw.title, lang),
      question: pick(raw.question, lang),
      why: pick(raw.why, lang),
      schemas: raw.schemas || [],
      mapsTo: raw.mapsTo || null
    };
    if (raw.kind === "binary") {
      out.options = BINARY_OPTIONS.map(o => ({ value: o.value, label: pick(o.label, lang) }));
    } else {
      out.options = raw.options.map(o => ({
        value: o.value,
        label: pick(o.label, lang),
        patternId: o.patternId || null
      }));
    }
    return out;
  }

  const STEP_LIBRARY = Object.freeze({
    // Pathway A: General pigmented lesions (5 steps — Kittler + Chaos & Clues)
    pigmented: [
      {
        id: "pigmented_check",
        kind: "binary",
        title: ["Pigmentation", "Pigmentasyon", "Pigmentierung"],
        question: [
          "Is the lesion predominantly pigmented?",
          "Lezyon ağırlıklı olarak pigmentli mi?",
          "Ist die Läsion überwiegend pigmentiert?"
        ],
        why: [
          "Assessing whether pigment is present decides whether to focus first on melanin patterns or on vascular and white structures.",
          "Pigment varlığını belirlemek, değerlendirmede önce melanin yapılarına mı yoksa damar ve beyaz yapılara mı odaklanacağınızı belirler.",
          "Die Einschätzung der Pigmentierung entscheidet, ob zunächst Melaninmuster oder Gefäß- und Weißstrukturen im Vordergrund stehen."
        ],
        schemas: ["typical-pigment-network", "structureless-area"]
      },
      {
        id: "chaos_asymmetry",
        kind: "binary",
        title: ["Symmetry & chaos", "Simetri ve kaos", "Symmetrie & Chaos"],
        question: [
          "Is there asymmetry of colours or structures (chaos)?",
          "Renk veya yapı dağılımında asimetri (kaos) var mı?",
          "Besteht eine Asymmetrie von Farben oder Strukturen (Chaos)?"
        ],
        why: [
          "In Kittler's Chaos and Clues approach, asymmetry of pattern or colour prompts a careful search for specific structural clues.",
          "Kittler'in Kaos ve İpuçları yaklaşımında renk veya yapı asimetrisi, özgül yapısal ipuçlarını dikkatle aramayı gerektirir.",
          "Im Chaos-and-Clues-Ansatz nach Kittler veranlasst eine Farb- oder Strukturasymmetrie die gezielte Suche nach spezifischen Hinweisen."
        ],
        schemas: ["atypical-pigment-network", "irregular-dots-globules"]
      },
      {
        id: "global_pattern",
        kind: "choice",
        title: ["Global pattern", "Genel patern", "Globales Muster"],
        question: [
          "Which global pattern dominates this lesion?",
          "Bu lezyonda hangi genel patern baskın görünüyor?",
          "Welches globale Muster dominiert diese Läsion?"
        ],
        why: [
          "Naming the dominant architecture before inspecting fine clues prevents premature conclusions.",
          "İnce ipuçlarına geçmeden önce genel mimariyi adlandırmak erken yargıya varmanızı önler.",
          "Die Benennung der Gesamtarchitektur vor Detailmerkmalen schützt vor vorschnellen Schlüssen."
        ],
        options: [
          { value: "reticular", label: ["Reticular / pigment network", "Retiküler / pigment ağı", "Retikulär / Pigmentnetz"], patternId: "atypical-pigment-network" },
          { value: "globular", label: ["Dots & globules", "Nokta ve globüller", "Punkte & Schollen"], patternId: "irregular-dots-globules" },
          { value: "structureless", label: ["Structureless / homogeneous", "Yapısız / homojen", "Strukturlos / homogen"], patternId: "structureless-area" },
          { value: "mixed", label: ["Mixed / multicomponent", "Karma / çok bileşenli", "Gemischt / mehrkomponentig"], patternId: "radial-lines-streaks" },
          { value: "unsure", label: ["I am not sure", "Emin değilim", "Unsicher"], patternId: null }
        ]
      },
      {
        id: "atypical_network_check",
        kind: "binary",
        title: ["Pigment network quality", "Pigment ağı niteliği", "Qualität des Pigmentnetzes"],
        question: [
          "Do you see thickened, dark or irregular network lines (atypical pigment network)?",
          "Kalınlaşmış, koyulaşmış veya düzensiz ağ çizgileri (atipik pigment ağı) görüyor musunuz?",
          "Erkennen Sie verdickte, dunkle oder unregelmäßige Netzlinien (atypisches Pigmentnetz)?"
        ],
        why: [
          "Compare line thickness and hole size across the centre and periphery. Irregular mesh lines are an important clue, though never proof on their own.",
          "Merkez ve periferdeki çizgi kalınlığı ile gözenek boyutunu karşılaştırın. Düzensiz ağ önemli bir ipucudur ancak tek başına tanı koymaz.",
          "Vergleichen Sie Liniendicke und Maschenweite zwischen Zentrum und Rand. Ein unregelmäßiges Netz ist ein wichtiger Hinweis, aber allein kein Beweis."
        ],
        schemas: ["atypical-pigment-network", "typical-pigment-network"],
        mapsTo: { patternId: "atypical-pigment-network" }
      },
      {
        id: "vessels_check",
        kind: "binary",
        title: ["Vascular clues", "Damar yapıları", "Gefäßmerkmale"],
        question: [
          "Can you identify multiple vessel shapes (polymorphous vessels)?",
          "Birden fazla farklı damar biçimi (polimorfik damarlar) seçebiliyor musunuz?",
          "Erkennen Sie mehrere unterschiedliche Gefäßformen (polymorphe Gefäße)?"
        ],
        why: [
          "Distinguishing two or more vessel morphologies in the same lesion is a key observation in both pigmented and lightly pigmented lesions.",
          "Aynı lezyonda iki veya daha fazla farklı damar biçimi görmek hem pigmentli hem az pigmentli lezyonlarda önemli bir gözlemdir.",
          "Zwei oder mehr verschiedene Gefäßformen in derselben Läsion sind sowohl bei pigmentierten als auch bei wenig pigmentierten Läsionen bedeutsam."
        ],
        schemas: ["polymorphous-vessels", "dotted-vessels"],
        mapsTo: { patternId: "polymorphous-vessels" }
      }
    ],

    // Pathway B: Non-pigmented & pink lesions (4 steps)
    non_pigmented: [
      {
        id: "pigmented_check",
        kind: "binary",
        title: ["Pigmentation", "Pigmentasyon", "Pigmentierung"],
        question: [
          "Is the lesion predominantly pigmented?",
          "Lezyon ağırlıklı olarak pigmentli mi?",
          "Ist die Läsion überwiegend pigmentiert?"
        ],
        why: [
          "When pigment is minimal or absent, systematic evaluation shifts immediately to vascular morphology, white structures and subtle residual pigment.",
          "Pigment az veya yoksa sistematik değerlendirme hemen damar morfolojisine, beyaz yapılara ve silik pigment kalıntılarına yönelir.",
          "Bei fehlender oder geringer Pigmentierung richtet sich die systematische Beurteilung direkt auf Gefäßmorphologie, Weißstrukturen und diskrete Pigmentreste."
        ],
        schemas: ["polymorphous-vessels", "shiny-white-lines"]
      },
      {
        id: "vessel_morphology",
        kind: "choice",
        title: ["Vascular morphology", "Damar morfolojisi", "Gefäßmorphologie"],
        question: [
          "Which vascular pattern is most prominent?",
          "Hangi damar paterni en belirgin görünüyor?",
          "Welches Gefäßmuster ist am deutlichsten erkennbar?"
        ],
        why: [
          "In pink lesions, comparing vessel shape and arrangement (monomorphous vs polymorphous) is the primary dermoscopic step.",
          "Pembe lezyonlarda damar şekli ve dizilimini (monomorfik ve polimorfik) karşılaştırmak temel dermatoskopik adımdır.",
          "Bei rötlichen Läsionen ist der Vergleich von Gefäßform und -anordnung (monomorph vs. polymorph) der entscheidende Schritt."
        ],
        options: [
          { value: "polymorphous", label: ["Polymorphous vessels (≥2 shapes)", "Polimorfik damarlar (≥2 biçim)", "Polymorphe Gefäße (≥2 Formen)"], patternId: "polymorphous-vessels" },
          { value: "arborizing", label: ["Arborizing branching vessels", "Ağaçsı dallanan damarlar", "Arborisierende Gefäße"], patternId: "arborizing-vessels" },
          { value: "dotted", label: ["Dotted vessels", "Noktasal damarlar", "Punktgefäße"], patternId: "dotted-vessels" },
          { value: "none", label: ["No clear vessels seen", "Belirgin damar görülmüyor", "Keine deutlichen Gefäße"], patternId: null },
          { value: "unsure", label: ["I am not sure", "Emin değilim", "Unsicher"], patternId: null }
        ],
        mapsTo: { map: { polymorphous: "polymorphous-vessels", arborizing: "arborizing-vessels" } }
      },
      {
        id: "white_structures",
        kind: "binary",
        title: ["White structures", "Beyaz yapılar", "Weiße Strukturen"],
        question: [
          "Do you see shiny white lines or white structureless areas?",
          "Parlak beyaz çizgiler veya beyaz yapısız alanlar görüyor musunuz?",
          "Sehen Sie glänzend weiße Linien oder weiße strukturlose Areale?"
        ],
        why: [
          "White lines and structureless zones reflect dermal collagen or architectural changes and add important context in non-pigmented lesions.",
          "Beyaz çizgiler ve yapısız alanlar dermal kollajen veya mimari değişiklikleri yansıtır ve pigmentsiz lezyonlarda önemli bağlam sağlar.",
          "Weiße Linien und strukturlose Zonen spiegeln dermale Veränderungen wider und liefern wichtigen Kontext bei nicht-pigmentierten Läsionen."
        ],
        schemas: ["shiny-white-lines", "structureless-area"]
      },
      {
        id: "residual_pigment",
        kind: "binary",
        title: ["Subtle pigment or blood", "Silik pigment veya kanama", "Diskretes Pigment oder Blutung"],
        question: [
          "Are there focal residual pigment clues or red-black hemorrhagic areas?",
          "Odaksal pigment kalıntıları veya kırmızı-siyah kanama alanları var mı?",
          "Zeigen sich fokale Pigmentreste oder rot-schwarze Blutungsareale?"
        ],
        why: [
          "Even small focal pigment remnants or hemorrhagic zones help narrow the differential alongside vascular findings.",
          "Küçük odaksal pigment kalıntıları veya kanama alanları, damar bulgularıyla birlikte ayırıcı tanıyı daraltmaya yardımcı olur.",
          "Schon kleine fokale Pigmentreste oder Blutungszonen helfen gemeinsam mit dem Gefäßmuster bei der Einordnung."
        ],
        schemas: ["hemorrhagic-structureless-area", "blue-white-veil"]
      }
    ],

    // Pathway C: Facial lesions (4 steps — Schiffner / facial dermoscopy)
    facial: [
      {
        id: "facial_pseudonetwork",
        kind: "binary",
        title: ["Follicular openings & pseudo-network", "Folikül açıklıkları ve psödoağ", "Follikelöffnungen & Pseudonetz"],
        question: [
          "Do pale follicular openings interrupt a pigmented background (facial pseudo-network)?",
          "Açık renkli folikül açıklıkları pigmentli zemini kesintiye uğratıyor mu (yüzde psödoağ)?",
          "Unterbrechen helle Follikelöffnungen eine pigmentierte Fläche (Pseudonetz im Gesicht)?"
        ],
        why: [
          "Because facial skin has flat rete ridges and numerous hair follicles, pigment around follicular openings forms a pseudo-network rather than a true reticular network.",
          "Yüz derisinde rete çıkıntıları düz ve kıl folikülleri yoğun olduğundan, açıklıklar çevresindeki pigment gerçek ağ yerine psödoağ oluşturur.",
          "Da die Gesichtshaut flache Reteleisten und viele Haarfollikel besitzt, entsteht um die Follikelöffnungen ein Pseudonetz statt eines echten Retikulumnetzes."
        ],
        schemas: ["facial-pseudonetwork"],
        mapsTo: { patternId: "facial-pseudonetwork" }
      },
      {
        id: "perifollicular_gray",
        kind: "binary",
        title: ["Perifollicular gray clues", "Folikül çevresi gri ipuçları", "Perifollikuläre graue Merkmale"],
        question: [
          "Do you see gray dots or asymmetric pigment clustering around follicular openings?",
          "Folikül açıklıkları çevresinde gri noktalar veya tek taraflı koyulaşma görüyor musunuz?",
          "Erkennen Sie graue Punkte oder eine einseitige Pigmentbetonung um Follikelöffnungen?"
        ],
        why: [
          "On facial skin, gray colour around follicular openings is a key warning clue that warrants close attention, whereas a uniform brown pseudo-network alone is nonspecific.",
          "Yüzde folikül açıklıkları çevresindeki gri renk önemli bir uyarı ipucudur; tek başına düzenli kahverengi psödoağ özgül değildir.",
          "Im Gesicht ist graues Pigment um Follikelöffnungen ein wichtiges Warnsignal, während ein gleichmäßiges braunes Pseudonetz allein unspezifisch ist."
        ],
        schemas: ["perifollicular-gray-dots", "annular-granular-pattern"],
        mapsTo: { patternId: "perifollicular-gray-dots" }
      },
      {
        id: "facial_rhomboidal",
        kind: "binary",
        title: ["Rhomboidal or obliterated follicles", "Romboidal yapılar veya kapanan foliküller", "Rhomboide Strukturen / Follikelobliteration"],
        question: [
          "Are pigmented polygonal (rhomboidal) lines or obscured follicular openings present?",
          "Pigmentli çokgen (romboidal) çizgiler veya kapanmış folikül açıklıkları var mı?",
          "Zeigen sich pigmentierte polygonale (rhomboide) Linien oder verlegte Follikelöffnungen?"
        ],
        why: [
          "Tracking how follicular openings remain open, become asymmetrically rimmed, or coalesce into rhomboidal lines follows the progression model of facial pigmented lesions.",
          "Folikül açıklıklarının açık kalması, asimetrik çerçevelenmesi veya romboidal çizgilere birleşmesi yüzdeki pigmentli lezyonların değerlendirilmesinde temel ölçüttür.",
          "Ob Follikelöffnungen frei bleiben, asymmetrisch umrandet werden oder zu rhomboiden Linien verschmelzen, ist zentral für die Beurteilung fazialer Läsionen."
        ],
        schemas: ["rhomboidal-structures", "annular-granular-pattern"]
      },
      {
        id: "facial_symmetry",
        kind: "binary",
        title: ["Overall facial distribution", "Genel renk ve sınır dağılımı", "Gesamtverteilung im Gesicht"],
        question: [
          "Is the pigmentation uneven in shade or asymmetric across the lesion?",
          "Pigmentasyon lezyon genelinde ton farkı veya asimetri gösteriyor mu?",
          "Ist die Pigmentierung innerhalb der Läsion ungleichmäßig oder asymmetrisch verteilt?"
        ],
        why: [
          "Combining follicular clues with overall colour distribution helps avoid over-relying on any single feature.",
          "Foliküler ipuçlarını genel renk dağılımıyla birlikte değerlendirmek tek bir bulguya aşırı güvenmeyi önler.",
          "Die Kombination aus Follikelmerkmalen und gesamter Farbverteilung verhindert, sich auf ein Einzelmerkmal zu verlassen."
        ],
        schemas: ["facial-pseudonetwork", "perifollicular-gray-dots"]
      }
    ],

    // Pathway D: Acral lesions (4 steps — Saida / acral volar dermoscopy)
    acral: [
      {
        id: "acral_colour_blood",
        kind: "binary",
        title: ["Red-maroon structureless blood", "Kırmızı-bordo yapısız kanama alanı", "Rot-schwarze strukturlose Blutung"],
        question: [
          "Is there a red, maroon or red-black structureless area suggesting hemorrhage?",
          "Kanamayı düşündüren kırmızı, bordo veya kırmızı-siyah yapısız bir alan var mı?",
          "Zeigt sich ein rotes, weinrotes oder rot-schwarzes strukturloses Areal als Hinweis auf eine Blutung?"
        ],
        why: [
          "On palms and soles, subcorneal blood can closely mimic melanin pigmentation. Always name the colour honestly before assuming a melanocytic pattern.",
          "Avuç içi ve ayak tabanında subkorneal kanama melanin pigmentasyonunu taklit edebilir. Melanositik patern varsaymadan önce rengi dikkatle değerlendirin.",
          "An Handflächen und Fußsohlen kann subkorneales Blut Melanin nachahmen. Beurteilen Sie die Farbe stets sorgfältig, bevor Sie ein melanozytäres Muster annehmen."
        ],
        schemas: ["hemorrhagic-structureless-area"],
        mapsTo: { patternId: "hemorrhagic-structureless-area" }
      },
      {
        id: "acral_parallel",
        kind: "choice",
        title: ["Ridges vs furrows", "Sırtlar ve oluklar", "Leisten vs. Furchen"],
        question: [
          "If parallel pigmented bands are visible, where does the pigment sit?",
          "Paralel pigmentli bantlar görülüyorsa pigment nerede yerleşmiş?",
          "Falls parallele Pigmentbänder sichtbar sind: Wo liegt das Pigment?"
        ],
        why: [
          "Locate the tiny white sweat pores: they sit on the broad ridges. Pigment on ridges (parallel ridge pattern) carries very different weight from pigment in narrow furrows.",
          "Küçük beyaz ter bezi gözeneklerini bulun: bunlar geniş sırtlar üzerindedir. Sırtta pigment (paralel sırt) ile ince olukta pigment (paralel oluk) farklı klinik ağırlık taşır.",
          "Suchen Sie die feinen weißen Schweißporen: Sie liegen auf den breiten Leisten. Pigment auf den Leisten hat eine ganz andere Bedeutung als Pigment in den schmalen Furchen."
        ],
        options: [
          { value: "ridge", label: ["On broad ridges (parallel ridge)", "Geniş sırtlarda (paralel sırt)", "Auf breiten Leisten (Parallel-Leisten)"], patternId: "parallel-ridge-pattern" },
          { value: "furrow", label: ["In narrow furrows (parallel furrow)", "İnce oluklarda (paralel oluk)", "In schmalen Furchen (Parallel-Furchen)"], patternId: "parallel-furrow-pattern" },
          { value: "fibrillar", label: ["Short oblique strokes (fibrillar)", "Kısa eğik çizgiler (fibriler)", "Kurze schräge Striche (fibrillär)"], patternId: "fibrillar-pattern" },
          { value: "none", label: ["No orderly parallel lines", "Düzenli paralel çizgi yok", "Keine geordneten parallelen Linien"], patternId: "hemorrhagic-structureless-area" },
          { value: "unsure", label: ["I am not sure", "Emin değilim", "Unsicher"], patternId: null }
        ],
        mapsTo: { map: { ridge: "parallel-ridge-pattern", furrow: "parallel-furrow-pattern", fibrillar: "fibrillar-pattern" } }
      },
      {
        id: "acral_irregular",
        kind: "binary",
        title: ["Irregular acral pigmentation", "Düzensiz akral pigmentasyon", "Irreguläre akrale Pigmentierung"],
        question: [
          "Do you see uneven blotches, multiple brown shades or irregular diffuse pigmentation?",
          "Düzensiz lekeler, farklı kahverengi tonları veya düzensiz yaygın pigmentasyon var mı?",
          "Erkennen Sie ungleichmäßige Pigmentflecken, mehrere Brauntöne oder eine irreguläre diffuse Pigmentierung?"
        ],
        why: [
          "A benign-looking furrow pattern in one part of a lesion never rules out a concerning diagnosis if irregular diffuse pigmentation or eccentric blotches coexist.",
          "Lezyonun bir bölümünde düzenli oluk paterni görülmesi, eşlik eden düzensiz pigmentasyon veya eksantrik leke varsa ciddi bir tanıyı dışlamaz.",
          "Ein Parallel-Furchen-Muster in einem Teilbereich schließt eine ernste Diagnose nicht aus, wenn zugleich irreguläre Pigmentierung oder exzentrische Flecken vorliegen."
        ],
        schemas: ["irregular-acral-pigmentation", "parallel-furrow-pattern"],
        mapsTo: { patternId: "irregular-acral-pigmentation" }
      },
      {
        id: "acral_border",
        kind: "binary",
        title: ["Border & satellite clues", "Sınır ve çevre ipuçları", "Rand- und Umgebungsmerkmale"],
        question: [
          "Are there peripheral red-black globules, sharp abrupt edges or irregular borders?",
          "Çevrede kırmızı-siyah globüller, keskin sonlanma veya düzensiz sınırlar görüyor musunuz?",
          "Sind am Rand rot-schwarze Globuli, scharfe Abbrüche oder unregelmäßige Begrenzungen erkennbar?"
        ],
        why: [
          "Peripheral rounded red globules often accompany blood collections, while irregular spreading borders require careful synthesis with clinical history.",
          "Çevredeki yuvarlak kırmızı globüller sıklıkla kanama odaklarına eşlik eder; düzensiz yayılan sınırlar klinik öyküyle birlikte değerlendirilmelidir.",
          "Abgerundete rote Randglobuli begleiten häufig Blutungen, während unregelmäßig auslaufende Ränder stets im klinischen Kontext bewertet werden."
        ],
        schemas: ["hemorrhagic-structureless-area", "irregular-acral-pigmentation"]
      }
    ],

    // Pathway E: Nail lesions (4 steps — Ronger / nail-unit dermoscopy)
    nail: [
      {
        id: "nail_lines",
        kind: "binary",
        title: ["Longitudinal pigmented lines", "Boyuna pigmentli çizgiler", "Longitudinale pigmentierte Linien"],
        question: [
          "Do longitudinal pigmented lines run along the nail plate?",
          "Tırnak plağı boyunca uzanan boyuna pigmentli çizgiler görüyor musunuz?",
          "Ziehen longitudinale pigmentierte Linien entlang der Nagelplatte?"
        ],
        why: [
          "First distinguish a longitudinal band (melanonychia) arising from the nail matrix from a discrete non-linear pigment or blood blotch.",
          "Önce tırnak matriksinden kaynaklanan boyuna bantları (melanoniki), çizgisel olmayan yerel pigment veya kanama odaklarından ayırın.",
          "Unterscheiden Sie zuerst ein longitudinales Band (Melanonychie) aus der Nagelmatrix von einem umschriebenen, nicht-linearen Pigment- oder Blutfleck."
        ],
        schemas: ["longitudinal-nail-plate-lines"],
        mapsTo: { patternId: "longitudinal-nail-plate-lines" }
      },
      {
        id: "nail_regularity",
        kind: "choice",
        title: ["Line regularity & colour", "Çizgi düzeni ve renk", "Linienregelmäßigkeit & Farbe"],
        question: [
          "How do the colour, thickness and spacing of any visible lines appear?",
          "Görülen çizgilerin renk, kalınlık ve aralık düzeni nasıl?",
          "Wie wirken Farbe, Breite und Abstand der sichtbaren Linien?"
        ],
        why: [
          "Regular parallel lines with uniform colour and spacing differ from irregular lines varying in width, colour and parallelism — and must always be weighed with patient age.",
          "Eşit renk ve aralıktaki düzenli paralel çizgiler, kalınlık ve rengi değişen düzensiz çizgilerden ayrılır; her zaman hastanın yaşıyla birlikte değerlendirilir.",
          "Regelmäßige parallele Linien gleicher Farbe und Breite unterscheiden sich von unregelmäßigen Linien mit wechselnder Breite oder Farbe — stets unter Berücksichtigung des Alters."
        ],
        options: [
          { value: "regular", label: ["Regular, parallel, uniform shade", "Düzenli, paralel, tek ton", "Regelmäßig, parallel, einheitlicher Farbton"], patternId: "longitudinal-nail-plate-lines" },
          { value: "irregular", label: ["Irregular width, spacing or colours", "Düzensiz kalınlık, aralık veya renkler", "Unregelmäßige Breite, Abstände oder Farben"], patternId: "longitudinal-nail-plate-lines" },
          { value: "no_lines", label: ["No longitudinal lines visible", "Boyuna çizgi görülmüyor", "Keine longitudinalen Linien sichtbar"], patternId: "hemorrhagic-structureless-area" },
          { value: "unsure", label: ["I am not sure", "Emin değilim", "Unsicher"], patternId: null }
        ]
      },
      {
        id: "nail_blood",
        kind: "binary",
        title: ["Subungual blood clues", "Tırnak altı kanama ipuçları", "Subunguale Blutungsmerkmale"],
        question: [
          "Do you see a homogeneous red, maroon or red-black structureless area (or red border globules)?",
          "Homojen kırmızı, bordo veya kırmızı-siyah yapısız bir alan (veya kırmızı kenar globülleri) görüyor musunuz?",
          "Erkennen Sie ein homogenes rotes, weinrotes oder rot-schwarzes strukturloses Areal (oder rote Randglobuli)?"
        ],
        why: [
          "Subungual hemorrhage shows red-to-black structureless colour and rounded border globules, yet blood can also coexist with a neoplasm — follow-up remains essential.",
          "Tırnak altı kanama kırmızı-siyah yapısız renk ve yuvarlak kenar globülleri gösterir; ancak kanama tümörle birlikte de bulunabileceğinden izlem şarttır.",
          "Subunguale Blutungen zeigen rot-schwarze strukturlose Areale und runde Randglobuli, können aber auch neben Tumoren auftreten — eine Verlaufskontrolle bleibt wichtig."
        ],
        schemas: ["hemorrhagic-structureless-area"],
        mapsTo: { patternId: "hemorrhagic-structureless-area" }
      },
      {
        id: "nail_plate",
        kind: "binary",
        title: ["Nail plate integrity", "Tırnak plağı bütünlüğü", "Integrität der Nagelplatte"],
        question: [
          "Is there splitting, thinning or destruction of the nail plate?",
          "Tırnak plağında yarılma, incelme veya bütünlük bozulması (destrüksiyon) var mı?",
          "Liegen Spaltung, Ausdünnung oder Zerstörung (Dystrophie) der Nagelplatte vor?"
        ],
        why: [
          "Nail plate dystrophy or destruction alongside an irregular pigmented band increases clinical concern and needs careful integration with clinical context.",
          "Düzensiz pigmentli banda eşlik eden tırnak plağı destrüksiyonu klinik şüpheyi artırır ve klinik bağlamla birlikte değerlendirilmelidir.",
          "Eine Nagelplattendystrophie oder -zerstörung zusammen mit einem unregelmäßigen Pigmentband erhöht die klinische Relevanz im Gesamtkontext."
        ],
        schemas: ["nail-plate-destruction"],
        mapsTo: { patternId: "nail-plate-destruction" }
      }
    ]
  });

  function getSteps(siteGroup, pigmentationAnswer, lang = "en") {
    const pathway = detectPathway(siteGroup, pigmentationAnswer);
    return {
      pathway,
      pathwayLabel: pick(PATHWAY_LABELS[pathway], lang),
      steps: STEP_LIBRARY[pathway].map(s => stepDef(s, lang))
    };
  }

  // Pathway-specific candidate pools for Stage 2 structured recognition (never diagnosis-derived).
  const STAGE2_POOLS = Object.freeze({
    pigmented: ["atypical-pigment-network", "polymorphous-vessels", "irregular-dots-globules", "radial-lines-streaks", "hemorrhagic-structureless-area"],
    non_pigmented: ["polymorphous-vessels", "arborizing-vessels", "dotted-vessels", "shiny-white-lines", "hemorrhagic-structureless-area"],
    facial: ["facial-pseudonetwork", "perifollicular-gray-dots", "annular-granular-pattern", "rhomboidal-structures"],
    acral: ["parallel-ridge-pattern", "parallel-furrow-pattern", "fibrillar-pattern", "irregular-acral-pigmentation", "hemorrhagic-structureless-area"],
    nail: ["longitudinal-nail-plate-lines", "hemorrhagic-structureless-area", "nail-plate-destruction"]
  });

  function stage2Candidates(siteGroup, pigmentationAnswer) {
    const pathway = detectPathway(siteGroup, pigmentationAnswer);
    const pool = new Set(STAGE2_POOLS[pathway] || STAGE2_POOLS.pigmented);
    // Deterministic alphabetical sort so option order never leaks which structures are documented.
    return [...pool].sort();
  }

  // Map a Stage 1 answer onto state.signs (0=seen, 1=not_seen, 2=unsure).
  function syncStepToSigns(step, answerValue, signs) {
    if (!step?.mapsTo || !signs) return;
    if (step.mapsTo.patternId) {
      const id = step.mapsTo.patternId;
      if (answerValue === "yes") signs[id] = 0;
      else if (answerValue === "no") signs[id] = 1;
      else if (answerValue === "unsure") signs[id] = 2;
    } else if (step.mapsTo.map) {
      for (const [optVal, patId] of Object.entries(step.mapsTo.map)) {
        if (answerValue === optVal) signs[patId] = 0;
        else if (answerValue === "unsure") {
          signs[patId] = 2;
        } else if (answerValue === "none") {
          signs[patId] = 1;
        } else delete signs[patId];
      }
    }
  }

  // Classify documented structures vs learner observations without ever treating undocumented as absent.
  function evaluateStructures(documentedIds, userSigns = {}) {
    const docSet = [...new Set(documentedIds)];
    const recognised = [];
    const missed = [];
    const uncertain = [];
    const unanswered = [];
    for (const id of docSet) {
      const v = userSigns[id];
      if (v === 0) recognised.push(id);
      else if (v === 1) missed.push(id);
      else if (v === 2) uncertain.push(id);
      else unanswered.push(id);
    }
    const unassessed = Object.entries(userSigns)
      .filter(([id, v]) => v === 0 && !docSet.includes(id))
      .map(([id]) => id);
    return { recognised, missed, uncertain, unanswered, unassessed };
  }

  const api = Object.freeze({
    questionStage, ageLabel,
    detectPathway,
    getSteps,
    stage2Candidates,
    syncStepToSigns,
    evaluateStructures,
    BINARY_OPTIONS,
    PATHWAY_LABELS,
    REFERENCES
  });

  root.DOCUTIS_GUIDED_WORKFLOW = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
