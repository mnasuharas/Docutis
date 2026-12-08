/* Praxis treatment blocks (Batch 1 of 4): chapters 1.1–1.26 (excluding 1.27 N/A and existing 1.6, 1.7, 1.16, 1.17, 1.23, 1.24).
   Loaded lazily after praxis-treatments.js and merged into window.DOCUTIS_PRAXIS_TREATMENTS.
   Every dose, frequency, duration, age limit, and contraindication is taken from the cited source.
   Educational draft, clinician review pending. Languages: Turkish (tr), German (de), English (en). */
(function () {
  "use strict";

  const S = {
    ecural: ["Fachinformation · Ecural 1 mg/g (Mometasonfuroat, Organon)", "https://www.organon.com/germany/wp-content/uploads/sites/38/2025/05/007691_73514_100_DL_ECURAL_229062.pdf"],
    cetirizin: ["Fachinformation · Cetirizin AbZ 10 mg", "https://info-patient.de/cetirizin-abz-10-mg-filmtabletten-173147/zusammenfassende-informationen"],
    epiduo: ["Fachinformation · Epiduo 0,1 % / 2,5 % (Adapalen / Benzoylperoxid)", "https://info-patient.de/epiduo-0-1procent-2-5procent-gel-176599/zusammenfassende-informationen"],
    skinoren: ["Fachinformation · Skinoren 20 % (Azelain)", "https://info-patient.de/skinoren-20procent-creme-187715/zusammenfassende-informationen"],
    acne_guideline: ["EuroGuiDerm Acne Guideline Update (JEADV 2026)", "https://pubmed.ncbi.nlm.nih.gov/41847993/"],
    solaraze: ["Fachinformation · Solaraze 3 % (Diclofenac)", "https://info-patient.de/solaraze-3procent-gel-187837/zusammenfassende-informationen"],
    tolak: ["Fachinformation · Tolak 40 mg/g (5-Fluorouracil)", "https://info-patient.de/tolak-189644/zusammenfassende-informationen"],
    ak_guideline: ["Actinic Keratosis Guideline (PubMed 37840404)", "https://pubmed.ncbi.nlm.nih.gov/37840404/"],
    minoxidil5: ["Fachinformation · Minoxidil 50 mg/ml", "https://info-patient.de/minoxidil-careforsons-fuer-maenner-50-mg-ml-loesung-zur-anwendung-auf-der-haut-kopfhaut-202103/zusammenfassende-informationen"],
    finasterid1: ["Fachinformation · Finasterid 1 mg", "https://info-patient.de/finasterid-1-a-pharma-1-mg-filmtabletten-177818/zusammenfassende-informationen"],
    aa_consensus: ["European Expert Consensus on Alopecia Areata (JEADV 2024)", "https://pubmed.ncbi.nlm.nih.gov/38169088/"],
    dermatop: ["Fachinformation · Dermatop 2,5 mg/g (Prednicarbat)", "https://info-patient.de/dermatop-creme-174932/zusammenfassende-informationen"],
    proctology_rev: ["Proctology / Anal Eczema Review (Dtsch Med Wochenschr 2023)", "https://pubmed.ncbi.nlm.nih.gov/36990121/"],
    aldara: ["Fachinformation · Aldara 5 % (Imiquimod)", "https://info-patient.de/aldara-101964/zusammenfassende-informationen"],
    veregen: ["Fachinformation · Veregen 10 % (Sinecatechine)", "https://info-patient.de/veregen-10procent-salbe-199780/zusammenfassende-informationen"],
    hand_eczema_gl: ["ESCD Guideline: Diagnosis, Prevention, and Treatment of Hand Eczema (2022)", "https://pubmed.ncbi.nlm.nih.gov/34971008/"],
    canesten: ["Fachinformation · Canesten 10 mg/g (Clotrimazol)", "https://info-patient.de/canesten-creme-172761/zusammenfassende-informationen"],
    aknemycin: ["Fachinformation · Aknemycin 20 mg/g (Erythromycin)", "https://info-patient.de/aknemycin-loesung-169036/zusammenfassende-informationen"],
    octenisept: ["Fachinformation · octenisept (Octenidin / Phenoxyethanol)", "https://info-patient.de/octenisept-183761/zusammenfassende-informationen"],
    cefadroxil: ["Fachinformation · Cefadroxil 1000 mg", "https://info-patient.de/cefadroxil-1-a-pharma-1000-mg-tabletten-173371/zusammenfassende-informationen"],
    ssti_gl: ["Skin and Soft Tissue Infections Management Guideline (2025)", "https://pubmed.ncbi.nlm.nih.gov/40434403/"],
    hfmd_rev: ["Current Status of Hand-Foot-and-Mouth Disease (J Biomed Sci 2023)", "https://pubmed.ncbi.nlm.nih.gov/36829162/"],
    axhidrox: ["Fachinformation · Axhidrox 2,2 mg (Glycopyrronium)", "https://info-patient.de/axhidrox-2-2-mg-hub-creme-201757/zusammenfassende-informationen"],
    hyperhidrosis_gl: ["AWMF S1 Guideline Primary Hyperhidrosis (PubMed 29989362)", "https://pubmed.ncbi.nlm.nih.gov/29989362/"],
    infectopyoderm: ["Fachinformation · InfectoPyoderm 20 mg/g (Mupirocin)", "https://info-patient.de/infectopyoderm-20-mg-g-salbe-180424/zusammenfassende-informationen"],
    impetigo_rev: ["Impetigo Treatment Overview (PubMed 25250996)", "https://pubmed.ncbi.nlm.nih.gov/25250996/"],
    volon: ["Fachinformation · Volon A 40 (Triamcinolonacetonid)", "https://info-patient.de/volon-a-40-191063/zusammenfassende-informationen"],
    scar_gl: ["AWMF S2k Guideline Pathological Scars (JDDG 2021)", "https://pubmed.ncbi.nlm.nih.gov/33015930/"],
    lsc_rev: ["Lichen Simplex Chronicus: Clinical Perspectives (Am J Clin Dermatol 2025)", "https://pubmed.ncbi.nlm.nih.gov/40855389/"],
    epidermoid_rev: ["Epidermoid Cyst Management Overview (PubMed 33854688)", "https://pubmed.ncbi.nlm.nih.gov/33854688/"],
    df_rev: ["Dermatofibroma Overview (PubMed 41282465)", "https://pubmed.ncbi.nlm.nih.gov/41282465/"],
    acro_rev: ["Acrochordon / Skin Tag Overview (PubMed 42616995)", "https://pubmed.ncbi.nlm.nih.gov/42616995/"],
    lentigo_rev: ["Solar Lentigines Treatment Overview (PubMed 40145274)", "https://pubmed.ncbi.nlm.nih.gov/40145274/"]
  };

  const B1 = {
    "1.1": {
      therapy: {
        tr: "Hafif ve orta papülopüstüler aknede topikal sabit kombinasyonlar (ör. adapalen + benzoil peroksit) veya azelaik asit ilk basamak seçeneklerdendir.[1][2][3] Sistemik antibiyotikler veya izotretinoin yalnızca orta-şiddetli ya da skar eğilimli olgularda kılavuza göre değerlendirilir.[3]",
        de: "Bei leichter bis mittelschwerer papulopustulöser Akne sind topische Fixkombinationen (z. B. Adapalen + Benzoylperoxid) oder Azelainsäure Erstlinienoptionen.[1][2][3] Systemische Antibiotika oder Isotretinoin werden nur bei mittelschwerer bis schwerer oder vernarbender Akne leitliniengerecht erwogen.[3]",
        en: "In mild-to-moderate papulopustular acne, topical fixed-dose combinations (e.g. adapalene + benzoyl peroxide) or azelaic acid are first-line options.[1][2][3] Systemic antibiotics or isotretinoin are reserved for moderate-to-severe or scarring disease according to guidelines.[3]"
      },
      prescriptions: [
        {
          substance: { tr: "Adapalen 0,1 % + Benzoil peroksit 2,5 % (jel)", de: "Adapalen 0,1 % + Benzoylperoxid 2,5 % (Gel)", en: "Adapalene 0.1% + benzoyl peroxide 2.5% (gel)" },
          product: "Adapalen 0,1 % / Benzoylperoxid 2,5 %",
          use: { tr: "Temizlenmiş ve kurulanmış akne alanlarına ince tabaka; göz ve dudak temasından kaçın.", de: "Dünn auf die gereinigten, trockenen Akneareale auftragen; Augen- und Lippenkontakt meiden.", en: "Apply as a thin film to cleansed, dry acne-affected areas; avoid contact with eyes and lips." },
          frequency: { tr: "Günde 1 kez akşamları.", de: "Einmal täglich abends.", en: "Once daily in the evening." },
          duration: { tr: "Düzenli kullanım; tahriş gelişirse nemlendirici ekle veya uygulamayı seyrekleştir (ör. gün aşırı).", de: "Regelmäßige Anwendung; bei Reizung nicht-komedogene Pflege ergänzen oder seltener (z. B. alle 2 Tage) anwenden.", en: "Regular use; if irritation occurs, add a non-comedogenic moisturiser or reduce frequency (e.g. every other day)." },
          cautions: { tr: "Gebelikte ve gebelik planlayan kadınlarda kontrendike. Güneş ve solaryumdan kaçın; kumaşları ağartabilir.", de: "Kontraindiziert in der Schwangerschaft und bei Kinderwunsch. Sonne/Solarium meiden; kann Textilien bleichen.", en: "Contraindicated in pregnancy and in women planning pregnancy. Avoid sun/sunbeds; may bleach fabrics." },
          refs: ["epiduo"]
        },
        {
          substance: { tr: "Azelaik asit %20 (krem)", de: "Azelainsäure 20 % (Creme)", en: "Azelaic acid 20% (cream)" },
          product: "Azelainsäure 20 %",
          use: { tr: "Temizlenmiş ve kurulanmış etkilenen alanlara hafifçe yedir (tüm yüz için yaklaşık 2,5 cm krem).", de: "Auf gereinigte, trockene Areale sanft einreiben (ca. 2,5 cm Creme für das gesamte Gesicht).", en: "Rub gently into cleansed, dry affected skin (about 2.5 cm of cream for the entire face)." },
          frequency: { tr: "Günde 2 kez (sabah ve akşam).", de: "Zweimal täglich (morgens und abends).", en: "Twice daily (morning and evening)." },
          duration: { tr: "Belirgin düzelme genellikle yaklaşık 4 hafta sonra başlar; en iyi etki için birkaç ay düzenli sürdür.", de: "Besserung meist nach etwa 4 Wochen; für optimale Wirkung über mehrere Monate regelmäßig anwenden.", en: "Noticeable improvement usually begins after about 4 weeks; continue regularly for several months for best effect." },
          cautions: { tr: "Göz, ağız ve mukozalarla temas ettirme; başlangıçta geçici yanma veya kızarıklık yapabilir.", de: "Kontakt mit Augen, Mund und Schleimhäuten vermeiden; anfangs vorübergehendes Brennen oder Rötung möglich.", en: "Avoid contact with eyes, mouth, and mucous membranes; transient burning or redness may occur initially." },
          refs: ["skinoren"]
        }
      ],
      escalate: {
        tr: "Nodülokistik, konglobata veya skar bırakan aknede sistemik izotretinoin ve dermatoloji uzmanı değerlendirmesi için yönlendir.[3]",
        de: "Bei nodulozystischer, konglobierter oder vernarbender Akne zur Prüfung von systemischem Isotretinoin fachärztlich überweisen.[3]",
        en: "Refer for specialist evaluation and consideration of systemic isotretinoin in nodulocystic, conglobate, or scarring acne.[3]"
      },
      sources: ["epiduo", "skinoren", "acne_guideline"]
    },

    "1.2": {
      therapy: {
        tr: "Tekil veya sınırlı aktinik keratozda kriyoterapi lezyon bazlı seçenektir; alan kanserizasyonunda diklofenak %3 jel veya 5-florourasil %4 (40 mg/g) krem gibi alan tedavileri uygulanır.[1][2][3]",
        de: "Bei einzelnen Läsionen ist die Kryotherapie eine läsionsgerichtete Option; bei Feldkanzerisierung kommen feldgerichtete Topika wie Diclofenac 3 % Gel oder 5-Fluorouracil 40 mg/g Creme infrage.[1][2][3]",
        en: "For isolated lesions, cryotherapy is a lesion-directed option; for field cancerisation, field-directed topicals such as diclofenac 3% gel or 5-fluorouracil 40 mg/g cream are used.[1][2][3]"
      },
      prescriptions: [
        {
          substance: { tr: "Diklofenak sodyum %3 (hiyalüronik asit jel)", de: "Diclofenac-Natrium 3 % (Gel)", en: "Diclofenac sodium 3% (gel)" },
          product: "Diclofenac 3 %",
          use: { tr: "5 × 5 cm lezyon alanına yaklaşık 0,5 g (bezelye büyüklüğünde) hafifçe sür; günlük toplam en fazla 8 g (en fazla 200 cm²).", de: "Ca. 0,5 g (erbsengroß) auf 5 × 5 cm Läsionsfläche leicht einreiben; maximal 8 g/Tag (bis 200 cm²).", en: "Rub gently (about 0.5 g, pea-sized, per 5 × 5 cm area); maximum daily dose 8 g (up to 200 cm²)." },
          frequency: { tr: "Günde 2 kez.", de: "Zweimal täglich.", en: "Twice daily." },
          duration: { tr: "Genellikle 60–90 gün.", de: "Normalerweise 60 bis 90 Tage.", en: "Normally 60 to 90 days." },
          cautions: { tr: "ASA/NSAI çapraz alerjisinde ve son trimester gebelikte kontrendike; güneşten korunma gerekir.", de: "Kontraindiziert bei ASS/NSAR-Kreuzreaktion und im letzten Schwangerschaftstrimenon; Sonnenschutz einhalten.", en: "Contraindicated in ASA/NSAID cross-hypersensitivity and third-trimester pregnancy; maintain sun protection." },
          refs: ["solaraze"]
        },
        {
          substance: { tr: "5-Fluorourasil 40 mg/g (krem)", de: "5-Fluorouracil 40 mg/g (Creme)", en: "5-Fluorouracil 40 mg/g (cream)" },
          product: "5-Fluorouracil 4 %",
          use: { tr: "Yüz, kulak veya saçlı derideki aktinik keratoz alanına ince tabaka halinde nazikçe masajla uygula; ardından elleri yıka.", de: "Dünn auf das gesamte betroffene Areal an Gesicht, Ohren oder Kopfhaut sanft einmassieren; danach Hände waschen.", en: "Massage thinly and evenly over the affected area of face, ears, or scalp; wash hands afterwards." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Genellikle 4 hafta (tolere edildiği ölçüde).", de: "In der Regel 4 Wochen (je nach Verträglichkeit).", en: "Usually 4 weeks (as tolerated)." },
          cautions: { tr: "Yer fıstığı/soya alerjisinde, gebelikte, emzirmede, DPD eksikliğinde ve brivudin/sorivudin ile birlikte kontrendike.", de: "Kontraindiziert bei Erdnuss-/Sojaallergie, Schwangerschaft, Stillzeit, DPD-Mangel sowie mit Brivudin/Sorivudin.", en: "Contraindicated in peanut/soy allergy, pregnancy, breastfeeding, DPD deficiency, and with brivudine/sorivudine." },
          refs: ["tolak"]
        }
      ],
      escalate: {
        tr: "Hızlı büyüyen, endüre, ülserleşen veya tedaviye yanıt vermeyen hiperkeratotik lezyonlarda invaziv skuamöz hücreli karsinomu dışlamak için biyopsi yap.[3]",
        de: "Bei rasch wachsenden, indurierten, ulzerierenden oder therapieresistenten Läsionen Biopsie zum Ausschluss eines invasiven Plattenepithelkarzinoms.[3]",
        en: "Biopsy rapidly growing, indurated, ulcerated, or treatment-refractory lesions to rule out invasive squamous cell carcinoma.[3]"
      },
      sources: ["solaraze", "tolak", "ak_guideline"]
    },

    "1.3": {
      therapy: {
        tr: "Erkek tipi androgenetik alopeside topikal minoksidil %5 (erkekler için) ve oral finasterid 1 mg/gün ruhsatlı standart seçeneklerdir; tedavi bırakılırsa etki aylar içinde geriler.[1][2]",
        de: "Bei androgenetischer Alopezie des Mannes sind topisches Minoxidil 5 % (für Männer) und orales Finasterid 1 mg/Tag zugelassene Standardoptionen; nach Absetzen bildet sich der Effekt zurück.[1][2]",
        en: "In male androgenetic alopecia, topical minoxidil 5% (men's formulation) and oral finasteride 1 mg/day are authorised standard options; gains regress within months if stopped.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Minoksidil 50 mg/ml (%5) saçlı deri solüsyonu (18–65 yaş erkek)", de: "Minoxidil 50 mg/ml (5 %) Lösung für Männer (18–65 Jahre)", en: "Minoxidil 50 mg/ml (5%) scalp solution (men aged 18–65)" },
          product: "Minoxidil 5 %",
          use: { tr: "Kuru saç ve saçlı deride etkilenen alanın ortasından başlayarak 1 ml (= 10 püskürtme) uygula.", de: "Auf trockenes Haar und trockene Kopfhaut 1 ml (= 10 Sprühstöße) von der Mitte des Areals ausgehend auftragen.", en: "Apply 1 ml (= 10 sprays) to dry hair and scalp starting from the centre of the affected area." },
          frequency: { tr: "Günde 2 kez (sabah ve akşam).", de: "Zweimal täglich (morgens und abends).", en: "Twice daily (morning and evening)." },
          duration: { tr: "Sürekli kullanım gerekir; ilk değerlendirme genellikle 3–4 ay sonra.", de: "Dauerhafte Anwendung erforderlich; erste Beurteilung meist nach 3–4 Monaten.", en: "Continuous use required; initial response is usually assessed after 3–4 months." },
          cautions: { tr: "Kadınlarda (bu %5 erkek formülasyonu), hipertansiyonda ve saçlı deri hastalığında kontrendike. Başlangıçta geçici dökülme artışı olabilir.", de: "Kontraindiziert bei Frauen (diese 5-%-Männer-Lösung), Hypertonie und Kopfhautläsionen. Anfangs vorübergehendes Shedding möglich.", en: "Contraindicated in women (this 5% men's formulation), hypertension, and scalp abnormalities. Temporary shedding may occur initially." },
          refs: ["minoxidil5"]
        },
        {
          substance: { tr: "Finasterid 1 mg (film kaplı tablet, yalnızca erkekler)", de: "Finasterid 1 mg (Filmtabletten, nur für Männer)", en: "Finasteride 1 mg (film-coated tablets, men only)" },
          product: "Finasterid 1 mg",
          use: { tr: "Aç veya tok karnına günde 1 tablet yutulur.", de: "1 Filmtablette täglich unabhängig von den Mahlzeiten einnehmen.", en: "Take 1 tablet daily with or without food." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Stabilizasyon için genellikle 3–6 ay; etkinin korunması için sürekli kullanım.", de: "Bis zur Stabilisierung meist 3–6 Monate; zur Erhaltung kontinuierliche Einnahme.", en: "Usually 3–6 months before stabilisation is seen; continuous use needed to maintain effect." },
          cautions: { tr: "Kadınlarda ve çocuklarda kontrendike; gebe kadınlar ezilmiş/kırılmış tabletlere dokunmamalıdır. Cinsel yan etkiler ve ruh hali değişiklikleri açısından izle.", de: "Bei Frauen und Kindern kontraindiziert; Schwangere dürfen zerbrochene Tabletten nicht berühren. Auf sexuelle Nebenwirkungen und Stimmungsänderungen achten.", en: "Contraindicated in women and children; pregnant women must not handle crushed or broken tablets. Monitor for sexual side effects and mood changes." },
          refs: ["finasterid1"]
        }
      ],
      escalate: {
        tr: "Kadınlarda ani yaygın dökülme, hiperandrojenizm bulguları veya skatrisyel alopesi şüphesinde dermatoloji uzmanı ve endokrinolojik değerlendirme için yönlendir.",
        de: "Bei Frauen mit akutem diffusem Haarausfall, Hyperandrogenismus oder Verdacht auf vernarbende Alopezie fachärztlich/endokrinologisch abklären.",
        en: "Refer women with sudden diffuse shedding, signs of hyperandrogenism, or suspected scarring alopecia for specialist/endocrine evaluation."
      },
      sources: ["minoxidil5", "finasterid1"]
    },

    "1.4": {
      therapy: {
        tr: "Sınırlı yama tarzı alopesi areatada güçlü topikal kortikosteroidler (ör. mometazon furoat) veya intralezyonel triamsinolon ilk basamak seçeneklerdendir.[1][2] Yaygın/şiddetli olgularda sistemik tedaviler (ör. JAK inhibitörleri) uzman merkezde değerlendirilir.[2]",
        de: "Bei begrenzter fleckförmiger Alopecia areata sind potente topische Glukokortikoide (z. B. Mometasonfuroat) oder intraläsionales Triamcinolon Erstlinienoptionen.[1][2] Bei ausgedehntem Befall werden Systemtherapien (z. B. JAK-Inhibitoren) fachärztlich geprüft.[2]",
        en: "For limited patchy alopecia areata, potent topical glucocorticoids (e.g. mometasone furoate) or intralesional triamcinolone are first-line options.[1][2] In extensive disease, systemic options (e.g. JAK inhibitors) are evaluated in specialist care.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g (solüsyon / krem)", de: "Mometasonfuroat 1 mg/g (Lösung / Creme)", en: "Mometasone furoate 1 mg/g (solution / cream)" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Saçlı derideki alopesik plaklara ince tabaka halinde uygula; gözle temas ettirme.", de: "Dünn auf die alopezischen Kopfhautareale auftragen; Augenkontakt vermeiden.", en: "Apply thinly to the alopecic scalp patches; avoid contact with the eyes." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "3 haftadan uzun kesintisiz uygulamadan kaçın; uzman kontrolünde aralıklı devam değerlendirilir.", de: "Ununterbrochene Anwendung über 3 Wochen vermeiden; weitere Intervalltherapie fachärztlich steuern.", en: "Avoid continuous use beyond 3 weeks; further interval therapy should be guided by a specialist." },
          cautions: { tr: "Saçlı deri enfeksiyonlarında kontrendike; uzun süreli kullanımda folikülit veya atrofi gelişebilir.", de: "Bei Kopfhautinfektionen kontraindiziert; bei längerer Anwendung Follikulitis oder Atrophie möglich.", en: "Contraindicated in scalp infections; prolonged use may cause folliculitis or atrophy." },
          refs: ["ecural"]
        }
      ],
      escalate: {
        tr: "Hızlı ilerleyen, totalis/universalis eğilimli, çocukluk çağı veya %50’nin üzerinde saçlı deri tutulumunda sistemik seçenekler (ör. JAK inhibitörleri) için dermatolojiye yönlendir.[2]",
        de: "Bei rascher Progression, Alopecia totalis/universalis, Kindern oder >50 % Kopfhautbefall zur Prüfung systemischer Optionen (z. B. JAK-Inhibitoren) überweisen.[2]",
        en: "Refer to dermatology for systemic evaluation (e.g. JAK inhibitors) in rapidly progressive disease, alopecia totalis/universalis, children, or >50% scalp involvement.[2]"
      },
      sources: ["ecural", "aa_consensus"]
    },

    "1.5": {
      therapy: {
        tr: "Anal egzamada temel yaklaşım nazik suyla temizlik, tahriş edici ıslak mendil/sabundan kaçınma, bariyer koruma ve kısa süreli hafif-orta güçlü topikal kortikosteroiddir (ör. prednikarbat); yüksek güçlü steroidler perianal kaşıntıda kontrendikedir.[1][2]",
        de: "Basis bei Analekzem sind schonende Reinigung mit Wasser, Meiden reizender Feuchttücher/Seifen, Barriereschutz und kurzfristig ein mildes bis mittelpotentes topisches Glukokortikoid (z. B. Prednicarbat); hochpotente Steroide sind bei perianalem Pruritus teils kontraindiziert.[1][2]",
        en: "Core management of anal eczema is gentle water cleansing, avoiding irritating wipes/soaps, barrier protection, and a short course of a mild-to-moderate topical glucocorticoid (e.g. prednicarbate); potent steroids such as mometasone are contraindicated in perianal pruritus.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Prednikarbat 2,5 mg/g (%0,25 krem)", de: "Prednicarbat 2,5 mg/g (Creme)", en: "Prednicarbate 2.5 mg/g (cream)" },
          product: "Prednicarbat 0,25 %",
          use: { tr: "Temiz ve kuru perianal deriye ince tabaka halinde sür.", de: "Dünn auf die gereinigte, trockene perianale Haut auftragen.", en: "Apply thinly to clean, dry perianal skin." },
          frequency: { tr: "Günde 1 kez (gerekirse günde 2 kez).", de: "1-mal täglich (bei Bedarf 2-mal täglich).", en: "Once daily (may increase to twice daily if needed)." },
          duration: { tr: "Kısa süreli; 4 haftadan uzun kesintisiz uygulamadan kaçın.", de: "Kurzfristig; ununterbrochene Anwendung über 4 Wochen vermeiden.", en: "Short-term; avoid continuous treatment longer than 4 weeks." },
          cautions: { tr: "Mantar (kandidiyazis), bakteriyel veya viral perianal enfeksiyonlarda tek başına kullanılmaz; gözden uzak tut.", de: "Bei mykotischen, bakteriellen oder viralen Perianalinfektionen nicht allein anwenden; Augenkontakt meiden.", en: "Do not use alone in fungal, bacterial, or viral perianal infections; keep away from eyes." },
          refs: ["dermatop"]
        }
      ],
      escalate: {
        tr: "2–4 haftada düzelmeyen, erode, kanamalı veya tek taraflı plaklarda proktolojik muayene ve ekstramammary Paget / Bowen hastalığını dışlamak için biyopsi düşün.[2]",
        de: "Bei fehlender Besserung nach 2–4 Wochen, Erosionen, Blutung oder einseitigen Plaques proktologische Abklärung und Biopsie (Ausschluss M. Paget / M. Bowen) veranlassen.[2]",
        en: "If there is no improvement after 2–4 weeks, or with erosions, bleeding, or unilateral plaques, arrange proctological assessment and consider biopsy to exclude extramammary Paget or Bowen disease.[2]"
      },
      sources: ["dermatop", "proctology_rev"]
    },

    "1.8": {
      therapy: {
        tr: "Dış anogenital siğillerde hasta tarafından uygulanan topikal imikimod %5 krem veya sinekateşin %10 merhem ya da hekim tarafından kriyoterapi/elektrokoter/cerrahi seçenektir.[1][2]",
        de: "Bei äußerlichen Feigwarzen stehen patientenapplizierte Topika wie Imiquimod 5 % Creme oder Sinecatechine 10 % Salbe sowie ärztliche Kryotherapie/Elektrokauter/Exzision zur Wahl.[1][2]",
        en: "For external anogenital warts, patient-applied topical imiquimod 5% cream or sinecatechins 10% ointment, or clinician-delivered cryotherapy/electrocautery/excision are options.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "İmikimod %5 (krem)", de: "Imiquimod 5 % (Creme)", en: "Imiquimod 5% (cream)" },
          product: "Imiquimod 5 %",
          use: { tr: "Yatmadan önce temizlenmiş siğillere ince tabaka sür; 6–10 saat sonra su ve hafif sabunla yıka.", de: "Vor dem Zubettgehen dünn auf die gereinigten Warzen auftragen; nach 6–10 Stunden mit Wasser und milder Seife abwaschen.", en: "Apply thinly to clean warts before bedtime; wash off with water and mild soap after 6–10 hours." },
          frequency: { tr: "Haftada 3 kez (ör. Pzt, Çar, Cum).", de: "Dreimal wöchentlich (z. B. Mo, Mi, Fr).", en: "Three times weekly (e.g. Mon, Wed, Fri)." },
          duration: { tr: "Görünür siğiller kaybolana kadar, en fazla 16 hafta.", de: "Bis zum Verschwinden der Warzen, maximal 16 Wochen.", en: "Until visible warts clear, for a maximum of 16 weeks." },
          cautions: { tr: "Sünnet derisi altında veya mukozalarda dikkat; lokal eritem/erozyon yapabilir; prezervatif/diyaframı zayıflatabilir.", de: "Vorsicht unter der Vorhaut und an Schleimhäuten; lokale Erytheme/Erosionen möglich; kann Kondome/Diaphragmen schädigen.", en: "Caution under foreskin and on mucosa; may cause local erythema/erosions and weaken condoms/diaphragms." },
          refs: ["aldara"]
        },
        {
          substance: { tr: "Sinekateşin (yeşil çay ekstresi) %10 (merhem)", de: "Sinecatechine 10 % (Salbe)", en: "Sinecatechins 10% (ointment)" },
          product: "Sinecatechine 10 %",
          use: { tr: "Tüm dış genital/perianal siğillere tek dozda en fazla 250 mg (~0,5 cm şerit; günlük en fazla 750 mg) sür; yıkama gerekmez.", de: "Bis zu 250 mg (ca. 0,5 cm Salbenstrang; max. 750 mg/Tag) auf alle äußeren Warzen auftragen; nicht abwaschen.", en: "Apply up to 250 mg (~0.5 cm strand; max 750 mg/day) to all external warts; do not wash off." },
          frequency: { tr: "Günde 3 kez.", de: "Dreimal täglich.", en: "Three times daily." },
          duration: { tr: "Tam iyileşmeye kadar, toplamda en fazla 16 hafta.", de: "Bis zur Abheilung, insgesamt maximal 16 Wochen.", en: "Until complete clearance, for a maximum of 16 weeks total." },
          cautions: { tr: "İntravajinal/intraanal kullanılmaz; prezervatifleri zayıflatabilir. Çocuk ve ergenlerde önerilmez.", de: "Nicht intravaginal/intraanal anwenden; kann Kondome schwächen. Für Kinder und Jugendliche nicht empfohlen.", en: "Not for intravaginal/intra-anal use; may weaken condoms. Not recommended in children and adolescents." },
          refs: ["veregen"]
        }
      ],
      escalate: {
        tr: "İmmünosüpresyon, dev/atipik lezyonlar, intraanal/servikal tutulum veya gebelikte uzman (dermatoloji/jinekoloji/proktoloji) değerlendirmesi ve biyopsi düşün.",
        de: "Bei Immunsuppression, atypischen/riesigen Läsionen, intraanalem/zervikalem Befall oder Schwangerschaft fachärztliche Abklärung und ggf. Biopsie.",
        en: "Refer for specialist evaluation and consider biopsy in immunosuppression, giant/atypical lesions, intra-anal/cervical involvement, or pregnancy."
      },
      sources: ["aldara", "veregen"]
    },

    "1.9": {
      therapy: {
        tr: "Tipik dermatofibrom benign bir fibröz nodüldür ve tıbbi tedavi gerektirmez; tanı netse güvence ve izlem yeterlidir. Ağrı, tekrarlayan travma veya tanısal şüphe varsa tam cerrahi eksizyon düşünülebilir (tıraş eksizyon nüks bırakabilir).",
        de: "Ein typisches Dermatofibrom ist benigne und bedarf keiner Therapie; bei eindeutigem Befund genügt Aufklärung. Bei Schmerzen, wiederholtem Trauma oder diagnostischer Unsicherheit kommt eine vollständige Exzision infrage.",
        en: "A typical dermatofibroma is a benign fibrous nodule requiring no treatment; reassurance is sufficient when classic. Complete surgical excision may be considered for pain, repeated trauma, or diagnostic uncertainty."
      },
      prescriptions: [],
      escalate: {
        tr: "Hızlı büyüme, atipik vasküler/pigmenter dermoskopi, 1,5 cm üzeri boyut veya dermatofibrosarkoma protuberans şüphesinde eksizyonel biyopsi için yönlendir.",
        de: "Bei raschem Wachstum, atypischer Dermatoskopie, Größe >1,5 cm oder Verdacht auf Dermatofibrosarcoma protuberans zur Exzisionsbiopsie überweisen.",
        en: "Refer for excisional biopsy if rapidly growing, dermoscopically atypical, >1.5 cm, or if dermatofibrosarcoma protuberans is suspected."
      },
      sources: ["df_rev"]
    },

    "1.10": {
      therapy: {
        tr: "Dizhidrotik el-ayak egzamasında sıkı bariyer bakımı ve tetikleyici kontrolüne ek olarak atakta güçlü topikal kortikosteroidler (ör. mometazon furoat) temel tedavidir.[1][2] Dirençli olgularda fototerapi veya sistemik seçenekler (ör. alitretinoin) kılavuza göre değerlendirilir.[2]",
        de: "Beim dyshidrotischen Hand-/Fußekzem sind neben konsequenter Basispflege und Triggerkarenz potente topische Glukokortikoide (z. B. Mometasonfuroat) im Schub Standard.[1][2] Bei Therapieresistenz kommen Phototherapie oder Systemtherapien (z. B. Alitretinoin) infrage.[2]",
        en: "In dyshidrotic hand/foot eczema, alongside barrier care and trigger avoidance, potent topical glucocorticoids (e.g. mometasone furoate) are standard flare therapy.[1][2] Phototherapy or systemic options (e.g. alitretinoin) are considered per guideline in refractory cases.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g (krem / merhem)", de: "Mometasonfuroat 1 mg/g (Creme / Salbe)", en: "Mometasone furoate 1 mg/g (cream / ointment)" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Etkilenen avuç içi/ayak tabanı veya parmak yanlarına ince tabaka; kuru-çatlak fazda merhem tercih edilir.", de: "Dünn auf betroffene Handflächen/Fußsohlen oder Fingerseiten auftragen; bei trockener, rissiger Haut Salbe bevorzugen.", en: "Apply thinly to affected palms/soles or finger sides; ointment is preferred for dry, fissured skin." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "3 haftadan uzun kesintisiz uygulamadan kaçın; iyileşince aralıklı veya daha zayıf steroide geç.", de: "Anwendung länger als 3 Wochen vermeiden; nach Besserung Intervalltherapie oder schwächeres Steroid.", en: "Avoid continuous use longer than 3 weeks; step down to interval therapy or a weaker steroid upon improvement." },
          cautions: { tr: "Tinea manuum/pedis mutlaka ekarte edilmelidir; mantar enfeksiyonunda kontrendike.", de: "Tinea manuum/pedis vorher ausschließen; bei Mykosen kontraindiziert.", en: "Exclude tinea manuum/pedis before starting; contraindicated in fungal infections." },
          refs: ["ecural"]
        }
      ],
      escalate: {
        tr: "Sık nükseden, kronik veya iş göremezlik yaratan olgularda yama testi (kontakt alerji), fototerapi veya sistemik tedavi için dermatolojiye yönlendir.[2]",
        de: "Bei häufigen Rezidiven, Chronifizierung oder Berufskrankheit-Verdacht Epikutantestung, Phototherapie oder Systemtherapie fachärztlich einleiten.[2]",
        en: "Refer to dermatology for patch testing, phototherapy, or systemic therapy in recurrent, chronic, or disabling hand/foot eczema.[2]"
      },
      sources: ["ecural", "hand_eczema_gl"]
    },

    "1.11": {
      therapy: {
        tr: "Epidermal kistlerin (aterom) ilaçla eritilmesi mümkün değildir; asemptomatik kistler izlenebilir.[1] İnfekte olmamış semptomatik kistlerde kapsülüyle birlikte tam cerrahi eksizyon küratiftir; akut apseleşmiş kistte ise önce insizyon ve drenaj, enflamasyon yatıştıktan sonra kapsül eksizyonu yapılır.[1]",
        de: "Epidermalzysten lassen sich medikamentös nicht auflösen; asymptomatische Zysten können belassen werden.[1] Bei nicht entzündeten symptomatischen Zysten ist die vollständige Exzision samt Kapsel kurativ; bei akuter Abszedierung erfolgen zunächst Inzision/Drainage und später die Kapselentfernung.[1]",
        en: "Epidermoid cysts cannot be resolved medically; asymptomatic cysts may be left alone.[1] Complete surgical excision including the cyst wall is curative for uninflamed symptomatic cysts; acutely abscessed cysts require incision and drainage first, followed by delayed capsule excision.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Hızlı büyüyen, fikse, derin yerleşimli veya atipik kitlelerde yumuşak doku tümörlerini dışlamak için cerrahi eksizyon ve histopatolojiye yönlendir.[1]",
        de: "Bei rasch wachsenden, fixierten, tief liegenden oder atypischen Befunden chirurgische Exzision mit Histopathologie veranlassen.[1]",
        en: "Refer for surgical excision and histopathology if rapidly enlarging, fixed, deep-seated, or atypical.[1]"
      },
      sources: ["epidermoid_rev"]
    },

    "1.12": {
      therapy: {
        tr: "Eritrazma (Corynebacterium minutissimum) kıvrım bölgelerinde lokal klotrimazol krem veya topikal eritromisin solüsyonla tedavi edilir; kıvrımların kuru tutulması nüksü azaltır.[1][2]",
        de: "Erythrasma (Corynebacterium minutissimum) wird in den Intertrigines mit topischem Clotrimazol (Creme) oder topischem Erythromycin (Lösung) behandelt; Trockenhalten der Falten senkt Rezidive.[1][2]",
        en: "Erythrasma (Corynebacterium minutissimum) in skin folds is treated with topical clotrimazole cream or topical erythromycin solution; keeping folds dry reduces recurrence.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Klotrimazol 10 mg/g (%1 krem)", de: "Clotrimazol 10 mg/g (Creme)", en: "Clotrimazole 10 mg/g (cream)" },
          product: "Clotrimazol 1 %",
          use: { tr: "Etkilenen kıvrım bölgesine el ayası büyüklüğünde alan için yaklaşık 0,5 cm krem ince tabaka halinde yedirilir.", de: "Ca. 0,5 cm Cremestrang für eine handtellergroße Fläche dünn auftragen und einreiben.", en: "Apply thinly and rub in about a 0.5 cm strand per palm-sized area." },
          frequency: { tr: "Günde 2–3 kez.", de: "2- bis 3-mal täglich.", en: "2 to 3 times daily." },
          duration: { tr: "Eritrazmada genel tedavi süresi 2–4 haftadır.", de: "Allgemeine Therapiedauer bei Erythrasma: 2 bis 4 Wochen.", en: "Usual treatment duration for erythrasma is 2 to 4 weeks." },
          cautions: { tr: "Benzil alkol içerebilir; aşırı duyarlılıkta kullanılmaz.", de: "Kann Benzylalkohol enthalten; bei Überempfindlichkeit kontraindiziert.", en: "May contain benzyl alcohol; contraindicated in hypersensitivity." },
          refs: ["canesten"]
        },
        {
          substance: { tr: "Eritromisin 20 mg/g (solüsyon)", de: "Erythromycin 20 mg/g (Lösung)", en: "Erythromycin 20 mg/g (solution)" },
          product: "Erythromycin 2 %",
          use: { tr: "Özel aplikatör ucuyla etkilenen deriye doğrudan uygulanır.", de: "Mit dem speziellen Applikator direkt auf die betroffene Haut auftragen.", en: "Apply directly to affected skin using the applicator bottle." },
          frequency: { tr: "Genellikle günde 2 kez.", de: "Im Allgemeinen zweimal täglich.", en: "Generally twice daily." },
          duration: { tr: "4–6 haftadan uzun sürmemelidir.", de: "Sollte nicht länger als 4–6 Wochen dauern.", en: "Treatment should not exceed 4 to 6 weeks." },
          cautions: { tr: "Makrolid aşırı duyarlılığında kontrendike; yanıcı alkol bazlı çözelti olduğundan ateşten uzak tut.", de: "Kontraindiziert bei Überempfindlichkeit; alkoholische Lösung von Flammen fernhalten.", en: "Contraindicated in hypersensitivity; flammable alcohol-based solution, keep away from flames." },
          refs: ["aknemycin"]
        }
      ],
      escalate: {
        tr: "Yaygın, dirençli veya diyabetik hastalarda Wood lambası doğrulaması ve kısa süreli oral makrolid seçeneği için dermatolojiye danış.",
        de: "Bei ausgedehntem, therapierefraktärem Befall oder Diabetes mellitus Wood-Licht-Kontrolle und ggf. kurzzeitige orale Makrolidtherapie prüfen.",
        en: "Consider specialist review, Wood's lamp confirmation, and short-course oral macrolide therapy in widespread, refractory, or diabetic cases."
      },
      sources: ["canesten", "aknemycin"]
    },

    "1.13": {
      therapy: {
        tr: "Fibroma molle (akrokordon) tamamen benign bir oluşumdur ve tıbbi tedavi gerektirmez. Sürtünme, takılma veya kozmetik rahatsızlık varsa makasla eksizyon, kriyoterapi veya elektrokoter yapılabilir.",
        de: "Fibroma molle (Akrochordon) ist vollständig benigne und nicht behandlungsbedürftig. Bei mechanischer Irritation oder auf Wunsch sind Scherenschlag-Exzision, Kryotherapie oder Elektrokauterisation möglich.",
        en: "Fibroma molle (acrochordon / skin tag) is completely benign and requires no treatment. If irritated by friction or desired cosmetically, snip excision, cryotherapy, or electrocautery may be performed."
      },
      prescriptions: [],
      escalate: {
        tr: "Torsiyon/nekroz gelişirse basit eksizyon uygulanır; tipik akrokordondan farklı sert, hızla büyüyen veya pigmente lezyonlarda histopatoloji gönder.",
        de: "Bei Torsion/Nekrose einfache Abtragung; bei atypischen, derben, rasch wachsenden oder pigmentierten Läsionen Histopathologie veranlassen.",
        en: "Perform simple removal if torsed/necrotic; submit for histopathology if firm, rapidly growing, pigmented, or atypical."
      },
      sources: ["acro_rev"]
    },

    "1.14": {
      therapy: {
        tr: "Basit yüzeyel folikülitte antiseptik yıkama (ör. oktenidin) yeterlidir.[1][3] Dalgalanan (flüktüan) fronkülde temel tedavi insizyon ve drenajdır; karbonkül, orta yüz yerleşimi, selülit veya sistemik bulgularda oral antistafilokokal antibiyotik (ör. sefadroksil) eklenir.[2][3]",
        de: "Bei unkomplizierter Follikulitis genügen antiseptische Maßnahmen (z. B. Octenidin).[1][3] Beim fluktuierenden Furunkel ist die Inzision und Drainage zentral; bei Karbunkel, Gesichtszentrum, Begleitphlegmone oder Fieber zusätzlich systemische Antibiose (z. B. Cefadroxil).[2][3]",
        en: "In simple folliculitis, topical antiseptics (e.g. octenidine) suffice.[1][3] Incision and drainage is the cornerstone for a fluctuant furuncle; add systemic antistaphylococcal antibiotics (e.g. cefadroxil) for carbuncles, central-face lesions, surrounding cellulitis, or fever.[2][3]"
      },
      prescriptions: [
        {
          substance: { tr: "Oktenidin dihidroklorür + Fenoksietanol (solüsyon)", de: "Octenidindihydrochlorid + Phenoxyethanol (Lösung)", en: "Octenidine dihydrochloride + phenoxyethanol (solution)" },
          product: "Octenidin / Phenoxyethanol",
          use: { tr: "Yalnızca yüzeyel uygulama: ilaca batırılmış gazlı bezle alanı tamamen ıslat; asla şırıngayla derin dokuya zerk etme.", de: "Nur oberflächlich anwenden: Areal mit getränktem Tupfer vollständig benetzen; niemals mittels Spritze ins tiefe Gewebe einbringen.", en: "Superficial use only: wet the area thoroughly with soaked swabs; never inject into deep tissue." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Yüzeyel lezyon yatışana kadar kısa süreli.", de: "Kurzfristig bis zum Abklingen der oberflächlichen Läsion.", en: "Short-term until superficial lesions settle." },
          cautions: { tr: "Kulak zarı, mesane ve karın boşluğu irrigasyonunda kontrendike.", de: "Nicht am Trommelfell sowie nicht zur Spülung von Harnblase oder Bauchhöhle anwenden.", en: "Contraindicated on the eardrum and for bladder or abdominal cavity irrigation." },
          refs: ["octenisept"]
        },
        {
          substance: { tr: "Sefadroksil 1000 mg (tablet; > 40 kg yetişkin/ergen)", de: "Cefadroxil 1000 mg (Tabletten; > 40 kg)", en: "Cefadroxil 1000 mg (tablets; > 40 kg)" },
          product: "Cefadroxil",
          use: { tr: "Komplike fronkül/karbonkülde drenaja ek olarak ağızdan alınır (çocuk ≥ 35 kg: 30–50 mg/kg/gün).", de: "Bei kompliziertem Furunkel/Karbunkel zusätzlich zur Drainage oral einnehmen (Kinder ≥ 35 kg: 30–50 mg/kg KG/Tag).", en: "Oral adjunct to drainage in complicated furuncle/carbuncle (children ≥ 35 kg: 30–50 mg/kg/day)." },
          frequency: { tr: "Günde 2 kez 1000 mg (ağır enfeksiyonda günde 3–4 g’a çıkılabilir).", de: "2-mal täglich 1000 mg (bei schwerer Infektion Steigerung auf 3–4 g/Tag möglich).", en: "1000 mg twice daily (may increase to 3–4 g/day in severe infection)." },
          duration: { tr: "Klinik yanıta ve kılavuza göre genellikle 5–7 gün.", de: "Je nach klinischem Verlauf leitliniengerecht meist 5–7 Tage.", en: "Usually 5–7 days depending on clinical response." },
          cautions: { tr: "Sefalosporin veya ağır beta-laktam alerjisinde kontrendike; böbrek yetmezliğinde doz ayarlanır.", de: "Kontraindiziert bei Cephalosporin- oder schwerer Betalaktam-Allergie; Dosisanpassung bei Niereninsuffizienz.", en: "Contraindicated in cephalosporin or severe beta-lactam allergy; adjust dose in renal impairment." },
          refs: ["cefadroxil"]
        }
      ],
      escalate: {
        tr: "Orta yüz (üst dudak/burun) fronkülü, yüksek ateş, hızla yayılan flegmon veya MRSA şüphesinde acil cerrahi/hastane değerlendirmesi yap.[3]",
        de: "Bei Furunkeln im Gesichtszentrum (Oberlippe/Nase), Fieber, rasch fortschreitender Phlegmone oder MRSA-Verdacht umgehend stationäre/chirurgische Abklärung.",
        en: "Urgently refer central-face (upper lip/nose) furuncles, fever, rapidly spreading cellulitis, or suspected MRSA."
      },
      sources: ["octenisept", "cefadroxil", "ssti_gl"]
    },

    "1.15": {
      therapy: {
        tr: "El-ayak-ağız hastalığı kendini sınırlayan viral bir enfeksiyondur (sıklıkla Coxsackievirus); özgül antiviral tedavi yoktur.[1] Yönetim yeterli sıvı alımı, ağrı/ateş için destekleyici analjezi ve ikincil bakteriyel enfeksiyon açısından izlemden ibarettir.[1]",
        de: "Die Hand-Fuß-Mund-Krankheit ist eine selbstlimitierende Virusinfektion ohne spezifische antivirale Therapie.[1] Die Behandlung besteht aus ausreichender Flüssigkeitszufuhr, symptomatischer Analgesie/Antipyrese und Kontrolle auf Superinfektion.[1]",
        en: "Hand-foot-and-mouth disease is a self-limiting viral illness with no specific antiviral therapy.[1] Management consists of adequate hydration, supportive analgesia/antipyresis, and monitoring for secondary bacterial infection.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Ağız içi ağrı nedeniyle sıvı alamama (dehidratasyon), yüksek ateşin sürmesi, letarji veya nörolojik/kardiyopulmoner belirtilerde acil pediatrik değerlendirme gerekir.[1]",
        de: "Bei Trinkverweigerung/Dehydratation, anhaltend hohem Fieber, Lethargie oder neurologischen/kardiopulmonalen Warnzeichen umgehend pädiatrisch vorstellen.[1]",
        en: "Urgent paediatric evaluation is required for poor oral intake/dehydration, persistent high fever, lethargy, or neurological/cardiopulmonary warning signs.[1]"
      },
      sources: ["hfmd_rev"]
    },

    "1.18": {
      therapy: {
        tr: "Primer fokal hiperhidrozda ilk basamak topikal alüminyum tuzlarıdır; ağır primer aksiller hiperhidrozda topikal glikopironyum bromür %1 krem ruhsatlıdır.[1][2] El-ayak tutulumunda musluk suyu iyontoforezi, aksillada botulinum toksin A enjeksiyonu sonraki basamaklardır.[2]",
        de: "Bei primärer fokaler Hyperhidrose sind topische Aluminiumsalze Erstlinie; bei schwerer primärer axillärer Hyperhidrose ist Glycopyrroniumbromid-Creme zugelassen.[1][2] Bei palmoplantarem Befall folgt Leitungswasser-Iontophorese, axillär Botulinumtoxin A.[2]",
        en: "In primary focal hyperhidrosis, topical aluminium salts are first-line; for severe primary axillary hyperhidrosis, topical glycopyrronium bromide cream is authorised.[1][2] Tap-water iontophoresis (palmoplantar) or botulinum toxin A (axillary) are next-line options.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Glikopironyum bromür 2,2 mg/basım (krem, aksiller)", de: "Glycopyrroniumbromid 2,2 mg/Hub (Creme, axillär)", en: "Glycopyrronium bromide 2.2 mg/actuation (cream, axillary)" },
          product: "Glycopyrroniumbromid 1 %",
          use: { tr: "Yalnızca koltuk altına uygulanır: her aksillaya pompa 2 kez tam basılarak (540 mg krem = 4,4 mg glikopironyum) sürülür; sonra elleri yıka.", de: "Nur axillär anwenden: zwei volle Pumpenhübe pro Achselhöhle (= 540 mg Creme bzw. 4,4 mg Glycopyrronium) auftragen; danach Hände waschen.", en: "For axillary use only: apply two full pump actuations per axilla (= 540 mg cream / 4.4 mg glycopyrronium); wash hands afterwards." },
          frequency: { tr: "İlk 4 hafta günde 1 kez (tercihen akşam); ardından haftada en az 2 kez olacak şekilde azaltılabilir.", de: "In den ersten 4 Wochen einmal täglich (vorzugsweise abends); danach Reduktion auf mindestens zweimal wöchentlich möglich.", en: "Once daily for the first 4 weeks (preferably evening); may then be reduced to at least twice weekly." },
          duration: { tr: "Klinik yanıta göre idame.", de: "Erhaltungstherapie je nach klinischem Ansprechen.", en: "Maintenance according to clinical response." },
          cautions: { tr: "Glokom, paralitik ileus, miyastenia gravis veya ağır ülseratif kolitte kontrendike; gözle temas ettirme (midriyazis/bulanık görme).", de: "Kontraindiziert bei Glaukom, paralytischem Ileus, Myasthenia gravis oder schwerer Colitis ulcerosa; Augenkontakt meiden.", en: "Contraindicated in glaucoma, paralytic ileus, myasthenia gravis, or severe ulcerative colitis; avoid eye contact." },
          refs: ["axhidrox"]
        }
      ],
      escalate: {
        tr: "Gece terlemesi, kilo kaybı veya ani başlangıçlı jeneralize terlemede sekonder nedenleri (tiroid, enfeksiyon, malignite) dışla; dirençli olgularda botulinum toksini için yönlendir.[2]",
        de: "Bei Nachtschweiß, Gewichtsverlust oder generalisiertem Schwitzen sekundäre Ursachen ausschließen; bei Therapieresistenz Botulinumtoxin A erwägen.[2]",
        en: "Exclude secondary causes in night sweats, weight loss, or generalised sweating; refer for botulinum toxin A in refractory cases.[2]"
      },
      sources: ["axhidrox", "hyperhidrosis_gl"]
    },

    "1.19": {
      therapy: {
        tr: "Sınırlı non-büllöz impetigoda topikal mupirosin %2 merhem (veya fusidik asit) standarttır; kabuklar nazikçe yumuşatılarak temizlenir.[1][2] Yaygın, büllöz veya sistemik bulgulu olgularda oral antistafilokokal/antistreptokokal antibiyotik (ör. sefadroksil) verilir.[2][3]",
        de: "Bei begrenzter nicht-bullöser Impetigo ist topisches Mupirocin 2 % Salbe (oder Fusidinsäure) Standard; Krusten werden schonend gelöst.[1][2] Bei ausgedehntem oder bullösem Befall erfolgt eine orale Antibiose (z. B. Cefadroxil).[2][3]",
        en: "For localised non-bullous impetigo, topical mupirocin 2% ointment (or fusidic acid) is standard alongside gentle crust removal.[1][2] Extensive, bullous, or systemically unwell cases require oral antibiotics (e.g. cefadroxil).[2][3]"
      },
      prescriptions: [
        {
          substance: { tr: "Mupirosin 20 mg/g (%2 merhem; 4 haftalıktan büyük bebek ve erişkin)", de: "Mupirocin 20 mg/g (Salbe; ab 4. Lebenswoche)", en: "Mupirocin 20 mg/g (ointment; aged ≥ 4 weeks)" },
          product: "Mupirocin 2 %",
          use: { tr: "Etkilenen deri alanlarına sürülür; istenirse gazlı bez/oklüzyonla kapatılabilir.", de: "Auf die betroffenen Hautpartien auftragen; bei Bedarf mit Wundverband abdecken.", en: "Apply to the affected skin areas; may be covered with a dressing if desired." },
          frequency: { tr: "Günde 2–3 kez.", de: "2- bis 3-mal täglich.", en: "2 to 3 times daily." },
          duration: { tr: "10 günden uzun kullanılmamalıdır.", de: "Nicht länger als 10 Tage anwenden.", en: "Do not use for longer than 10 days." },
          cautions: { tr: "Gözde veya burun içinde kullanılmaz; 4 haftalıktan küçük yenidoğanlarda veri yetersizdir.", de: "Nicht am Auge oder in der Nase anwenden; bei Neugeborenen bis zur 4. Lebenswoche keine ausreichenden Daten.", en: "Not for ophthalmic or intranasal use; insufficient data in neonates under 4 weeks of age." },
          refs: ["infectopyoderm"]
        }
      ],
      escalate: {
        tr: "Büllöz impetigo, ateş, yaygın lezyonlar veya 3–5 günde yanıt alınamamasında oral antibiyotiğe geç ve SSSS/MRSA olasılığını değerlendir.[2]",
        de: "Bei bullöser Impetigo, Fieber, ausgedehntem Befall oder fehlendem Ansprechen nach 3–5 Tagen auf orale Antibiose umstellen und SSSS/MRSA prüfen.[2]",
        en: "Switch to oral antibiotics and assess for SSSS or MRSA in bullous impetigo, fever, widespread lesions, or no response after 3–5 days.[2]"
      },
      sources: ["infectopyoderm", "impetigo_rev", "cefadroxil"]
    },

    "1.20": {
      therapy: {
        tr: "Lokal böcek sokması reaksiyonunda soğuk uygulama, şiddetli kaşıntı/ödemde kısa süreli topikal kortikosteroid (ör. mometazon furoat) ve gerekirse oral H1-antihistaminik (ör. setirizin) kullanılır.[1][2]",
        de: "Bei lokaler Insektenstichreaktion erfolgen Kühlung sowie bei starkem Juckreiz/Ödem kurzfristig ein topisches Glukokortikoid (z. B. Mometasonfuroat) und ggf. ein orales H1-Antihistaminikum (z. B. Cetirizin).[1][2]",
        en: "Local insect bite reactions are managed with cooling, plus a short course of a topical glucocorticoid (e.g. mometasone furoate) and/or an oral H1-antihistamine (e.g. cetirizine) for marked pruritus or swelling.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Setirizin dihidroklorür 10 mg (film kaplı tablet)", de: "Cetirizindihydrochlorid 10 mg (Filmtabletten)", en: "Cetirizine dihydrochloride 10 mg (film-coated tablets)" },
          product: "Cetirizin 10 mg",
          use: { tr: "12 yaş ve üzeri erişkin/ergenlerde ağızdan 1 tablet (6–12 yaş: günde 2 kez 5 mg).", de: "Erwachsene und Jugendliche ab 12 Jahren: 1 Tablette oral (6–12 Jahre: 2-mal täglich 5 mg).", en: "Adults and adolescents ≥ 12 years: 1 tablet orally (ages 6–12: 5 mg twice daily)." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Kaşıntı ve ödem gerileyene kadar kısa süreli.", de: "Kurzfristig bis zum Abklingen von Pruritus und Schwellung.", en: "Short-term until pruritus and swelling resolve." },
          cautions: { tr: "Böbrek fonksiyonuna göre doz: eGFR 30–<60 günde 1 kez 5 mg; 15–<30 iki günde bir 5 mg; <15 (diyaliz) kontrendike.", de: "Dosis nach Nierenfunktion: eGFR 30–<60 einmal täglich 5 mg; 15–<30 alle 2 Tage 5 mg; <15 (dialysepflichtig) kontraindiziert.", en: "Adjust dose for renal function: eGFR 30–<60: 5 mg once daily; 15–<30: 5 mg every 2 days; <15 (requiring dialysis): contraindicated." },
          refs: ["cetirizin"]
        },
        {
          substance: { tr: "Mometazon furoat 1 mg/g (krem)", de: "Mometasonfuroat 1 mg/g (Creme)", en: "Mometasone furoate 1 mg/g (cream)" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "İnflamatuvar sokma odağına ince tabaka halinde sür.", de: "Dünn auf die entzündliche Stichreaktion auftragen.", en: "Apply thinly to the inflamed bite site." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Kısa süreli (birkaç gün; 3 haftayı aşma; yüzde en fazla 5 gün).", de: "Kurzfristig für wenige Tage (max. 3 Wochen; im Gesicht höchstens 5 Tage).", en: "Short-term for a few days (avoid > 3 weeks; face max 5 days)." },
          cautions: { tr: "Sekonder bakteriyel enfeksiyon varsa tek başına steroid uygulanmaz.", de: "Bei sekundärer bakterieller Infektion nicht allein anwenden.", en: "Do not use alone if secondary bacterial infection is present." },
          refs: ["ecural"]
        }
      ],
      escalate: {
        tr: "Yaygın ürtiker, nefes darlığı, yutma güçlüğü veya baş dönmesi varsa anafilaksi olarak acil müdahale et; arı/yaban arısı sistemik reaksiyonunda allerji uzmanı değerlendirmesi planla.",
        de: "Bei generalisierter Urtikaria, Atemnot, Schluckbeschwerden oder Schwindel sofortige Anaphylaxie-Notfalltherapie und allergologische Abklärung.",
        en: "Treat generalised urticaria, dyspnoea, dysphagia, or dizziness as anaphylaxis immediately; refer systemic Hymenoptera reactions for allergy work-up."
      },
      sources: ["cetirizin", "ecural"]
    },

    "1.21": {
      therapy: {
        tr: "Hipertrofik skar ve keloidde erken dönemde silikon jel/tabaka ve basınç tedavisi; aktif kalın lezyonlarda intralezyonel triamsinolon asetonid (sıklıkla kriyoterapi ile kombine) standart ilk basamak yaklaşımdır.[1][2]",
        de: "Bei hypertrophen Narben und Keloiden werden Silikongele/-folien und Kompression eingesetzt; bei aktiven verdickten Narben ist intraläsionales Triamcinolonacetonid (oft kombiniert mit Kryotherapie) Standard.[1][2]",
        en: "For hypertrophic scars and keloids, silicone gels/sheets and pressure therapy are used; for active thickened lesions, intralesional triamcinolone acetonide (often combined with cryotherapy) is standard first-line therapy.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Triamsinolon asetonid (intrafokal/sublezyonel süspansiyon; hekim uygulaması)", de: "Triamcinolonacetonid (intraläsionale Injektion; ärztliche Anwendung)", en: "Triamcinolone acetonide (intralesional suspension; clinician-administered)" },
          product: "Triamcinolonacetonid",
          use: { tr: "Skar dokusu içine (sublezyonel) ince iğneyle enjekte edilir; konsantrasyon ve hacim lezyon kalınlığına ve kılavuza göre ayarlanır.", de: "Streng intraläsional in das Narbengewebe injizieren; Konzentration und Volumen gemäß Leitlinie und Läsionsdicke anpassen.", en: "Inject strictly intralesionally into scar tissue; adjust concentration and volume to lesion thickness per guideline." },
          frequency: { tr: "Kılavuza göre genellikle 3–4 haftalık aralıklarla tekrarlanır.", de: "Gemäß Leitlinie meist alle 3–4 Wochen wiederholen.", en: "Usually repeated every 3–4 weeks per guideline." },
          duration: { tr: "Lezyon düzleşip semptomlar (kaşıntı/ağrı) yatışana kadar birkaç seans.", de: "Mehrere Sitzungen bis zur Abflachung und Beschwerdelinderung.", en: "Multiple sessions until flattening and symptom relief." },
          cautions: { tr: "Deri atrofisi, telenjiektazi ve hipopigmentasyon riski; çevre sağlıklı yağ dokusuna taşırılmamalıdır.", de: "Risiko für Hautatrophie, Teleangiektasien und Hypopigmentierung; nicht in gesundes Subkutangewebe injizieren.", en: "Risk of skin atrophy, telangiectasia, and hypopigmentation; avoid injecting into surrounding healthy subcutis." },
          refs: ["volon", "scar_gl"]
        }
      ],
      escalate: {
        tr: "Tek başına eksizyon keloidlerde yüksek nüks riski taşır; cerrahi düşünülüyorsa mutlaka adjuvan tedavi (intrafokal steroid, basınç veya radyoterapi) planlayan uzman merkeze yönlendir.[2]",
        de: "Alleinige Exzision hat bei Keloiden ein hohes Rezidivrisiko; bei OP-Wunsch an ein Zentrum mit adjuvanter Therapie (Steroid, Kompression oder Radiatio) überweisen.[2]",
        en: "Excision alone carries a high recurrence rate in keloids; refer surgical candidates to a specialist centre combining adjuvant therapy.[2]"
      },
      sources: ["volon", "scar_gl"]
    },

    "1.22": {
      therapy: {
        tr: "Keratozis pilaris zararsız bir foliküler keratinizasyon varyantıdır; sert keselemeden kaçınmak ve üre veya laktik/salisilik asit içeren nazik nemlendiricilerle düzenli bakım görünümü yumuşatabilir. İlaçla kalıcı kür sağlanmaz.",
        de: "Keratosis pilaris ist eine harmlose follikuläre Verhornungsstörung; sanfte rückfettende Basispflege (z. B. mit Harnstoff oder Milch-/Salicylsäure) ohne starkes Rubbeln kann das Hautbild glätten. Eine dauerhafte Heilung ist nicht erforderlich.",
        en: "Keratosis pilaris is a harmless follicular keratinisation variant; gentle emollients (e.g. containing urea, lactic acid, or salicylic acid) and avoiding harsh scrubbing can soften roughness. No curative drug therapy is needed."
      },
      prescriptions: [],
      escalate: {
        tr: "Kaş/yanak tutulumu ile birlikte foliküler atrofi (ulerythema ophryogenes) veya belirgin inflamasyon varsa dermatolojiye yönlendir.",
        de: "Bei Beteiligung von Augenbrauen/Wangen mit follikulärer Atrophie (Ulerythema ophryogenes) oder starker Entzündung fachärztlich vorstellen.",
        en: "Refer to dermatology if eyebrow/cheek involvement shows follicular atrophy (ulerythema ophryogenes) or marked inflammation."
      },
      sources: ["lsc_rev"]
    },

    "1.25": {
      therapy: {
        tr: "Solar lentigo benign bir güneş lekesidir; tıbbi tedavi gerektirmez ve temel önlem düzenli güneşten korunmadır.[1] Kozmetik nedenle hafif kriyoterapi veya pigment lazerleri uygulanmadan önce lentigo maligna mutlaka dermoskopi ile dışlanmalıdır.[1]",
        de: "Lentigo solaris ist benigne und medizinisch nicht behandlungsbedürftig; Basis ist konsequenter Sonnenschutz.[1] Vor einer kosmetischen Kryo- oder Lasertherapie muss eine Lentigo maligna dermatoskopisch sicher ausgeschlossen werden.[1]",
        en: "Solar lentigo is a benign sun-induced macule requiring no medical treatment; regular sun protection is key.[1] Before any cosmetic cryotherapy or pigment laser, lentigo maligna must be carefully excluded by dermoscopy.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Asimetrik foliküler pigmentasyon, gri noktalar/halkalar, romboid yapılar veya değişim öyküsü varsa asla körlemesine yakma/lazer yapma; lentigo maligna dışlamak için biyopsi yap.",
        de: "Bei asymmetrischen Follikelöffnungen, grauen Punkten/Kreisen, Rhomboiden oder Veränderung niemals blind lasern/vereisen; Biopsie zum Ausschluss einer Lentigo maligna.",
        en: "Never ablate or laser lesions with asymmetric follicular pigmentation, grey dots/circles, rhomboids, or history of change; biopsy to exclude lentigo maligna."
      },
      sources: ["lentigo_rev"]
    },

    "1.26": {
      therapy: {
        tr: "Liken simpleks kronikusta amaç kaşıntı-kaşıma döngüsünü kırmaktır: güçlü topikal kortikosteroidler (ör. mometazon furoat; kalın plaklarda kısa süreli oklüzyon altında veya merhem formunda) ve nemlendirici bakım ilk basamaktır.[1][2]",
        de: "Bei Lichen simplex chronicus steht die Durchbrechung des Juckreiz-Kratz-Zirkels im Vordergrund: potente topische Glukokortikoide (z. B. Mometasonfuroat, bei dicken Plaques als Salbe oder kurzzeitig okklusiv) plus Basispflege sind Erstlinie.[1][2]",
        en: "In lichen simplex chronicus, breaking the itch–scratch cycle is central: potent topical glucocorticoids (e.g. mometasone furoate, as ointment or under short-term occlusion for thick plaques) plus emollients are first-line.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g (merhem)", de: "Mometasonfuroat 1 mg/g (Salbe)", en: "Mometasone furoate 1 mg/g (ointment)" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Likenifiye kalın plağa ince tabaka halinde sür; kaşımayı önlemek için bariyer örtü/flaster düşünülebilir.", de: "Dünn auf die lichenifizierte Plaque auftragen; zum Schutz vor Kratzen ggf. kurzfristig abdecken.", en: "Apply thinly to the lichenified plaque; a protective dressing may help prevent scratching." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "3 haftadan uzun kesintisiz uygulamadan kaçın; yüz/genitalde en fazla 5 gün (perianal/genital kaşıntıda kontrendike).", de: "Länger als 3 Wochen vermeiden; im Gesicht höchstens 5 Tage (bei perianalem/genitalem Pruritus kontraindiziert).", en: "Avoid continuous use > 3 weeks; face max 5 days (contraindicated in perianal/genital pruritus)." },
          cautions: { tr: "Genital/perianal kaşıntıda ve enfekte ekskoriasyonlarda tek başına uygulanmaz.", de: "Bei perianalem/genitalem Pruritus und superinfizierten Exkoriationen nicht anwenden.", en: "Contraindicated in perianal/genital pruritus and untreated superinfected excoriations." },
          refs: ["ecural"]
        }
      ],
      escalate: {
        tr: "3 haftalık tedaviye yanıt vermeyen veya ülsere/nodüler plaklarda skuamöz hücreli karsinom veya mikozis fungoidesi dışlamak için biyopsi ve dermatoloji değerlendirmesi gerekir.[2]",
        de: "Bei fehlendem Ansprechen nach 3 Wochen oder ulzerierten/nodulären Plaques Biopsie zum Ausschluss von Plattenepithelkarzinom oder Mycosis fungoides.[2]",
        en: "If unresponsive after 3 weeks or if ulcerated/nodular, perform biopsy to exclude squamous cell carcinoma or mycosis fungoides.[2]"
      },
      sources: ["ecural", "lsc_rev"]
    }
  };

  for (const entry of Object.values(B1)) {
    entry.sources = entry.sources.map(key => S[key]);
    for (const item of entry.prescriptions) item.refs = item.refs.map(key => S[key]);
  }
  window.DOCUTIS_PRAXIS_TREATMENTS = Object.freeze(Object.assign({}, window.DOCUTIS_PRAXIS_TREATMENTS || {}, B1));
})();
