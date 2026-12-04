/* Biopsy & Excision teaching data (EN/TR; German translations live in german-locale.js).
   Educational use only. Does not replace supervised surgical training or local guidelines. */
(function () {
  "use strict";

  const sources = [
    {
      id: "awmf-melanoma",
      short: "AWMF S3 Melanoma (2020)",
      title: "S3-Leitlinie zur Diagnostik, Therapie und Nachsorge des Melanoms (Version 3.3, AWMF 032/024OL)",
      authors: "Leitlinienprogramm Onkologie (DKG, DKH, AWMF)",
      year: 2020,
      url: "https://www.leitlinienprogramm-onkologie.de/leitlinien/melanom/"
    },
    {
      id: "eado-melanoma",
      short: "EADO/EDF Melanoma (2025)",
      title: "European consensus-based interdisciplinary guideline for melanoma. Part 2: Treatment - Update 2024",
      authors: "Garbe C et al.",
      year: 2025,
      url: "https://doi.org/10.1016/j.ejca.2024.115153"
    },
    {
      id: "awmf-bcc",
      short: "AWMF S2k BCC (2023)",
      title: "S2k-Leitlinie Basalzellkarzinom der Haut (AWMF 032-021)",
      authors: "AWMF / DDG / DeCOG",
      year: 2023,
      url: "https://register.awmf.org/de/leitlinien/detail/032-021"
    },
    {
      id: "eado-bcc",
      short: "EADO/EDF BCC (2023)",
      title: "European consensus-based interdisciplinary guideline for diagnosis and treatment of basal cell carcinoma - update 2023",
      authors: "Peris K et al.",
      year: 2023,
      url: "https://doi.org/10.1016/j.ejca.2023.113254"
    },
    {
      id: "awmf-cscc",
      short: "AWMF S3 AK & cSCC (2023)",
      title: "S3-Leitlinie Aktinische Keratose und Plattenepithelkarzinom der Haut (AWMF 032-022OL)",
      authors: "Leitlinienprogramm Onkologie (DKG, DKH, AWMF)",
      year: 2023,
      url: "https://www.leitlinienprogramm-onkologie.de/leitlinien/aktinische-keratosen-und-plattenepithelkarzinom-der-haut/"
    },
    {
      id: "eado-cscc",
      short: "EADO/EDF cSCC (2023)",
      title: "European consensus-based interdisciplinary guideline for invasive cutaneous squamous cell carcinoma: Part 2. Treatment - Update 2023",
      authors: "Stratigos AJ et al.",
      year: 2023,
      url: "https://doi.org/10.1016/j.ejca.2023.113252"
    },
    {
      id: "pmc-alguire",
      short: "Alguire & Mathes (1998)",
      title: "Skin Biopsy Techniques for the Internist (JGIM, PMC1496896)",
      authors: "Alguire PC, Mathes BM",
      year: 1998,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1496896/"
    },
    {
      id: "pmc-kang-dogear",
      short: "Kang & Kang (2020)",
      title: "A Systematic Review of Cutaneous Dog Ear Deformity: A Management Algorithm (Plast Reconstr Surg Glob Open, PMC7544318)",
      authors: "Kang AS, Kang KS",
      year: 2020,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7544318/"
    },
    {
      id: "pmc-zou-ellipse",
      short: "Zou et al. (2023)",
      title: "Assessment of Mathematical Model for Elliptical Excision: Solving the Doubt About Vertex Angle and Predicting Postoperative Wound Length (BMC Surg, PMC10600676)",
      authors: "Zou R, Lin F, Hao C et al.",
      year: 2023,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10600676/"
    },
    {
      id: "pmc-myckatyn-nerve",
      short: "Myckatyn & Mackinnon (2004)",
      title: "A Review of Facial Nerve Anatomy (Semin Plast Surg, PMC2884691)",
      authors: "Myckatyn TM, Mackinnon SE",
      year: 2004,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2884691/"
    },
    {
      id: "pmc-grover-nail",
      short: "Grover & Bansal (2018)",
      title: "Nail Biopsy: A User's Manual (Indian Dermatol Online J, PMC5803938)",
      authors: "Grover C, Bansal S",
      year: 2018,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5803938/"
    },
    {
      id: "pmc-dika-nail",
      short: "Dika et al. (2023)",
      title: "The Histopathologic Evaluation of Diagnostic Procedures in Nail Melanoma (Dermatol Pract Concept, PMC10188143)",
      authors: "Dika E, Starace M et al.",
      year: 2023,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10188143/"
    },
    {
      id: "pmc-lalonde-epi",
      short: "Lalonde et al. (2003/2005)",
      title: "Dalhousie Project: Phentolamine reversal of epinephrine vasoconstriction (Can J Plast Surg, PMC3760747) & 3,110 elective digital epinephrine cases (J Hand Surg Am, 2005)",
      authors: "Nodwell T, Lalonde D (2003); Lalonde D et al. (2005)",
      year: 2005,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3760747/"
    },
    {
      id: "scherer-antithrombotic",
      short: "Scherer et al. (2021)",
      title: "Risk of complications due to antithrombotic agents in cutaneous surgery: a systematic review and meta-analysis (JDDG)",
      authors: "Scherer FD, Dressler C, Avila Valle G, Nast A",
      year: 2021,
      url: "https://doi.org/10.1111/ddg.14579"
    }
  ];

  const modules = [
    {
      id: "technique",
      number: 1,
      title: { en: "Choosing the Technique", tr: "Teknik Seçimi" },
      summary: {
        en: "Match the biopsy or excision method to the suspected diagnosis, depth requirement, and anatomical site so the pathologist receives an interpretable specimen.",
        tr: "Biyopsi veya eksizyon yöntemini ön tanıya, gereken derinliğe ve anatomik bölgeye göre seçin; böylece patolojiye yorumlanabilir bir örnek ulaşsın."
      },
      svg: "biopsy-angles",
      cards: [
        {
          title: { en: "Shave & Deep Saucerization", tr: "Tıraş (Shave) ve Derin Saucerization" },
          body: {
            en: "Superficial shave removes epidermis and upper dermis for clearly benign exophytic lesions (e.g. seborrheic keratosis, skin tags) or superficial basal cell carcinoma confirmation. Deep saucerization reaches the reticular dermis but still risks transecting the base of an invasive tumour.",
            tr: "Yüzeyel tıraş (shave) biyopsi, açıkça benign ekzofitik lezyonlarda (ör. seboreik keratoz, akrokordon) veya yüzeyel bazal hücreli karsinom doğrulamasında epidermis ve üst dermisi alır. Derin saucerization retiküler dermise ulaşır ancak invaziv bir tümörün tabanını kesme riskini hâlâ taşır."
          }
        },
        {
          title: { en: "Curettage — When NOT to Use", tr: "Küretaj — Ne Zaman UYGULANMAZ" },
          body: {
            en: "Curettage fragments tissue and destroys architectural orientation and deep margins. Never curette suspected melanoma, invasive squamous cell carcinoma, or infiltrative/morpheaform basal cell carcinoma.",
            tr: "Küretaj dokuyu parçalar; yapısal bütünlüğü ve derin cerrahi sınır değerlendirmesini ortadan kaldırır. Melanom şüphesi, invaziv skuamöz hücreli karsinom veya infiltratif/morfeiform bazal hücreli karsinomda asla küretaj yapmayın."
          }
        },
        {
          title: { en: "Punch Biopsy (3–4 mm Typical)", tr: "Punch Biyopsi (Genellikle 3–4 mm)" },
          body: {
            en: "A 3–4 mm cylindrical punch captures epidermis, dermis, and superficial subcutis, making it standard for inflammatory dermatoses (sample the active border), alopecia (4 mm parallel to hair shafts), and confirming non-melanoma skin cancer before definitive planning.",
            tr: "3–4 mm silindirik punch; epidermis, dermis ve yüzeyel subkutisi birlikte alır. İnflamatuvar dermatozlarda (aktif kenardan), alopeside (kıl şaftlarına paralel 4 mm) ve kesin cerrahi öncesi melanom dışı deri kanseri doğrulamasında standarttır."
          }
        },
        {
          title: { en: "Incisional vs Excisional Biopsy", tr: "İnsizyonel ve Eksizyonel Biyopsi" },
          body: {
            en: "Excisional biopsy removes the entire lesion into subcutis with a narrow margin (around 2 mm for suspected melanoma) and is preferred whenever feasible. Incisional biopsy is reserved for large or cosmetically sensitive lesions (e.g. facial lentigo maligna, large acral lesions) where immediate complete excision is impractical.",
            tr: "Eksizyonel biyopsi lezyonun tamamını subkutise dek dar bir sınırla (melanom şüphesinde yaklaşık 2 mm) çıkarır ve mümkün olduğunda tercih edilir. İnsizyonel biyopsi, doğrudan tam eksizyonun pratik olmadığı büyük veya kozmetik açıdan hassas lezyonlara (ör. yüzde lentigo maligna, büyük akral lezyonlar) saklanır."
          }
        }
      ],
      table: {
        title: { en: "Technique Selection by Clinical Scenario", tr: "Klinik Senaryoya Göre Teknik Seçimi" },
        headers: {
          en: ["Suspected Lesion", "Preferred Approach", "Avoid / Red Flag", "Source"],
          tr: ["Şüphelenilen Lezyon", "Önerilen Yaklaşım", "Kaçınılacak / Kırmızı Bayrak", "Kaynak"]
        },
        rows: [
          {
            cells: {
              en: [
                "Suspected melanoma",
                "Complete excisional biopsy with ~2 mm lateral margin into subcutis.",
                "Avoid superficial shave or curettage; partial punch only for large facial/acral lesions.",
                "AWMF S3 Melanoma (2020); EADO (2025)"
              ],
              tr: [
                "Melanom şüphesi",
                "Subkutise uzanan ~2 mm lateral sınırla tam eksizyonel biyopsi.",
                "Yüzeyel shave ve küretajdan kaçının; kısmi punch yalnızca büyük yüz/akral lezyonlarda.",
                "AWMF S3 Melanom (2020); EADO (2025)"
              ]
            },
            citationIds: ["awmf-melanoma", "eado-melanoma"]
          },
          {
            cells: {
              en: [
                "Basal cell carcinoma (BCC)",
                "3–4 mm punch or deep shave to confirm subtype; primary excision (3–5 mm) for small low-risk lesions.",
                "Superficial shave can miss deep infiltrative/morpheaform components.",
                "AWMF S2k BCC (2023); EADO (2023)"
              ],
              tr: [
                "Bazal hücreli karsinom (BCC)",
                "Alt tipi doğrulamak için 3–4 mm punch veya derin shave; küçük düşük riskli lezyonda 3–5 mm primer eksizyon.",
                "Yüzeyel shave derin infiltratif/morfeiform bileşeni atlayabilir.",
                "AWMF S2k BCC (2023); EADO (2023)"
              ]
            },
            citationIds: ["awmf-bcc", "eado-bcc"]
          },
          {
            cells: {
              en: [
                "cSCC / Keratoacanthoma",
                "Excisional or deep incisional biopsy reaching subcutis to assess invasion depth.",
                "Superficial shave cannot distinguish keratoacanthoma from invasive cSCC.",
                "AWMF S3 AK & cSCC (2023); EADO (2023)"
              ],
              tr: [
                "cSCC / Keratoakantom",
                "İnvazyon derinliğini değerlendirmek için subkutise ulaşan eksizyonel veya derin insizyonel biyopsi.",
                "Yüzeyel shave, keratoakantomu invaziv cSCC'den ayıramaz.",
                "AWMF S3 AK & cSCC (2023); EADO (2023)"
              ]
            },
            citationIds: ["awmf-cscc", "eado-cscc"]
          },
          {
            cells: {
              en: [
                "Inflammatory dermatoses",
                "4 mm punch from an active, untreated border (include subcutis if panniculitis suspected).",
                "Avoid excoriated, secondary-infected, or resolving lesions.",
                "Alguire & Mathes (1998)"
              ],
              tr: [
                "İnflamatuvar dermatozlar",
                "Aktif, tedavi edilmemiş kenardan 4 mm punch (pannikülit şüphesinde subkutisi dahil edin).",
                "Ekskoriye, sekonder enfekte veya gerilemekte olan lezyonlardan kaçının.",
                "Alguire & Mathes (1998)"
              ]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: [
                "Nail unit / Acral pigment",
                "Matrix punch (<=3 mm) for narrow bands; lateral longitudinal excision for wider or lateral lesions.",
                "Do not biopsy only the nail plate; refer complex matrix lesions.",
                "Grover & Bansal (2018); Dika et al. (2023)"
              ],
              tr: [
                "Tırnak ünitesi / Akral pigment",
                "Dar bantlarda <=3 mm matriks punch; geniş veya lateral lezyonlarda lateral longitudinal eksizyon.",
                "Yalnızca tırnak plağından biyopsi almayın; karmaşık matriks lezyonlarını yönlendirin.",
                "Grover & Bansal (2018); Dika et al. (2023)"
              ]
            },
            citationIds: ["pmc-grover-nail", "pmc-dika-nail"]
          },
          {
            cells: {
              en: [
                "Scalp alopecia",
                "4 mm punch oriented strictly parallel to emerging hair shafts into subcutis.",
                "Oblique angles transect follicles and reduce diagnostic yield.",
                "Alguire & Mathes (1998)"
              ],
              tr: [
                "Saçlı deri alopesisi",
                "Çıkan kıl şaftlarına tam paralel yönde subkutise kadar 4 mm punch.",
                "Eğik açılar folikülleri keser ve tanısal verimi düşürür.",
                "Alguire & Mathes (1998)"
              ]
            },
            citationIds: ["pmc-alguire"]
          }
        ]
      },
      pitfalls: {
        title: { en: "Common Pitfalls", tr: "Sık Yapılan Hatalar" },
        items: [
          {
            en: "Performing a superficial shave on a pigmented lesion suspected of melanoma: this transects the base and prevents accurate Breslow thickness staging.",
            tr: "Melanom şüphesi olan pigmente bir lezyona yüzeyel shave yapmak: tümör tabanını keser ve doğru Breslow kalınlığı evrelemesini engeller."
          },
          {
            en: "Sampling the necrotic centre of an ulcerated tumour instead of the viable, indurated border.",
            tr: "Ülsere bir tümörün canlı, indüre kenarı yerine nekrotik merkezinden örnek almak."
          },
          {
            en: "Relying on a small partial punch to rule out melanoma in a large heterogeneous macule.",
            tr: "Büyük ve heterojen bir makülde melanomu dışlamak için tek bir küçük kısmi punch biyopsiye güvenmek."
          }
        ]
      },
      sourceIds: ["awmf-melanoma", "eado-melanoma", "awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "pmc-alguire", "pmc-grover-nail", "pmc-dika-nail"]
    },
    {
      id: "planning",
      number: 2,
      title: { en: "Planning & Marking", tr: "Planlama ve İşaretleme" },
      summary: {
        en: "Mark borders, margins, and tension lines before local anaesthesia distorts the anatomy, and orient specimens for both reconstruction and pathology.",
        tr: "Lokal anestezi anatomiyi bozmadan önce lezyon sınırlarını, güvenlik payını ve gerilim çizgilerini işaretleyin; örneği hem onarım hem patoloji için yönlendirin."
      },
      svg: "ellipse-rstl",
      cards: [
        {
          title: { en: "Mark Before Anaesthesia", tr: "Anestezi Öncesi İşaretleme" },
          body: {
            en: "Outline the clinical/dermoscopic lesion border first, then draw the planned surgical margin and ellipse with a surgical skin marker before injecting local anaesthetic. Infiltration swells tissues and epinephrine blanches erythema, obscuring true borders.",
            tr: "Lokal anestezik enjekte etmeden önce klinik/dermoskopik lezyon sınırını, ardından planlanan cerrahi sınırı ve elipsi cerrahi kalemle çizin. İnfiltrasyon dokuyu şişirir, adrenalin ise eritemi soldurarak gerçek sınırları gizler."
          }
        },
        {
          title: { en: "Ellipse Geometry (3:1–4:1, <=30°)", tr: "Elips Geometrisi (3:1–4:1, <=30°)" },
          body: {
            en: "Classic fusiform excisions use a length-to-width ratio of 3:1 to 4:1 with apical (vertex) angles of 30° or less to prevent standing-cone ('dog-ear') deformities. Mathematical modelling (Zou et al., 2023) notes that exact 3:1 geometry can yield wider angles depending on curvature, so check apices visually before incising.",
            tr: "Klasik fuziform eksizyonlarda 'köpek kulağı' (standing-cone) deformitesini önlemek için 3:1–4:1 uzunluk:genişlik oranı ve <=30° tepe açısı kullanılır. Matematiksel modellemeler (Zou ve ark., 2023) eğriliğe bağlı olarak 3:1 oranın daha geniş açılar verebildiğini gösterdiğinden kesi öncesi uçları görsel olarak kontrol edin."
          }
        },
        {
          title: { en: "RSTL & Melanoma Limb Exception", tr: "RSTL ve Ekstremite Melanomu İstisnası" },
          body: {
            en: "Orient standard excisions parallel to Relaxed Skin Tension Lines (RSTLs) to minimize closure tension and scar widening. Exception: for suspected melanoma on the extremities, orient the diagnostic excision longitudinally along the limb axis (considering lymphatic drainage and future wide re-excision).",
            tr: "Standart eksizyonları kapatma gerilimini ve skar genişlemesini azaltmak için Gevşek Deri Gerilim Çizgilerine (RSTL) paralel planlayın. İstisna: ekstremitelerde melanom şüphesinde, lenfatik drenaj ve olası geniş re-eksizyon nedeniyle tanısal eksizyonu ekstremite aksına paralel (longitudinal) yönlendirin."
          }
        },
        {
          title: { en: "Orientation Suture for Pathology", tr: "Patoloji İçin Yön Sütürü" },
          body: {
            en: "Place a single non-absorbable orientation stitch (for example at 12 o'clock / superior) immediately upon excision and record its exact anatomical meaning on the pathology request form.",
            tr: "Eksizyonun hemen ardından tek bir emilmeyen yön sütürü (örneğin saat 12 / süperior) koyun ve bunun tam anatomik karşılığını patoloji istem formuna yazın."
          }
        }
      ],
      pitfalls: {
        title: { en: "Common Pitfalls", tr: "Sık Yapılan Hatalar" },
        items: [
          {
            en: "Injecting lidocaine with epinephrine before marking: blanching and oedema make the tumour margin invisible.",
            tr: "İşaretleme yapmadan adrenalinli lidokain enjekte etmek: soluklaşma ve ödem tümör sınırını görünmez kılar."
          },
          {
            en: "Making a short, blunt ellipse (<2.5:1): this produces dog-ears at both ends that require secondary lengthening.",
            tr: "Kısa ve küt bir elips (<2.5:1) çizmek: her iki uçta sonradan uzatma gerektiren köpek kulağı deformitesi oluşturur."
          },
          {
            en: "Excising a suspected limb melanoma transversely across the extremity, complicating later wide excision.",
            tr: "Ekstremitedeki şüpheli bir melanomu transvers eksize ederek sonraki geniş re-eksizyonu zorlaştırmak."
          }
        ]
      },
      sourceIds: ["awmf-melanoma", "pmc-kang-dogear", "pmc-zou-ellipse", "pmc-alguire"]
    },
    {
      id: "regions",
      number: 3,
      title: { en: "Regional Guide", tr: "Bölgesel Rehber" },
      summary: {
        en: "Anatomical landmarks, cosmetic subunits, danger zones, and closure considerations across six outpatient body regions.",
        tr: "Poliklinik pratiğinde altı anatomik bölgede önemli işaret noktaları, kozmetik alt üniteler, tehlike bölgeleri ve kapatma yaklaşımları."
      },
      cards: [
        {
          title: { en: "Face: Subunits, Free Margins & Nerve Danger Zones", tr: "Yüz: Alt Üniteler, Serbest Kenarlar ve Sinir Tehlike Bölgeleri" },
          body: {
            en: "Respect cosmetic subunits and avoid distorting free margins (eyelid, lip, nasal ala). Temporal branch of CN VII: runs superficially over the zygomatic arch inside the triangle (0.5 cm below tragus to 1.5–2.0 cm above lateral brow and 1.5–2.0 cm lateral to outer canthus) — injury causes frontalis paralysis. Marginal mandibular branch: runs up to 1–2 cm below the inferior mandibular border posterior to the facial vessels — injury causes asymmetric smile/lower lip drop.",
            tr: "Kozmetik alt ünitelere uyun ve serbest kenarları (göz kapağı, dudak, burun kanadı) çekmeyin. Fasiyal sinirin temporal dalı: zigomatik ark üzerinde yüzeyel seyreder (tragustan 0,5 cm aşağıdan lateral kaşın 1,5–2,0 cm üstüne ve dış kantusun 1,5–2,0 cm lateraline uzanan üçgen) — yaralanması frontalis felcine yol açar. Marjinal mandibular dal: fasiyal damarların posteriorunda mandibula alt kenarının 1–2 cm altına dek inebilir — yaralanması asimetrik gülümsemeye yol açar."
          }
        },
        {
          title: { en: "Scalp: Vascularity, Hair Direction & Closure", tr: "Saçlı Deri: Damarlanma, Kıl Yönü ve Kapatma" },
          body: {
            en: "Rich vascularity leads to brisk bleeding; bevel incisions parallel to hair shafts to avoid permanent follicular transection and alopecia. Galeal inelasticity limits primary closure of larger defects; subgaleal undermining or referral for flap/secondary intention healing may be needed.",
            tr: "Zengin damarlanma hızlı kanamaya yol açar; kalıcı folikül kesisi ve alopesiyi önlemek için kesileri kıl şaftlarına paralel açıyla yapın. Galea esnekliğinin az olması büyük defektlerde primer kapatmayı sınırlar; subgaleal undermining veya flep/sekonder iyileşme için yönlendirme gerekebilir."
          }
        },
        {
          title: { en: "Trunk & Back: Tension & Spread Scars", tr: "Gövde ve Sırt: Gerilim ve Genişleyen Skarlar" },
          body: {
            en: "Thick dermis and high resting tension (especially upper back and shoulders) predispose to widened scars and dehiscence. Buried dermal absorbable sutures are essential to offload tension, and epidermal sutures often remain 10–14 days on the back.",
            tr: "Kalın dermis ve yüksek istirahat gerilimi (özellikle üst sırt ve omuzlar) skar genişlemesine ve yara ayrılmasına zemin hazırlar. Gerilimi azaltmak için gömülü dermal emilebilir sütürler şarttır; sırtta epidermal dikişler sıklıkla 10–14 gün bırakılır."
          }
        },
        {
          title: { en: "Extremities: Lymphatics & Dependent Oedema", tr: "Ekstremiteler: Lenfatikler ve Bağımlı Ödem" },
          body: {
            en: "Lower legs heal more slowly due to lower vascularity, thin subcutaneous tissue over the shin, and dependent oedema. For suspected melanoma on limbs, orient diagnostic excisions longitudinally along the extremity.",
            tr: "Alt ekstremiteler daha düşük damarlanma, tibia ön yüzünde ince subkutis ve bağımlı ödem nedeniyle daha yavaş iyileşir. Ekstremitelerde melanom şüphesinde tanısal eksizyonu ekstremite aksına paralel (longitudinal) planlayın."
          }
        },
        {
          title: { en: "Hands, Feet & Acral Skin", tr: "Eller, Ayaklar ve Akral Deri" },
          body: {
            en: "Thick stratum corneum and minimal skin laxity make primary closure tight; avoid deep blind dissection near digital nerves and tendons. For suspected acral melanoma, orient excisions carefully and refer complex plantar/digital reconstructions.",
            tr: "Kalın stratum korneum ve sınırlı deri gevşekliği primer kapatmayı gergin kılar; dijital sinirler ve tendonlar yakınında kör derin diseksiyondan kaçının. Akral melanom şüphesinde eksizyon yönünü dikkatle planlayın ve karmaşık plantar/dijital onarımları yönlendirin."
          }
        },
        {
          title: { en: "Nail Unit: Matrix Preservation & Referral", tr: "Tırnak Ünitesi: Matriks Korunması ve Yönlendirme" },
          body: {
            en: "Narrow longitudinal melanonychia (<=3 mm) in the distal matrix may be sampled with a <=3 mm matrix punch; wider bands or lateral lesions often require lateral longitudinal excision. Refer proximal matrix lesions, suspected nail melanoma, or patients without local nail-surgery experience.",
            tr: "Distal matriksteki dar longitudinal melanonişi (<=3 mm) <=3 mm matriks punch ile örneklenebilir; daha geniş bantlar veya lateral lezyonlar sıklıkla lateral longitudinal eksizyon gerektirir. Proksimal matriks lezyonlarını, tırnak melanomu şüphesini veya cerrahi deneyimi olmayan olguları yönlendirin."
          }
        }
      ],
      pitfalls: {
        title: { en: "Common Pitfalls", tr: "Sık Yapılan Hatalar" },
        items: [
          {
            en: "Using deep blind electrocautery in the temple or along the jawline, risking thermal injury to facial nerve branches.",
            tr: "Şakak bölgesinde veya çene hattı boyunca derin ve kör elektrokoter kullanmak; fasiyal sinir dallarında termal hasar riski doğurur."
          },
          {
            en: "Skipping buried dermal sutures on the upper back, leading to wound dehiscence after suture removal.",
            tr: "Üst sırtta gömülü dermal sütür koymamak; dikiş alımı sonrası yara ayrılmasına yol açar."
          }
        ]
      },
      sourceIds: ["pmc-myckatyn-nerve", "awmf-melanoma", "pmc-grover-nail", "pmc-dika-nail", "pmc-alguire"]
    },
    {
      id: "anaesthesia",
      number: 4,
      title: { en: "Anaesthesia & Haemostasis", tr: "Anestezi ve Hemostaz" },
      summary: {
        en: "Safe maximum lidocaine dosing, modern evidence on epinephrine in digits and nose, and evidence-based antithrombotic management.",
        tr: "Güvenli maksimum lidokain dozları, parmak ve burunda adrenalin kullanımına dair güncel kanıtlar ve kanıta dayalı antikoagülan/antiagregan yönetimi."
      },
      cards: [
        {
          title: { en: "Lidocaine Dosing Limits (Adults)", tr: "Lidokain Maksimum Dozları (Erişkin)" },
          body: {
            en: "Plain lidocaine: maximum 4.5 mg/kg (commonly capped at ~300–350 mg). Lidocaine with epinephrine: maximum 7 mg/kg (commonly capped at ~500 mg). Aspirate before injecting in vascular zones and monitor for early systemic toxicity (perioral numbness, tinnitus).",
            tr: "Adrenalinsiz lidokain: maksimum 4,5 mg/kg (genellikle ~300–350 mg üst sınır). Adrenalinli lidokain: maksimum 7 mg/kg (genellikle ~500 mg üst sınır). Damarlı bölgelerde enjeksiyon öncesi aspire edin ve erken sistemik toksisite bulgularını (perioral uyuşma, kulak çınlaması) izleyin."
          }
        },
        {
          title: { en: "Epinephrine in Digits & Nose", tr: "Parmak ve Burunda Adrenalin Kullanımı" },
          body: {
            en: "Prospective series (Lalonde et al., 2005: 3,110 consecutive finger/hand cases) show standard commercial lidocaine with epinephrine (1:100,000–1:200,000) is safe in healthy digits and nose, with phentolamine available as a reversal agent. Avoid or use extreme caution in severe peripheral vascular disease, active Raynaud's phenomenon, or thromboangiitis obliterans.",
            tr: "Prospektif seriler (Lalonde ve ark., 2005: 3.110 ardışık el/parmak vakası), standart ticari adrenalinli lidokainin (1:100.000–1:200.000) sağlıklı parmak ve burunda güvenli olduğunu, gerekirse fentolamin ile geri döndürülebileceğini göstermektedir. Ağır periferik arter hastalığı, aktif Raynaud fenomeni veya tromboanjiitis obliteransta kaçının."
          }
        },
        {
          title: { en: "Anticoagulants & Antiplatelets", tr: "Antikoagülan ve Antiagreganlar" },
          body: {
            en: "Scherer et al. (2021) and dermatologic surgery reviews support continuing single antiplatelet therapy (e.g. aspirin) and therapeutic warfarin (INR <=3.0–3.5) for minor cutaneous procedures, as stopping them raises thromboembolic risk. DOACs (apixaban, rivaroxaban, dabigatran, edoxaban) are also frequently continued for low-risk minor excisions with meticulous haemostasis; coordinate complex or dual-therapy patients with the prescribing physician.",
            tr: "Scherer ve ark. (2021) ve dermatolojik cerrahi derlemeleri, kesilmesinin tromboembolik riski artırması nedeniyle minör kutanöz işlemlerde tekli antiagreganın (ör. aspirin) ve terapötik varfarinin (INR <=3,0–3,5) devamını destekler. DOAK'lar (apiksaban, rivaroksaban, dabigatran, edoksaban) da düşük kanama riskli minör eksizyonlarda özenli hemostazla sıklıkla devam ettirilir; karmaşık veya ikili tedavili hastaları reçete eden hekimle koordine edin."
          }
        }
      ],
      pitfalls: {
        title: { en: "Common Pitfalls", tr: "Sık Yapılan Hatalar" },
        items: [
          {
            en: "Stopping aspirin or warfarin unnecessarily for a small punch or ellipse, exposing the patient to stroke or myocardial infarction.",
            tr: "Küçük bir punch veya elips için aspirin ya da varfarini gereksiz yere keserek hastayı inme veya miyokard enfarktüsü riskine sokmak."
          },
          {
            en: "Failing to wait 7–10 minutes after injecting epinephrine-containing anaesthetic before incising, losing the vasoconstrictive haemostatic benefit.",
            tr: "Adrenalinli anestezik enjeksiyonu sonrası kesi için 7–10 dakika beklememek ve vazokonstriktif hemostaz avantajını kaybetmek."
          }
        ]
      },
      sourceIds: ["pmc-lalonde-epi", "scherer-antithrombotic", "pmc-alguire"]
    },
    {
      id: "closure",
      number: 5,
      title: { en: "Closure & Wound Care", tr: "Kapatma ve Yara Bakımı" },
      summary: {
        en: "Layered closure reduces tension and scar spread. Select suture calibre and removal timing by anatomical region.",
        tr: "Katmanlı kapatma gerilimi ve skar genişlemesini azaltır. Sütür kalınlığını ve dikiş alma zamanını anatomik bölgeye göre belirleyin."
      },
      table: {
        title: { en: "Suture Material, Size & Removal Timing by Region", tr: "Bölgeye Göre Sütür Materyali, Kalınlığı ve Alım Zamanı" },
        headers: {
          en: ["Region", "Deep Dermal (Absorbable)", "Epidermal (Non-absorbable)", "Removal Timing", "Notes / Source"],
          tr: ["Bölge", "Derin Dermal (Emilebilir)", "Epidermal (Emilmeyen)", "Alım Zamanı", "Notlar / Kaynak"]
        },
        rows: [
          {
            cells: {
              en: [
                "Face",
                "5-0 absorbable (e.g. polyglactin) if tension present",
                "5-0 or 6-0 monofilament (nylon / polypropylene)",
                "3–5 days",
                "Early removal prevents cross-hatch track marks (Alguire & Mathes, 1998)."
              ],
              tr: [
                "Yüz",
                "Gerilim varsa 5-0 emilebilir (ör. poliglaktin)",
                "5-0 veya 6-0 monofilaman (naylon / polipropilen)",
                "3–5 gün",
                "Erken alım dikiş izi (tren rayı) oluşumunu önler (Alguire & Mathes, 1998)."
              ]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: [
                "Scalp",
                "4-0 absorbable (optional; galeal if deep)",
                "4-0 or 5-0 monofilament (or staples)",
                "7–10 days",
                "Good vascularity; choose high-contrast suture colour in dark hair (Alguire & Mathes, 1998)."
              ],
              tr: [
                "Saçlı deri",
                "4-0 emilebilir (gerekirse; derinse galeal)",
                "4-0 veya 5-0 monofilaman (veya stapler)",
                "7–10 gün",
                "Damarlanması iyidir; koyu saçta kontrast renkli sütür seçin (Alguire & Mathes, 1998)."
              ]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: [
                "Trunk & Back",
                "3-0 or 4-0 absorbable buried dermal",
                "3-0 or 4-0 monofilament",
                "7–14 days (10–14 days on back)",
                "Sources vary (7–10 vs 10–14 days) depending on back tension and deep sutures (Alguire & Mathes, 1998)."
              ],
              tr: [
                "Gövde ve Sırt",
                "3-0 veya 4-0 emilebilir gömülü dermal",
                "3-0 veya 4-0 monofilaman",
                "7–14 gün (sırtta 10–14 gün)",
                "Kaynaklar sırt gerilimi ve derin sütür varlığına göre 7–10 ila 10–14 gün arası değişir (Alguire & Mathes, 1998)."
              ]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: [
                "Upper Extremities",
                "4-0 absorbable buried dermal",
                "3-0 or 4-0 monofilament",
                "7–10 days",
                "Extend toward 10–14 days over joints (Alguire & Mathes, 1998)."
              ],
              tr: [
                "Üst Ekstremiteler",
                "4-0 emilebilir gömülü dermal",
                "3-0 veya 4-0 monofilaman",
                "7–10 gün",
                "Eklem üzerlerinde 10–14 güne uzatın (Alguire & Mathes, 1998)."
              ]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: [
                "Lower Extremities",
                "4-0 absorbable buried dermal",
                "3-0 or 4-0 monofilament",
                "10–14 days",
                "Slower healing and dependent oedema require longer support (Alguire & Mathes, 1998)."
              ],
              tr: [
                "Alt Ekstremiteler",
                "4-0 emilebilir gömülü dermal",
                "3-0 veya 4-0 monofilaman",
                "10–14 gün",
                "Yavaş iyileşme ve bağımlı ödem nedeniyle daha uzun destek gerekir (Alguire & Mathes, 1998)."
              ]
            },
            citationIds: ["pmc-alguire"]
          }
        ]
      },
      cards: [
        {
          title: { en: "Wound Care & Complication Prevention", tr: "Yara Bakımı ve Komplikasyon Önleme" },
          body: {
            en: "Keep the wound clean and moist (e.g. plain petrolatum) under a light dressing; avoid tension-inducing exercise until sutures are out. Monitor for haematoma (strict haemostasis + pressure dressing), infection (asepsis), and wound dehiscence (buried dermal sutures).",
            tr: "Yarayı hafif bir pansuman altında temiz ve nemli tutun (ör. sade vazelin); dikişler alınana kadar gerilim yaratacak egzersizlerden kaçının. Hematom (tam hemostaz + baskılı pansuman), enfeksiyon (asepsi) ve yara ayrılması (gömülü dermal sütürler) açısından izleyin."
          }
        }
      ],
      pitfalls: {
        title: { en: "Common Pitfalls", tr: "Sık Yapılan Hatalar" },
        items: [
          {
            en: "Leaving facial sutures in for 7–10 days, causing permanent 'railroad' track marks.",
            tr: "Yüzdeki dikişleri 7–10 gün bırakarak kalıcı 'tren rayı' dikiş izlerine yol açmak."
          },
          {
            en: "Tying epidermal sutures too tightly: post-operative oedema causes strangulation and tissue necrosis.",
            tr: "Epidermal düğümleri aşırı sıkı bağlamak: ameliyat sonrası ödemle doku boğulmasına ve nekroza neden olur."
          }
        ]
      },
      sourceIds: ["pmc-alguire", "pmc-kang-dogear"]
    },
    {
      id: "referral",
      number: 6,
      title: { en: "When to Refer (MKC / Plastic / Dermatosurgery)", tr: "Ne Zaman Sevk Edilmeli (MKC / Plastik / Dermatoşirürji)" },
      summary: {
        en: "Concrete guideline criteria for referring to Microscopically Controlled Surgery (MKC / Mohs-equivalent), dermatosurgery, or plastic/maxillofacial surgery.",
        tr: "Mikroskobik Kontrollü Cerrahi (MKC / Mohs eşdeğeri), dermatoşirürji veya plastik/maksillofasiyal cerrahiye sevk için somut kılavuz ölçütleri."
      },
      cards: [
        {
          title: { en: "High-Risk Anatomical Sites & Free Margins", tr: "Yüksek Riskli Anatomik Bölgeler ve Serbest Kenarlar" },
          body: {
            en: "Refer lesions in the facial H-zone (eyelids, nose, lips, ears, periorbital/canthal areas), nail unit, or genitalia, especially when primary closure would distort free margins.",
            tr: "Yüzün H-zonundaki (göz kapakları, burun, dudaklar, kulaklar, periorbital/kantal bölgeler), tırnak ünitesindeki veya genital bölgedeki lezyonları, özellikle primer kapatma serbest kenarları bozacaksa sevk edin."
          }
        },
        {
          title: { en: "Tumour Factors (AWMF / EADO Criteria)", tr: "Tümör Faktörleri (AWMF / EADO Ölçütleri)" },
          body: {
            en: "Refer for MKC (3D paraffin histology or Mohs) in recurrent BCC/cSCC, poorly defined clinical borders, high-risk BCC subtypes (infiltrative, morpheaform/sclerosing), or high-risk cSCC (diameter >=2 cm, thickness >6 mm or invasion beyond subcutis, perineural invasion, or poor differentiation G3/G4).",
            tr: "Nüks BCC/cSCC, belirsiz klinik sınırlar, yüksek riskli BCC alt tipleri (infiltratif, morfeiform/sklerozan) veya yüksek riskli cSCC (çap >=2 cm, kalınlık >6 mm veya subkutis ötesi invazyon, perinöral invazyon, kötü diferansiasyon G3/G4) durumlarında MKC (3D parafin histoloji veya Mohs) için sevk edin."
          }
        },
        {
          title: { en: "Reconstruction & Trainee Experience", tr: "Onarım İhtiyacı ve Asistan Deneyimi" },
          body: {
            en: "Refer whenever closure requires local flaps or skin grafts, when R0 confirmation is needed before complex reconstruction (AWMF advises against immediate flap closure before tumour-free margins are confirmed in high-risk facial tumours), or when the procedure exceeds your supervised surgical experience.",
            tr: "Kapatma lokal flep veya deri grefti gerektiriyorsa, karmaşık onarım öncesi R0 doğrulaması şartsa (AWMF, yüksek riskli yüz tümörlerinde tümörsüz sınır doğrulanmadan hemen flep kapatmasını önermez) veya işlem gözetimli cerrahi deneyiminizi aşıyorsa sevk edin."
          }
        }
      ],
      pitfalls: {
        title: { en: "Common Pitfalls", tr: "Sık Yapılan Hatalar" },
        items: [
          {
            en: "Performing an immediate local flap over an unverified high-risk facial BCC/cSCC, which buries residual tumour under shifted tissue.",
            tr: "Sınırları doğrulanmamış yüksek riskli bir yüz BCC/cSCC'si üzerine hemen lokal flep çevirmek; kalıntı tümörü kaydırılan dokunun altına gömer."
          },
          {
            en: "Attempting a wide excision in a facial danger zone or free margin without senior supervision.",
            tr: "Kıdemli gözetimi olmadan yüz tehlike bölgesinde veya serbest kenarda geniş eksizyon denemek."
          }
        ]
      },
      sourceIds: ["awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "awmf-melanoma", "eado-melanoma"]
    },
    {
      id: "pathology",
      number: 7,
      title: { en: "Pathology Request Essentials", tr: "Patoloji İstem Formu Temelleri" },
      summary: {
        en: "Give the dermatopathologist the clinical, dermoscopic, and orientation context needed for an accurate report.",
        tr: "Dermatopatoloğa doğru bir rapor için gereken klinik, dermoskopik ve yönelim bilgilerini eksiksiz iletin."
      },
      cards: [
        {
          title: { en: "Clinical & Dermoscopic Context", tr: "Klinik ve Dermoskopik Bağlam" },
          body: {
            en: "Include age, sex, exact anatomical site, lesion size, duration/change, immunosuppression, and your leading dermoscopic suspicion (e.g. 'pigmented lesion with atypical network, rule out melanoma' or 'suspected infiltrative BCC').",
            tr: "Yaş, cinsiyet, tam anatomik yerleşim, lezyon boyutu, süre/değişim öyküsü, immünsüpresyon durumu ve başlıca dermoskopik şüphenizi (ör. 'atipik ağlı pigmente lezyon, melanom ekartasyonu' veya 'infiltratif BCC şüphesi') yazın."
          }
        },
        {
          title: { en: "Orientation & Margin Mapping", tr: "Yönelim ve Sınır İşaretleme" },
          body: {
            en: "State the orientation stitch position (e.g. 'long suture at 12 o'clock / superior') and include a simple anatomical sketch so any positive margin can be re-excised accurately.",
            tr: "Yön sütürünün yerini (ör. 'uzun sütür saat 12 / süperior') belirtin ve pozitif bir sınır saptandığında doğru yerden re-eksizyon yapılabilmesi için basit bir anatomik kroki ekleyin."
          }
        },
        {
          title: { en: "Specimen Capability by Technique", tr: "Tekniğe Göre Örnek Yeterliliği" },
          body: {
            en: "Complete excision enables full Breslow thickness, Clark level, ulceration, and lateral/deep margin assessment. Punch biopsy assesses epidermal/dermal architecture but only samples one focal area; superficial shave cannot assess deep invasion.",
            tr: "Tam eksizyon; Breslow kalınlığı, Clark düzeyi, ülserasyon ve lateral/derin sınır değerlendirmesini sağlar. Punch biyopsi epidermal/dermal mimariyi gösterir ancak yalnızca tek bir odağı örnekler; yüzeyel shave derin invazyonu değerlendiremez."
          }
        }
      ],
      pitfalls: {
        title: { en: "Common Pitfalls", tr: "Sık Yapılan Hatalar" },
        items: [
          {
            en: "Sending 'skin lesion, rule out malignancy' without site, age, or dermoscopic suspicion.",
            tr: "Yerleşim, yaş veya dermoskopik şüphe belirtmeden yalnızca 'deri lezyonu, malignite ekartasyonu' yazarak örnek göndermek."
          },
          {
            en: "Forgetting to document the orientation suture on the form, rendering a positive margin report unlocalizable.",
            tr: "Yön sütürünü forma yazmayı unutmak; pozitif sınır raporunun hangi kenara ait olduğunun bulunamamasına yol açar."
          }
        ]
      },
      sourceIds: ["awmf-melanoma", "eado-melanoma", "pmc-alguire"]
    }
  ];

  window.DOCUTIS_BIOPSY_DATA = Object.freeze({
    disclaimer: {
      en: "Educational use only. Does not replace supervised surgical training or local guidelines.",
      tr: "Eğitim amaçlıdır. Gözetimli cerrahi eğitimin ve yerel kılavuzların yerini tutmaz."
    },
    sources: Object.freeze(sources),
    modules: Object.freeze(modules)
  });
}());
