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
      }
    ],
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
        sourceIds: [1, 2, 4],
        image: null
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
        sourceIds: [1, 4, 5],
        image: null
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
        image: null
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
        sourceIds: [1, 3, 8],
        image: null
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
        sourceIds: [1, 4, 10],
        image: null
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
        sourceIds: [1, 4, 10],
        image: null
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
        sourceIds: [1, 4, 7],
        image: null
      }
    ]
  };
})();
