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
    },
    {
      id: 11,
      citation: "Richert B, Di Chiacchio N, Haneke E. Nail Surgery. Informa Healthcare / CRC Press; 2011.",
      url: "https://pubmed.ncbi.nlm.nih.gov/?term=Richert+Nail+Surgery"
    },
    {
      id: 12,
      citation: "Starace M, Alessandrini A, Dika E, Piraccini BM. Squamous cell carcinoma of the nail unit. Dermatol Pract Concept. 2018;8(3):238–244.",
      url: "https://pubmed.ncbi.nlm.nih.gov/30116671/"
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
      image: {
        src: "assets/media/nails/yellow-nail.webp",
        alt: {
          tr: "Sarı Tırnak Sendromunda kalınlaşmış, dışbükey ve sarı renkli el tırnakları",
          de: "Verdickte, gewölbte und gelb verfärbte Fingernägel beim Yellow-Nail-Syndrom",
          en: "Thickened, overcurved yellow fingernails in Yellow Nail Syndrome"
        },
        caption: {
          tr: "Sarı tırnak (ksantonişi): kalınlaşmış, aşırı dışbükey sarı tırnak plakları (Figür 1a'dan kırpıldı).",
          de: "Gelbe Nägel (Xanthonychie): verdickte, stark gewölbte gelbe Nagelplatten (aus Abb. 1a zugeschnitten).",
          en: "Yellow nails (xanthonychia): thickened, overcurved yellow nail plates (cropped from Fig. 1a)."
        },
        author: "Shamsuzzaman et al. (Cureus)",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12869345/"
      }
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
      image: {
        src: "assets/media/nails/nail-pitting.webp",
        alt: {
          tr: "Tırnak plağı yüzeyinde çok sayıda toplu iğne başı çukurlaşma (pitting)",
          de: "Zahlreiche stecknadelkopfgroße Grübchen (Tüpfelnägel) auf der Nagelplatte",
          en: "Multiple pinpoint surface depressions (nail pitting) on the nail plate"
        },
        caption: {
          tr: "Tırnakta çukurlaşma (pitting): dorsal tırnak plağında fokal çöküntüler.",
          de: "Tüpfelnägel (Pitting): punktförmige Grübchen der dorsalen Nagelplatte.",
          en: "Nail pitting: punctate depressions across the dorsal nail plate."
        },
        author: "Benutzer:Goodbye",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Gruebchenbildung.jpg"
      }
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
      image: {
        src: "assets/media/nails/trachyonychia.webp",
        alt: {
          tr: "El tırnaklarında mat, pürüzlü, zımpara benzeri yüzey değişikliği (trakionişi)",
          de: "Matte, raue, sandpapierartige Fingernägel bei Trachyonychie",
          en: "Dull, rough sandpaper-like fingernails in trachyonychia"
        },
        caption: {
          tr: "Trakionişi (zımpara tırnak): mat, pürüzlü ve ince uzunlamasına çizgili tırnak plakları (Figür 1A–B'den kırpıldı).",
          de: "Trachyonychie (Sandpapiernägel): matte, raue Nagelplatten mit feiner Längsriffelung (aus Abb. 1A–B zugeschnitten).",
          en: "Trachyonychia (sandpaper nails): dull, rough nail plates with fine longitudinal ridging (cropped from Fig. 1A–B)."
        },
        author: "Zang et al. (Front Med)",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13724647/"
      }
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
      image: {
        src: "assets/media/nails/onychoschizia.webp",
        alt: {
          tr: "Başparmak tırnaklarının distal serbest kenarında katmanlı soyulma (onikoşizi) ve boyuna çizgilenme",
          de: "Distale lamelläre Nagelsplitterung (Onychoschisis) und Längsrillen an beiden Daumennägeln",
          en: "Distal lamellar splitting (onychoschizia) with longitudinal ridging on both thumbnails"
        },
        caption: {
          tr: "Onikoşizi: serbest kenarda yatay katmanlar hâlinde soyulma ve eşlik eden onikoreksis.",
          de: "Onychoschisis: horizontales schichtweises Abblättern am freien Nagelrand mit begleitender Onychorrhexis.",
          en: "Onychoschizia: horizontal lamellar splitting at the free edge with accompanying onychorrhexis."
        },
        author: "Baroz et al.",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12805246/"
      }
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
      image: {
        src: "assets/media/nails/longitudinal-ridging.webp",
        alt: {
          tr: "Onikodermoskopide belirgin uzunlamasına çizgilenme ve fissürler (onikoreksis)",
          de: "Onychodermatoskopie mit ausgeprägten Längsrillen und Längsfissuren (Onychorrhexis)",
          en: "Onychodermoscopy showing prominent longitudinal ridging and fissuring (onychorrhexis)"
        },
        caption: {
          tr: "Onikodermoskopide longitudinal çizgilenme (onikoreksis) ve yüzeyel fissürler.",
          de: "Onychodermatoskopische Darstellung von Längsrillen (Onychorrhexis) und feinen Fissuren.",
          en: "Onychodermoscopic view of longitudinal ridging (onychorrhexis) and fine fissures."
        },
        author: "Sol et al. (Cureus)",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13590247/"
      }
    },

    // ======================== DIAGNOSES (10) ========================
    {
      id: "onychomycosis",
      group: "diagnosis",
      title: {
        tr: "Onikomikoz (DLSO, SWO, PSO)",
        de: "Onychomykose (DLSO, SWO, PSO)",
        en: "Onychomycosis (DLSO, SWO, PSO)"
      },
      subtitle: {
        tr: "Tırnak plağının dermatofit, maya veya küf mantarı enfeksiyonu",
        de: "Pilzinfektion der Nagelplatte durch Dermatophyten, Hefen oder Schimmelpilze",
        en: "Fungal infection of the nail unit caused by dermatophytes, yeasts, or moulds"
      },
      definition: {
        tr: "Başlıca dermatofitlerin (en sık Trichophyton rubrum), daha nadir maya veya non-dermatofit küflerin neden olduğu tırnak enfeksiyonudur. Klinik alt tipleri: distal-lateral subungual (DLSO — en sık), yüzeyel beyaz (SWO) ve proksimal subungual onikomikoz (PSO).",
        de: "Infektion der Nageleinheit meist durch Dermatophyten (v. a. Trichophyton rubrum), seltener Hefen oder Schimmelpilze. Klinische Formen: distal-laterale subunguale (DLSO — häufigste Form), weiße superfizielle (SWO) und proximale subunguale Onychomykose (PSO).",
        en: "Fungal infection of the nail unit most commonly due to dermatophytes (especially Trichophyton rubrum), less often yeasts or non-dermatophyte moulds. Clinical subtypes: distal-lateral subungual (DLSO — most common), superficial white (SWO), and proximal subungual onychomycosis (PSO)."
      },
      typicalAppearance: {
        tr: "DLSO'da distal/lateral kenardan başlayan sarı-beyaz renk değişikliği, onikoliz ve ufalanan subungual hiperkeratoz. SWO'da dorsal yüzeyde kazınabilir tebeşirimsi beyaz lekeler. PSO'da proksimal kıvrım altından çıkan beyazlık (immünsüpresyon açısından uyarıcı olabilir).",
        de: "DLSO: gelb-weiße Verfärbung ab dem freien/seitlichen Rand mit Onycholyse und krümeliger subungualer Hyperkeratose. SWO: kreidige, abkratzbare weiße Oberflächenflecken. PSO: proximale Weißfärbung ab dem Nagelfalz (ggf. Immunsuppression prüfen).",
        en: "DLSO: yellow-white distal/lateral discolouration, onycholysis, and crumbly subungual hyperkeratosis. SWO: chalky, friable white surface patches. PSO: proximal white plaque emerging from beneath the fold (consider immunosuppression)."
      },
      onychodermoscopy: {
        tr: "Tırtıklı proksimal onikoliz sınırı ('jagged edge'), sarı-beyaz uzunlamasına çizgiler ('aurora borealis' paterni), distal serbest kenarda harabe/ufalanma ('ruin appearance') ve bazen dermatofitoma uyan yoğun sarı-turuncu homojen bant.",
        de: "Gezackte proximale Onycholysegrenze ('Jagged Edge'), gelb-weiße Längsstreifen ('Aurora-borealis'-Muster), bröckeliger freier Rand ('Ruin Appearance') sowie ggf. kompaktes gelb-oranges Dermatophytom.",
        en: "Jagged proximal onycholytic border with spikes, yellow-white longitudinal striae ('aurora borealis' pattern), crumbly distal hyperkeratosis ('ruin appearance'), and occasionally dense yellow-orange dermatophytoma."
      },
      differentials: {
        tr: ["Tırnak psoriazisi (onikomikozların yarısı sanılan tırnakların önemli bölümü psoriazistir)", "Travmatik onikodistrofi / ayakkabı basısı", "Tırnak liken planusu", "Yeşil tırnak (Pseudomonas — sekonder eşlik edebilir)", "Subungual SCC/Bowen (tek tırnakta tedaviye yanıtsız olgularda)"],
        de: ["Nagelpsoriasis (wichtigste Differentialdiagnose)", "Traumatische Onychodystrophie / Schuhdruck", "Nagellichen planus", "Grüner Nagel (Pseudomonas — oft Mischbesiedlung)", "Subunguales SCC / Morbus Bowen (bei refraktärem Einzelnagelbefall)"],
        en: ["Nail psoriasis (the most common clinical mimic)", "Traumatic onychodystrophy / footwear friction", "Nail lichen planus", "Green nail syndrome (may coexist)", "Subungual SCC/Bowen (in refractory single-digit dystrophy)"]
      },
      compareTable: {
        headers: {
          tr: ["Alt Tip", "Başlangıç Yeri", "Öne Çıkan Özellik"],
          de: ["Subtyp", "Beginn", "Leitmerkmal"],
          en: ["Subtype", "Origin", "Key Feature"]
        },
        rows: [
          {
            tr: ["DLSO", "Distal / lateral serbest kenar", "En sık; sarı-beyaz çizgiler + subungual hiperkeratoz"],
            de: ["DLSO", "Distaler / lateraler Rand", "Am häufigsten; gelb-weiße Streifen + subunguale Hyperkeratose"],
            en: ["DLSO", "Distal / lateral free edge", "Most common; yellow-white spikes + subungual hyperkeratosis"]
          },
          {
            tr: ["SWO", "Dorsal tırnak yüzeyi", "Tebeşirimsi, yüzeyden kazınabilir beyaz plaklar"],
            de: ["SWO", "Dorsale Nageloberfläche", "Kreidige, oberflächlich abkratzbare weiße Flecken"],
            en: ["SWO", "Dorsal nail plate surface", "Chalky, easily scraped white surface patches"]
          },
          {
            tr: ["PSO", "Proksimal tırnak kıvrımı altı", "Nadir; immünsüpresyon / HIV veya travma sorgulanmalı"],
            de: ["PSO", "Unter dem proximalen Falz", "Selten; an Immunsuppression denken"],
            en: ["PSO", "Beneath proximal nail fold", "Rare; consider immunosuppression"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Sistemik antifungal başlamadan önce mutlaka mikolojik doğrulama (KOH, kültür, PCR veya PAS boyalı tırnak plağı histopatolojisi) yapılmalıdır. Tek tırnakta kanıtlanmış mantar yokken ilerleyen distrofi/ülserasyon varsa biyopsi/sevk gerekir.",
        de: "Vor jeder systemischen Therapie zwingend mykologische Sicherung (KOH, Kultur, PCR oder PAS-Histologie). Bei fehlendem Pilznachweis und progredienter Einzelnageldystrophie Biopsie/Überweisung prüfen.",
        en: "Always confirm mycology (KOH, culture, PCR, or PAS nail clipping) before systemic antifungals. Refer for biopsy if single-digit dystrophy progresses despite negative mycology."
      },
      management: {
        tr: "Matriks tutulumu olmayan sınırlı distal (<%40–50) olgularda topikal antifungal cila (siklopiroks, amorolfin) + atravmatik tırnak inceltme; matriks tutulumu veya çoklu yaygın tutulumda mikoloji sonrası sistemik tedavi (dermatofitte terbinafin ilk seçenek; ilaç etkileşimi ve karaciğer güvenliği gözetilerek). Tinea pedis eşzamanlı tedavi edilir.",
        de: "Bei begrenztem distalem Befall ohne Matrixbeteiligung topische Antimykotika (Ciclopirox, Amorolfin) plus atraumatische Nagelreduktion. Bei Matrixbefall oder ausgedehnter Onychomykose nach Erregernachweis systemische Therapie (bei Dermatophyten meist Terbinafin unter Beachtung von Interaktionen). Begleitende Tinea pedis mitbehandeln.",
        en: "Limited distal disease without matrix involvement can be treated with topical lacquers (ciclopirox, amorolfine) plus atraumatic debridement. Matrix involvement or extensive disease warrants systemic therapy after mycology (terbinafine first-line for dermatophytes, checking interactions/liver safety) plus concurrent tinea pedis care."
      },
      patientExplanation: {
        tr: "Tırnak mantarı benzer görünümlü sedef veya darbe kaynaklı değişikliklerle kolayca karışabildiği için tedavi öncesi tırnaktan mantar testi yapılması gerekir. İyileşme yeni sağlıklı tırnak uzadıkça aylarca sürer.",
        de: "Da Nagelpilz leicht mit Psoriasis oder Druckschäden verwechselt wird, sollte vor einer Therapie immer eine Nagelprobe untersucht werden. Bis ein gesunder Nagel vollständig nachwächst, vergehen mehrere Monate.",
        en: "Because nail fungus closely mimics psoriasis or shoe trauma, confirming it with a nail sample before treatment is essential. Full clearance takes months as a healthy nail grows in."
      },
      sourceIds: [1, 3, 7],
      image: {
        src: "assets/media/nails/onychomycosis.webp",
        alt: {
          tr: "Ayak tırnağında sarı-kahverengi kalınlaşma ve subungual hiperkeratoz ile onikomikoz",
          de: "Onychomykose des Zehennagels mit gelb-brauner Verdickung und subungualer Hyperkeratose",
          en: "Onychomycosis of a toenail with yellow-brown thickening and subungual hyperkeratosis"
        },
        caption: {
          tr: "Onikomikoz (DLSO): distal kalınlaşma, sarı renk değişikliği ve subungual hiperkeratoz.",
          de: "Onychomykose (DLSO): distale Verdickung, Gelbfärbung und subunguale Hyperkeratose.",
          en: "Onychomycosis (DLSO): distal thickening, yellow discolouration, and subungual hyperkeratosis."
        },
        author: "Medguy at English Wikipedia",
        license: "Public domain",
        licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Toefungus.jpg"
      }
    },
    {
      id: "nail-psoriasis",
      group: "diagnosis",
      title: {
        tr: "Tırnak Psoriazisi",
        de: "Nagelpsoriasis",
        en: "Nail Psoriasis"
      },
      subtitle: {
        tr: "Matriks (pitting, lökonişi) ve tırnak yatağı (yağ damlası, onikoliz, hiperkeratoz) bulguları",
        de: "Matrixzeichen (Tüpfel, Leukonychie) und Nagelbettzeichen (Ölfleck, Onycholyse, Hyperkeratose)",
        en: "Matrix signs (pitting, crumbling) and nail bed signs (oil-drop patch, onycholysis, hyperkeratosis)"
      },
      definition: {
        tr: "Psoriazis hastalarının yaklaşık yarısında yaşam boyu görülen, deri lezyonları minimal veya hiç yokken de ortaya çıkabilen ve psoriatik artrit (özellikle DIP eklem enteziti) için önemli bir klinik belirteç olan inflamatuvar tırnak tutulumudur.",
        de: "Entzündliche Nagelbeteiligung bei rund der Hälfte aller Psoriasis-Patienten — auch bei minimalem oder fehlendem Hautbefall möglich und ein wichtiger Risikoindikator für eine Psoriasis-Arthritis.",
        en: "Inflammatory nail involvement occurring in roughly half of patients with psoriasis—even with minimal or absent skin plaques—and an important clinical predictor of psoriatic arthritis."
      },
      typicalAppearance: {
        tr: "Matriks bulguları: derin düzensiz pitting, lökonişi, kırmızı lunula lekeleri, tırnak plağında ufalanma. Tırnak yatağı bulguları: somon/sarı-turuncu 'yağ damlası' lekeleri, eritemli kenarlı onikoliz, splinter hemorajiler ve subungual hiperkeratoz.",
        de: "Matrixzeichen: tiefe unregelmäßige Tüpfel, Leukonychie, rote Lunulaflecken, Krümelnägel. Nagelbettzeichen: lachsfarbene Ölflecken, Onycholyse mit rotem Saum, Splitterblutungen und subunguale Hyperkeratose.",
        en: "Matrix signs: deep irregular pitting, leukonychia, red spots in the lunula, nail plate crumbling. Nail bed signs: salmon-coloured oil-drop patches, onycholysis with an erythematous rim, splinter haemorrhages, and subungual hyperkeratosis."
      },
      onychodermoscopy: {
        tr: "Kuru dermoskopide derin düzensiz çukurlar; jel ile sarı-turuncu yağ damlası alanları, onikoliz proksimalinde ince kırmızı-turuncu bant, splinter hemorajiler ve proksimal kıvrım/hiponişyumda genişlemiş kıvrımlı kapillerler.",
        de: "Trocken tiefe unregelmäßige Tüpfel; mit Gel gelb-orange Ölflecken, schmaler roter Saum an der Onycholysegrenze, Splitterblutungen sowie dilatierte, gewundene Kapillaren am Hyponychium.",
        en: "Dry dermoscopy shows deep irregular pits; gel dermoscopy highlights yellow-orange oil-drop patches, a thin red-orange rim bordering onycholysis, splinter haemorrhages, and dilated tortuous capillaries."
      },
      differentials: {
        tr: ["Onikomikoz (tırnak psoriazisine sıkça eşlik de edebilir — mikoloji önemli)", "Tırnak liken planusu", "Alopesi areata (daha sığ düzenli pitting)", "Kronik el ekzeması / paronişi", "Reaktif artrit veya bazal/skuamöz malignite (tek tırnakta)"],
        de: ["Onychomykose (kann gleichzeitig vorliegen — Mykologie prüfen)", "Nagellichen planus", "Alopecia areata (flachere, geordnete Tüpfel)", "Chronisches Handekzem / Paronychie", "Reaktive Arthritis oder Einzelnageltumor"],
        en: ["Onychomycosis (frequently coexists — test mycology)", "Nail lichen planus", "Alopecia areata (shallower, geometric pitting)", "Chronic hand eczema / paronychia", "Reactive arthritis or focal malignancy (single digit)"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Tırnak Psoriazisi", "Onikomikoz"],
          de: ["Merkmal", "Nagelpsoriasis", "Onychomykose"],
          en: ["Feature", "Nail Psoriasis", "Onychomycosis"]
        },
        rows: [
          {
            tr: ["Yağ damlası + derin pitting", "Karakteristik", "Yok"],
            de: ["Ölfleck + tiefe Tüpfel", "Charakteristisch", "Fehlt"],
            en: ["Oil-drop + deep pitting", "Characteristic", "Absent"]
          },
          {
            tr: ["Onikoliz proksimal sınırı", "İnce kırmızı-turuncu bant", "Tırtıklı sarı-beyaz sivri uzantılar"],
            de: ["Proximaler Onycholyserand", "Schmaler rot-oranger Saum", "Gezackte gelb-weiße Spitzen"],
            en: ["Proximal onycholysis border", "Thin erythematous-orange rim", "Jagged yellow-white spikes"]
          },
          {
            tr: ["Eklem / deri ipucu", "Saçlı deri, dirsek, rima ani, DIP eklem ağrısı", "Tinea pedis, ayak parmak arası maserasyon"],
            de: ["Haut-/Gelenkhinweis", "Kopfhaut, Ellbogen, Rima ani, DIP-Arthritis", "Tinea pedis, Zehenzwischenraummykose"],
            en: ["Skin / joint clue", "Scalp, elbows, gluteal cleft, DIP joint pain", "Tinea pedis, interdigital scaling"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Eklem ağrısı, sabah tutukluğu veya daktilit varsa psoriatik artrit açısından romatoloji/dermatoloji sevki gerekir. Yaşam kalitesini bozan veya >3 tırnağı tutan olgularda sistemik/biyolojik seçenekler için dermatoloji değerlendirmesi önerilir.",
        de: "Bei Gelenkschmerzen, Morgensteifigkeit oder Daktylitis rheumatologisch-dermatologische Abklärung (Psoriasis-Arthritis). Bei starker Einschränkung oder Befall > 3 Nägel dermatologische Therapieplanung.",
        en: "Refer for rheumatology/dermatology evaluation if joint pain, morning stiffness, or dactylitis suggests psoriatic arthritis. Dermatology referral is recommended for >3 involved nails or high functional impact."
      },
      management: {
        tr: "Köbner fenomenini azaltmak için tırnakları kısa tutma, eldiven kullanımı ve travmadan kaçınma temeldir. Sınırlı tutulumda (≤3 tırnak) topikal yüksek potent steroid ± kalsipotriol veya intralezyonel steroid; yaygın/ağır veya artritli olgularda sistemik/biyolojik tedaviler kılavuza göre değerlendirilir.",
        de: "Traumaschutz (Köbner-Phänomen vermeiden), Nägel kurz halten. Bei begrenztem Befall (≤ 3 Nägel) topische potente Steroide ± Calcipotriol oder intraläsionale Steroide; bei schwerem Befall oder Arthritis systemische bzw. Biologika-Therapie.",
        en: "Minimise Koebner trauma by keeping nails short and wearing gloves. For limited disease (≤3 nails), topical potent corticosteroid ± calcipotriol or intralesional steroid; for severe disease or concomitant arthritis, systemic/biologic therapy per guidelines."
      },
      patientExplanation: {
        tr: "Sedef hastalığı tırnak kökünü veya tırnak yatağını etkileyerek çukurlaşma, sarımsı yağ damlası lekeleri ve uçta ayrılmaya yol açabilir. Tırnağı darbelerden korumak ve eklem ağrısı varsa hekime bildirmek önemlidir.",
        de: "Psoriasis kann Nagelwurzel und Nagelbett betreffen und zu Grübchen, gelblichen Ölflecken oder Nagelablösung führen. Schutz vor Stößen sowie die Abklärung möglicher Gelenkschmerzen sind besonders wichtig.",
        en: "Psoriasis can affect the nail root or nail bed, causing pitting, yellowish oil-drop spots, or lifting. Protecting nails from knocks and reporting any joint pain are key parts of care."
      },
      sourceIds: [1, 3, 6],
      image: {
        src: "assets/media/nails/nail-psoriasis.webp",
        alt: {
          tr: "Tırnak psoriazisinde yağ damlası renk değişikliği, onikoliz ve tırnak plağı değişiklikleri",
          de: "Nagelpsoriasis mit Ölfleckverfärbung, Onycholyse und Plattenveränderungen",
          en: "Nail psoriasis showing oil-drop discolouration, onycholysis, and plate changes"
        },
        caption: {
          tr: "Tırnak psoriazisi: tırnak yatağı renk değişikliği, onikoliz ve yüzey bozukluğu.",
          de: "Nagelpsoriasis: Nagelbettverfärbung, Onycholyse und Oberflächenveränderung.",
          en: "Nail psoriasis: nail bed discolouration, onycholysis, and surface changes."
        },
        author: "JVO27",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:NailPsoriasis.JPG"
      }
    },
    {
      id: "nail-lichen-planus",
      group: "diagnosis",
      title: {
        tr: "Tırnak Liken Planusu",
        de: "Nagellichen planus",
        en: "Nail Lichen Planus"
      },
      subtitle: {
        tr: "İncelme, uzunlamasına yarılma ve dorsal pterijium (kalıcı skar) riski",
        de: "Ausdünnung, Längsspaltung und Risiko eines dorsalen Pterygiums (Vernarbung)",
        en: "Plate thinning, longitudinal fissuring, and risk of scarring dorsal pterygium"
      },
      definition: {
        tr: "Tırnak matriksinde lenfositik inflamasyonla seyreden, erken tanı ve tedavi edilmediğinde kalıcı matriks skarı (dorsal pterijium) ve tırnak kaybına (anonişi) yol açabilen inflamatuvar tırnak hastalığıdır.",
        de: "Entzündliche Erkrankung der Nagelmatrix, die ohne rechtzeitige Behandlung zu irreversibler Vernarbung (dorsales Pterygium) und dauerhaftem Nagelverlust (Anonychie) führen kann.",
        en: "Inflammatory lymphocytic disorder of the nail matrix that can lead to irreversible scarring (dorsal pterygium) and permanent nail loss (anonychia) if not recognised and treated promptly."
      },
      typicalAppearance: {
        tr: "Tırnak plağında belirgin incelme, derin uzunlamasına çizgilenme ve distal çatlama (onikoreksis), trakionişi ve ilerlediğinde proksimal tırnak kıvrımının tırnak yatağına yapışarak plağı ikiye böldüğü V şeklinde dorsal pterijium.",
        de: "Deutliche Ausdünnung der Nagelplatte, tiefe Längsrillen und distale Spaltung (Onychorrhexis), Trachyonychie sowie im fortgeschrittenen Stadium ein V-förmiges dorsales Pterygium.",
        en: "Marked plate thinning, deep longitudinal ridging and distal fissuring (onychorrhexis), trachyonychia, and in progressive disease a V-shaped dorsal pterygium fusing the proximal fold to the nail bed."
      },
      onychodermoscopy: {
        tr: "Plak incelmesi, derin uzunlamasına fissürler, fragmente/kırık tırnak plağı, eritemli lunula ve erken dönemde proksimal kıvrımın tırnak yatağına doğru üçgen biçiminde uzandığı erken pterijium görünümü.",
        de: "Ausgedünnte Platte mit tiefen Längsfissuren, Fragmentierung, erythematöser Lunula und keilförmigem Vorwachsen des proximalen Falzes als Frühzeichen eines Pterygiums.",
        en: "Thinned plate with deep longitudinal fissures, plate fragmentation, erythematous lunula, and wedge-shaped extension of the proximal fold signalling early pterygium."
      },
      differentials: {
        tr: ["Tırnak psoriazisi (daha kalın plak, yağ damlası, pterijium yapmaz)", "Alopesi areata / izole trakionişi (skarsız)", "Onikomikoz (kalınlaşma ön planda)", "Graft-versus-host hastalığı (GVHD)", "Travmatik skar / yanık sonrası psödopterijium"],
        de: ["Nagelpsoriasis (eher Verdickung, Ölflecken, kein Pterygium)", "Alopecia areata / isolierte Trachyonychie (nicht vernarbend)", "Onychomykose (Hyperkeratose führend)", "Graft-versus-Host-Erkrankung (GVHD)", "Traumatisches Pseudopterygium"],
        en: ["Nail psoriasis (thickening/oil-drop, non-scarring)", "Alopecia areata / isolated trachyonychia (non-scarring)", "Onychomycosis (thickening predominant)", "Graft-versus-host disease (GVHD)", "Post-traumatic pseudopterygium"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Tırnak Liken Planusu", "Tırnak Psoriazisi"],
          de: ["Merkmal", "Nagellichen planus", "Nagelpsoriasis"],
          en: ["Feature", "Nail Lichen Planus", "Nail Psoriasis"]
        },
        rows: [
          {
            tr: ["Plak kalınlığı", "İncelme + derin yarılma", "Genellikle normal veya kalınlaşma"],
            de: ["Plattendicke", "Ausdünnung + tiefe Spaltung", "Meist normal oder verdickt"],
            en: ["Plate thickness", "Thinning + deep fissuring", "Normal or thickened"]
          },
          {
            tr: ["Kalıcı skar (pterijium)", "Yüksek risk — acil tedavi gerekir", "Görülmez"],
            de: ["Vernarbung (Pterygium)", "Hohes Risiko — früh behandeln", "Kein Pterygium"],
            en: ["Permanent scarring (pterygium)", "High risk — treat early", "Does not occur"]
          },
          {
            tr: ["Eşlik eden muayene", "Ağız mukozası, saçlı deri, bilekler", "Saçlı deri, dirsek/diz, eklemler"],
            de: ["Begleituntersuchung", "Mundschleimhaut, Kopfhaut, Beugeseiten", "Kopfhaut, Streckseiten, Gelenke"],
            en: ["Associated exam", "Oral mucosa, scalp, flexural wrists", "Scalp, extensors, joints"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Tırnak liken planusu şüphesi 'dermatolojik öncelik' taşır: kalıcı skar (pterijium) gelişmeden erken dermatoloji sevki gerekir. Deri veya mukoza lezyonu yoksa tanıyı doğrulamak için tırnak matriksi biyopsisi planlanabilir.",
        de: "Verdacht auf Nagellichen planus erfordert eine zeitnahe dermatologische Vorstellung vor Entstehung einer irreversiblen Vernarbung. Ohne typische Haut-/Schleimhautläsionen kann eine Matrixbiopsie zur Sicherung indiziert sein.",
        en: "Suspected nail lichen planus warrants prompt dermatology referral before irreversible scarring occurs. Without classic skin/mucosal lesions, a nail matrix biopsy may be needed to confirm diagnosis."
      },
      management: {
        tr: "Amaç matriks inflamasyonunu hızla baskılayıp kalıcı skarı önlemektir. Uzman konsensüsüne göre intralezyonel kortikosteroid (triamsinolon) veya kısa süreli sistemik kortikosteroid ilk basamak seçenekler arasındadır; dirençli olgularda sistemik retinoid veya immünmodülatörler dermatoloji tarafından yönetilir.",
        de: "Ziel ist die rasche Entzündungskontrolle zur Verhinderung von Narben. Erstlinientherapie nach Expertenkonsens sind intraläsionale oder kurzzeitige systemische Glukokortikoide; bei Therapieresistenz dermatologische Systemtherapie.",
        en: "The goal is rapid suppression of matrix inflammation to prevent scarring. First-line options per expert consensus include intralesional or short-course systemic corticosteroids; refractory cases require specialist systemic therapy."
      },
      patientExplanation: {
        tr: "Tırnak liken planusu, tırnak kökünde bağışıklık kaynaklı bir inflamasyondur. Erken dönemde dermatoloji tedavisi başlanması, tırnakta kalıcı incelme veya iz kalmasını önlemek açısından çok önemlidir.",
        de: "Nagellichen planus ist eine entzündliche Erkrankung der Nagelwurzel. Eine frühzeitige hautärztliche Behandlung ist entscheidend, um dauerhafte Vernarbungen oder Nagelverlust zu verhindern.",
        en: "Nail lichen planus is an inflammatory condition of the nail root. Starting dermatology treatment early is crucial to prevent permanent thinning or scarring."
      },
      sourceIds: [1, 8, 10],
      image: {
        src: "assets/media/nails/nail-lichen-planus.webp",
        alt: {
          tr: "El tırnaklarında incelme, uzunlamasına çizgilenme ve çatlama ile tırnak liken planusu",
          de: "Nagellichen planus der Fingernägel mit Ausdünnung, Längsrillen und Spaltung",
          en: "Nail lichen planus of fingernails showing thinning, longitudinal ridging, and splitting"
        },
        caption: {
          tr: "Tırnak liken planusu: belirgin tırnak plağı incelmesi ve uzunlamasına yarılma.",
          de: "Nagellichen planus: ausgeprägte Ausdünnung und Längsfissuren.",
          en: "Nail lichen planus: marked plate thinning and longitudinal fissuring."
        },
        author: "Dimitrios Malamos",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lichen_planus_in_finger_nails.JPG"
      }
    },
    {
      id: "paronychia",
      group: "diagnosis",
      title: {
        tr: "Akut ve Kronik Paronişi",
        de: "Akute und chronische Paronychie",
        en: "Acute & Chronic Paronychia"
      },
      subtitle: {
        tr: "Tırnak kıvrımlarının akut enfeksiyöz veya kronik irritan inflamasyonu",
        de: "Akute infektiöse oder chronische irritative Entzündung des Nagelfalzes",
        en: "Acute infectious or chronic irritant inflammation of the nail folds"
      },
      definition: {
        tr: "Proksimal ve/veya lateral tırnak kıvrımlarının inflamasyonudur. Akut paronişi (<6 hafta) çoğunlukla tırnak eti hasarı sonrası bakteriyel (Staphylococcus aureus) enfeksiyondur; kronik paronişi (≥6 hafta) ise nem/irritan maruziyetine bağlı kütikül bariyer kaybıyla gelişen ekzematöz inflamasyondur.",
        de: "Entzündung des proximalen und/oder lateralen Nagelfalzes. Akute Paronychie (< 6 Wochen) ist meist bakteriell bedingt (v. a. S. aureus); chronische Paronychie (≥ 6 Wochen) beruht primär auf einer irritativen Ekzemreaktion bei Feuchtarbeit und Verlust der Kutikula.",
        en: "Inflammation of the proximal and/or lateral nail folds. Acute paronychia (<6 weeks) is usually bacterial (Staphylococcus aureus) after cuticle trauma; chronic paronychia (≥6 weeks) is primarily an irritant/allergic dermatitis from wet work and cuticle loss."
      },
      typicalAppearance: {
        tr: "Akut formda hızlı gelişen ağrılı kızarıklık, şişlik ve bazen fluktuan pürülan apse. Kronik formda proksimal kıvrımda yastıksı ödem, kütikülün tamamen kaybolması, hafif hassasiyet ve tırnak plağında enine dalgalanma/Beau çizgileri.",
        de: "Akut: rasch einsetzende schmerzhafte Rötung, Schwellung und ggf. eitrige Einschmelzung. Chronisch: kissenartige Schwellung des proximalen Falzes, Verlust der Kutikula und quere Nagelwellen/Beau-Linien.",
        en: "Acute: rapid painful erythema, swelling, and sometimes fluctuant purulent abscess. Chronic: boggy proximal fold swelling, complete cuticle loss, mild tenderness, and transverse nail plate ridging."
      },
      onychodermoscopy: {
        tr: "Akut formda proksimal/lateral kıvrımda yoğun eritem, sarı-beyaz pürülan koleksiyon ve genişlemiş kapillerler. Kronik formda kütikül yokluğu, proksimal kıvrımda skuam ve sekonder Candida/Pseudomonas kolonizasyonuna bağlı renk değişiklikleri.",
        de: "Akut: starkes Erythem, gelbliche Eiteransammlung und erweiterte Kapillaren. Chronisch: fehlende Kutikula, Schuppung am proximalen Falz sowie ggf. sekundäre Verfärbungen.",
        en: "Acute: intense fold erythema, yellow-white purulent collection, and dilated vessels. Chronic: absent cuticle, fold scaling, and occasional secondary discolouration."
      },
      differentials: {
        tr: ["Herpetik dolama (vezikül/püstül kümeleri + orantısız ağrı — insizyon yapılmamalı!)", "İlaç kaynaklı paronişi / piyojenik granülom (EGFR inhibitörleri, retinoidler)", "Batık tırnak (lateral kıvrımda granülasyon dokusu)", "Alerjik kontakt dermatit (akrilatlar, oje)", "Kronik tek parmak paronişisinde subungual SCC veya amelanotik melanom"],
        de: ["Herpetisches Panaritium (Bläschen + starker Schmerz — nicht inzidieren!)", "Medikamenteninduzierte Paronychie (EGFR-Inhibitoren, Retinoide)", "Eingewachsener Nagel (Unguis incarnatus)", "Allergische Kontaktdermatitis (Acrylate)", "Subunguales SCC oder amelanotisches Melanom (bei refraktärer Einzelfinger-Paronychie)"],
        en: ["Herpetic whitlow (grouped vesicles + severe pain — do NOT incise!)", "Drug-induced paronychia / pyogenic granuloma (EGFR inhibitors, retinoids)", "Ingrown nail with lateral granulation tissue", "Allergic contact dermatitis (acrylates)", "Subungual SCC or amelanotic melanoma (refractory single-digit chronic paronychia)"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Akut Paronişi", "Kronik Paronişi"],
          de: ["Merkmal", "Akute Paronychie", "Chronische Paronychie"],
          en: ["Feature", "Acute Paronychia", "Chronic Paronychia"]
        },
        rows: [
          {
            tr: ["Süre / Seyir", "Günler (< 6 hafta), ağrılı, apseleşebilir", "≥ 6 hafta, alevlenmeli, kütikül yok"],
            de: ["Dauer / Verlauf", "Tage (< 6 Wochen), schmerzhaft, oft Abszess", "≥ 6 Wochen, schubhaft, fehlende Kutikula"],
            en: ["Duration / Course", "Days (<6 weeks), painful, may form abscess", "≥6 weeks, relapsing, absent cuticle"]
          },
          {
            tr: ["Temel neden", "Bakteriyel enfeksiyon (S. aureus)", "Nem/irritan dermatiti (sekonder Candida)"],
            de: ["Hauptursache", "Bakterielle Infektion (S. aureus)", "Irritative Dermatitis (sekundär Candida)"],
            en: ["Primary driver", "Bacterial infection (S. aureus)", "Wet-work irritant dermatitis (secondary Candida)"]
          },
          {
            tr: ["İlk basamak tedavi", "Ilık antiseptik banyo ± drenaj", "Kuru tutma/eldiven + topikal kortikosteroid"],
            de: ["Erstlinientherapie", "Antiseptische Bäder ± Inzision/Drainage", "Nässeschutz/Handschuhe + topisches Steroid"],
            en: ["First-line management", "Warm antiseptic soaks ± drainage", "Dry protection/gloves + topical corticosteroid"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Derin fleksör tendon kılıfı enfeksiyonu (felon/tenosinovit), yayılan lenfanjit veya diyabet/immünsüpresyonda acil cerrahi/medikal değerlendirme gerekir. Tek parmakta tedaviye yanıtsız kronik paronişide malignite (SCC/melanom) açısından biyopsi düşünülmelidir.",
        de: "Bei Verdacht auf tiefes Panaritium/Beugesehnenscheideninfektion, Lymphangitis oder Diabetes rasche chirurgische Vorstellung. Bei therapierefraktärer chronischer Einzelfinger-Paronychie Biopsie zum Malignitätsausschluss erwägen.",
        en: "Urgent surgical/medical care is required for deep space infection (felon/tenosynovitis), spreading cellulitis, or diabetes/immunosuppression. Biopsy refractory chronic single-digit paronychia to exclude SCC/melanoma."
      },
      management: {
        tr: "Akut apsesiz olgularda ılık antiseptik banyolar ve topikal antibiyotik; fluktuan apse varsa steril drenaj esastır (herpetik dolama dışlandıktan sonra!). Kronik paronişide temel tedavi nemden korunma (eldiven), kütikülü kesmeme/itmeme ve topikal orta-yüksek potent kortikosteroiddir (tek başına antifungal genellikle yetersizdir).",
        de: "Akut ohne Abszess: warme antiseptische Bäder und lokale Antiseptika/Antibiotika; bei Fluktuation sterile Drainage (nach Ausschluss eines Herpetischen Panaritiums). Chronisch: konsequenter Nässeschutz, Kutikula schonen und topische Glukokortikoide (Antimykotika allein reichen meist nicht).",
        en: "Acute without abscess: warm antiseptic soaks and topical antimicrobials; fluctuant abscess requires sterile drainage (after ruling out herpetic whitlow). Chronic: strict wet-work avoidance with gloves, leave cuticles intact, and topical corticosteroids (antifungals alone are usually insufficient)."
      },
      patientExplanation: {
        tr: "Akut dolama genellikle tırnak kenarındaki küçük bir yırtıktan giren bakterilere bağlıdır ve iltihap birikmişse boşaltılması gerekir. Uzun süren tırnak dibi şişliklerinde ise asıl sorun su ve deterjanla koruyucu kütikül bariyerinin bozulmasıdır; elleri eldivenle korumak tedavinin temelidir.",
        de: "Eine akute Nagelbettentzündung entsteht meist durch Bakterien an kleinen Einrissen. Bei chronischer Schwellung am Nagelfalz liegt fast immer ein gestörter Schutz durch häufige Feuchtarbeit vor — Handschuhe und entzündungshemmende Cremes stehen im Vordergrund.",
        en: "Acute nail-fold infection usually follows a tiny hangnail tear and may need simple drainage if pus collects. Long-standing swelling at the nail base is usually irritant inflammation from wet work, so glove protection and anti-inflammatory creams are key."
      },
      sourceIds: [1, 10, 11],
      image: {
        src: "assets/media/nails/paronychia.webp",
        alt: {
          tr: "Lateral tırnak kıvrımında kızarıklık, şişlik ve pürülan koleksiyon ile akut paronişi",
          de: "Akute Paronychie mit Rötung, Schwellung und Eiteransammlung am lateralen Nagelfalz",
          en: "Acute paronychia with erythema, swelling, and purulent collection at the lateral nail fold"
        },
        caption: {
          tr: "Akut paronişi: tırnak kıvrımında ağrılı eritem, ödem ve pürülan odak.",
          de: "Akute Paronychie: schmerzhafte Rötung, Schwellung und Eiterherd am Nagelfalz.",
          en: "Acute paronychia: painful fold erythema, swelling, and purulent focus."
        },
        author: "Mohammad2018",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Acute_paronychia.jpg"
      }
    },
    {
      id: "ingrown-toenail",
      group: "diagnosis",
      title: {
        tr: "Batık Tırnak (Unguis Incarnatus)",
        de: "Eingewachsener Zehennagel (Unguis incarnatus)",
        en: "Ingrown Toenail (Unguis Incarnatus)"
      },
      subtitle: {
        tr: "Lateral tırnak plağının yumuşak dokuya batması ve granülasyon dokusu",
        de: "Einwachsen der seitlichen Nagelplatte in den Nagelfalz mit Granulationsgewebe",
        en: "Penetration of the lateral nail plate into periungual soft tissue"
      },
      definition: {
        tr: "Genellikle ayak başparmağında tırnak plağının yan kenarının (spikül) lateral tırnak kıvrımına gömülerek ağrı, ödem, sekonder enfeksiyon ve hipergranülasyon dokusu oluşturmasıdır (onikokriptoz).",
        de: "Eindringen des seitlichen Nagelplattenrandes in den lateralen Nagelfalz (meist Großzehe) mit Schmerz, Entzündung, sekundärer Infektion und Hypergranulationsgewebe (Onychokryptose).",
        en: "Impingement of the lateral nail edge into the periungual fold (typically the great toe), triggering pain, inflammation, secondary infection, and hypergranulation tissue (onychocryptosis)."
      },
      typicalAppearance: {
        tr: "Evre 1: ağrı, kızarıklık ve hafif ödem. Evre 2: belirgin şişlik, pürülan akıntı ve enfeksiyon. Evre 3: tırnak kenarını örten kronik hipergranülasyon dokusu ve kıvrım hipertrofisi.",
        de: "Stadium 1: Schmerz, Rötung, leichte Schwellung. Stadium 2: deutliche Entzündung und Sekretion/Infektion. Stadium 3: chronisches Hypergranulationsgewebe und Falzhypertrophie.",
        en: "Stage 1: pain, erythema, mild oedema. Stage 2: marked swelling, drainage, and infection. Stage 3: chronic hypergranulation tissue overlapping the plate and fold hypertrophy."
      },
      onychodermoscopy: {
        tr: "Lateral kıvrımda gömülü keskin tırnak spikülü, parlak kırmızı vasküler hipergranülasyon dokusu ve yüzeyel hemorajik krutlar; pigmentli bant veya atipik keratotik tümör bulgusu yoktur.",
        de: "Im lateralen Falz eingespiesster Nagelsporn, hellrotes gefäßreiches Granulationsgewebe und hämorrhagische Krusten ohne Pigmentband.",
        en: "Embedded lateral nail spicule with bright red vascular granulation tissue and haemorrhagic crusts without a pigmented band."
      },
      differentials: {
        tr: ["Akut/kronik paronişi", "İlaç kaynaklı periungual piyojenik granülom (EGFR inhibitörleri, izotretinoin)", "Subungual ekzostoz (plağı yukarı itip batmaya yol açabilir)", "Amelanotik subungual melanom veya SCC (iyileşmeyen kanamalı granülasyon dokusu!)", "Retronişi (proksimal kıvrımda büyüme durması ve inflamasyon)"],
        de: ["Akute/chronische Paronychie", "Medikamentöses periunguales Granuloma pyogenicum (EGFR-Inhibitoren, Retinoide)", "Subunguale Exostose (drückt Platte nach oben)", "Amelanotisches Melanom oder SCC (bei nicht heilendem blutendem Granulationsgewebe!)", "Retronychie (proximale Einwachsung mit Wachstumsstopp)"],
        en: ["Acute/chronic paronychia", "Drug-induced periungual pyogenic granuloma (EGFR inhibitors, retinoids)", "Subungual exostosis (elevates plate and mimics ingrowth)", "Amelanotic subungual melanoma or SCC (non-healing bleeding granulation tissue!)", "Retronychia (proximal ingrowth with arrested growth)"]
      },
      compareTable: {
        headers: {
          tr: ["Evre", "Klinik Bulgu", "Uygun Yaklaşım"],
          de: ["Stadium", "Klinisches Bild", "Geeignetes Vorgehen"],
          en: ["Stage", "Clinical Finding", "Appropriate Approach"]
        },
        rows: [
          {
            tr: ["Evre 1 (Hafif)", "Eritem, ağrı, akıntı yok", "Konservatif: düz kesim, geniş ayakkabı, bantlama/pamuk tampon"],
            de: ["Stadium 1 (Mild)", "Rötung, Schmerz, keine Sekretion", "Konservativ: gerader Schnitt, weite Schuhe, Taping/Tamponade"],
            en: ["Stage 1 (Mild)", "Erythema, pain, no drainage", "Conservative: straight trim, wide footwear, taping/gutter"]
          },
          {
            tr: ["Evre 2 (Orta)", "Ödem + pürülan akıntı", "Antiseptik banyo + spikül giderme / kısmi avülsiyon değerlendirmesi"],
            de: ["Stadium 2 (Mäßig)", "Schwellung + Sekretion", "Antiseptische Bäder + ggf. partielle Nagelextraktion"],
            en: ["Stage 2 (Moderate)", "Swelling + purulent drainage", "Antiseptic soaks + spicule removal / partial avulsion"]
          },
          {
            tr: ["Evre 3 (Tekrarlayan)", "Hipergranülasyon + hipertrofi", "Kısmi tırnak avülsiyonu + kimyasal matrisektomi (fenol/NaOH)"],
            de: ["Stadium 3 (Rezidiv)", "Hypergranulation + Hypertrophie", "Partielle Nagelentfernung + chemische Matrixektomie (z. B. Phenol)"],
            en: ["Stage 3 (Recurrent)", "Hypergranulation + hypertrophy", "Partial nail avulsion + chemical matricectomy (phenol/NaOH)"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Diyabet, periferik arter hastalığı veya nöropati varlığında enfeksiyon hızla derinleşebileceğinden erken uzman değerlendirmesi gerekir. Tedaviye rağmen iyileşmeyen, aşırı kanamalı granülasyon dokusunda amelanotik melanom veya SCC'yi dışlamak için biyopsi alınmalıdır.",
        de: "Bei Diabetes, pAVK oder Neuropathie frühzeitige fachärztliche Behandlung (hohes Infektionsrisiko). Nicht abheilendes, leicht blutendes Granulationsgewebe immer bioptisch abklären (Ausschluss amelanotisches Melanom/SCC).",
        en: "Early specialist care is essential in diabetes, peripheral arterial disease, or neuropathy. Biopsy non-healing or friable bleeding granulation tissue to exclude amelanotic melanoma or SCC."
      },
      management: {
        tr: "Hafif evrede tırnak köşelerini derin yuvarlatmadan düz kesme, dar ayakkabıdan kaçınma, ılık antiseptik banyo ve lateral kıvrımı ayırma (taping veya pamuk/gutter desteği). Tekrarlayan veya evre 2–3 olgularda parsiyel avülsiyon + lateral kimyasal matrisektomi (fenol) yüksek başarı ve düşük nüks sağlar; rutin oral antibiyotik yalnızca yayılan selülitte gerekir.",
        de: "Im Frühstadium Nägel gerade schneiden (Ecken nicht rund tief ausschneiden), weites Schuhwerk, antiseptische Fußbäder und Taping/Tamponade. Bei Stadium 2–3 oder Rezidiven partielle Nagelentfernung mit chemischer Matrixektomie; systemische Antibiotika nur bei ausgeprägter Phlegmone.",
        en: "Early stage: straight nail trimming (avoid digging corners), wide shoes, warm antiseptic soaks, and taping/gutter splinting. Recurrent or stage 2–3 cases respond best to partial avulsion plus chemical matricectomy; reserve oral antibiotics for spreading cellulitis."
      },
      patientExplanation: {
        tr: "Batık tırnak çoğunlukla tırnak köşelerinin çok derin yuvarlatılarak kesilmesi ve dar ayakkabı basısıyla gelişir. Erken dönemde doğru kesim ve koruyucu bakımla düzelebilir; tekrarlayan iltihaplı olgularda küçük bir lokal işlem kalıcı çözüm sağlar.",
        de: "Eingewachsene Zehennägel entstehen meist durch zu rundes, tiefes Schneiden der Ecken und enge Schuhe. Frühstadien lassen sich oft schonend behandeln; bei wiederkehrender Entzündung hilft ein kleiner lokaler Eingriff dauerhaft.",
        en: "Ingrown toenails usually result from rounding nail corners too deeply and tight footwear. Early stages often settle with conservative care, while recurrent inflamed cases are effectively resolved by a minor local procedure."
      },
      sourceIds: [1, 10, 11],
      image: {
        src: "assets/media/nails/ingrown-toenail.webp",
        alt: {
          tr: "Ayak başparmağı lateral kıvrımında batık tırnak ve periungual inflamasyon",
          de: "Eingewachsener Großzehennagel (Unguis incarnatus) mit periungualer Entzündung",
          en: "Ingrown great toenail (unguis incarnatus) with lateral fold inflammation"
        },
        caption: {
          tr: "Batık tırnak (unguis incarnatus): lateral kıvrımda inflamasyon ve doku hipertrofisi.",
          de: "Eingewachsener Zehennagel: laterale Falzentzündung und Gewebehypertrophie.",
          en: "Ingrown toenail: lateral fold inflammation and soft-tissue hypertrophy."
        },
        author: "Dr. Harry Gouvas",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Ingrown_Toenail,_Onychocryptosis,_Wedge_Resection_01.JPG"
      }
    },
    {
      id: "glomus-tumor",
      group: "diagnosis",
      title: {
        tr: "Glomus Tümörü",
        de: "Glomustumor",
        en: "Glomus Tumour"
      },
      subtitle: {
        tr: "Soğukla tetiklenen, noktasal çok şiddetli subungual ağrı ve mavi-kırmızı leke",
        de: "Kältegetriggerter, punktförmiger starker subungualer Schmerz mit blau-rotem Fleck",
        en: "Pinpoint severe subungual pain triggered by cold with a blue-red macule"
      },
      definition: {
        tr: "Tırnak yatağındaki nöromiyoarteriyel glomus cisimciklerinden köken alan, nadir fakat tipik kliniğiyle tanınabilen benign vasküler tümördür; çoğunlukla el parmaklarında ve tek tırnakta görülür.",
        de: "Seltener, gutartiger Gefäßtumor ausgehend von den neuromyoarteriellen Glomuskörperchen des Nagelbetts — meist an einem einzelnen Finger mit sehr charakteristischer Schmerzsymptomatik.",
        en: "Uncommon benign vascular tumour arising from neuromyoarterial glomus bodies in the nail bed, typically affecting a single fingernail with a classic pain triad."
      },
      typicalAppearance: {
        tr: "Klasik üçlü: (1) paroksismal şiddetli ağrı, (2) noktasal bası hassasiyeti (Love testi), (3) soğuğa aşırı duyarlılık. Tırnak plağı altında 2–6 mm çapında soluk mavi-kırmızı leke veya uzunlamasına eritronişi/distal çentiklenme görülebilir; bazen dışarıdan hiç görülmez.",
        de: "Klassische Trias: (1) anfallsartiger starker Schmerz, (2) punktförmige Druckdolenz (Love-Test), (3) ausgeprägte Kälteempfindlichkeit. Oft kleiner blau-roter Fleck unter der Platte oder longitudinale Erythonychie; teils äußerlich unauffällig.",
        en: "Classic triad: (1) paroxysmal severe pain, (2) pinpoint tenderness (Love test), and (3) marked cold hypersensitivity. May show a 2–6 mm blue-red subungual macule or longitudinal erythronychia, or look externally normal."
      },
      onychodermoscopy: {
        tr: "Tırnak plağı altında sınırları nispeten seçilebilen mor-mavi veya kırmızımsı pembe homojen alan ve bazen distalde lineer vasküler yapılar; eşlik eden uzunlamasına eritronişi bulunabilir.",
        de: "Subunguales violett-blaues bis rötliches Areal mit teils feinen Gefäßstrukturen oder begleitender longitudinaler Erythonychie.",
        en: "Subungual violaceous-blue or reddish-pink structureless area, sometimes with linear vessels or associated longitudinal erythronychia."
      },
      differentials: {
        tr: ["Subungual hematom (ağrı soğukla tetiklenmez, distale göç eder)", "Onikopapillom (uzunlamasına eritronişi yapar, şiddetli soğuk ağrısı yoktur)", "Subungual ekzostoz (sert kemik çıkıntı, röntgende görülür)", "Nöroma, schwanomma veya osteoid osteoma", "Subungual melanom veya SCC (ağrılı subungual nodülde dışlanmalı)"],
        de: ["Subunguales Hämatom (wächst heraus, kein Kälteschmerz)", "Onychopapillom (longitudinale Erythonychie ohne starken Kälteschmerz)", "Subunguale Exostose (knöcherner Auswuchs im Röntgen)", "Neurom, Schwannom oder Osteoidosteom", "Subunguales Melanom oder SCC (bei schmerzhaftem Knoten ausschließen)"],
        en: ["Subungual haematoma (migrates distally, no cold pain)", "Onychopapilloma (longitudinal erythronychia without severe cold pain)", "Subungual exostosis (bony projection on X-ray)", "Neuroma, schwannoma, or osteoid osteoma", "Subungual melanoma or SCC (must exclude in painful nodules)"]
      },
      compareTable: {
        headers: {
          tr: ["Test / Bulgu", "Glomus Tümörü", "Subungual Ekzostoz"],
          de: ["Test / Befund", "Glomustumor", "Subunguale Exostose"],
          en: ["Test / Finding", "Glomus Tumour", "Subungual Exostosis"]
        },
        rows: [
          {
            tr: ["Soğuk hassasiyeti + Love testi", "Çok belirgin ve tipik", "Yok"],
            de: ["Kälteempfindlichkeit + Love-Test", "Sehr typisch und ausgeprägt", "Fehlt"],
            en: ["Cold sensitivity + Love test", "Marked and classic", "Absent"]
          },
          {
            tr: ["Klinik görünüm", "Mavi-kırmızı leke veya normal plak", "Tırnağı kaldıran sert beyaz-pembe nodül"],
            de: ["Klinisches Bild", "Blau-roter Fleck oder unauffällige Platte", "Derber Knoten, der die Platte anhebt"],
            en: ["Clinical look", "Blue-red macule or normal plate", "Firm nodule elevating the nail plate"]
          },
          {
            tr: ["İlk görüntüleme", "Yüksek çözünürlüklü MRG veya Doppler USG", "İki yönlü direkt röntgen"],
            de: ["Bildgebung der Wahl", "Hochauflösendes MRT oder Doppler-Sonografie", "Konventionelles Röntgen in 2 Ebenen"],
            en: ["Imaging of choice", "High-resolution MRI or Doppler ultrasound", "Plain X-ray (2 views)"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Klinik üçlü (noktasal ağrı + soğuk duyarlılığı + Love/Hildreth testi) varsa yüksek çözünürlüklü MRG veya Doppler ultrasonografi sonrası tam cerrahi eksizyon için el cerrahisi veya deneyimli tırnak cerrahisi merkezine sevk gerekir.",
        de: "Bei klinischer Trias hochauflösendes MRT oder Doppler-Sonografie veranlassen und zur vollständigen chirurgischen Exzision an Hand- oder Nagelchirurgie überweisen.",
        en: "When the clinical triad is present, arrange high-resolution MRI or Doppler ultrasound and refer to hand or nail surgery for complete surgical excision."
      },
      management: {
        tr: "Kesin tedavi tümörün cerrahi olarak tamamen çıkarılmasıdır; eksizyon sonrası ağrı genellikle dramatik biçimde geçer ve histopatolojik doğrulama sağlanır. Eksik çıkarım nükse yol açabilir.",
        de: "Die vollständige chirurgische Exzision ist kurativ, führt meist zu sofortiger Schmerzfreiheit und sichert die Diagnose histopathologisch.",
        en: "Complete surgical excision is curative, typically providing immediate pain relief and histopathological confirmation; incomplete excision risks recurrence."
      },
      patientExplanation: {
        tr: "Glomus tümörü, tırnak yatağındaki ısı düzenleyici küçük yapılardan gelişen iyi huylu fakat soğukla ve hafif dokunmayla çok şiddetli ağrı yapan nadir bir kitledir. Görüntüleme sonrası cerrahi olarak çıkarıldığında ağrı kalıcı olarak düzelir.",
        de: "Ein Glomustumor ist ein seltener, gutartiger kleiner Gefäßknoten unter dem Nagel, der besonders bei Kälte oder leichtem Druck starke Schmerzen auslöst. Nach operativer Entfernung verschwinden die Beschwerden in der Regel vollständig.",
        en: "A glomus tumour is a rare, benign growth under the nail that causes sharp pain with cold or light touch. Surgical removal typically relieves the pain completely."
      },
      sourceIds: [1, 10, 11],
      image: {
        src: "assets/media/nails/glomus-tumor.webp",
        alt: {
          tr: "Tırnak plağı kaldırıldıktan sonra tırnak yatağında görülen kırmızımsı subungual glomus tümörü",
          de: "Intraoperative Ansicht eines rötlichen subungualen Glomustumors im Nagelbett nach Plattenhebung",
          en: "Intraoperative view of a reddish subungual glomus tumour exposed in the nail bed"
        },
        caption: {
          tr: "Subungual glomus tümörü: tırnak plağı kaldırıldığında ortaya çıkan kırmızımsı vasküler nodül (Figür 2A'dan kırpıldı).",
          de: "Subungualer Glomustumor: rötlicher Gefäßknoten im freigelegten Nagelbett (aus Abb. 2A zugeschnitten).",
          en: "Subungual glomus tumour: reddish vascular nodule exposed in the nail bed (cropped from Fig. 2A)."
        },
        author: "Albeshlawy & Osman (Cureus)",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13306353/"
      }
    },
    {
      id: "subungual-exostosis",
      group: "diagnosis",
      title: {
        tr: "Subungual Ekzostoz",
        de: "Subunguale Exostose",
        en: "Subungual Exostosis"
      },
      subtitle: {
        tr: "Distal falankstan kaynaklanan, tırnak plağını yukarı iten sert osteokartilajinöz kitle",
        de: "Von der Endphalanx ausgehende derbe knöcherne Vorwölbung unter der Nagelplatte",
        en: "Firm osteocartilaginous outgrowth from the distal phalanx elevating the nail plate"
      },
      definition: {
        tr: "Çoğunlukla genç erişkin ve ergenlerde ayak başparmağının distal falanksından gelişen, tırnak plağını yukarı doğru kaldıran benign osteokartilajinöz büyümedir; sıklıkla travma öyküsü eşlik eder.",
        de: "Gutartige osteokartilaginäre Wucherung der Endphalanx (meist Großzehe bei Jugendlichen und jungen Erwachsenen), die die Nagelplatte anhebt und verdrängt.",
        en: "Benign osteocartilaginous outgrowth arising from the distal phalanx (most commonly the great toe in adolescents and young adults) that elevates and deforms the nail plate."
      },
      typicalAppearance: {
        tr: "Distal tırnak plağı altında sert, ağrılı, pembe-beyaz veya hiperkeratotik nodül; zamanla onikoliz, batık tırnak benzeri deformite veya yüzeyel ülserasyon gelişebilir.",
        de: "Derber, druckschmerzhafter rötlich-weißer oder hyperkeratotischer Knoten unter dem distalen Nagelrand mit sekundärer Onycholyse, Deformation oder Ulzeration.",
        en: "Firm, tender pink-white or hyperkeratotic nodule beneath the distal nail plate causing progressive onycholysis, nail elevation, or secondary ulceration."
      },
      onychodermoscopy: {
        tr: "Sarı-beyaz hiperkeratoz, üzerinde genişlemiş vasküler ektaziler ve bazen yüzeyel ülserasyon/krut; kemik sertliği palpasyonla hissedilir ancak kesin ayrım radyografiyle yapılır.",
        de: "Gelb-weiße Hyperkeratose, vaskuläre Ektasien und teils Ulzeration; die knöcherne Konsistenz ist tastbar, die Sicherung erfolgt radiologisch.",
        en: "Yellow-white hyperkeratosis, vascular ectasias, and occasional ulceration; bony firmness is palpable, while definitive diagnosis relies on radiography."
      },
      differentials: {
        tr: ["Subungual verruka (siğil — yumuşak, röntgende kemik çıkıntısı yok)", "Subungual SCC / Bowen (yaşlı erişkinde ülsere kitle — mutlaka dışlanmalı)", "Amelanotik subungual melanom", "Piyojenik granülom / batık tırnak", "Enkondrom veya osteokondrom"],
        de: ["Subunguale Verruca vulgaris (weicher, kein Knochenauswuchs im Röntgen)", "Subunguales SCC / Morbus Bowen (bei älteren Patienten ausschließen)", "Amelanotisches Melanom", "Granuloma pyogenicum / Unguis incarnatus", "Enchondrom oder Osteochondrom"],
        en: ["Subungual wart (softer, no bony projection on X-ray)", "Subungual SCC/Bowen (must exclude in older adults)", "Amelanotic subungual melanoma", "Pyogenic granuloma / ingrown toenail", "Enchondroma or osteochondroma"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Subungual Ekzostoz", "Subungual Siğil (Verruka)"],
          de: ["Merkmal", "Subunguale Exostose", "Subunguale Warze"],
          en: ["Feature", "Subungual Exostosis", "Subungual Wart"]
        },
        rows: [
          {
            tr: ["Kıvam", "Taş/kemik sertliğinde", "Sert-keratotik fakat kemik sertliğinde değil"],
            de: ["Konsistenz", "Knochenhart", "Keratotisch, aber nicht knochenhart"],
            en: ["Consistency", "Bony hard", "Hyperkeratotic but not bony hard"]
          },
          {
            tr: ["Direkt röntgen", "Distal falankstan çıkan trabeküler kemik çıkıntı", "Normal kemik"],
            de: ["Röntgenbild", "Knöcherner Auswuchs der Endphalanx", "Unauffälliger Knochen"],
            en: ["Plain X-ray", "Trabecular bony outgrowth from distal phalanx", "Normal bone"]
          },
          {
            tr: ["Tedavi", "Tabanıyla birlikte cerrahi eksizyon", "Kriyoterapi / topikal keratolitik (koter/asit)"],
            de: ["Therapie", "Chirurgische Abtragung bis zur Basis", "Topische Keratolyse / Kryotherapie"],
            en: ["Management", "Surgical excision down to base", "Keratolytics / cryotherapy"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "İki yönlü direkt röntgen tanıyı hızla destekler. Kesin tedavi ve histopatolojik doğrulama için ortopedi, el/ayak cerrahisi veya tırnak cerrahisine sevk edilmelidir.",
        de: "Röntgen in 2 Ebenen sichert den Verdacht rasch. Überweisung an Orthopädie/Fuß- oder Nagelchirurgie zur vollständigen Exzision und Histopathologie.",
        en: "Two-view plain X-ray rapidly supports the diagnosis. Refer to orthopaedics or nail surgery for complete excision and histopathological confirmation."
      },
      management: {
        tr: "Tırnak yatağı korunarak lezyonun tabanıyla birlikte cerrahi eksizyonu ve küretajı gerekir; yalnızca yüzeyel tıraşlama yüksek nüks oranına yol açar.",
        de: "Vollständige chirurgische Abtragung inklusive Basis unter Schonung des Nagelbetts; oberflächliches Abtragen führt häufig zu Rezidiven.",
        en: "Surgical excision down to the bony base with nail bed preservation is required; superficial shaving carries a high recurrence rate."
      },
      patientExplanation: {
        tr: "Subungual ekzostoz, tırnak altındaki parmak kemiğinden gelişen iyi huylu bir kemik çıkıntısıdır; siğil veya batık tırnakla karışabilir. Basit bir röntgenle saptanır ve cerrahi olarak çıkarıldığında düzelir.",
        de: "Eine subunguale Exostose ist ein gutartiger kleiner Knochenauswuchs unter dem Nagel, der oft wie eine Warze oder ein eingewachsener Nagel wirkt. Ein einfaches Röntgenbild klärt den Befund.",
        en: "A subungual exostosis is a benign small bony outgrowth beneath the nail that can mimic a wart or ingrown nail. A simple X-ray identifies it, and surgical removal resolves it."
      },
      sourceIds: [1, 10, 11],
      image: {
        src: "assets/media/nails/subungual-exostosis.webp",
        alt: {
          tr: "Ayak tırnağı distalini yukarı kaldıran sert subungual ekzostoz nodülü",
          de: "Subunguale Exostose, die die distale Zehennagelplatte anhebt",
          en: "Subungual exostosis elevating the distal toenail plate"
        },
        caption: {
          tr: "Subungual ekzostoz: tırnak plağını yukarı iten sert distal subungual kitle.",
          de: "Subunguale Exostose: derber Knoten mit Anhebung der Nagelplatte.",
          en: "Subungual exostosis: firm subungual nodule elevating the nail plate."
        },
        author: "Jmarchn",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Subungual_exostosis_01.JPG"
      }
    },
    {
      id: "digital-myxoid-cyst",
      group: "diagnosis",
      title: {
        tr: "Dijital Miksoid Kist",
        de: "Digitale Mukoidzyste",
        en: "Digital Myxoid Cyst"
      },
      subtitle: {
        tr: "DIP eklem ile proksimal tırnak kıvrımı arasında yarı saydam kistik nodül ve tırnakta uzunlamasına oluk",
        de: "Transluzentes Knötchen zwischen DIP-Gelenk und proximalem Falz mit Längsfurche im Nagel",
        en: "Translucent nodule between the DIP joint and proximal fold with a longitudinal nail groove"
      },
      definition: {
        tr: "Distal interfalangeal (DIP) eklem osteoartriti ile sık ilişkili, proksimal tırnak kıvrımı yakınında jelatinöz müsin içeren benign psödokisttir. Tırnak matriksine bası yaparak tırnak plağında karakteristik uzunlamasına çökük oluk oluşturur.",
        de: "Gutartige, mit gallertartigem Muzin gefüllte Pseudozyste am proximalen Nagelfalz, häufig in Verbindung mit einer DIP-Gelenkarthrose. Durch Druck auf die Matrix entsteht oft eine charakteristische Längsfurche in der Nagelplatte.",
        en: "Benign mucin-filled pseudocyst near the proximal nail fold, commonly linked to DIP joint osteoarthritis. Pressure on the nail matrix produces a characteristic longitudinal depression along the nail plate."
      },
      typicalAppearance: {
        tr: "Orta-ileri yaşta, sıklıkla el parmaklarının dorsalinde DIP eklem ile proksimal tırnak kıvrımı arasında 3–10 mm çapında, pürüzsüz, yarı saydam, basmakla elastik nodül. Sıkıldığında şeffaf jölemsi sıvı çıkabilir; tırnakta aynı hizada uzunlamasına kanal görülür.",
        de: "3–10 mm großes, glattes, durchscheinendes, prall-elastisches Knötchen dorsal zwischen DIP-Gelenk und Nagelfalz (meist ältere Erwachsene). Bei Punktion entleert sich klares Gel; distal davon verläuft oft eine Längsrinne im Nagel.",
        en: "Smooth, translucent, dome-shaped 3–10 mm nodule on the dorsal digit between the DIP joint and proximal fold, typically in middle-aged or older adults. Often accompanied by a longitudinal groove directly distal to the cyst."
      },
      onychodermoscopy: {
        tr: "Yarı saydam kırmızımsı-beyaz homojen yapı, içinde ince dallanan/lineer damarlar ve kistin hizasında tırnak plağı boyunca uzanan düzgün kenarlı uzunlamasına oluk. Transillüminasyon pozitiftir.",
        de: "Transluzentes weißlich-rötliches Areal mit feinen linearen/verzweigten Gefäßen sowie eine scharf begrenzte Längsfurche der Nagelplatte distal der Zyste; positive Diaphanoskopie.",
        en: "Translucent whitish-red structureless area with fine linear/arborising vessels and a smooth-edged longitudinal nail groove directly distal to the nodule; positive transillumination."
      },
      differentials: {
        tr: ["Heberden nodülü (sert kemik çıkıntı, transillüminasyon negatif)", "Edinilmiş dijital fibrokeratom (sert, hiperkeratotik uçlu, sıvı içermez)", "Dev hücreli tendon kılıfı tümörü (opak, sert)", "Kronik paronişi", "Periungual SCC veya amelanotik melanom (atipik/ülsere lezyonda)"],
        de: ["Heberden-Knoten (knöchern hart, keine Transillumination)", "Erworbenes digitales Fibrokeratom (derb mit keratotischer Spitze)", "Riesenzelltumor der Sehnenscheide (solide, opak)", "Chronische Paronychie", "Periunguales SCC / amelanotisches Melanom (bei Ulzeration/Atypie)"],
        en: ["Heberden node (bony hard, does not transilluminate)", "Acquired digital fibrokeratoma (firm with hyperkeratotic tip)", "Giant cell tumour of tendon sheath (solid, opaque)", "Chronic paronychia", "Periungual SCC or amelanotic melanoma (if atypical/ulcerated)"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Dijital Miksoid Kist", "Dijital Fibrokeratom"],
          de: ["Merkmal", "Digitale Mukoidzyste", "Digitales Fibrokeratom"],
          en: ["Feature", "Digital Myxoid Cyst", "Digital Fibrokeratoma"]
        },
        rows: [
          {
            tr: ["Görünüm / Işık geçişi", "Yarı saydam, transillüminasyon pozitif", "Deri renginde, opak, uçta keratotik yakalık"],
            de: ["Aussehen / Diaphanoskopie", "Transluzent, positiv", "Hautfarben, opak, keratotische Spitze"],
            en: ["Look / Transillumination", "Translucent, positive", "Skin-coloured, opaque, keratotic tip"]
          },
          {
            tr: ["İçerik", "Şeffaf jelatinöz müsin", "Solid fibröz doku"],
            de: ["Inhalt", "Klares gelartiges Muzin", "Solides Bindegewebe"],
            en: ["Contents", "Clear gelatinous mucin", "Solid fibrous tissue"]
          },
          {
            tr: ["Tırnak plağı etkisi", "Basıya bağlı uzunlamasına oluk", "Benzer oluk yapabilir (matriks basısı)"],
            de: ["Nagelveränderung", "Druckbedingte Längsfurche", "Ebenfalls Längsfurche möglich"],
            en: ["Nail plate effect", "Pressure-induced longitudinal groove", "Can also cause longitudinal groove"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Tekrarlayan akıntı, enfeksiyon (septik artrit riski!), ağrı veya belirgin tırnak deformitesi varsa dermatoloji veya el cerrahisine sevk gerekir; evde sıkmaktan/delmekten kesinlikle kaçınılmalıdır.",
        de: "Bei rezidivierender Entleerung, Infektionszeichen (Risiko einer septischen Arthritis!), Schmerzen oder ausgeprägter Nageldeformität Überweisung an Dermatologie/Handchirurgie; keinesfalls selbst aufstechen.",
        en: "Refer to dermatology or hand surgery for recurrent drainage, infection risk (septic arthritis!), pain, or significant nail deformity; patients must never squeeze or puncture it at home."
      },
      management: {
        tr: "Asemptomatik küçük kistler izlenebilir. Semptomatik olgularda kriyoterapi, skleroterapi veya en düşük nüks oranıyla eklem bağlantısının (osteofit/pedikül) cerrahi eksizyonu/bağlanması değerlendirilir.",
        de: "Asymptomatische Zysten können beobachtet werden. Bei Beschwerden Kryotherapie, Sklerotherapie oder — mit geringster Rezidivrate — chirurgische Exzision inkl. Gelenkverbindung/Osteophyt.",
        en: "Asymptomatic cysts can be observed. Symptomatic lesions may be treated with cryotherapy, sclerotherapy, or—for the lowest recurrence rate—surgical excision addressing the joint pedicle/osteophyte."
      },
      patientExplanation: {
        tr: "Dijital miksoid kist, parmak uç eklemi yakınında gelişen ve içinde şeffaf jel benzeri sıvı bulunan iyi huylu bir keseciktir. Enfeksiyon riski nedeniyle evde sıkılmamalı veya delinmemelidir.",
        de: "Eine digitale Mukoidzyste ist ein gutartiges, mit klarem Gel gefülltes Bläschen nahe dem Fingerendgelenk, das oft eine Längsrille im Nagel verursacht. Wegen Infektionsgefahr darf sie nicht selbst aufgestochen werden.",
        en: "A digital myxoid cyst is a benign gel-filled bump near the fingertip joint that can press a groove into the nail. Because it can connect to the joint, it should never be squeezed or punctured at home."
      },
      sourceIds: [1, 3, 11],
      image: {
        src: "assets/media/nails/digital-myxoid-cyst.webp",
        alt: {
          tr: "Proksimal tırnak kıvrımında yarı saydam dijital miksoid kist",
          de: "Transluzente digitale Mukoidzyste am proximalen Nagelfalz",
          en: "Translucent digital myxoid cyst at the proximal nail fold"
        },
        caption: {
          tr: "Dijital miksoid kist: proksimal tırnak kıvrımı komşuluğunda pürüzsüz kistik nodül.",
          de: "Digitale Mukoidzyste: glattes zystisches Knötchen am proximalen Nagelfalz.",
          en: "Digital myxoid cyst: smooth cystic nodule adjacent to the proximal nail fold."
        },
        author: "Jmarchn",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:DigitalMucousCyst_Toe.jpg"
      }
    },
    {
      id: "subungual-melanoma",
      group: "diagnosis",
      title: {
        tr: "Subungual Melanom (Şüphe & Tanısal Yaklaşım)",
        de: "Subunguales Melanom (Verdacht & Diagnostik)",
        en: "Subungual Melanoma (Suspicion & Work-Up)"
      },
      subtitle: {
        tr: "Tırnak matriksinden köken alan akral lentijinöz melanom — erken biyopsi kritik",
        de: "Akral-lentiginöses Melanom der Nagelmatrix — frühzeitige Matrixbiopsie entscheidend",
        en: "Acral lentiginous melanoma of the nail matrix — early matrix biopsy is critical"
      },
      definition: {
        tr: "Tırnak matriksindeki melanositlerden gelişen, çoğunlukla başparmak, ayak başparmağı veya işaret parmağını tutan nadir fakat yüksek riskli bir melanom alt tipidir. Olguların önemli bir kısmı amelanotik (pigmentsiz) de olabilir ve sıkça hematom veya mantar ile karıştırılarak geç tanı alır.",
        de: "Seltene, aber prognostisch ernste Melanomform ausgehend von der Nagelmatrix (häufig Daumen, Großzehe oder Zeigefinger). Ein relevanter Anteil verläuft amelanotisch und wird oft verzögert als Hämatom oder Nagelpilz fehlgedeutet.",
        en: "Uncommon but high-risk melanoma arising from nail matrix melanocytes, most often on the thumb, hallux, or index finger. A substantial proportion is amelanotic and frequently misdiagnosed initially as haematoma or fungus."
      },
      typicalAppearance: {
        tr: "Erişkinde tek tırnakta yeni başlayan veya genişleyen (>3 mm) heterojen kahverengi-siyah longitudinal melanonişi, proksimal/lateral kıvrıma taşan pigment (Hutchinson bulgusu), tırnak plağında yarılma/yıkım veya amelanotik olgularda iyileşmeyen kanamalı subungual nodül/ülser.",
        de: "Neu auftretender oder breiter werdender (> 3 mm) inhomogener braun-schwarzer Längsstreifen an einem Nagel beim Erwachsenen, Pigmentausdehnung auf den Nagelfalz (Hutchinson-Zeichen), Plattenzerstörung oder (amelanotisch) ein nicht heilender blutender Knoten.",
        en: "New or widening (>3 mm) heterogeneous brown-black longitudinal band on a single adult nail, pigment extending onto the proximal/lateral fold (Hutchinson sign), plate splitting/destruction, or (when amelanotic) a non-healing bleeding subungual nodule."
      },
      onychodermoscopy: {
        tr: "Kahverengi-siyah zemin üzerinde renk, genişlik ve aralık açısından düzensiz, paralelliğini yitirmiş uzunlamasına çizgiler, proksimalde daha geniş üçgen bant, mikro-Hutchinson bulgusu; amelanotik formda atipik polimorf damarlar ve süt-kırmızı alanlar. Hiçbir dermoskopik bulgu tek başına biyopsinin yerini tutmaz.",
        de: "Unregelmäßige braun-schwarze Längslinien mit wechselnder Breite, Farbe und Abstand, Parallelitätsverlust, dreieckige Bandform, Mikro-Hutchinson-Zeichen; amelanotisch polymorphe Gefäße und milchig-rote Areale. Dermatoskopie ersetzt bei Verdacht niemals die Biopsie.",
        en: "Irregular brown-black longitudinal lines varying in colour, width, and spacing with loss of parallelism, triangular proximally wider band, micro-Hutchinson sign; in amelanotic lesions, polymorphic vessels and milky-red areas. Dermoscopy never replaces biopsy when suspicion exists."
      },
      differentials: {
        tr: ["Benign tırnak matriksi nevüsü veya lentigo", "Subungual hematom (kanama melanomla birlikte de bulunabilir!)", "Fungal melanonişi", "Tırnak ünitesi SCC / Bowen hastalığı", "Piyojenik granülom veya batık tırnak (amelanotik melanom için kritik tuzak)"],
        de: ["Benigner Nagelmatrixnävus oder Lentigo", "Subunguales Hämatom (Blutung schließt Melanom nicht aus!)", "Fungale Melanonychie", "Plattenepithelkarzinom (SCC) / Morbus Bowen", "Granuloma pyogenicum / eingewachsener Nagel (wichtige Falle bei amelanotischem Melanom)"],
        en: ["Benign nail matrix nevus or lentigo", "Subungual haematoma (haemorrhage can coexist with melanoma!)", "Fungal melanonychia", "Nail unit SCC / Bowen disease", "Pyogenic granuloma or ingrown nail (key pitfall for amelanotic melanoma)"]
      },
      compareTable: {
        headers: {
          tr: ["Bulgu", "Düşük Şüpheli Bant", "Yüksek Şüphe (Biyopsi Endikasyonu)"],
          de: ["Merkmal", "Wenig verdächtiges Band", "Hoher Verdacht (Biopsieindikation)"],
          en: ["Feature", "Low-Suspicion Band", "High Suspicion (Biopsy Indication)"]
        },
        rows: [
          {
            tr: ["Sayı & Yaş", "Çoklu tırnak veya çocukluktan beri stabil", "Erişkinde tek tırnak, yeni/genişleyen"],
            de: ["Anzahl & Alter", "Mehrere Nägel oder seit Kindheit stabil", "Einzelnagel beim Erwachsenen, neu/wachsend"],
            en: ["Count & Age", "Multiple digits or stable since childhood", "Single adult digit, new/evolving"]
          },
          {
            tr: ["Genişlik & Çizgiler", "< 3 mm, düzenli paralel çizgiler", "> 3 mm, düzensiz çizgiler, paralellik kaybı"],
            de: ["Breite & Linien", "< 3 mm, regelmäßige parallele Linien", "> 3 mm, unregelmäßige nicht-parallele Linien"],
            en: ["Width & Lines", "<3 mm, regular parallel lines", ">3 mm, irregular non-parallel lines"]
          },
          {
            tr: ["Kıvrım & Plak", "Kıvrım temiz, plak sağlam", "Hutchinson bulgusu, yarılma, ülser/kanama"],
            de: ["Falz & Platte", "Falz frei, Platte intakt", "Hutchinson-Zeichen, Spaltung, Ulkus/Blutung"],
            en: ["Fold & Plate", "Fold clear, plate intact", "Hutchinson sign, splitting, ulcer/bleeding"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "ABCDEF kriterlerinden biri, onikodermoskopide düzensiz çizgiler, mikro/makro-Hutchinson bulgusu, tırnak plağı yıkımı veya iyileşmeyen amelanotik nodül/ülser varlığında gecikmeden dermatoloji / tırnak cerrahisi merkezine sevk ve tırnak matriksi biyopsisi gerekir.",
        de: "Bei ABCDEF-Kriterien, unregelmäßigen dermatoskopischen Linien, Mikro-/Makro-Hutchinson-Zeichen, Plattenzerstörung oder nicht heilendem amelanotischem Knoten unverzügliche Überweisung zur Nagelmatrixbiopsie.",
        en: "Promptly refer for nail matrix biopsy whenever ABCDEF criteria, irregular dermoscopic lines, micro/macro-Hutchinson sign, plate destruction, or a non-healing amelanotic nodule/ulcer is present."
      },
      management: {
        tr: "Tanı mutlaka tırnak matriksini (veya amelanotik tümör kitlesini) kapsayan histopatolojik biyopsi ile konur. Kesinleşen olgularda evreleme, cerrahi sınırlar (in situ olgularda fonksiyonel tırnak ünitesi eksizyonu düşünülebilir) ve takip güncel melanom kılavuzlarına göre multidisipliner merkezde yürütülür.",
        de: "Die Sicherung erfolgt zwingend histopathologisch mittels Matrix- bzw. Tumorbiopsie. Nach Diagnosesicherung richten sich Staging, funktionserhaltende oder radikale Exzision und Nachsorge nach aktuellen Melanomleitlinien.",
        en: "Diagnosis requires histopathological biopsy sampling the nail matrix (or tumour bed). Confirmed cases undergo staging, guideline-concordant excision (functional nail-unit surgery may be considered for in situ disease), and multidisciplinary follow-up."
      },
      patientExplanation: {
        tr: "Tırnak altında yeni başlayan, genişleyen koyu bir bant veya iyileşmeyen kanamalı bir yara nadiren ciddi bir cilt kanseri belirtisi olabilir. Kesin ayrım yalnızca tırnak kökünden alınacak küçük bir doku örneğiyle yapılabilir; erken başvuru çok değerlidir.",
        de: "Ein neuer, breiter werdender dunkler Nagelstreifen oder eine nicht heilende blutende Stelle unter dem Nagel kann selten auf schwarzen Hautkrebs hinweisen. Nur eine gezielte Gewebeprobe schafft Sicherheit — frühe Abklärung ist entscheidend.",
        en: "A new or widening dark nail band—or a non-healing bleeding spot under the nail—can occasionally indicate skin cancer. Only a targeted tissue biopsy can clarify this, so early assessment is vital."
      },
      sourceIds: [1, 3, 4, 5, 10],
      image: {
        src: "assets/media/nails/subungual-melanoma.webp",
        alt: {
          tr: "Başparmak tırnağını kaldıran ve yıkıma uğratan kırmızımsı amelanotik subungual melanom nodülü",
          de: "Amelanotisches subunguales Melanom als rötlicher, die Daumennagelplatte anhebender Knoten",
          en: "Amelanotic subungual melanoma presenting as a reddish nodule elevating the thumbnail"
        },
        caption: {
          tr: "Amelanotik subungual melanom: tırnak plağını kaldıran, iyileşmeyen subungual nodül — tanı biyopsi ile konur (Figür 1a'dan kırpıldı).",
          de: "Amelanotisches subunguales Melanom: nicht heilender subungualer Knoten — Sicherung mittels Biopsie (aus Abb. 1a zugeschnitten).",
          en: "Amelanotic subungual melanoma: non-healing subungual nodule — confirmed by biopsy (cropped from Fig. 1a)."
        },
        author: "Wang et al. (Front Med)",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13690673/"
      }
    },
    {
      id: "nail-unit-scc-bowen",
      group: "diagnosis",
      title: {
        tr: "Tırnak Ünitesi Bowen Hastalığı / SCC",
        de: "Morbus Bowen / Plattenepithelkarzinom (SCC) der Nageleinheit",
        en: "Nail Unit Bowen Disease & Squamous Cell Carcinoma (SCC)"
      },
      subtitle: {
        tr: "Tırnak ünitesinin en sık malign tümörü — inatçı tek tırnak siğil/mantar/paronişi taklitçisi",
        de: "Häufigster maligner Tumor der Nageleinheit — imitiert hartnäckige Warzen, Pilz oder Paronychie",
        en: "Most common malignancy of the nail unit — mimics refractory wart, fungus, or paronychia"
      },
      definition: {
        tr: "Tırnak yatağı, lateral kıvrım veya matriksten köken alan intraepidermal (Bowen hastalığı / in situ SCC) veya invaziv skuamöz hücreli karsinomdur. Yüksek riskli HPV tipleri (özellikle HPV-16), kronik travma ve radyasyon ile ilişkilidir; çoğunlukla orta-ileri yaşta tek el parmağında görülür.",
        de: "Intraepidermales (Morbus Bowen / SCC in situ) oder invasives Plattenepithelkarzinom von Nagelbett, Falz oder Matrix. Häufig assoziiert mit Hochrisiko-HPV (v. a. HPV-16) oder chronischer Irritation; meist an einem einzelnen Finger im mittleren bis höheren Alter.",
        en: "In situ (Bowen disease) or invasive squamous cell carcinoma arising from the nail bed, lateral fold, or matrix. Often linked to high-risk HPV (notably HPV-16) or chronic trauma, usually presenting on a single fingernail in middle-aged or older adults."
      },
      typicalAppearance: {
        tr: "Tek tırnakta aylarca-yıllarca tedaviye yanıtsız verüköz (siğil benzeri) hiperkeratotik plak, lokalize onikoliz, lateral kıvrımda krutlu/eroze paronişi benzeri şişlik, uzunlamasına eritronişi veya melanonişi; ileri dönemde ülserasyon ve tırnak plağı yıkımı.",
        de: "Monodaktyle, monate- bis jahrelang therapierefraktäre verruköse Hyperkeratose, lokalisierte Onycholyse, verkrustete paronychieartige Falzschwellung, longitudinale Erythro- oder Melanonychie; später Ulzeration und Plattenzerstörung.",
        en: "Months-to-years refractory single-digit verrucous hyperkeratosis, focal onycholysis, crusted paronychia-like lateral fold swelling, longitudinal erythronychia or melanonychia; later ulceration and plate destruction."
      },
      onychodermoscopy: {
        tr: "Sarı-beyaz hiperkeratotik skuam, lokalize onikoliz, glomerüler/noktasal ve polimorf damarlar, yüzeyel hemorajik krutlar ve bazen eşlik eden düzensiz pigmentasyon. Bu bulgular şüphe uyandırır; kesin tanı biyopsi iledir.",
        de: "Gelb-weiße Hyperkeratose, lokalisierte Onycholyse, glomeruläre/punktförmige und polymorphe Gefäße sowie hämorrhagische Krusten. Der Befund begründet eine Biopsieindikation.",
        en: "Yellow-white hyperkeratosis, focal onycholysis, glomerular/dotted and polymorphic vessels, and haemorrhagic crusts. These findings support biopsy rather than definitive visual diagnosis."
      },
      differentials: {
        tr: ["Periungual / subungual verruka vulgaris (en sık yanıltıcı taklitçi!)", "Kronik paronişi", "Onikomikoz (tek tırnakta mikoloji negatif veya tedaviye yanıtsız)", "Amelanotik subungual melanom", "Subungual ekzostoz veya keratoakantom"],
        de: ["Peri-/subunguale Verruca vulgaris (häufigste Fehldiagnose!)", "Chronische Paronychie", "Onychomykose (Einzelnagel, therapierefraktär)", "Amelanotisches subunguales Melanom", "Subunguale Exostose oder Keratoakanthom"],
        en: ["Periungual / subungual viral wart (most common misdiagnosis!)", "Chronic paronychia", "Onychomycosis (refractory single digit)", "Amelanotic subungual melanoma", "Subungual exostosis or keratoacanthoma"]
      },
      compareTable: {
        headers: {
          tr: ["Özellik", "Tırnak Ünitesi SCC / Bowen Şüphesi", "Periungual Siğil (Verruka)"],
          de: ["Merkmal", "Verdacht auf SCC / Morbus Bowen", "Periunguale Warze"],
          en: ["Feature", "Suspected Nail Unit SCC / Bowen", "Periungual Wart"]
        },
        rows: [
          {
            tr: ["Yaş & Süre", "Orta-ileri yaş, tek parmak, kronik/inatçı", "Her yaş, çoklu olabilir, tedaviye yanıt verir"],
            de: ["Alter & Verlauf", "Mittleres/höheres Alter, Einzelfinger, chronisch", "Jedes Alter, oft multipel, spricht auf Therapie an"],
            en: ["Age & Course", "Middle/older adult, single digit, chronic", "Any age, often multiple, responds to treatment"]
          },
          {
            tr: ["Klinik seyir", "Siğil/mantar tedavisine yanıtsız, ülser/kanama", "Siyah tromboze kapiller noktalar, ülser beklenmez"],
            de: ["Klinischer Verlauf", "Refraktär auf Warzen-/Pilztherapie, Ulkus/Blutung", "Schwarze Kapillarpunkte, keine Ulzeration"],
            en: ["Clinical course", "Refractory to wart/fungal therapy, ulcer/bleeding", "Black thrombosed dots, no ulceration"]
          },
          {
            tr: ["Gerekli adım", "Derin tırnak yatağı/kıvrım biyopsisi + röntgen", "Konservatif siğil tedavisi; yanıtsızsa biyopsi"],
            de: ["Nächster Schritt", "Tiefe Nagelbett-/Falzbiopsie + ggf. Röntgen", "Konservative Warzentherapie; bei Versagen Biopsie"],
            en: ["Required action", "Deep nail bed/fold biopsy + X-ray if bone risk", "Standard wart therapy; biopsy if refractory"]
          }
        ]
      },
      whenToBiopsyOrRefer: {
        tr: "Erişkinde tek tırnakta 3–6 aylık standart tedaviye yanıt vermeyen siğil benzeri kitle, inatçı kronik paronişi, lokalize onikoliz veya kanamalı/ülsere lezyon mutlaka biyopsi için dermatoloji/tırnak cerrahisine sevk edilmelidir.",
        de: "Jede therapierefraktäre (3–6 Monate) warzenartige Läsion, chronische Einzelfinger-Paronychie, lokalisierte Onycholyse oder Ulzeration beim Erwachsenen ist eine klare Biopsie- und Überweisungsindikation.",
        en: "Any single-digit verrucous lesion, chronic paronychia, focal onycholysis, or ulcerated/bleeding change in an adult failing 3–6 months of standard therapy requires referral for biopsy."
      },
      management: {
        tr: "Histopatolojik tanı sonrası kemik invazyonunu değerlendirmek için direkt röntgen/MRG çekilir. Mikrografik kontrollü cerrahi (Mohs) veya tam cerrahi eksizyon standart yaklaşımdır; kemik tutulumu yoksa parmak koruyucu cerrahi çoğunlukla mümkündür.",
        de: "Nach bioptischer Sicherung Bildgebung (Röntgen/MRT) zum Ausschluss einer Knocheninfiltration. Standard ist die mikrographisch kontrollierte Chirurgie (Mohs) bzw. vollständige Exzision — ohne Knochenbefall meist fingererhaltend.",
        en: "Following biopsy confirmation, obtain X-ray/MRI to assess bone involvement. Micrographically controlled surgery (Mohs) or complete excision is standard; digit-sparing surgery is usually feasible without bone invasion."
      },
      patientExplanation: {
        tr: "Tek bir tırnakta uzun süre geçmeyen siğil benzeri kabarıklık, yara veya iltihap nadir de olsa skuamöz hücreli deri kanseri olabilir. İyileşmeyen tek tırnak sorunlarında doku örneği (biyopsi) alınması erken ve parmağı koruyan tedavi sağlar.",
        de: "Eine hartnäckige warzenartige Veränderung oder Entzündung an nur einem Nagel kann selten ein weißer Hautkrebs der Nageleinheit sein. Eine gezielte Gewebeprobe ermöglicht eine frühzeitige, fingererhaltende Behandlung.",
        en: "A persistent wart-like growth or sore on a single nail that does not heal can occasionally be squamous cell skin cancer. A targeted biopsy allows early, digit-sparing treatment."
      },
      sourceIds: [1, 3, 10, 12],
      image: {
        src: "assets/media/nails/nail-unit-scc-bowen.webp",
        alt: {
          tr: "İşaret parmağı proksimal tırnak kıvrımında koyu keratotik periungual skuamöz hücreli karsinom plağı",
          de: "Periunguales Plattenepithelkarzinom als hyperkeratotische Plaque am proximalen Nagelfalz des Zeigefingers",
          en: "Periungual squamous cell carcinoma presenting as a keratotic plaque at the proximal nail fold of the index finger"
        },
        caption: {
          tr: "Periungual skuamöz hücreli karsinom: tek parmak proksimal tırnak kıvrımında kalıcı hiperkeratotik plak — kesin tanı biyopsi ile konur.",
          de: "Periunguales Plattenepithelkarzinom: persistierende hyperkeratotische Plaque am proximalen Nagelfalz — Sicherung mittels Biopsie.",
          en: "Periungual squamous cell carcinoma: persistent keratotic plaque at the proximal nail fold — confirmed by biopsy."
        },
        author: "Macedo-Pérez et al. (Oxf Med Case Reports)",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11952882/"
      }
    }
  ]
};
