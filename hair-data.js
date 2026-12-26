/* Docutis Scalp & Hair — Educational Reference Dataset (TR / DE / EN).
   PR 1: Basics, Red Flags, and 12 Trichoscopy Finding Records.
   Educational reference only; does not replace clinical assessment or biopsy. */
(function () {
  "use strict";

  window.DOCUTIS_HAIR_DATA = {
    disclaimer: {
      tr: "Bu rehber yalnızca eğitim ve ön değerlendirme amaçlıdır; kesin tanı yerine geçmez. Skatrisyel alopesi kuşkusu veya belirsiz olgularda histopatolojik inceleme (saçlı deri biyopsisi) ve güncel kılavuzlar esastır.",
      de: "Dieser Leitfaden dient ausschließlich der Fortbildung und Orientierung und ersetzt keine ärztliche Diagnose. Bei Verdacht auf vernarbende Alopezie oder unklarem Befund sind eine Kopfhautbiopsie und aktuelle Leitlinien maßgeblich.",
      en: "This guide is for educational and preliminary orientation only and does not substitute for clinical diagnosis. Suspected scarring alopecia or uncertain findings require scalp biopsy and current clinical guidelines."
    },
    sources: [
      {
        id: 1,
        citation: "Rudnicka L, Olszewska M, Rakowska A, Slowinska M. Trichoscopy update 2011. J Dermatol Case Rep. 2011;5(4):82-88.",
        url: "https://pubmed.ncbi.nlm.nih.gov/22408709/"
      },
      {
        id: 2,
        citation: "Rudnicka L, Olszewska M, Rakowska A, Kowalska-Oledzka E, Slowinska M. Trichoscopy: a new method for diagnosing hair loss. J Drugs Dermatol. 2008;7(7):651-654.",
        url: "https://pubmed.ncbi.nlm.nih.gov/18664157/"
      },
      {
        id: 3,
        citation: "Rakowska A, Slowinska M, Kowalska-Oledzka E, Olszewska M, Rudnicka L. Dermoscopy in female androgenic alopecia: method standardization and diagnostic criteria. Int J Trichology. 2009;1(2):123-130.",
        url: "https://pubmed.ncbi.nlm.nih.gov/20927234/"
      },
      {
        id: 4,
        citation: "Lacarrubba F, Micali G, Tosti A. Scalp dermoscopy or trichoscopy. Curr Probl Dermatol. 2015;47:21-32.",
        url: "https://pubmed.ncbi.nlm.nih.gov/26370641/"
      },
      {
        id: 5,
        citation: "Rakowska A, Slowinska M, Olszewska M, Rudnicka L. New trichoscopy findings in trichotillomania: flame hairs, V-sign, hook hairs, hair powder, tulip hairs. Acta Derm Venereol. 2014;94(3):303-306.",
        url: "https://pubmed.ncbi.nlm.nih.gov/24096547/"
      },
      {
        id: 6,
        citation: "Slowinska M, Rudnicka L, Schwartz RA, et al. Comma hairs: a dermatoscopic marker for tinea capitis: a rapid diagnostic method. J Am Acad Dermatol. 2008;59(5 Suppl):S77-S79.",
        url: "https://pubmed.ncbi.nlm.nih.gov/19119131/"
      },
      {
        id: 7,
        citation: "Tosti A, Torres F, Misciali C, et al. Follicular red dots: a novel dermoscopic pattern observed in scalp discoid lupus erythematosus. Arch Dermatol. 2009;145(12):1406-1409.",
        url: "https://pubmed.ncbi.nlm.nih.gov/20026850/"
      },
      {
        id: 8,
        citation: "Kanti V, Messenger A, Dobos G, et al. Evidence-based (S3) guideline for the treatment of androgenetic alopecia in women and in men (EDF). J Eur Acad Dermatol Venereol. 2018;32(1):11-22.",
        url: "https://pubmed.ncbi.nlm.nih.gov/29178529/"
      },
      {
        id: 9,
        citation: "Messenger AG, McKillop J, Farrant P, McDonagh AJ, Sladden M. British Association of Dermatologists' guidelines for the management of alopecia areata 2012. Br J Dermatol. 2012;166(5):916-926.",
        url: "https://pubmed.ncbi.nlm.nih.gov/22524397/"
      },
      {
        id: 10,
        citation: "Stefanato CM. Histopathology of alopecia: a clinicopathological approach to diagnosis. Histopathology. 2010;56(1):24-38.",
        url: "https://pubmed.ncbi.nlm.nih.gov/20055903/"
      },
      {
        id: 11,
        citation: "Meah N, Wall D, York K, et al. The Alopecia Areata Consensus of Experts (ACE) study: Results of an international expert opinion on treatments for alopecia areata. J Am Acad Dermatol. 2020;83(1):123-130.",
        url: "https://pubmed.ncbi.nlm.nih.gov/32165196/"
      },
      {
        id: 12,
        citation: "Mayser P, Nenoff P, Reinel D, et al. S1 guidelines: Tinea capitis. J Dtsch Dermatol Ges. 2020;18(2):161-179.",
        url: "https://pubmed.ncbi.nlm.nih.gov/32073732/"
      },
      {
        id: 13,
        citation: "Vañó-Galván S, Molina-Ruiz AM, Serrano-Falcón C, et al. Frontal fibrosing alopecia: a multicenter review of 355 patients. J Am Acad Dermatol. 2014;70(4):670-678.",
        url: "https://pubmed.ncbi.nlm.nih.gov/24508293/"
      },
      {
        id: 14,
        citation: "Nast A, Altenburg A, Augustin M, et al. German S3-Guideline on the treatment of Psoriasis vulgaris, adapted from EuroGuiDerm — Part 2: Treatment monitoring and specific clinical or comorbid situations. J Dtsch Dermatol Ges. 2021;19(7):1092-1115.",
        url: "https://pubmed.ncbi.nlm.nih.gov/34288424/"
      },
      {
        id: 15,
        citation: "Brunetti T, Misciali C, Rapparini L, et al. Scalp Biopsies for Alopecia. Dermatopathology (Basel). 2026;13(3):44 (PMC13605222).",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
      },
      {
        id: 16,
        citation: "Kołcz K, Krawczyk-Wołoszyn K, Reich A, Żychowska M. Pruritus in Lichen Planopilaris and Frontal Fibrosing Alopecia—Clinical Characteristics and Dermoscopic Correlations. J Clin Med. 2024;13(16):4898 (PMC11355708).",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11355708/"
      },
      {
        id: 17,
        citation: "Addari G, Corbeddu M, Mugheddu C, Chessa M, et al. Tinea Capitis Induced by Barber Shaving: Isolation of Trichophyton tonsurans. J Clin Med. 2025;14(2):622 (PMC11766191).",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11766191/"
      },
      {
        id: 18,
        citation: "Yu Z, Kaizhi S, Jianwen H, et al. A deep learning-based approach toward differentiating scalp psoriasis and seborrheic dermatitis from dermoscopic images. Front Med (Lausanne). 2022;9:965423 (PMC9669613).",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9669613/"
      }
    ],
    labPanel: {
      title: {
        tr: "Laboratuvar İncelemeleri: Ne Zaman İstenir, Ne Zaman Gereksizdir?",
        de: "Labordiagnostik: Wann sinnvoll, wann entbehrlich?",
        en: "Laboratory Workup: When to Order, When Unnecessary"
      },
      intro: {
        tr: "Yaygın (diffüz) veya açıklanamayan saç dökülmesinde hedefe yönelik temel testler seçilir; klinik olarak tipik olgularda geniş tarama panelleri genellikle gereksizdir.",
        de: "Bei diffusem oder unklarem Haarausfall werden gezielte Basistests gewählt; bei klinisch eindeutigen Bildern sind breite Routinepanels meist entbehrlich.",
        en: "In diffuse or unexplained hair loss, targeted baseline tests are helpful; broad untargeted screening panels are generally unnecessary when the clinical diagnosis is clear."
      },
      items: [
        {
          label: {
            tr: "Ferritin ve tam kan sayımı",
            de: "Ferritin & kleines Blutbild",
            en: "Ferritin & complete blood count"
          },
          text: {
            tr: "Diffüz telojen effluvium, kadın tipi dökülme, menstruasyon kaybı, vejetaryen beslenme veya yorgunluk öyküsünde demir depolarını değerlendirmek için temel testtir (inflamasyon varlığında CRP ile birlikte yorumlanır).",
            de: "Basistest bei diffusem Telogeneffluvium, weiblicher Alopezie, starker Menstruation, fleischarmer Ernährung oder Müdigkeit (bei Entzündung zusammen mit CRP bewerten).",
            en: "Core test in diffuse telogen effluvium, female-pattern thinning, heavy menses, restrictive diets, or fatigue (interpret alongside CRP if inflammation is possible)."
          },
          sourceIds: [8]
        },
        {
          label: {
            tr: "TSH (tiroid fonksiyonu)",
            de: "TSH (Schilddrüsenfunktion)",
            en: "TSH (thyroid function)"
          },
          text: {
            tr: "Diffüz kronik dökülme, eşlik eden tiroid belirtileri veya otoimmün yatkınlık (ör. alopecia areata'da klinik kuşku varsa) durumlarında istenir.",
            de: "Indiziert bei chronischem diffusem Effluvium, Schilddrüsensymptomen oder klinischem Verdacht auf Autoimmunerkrankungen (z. B. bei Alopecia areata mit Hinweisen).",
            en: "Ordered for chronic diffuse shedding, thyroid symptoms, or clinical suspicion of autoimmune comorbidity (e.g. symptomatic alopecia areata)."
          },
          sourceIds: [8, 9]
        },
        {
          label: {
            tr: "25-OH D vitamini (ve seçilmiş olgularda çinko/B12)",
            de: "25-OH-Vitamin D (ggf. Zink/Vitamin B12 bei Risiko)",
            en: "25-OH Vitamin D (zinc/B12 only if risk factors)"
          },
          text: {
            tr: "Beslenme kısıtlılığı, malabsorpsiyon, düşük güneş maruziyeti veya kronik diffüz dökülmede destekleyici olarak değerlendirilebilir; tek başına spesifik tanı testi değildir.",
            de: "Ergänzend sinnvoll bei Mangelernährung, Malabsorption, geringer Sonnenexposition oder chronischem diffusem Haarausfall; kein spezifischer Einzeltest.",
            en: "May be considered as an adjunct in restricted diets, malabsorption, low sun exposure, or chronic diffuse shedding; not a standalone diagnostic test."
          },
          sourceIds: [8]
        },
        {
          label: {
            tr: "Hormon paneli (yalnızca seçilmiş olgularda)",
            de: "Hormonstatus (nur bei klinischem Verdacht)",
            en: "Hormone panel (selected cases only)"
          },
          text: {
            tr: "Yalnızca kadınlarda hiperandrojenizm ipuçları varsa (düzensiz adet, hirsutizm, şiddetli/dirençli akne, virilizasyon, infertilite): sabah erken fazda total/serbest testosteron, DHEA-S, prolaktin ve gerekirse 17-OH-progesteron değerlendirilir.",
            de: "Nur bei Frauen mit Hinweisen auf Hyperandrogenämie (Zyklusstörungen, Hirsutismus, schwere Akne, Virilisierung, Kinderwunsch): morgens frühzyklisch Testosteron (gesamt/frei), DHEA-S, Prolaktin, ggf. 17-OH-Progesteron.",
            en: "Only in women with clinical clues of hyperandrogenism (irregular menses, hirsutism, severe/refractory acne, virilisation, infertility): early-morning follicular-phase total/free testosterone, DHEA-S, prolactin, and 17-OH-progesterone as indicated."
          },
          sourceIds: [8]
        },
        {
          label: {
            tr: "Ne zaman gereksizdir?",
            de: "Wann sind Laborwerte entbehrlich?",
            en: "When is lab testing unnecessary?"
          },
          text: {
            tr: "Tipik erkek tipi androgenetik alopesi, ek sistemik bulgusu olmayan sınırlı alopecia areata, net bir akut tetikleyici (doğum, yüksek ateş, cerrahi) sonrası kendiliğinden gerileyen akut telojen effluvium veya belirgin tinea capitis/trikotillomani olgularında rutin geniş kan paneli gerekmez.",
            de: "Bei typischer männlicher androgenetischer Alopezie, begrenzter Alopecia areata ohne Begleitsymptome, selbstlimitierendem akutem Telogeneffluvium nach klarem Auslöser (Geburt, Fieber, OP) oder eindeutiger Tinea capitis/Trichotillomanie sind breite Blutpanels nicht erforderlich.",
            en: "Broad blood panels are unnecessary in classic male-pattern androgenetic alopecia, limited asymptomatic alopecia areata, self-resolving acute telogen effluvium after a clear trigger (postpartum, febrile illness, surgery), or clear tinea capitis/trichotillomania."
          },
          sourceIds: [8, 9, 12]
        }
      ]
    },
    basics: {
      title: {
        tr: "Temel Bilgiler: Anatomi, Saç Siklusu ve Muayene",
        de: "Grundlagen: Anatomie, Haarzyklus & Untersuchung",
        en: "Basics: Anatomy, Hair Cycle & Examination"
      },
      intro: {
        tr: "Saçlı deri değerlendirmesi, folikül yapısını, büyüme döngüsünü ve yatak başı muayene adımlarını birlikte yorumlamayı gerektirir.",
        de: "Die Beurteilung der Kopfhaut verbindet Follikelanatomie, Haarzyklus und strukturierte klinische Untersuchung.",
        en: "Evaluating scalp and hair loss combines follicular anatomy, the hair growth cycle, and structured bedside examination."
      },
      items: [
        {
          id: "follicle-anatomy",
          title: {
            tr: "Saçlı Deri ve Folikül Anatomisi",
            de: "Kopfhaut- & Follikelanatomie",
            en: "Scalp & Follicle Anatomy"
          },
          text: {
            tr: "Her foliküler ünite normalde 1–4 terminal saç içerir. Folikül üstte infundibulum, ortada istmus (kök hücreleri barındıran bulge/çıkıntı bölgesi) ve altta bulbus ile dermal papilladan oluşur. Bulge bölgesinin hasarlanması kalıcı (skatrisyel) alopesiye yol açarken, yalnızca bulbusu etkileyen süreçler genellikle geri dönüşlüdür.",
            de: "Jede follikuläre Einheit enthält normal 1–4 Terminalhaare. Der Follikel gliedert sich in Infundibulum, Isthmus (mit der Stammzell-Bulge-Region) sowie Bulbus und dermale Papille. Eine Schädigung der Bulge-Region führt zu vernarbender Alopezie, während rein bulbäre Prozesse meist reversibel sind.",
            en: "Each follicular unit normally houses 1–4 terminal hairs. The follicle comprises the upper infundibulum, middle isthmus (housing the bulge stem-cell niche), and lower bulb with dermal papilla. Damage to the bulge causes permanent (scarring) alopecia, whereas processes limited to the bulb are usually reversible."
          },
          sourceIds: [4, 10]
        },
        {
          id: "hair-cycle",
          title: {
            tr: "Saç Siklusu (Anajen · Katajen · Telojen)",
            de: "Haarzyklus (Anagen · Katagen · Telogen)",
            en: "Hair Cycle (Anagen · Catagen · Telogen)"
          },
          text: {
            tr: "Saçlı deride foliküllerin yaklaşık %85–90'ı anajen (aktif büyüme, 2–6 yıl), %1–2'si katajen (geçiş/gerileme, 2–3 hafta) ve %10–15'i telojen (dinlenme/dökülme, ~3 ay) fazındadır. Akut sistemik tetikleyicilerden yaklaşık 2–4 ay sonra artmış telojen dökülme ortaya çıkabilir.",
            de: "Auf der Kopfhaut befinden sich rund 85–90 % der Follikel in der Anagenphase (Wachstum, 2–6 Jahre), 1–2 % in der Katagenphase (Übergang, 2–3 Wochen) und 10–15 % in der Telogenphase (Ruhe/Ausfall, ca. 3 Monate). Etwa 2–4 Monate nach akuten Auslösern kann ein vermehrter telogener Haarausfall einsetzen.",
            en: "On the scalp, roughly 85–90% of follicles are in anagen (active growth, 2–6 years), 1–2% in catagen (involution, 2–3 weeks), and 10–15% in telogen (resting/shedding, ~3 months). Increased telogen shedding typically appears 2–4 months after an acute trigger."
          },
          sourceIds: [4, 10]
        },
        {
          id: "bedside-exam",
          title: {
            tr: "Çekme Testi ve Trikoskopi Nasıl Yapılır?",
            de: "Zupftest & Durchführung der Trichoskopie",
            en: "Hair Pull Test & How to Perform Trichoscopy"
          },
          text: {
            tr: "Çekme testi: Yaklaşık 40–60 saç teli kökten uca doğru nazik ve sabit kuvvetle çekilir; %10'dan fazla (genellikle >4–6 tel) gelmesi aktif dökülmeyi düşündürür (son 24 saatte yıkama sonucu etkileyebilir). Trikoskopi: Önce kuru/polarize modda skuam, krut ve damarlar, ardından immersiyon sıvısı ile folikül ağızları ve saç gövdeleri incelenir; etkilenen kenar her zaman etkilenmemiş kontrol alanıyla (ör. frontal vs. oksipital) karşılaştırılır.",
            de: "Zupftest: Etwa 40–60 Haare werden vom Ansatz zu den Spitzen sanft und gleichmäßig gezogen; mehr als 10 % (meist >4–6 Haare) sprechen für aktiven Effluvium-Schub (frisches Waschen beachten). Trichoskopie: Zuerst trocken/polarisiert für Schuppen und Gefäße, dann mit Immersionsflüssigkeit für Ostien und Haarschäfte; der aktive Rand wird stets mit einem unbetroffenen Kontrollareal (z. B. frontal vs. okzipital) verglichen.",
            en: "Pull test: Gently grasp ~40–60 hairs with steady traction from base to tips; >10% (typically >4–6 hairs) suggests active shedding (recent shampooing can reduce yield). Trichoscopy: Inspect dry/polarised first for scales and vessels, then with immersion fluid for follicular openings and hair shafts; always compare the active border against an unaffected control area (e.g. frontal vs occipital)."
          },
          sourceIds: [1, 2, 4]
        }
      ]
    },
    redFlags: {
      title: {
        tr: "Kırmızı Bayraklar: Skatrisyel Alopesi, Enfeksiyon ve Biyopsi Zamanlaması",
        de: "Warnzeichen: Vernarbende Alopezie, Infektion & Biopsie-Indikation",
        en: "Red Flags: Scarring Alopecia, Infection & Biopsy Timing"
      },
      intro: {
        tr: "Aşağıdaki bulgularda kalıcı folikül kaybını veya sistemik/enfeksiyöz tabloları atlamamak için erken değerlendirme ve gerektiğinde saçlı deri biyopsisi planlanır.",
        de: "Bei folgenden Zeichen sollten eine frühzeitige Abklärung und gegebenenfalls eine Kopfhautbiopsie geplant werden, um dauerhaften Follikelverlust oder systemische/infektiöse Ursachen nicht zu übersehen.",
        en: "When any of the following features are present, prompt evaluation and scalp biopsy where indicated help prevent permanent follicular loss or missed systemic/infectious causes."
      },
      biopsyLinkLabel: {
        tr: "Biyopsi ve Eksizyon Rehberini Aç →",
        de: "Leitfaden Biopsie & Exzision öffnen →",
        en: "Open Biopsy & Excision Guide →"
      },
      items: [
        {
          label: {
            tr: "Skatrisyel alopesi işaretleri",
            de: "Zeichen einer vernarbenden Alopezie",
            en: "Signs of scarring (cicatricial) alopecia"
          },
          text: {
            tr: "Folikül ağızlarının kaybı, parlak/atrofik deri, perifoliküler eritem veya yapışık skuam/tübüler kılıflar ve yanma-ağrı varlığında gecikmeden histopatolojik değerlendirme düşünülmelidir.",
            de: "Verlust der Follikelostien, glänzend-atrophe Haut, perifollikuläres Erythem oder haftende Schuppenmanschetten sowie Brennen/Schmerz erfordern eine zeitnahe histopathologische Abklärung.",
            en: "Loss of follicular openings, shiny atrophy, perifollicular erythema or adherent scale/casts, and scalp burning or tenderness warrant prompt histopathological assessment."
          },
          sourceIds: [1, 10]
        },
        {
          label: {
            tr: "Hızlı / yamalı dökülme + sistemik bulgular",
            de: "Rascher / fleckiger Haarausfall + Allgemeinsymptome",
            en: "Rapid or patchy loss + systemic features"
          },
          text: {
            tr: "Ateş, artralji, fotosensitivite, mukozal lezyonlar, yaygın döküntü veya lenfadenopati eşlik ediyorsa sistemik lupus eritematozus, sekonder sifiliz veya sistemik hastalıklar dışlanmalıdır.",
            de: "Begleitsymptome wie Fieber, Arthralgien, Photosensitivität, Schleimhautläsionen, Exanthem oder Lymphadenopathie verlangen den Ausschluss von SLE, sekundärer Syphilis oder Systemerkrankungen.",
            en: "Accompanying fever, arthralgia, photosensitivity, mucosal lesions, rash, or lymphadenopathy require ruling out systemic lupus erythematosus, secondary syphilis, or systemic disease."
          },
          sourceIds: [7, 10]
        },
        {
          label: {
            tr: "Püstül, kerion, kurut ve hassas şişlik",
            de: "Pusteln, Kerion, Krusten & druckdolente Schwellung",
            en: "Pustules, kerion, crusting, or boggy swelling"
          },
          text: {
            tr: "Özellikle çocuklarda servikal/oksipital lenfadenopati ile birlikte püstüler veya yumuşak şiş plak (kerion) varlığında mikolojik inceleme (KOH/kültür/PCR) ve uygun sistemik tedavi açısından erken değerlendirme gerekir.",
            de: "Pustulöse oder weich-entzündliche Plaques (Kerion), besonders mit zervikaler/okzipitaler Lymphadenopathie, erfordern eine rasche mykologische Diagnostik (Nativpräparat/Kultur/PCR) und systemische Therapieprüfung.",
            en: "Pustular or boggy tender plaques (kerion), especially with cervical/occipital lymphadenopathy, require prompt mycological sampling (KOH/culture/PCR) and systemic evaluation."
          },
          sourceIds: [6]
        },
        {
          label: {
            tr: "Ne zaman ve nasıl biyopsi? (4 mm punch)",
            de: "Wann und wie biopsieren? (4-mm-Stanze)",
            en: "When and how to biopsy (4 mm punch)"
          },
          text: {
            tr: "Skatrisyel alopesi kuşkusu veya belirsiz kronik dökülmede, tercihen tam kel merkezden değil aktif inflamatuvar kenardan (saç çıkış açısına paralel) iki adet 4 mm punch biyopsi alınır (subkutan yağ/bulbus dahil; biri vertikal, biri horizontal/transvers kesit için %10 nötral tamponlu formaline konur; DLE kuşkusu varsa ek örnek direkt immünofloresan için ayrı ortamda gönderilir).",
            de: "Bei Verdacht auf vernarbende Alopezie oder unklarer chronischer Alopezie werden bevorzugt am aktiven entzündlichen Rand (parallel zur Haarwuchsrichtung, nicht im vollständig vernarbten Zentrum) zwei 4-mm-Stanzbiopsien inklusive Subkutis/Bulbus entnommen (eine für Vertikal-, eine für Horizontalschnitte in 10 % neutral gepuffertem Formalin; bei V. a. DLE ggf. separate Probe für direkte Immunfluoreszenz).",
            en: "For suspected scarring alopecia or unclear chronic hair loss, take two 4 mm punch biopsies from the active inflammatory border (aligned parallel to hair shaft emergence, not the end-stage bald centre) down to subcutaneous fat/bulbs—one for vertical and one for horizontal sectioning in 10% neutral buffered formalin (add a separate specimen for direct immunofluorescence if DLE is suspected)."
          },
          sourceIds: [10]
        }
      ]
    },
    records: [
      {
        id: "yellow-dots",
        group: "finding",
        title: {
          tr: "Sarı Noktalar",
          de: "Gelbe Punkte (Yellow Dots)",
          en: "Yellow Dots"
        },
        subtitle: {
          tr: "Sebum ve keratin tıkacıyla dolu genişlemiş folikül ağızları",
          de: "Mit Talg und Keratin gefüllte, erweiterte Follikelostien",
          en: "Dilated follicular infundibula filled with sebum and keratotic material"
        },
        whatIsSeen: {
          tr: "Düzenli dağılımlı veya kümelenmiş, yuvarlak-poligonal sarı ila sarı-pembe foliküler noktalar; genellikle boş veya minyatürize saç içeren folikül ağızlarını yansıtır. İmmersiyonlu trikoskopide daha belirgindir.",
          de: "Rundliche bis polygonale gelbe bis gelb-rosa follikuläre Punkte, die mit Talg und Keratin gefüllten, oft leeren oder miniaturisierten Follikelostien entsprechen. Mit Immersionsflüssigkeit meist deutlicher sichtbar.",
          en: "Round to polycyclic yellow or yellow-pink follicular dots representing dilated infundibula plugged with sebum and keratin, often empty or containing a miniaturised hair. Best visualised with immersion fluid."
        },
        suggestsDiagnoses: {
          tr: "Alopecia areata (özellikle kronik veya aktif plaklarda düzenli dağılımlı çok sayıda sarı nokta), ileri evre androgenetik alopesi (daha seyrek ve frontal baskın), diskoid lupus eritematozus (büyük, koyu sarı/kahverengi keratotik tıkaçlar) ve disekan selülit.",
          de: "Alopecia areata (zahlreich und regelmäßig verteilt), fortgeschrittene androgenetische Alopezie (spärlicher, frontal betont), diskoider Lupus erythematodes (größere gelb-braune Keratinpfröpfe) sowie Cellulitis dissecans.",
          en: "Alopecia areata (abundant and regularly distributed), advanced androgenetic alopecia (fewer and frontally predominant), discoid lupus erythematosus (larger yellow-brown keratotic plugs), and dissecting cellulitis."
        },
        differentials: {
          tr: [
            "Alopecia areata (siyah nokta ve ünlem işareti saçlarla birlikte sık)",
            "Androgenetik alopesi (anizotrikozis ve vellus artışı eşlik eder)",
            "Diskoid lupus eritematozus (büyük foliküler tıkaçlar ve folikül kaybı)",
            "Trikotillomani (nadir; kırık saç ve alev saç baskındır)"
          ],
          de: [
            "Alopecia areata (häufig zusammen mit schwarzen Punkten und Ausrufezeichenhaaren)",
            "Androgenetische Alopezie (begleitet von Anisotrichose und Vellushaaren)",
            "Diskoider Lupus erythematodes (große follikuläre Pfröpfe und Ostienverlust)",
            "Trichotillomanie (selten; abgebrochene Haare und Flammenhaare dominieren)"
          ],
          en: [
            "Alopecia areata (often paired with black dots and exclamation mark hairs)",
            "Androgenetic alopecia (accompanied by anisotrichosis and vellus hairs)",
            "Discoid lupus erythematosus (larger keratotic plugs with loss of openings)",
            "Trichotillomania (rare; broken hairs and flame hairs predominate)"
          ]
        },
        patientExplanation: {
          tr: "Dermoskopide görülen bu küçük sarı noktalar, şu an aktif saç üretmeyen ancak hâlâ yerinde duran saç köklerinin ağızlarında biriken doğal yağ ve keratin tıkaçlarıdır; tek başına kalıcı kök kaybı anlamına gelmez.",
          de: "Die kleinen gelben Punkte in der Dermatoskopie sind natürliche Talg- und Keratinpfröpfe in derzeit ruhenden, aber noch erhaltenen Haarfollikeln; sie bedeuten allein noch keinen dauerhaften Follikelverlust.",
          en: "These tiny yellow dots are natural oil and keratin plugs sitting inside hair follicles that are currently resting rather than scarred; on their own they do not mean permanent follicle loss."
        },
        sourceIds: [1, 2, 4, 15],
        image: {
          src: "assets/media/hair/yellow-dots.webp",
          alt: {
            tr: "Alopecia areata kenar trikoskopisinde sarı noktalar ve kısa kırık saçlar",
            de: "Trichoskopie am Rand einer Alopecia areata mit gelben Punkten und kurzen Haaren",
            en: "Trichoscopy at the margin of alopecia areata showing yellow dots and short hairs"
          },
          caption: {
            tr: "Alopecia areata kenarında sarı noktalar ve kısa kırık saçların trikoskopik görünümü (panel b kırpıldı).",
            de: "Gelbe Punkte und kurze Haare in der Trichoskopie bei Alopecia areata (Ausschnitt Panel b).",
            en: "Yellow dots and short hairs on trichoscopy in alopecia areata (cropped from panel b)."
          },
          author: "Brunetti et al. (2026), Dermatopathology, PMC13605222, Fig. 2b (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        }
      },
      {
        id: "black-dots",
        group: "finding",
        title: {
          tr: "Siyah Noktalar (Kadavra Saçları)",
          de: "Schwarze Punkte (Black Dots)",
          en: "Black Dots (Cadaverised Hairs)"
        },
        subtitle: {
          tr: "Saçlı deri yüzeyinden kırılmış pigmentli saç gövdesi artıkları",
          de: "Auf Hautniveau abgebrochene pigmentierte Haarschaftreste",
          en: "Pigmented hair shafts fractured at the level of the scalp surface"
        },
        whatIsSeen: {
          tr: "Folikül ağızları içinde koyu siyah-kahverengi noktasal yapılar; saç gövdesinin deri yüzeyi hizasında kırılması veya dağılması sonucu oluşur. Çok açık renkli veya beyaz saçlı kişilerde görünmeyebilir.",
          de: "Dunkle schwarz-braune Punkte in den Follikelostien durch Bruch oder Zerfall des Haarschafts auf Kopfhautniveau. Bei sehr hellem oder weißem Haar können sie fehlen.",
          en: "Dark black-brown dots within follicular openings caused by hair shafts breaking or disintegrating at the scalp surface. They may be absent in very fair or white-haired individuals."
        },
        suggestsDiagnoses: {
          tr: "Aktif alopecia areata (hastalık aktivitesi göstergesi), tinea capitis (özellikle endotriks tutulum; virgül/tirbuşon saçlarla birlikte), trikotillomani (farklı boylarda kırık saçlarla) ve kemoterapiye bağlı anajen effluvium.",
          de: "Aktive Alopecia areata (Aktivitätsmarker), Tinea capitis (insbesondere Endothrix-Befall mit Komma-/Korkenzieherhaaren), Trichotillomanie (unterschiedlich lang abgebrochene Haare) sowie Anageneffluvium.",
          en: "Active alopecia areata (marker of disease activity), tinea capitis (especially endothrix infection alongside comma/corkscrew hairs), trichotillomania (with variably broken hairs), and anagen effluvium."
        },
        differentials: {
          tr: [
            "Alopecia areata (ünlem işareti saç ve sarı noktalarla birlikte)",
            "Tinea capitis (skuam, virgül veya tirbuşon saçlarla birlikte)",
            "Trikotillomani (alev saç, V işareti ve saç tozu eşlik edebilir)",
            "Disekan selülit (inflamasyon ve sarı noktalarla)"
          ],
          de: [
            "Alopecia areata (mit Ausrufezeichenhaaren und gelben Punkten)",
            "Tinea capitis (mit Schuppung, Komma- oder Korkenzieherhaaren)",
            "Trichotillomanie (mit Flammenhaaren, V-Zeichen und Haarpuder)",
            "Cellulitis dissecans (mit Entzündung und gelben Punkten)"
          ],
          en: [
            "Alopecia areata (with exclamation mark hairs and yellow dots)",
            "Tinea capitis (with scaling, comma, or corkscrew hairs)",
            "Trichotillomania (with flame hairs, V-sign, and hair powder)",
            "Dissecting cellulitis (with inflammation and yellow dots)"
          ]
        },
        patientExplanation: {
          tr: "Siyah noktalar, saç telinin tam deri hizasından kırıldığını gösterir; bu bulgu inflamasyon, mantar enfeksiyonu veya mekanik çekmeye bağlı aktif bir süreç olduğunu düşündürür ve ayırıcı tanı için diğer işaretlerle birlikte değerlendirilir.",
          de: "Schwarze Punkte zeigen Haare, die genau an der Hautoberfläche abgebrochen sind. Sie weisen auf einen aktiven Prozess hin (z. B. Entzündung, Pilzinfektion oder Zug) und werden immer im Gesamtbild bewertet.",
          en: "Black dots show hairs that have broken right at the scalp surface; they point to an active process—such as inflammation, fungal infection, or traction—and are always interpreted alongside companion clues."
        },
        sourceIds: [1, 4, 5, 17],
        image: {
          src: "assets/media/hair/black-dots.webp",
          alt: {
            tr: "Tinea capitis trikoskopisinde folikül ağızlarında siyah noktalar ve kırık saçlar",
            de: "Trichoskopie bei Tinea capitis mit schwarzen Punkten in den Follikelostien",
            en: "Trichoscopy in tinea capitis showing black dots within follicular openings"
          },
          caption: {
            tr: "Tinea capitis olgusunda deri hizasından kırılmış siyah noktalar ve skuam (panel b kırpıldı).",
            de: "Schwarze Punkte und Schuppung in der Trichoskopie bei Tinea capitis (Ausschnitt Panel b).",
            en: "Black dots and scaling on trichoscopy in tinea capitis (cropped from panel b)."
          },
          author: "Addari et al. (2025), J Clin Med, PMC11766191, Fig. 4b (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11766191/"
        }
      },
      {
        id: "exclamation-mark-hairs",
        group: "finding",
        title: {
          tr: "Ünlem İşareti Saçlar",
          de: "Ausrufezeichenhaare",
          en: "Exclamation Mark Hairs"
        },
        subtitle: {
          tr: "Distali kalın ve koyu, proksimali incelmiş kısa kırık saçlar",
          de: "Distal breite, proximal verschmälerte kurze Haare",
          en: "Short hairs that are wider distally and tapered proximally"
        },
        whatIsSeen: {
          tr: "Genellikle 2–5 mm uzunluğunda, ucu daha kalın ve koyu pigmentli, folikül ağzına doğru giderek incelen ve rengi açılan saç gövdeleri. En sık aktif dökülme plaklarının çevresinde görülür.",
          de: "Meist 2–5 mm kurze Haare mit breiterem, dunklerem distalem Ende und schmaler, blasser werdender Basis am Follikelostium; typischerweise am Rand aktiver Herde.",
          en: "Short hairs (typically 2–5 mm) with a broader, darker distal tip that tapers and lightens toward the follicular opening, usually concentrated at the active margin of a patch."
        },
        suggestsDiagnoses: {
          tr: "Alopecia areata için oldukça karakteristik aktif hastalık bulgusudur; nadiren trikotillomani, tinea capitis veya kemoterapiye bağlı akut anajen hasarında benzer incelmiş saçlar (psödo-ünlem saçları) görülebilir.",
          de: "Sehr charakteristischer Aktivitätsmarker der Alopecia areata; selten finden sich ähnliche verschmälerte Haare bei Trichotillomanie, Tinea capitis oder akutem Anageneffluvium.",
          en: "A highly characteristic marker of active alopecia areata; rarely, similar tapered hairs can appear in trichotillomania, tinea capitis, or acute chemotherapy-induced anagen arrest."
        },
        differentials: {
          tr: [
            "Alopecia areata (aktif genişleyen plak kenarı)",
            "Trikotillomani (daha düzensiz kırıklar, alev saç ve V işareti eşlik eder)",
            "Anajen effluvium (yaygın hızlı dökülme öyküsü)",
            "Tinea capitis (skuam ve virgül/tirbuşon saçlar)"
          ],
          de: [
            "Alopecia areata (aktiver Randbereich eines Herdes)",
            "Trichotillomanie (unregelmäßige Brüche, Flammenhaare, V-Zeichen)",
            "Anageneffluvium (Anamnese mit raschem diffusem Verlust)",
            "Tinea capitis (Schuppung sowie Komma-/Korkenzieherhaare)"
          ],
          en: [
            "Alopecia areata (active expanding patch margin)",
            "Trichotillomania (irregular fractures with flame hairs and V-sign)",
            "Anagen effluvium (history of rapid diffuse shedding)",
            "Tinea capitis (scaling plus comma or corkscrew hairs)"
          ]
        },
        patientExplanation: {
          tr: "Bu saçlar büyüme fazında aniden duraklayan saç köklerinden çıkar; kökün geçici olarak etkilendiğini gösterir ancak saç kökü yok olmadığı için uygun izlemle yeniden uzama potansiyeli korunur.",
          de: "Diese Haare entstehen, wenn ein Haarfollikel plötzlich im Wachstum gestoppt wird; sie zeigen akute Aktivität an, bedeuten aber nicht, dass der Follikel zerstört ist.",
          en: "These hairs form when a follicle abruptly pauses during active growth; they signal current activity but do not mean the follicle has been destroyed."
        },
        sourceIds: [1, 2, 9],
        image: {
          src: "assets/media/hair/exclamation-mark-hairs.webp",
          alt: {
            tr: "Trikoskopide proksimali incelmiş kısa ünlem işareti saçlar",
            de: "Trichoskopie mit proximal verschmälerten Ausrufezeichenhaaren",
            en: "Trichoscopy showing short proximally tapered exclamation mark hairs"
          },
          caption: {
            tr: "Alopecia areata'da tipik ünlem işareti saçların trikoskopik görünümü.",
            de: "Typische Ausrufezeichenhaare in der Trichoskopie bei Alopecia areata.",
            en: "Classic exclamation mark hairs on trichoscopy in alopecia areata."
          },
          author: "Wikimedia Commons contributor",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Trichoscopy_AA.png"
        }
      },
      {
        id: "broken-hairs",
        group: "finding",
        title: {
          tr: "Kırık Saçlar",
          de: "Abgebrochene Haare",
          en: "Broken Hairs"
        },
        subtitle: {
          tr: "Farklı veya benzer uzunluklarda kopmuş saç gövdeleri",
          de: "In unterschiedlicher oder ähnlicher Höhe gebrochene Haarschäfte",
          en: "Hair shafts fractured at variable or uniform lengths above the scalp"
        },
        whatIsSeen: {
          tr: "Saçlı deri yüzeyinin hemen üzerinde düzensiz, saçaklanmış veya keskin uçlu kısa saç gövdeleri. Kırık uzunluklarının tek tip mi yoksa çok değişken mi olduğu ayırıcı tanıda yol göstericidir.",
          de: "Kurze Haarschäfte knapp über der Kopfhaut mit glatten oder ausgefransten Bruchenden. Ob die Bruchlängen stark variieren oder gleichmäßig sind, hilft bei der Einordnung.",
          en: "Short hair shafts just above the scalp with blunt or frayed distal ends. Whether break lengths vary widely or appear uniform helps narrow the differential."
        },
        suggestsDiagnoses: {
          tr: "Farklı uzunluklarda çok sayıda kırık saç trikotillomani ve traksiyon alopesisini; tek tip kısa kırıklar ve skuam tinea capitis'i; siyah noktalar ve ünlem saçlarıyla birliktelik aktif alopecia areata'yı düşündürür.",
          de: "Stark variierende Bruchlängen sprechen für Trichotillomanie oder Traktionsalopezie; gleichmäßig kurze Brüche mit Schuppung für Tinea capitis; in Kombination mit schwarzen Punkten und Ausrufezeichenhaaren für Alopecia areata.",
          en: "Widely variable break lengths favour trichotillomania or traction alopecia; short breaks with scaling suggest tinea capitis; pairing with black dots and exclamation mark hairs points toward alopecia areata."
        },
        differentials: {
          tr: [
            "Trikotillomani (çok farklı boylarda kırıklar, saçaklanma, V işareti)",
            "Tinea capitis (virgül/tirbuşon saçlar ve perifoliküler skuam)",
            "Alopecia areata (sarı ve siyah noktalarla birlikte)",
            "Traksiyon alopesisi veya kimyasal/termal saç gövdesi hasarı"
          ],
          de: [
            "Trichotillomanie (unterschiedliche Längen, Aufsplitterung, V-Zeichen)",
            "Tinea capitis (Komma-/Korkenzieherhaare und Schuppung)",
            "Alopecia areata (zusammen mit gelben und schwarzen Punkten)",
            "Traktionsalopezie oder chemische/thermische Haarschaftschädigung"
          ],
          en: [
            "Trichotillomania (variable lengths, frayed tips, V-sign)",
            "Tinea capitis (comma/corkscrew hairs and scaling)",
            "Alopecia areata (alongside yellow and black dots)",
            "Traction alopecia or chemical/thermal shaft weathering"
          ]
        },
        patientExplanation: {
          tr: "Kırık saçlar tek başına kesin tanı koymaz; saçın dış etkenlerle mi, mantar enfeksiyonuyla mı yoksa saç kökündeki inflamasyonla mı zayıfladığını anlamak için diğer trikoskopi ipuçlarıyla birlikte değerlendirilir.",
          de: "Abgebrochene Haare allein stellen noch keine Diagnose; zusammen mit weiteren Trichoskopie-Merkmalen helfen sie zu klären, ob mechanischer Zug, eine Pilzinfektion oder eine Entzündung vorliegt.",
          en: "Broken hairs alone are not diagnostic; interpreted alongside other trichoscopy clues, they help distinguish mechanical pulling, fungal weakening, and follicular inflammation."
        },
        sourceIds: [1, 4, 5],
        image: null
      },
      {
        id: "vellus-anisotrichosis",
        group: "finding",
        title: {
          tr: "Kısa Vellus Saçlar ve Anizotrikozis",
          de: "Kurze Vellushaare & Anisotrichose",
          en: "Short Vellus Hairs & Anisotrichosis"
        },
        subtitle: {
          tr: "Saç gövdesi çapında >%20 farklılık ve incelmiş minyatürize saçlar",
          de: ">20 % Haardurchmesser-Variabilität und miniaturisierte dünne Haare",
          en: ">20% hair shaft diameter diversity and fine miniaturised hairs"
        },
        whatIsSeen: {
          tr: "Aynı alanda kalın terminal saçların yanında çok ince (<0,03 mm), kısa (<10 mm) ve hipopigmente vellus saçların artması (anizotrikozis); tek saçlı foliküler ünitelerin oranı da yükselir. Frontal/verteks alanının oksipital alanla karşılaştırılması tanısal değeri artırır.",
          de: "Nebeneinander dicker Terminalhaare und feiner (<0,03 mm), kurzer (<10 mm), heller Vellushaare (Anisotrichose) sowie Zunahme von Follikeleinheiten mit nur einem Haar. Der Vergleich frontal/Scheitel gegen okzipital erhöht die Aussagekraft.",
          en: "Coexistence of thick terminal hairs with fine (<0.03 mm), short (<10 mm), hypopigmented vellus hairs (anisotrichosis), together with an increased proportion of single-hair follicular units. Comparing frontal/vertex against occipital scalp improves diagnostic accuracy."
        },
        suggestsDiagnoses: {
          tr: "Saç çapı farklılığının %20'yi aşması androgenetik alopesi (erkek ve kadın tipi) için temel trikoskopi ölçütüdür. İyileşen alopecia areata ve kronik telojen effluviumda da kısa yeniden uzayan saçlar (dik ve sivri uçlu) görülebilir; ancak belirgin anizotrikozis AGA lehinedir.",
          de: "Eine Haardurchmesser-Variabilität >20 % ist das zentrale Trichoskopie-Kriterium der androgenetischen Alopezie (männliches und weibliches Muster). Bei abheilender Alopecia areata oder Telogeneffluvium treten ebenfalls kurze nachwachsende Haare auf, meist jedoch ohne ausgeprägte Anisotrichose.",
          en: "Hair shaft diameter diversity exceeding 20% is the hallmark trichoscopic criterion for androgenetic alopecia (male and female pattern). Regrowing alopecia areata and telogen effluvium also show short regrowing hairs, typically without marked regional anisotrichosis."
        },
        differentials: {
          tr: [
            "Androgenetik alopesi (frontal/verteks > oksipital; tek saçlı üniteler artmış)",
            "Telojen effluvium (kısa dik yeniden uzayan saçlar; belirgin çap farklılığı yok)",
            "İyileşen alopecia areata (kümeli ince beyaz/pigmentsiz vellus saçlar)",
            "Frontal fibrozan alopesi (ön saç çizgisinde vellus saçların kaybı tipiktir — ters bulgu)"
          ],
          de: [
            "Androgenetische Alopezie (frontal/Scheitel > okzipital; mehr Einzelhaar-Einheiten)",
            "Telogeneffluvium (kurze aufrechte Nachwuchshaare ohne ausgeprägte Anisotrichose)",
            "Abheilende Alopecia areata (büschelige feine, oft depigmentierte Vellushaare)",
            "Frontal fibrosierende Alopezie (Verlust der Vellushaare am Haaransatz — Gegenbefund)"
          ],
          en: [
            "Androgenetic alopecia (frontal/vertex > occipital; increased single-hair units)",
            "Telogen effluvium (short upright regrowing hairs without marked diameter diversity)",
            "Regrowing alopecia areata (clustered fine hypopigmented vellus hairs)",
            "Frontal fibrosing alopecia (loss of vellus hairs along the hairline — opposite clue)"
          ]
        },
        patientExplanation: {
          tr: "Bazı saç tellerinin zamanla kalınlıktan incelmeye geçmesi (minyatürizasyon) tipik olarak genetik-hormonal seyrelmede görülür; foliküller hâlâ canlı olduğu için erken dönemde izlem ve kanıta dayalı destek planlanabilir.",
          de: "Wenn Haare schrittweise feiner und dünner werden (Miniaturisierung), spricht dies typischerweise für eine genetisch-hormonelle Ausdünnung; da die Follikel noch vorhanden sind, lohnt sich eine frühzeitige Beratung.",
          en: "Gradual thinning of individual hair shafts (miniaturisation) typically reflects pattern hair thinning; because the follicles are still alive, early evaluation helps guide evidence-based options."
        },
        sourceIds: [1, 3, 8, 15],
        image: {
          src: "assets/media/hair/vellus-anisotrichosis.webp",
          alt: {
            tr: "Androgenetik alopesi trikoskopisinde saç çapı farklılığı ve ince vellus saçlar",
            de: "Trichoskopie bei androgenetischer Alopezie mit Anisotrichose und Vellushaaren",
            en: "Trichoscopy in androgenetic alopecia showing hair-shaft diameter diversity and vellus hairs"
          },
          caption: {
            tr: "Androgenetik alopeside >%20 saç çapı farklılığı (anizotrikozis) ve tek saçlı üniteler (panel b kırpıldı).",
            de: "Haardurchmesser-Variabilität >20 % (Anisotrichose) und Einzelhaar-Einheiten (Ausschnitt Panel b).",
            en: "Hair-shaft diameter variability >20% (anisotrichosis) and single-hair units (cropped from panel b)."
          },
          author: "Brunetti et al. (2026), Dermatopathology, PMC13605222, Fig. 1b (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        }
      },
      {
        id: "peripilar-sign",
        group: "finding",
        title: {
          tr: "Peripilar İşaret (Kahverengi Halo)",
          de: "Peripiläres Zeichen (Brauner Halo)",
          en: "Peripilar Sign (Brown Perifollicular Halo)"
        },
        subtitle: {
          tr: "Folikül ağzını çevreleyen ~1 mm'lik kahverengimsi halka",
          de: "Etwa 1 mm breiter bräunlicher Hof um das Follikelostium",
          en: "Subtle ~1 mm brownish halo encircling the follicular opening"
        },
        whatIsSeen: {
          tr: "Saç telinin çıktığı folikül ağzı çevresinde ince, sınırları hafif belirsiz kahverengi bir halka; histopatolojik olarak yüzeyel perifoliküler lenfositik mikroinflamasyonu yansıtır. Açık tenli olgularda daha kolay seçilir.",
          de: "Ein zarter, etwa 1 mm breiter bräunlicher Ring um die Haarfollikelöffnung als Korrelat einer oberflächlichen perifollikulären Mikroentzündung. Bei heller Haut leichter erkennbar.",
          en: "A delicate ~1 mm brown ring around the follicular ostium correlating with superficial perifollicular lymphocytic microinflammation. Easier to appreciate in lighter skin phototypes."
        },
        suggestsDiagnoses: {
          tr: "Özellikle erken ve orta evre androgenetik alopesi (anizotrikozis ve tek saçlı ünitelerle birlikte); telojen effluviumda daha düşük oranda rastlanabilir. Beyaz peripilar halo ise uzun süreli ileri AGA'da perifoliküler fibrozu düşündürebilir.",
          de: "Besonders frühe bis mäßige androgenetische Alopezie (zusammen mit Anisotrichose und Einzelhaar-Einheiten); seltener bei Telogeneffluvium. Ein weißer peripilärer Halo kann bei fortgeschrittener AGA auftreten.",
          en: "Especially early to moderate androgenetic alopecia (paired with anisotrichosis and single-hair units); less common in telogen effluvium. A white peripilar halo may appear in long-standing advanced AGA."
        },
        differentials: {
          tr: [
            "Androgenetik alopesi (en sık; frontal/verteks baskın)",
            "Telojen effluvium (daha seyrek ve yaygın)",
            "Perifoliküler eritem (pembe-kırmızı halka; skatrisyel alopesiyi düşündürür, kahverengi halodan ayrılmalıdır)"
          ],
          de: [
            "Androgenetische Alopezie (am häufigsten; frontal/Scheitel betont)",
            "Telogeneffluvium (seltener und diffus verteilt)",
            "Perifollikuläres Erythem (rötlicher Hof bei vernarbender Alopezie — vom braunen Halo abgrenzen)"
          ],
          en: [
            "Androgenetic alopecia (most common; frontal/vertex predominant)",
            "Telogen effluvium (less frequent and diffuse)",
            "Perifollicular erythema (pink-red halo of scarring alopecia — distinguish from brown halo)"
          ]
        },
        patientExplanation: {
          tr: "Saç kökü çevresindeki bu hafif kahverengi gölge, folikül çevresindeki hafif mikro-inflamasyonu gösterir ve sıklıkla erken dönem genetik-hormonal saç incelmesinde diğer bulgularla birlikte görülür.",
          de: "Dieser feine bräunliche Schatten rund um den Haaransatz spiegelt eine milde Mikroentzündung wider und tritt häufig bei beginnender erblich-hormoneller Haarausdünnung auf.",
          en: "This faint brown ring around the hair exit reflects mild microscopic inflammation around the follicle and is commonly seen alongside other signs of early pattern hair thinning."
        },
        sourceIds: [1, 3, 4],
        image: null
      },
      {
        id: "perifollicular-scale-casts",
        group: "finding",
        title: {
          tr: "Perifoliküler Skuam ve Tübüler Kılıf",
          de: "Perifollikuläre Schuppung & Tubuläre Manschetten",
          en: "Perifollicular Scale & Tubular Hair Casts"
        },
        subtitle: {
          tr: "Saç gövdesini tabanda saran yapışık konsantrik kepek kılıfları",
          de: "Konzentrische, den Haarschaft an der Basis umschließende Schuppenmanschetten",
          en: "Concentric adherent scale collars sheathing the proximal hair shaft"
        },
        whatIsSeen: {
          tr: "Kuru (polarize) trikoskopide folikül ağzı çevresinde yapışık, gümüş-beyaz veya sarımsı konsantrik skuamlar; saç gövdesi boyunca birkaç milimetre yukarı tırmanan tübüler kılıflar (peripilar casts) oluşturabilir.",
          de: "In der trockenen (polarisierten) Trichoskopie fest haftende, weißlich-silbrige oder gelbliche Schuppenkragen um das Follikelostium, teils röhrenförmig mehrere Millimeter am Haarschaft hochziehend.",
          en: "On dry (polarised) trichoscopy, adherent silvery-white or yellowish concentric scale collars around the follicular opening, sometimes extending several millimetres up the shaft as tubular casts."
        },
        suggestsDiagnoses: {
          tr: "Liken planopilaris (LPP) ve frontal fibrozan alopesi (FFA) için çok önemli bir aktif inflamasyon bulgusudur; folikülitis dekalvans, seboreik dermatit/psoriazis (genellikle daha yaygın interfoliküler skuam) ve tinea capitis ayırıcı tanıda yer alır.",
          de: "Wichtiger Aktivitätsbefund bei Lichen planopilaris (LPP) und frontal fibrosierender Alopezie (FFA); abzugrenzen von Folliculitis decalvans, seborrhoischer Dermatitis/Psoriasis (eher interfollikuläre Schuppung) und Tinea capitis.",
          en: "A key marker of active inflammation in lichen planopilaris (LPP) and frontal fibrosing alopecia (FFA); also considered against folliculitis decalvans, seborrheic dermatitis/psoriasis (predominantly interfollicular scale), and tinea capitis."
        },
        differentials: {
          tr: [
            "Liken planopilaris (kalın tübüler perifoliküler kılıf + folikül kaybı)",
            "Frontal fibrozan alopesi (ön saç çizgisinde ince perifoliküler skuam + vellus kaybı)",
            "Folikülitis dekalvans (sarımsı krutlar ve tufted/demet saçlar)",
            "Seboreik dermatit / Psoriazis (interfoliküler skuam baskın, folikül ağızları korunmuş)",
            "Psödonit / saç spreyi artığı (saç gövdesinde kolayca kaydırılabilir)"
          ],
          de: [
            "Lichen planopilaris (dicke tubuläre Manschetten + Ostienverlust)",
            "Frontal fibrosierende Alopezie (feine perifollikuläre Schuppung am Haaransatz + Vellusverlust)",
            "Folliculitis decalvans (gelbliche Krusten und Büschelhaare)",
            "Seborrhoische Dermatitis / Psoriasis (interfollikuläre Schuppung, erhaltene Ostien)",
            "Pseudonissen / Kosmetikreste (leicht am Schaft verschiebbar)"
          ],
          en: [
            "Lichen planopilaris (thick tubular perifollicular casts + loss of openings)",
            "Frontal fibrosing alopecia (subtle perifollicular scale at hairline + vellus loss)",
            "Folliculitis decalvans (yellowish crusts and tufted hairs)",
            "Seborrheic dermatitis / psoriasis (predominantly interfollicular scale, preserved ostia)",
            "Hair casts / styling residue (easily slides along the shaft)"
          ]
        },
        patientExplanation: {
          tr: "Saç dibine sıkıca yapışan bu küçük kepek kılıfları sıradan kepekten farklı olabilir; saç kökü çevresinde aktif inflamasyon şüphesi varsa kalıcı dökülmeyi önlemek için ayrıntılı muayene ve gerekirse biyopsi değerlendirilir.",
          de: "Fest am Haarschaft haftende Schuppenmanschetten unterscheiden sich von normaler Kopfschuppung; bei Verdacht auf eine aktive Follikelentzündung helfen rasche Abklärung und ggf. eine Biopsie.",
          en: "Tightly adherent collars of scale around the hair base differ from ordinary dandruff; if active follicular inflammation is suspected, prompt evaluation and possible biopsy help protect remaining follicles."
        },
        sourceIds: [1, 4, 10, 16],
        image: {
          src: "assets/media/hair/perifollicular-scale-casts.webp",
          alt: {
            tr: "Liken planopilaris trikoskopisinde saç diplerini saran beyaz perifoliküler skuam kılıfları",
            de: "Trichoskopie bei Lichen planopilaris mit weißen perifollikulären Schuppenmanschetten",
            en: "Trichoscopy in lichen planopilaris showing white perifollicular scale casts sheathing hair shafts"
          },
          caption: {
            tr: "Liken planopilariste saç gövdelerini tabanda saran beyaz perifoliküler skuam ve tübüler kılıflar (panel C kırpıldı).",
            de: "Weiße perifollikuläre Schuppenmanschetten um die Haarbasis bei Lichen planopilaris (Ausschnitt Panel C).",
            en: "White perifollicular scale collars and tubular casts in lichen planopilaris (cropped from panel C)."
          },
          author: "Kołcz et al. (2024), J Clin Med, PMC11355708, Fig. 1C (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11355708/"
        }
      },
      {
        id: "loss-follicular-openings",
        group: "finding",
        title: {
          tr: "Folikül Ağzı Kaybı ve Beyaz Alanlar",
          de: "Verlust der Follikelostien & Weiße Areale",
          en: "Loss of Follicular Openings & White Structureless Areas"
        },
        subtitle: {
          tr: "Skatrisyel (nedbeleşen) alopesinin temel trikoskopi işareti",
          de: "Kardinalzeichen der vernarbenden (narbigen) Alopezie",
          en: "Cardinal trichoscopic sign of scarring (cicatricial) alopecia"
        },
        whatIsSeen: {
          tr: "Normalde düzenli aralıklarla görülmesi gereken folikül ağızlarının tamamen silindiği, pürüzsüz, parlak, fildişi-beyaz veya süt beyazı yapısız alanlar (fibrozis). Aktif kenarda perifoliküler eritem ve skuam eşlik edebilir.",
          de: "Glatte, glänzende, elfenbein- bis milchig-weiße strukturlose Areale (Fibrose) mit vollständigem Fehlen der Follikelostien; am aktiven Rand häufig begleitet von perifollikulärem Erythem und Schuppung.",
          en: "Smooth, shiny, ivory- or milky-white structureless patches (fibrosis) completely devoid of follicular openings; the active periphery often shows perifollicular erythema and scale."
        },
        suggestsDiagnoses: {
          tr: "Primer skatrisyel alopesiler (liken planopilaris, frontal fibrozan alopesi, diskoid lupus eritematozus, santral santrifügal skatrisyel alopesi, folikülitis dekalvans, Brocq psödopeladı) veya sekonder skar (yanık, radyoterapi, ağır kerion sonrası).",
          de: "Primäre vernarbende Alopezien (Lichen planopilaris, frontal fibrosierende Alopezie, diskoider Lupus erythematodes, CCCA, Folliculitis decalvans, Pseudopelade Brocq) sowie sekundäre Vernarbung (z. B. nach schwerem Kerion, Trauma, Bestrahlung).",
          en: "Primary scarring alopecias (lichen planopilaris, frontal fibrosing alopecia, discoid lupus erythematosus, CCCA, folliculitis decalvans, pseudopelade of Brocq) or secondary scarring (burns, radiation, severe kerion)."
        },
        differentials: {
          tr: [
            "Liken planopilaris / Frontal fibrozan alopesi (kenarda perifoliküler skuam ve eritem)",
            "Diskoid lupus eritematozus (foliküler tıkaçlar, kalın dallanan damarlar, pigment değişikliği)",
            "Folikülitis dekalvans (demet/tufted saçlar ve püstüller)",
            "Çok uzun süreli alopecia areata (folikül ağızları genellikle korunmuştur; sarı noktalar görülür)"
          ],
          de: [
            "Lichen planopilaris / Frontal fibrosierende Alopezie (perifollikuläre Schuppung/Erythem am Rand)",
            "Diskoider Lupus erythematodes (Keratinpfröpfe, dicke verzweigte Gefäße, Dyspigmentierung)",
            "Folliculitis decalvans (Büschelhaare und Pusteln)",
            "Langjährige Alopecia areata (Ostien meist erhalten, oft gelbe Punkte)"
          ],
          en: [
            "Lichen planopilaris / frontal fibrosing alopecia (perifollicular scale and erythema at border)",
            "Discoid lupus erythematosus (keratotic plugs, thick arborising vessels, dyspigmentation)",
            "Folliculitis decalvans (tufted hairs and pustules)",
            "Long-standing alopecia areata (ostia generally preserved, often with yellow dots)"
          ]
        },
        patientExplanation: {
          tr: "Bu alanlarda saç kökü açıklıklarının silinmiş olması dokunun nedbeleştiğini düşündürür; mevcut saç köklerini korumak ve inflamasyonu durdurmak için aktif kenardan biyopsi ve uzman dermatoloji değerlendirmesi önem taşır.",
          de: "Das Fehlen der Follikelöffnungen spricht für eine Vernarbung in diesem Bereich. Um noch erhaltene Haarfollikel zu schützen, sind eine Abklärung am aktiven Rand und meist eine Biopsie wichtig.",
          en: "Absence of follicular openings indicates scarring in that zone; evaluating the active border—often with a biopsy—is important to identify the cause and protect remaining hair follicles."
        },
        sourceIds: [1, 4, 10, 15],
        image: {
          src: "assets/media/hair/loss-follicular-openings.webp",
          alt: {
            tr: "Skatrisyel alopesi trikoskopisinde folikül ağızlarının kaybolduğu süt beyazı alan",
            de: "Trichoskopie bei vernarbender Alopezie mit Verlust der Follikelostien und weißem Areal",
            en: "Trichoscopy in scarring alopecia showing milky-white structureless area with loss of follicular openings"
          },
          caption: {
            tr: "Liken planopilariste folikül ağızlarının silindiği fildişi-beyaz skar alanı ve kenarda perifoliküler inflamasyon (panel b kırpıldı).",
            de: "Ostienverlust und weißes Narbenareal mit randständiger Entzündung bei LPP (Ausschnitt Panel b).",
            en: "Loss of follicular openings and white fibrotic patch with peripheral inflammation in LPP (cropped from panel b)."
          },
          author: "Brunetti et al. (2026), Dermatopathology, PMC13605222, Fig. 4b (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        }
      },
      {
        id: "perifollicular-erythema",
        group: "finding",
        title: {
          tr: "Perifoliküler Eritem",
          de: "Perifollikuläres Erythem",
          en: "Perifollicular Erythema"
        },
        subtitle: {
          tr: "Folikül ağızlarını çevreleyen aktif pembe-kırmızı inflamasyon halkası",
          de: "Rötlicher Entzündungshof um die Haarfollikelostien",
          en: "Active pink-red inflammatory ring around follicular openings"
        },
        whatIsSeen: {
          tr: "Saç folikülünün çıkış noktasını çevreleyen lokalize pembe-kırmızı eritem (fazla bası uygulamadan incelenmelidir; aşırı basınç damarları soldurabilir). Sıklıkla perifoliküler skuam veya kaşıntı/hassasiyet eşlik eder.",
          de: "Lokalisiertes rosa-rotes Erythem unmittelbar um das Follikelostium (mit minimalem Auflagedruck untersuchen, um Gefäße nicht wegzudrücken); oft begleitet von perifollikulärer Schuppung oder Brennen/Juckreiz.",
          en: "Localised pink-red erythema immediately surrounding the follicular exit (examine with minimal pressure to avoid blanching); frequently paired with perifollicular scale, itching, or tenderness."
        },
        suggestsDiagnoses: {
          tr: "Liken planopilaris ve frontal fibrozan alopeside aktif hastalık göstergesidir; diskoid lupus eritematozus, folikülitis dekalvans, folikülit ve temas/irritan dermatitlerde de görülebilir.",
          de: "Aktivitätszeichen bei Lichen planopilaris und frontal fibrosierender Alopezie; außerdem bei diskoidem Lupus erythematodes, Folliculitis decalvans, Follikulitis oder Kontakt-/Irritationsdermatitis.",
          en: "An activity marker in lichen planopilaris and frontal fibrosing alopecia; also seen in discoid lupus erythematosus, folliculitis decalvans, infectious folliculitis, and contact/irritant dermatitis."
        },
        differentials: {
          tr: [
            "Liken planopilaris / Frontal fibrozan alopesi (tübüler skuam ve folikül kaybıyla)",
            "Diskoid lupus eritematozus (kırmızı noktalar, büyük sarı tıkaçlar, kalın damarlar)",
            "Bakteriyel veya fungal folikülit (püstül/krut eşlik eder)",
            "Seboreik dermatit / Psoriazis (daha yaygın interfoliküler eritem)"
          ],
          de: [
            "Lichen planopilaris / Frontal fibrosierende Alopezie (mit Schuppenmanschetten und Ostienverlust)",
            "Diskoider Lupus erythematodes (rote Punkte, große gelbe Pfröpfe, dicke Gefäße)",
            "Bakterielle oder mykotische Follikulitis (oft mit Pusteln/Krusten)",
            "Seborrhoische Dermatitis / Psoriasis (eher diffuses interfollikuläres Erythem)"
          ],
          en: [
            "Lichen planopilaris / frontal fibrosing alopecia (with tubular scale and ostial loss)",
            "Discoid lupus erythematosus (red dots, large yellow plugs, thick vessels)",
            "Bacterial or fungal folliculitis (often accompanied by pustules or crusts)",
            "Seborrheic dermatitis / psoriasis (more diffuse interfollicular erythema)"
          ]
        },
        patientExplanation: {
          tr: "Saç köklerinin hemen çevresindeki kızarıklık, kök düzeyinde aktif inflamasyon olduğunu gösterir; bu nedenle yalnızca kozmetik bir sorun gibi beklenmeden dermatolojik değerlendirme önerilir.",
          de: "Die Rötung direkt um die Haarfollikel zeigt eine aktive Entzündung auf Follikel-Ebene an und sollte dermatologisch abgeklärt werden.",
          en: "Redness directly encircling the hair exits points to active inflammation at the follicle level and warrants dermatological assessment rather than watchful waiting alone."
        },
        sourceIds: [1, 4, 10],
        image: null
      },
      {
        id: "comma-corkscrew-hairs",
        group: "finding",
        title: {
          tr: "Virgül ve Tirbuşon Saçlar",
          de: "Komma- und Korkenzieherhaare",
          en: "Comma & Corkscrew Hairs"
        },
        subtitle: {
          tr: "Tinea capitis için yüksek özgüllüklü kısa kıvrık saç gövdeleri",
          de: "Hochspezifische kurze gekrümmte Haarschäfte bei Tinea capitis",
          en: "Highly specific short curved or coiled shafts in tinea capitis"
        },
        whatIsSeen: {
          tr: "Virgül saçlar C şeklinde kıvrılmış, hafif kalınlaşmış kısa saç gövdeleridir; tirbuşon saçlar ise birkaç kez spiral biçimde kıvrılmıştır (özellikle koyu cilt ve kıvırcık saç tiplerinde belirgin). Sıklıkla mors kodu saçları, siyah noktalar ve beyazımsı skuam eşlik eder.",
          de: "Kommahaare sind kurze, leicht verdickte, C-förmig gebogene Haare; Korkenzieherhaare zeigen mehrere spiralförmige Windungen (besonders bei dunklerem Hauttyp/lockigem Haar). Häufig begleitet von Morsecode-Haaren, schwarzen Punkten und Schuppung.",
          en: "Comma hairs are short, slightly thickened, C-shaped curved shafts; corkscrew hairs show multiple spiral twists (especially prominent in darker skin/coiled hair types). Often accompanied by Morse-code hairs, black dots, and scaling."
        },
        suggestsDiagnoses: {
          tr: "Tinea capitis (Microsporum ve Trichophyton türlerine bağlı yüzeyel veya inflamatuvar mantar enfeksiyonu) için çok güçlü bir trikoskopi göstergesidir; klinik şüphede mikolojik doğrulama (KOH, kültür veya PCR) ile desteklenir.",
          de: "Sehr starker trichoskopischer Hinweis auf eine Tinea capitis (Microsporum- und Trichophyton-Arten); der Verdacht wird durch mykologische Diagnostik (Nativpräparat, Kultur oder PCR) gesichert.",
          en: "A very strong trichoscopic indicator of tinea capitis (Microsporum and Trichophyton species); suspected cases should be confirmed with mycological testing (KOH, culture, or PCR)."
        },
        differentials: {
          tr: [
            "Tinea capitis (en güçlü ön tanı; çocuklarda özellikle sık)",
            "Alopecia areata (kısa kıvrık yeniden uzayan saçlar — pigtail hairs — daha ince ve düzgündür, skuam yoktur)",
            "Trikotillomani (kırık saçlar ve alev saç baskındır, mantar testi negatiftir)"
          ],
          de: [
            "Tinea capitis (wichtigste Verdachtsdiagnose, besonders bei Kindern)",
            "Alopecia areata (Pigtail-Haare sind feiner, gleichmäßig und ohne Schuppung)",
            "Trichotillomanie (abgebrochene Haare und Flammenhaare, Mykologie negativ)"
          ],
          en: [
            "Tinea capitis (leading consideration, particularly in children)",
            "Alopecia areata (pigtail regrowing hairs are finer, uniform, and lack scaling)",
            "Trichotillomania (broken and flame hairs predominate; mycology negative)"
          ]
        },
        patientExplanation: {
          tr: "Saç telinin mantar elemanlarıyla zayıflayarak virgül veya tirbuşon gibi kıvrılması saçlı deri mantar enfeksiyonunu güçlü biçimde düşündürür; laboratuvar doğrulaması sonrası uygun sistemik antifungal tedavi planlanır.",
          de: "Wenn sich kurze Haare komma- oder korkenzieherartig krümmen, spricht das stark für eine Pilzinfektion der Kopfhaut; nach mykologischer Sicherung wird eine geeignete systemische Therapie geplant.",
          en: "Short hairs curling into comma or corkscrew shapes strongly suggest a fungal infection of the scalp; after lab confirmation, targeted systemic antifungal therapy is planned."
        },
        sourceIds: [1, 4, 6],
        image: null
      },
      {
        id: "flame-hairs-v-sign",
        group: "finding",
        title: {
          tr: "Alev Saç ve V İşareti",
          de: "Flammenhaare & V-Zeichen",
          en: "Flame Hairs & V-Sign"
        },
        subtitle: {
          tr: "Mekanik koparma ve çekme travmasının karakteristik trikoskopi ipuçları",
          de: "Charakteristische Trichoskopie-Zeichen mechanischer Traktion/Manipulation",
          en: "Characteristic trichoscopic clues of mechanical pulling and traction"
        },
        whatIsSeen: {
          tr: "Alev saçlar, şiddetli çekme sonucu proksimalde kalan yarı saydam, dalgalı ve alev benzeri konik saç artıklarıdır. V işareti ise aynı foliküler üniteden çıkan iki saçın deri yüzeyine yakın aynı uzunlukta kopmasıyla oluşan V görünümüdür; saç tozu (hair powder) ve lale saçlar eşlik edebilir.",
          de: "Flammenhaare sind halbtransparente, gewellte, flammenförmige Haarschaftreste nach starkem Zug. Das V-Zeichen entsteht, wenn zwei Haare aus derselben Follikeleinheit auf gleicher Höhe abreißen; häufig ergänzt durch Haarpuder und Tulpenhaare.",
          en: "Flame hairs are semitransparent, wavy, cone-shaped proximal shaft remnants left after forceful pulling. The V-sign occurs when two hairs emerging from one follicular unit fracture at the same length; hair powder and tulip hairs often coexist."
        },
        suggestsDiagnoses: {
          tr: "Trikotillomani için en yüksek tanısal değere sahip trikoskopi bulgularıdır; ayrıca tekrarlayan mekanik travma, traksiyon alopesisi ve nadiren şiddetli alopecia areata veya tinea capitis ayırıcı tanıda göz önünde bulundurulur.",
          de: "Trichoskopische Schlüsselbefunde der Trichotillomanie; differenzialdiagnostisch kommen chronische mechanische Traktion sowie selten eine schwere Alopecia areata oder Tinea capitis infrage.",
          en: "Key trichoscopic clues pointing toward trichotillomania; repetitive mechanical traction and, rarely, severe alopecia areata or tinea capitis are considered in the differential."
        },
        differentials: {
          tr: [
            "Trikotillomani (farklı boylarda kırık saçlar, saç tozu, lale saçlar, siyah noktalar)",
            "Alopecia areata (ünlem işareti saçlar ve sarı noktalar daha belirgindir)",
            "Tinea capitis (virgül/tirbuşon saçlar ve skuam)",
            "Traksiyon alopesisi (saç çizgisi boyunca saç kılıfları ve kırıklar)"
          ],
          de: [
            "Trichotillomanie (unterschiedlich lange Brüche, Haarpuder, Tulpenhaare, schwarze Punkte)",
            "Alopecia areata (Ausrufezeichenhaare und gelbe Punkte dominieren)",
            "Tinea capitis (Komma-/Korkenzieherhaare und Schuppung)",
            "Traktionsalopezie (Haarmanschetten und Brüche entlang des Haaransatzes)"
          ],
          en: [
            "Trichotillomania (variably broken hairs, hair powder, tulip hairs, black dots)",
            "Alopecia areata (exclamation mark hairs and yellow dots predominate)",
            "Tinea capitis (comma/corkscrew hairs and scaling)",
            "Traction alopecia (hair casts and breaks along the tension margin)"
          ]
        },
        patientExplanation: {
          tr: "Bu bulgular saç tellerinin kökten kalıcı hasar görmeden, dışarıdan tekrarlayan çekme veya koparma kuvvetiyle kırıldığını gösterir; yargılayıcı olmayan destekleyici yaklaşım ve gerekirse davranışsal destekle saçlar yeniden uzayabilir.",
          de: "Diese Zeichen weisen darauf hin, dass Haare durch mechanischen Zug abbrechen, während die Follikel meist erhalten bleiben. Mit unterstützender, nicht wertender Begleitung können die Haare wieder nachwachsen.",
          en: "These patterns show hair shafts breaking from external pulling while follicles typically remain intact; with supportive, non-judgmental care and behavioural support when needed, hair can regrow."
        },
        sourceIds: [4, 5],
        image: null
      },
      {
        id: "red-dots-arborizing-loops",
        group: "finding",
        title: {
          tr: "Foliküler Kırmızı Noktalar ve Kıvrık Kırmızı Halkalar",
          de: "Follikuläre Rote Punkte & Gewundene Gefäßschlingen",
          en: "Follicular Red Dots & Twisted Red Loops"
        },
        subtitle: {
          tr: "DLE aktivitesi ve inflamatuvar saçlı deri dermatozlarının vasküler ipuçları",
          de: "Vaskuläre Hinweiszeichen bei DLE sowie entzündlichen Kopfhautdermatosen",
          en: "Vascular clues in active scalp DLE and inflammatory scalp dermatoses"
        },
        whatIsSeen: {
          tr: "Foliküler kırmızı noktalar, genişlemiş folikül ağızlarını çevreleyen düzenli eritematöz noktalardır (erken aktif DLE'de potansiyel geri dönüşlü folikülleri işaret edebilir). Kıvrık kırmızı halkalar (twisted red loops) ve kırmızı noktalar/globüller ise özellikle psoriaziste sık, kalın dallanan (arborizan) damarlar ise DLE ve seboreik dermatitte görülür.",
          de: "Follikuläre rote Punkte sind regelmäßig angeordnete erythematöse Punkte um erweiterte Ostien (bei frühem aktivem DLE Hinweis auf noch erhaltene Follikel). Gewundene rote Gefäßschlingen (twisted red loops) sind typisch für Psoriasis, während dicke verzweigte Gefäße bei DLE und feine verzweigte Gefäße bei seborrhoischer Dermatitis auftreten.",
          en: "Follicular red dots are regular erythematous dots around dilated ostia (in early active DLE they can indicate potentially salvageable follicles). Twisted red loops and red globules are classic in scalp psoriasis, whereas thick arborising vessels favour DLE and thin arborising vessels favour seborrheic dermatitis."
        },
        suggestsDiagnoses: {
          tr: "Foliküler kırmızı noktalar + büyük sarı keratotik tıkaçlar + kalın dallanan damarlar saçlı deri diskoid lupus eritematozusunu (DLE); kıvrık kırmızı halkalar + gümüşi skuam saçlı deri psoriazisini; ince dallanan damarlar + sarımsı yağlı skuam seboreik dermatiti düşündürür.",
          de: "Follikuläre rote Punkte + große gelbe Keratinpfröpfe + dicke verzweigte Gefäße sprechen für einen diskoiden Lupus erythematodes (DLE); gewundene rote Schlingen + silbrige Schuppen für Kopfhautpsoriasis; feine verzweigte Gefäße + gelbliche Schuppen für seborrhoische Dermatitis.",
          en: "Follicular red dots plus large yellow keratotic plugs and thick arborising vessels point to scalp discoid lupus erythematosus (DLE); twisted red loops with silvery scale favour scalp psoriasis; thin arborising vessels with yellowish scale favour seborrheic dermatitis."
        },
        differentials: {
          tr: [
            "Diskoid lupus eritematozus (foliküler kırmızı noktalar, keratotik tıkaçlar, kalın dallanan damarlar)",
            "Saçlı deri psoriazisi (kıvrık kırmızı halkalar, kırmızı noktalar/globüller, beyaz-gümüşi skuam)",
            "Seboreik dermatit (ince dallanan damarlar, sarımsı yağlı skuam)",
            "Kontakt dermatit (yaygın eritem ve değişken damar paterni)"
          ],
          de: [
            "Diskoider Lupus erythematodes (follikuläre rote Punkte, Keratinpfröpfe, dicke verzweigte Gefäße)",
            "Kopfhautpsoriasis (gewundene rote Schlingen, rote Globuli, silbrig-weiße Schuppen)",
            "Seborrhoische Dermatitis (feine verzweigte Gefäße, gelblich-fettige Schuppen)",
            "Kontaktdermatitis (diffuses Erythem und variables Gefäßmuster)"
          ],
          en: [
            "Discoid lupus erythematosus (follicular red dots, keratotic plugs, thick arborising vessels)",
            "Scalp psoriasis (twisted red loops, red dots/globules, silvery-white scale)",
            "Seborrheic dermatitis (thin arborising vessels, yellowish greasy scale)",
            "Contact dermatitis (diffuse erythema with variable vascular pattern)"
          ]
        },
        patientExplanation: {
          tr: "Trikoskopide görülen ince damar desenleri, saçlı derideki kızarıklığın egzama/seboreik dermatit, sedef hastalığı veya lupus gibi bağ dokusu kaynaklı bir inflamasyon olup olmadığını ayırt etmede yol gösterir; kuşkulu durumlarda biyopsi ile netleştirilir.",
          de: "Die feinen Gefäßmuster in der Trichoskopie helfen zu unterscheiden, ob eine Rötung eher zu seborrhoischer Dermatitis, Psoriasis oder einer Bindegewebserkrankung wie Lupus passt; bei Unsicherheit schafft eine Biopsie Klarheit.",
          en: "Microscopic blood-vessel patterns on trichoscopy help distinguish inflammatory conditions such as seborrheic dermatitis, psoriasis, and lupus; when uncertain, a biopsy provides clarity."
        },
        sourceIds: [1, 4, 7, 15],
        image: {
          src: "assets/media/hair/red-dots-arborizing-loops.webp",
          alt: {
            tr: "Saçlı deri DLE trikoskopisinde eritemli zemin, damarsal değişiklikler ve büyük foliküler tıkaçlar",
            de: "Trichoskopie bei Kopfhaut-DLE mit Erythem, Gefäßveränderungen und follikulären Pfröpfen",
            en: "Trichoscopy in scalp DLE showing erythematous background, vascular changes, and follicular plugs"
          },
          caption: {
            tr: "Saçlı deri DLE'de eritemli zemin, foliküler keratotik tıkaçlar ve folikül kaybı (panel b kırpıldı).",
            de: "Erythematöser Hintergrund, follikuläre Keratinpfröpfe und Ostienverlust bei Kopfhaut-DLE (Ausschnitt Panel b).",
            en: "Erythematous background, follicular keratotic plugs, and ostial loss in scalp DLE (cropped from panel b)."
          },
          author: "Brunetti et al. (2026), Dermatopathology, PMC13605222, Fig. 5b (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        }
      },
      {
        id: "androgenetic-alopecia",
        group: "diagnosis",
        title: {
          tr: "Androgenetik Alopesi (Erkek ve Kadın Tipi)",
          de: "Androgenetische Alopezie (Männliches & Weibliches Muster)",
          en: "Androgenetic Alopecia (Male & Female Pattern)"
        },
        subtitle: {
          tr: "Genetik-hormonal duyarlılığa bağlı ilerleyici folikül minyatürizasyonu",
          de: "Genetisch-hormonell bedingte fortschreitende Follikelminiaturisierung",
          en: "Progressive patterned follicular miniaturisation"
        },
        clinicalClues: {
          tr: "Erkeklerde bitemporal gerileme ve verteks seyrelmesi (Hamilton-Norwood paterni); kadınlarda ön saç çizgisi genellikle korunurken santral ayrım çizgisinde genişleme (Ludwig/Sinclair paterni). Genellikle skarsız, yavaş ilerleyici ve semptomsuzdur; çekme testi çoğunlukla negatiftir.",
          de: "Bei Männern bitemporale Geheimratsecken und Tonsur (Hamilton-Norwood); bei Frauen meist erhaltener frontaler Haaransatz mit Verbreiterung des Mittelscheitels (Ludwig/Sinclair). Langsam progredient, nicht vernarbend, meist symptomlos; Zupftest in der Regel negativ.",
          en: "In men, bitemporal recession and vertex thinning (Hamilton-Norwood); in women, widening of the central part with relative preservation of the frontal hairline (Ludwig/Sinclair). Slowly progressive, non-scarring, usually asymptomatic, with a typically negative pull test."
        },
        trichoscopy: {
          tr: "Frontal/verteks alanında >%20 saç çapı farklılığı (anizotrikozis), kısa vellus saçlarda artış, tek saçlı foliküler ünitelerin artması, peripilar kahverengi halo ve ileri evrede dağınık sarı noktalar. Oksipital kontrol alanına göre belirgin fark tanısal değeri artırır.",
          de: "Frontal/Scheitel >20 % Haardurchmesser-Variabilität (Anisotrichose), Zunahme kurzer Vellushaare, mehr Einzelhaar-Einheiten, peripilärer brauner Halo und im fortgeschrittenen Stadium vereinzelte gelbe Punkte; deutlicher Kontrast zum okzipitalen Kontrollareal.",
          en: ">20% hair shaft diameter diversity (anisotrichosis) over frontal/vertex scalp, increased short vellus hairs, more single-hair follicular units, brown peripilar sign, and scattered yellow dots in advanced stages; clear contrast versus occipital control."
        },
        findingIds: ["vellus-anisotrichosis", "peripilar-sign", "yellow-dots"],
        differentials: {
          tr: [
            "Kronik telojen effluvium (yaygın dökülme, belirgin anizotrikozis yok)",
            "Diffüz alopecia areata / incognita (sarı ve siyah noktalar belirgin)",
            "Frontal fibrozan alopesi (ön saç çizgisinde vellus kaybı, kaş seyrelmesi, skatrisyel)",
            "Demir eksikliği veya tiroid disfonksiyonuna bağlı diffüz seyrelme"
          ],
          de: [
            "Chronisches Telogeneffluvium (diffus, ohne ausgeprägte Anisotrichose)",
            "Diffuse Alopecia areata / incognita (gelbe und schwarze Punkte dominant)",
            "Frontal fibrosierende Alopezie (Vellusverlust am Haaransatz, Augenbrauenverlust, vernarbend)",
            "Diffuses Effluvium bei Eisenmangel oder Schilddrüsenstörung"
          ],
          en: [
            "Chronic telogen effluvium (diffuse without marked anisotrichosis)",
            "Diffuse alopecia areata / incognita (prominent yellow and black dots)",
            "Frontal fibrosing alopecia (hairline vellus loss, eyebrow thinning, scarring)",
            "Diffuse thinning secondary to iron deficiency or thyroid dysfunction"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Tipik klinik ve trikoskopi paterninde biyopsi gerekmez. Hızlı ilerleme, kadınlarda hiperandrojenizm belirtileri, perifoliküler eritem/skuam veya skatrisyel alan şüphesi varsa dermatoloji/endokrinoloji değerlendirmesi ve gerekirse 4 mm punch biyopsi düşünülür.",
          de: "Bei typischem klinischem und trichoskopischem Bild keine Biopsie nötig. Bei rascher Progression, Hyperandrogenämie-Zeichen, perifollikulärem Erythem/Schuppung oder Vernarbungsverdacht dermatologische/endokrinologische Abklärung bzw. 4-mm-Stanze.",
          en: "Biopsy is unnecessary in classic presentations. Consider dermatology/endocrine evaluation—or 4 mm punch biopsy—if progression is rapid, hyperandrogenism is suspected in women, or perifollicular inflammation/scarring appears."
        },
        management: {
          tr: "Kanıta dayalı genel çerçeve (etken madde): topikal minoksidil (%2–%5 solüsyon/köpük) erkek ve kadınlarda ilk basamak seçeneklerdendir; erkeklerde oral finasterid (1 mg/gün) veya topikal finasterid; seçilmiş kadın olgularda uygun kontrasepsiyonla antiandrojen seçenekler (ör. spironolakton veya siproteron asetat) ve seçilmiş hastalarda saç nakli. Yanıt değerlendirmesi için en az 6–12 ay düzenli kullanım gerekir.",
          de: "Evidenzbasierter Rahmen (Wirkstoffe): topisches Minoxidil (2–5 % Lösung/Schaum) bei Männern und Frauen als Erstlinienoption; bei Männern orales Finasterid (1 mg/Tag) bzw. topisches Finasterid; bei ausgewählten Frauen unter sicherer Kontrazeption ggf. Antiandrogene (z. B. Spironolacton) sowie Haartransplantation bei geeigneten Patienten. Beurteilung des Ansprechens nach mindestens 6–12 Monaten.",
          en: "Evidence-based framework (INN): topical minoxidil (2–5% solution/foam) is a first-line option in men and women; oral finasteride (1 mg/day) or topical finasteride in men; selected women with reliable contraception may be considered for antiandrogens (e.g. spironolactone); hair transplantation in suitable candidates. Allow at least 6–12 months to judge response."
        },
        patientExplanation: {
          tr: "Bu dökülme türünde saç kökleri kaybolmaz, zamanla küçülerek daha ince teller üretir. Düzenli ve uzun süreli kanıta dayalı yaklaşımlarla sürecin yavaşlatılması ve yoğunluğun korunması hedeflenir; etkiyi görmek genellikle 6 ay ve üzeri sürer.",
          de: "Bei dieser Form gehen die Haarfollikel nicht verloren, sondern bilden schrittweise feinere Haare. Ziel evidenzbasierter Therapien ist es, das Fortschreiten zu bremsen und die Dichte zu stabilisieren; sichtbare Effekte brauchen meist mindestens 6 Monate.",
          en: "In pattern hair thinning, follicles gradually shrink to produce finer hairs rather than disappearing abruptly. Evidence-based treatments aim to slow thinning and preserve density, typically requiring at least 6 months to assess."
        },
        sourceIds: [3, 8],
        image: {
          src: "assets/media/hair/androgenetic-alopecia.webp",
          alt: {
            tr: "Verteks bölgesinde erkek tipi androgenetik alopesi seyrelmesi",
            de: "Ausdünnung im Scheitelbereich bei männlicher androgenetischer Alopezie",
            en: "Vertex hair thinning in male-pattern androgenetic alopecia"
          },
          caption: {
            tr: "Erkek tipi androgenetik alopeside verteks bölgesinde belirgin seyrelme.",
            de: "Deutliche Tonsur-Ausdünnung bei männlicher androgenetischer Alopezie.",
            en: "Characteristic vertex thinning in male-pattern androgenetic alopecia."
          },
          author: "BlaiserPascal",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Male-pattern_hair_loss.jpg"
        }
      },
      {
        id: "alopecia-areata",
        group: "diagnosis",
        title: {
          tr: "Alopecia Areata (Saçkıran)",
          de: "Alopecia areata (Kreisrunder Haarausfall)",
          en: "Alopecia Areata"
        },
        subtitle: {
          tr: "İmmün aracılı, skarsız, keskin sınırlı yamalı veya yaygın saç dökülmesi",
          de: "Immunvermittelter, nicht vernarbender, umschriebener oder ausgedehnter Haarausfall",
          en: "Immune-mediated, non-scarring patchy or extensive hair loss"
        },
        clinicalClues: {
          tr: "Genellikle ani başlangıçlı, keskin sınırlı, pürüzsüz, skuamsız ve skarsız yuvarlak/oval plaklar; sakal, kaş, kirpik veya vücut kılları da tutulabilir. Tırnaklarda ince düzenli pitting (yüksük tırnak) eşlik edebilir. Aktif kenarda çekme testi pozitiftir.",
          de: "Meist plötzlich auftretende, scharf begrenzte, glatte, schuppenfreie, nicht vernarbende Herde; auch Bart, Brauen, Wimpern oder Körperhaar können betroffen sein. Nagelbeteiligung (feine Tüpfel) möglich. Am aktiven Rand positiver Zupftest.",
          en: "Typically sudden, sharply demarcated, smooth, non-scaling, non-scarring round/oval patches; beard, brows, lashes, or body hair may be involved. Fine geometric nail pitting can accompany it. Pull test is positive at the active border."
        },
        trichoscopy: {
          tr: "Sarı noktalar, siyah noktalar, ünlem işareti saçlar (aktif hastalık göstergesi), kırık saçlar ve iyileşme döneminde kısa vellus / domuz kuyruğu (pigtail) yeniden uzayan saçlar; folikül ağızları korunmuştur.",
          de: "Gelbe Punkte, schwarze Punkte, Ausrufezeichenhaare (Aktivitätsmarker), abgebrochene Haare sowie in der Abheilung kurze Vellus- bzw. Pigtail-Haare; Follikelostien bleiben erhalten.",
          en: "Yellow dots, black dots, exclamation mark hairs (activity marker), broken hairs, and short vellus or pigtail regrowing hairs during recovery; follicular openings remain preserved."
        },
        findingIds: ["yellow-dots", "black-dots", "exclamation-mark-hairs", "broken-hairs"],
        differentials: {
          tr: [
            "Tinea capitis (skuam, inflamasyon, virgül/tirbuşon saçlar — özellikle çocuklarda dışlanmalı)",
            "Trikotillomani (düzensiz sınır, farklı boylarda kırıklar, alev saç, V işareti)",
            "Sekonder sifiliz (güve yeniği patern — seroloji düşünülmeli)",
            "Erken skatrisyel alopesi (folikül ağızlarında kayıp ve perifoliküler eritem/skuam)"
          ],
          de: [
            "Tinea capitis (Schuppung, Entzündung, Komma-/Korkenzieherhaare — besonders bei Kindern ausschließen)",
            "Trichotillomanie (unregelmäßiger Rand, variierende Bruchlängen, Flammenhaare, V-Zeichen)",
            "Sekundäre Syphilis (Mottenfraß-Muster — Serologie erwägen)",
            "Frühe vernarbende Alopezie (Ostienverlust und perifollikuläres Erythem/Schuppung)"
          ],
          en: [
            "Tinea capitis (scaling, inflammation, comma/corkscrew hairs — rule out especially in children)",
            "Trichotillomania (irregular border, variable breaks, flame hairs, V-sign)",
            "Secondary syphilis (moth-eaten pattern — consider serology)",
            "Early scarring alopecia (loss of ostia and perifollicular erythema/scale)"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Tipik olgularda biyopsi gerekmez; ancak diffüz (incognita) patern, skatrisyel kuşku veya tedaviye dirençli atipik plaklarda biyopsi düşünülebilir. Yaygın tutulum (SALT >%50), hızlı progresyon, ofiyazis paterni veya belirgin psikososyal etki durumlarında dermatoloji uzmanına sevk edilir.",
          de: "Bei typischem Befund keine Biopsie nötig; bei diffuser Form (incognita), Vernarbungsverdacht oder atypischem Verlauf Biopsie erwägen. Bei ausgedehntem Befall (SALT >50 %), rascher Progression, Ophiasis-Muster oder hoher psychosozialer Belastung fachdermatologische Überweisung.",
          en: "Biopsy is rarely needed in classic patches, though helpful in diffuse (incognita) or atypical/scarring-like cases. Refer to dermatology for extensive involvement (SALT >50%), rapid progression, ophiasis pattern, or significant psychosocial impact."
        },
        management: {
          tr: "Sınırlı plaklarda spontan iyileşme sıktır; topikal yüksek potent kortikosteroidler (ör. klobetazol propionat) veya erişkinlerde intralezyonel triamsinolon asetonid sık tercih edilir. Geniş/kronik olgularda topikal immünoterapi (ör. difenilsiklopropenon) ve ağır erişkin/adolesan olgularda ruhsatlı oral JAK inhibitörleri (barisitinib, ritlecitinib) uzman takibinde değerlendirilir.",
          de: "Bei begrenzten Herden häufig Spontanremission; topische hochpotente Kortikosteroide (z. B. Clobetasolpropionat) oder bei Erwachsenen intraläsionales Triamcinolonacetonid. Bei ausgedehntem/chronischem Verlauf topische Immuntherapie (z. B. Diphenylcyclopropenon) sowie bei schwerer Ausprägung zugelassene orale JAK-Inhibitoren (Baricitinib, Ritlecitinib) unter fachärztlicher Führung.",
          en: "Limited patches frequently regrow spontaneously; potent topical corticosteroids (e.g. clobetasol propionate) or intralesional triamcinolone acetonide (in adults) are common options. Extensive or chronic disease may warrant topical immunotherapy (e.g. diphenylcyclopropenone) or, in severe cases, approved oral JAK inhibitors (baricitinib, ritlecitinib) under specialist care."
        },
        patientExplanation: {
          tr: "Alopecia areata bulaşıcı değildir ve saç kökleri kalıcı olarak yok olmaz; bağışıklık sisteminin saç köklerine geçici olarak yönelmesiyle oluşur. Birçok sınırlı plakta saçlar aylar içinde kendiliğinden veya lokal destekle yeniden çıkabilir.",
          de: "Alopecia areata ist nicht ansteckend und zerstört die Haarfollikel nicht dauerhaft; das Immunsystem hemmt vorübergehend das Wachstum. Bei begrenzten Herden wachsen die Haare oft innerhalb von Monaten wieder nach.",
          en: "Alopecia areata is not contagious and does not permanently destroy hair follicles; the immune system temporarily pauses growth. Many limited patches regrow over months either spontaneously or with targeted therapy."
        },
        sourceIds: [1, 9, 11],
        image: {
          src: "assets/media/hair/alopecia-areata.webp",
          alt: {
            tr: "Oksipital saçlı deride keskin sınırlı pürüzsüz alopecia areata plağı",
            de: "Scharf begrenzter glatter Herd einer Alopecia areata okzipital",
            en: "Sharply demarcated smooth patch of alopecia areata on the occipital scalp"
          },
          caption: {
            tr: "Oksipital saçlı deride keskin sınırlı, skuamsız ve skarsız alopecia areata plağı.",
            de: "Scharf begrenzter, schuppenfreier, nicht vernarbender Herd einer Alopecia areata.",
            en: "Sharply demarcated, non-scaly, non-scarring patch of alopecia areata."
          },
          author: "Kevlaraz",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Alopecia_areata_bald_spot.jpg"
        }
      },
      {
        id: "telogen-effluvium",
        group: "diagnosis",
        title: {
          tr: "Telojen Effluvium",
          de: "Telogeneffluvium",
          en: "Telogen Effluvium"
        },
        subtitle: {
          tr: "Tetikleyici sonrası 2–4 ayda başlayan yaygın, skarsız saç dökülmesi",
          de: "Diffuser, nicht vernarbender Haarausfall 2–4 Monate nach einem Auslöser",
          en: "Diffuse, non-scarring shedding beginning 2–4 months after a trigger"
        },
        clinicalClues: {
          tr: "Yıkama ve tarama sırasında fark edilen yaygın yoğun dökülme; saçlı deride yamalı kellik veya skar yoktur. Öyküde 2–4 ay öncesinde yüksek ateş/enfeksiyon, doğum, cerrahi, hızlı kilo kaybı, yoğun stres veya yeni ilaç değişikliği sorgulanır. Akut fazda çekme testi diffüz olarak pozitiftir (telojen kökler).",
          de: "Deutlich vermehrter diffuser Haarausfall beim Waschen/Kämmen ohne umschriebene kahle Areale oder Vernarbung. Anamnestisch Auslöser 2–4 Monate zuvor (Fieber/Infekt, Geburt, OP, Gewichtsverlust, starker Stress, Medikamentenwechsel). Im akuten Schub diffus positiver Zupftest.",
          en: "Noticeable diffuse shedding during washing or brushing without discrete bald patches or scarring. Ask about triggers 2–4 months earlier (febrile illness, childbirth, surgery, rapid weight loss, major stress, medication changes). Pull test is diffusely positive in the acute phase."
        },
        trichoscopy: {
          tr: "Tanı dışlama ile desteklenir: belirgin anizotrikozis (>%20) yoktur, folikül ağızları tamamen korunmuştur, sarı/siyah nokta veya skatrisyel bulgu yoktur. İyileşme döneminde çok sayıda kısa, dik, sivri uçlu yeniden uzayan saç ve geçici boş foliküller görülebilir.",
          de: "Ausschlussdiagnose in der Trichoskopie: keine ausgeprägte Anisotrichose (>20 %), vollständig erhaltene Ostien, keine gelben/schwarzen Punkte oder Vernarbungszeichen. In der Erholungsphase zahlreiche kurze, aufrechte Nachwuchshaare.",
          en: "Largely a trichoscopic diagnosis of exclusion: no marked anisotrichosis (>20%), fully preserved ostia, and no yellow/black dots or scarring signs. Numerous short, upright, tapered regrowing hairs appear during recovery."
        },
        findingIds: ["vellus-anisotrichosis", "peripilar-sign"],
        differentials: {
          tr: [
            "Kadın tipi androgenetik alopesi (kronik seyir, frontal > oksipital anizotrikozis)",
            "Diffüz alopecia areata / incognita (sarı noktalar ve kısa vellus kümeleri)",
            "Anajen effluvium (tetikleyiciden günler-haftalar sonra çok hızlı dökülme)",
            "Demir eksikliği, hipotiroidi/hipertiroidi veya ilaç ilişkili dökülme"
          ],
          de: [
            "Weibliche androgenetische Alopezie (chronisch, frontal > okzipital Anisotrichose)",
            "Diffuse Alopecia areata / incognita (gelbe Punkte und Vellus-Cluster)",
            "Anageneffluvium (sehr rascher Verlust Tage bis Wochen nach Auslöser)",
            "Eisenmangel, Schilddrüsenfunktionsstörung oder Medikamentennebenwirkung"
          ],
          en: [
            "Female-pattern androgenetic alopecia (chronic, frontal > occipital anisotrichosis)",
            "Diffuse alopecia areata / incognita (yellow dots and vellus clusters)",
            "Anagen effluvium (rapid loss days to weeks after trigger)",
            "Iron deficiency, thyroid dysfunction, or drug-induced shedding"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Biyopsi genellikle gerekmez. Dökülme 6 aydan uzun sürerse (kronik telojen effluvium), belirgin açılma/incelme eşlik ederse veya hedefli laboratuvarda (ferritin, TSH, D vitamini) anormallik saptanırsa ayrıntılı dermatoloji değerlendirmesi planlanır.",
          de: "Biopsie in der Regel nicht erforderlich. Bei Dauer >6 Monate (chronisches Telogeneffluvium), sichtbarer Ausdünnung oder auffälligen Basislaborwerten (Ferritin, TSH, Vitamin D) gezielte fachärztliche Abklärung.",
          en: "Biopsy is usually unnecessary. Refer or reassess if shedding persists beyond 6 months (chronic telogen effluvium), visible thinning progresses, or targeted baseline labs (ferritin, TSH, vitamin D) are abnormal."
        },
        management: {
          tr: "Temel yaklaşım tetikleyicinin belirlenip düzeltilmesi (demir eksikliği, tiroid bozukluğu, beslenme açığı, sorumlu ilaç gözden geçirilmesi) ve hastanın rahatlatılmasıdır. Akut olgular çoğunlukla 3–6 ay içinde kendiliğinden toparlar; kronik veya AGA ile örtüşen olgularda topikal minoksidil değerlendirilebilir.",
          de: "Im Vordergrund stehen Ursachenbehebung (Eisenmangel, Schilddrüse, Nährstoffdefizit, Medikamentencheck) und beruhigende Aufklärung. Akute Verläufe normalisieren sich meist binnen 3–6 Monaten; bei chronischem Verlauf oder begleitender AGA kann topisches Minoxidil erwogen werden.",
          en: "Primary management is identifying and correcting triggers (iron deficiency, thyroid disorder, nutritional gap, medication review) plus reassurance. Acute episodes typically self-resolve over 3–6 months; topical minoxidil may be considered in chronic cases or overlapping AGA."
        },
        patientExplanation: {
          tr: "Vücudunuzun birkaç ay önce yaşadığı bir stres, hastalık veya değişim nedeniyle normalden fazla saç aynı anda dinlenme fazına geçmiştir. Saç kökleri sağlamdır; tetikleyici ortadan kalktığında dökülme genellikle birkaç ay içinde yavaşlar ve yeni saçlar uzar.",
          de: "Durch einen Auslöser vor einigen Monaten sind vorübergehend mehr Haare gleichzeitig in die Ruhephase gewechselt. Die Follikel sind intakt; nach Wegfall der Ursache beruhigt sich der Haarausfall meist innerhalb weniger Monate.",
          en: "A trigger a few months ago shifted more follicles than usual into the resting phase at the same time. Your follicles remain healthy; once the trigger resolves, shedding typically eases over several months as new hairs grow."
        },
        sourceIds: [1, 4, 8, 15],
        image: {
          src: "assets/media/hair/telogen-effluvium.webp",
          alt: {
            tr: "Akut telojen effluvium trikoskopisinde korunmuş saç çapları ve dik yeniden uzayan saçlar",
            de: "Trichoskopie bei akutem Telogeneffluvium mit gleichmäßigem Haardurchmesser und Nachwuchshaaren",
            en: "Trichoscopy in acute telogen effluvium showing preserved hair-shaft diameters and upright regrowing hairs"
          },
          caption: {
            tr: "Akut telojen effluviumda belirgin anizotrikozis olmadan korunmuş folikül ağızları ve yeniden uzayan saçlar (panel b kırpıldı).",
            de: "Erhaltene Ostien ohne ausgeprägte Anisotrichose bei akutem Telogeneffluvium (Ausschnitt Panel b).",
            en: "Preserved follicular openings without significant anisotrichosis in acute telogen effluvium (cropped from panel b)."
          },
          author: "Brunetti et al. (2026), Dermatopathology, PMC13605222, Fig. 3b (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/"
        }
      },
      {
        id: "tinea-capitis",
        group: "diagnosis",
        title: {
          tr: "Tinea Capitis (Saçlı Deri Mantarı)",
          de: "Tinea capitis (Kopfhautmykose)",
          en: "Tinea Capitis"
        },
        subtitle: {
          tr: "Dermatofitlere bağlı skuamlı veya inflamatuvar saçlı deri enfeksiyonu",
          de: "Dermatophyten-Infektion der Kopfhaut (schuppend bis entzündlich)",
          en: "Dermatophyte fungal infection of the scalp and hair shafts"
        },
        clinicalClues: {
          tr: "Özellikle çocuklarda skuamlı, kırık saçlı bir veya birden fazla plak (gri plak veya siyah nokta tipi) ya da püstüler, ağrılı, yumuşak şiş plak (kerion). Sıklıkla oksipital/servikal lenfadenopati eşlik eder; ev içi temaslılar ve evcil hayvan teması sorgulanır.",
          de: "Besonders bei Kindern schuppende Herde mit kurz abgebrochenen Haaren oder stark entzündliche, pustulöse, druckdolente Schwellung (Kerion). Häufig okzipitale/zervikale Lymphadenopathie; Kontaktpersonen und Tierkontakte erfragen.",
          en: "Especially in children, scaly patches with short broken hairs or a boggy, tender, pustular plaque (kerion). Often accompanied by occipital/cervical lymphadenopathy; ask about household contacts and pets."
        },
        trichoscopy: {
          tr: "Virgül saçlar, tirbuşon saçlar, mors kodu (barkod) saçları, zikzak saçlar, siyah noktalar, kırık saçlar ve perifoliküler/yaygın beyazımsı skuam. Trikoskopi hızlı ön değerlendirme sağlar ancak mikolojik örneklemenin yerini almaz.",
          de: "Kommahaare, Korkenzieherhaare, Morsecode-Haare, Zickzackhaare, schwarze Punkte, abgebrochene Haare und weißliche Schuppung. Die Trichoskopie lenkt rasch den Verdacht, ersetzt aber nicht die Mykologie.",
          en: "Comma hairs, corkscrew hairs, Morse-code hairs, zigzag hairs, black dots, broken hairs, and whitish scaling. Trichoscopy provides rapid bedside orientation but does not replace mycological confirmation."
        },
        findingIds: ["comma-corkscrew-hairs", "black-dots", "broken-hairs"],
        differentials: {
          tr: [
            "Alopecia areata (skuamsız, ünlem işareti saçlar)",
            "Seboreik dermatit / Psoriazis (kırık saç ve virgül/tirbuşon saç yok)",
            "Bakteriyel folikülit veya disekan selülit (kerion ile karışabilir; gereksiz cerrahi drenajdan kaçınılmalı)",
            "Trikotillomani (alev saç, V işareti, mikoloji negatif)"
          ],
          de: [
            "Alopecia areata (schuppenfrei, Ausrufezeichenhaare)",
            "Seborrhoische Dermatitis / Psoriasis (keine Komma-/Korkenzieherhaare)",
            "Bakterielle Follikulitis oder Cellulitis dissecans (Kerion nicht unnötig inzidieren)",
            "Trichotillomanie (Flammenhaare, V-Zeichen, Mykologie negativ)"
          ],
          en: [
            "Alopecia areata (non-scaly, exclamation mark hairs)",
            "Seborrheic dermatitis / psoriasis (no comma/corkscrew hairs)",
            "Bacterial folliculitis or dissecting cellulitis (avoid unnecessary incision/drainage of kerion)",
            "Trichotillomania (flame hairs, V-sign, negative mycology)"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Tanı biyopsiden ziyade mikolojik örnekleme (skuam ve koparılan saç kökünden KOH, kültür ve/veya PCR) ile doğrulanır. Kerion varlığında, bebek/küçük çocuklarda, yaygın inflamasyonda veya tedavi yanıtı zayıfsa dermatoloji değerlendirmesi gerekir.",
          de: "Die Sicherung erfolgt mykologisch (Schuppen und epilierte Haarwurzeln für Nativpräparat, Kultur und/oder PCR), nicht primär per Biopsie. Bei Kerion, Kleinkindern, starker Entzündung oder Therapieversagen dermatologische Vorstellung.",
          en: "Confirmation relies on mycological sampling (scales and plucked hair roots for KOH, culture, and/or PCR) rather than biopsy. Refer to dermatology for kerion, infants, severe inflammation, or poor treatment response."
        },
        management: {
          tr: "Tek başına topikal antifungal krem saç folikülü içine yeterince ulaşmaz; etken türe göre sistemik antifungal tedavi gerekir (ör. Trichophyton türlerinde terbinafin, Microsporum türlerinde itrakonazol veya griseofulvin; kilo ve güncel kılavuza göre). Yardımcı olarak ketokonazol veya selenyum sülfid içeren şampuanlar bulaşı azaltır; tarak/havlu hijyeni ve temaslı kontrolü önemlidir.",
          de: "Eine rein topische Therapie dringt nicht ausreichend in den Follikel ein; erforderlich ist eine erregerangepasste systemische Antimykotika-Therapie (z. B. Terbinafin bei Trichophyton, Itraconazol oder Griseofulvin bei Microsporum gemäß Leitlinie/Körpergewicht). Begleitend antimykotische Shampoos (z. B. Ketoconazol oder Selendisulfid) zur Reduktion der Übertragung sowie Umgebungs- und Kontakthygiene.",
          en: "Topical antifungals alone do not penetrate the hair follicle adequately; species-directed systemic antifungal therapy is required (e.g. terbinafine for Trichophyton; itraconazole or griseofulvin for Microsporum per guidelines/weight). Adjunctive ketoconazole or selenium sulfide shampoo helps reduce shedding; check contacts and shared combs/towels."
        },
        patientExplanation: {
          tr: "Saçlı deri mantarı bulaşıcı ancak tedavi edilebilir bir enfeksiyondur; mantar saç kökünün derininde yerleştiği için şampuanlara ek olarak ağızdan mantar ilacı gerekir. Ev içi tarak, şapka ve yastık kılıfı paylaşımından kaçınmak önemlidir.",
          de: "Kopfhautpilz ist ansteckend, aber gut behandelbar. Da der Pilz tief im Haarfollikel sitzt, sind zusätzlich zu medizinischem Shampoo Tabletten oder Saft erforderlich; Kämme, Mützen und Handtücher sollten nicht geteilt werden.",
          en: "Scalp ringworm is contagious but treatable. Because the fungus sits deep inside the hair follicle, oral antifungal medication is needed alongside medicated shampoo; avoid sharing combs, hats, or towels."
        },
        sourceIds: [6, 12],
        image: {
          src: "assets/media/hair/tinea-capitis.webp",
          alt: {
            tr: "Çocuk saçlı derisinde skuamlı ve kırık saçlı tinea capitis plağı",
            de: "Schuppender Herd mit abgebrochenen Haaren bei kindlicher Tinea capitis",
            en: "Scaly patch with short broken hairs in childhood tinea capitis"
          },
          caption: {
            tr: "Çocuk saçlı derisinde ince skuam ve kısa kırık saçlarla seyreden tinea capitis plağı.",
            de: "Tinea capitis bei einem Kind mit feiner Schuppung und kurz abgebrochenen Haaren.",
            en: "Childhood tinea capitis presenting with fine scaling and short broken hairs."
          },
          author: "Gzzz",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Teigne_tondante_enfant.jpg"
        }
      },
      {
        id: "lichen-planopilaris",
        group: "diagnosis",
        title: {
          tr: "Liken Planopilaris (LPP)",
          de: "Lichen planopilaris (LPP)",
          en: "Lichen Planopilaris (LPP)"
        },
        subtitle: {
          tr: "Lenfositik primer skatrisyel alopesi; perifoliküler skuam ve eritemle seyreder",
          de: "Lymphozytäre primär vernarbende Alopezie mit perifollikulärer Schuppung & Erythem",
          en: "Lymphocytic primary scarring alopecia with perifollicular scale and erythema"
        },
        clinicalClues: {
          tr: "Genellikle verteks veya paryetal saçlı deride tek ya da birleşen düzensiz atrofik/skarlı yamalar; aktif kenarda kaşıntı, yanma, hassasiyet, perifoliküler eritem ve ince dikenimsi foliküler hiperkeratoz. Ağız mukozası, deri ve tırnaklarda liken planus bulguları kontrol edilmelidir.",
          de: "Einzelne oder konfluierende, glänzend-atrophe narbige Areale (häufig Scheitel/parietal) mit Juckreiz, Brennen, Druckschmerz sowie perifollikulärem Erythem und follikulärer Hyperkeratose am aktiven Rand. Mundschleimhaut, Haut und Nägel auf Lichen planus mituntersuchen.",
          en: "Single or coalescing irregular smooth scarring patches (often vertex/parietal) accompanied by itching, burning, tenderness, and perifollicular erythema/hyperkeratosis at the active border. Check oral mucosa, skin, and nails for lichen planus."
        },
        trichoscopy: {
          tr: "Merkezde folikül ağızlarının kaybı ve fildişi-beyaz yapısız alanlar; aktif kenarda saç gövdesini saran kalın tübüler perifoliküler skuam/kılıflar, perifoliküler eritem ve yer yer mavi-gri hedefoid pigment noktaları.",
          de: "Zentral Verlust der Follikelostien und elfenbeinweiße fibrotische Areale; am aktiven Rand ausgeprägte tubuläre perifollikuläre Schuppenmanschetten, perifollikuläres Erythem und teils blau-graue Pigmentpunkte.",
          en: "Central loss of follicular openings with ivory-white fibrotic patches; at the active margin, thick tubular perifollicular scale casts, perifollicular erythema, and occasionally blue-grey targetoid dots."
        },
        findingIds: ["loss-follicular-openings", "perifollicular-scale-casts", "perifollicular-erythema"],
        differentials: {
          tr: [
            "Frontal fibrozan alopesi (LPP varyantı; ön-temporal saç çizgisi ve kaş tutulumu)",
            "Saçlı deri DLE (foliküler kırmızı noktalar, büyük sarı tıkaçlar, kalın dallanan damarlar)",
            "Folikülitis dekalvans (püstüller, sarı krutlar, demet/tufted saçlar)",
            "Santral santrifügal skatrisyel alopesi (CCCA)"
          ],
          de: [
            "Frontal fibrosierende Alopezie (LPP-Variante am frontotemporalen Haaransatz und Brauen)",
            "Diskoider Lupus erythematodes (follikuläre rote Punkte, große Keratinpfröpfe, dicke Gefäße)",
            "Folliculitis decalvans (Pusteln, gelbe Krusten, Büschelhaare)",
            "Zentrale zentrifugale vernarbende Alopezie (CCCA)"
          ],
          en: [
            "Frontal fibrosing alopecia (LPP variant along frontotemporal hairline and brows)",
            "Scalp DLE (follicular red dots, large keratotic plugs, thick arborising vessels)",
            "Folliculitis decalvans (pustules, yellow crusts, tufted hairs)",
            "Central centrifugal cicatricial alopecia (CCCA)"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Skatrisyel alopesi ön tanısında doğrulama için aktif inflamatuvar kenardan (perifoliküler skuam/eritem bulunan, saçlı bölgeden) 4 mm punch biyopsi ve dermatoloji uzman takibi önerilir.",
          de: "Bei Verdacht auf vernarbende Alopezie sind eine 4-mm-Stanzbiopsie aus dem aktiven, noch behaarten Entzündungsrand (mit Schuppenmanschetten/Erythem) und fachdermatologische Betreuung indiziert.",
          en: "Suspected scarring alopecia warrants a 4 mm punch biopsy from the active hair-bearing inflammatory edge (showing scale casts/erythema) and specialist dermatology follow-up."
        },
        management: {
          tr: "Tedavi hedefi kaybolan folikülleri geri getirmekten çok aktif inflamasyonu durdurup kalan saçları korumaktır: yüksek potent topikal kortikosteroidler (ör. klobetazol propionat), intralezyonel triamsinolon asetonid, topikal kalsinörin inhibitörleri (takrolimus) ve ilerleyici/yaygın olgularda uzman kontrolünde sistemik seçenekler (ör. hidroksiklorokin, doksisiklin, metotreksat veya mikofenolat mofetil).",
          de: "Therapieziel ist das Stoppen der Entzündung und der Erhalt verbliebener Follikel: hochpotente topische Kortikosteroide (z. B. Clobetasolpropionat), intraläsionales Triamcinolonacetonid, topisches Tacrolimus sowie bei progredientem Verlauf fachärztlich geführte Systemtherapien (z. B. Hydroxychloroquin, Doxycyclin, Methotrexat).",
          en: "Management focuses on halting inflammation and preserving remaining follicles: potent topical corticosteroids (e.g. clobetasol propionate), intralesional triamcinolone acetonide, topical tacrolimus, and in progressive disease specialist-guided systemic options (e.g. hydroxychloroquine, doxycycline, methotrexate, or mycophenolate mofetil)."
        },
        patientExplanation: {
          tr: "Liken planopilaris, saç köklerini çevreleyen kronik ve nedbeleşebilen bir inflamasyondur. Tedavide temel amaç, inflamasyonu erken kontrol altına alarak mevcut saç köklerinizi korumak ve dökülmenin ilerlemesini durdurmaktır.",
          de: "Lichen planopilaris ist eine chronische, potenziell vernarbende Entzündung rund um die Haarfollikel. Das wichtigste Behandlungsziel ist es, die Entzündung früh zu bremsen und die verbliebenen Haare zu schützen.",
          en: "Lichen planopilaris is a chronic inflammatory condition that can scar hair follicles. The main goal of early treatment is to calm the inflammation and protect your remaining hair."
        },
        sourceIds: [1, 4, 10, 16],
        image: {
          src: "assets/media/hair/lichen-planopilaris.webp",
          alt: {
            tr: "Verteks saçlı deride liken planopilarise bağlı düzensiz skatrisyel alopesi plağı",
            de: "Klinisches Bild eines vernarbenden Alopezieherdes am Scheitel bei Lichen planopilaris",
            en: "Clinical vertex view of patchy scarring alopecia in lichen planopilaris"
          },
          caption: {
            tr: "Verteks bölgesinde liken planopilaris klinik görünümü (panel A kırpıldı).",
            de: "Klinische Präsentation eines Lichen planopilaris am Scheitel (Ausschnitt Panel A).",
            en: "Clinical presentation of vertex lichen planopilaris (cropped from panel A)."
          },
          author: "Kołcz et al. (2024), J Clin Med, PMC11355708, Fig. 1A (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11355708/"
        }
      },
      {
        id: "frontal-fibrosing-alopecia",
        group: "diagnosis",
        title: {
          tr: "Frontal Fibrozan Alopesi (FFA)",
          de: "Frontal fibrosierende Alopezie (FFA)",
          en: "Frontal Fibrosing Alopecia (FFA)"
        },
        subtitle: {
          tr: "Ön-temporal saç çizgisinde bant şeklinde gerileme ve kaş kaybı",
          de: "Bandförmiger Rückgang des frontotemporalen Haaransatzes & Augenbrauenverlust",
          en: "Band-like frontotemporal hairline recession with frequent eyebrow loss"
        },
        clinicalClues: {
          tr: "En sık postmenopozal kadınlarda (daha seyrek premenopozal kadınlarda ve erkeklerde) alın ve şakak saç çizgisinde simetrik, soluk, parlak bant şeklinde gerileme; izole kalmış tek tük uzun saçlar (yalnız saç işareti), erken kaş seyrelmesi/kaybı ve yüz derisinde küçük deri rengi papüller görülebilir.",
          de: "Vorwiegend bei postmenopausalen Frauen (seltener prämenopausal oder bei Männern): symmetrischer, blasser, glänzender bandförmiger Rückgang des frontotemporalen Haaransatzes, vereinzelte stehengebliebene Haare (Lonely-Hair-Sign), häufiger Augenbrauenverlust und teils feine Gesichtspapeln.",
          en: "Most common in postmenopausal women (less often premenopausal women or men): symmetric, pale, shiny band-like recession of the frontotemporal hairline, isolated spared hairs (lonely hair sign), frequent eyebrow loss, and occasional subtle facial papules."
        },
        trichoscopy: {
          tr: "Ön saç çizgisinde vellus saçların tamamen kaybolması (erken ipucu), folikül ağızlarının silinmesi, aktif kenarda kalan terminal saçların tabanında ince perifoliküler skuam ve hafif perifoliküler eritem.",
          de: "Vollständiges Fehlen von Vellushaaren am frontalen Haaransatz (Frühzeichen), Verlust der Follikelostien sowie feine perifollikuläre Schuppung und diskretes perifollikuläres Erythem um die verbleibenden Terminalhaare am Rand.",
          en: "Complete absence of vellus hairs along the frontal hairline (key early clue), loss of follicular openings, and subtle perifollicular scale and erythema around remaining terminal hairs along the border."
        },
        findingIds: ["loss-follicular-openings", "perifollicular-scale-casts", "perifollicular-erythema"],
        differentials: {
          tr: [
            "Traksiyon alopesisi (sıkı toplama öyküsü; saç çizgisinde kısa kırık saçlar ve saç kılıfları, kaş kaybı yok)",
            "Androgenetik alopesi (vellus saçlar ve anizotrikozis korunmuştur, skar yoktur)",
            "Ofiyazis paterninde alopecia areata (sarı/siyah noktalar, folikül ağızları korunmuş)",
            "Klasik liken planopilaris"
          ],
          de: [
            "Traktionsalopezie (Zug-Anamnese; Haarbruch und Manschetten, kein Augenbrauenverlust)",
            "Androgenetische Alopezie (Vellushaare und Anisotrichose erhalten, keine Vernarbung)",
            "Alopecia areata vom Ophiasis-Typ (gelbe/schwarze Punkte, Ostien erhalten)",
            "Klassischer Lichen planopilaris"
          ],
          en: [
            "Traction alopecia (tight hairstyling history; broken hairs and casts, brows spared)",
            "Androgenetic alopecia (vellus hairs and anisotrichosis preserved, no scarring)",
            "Ophiasis alopecia areata (yellow/black dots, preserved follicular openings)",
            "Classic lichen planopilaris"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Klinik ve trikoskopi çok tipikse tanı güçlüdür; ancak erken veya belirsiz olgularda aktif kenardan 4 mm punch biyopsi ile doğrulama ve ilerlemeyi ölçmek (alın çizgisi fotoğrafı/ölçümü) için dermatoloji takibi önerilir.",
          de: "Bei sehr typischem Befund oft klinisch-trichoskopisch eindeutig; in frühen oder unklaren Fällen 4-mm-Stanzbiopsie am aktiven Rand sowie fachdermatologische Verlaufskontrolle mit Fotodokumentation/Vermessung.",
          en: "Often recognisable clinically and trichoscopically, though a 4 mm punch biopsy from the active border clarifies early or uncertain cases; dermatology follow-up with serial hairline measurements tracks progression."
        },
        management: {
          tr: "Amaç saç çizgisindeki gerilemeyi durdurmak veya yavaşlatmaktır: topikal yüksek potent kortikosteroidler, topikal takrolimus, aktif sınırda intralezyonel triamsinolon asetonid; uzman kontrolünde 5-alfa-redüktaz inhibitörleri (finasterid veya dutasterid — gebelik potansiyeli varsa kontrendike), hidroksiklorokin veya doksisiklin gibi sistemik seçenekler değerlendirilir.",
          de: "Ziel ist die Stabilisierung des Haaransatzes: topische hochpotente Kortikosteroide, topisches Tacrolimus, intraläsionales Triamcinolonacetonid am aktiven Rand; unter fachärztlicher Führung ggf. 5-Alpha-Reduktase-Hemmer (Finasterid/Dutasterid — bei Gebärfähigkeit kontraindiziert), Hydroxychloroquin oder Doxycyclin.",
          en: "Treatment aims to stabilise the hairline: potent topical corticosteroids, topical tacrolimus, and intralesional triamcinolone acetonide at the active border; specialist-guided systemic options include 5-alpha-reductase inhibitors (finasteride or dutasteride—contraindicated in pregnancy potential), hydroxychloroquine, or doxycycline."
        },
        patientExplanation: {
          tr: "Frontal fibrozan alopesi ön saç çizgisinde yavaş ilerleyen nedbeleşen bir dökülme türüdür ve kaşları da etkileyebilir. Erken dönemde başlanan düzenli dermatolojik takip ve inflamasyon kontrolü, çizginin daha fazla gerilemesini önlemeye yardımcı olur.",
          de: "Die frontal fibrosierende Alopezie führt zu einem langsam fortschreitenden Rückgang des vorderen Haaransatzes, oft begleitet von dünner werdenden Augenbrauen. Frühzeitige dermatologische Begleitung zielt darauf ab, den Verlauf zu stabilisieren.",
          en: "Frontal fibrosing alopecia causes gradual scarring recession of the front hairline and often affects the eyebrows. Early dermatological follow-up focuses on calming inflammation to stabilise the hairline."
        },
        sourceIds: [4, 10, 13],
        image: {
          src: "assets/media/hair/frontal-fibrosing-alopecia.webp",
          alt: {
            tr: "Frontal fibrozan alopeside ön-temporal saç çizgisi gerilemesi ve kaş kaybı",
            de: "Frontotemporaler Haaransatzrückgang und Augenbrauenverlust bei FFA",
            en: "Frontotemporal hairline recession and eyebrow loss in frontal fibrosing alopecia"
          },
          caption: {
            tr: "Frontal fibrozan alopeside bant şeklinde ön-temporal saç çizgisi gerilemesi, kaş kaybı ve perifoliküler lenfositik infiltrasyon (histopatoloji).",
            de: "Bandförmiger frontotemporaler Haaransatzrückgang, Augenbrauenverlust und perifollikuläre Entzündung bei FFA.",
            en: "Band-like frontotemporal hairline recession, eyebrow loss, and perifollicular inflammation in frontal fibrosing alopecia."
          },
          author: "Tziotzios, C., Petridis, C., Dand, N. et al.",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Frontal_fibrosing_alopecia.webp"
        }
      },
      {
        id: "scalp-dle",
        group: "diagnosis",
        title: {
          tr: "Saçlı Deri Diskoid Lupus Eritematozus (DLE)",
          de: "Diskoider Lupus erythematodes (DLE) der Kopfhaut",
          en: "Scalp Discoid Lupus Erythematosus (DLE)"
        },
        subtitle: {
          tr: "Eritematöz, keratotik tıkaçlı, atrofik ve pigment değişiklikli skatrisyel plaklar",
          de: "Erythematöse, keratotische, atrophe Plaques mit Dyspigmentierung",
          en: "Erythematous, keratotic-plugged, atrophic scarring plaques with dyspigmentation"
        },
        clinicalClues: {
          tr: "Keskin sınırlı, eritematöz, yapışık skuamlı ve foliküler tıkaçlı plaklar; zamanla merkezde atrofi, hipopigmentasyon, telenjiektazi ve çevrede hiperpigmentasyon gelişir. Kulak konkasında (Shuster işareti) veya yüzde benzer lezyonlar ve fotosensitivite eşlik edebilir.",
          de: "Scharf begrenzte, erythematöse Plaques mit fest haftender Schuppung und follikulären Keratinpfröpfen; im Verlauf zentrale Atrophie, Hypopigmentierung, Teleangiektasien und randbetonte Hyperpigmentierung. Häufig weitere Herde (Ohrmuschel/Gesicht) und Photosensitivität.",
          en: "Well-demarcated erythematous plaques with adherent scale and follicular plugging, evolving into central atrophy, hypopigmentation, telangiectasia, and peripheral hyperpigmentation. Check conchal bowls, face, and photosensitivity history."
        },
        trichoscopy: {
          tr: "Büyük sarı-kahverengi foliküler keratotik tıkaçlar, erken aktif lezyonlarda foliküler kırmızı noktalar, kalın dallanan (arborizan) damarlar, folikül ağızlarının kaybı, beyaz skar alanları ve benekli kahverengi pigmentasyon.",
          de: "Große gelb-braune follikuläre Keratinpfröpfe, im frühen aktiven Stadium follikuläre rote Punkte, dicke verzweigte Gefäße, Ostienverlust, weiße Narbenareale und fleckige bräunliche Pigmentierung.",
          en: "Large yellow-brown follicular keratotic plugs, follicular red dots in early active plaques, thick arborising vessels, loss of follicular openings, white scarred areas, and speckled brown dyspigmentation."
        },
        findingIds: ["red-dots-arborizing-loops", "loss-follicular-openings", "yellow-dots", "perifollicular-erythema"],
        differentials: {
          tr: [
            "Liken planopilaris (tübüler perifoliküler kılıf baskın, büyük sarı tıkaç ve kalın dallanan damar daha az)",
            "Saçlı deri psoriazisi (kıvrık kırmızı halkalar, skarsız)",
            "Tinea capitis (özellikle inflamatuvar plaklarda mikoloji ile dışlanmalı)",
            "Skuamöz hücreli karsinom (uzun süreli kronik DLE skarı üzerinde gelişen ülsere/büyüyen nodülde mutlaka dışlanmalı)"
          ],
          de: [
            "Lichen planopilaris (tubuläre Schuppenmanschetten dominant, weniger große Pfröpfe/dicke Gefäße)",
            "Kopfhautpsoriasis (gewundene Gefäßschlingen, nicht vernarbend)",
            "Tinea capitis (bei entzündlichen Plaques mykologisch ausschließen)",
            "Plattenepithelkarzinom (bei Knoten/Ulzeration in langjähriger DLE-Narbe zwingend ausschließen)"
          ],
          en: [
            "Lichen planopilaris (tubular scale casts predominate; fewer large plugs or thick arborising vessels)",
            "Scalp psoriasis (twisted red loops, non-scarring)",
            "Tinea capitis (exclude mycologically in inflammatory plaques)",
            "Cutaneous squamous cell carcinoma (must be excluded if a nodule or ulcer develops in a chronic DLE scar)"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Tanı doğrulaması için aktif eritematöz kenardan 4 mm punch biyopsi (histopatoloji + gerekirse direkt immünofloresan) ve sistemik lupus eritematozus (SLE) belirtilerinin taranması (gerekirse ANA, tam kan sayımı, idrar/böbrek değerlendirmesi) için dermatoloji sevki gerekir.",
          de: "Zur Diagnosesicherung 4-mm-Stanzbiopsie am aktiven erythematösen Rand (Histologie + ggf. direkte Immunfluoreszenz) sowie fachdermatologische Abklärung einschließlich Screening auf systemischen Lupus erythematodes (z. B. ANA, Blutbild, Urinstatus).",
          en: "Confirm with a 4 mm punch biopsy from the active erythematous border (histopathology plus direct immunofluorescence when indicated) and refer to dermatology for systemic lupus erythematosus screening (e.g. ANA, CBC, urinalysis as appropriate)."
        },
        management: {
          tr: "Sıkı UV korunması (şapka, geniş spektrumlu güneş koruyucu) ve sigaradan kaçınma temeldir. Lokal olarak yüksek potent topikal kortikosteroidler, intralezyonel triamsinolon asetonid veya topikal kalsinörin inhibitörleri (takrolimus); yaygın veya hızla skarlaşan olgularda uzman kontrolünde antimalaryaller (hidroksiklorokin — oftalmolojik izlemle) ve gerektiğinde immünsüpresif seçenekler değerlendirilir.",
          de: "Konsequenter UV-Schutz (Kopfbedeckung, Breitband-Sonnenschutz) und Rauchverzicht sind zentral. Lokal hochpotente Kortikosteroide, intraläsionales Triamcinolonacetonid oder topisches Tacrolimus; bei ausgedehntem oder rasch vernarbendem Verlauf fachärztlich geführte Systemtherapie (z. B. Hydroxychloroquin mit augenärztlicher Kontrolle).",
          en: "Strict UV protection (hat, broad-spectrum sunscreen) and smoking cessation are foundational. Local options include potent topical corticosteroids, intralesional triamcinolone acetonide, or topical tacrolimus; widespread or rapidly scarring disease warrants specialist-managed systemic therapy (e.g. hydroxychloroquine with eye monitoring)."
        },
        patientExplanation: {
          tr: "Diskoid lupus, bağışıklık sisteminin deride ve saç köklerinde güneş ışığıyla da tetiklenebilen kronik inflamasyon oluşturmasıdır. Erken tanı, güneşten korunma ve uzman takibiyle yeni nedbe alanlarının oluşması önemli ölçüde önlenebilir.",
          de: "Beim diskoiden Lupus verursacht das Immunsystem eine chronische, oft lichtempfindliche Entzündung der Kopfhaut. Durch frühe Diagnose, konsequenten Sonnenschutz und fachärztliche Therapie lassen sich weitere Narben häufig verhindern.",
          en: "Discoid lupus is a chronic, often sun-sensitive immune inflammation of the scalp. Early diagnosis, consistent sun protection, and specialist treatment help prevent new scarring."
        },
        sourceIds: [1, 7, 10],
        image: null
      },
      {
        id: "scalp-seborrheic-dermatitis",
        group: "diagnosis",
        title: {
          tr: "Saçlı Deri Seboreik Dermatiti",
          de: "Seborrhoische Dermatitis der Kopfhaut",
          en: "Scalp Seborrheic Dermatitis"
        },
        subtitle: {
          tr: "Sarımsı yağlı skuam ve kaşıntıyla seyreden yaygın, skarsız inflamasyon",
          de: "Häufige, nicht vernarbende Entzündung mit gelblich-fettiger Schuppung",
          en: "Common non-scarring scalp inflammation with yellowish greasy scale"
        },
        clinicalClues: {
          tr: "Sınırları belirsiz eritem üzerinde sarımsı, yağlı, kolay ayrılan skuamlar ve kaşıntı; genellikle kaşlar, glabella, nazolabial oluklar ve kulak arkası da etkilenir. Kalıcı saç kaybı yapmaz; şiddetli alevlenmelerde geçici telojen dökülme eşlik edebilir.",
          de: "Unscharf begrenzte Rötung mit gelblichen, fettigen, leicht löslichen Schuppen und Juckreiz; häufig Mitbeteiligung von Augenbrauen, Glabella, Nasolabialfalten und Retroaurikulärregion. Nicht vernarbend.",
          en: "Ill-defined erythema with yellowish, greasy, loosely adherent scales and itch, often involving eyebrows, glabella, nasolabial folds, and retroauricular skin. Non-scarring, though flares may cause mild temporary shedding."
        },
        trichoscopy: {
          tr: "İnce dallanan (arborizan) damarlar, atipik kırmızı damarlar, interfoliküler sarımsı yağlı skuamlar ve sarı noktalar; kıvrık kırmızı halkalar tipik değildir ve folikül ağızları tamamen korunmuştur.",
          de: "Feine verzweigte (arborisierende) Gefäße, gelbliche fettige interfollikuläre Schuppen und vereinzelt gelbe Punkte; keine typischen gewundenen Gefäßschlingen, Follikelostien vollständig erhalten.",
          en: "Thin arborising vessels, yellowish greasy interfollicular scale, and scattered yellow dots; lacks the classic twisted red loops of psoriasis, and follicular openings remain fully preserved."
        },
        findingIds: ["red-dots-arborizing-loops", "perifollicular-scale-casts"],
        differentials: {
          tr: [
            "Saçlı deri psoriazisi (keskin sınırlı gümüşi plak, kıvrık kırmızı halkalar)",
            "Tinea capitis (kırık saçlar, virgül/tirbuşon saçlar — özellikle çocuklarda dışlanmalı)",
            "Alerjik kontakt dermatit (saç boyası/şampuan teması öyküsü)",
            "Erken liken planopilaris (folikül kaybı ve tübüler kılıflar)"
          ],
          de: [
            "Kopfhautpsoriasis (scharf begrenzte silbrige Plaques, gewundene rote Schlingen)",
            "Tinea capitis (abgebrochene Haare, Komma-/Korkenzieherhaare — bei Kindern ausschließen)",
            "Allergische Kontaktdermatitis (Anamnese mit Haarfärbemitteln/Kosmetika)",
            "Früher Lichen planopilaris (Ostienverlust und tubuläre Manschetten)"
          ],
          en: [
            "Scalp psoriasis (sharply demarcated silvery plaques, twisted red loops)",
            "Tinea capitis (broken hairs, comma/corkscrew hairs — rule out in children)",
            "Allergic contact dermatitis (history of hair dye or topical product exposure)",
            "Early lichen planopilaris (ostial loss and tubular casts)"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Tipik seboreik dermatitte biyopsi gerekmez. Tedaviye dirençli, keskin plaklı, kalın kabuklu veya saç kaybı/skatrisyel bulgu eşlik eden olgularda psoriazis, tinea capitis veya skatrisyel alopesiyi dışlamak için dermatoloji değerlendirmesi önerilir.",
          de: "Bei typischem Bild keine Biopsie nötig. Bei Therapieresistenz, scharf begrenzten Plaques, dicken Krusten oder Haarausfall/Vernarbungszeichen dermatologische Abklärung zum Ausschluss von Psoriasis, Tinea capitis oder vernarbender Alopezie.",
          en: "Biopsy is unnecessary in classic cases. Refer to dermatology if refractory, sharply plaque-forming, heavily crusted, or accompanied by hair loss/scarring signs to exclude psoriasis, tinea capitis, or scarring alopecia."
        },
        management: {
          tr: "Antifungal içerikli şampuanlar (ketokonazol %2, siklopiroks olamin, selenyum sülfid veya pirokton olamin — haftada 2–3 kez, birkaç dakika bekleterek) temel tedavidir. Alevlenmelerde kısa süreli düşük-orta potent topikal kortikosteroid solüsyon/köpük veya salisilik asitli keratolitik destek eklenebilir; kronik yineleyici doğası nedeniyle idame şampuan aralığı planlanır.",
          de: "Basistherapie sind antimykotische Shampoos (z. B. Ketoconazol 2 %, Ciclopiroxolamin, Selendisulfid oder Pirocton-Olamin 2–3×/Woche mit kurzer Einwirkzeit). Bei Schüben kurzzeitig topische Kortikosteroid-Lösung/-Schaum oder keratolytische Unterstützung; anschließend Erhaltungstherapie wegen des chronisch-rezidivierenden Verlaufs.",
          en: "Antifungal shampoos (e.g. ketoconazole 2%, ciclopirox olamine, selenium sulfide, or piroctone olamine 2–3×/week with short contact time) form the mainstay. Short courses of topical corticosteroid solution/foam or keratolytics help during flares, followed by maintenance washes for its chronic-relapsing course."
        },
        patientExplanation: {
          tr: "Seboreik dermatit bulaşıcı değildir ve kalıcı kellik yapmaz; deride doğal bulunan mayalara karşı artmış hassasiyetle dönem dönem alevlenebilir. Düzenli medikal şampuan kullanımıyla kaşıntı ve kepeklenme etkili biçimde kontrol altında tutulabilir.",
          de: "Die seborrhoische Dermatitis ist nicht ansteckend und verursacht keinen dauerhaften Haarausfall; sie verläuft schubweise. Mit regelmäßigen medizinischen Shampoos lassen sich Schuppung und Juckreiz meist gut kontrollieren.",
          en: "Seborrheic dermatitis is not contagious and does not cause permanent balding; it tends to flare intermittently. Regular medicated shampoos keep flaking and itching well controlled."
        },
        sourceIds: [1, 4],
        image: {
          src: "assets/media/hair/scalp-seborrheic-dermatitis.webp",
          alt: {
            tr: "Saçlı deride sarımsı yağlı seboreik dermatit skuamları",
            de: "Gelblich-fettige Schuppung der Kopfhaut bei seborrhoischer Dermatitis",
            en: "Yellowish greasy scalp scales in seborrheic dermatitis"
          },
          caption: {
            tr: "Saçlı deride sarımsı yağlı skuamlanma ile seyreden seboreik dermatit (infantil form).",
            de: "Seborrhoische Dermatitis der Kopfhaut mit gelblich-fettiger Schuppung (Säuglingsform).",
            en: "Scalp seborrheic dermatitis showing characteristic yellowish greasy scale (infantile form)."
          },
          author: "Mohammad2018",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Cradle_cap_new_photo_help_in_diagnosis.jpg"
        }
      },
      {
        id: "scalp-psoriasis",
        group: "diagnosis",
        title: {
          tr: "Saçlı Deri Psoriazisi",
          de: "Kopfhautpsoriasis (Psoriasis capitis)",
          en: "Scalp Psoriasis"
        },
        subtitle: {
          tr: "Keskin sınırlı eritematöz, kalın gümüşi-beyaz skuamlı plaklar",
          de: "Scharf begrenzte erythematöse Plaques mit dicker silbrig-weißer Schuppung",
          en: "Sharply demarcated erythematous plaques with thick silvery-white scale"
        },
        clinicalClues: {
          tr: "Saç çizgisini 1–2 cm aşabilen (corona psoriatica), keskin sınırlı, kalın gümüşi-beyaz skuamlı plaklar; genellikle ense, retroauriküler alan ve alın sınırında belirgindir. Dirsek, diz, sakrum ve tırnak (pitting, yağ damlası, onikoliz) muayenesi tanıyı destekler.",
          de: "Scharf begrenzte Plaques mit dicker silbrig-weißer Schuppung, oft 1–2 cm über den Haaransatz hinausreichend (Corona psoriatica), bevorzugt Nacken, retroaurikulär und Stirnrand. Ellenbogen, Knie, Rima ani und Nägel (Tüpfel, Ölfleck, Onycholyse) mitbeurteilen.",
          en: "Well-demarcated plaques with thick silvery-white scale often extending 1–2 cm beyond the hairline (corona psoriatica), favouring the nape, retroauricular area, and frontal border. Examine elbows, knees, gluteal cleft, and nails (pitting, oil-drop, onycholysis)."
        },
        trichoscopy: {
          tr: "Düzenli dağılımlı kırmızı noktalar/globüller ve yüksek büyütmede karakteristik kıvrık kırmızı halkalar (twisted red loops), beyaz-gümüşi yaygın skuam. Folikül ağızları korunmuştur (nadiren çok kronik ağır plaklarda geçici seyrelme olabilir).",
          de: "Regelmäßig verteilte rote Punkte/Globuli und bei höherer Vergrößerung charakteristische gewundene rote Gefäßschlingen (twisted red loops) sowie silbrig-weiße Schuppen. Follikelostien erhalten.",
          en: "Uniformly distributed red dots/globules and, at higher magnification, characteristic twisted red loops accompanied by silvery-white scale. Follicular openings remain preserved."
        },
        findingIds: ["red-dots-arborizing-loops", "perifollicular-scale-casts"],
        differentials: {
          tr: [
            "Seboreik dermatit (ince dallanan damarlar, sarımsı yağlı skuam, sınır belirsiz)",
            "Tinea capitis / Pityriasis amiantacea (mikolojik dışlama gerekebilir)",
            "Saçlı deri DLE (folikül kaybı, skar ve kalın dallanan damarlar)",
            "Kontakt dermatit veya liken simpleks kronikus"
          ],
          de: [
            "Seborrhoische Dermatitis (feine verzweigte Gefäße, gelblich-fettige Schuppen, unscharf begrenzt)",
            "Tinea capitis / Pityriasis amiantacea (ggf. mykologischer Ausschluss)",
            "Diskoider Lupus erythematodes (Ostienverlust, Narbe, dicke verzweigte Gefäße)",
            "Kontaktdermatitis oder Lichen simplex chronicus"
          ],
          en: [
            "Seborrheic dermatitis (thin arborising vessels, yellowish greasy scale, ill-defined)",
            "Tinea capitis / pityriasis amiantacea (mycological exclusion when uncertain)",
            "Scalp DLE (ostial loss, scarring, thick arborising vessels)",
            "Contact dermatitis or lichen simplex chronicus"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Tipik klinik ve trikoskopide biyopsi nadiren gerekir. Yaygın/şiddetli tutulum, topikal tedaviye direnç, tırnak/eklem tutulumu (psoriatik artrit bulguları) veya skatrisyel alopesi şüphesinde dermatoloji uzmanına sevk edilir.",
          de: "Biopsie nur bei diagnostischer Unsicherheit. Bei ausgedehntem/schwerem Befall, Therapieresistenz, Nagel-/Gelenkbeteiligung (Psoriasis-Arthritis) oder Vernarbungsverdacht fachdermatologische Überweisung.",
          en: "Biopsy is rarely needed when presentation is classic. Refer to dermatology for severe/extensive disease, refractory plaques, nail or joint symptoms (psoriatic arthritis), or suspected scarring."
        },
        management: {
          tr: "Kalın skuam varsa önce nazik keratolitik yumuşatma (ör. salisilik asit veya üre içeren yağ/losyon; kazımadan — Köbner fenomeninden kaçınmak için), ardından topikal kortikosteroid (solüsyon, köpük, şampuan) ve/veya D vitamini analoğu (kalsipotriol + betametazon kombinasyonu). Orta-ağır veya sistemik tutulumlu olgularda uzman kontrolünde sistemik/biyolojik seçenekler değerlendirilir.",
          de: "Bei dicker Schuppung zunächst schonende Keratolyse (z. B. Salicylsäure- oder Harnstoff-Präparate, nicht abkratzen wegen Köbner-Phänomen), gefolgt von topischen Kortikosteroiden (Lösung, Schaum, Shampoo) und/oder Vitamin-D-Analoga (Calcipotriol + Betamethason). Bei mittelschwerer bis schwerer Psoriasis fachärztliche Systemtherapie prüfen.",
          en: "For thick scale, start with gentle keratolytics (e.g. salicylic acid or urea oil/lotion—avoid picking to prevent Koebnerisation), followed by topical corticosteroids (solution, foam, shampoo) and/or vitamin D analogues (calcipotriol + betamethasone). Moderate-to-severe or systemic disease warrants specialist-guided systemic options."
        },
        patientExplanation: {
          tr: "Saçlı deri sedefi bulaşıcı değildir ve genellikle saç köklerine kalıcı zarar vermez. Kabukları tırnakla kazımak alevlenmeyi artırabileceği için yumuşatıcı ve reçeteli lokal uygulamalarla düzenli kontrol önerilir.",
          de: "Kopfhautpsoriasis ist nicht ansteckend und schädigt die Haarfollikel meist nicht dauerhaft. Da Abkratzen der Schuppen neue Herde auslösen kann, helfen schonendes Ablösen und gezielte äußerliche Präparate.",
          en: "Scalp psoriasis is not contagious and usually does not permanently damage hair follicles. Because picking scales can trigger flares, gentle scale softening and targeted topical treatments are preferred."
        },
        sourceIds: [1, 4, 14, 18],
        image: {
          src: "assets/media/hair/scalp-psoriasis.webp",
          alt: {
            tr: "Saçlı deri psoriazisi dermoskopisinde beyaz-gümüşi skuamlar ve kırmızı noktasal/halkalı damarlar",
            de: "Dermatoskopie der Kopfhautpsoriasis mit silbrig-weißen Schuppen und roten Gefäßschlingen",
            en: "Dermoscopy of scalp psoriasis showing silvery-white scales and red dotted/looped vessels"
          },
          caption: {
            tr: "Saçlı deri psoriazisinde gümüşi skuam ve kırmızı noktasal/halkalı damarların dermoskopik görünümleri (paneller A–D kırpıldı).",
            de: "Dermatoskopische Beispiele der Kopfhautpsoriasis mit silbrigen Schuppen und Gefäßschlingen (Ausschnitt A–D).",
            en: "Dermoscopic views of scalp psoriasis with silvery scale and red looped vessels (cropped from panels A–D)."
          },
          author: "Yu et al. (2022), Front Med, PMC9669613, Fig. 1A–D (cropped)",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9669613/"
        }
      },
      {
        id: "trichotillomania",
        group: "diagnosis",
        title: {
          tr: "Trikotillomani",
          de: "Trichotillomanie",
          en: "Trichotillomania"
        },
        subtitle: {
          tr: "Tekrarlayan saç koparmaya bağlı düzensiz sınırlı, farklı boylarda kırık saçlı yamalar",
          de: "Unregelmäßig begrenzte Areale mit unterschiedlich lang abgebrochenen Haaren durch Ziehen",
          en: "Irregularly bordered patches with variably broken hairs from repetitive pulling"
        },
        clinicalClues: {
          tr: "Sıklıkla baskın elin kolay ulaştığı frontal-paryetal veya temporal alanda tuhaf/geometrik ya da düzensiz sınırlı, tam kel olmayan (farklı uzunlukta kısa saçlar içeren) plaklar; kaş ve kirpikler de etkilenebilir. Deri genellikle skarsız ve skuamsızdır; çekme testi tipik olarak negatiftir.",
          de: "Meist im gut erreichbaren frontoparietalen oder temporalen Bereich bizarre/unregelmäßig begrenzte, nicht vollständig kahle Areale mit unterschiedlich langen kurzen Haaren; auch Brauen/Wimpern möglich. Haut meist glatt und nicht vernarbend; Zupftest typischerweise negativ.",
          en: "Often over the easily reached frontoparietal or temporal scalp, bizarre or irregularly bordered, incompletely bald patches containing hairs of varying lengths; brows or lashes may be affected. Scalp skin is usually non-scarring and non-scaly; pull test is typically negative."
        },
        trichoscopy: {
          tr: "Çok farklı uzunluklarda kırık saçlar, alev saçlar, V işareti, lale saçlar, saç tozu (hair powder), siyah noktalar, kıvrılmış saçlar (coiled/hook hairs); sarı noktalar nadirdir ve folikül ağızları korunmuştur.",
          de: "Stark variierende Bruchlängen, Flammenhaare, V-Zeichen, Tulpenhaare, Haarpuder, schwarze Punkte und eingerollte/hakenförmige Haare; gelbe Punkte selten, Follikelostien erhalten.",
          en: "Broken hairs of widely varying lengths, flame hairs, V-sign, tulip hairs, hair powder, black dots, and coiled/hook hairs; yellow dots are uncommon and follicular openings remain preserved."
        },
        findingIds: ["flame-hairs-v-sign", "broken-hairs", "black-dots"],
        differentials: {
          tr: [
            "Alopecia areata (ünlem işareti saçlar ve düzenli sarı noktalar; iki tablo nadiren birlikte de bulunabilir)",
            "Tinea capitis (virgül/tirbuşon saçlar ve skuam — çocuklarda mutlaka dışlanmalı)",
            "Traksiyon alopesisi (saç çizgisi boyunca simetrik seyrelme)",
            "Saç gövdesi anomalileri veya mekanik/termal kırılma"
          ],
          de: [
            "Alopecia areata (Ausrufezeichenhaare und gelbe Punkte; selten Koexistenz möglich)",
            "Tinea capitis (Komma-/Korkenzieherhaare und Schuppung — bei Kindern ausschließen)",
            "Traktionsalopezie (entlang des Haaransatzes bei straffen Frisuren)",
            "Haarschaftanomalien oder mechanisch-thermische Schädigung"
          ],
          en: [
            "Alopecia areata (exclamation mark hairs and yellow dots; rarely both coexist)",
            "Tinea capitis (comma/corkscrew hairs and scaling — always rule out in children)",
            "Traction alopecia (symmetric thinning along tension margins)",
            "Hair shaft disorders or mechanical/thermal breakage"
          ]
        },
        whenToBiopsyOrRefer: {
          tr: "Trikoskopi çoğu olguda biyopsi ihtiyacını ortadan kaldırır; ancak tanı belirsizse veya hasta/aileyle uzlaşma güçse biyopsi (pigment kümeleri, trichomalacia, inflamasyonsuz katagen artışı) yardımcı olabilir. Empatik yaklaşımla psikodermatoloji / psikiyatri veya bilişsel-davranışçı terapi yönlendirmesi planlanır.",
          de: "Die Trichoskopie erspart meist eine Biopsie; bei Unklarheit kann eine Biopsie (Trichomalazie, Pigmentklumpen, vermehrte Katagenhaare ohne Entzündung) helfen. Wertfreie Überweisung an Psychodermatologie, Psychotherapie (Verhaltenstherapie) oder Kinder-/Jugendpsychiatrie.",
          en: "Trichoscopy avoids biopsy in most cases; when uncertain, biopsy (trichomalacia, pigment casts, increased catagen hairs without inflammation) can clarify. Offer non-judgmental referral to psychodermatology, cognitive-behavioural therapy, or psychiatry."
        },
        management: {
          tr: "Yargılayıcı olmayan, destekleyici iletişim esastır. İlk basamak kanıta dayalı yaklaşım alışkanlık tersine çevirme (habit reversal) temelli bilişsel-davranışçı terapidir; erişkinlerde seçilmiş olgularda uzman kontrolünde N-asetilsistein gibi destekleyici farmakolojik seçenekler literatürde tartışılmaktadır. Çocuklarda küçük yaş gruplarında kendiliğinden düzelme sıktır.",
          de: "Entscheidend ist eine wertfreie, unterstützende Kommunikation. Evidenzbasierte Erstlinie ist Verhaltenstherapie (insbesondere Habit-Reversal-Training); bei Erwachsenen werden in ausgewählten Fällen fachärztlich begleitete medikamentöse Optionen (z. B. N-Acetylcystein) diskutiert. Im Kleinkindalter oft selbstlimitierend.",
          en: "Supportive, non-judgmental communication is essential. Evidence-based first-line management is cognitive-behavioural therapy with habit-reversal training; in selected adults, specialist-guided pharmacologic adjuncts (such as N-acetylcysteine) are discussed in the literature. Very young children often outgrow the habit."
        },
        patientExplanation: {
          tr: "Saç çekme davranışı stres, gerginlik veya alışkanlık döngüsüyle ilişkili olabilir ve utanılacak bir durum değildir. Saç kökleri çoğu zaman sağlam kaldığı için doğru davranışsal destekle saçlar yeniden uzayabilir.",
          de: "Wiederholtes Haareziehen hängt oft mit Anspannung oder Gewohnheitsmustern zusammen und ist kein Grund für Scham. Da die Follikel meist unbeschädigt bleiben, können die Haare mit passender Unterstützung wieder nachwachsen.",
          en: "Repetitive hair pulling often links to stress, tension, or habit loops and is nothing to be ashamed of. Because the follicles usually remain intact, hair can regrow with supportive behavioural care."
        },
        sourceIds: [4, 5],
        image: null
      }
    ]
  };
})();
