/* Praxis treatment blocks (Batch 3 of 4): chapters 2.1–2.20.
   Loaded lazily after praxis-treatments-b2.js and merged into window.DOCUTIS_PRAXIS_TREATMENTS.
   Every dose, frequency, duration, age limit, and contraindication is taken from the cited source.
   Educational draft, clinician review pending. Languages: Turkish (tr), German (de), English (en). */
(function () {
  "use strict";

  const S = {
    fastjekt: ["Fachinformation · Fastjekt 300 ug (Epinephrin)", "https://info-patient.de/fastjekt-177402/zusammenfassende-informationen"],
    cetirizin: ["Fachinformation · Cetirizin AbZ 10 mg", "https://info-patient.de/cetirizin-abz-10-mg-filmtabletten-173147/zusammenfassende-informationen"],
    eaaci_anaph: ["EAACI Anaphylaxis Guideline (PubMed 34343358)", "https://pubmed.ncbi.nlm.nih.gov/34343358/"],
    sjs_ten_gl: ["SJS / TEN Management Guideline (PubMed 39314017)", "https://pubmed.ncbi.nlm.nih.gov/39314017/"],
    aldara: ["Fachinformation · Aldara 5 % (Imiquimod)", "https://info-patient.de/aldara-101964/zusammenfassende-informationen"],
    bcc_gl: ["European Basal Cell Carcinoma Guideline (PubMed 37604067)", "https://pubmed.ncbi.nlm.nih.gov/37604067/"],
    dermoxin: ["Fachinformation · Dermoxin 0,5 mg/g (Clobetasolpropionat)", "https://info-patient.de/dermoxin-creme-174943/zusammenfassende-informationen"],
    bp_gl: ["Bullous Pemphigoid Guideline (PubMed 42482572)", "https://pubmed.ncbi.nlm.nih.gov/42482572/"],
    dapson: ["Fachinformation · Dapson 100 mg", "https://info-patient.de/dapson-zentiva-100-mg-tabletten-200741/zusammenfassende-informationen"],
    dh_gl: ["Dermatitis Herpetiformis Guideline (PubMed 41678328)", "https://pubmed.ncbi.nlm.nih.gov/41678328/"],
    dm_rev: ["Cutaneous Dermatomyositis Treatment Review (PubMed 40770118)", "https://pubmed.ncbi.nlm.nih.gov/40770118/"],
    valaciclovir: ["Fachinformation · Valaciclovir HEXAL 500/1000 mg", "https://info-patient.de/valaciclovir-hexal-500-mg-filmtabletten-190569/zusammenfassende-informationen"],
    eh_rev: ["Eczema Herpeticum Management (PubMed 3372774)", "https://pubmed.ncbi.nlm.nih.gov/3372774/"],
    cefuroxim: ["Fachinformation · Cefuroxim 250 mg", "https://info-patient.de/cefuroxim-250-mg-1-a-pharma-173178/zusammenfassende-informationen"],
    erysipel_gl: ["Erysipelas and Cellulitis Guideline (PubMed 30920735)", "https://pubmed.ncbi.nlm.nih.gov/30920735/"],
    doxycyclin: ["Fachinformation · Doxycyclin 100 mg", "https://info-patient.de/doxycyclin-100-1-a-pharma-175674/zusammenfassende-informationen"],
    lyme_gl: ["Cutaneous Lyme Borreliosis Guideline (PubMed 41314469)", "https://pubmed.ncbi.nlm.nih.gov/41314469/"],
    en_rev: ["Erythema Nodosum Management Review (PubMed 33683567)", "https://pubmed.ncbi.nlm.nih.gov/33683567/"],
    sti_gl: ["Gonorrhea and Chlamydia Guideline (PubMed 42881616)", "https://pubmed.ncbi.nlm.nih.gov/42881616/"],
    ecural: ["Fachinformation · Ecural 1 mg/g (Mometasonfuroat, Organon)", "https://www.organon.com/germany/wp-content/uploads/sites/38/2025/05/007691_73514_100_DL_ECURAL_229062.pdf"],
    ga_rev: ["Granuloma Annulare Treatment Review (PubMed 34495491)", "https://pubmed.ncbi.nlm.nih.gov/34495491/"],
    clindamycin: ["Fachinformation · Clindamycin 600 mg", "https://info-patient.de/clindamycin-1-a-pharma-600-mg-filmtabletten-174057/zusammenfassende-informationen"],
    hs_gl: ["Hidradenitis Suppurativa S2k Guideline (PubMed 39699926)", "https://pubmed.ncbi.nlm.nih.gov/39699926/"],
    ks_gl: ["Kaposi Sarcoma Guideline (PubMed 31096150)", "https://pubmed.ncbi.nlm.nih.gov/31096150/"],
    vasc_rev: ["Cutaneous Leukocytoclastic Vasculitis Management (PubMed 33713282)", "https://pubmed.ncbi.nlm.nih.gov/33713282/"],
    mast_gl: ["Cutaneous Mastocytosis Consensus (PubMed 42240520)", "https://pubmed.ncbi.nlm.nih.gov/42240520/"],
    quensyl: ["Fachinformation · Quensyl 200 mg (Hydroxychloroquin)", "https://info-patient.de/quensyl-186052/zusammenfassende-informationen"],
    cle_gl: ["Cutaneous Lupus Erythematosus S2k Guideline (PubMed 27859683)", "https://pubmed.ncbi.nlm.nih.gov/27859683/"],
    tolak: ["Fachinformation · Tolak 40 mg/g (5-Fluorouracil)", "https://info-patient.de/tolak-189644/zusammenfassende-informationen"],
    cscc_gl: ["European Cutaneous SCC Guideline (PubMed 37708630)", "https://pubmed.ncbi.nlm.nih.gov/37708630/"],
    scabioral: ["Fachinformation · Scabioral 3 mg (Ivermectin)", "https://info-patient.at/scabioral-3-mg-tabletten-109984/zusammenfassende-informationen"],
    clm_rev: ["Cutaneous Larva Migrans Management (PubMed 29939528)", "https://pubmed.ncbi.nlm.nih.gov/29939528/"],
    lmm_gl: ["Lentigo Maligna Melanoma Guideline (PubMed 30392755)", "https://pubmed.ncbi.nlm.nih.gov/30392755/"]
  };

  const B3 = {
    "2.1": {
      therapy: {
        tr: "Anafilakside ilk ve hayat kurtarıcı tedavi gecikmeden intramüsküler adrenalin (epinefrin) uygulanmasıdır (uyluğun anterolateral yüzüne); ardından pozisyon verme, oksijen, sıvı ve ikincil olarak antihistaminik/kortikosteroid gelir.[1][2]",
        de: "Bei Anaphylaxie ist die sofortige intramuskuläre Gabe von Adrenalin (Epinephrin) in den anterolateralen Oberschenkel lebensrettende Erstlinientherapie; ergänzend folgen Lagerung, Sauerstoff, Volumen und sekundär Antihistaminikum/Kortikoid.[1][2]",
        en: "In anaphylaxis, immediate intramuscular adrenaline (epinephrine) into the anterolateral thigh is the life-saving first-line intervention, followed by positioning, oxygen, fluids, and secondary antihistamines/corticosteroids.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Adrenalin (epinefrin) 300 µg i.m. oto-enjektör (≥ 25 kg)", de: "Adrenalin (Epinephrin) 300 ug i.m. Autoinjektor (ab 25 kg KG)", en: "Adrenaline (epinephrine) 300 ug i.m. auto-injector (≥ 25 kg)" },
          product: "Epinephrin (Adrenalin) Autoinjektor",
          use: { tr: "Acil durumda uyluğun dış yan kasına dik açıyla enjekte edilir (7,5–25 kg çocuklarda 150 µg Junior formu).", de: "Im Notfall senkrecht in die Außenseite des Oberschenkels injizieren (bei 7,5–25 kg KG: 150 ug Junior-Pen).", en: "Inject perpendicularly into the outer thigh in an emergency (150 ug Junior pen for 7.5–25 kg)." },
          frequency: { tr: "Tek doz; 5–15 dakikada düzelme olmazsa ikinci enjektörle tekrarlanabilir.", de: "Einmalgabe; bei fehlender Besserung nach 5–15 Minuten ggf. mit zweitem Pen wiederholen.", en: "Single dose; may repeat after 5–15 minutes with a second pen if no improvement." },
          duration: { tr: "Acil müdahale; sonrasında acil servis gözlemi gerekir.", de: "Akutnotfall; anschließende notfallmedizinische Überwachung obligat.", en: "Emergency intervention; subsequent emergency medical observation is mandatory." },
          cautions: { tr: "Allerjik acil durumda mutlak kontrendikasyonu yoktur; 25 kg altında 300 µg formu kullanılmaz.", de: "In der allergischen Notfallsituation keine absoluten Gegenanzeigen; unter 25 kg nicht die 300-ug-Dosis verwenden.", en: "No absolute contraindications during acute anaphylaxis; do not use the 300 ug strength under 25 kg." },
          refs: ["fastjekt", "eaaci_anaph"]
        }
      ],
      escalate: {
        tr: "Her anafilakside acil yardım (112) çağır ve hastane gözlemine gönder; taburculukta iki adet adrenalin oto-enjektörü reçetele ve allerji uzmanına yönlendir.[2]",
        de: "Bei jeder Anaphylaxie Notruf (112) und stationäre Überwachung veranlassen; bei Entlassung zwei Autoinjektoren verordnen und allergologisch abklären.[2]",
        en: "Call emergency services for every anaphylaxis episode; on discharge, prescribe two auto-injectors and refer for allergy work-up.[2]"
      },
      sources: ["fastjekt", "eaaci_anaph"]
    },

    "2.2": {
      therapy: {
        tr: "İlaç döküntüsünde şüpheli ilacın derhal kesilmesi esastır.[1] Basit makülopapüler döküntüde semptomatik bakım ve topikal steroid yeterliyken, SJS/TEN (epidermal nekroliz) hayati tehlike taşıyan bir acildir ve derhal yoğun bakım / yanık ünitesinde sıvı, yara ve oküler bakım gerektirir.[1]",
        de: "Bei Arzneimittelexanthemen steht das sofortige Absetzen des Auslösers im Vordergrund.[1] Während unkomplizierte Exantheme symptomatisch behandelt werden, ist SJS/TEN ein lebensbedrohlicher Notfall mit sofortiger Behandlung auf Intensiv-/Verbrennungsstation.[1]",
        en: "Immediate withdrawal of the culprit drug is essential in drug eruptions.[1] Uncomplicated maculopapular rashes need symptomatic care, whereas SJS/TEN is a life-threatening emergency requiring immediate ICU or burn-unit management.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Mukoza erozyonu, Nikolsky pozitifliği, bül/deri soyulması, ateş, yüz ödemi veya eozinofili/organ tutulumu (DRESS) varsa acil yatış ve ilaç pasaportu/allerji incelemesi gerekir.[1]",
        de: "Bei Schleimhauterosionen, Nikolski-Zeichen, Blasen/Epidermolyse, Fieber, Gesichtsödem oder Eosinophilie (DRESS) sofortige stationäre Einweisung.[1]",
        en: "Admit urgently for mucosal erosions, positive Nikolsky sign, blistering/detachment, fever, facial oedema, or eosinophilia/organ involvement (DRESS).[1]"
      },
      sources: ["sjs_ten_gl"]
    },

    "2.3": {
      therapy: {
        tr: "Bazal hücreli karsinomda (BCC) standart küratif tedavi güvenlik sınırı ile cerrahi eksizyondur (yüksek riskli alanlarda mikrografik kontrollü cerrahi).[2] Düşük riskli yüzeyel BCC’de cerrahi uygun değilse imikimod %5 krem veya fotodinamik tedavi seçenektir; lokal ileri/metastatik BCC’de hedgehog inhibitörleri değerlendirilir.[1][2]",
        de: "Standardtherapie des Basalzellkarzinoms ist die chirurgische Exzision mit Sicherheitsabstand (in Risikolokalisation mikrographisch kontrolliert).[2] Bei niedrig-risiko superfiziellem BCC sind u. a. Imiquimod 5 % Creme oder PDT Alternativen; fortgeschritten Hedgehog-Inhibitoren.[1][2]",
        en: "Standard curative therapy for basal cell carcinoma is surgical excision with safety margins (micrographically controlled surgery in high-risk sites).[2] For low-risk superficial BCC when surgery is unsuitable, imiquimod 5% cream or PDT are options; advanced disease uses hedgehog inhibitors.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "İmikimod %5 (krem; erişkinde küçük yüzeyel BCC)", de: "Imiquimod 5 % (Creme; kleines superfizielles BCC bei Erwachsenen)", en: "Imiquimod 5% (cream; small superficial BCC in adults)" },
          product: "Imiquimod 5 %",
          use: { tr: "Yüzeyel BCC ve çevresindeki 1 cm sağlam deriye yatmadan önce ince tabaka sür; 8 saat sonra su ve hafif sabunla yıka.", de: "Vor dem Zubettgehen dünn auf das superfizielle BCC plus 1 cm Randbereich auftragen; nach 8 Stunden abwaschen.", en: "Apply thinly to superficial BCC plus 1 cm margin before bedtime; wash off after 8 hours." },
          frequency: { tr: "Haftada 5 gün (ör. Pazartesi–Cuma).", de: "5-mal wöchentlich (z. B. Mo–Fr).", en: "5 times weekly (e.g. Mon–Fri)." },
          duration: { tr: "6 hafta.", de: "6 Wochen.", en: "6 weeks." },
          cautions: { tr: "Yüksek riskli yüz (H-zonu), nodüler veya morfeiform BCC’de uygulanmaz; belirgin lokal inflamasyon yapabilir.", de: "Nicht bei Hochrisiko-Lokalisation (H-Zone), nodulärem oder sklerodermiformem BCC einsetzen; starke Lokalreaktion möglich.", en: "Not for high-risk facial H-zone, nodular, or morphoeic BCC; marked local inflammation may occur." },
          refs: ["aldara", "bcc_gl"]
        }
      ],
      escalate: {
        tr: "H-zonu (göz kapağı, burun, kulak, dudak), infiltratif/sklerodermiform histoloji, nüks veya lokal ileri BCC’de dermato-onkolojik cerrahi merkeze yönlendir.[2]",
        de: "Bei H-Zone, infiltrativer/sklerodermiformer Histologie, Rezidiv oder lokal fortgeschrittenem BCC an ein dermatoonkologisches Zentrum überweisen.[2]",
        en: "Refer H-zone lesions, infiltrative/morphoeic histology, recurrences, or locally advanced BCC to a dermato-oncology surgical centre.[2]"
      },
      sources: ["aldara", "bcc_gl"]
    },

    "2.4": {
      therapy: {
        tr: "Büllöz pemfigoidde ilk basamak tüm vücuda (yüz hariç) yüksek güçlü topikal klobetazol propiyonat krem veya orta doz oral prednizolondur; nüksleri önlemek için tetrasiklin/nikotinamid, dapson, metotreksat veya dupilumab gibi steroid koruyucu seçenekler eklenir.[1][2]",
        de: "Erstlinie beim bullösen Pemphigoid sind hochpotentes topisches Clobetasolpropionat (ganzkörperlich außer Gesicht) oder mittelhoch dosiertes orales Prednisolon; steroidsparend werden u. a. Doxycyclin, Dapson, Methotrexat oder Biologika eingesetzt.[1][2]",
        en: "First-line treatment in bullous pemphigoid is high-potency topical clobetasol propionate cream (whole body sparing the face) or moderate-dose oral prednisolone, with steroid-sparing agents (e.g. doxycycline, dapsone, methotrexate, or biologics) as needed.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Klobetazol propiyonat 0,5 mg/g (krem; yüksek güçlü sınıf IV)", de: "Clobetasolpropionat 0,5 mg/g (Creme; Klasse IV)", en: "Clobetasol propionate 0.5 mg/g (cream; class IV)" },
          product: "Clobetasolpropionat 0,05 %",
          use: { tr: "Kılavuzda büllöz pemfigoidde lezyonlara ve çevre deriye (yüz hariç) günde 1–2 kez uygulanır; ürün bilgisi normalde 2 haftayı aşan sürekli kullanımı sınırlar (uzman izlemi).", de: "Leitliniengemäß bei BP großflächig (ohne Gesicht) auftragen; Fachinformation begrenzt sonst ununterbrochene Dauer über 2 Wochen (fachärztliche Steuerung).", en: "Applied per BP guideline over affected and surrounding skin (sparing face); SmPC otherwise limits continuous use > 2 weeks (specialist supervision)." },
          frequency: { tr: "Kılavuza göre başlangıçta günde 1–2 kez.", de: "Initial 1- bis 2-mal täglich gemäß Leitlinie.", en: "Initially once to twice daily per guideline." },
          duration: { tr: "Hastalık kontrolünden sonra aylarca kademeli azaltılır.", de: "Nach Krankheitskontrolle über Monate ausschleichen.", en: "Tapered gradually over months after disease control." },
          cautions: { tr: "Geniş yüzeyde sistemik emilim (adrenal supresyon), deri atrofisi ve sekonder enfeksiyon açısından yakın izlem gerekir.", de: "Bei großflächiger Gabe Überwachung auf systemische Resorption, Hautatrophie und Superinfektion.", en: "Monitor closely for systemic absorption, skin atrophy, and superinfection with extensive application." },
          refs: ["dermoxin", "bp_gl"]
        }
      ],
      escalate: {
        tr: "Tanı doğrulaması (DIF/seroloji), yaygın büller, mukozal tutulum veya sistemik immünsüpresyon başlatılması için dermatoloji kliniğine yönlendir.[2]",
        de: "Zur Diagnosesicherung (DIF/Serologie), bei ausgedehnter Blasenbildung oder Systemtherapie-Einleitung fachärztlich/stationär überweisen.[2]",
        en: "Refer to dermatology for diagnostic confirmation (DIF/serology), extensive blistering, or initiation of systemic immunosuppression.[2]"
      },
      sources: ["dermoxin", "bp_gl"]
    },

    "2.5": {
      therapy: {
        tr: "Dermatitis herpetiformis Duhring’de ömür boyu sıkı glutensiz diyet temel ve nedene yönelik tedavidir.[2] Kaşıntı ve vezikülleri hızla baskılamak için diyet etkisini gösterene kadar oral dapson 50–100 mg/gün kullanılır.[1][2]",
        de: "Bei Dermatitis herpetiformis Duhring ist eine lebenslange strikte glutenfreie Diät die kausale Basistherapie.[2] Zur raschen Kontrolle von Pruritus und Bläschen wird initial orales Dapson 50–100 mg/Tag eingesetzt.[1][2]",
        en: "A lifelong strict gluten-free diet is the causal cornerstone of dermatitis herpetiformis.[2] Oral dapsone 50–100 mg/day is used initially for rapid control of pruritus and vesicles until diet takes effect.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Dapson 100 mg (tablet)", de: "Dapson 100 mg (Tabletten)", en: "Dapsone 100 mg (tablets)" },
          product: "Dapson",
          use: { tr: "Ağızdan alınır; başlangıç öncesi mutlaka G6PD eksikliği, tam kan sayımı ve karaciğer/böbrek fonksiyonları kontrol edilmelidir.", de: "Oral einnehmen; vor Therapiebeginn G6PD-Mangel ausschließen sowie Blutbild und Leber-/Nierenwerte prüfen.", en: "Take orally; exclude G6PD deficiency and check CBC and liver/renal function before starting." },
          frequency: { tr: "1 hafta günde 100 mg ile başlanır (gerekirse 200 mg/güne çıkılabilir), ardından en düşük etkin idame dozuna (ör. 50 mg/gün) inilir.", de: "Initial 1 Woche 100 mg/Tag (Steigerung bis 200 mg/Tag möglich), dann auf niedrigste Erhaltungsdosis (z. B. 50 mg/Tag) reduzieren.", en: "Start at 100 mg/day for 1 week (may increase to 200 mg/day if needed), then taper to lowest effective maintenance dose (e.g. 50 mg/day)." },
          duration: { tr: "Glutensiz diyetle remisyon sağlanana dek.", de: "Bis zur Remission unter glutenfreier Diät.", en: "Until remission is achieved on a gluten-free diet." },
          cautions: { tr: "Sülfonamid alerjisinde, ağır anemide ve G6PD eksikliğinde kontrendike; methemoglobinemi ve hemoliz açısından düzenli kan sayımı.", de: "Kontraindiziert bei Sulfonamid-Allergie, schwerer Anämie und G6PD-Mangel; regelmäßige Kontrolle auf Hämolyse/Methämoglobinämie.", en: "Contraindicated in sulfonamide allergy, severe anaemia, and G6PD deficiency; monitor CBC for haemolysis/methaemoglobinaemia." },
          refs: ["dapson", "dh_gl"]
        }
      ],
      escalate: {
        tr: "DIF biyopsisi, çölyak serolojisi, G6PD taraması ve beslenme danışmanlığı için dermatoloji ve gastroenteroloji iş birliği gerekir.[2]",
        de: "Zur DIF-Biopsie, Zöliakie-Serologie, Laborüberwachung und Diätberatung dermatologisch-gastroenterologisch mitbetreuen.[2]",
        en: "Coordinate with dermatology and gastroenterology for DIF biopsy, coeliac serology, lab monitoring, and dietetic support.[2]"
      },
      sources: ["dapson", "dh_gl"]
    },

    "2.6": {
      therapy: {
        tr: "Dermatomiyozitte sıkı UV koruması ve kutanöz belirtiler için topikal kortikosteroid/kalsinörin inhibitörleri uygulanır; aktif deri veya kas tutulumunda antimalaryaller (hidroksiklorokin), sistemik steroidler, metotreksat, mikofenolat mofetil veya IVIG uzman merkezde yönetilir.[1]",
        de: "Bei Dermatomyositis sind konsequenter UV-Schutz sowie topische Steroide/Calcineurininhibitoren Basis für Hautherde; bei aktiver Haut- oder Muskelbeteiligung erfolgen Hydroxychloroquin, systemische Steroide, MTX, MMF oder IVIG fachärztlich.[1]",
        en: "In dermatomyositis, strict photoprotection and topical steroids/calcineurin inhibitors are used for skin lesions, while active skin or muscle disease requires specialist systemic therapy (hydroxychloroquine, systemic steroids, methotrexate, MMF, or IVIG).[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Her erişkin dermatomiyozit hastasında proksimal kas güçsüzlüğü, disfaji, interstisyel akciğer hastalığı ve yaşa uygun malignite taraması için acil romatoloji/dermatoloji/onkoloji değerlendirmesi gerekir.[1]",
        de: "Jede Dermatomyositis im Erwachsenenalter erfordert eine zeitnahe Abklärung auf Myositis, Dysphagie, ILD sowie ein altersentsprechendes Tumorscreening.[1]",
        en: "Every adult with dermatomyositis requires prompt rheumatology/dermatology work-up for myositis, dysphagia, ILD, and age-appropriate malignancy screening.[1]"
      },
      sources: ["dm_rev"]
    },

    "2.7": {
      therapy: {
        tr: "Ekzema herpetikum (HSV’nin atopik dermatit zemininde yaygınlaşması) dermatolojik bir acildir ve gecikmeden sistemik antiviral (asiklovir veya valasiklovir; ağır/yaygın olgularda i.v. asiklovir) ile tedavi edilir; bakteriyel süperenfeksiyon da değerlendirilir.[1][2]",
        de: "Das Eczema herpeticatum ist ein dermatologischer Notfall und erfordert unverzüglich eine systemische antivirale Therapie (Aciclovir/Valaciclovir; bei schwerem Verlauf i.v. Aciclovir) sowie Kontrolle auf bakterielle Superinfektion.[1][2]",
        en: "Eczema herpeticum is a dermatological emergency requiring immediate systemic antiviral therapy (acyclovir or valaciclovir; intravenous acyclovir if severe/widespread) and evaluation for bacterial superinfection.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Valasiklovir 500 mg (tablet; hafif-orta immünkompetan olgularda)", de: "Valaciclovir 500 mg (Tabletten; bei leichtem/mäßigem Verlauf)", en: "Valaciclovir 500 mg (tablets; for mild-to-moderate immunocompetent cases)" },
          product: "Valaciclovir",
          use: { tr: "Ağızdan bol suyla alınır; ağır, ateşli, yaygın veya göz çevresi tutulumunda oral yerine hastanede i.v. asiklovir başlanır.", de: "Oral mit ausreichend Flüssigkeit einnehmen; bei schwerem Verlauf, Fieber oder Augenbeteiligung i.v.-Aciclovir stationär.", en: "Take orally with adequate fluids; switch to inpatient i.v. acyclovir for severe, febrile, widespread, or periocular disease." },
          frequency: { tr: "HSV enfeksiyonlarında erişkinde genellikle günde 2 kez 500 mg.", de: "Bei HSV-Infektionen bei Erwachsenen meist 2-mal täglich 500 mg.", en: "In adults with HSV infection, typically 500 mg twice daily." },
          duration: { tr: "Klinik düzelmeye göre genellikle 5–10 gün.", de: "Je nach klinischem Verlauf meist 5–10 Tage.", en: "Typically 5 to 10 days depending on clinical response." },
          cautions: { tr: "Böbrek yetmezliğinde doz ayarlanır; akut fazda topikal steroid ve kalsinörin inhibitörleri geçici olarak durdurulur.", de: "Dosisanpassung bei Niereninsuffizienz; topische Steroide und Calcineurininhibitoren im akuten Schub pausieren.", en: "Adjust dose in renal impairment; pause topical steroids and calcineurin inhibitors during the acute viral flare." },
          refs: ["valaciclovir", "eh_rev"]
        }
      ],
      escalate: {
        tr: "Ateş, genel durum bozukluğu, yaygın veziküller, çocukluk çağı veya perioküler tutulumda (herpetik keratit riski) derhal acil yatış ve oftalmoloji konsültasyonu yap.[2]",
        de: "Bei Fieber, reduziertem Allgemeinzustand, großflächigem Befall, Kindern oder Augenbeteiligung sofortige stationäre Aufnahme und Augenarztkonsil.[2]",
        en: "Admit immediately and obtain ophthalmology review for fever, malaise, widespread vesicles, children, or periocular involvement.[2]"
      },
      sources: ["valaciclovir", "eh_rev"]
    },

    "2.8": {
      therapy: {
        tr: "Erizipelde etken çoğunlukla beta-hemolitik streptokoklardır ve ilk seçenek penisilin G (i.v.) veya penisilin V’dir; penisilin alerjisinde klindamisin veya makrolid kullanılır.[2] Flegmonda S. aureus kapsamı (ör. sefuroksim veya klindamisin) eklenir; giriş kapısının (tinea pedis vb.) tedavisi ve elevasyon şarttır.[1][2]",
        de: "Beim Erysipel ist Penicillin G (i.v.) oder Penicillin V Mittel der Wahl; bei Penicillinallergie Clindamycin.[2] Bei begrenzter Phlegmone ist Staphylokokken-Abdeckung (z. B. Cefuroxim oder Clindamycin) nötig; Eintrittspforten (Tinea pedis) mitbehandeln und hochlagern.[1][2]",
        en: "In erysipelas, penicillin G (i.v.) or penicillin V is first-line; clindamycin is used in penicillin allergy.[2] Cellulitis requires staphylococcal coverage (e.g. cefuroxime or clindamycin), plus limb elevation and treatment of the portal of entry (e.g. tinea pedis).[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Sefuroksim aksetil 250–500 mg (tablet; hafif-orta selülitte)", de: "Cefuroximaxetil 250–500 mg (Tabletten; bei begrenzter Phlegmone)", en: "Cefuroxime axetil 250–500 mg (tablets; in mild-to-moderate cellulitis)" },
          product: "Cefuroxim",
          use: { tr: "Emilimi artırmak için yemekten hemen sonra ağızdan yutulur.", de: "Zur optimalen Resorption direkt nach einer Mahlzeit einnehmen.", en: "Take orally immediately after a meal for optimal absorption." },
          frequency: { tr: "Günde 2 kez 250–500 mg (ağır yumuşak doku enfeksiyonunda i.v. tedavi gerekir).", de: "2-mal täglich 250–500 mg (bei schwerem Verlauf i.v.-Therapie).", en: "250–500 mg twice daily (intravenous therapy required for severe infection)." },
          duration: { tr: "Klinik yanıta göre genellikle 7–10 gün.", de: "Meist 7 bis 10 Tage je nach klinischem Ansprechen.", en: "Usually 7 to 10 days depending on clinical response." },
          cautions: { tr: "Sefalosporin veya ağır beta-laktam anafilaksisinde kontrendike; sınırları kalemle işaretle ve 48 saatte yeniden değerlendir.", de: "Kontraindiziert bei Cephalosporin- oder schwerer Betalaktam-Allergie; Ränder markieren und nach 48 h kontrollieren.", en: "Contraindicated in cephalosporin or severe beta-lactam anaphylaxis; outline borders and review within 48 hours." },
          refs: ["cefuroxim", "erysipel_gl"]
        }
      ],
      escalate: {
        tr: "Yüksek ateş, taşikardi/hipotansiyon, hızlı yayılma, bül/nekroz, şiddetli ağrı (nekrotizan fasiit şüphesi) veya diyabetik ayakta acil yatış gerekir.[2]",
        de: "Bei hohem Fieber, Sepsiszeichen, rascher Ausbreitung, Blasen/Nekrosen oder heftigem Schmerz (V. a. nekrotisierende Fasziitis) sofortige Klinikeinweisung.[2]",
        en: "Admit urgently for high fever, sepsis signs, rapid spread, blistering/necrosis, severe pain (suspected necrotising fasciitis), or diabetic foot.[2]"
      },
      sources: ["cefuroxim", "erysipel_gl"]
    },

    "2.9": {
      therapy: {
        tr: "Kutanöz Lyme borreliyozunda (eritema migrans) tipik klinik tanı yeterlidir ve seroloji beklenmeden oral doksisiklin 100 mg günde 2 kez (veya 200 mg/gün) ya da amoksisilin/sefuroksim başlanır.[1][2]",
        de: "Beim Erythema migrans (kutane Lyme-Borreliose) ist die klinische Blickdiagnose ausreichend; ohne Abwarten einer Serologie wird oral Doxycyclin oder bei Kontraindikation Amoxicillin/Cefuroxim gegeben.[1][2]",
        en: "In erythema migrans (cutaneous Lyme borreliosis), clinical diagnosis is sufficient; start oral doxycycline (or amoxicillin/cefuroxime if contraindicated) without waiting for serology.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Doksisiklin 100 mg (tablet; erişkin ve > 8 yaş / > 50 kg)", de: "Doxycyclin 100 mg (Tabletten; ab > 8 Jahre und > 50 kg KG)", en: "Doxycycline 100 mg (tablets; > 8 years and > 50 kg)" },
          product: "Doxycyclin",
          use: { tr: "Özofagus irritasyonunu önlemek için dik pozisyonda bol suyla (süt ürünlerinden ayrı) alınır.", de: "Mit reichlich Wasser in aufrechter Haltung einnehmen (Abstand zu Milchprodukten).", en: "Take upright with plenty of water (separate from dairy products) to prevent oesophageal irritation." },
          frequency: { tr: "Günde 2 kez 100 mg (veya günde 1 kez 200 mg).", de: "2-mal täglich 100 mg (oder 1-mal täglich 200 mg).", en: "100 mg twice daily (or 200 mg once daily)." },
          duration: { tr: "Kılavuza göre genellikle 10–14 gün.", de: "Gemäß Leitlinie in der Regel 10 bis 14 Tage.", en: "Usually 10 to 14 days per guideline." },
          cautions: { tr: "8 yaş altı çocuklarda, gebelikte, emzirmede ve ağır karaciğer yetmezliğinde kontrendike; fototoksisite nedeniyle güneşten kaçın.", de: "Kontraindiziert unter 8 Jahren, in Schwangerschaft, Stillzeit und bei schwerer Leberinsuffizienz; Phototoxizität beachten.", en: "Contraindicated under 8 years, in pregnancy, breastfeeding, and severe hepatic impairment; avoid sun due to phototoxicity." },
          refs: ["doxycyclin", "lyme_gl"]
        }
      ],
      escalate: {
        tr: "Çoklu eritema migrans, nörolojik bulgular (meningoradikülit, fasiyal paralizi), artrit veya kardit varsa nöroloji/enfeksiyon uzmanına yönlendir.[2]",
        de: "Bei multiplen Erythemata migrantia, neurologischen Zeichen (Fazialisparese/Radikulitis), Arthritis oder Karditis fachärztlich vorstellen.[2]",
        en: "Refer to neurology/infectious diseases for multiple erythema migrans, neurological signs (facial palsy/radiculitis), arthritis, or carditis.[2]"
      },
      sources: ["doxycyclin", "lyme_gl"]
    },

    "2.10": {
      therapy: {
        tr: "Eritema nodozumda temel yaklaşım altta yatan tetikleyicinin (streptokok enfeksiyonu, sarkoidoz, inflamatuvar bağırsak hastalığı, ilaçlar, tüberküloz) saptanıp tedavi edilmesidir; semptomatik olarak bacak elevasyonu, kompresyon, istirahat ve NSAİ kullanılır.[1]",
        de: "Beim Erythema nodosum steht die Suche und Behandlung des Auslösers (Streptokokken, Sarkoidose, CED, Medikamente, Tuberkulose) im Vordergrund; symptomatisch helfen Hochlagerung, Ruhe, Kompression und NSAR.[1]",
        en: "In erythema nodosum, identifying and treating the underlying trigger (streptococcal infection, sarcoidosis, IBD, drugs, tuberculosis) is primary; leg elevation, rest, compression, and NSAIDs provide symptomatic relief.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Bilateral hiler lenfadenopati, ateş/artralji (Löfgren sendromu), kronik ishal veya ülseratif nodüller (eritema induratum dışlaması) için dahiliye/göğüs hastalıkları değerlendirmesi yap.[1]",
        de: "Bei bihilärer Lymphadenopathie (Löfgren-Syndrom), chronischer Diarrhö oder ulzerierenden Knoten internistisch/pneumologisch abklären.[1]",
        en: "Refer to internal medicine/pulmonology for hilar lymphadenopathy (Lofgren syndrome), chronic diarrhoea, or ulcerating nodules.[1]"
      },
      sources: ["en_rev"]
    },

    "2.11": {
      therapy: {
        tr: "Komplike olmayan klamidya enfeksiyonunda ilk seçenek oral doksisiklin 100 mg günde 2 kez 7 gündür (gebelikte azitromisin).[1][2] Gonorede yüksek direnç nedeniyle tek başına oral tedavi yerine seftriakson bazlı rejimler (ve klamidya dışlanmadıysa eş zamanlı doksisiklin) kılavuzlarda önerilir; partner tedavisi zorunludur.[2]",
        de: "Bei unkomplizierter Chlamydien-Infektion ist Doxycyclin 100 mg 2-mal täglich für 7 Tage Erstlinie (in Schwangerschaft Azithromycin).[1][2] Bei Gonorrhö ist wegen Resistenzlage Ceftriaxon Standard; Partnermitbehandlung ist obligat.[2]",
        en: "For uncomplicated Chlamydia trachomatis, oral doxycycline 100 mg twice daily for 7 days is first-line (azithromycin in pregnancy).[1][2] For gonorrhoea, ceftriaxone-based regimens are guideline standard due to resistance; partner treatment is mandatory.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Doksisiklin 100 mg (tablet; komplike olmayan ürogenital klamidyada)", de: "Doxycyclin 100 mg (Tabletten; unkomplizierte Chlamydien-Infektion)", en: "Doxycycline 100 mg (tablets; uncomplicated Chlamydia infection)" },
          product: "Doxycyclin",
          use: { tr: "Dik pozisyonda bol suyla alınır; tedavi süresince ve sonrasında cinsel perhiz ve partner tedavisi gerekir (LGV’de 21 gün).[2]", de: "Mit reichlich Wasser aufrecht einnehmen; Karenz bis Abschluss der Partnertherapie (bei LGV 21 Tage).[2]", en: "Take upright with plenty of water; abstain until partner treatment completes (21 days for LGV).[2]" },
          frequency: { tr: "Günde 2 kez 100 mg.", de: "2-mal täglich 100 mg.", en: "100 mg twice daily." },
          duration: { tr: "7 gün (lenfogranüloma venereumda 21 gün).", de: "7 Tage (bei Lymphogranuloma venereum 21 Tage).", en: "7 days (21 days for lymphogranuloma venereum)." },
          cautions: { tr: "Gebelikte ve 8 yaş altında kontrendike; ek HIV/sifiliz taraması yapılmalıdır.", de: "Kontraindiziert in Schwangerschaft und unter 8 Jahren; HIV-/Syphilis-Screening ergänzen.", en: "Contraindicated in pregnancy and under 8 years; offer concurrent HIV/syphilis screening." },
          refs: ["doxycyclin", "sti_gl"]
        }
      ],
      escalate: {
        tr: "Pelvik inflamatuvar hastalık, epididimoorşit, disemine gonokokal enfeksiyon, gebelik veya LGV proktokolitinde uzman veneroloji/jinekoloji değerlendirmesi gerekir.[2]",
        de: "Bei PID, Epididymoorchitis, disseminierter Gonorrhö, Schwangerschaft oder LGV-Proktitis venerologisch/gynäkologisch überweisen.[2]",
        en: "Refer to sexual health/gynaecology for pelvic inflammatory disease, epididymo-orchitis, disseminated gonococcal infection, pregnancy, or LGV proctitis.[2]"
      },
      sources: ["doxycyclin", "sti_gl"]
    },

    "2.12": {
      therapy: {
        tr: "Lokalize granüloma anülare sıklıkla 1–2 yıl içinde kendiliğinden geriler; kozmetik/semptomatik plaklarda güçlü topikal kortikosteroid (ör. mometazon furoat veya oklüzyon altında) ya da intralezyonel triamsinolon ilk basamaktır.[1][2]",
        de: "Lokalisiertes Granuloma anulare bildet sich oft spontan innerhalb von 1–2 Jahren zurück; bei Wunsch oder Beschwerden sind potente topische Glukokortikoide (z. B. Mometasonfuroat) oder intraläsionales Triamcinolon Erstlinie.[1][2]",
        en: "Localised granuloma annulare often resolves spontaneously within 1–2 years; when treatment is desired, potent topical glucocorticoids (e.g. mometasone furoate) or intralesional triamcinolone are first-line.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g (krem / merhem)", de: "Mometasonfuroat 1 mg/g (Creme / Salbe)", en: "Mometasone furoate 1 mg/g (cream / ointment)" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Halka şeklindeki papüler sınıra ince tabaka halinde sür.", de: "Dünn auf den anulären Randwall auftragen.", en: "Apply thinly to the annular papular border." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "3 haftadan uzun kesintisiz uygulamadan kaçın.", de: "Ununterbrochene Dauer über 3 Wochen vermeiden.", en: "Avoid continuous use longer than 3 weeks." },
          cautions: { tr: "Tinea corporis’ten ayırıcı tanı için şüphede KOH/kültür al; mantar enfeksiyonunda kontrendike.", de: "Tinea corporis abgrenzen; bei Mykosen kontraindiziert.", en: "Exclude tinea corporis if uncertain; contraindicated in fungal infections." },
          refs: ["ecural", "ga_rev"]
        }
      ],
      escalate: {
        tr: "Jeneralize granüloma anülarede diyabet/tiroid/dislipidemi taraması yap ve PUVA/NB-UVB veya sistemik seçenekler için dermatolojiye yönlendir.[2]",
        de: "Bei generalisiertem Granuloma anulare Stoffwechselabklärung (Diabetes/Schilddrüse/Lipide) und ggf. Phototherapie fachärztlich einleiten.[2]",
        en: "In generalised granuloma annulare, screen for diabetes/thyroid/dyslipidaemia and refer for phototherapy or systemic options.[2]"
      },
      sources: ["ecural", "ga_rev"]
    },

    "2.13": {
      therapy: {
        tr: "Hidradenitis suppurativada sigara bırakma, kilo kontrolü ve sürtünmeyi azaltma temeldir.[2] Hurley I’de topikal klindamisin %1 veya antiseptik yıkama; Hurley II–III veya aktif inflamasyonda oral doksisiklin ya da klindamisin+rifampisin ve dirençli orta-ağır olgularda adalimumab/sekukinumab/bimekizumab kılavuzda yer alır.[1][2]",
        de: "Bei Hidradenitis suppurativa sind Rauchstopp, Gewichtsreduktion und Reibungsschutz Basis.[2] Bei Hurley I topisches Clindamycin 1 %; bei Hurley II–III orales Doxycyclin oder Clindamycin+Rifampicin sowie Biologika (Adalimumab/Secukinumab/Bimekizumab).[1][2]",
        en: "In hidradenitis suppurativa, smoking cessation, weight management, and friction reduction are foundational.[2] Topical clindamycin 1% is used in Hurley I; oral doxycycline, clindamycin + rifampicin, or biologics (adalimumab/secukinumab/bimekizumab) are used in moderate-to-severe disease.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Doksisiklin 100 mg (tablet; orta şiddetli inflamatuvar HS’de)", de: "Doxycyclin 100 mg (Tabletten; bei mittelschwerer entzündlicher HS)", en: "Doxycycline 100 mg (tablets; for moderate inflammatory HS)" },
          product: "Doxycyclin",
          use: { tr: "Dik pozisyonda bol suyla alınır.", de: "Mit reichlich Wasser in aufrechter Haltung einnehmen.", en: "Take upright with plenty of water." },
          frequency: { tr: "Günde 1–2 kez 100 mg.", de: "1- bis 2-mal täglich 100 mg.", en: "100 mg once or twice daily." },
          duration: { tr: "Kılavuza göre genellikle 12 hafta değerlendirme süresiyle.", de: "Gemäß Leitlinie meist über 12 Wochen bis zur Reevaluation.", en: "Typically for 12 weeks before reassessment per guideline." },
          cautions: { tr: "8 yaş altı, gebelik ve emzirmede kontrendike; fototoksisiteye dikkat.", de: "Kontraindiziert unter 8 Jahren, in Schwangerschaft und Stillzeit; Phototoxizität beachten.", en: "Contraindicated under 8 years, in pregnancy, and breastfeeding; watch for phototoxicity." },
          refs: ["doxycyclin", "hs_gl"]
        }
      ],
      escalate: {
        tr: "Hurley II–III, fistül/sinüs traktları, sık apse veya biyolojik/cerrahi (deroofing/geniş eksizyon) değerlendirmesi için HS uzman merkezine yönlendir.[2]",
        de: "Bei Hurley II–III, Fistelgängen oder Bedarf an Biologika/Chirurgie (Deroofing/Exzision) an ein spezialisiertes HS-Zentrum überweisen.[2]",
        en: "Refer Hurley II–III, sinus tracts, or candidates for biologics or surgery (deroofing/excision) to a specialist HS centre.[2]"
      },
      sources: ["doxycyclin", "clindamycin", "hs_gl"]
    },

    "2.14": {
      therapy: {
        tr: "Kaposi sarkomunda tedavi klinik alt tipe göre belirlenir: HIV ilişkili olgularda kombine antiretroviral tedavi (cART) esastır ve erken lezyonları geriletebilir; klasik veya iyatrojenik olgularda izlem, lokal kriyoterapi/radyoterapi veya yaygın hastalıkta sistemik kemoterapi (lipozomal doksorubisin) uzman ekipçe yürütülür.[1]",
        de: "Die Therapie des Kaposi-Sarkoms richtet sich nach dem Subtyp: Bei HIV-Assoziation ist die kombinierte antiretrovirale Therapie (cART) zentral; sonst erfolgen Überwachung, lokale Radiatio/Kryotherapie oder bei Progression systemische Chemotherapie fachärztlich.[1]",
        en: "Kaposi sarcoma therapy depends on subtype: in HIV-associated disease, combination antiretroviral therapy (cART) is foundational; in classic/iatrogenic disease, observation, local radiotherapy/cryotherapy, or systemic chemotherapy are managed by oncology/dermatology.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Tüm Kaposi sarkomu olgularında histopatolojik/HHV-8 doğrulaması, HIV ve immün durum taraması ile iç organ tutulumunun dışlanması için dermato-onkoloji ve enfeksiyon hastalıklarına yönlendir.[1]",
        de: "Jedes Kaposi-Sarkom erfordert histologische/HHV-8-Sicherung, HIV-Abklärung und Staging in der Dermato-Onkologie/Infektiologie.[1]",
        en: "Refer all cases for histological/HHV-8 confirmation, HIV/immune work-up, and staging with dermato-oncology/infectious diseases.[1]"
      },
      sources: ["ks_gl"]
    },

    "2.15": {
      therapy: {
        tr: "İzole kutanöz lökositoklastik vaskülitte temel adım olası tetikleyicinin (ilaç, enfeksiyon) kaldırılması, istirahat, bacak elevasyonu ve kompresyondur.[1] Yaygın, ağrılı veya büllöz/nekrotik deri lezyonlarında kısa süreli sistemik kortikosteroid veya kolşisin/dapson değerlendirilir.[1]",
        de: "Bei isolierter kutaner leukozytoklastischer Vaskulitis stehen Auslöserkarenz (Medikamente/Infekte), Ruhe, Hochlagerung und Kompression im Vordergrund.[1] Bei ausgedehnten, schmerzhaften oder nekrotischen Herden werden kurzfristig systemische Steroide oder Colchicin/Dapson eingesetzt.[1]",
        en: "In isolated cutaneous leukocytoclastic vasculitis, removing triggers (drugs/infections), rest, leg elevation, and compression are primary.[1] Extensive, painful, or necrotic skin lesions may require short-term systemic corticosteroids or colchicine/dapsone.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Hematuri/proteinüri (IgA nefropatisi), karın ağrısı, artralji, nöropati veya ANCA pozitifliği açısından idrar tahlili ve tam kan/kreatinin kontrolü yap; sistemik tutulumda acil nefroloji/romatoloji sevki gerekir.[1]",
        de: "Urinstatus, Kreatinin und Blutbild zur Erfassung einer Systembeteiligung (IgA-Vaskulitis/ANCA); bei Organzeichen sofort nephrologisch/rheumatologisch vorstellen.[1]",
        en: "Screen urinalysis, creatinine, and CBC for systemic/renal involvement (IgA vasculitis/ANCA); refer urgently if organ involvement is present.[1]"
      },
      sources: ["vasc_rev"]
    },

    "2.16": {
      therapy: {
        tr: "Kutanöz mastositozda mast hücre degranülasyon tetikleyicilerinden (ani ısı değişimi, sürtünme, NSAİ, alkol, bazı anestezikler) kaçınma esastır.[1] Kaşıntı, kızarma ve ürtikasyon için ikinci kuşak H1-antihistaminikler (ör. setirizin) birinci basamaktır.[1][2]",
        de: "Bei kutaner Mastozytose ist die Meidung von Mastzell-Triggern (Temperaturreize, Reibung, NSAR, Alkohol) zentral.[1] Gegen Pruritus und Flushing sind H1-Antihistaminika der zweiten Generation (z. B. Cetirizin) Erstlinie.[1][2]",
        en: "In cutaneous mastocytosis, avoiding mast-cell degranulation triggers (temperature extremes, friction, NSAIDs, alcohol) is key.[1] Second-generation H1-antihistamines (e.g. cetirizine) are first-line for pruritus and flushing.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Setirizin dihidroklorür 10 mg (tablet)", de: "Cetirizindihydrochlorid 10 mg (Filmtabletten)", en: "Cetirizine dihydrochloride 10 mg (film-coated tablets)" },
          product: "Cetirizin 10 mg",
          use: { tr: "12 yaş ve üzeri günde 1 kez 10 mg (6–12 yaş: günde 2 kez 5 mg).", de: "Ab 12 Jahren 1-mal täglich 10 mg (6–12 Jahre: 2-mal täglich 5 mg).", en: "Aged ≥ 12 years: 10 mg once daily (ages 6–12: 5 mg twice daily)." },
          frequency: { tr: "Günde 1 kez (semptom kontrolüne göre).", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Semptomlar devam ettiği sürece.", de: "Solange Symptome bestehen.", en: "As long as symptoms persist." },
          cautions: { tr: "eGFR 30–<60’ta 5 mg/gün, <15 (diyaliz) kontrendike; büllöz mastositozlu küçük çocuklarda deri travmasından kaçın.", de: "eGFR 30–<60: 5 mg/Tag, <15 kontraindiziert; bei Kindern mit bullösen Herden Reibung vermeiden.", en: "eGFR 30–<60: 5 mg/day, <15 contraindicated; avoid friction in children with blistering lesions." },
          refs: ["cetirizin", "mast_gl"]
        }
      ],
      escalate: {
        tr: "Erişkin başlangıçlı kutanöz mastositozda yüksek serum triptaz, organomegali veya anafilaksi öyküsü varsa sistemik mastositoz dışlaması ve kemik iliği/hematoloji değerlendirmesi için yönlendir (gerekirse adrenalin oto-enjektörü ver).[1]",
        de: "Bei Erwachsenen mit erhöhter Tryptase, Organomegalie oder Anaphylaxie Abklärung auf systemische Mastozytose (ggf. Adrenalin-Autoinjektor mitgeben).[1]",
        en: "In adult-onset disease, elevated tryptase, organomegaly, or anaphylaxis, refer for systemic mastocytosis work-up and consider an epinephrine auto-injector.[1]"
      },
      sources: ["cetirizin", "mast_gl"]
    },

    "2.17": {
      therapy: {
        tr: "Kutanöz lupus eritematozusta (CLE) sıkı günlük UV koruması ve sigaranın bırakılması (sigara antimalaryal yanıtı azaltır) zorunludur.[2] Lokal lezyonlarda güçlü topikal kortikosteroid veya kalsinörin inhibitörü; yaygın/skar bırakan (diskoid) CLE’de ilk basamak sistemik tedavi hidroksiklorokindir.[1][2]",
        de: "Beim kutanen Lupus erythematodes (CLE) sind konsequenter UV-Schutz und Rauchstopp (Rauchen mindert die Wirkung von Antimalariamitteln) obligat.[2] Lokal kommen potente Steroide/Calcineurininhibitoren zum Einsatz; systemische Erstlinie ist Hydroxychloroquin.[1][2]",
        en: "In cutaneous lupus erythematosus (CLE), strict daily photoprotection and smoking cessation (smoking reduces antimalarial efficacy) are mandatory.[2] Local lesions use potent topical steroids/calcineurin inhibitors; hydroxychloroquine is first-line systemic therapy.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Hidroksiklorokin sülfat 200 mg (tablet)", de: "Hydroxychloroquinsulfat 200 mg (Filmtabletten)", en: "Hydroxychloroquine sulfate 200 mg (film-coated tablets)" },
          product: "Hydroxychloroquin 200 mg",
          use: { tr: "Yemekle veya sütle ağızdan alınır; retinopati riskini azaltmak için doz ideal vücut ağırlığına göre hesaplanır.", de: "Mit einer Mahlzeit einnehmen; Dosierung zur Minimierung des Retinopathie-Risikos nach Idealgewicht berechnen.", en: "Take with food; calculate dose by ideal body weight to minimise retinopathy risk." },
          frequency: { tr: "İdeal ağırlığa göre günde 1–2 tablet (uzman hekimce belirlenir).", de: "Je nach Idealgewicht meist 1–2 Tabletten täglich (fachärztliche Festlegung).", en: "Usually 1–2 tablets daily based on ideal body weight (specialist-determined)." },
          duration: { tr: "Etki 4–12 haftada gelişir; düzenli oftalmolojik tarama altında uzun süreli.", de: "Wirkungseintritt nach 4–12 Wochen; Langzeittherapie unter regelmäßiger augenärztlicher Kontrolle.", en: "Onset over 4–12 weeks; long-term therapy with regular ophthalmological screening." },
          cautions: { tr: "Retinopati/makülopatide, 4-aminokinolin alerjisinde ve 6 yaş (<35 kg) altında kontrendike; başlangıç göz muayenesi gerekir.", de: "Kontraindiziert bei Retinopathie, 4-Aminochinolin-Allergie und <6 Jahren (<35 kg); augenärztliche Ausgangsuntersuchung nötig.", en: "Contraindicated in retinopathy, 4-aminoquinoline allergy, and < 6 years (< 35 kg); baseline eye exam required." },
          refs: ["quensyl", "cle_gl"]
        }
      ],
      escalate: {
        tr: "Eklem, böbrek, serozit veya hematolojik tutulum (SLE) şüphesinde romatoloji/dermatoloji ortak izlemi gerekir.[2]",
        de: "Bei Verdacht auf systemischen Lupus (Gelenke, Niere, Blutbild, Serositis) interdisziplinäre rheumatologisch-dermatologische Betreuung.[2]",
        en: "Coordinate rheumatology–dermatology care whenever systemic lupus (arthralgia, renal, serositis, cytopenias) is suspected.[2]"
      },
      sources: ["quensyl", "cle_gl"]
    },

    "2.18": {
      therapy: {
        tr: "İnvaziv kutanöz skuamöz hücreli karsinomda (cSCC) standart tedavi tam histolojik kontrollü cerrahi eksizyondur.[2] İn situ formda (Morbus Bowen) eksizyon, kriyoterapi veya cerrahi uygun değilse topikal 5-florourasil %4–5 ya da imikimod seçeneklerdir.[1][2]",
        de: "Beim invasiven kutanen Plattenepithelkarzinom ist die vollständige chirurgische Exzision mit histologischer Schnittrandkontrolle Standard.[2] Bei Morbus Bowen (in situ) sind auch Kryotherapie oder topisches 5-Fluorouracil bzw. Imiquimod Optionen.[1][2]",
        en: "In invasive cutaneous squamous cell carcinoma, complete surgical excision with histological margin control is standard.[2] For Bowen disease (in situ), cryotherapy or topical 5-fluorouracil/imiquimod are alternatives when surgery is unsuitable.[1][2]"
      },
      prescriptions: [],
      escalate: {
        tr: "Tüm şüpheli veya doğrulanmış cSCC olgularını yüksek risk özellikleri (tümör kalınlığı, perinöral invazyon, kulak/dudak yerleşimi, immünosüpresyon, lenf nodu muayenesi) açısından dermato-onkolojik cerrahi merkeze yönlendir.[2]",
        de: "Jedes cSCC hinsichtlich Risikofaktoren (Tumordicke, perineurale Invasion, Ohr/Lippe, Immunsuppression, Lymphknotenstatus) dermatoonkologisch vorstellen.[2]",
        en: "Refer all cSCC cases to a dermato-oncology surgical team for margin control and staging of high-risk features (depth, PNI, ear/lip site, immunosuppression).[2]"
      },
      sources: ["cscc_gl", "tolak"]
    },

    "2.19": {
      therapy: {
        tr: "Kutanöz larva migrans (köpek/kedi kancalı kurdu larvası) tek doz oral ivermektin (200 µg/kg) veya oral albendazol ile yüksek oranda kür sağlar.[1][2] Löffler/sekonder impetigo dışlandıktan sonra kaşıntı için kısa süreli topikal steroid eklenebilir.[2]",
        de: "Die Larva migrans cutanea wird effektiv mit einer Einmaldosis oralem Ivermectin (200 ug/kg KG) oder oralem Albendazol behandelt.[1][2] Gegen starken Pruritus ggf. kurzfristig topisches Glukokortikoid ergänzen.[2]",
        en: "Cutaneous larva migrans is effectively cured with a single oral dose of ivermectin (200 ug/kg) or oral albendazole.[1][2] A short-term topical glucocorticoid may be added for intense pruritus.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "İvermektin 3 mg (tablet; ≥ 15 kg)", de: "Ivermectin 3 mg (Tabletten; ab 15 kg KG)", en: "Ivermectin 3 mg (tablets; ≥ 15 kg)" },
          product: "Ivermectin 3 mg",
          use: { tr: "Ağızdan 200 µg/kg tek doz olarak aç karnına alınır (ör. 60 kg için 12 mg = 4 tablet).", de: "200 ug/kg KG als orale Einmalgabe nüchtern einnehmen (z. B. 12 mg = 4 Tabletten bei 60 kg KG).", en: "Take 200 ug/kg orally as a single dose on an empty stomach (e.g. 12 mg = 4 tablets for 60 kg)." },
          frequency: { tr: "Tek doz (nüks olursa tekrarlanabilir).", de: "Einmalgabe (bei Persistenz ggf. wiederholbar).", en: "Single dose (may repeat if persistent)." },
          duration: { tr: "1 gün (tek doz).", de: "1 Tag (Einmalgabe).", en: "1 day (single dose)." },
          cautions: { tr: "15 kg altında ve gebelikte kullanılmaz; Loa loa endemik bölgelerden gelenlerde ensefalopati riski dışlanmalıdır.", de: "Nicht unter 15 kg KG und in der Schwangerschaft; bei Aufenthalt in Loa-loa-Endemiegebieten Vorsicht.", en: "Do not use under 15 kg or in pregnancy; exercise caution in patients from Loa loa endemic regions." },
          refs: ["scabioral", "clm_rev"]
        }
      ],
      escalate: {
        tr: "Gebelik, < 15 kg çocuklar, sekonder bakteriyel selülit veya solunum semptomlarında (Löffler sendromu) enfeksiyon hastalıkları/pediatri uzmanına danış.[2]",
        de: "Bei Schwangerschaft, Kindern < 15 kg KG, Superinfektion oder pulmonalen Symptomen (Löffler-Syndrom) infektiologisch/pädiatrisch vorstellen.[2]",
        en: "Consult infectious diseases/paediatrics in pregnancy, children < 15 kg, secondary cellulitis, or pulmonary symptoms (Loffler syndrome).[2]"
      },
      sources: ["scabioral", "clm_rev"]
    },

    "2.20": {
      therapy: {
        tr: "Lentigo maligna (melanoma in situ) ve lentigo maligna melanomunda standart tedavi tam cerrahi eksizyon ve histopatolojik sınır kontrolüdür (yüzde anatomik/estetik koruma için mikrografik 3D histoloji tercih edilir).[1] Cerrahinin mümkün olmadığı seçilmiş lentigo maligna olgularında imikimod veya radyoterapi yalnızca uzman kurul kararıyla alternatif olabilir.[1]",
        de: "Bei Lentigo maligna und Lentigo-maligna-Melanom ist die vollständige chirurgische Exzision mit histopathologischer Schnittrandkontrolle Standard (im Gesicht häufig mikrographisch kontrolliert).[1] Nicht-chirurgische Alternativen (z. B. Imiquimod/Radiatio) nur in Ausnahmen durch Tumorboard.[1]",
        en: "Complete surgical excision with histopathological margin control (often micrographically controlled on the face) is standard for lentigo maligna and lentigo maligna melanoma.[1] Non-surgical alternatives (e.g. imiquimod or radiotherapy) are reserved for inoperable cases via tumour board.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Tüm şüpheli veya doğrulanmış lentigo maligna / melanom olgularını evreleme, sınır kontrollü eksizyon ve takip planlaması için dermato-onkolojik merkeze yönlendir.[1]",
        de: "Alle verdächtigen oder gesicherten Lentigo-maligna-/Melanom-Fälle an ein dermatoonkologisches Zentrum zur Exzision und Nachsorge überweisen.[1]",
        en: "Refer all suspected or confirmed lentigo maligna / melanoma cases to a dermato-oncology centre for margin-controlled excision and follow-up.[1]"
      },
      sources: ["lmm_gl"]
    }
  };

  for (const entry of Object.values(B3)) {
    entry.sources = entry.sources.map(key => S[key]);
    for (const item of entry.prescriptions) item.refs = item.refs.map(key => S[key]);
  }
  window.DOCUTIS_PRAXIS_TREATMENTS = Object.freeze(Object.assign({}, window.DOCUTIS_PRAXIS_TREATMENTS || {}, B3));
})();
