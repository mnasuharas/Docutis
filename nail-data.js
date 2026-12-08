/* Docutis Nail Changes — Finding-to-Diagnosis Reference Data (TR / DE / EN).
   Educational reference only; no definitive diagnostic claims. Lazy-loaded when the user opens Nail Changes. */
window.DOCUTIS_NAIL_DATA = {
  disclaimer: {
    tr: "Eğitim amaçlı klinik başvuru rehberidir; kesin tanı veya tedavi protokolü yerine geçmez. Şüpheli tek tırnak değişikliklerinde ve pigmentli bantlarda histopatolojik değerlendirme (tırnak matriksi veya yatağı biyopsisi) endikasyonu klinik ve onikodermoskopik muayene ile birlikte değerlendirilmelidir.",
    de: "Klinischer Bildungs- und Nachschlageleitfaden; ersetzt weder eine sichere Diagnose noch individuelle Therapieentscheidungen. Bei unklaren Einzelnagelveränderungen oder pigmentierten Längsstreifen ist die Indikation zur Nagelmatrix- oder Nagelbettbiopsie stets klinisch und onychodermatoskopisch zu prüfen.",
    en: "Educational clinical reference guide; not a definitive diagnosis or treatment protocol. For unexplained single-digit nail changes or pigmented bands, evaluate the indication for nail matrix or nail bed biopsy together with clinical and onychodermoscopic examination."
  },
  sources: [
    {
      id: 1,
      citation: "Baran R, de Berker DAR, Holzberg M, Piraccini BM, Richert B, Thomas L, eds. Baran & Dawber's Diseases of the Nails and their Management. 5th ed. Wiley-Blackwell; 2019.",
      url: "https://onlinelibrary.wiley.com/doi/book/10.1002/9781119323396"
    },
    {
      id: 2,
      citation: "Tosti A, Iorizzo M, Piraccini BM, Starace M. The nail in systemic diseases. Dermatol Clin. 2006;24(3):341–347.",
      url: "https://pubmed.ncbi.nlm.nih.gov/16798431/"
    },
    {
      id: 3,
      citation: "Piraccini BM, Alessandrini A, Starace M. Onychoscopy: dermoscopy of the nails. Dermatol Clin. 2018;36(4):431–438.",
      url: "https://pubmed.ncbi.nlm.nih.gov/30201152/"
    },
    {
      id: 4,
      citation: "Levit EK, Kagen MH, Scher RK, Grossman M, Altman E. The ABC rule for clinical detection of subungual melanoma. J Am Acad Dermatol. 2000;42(2 Pt 1):269–274.",
      url: "https://pubmed.ncbi.nlm.nih.gov/10642684/"
    },
    {
      id: 5,
      citation: "Braun RP, Baran R, Le Gal FA, et al. Diagnosis and management of nail pigmentations. J Am Acad Dermatol. 2007;56(5):835–847.",
      url: "https://pubmed.ncbi.nlm.nih.gov/17320240/"
    },
    {
      id: 6,
      citation: "Rigopoulos D, Baran R, Chiheb S, et al. Recommendations for the definition, evaluation, and treatment of nail psoriasis in adult patients with no or mild skin psoriasis: A dermatologist and nail expert group consensus. J Am Acad Dermatol. 2019;81(1):228–240.",
      url: "https://pubmed.ncbi.nlm.nih.gov/30731172/"
    },
    {
      id: 7,
      citation: "Nenoff P, Reinel D, Mayser P, et al. S1-Leitlinie Onychomykose (AWMF-Registernummer 013-003). J Dtsch Dermatol Ges. 2023;21(6):678–694.",
      url: "https://register.awmf.org/de/leitlinien/detail/013-003"
    },
    {
      id: 8,
      citation: "Iorizzo M, Tosti A, Starace M, et al. Isolated nail lichen planus: An expert consensus on treatment of the classical form. J Am Acad Dermatol. 2020;83(6):1717–1723.",
      url: "https://pubmed.ncbi.nlm.nih.gov/32119973/"
    },
    {
      id: 9,
      citation: "Jacobsen AA, Tosti A. Trachyonychia and twenty-nail dystrophy: a comprehensive review and discussion of diagnostic accuracy. Skin Appendage Disord. 2016;2(1-2):7–13.",
      url: "https://pubmed.ncbi.nlm.nih.gov/27843915/"
    },
    {
      id: 10,
      citation: "Haneke E. Nail biopsies — indications, techniques, and pitfalls. J Dtsch Dermatol Ges. 2014;12(5):365–376.",
      url: "https://pubmed.ncbi.nlm.nih.gov/24797743/"
    }
  ],
  redFlags: {
    title: {
      tr: "Kırmızı Bayraklar — Şüphe ve Biyopsi / Sevk Endikasyonları",
      de: "Warnzeichen — Verdachts- und Biopsie-/Überweisungsindikationen",
      en: "Red Flags — Suspicion & Biopsy / Referral Indications"
    },
    intro: {
      tr: "Tek başına hiçbir klinik bulgu kesin tanı koydurmaz; aşağıdaki özellikler malignite şüphesini artırır ve tırnak matriksi/yatağı biyopsisi veya deneyimli dermatoloji merkezine sevk gerektirir.",
      de: "Kein einzelnes klinisches Zeichen sichert allein die Diagnose; folgende Merkmale erhöhen den Malignitätsverdacht und sprechen für eine Nagelmatrix-/Nagelbettbiopsie oder Überweisung an ein spezialisiertes Zentrum.",
      en: "No single clinical sign establishes a definitive diagnosis; the features below raise suspicion for malignancy and warrant nail matrix/bed biopsy or referral to a specialist clinic."
    },
    items: [
      {
        label: {
          tr: "Melanonişide ABCDEF Kuralı",
          de: "ABCDEF-Regel bei Melanonychie",
          en: "ABCDEF Rule in Melanonychia"
        },
        text: {
          tr: "A: Yaş 50–70 ve yüksek riskli cilt fototipleri; B: 3 mm'den geniş, bulanık sınırlı kahverengi-siyah bant; C: Renk, genişlik veya hızda değişim ya da tedaviye yanıtsızlık; D: Tek parmak (özellikle başparmak, ayak başparmağı, işaret parmağı); E: Proksimal/lateral kıvrıma pigment yayılımı (Hutchinson bulgusu); F: Aile veya kişisel melanom öyküsü.",
          de: "A: Alter 50–70 Jahre und Risikogruppen; B: Braun-schwarzes Band > 3 mm mit unscharfer Begrenzung; C: Veränderung von Breite/Farbe oder fehlende Besserung; D: Einzelner Finger/Zeh (besonders Daumen, Großzehe, Zeigefinger); E: Pigmentausdehnung auf Nagelfalz (Hutchinson-Zeichen); F: Familien- oder Eigenanamnese für Melanom.",
          en: "A: Age 50–70 and higher-risk groups; B: Brown-black band > 3 mm with blurred borders; C: Change in band width/colour or failure to improve; D: Single digit (especially thumb, hallux, index finger); E: Extension of pigment onto proximal/lateral fold (Hutchinson sign); F: Family or personal history of melanoma."
        },
        sourceIds: [4, 5]
      },
      {
        label: {
          tr: "Hutchinson vs. Psödo-Hutchinson Bulgusu",
          de: "Hutchinson- vs. Pseudo-Hutchinson-Zeichen",
          en: "Hutchinson vs. Pseudo-Hutchinson Sign"
        },
        text: {
          tr: "Gerçek Hutchinson bulgusu proksimal veya lateral tırnak kıvrımı derisinde gerçek pigment artışıdır ve subungual melanom şüphesini güçlendirir. Psödo-Hutchinson bulgusu ise şeffaf kütikül altından yansıyan matriks/hematom pigmentidir; ayrım onikodermoskopi ile desteklenmeli, şüphede biyopsi planlanmalıdır.",
          de: "Das echte Hutchinson-Zeichen zeigt eine echte Pigmentierung des proximalen oder lateralen Nagelfalzes und verstärkt den Verdacht auf ein subunguales Melanom. Das Pseudo-Hutchinson-Zeichen beruht auf durchscheinendem Pigment unter transparenter Kutikula; die Einordnung erfolgt onychodermatoskopisch, im Zweifel mittels Biopsie.",
          en: "True Hutchinson sign is genuine pigmentation of the proximal or lateral nail fold and strengthens suspicion for subungual melanoma. Pseudo-Hutchinson sign is pigment visible through a translucent cuticle; assess with onychodermoscopy and plan biopsy whenever uncertainty persists."
        },
        sourceIds: [3, 5]
      },
      {
        label: {
          tr: "Tek Tırnakta Kalıcı Değişiklik (Monodaktilik Tutulum)",
          de: "Persistierende Einzelnagelveränderung",
          en: "Persistent Single-Digit Nail Change"
        },
        text: {
          tr: "Antifungal veya konservatif yaklaşıma yanıt vermeyen tek tırnakta uzunlamasına eritronişi, lokalize onikoliz, subungual hiperkeratoz veya distal çatallanma; tırnak ünitesi skuamöz hücreli karsinomu (Bowen/SCC) veya amelanotik melanom açısından biyopsi endikasyonu oluşturur.",
          de: "Therapierefraktäre Veränderungen an nur einem Nagel (longitudinale Erythonychie, lokalisierte Onycholyse, subunguale Hyperkeratose, distale Spaltung) begründen eine Biopsieindikation zum Ausschluss eines Plattenepithelkarzinoms (Morbus Bowen/SCC) oder amelanotischen Melanoms.",
          en: "Treatment-refractory change limited to a single nail (longitudinal erythronychia, focal onycholysis, subungual hyperkeratosis, distal splitting) warrants biopsy to evaluate for nail unit squamous cell carcinoma (Bowen/SCC) or amelanotic melanoma."
        },
        sourceIds: [1, 10]
      },
      {
        label: {
          tr: "Kanama, Ülserasyon, Plak Yıkımı ve Matriks Biyopsisi",
          de: "Blutung, Ulzeration, Plattenzerstörung und Matrixbiopsie",
          en: "Bleeding, Ulceration, Plate Destruction & Matrix Biopsy"
        },
        text: {
          tr: "Spontan kanama, ülserasyon, hızla büyüyen subungual nodül veya tırnak plağının lokalize yıkımı yüksek öncelikli biyopsi/sevk endikasyonudur. Pigmentli bantlarda biyopsi mutlaka pigmentin köken aldığı tırnak matriksinden alınmalıdır; yalnızca plak örneklemesi yetersizdir.",
          de: "Spontanblutung, Ulzeration, rasch wachsender subungualer Knoten oder lokale Plattenzerstörung erfordern eine zeitnahe Biopsie bzw. Überweisung. Bei pigmentierten Längsstreifen muss die Biopsie aus der Nagelmatrix erfolgen; eine alleinige Nagelplattenprobe reicht nicht aus.",
          en: "Spontaneous bleeding, ulceration, rapidly growing subungual nodule, or focal nail plate destruction requires prompt biopsy or referral. For pigmented bands, biopsy must sample the nail matrix origin rather than the nail plate alone."
        },
        sourceIds: [5, 10]
      }
    ]
  },
  records: [
    // ======================== COLOUR FINDINGS (6) ========================
    {
      id: "longitudinal-melanonychia",
      group: "color",
      title: {
        tr: "Longitudinal Melanonişi",
        de: "Longitudinale Melanonychie",
        en: "Longitudinal Melanonychia"
      },
      subtitle: {
        tr: "Tırnak plağı boyunca uzanan kahverengi-siyah pigment bandı",
        de: "Braun-schwarzer Längsstreifen entlang der Nagelplatte",
        en: "Brown-to-black longitudinal pigmented band along the nail plate"
      },
      definition: {
        tr: "Tırnak matriksindeki melanosit aktivasyonu veya melanositik proliferasyon sonucu tırnak plağı boyunca proksimalden distale uzanan kahverengi, gri veya siyah renkli bant görünümüdür.",
        de: "Längsverlaufende braune, graue oder schwarze Pigmentierung der Nagelplatte infolge einer Melanozytenaktivierung oder -proliferation in der Nagelmatrix.",
        en: "A longitudinal brown, grey, or black pigmented band extending from the proximal nail fold to the free edge due to nail matrix melanocyte activation or proliferation."
      },
      typicalAppearance: {
        tr: "Tek veya çoklu tırnakta 1 mm'den birkaç milimetreye kadar değişen genişlikte, düzenli ya da düzensiz kenarlı pigment şeridi. Erişkinde tek tırnakta yeni ortaya çıkan ve genişleyen bantlar özellikle dikkat gerektirir.",
        de: "Einzelner oder multipler Pigmentstreifen von 1 mm bis mehreren Millimetern Breite mit regelmäßiger oder unregelmäßiger Begrenzung. Neu aufgetretene, sich verbreiternde Einzelbänder im Erwachsenenalter erfordern besondere Aufmerksamkeit.",
        en: "Single or multiple pigmented bands ranging from 1 mm to several millimetres wide with regular or irregular borders. A newly appearing or widening single-digit band in an adult requires heightened evaluation."
      },
      onychodermoscopy: {
        tr: "Benign aktivasyon: gri zemin üzerinde ince, düzenli, paralel gri çizgiler. Benign nevüs: kahverengi zemin üzerinde düzenli renk, kalınlık ve aralıkta paralel çizgiler. Melanom şüphesi: kahverengi-siyah zemin üzerinde düzensiz renk, kalınlık ve aralıkta çizgiler, paralellik kaybı, üçgen (proksimalde geniş) bant veya mikro-Hutchinson bulgusu.",
        de: "Benigne Aktivierung: grauer Hintergrund mit dünnen, regelmäßigen grauen Linien. Benigner Nävus: brauner Hintergrund mit parallelen Linien gleicher Farbe, Dicke und Abstände. Melanomverdacht: unregelmäßige Linien in Farbe, Breite und Abstand, Verlust der Parallelität, dreieckige Form oder Mikro-Hutchinson-Zeichen.",
        en: "Benign activation: grey background with thin, regular parallel grey lines. Benign nevus: brown background with parallel lines of uniform colour, thickness, and spacing. Melanoma suspicion: irregular lines in colour, width, and spacing, loss of parallelism, triangular (proximally wider) band, or micro-Hutchinson sign."
      },
      differentials: {
        tr: ["Fizyolojik (etnik) melanosit aktivasyonu", "İlaç veya travmaya bağlı melanonişi", "Tırnak matriksi lentigosu veya nevüsü", "Subungual melanom (şüphe durumunda biyopsi)", "Subungual hematom veya fungal melanonişi"],
        de: ["Physiologische (ethnische) Melanozytenaktivierung", "Medikamenten- oder traumabedingte Melanonychie", "Nagelmatrix-Lentigo oder -Nävus", "Subunguales Melanom (Biopsie bei Verdacht)", "Subunguales Hämatom oder fungale Melanonychie"],
        en: ["Physiological (ethnic) melanocyte activation", "Drug-induced or frictional melanonychia", "Nail matrix lentigo or nevus", "Subungual melanoma (biopsy if suspected)", "Subungual haematoma or fungal melanonychia"]
      },
      compareTable: {
        headers: {
          tr: ["Olasılık", "Tutulum", "Onikodermoskopi İpucu"],
          de: ["Differentialdiagnose", "Befallsmuster", "Onychodermatoskopischer Hinweis"],
          en: ["Differential", "Distribution", "Onychodermoscopy Clue"]
        },
        rows: [
          {
            tr: ["Melanosit aktivasyonu", "Genellikle çoklu tırnak", "Gri zemin, ince düzenli gri çizgiler"],
            de: ["Melanozytenaktivierung", "Meist mehrere Nägel", "Grauer Grund, feine regelmäßige graue Linien"],
            en: ["Melanocyte activation", "Usually multiple digits", "Grey background, thin regular grey lines"]
          },
          {
            tr: ["Matriks nevüsü", "Tek tırnak, genç/stabil", "Kahverengi zemin, düzenli paralel çizgiler"],
            de: ["Matrixnävus", "Einzelnagel, oft stabil", "Brauner Grund, regelmäßige parallele Linien"],
            en: ["Matrix nevus", "Single digit, often stable", "Brown background, regular parallel lines"]
          },
          {
            tr: ["Subungual melanom şüphesi", "Tek tırnak, erişkin, değişen", "Düzensiz çizgiler, paralellik kaybı, mikro-Hutchinson"],
            de: ["Verdacht auf subunguales Melanom", "Einzelnagel, Erwachsener, progredient", "Unregelmäßige Linien, Parallelitätsverlust, Mikro-Hutchinson"],
            en: ["Suspected subungual melanoma", "Single digit, adult, evolving", "Irregular lines, loss of parallelism, micro-Hutchinson"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Erişkinde tek tırnakta yeni başlayan veya genişleyen >3 mm bant, ABCDEF kriterleri, onikodermoskopide düzensiz paralel olmayan çizgiler, mikro/makro-Hutchinson bulgusu veya plak distrofisi varlığında tırnak matriksi biyopsisi için dermatoloji/tırnak cerrahisi sevki gerekir.",
        de: "Bei neu aufgetretenem oder sich verbreiterndem Einzelnagelband (> 3 mm) im Erwachsenenalter, positiven ABCDEF-Kriterien, unregelmäßigen nicht-parallelen Linien, Mikro-/Makro-Hutchinson-Zeichen oder Plattendystrophie ist eine Nagelmatrixbiopsie bzw. Fachüberweisung indiziert.",
        en: "Refer for nail matrix biopsy in adults with a new or widening single-digit band >3 mm, positive ABCDEF features, irregular non-parallel dermoscopic lines, micro/macro-Hutchinson sign, or associated plate dystrophy."
      },
      management: {
        tr: "Önce ilaç öyküsü, sürtünme/travma, çoklu tırnak tutulumu ve onikodermoskopi değerlendirilir. Düşük riskli stabil lezyonlarda fotoğraf/dermoskopi ile düzenli takip yapılabilir; şüpheli bulgularda eksizyonel veya tanjansiyel matriks biyopsisi planlanır.",
        de: "Zunächst Medikamentenanamnese, Reibung/Trauma, Mehrnagelbefall und Onychodermatoskopie prüfen. Unauffällige, stabile Befunde können fotodokumentiert verlaufskontrolliert werden; bei Verdacht erfolgt eine Matrixbiopsie.",
        en: "Review medications, friction/trauma, multi-digit involvement, and onychodermoscopy. Low-risk stable bands may be monitored with serial photography/dermoscopy; suspicious bands require matrix biopsy."
      },
      patientExplanation: {
        tr: "Tırnaktaki koyu çizgilerin çoğu zararsız pigment artışına veya bene bağlıdır; ancak erişkinlerde tek tırnakta yeni başlayan veya genişleyen çizgiler cilt kanserini dışlamak için yakından incelenmelidir.",
        de: "Die meisten dunklen Längsstreifen im Nagel sind harmlose Pigmentierungen oder Muttermale; neu auftretende oder breiter werdende Einzelstreifen bei Erwachsenen sollten jedoch zum Ausschluss von Hautkrebs genau untersucht werden.",
        en: "Most dark nail bands represent benign pigmentation or a mole in the nail root, but a new or widening single-nail band in an adult needs close evaluation to rule out skin cancer."
      },
      sourceIds: [3, 4, 5, 10],
      image: {
        src: "assets/media/nails/longitudinal-melanonychia.webp",
        alt: {
          tr: "Tırnak plağı boyunca uzanan kahverengi longitudinal melanonişi bandı",
          de: "Brauner Längsstreifen einer longitudinalen Melanonychie entlang der Nagelplatte",
          en: "Brown longitudinal melanonychia band running along the nail plate"
        },
        caption: {
          tr: "Longitudinal melanonişi: proksimal kıvrımdan serbest kenara uzanan pigment bandı.",
          de: "Longitudinale Melanonychie: Pigmentband vom proximalen Falz bis zum freien Rand.",
          en: "Longitudinal melanonychia: pigmented band extending from proximal fold to free edge."
        },
        author: "Seungjun Lee & Seokchan Eun",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Longitudinal_melanonychia.png"
      }
    },
    {
      id: "subungual-hematoma",
      group: "color",
      title: {
        tr: "Subungual Hematom",
        de: "Subunguales Hämatom",
        en: "Subungual Haematoma"
      },
      subtitle: {
        tr: "Tırnak plağı altında travmatik kan birikimi",
        de: "Traumatische Blutansammlung unter der Nagelplatte",
        en: "Traumatic blood collection beneath the nail plate"
      },
      definition: {
        tr: "Akut darbe veya tekrarlayan mikrotravma (dar ayakkabı, koşu) sonrası tırnak yatağı veya matriks damarlarından tırnak plağı altına kanama birikmesidir.",
        de: "Blutansammlung unter der Nagelplatte nach akutem Trauma oder wiederholten Mikrotraumen (z. B. enges Schuhwerk, Laufsport).",
        en: "Accumulation of blood beneath the nail plate following acute blunt trauma or repetitive microtrauma (such as tight footwear or running)."
      },
      typicalAppearance: {
        tr: "Erken dönemde kırmızı-mor, zamanla koyu kahverengi veya siyah renge dönen iyi sınırlı leke. Tırnak uzadıkça distale doğru yer değiştirir ve proksimalde normal tırnak plağı ortaya çıkar.",
        de: "Anfangs rot-livide, später dunkelbraune bis schwarze, meist scharf begrenzte Verfärbung. Wächst mit dem Nagel nach distal heraus, sodass proximal gesunder Nagel sichtbar wird.",
        en: "Well-demarcated red-purple macule initially, darkening to brown or black over time. Migrates distally as the nail grows, revealing a clear proximal zone."
      },
      onychodermoscopy: {
        tr: "Kırmızı-mor, kırmızı-siyah veya kahverengi-siyah homojen yuvarlak/oval alanlar, çevrede küçük uydu globüller ve distal kenarda ince filamentöz çizgiler. Proksimal sınır genellikle yuvarlaktır ve matriks kaynaklı paralel melanonişi çizgileri görülmez.",
        de: "Homogene rot-violette bis schwarz-braune runde Areale mit umgebenden Satellitenglobuli und feinen distalen Ausläufern. Meist abgerundeter proximaler Rand ohne matrixtypische parallele Pigmentlinien.",
        en: "Homogeneous red-purple to black-brown rounded blotches with peripheral satellite globules and fine distal streaks. Typically shows a rounded proximal border without parallel matrix lines."
      },
      differentials: {
        tr: ["Subungual melanom (kanama melanomla birlikte bulunabilir!)", "Longitudinal melanonişi / matriks nevüsü", "Fungal melanonişi", "Subungual ekzostoz veya vasküler tümör"],
        de: ["Subunguales Melanom (Blutung schließt Melanom nicht aus!)", "Longitudinale Melanonychie / Matrixnävus", "Fungale Melanonychie", "Subunguale Exostose oder Gefäßtumor"],
        en: ["Subungual melanoma (haemorrhage can coexist with melanoma!)", "Longitudinal melanonychia / matrix nevus", "Fungal melanonychia", "Subungual exostosis or vascular tumour"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Subungual Hematom", "Subungual Melanom Şüphesi"],
          de: ["Merkmal", "Subunguales Hämatom", "Verdacht auf subunguales Melanom"],
          en: ["Feature", "Subungual Haematoma", "Suspected Subungual Melanoma"]
        },
        rows: [
          {
            tr: ["Tırnak uzamasıyla seyir", "Distale göç eder, proksimal açılır", "Sabit kalır veya proksimalden beslenir"],
            de: ["Verlauf beim Wachstum", "Wächst nach distal heraus", "Bleibt bestehen / wächst von proximal nach"],
            en: ["Growth over time", "Grows out distally with clear proximal edge", "Persists or continues from proximal fold"]
          },
          {
            tr: ["Onikodermoskopi", "Kırmızı-mor homojen alanlar + uydu globüller", "Düzensiz paralel olmayan kahverengi-siyah çizgiler"],
            de: ["Onychodermatoskopie", "Rot-schwarze homogene Areale + Satellitenglobuli", "Unregelmäßige braun-schwarze Längslinien"],
            en: ["Onychodermoscopy", "Red-black homogeneous blotches + satellite globules", "Irregular brown-black longitudinal lines"]
          },
          {
            tr: ["Kıvrım pigmentasyonu", "Yok (yalnızca şeffaf kütikül yansıması olabilir)", "Hutchinson bulgusu bulunabilir"],
            de: ["Nagelfalzpigment", "Fehlt (höchstens Pseudo-Hutchinson)", "Echtes Hutchinson-Zeichen möglich"],
            en: ["Fold pigmentation", "Absent (pseudo-Hutchinson possible)", "True Hutchinson sign may be present"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Travma öyküsü net değilse, leke 2–3 ay içinde tırnak uzamasıyla distale ilerlemiyorsa, proksimalde yeni pigment ekleniyorsa veya tırnak plağı >%50 hematom + falanks kırığı şüphesi varsa ileri değerlendirme/biyopsi gerekir.",
        de: "Bei fehlender Traumaanamnese, ausbleibendem Herauswachsen nach 2–3 Monaten, neuem proximalen Pigment oder Verdacht auf Fraktur/Nagelbettverletzung ist eine weiterführende Abklärung bzw. Biopsie erforderlich.",
        en: "Escalate for further work-up or biopsy if trauma history is absent, the pigment fails to migrate distally over 2–3 months, new proximal pigment appears, or an underlying fracture/laceration is suspected."
      },
      management: {
        tr: "Akut (ilk 48 saat) ve şiddetli zonklayıcı ağrılı olgularda steril trepanasyon ağrıyı hızla azaltabilir. Ağrısız ve kronik olgularda proksimal kenara çentik/fotoğraf işareti konarak 6–8 haftada distal göç doğrulanır; travma öyküsü melanomu tek başına dışlamaz.",
        de: "Bei akutem (< 48 Std.), stark pochendem Schmerz kann eine sterile Trepanation rasch entlasten. Bei chronischen Befunden Proximalrand fotografisch markieren und das Herauswachsen nach 6–8 Wochen kontrollieren.",
        en: "In acute (<48 h) painful cases, sterile trephination relieves pressure. In subacute/chronic cases, document the proximal border and re-examine in 6–8 weeks to confirm distal migration; trauma history alone never rules out melanoma."
      },
      patientExplanation: {
        tr: "Tırnak altındaki koyu leke darbe veya sıkı ayakkabıya bağlı kan birikimi olabilir ve tırnak uzadıkça öne doğru ilerler. İki ay içinde öne doğru hareket etmezse mutlaka yeniden kontrol edilmelidir.",
        de: "Ein dunkler Fleck unter dem Nagel ist häufig ein Bluterguss nach Stoß oder Druck und wächst langsam nach vorn heraus. Wandert er innerhalb von zwei Monaten nicht mit, sollte er erneut kontrolliert werden.",
        en: "A dark spot under the nail is often a bruise from impact or tight shoes that grows forward with the nail. If it does not move forward over two months, it must be rechecked."
      },
      sourceIds: [1, 3, 5],
      image: {
        src: "assets/media/nails/subungual-hematoma.webp",
        alt: {
          tr: "Tırnak plağı altında koyu kırmızı-siyah subungual hematom görünümü",
          de: "Dunkelrot-schwarzes subunguales Hämatom unter der Nagelplatte",
          en: "Dark red-black subungual haematoma beneath the nail plate"
        },
        caption: {
          tr: "Subungual hematom: tırnak plağı altında koyu renkli kan birikimi.",
          de: "Subunguales Hämatom: dunkle Blutansammlung unter der Nagelplatte.",
          en: "Subungual haematoma: dark blood collection beneath the nail plate."
        },
        author: "Alex Lozupone",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Hematomasubungual.png"
      }
    },
    {
      id: "green-nail-syndrome",
      group: "color",
      title: {
        tr: "Yeşil Tırnak Sendromu (Pseudomonas)",
        de: "Grüner-Nagel-Syndrom (Pseudomonas)",
        en: "Green Nail Syndrome (Pseudomonas)"
      },
      subtitle: {
        tr: "Kloronişi — onikoliz zemininde yeşil-mavi renk değişikliği",
        de: "Chloronychie — grün-blaue Verfärbung meist bei Onycholyse",
        en: "Chloronychia — green-blue discolouration typically with onycholysis"
      },
      definition: {
        tr: "Genellikle onikoliz, kronik paronişi veya nemli ortam maruziyeti zemininde Pseudomonas aeruginosa kolonizasyonunun ürettiği piyosiyanin ve piyoverdin pigmentlerine bağlı yeşil-siyah tırnak renk değişikliğidir.",
        de: "Grünliche bis blau-schwarze Nagelverfärbung durch Pyocyanin- und Pyoverdin-Pigmente bei Kolonisation mit Pseudomonas aeruginosa, meist auf dem Boden einer Onycholyse oder Feuchtarbeit.",
        en: "Greenish to blue-black nail discolouration caused by pyocyanin and pyoverdin pigments from Pseudomonas aeruginosa colonising an onycholytic or chronically wet nail."
      },
      typicalAppearance: {
        tr: "Tırnak plağının distal veya lateral kısmında soluk yeşilden koyu mavi-yeşile veya yeşile çalan siyaha uzanan renk değişikliği; çoğunlukla eşlik eden onikoliz ve bazen proksimal kıvrım ödemi görülür.",
        de: "Blassgrüne bis dunkel blau-grüne oder grünlich-schwarze Verfärbung distal oder lateral, meist zusammen mit einer Onycholyse und teils chronischer Paronychie.",
        en: "Pale green to dark blue-green or greenish-black discolouration distally or laterally, usually accompanied by onycholysis and sometimes chronic paronychia."
      },
      onychodermoscopy: {
        tr: "Parlak yeşil, sarı-yeşil veya mavi-yeşil difüz alanlar; renk tırnak plağının alt yüzeyinde yoğunlaşır ve onikoliz sınırında soluklaşarak dağılır. Melanonişideki paralel kahverengi çizgiler yoktur.",
        de: "Diffuse hellgrüne bis blau-grüne Areale an der Nagelplattenunterseite mit unscharfem Übergang an der Onycholysegrenze; keine parallelen braunen Pigmentlinien.",
        en: "Diffuse bright green, yellow-green, or blue-green areas concentrated on the ventral nail plate, fading across the onycholytic border without parallel brown pigment lines."
      },
      differentials: {
        tr: ["Onikomikoz (özellikle küf mantarları veya sekonder Pseudomonas)", "Subungual hematom (eski koyu alanlar)", "Dışsal boya veya kimyasal teması", "Subungual melanom (koyu yeşil-siyah renk yanıltıcı olabilir)"],
        de: ["Onychomykose (v. a. Schimmelpilze oder Mischbesiedlung)", "Älteres subunguales Hämatom", "Exogene Verfärbung (Farbstoffe, Chemikalien)", "Subunguales Melanom (bei sehr dunkler Verfärbung)"],
        en: ["Onychomycosis (especially moulds or co-colonisation)", "Older subungual haematoma", "Exogenous dye or chemical staining", "Subungual melanoma (when very dark green-black)"]
      },
      compareTable: {
        headers: {
          tr: ["Olasılık", "Renk Tonu", "Eşlik Eden İpucu"],
          de: ["Differentialdiagnose", "Farbton", "Begleithinweis"],
          en: ["Differential", "Colour Tone", "Accompanying Clue"]
        },
        rows: [
          {
            tr: ["Pseudomonas (Kloronişi)", "Yeşil / mavi-yeşil", "Onikoliz + sık su/nem maruziyeti"],
            de: ["Pseudomonas (Chloronychie)", "Grün / blau-grün", "Onycholyse + häufige Feuchtarbeit"],
            en: ["Pseudomonas (Chloronychia)", "Green / blue-green", "Onycholysis + frequent wet work"]
          },
          {
            tr: ["Onikomikoz", "Sarı-beyaz / kahverengi", "Subungual hiperkeratoz, kırılgan plak"],
            de: ["Onychomykose", "Gelb-weiß / bräunlich", "Subunguale Hyperkeratose, bröckelige Platte"],
            en: ["Onychomycosis", "Yellow-white / brown", "Subungual hyperkeratosis, crumbly plate"]
          },
          {
            tr: ["Subungual hematom", "Kırmızı-mor / siyah", "Yuvarlak sınır + uydu globüller"],
            de: ["Subunguales Hämatom", "Rot-violett / schwarz", "Runde Begrenzung + Satellitenglobuli"],
            en: ["Subungual haematoma", "Red-purple / black", "Rounded edge + satellite globules"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Koyu renk değişikliği gerçek melanonişi veya hematomdan onikodermoskopi ile net ayrılamıyorsa, immünsüpresyon/diyabet zemininde yayılan selülit veya ağrılı akıntı varsa ileri değerlendirme gerekir.",
        de: "Abklärung bzw. Überweisung bei unklarer Abgrenzung zu Melanonychie/Hämatom, bei Immunsuppression/Diabetes mit umgebender Entzündung oder bei fehlender Besserung trotz Trockenhalten.",
        en: "Refer if dark discolouration cannot be reliably distinguished from melanonychia/haematoma on onychodermoscopy, if spreading infection occurs in diabetes/immunosuppression, or if refractory."
      },
      management: {
        tr: "Temel adım tırnağı kuru tutmak, eldivenle nemden korumak ve ayrılmış onikolitik plağı dikkatlice kısaltmaktır. Lokal antiseptik (ör. seyreltik asetik asit veya topikal antibiyotik damla) ve eşlik eden onikomikoz/psoriazis tedavisi değerlendirilir; renk tırnak uzadıkça kaybolur.",
        de: "Wichtigste Maßnahme ist konsequentes Trockenhalten, Handschuhschutz bei Feuchtarbeit und vorsichtiges Kürzen des onycholytischen Anteils. Ergänzend lokale Antiseptika oder topische Antibiotika sowie Behandlung einer zugrunde liegenden Onychomykose/Psoriasis.",
        en: "Cornerstone is keeping the nail dry, wearing gloves for wet work, and trimming the detached onycholytic plate. Consider topical antiseptics or antibiotic drops and treat underlying onychomycosis or psoriasis; the pigment grows out gradually."
      },
      patientExplanation: {
        tr: "Yeşil renk genellikle tırnağın ayrılan kısmında nemli ortamda çoğalan bir bakterinin ürettiği boyadan kaynaklanır. Tırnağı kuru tutmak ve altta yatan ayrılmayı tedavi etmekle yeni uzayan tırnak temiz gelir.",
        de: "Die Grünfärbung entsteht meist durch Pigmente von Bakterien, die sich unter einem abgelösten, feuchten Nagel ansiedeln. Durch Trockenhalten und Behandlung der Ursache wächst der Nagel wieder klar nach.",
        en: "The green colour usually comes from bacterial pigment growing beneath a lifted, damp nail. Keeping the nail dry and addressing the underlying lifting allows clear nail to grow back."
      },
      sourceIds: [1, 3, 7],
      image: {
        src: "assets/media/nails/green-nail-syndrome.webp",
        alt: {
          tr: "Tırnak plağında Pseudomonas kolonizasyonuna bağlı yeşil renk değişikliği (kloronişi)",
          de: "Grünliche Nagelverfärbung (Chloronychie) durch Pseudomonas-Kolonisation",
          en: "Greenish nail discolouration (chloronychia) due to Pseudomonas colonisation"
        },
        caption: {
          tr: "Yeşil tırnak (kloronişi): tırnak plağında karakteristik yeşil-mavi pigmentasyon.",
          de: "Grüner Nagel (Chloronychie): charakteristische grün-blaue Pigmentierung.",
          en: "Green nail (chloronychia): characteristic green-blue discolouration."
        },
        author: "Ekem",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Chloronychia1.jpg"
      }
    },
    {
      id: "leukonychia",
      group: "color",
      title: {
        tr: "Lökonişi (Gerçek / Görünür)",
        de: "Leukonychie (echt / scheinbar)",
        en: "Leukonychia (True / Apparent)"
      },
      subtitle: {
        tr: "Tırnakta noktasal, çizgisel veya yaygın beyazlık",
        de: "Punktförmige, streifige oder flächige Weißfärbung des Nagels",
        en: "Punctate, transverse, or diffuse white discolouration of the nail"
      },
      definition: {
        tr: "Tırnak plağının kendisindeki parakeratoza bağlı beyazlık (gerçek lökonişi — basmakla solmaz, tırnakla uzar), tırnak yatağı ödemi/vasküler değişikliğine bağlı beyazlık (görünür lökonişi — basmakla solar, tırnakla uzamaz) veya yüzeyel plak değişikliğine bağlı psödolökonişidir.",
        de: "Weißfärbung durch Parakeratose in der Nagelplatte (echte Leukonychie — nicht wegdrückbar, wächst heraus), durch Nagelbettveränderungen (scheinbare Leukonychie — wegdrückbar, wächst nicht mit) oder oberflächliche Plattenveränderung (Pseudoleukonychie).",
        en: "White discolouration caused by nail plate parakeratosis (true leukonychia — does not blanch, grows out), nail bed vascular/oedema changes (apparent leukonychia — blanches on pressure, stays fixed), or superficial plate damage (pseudoleukonychia)."
      },
      typicalAppearance: {
        tr: "En sık formu küçük beyaz noktalardır (punktat lökonişi, çoğunlukla travmatik). Enine beyaz bantlar (Mees veya Muehrcke çizgileri), proksimal yaygın beyazlık (Terry tırnakları) veya yarım-yarım tırnak (Lindsay) sistemik ipuçları verebilir.",
        de: "Am häufigsten als kleine weiße Punkte (Leukonychia punctata, meist traumatisch). Quere weiße Bänder (Mees- oder Muehrcke-Linien), proximale Weißfärbung (Terry-Nägel) oder Halb-und-Halb-Nägel (Lindsay) können systemische Hinweise geben.",
        en: "Most commonly small white spots (punctate leukonychia, usually traumatic). Transverse white bands (Mees or Muehrcke lines), proximal pallor (Terry nails), or half-and-half nails (Lindsay) can signal systemic disease."
      },
      onychodermoscopy: {
        tr: "Gerçek lökonişide tırnak plağı içinde net sınırlı beyaz nokta veya enine bantlar görülür; bası ile kaybolmaz. Yüzeyel beyaz onikomikozda (psödolökonişi) opak, tebeşirimsi, kazınabilir yüzeyel beyaz yamalar saptanır.",
        de: "Bei echter Leukonychie scharf begrenzte weiße Punkte oder Querbänder innerhalb der Platte, nicht wegdrückbar. Bei weißer superfizieller Onychomykose (Pseudoleukonychie) kreidige, abkratzbare oberflächliche Flecken.",
        en: "True leukonychia shows sharply demarcated white spots or transverse bands within the plate that persist under pressure. Superficial white onychomycosis (pseudoleukonychia) shows opaque, chalky, friable surface patches."
      },
      differentials: {
        tr: ["Mikrotravmaya bağlı punktat lökonişi (en sık)", "Yüzeyel beyaz onikomikoz (SWO — psödolökonişi)", "Hipoalbüminemi (Muehrcke çizgileri — görünür)", "Karaciğer sirozu / KKY (Terry tırnakları) veya KBY (Lindsay)", "Kemoterapi / ağır metal (Mees çizgileri — gerçek)"],
        de: ["Traumatische Leukonychia punctata (am häufigsten)", "Weiße superfizielle Onychomykose (Pseudoleukonychie)", "Hypoalbuminämie (Muehrcke-Linien — scheinbar)", "Leberzirrhose/Herzinsuffizienz (Terry-Nägel) oder Niereninsuffizienz (Lindsay)", "Chemotherapie/Intoxikation (Mees-Linien — echt)"],
        en: ["Traumatic punctate leukonychia (most common)", "Superficial white onychomycosis (pseudoleukonychia)", "Hypoalbuminaemia (Muehrcke lines — apparent)", "Cirrhosis / heart failure (Terry nails) or CKD (Lindsay)", "Chemotherapy / heavy-metal toxicity (Mees lines — true)"]
      },
      compareTable: {
        headers: {
          tr: ["Tip", "Basmakla Solar mı?", "Tırnakla Uzar mı?", "Örnek Neden"],
          de: ["Form", "Wegdrückbar?", "Wächst mit?", "Typische Ursache"],
          en: ["Type", "Blanches?", "Grows Out?", "Typical Cause"]
        },
        rows: [
          {
            tr: ["Gerçek lökonişi", "Hayır", "Evet", "Travma, Mees çizgileri"],
            de: ["Echte Leukonychie", "Nein", "Ja", "Trauma, Mees-Linien"],
            en: ["True leukonychia", "No", "Yes", "Trauma, Mees lines"]
          },
          {
            tr: ["Görünür lökonişi", "Evet", "Hayır", "Terry, Lindsay, Muehrcke"],
            de: ["Scheinbare Leukonychie", "Ja", "Nein", "Terry-, Lindsay-, Muehrcke-Linien"],
            en: ["Apparent leukonychia", "Yes", "No", "Terry, Lindsay, Muehrcke lines"]
          },
          {
            tr: ["Psödolökonişi", "Hayır", "Yüzeyel kazınır", "Yüzeyel beyaz onikomikoz, oje"],
            de: ["Pseudoleukonychie", "Nein", "Oberflächlich abkratzbar", "Weiße superfizielle Onychomykose, Nagellack"],
            en: ["Pseudoleukonychia", "No", "Scrapes superficially", "Superficial white onychomycosis, nail polish"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Biyopsi nadiren gerekir. Çoklu tırnakta yaygın görünür lökonişi (Terry, Lindsay, Muehrcke) saptanırsa dahiliye/sistemik değerlendirme (karaciğer, böbrek, albümin) önerilir; kazınabilir beyaz yamalarda mikolojik inceleme (KOH/kültür) yapılır.",
        de: "Eine Biopsie ist selten erforderlich. Bei ausgedehnter scheinbarer Leukonychie mehrerer Nägel internistische Abklärung (Leber, Niere, Albumin); bei oberflächlichen kreidigen Flecken mykologische Diagnostik (KOH/Kultur).",
        en: "Biopsy is rarely needed. Diffuse apparent leukonychia across multiple digits warrants systemic evaluation (liver, renal, albumin); friable surface patches warrant mycology (KOH/culture)."
      },
      management: {
        tr: "Travmatik punktat lökonişide tedavi gerekmez; manikür travmasından kaçınmak yeterlidir. Psödolökonişide onikomikoz kanıtlanırsa antifungal tedavi, görünür lökonişide ise altta yatan sistemik nedenin yönetimi esastır.",
        de: "Traumatische weiße Punkte bedürfen keiner Therapie (Maniküretraumen vermeiden). Bei gesicherter Onychomykose antimykotische Behandlung; bei scheinbarer Leukonychie Therapie der Grunderkrankung.",
        en: "Traumatic punctate spots need no treatment beyond avoiding manicure trauma. Confirmed superficial onychomycosis is treated with antifungals; apparent leukonychia is managed by addressing the underlying systemic cause."
      },
      patientExplanation: {
        tr: "Tırnaktaki küçük beyaz noktalar çoğunlukla fark edilmeyen hafif darbelerden kaynaklanır ve vitamin eksikliğinden çok travmaya bağlıdır. Tüm tırnakları tutan yaygın beyazlıklarda ise altta yatan genel sağlık durumu değerlendirilir.",
        de: "Kleine weiße Punkte entstehen meist durch unbemerkte leichte Stöße und nicht durch Vitaminmangel. Bei flächiger Weißfärbung vieler Nägel sollte die zugrunde liegende Ursache ärztlich abgeklärt werden.",
        en: "Small white spots on the nail are usually caused by minor bumps rather than vitamin deficiency. Widespread whiteness across most nails warrants a general medical check."
      },
      sourceIds: [1, 2, 3, 7],
      image: {
        src: "assets/media/nails/leukonychia.webp",
        alt: {
          tr: "Tırnak plağında noktasal beyaz leke (punktat lökonişi) görünümü",
          de: "Punktförmige Weißfärbung der Nagelplatte (Leukonychia punctata)",
          en: "Punctate white spot on the nail plate (punctate leukonychia)"
        },
        caption: {
          tr: "Punktat lökonişi: tırnak plağı içinde basmakla solmayan beyaz nokta.",
          de: "Leukonychia punctata: nicht wegdrückbarer weißer Fleck in der Nagelplatte.",
          en: "Punctate leukonychia: non-blanching white spot within the nail plate."
        },
        author: "Keitei",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Leukonychia.jpg"
      }
    },
    {
      id: "yellow-nail",
      group: "color",
      title: {
        tr: "Sarı Tırnak (Ksantonişi)",
        de: "Gelber Nagel (Xanthonychie)",
        en: "Yellow Nail (Xanthonychia)"
      },
      subtitle: {
        tr: "Sarı-sarımsı yeşil renk değişikliği, kalınlaşma veya büyüme yavaşlaması",
        de: "Gelbliche Verfärbung, oft mit Verdickung oder verlangsamtem Wachstum",
        en: "Yellowish discolouration, often with thickening or slowed growth"
      },
      definition: {
        tr: "Tırnak plağının kısmen veya tamamen sarı renge dönmesidir. En sık nedenler onikomikoz, tırnak psoriazisi ve dışsal boyanma (oje, nikotin) iken; tüm tırnaklarda aşırı kalınlaşma, lunula kaybı ve çok yavaş büyüme Sarı Tırnak Sendromunu düşündürür.",
        de: "Teilweise oder vollständige Gelbfärbung der Nagelplatte. Häufigste Ursachen sind Onychomykose, Nagelpsoriasis und exogene Verfärbungen (Nagellack, Nikotin); bei generalisierter Verdickung, Lunulaverlust und Wachstumsstopp an das Yellow-Nail-Syndrom denken.",
        en: "Partial or complete yellow discolouration of the nail plate. Most commonly due to onychomycosis, nail psoriasis, or exogenous staining (polish, nicotine), whereas diffuse thickening, absent lunulae, and arrested growth suggest Yellow Nail Syndrome."
      },
      typicalAppearance: {
        tr: "Lokalize sarı-beyaz kalınlaşma çoğunlukla onikomikoza, 'yağ damlası' benzeri sarı-somon yama psoriazise işaret eder. Sarı Tırnak Sendromunda tırnaklar kubbeleşmiş, sert, sarı-yeşilimsi ve kütikülsüzdür; lenfödem veya kronik solunum yolu hastalığı eşlik edebilir.",
        de: "Lokalisierte gelb-weiße Verdickung spricht häufig für Onychomykose, gelb-lachsfarbene 'Ölflecken' für Psoriasis. Beim Yellow-Nail-Syndrom sind die Nägel verdickt, stark quergewölbt, gelb-grünlich und wachsen kaum — oft mit Lymphödem oder chronischer Atemwegserkrankung.",
        en: "Focal yellow-white thickening points toward onychomycosis, while yellow-salmon 'oil-drop' patches suggest psoriasis. Yellow Nail Syndrome shows overcurved, hard, yellow-green slow-growing nails, often with lymphoedema or chronic respiratory disease."
      },
      onychodermoscopy: {
        tr: "Onikomikozda sarı-beyaz uzunlamasına çizgiler ('aurora borealis' paterni) ve pürüzlü proksimal sınır. Psoriaziste sarı-turuncu yağ damlası alanı çevresinde ince eritemli hale. Sarı Tırnak Sendromunda diffüz sarı kalın plak, kütikül yokluğu ve artmış enine kurvatür.",
        de: "Bei Onychomykose gelb-weiße Längsstreifen ('Aurora-borealis'-Muster) und gezackter proximaler Rand. Bei Psoriasis gelb-orange Ölflecken mit rötlichem Saum. Beim Yellow-Nail-Syndrom diffuse gelbe Verdickung und fehlende Kutikula.",
        en: "Onychomycosis shows yellow-white longitudinal striae ('aurora borealis' pattern) with a jagged proximal edge. Psoriasis shows yellow-orange oil-drop patches with an erythematous rim. Yellow Nail Syndrome shows diffuse yellow thickening and absent cuticles."
      },
      differentials: {
        tr: ["Onikomikoz (en sık neden)", "Tırnak psoriazisi (yağ damlası bulgusu)", "Dışsal boyanma (koyu oje, sigara/nikotin)", "Sarı Tırnak Sendromu (lenfödem + bronşiektazi/plevral efüzyon)", "İlaçlar (tetrasiklinler, penisilamin) veya karotenemi"],
        de: ["Onychomykose (häufigste Ursache)", "Nagelpsoriasis (Ölfleck)", "Exogene Verfärbung (dunkler Nagellack, Nikotin)", "Yellow-Nail-Syndrom (Lymphödem + chronische Atemwegserkrankung)", "Medikamente (Tetrazykline, Penicillamin) oder Karotinämie"],
        en: ["Onychomycosis (most common cause)", "Nail psoriasis (oil-drop sign)", "Exogenous staining (dark nail polish, nicotine)", "Yellow Nail Syndrome (lymphoedema + chronic respiratory disease)", "Medications (tetracyclines, penicillamine) or carotenaemia"]
      },
      compareTable: {
        headers: {
          tr: ["Olasılık", "Dağılım", "Ayırt Edici İpucu"],
          de: ["Differentialdiagnose", "Verteilung", "Unterscheidungsmerkmal"],
          en: ["Differential", "Distribution", "Distinguishing Clue"]
        },
        rows: [
          {
            tr: ["Onikomikoz", "Genellikle asimetrik, ayak tırnakları sık", "Subungual hiperkeratoz + pozitif KOH/kültür"],
            de: ["Onychomykose", "Meist asymmetrisch, Zehennägel häufig", "Subunguale Hyperkeratose + positiver Mykologiebefund"],
            en: ["Onychomycosis", "Often asymmetric, toenails common", "Subungual hyperkeratosis + positive mycology"]
          },
          {
            tr: ["Tırnak psoriazisi", "Çoklu el/ayak tırnağı", "Yağ damlası + pitting + deri/eklem bulguları"],
            de: ["Nagelpsoriasis", "Mehrere Finger-/Zehennägel", "Ölfleck + Tüpfel + Haut-/Gelenkbefall"],
            en: ["Nail psoriasis", "Multiple fingernails/toenails", "Oil-drop patch + pitting + skin/joint signs"]
          },
          {
            tr: ["Sarı Tırnak Sendromu", "Çoğu/tüm tırnaklar", "Büyüme durması + lenfödem + kronik öksürük/sinüzit"],
            de: ["Yellow-Nail-Syndrom", "Fast alle/alle Nägel", "Wachstumsstillstand + Lymphödem + chron. Atemwegsbefall"],
            en: ["Yellow Nail Syndrome", "Most/all nails", "Arrested growth + lymphoedema + chronic airway disease"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Biyopsi nadiren gerekir; önce mantar doğrulaması (KOH/kültür/PCR) yapılmalıdır. Tüm tırnaklarda büyüme durması, bacak/el ödemi veya kronik öksürük-sinüzit birlikteliğinde göğüs hastalıkları/dahiliye değerlendirmesi gerekir.",
        de: "Vor jeder Therapie mykologische Sicherung (KOH/Kultur/PCR). Bei Wachstumsstillstand aller Nägel mit Ödemen oder chronischem Husten/Sinusitis pneumologisch-internistische Abklärung veranlassen.",
        en: "Confirm mycology (KOH/culture/PCR) before antifungal therapy. Refer for pulmonary/internal medicine work-up if diffuse nail growth arrest coexists with lymphoedema or chronic cough/sinusitis."
      },
      management: {
        tr: "Dışsal boyanmada (oje) ara vermek yeterlidir. Mikoloji pozitifse kılavuza uygun antifungal tedavi uygulanır. Sarı Tırnak Sendromunda eşlik eden solunum yolu enfeksiyonları ve lenfödem tedavi edilir; spontan kısmi düzelme görülebilir.",
        de: "Bei exogener Verfärbung Auslöser pausieren. Bei nachgewiesener Onychomykose leitliniengerechte Antimykotika. Beim Yellow-Nail-Syndrom stehen Therapie von Lymphödem und Atemwegserkrankung im Vordergrund.",
        en: "Stop exogenous staining agents when identified. Treat confirmed onychomycosis per guidelines. In Yellow Nail Syndrome, focus on managing lymphoedema and respiratory disease; partial spontaneous improvement can occur."
      },
      patientExplanation: {
        tr: "Tırnaklarda sararma en sık mantar enfeksiyonu, sedef hastalığı veya koyu oje kullanımından kaynaklanır. Doğru tedavi için önce tırnaktan basit bir mantar incelemesi yapılması önemlidir.",
        de: "Gelbliche Nägel entstehen am häufigsten durch Nagelpilz, Psoriasis oder dunklen Nagellack. Vor einer Behandlung sollte zunächst einfach geklärt werden, ob tatsächlich ein Pilz vorliegt.",
        en: "Yellow nails are most commonly caused by fungal infection, psoriasis, or dark nail polish. A simple nail clipping test for fungus helps ensure the right treatment."
      },
      sourceIds: [1, 2, 3, 6, 7],
      image: null
    },
    {
      id: "splinter-hemorrhage",
      group: "color",
      title: {
        tr: "Splinter Hemoraji",
        de: "Splitterblutungen",
        en: "Splinter Haemorrhages"
      },
      subtitle: {
        tr: "Tırnak yatağında ince, kırmızı-siyah uzunlamasına çizgiler",
        de: "Feine rote bis schwarze Längsstriche im Nagelbett",
        en: "Thin red-to-black longitudinal linear haemorrhages in the nail bed"
      },
      definition: {
        tr: "Tırnak yatağındaki uzunlamasına yönelimli kapillerlerin rüptürü sonucu tırnak altında kıymık benzeri ince, 1–3 mm uzunluğunda kırmızı, kahverengi veya siyah çizgilerin oluşmasıdır.",
        de: "Feine, 1–3 mm lange rote bis schwarz-braune Längsblutungen unter der Nagelplatte durch Ruptur der längsverlaufenden Nagelbettkapillaren.",
        en: "Thin 1–3 mm red, brown, or black longitudinal linear streaks beneath the nail plate caused by rupture of longitudinally oriented nail bed capillaries."
      },
      typicalAppearance: {
        tr: "Distal üçte birlik kısımda ve tek/az sayıda tırnakta görülenler çoğunlukla travmatiktir. Proksimal yerleşimli, çoklu tırnakta ve sistemik belirtilerle (ateş, üfürüm) birlikte olanlar sistemik nedenleri akla getirir.",
        de: "Distal lokalisierte, vereinzelte Splitterblutungen sind meist traumatisch. Proximale, multiple Blutungen an mehreren Nägeln (v. a. mit Fieber oder Allgemeinsymptomen) lenken den Verdacht auf systemische Ursachen.",
        en: "Distal, isolated lesions are most often traumatic. Proximal, multiple-digit lesions—especially with systemic symptoms such as fever—raise suspicion for systemic disease."
      },
      onychodermoscopy: {
        tr: "Keskin sınırlı, ince, kırmızı-mor (taze) veya koyu kahverengi-siyah (eski) uzunlamasına çizgiler. Kütikülden değil tırnak yatağından başlarlar; bu özellik onları matriks kaynaklı melanonişiden ayırır.",
        de: "Scharf begrenzte, feine rot-violette (frisch) oder dunkelbraun-schwarze (älter) Längsstriche im Nagelbett ohne Verbindung zum proximalen Nagelfalz — wichtig zur Abgrenzung von einer Melanonychie.",
        en: "Sharply demarcated thin red-purple (fresh) or dark brown-black (older) longitudinal lines originating in the nail bed rather than the proximal fold, distinguishing them from melanonychia."
      },
      differentials: {
        tr: ["Mikrotravma (en sık; özellikle distal üçte bir)", "Tırnak psoriazisi veya onikomikoz", "İnfektif endokardit (özellikle proksimal + çoklu + ateş)", "Vaskülitler, antifosfolipid sendromu, SLE", "Onikopapillom (tek tırnakta kalıcı uzunlamasına eritronişi + distal splinter)"],
        de: ["Mikrotrauma (am häufigsten, v. a. distal)", "Nagelpsoriasis oder Onychomykose", "Infektiöse Endokarditis (v. a. proximal + multipel + Fieber)", "Vaskulitiden, Antiphospholipid-Syndrom, SLE", "Onychopapillom (einzelnagelständig mit longitudinaler Erythonychie)"],
        en: ["Microtrauma (most common, especially distal third)", "Nail psoriasis or onychomycosis", "Infective endocarditis (especially proximal + multiple + fever)", "Vasculitis, antiphospholipid syndrome, SLE", "Onychopapilloma (single-digit longitudinal erythronychia + distal splinters)"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Travmatik / Lokal", "Sistemik Şüphe"],
          de: ["Merkmal", "Traumatisch / Lokal", "Systemischer Verdacht"],
          en: ["Feature", "Traumatic / Local", "Systemic Suspicion"]
        },
        rows: [
          {
            tr: ["Yerleşim", "Distal üçte bir", "Proksimal veya orta tırnak yatağı"],
            de: ["Lokalisation", "Distales Nageldittel", "Proximales oder mittleres Nagelbett"],
            en: ["Location", "Distal third", "Proximal or mid nail bed"]
          },
          {
            tr: ["Sayı / Dağılım", "Tek veya 1–2 dominant parmak", "Çoklu tırnak, yeni başlangıçlı"],
            de: ["Anzahl / Verteilung", "Einzeln oder 1–2 Finger", "Mehrere Nägel, neu aufgetreten"],
            en: ["Count / Spread", "Single or 1–2 dominant digits", "Multiple digits, acute onset"]
          },
          {
            tr: ["Klinik bağlam", "İş/spor travması, psoriazis, mantar", "Ateş, üfürüm, eklem/damar bulguları"],
            de: ["Klinischer Kontext", "Arbeit/Sport, Psoriasis, Pilz", "Fieber, Herzgeräusch, Vaskulitiszeichen"],
            en: ["Clinical context", "Manual work/sport, psoriasis, fungus", "Fever, murmur, vasculitic signs"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Proksimal ve çoklu tırnakta akut başlangıçlı splinter hemorajilere ateş, halsizlik veya yeni kalp üfürümü eşlik ediyorsa acil dahiliye/kardiyoloji değerlendirmesi gerekir. Tek tırnakta kalıcı uzunlamasına eritronişi ile birlikteyse tırnak tümörü açısından dermatoloji değerlendirmesi önerilir.",
        de: "Bei akut aufgetretenen proximalen, multiplen Splitterblutungen mit Fieber oder Allgemeinsymptomen sofortige internistische Abklärung (u. a. Endokarditis). Bei persistierender Einzelnagel-Erythonychie dermatologische Abklärung.",
        en: "Urgent medical evaluation is required for acute proximal multi-digit splinters with fever or constitutional symptoms (e.g. endocarditis). Persistent single-digit splinters with longitudinal erythronychia warrant dermatology assessment."
      },
      management: {
        tr: "İzole distal travmatik splinter hemorajiler tedavi gerektirmez ve tırnak uzamasıyla kendiliğinden kaybolur. Psoriazis veya onikomikoz eşlik ediyorsa altta yatan hastalık tedavi edilir.",
        de: "Isolierte distale traumatische Splitterblutungen bedürfen keiner Therapie und wachsen von selbst heraus. Begleitende Psoriasis oder Onychomykose gezielt behandeln.",
        en: "Isolated distal traumatic splinter haemorrhages need no treatment and grow out spontaneously. Treat underlying psoriasis or onychomycosis when present."
      },
      patientExplanation: {
        tr: "Tırnak ucuna yakın tek tük küçük kıymık benzeri çizgiler çoğu zaman günlük küçük darbelere bağlı zararsız kılcal damar kanamalarıdır. Ancak çok sayıda tırnakta, tırnak dibine yakın ve ateşle birlikte ortaya çıkarsa hekim değerlendirmesi gerekir.",
        de: "Einzelne feine Striche nahe der Nagelspitze sind meist harmlose kleine Gefäßblutungen nach leichten Stößen. Treten sie jedoch zahlreich, nah am Nagelbett oder zusammen mit Fieber auf, ist eine rasche ärztliche Abklärung wichtig.",
        en: "Isolated tiny streaks near the nail tip are usually harmless capillary bleeds from minor knocks. If multiple nails are affected near the base—especially with fever—prompt medical evaluation is needed."
      },
      sourceIds: [1, 2, 3],
      image: {
        src: "assets/media/nails/splinter-hemorrhage.webp",
        alt: {
          tr: "Büyütme altında tırnak plağı boyunca ince koyu kırmızı splinter hemoraji çizgisi",
          de: "Feine dunkelrote Splitterblutung unter der Nagelplatte in Vergrößerung",
          en: "Thin dark red splinter haemorrhage beneath the nail plate under magnification"
        },
        caption: {
          tr: "Splinter hemoraji: büyütme altında tırnak yatağında ince uzunlamasına kanama çizgisi.",
          de: "Splitterblutung: feine längliche Nagelbettblutung in Vergrößerung.",
          en: "Splinter haemorrhage: thin longitudinal nail bed bleed under magnification."
        },
        author: "Dptfhpwlf",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Splinter_hemorrhage_under_the_microscope.jpg"
      }
    },

    // ======================== SHAPE / SURFACE FINDINGS (9) ========================
    {
      id: "nail-pitting",
      group: "shape",
      title: {
        tr: "Tırnakta Çukurlaşma (Pitting)",
        de: "Tüpfelnägel (Pitting)",
        en: "Nail Pitting"
      },
      subtitle: {
        tr: "Tırnak plağı yüzeyinde toplu iğne başı benzeri çöküntüler",
        de: "Stecknadelkopfgroße Grübchen auf der Nagelplattenoberfläche",
        en: "Punctate pinpoint depressions on the dorsal nail plate surface"
      },
      definition: {
        tr: "Proksimal tırnak matriksindeki fokal parakeratoz odaklarının tırnak plağı yüzeye çıktığında dökülmesiyle oluşan küçük yüzeysel çukurlardır.",
        de: "Kleine oberflächliche Grübchen der Nagelplatte infolge fokaler Parakeratose in der proximalen Nagelmatrix, die beim Herauswachsen ausbrechen.",
        en: "Small punctate depressions in the dorsal nail plate caused by focal parakeratosis in the proximal nail matrix that sheds as the plate grows out."
      },
      typicalAppearance: {
        tr: "Psoriaziste genellikle derin, geniş ve düzensiz dağılımlı çukurlar; alopesi areatada daha sığ, ince ve geometrik/ızgara benzeri düzenli çukurlar; kronik ekzemada ise düzensiz, kaba çukurlar ve proksimal kıvrım inflamasyonu görülür.",
        de: "Bei Psoriasis meist tiefe, breite, unregelmäßig verteilte Tüpfel; bei Alopecia areata flacher, feiner und teils gitterförmig geordnet; bei Ekzem unregelmäßig und grob mit Entzündung des proximalen Falzes.",
        en: "Psoriasis typically produces deep, wide, randomly distributed pits; alopecia areata causes shallower, fine, often grid-like pits; chronic eczema produces coarse irregular pits with proximal fold inflammation."
      },
      onychodermoscopy: {
        tr: "Kuru (jel olmadan) dermoskopide tırnak yüzeyinde keskin sınırlı küçük çöküntüler ve içlerinde ince beyaz pullanma görülür. Psoriaziste eşlik eden yağ damlası yamaları, onikoliz ve proksimal kıvrımda genişlemiş kapillerler aranır.",
        de: "In der trockenen Dermatoskopie (ohne Gel) zeigen sich scharf begrenzte Grübchen mit feiner weißlicher Schuppung. Bei Psoriasis zusätzlich nach Ölflecken, Onycholyse und dilatierten Kapillaren suchen.",
        en: "Dry dermoscopy (without gel) highlights sharply outlined depressions with fine whitish scale. In psoriasis, look for associated oil-drop patches, onycholysis, and dilated proximal fold capillaries."
      },
      differentials: {
        tr: ["Tırnak psoriazisi (en sık patolojik neden)", "Alopesi areata", "Kronik el ekzeması / kontakt dermatit", "Reaktif artrit veya tırnak liken planusu", "Sağlıklı bireylerde izole birkaç yüzeyel çukur"],
        de: ["Nagelpsoriasis (häufigste pathologische Ursache)", "Alopecia areata", "Chronisches Handekzem / Kontaktdermatitis", "Reaktive Arthritis oder Nagellichen planus", "Vereinzelte physiologische Tüpfel bei Gesunden"],
        en: ["Nail psoriasis (most common pathological cause)", "Alopecia areata", "Chronic hand eczema / contact dermatitis", "Reactive arthritis or nail lichen planus", "Occasional isolated pits in healthy individuals"]
      },
      compareTable: {
        headers: {
          tr: ["Hastalık", "Çukur Özellikleri", "Eşlik Eden Klinik İpucu"],
          de: ["Erkrankung", "Tüpfel-Muster", "Klinischer Begleithinweis"],
          en: ["Condition", "Pit Characteristics", "Associated Clinical Clue"]
        },
        rows: [
          {
            tr: ["Psoriazis", "Derin, geniş, düzensiz", "Yağ damlası, onikoliz, deri plakları, artrit"],
            de: ["Psoriasis", "Tief, breit, unregelmäßig", "Ölflecken, Onycholyse, Hautplaques, Arthritis"],
            en: ["Psoriasis", "Deep, wide, irregular", "Oil-drop sign, onycholysis, skin plaques, arthritis"]
          },
          {
            tr: ["Alopesi areata", "Sığ, ince, düzenli/ızgara", "Saçlı deride yama tarzı dökülme, trakionişi"],
            de: ["Alopecia areata", "Flach, fein, oft gitterförmig", "Kreisrunder Haarausfall, Trachyonychie"],
            en: ["Alopecia areata", "Shallow, fine, geometric/grid", "Patchy scalp hair loss, trachyonychia"]
          },
          {
            tr: ["Ekzema / Dermatit", "Kaba, düzensiz", "Proksimal kıvrım kızarıklığı, kaşıntı, el dermatiti"],
            de: ["Ekzem / Dermatitis", "Grob, unregelmäßig", "Rötung am proximalen Falz, Juckreiz, Handekzem"],
            en: ["Eczema / Dermatitis", "Coarse, irregular", "Proximal fold erythema, itch, hand dermatitis"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Tipik pitting için biyopsi gerekmez. Eklem ağrısı/şişliği (psoriatik artrit taraması) veya yaşam kalitesini belirgin bozan yaygın tırnak psoriazisi varsa dermatoloji/romatoloji değerlendirmesi önerilir.",
        de: "Bei typischen Tüpfelnägeln ist keine Biopsie nötig. Bei Gelenkschmerzen/-schwellungen (Psoriasis-Arthritis-Screening) oder ausgeprägter Einschränkung dermatologische/rheumatologische Mitbeurteilung.",
        en: "Biopsy is unnecessary for typical pitting. Refer for dermatology/rheumatology assessment if joint pain or swelling suggests psoriatic arthritis or if nail psoriasis significantly impairs function."
      },
      management: {
        tr: "Altta yatan hastalığın (psoriazis, ekzema, alopesi areata) tedavisi esastır. Tırnak bakımında mekanik travmadan ve kütikül itmekten kaçınılır; hafif tırnak psoriazisinde topikal kortikosteroid/kalsipotriol kombinasyonları değerlendirilir.",
        de: "Behandlung der Grunderkrankung (Psoriasis, Ekzem, Alopecia areata). Mechanische Traumen und Maniküre der Kutikula vermeiden; bei begrenzter Nagelpsoriasis topische Steroid-/Calcipotriol-Präparate prüfen.",
        en: "Treat the underlying disorder (psoriasis, eczema, alopecia areata). Minimise nail trauma and cuticle manipulation; for limited nail psoriasis, consider topical corticosteroid/calcipotriol therapy."
      },
      patientExplanation: {
        tr: "Tırnak yüzeyindeki küçük toplu iğne başı gibi çukurlar tırnak kökündeki geçici bir inflamasyondan kaynaklanır ve en sık sedef hastalığı, saçkıran veya el ekzeması ile görülür.",
        de: "Kleine Grübchen auf dem Nagel entstehen durch eine leichte Entzündung an der Nagelwurzel und treten am häufigsten bei Psoriasis, kreisrundem Haarausfall oder Handekzemen auf.",
        en: "Tiny pinpoint dents on the nail surface reflect mild inflammation at the nail root, most commonly seen with psoriasis, alopecia areata, or hand eczema."
      },
      sourceIds: [1, 3, 6],
      image: null
    },
    {
      id: "beaus-lines",
      group: "shape",
      title: {
        tr: "Beau Çizgileri",
        de: "Beau-Linien",
        en: "Beau's Lines"
      },
      subtitle: {
        tr: "Tırnak plağını enine kesen çökük oluklar",
        de: "Querverlaufende Furchen über die gesamte Nagelplatte",
        en: "Transverse depressions running across the nail plate"
      },
      definition: {
        tr: "Tırnak matriksinin büyümesinin geçici olarak yavaşlaması veya durması sonucu tırnak plağında enine uzanan oluklardır. Proksimal kıvrımdan uzaklığı, tetikleyici olayın yaklaşık ne kadar zaman önce gerçekleştiğini gösterir (el tırnağı ~3 mm/ay).",
        de: "Querverlaufende Vertiefungen der Nagelplatte durch eine vorübergehende Wachstumshemmung der Nagelmatrix. Der Abstand vom proximalen Nagelfalz erlaubt eine grobe Datierung des Auslösers (Fingernagel ca. 3 mm/Monat).",
        en: "Transverse grooves across the nail plate caused by temporary arrest or slowing of nail matrix growth. Distance from the proximal fold estimates timing of the trigger (fingernails grow ~3 mm/month)."
      },
      typicalAppearance: {
        tr: "Çoklu tırnakta aynı seviyede enine oluklar sistemik bir olaya (yüksek ateşli enfeksiyon, ağır hastalık, kemoterapi, çinko eksikliği); tek tırnaktaki oluklar ise lokal travma, paronişi veya el ekzemasına işaret eder.",
        de: "Mehrere Nägel auf gleicher Höhe sprechen für einen systemischen Auslöser (fieberhafter Infekt, schwere Erkrankung, Chemotherapie); ein einzelner Nagel deutet auf lokales Trauma, Paronychie oder Ekzem hin.",
        en: "Grooves at the same level across multiple nails point to a systemic trigger (high fever, severe illness, chemotherapy); a groove on one digit suggests local trauma, paronychia, or focal dermatitis."
      },
      onychodermoscopy: {
        tr: "Kuru dermoskopide tırnak plağını yatay kesen, düzenli sınırlı oluk veya basamaklanma görülür. Tekrarlayan mikrotravmalarda (alışkanlık tiki deformitesi) orta hatta merdiven benzeri paralel oluklar seçilir.",
        de: "In der trockenen Dermatoskopie zeigt sich eine querverlaufende Furche oder Stufe. Bei wiederholter Manipulation (Habit-Tic-Deformität) finden sich zentral leiterartig gestaffelte Querfurchen.",
        en: "Dry dermoscopy demonstrates a horizontal groove or step-off across the plate. Repetitive picking (habit-tic deformity) produces stacked central washboard-like transverse ridges."
      },
      differentials: {
        tr: ["Sistemik stres / ağır ateşli hastalık sonrası Beau çizgileri", "Kemoterapi veya ilaç kaynaklı matriks duraklaması", "Onikomadezis (tam kat ayrılma ile ileri evre)", "Alışkanlık tiki deformitesi (genellikle başparmak orta hatta)", "Mees veya Muehrcke çizgileri (oluk değil, yalnızca renk değişikliği)"],
        de: ["Beau-Linien nach schwerem Infekt oder systemischem Stress", "Chemotherapie- oder medikamentenbedingter Wachstumsstopp", "Onychomadese (vollständige Ablösung als Maximalvariante)", "Habit-Tic-Deformität (typisch zentral am Daumen)", "Mees- oder Muehrcke-Linien (Farbveränderung ohne Furche)"],
        en: ["Post-febrile or systemic stress Beau's lines", "Chemotherapy or drug-induced matrix arrest", "Onychomadesis (full-thickness progression)", "Habit-tic deformity (typically central thumbnail)", "Mees or Muehrcke lines (colour bands without a groove)"]
      },
      compareTable: {
        headers: {
          tr: ["Bulgu", "Yüzeyde Oluk", "Tipik Dağılım"],
          de: ["Befund", "Fühlbare Furche", "Typische Verteilung"],
          en: ["Finding", "Palpable Groove", "Typical Distribution"]
        },
        rows: [
          {
            tr: ["Beau çizgileri", "Evet (kısmi kalınlıkta oluk)", "Çoklu (sistemik) veya tek (travma)"],
            de: ["Beau-Linien", "Ja (oberflächliche bis tiefe Furche)", "Multipel (systemisch) oder einzeln (Trauma)"],
            en: ["Beau's lines", "Yes (partial-thickness groove)", "Multiple (systemic) or single (trauma)"]
          },
          {
            tr: ["Onikomadezis", "Evet (tam kat bölünme/dökülme)", "Çocuklarda HFMD sonrası veya ağır stres"],
            de: ["Onychomadese", "Ja (vollständige Spaltung/Ablösung)", "Nach Hand-Fuß-Mund-Krankheit oder schwerem Stress"],
            en: ["Onychomadesis", "Yes (full-thickness separation)", "Post-HFMD in children or severe stress"]
          },
          {
            tr: ["Alışkanlık tiki", "Çoklu dar enine oluklar", "Genellikle bir/iki başparmak orta hat"],
            de: ["Habit-Tic-Deformität", "Viele enge Querfurchen", "Meist ein/beide Daumen zentral"],
            en: ["Habit-tic deformity", "Stacked narrow transverse ridges", "Usually one or both central thumbnails"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Biyopsi gerekmez. Tekrarlayan veya açıklanamayan çoklu tırnak oluklarında sistemik hastalık, periferik dolaşım bozukluğu veya ilaç maruziyeti gözden geçirilir.",
        de: "Keine Biopsie erforderlich. Bei wiederholten oder ungeklärten multiplen Furchen systemische Ursachen, Durchblutungsstörungen oder Medikamente prüfen.",
        en: "No biopsy is needed. Investigate systemic illness, peripheral ischaemia, or drug exposure if multiple-digit grooves recur without an obvious trigger."
      },
      management: {
        tr: "Spesifik tırnak tedavisi gerekmez; altta yatan tetikleyici düzeldiğinde oluk 4–6 ayda (ayak tırnaklarında 9–12 ayda) kendiliğinden uzayarak kaybolur. Alışkanlık tiki varsa kütikül bariyer koruma ve davranışsal destek yararlıdır.",
        de: "Keine spezifische Nageltherapie nötig; nach Wegfall des Auslösers wächst die Furche in 4–6 Monaten (Zehennägel 9–12 Monate) heraus. Bei Habit-Tic Schutz der Kutikula und Verhaltenshinweise.",
        en: "No specific nail treatment is required; once the trigger resolves, the groove grows out in 4–6 months (9–12 months for toenails). For habit-tic deformity, cuticle protection and habit-reversal strategies help."
      },
      patientExplanation: {
        tr: "Tırnaktaki enine oluklar, geçmişte yaşanan yüksek ateş, ağır hastalık veya darbe sırasında tırnak büyümesinin kısa süreli yavaşladığını gösterir. Yeni gelen tırnak normaldir ve oluk zamanla uzayarak kaybolur.",
        de: "Querrillen zeigen, dass das Nagelwachstum vor einiger Zeit etwa durch Fieber, Krankheit oder einen Stoß kurz gebremst war. Der nachwachsende Nagel ist normal und die Rille wächst von selbst heraus.",
        en: "Transverse grooves mark a past period when nail growth slowed temporarily due to fever, illness, or injury. The new nail growing behind it is healthy and the groove will grow out."
      },
      sourceIds: [1, 2, 3],
      image: {
        src: "assets/media/nails/beaus-lines.webp",
        alt: {
          tr: "Tırnak plağı boyunca enine uzanan belirgin Beau çizgisi oluğu",
          de: "Deutliche querverlaufende Beau-Linie über die Nagelplatte",
          en: "Prominent transverse Beau's line across the nail plate"
        },
        caption: {
          tr: "Beau çizgisi: geçici matriks büyüme duraklamasına bağlı enine tırnak oluğu.",
          de: "Beau-Linie: querverlaufende Nagelfurche nach vorübergehender Matrixhemmung.",
          en: "Beau's line: transverse nail groove following temporary matrix arrest."
        },
        author: "LynnMcCleary",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Beau%27s_lines.JPG"
      }
    },
    {
      id: "onychomadesis",
      group: "shape",
      title: {
        tr: "Onikomadezis",
        de: "Onychomadese",
        en: "Onychomadesis"
      },
      subtitle: {
        tr: "Tırnak plağının proksimalden tam kat ayrılıp dökülmesi",
        de: "Vollständige proximale Ablösung der Nagelplatte",
        en: "Full-thickness proximal separation and shedding of the nail plate"
      },
      definition: {
        tr: "Tırnak matriksinin aktivitesinin tam ve daha uzun süreli durması sonucu tırnak plağının proksimal kıvrım düzeyinden tam kat ayrılmasıdır; Beau çizgisinin en ileri formudur.",
        de: "Vollständige quere Abtrennung der Nagelplatte vom proximalen Nagelfalz infolge eines kompletten Wachstumsstopps der Matrix — Maximalvariante der Beau-Linie.",
        en: "Complete full-thickness separation of the nail plate from the proximal nail fold due to complete temporary arrest of matrix activity; the severe end of the Beau's line spectrum."
      },
      typicalAppearance: {
        tr: "Eski tırnak plağı proksimalden ayrılırken altında yeni, sağlıklı tırnak plağı belirmeye başlar. Çocuklarda el-ayak-ağız hastalığından (Coxsackie) 4–8 hafta sonra çoklu tırnakta ağrısız dökülme tipiktir.",
        de: "Die alte Nagelplatte löst sich proximal ab, während darunter bereits ein neuer Nagel nachwächst. Typisch bei Kindern 4–8 Wochen nach Hand-Fuß-Mund-Krankheit an mehreren Nägeln, meist schmerzlos.",
        en: "The old nail plate detaches proximally while a new plate emerges underneath. Classically occurs painlessly across multiple nails in children 4–8 weeks after hand-foot-and-mouth disease."
      },
      onychodermoscopy: {
        tr: "Proksimalde tırnak plağının tam kat kesintiye uğradığı boşluk ve altında ince, pürüzsüz yeni tırnak plağı seçilir; belirgin inflamasyon veya subungual kitle izlenmez.",
        de: "Vollständige proximale Spaltbildung mit sichtbarer glatter neuer Nagelplatte darunter; keine subunguale Raumforderung.",
        en: "Full-thickness proximal break in the nail plate with a smooth emerging new nail plate beneath and no underlying subungual mass."
      },
      differentials: {
        tr: ["El-ayak-ağız hastalığı (HFMD) veya viral enfeksiyon sonrası onikomadezis", "Şiddetli travma veya akut paronişi sonrası lokal dökülme", "İlaç/kemoterapi ilişkili onikomadezis (retinoidler, kemoterapötikler)", "Onikoliz (distalden başlar, proksimalden değil)", "Pemphigus vulgaris veya ağır büllöz dermatozlar"],
        de: ["Onychomadese nach Hand-Fuß-Mund-Krankheit oder Virusinfekt", "Lokale Ablösung nach Trauma oder akuter Paronychie", "Medikamenten-/chemotherapieassoziierte Onychomadese", "Onycholyse (beginnt distal, nicht proximal)", "Pemphigus vulgaris oder schwere bullöse Dermatosen"],
        en: ["Post-HFMD or post-viral onychomadesis", "Localised shedding after trauma or acute paronychia", "Drug- or chemotherapy-induced onychomadesis", "Onycholysis (starts distally, not proximally)", "Pemphigus vulgaris or severe bullous dermatoses"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Onikomadezis", "Onikoliz"],
          de: ["Merkmal", "Onychomadese", "Onycholyse"],
          en: ["Feature", "Onychomadesis", "Onycholysis"]
        },
        rows: [
          {
            tr: ["Ayrılma yönü", "Proksimalden (tırnak dibinden)", "Distal veya lateral kenardan"],
            de: ["Beginn der Ablösung", "Proximal (am Nagelfalz)", "Distal oder lateral"],
            en: ["Direction of lift", "Proximal (from nail fold)", "Distal or lateral free edge"]
          },
          {
            tr: ["Mekanizma", "Geçici tam matriks duraklaması", "Plak ile tırnak yatağı ayrılması"],
            de: ["Mechanismus", "Kompletter Matrix-Wachstumsstopp", "Ablösung der Platte vom Nagelbett"],
            en: ["Mechanism", "Complete temporary matrix arrest", "Separation of plate from nail bed"]
          },
          {
            tr: ["Sık tetikleyici", "HFMD, yüksek ateş, kemoterapi, travma", "Travma, psoriazis, onikomikoz, nem"],
            de: ["Häufige Auslöser", "HFMD, Fieber, Chemotherapie, Trauma", "Trauma, Psoriasis, Onychomykose, Nässe"],
            en: ["Common triggers", "HFMD, high fever, chemotherapy, trauma", "Trauma, psoriasis, onychomycosis, wet work"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Biyopsi gerekmez. Yeni tırnak plağı gelişmiyorsa, ağrılı bül/erozyon veya tekrarlayan açıklanamayan atak varsa dermatoloji değerlendirmesi önerilir.",
        de: "Keine Biopsie erforderlich. Bei ausbleibendem Nachwachsen, schmerzhaften Blasen/Erosionen oder ungeklärten Rezidiven dermatologische Vorstellung.",
        en: "No biopsy needed. Refer to dermatology if regrowth fails, painful blistering/erosions are present, or unexplained episodes recur."
      },
      management: {
        tr: "Kendini sınırlayan bir süreçtir; gevşeyen tırnak çekilip koparılmamalı, takılmaması için kısa tutulup gerekirse koruyucu bantla sarılmalıdır. Yeni tırnak çoğunlukla iz bırakmadan uzar.",
        de: "Selbstlimitierender Verlauf; lockere Platte nicht abreißen, sondern kurz halten und gegen Hängenbleiben schützen. Der neue Nagel wächst meist vollständig normal nach.",
        en: "Self-limiting condition; avoid pulling off the loose plate—keep it trimmed smooth and protected from snagging. Regrowth is usually complete without scarring."
      },
      patientExplanation: {
        tr: "Tırnağın dipten ayrılıp düşmesi korkutucu görünse de çoğu zaman haftalar önce geçirilen bir enfeksiyon veya darbe sonrası geçici bir yenilenmedir. Altından gelen yeni tırnak genellikle tamamen normal uzar.",
        de: "Auch wenn das Ablösen eines Nagels von der Wurzel her erschreckend wirkt, handelt es sich meist um eine vorübergehende Folge eines früheren Infekts oder Stoßes. Der neue Nagel wächst in der Regel gesund nach.",
        en: "Although nail shedding from the base looks alarming, it is usually a temporary response to an earlier infection or injury. The new nail underneath typically grows back normally."
      },
      sourceIds: [1, 2, 3],
      image: {
        src: "assets/media/nails/onychomadesis.webp",
        alt: {
          tr: "Tırnak plağının proksimalden tam kat ayrıldığı onikomadezis görünümü",
          de: "Onychomadese mit vollständiger proximaler Ablösung der Nagelplatte",
          en: "Onychomadesis showing full-thickness proximal nail plate separation"
        },
        caption: {
          tr: "Onikomadezis: proksimalden tam kat ayrılan eski plak ve altta yeni tırnak.",
          de: "Onychomadese: proximale Ablösung der alten Platte über nachwachsendem Nagel.",
          en: "Onychomadesis: proximal separation of the old plate over emerging new nail."
        },
        author: "Gzzz",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Onychomadesis.jpg"
      }
    },
    {
      id: "onycholysis",
      group: "shape",
      title: {
        tr: "Onikoliz",
        de: "Onycholyse",
        en: "Onycholysis"
      },
      subtitle: {
        tr: "Tırnak plağının distal veya lateralden tırnak yatağından ayrılması",
        de: "Distale oder laterale Ablösung der Nagelplatte vom Nagelbett",
        en: "Distal or lateral separation of the nail plate from the nail bed"
      },
      definition: {
        tr: "Tırnak plağının distal veya yan kenarlardan başlayarak alttaki tırnak yatağından ayrılmasıdır. Araya hava girmesi nedeniyle ayrılan alan beyaz-opak görünür; sekonder Pseudomonas veya Candida kolonizasyonuna yatkındır.",
        de: "Ablösung der Nagelplatte vom Nagelbett ausgehend vom distalen oder seitlichen Rand. Durch Lufteinschluss wirkt das Areal weiß-opak; begünstigt sekundäre Besiedlung mit Pseudomonas oder Candida.",
        en: "Separation of the nail plate from the underlying nail bed starting at the distal or lateral free edge. Trapped air makes the lifted area appear opaque white and predisposes to secondary Pseudomonas or Candida colonisation."
      },
      typicalAppearance: {
        tr: "Serbest kenardan proksimale doğru ilerleyen beyaz veya sarımsı opak alan. Travmatik olgularda sınır düzdür; psoriaziste proksimalde eritemli bir kenar ve yağ damlası eşlik edebilir; onikomikozda sınır tırtıklı ve subungual debris belirgindir.",
        de: "Weiß-opakes oder gelbliches Areal vom freien Rand nach proximal. Bei Trauma meist glatter Rand; bei Psoriasis oft erythematöser Saum und Ölfleck; bei Onychomykose gezackter Rand mit subungualer Hyperkeratose.",
        en: "White or yellowish opaque area extending proximally from the free edge. Traumatic cases show a smooth linear border; psoriasis often adds an erythematous rim and oil-drop sign; onychomycosis shows a jagged border with subungual debris."
      },
      onychodermoscopy: {
        tr: "Travmatik onikolizde düzgün, doğrusal proksimal sınır ve debris yokluğu. Onikomikozda proksimale uzanan sarı-beyaz sivri çıkıntılar ('jagged edge' / tırtıklı sınır). Psoriaziste proksimal sınır boyunca ince kırmızı-turuncu bant.",
        de: "Traumatische Onycholyse: glatte lineare Grenze ohne Debris. Onychomykose: gezackte gelb-weiße Ausläufer nach proximal ('Jagged Edge'). Psoriasis: feiner rötlich-oranger Saum entlang der Ablösungsgrenze.",
        en: "Traumatic onycholysis: smooth linear proximal border without debris. Onychomycosis: jagged proximal border with yellow-white spikes. Psoriasis: thin erythematous-orange border along the proximal margin."
      },
      differentials: {
        tr: ["Mekanik travma / sık manikür / uzun tırnak kaldıraç etkisi", "Onikomikoz (özellikle DLSO)", "Tırnak psoriazisi", "İlaç ilişkili foto-onikoliz (doksisiklin, florokinolon, taksanlar)", "Hipertiroidi (Plummer tırnakları) veya tek tırnakta subungual tümör (SCC)"],
        de: ["Mechanisches Trauma / Maniküre / Hebelwirkung langer Nägel", "Onychomykose (v. a. DLSO)", "Nagelpsoriasis", "Medikamentöse Photoonycholyse (Doxycyclin, Fluorchinolone, Taxane)", "Hyperthyreose (Plummer-Nägel) oder Einzelnageltumor (SCC)"],
        en: ["Mechanical trauma / aggressive manicure / long-nail leverage", "Onychomycosis (especially DLSO)", "Nail psoriasis", "Drug-induced photo-onycholysis (doxycycline, fluoroquinolones, taxanes)", "Hyperthyroidism (Plummer nails) or focal subungual tumour (SCC)"]
      },
      compareTable: {
        headers: {
          tr: ["Neden", "Proksimal Sınır (Dermoskopi)", "Subungual Debris"],
          de: ["Ursache", "Proximaler Rand (Dermatoskopie)", "Subungualer Debris"],
          en: ["Cause", "Proximal Border (Dermoscopy)", "Subungual Debris"]
        },
        rows: [
          {
            tr: ["Travma / Nem", "Düz, keskin çizgi", "Yok veya minimal"],
            de: ["Trauma / Feuchte", "Glatt, linear", "Fehlt oder minimal"],
            en: ["Trauma / Wet work", "Smooth, linear", "Absent or minimal"]
          },
          {
            tr: ["Onikomikoz", "Tırtıklı, sarı-beyaz sivri uzantılar", "Belirgin, ufalanan"],
            de: ["Onychomykose", "Gezackt mit gelb-weißen Spitzen", "Ausgeprägt, krümelig"],
            en: ["Onychomycosis", "Jagged with yellow-white spikes", "Prominent, crumbly"]
          },
          {
            tr: ["Psoriazis", "İnce kırmızı-turuncu kenar", "Orta düzeyde + yağ damlası"],
            de: ["Psoriasis", "Schmaler rot-oranger Saum", "Mäßig + Ölflecken"],
            en: ["Psoriasis", "Thin erythematous-orange rim", "Moderate + oil-drop sign"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Tek tırnakta tedaviye yanıtsız, ağrılı veya kanamalı lokalize onikolizde tırnak yatağı SCC/Bowen veya amelanotik melanomu dışlamak için biyopsi değerlendirilmelidir. Çoklu ani onikolizde ilaç (foto-onikoliz) ve tiroid öyküsü sorgulanır.",
        de: "Bei therapierefraktärer, schmerzhafter oder blutender Einzelnagel-Onycholyse Biopsie zum Ausschluss eines SCC/Morbus Bowen oder amelanotischen Melanoms erwägen. Bei akutem Mehrnagelbefall Medikamente und Schilddrüse prüfen.",
        en: "Consider nail bed biopsy for refractory, painful, or bleeding single-digit onycholysis to exclude SCC/Bowen or amelanotic melanoma. For sudden multi-digit lifting, review phototoxic drugs and thyroid status."
      },
      management: {
        tr: "Ayrılan tırnak kısmı kısa kesilir, tırnak altı sivri aletle temizlenmez, ıslak işlerde pamuk astarlı eldiven kullanılır. Mikoloji pozitifse antifungal, psoriazis varsa antiinflamatuvar tedavi eklenir; yeniden yapışma ancak yeni tırnak uzadıkça gerçekleşir.",
        de: "Abgelösten Nagelanteil kurz halten, nicht unter dem Nagel kratzen, bei Feuchtarbeit Schutzhandschuhe tragen. Bei positiver Mykologie Antimykotika, bei Psoriasis antientzündliche Therapie; vollständige Anlage erst mit dem Nachwachsen.",
        en: "Trim the lifted plate short, avoid digging underneath the nail, and protect hands from wet work with gloves. Treat confirmed fungus or psoriasis; reattachment occurs only as new nail grows out."
      },
      patientExplanation: {
        tr: "Onikoliz, tırnağın alttaki deriden ayrılmasıdır; araya hava girdiği için beyaz görünür. Ayrılan kısmı kısa tutup kuru bırakmak ve altını kurcalamamak iyileşmenin en önemli adımıdır.",
        de: "Bei einer Onycholyse löst sich der Nagel vorne vom Nagelbett und wirkt durch Luft darunter weiß. Kurzhalten, Trockenhalten und kein Kratzen unter dem Nagel sind die wichtigsten Maßnahmen.",
        en: "Onycholysis means the nail has lifted off the nail bed, looking white because of air underneath. Keeping it trimmed short, dry, and avoiding picking underneath are essential for recovery."
      },
      sourceIds: [1, 3, 6, 7],
      image: {
        src: "assets/media/nails/onycholysis.webp",
        alt: {
          tr: "Tırnak plağının distalden ayrıldığı beyaz opak onikoliz alanı",
          de: "Onycholyse mit weiß-opaker distaler Ablösung der Nagelplatte",
          en: "Onycholysis showing opaque white distal separation of the nail plate"
        },
        caption: {
          tr: "Onikoliz: distal serbest kenardan proksimale uzanan tırnak plağı ayrılması.",
          de: "Onycholyse: Ablösung der Nagelplatte vom distalen freien Rand nach proximal.",
          en: "Onycholysis: separation of the nail plate extending proximally from the free edge."
        },
        author: "Alborz Fallah",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Onycholysis.jpg"
      }
    },
    {
      id: "koilonychia",
      group: "shape",
      title: {
        tr: "Koilonişi (Kaşık Tırnak)",
        de: "Koilonychie (Löffelnägel)",
        en: "Koilonychia (Spoon Nails)"
      },
      subtitle: {
        tr: "İnce, ortası çökük ve kenarları yukarı kalkık içbükey tırnak",
        de: "Dünne, zentral eingedellte Nägel mit hochgebogenen Rändern",
        en: "Thin, centrally concave nails with everted edges"
      },
      definition: {
        tr: "Normal dışbükey kurvatürünü kaybederek kaşık gibi içbükey hâle gelen, ince ve yumuşak tırnak plağı deformitesidir.",
        de: "Verlust der normalen konvexen Nagelwölbung zugunsten einer dünnen, zentral konkav eingedellten, löffelförmigen Nagelplatte.",
        en: "Loss of the normal convex nail curvature resulting in a thin, flattened or centrally concave, spoon-shaped nail plate."
      },
      typicalAppearance: {
        tr: "Üzerine bir damla su konduğunda akmadan durabilecek kadar içbükeyleşmiş ince tırnaklar. Yenidoğan ve küçük çocuklarda ayak başparmağında fizyolojik ve geçici olabilir; erişkinde demir eksikliği veya mesleki nem/kimyasal maruziyeti araştırılır.",
        de: "Konkave, dünne Nagelplatten, auf denen ein Wassertropfen stehen bleiben kann. Bei Säuglingen an den Großzehen oft physiologisch und vorübergehend; bei Erwachsenen an Eisenmangel oder berufliche Feucht-/Chemikalienbelastung denken.",
        en: "Thin concave plates that can hold a drop of water. Often physiological and transient on infant great toenails; in adults, evaluate for iron deficiency or occupational wet/chemical exposure."
      },
      onychodermoscopy: {
        tr: "İncelmiş, içbükey profilli tırnak plağı, eşlik edebilen distal katmanlaşma (onikoşizi) ve hafif uzunlamasına çizgilenme; subungual kitle veya inflamatuvar yağ damlası görülmez.",
        de: "Ausgedünnte, konkav profilierte Nagelplatte, teils mit distaler Onychoschisis und feinen Längsrillen; keine subunguale Raumforderung.",
        en: "Thinned, concave plate profile sometimes accompanied by distal lamellar splitting (onychoschizia) and fine ridging without subungual mass."
      },
      differentials: {
        tr: ["Demir eksikliği anemisi (klasik sistemik neden)", "Mesleki nem, deterjan veya solvent maruziyeti", "Fizyolojik infantil koilonişi (kendiliğinden düzelir)", "Hemokromatoz, tiroid hastalıkları, malnütrisyon", "Tırnak psoriazisi veya liken planusa ikincil plak incelmesi"],
        de: ["Eisenmangelanämie (klassische systemische Ursache)", "Berufliche Feucht-, Detergenzien- oder Lösungsmittelbelastung", "Physiologische infantile Koilonychie (selbstlimitierend)", "Hämochromatose, Schilddrüsenerkrankungen, Mangelernährung", "Sekundäre Plattenverdünnung bei Psoriasis oder Lichen planus"],
        en: ["Iron deficiency anaemia (classic systemic cause)", "Occupational wet work, detergents, or solvents", "Physiological infantile koilonychia (self-resolving)", "Haemochromatosis, thyroid disease, malnutrition", "Secondary plate thinning in psoriasis or lichen planus"]
      },
      compareTable: {
        headers: {
          tr: ["Olasılık", "Yaş / Öykü", "Öncelikli Tetkik"],
          de: ["Ursache", "Alter / Anamnese", "Vorrangige Abklärung"],
          en: ["Cause", "Age / History", "Priority Check"]
        },
        rows: [
          {
            tr: ["Demir eksikliği", "Erişkin, halsizlik, solukluk", "Tam kan sayımı + ferritin"],
            de: ["Eisenmangel", "Erwachsene, Müdigkeit, Blässe", "Blutbild + Ferritin"],
            en: ["Iron deficiency", "Adult, fatigue, pallor", "CBC + serum ferritin"]
          },
          {
            tr: ["Mesleki / Kimyasal", "Sık su, deterjan, yağ/solvent", "Maruziyet öyküsü + bariyer koruma"],
            de: ["Beruflich / Chemisch", "Häufig Wasser, Reinigungsmittel, Öle", "Expositionsanamnese + Handschutz"],
            en: ["Occupational / Chemical", "Frequent water, detergents, oils", "Exposure history + barrier protection"]
          },
          {
            tr: ["İnfantil fizyolojik", "Bebek/küçük çocuk, ayak başparmağı", "Tetkik gerekmez; izlem"],
            de: ["Infantil physiologisch", "Säugling/Kleinkind, Großzehen", "Keine Diagnostik; Verlaufskontrolle"],
            en: ["Infantile physiological", "Infant/toddler, great toenails", "No work-up; reassure and observe"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Biyopsi gerekmez. Erişkinde yeni gelişen koilonişide tam kan sayımı, ferritin ve gerekirse tiroid/demir metabolizması incelemesi için dahiliye/aile hekimliği değerlendirmesi uygundur.",
        de: "Keine Biopsie nötig. Bei neu aufgetretener Koilonychie im Erwachsenenalter hausärztlich-internistische Laborabklärung (Blutbild, Ferritin, ggf. Schilddrüse).",
        en: "No biopsy required. Adult-onset koilonychia warrants primary care or internal medicine lab evaluation (CBC, ferritin, and thyroid/iron studies as indicated)."
      },
      management: {
        tr: "Demir eksikliği saptanırsa altta yatan kanama/emilim nedeni araştırılıp replasman yapılır; tırnak şekli 4–6 ayda düzelir. Nem/kimyasal temasında koruyucu eldiven ve düzenli nemlendirici önerilir.",
        de: "Bei Eisenmangel Ursache klären und substituieren; die Nagelform normalisiert sich in 4–6 Monaten. Bei Feucht-/Chemikalienkontakt Handschuhe und regelmäßige Pflege.",
        en: "If iron deficiency is found, investigate the source and replenish iron; nail contour normalises over 4–6 months. Use protective gloves and emollients for wet/chemical exposure."
      },
      patientExplanation: {
        tr: "Tırnakların kaşık gibi içe çökükleşmesi erişkinlerde demir eksikliği veya sık kimyasal/su temasına bağlı olabilir. Basit bir kan testiyle demir düzeyine bakılması yararlıdır.",
        de: "Löffelförmig eingedellte Nägel können bei Erwachsenen auf Eisenmangel oder häufigen Kontakt mit Wasser und Reinigungsmitteln hinweisen. Eine einfache Blutuntersuchung (u. a. Ferritin) hilft bei der Klärung.",
        en: "Spoon-shaped nails in adults can signal iron deficiency or frequent exposure to water and harsh chemicals. A simple blood test for iron stores helps identify the cause."
      },
      sourceIds: [1, 2],
      image: {
        src: "assets/media/nails/koilonychia.webp",
        alt: {
          tr: "Demir eksikliği anemisinde içbükey kaşık tırnak (koilonişi) görünümü",
          de: "Konkave Löffelnägel (Koilonychie) bei Eisenmangelanämie",
          en: "Concave spoon nails (koilonychia) in iron deficiency anaemia"
        },
        caption: {
          tr: "Koilonişi (kaşık tırnak): ince ve ortası içbükey tırnak plağı.",
          de: "Koilonychie (Löffelnägel): dünne, zentral konkave Nagelplatte.",
          en: "Koilonychia (spoon nails): thin, centrally concave nail plate."
        },
        author: "CHeitz",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Koilonychia_iron_deficiency_anemia.jpg"
      }
    },
    {
      id: "nail-clubbing",
      group: "shape",
      title: {
        tr: "Çomak Parmak (Clubbing)",
        de: "Uhrglasnägel (Trommelschlegelfinger)",
        en: "Digital Clubbing"
      },
      subtitle: {
        tr: "Saat camı tırnak, Lovibond açısının >180° olması ve distal falanks genişlemesi",
        de: "Uhrglasförmige Nagelwölbung, Lovibond-Winkel > 180° und aufgetriebene Endglieder",
        en: "Watch-glass nail curvature, Lovibond angle >180°, and bulbous distal phalanx"
      },
      definition: {
        tr: "Distal falanks yumuşak dokusunun ve tırnak yatağı bağ dokusunun proliferasyonu ile tırnak plağının hem enine hem boyuna aşırı dışbükeyleşmesi, Lovibond açısının 180°'yi aşması ve Schamroth penceresinin kaybolmasıdır.",
        de: "Bindegewebsvermehrung im Endglied mit verstärkter Längs- und Querwölbung der Nagelplatte (Uhrglasnägel), Verstreichen des Lovibond-Winkels (> 180°) und Verlust des Schamroth-Fensters.",
        en: "Soft-tissue proliferation of the distal phalanx causing excessive longitudinal and transverse nail curvature, loss of the Lovibond angle (>180°), and obliteration of the Schamroth diamond window."
      },
      typicalAppearance: {
        tr: "İki işaret parmağının tırnak sırtları birleştirildiğinde normalde görülen elmas şeklindeki aralık (Schamroth bulgusu) kaybolur; proksimal tırnak kıvrımı palpe edildiğinde süngerimsi/dalgalanan kıvamdadır. Genellikle simetrik ve ağrısızdır.",
        de: "Beim Aneinanderlegen der Nagelrücken beider Zeigefinger verschwindet der rautenförmige Spalt (Schamroth-Zeichen); der proximale Falz tastet sich schwammig. Meist symmetrisch und schmerzlos.",
        en: "Apposing the dorsal surfaces of both index nails obliterates the normal diamond window (Schamroth sign); the nail bed feels spongy on palpation. Usually symmetric and painless."
      },
      onychodermoscopy: {
        tr: "Yandan bakışta artmış boyuna dışbükeylik ve düzleşmiş proksimal kıvrım açısı izlenir. Onikodermoskopide plak yapısı normaldir; inflamasyon veya mantar bulgusu yoktur.",
        de: "Im Profil stark konvexe Längswölbung und verstrichener proximaler Falzwinkel; die Nagelplattenstruktur selbst ist unauffällig.",
        en: "Side profile shows marked longitudinal convexity and flattened proximal fold angle; the nail plate surface itself is typically intact."
      },
      differentials: {
        tr: ["Kronik akciğer hastalıkları (akciğer kanseri, bronşiektazi, interstisyel akciğer hastalığı)", "Siyanotik konjenital kalp hastalığı / infektif endokardit", "İnflamatuvar barsak hastalığı veya karaciğer sirozu", "Ailesel / idiyopatik primer clubbing", "Psödoclubbing (hiperparatiroidi akro-osteolizi veya distal falanks tümörü — Lovibond açısı korunur)"],
        de: ["Chronische Lungenerkrankungen (Bronchialkarzinom, Bronchiektasen, Lungenfibrose)", "Zyanotische Herzfehler / infektiöse Endokarditis", "Chronisch-entzündliche Darmerkrankungen oder Leberzirrhose", "Familiäre / idiopathische primäre Form", "Pseudoclubbing (z. B. Hyperparathyreoidismus — Lovibond-Winkel erhalten)"],
        en: ["Chronic pulmonary disease (lung cancer, bronchiectasis, interstitial lung disease)", "Cyanotic congenital heart disease / infective endocarditis", "Inflammatory bowel disease or hepatic cirrhosis", "Familial / idiopathic primary clubbing", "Pseudoclubbing (e.g. hyperparathyroidism — Lovibond angle preserved)"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Gerçek Çomak Parmak", "Psödoclubbing"],
          de: ["Merkmal", "Echte Trommelschlegelfinger", "Pseudoclubbing"],
          en: ["Feature", "True Clubbing", "Pseudoclubbing"]
        },
        rows: [
          {
            tr: ["Lovibond açısı", "> 180° (düzleşmiş/ters)", "< 180° (korunmuş)"],
            de: ["Lovibond-Winkel", "> 180° (verstrichen)", "< 180° (erhalten)"],
            en: ["Lovibond angle", "> 180° (obliterated)", "< 180° (preserved)"]
          },
          {
            tr: ["Dağılım", "Genellikle simetrik tüm parmaklar", "Sıklıkla asimetrik / az parmak"],
            de: ["Verteilung", "Meist symmetrisch alle Finger", "Oft asymmetrisch / einzelne Finger"],
            en: ["Distribution", "Usually symmetric all digits", "Often asymmetric / few digits"]
          },
          {
            tr: ["Öncelikli neden", "Kardiyopulmoner / GI sistemik", "Akro-osteoliz, subungual kitle"],
            de: ["Hauptursache", "Kardiopulmonal / gastrointestinal", "Akroosteolyse, lokale Raumforderung"],
            en: ["Primary cause", "Cardiopulmonary / GI systemic", "Acro-osteolysis, focal mass"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Tırnak biyopsisi endike değildir. Yeni gelişen edinilmiş çomak parmak, özellikle sigara öyküsü, nefes darlığı, öksürük veya kilo kaybı varsa göğüs hastalıkları/dahiliye tarafından akciğer grafisi ve kardiyopulmoner değerlendirme gerektirir.",
        de: "Keine Nagelbiopsie. Neu aufgetretene erworbene Trommelschlegelfinger — besonders bei Rauchern, Dyspnoe, Husten oder Gewichtsverlust — erfordern eine internistisch-pneumologische Abklärung (inkl. Thoraxbildgebung).",
        en: "Nail biopsy is not indicated. Newly acquired digital clubbing—especially with smoking history, dyspnoea, cough, or weight loss—requires internal medicine/pulmonary evaluation including chest imaging."
      },
      management: {
        tr: "Yönetim tamamen altta yatan kardiyopulmoner, gastrointestinal veya sistemik nedenin saptanıp tedavi edilmesine odaklanır; ailesel/idiyopatik olgular yalnızca izlenir.",
        de: "Die Behandlung richtet sich ausschließlich nach der zugrunde liegenden kardiopulmonalen, gastrointestinalen oder systemischen Erkrankung; familiäre Formen bedürfen keiner Therapie.",
        en: "Management centres entirely on identifying and treating the underlying cardiopulmonary, gastrointestinal, or systemic disorder; benign familial forms require no treatment."
      },
      patientExplanation: {
        tr: "Parmak uçlarının genişlemesi ve tırnakların saat camı gibi bombelenmesi tırnağın kendi hastalığından çok akciğer, kalp veya sindirim sistemine ilişkin bir bulgu olabilir; bu nedenle genel dahili değerlendirme önerilir.",
        de: "Uhrglasförmige Nägel und verdickte Fingerkuppen sind meist keine eigene Nagelerkrankung, sondern ein Hinweis auf mögliche Lungen-, Herz- oder Magen-Darm-Ursachen, die ärztlich abgeklärt werden sollten.",
        en: "Rounded watch-glass nails and widened fingertips are usually not a nail disease itself, but a sign that warrants checking lung, heart, or digestive health."
      },
      sourceIds: [1, 2],
      image: {
        src: "assets/media/nails/nail-clubbing.webp",
        alt: {
          tr: "Saat camı şeklinde dışbükey tırnaklar ve genişlemiş parmak uçları (çomak parmak)",
          de: "Uhrglasnägel und Trommelschlegelfinger mit stark konvexer Nagelwölbung",
          en: "Digital clubbing with watch-glass nail convexity and bulbous distal phalanges"
        },
        caption: {
          tr: "Çomak parmak (clubbing): artmış boyuna kurvatür ve distal falanks genişlemesi.",
          de: "Uhrglasnägel (Trommelschlegelfinger): verstärkte Längswölbung und aufgetriebene Endglieder.",
          en: "Digital clubbing: pronounced longitudinal curvature and bulbous distal phalanges."
        },
        author: "Desherinka",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Dedos_con_acropaquia.jpg"
      }
    },
    {
      id: "trachyonychia",
      group: "shape",
      title: {
        tr: "Trakionişi (Zımpara Tırnak)",
        de: "Trachyonychie (Sandpapiernägel)",
        en: "Trachyonychia (Sandpaper Nails)"
      },
      subtitle: {
        tr: "Mat, pürüzlü, ince uzunlamasına çizgili zımpara benzeri tırnak yüzeyi",
        de: "Matte, raue, fein längsgeriffelte Nageloberfläche wie Sandpapier",
        en: "Dull, rough nail plate with excessive longitudinal ridging"
      },
      definition: {
        tr: "Proksimal tırnak matriksindeki yüzeyel inflamasyona bağlı olarak tırnak plağının parlaklığını yitirmesi, incelmesi ve zımpara kağıdı gibi pürüzlü uzunlamasına çizgilenme göstermesidir. Tüm 20 tırnağı tuttuğunda 'yirmi tırnak distrofisi' adını alır.",
        de: "Oberflächliche Entzündung der proximalen Nagelmatrix mit Verlust des Glanzes, Ausdünnung und sandpapierartiger feiner Längsriffelung. Bei Befall aller 20 Nägel spricht man von Twenty-Nail-Dystrophie.",
        en: "Superficial proximal nail matrix inflammation causing loss of lustre, thinning, and rough sandpaper-like longitudinal ridging. When all 20 nails are involved, it is termed twenty-nail dystrophy."
      },
      typicalAppearance: {
        tr: "Opak formda (daha ağır) tırnaklar mat, kaba ve kırılgan; parlak formda ise ince, yüzeyel uzunlamasına çizgiler ve küçük düzenli çukurlar görülür. Genellikle ağrısızdır ve skar (pterijium) bırakmaz.",
        de: "Die opake Form zeigt matte, raue, brüchige Platten; die glänzende Form feine oberflächliche Längsrillen und kleine Grübchen. Meist schmerzlos und ohne Vernarbung (kein Pterygium).",
        en: "The opaque variant shows dull, rough, brittle plates; the shiny variant shows fine superficial ridging and small pits. Typically painless and non-scarring (no pterygium)."
      },
      onychodermoscopy: {
        tr: "Kuru dermoskopide tırnak yüzeyi boyunca çok ince, sık paralel uzunlamasına çizgiler, yüzeyel skuam ve parlak formda geometrik küçük çukurlar izlenir. Skatrisyel pterijium bulunmaz.",
        de: "In der trockenen Dermatoskopie feine, dicht stehende Längsrillen mit oberflächlicher Schuppung sowie teils geordneten Grübchen; kein narbiges Pterygium.",
        en: "Dry dermoscopy reveals dense, fine longitudinal ridging, surface scaling, and sometimes geometric small pits without scarring pterygium."
      },
      differentials: {
        tr: ["Alopesi areata (en sık ilişkili durum, özellikle çocuklarda)", "Tırnak liken planusu (pterijium/skar riski açısından ayırıcı)", "Tırnak psoriazisi", "Atopik dermatit / kronik el ekzeması", "İdiyopatik izole trakionişi"],
        de: ["Alopecia areata (häufigste Assoziation, v. a. bei Kindern)", "Nagellichen planus (Abgrenzung wegen Narbenrisiko)", "Nagelpsoriasis", "Atopische Dermatitis / chronisches Handekzem", "Idiopathische isolierte Trachyonychie"],
        en: ["Alopecia areata (most frequent association, especially in children)", "Nail lichen planus (important to distinguish due to scarring risk)", "Nail psoriasis", "Atopic dermatitis / chronic hand eczema", "Idiopathic isolated trachyonychia"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Trakionişi (Klasik)", "Skatrisyel Liken Planus"],
          de: ["Merkmal", "Trachyonychie (klassisch)", "Vernarbender Lichen planus"],
          en: ["Feature", "Trachyonychia (Classic)", "Scarring Lichen Planus"]
        },
        rows: [
          {
            tr: ["Skar / Pterijium", "Yok (non-skatrisyel)", "Dorsal pterijium ve kalıcı plak kaybı riski"],
            de: ["Vernenarbung / Pterygium", "Fehlt (nicht vernarbend)", "Dorsales Pterygium und dauerhafter Nagelverlust möglich"],
            en: ["Scarring / Pterygium", "Absent (non-scarring)", "Risk of dorsal pterygium and permanent anonychia"]
          },
          {
            tr: ["Seyir", "Özellikle çocuklarda spontan düzelebilir", "Erken tedavi edilmezse ilerleyici"],
            de: ["Verlauf", "Besonders bei Kindern oft spontane Besserung", "Ohne frühe Therapie progredient"],
            en: ["Course", "Often improves spontaneously, especially in children", "Progressive if not treated early"]
          },
          {
            tr: ["Yaklaşım", "Sıklıkla konservatif bakım / izlem", "Dermatoloji sevki ve aktif antiinflamatuvar tedavi"],
            de: ["Vorgehen", "Häufig konservative Pflege / Beobachtung", "Dermatologische Überweisung und aktive Therapie"],
            en: ["Approach", "Often conservative care / observation", "Dermatology referral and active anti-inflammatory therapy"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Klasik izole trakionişide rutin biyopsi önerilmez (benign ve skarsız seyir). Ancak tırnak plağında incelme ile birlikte dorsal pterijium, ağrı veya hızla ilerleyen tırnak kaybı varsa skatrisyel liken planusu dışlamak için dermatoloji sevki gerekir.",
        de: "Bei typischer isolierter Trachyonychie ist keine Routinebiopsie nötig. Bei drohendem dorsalem Pterygium, Schmerzen oder raschem Plattenverlust dermatologische Überweisung zum Ausschluss eines vernarbenden Lichen planus.",
        en: "Routine biopsy is not recommended for classic isolated trachyonychia. Refer to dermatology if dorsal pterygium, pain, or progressive plate loss suggests scarring lichen planus."
      },
      management: {
        tr: "Çocuklarda ve hafif olgularda güvence verme, düzenli nemlendirme ve travmadan korunma çoğu zaman yeterlidir (spontan düzelme sıktır). Erişkinde kozmetik/fonksiyonel sıkıntı belirginse topikal kortikosteroid veya dermatoloji eşliğinde lokal tedaviler tartışılabilir.",
        de: "Bei Kindern und milden Verläufen reichen meist Aufklärung, regelmäßige Pflege und Traumaschutz (Spontanbesserung häufig). Bei starker Beeinträchtigung im Erwachsenenalter können topische Steroide erwogen werden.",
        en: "In children and mild cases, reassurance, emollients, and trauma protection are often sufficient (spontaneous improvement is common). In adults with marked distress, topical corticosteroids or specialist options may be discussed."
      },
      patientExplanation: {
        tr: "Zımpara tırnak, tırnak kökündeki yüzeyel bir inflamasyona bağlı pürüzlü görünümdür; kalıcı hasar bırakmaz ve özellikle çocuklarda zamanla kendiliğinden düzelebilir.",
        de: "Sandpapiernägel beruhen auf einer oberflächlichen Entzündung der Nagelwurzel; sie hinterlassen keine Narben und bessern sich besonders bei Kindern häufig von selbst.",
        en: "Sandpaper nails reflect superficial inflammation at the nail root; they do not cause permanent scarring and often improve on their own, especially in children."
      },
      sourceIds: [1, 8, 9],
      image: null
    },
    {
      id: "onychoschizia",
      group: "shape",
      title: {
        tr: "Onikoşizi (Tırnak Katmanlaşması)",
        de: "Onychoschisis (Lamelläre Nagelsplitterung)",
        en: "Onychoschizia (Lamellar Splitting)"
      },
      subtitle: {
        tr: "Tırnak serbest kenarının yatay katmanlar hâlinde soyulması",
        de: "Schichtweises horizontales Abblättern am freien Nagelrand",
        en: "Horizontal lamellar splitting of the distal free nail edge"
      },
      definition: {
        tr: "Tırnak plağının distal serbest kenarındaki keratin katmanlarının tekrarlayan ıslanma-kuruma döngüleri veya kimyasal/mekanik hasar sonucu yatay tabakalar hâlinde ayrılmasıdır (kırılgan tırnak sendromunun temel bileşeni).",
        de: "Horizontale Aufsplitterung der Keratinschichten am freien Nagelrand durch wiederholtes Aufquellen und Austrocknen sowie chemische oder mechanische Belastung (Kernmerkmal brüchiger Nägel).",
        en: "Horizontal splitting of keratin layers at the distal free edge caused by repeated wet-dry cycles or chemical/mechanical trauma (a core feature of brittle nail syndrome)."
      },
      typicalAppearance: {
        tr: "Özellikle el tırnaklarının uç kısmında ince yapraklar hâlinde soyulma ve kırılma; tırnak kökü (proksimal plak) genellikle normaldir.",
        de: "Blättriges Absplittern an den Spitzen vor allem der Fingernägel; der proximale Nagelanteil ist meist unauffällig.",
        en: "Peeling and flaking in thin horizontal layers at the distal tips of fingernails; the proximal nail plate is typically normal."
      },
      onychodermoscopy: {
        tr: "Distal serbest kenarda basamaklı yatay lameller ayrışma ve yüzeyel mikro-soyulmalar; onikoliz, yağ damlası veya subungual hiperkeratoz yoktur.",
        de: "Stufenförmige horizontale Lamellenbildung am freien Nagelrand ohne Onycholyse, Ölfleck oder subunguale Hyperkeratose.",
        en: "Stepped horizontal lamellar delamination at the free edge without onycholysis, oil-drop sign, or subungual hyperkeratosis."
      },
      differentials: {
        tr: ["Tekrarlayan su/deterjan/aseton maruziyeti (en sık)", "İleri yaşa bağlı tırnak kırılganlığı", "Demir eksikliği, hipotiroidi veya malnütrisyon", "Oral retinoidler (izotretinoin, asitretin)", "Distal onikomikoz (kalınlaşma ve renk değişikliği eşlik eder)"],
        de: ["Wiederholter Kontakt mit Wasser, Reinigungsmitteln oder Nagellackentferner", "Altersbedingte Nagelbrüchigkeit", "Eisenmangel, Hypothyreose oder Mangelernährung", "Systemische Retinoide (Isotretinoin, Acitretin)", "Distale Onychomykose (meist mit Verdickung und Verfärbung)"],
        en: ["Repeated water, detergent, or acetone exposure (most common)", "Age-related brittle nails", "Iron deficiency, hypothyroidism, or malnutrition", "Oral retinoids (isotretinoin, acitretin)", "Distal onychomycosis (accompanied by thickening and discolouration)"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Onikoşizi", "Onikoreksis"],
          de: ["Merkmal", "Onychoschisis", "Onychorrhexis"],
          en: ["Feature", "Onychoschizia", "Onychorrhexis"]
        },
        rows: [
          {
            tr: ["Yön", "Yatay (katmanlar hâlinde soyulma)", "Boyuna (uzunlamasına çizgi ve uçta çatlama)"],
            de: ["Richtung", "Horizontal (schichtweises Abblättern)", "Longitudinal (Längsrillen und Längsspaltung)"],
            en: ["Orientation", "Horizontal (layered peeling)", "Longitudinal (ridges and vertical splits)"]
          },
          {
            tr: ["Ana mekanizma", "Dışsal ıslanma-kuruma, kimyasal", "Yaşlanma, matriks incelmesi, inflamasyon"],
            de: ["Hauptmechanismus", "Exogene Feucht-Trocken-Zyklen, Chemie", "Alterung, Matrixverdünnung, Entzündung"],
            en: ["Main mechanism", "Exogenous wet-dry cycles, chemicals", "Ageing, matrix thinning, inflammation"]
          },
          {
            tr: ["Temel önlem", "Eldiven + bariyer krem + asetonsuz bakım", "Nemlendirme + altta yatan hastalığın kontrolü"],
            de: ["Kernmaßnahme", "Handschuhe + Pflege + schonende Maniküre", "Pflege + Abklärung möglicher Grunderkrankungen"],
            en: ["Core measure", "Gloves + emollients + gentle care", "Moisturising + evaluating underlying disease"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Biyopsi gerekmez. Eşlik eden kaşık tırnak, saç dökülmesi, halsizlik veya çoklu tırnak inflamasyonu varsa temel laboratuvar (ferritin, TSH) veya dermatoloji değerlendirmesi düşünülebilir.",
        de: "Keine Biopsie nötig. Bei begleitender Koilonychie, Haarausfall, Müdigkeit oder entzündlichen Nagelveränderungen Basisdiagnostik (Ferritin, TSH) erwägen.",
        en: "No biopsy required. Consider basic lab checks (ferritin, TSH) if accompanied by koilonychia, hair loss, fatigue, or inflammatory nail signs."
      },
      management: {
        tr: "Islak işlerde pamuk astarlı eldiven kullanımı, tırnakları kısa ve yuvarlak törpüleme, asetonlu oje çıkarıcılardan kaçınma ve her el yıkama sonrası üre/gliserin veya oklüzif nemlendirici uygulama en etkili yaklaşımdır.",
        de: "Schutzhandschuhe bei Feuchtarbeit, Nägel kurz halten und schonend feilen, acetonhaltige Entferner meiden sowie nach jedem Händewaschen konsequent rückfettend pflegen.",
        en: "Wear cotton-lined gloves for wet work, keep nails short with gentle filing, avoid acetone removers, and apply emollients/occlusives regularly after handwashing."
      },
      patientExplanation: {
        tr: "Tırnak uçlarının kat kat soyulması en sık ellerin sürekli ıslanıp kuruması, deterjan ve oje çıkarıcı temasından kaynaklanır. Eldiven kullanmak ve tırnakları düzenli nemlendirmek birkaç ayda belirgin düzelme sağlar.",
        de: "Schichtweises Abblättern der Nagelspitzen entsteht meist durch häufiges Nässe-Trocken-Wechseln, Reinigungsmittel und Nagellackentferner. Handschuhe und konsequentes Eincremen bessern den Befund über einige Monate deutlich.",
        en: "Peeling nail tips in layers usually result from frequent wet-dry cycles, detergents, and polish removers. Wearing gloves and moisturising consistently improve nail strength over a few months."
      },
      sourceIds: [1, 2],
      image: null
    },
    {
      id: "longitudinal-ridging",
      group: "shape",
      title: {
        tr: "Longitudinal Çizgilenme (Onikoreksis)",
        de: "Längsrillen (Onychorrhexis)",
        en: "Longitudinal Ridging (Onychorrhexis)"
      },
      subtitle: {
        tr: "Tırnak plağı boyunca uzanan ince kabartılar ve distal çatlama eğilimi",
        de: "Längsverlaufende Rillen mit Neigung zur distalen Längsspaltung",
        en: "Longitudinal striations and ridges with distal splitting tendency"
      },
      definition: {
        tr: "Tırnak plağı boyunca proksimalden distale uzanan yüzeyel veya derin boyuna çizgilenmelerdir; distal serbest kenarda çatlama eşlik ettiğinde onikoreksis olarak adlandırılır.",
        de: "Oberflächliche oder tiefere Längsrillen entlang der Nagelplatte; bei zusätzlicher distaler Längsspaltung spricht man von Onychorrhexis.",
        en: "Superficial or deep longitudinal striations running from the proximal fold to the free edge; when accompanied by distal fissuring or splitting, it is termed onychorrhexis."
      },
      typicalAppearance: {
        tr: "İleri yaşta tüm tırnaklarda görülen hafif, simetrik boyuna çizgiler çoğunlukla fizyolojiktir. Belirgin incelme, derin yarılma veya tek tırnakta sınırlı derin oluk varsa patolojik nedenler araştırılmalıdır.",
        de: "Feine, symmetrische Längsrillen an allen Nägeln im höheren Alter sind meist physiologisch. Ausgeprägte Ausdünnung, tiefe Spaltungen oder eine isolierte tiefe Längsfurche an einem Nagel bedürfen der Abklärung.",
        en: "Mild symmetric longitudinal ridges across all nails in older adults are usually physiological. Marked thinning, deep splitting, or a focal solitary canal on one digit requires further evaluation."
      },
      onychodermoscopy: {
        tr: "Paralel yüzeyel uzunlamasına çıkıntılar ve distal serbest kenarda V şeklinde küçük çatlaklar. Tek tırnakta derin tek bir kanal ve proksimal kıvrımda şişlik varsa dijital miksoid kist veya matriks basısı düşünülür.",
        de: "Parallele Längsrippen und kleine V-förmige distale Einrisse. Eine einzelne tiefe Längsfurche mit Schwellung am proximalen Falz weist auf eine digitale Mukoidzyste oder Matrixkompression hin.",
        en: "Parallel longitudinal ridges with small distal V-shaped notches. A solitary deep longitudinal groove with proximal fold swelling points to a digital myxoid cyst or matrix compression."
      },
      differentials: {
        tr: ["Fizyolojik yaşlanma (en sık)", "Tırnak liken planusu (belirgin incelme + onikoreksis + pterijium riski)", "Periferik dolaşım bozukluğu / romatoid artrit", "Demir eksikliği veya hipotiroidi", "Tek tırnakta derin oluk: dijital miksoid kist, subungual tümör veya medyan kanaliform distrofi"],
        de: ["Physiologische Alterung (am häufigsten)", "Nagellichen planus (Ausdünnung + Onychorrhexis + Vernarbungsrisiko)", "Periphere Durchblutungsstörungen / rheumatoide Arthritis", "Eisenmangel oder Hypothyreose", "Einzelne tiefe Furche: digitale Mukoidzyste, Matrixtumor oder Dystrophia mediana canaliformis"],
        en: ["Physiological ageing (most common)", "Nail lichen planus (marked thinning + onychorrhexis + scarring risk)", "Peripheral vascular insufficiency / rheumatoid arthritis", "Iron deficiency or hypothyroidism", "Solitary deep groove: digital myxoid cyst, matrix tumour, or median canaliform dystrophy"]
      },
      compareTable: {
        headers: {
          tr: ["Patern", "Olası Neden", "Klinik Öncelik"],
          de: ["Muster", "Wahrscheinliche Ursache", "Klinische Priorität"],
          en: ["Pattern", "Likely Cause", "Clinical Priority"]
        },
        rows: [
          {
            tr: ["Hafif, simetrik, yaşlı erişkin", "Fizyolojik yaşlanma", "Güvence + nemlendirici bakım"],
            de: ["Fein, symmetrisch, ältere Erwachsene", "Physiologische Alterung", "Aufklärung + rückfettende Pflege"],
            en: ["Mild, symmetric, older adult", "Physiological ageing", "Reassurance + regular moisturising"]
          },
          {
            tr: ["İncelme + derin çatlama + çoklu", "Tırnak liken planusu", "Skar gelişmeden dermatoloji sevki"],
            de: ["Ausdünnung + tiefe Spalten + multipel", "Nagellichen planus", "Dermatologische Vorstellung vor Vernarbung"],
            en: ["Thinning + deep splits + multiple", "Nail lichen planus", "Dermatology referral before scarring"]
          },
          {
            tr: ["Tek tırnakta derin kanal", "Dijital miksoid kist / matriks basısı", "Proksimal kıvrım muayenesi / görüntüleme"],
            de: ["Einzelne tiefe Längsfurche", "Digitale Mukoidzyste / Matrixdruck", "Untersuchung des proximalen Falzes / Bildgebung"],
            en: ["Solitary deep longitudinal groove", "Digital myxoid cyst / matrix compression", "Inspect proximal fold / imaging"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Hafif yaşa bağlı çizgilenmede biyopsi gerekmez. Hızla ilerleyen incelme, dorsal pterijium (liken planus şüphesi) veya tek tırnakta basıya bağlı derin kanal/kitle varsa dermatoloji sevki gerekir.",
        de: "Bei altersbedingten Längsrillen keine Biopsie. Bei rascher Ausdünnung, drohendem Pterygium (Lichen-planus-Verdacht) oder isolierter tiefer Druckfurche dermatologische Vorstellung.",
        en: "No biopsy for mild age-related ridging. Refer to dermatology for progressive thinning, dorsal pterygium (suspected lichen planus), or a solitary pressure groove/mass."
      },
      management: {
        tr: "Fizyolojik olgularda düzenli nemlendirme, sert törpülemeden kaçınma ve tırnakları kısa tutma önerilir; aşırı yüzey zımparalama plağı daha da inceltir. Altta yatan liken planus veya kist saptanırsa nedene yönelik tedavi yapılır.",
        de: "Bei physiologischen Längsrillen rückfettende Pflege, Kurzhalten und kein starkes Polieren/Abschleifen (dünnt die Platte weiter aus). Zugrunde liegenden Lichen planus oder Zysten gezielt behandeln.",
        en: "For physiological ridging, use regular emollients, keep nails short, and avoid aggressive buffing (which thins the plate further). Treat underlying lichen planus or cysts specifically."
      },
      patientExplanation: {
        tr: "Tırnaklardaki ince uzunlamasına çizgiler yaşla birlikte sıklaşan ve çoğu zaman tamamen zararsız değişikliklerdir. Ancak tek bir tırnakta derin bir oluk veya belirgin incelme-çatlama gelişirse dermatoloji muayenesi önerilir.",
        de: "Feine Längsrillen nehmen mit dem Alter häufig zu und sind meist völlig harmlos. Entsteht jedoch an einem einzelnen Nagel eine tiefe Furche oder eine deutliche Ausdünnung mit Spaltung, sollte dies hautärztlich geprüft werden.",
        en: "Fine longitudinal ridges become common with age and are usually completely harmless. However, a deep groove on one nail or marked thinning and splitting should be checked by a dermatologist."
      },
      sourceIds: [1, 2, 8],
      image: null
    }
  ]
};
