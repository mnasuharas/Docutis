/* Docutis Scalp, Hair & Nail Case Practice — Trilingual Educational Cases (TR / DE / EN).
   Educational practice only; no definitive diagnostic claims. Lazy-loaded when opened. */
window.DOCUTIS_HAIRNAIL_CASES = {
  disclaimer: {
    tr: "Eğitim amaçlı vaka pratiğidir; kesin tanı veya bireysel tedavi protokolü yerine geçmez. Şüpheli skatrisyel alopesilerde, tek tırnak pigmentasyonlarında ve iyileşmeyen subungual nodüllerde biyopsi endikasyonu klinik ve dermoskopik muayene ile değerlendirilmelidir.",
    de: "Klinisches Falltraining zu Bildungszwecken; ersetzt weder eine sichere Diagnose noch individuelle Therapieentscheidungen. Bei Verdacht auf vernarbende Alopezie, unklaren Einzelnagel-Pigmentierungen oder nicht heilenden subungualen Knoten ist die Biopsieindikation stets klinisch und dermatoskopisch zu prüfen.",
    en: "Educational case practice only; not a definitive diagnosis or individual treatment protocol. For suspected cicatricial alopecia, single-digit nail pigmentation, or non-healing subungual nodules, evaluate biopsy indication alongside clinical and dermoscopic examination."
  },
  sources: [
    {
      id: 1,
      citation: "Addari G, Corbeddu M, Mugheddu C, Chessa M, et al. Tinea Capitis Induced by Barber Shaving: Isolation of Trichophyton tonsurans. J Clin Med. 2025;14(2):622 (PMC11766191).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11766191/"
    },
    {
      id: 2,
      citation: "Kołcz K, Krawczyk-Wołoszyn K, Reich A, Żychowska M. Pruritus in Lichen Planopilaris and Frontal Fibrosing Alopecia—Clinical Characteristics and Dermoscopic Correlations. J Clin Med. 2024;13(16):4898 (PMC11355708).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11355708/"
    },
    {
      id: 3,
      citation: "Brunetti T, Misciali C, Rapparini L, et al. Scalp Biopsies for Alopecia. Dermatopathology (Basel). 2026;13(3):44 (PMC13605222).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
    },
    {
      id: 4,
      citation: "Yu Z, Kaizhi S, Jianwen H, et al. A deep learning-based approach toward differentiating scalp psoriasis and seborrheic dermatitis from dermoscopic images. Front Med (Lausanne). 2022;9:965423 (PMC9669613).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9669613/"
    },
    {
      id: 5,
      citation: "Moulonguet I, Caucanas M, Goettmann S. Longitudinal Melanonychia in Children: Clinical and Histopathologic Features and Management with Literature Update. Dermatopathology (Basel). 2026;13(1):13 (PMC13024796).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13024796/"
    },
    {
      id: 6,
      citation: "Abdo HM, Hassab-El-Naby HM, Bashtar MR, et al. Prevalence of onychomycosis among psoriasis patients: a clinico-mycological and dermoscopic comparative cross sectional study. Sci Rep. 2024 (PMC11408611).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11408611/"
    },
    {
      id: 7,
      citation: "Zhong J, Ali K, Yang P, Zhao X, et al. A microscopic transungual surgical approach for subungual glomus tumor resection. Front Med (Lausanne). 2025;12:1607299 (PMC12392112).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12392112/"
    },
    {
      id: 8,
      citation: "Zhang A, Kuang H, Chang F, Li H, et al. Pseudomonas aeruginosa and Burkholderia cepacia complex co-infection in green nail syndrome: a case report. Front Med (Lausanne). 2026;13:1751352 (PMC12967951).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12967951/"
    },
    {
      id: 9,
      citation: "Wang H, Wang P, Suo Y, Lu K, et al. Amelanotic subungual melanoma becoming clinically apparent within 24 h after minor blunt trauma: a case report. Front Med (Lausanne). 2026;13:1991898 (PMC13690673).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13690673/"
    },
    {
      id: 10,
      citation: "Levit EK, Kagen MH, Scher RK, Grossman M, Altman E. The ABC rule for clinical detection of subungual melanoma. J Am Acad Dermatol. 2000;42(2 Pt 1):269–274.",
      url: "https://pubmed.ncbi.nlm.nih.gov/10642684/"
    },
    {
      id: 11,
      citation: "Rudnicka L, Olszewska M, Rakowska A, Slowinska M. Trichoscopy update 2011. J Dermatol Case Rep. 2011;5(4):82–88.",
      url: "https://pubmed.ncbi.nlm.nih.gov/22408709/"
    },
    {
      id: 12,
      citation: "Piraccini BM, Alessandrini A, Starace M. Onychoscopy: dermoscopy of the nails. Dermatol Clin. 2018;36(4):431–438.",
      url: "https://pubmed.ncbi.nlm.nih.gov/30201152/"
    }
  ],
  cases: [
    {
      id: "hn-hair-01",
      domain: "hair",
      relatedRecordId: "tinea-capitis",
      sourceIds: [1, 11],
      title: {
        tr: "Saçlı Deride Siyah Noktalı Skuamlı Plak",
        de: "Schuppende Kopfhautplaque mit schwarzen Punkten",
        en: "Scaly Scalp Patch with Black Dots"
      },
      history: {
        tr: "Genç erişkin erkek hasta, temporal saçlı deride haftalardır süren kaşıntılı, hafif eritemli, skuamlı ve kısa kırık kıllar içeren dökülme alanı ile başvuruyor.",
        de: "Junger erwachsener Patient mit seit Wochen bestehendem, juckendem, leicht gerötetem und schuppendem Alopezieareal temporal mit kurz abgebrochenen Haaren.",
        en: "Young adult male presenting with a weeks-long pruritic, mildly erythematous, scaly patch of hair loss in the temporal scalp containing short broken hairs."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-hair-01-clinical.webp",
          role: "clinical",
          alt: {
            tr: "Temporal saçlı deride siyah noktalar ve ince skuamlar içeren lokalize dökülme alanı",
            de: "Umschriebenes Alopezieareal temporal mit schwarzen Punkten und feiner Schuppung",
            en: "Localized temporal scalp patch showing black dots and fine scaling"
          },
          caption: {
            tr: "Klinik görünüm: temporal bölgede skuamlı, siyah noktalar içeren alopesi odağı (Fig. 4a'dan kırpıldı).",
            de: "Klinik: schuppendes Alopezieareal temporal mit schwarzen Punkten (aus Abb. 4a zugeschnitten).",
            en: "Clinical view: scaly temporal alopecic patch with black dots (cropped from Fig. 4a)."
          },
          author: "Addari et al. (J Clin Med, 2025)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11766191/"
        },
        {
          src: "assets/media/hairnail-cases/hn-hair-01-trichoscopy.webp",
          role: "trichoscopy",
          alt: {
            tr: "Trikoskopide siyah noktalar, kırık kıllar ve eritemli zeminde sarımsı skuamlar",
            de: "Trichoskopie mit schwarzen Punkten, abgebrochenen Haaren und gelblicher Schuppung auf Erythem",
            en: "Trichoscopy showing black dots, broken hairs, and yellowish scale on erythema"
          },
          caption: {
            tr: "Trikoskopi: çok sayıda siyah nokta, kırık kıllar ve perifoliküler skuamlar (Fig. 4b'den kırpıldı).",
            de: "Trichoskopie: zahlreiche schwarze Punkte, abgebrochene Haare und Schuppung (aus Abb. 4b zugeschnitten).",
            en: "Trichoscopy: numerous black dots, broken hairs, and scale (cropped from Fig. 4b)."
          },
          author: "Addari et al. (J Clin Med, 2025)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11766191/"
        }
      ],
      differentials: [
        { tr: "Tinea capitis (ön tanı)", de: "Tinea capitis (Verdachtsdiagnose)", en: "Tinea capitis (preliminary diagnosis)" },
        { tr: "Alopecia areata", de: "Alopecia areata", en: "Alopecia areata" },
        { tr: "Trikotillomani", de: "Trichotillomanie", en: "Trichotillomania" },
        { tr: "Saçlı deri psoriazisi / seboreik dermatit", de: "Kopfhautpsoriasis / seborrhoische Dermatitis", en: "Scalp psoriasis / seborrheic dermatitis" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Klinik ve trikoskopi görüntülerinde en belirgin bulgular hangileridir?",
            de: "1. Welche Befunde fallen klinisch und trichoskopisch am deutlichsten auf?",
            en: "1. Which findings are most prominent on clinical and trichoscopic views?"
          },
          options: [
            { tr: "Siyah noktalar, kırık kıllar ve eritemli zeminde skuam", de: "Schwarze Punkte, abgebrochene Haare und Schuppung auf Erythem", en: "Black dots, broken hairs, and scaling on an erythematous base" },
            { tr: "Folikül ağızlarının tamamen kaybı ve parlak beyaz skar alanları", de: "Vollständiger Verlust der Follikelostien und glänzend weiße Narbenareale", en: "Complete loss of follicular openings with shiny white scar areas" },
            { tr: "Yalnızca saç kalınlığı farklılığı (anizotrikozis) ve sarı nokta yokluğu", de: "Ausschließlich Haarkalibervarianz (Anisotrichose) ohne Schuppung", en: "Isolated hair shaft diameter diversity (anisotrichosis) without scale" },
            { tr: "Düzenli dizilmiş kıvrık kırmızı damar halkaları", de: "Regelmäßig angeordnete gewundene rote Gefäßschlingen", en: "Regularly arranged twisted red vascular loops" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Bu klinik ve trikoskopik tabloda en olası ön tanı nedir?",
            de: "2. Was ist bei diesem klinisch-trichoskopischen Bild die wahrscheinlichste Verdachtsdiagnose?",
            en: "2. What is the most likely preliminary diagnosis?"
          },
          options: [
            { tr: "Androgenetik alopesi", de: "Androgenetische Alopezie", en: "Androgenetic alopecia" },
            { tr: "Tinea capitis", de: "Tinea capitis", en: "Tinea capitis" },
            { tr: "Frontal fibrozan alopesi", de: "Frontal fibrosierende Alopezie", en: "Frontal fibrosing alopecia" },
            { tr: "Telogen effluvium", de: "Telogenes Effluvium", en: "Telogen effluvium" }
          ],
          correctIndex: 1
        },
        {
          prompt: {
            tr: "3. Tanıyı doğrulamak için en uygun sonraki adım hangisidir?",
            de: "3. Welcher nächste Schritt ist zur Sicherung am sinnvollsten?",
            en: "3. What is the most appropriate next step to confirm the suspicion?"
          },
          options: [
            { tr: "Skuam ve kırık kıllardan KOH direkt mikroskopi ve mantar kültürü (veya PCR) alınması", de: "Nativpräparat (KOH) und Pilzkultur (bzw. PCR) aus Schuppen und Haarstümpfen", en: "KOH direct microscopy and fungal culture (or PCR) from scale and broken hairs" },
            { tr: "Yalnızca topikal kortikosteroid başlanması", de: "Alleiniger Beginn einer topischen Kortikosteroidtherapie", en: "Starting topical corticosteroid monotherapy" },
            { tr: "Acil 4 mm skatrisyel alopesi biyopsisi", de: "Sofortige 4-mm-Biopsie wegen vernarbender Alopezie", en: "Immediate 4 mm biopsy for cicatricial alopecia" },
            { tr: "Yalnızca serum ferritin ve TSH bakılması", de: "Alleinige Bestimmung von Ferritin und TSH", en: "Checking serum ferritin and TSH alone" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Siyah noktalar (folikül ağzı düzeyinde kırılmış kıllar), kısa kırık kıllar ve eritemli-skuamlı zemin tinea capitis ön tanısını güçlü biçimde destekler. Alopecia areata'da da siyah noktalar görülebilir ancak belirgin skuam ve inflamatuar krut genellikle eşlik etmez. Mikolojik doğrulama (KOH + kültür/PCR) sonrası sistemik antifungal tedavi (ör. terbinafin veya itrakonazol; çocuklarda etken ve yaşa göre seçim) planlanır; tek başına topikal steroid tabloyu maskeleyebilir.",
        de: "Schwarze Punkte (auf Höhe des Follikelostiums abgebrochene Haare), abgebrochene Haarstümpfe und schuppendes Erythem sprechen stark für die Verdachtsdiagnose Tinea capitis. Auch bei Alopecia areata treten schwarze Punkte auf, jedoch meist ohne ausgeprägte Schuppung. Vor systemischer antimykotischer Therapie (z. B. Terbinafin oder Itraconazol je nach Erreger und Alter) sollte eine mykologische Sicherung (KOH + Kultur/PCR) erfolgen; topische Steroide allein können das Bild verschleiern.",
        en: "Black dots (hairs fractured at the follicular opening), short broken hairs, and an erythematous scaly base strongly support a preliminary diagnosis of tinea capitis. Black dots can also occur in alopecia areata, but prominent scale and crusting are typically absent. Mycological confirmation (KOH microscopy + culture/PCR) guides systemic antifungal therapy (e.g., terbinafine or itraconazole according to pathogen and age); topical steroids alone may mask the infection."
      }
    },
    {
      id: "hn-hair-02",
      domain: "hair",
      relatedRecordId: "lichen-planopilaris",
      sourceIds: [2, 11],
      title: {
        tr: "Vertekste Folikül Kaybı ve Perifoliküler Tübüler Kılıflar",
        de: "Follikelverlust am Vertex mit perifolikulären Schuppenmanschetten",
        en: "Vertex Follicular Loss with Perifollicular Tubular Casts"
      },
      history: {
        tr: "Erişkin kadın hasta, verteks bölgesinde aylar içinde yavaşça genişleyen, kaşıntı ve hassasiyetin eşlik ettiği yamalı saç dökülmesi şikayetiyle başvuruyor.",
        de: "Erwachsene Patientin mit über Monate langsam progredientem, juckendem und druckempfindlichem fleckigem Haarverlust am Vertex.",
        en: "Adult female presenting with a slowly progressive, itchy and tender patchy hair loss on the vertex scalp over several months."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-hair-02-clinical.webp",
          role: "clinical",
          alt: {
            tr: "Verteks saçlı deride soluk, skarlı görünümlü lokalize alopesi plağı",
            de: "Blasse, narbig imponierende umschriebene Alopezieplaque am Vertex",
            en: "Pale, scarring-appearing localized alopecic plaque on the vertex scalp"
          },
          caption: {
            tr: "Klinik görünüm: vertekste soluk, pürüzsüz görünümlü alopesi alanı (Fig. 1A'dan kırpıldı).",
            de: "Klinik: blasses, glatt wirkendes Alopezieareal am Vertex (aus Abb. 1A zugeschnitten).",
            en: "Clinical view: pale, smooth alopecic patch on the vertex (cropped from Fig. 1A)."
          },
          author: "Kołcz et al. (J Clin Med, 2024)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11355708/"
        },
        {
          src: "assets/media/hairnail-cases/hn-hair-02-trichoscopy.webp",
          role: "trichoscopy",
          alt: {
            tr: "Trikoskopide kıl gövdelerini saran beyaz perifoliküler skuam kılıfları ve folikül ağzı kaybı",
            de: "Trichoskopie mit weißen perifolikulären Schuppenmanschetten und Verlust der Follikelostien",
            en: "Trichoscopy showing white perifollicular scale casts and loss of follicular openings"
          },
          caption: {
            tr: "Trikoskopi: perifoliküler tübüler skuam kılıfları ve arada folikül ağzı bulunmayan soluk beyaz alanlar (Fig. 1C'den kırpıldı).",
            de: "Trichoskopie: perifolikuläre tubuläre Schuppenmanschetten und weiße Areale ohne Follikelostien (aus Abb. 1C zugeschnitten).",
            en: "Trichoscopy: perifollicular tubular scale casts and white areas devoid of follicular openings (cropped from Fig. 1C)."
          },
          author: "Kołcz et al. (J Clin Med, 2024)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11355708/"
        }
      ],
      redFlags: {
        tr: "Kırmızı bayrak: Folikül ağızlarının kaybı ve perifoliküler tübüler skuam kılıfları skatrisyel (kalıcı) alopesiye işaret eder; erken histopatolojik doğrulama (aktif kenardan 4 mm punch biyopsi) kalıcı kaybı sınırlamak için önemlidir.",
        de: "Warnzeichen: Fehlende Follikelostien und perifolikuläre tubuläre Schuppenmanschetten weisen auf eine vernarbende (irreversible) Alopezie hin; eine frühzeitige 4-mm-Stanzbiopsie vom aktiven Rand ist entscheidend.",
        en: "Red flag: Loss of follicular openings and perifollicular tubular scale casts indicate cicatricial (permanent) alopecia; early 4 mm punch biopsy from the active margin is essential to guide treatment and limit permanent loss."
      },
      differentials: [
        { tr: "Liken planopilaris (ön tanı)", de: "Lichen planopilaris (Verdachtsdiagnose)", en: "Lichen planopilaris (preliminary diagnosis)" },
        { tr: "Diskoid lupus eritematozus (DLE)", de: "Diskoider Lupus erythematodes (DLE)", en: "Discoid lupus erythematosus (DLE)" },
        { tr: "Santral santrifügal skatrisyel alopesi / folikülitis dekalvans", de: "Folliculitis decalvans / zentrale zentrifugale vernarbende Alopezie", en: "Folliculitis decalvans / central centrifugal cicatricial alopecia" },
        { tr: "Frontal fibrozan alopesi (LPP varyantı)", de: "Frontal fibrosierende Alopezie (LPP-Variante)", en: "Frontal fibrosing alopecia (LPP variant)" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Trikoskopide skatrisyel alopesi lehine en tipik iki bulgu hangisidir?",
            de: "1. Welche zwei trichoskopischen Zeichen sprechen am stärksten für eine vernarbende Alopezie?",
            en: "1. Which two trichoscopic signs most strongly support cicatricial alopecia?"
          },
          options: [
            { tr: "Folikül ağızlarının kaybı ve kıl tabanında beyaz perifoliküler tübüler kılıflar", de: "Verlust der Follikelostien und weiße perifolikuläre Schuppenmanschetten", en: "Loss of follicular openings and white perifollicular tubular casts" },
            { tr: "Yaygın sarı noktalar ve ünlem işareti kıllar", de: "Zahlreiche gelbe Punkte und Ausrufezeichenhaare", en: "Widespread yellow dots and exclamation-mark hairs" },
            { tr: "Yalnızca kısa vellus kılları artışı", de: "Alleinige Vermehrung kurzer Vellushaare", en: "Isolated increase in short vellus hairs" },
            { tr: "Virgül ve tirbuşon kıllar", de: "Komma- und Korkenzieherhaare", en: "Comma and corkscrew hairs" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Bu klinik ve trikoskopik görünümde en olası ön tanı nedir?",
            de: "2. Welche Verdachtsdiagnose liegt am nächsten?",
            en: "2. What is the most likely preliminary diagnosis?"
          },
          options: [
            { tr: "Telogen effluvium", de: "Telogenes Effluvium", en: "Telogen effluvium" },
            { tr: "Liken planopilaris", de: "Lichen planopilaris", en: "Lichen planopilaris" },
            { tr: "Alopecia areata", de: "Alopecia areata", en: "Alopecia areata" },
            { tr: "Seboreik dermatit", de: "Seborrhoische Dermatitis", en: "Seborrheic dermatitis" }
          ],
          correctIndex: 1
        },
        {
          prompt: {
            tr: "3. Tanısal doğrulama için biyopsi nereden ve nasıl alınmalıdır?",
            de: "3. Wo und wie sollte die diagnostische Biopsie entnommen werden?",
            en: "3. Where and how should the diagnostic biopsy be taken?"
          },
          options: [
            { tr: "Tamamen kıl kalmamış santral skar merkezinden yüzeyel tıraş biyopsisi", de: "Oberflächliche Shave-Biopsie aus dem komplett haarlosen Narbenzentrum", en: "Superficial shave biopsy from the completely bald central scar" },
            { tr: "Perifoliküler skuam/eritem görülen aktif kenardan kıl yönüne paralel 4 mm punch biyopsi", de: "4-mm-Stanzbiopsie parallel zur Haarwuchsrichtung aus dem aktiven Rand mit perifolikulärer Schuppung", en: "4 mm punch biopsy parallel to hair shaft direction from the active border with perifollicular scale" },
            { tr: "Biyopsi gerekmez; yalnızca 6 ay gözlem yeterlidir", de: "Keine Biopsie nötig; 6 Monate abwarten", en: "No biopsy needed; observe for 6 months" },
            { tr: "Yalnızca mantar kültürü yeterlidir", de: "Alleinige Pilzkultur ist ausreichend", en: "Fungal culture alone is sufficient" }
          ],
          correctIndex: 1
        }
      ],
      explanation: {
        tr: "Liken planopilaris primer lenfositik skatrisyel alopesidir. Trikoskopide kıl çıkışlarını saran yoğun beyaz perifoliküler tübüler kılıflar (perifollicular casts) ve aralarda folikül ağızlarının silinmiş olması tipiktir. Biyopsi mutlaka tamamen skarlaşmış merkezden değil, inflamasyonun sürdüğü aktif kenardan (tercihen trikoskopi kılavuzluğunda, 4 mm punch, subkutise ulaşacak derinlikte) alınmalıdır.",
        de: "Der Lichen planopilaris ist eine primäre lymphozytäre vernarbende Alopezie. Typisch sind dichte weiße perifolikuläre Schuppenmanschetten entlang der austretenden Haarschäfte sowie zwischengelagerte ostienfreie weiße Narbenareale. Die Biopsie (4-mm-Stanze bis in die Subkutis, idealerweise trichoskopisch gezielt) muss vom aktiven Rand und nicht aus dem ausgebrannten Zentrum entnommen werden.",
        en: "Lichen planopilaris is a primary lymphocytic cicatricial alopecia. Dense white perifollicular tubular casts gripping emerging hair shafts alongside white areas devoid of follicular openings are hallmark trichoscopic clues. A 4 mm punch biopsy reaching the subcutis should be taken from the active inflamed margin (ideally trichoscopy-guided) rather than the burned-out centre."
      }
    },
    {
      id: "hn-hair-03",
      domain: "hair",
      relatedRecordId: "androgenetic-alopecia",
      sourceIds: [3, 11],
      title: {
        tr: "Verteks Seyrelmesi ve Saç Kalınlığı Farklılığı",
        de: "Ausdünnung am Vertex und Haarkalibervarianz",
        en: "Vertex Thinning with Hair Shaft Diameter Diversity"
      },
      history: {
        tr: "Erişkin hasta, yıllar içinde yavaş yavaş ilerleyen tepe (verteks) ve orta hat seyrelmesi şikayetiyle başvuruyor; kaşıntı, ağrı veya akut dökülme atağı tarif etmiyor.",
        de: "Erwachsene Person mit über Jahre langsam fortschreitender Lichtung im Scheitel- und Vertexbereich ohne Juckreiz, Schmerzen oder akuten Haarausfallschub.",
        en: "Adult patient presenting with slowly progressive thinning over the vertex and central scalp over years, without pruritus, pain, or an acute shedding episode."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-hair-03-clinical.webp",
          role: "clinical",
          alt: {
            tr: "Verteks ve orta hat saçlı deride belirgin yoğunluk azalması",
            de: "Deutliche Haardichteminderung im Vertex- und Mittelscheitelbereich",
            en: "Marked reduction in hair density over the vertex and central scalp"
          },
          caption: {
            tr: "Klinik görünüm: skar bulgusu olmaksızın verteks ve orta hatta progresif seyrelme (Fig. 1a'dan kırpıldı).",
            de: "Klinik: progrediente Lichtung am Vertex ohne Vernarbungszeichen (aus Abb. 1a zugeschnitten).",
            en: "Clinical view: progressive vertex thinning without scarring (cropped from Fig. 1a)."
          },
          author: "Brunetti et al. (Dermatopathology, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        },
        {
          src: "assets/media/hair/vellus-anisotrichosis.webp",
          role: "trichoscopy",
          alt: {
            tr: "Trikoskopide kalın terminal kıllar ile ince vellus kılların bir arada bulunması ve tekli foliküler üniteler",
            de: "Trichoskopie mit Nebeneinander dicker Terminal- und dünner Vellushaare sowie einzelner Follikeleinheiten",
            en: "Trichoscopy showing thick terminal hairs alongside thin vellus hairs and single-hair follicular units"
          },
          caption: {
            tr: "Trikoskopi: >%20 saç çapı farklılığı (anizotrikozis), artmış ince/vellus kıllar ve tekli foliküler üniteler (Fig. 1b'den kırpıldı).",
            de: "Trichoskopie: >20 % Haarkalibervarianz (Anisotrichose), vermehrte Vellushaare und einzelne Haarschäfte pro Follikeleinheit (aus Abb. 1b zugeschnitten).",
            en: "Trichoscopy: >20% hair shaft diameter diversity (anisotrichosis), increased vellus hairs, and single-hair units (cropped from Fig. 1b)."
          },
          author: "Brunetti et al. (Dermatopathology, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        }
      ],
      differentials: [
        { tr: "Androgenetik alopesi (ön tanı)", de: "Androgenetische Alopezie (Verdachtsdiagnose)", en: "Androgenetic alopecia (preliminary diagnosis)" },
        { tr: "Kronik telogen effluvium", de: "Chronisches telogenes Effluvium", en: "Chronic telogen effluvium" },
        { tr: "Diffüz alopecia areata (incognita)", de: "Diffuse Alopecia areata (incognita)", en: "Diffuse alopecia areata (incognita)" },
        { tr: "Erken dönem fibrozan alopesi (patern dağılımlı)", de: "Frühe fibrosierende Alopezie in Musterverteilung", en: "Early fibrosing alopecia in a pattern distribution" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Trikoskopide en ayırt edici bulgu hangisidir?",
            de: "1. Welches ist der wegweisendste trichoskopische Befund?",
            en: "1. What is the most characteristic trichoscopic finding?"
          },
          options: [
            { tr: "Saç çapı farklılığı (anizotrikozis >%20), ince vellus kıllar ve tekli foliküler üniteler", de: "Haarkalibervarianz (Anisotrichose >20 %), dünne Vellushaare und einzelne Haarschäfte", en: "Hair shaft diameter diversity (anisotrichosis >20%), thin vellus hairs, and single-hair units" },
            { tr: "Perifoliküler tübüler kılıflar ve folikül ağzı kaybı", de: "Perifolikuläre Schuppenmanschetten und fehlende Follikelostien", en: "Perifollicular tubular casts and absent follicular openings" },
            { tr: "Siyah noktalar ve ünlem işareti kıllar", de: "Schwarze Punkte und Ausrufezeichenhaare", en: "Black dots and exclamation-mark hairs" },
            { tr: "Yoğun gümüşi plak skuamları", de: "Dichte silbrig-weiße Plaqueschuppung", en: "Thick silvery-white plaque scaling" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Bu klinik ve trikoskopik görünümde en olası ön tanı hangisidir?",
            de: "2. Welche Verdachtsdiagnose ist am wahrscheinlichsten?",
            en: "2. What is the most likely preliminary diagnosis?"
          },
          options: [
            { tr: "Androgenetik alopesi", de: "Androgenetische Alopezie", en: "Androgenetic alopecia" },
            { tr: "Tinea capitis", de: "Tinea capitis", en: "Tinea capitis" },
            { tr: "Liken planopilaris", de: "Lichen planopilaris", en: "Lichen planopilaris" },
            { tr: "Diskoid lupus eritematozus", de: "Diskoider Lupus erythematodes", en: "Discoid lupus erythematosus" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "3. Değerlendirme ve yönetim planında en uygun yaklaşım nedir?",
            de: "3. Welches Vorgehen ist für Abklärung und Management am sinnvollsten?",
            en: "3. What is the most appropriate approach for evaluation and management?"
          },
          options: [
            { tr: "Frontal/verteks ile oksipital bölgeyi trikoskopik karşılaştırıp standart fotoğraf kaydı almak; topikal minoksidil (uygun hastalarda oral finasterid/antiandrojen) seçeneklerini tartışmak", de: "Trichoskopischer Vergleich von Vertex und Okziput, Fotodokumentation und Besprechung von topischem Minoxidil (ggf. Finasterid/Antiandrogen je nach Eignung)", en: "Compare vertex vs occipital trichoscopy, take baseline photographs, and discuss topical minoxidil (and finasteride/antiandrogen where appropriate)" },
            { tr: "Hemen sistemik antifungal başlamak", de: "Sofortige systemische Antimykotikatherapie", en: "Immediate systemic antifungal therapy" },
            { tr: "Rutin 4 mm skatrisyel biyopsi almak", de: "Routinemäßige 4-mm-Biopsie", en: "Routine 4 mm scalp biopsy" },
            { tr: "Acil yüksek doz sistemik kortikosteroid başlamak", de: "Hochdosierte systemische Kortikosteroide", en: "High-dose systemic corticosteroids" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Androgenetik alopeside foliküler minyatürizasyon nedeniyle frontal/verteks alanda >%20 saç çapı farklılığı (anizotrikozis), ince kısa vellus kıllar ve tek kıl içeren foliküler ünitelerin artışı görülür; oksipital bölge genellikle korunur. Skarlaşma yoktur. Klinik ve trikoskopi tipik olduğunda biyopsi gerekmez; ek diffüz dökülme şüphesinde ferritin ve TSH gibi temel laboratuvar tetkikleri değerlendirilebilir.",
        de: "Bei der androgenetischen Alopezie führt die Follikelminiaturisierung im Frontal-/Vertexbereich zu einer Haarkalibervarianz >20 % (Anisotrichose), vermehrten Vellushaaren und einem höheren Anteil einzelner Haarschäfte pro Follikel bei meist erhaltenem Okziput. Eine Vernarbung fehlt. Bei typischem Befund ist keine Biopsie nötig; bei zusätzlichem diffusem Effluvium können Basiswerte wie Ferritin und TSH sinnvoll sein.",
        en: "In androgenetic alopecia, follicular miniaturization produces >20% hair shaft diameter diversity (anisotrichosis), increased thin vellus hairs, and a higher proportion of single-hair units over the frontal/vertex scalp while sparing the occiput. Scarring is absent. Biopsy is unnecessary when classic features are present; targeted labs (e.g., ferritin, TSH) are considered if concomitant diffuse shedding is suspected."
      }
    },
    {
      id: "hn-hair-04",
      domain: "hair",
      relatedRecordId: "alopecia-areata",
      sourceIds: [3, 11],
      title: {
        tr: "Keskin Sınırlı Skarsız Alopesi Plağı",
        de: "Scharf begrenzter nicht-vernarbender Alopezieherd",
        en: "Well-Demarcated Non-Scarring Alopecic Patch"
      },
      history: {
        tr: "32 yaşında kadın hasta, saçlı deride birkaç haftadır fark edilen, kaşıntı veya skuam olmaksızın gelişen keskin sınırlı yuvarlak saçsız alan ile başvuruyor.",
        de: "32-jährige Patientin mit seit wenigen Wochen bemerktem, scharf begrenztem rundlichem haarlosem Herd ohne Schuppung oder ausgeprägten Juckreiz.",
        en: "32-year-old female presenting with a well-demarcated round patch of hair loss noticed over several weeks, without scaling or marked pruritus."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-hair-04-clinical.webp",
          role: "clinical",
          alt: {
            tr: "Saçlı deride skuamsız, pürüzsüz ve keskin sınırlı yuvarlak alopesi plağı",
            de: "Scharf begrenzter, glatter und schuppenfreier rundlicher Alopezieherd",
            en: "Well-demarcated, smooth, non-scaly round alopecic patch on the scalp"
          },
          caption: {
            tr: "Klinik görünüm: eritem ve skuam olmaksızın keskin sınırlı alopesi odağı (Fig. 2a'dan kırpıldı).",
            de: "Klinik: scharf begrenzter Alopezieherd ohne Erythem oder Schuppung (aus Abb. 2a zugeschnitten).",
            en: "Clinical view: well-demarcated alopecic patch without erythema or scale (cropped from Fig. 2a)."
          },
          author: "Brunetti et al. (Dermatopathology, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        },
        {
          src: "assets/media/hair/yellow-dots.webp",
          role: "trichoscopy",
          alt: {
            tr: "Trikoskopide sarı noktalar, siyah noktalar, kırık kıllar ve korunmuş folikül ağızları",
            de: "Trichoskopie mit gelben Punkten, schwarzen Punkten, abgebrochenen Haaren und erhaltenen Follikelostien",
            en: "Trichoscopy showing yellow dots, black dots, broken hairs, and preserved follicular openings"
          },
          caption: {
            tr: "Trikoskopi: korunmuş folikül ağızları üzerinde sarı noktalar, siyah noktalar ve kısa kırık/ünlem benzeri kıllar (Fig. 2b'den kırpıldı).",
            de: "Trichoskopie: gelbe Punkte, schwarze Punkte und kurze abgebrochene bzw. Ausrufezeichenhaare bei erhaltenen Follikelostien (aus Abb. 2b zugeschnitten).",
            en: "Trichoscopy: yellow dots, black dots, and short broken/exclamation-like hairs with preserved follicular openings (cropped from Fig. 2b)."
          },
          author: "Brunetti et al. (Dermatopathology, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        }
      ],
      differentials: [
        { tr: "Alopecia areata (ön tanı)", de: "Alopecia areata (Verdachtsdiagnose)", en: "Alopecia areata (preliminary diagnosis)" },
        { tr: "Tinea capitis (özellikle siyah noktalı form)", de: "Tinea capitis (insbesondere Black-Dot-Form)", en: "Tinea capitis (especially black-dot variant)" },
        { tr: "Trikotillomani", de: "Trichotillomanie", en: "Trichotillomania" },
        { tr: "Sekonder sifiliz (güve yeniği alopesisi)", de: "Sekundäre Syphilis (Alopecia specifica)", en: "Secondary syphilis (moth-eaten alopecia)" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Trikoskopide aktif hastalık lehine hangi bulgular dikkat çekiyor?",
            de: "1. Welche trichoskopischen Zeichen weisen auf aktive Erkrankung hin?",
            en: "1. Which trichoscopic features suggest active disease?"
          },
          options: [
            { tr: "Sarı noktalar, siyah noktalar ve kısa kırık/ünlem benzeri kıllar; folikül ağızları korunmuş", de: "Gelbe Punkte, schwarze Punkte und kurze abgebrochene/Ausrufezeichenhaare bei erhaltenen Ostien", en: "Yellow dots, black dots, and short broken/exclamation-like hairs with preserved openings" },
            { tr: "Folikül ağızlarının tamamen kaybı ve beyaz skar alanları", de: "Vollständiger Verlust der Follikelostien und weiße Narbenareale", en: "Complete loss of follicular openings and white scarring" },
            { tr: "Kalın gümüşi skuamlar ve kıvrık kırmızı halkalar", de: "Dicke silbrige Schuppung und gewundene rote Gefäßschlingen", en: "Thick silvery scales and twisted red loops" },
            { tr: "Yalnızca saç kalınlığı farklılığı", de: "Alleinige Haarkalibervarianz", en: "Hair shaft diameter diversity alone" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Bu klinik ve trikoskopik tabloda en olası ön tanı nedir?",
            de: "2. Was ist die wahrscheinlichste Verdachtsdiagnose?",
            en: "2. What is the most likely preliminary diagnosis?"
          },
          options: [
            { tr: "Liken planopilaris", de: "Lichen planopilaris", en: "Lichen planopilaris" },
            { tr: "Alopecia areata", de: "Alopecia areata", en: "Alopecia areata" },
            { tr: "Androgenetik alopesi", de: "Androgenetische Alopezie", en: "Androgenetic alopecia" },
            { tr: "Saçlı deri psoriazisi", de: "Kopfhautpsoriasis", en: "Scalp psoriasis" }
          ],
          correctIndex: 1
        },
        {
          prompt: {
            tr: "3. Sonraki klinik değerlendirmede hangisi en uygundur?",
            de: "3. Welcher nächste klinische Schritt ist am sinnvollsten?",
            en: "3. What is the most appropriate next clinical step?"
          },
          options: [
            { tr: "Plak kenarında çekme testi yapmak, tırnakları pitting açısından incelemek ve sınırlı odakta topikal/intralezyonel kortikosteroid seçeneklerini değerlendirmek", de: "Zupftest am Herdrand, Nagelinspektion (Tüpfelnägel) und bei begrenztem Herd topische/intraläsionale Kortikosteroide erwägen", en: "Perform a hair-pull test at the margin, inspect nails for pitting, and consider topical/intralesional corticosteroids for limited disease" },
            { tr: "Skar gelişimini önlemek için acil cerrahi eksizyon planlamak", de: "Sofortige chirurgische Exzision zur Narbenprophylaxe", en: "Schedule immediate surgical excision" },
            { tr: "Yalnızca oral antifungal başlamak", de: "Alleinige orale Antimykotikatherapie", en: "Start oral antifungal monotherapy" },
            { tr: "Rutin kranial MR istemek", de: "Routinemäßige Schädel-MRT veranlassen", en: "Order routine brain MRI" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Alopecia areata skarsız, otoimmün bir saç dökülmesidir; folikül ağızları korunur ve yeniden çıkış potansiyeli vardır. Siyah noktalar, kırık kıllar ve proksimale doğru incelen ünlem işareti kıllar aktif fazı, sarı noktalar ise kronik/yaygın tutulumu destekler. Skuam veya püstül varsa tinea capitis mutlaka KOH/kültür ile dışlanmalıdır; yaygın veya dirençli olgularda dermatoloji değerlendirmesi ve güncel kılavuzlara göre JAK inhibitörleri gibi sistemik seçenekler tartışılabilir.",
        de: "Die Alopecia areata ist eine nicht-vernarbende, immunvermittelte Alopezie mit erhaltenen Follikelostien und prinzipiellem Nachwachspotenzial. Schwarze Punkte, abgebrochene Haare und Ausrufezeichenhaare sprechen für Krankheitsaktivität, gelbe Punkte für länger bestehende oder ausgedehnte Aktivität. Bei Schuppung sollte eine Tinea capitis ausgeschlossen werden; bei schwerem Verlauf kommen leitliniengerecht auch systemische Optionen wie JAK-Inhibitoren in Betracht.",
        en: "Alopecia areata is a non-scarring immune-mediated alopecia with preserved follicular openings and regrowth potential. Black dots, broken hairs, and tapering exclamation-mark hairs indicate active disease, while yellow dots support persistent or extensive involvement. Exclude tinea capitis if scale is present; for severe or refractory cases, dermatology referral and systemic options such as JAK inhibitors may be discussed per guidelines."
      }
    },
    {
      id: "hn-hair-05",
      onHold: true,
      domain: "hair",
      relatedRecordId: "scalp-psoriasis",
      sourceIds: [4, 11],
      title: {
        tr: "Skuamlı Saçlı Deri: Psoriazis mi, Seboreik Dermatit mi?",
        de: "Schuppende Kopfhaut: Psoriasis oder seborrhoische Dermatitis?",
        en: "Scaly Scalp: Psoriasis vs. Seborrheic Dermatitis"
      },
      history: {
        tr: "Erişkin hasta, aylardır tekrarlayan saçlı deri kepeklenmesi, eritem ve kaşıntı yakınmasıyla başvuruyor. Dört panelden oluşan bir trikoskopi görüntüsü inceleniyor.",
        de: "Erwachsene Person mit seit Monaten rezidivierender Kopfhautschuppung, Rötung und Juckreiz. Beurteilt wird eine Trichoskopieabbildung aus vier Teilbildern.",
        en: "Adult patient presenting with months of recurrent scalp scaling, erythema, and pruritus. A trichoscopic image made up of four panels is reviewed."
      },
      images: [
        {
          src: "assets/media/hair/scalp-psoriasis.webp",
          role: "trichoscopy",
          alt: {
            tr: "Saçlı deri dermoskopisi, dört panel: kırmızı zemin, kırmızı noktalar ve beyaz-sarımsı skuam",
            de: "Dermatoskopie der Kopfhaut, vier Teilbilder: roter Grund, rote Punkte und weißlich-gelbliche Schuppung",
            en: "Scalp dermoscopy, four panels: red background, red dots, and white to yellowish scale"
          },
          caption: {
            tr: "Kaynak şeklin A–D panelleri. Kaynak, dermoskopide halka ve firkete biçimli damarların görülebildiğini bildiriyor (Fig. 1A–D'den kırpıldı).",
            de: "Teilbilder A–D der Quellabbildung. Laut Quelle sind dermatoskopisch ring- und haarnadelförmige Gefäße erkennbar (aus Abb. 1A–D zugeschnitten).",
            en: "Panels A–D of the source figure. The source reports that annular and hairpin vessels can be seen on dermoscopy (cropped from Fig. 1A–D)."
          },
          author: "Yu et al. (Front Med, 2022)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9669613/"
        }
      ],
      differentials: [
        { tr: "Saçlı deri psoriazisi (ön tanı)", de: "Kopfhautpsoriasis (Verdachtsdiagnose)", en: "Scalp psoriasis (preliminary diagnosis)" },
        { tr: "Seboreik dermatit", de: "Seborrhoische Dermatitis", en: "Seborrheic dermatitis" },
        { tr: "Tinea capitis / tinea amiantacea", de: "Tinea capitis / Tinea amiantacea", en: "Tinea capitis / tinea amiantacea" },
        { tr: "Alerjik kontakt dermatit (saç boyası vb.)", de: "Allergisches Kontaktekzem (z. B. Haarfärbemittel)", en: "Allergic contact dermatitis (e.g., hair dye)" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Genel olarak saçlı deri psoriazisini seboreik dermatitten ayıran en önemli damar paterni nedir?",
            de: "1. Welches Gefäßmuster unterscheidet die Kopfhautpsoriasis im Allgemeinen am besten von der seborrhoischen Dermatitis?",
            en: "1. Which vascular pattern generally best distinguishes scalp psoriasis from seborrheic dermatitis?"
          },
          options: [
            { tr: "Psoriaziste düzenli kırmızı noktalar/kıvrık halkalar; seboreik dermatitte ince dallanan (arborizan) damarlar", de: "Bei Psoriasis regelmäßige rote Punkte/gewundene Schlingen; bei seborrhoischer Dermatitis feine arborisierende Gefäße", en: "Regular red dots/twisted loops in psoriasis; thin arborizing vessels in seborrheic dermatitis" },
            { tr: "Her ikisinde de folikül ağızları tamamen kaybolmuştur", de: "Bei beiden fehlen die Follikelostien vollständig", en: "Follicular openings are completely absent in both" },
            { tr: "Psoriaziste siyah noktalar ve virgül kıllar hakimdir", de: "Bei Psoriasis dominieren schwarze Punkte und Kommahaare", en: "Black dots and comma hairs predominate in psoriasis" },
            { tr: "Seboreik dermatitte yalnızca sarı noktalar görülür", de: "Bei seborrhoischer Dermatitis sieht man nur gelbe Punkte", en: "Only yellow dots are seen in seborrheic dermatitis" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Görseldeki kırmızı zemin, beyaz skuam ve kırmızı noktasal/kıvrık damarlar hangi ön tanıyı destekler?",
            de: "2. Welche Verdachtsdiagnose stützt das Muster im Bild (roter Grund, weiße Schuppung, rote punkt-/schlingenförmige Gefäße)?",
            en: "2. Which preliminary diagnosis is supported by the image (red background, white scale, red dotted/looped vessels)?"
          },
          options: [
            { tr: "Saçlı deri psoriazisi", de: "Kopfhautpsoriasis", en: "Scalp psoriasis" },
            { tr: "Trikotillomani", de: "Trichotillomanie", en: "Trichotillomania" },
            { tr: "Frontal fibrozan alopesi", de: "Frontal fibrosierende Alopezie", en: "Frontal fibrosing alopecia" },
            { tr: "Telogen effluvium", de: "Telogenes Effluvium", en: "Telogen effluvium" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "3. Klinik değerlendirmede hangi ek muayene ve yaklaşım en uygundur?",
            de: "3. Welche ergänzende Untersuchung und Vorgehensweise ist am sinnvollsten?",
            en: "3. Which additional examination and management step is most appropriate?"
          },
          options: [
            { tr: "Dirsek, diz, sakrum ve tırnakları (pitting/yağ damlası) muayene etmek; psoriaziste keratolitik (salisilik asit) + topikal kortikosteroid/kalsipotriol, seboreik dermatitte ketokonazol/siklopiroks şampuan planlamak", de: "Streckseiten, Sakralregion und Nägel (Tüpfel/Ölfleck) inspizieren; bei Psoriasis Keratolytika + topische Kortikosteroide/Calcipotriol, bei seborrhoischer Dermatitis Ketoconazol-/Ciclopirox-Shampoo erwägen", en: "Examine elbows, knees, sacrum, and nails (pitting/oil-drop); consider keratolytics + topical corticosteroids/calcipotriol for psoriasis, or ketoconazole/ciclopirox shampoo for seborrheic dermatitis" },
            { tr: "Her iki durumda da acil 4 mm punch biyopsi almak", de: "In beiden Fällen sofortige 4-mm-Stanzbiopsie", en: "Immediate 4 mm punch biopsy in both conditions" },
            { tr: "Yalnızca oral terbinafin başlamak", de: "Alleinige orale Terbinafintherapie", en: "Oral terbinafine monotherapy" },
            { tr: "Saçlı deriyi tamamen traş ettirmek", de: "Vollständige Kopfhautrasur empfehlen", en: "Recommend complete scalp shaving" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Görsel saçlı deri psoriazisini gösterir; bu vakada seboreik dermatit görüntüsü yoktur, karşılaştırma metinle yapılır. Trikoskopi saçlı deri psoriazisi ile seboreik dermatiti ayırt etmede yüksek yarar sağlar: psoriaziste gümüşi-beyaz yoğun skuamlar ve düzenli dağılmış kırmızı noktalar/kıvrık kırmızı halkalar (glomerüler damarlar) görülürken, seboreik dermatitte sarımsı skuamlar ve ince dallanan arborizan damarlar ön plandadır. Tırnak ve vücut muayenesi ayrımı güçlendirir; geçiş olgularında (sebopsoriazis) her iki özellik bir arada bulunabilir.",
        de: "Das Bild zeigt eine Kopfhautpsoriasis; ein Bild der seborrhoischen Dermatitis enthält dieser Fall nicht, der Vergleich erfolgt im Text. Die Trichoskopie hilft deutlich bei der Unterscheidung von Kopfhautpsoriasis und seborrhoischer Dermatitis: Psoriasis zeigt silbrig-weiße Schuppen sowie regelmäßig verteilte rote Punkte und gewundene Gefäßschlingen, während seborrhoische Dermatitis gelbliche Schuppen und feine arborisierende Gefäße aufweist. Eine Inspektion von Nägeln und Prädilektionsstellen ergänzt die Einordnung.",
        en: "The image shows scalp psoriasis; this case has no image of seborrheic dermatitis, so the comparison is made in the text. Trichoscopy strongly aids differentiation between scalp psoriasis and seborrheic dermatitis: psoriasis displays silvery-white scales with regularly arranged red dots and twisted red loops (glomerular vessels), whereas seborrheic dermatitis shows yellowish scales and thin arborizing vessels. Checking nails and classic body sites further refines the assessment."
      }
    },
    {
      id: "hn-nail-01",
      domain: "nail",
      relatedRecordId: "longitudinal-melanonychia",
      sourceIds: [5, 10, 12],
      title: {
        tr: "Genç Hastada Homojen Longitudinal Melanonişi",
        de: "Homogene longitudinale Melanonychie bei junger Patientin",
        en: "Homogeneous Longitudinal Melanonychia in a Young Patient"
      },
      history: {
        tr: "12 yaşında kız hasta, parmak tırnağında uzunlamasına uzanan açık kahverengi, kenarları düzenli ve homojen pigmentli bant nedeniyle değerlendiriliyor; proksimal tırnak kıvrımında pigmentasyon yok.",
        de: "12-jährige Patientin zur Abklärung eines längs verlaufenden, hellbraunen, homogenen und scharf begrenzten Nagelbandes; der proximale Nagelfalz ist frei von Pigment.",
        en: "12-year-old female evaluated for a longitudinal, light-brown, homogeneous, well-demarcated nail band; the proximal nail fold is free of pigmentation."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-nail-01-clinical.webp",
          role: "clinical",
          alt: {
            tr: "Tırnak plağında proksimalden distale uzanan tek, düzenli, açık kahverengi longitudinal bant",
            de: "Einzelnes regelmäßiges hellbraunes Längsband der Nagelplatte von proximal nach distal",
            en: "Single regular light-brown longitudinal band extending from proximal to distal nail plate"
          },
          caption: {
            tr: "Klinik görünüm: homojen açık kahverengi longitudinal melanonişi; tırnak plağı sağlam, kıvrım temiz (Fig. 2A'dan kırpıldı).",
            de: "Klinik: homogene hellbraune longitudinale Melanonychie; intakte Platte, freier Falz (aus Abb. 2A zugeschnitten).",
            en: "Clinical view: homogeneous light-brown longitudinal melanonychia; intact plate and clear fold (cropped from Fig. 2A)."
          },
          author: "Moulonguet et al. (Dermatopathology, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13024796/"
        },
        {
          src: "assets/media/hairnail-cases/hn-nail-01-onychoscopy.webp",
          role: "onychoscopy",
          alt: {
            tr: "Onikoskopide düzenli, paralel, homojen açık kahverengi longitudinal çizgiler",
            de: "Onychoskopie mit regelmäßigen, parallelen, homogenen hellbraunen Längslinien",
            en: "Onychoscopy showing regular, parallel, homogeneous light-brown longitudinal lines"
          },
          caption: {
            tr: "Onikoskopi: paralel seyirli, düzenli genişlik ve renkte açık kahverengi bant; Hutchinson bulgusu yok (Fig. 2B'den kırpıldı).",
            de: "Onychoskopie: parallel verlaufendes, in Breite und Farbe regelmäßiges hellbraunes Band ohne Hutchinson-Zeichen (aus Abb. 2B zugeschnitten).",
            en: "Onychoscopy: parallel light-brown band with uniform width and colour, no Hutchinson sign (cropped from Fig. 2B)."
          },
          author: "Moulonguet et al. (Dermatopathology, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13024796/"
        }
      ],
      redFlags: {
        tr: "Kırmızı bayrak kontrolü (ABCDEF): Erişkin yaşta yeni başlayan, >3 mm genişleyen, düzensiz/paralelliğini kaybetmiş çizgiler içeren veya proksimal kıvrıma taşan (Hutchinson bulgusu) bantlarda matriks biyopsisi endikasyonu doğar.",
        de: "Warnzeichen-Check (ABCDEF): Bei Erwachsenen mit neu aufgetretenem, >3 mm breitem, unregelmäßigem oder sich verbreiterndem Band sowie Pigmentausdehnung auf den Nagelfalz (Hutchinson-Zeichen) besteht eine Biopsieindikation.",
        en: "Red-flag check (ABCDEF): In adults, a newly acquired, widening (>3 mm), irregular/non-parallel band or pigment extending onto the nail fold (Hutchinson sign) warrants nail matrix biopsy."
      },
      differentials: [
        { tr: "Tırnak matriksi nevüsü (ön tanı)", de: "Nagelmatrixnävus (Verdachtsdiagnose)", en: "Nail matrix nevus (preliminary diagnosis)" },
        { tr: "Benign melanositik aktivasyon (etnik / travmatik / ilaç)", de: "Benigne melanozytäre Aktivierung (ethnisch / traumatisch / medikamentös)", en: "Benign melanocytic activation (ethnic / traumatic / drug-induced)" },
        { tr: "Subungual melanom (çocuklarda çok nadir, ancak dinamik değişimde dışlanmalı)", de: "Subunguales Melanom (im Kindesalter sehr selten, bei Dynamik jedoch abzuklären)", en: "Subungual melanoma (very rare in children, but must be excluded if evolving)" },
        { tr: "Subungual hematom", de: "Subunguales Hämatom", en: "Subungual hematoma" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Onikoskopi görüntüsünde (B) bant özellikleri nasıl tanımlanır?",
            de: "1. Wie lassen sich die Bandmerkmale in der Onychoskopie (B) beschreiben?",
            en: "1. How are the band features best described on onychoscopy (B)?"
          },
          options: [
            { tr: "Düzenli, paralel ve homojen açık kahverengi bant; proksimal kıvrım temiz", de: "Regelmäßiges, paralleles und homogen hellbraunes Band bei freiem proximalem Falz", en: "Regular, parallel, homogeneous light-brown band with a clear proximal fold" },
            { tr: "Kırmızı-mor kan gölcükleri ve tırnak plağı yıkımı", de: "Rot-violette Blutseen und Zerstörung der Nagelplatte", en: "Red-purple blood globules with nail plate destruction" },
            { tr: "Koyu yeşil-siyah lateral pigmentasyon", de: "Dunkelgrün-schwarze laterale Pigmentierung", en: "Dark green-black lateral pigmentation" },
            { tr: "Proksimal kıvrımda belirgin siyah maküler yayılım (makro-Hutchinson)", de: "Ausgeprägte schwarze Pigmentierung des proximalen Falzes (Makro-Hutchinson)", en: "Prominent black pigment on the proximal fold (macro-Hutchinson)" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. 12 yaşındaki bu hastada en olası ön tanı nedir?",
            de: "2. Welche Verdachtsdiagnose ist bei dieser 12-jährigen Patientin am wahrscheinlichsten?",
            en: "2. What is the most likely preliminary diagnosis in this 12-year-old patient?"
          },
          options: [
            { tr: "Benign tırnak matriksi nevüsü / lentigo", de: "Benigner Nagelmatrixnävus / Lentigo", en: "Benign nail matrix nevus / lentigo" },
            { tr: "Yeşil tırnak sendromu", de: "Green-Nail-Syndrom", en: "Green nail syndrome" },
            { tr: "Glomus tümörü", de: "Glomustumor", en: "Glomus tumour" },
            { tr: "Distal-lateral subungual onikomikoz", de: "Distal-laterale subunguale Onychomykose", en: "Distal-lateral subungual onychomycosis" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "3. Pediatrik ve düzenli görünümlü bu longitudinal melanonişide en uygun yaklaşım nedir?",
            de: "3. Welches Vorgehen ist bei dieser regulären pädiatrischen longitudinalen Melanonychie am sinnvollsten?",
            en: "3. What is the most appropriate management for this regular paediatric longitudinal melanonychia?"
          },
          options: [
            { tr: "Klinik ve dijital onikoskopik fotoğraf kaydı ile düzenli takip; hızlı genişleme, düzensizlik veya distrofi gelişirse dermatoloji/matriks biyopsisi değerlendirmesi", de: "Klinische und digitale onychoskopische Verlaufskontrolle; bei rascher Verbreiterung, Unregelmäßigkeit oder Dystrophie fachärztliche Abklärung bzw. Biopsie", en: "Clinical and digital onychoscopic monitoring; refer for specialist evaluation/matrix biopsy if rapid widening, irregularity, or dystrophy develops" },
            { tr: "Hemen radikal tırnak ünitesi eksizyonu", de: "Sofortige radikale Nageleinheits-Exzision", en: "Immediate radical nail-unit excision" },
            { tr: "Topikal antifungal tırnak cilası başlanması", de: "Beginn eines topischen antimykotischen Nagellacks", en: "Start topical antifungal nail lacquer" },
            { tr: "Takip gerekmez, bir daha kontrol edilmez", de: "Keine Kontrolle erforderlich", en: "No follow-up needed" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Çocuk ve ergenlerde longitudinal melanonişi çoğunlukla benign tırnak matriksi nevüsüne bağlıdır ve subungual melanom son derece nadirdir. Onikoskopide düzenli, paralel ve homojen çizgiler benign davranışı destekler; gereksiz matriks biyopsisi kalıcı tırnak distrofisine yol açabileceğinden fotoğraflı klinik-onikoskopik izlem tercih edilir. Erişkinlerde yeni ortaya çıkan veya ABCDEF kriterlerini karşılayan tek parmak melanonişisinde ise biyopsi eşiği çok daha düşüktür.",
        de: "Bei Kindern und Jugendlichen beruht eine longitudinale Melanonychie meist auf einem benignen Nagelmatrixnävus; ein subunguales Melanom ist äußerst selten. Regelmäßige, parallele und homogene Linien in der Onychoskopie stützen ein abwartendes Vorgehen mit Fotodokumentation, um unnötige permanente Nageldystrophien durch Matrixbiopsien zu vermeiden. Bei Erwachsenen mit neuem oder ABCDEF-auffälligem Band ist die Biopsieindikation hingegen großzügig zu stellen.",
        en: "In children and adolescents, longitudinal melanonychia is most commonly due to a benign nail matrix nevus, and subungual melanoma is exceedingly rare. Regular, parallel, homogeneous lines on onychoscopy support documented clinical-onychoscopic follow-up to avoid unnecessary permanent nail dystrophy from matrix biopsy. By contrast, in adults with a new or ABCDEF-positive single-digit band, the threshold for matrix biopsy is much lower."
      }
    },
    {
      id: "hn-nail-02",
      domain: "nail",
      relatedRecordId: "onychomycosis",
      sourceIds: [6, 12],
      title: {
        tr: "Distal Onikoliz ve Subungual Hiperkeratoz: Mantar mı, Psoriazis mi?",
        de: "Distale Onycholyse und subunguale Hyperkeratose: Pilz oder Psoriasis?",
        en: "Distal Onycholysis & Subungual Hyperkeratosis: Fungus or Psoriasis?"
      },
      history: {
        tr: "Erişkin hasta, parmak tırnağının distal ucunda aylardır ilerleyen sarımsı-beyaz renk değişikliği, tırnak altı kalınlaşma ve tırnak plağında ayrılma şikayetiyle başvuruyor.",
        de: "Erwachsene Person mit seit Monaten zunehmender gelblich-weißer Verfärbung, subungualer Verdickung und Ablösung am distalen Nagelrand.",
        en: "Adult patient presenting with months of progressive yellow-white discoloration, subungual thickening, and separation at the distal nail plate."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-nail-02-clinical.webp",
          role: "clinical",
          alt: {
            tr: "Distal tırnak plağında sarımsı-beyaz subungual hiperkeratoz ve onikoliz",
            de: "Gelblich-weiße subunguale Hyperkeratose und distale Onycholyse",
            en: "Yellow-white distal subungual hyperkeratosis and onycholysis"
          },
          caption: {
            tr: "Klinik görünüm: distal tırnak plağında subungual hiperkeratoz ve onikoliz (Fig. 1A'dan kırpıldı).",
            de: "Klinik: distale subunguale Hyperkeratose und Onycholyse (aus Abb. 1A zugeschnitten).",
            en: "Clinical view: distal subungual hyperkeratosis and onycholysis (cropped from Fig. 1A)."
          },
          author: "Abdo et al. (Sci Rep, 2024)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11408611/"
        },
        {
          src: "assets/media/hairnail-cases/hn-nail-02-onychoscopy.webp",
          role: "onychoscopy",
          alt: {
            tr: "Onikoskopide distal subungual hiperkeratoz ve onikoliz; görüntüde kaynağın numaralı okları var",
            de: "Onychoskopie mit distaler subungualer Hyperkeratose und Onycholyse; das Bild enthält die nummerierten Pfeile der Quelle",
            en: "Onychoscopy showing distal subungual hyperkeratosis and onycholysis; the image carries the numbered arrows of the source"
          },
          caption: {
            tr: "Onikoskopi, kaynağın numaralarıyla: 1 = subungual hiperkeratoz, 2 = somon lekesi, 3 = yapısız alan (onikoliz), 4 = pitting (Fig. 1B'den kırpıldı).",
            de: "Onychoskopie mit den Nummern der Quelle: 1 = subunguale Hyperkeratose, 2 = Lachsfleck, 3 = strukturloses Areal (Onycholyse), 4 = Tüpfel (aus Abb. 1B zugeschnitten).",
            en: "Onychoscopy with the numbers of the source: 1 = subungual hyperkeratosis, 2 = salmon patch, 3 = structureless area (onycholysis), 4 = pitting (cropped from Fig. 1B)."
          },
          author: "Abdo et al. (Sci Rep, 2024)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11408611/"
        }
      ],
      differentials: [
        { tr: "Distal-lateral subungual onikomikoz — DLSO (ön tanı)", de: "Distal-laterale subunguale Onychomykose — DLSO (Verdachtsdiagnose)", en: "Distal-lateral subungual onychomycosis — DLSO (preliminary diagnosis)" },
        { tr: "Tırnak psoriazisi", de: "Nagelpsoriasis", en: "Nail psoriasis" },
        { tr: "Travmatik onikoliz", de: "Traumatische Onycholyse", en: "Traumatic onycholysis" },
        { tr: "Tırnak ünitesi liken planusu / egzama", de: "Nagel-Lichen-planus / Ekzemnagel", en: "Nail lichen planus / eczematous nail change" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Psoriazisli erişkinlerin incelendiği bir çalışmadan alınan bu onikoskopi (B) nasıl yorumlanmalıdır?",
            de: "1. Wie ist diese Onychoskopie (B) aus einer Studie an Personen mit Psoriasis zu deuten?",
            en: "1. How should this onychoscopy (B), taken from a study of people with psoriasis, be interpreted?"
          },
          options: [
            { tr: "Subungual hiperkeratoz ve onikoliz her iki hastalıkta olabilir; somon lekesi ve pitting psoriazisi düşündürür. Onikomikoz için mikolojik inceleme gerekir", de: "Subunguale Hyperkeratose und Onycholyse kommen bei beiden vor; Lachsfleck und Tüpfel sprechen für Psoriasis. Eine Onychomykose muss mykologisch geklärt werden", en: "Subungual hyperkeratosis and onycholysis occur in both; salmon patch and pitting point to psoriasis. Onychomycosis needs mycological testing" },
            { tr: "Subungual hiperkeratoz tek başına onikomikozu kanıtlar", de: "Subunguale Hyperkeratose allein beweist eine Onychomykose", en: "Subungual hyperkeratosis alone proves onychomycosis" },
            { tr: "Pitting görülmesi mantar enfeksiyonunu dışlar", de: "Tüpfel schließen eine Pilzinfektion aus", en: "Pitting rules out a fungal infection" },
            { tr: "Görünüm tırnak matriksi melanomuna özgüdür", de: "Das Bild ist typisch für ein Nagelmatrixmelanom", en: "The appearance is specific for nail matrix melanoma" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Kaynakta bu tırnağın KOH incelemesi, kültürü ve histopatolojisi mantar için pozitiftir. Hangi tanıyı destekler?",
            de: "2. In der Quelle waren KOH-Präparat, Kultur und Histologie dieses Nagels positiv für Pilze. Welche Diagnose wird gestützt?",
            en: "2. In the source, KOH microscopy, culture, and histology of this nail were positive for fungus. Which diagnosis is supported?"
          },
          options: [
            { tr: "Distal-lateral subungual onikomikoz (DLSO)", de: "Distal-laterale subunguale Onychomykose (DLSO)", en: "Distal-lateral subungual onychomycosis (DLSO)" },
            { tr: "Glomus tümörü", de: "Glomustumor", en: "Glomus tumour" },
            { tr: "Subungual hematom", de: "Subunguales Hämatom", en: "Subungual hematoma" },
            { tr: "Tırnak matriksi nevüsü", de: "Nagelmatrixnävus", en: "Nail matrix nevus" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "3. Uzun süreli sistemik veya topikal antifungal tedaviye başlamadan önce en doğru adım hangisidir?",
            de: "3. Welcher Schritt sollte vor einer mehrmonatigen antimykotischen Therapie erfolgen?",
            en: "3. What is the most appropriate step before starting prolonged antifungal therapy?"
          },
          options: [
            { tr: "Subungual keratotik debristen KOH direkt mikroskopi ve mantar kültürü/PCR (veya PAS boyalı tırnak kırpıntısı) ile etken doğrulaması yapmak", de: "Erregernachweis aus subungualem Material mittels KOH-Nativpräparat und Kultur/PCR (oder PAS-Histologie)", en: "Confirm fungal pathogen from subungual debris via KOH microscopy and culture/PCR (or PAS-stained nail clipping)" },
            { tr: "Doğrulama yapmadan 6 ay oral terbinafin başlamak", de: "Ohne Nachweis sofort 6 Monate orales Terbinafin beginnen", en: "Start 6 months of oral terbinafine without confirmation" },
            { tr: "Tırnak plağını cerrahi olarak tamamen çekmek", de: "Vollständige chirurgische Nagelextraktion", en: "Perform complete surgical nail avulsion" },
            { tr: "Yalnızca topikal antibiyotik merhem vermek", de: "Alleinige topische Antibiotikasalbe verordnen", en: "Prescribe topical antibiotic ointment alone" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Görüntü, psoriazisli hastalarda onikomikoz sıklığını inceleyen bir çalışmadandır; kaynak bu tırnakta Trichosporon türü bildirmiştir. Kaynağın bu görüntüde işaretlediği bulgular arasında spikes yoktur. Onikomikoz klinik olarak tırnak psoriazisi ve travmatik onikolizi sıkça taklit eder. Onikoskopide proksimale doğru uzanan girintili-çıkıntılı sınır ('spikes') ve ufalanan subungual hiperkeratoz DLSO lehinedir; psoriaziste ise onikoliz sınırı tipik olarak daha düzdür ve eritematöz bir sınır ('yağ damlası' benzeri) ile pitting eşlik eder. Kılavuzlar, özellikle sistemik tedavi (ör. terbinafin veya itrakonazol) öncesinde mikolojik doğrulama (KOH + kültür/PCR veya PAS) yapılmasını önerir; psoriazis ve onikomikozun aynı tırnakta birlikte bulunabileceği de unutulmamalıdır.",
        de: "Das Bild stammt aus einer Studie zur Häufigkeit der Onychomykose bei Psoriasis; die Quelle berichtet für diesen Nagel Trichosporon spp. Spikes sind in diesem Bild von der Quelle nicht markiert. Onychomykose, Nagelpsoriasis und traumatische Onycholyse sehen klinisch oft ähnlich aus. Ein gezackter proximaler Onycholyserand ('Spikes') und krümelige subunguale Hyperkeratose sprechen onychoskopisch für eine DLSO, während Nagelpsoriasis meist einen glatten Rand mit erythematösem Saum, Ölflecken und Tüpfeln zeigt. Leitlinien empfehlen vor längerer antimykotischer Therapie (z. B. Terbinafin, Itraconazol, Amorolfin oder Ciclopirox) stets den mykologischen Nachweis.",
        en: "The image comes from a study of how often onychomycosis occurs in people with psoriasis; the source reports a Trichosporon species in this nail. The source does not mark spikes in this image. Onychomycosis frequently mimics nail psoriasis and traumatic onycholysis clinically. A jagged proximal onycholytic border ('spikes') and friable subungual hyperkeratosis favour DLSO on onychoscopy, whereas nail psoriasis typically exhibits a smoother border with an erythematous rim, oil-drop macules, and pitting. Guidelines recommend mycological confirmation (KOH + culture/PCR or PAS) prior to prolonged antifungal therapy (e.g., terbinafine, itraconazole, amorolfine, or ciclopirox)."
      }
    },
    {
      id: "hn-nail-03",
      domain: "nail",
      relatedRecordId: "glomus-tumor",
      sourceIds: [7, 12],
      title: {
        tr: "Soğukla Artan Şiddetli Noktasal Ağrı ve Morumsu Subungual Leke",
        de: "Kälteverstärkter punktueller Schmerz und blau-violetter subungualer Fleck",
        en: "Cold-Induced Pinpoint Pain with Violaceous Subungual Macule"
      },
      history: {
        tr: "Erişkin hasta, tek parmak tırnağının altında uzun süredir bulunan, dokunmakla ve özellikle soğuk suyla şiddetlenen keskin noktasal ağrı şikayetiyle başvuruyor.",
        de: "Erwachsene Person mit seit längerem bestehendem, scharf lokalisiertem Schmerz unter einem einzelnen Fingernagel, verstärkt durch Druck und besonders durch Kälte.",
        en: "Adult patient presenting with long-standing, sharply localized pain beneath a single fingernail, aggravated by pressure and especially cold exposure."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-nail-03-onychoscopy-1.webp",
          role: "onychoscopy",
          alt: {
            tr: "Onikoskopide tırnak plağı altında pembe-morumsu subungual leke ve dallanan vasküler yapılar",
            de: "Onychoskopie mit rötlich-violettem subungualem Fleck und verzweigten Gefäßstrukturen",
            en: "Onychoscopy showing a pinkish-violaceous subungual macule with ramified vascular structures"
          },
          caption: {
            tr: "Onikoskopi (1): tırnak plağı altında kırmızı-morumsu vasküler leke ve ince dallanan damarlar (Fig. 1b'den kırpıldı).",
            de: "Onychoskopie (1): rötlich-violetter subungualer Herd mit feinen verzweigten Gefäßen (aus Abb. 1b zugeschnitten).",
            en: "Onychoscopy (1): reddish-violaceous subungual macule with fine ramified vessels (cropped from Fig. 1b)."
          },
          author: "Zhong et al. (Front Med, 2025)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12392112/"
        },
        {
          src: "assets/media/hairnail-cases/hn-nail-03-onychoscopy-2.webp",
          role: "onychoscopy",
          alt: {
            tr: "Onikoskopide proksimal morumsu subungual diskolorasyon ve distal uzunlamasına tırnak yarılması",
            de: "Onychoskopie mit proximaler violetter subungualer Verfärbung und distaler Längsspaltung",
            en: "Onychoscopy showing proximal violaceous subungual discoloration and distal longitudinal nail splitting"
          },
          caption: {
            tr: "Onikoskopi (2): proksimalde morumsu subungual görünüm ve distalde uzunlamasına yarılma (Fig. 1d'den kırpıldı).",
            de: "Onychoskopie (2): proximaler violetter subungualer Befund mit distaler Längsspaltung (aus Abb. 1d zugeschnitten).",
            en: "Onychoscopy (2): proximal violaceous subungual appearance with distal longitudinal splitting (cropped from Fig. 1d)."
          },
          author: "Zhong et al. (Front Med, 2025)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12392112/"
        }
      ],
      differentials: [
        { tr: "Subungual glomus tümörü (ön tanı)", de: "Subungualer Glomustumor (Verdachtsdiagnose)", en: "Subungual glomus tumour (preliminary diagnosis)" },
        { tr: "Subungual hematom", de: "Subunguales Hämatom", en: "Subungual hematoma" },
        { tr: "Onikopapillom (longitudinal eritronişi)", de: "Onychopapillom (longitudinale Erytronychie)", en: "Onychopapilloma (longitudinal erythronychia)" },
        { tr: "Subungual skuamöz hücreli karsinom / amelanotik melanom", de: "Subunguales Plattenepithelkarzinom / amelanotisches Melanom", en: "Subungual squamous cell carcinoma / amelanotic melanoma" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Onikoskopi görüntülerinde en tipik bulgular hangileridir?",
            de: "1. Welche onychoskopischen Befunde sind am charakteristischsten?",
            en: "1. Which onychoscopic findings are most characteristic?"
          },
          options: [
            { tr: "Subungual kırmızı-morumsu vasküler makül, ince dallanan damarlar ve eşlik edebilen longitudinal yarılma", de: "Subunguale rötlich-violette Gefäßmakula, feine verzweigte Gefäße und begleitende Längsspaltung", en: "Subungual reddish-violaceous vascular macule, fine ramified vessels, and associated longitudinal splitting" },
            { tr: "Zeytin yeşili lateral tırnak plağı boyanması", de: "Olivgrüne laterale Nagelplattenverfärbung", en: "Olive-green lateral nail plate staining" },
            { tr: "Yaygın pitting ve yağ damlası lekeleri", de: "Ausgedehnte Tüpfel und Ölflecken", en: "Widespread pitting and oil-drop patches" },
            { tr: "Distal subungual hiperkeratoz ve spikes", de: "Distale subunguale Hyperkeratose und Spikes", en: "Distal subungual hyperkeratosis and spikes" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Paroksismal ağrı + noktasal hassasiyet + soğuk intoleransı üçlüsüyle en olası ön tanı nedir?",
            de: "2. Welche Verdachtsdiagnose liegt bei der Trias aus paroxysmalem Schmerz, punktförmiger Druckdolenz und Kälteempfindlichkeit am nächsten?",
            en: "2. What is the most likely preliminary diagnosis given paroxysmal pain, pinpoint tenderness, and cold sensitivity?"
          },
          options: [
            { tr: "Subungual glomus tümörü", de: "Subungualer Glomustumor", en: "Subungual glomus tumour" },
            { tr: "Kronik paronişi", de: "Chronische Paronychie", en: "Chronic paronychia" },
            { tr: "Onikoşizi", de: "Onychoschisis", en: "Onychoschizia" },
            { tr: "Lökonişi", de: "Leukonychie", en: "Leukonychia" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "3. Ön tanıyı desteklemek ve cerrahi planlama yapmak için en uygun sonraki adım nedir?",
            de: "3. Welcher nächste Schritt ist zur Sicherung und Operationsplanung am sinnvollsten?",
            en: "3. What is the most appropriate next step to support diagnosis and surgical planning?"
          },
          options: [
            { tr: "Klinik muayene testleri (Love toplu iğne testi, Hildreth testi) sonrası yüksek çözünürlüklü ultrason veya parmak MRG ile lokalizasyon ve cerrahi eksizyon/histopatoloji için sevk", de: "Klinische Tests (Love-Pin-Test, Hildreth-Test), hochauflösende Sonographie oder Finger-MRT zur Lokalisation sowie Überweisung zur Exzision mit Histopathologie", en: "Perform bedside tests (Love pin test, Hildreth test), obtain high-resolution ultrasound or finger MRI for localization, and refer for surgical excision with histopathology" },
            { tr: "6 ay boyunca topikal kortikosteroid denemek", de: "6 Monate topisches Kortikosteroid versuchen", en: "Trial topical corticosteroids for 6 months" },
            { tr: "Topikal antifungal cila başlamak", de: "Topischen antimykotischen Nagellack beginnen", en: "Start topical antifungal lacquer" },
            { tr: "Yalnızca soğuk kompres önermek", de: "Alleinige Kältekompressen empfehlen", en: "Recommend cold compresses alone" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Glomus tümörü, nöromyoarteriyel glomus cisimciğinden köken alan nadir, benign ancak çok ağrılı bir vasküler tümördür. Klasik üçlüsü paroksismal ağrı, noktasal bası hassasiyeti (Love testi) ve soğuk intoleransıdır. Onikoskopide kırmızı-morumsu subungual leke, dallanan vasküler yapılar ve matriks basısına bağlı uzunlamasına yarılma görülebilir. Yüksek çözünürlüklü ultrason veya MRG ameliyat öncesi yerleşimi netleştirir; kesin tanı eksizyon sonrası histopatoloji ile konur.",
        de: "Der Glomustumor ist ein seltener, benigner, aber stark schmerzhafter Gefäßtumor des Glomuskörperchens. Typisch ist die Trias aus anfallsartigem Schmerz, punktförmiger Druckdolenz (Love-Test) und Kälteempfindlichkeit. Onychoskopisch fallen rötlich-violette subunguale Flecken, verzweigte Gefäße und mitunter Längsspaltungen auf. Sonographie oder MRT sichern die präoperative Lokalisation; die endgültige Diagnose erfolgt histopathologisch nach Exzision.",
        en: "Glomus tumour is a rare, benign yet intensely painful vascular tumour of the neuromyoarterial glomus body. The classic triad consists of paroxysmal pain, pinpoint tenderness (Love test), and cold sensitivity. Onychoscopy may reveal a reddish-violaceous subungual macule, ramified vessels, and longitudinal splitting from matrix pressure. High-resolution ultrasound or MRI aids preoperative localization, and definitive diagnosis is established histopathologically after excision."
      }
    },
    {
      id: "hn-nail-04",
      domain: "nail",
      relatedRecordId: "green-nail-syndrome",
      sourceIds: [8, 12],
      title: {
        tr: "Lateral Tırnak Plağı Kenarında Yeşil-Kahverengi Diskolorasyon",
        de: "Grünlich-braune Verfärbung am lateralen Nagelplattenrand",
        en: "Greenish-Brown Discoloration Along the Lateral Nail Plate"
      },
      history: {
        tr: "Erişkin hasta, el parmak tırnaklarının lateral kenarında haftalardır gelişen, yıkanmakla geçmeyen koyu yeşilimsi-kahverengi renk değişikliği ile başvuruyor; sık su teması öyküsü mevcut.",
        de: "Erwachsene Person mit seit Wochen bestehender, nicht abwaschbarer dunkelgrün-bräunlicher Verfärbung am lateralen Fingernagelrand bei häufigem Wasserkontakt.",
        en: "Adult patient presenting with weeks of non-washable dark greenish-brown discoloration along the lateral fingernail edges in the setting of frequent wet work."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-nail-04-clinical.webp",
          role: "clinical",
          alt: {
            tr: "El parmak tırnaklarının lateral kenarında koyu yeşil-kahverengi renk değişikliği",
            de: "Dunkelgrün-braune Verfärbung am lateralen Rand der Fingernägel",
            en: "Dark greenish-brown discoloration along the lateral margins of the fingernails"
          },
          caption: {
            tr: "Klinik görünüm: lateral tırnak plağında koyu yeşil-kahverengi pigmentasyon (Fig. 1a'dan kırpıldı).",
            de: "Klinik: dunkelgrün-braune Pigmentierung am lateralen Nagelrand (aus Abb. 1a zugeschnitten).",
            en: "Clinical view: dark greenish-brown pigmentation at the lateral nail plate (cropped from Fig. 1a)."
          },
          author: "Zhang et al. (Front Med, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12967951/"
        },
        {
          src: "assets/media/hairnail-cases/hn-nail-04-onychoscopy.webp",
          role: "onychoscopy",
          alt: {
            tr: "Onikoskopide lateral tırnak plağı boyunca yoğun zeytin yeşili-koyu yeşil pigmentasyon",
            de: "Onychoskopie mit intensiver oliv- bis dunkelgrüner Pigmentierung entlang des lateralen Nagelrands",
            en: "Onychoscopy showing intense olive-green to dark-green pigmentation along the lateral nail plate"
          },
          caption: {
            tr: "Onikoskopi: lateral kenarda parlak zeytin yeşili – koyu yeşil pigment (piyosiyanin/piyoverdin birikimi) (Fig. 3a'dan kırpıldı).",
            de: "Onychoskopie: kräftige oliv- bis dunkelgrüne Pigmentierung am lateralen Rand (Pyocyanin/Pyoverdin) (aus Abb. 3a zugeschnitten).",
            en: "Onychoscopy: vivid olive-green to dark-green pigment along the lateral edge (pyocyanin/pyoverdin) (cropped from Fig. 3a)."
          },
          author: "Zhang et al. (Front Med, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12967951/"
        }
      ],
      differentials: [
        { tr: "Yeşil tırnak sendromu / kloronişi (Pseudomonas aeruginosa, ön tanı)", de: "Green-Nail-Syndrom / Chloronychie (Pseudomonas aeruginosa, Verdachtsdiagnose)", en: "Green nail syndrome / chloronychia (Pseudomonas aeruginosa, preliminary diagnosis)" },
        { tr: "Subungual hematom", de: "Subunguales Hämatom", en: "Subungual hematoma" },
        { tr: "Melanonişi / subungual melanom (koyu pigmentasyon taklitçisi)", de: "Melanonychie / subunguales Melanom (Differenzialdiagnose bei dunkler Verfärbung)", en: "Melanonychia / subungual melanoma (must be differentiated when very dark)" },
        { tr: "Eşlik eden onikomikoz (özellikle Candida / dermatofit)", de: "Begleitende Onychomykose (z. B. Candida / Dermatophyten)", en: "Concomitant onychomycosis (e.g., Candida / dermatophytes)" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Onikoskopi görüntüsü klinik ayırıcı tanıda en çok neye yardımcı olur?",
            de: "1. Wobei hilft die Onychoskopie hier differenzialdiagnostisch am meisten?",
            en: "1. How does onychoscopy help most in the differential diagnosis here?"
          },
          options: [
            { tr: "Çıplak gözle siyah-kahverengi görünebilen alanın gerçekte homojen zeytin yeşili-koyu yeşil pigment olduğunu ve melanositik bant olmadığını gösterir", de: "Sie zeigt, dass die makroskopisch dunkelbraun-schwarz wirkende Stelle tatsächlich oliv- bis dunkelgrün pigmentiert ist und kein melanozytäres Band darstellt", en: "It reveals that a macroscopically dark brown-black area is actually olive-green to dark-green pigment rather than a melanocytic band" },
            { tr: "Tırnak matriksinde melanom hücrelerini doğrudan gösterir", de: "Sie zeigt Melanomzellen direkt in der Nagelmatrix", en: "It directly shows melanoma cells in the nail matrix" },
            { tr: "Sadece glomus tümörü damarlarını gösterir", de: "Sie zeigt nur Gefäße eines Glomustumors", en: "It shows only glomus tumour vessels" },
            { tr: "Tırnak plağında pitting sayısını ölçer", de: "Sie misst die Anzahl der Tüpfel", en: "It counts nail pits" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. Bu klinik ve onikoskopik tabloda en olası ön tanı nedir?",
            de: "2. Welche Verdachtsdiagnose liegt am nächsten?",
            en: "2. What is the most likely preliminary diagnosis?"
          },
          options: [
            { tr: "Yeşil tırnak sendromu (Pseudomonas aeruginosa kolonizasyonu)", de: "Green-Nail-Syndrom (Pseudomonas-aeruginosa-Kolonisation)", en: "Green nail syndrome (Pseudomonas aeruginosa colonization)" },
            { tr: "Tırnak liken planusu", de: "Nagel-Lichen-planus", en: "Nail lichen planus" },
            { tr: "Koilonişi", de: "Koilonychie", en: "Koilonychia" },
            { tr: "Beau çizgileri", de: "Beau-Linien", en: "Beau lines" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "3. Yönetim ve hasta önerilerinde en uygun yaklaşım hangisidir?",
            de: "3. Welches Vorgehen ist für Behandlung und Beratung am sinnvollsten?",
            en: "3. What is the most appropriate management and patient guidance?"
          },
          options: [
            { tr: "Islak işlerde eldiven kullanımı ile nemi azaltmak, ayrılmış distal plağı dikkatle kısaltmak, topikal antiseptik (ör. %1 asetik asit veya sodyum hipoklorit banyosu) / topikal siprofloksasin veya nadifloksasin gibi seçenekleri değerlendirmek ve altta yatan onikoliz/mantar varsa araştırmak", de: "Feuchtigkeit durch Handschuhe reduzieren, abgelöste Platte vorsichtig kürzen, topische Antiseptika (z. B. verdünnte Essigsäure) oder topische Antibiotika (z. B. Ciprofloxacin/Nadifloxacin) erwägen und eine begleitende Onycholyse/Mykose prüfen", en: "Reduce wet exposure with gloves, gently trim detached nail plate, consider topical antiseptics (e.g., dilute acetic acid) or topical antipseudomonal agents (e.g., ciprofloxacin/nadifloxacin), and assess for underlying onycholysis or onychomycosis" },
            { tr: "Acil tırnak matriksi biyopsisi yapmak", de: "Sofortige Nagelmatrixbiopsie durchführen", en: "Perform urgent nail matrix biopsy" },
            { tr: "Yalnızca yüksek potent topikal kortikosteroid sürmek", de: "Alleinig hochpotentes topisches Kortikosteroid auftragen", en: "Apply high-potency topical corticosteroid alone" },
            { tr: "Tırnağı tamamen çekmek", de: "Komplette Nagelextraktion", en: "Avulse the entire nail plate" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Yeşil tırnak sendromu (Goldman-Fox sendromu / kloronişi), genellikle nemli ortam ve mevcut onikoliz veya kronik paronişi zemininde Pseudomonas aeruginosa'nın ürettiği piyosiyanin ve piyoverdin pigmentlerinin tırnak plağına yerleşmesiyle oluşur. Koyu yeşil-siyah göründüğünde melanonişi veya hematomla karışabilir; onikoskopide karakteristik zeytin yeşili ton ayrımı kolaylaştırır. Pigment plağa bağlandığı için renk ancak tırnak uzadıkça kaybolur.",
        de: "Das Green-Nail-Syndrom (Chloronychie) entsteht meist auf dem Boden von Feuchtigkeit, Onycholyse oder chronischer Paronychie durch Pyocyanin- und Pyoverdin-Pigmente von Pseudomonas aeruginosa. Bei sehr dunkler Färbung kann es eine Melanonychie oder ein Hämatom imitieren; die Onychoskopie deckt den typischen olivgrünen Farbton auf. Da das Pigment an die Nagelplatte gebunden ist, wächst die Verfärbung erst allmählich heraus.",
        en: "Green nail syndrome (chloronychia) typically arises in the setting of wet work, onycholysis, or chronic paronychia when Pseudomonas aeruginosa pigments (pyocyanin and pyoverdin) stain the nail plate. Very dark lesions can mimic melanonychia or hematoma, and onychoscopy readily uncovers the characteristic olive-green hue. Because the pigment binds to the nail plate, discoloration clears gradually as the nail grows out."
      }
    },
    {
      id: "hn-nail-05",
      domain: "nail",
      relatedRecordId: "subungual-melanoma",
      sourceIds: [5, 9, 10, 12],
      title: {
        tr: "Şüpheli Melanonişi ve İyileşmeyen Subungual Nodül: Biyopsi Endikasyonu",
        de: "Verdächtige Melanonychie & nicht heilender subungualer Knoten: Biopsieindikation",
        en: "Suspicious Melanonychia & Non-Healing Subungual Nodule: Biopsy Indication"
      },
      history: {
        tr: "Tek tırnakta kırmızı bayrakların değerlendirilmesi: Görsel 1, onikoskopide renk ve kalınlık düzensizliği ile bulanık kenarlar gösteren şüpheli longitudinal melanonişiyi; Görsel 2 ise başparmak tırnağını kaldıran ve iyileşmeyen amelanotik subungual melanom nodülünü göstermektedir.",
        de: "Bewertung von Warnzeichen am Einzelnagel: Bild 1 zeigt eine verdächtige longitudinale Melanonychie mit unregelmäßigen Linien und unscharfen Rändern in der Onychoskopie; Bild 2 zeigt einen nicht heilenden amelanotischen subungualen Melanomknoten am Daumennagel.",
        en: "Evaluating single-digit red flags: Image 1 shows onychoscopy of suspicious longitudinal melanonychia with irregular lines and blurred borders; Image 2 shows a non-healing amelanotic subungual melanoma nodule elevating the thumbnail."
      },
      images: [
        {
          src: "assets/media/hairnail-cases/hn-nail-05-onychoscopy.webp",
          role: "onychoscopy",
          alt: {
            tr: "Onikoskopide düzensiz kalınlık ve renk tonlarında, kenarları bulanık kahverengi longitudinal çizgiler",
            de: "Onychoskopie mit unregelmäßig breiten und gefärbten, unscharf begrenzten braunen Längslinien",
            en: "Onychoscopy showing brown longitudinal lines irregular in width and colour with blurred margins"
          },
          caption: {
            tr: "Görsel 1 — Onikoskopi: kalınlık ve renk açısından düzensiz, kenarları bulanık longitudinal pigment çizgileri (Fig. 3B'den kırpıldı).",
            de: "Bild 1 — Onychoskopie: in Breite und Farbe unregelmäßige, unscharf begrenzte longitudinale Pigmentlinien (aus Abb. 3B zugeschnitten).",
            en: "Image 1 — Onychoscopy: longitudinal pigment lines irregular in width and colour with blurred borders (cropped from Fig. 3B)."
          },
          author: "Moulonguet et al. (Dermatopathology, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13024796/"
        },
        {
          src: "assets/media/nails/subungual-melanoma.webp",
          role: "clinical",
          alt: {
            tr: "Başparmak tırnağını kaldıran ve yıkıma uğratan kırmızımsı amelanotik subungual melanom nodülü",
            de: "Amelanotisches subunguales Melanom als rötlicher, die Daumennagelplatte anhebender Knoten",
            en: "Amelanotic subungual melanoma presenting as a reddish nodule elevating the thumbnail"
          },
          caption: {
            tr: "Görsel 2 — Klinik görünüm: tırnak plağını kaldıran iyileşmeyen amelanotik subungual melanom nodülü (Fig. 1a'dan kırpıldı).",
            de: "Bild 2 — Klinik: nicht heilender amelanotischer subungualer Melanomknoten (aus Abb. 1a zugeschnitten).",
            en: "Image 2 — Clinical view: non-healing amelanotic subungual melanoma nodule (cropped from Fig. 1a)."
          },
          author: "Wang et al. (Front Med, 2026)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13690673/"
        }
      ],
      redFlags: {
        tr: "Kırmızı bayraklar (ABCDEF): Erişkin yaşta tek parmakta (özellikle başparmak/ayak başparmağı/işaret parmağı) >3 mm genişleyen veya düzensiz renk-kalınlıkta bant, proksimal/lateral kıvrıma pigment yayılımı (Hutchinson bulgusu), tırnak plağı yıkımı veya iyileşmeyen kanamalı/amelanotik nodül varlığında gecikmeden dermatoloji / tırnak cerrahisi sevki ve tırnak matriksi/yatağı biyopsisi endikasyonu vardır.",
        de: "Warnzeichen (ABCDEF): Bei Erwachsenen mit monodaktylem Band (v. a. Daumen, Großzehe, Zeigefinger) >3 mm, unregelmäßigen Linien/Farben, Pigmentausdehnung auf den Nagelfalz (Hutchinson-Zeichen), Plattenzerstörung oder nicht heilendem blutendem/amelanotischem Knoten besteht eine dringliche Indikation zur fachärztlichen Überweisung und Nagelmatrix-/Nagelbettbiopsie.",
        en: "Red flags (ABCDEF): In adults, a single-digit band (especially thumb, hallux, index finger) >3 mm or widening with irregular lines/colours, pigment extending onto the nail fold (Hutchinson sign), nail plate destruction, or a non-healing bleeding/amelanotic nodule warrants prompt referral and nail matrix/bed biopsy."
      },
      differentials: [
        { tr: "Subungual melanom (pigmentli veya amelanotik — biyopsi ile dışlanmalı)", de: "Subunguales Melanom (pigmentiert oder amelanotisch — bioptisch auszuschließen)", en: "Subungual melanoma (pigmented or amelanotic — must be excluded by biopsy)" },
        { tr: "Tırnak ünitesi skuamöz hücreli karsinomu (Bowen / SCC)", de: "Plattenepithelkarzinom der Nageleinheit (Morbus Bowen / SCC)", en: "Nail unit squamous cell carcinoma (Bowen disease / SCC)" },
        { tr: "Piyojenik granülom / kronik travmatik granülasyon dokusu", de: "Granuloma pyogenicum / chronisches Granulationsgewebe", en: "Pyogenic granuloma / chronic granulation tissue" },
        { tr: "Subungual hematom veya atipik matriks nevüsü", de: "Subunguales Hämatom oder atypischer Matrixnävus", en: "Subungual hematoma or atypical matrix nevus" }
      ],
      questions: [
        {
          prompt: {
            tr: "1. Görsel 1 (onikoskopi) ve Görsel 2 (klinik) hangi ortak uyarı mesajını verir?",
            de: "1. Welche gemeinsame Warnbotschaft vermitteln Bild 1 (Onychoskopie) und Bild 2 (Klinik)?",
            en: "1. What shared clinical warning do Image 1 (onychoscopy) and Image 2 (clinical) convey?"
          },
          options: [
            { tr: "Düzensiz renk-kalınlıklı melanonişi çizgileri ve iyileşmeyen/tırnağı yıkan amelanotik nodüller malignite şüphesi taşır ve histopatolojik biyopsi gerektirir", de: "Unregelmäßige Melanonychie-Linien sowie nicht heilende, plattenzerstörende amelanotische Knoten sind malignitätsverdächtig und erfordern eine Biopsie", en: "Irregular melanonychia lines and non-healing plate-destroying amelanotic nodules raise malignancy suspicion and require histopathological biopsy" },
            { tr: "Pigment yoksa subungual melanom kesin olarak dışlanır", de: "Ohne Pigment ist ein subunguales Melanom sicher ausgeschlossen", en: "Absence of pigment definitively rules out subungual melanoma" },
            { tr: "Tek parmakta gelişen tırnak yıkımı öncelikle mantar tedavisiyle 1 yıl izlenmelidir", de: "Monodaktyle Plattenzerstörung sollte zunächst 1 Jahr antimykotisch behandelt werden", en: "Single-digit nail destruction should first be treated empirically with antifungals for 1 year" },
            { tr: "Onikoskopi tek başına biyopsi ihtiyacını ortadan kaldırır", de: "Onychoskopie allein ersetzt die Biopsie vollständig", en: "Onychoscopy alone eliminates the need for biopsy" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "2. İyileşmeyen, tırnak plağını kaldıran tek tırnak amelanotik nodülünde (Görsel 2) dışlanması gereken en kritik iki malignite hangisidir?",
            de: "2. Welche zwei Malignome müssen bei einem nicht heilenden amelanotischen Einzelnagelknoten (Bild 2) vorrangig ausgeschlossen werden?",
            en: "2. Which two malignancies must be prioritized for exclusion in a non-healing amelanotic single-nail nodule (Image 2)?"
          },
          options: [
            { tr: "Amelanotik subungual melanom ve tırnak ünitesi skuamöz hücreli karsinomu (SCC)", de: "Amelanotisches subunguales Melanom und Plattenepithelkarzinom (SCC) der Nageleinheit", en: "Amelanotic subungual melanoma and nail unit squamous cell carcinoma (SCC)" },
            { tr: "Yeşil tırnak sendromu ve lökonişi", de: "Green-Nail-Syndrom und Leukonychie", en: "Green nail syndrome and leukonychia" },
            { tr: "Onikoşizi ve koilonişi", de: "Onychoschisis und Koilonychie", en: "Onychoschizia and koilonychia" },
            { tr: "Alopecia areata ve telogen effluvium", de: "Alopecia areata und telogenes Effluvium", en: "Alopecia areata and telogen effluvium" }
          ],
          correctIndex: 0
        },
        {
          prompt: {
            tr: "3. Şüpheli tek tırnak melanonişisi veya amelanotik nodülde en uygun sonraki adım nedir?",
            de: "3. Welcher nächste Schritt ist bei verdächtiger Einzelnagel-Melanonychie oder amelanotischem Knoten am sinnvollsten?",
            en: "3. What is the most appropriate next step for suspicious single-digit melanonychia or an amelanotic nodule?"
          },
          options: [
            { tr: "Gecikmeden dermatoloji / tırnak cerrahisi merkezine sevk ve lezyonun kaynağına yönelik tırnak matriksi veya tırnak yatağı biyopsisi planlanması", de: "Unverzügliche Überweisung an eine dermatologische/nagelchirurgische Fachabteilung zur gezielten Nagelmatrix- oder Nagelbettbiopsie", en: "Prompt referral to a dermatology/nail-surgery specialist for targeted nail matrix or nail bed biopsy" },
            { tr: "Yalnızca kırpılan distal tırnak plağından mantar kültürü alıp sonucu 3 ay beklemek", de: "Nur Nagelspäne für eine Pilzkultur einsenden und 3 Monate abwarten", en: "Send distal nail clippings for fungal culture alone and wait 3 months" },
            { tr: "Kriyoterapi veya kimyasal koterizasyon ile biyopsisiz yakmak", de: "Ohne Biopsie kryotherapieren oder verätzen", en: "Destroy with cryotherapy or cautery without biopsy" },
            { tr: "Topikal antifungal ve antibiyotik kombinasyonu ile 6 ay takip etmek", de: "6 Monate mit topischem Antimykotikum und Antibiotikum beobachten", en: "Observe for 6 months with topical antifungal and antibiotic creams" }
          ],
          correctIndex: 0
        }
      ],
      explanation: {
        tr: "Subungual melanomların yaklaşık dörtte biri amelanotik (pigmentsiz) olabilir ve sıklıkla piyojenik granülom, batık tırnak, kronik paronişi veya inatçı onikomikoz sanılarak geç tanı alır. Pigmentli olgularda ABCDEF kriterleri, onikoskopide düzensiz/paralelliğini kaybetmiş çizgiler ve mikro/makro-Hutchinson bulgusu biyopsi endikasyonunu güçlendirir. Klinik veya dermoskopik şüphe varlığında kesin tanı yalnızca tırnak matriksi veya tümör yatağını örnekleyen histopatolojik biyopsi ile konur; biyopsisiz ablatif işlemlerden kaçınılmalıdır.",
        de: "Rund ein Viertel der subungualen Melanome ist amelanotisch und wird häufig zunächst als Granuloma pyogenicum, eingewachsener Nagel, Paronychie oder therapieresistente Onychomykose fehlgedeutet. Bei pigmentierten Bändern sprechen ABCDEF-Kriterien, unregelmäßige onychoskopische Linien und ein Mikro-/Makro-Hutchinson-Zeichen für eine Biopsie. Die Diagnosesicherung erfolgt ausschließlich histopathologisch über eine gezielte Matrix- bzw. Nagelbettbiopsie; ablative Maßnahmen ohne Histologie sind zu vermeiden.",
        en: "Roughly one quarter of subungual melanomas are amelanotic and are frequently misdiagnosed initially as pyogenic granuloma, ingrown nail, chronic paronychia, or refractory onychomycosis. In pigmented bands, ABCDEF criteria, irregular non-parallel onychoscopic lines, and micro/macro-Hutchinson sign strengthen the indication for biopsy. Definitive diagnosis requires histopathological biopsy sampling the nail matrix or tumour bed; destructive therapies without biopsy must be avoided."
      }
    }
  ]
};
