/* Praxis treatment blocks (Batch 2 of 4): chapters 1.28–1.53 (excluding existing 1.37, 1.39, 1.41, 1.43, 1.48, 1.49).
   Loaded lazily after praxis-treatments-b1.js and merged into window.DOCUTIS_PRAXIS_TREATMENTS.
   Every dose, frequency, duration, age limit, and contraindication is taken from the cited source.
   Educational draft, clinician review pending. Languages: Turkish (tr), German (de), English (en). */
(function () {
  "use strict";

  const S = {
    ecural: ["Fachinformation · Ecural 1 mg/g (Mometasonfuroat, Organon)", "https://www.organon.com/germany/wp-content/uploads/sites/38/2025/05/007691_73514_100_DL_ECURAL_229062.pdf"],
    protopic: ["Fachinformation · Protopic 0,1 % (Tacrolimus)", "https://de.dermaworld.eu/-/media/gdm/dermaworld/germany/fi-gi/protopic/fachinformation-protopic-01-salbe.pdf"],
    enstilar: ["Fachinformation · Enstilar 50 ug/g + 0,5 mg/g (Calcipotriol/Betamethason)", "https://www.fachinfo.de/fi/pdf/021096"],
    dermatop: ["Fachinformation · Dermatop 2,5 mg/g (Prednicarbat)", "https://info-patient.de/dermatop-creme-174932/zusammenfassende-informationen"],
    melasma_rev: ["Melasma Treatment: A Systematic Review (J Dermatolog Treat 2022)", "https://pubmed.ncbi.nlm.nih.gov/33849384/"],
    epidermoid_rev: ["Epidermoid Cyst Management Overview (PubMed 33854688)", "https://pubmed.ncbi.nlm.nih.gov/33854688/"],
    molluscum_rev: ["Molluscum Contagiosum Review (PubMed 37636018)", "https://pubmed.ncbi.nlm.nih.gov/37636018/"],
    nail_pso_rev: ["Nail Psoriasis Review (Actas Dermosifiliogr 2022)", "https://pubmed.ncbi.nlm.nih.gov/35697407/"],
    ciclopoli_lack: ["Fachinformation · Ciclopoli 80 mg/g (Ciclopirox)", "https://info-patient.de/ciclopoli-gegen-nagelpilz-173786/zusammenfassende-informationen"],
    loceryl_lack: ["Fachinformation · Loceryl 5 % (Amorolfin)", "https://info-patient.de/loceryl-nagellack-gegen-nagelpilz-181761/zusammenfassende-informationen"],
    terbinafin_tab: ["Fachinformation · Terbinafin 250 mg", "https://info-patient.de/terbinafin-abz-10-mg-g-creme-189003/zusammenfassende-informationen"],
    onycho_gl: ["Onychomycosis S1 Guideline (PubMed 37212291)", "https://pubmed.ncbi.nlm.nih.gov/37212291/"],
    ingrown_rev: ["Ingrown Toenail Management (Am Fam Physician 2019)", "https://pubmed.ncbi.nlm.nih.gov/31361106/"],
    elidel: ["Fachinformation · Elidel 10 mg/g (Pimecrolimus)", "https://info-patient.de/elidel-10-mg-g-creme-176269/zusammenfassende-informationen"],
    pod_rev: ["Perioral Dermatitis Review (Am J Clin Dermatol 2014)", "https://pubmed.ncbi.nlm.nih.gov/24623018/"],
    palba_rev: ["Pityriasis Alba Literature (PubMed 42960034)", "https://pubmed.ncbi.nlm.nih.gov/42960034/"],
    pih_rev: ["Post-Inflammatory Hyperpigmentation Systematic Review (JEADV 2024)", "https://pubmed.ncbi.nlm.nih.gov/37843491/"],
    soolantra: ["Fachinformation · Soolantra 10 mg/g (Ivermectin)", "https://info-patient.de/soolantra-10-mg-g-creme-187797/zusammenfassende-informationen"],
    skinoren15: ["Fachinformation · Skinoren 15 % Gel (Azelain)", "https://info-patient.de/skinoren-15procent-gel-187709/zusammenfassende-informationen"],
    rosacea_gl: ["S2k Guideline Rosacea (JDDG 2022)", "https://pubmed.ncbi.nlm.nih.gov/35929658/"],
    sk_rev: ["Seborrheic Keratosis Review (JDDG 2023)", "https://pubmed.ncbi.nlm.nih.gov/36892019/"],
    sunburn_rev: ["Sunburn Management Overview (PubMed 43028921)", "https://pubmed.ncbi.nlm.nih.gov/43028921/"],
    stasis_rev: ["Stasis Dermatitis Overview (PubMed 43121447)", "https://pubmed.ncbi.nlm.nih.gov/43121447/"],
    seb_hyp_rev: ["Sebaceous Hyperplasia Overview (PubMed 32965819)", "https://pubmed.ncbi.nlm.nih.gov/32965819/"],
    telogen_rev: ["Telogen Effluvium Review (Cureus 2020)", "https://pubmed.ncbi.nlm.nih.gov/32607303/"],
    aciclovir: ["Fachinformation · Aciclovir 400 mg", "https://info-patient.de/aciclovir-089pharm-400-mg-tabletten-202791/zusammenfassende-informationen"],
    varicella_rev: ["Varicella Antiviral Overview (PubMed 43118584)", "https://pubmed.ncbi.nlm.nih.gov/43118584/"],
    verrumal: ["Fachinformation · Verrumal (Fluorouracil / Salicyl)", "https://info-patient.de/verrumal-198640/zusammenfassende-informationen"],
    warts_rev: ["Cutaneous Warts Management Review (PubMed 36117295)", "https://pubmed.ncbi.nlm.nih.gov/36117295/"],
    opzelura: ["Fachinformation · Opzelura 15 mg/g (Ruxolitinib)", "https://info-patient.de/opzelura-274950/zusammenfassende-informationen"],
    vitiligo_gl: ["S1 Guideline Vitiligo (PubMed 35246935)", "https://pubmed.ncbi.nlm.nih.gov/35246935/"],
    xerosis_gl: ["Xerosis Cutis Guideline / Consensus (PubMed 38306139)", "https://pubmed.ncbi.nlm.nih.gov/38306139/"]
  };

  const B2 = {
    "1.28": {
      therapy: {
        tr: "Melazmada temel taş geniş spektrumlu günlük UV/görünür ışık korumasıdır (demir oksitli renkli güneş koruyucu).[1] Depigmentasyon için hidrokinon bazlı üçlü kombinasyonlar (ör. hidrokinon/tretinoin/kortikosteroid) veya azelaik asit/tiamidol topikal seçeneklerdir; yüksek nüks riski nedeniyle kısa süreli kürler tercih edilir.[1]",
        de: "Basis bei Melasma ist konsequenter täglicher UV- und Blaulichtschutz (getönter Sonnenschutz).[1] Zur Depigmentierung werden zeitlich begrenzte Topika wie Triple-Kombinationen (Hydrochinon/Tretinoin/Kortikoid) oder Azelainsäure eingesetzt.[1]",
        en: "The cornerstone of melasma care is strict daily broad-spectrum UV and visible-light protection (tinted sunscreen).[1] Time-limited topical depigmenting regimens such as triple-combination creams (hydroquinone/tretinoin/corticosteroid) or azelaic acid are used.[1]"
      },
      prescriptions: [
        {
          substance: { tr: "Azelaik asit %15 (jel, melazmada endikasyon dışı/destekleyici)", de: "Azelainsäure 15 % (Gel; bei Melasma off-label/supportiv)", en: "Azelaic acid 15% (gel; off-label/supportive in melasma)" },
          product: "Azelainsäure 15 %",
          use: { tr: "Temizlenmiş hiperpigmente yüz alanlarına ince tabaka halinde nazikçe yedir (~2,5 cm tüm yüz için); gündüz güneş koruyucu ile birleştir.", de: "Dünn auf die gereinigten hyperpigmentierten Gesichtsbereiche einreiben (ca. 2,5 cm für das gesamte Gesicht); tagsüber mit Sonnenschutz kombinieren.", en: "Rub thinly onto cleansed hyperpigmented facial areas (~2.5 cm for the whole face); combine with daytime sunscreen." },
          frequency: { tr: "Günde 2 kez (sabah ve akşam).", de: "Zweimal täglich (morgens und abends).", en: "Twice daily (morning and evening)." },
          duration: { tr: "Birkaç ay boyunca düzenli kullanım; düzelme yavaş gelişir.", de: "Regelmäßige Anwendung über mehrere Monate; Besserung tritt schrittweise ein.", en: "Regular use over several months; improvement develops gradually." },
          cautions: { tr: "Melazma endikasyonu ürün bilgisinde yer almaz (endikasyon dışı); göz ve mukozalardan uzak tut.", de: "Melasma ist in der Fachinformation nicht als Indikation aufgeführt (off-label); Augenkontakt meiden.", en: "Melasma is not a labelled indication in the SmPC (off-label); avoid eyes and mucous membranes." },
          refs: ["skinoren15", "melasma_rev"]
        }
      ],
      escalate: {
        tr: "Hidrokinon bazlı üçlü kombinasyonlara rağmen dirençli olgularda veya okronoz şüphesinde dermatoloji uzmanına yönlendir.[1]",
        de: "Bei Therapieresistenz trotz Triple-Kombination oder Verdacht auf exogene Ochronose fachärztlich vorstellen.[1]",
        en: "Refer to dermatology if refractory to triple-combination therapy or if exogenous ochronosis is suspected.[1]"
      },
      sources: ["melasma_rev", "skinoren15"]
    },

    "1.29": {
      therapy: {
        tr: "Milia (milium kistleri) zararsız yüzeyel keratin kistleridir; yenidoğanlarda kendiliğinden geriler ve tedavi gerektirmez.[1] Erişkinde kalıcı lezyonlarda steril iğne/lanset ile küçük insizyon ve nazik komedon çıkarıcıyla boşaltma yeterlidir.[1]",
        de: "Milien sind harmlose oberflächliche Keratinzysten; bei Säuglingen bilden sie sich spontan zurück.[1] Bei persistierenden Milien im Erwachsenenalter genügt die kleine Stichinzision mit steriler Kanüle/Lanzette und behutsames Ausdrücken.[1]",
        en: "Milia are harmless superficial keratin cysts; neonatal milia resolve spontaneously without treatment.[1] Persistent adult lesions can be gently unroofed with a sterile needle/lancet and expressed.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Yaygın eruptif milia, büllöz dermatoz öyküsü veya skar alanlarında gelişen milia-en-plaque durumunda dermatoloji değerlendirmesi planla.[1]",
        de: "Bei eruptiven Milien, bullösen Dermatosen in der Vorgeschichte oder Milia en plaque fachärztliche Abklärung veranlassen.[1]",
        en: "Arrange dermatology assessment for eruptive milia, history of blistering dermatoses, or milia en plaque.[1]"
      },
      sources: ["epidermoid_rev"]
    },

    "1.30": {
      therapy: {
        tr: "İmmünkompetan çocuklarda molluskum kontagiozum genellikle 6–18 ay içinde kendiliğinden iyileşir; aktif izlem (" + "bekle ve gör" + ") ve havlu/banyo paylaşımından kaçınma temeldir.[1] Semptomatik, yayılan veya erişkin genital lezyonlarda küretaj ya da kriyoterapi uygulanabilir.[1]",
        de: "Bei immunkompetenten Kindern heilen Mollusca contagiosa meist innerhalb von 6–18 Monaten spontan ab; Abwarten und Hygienemaßnahmen sind Standard.[1] Bei Beschwerden, Ausbreitung oder Erwachsenen im Genitalbereich kommen Kürettage oder Kryotherapie infrage.[1]",
        en: "In immunocompetent children, molluscum contagiosum usually resolves spontaneously within 6–18 months; watchful waiting and hygiene measures are standard.[1] Curettage or cryotherapy may be used for symptomatic, spreading, or adult genital lesions.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Dev veya çok yaygın molluskumlarda immün yetmezlik araştır; göz kapağı kenarı tutulumunda oftalmoloji/dermatolojiye yönlendir.[1]",
        de: "Bei Riesenmollusken oder ausgedehntem Befall Immundefekt abklären; bei Lidrandbefall augen- bzw. hautärztlich vorstellen.[1]",
        en: "Evaluate for immunodeficiency in giant or extensive molluscum; refer eyelid-margin involvement to ophthalmology/dermatology.[1]"
      },
      sources: ["molluscum_rev"]
    },

    "1.31": {
      therapy: {
        tr: "Tırnak psoriazisinde hafif olgularda tırnak kıvrımı ve yatağına güçlü topikal kortikosteroidler veya kalsipotriol/betametazon kombinasyonu uygulanır.[1][2] Çok sayıda tırnak tutulumu, matriks hasarı veya eşlik eden psoriatik artritte sistemik/biyolojik tedavi gerekir.[2]",
        de: "Bei leichter Nagelpsoriasis werden potente topische Glukokortikoide oder Calcipotriol/Betamethason auf Nagelfalz bzw. -bett angewendet.[1][2] Bei Befall mehrerer Nägel, Matrixzerstörung oder Psoriasis-Arthritis ist eine Systemtherapie erforderlich.[2]",
        en: "In mild nail psoriasis, potent topical glucocorticoids or calcipotriol/betamethasone are applied to the nail fold or bed.[1][2] Involvement of multiple nails, matrix destruction, or psoriatic arthritis warrants systemic/biologic therapy.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Kalsipotriol 50 µg/g + Betametazon 0,5 mg/g (köpük)", de: "Calcipotriol 50 ug/g + Betamethason 0,5 mg/g (Schaum)", en: "Calcipotriol 50 ug/g + betamethasone 0.5 mg/g (foam)" },
          product: "Calcipotriol / Betamethason",
          use: { tr: "Tırnak kıvrımı ve etkilenen proksimal deri alanına günde 1 kez ince tabaka (tırnak tutulumunda sınırlı penetrasyon; onikomikoz dışlanmalıdır).", de: "Einmal täglich dünn auf den Nagelfalz/periungual auftragen (eingeschränkte Penetration bei Nagelbefall; Onychomykose vorher ausschließen).", en: "Apply thinly once daily to the nail fold/periungual skin (limited nail-plate penetration; exclude onychomycosis first)." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Önerilen başlangıç süresi 4 hafta; ardından haftada 2 gün idame değerlendirilebilir.", de: "Empfohlene Initialdauer 4 Wochen; danach ggf. Erhaltung an 2 Tagen pro Woche.", en: "Recommended initial course 4 weeks; twice-weekly maintenance may be considered afterwards." },
          cautions: { tr: "18 yaş altında önerilmez; hiperkalsemi ve viral/mikotik tırnak enfeksiyonlarında kontrendike.", de: "Unter 18 Jahren nicht empfohlen; kontraindiziert bei Hyperkalzämie und mykotischen/viralen Nagelinfektionen.", en: "Not recommended under 18 years; contraindicated in hypercalcaemia and fungal/viral nail infections." },
          refs: ["enstilar", "nail_pso_rev"]
        }
      ],
      escalate: {
        tr: "Eklem ağrısı/şişliği (psoriatik artrit), yaşam kalitesini bozan ağır tırnak distrofisi veya topikal yanıtsızlıkta sistemik/biyolojik tedavi için dermatolojiye yönlendir.[2]",
        de: "Bei Gelenkbeschwerden (Psoriasis-Arthritis), schwerer Nageldystrophie oder fehlendem Ansprechen auf Topika zur Systemtherapie überweisen.[2]",
        en: "Refer to dermatology for systemic/biologic therapy if joint symptoms (psoriatic arthritis), severe nail dystrophy, or topical failure occur.[2]"
      },
      sources: ["enstilar", "nail_pso_rev"]
    },

    "1.32": {
      therapy: {
        tr: "Numuler (mikrobiyal) egzamada temel tedavi bariyer nemlendiriciler ve güçlü topikal kortikosteroidlerdir (ör. mometazon furoat).[1] Akut sızıntılı/krustlu plaklarda sekonder bakteriyel kolonizasyon açısından antiseptik bakım eklenir.",
        de: "Beim nummulären (mikrobiellen) Ekzem sind rückfettende Basispflege und potente topische Glukokortikoide (z. B. Mometasonfuroat) Standard.[1] Bei nässenden, verkrusteten Plaques werden antiseptische Maßnahmen ergänzt.",
        en: "In nummular (discoid) eczema, barrier emollients and potent topical glucocorticoids (e.g. mometasone furoate) are standard.[1] Antiseptic care is added for weeping or crusted plaques."
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g (krem / merhem)", de: "Mometasonfuroat 1 mg/g (Creme / Salbe)", en: "Mometasone furoate 1 mg/g (cream / ointment)" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Para şeklindeki egzama plaklarına ince tabaka halinde uygula.", de: "Dünn auf die münzförmigen Ekzemherde auftragen.", en: "Apply thinly to the coin-shaped eczematous plaques." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "3 haftadan uzun veya vücut yüzeyinin %20’sinden geniş uygulamadan kaçın; iyileşince kademeli azalt.", de: "Länger als 3 Wochen oder auf >20 % KOF vermeiden; nach Besserung ausschleichen.", en: "Avoid > 3 weeks or > 20% BSA; taper upon improvement." },
          cautions: { tr: "Tinea corporis ayırıcı tanısı (KOH/kültür) dışlanmadan tek başına steroid başlama; bakteriyel impetiginizasyonda tedavi et.", de: "Tinea corporis ggf. mykologisch ausschließen; bakterielle Superinfektion mitbehandeln.", en: "Exclude tinea corporis before steroid monotherapy; treat bacterial superinfection if present." },
          refs: ["ecural"]
        }
      ],
      escalate: {
        tr: "Yaygın dirençli plaklar, sık nüks veya alerjik kontakt dermatit şüphesinde yama testi ve fototerapi için dermatolojiye yönlendir.",
        de: "Bei ausgedehnten therapierefraktären Herden oder Kontaktallergie-Verdacht Epikutantestung und Phototherapie fachärztlich prüfen.",
        en: "Refer to dermatology for patch testing or phototherapy in widespread, refractory, or recurrent discoid eczema."
      },
      sources: ["ecural"]
    },

    "1.33": {
      therapy: {
        tr: "Onikomikozda tedavi öncesi mutlaka mikolojik doğrulama (KOH/kültür/PCR) yapılmalıdır.[1][4] Distal/yüzeyel hafif tutulumda (matriks tutulumu yok, <%50 tırnak plağı) topikal siklopiroks %8 veya amorolfin %5 oje yeterlidir; matriks tutulumu veya çoklu tırnakta oral terbinafin 250 mg/gün standarttır.[1][2][3][4]",
        de: "Vor Therapie einer Onychomykose ist eine mykologische Sicherung obligat.[1][4] Bei distal-lateralem Befall ohne Matrixbeteiligung (<50 %) genügen topische Lacke (Ciclopirox 8 % oder Amorolfin 5 %); bei Matrixbefall oder mehreren Nägeln ist orales Terbinafin 250 mg/Tag Standard.[1][2][3][4]",
        en: "Mycological confirmation (KOH/culture/PCR) is mandatory before treating onychomycosis.[1][4] For distal disease without matrix involvement (<50% nail plate), topical ciclopirox 8% or amorolfine 5% lacquer suffices; matrix or multi-nail disease requires oral terbinafine 250 mg/day.[1][2][3][4]"
      },
      prescriptions: [
        {
          substance: { tr: "Siklopiroks 80 mg/g (%8 tıbbi tırnak cilası)", de: "Ciclopirox 80 mg/g (8 % wirkstoffhaltiger Nagellack)", en: "Ciclopirox 80 mg/g (8% medicated nail lacquer)" },
          product: "Ciclopirox 8 %",
          use: { tr: "Temiz ve kuru tırnak plağının tamamına, 5 mm çevre deriye ve mümkünse serbest tırnak altına ince tabaka sür (suyla çözünen baz; törpüleme gerekmez).", de: "Dünn auf die gesamte saubere, trockene Nagelplatte, 5 mm umgebende Haut und möglichst unter den freien Nagelrand auftragen.", en: "Apply thinly to the entire clean, dry nail plate, 5 mm surrounding skin, and under the free edge if possible." },
          frequency: { tr: "Günde 1 kez (tercihen akşam).", de: "Einmal täglich (vorzugsweise abends).", en: "Once daily (preferably in the evening)." },
          duration: { tr: "El tırnaklarında genellikle ~6 ay, ayak tırnaklarında 9–12 ay (sağlıklı tırnak uzayana dek).", de: "Fingernägel meist ca. 6 Monate, Fußnägel 9–12 Monate bis zum gesunden Herauswachsen.", en: "Usually ~6 months for fingernails and 9–12 months for toenails until healthy nail grows out." },
          cautions: { tr: "18 yaş altında güvenlik/etkinlik verisi yetersizdir.", de: "Bei Kindern und Jugendlichen unter 18 Jahren liegen keine ausreichenden Daten vor.", en: "Insufficient safety/efficacy data in patients under 18 years of age." },
          refs: ["ciclopoli_lack"]
        },
        {
          substance: { tr: "Amorolfin %5 (tıbbi tırnak cilası)", de: "Amorolfin 5 % (Nagellack)", en: "Amorolfine 5% (medicated nail lacquer)" },
          product: "Amorolfin 5 %",
          use: { tr: "İlk uygulamadan önce hastalıklı tırnak yüzeyini törpüle, alkollü mendille temizle ve cilayı sür.", de: "Vor Erstanwendung erkrankte Nagelbereiche abfeilen, mit Alkoholtupfer reinigen und Lack auftragen.", en: "File down affected nail areas before initial use, cleanse with an alcohol swab, and apply lacquer." },
          frequency: { tr: "Haftada 1 kez.", de: "Einmal wöchentlich.", en: "Once weekly." },
          duration: { tr: "El tırnaklarında ~6 ay, ayak tırnaklarında 9–12 ay.", de: "Fingernägel ca. 6 Monate, Fußnägel 9–12 Monate.", en: "Approximately 6 months for fingernails and 9–12 months for toenails." },
          cautions: { tr: "Çocuk ve ergenlerde önerilmez; tırnak cilası gözlere/kulaklara temas etmemelidir.", de: "Für Kinder und Jugendliche nicht empfohlen; Kontakt mit Augen/Ohren vermeiden.", en: "Not recommended in children and adolescents; avoid contact with eyes and ears." },
          refs: ["loceryl_lack"]
        }
      ],
      escalate: {
        tr: "Matriks tutulumu, diyabetik ayak, immünosüpresyon veya 6–12 ayda yanıtsızlıkta oral terbinafin/itrakonazol ve dermatoloji değerlendirmesi gerekir.[4]",
        de: "Bei Matrixbefall, diabetischem Fuß, Immunsuppression oder fehlendem Ansprechen systemische Therapie (z. B. Terbinafin 250 mg/Tag) fachärztlich einleiten.[4]",
        en: "Refer for systemic therapy (e.g. terbinafine 250 mg/day) in matrix involvement, diabetic foot, immunosuppression, or non-response.[4]"
      },
      sources: ["ciclopoli_lack", "loceryl_lack", "terbinafin_tab", "onycho_gl"]
    },

    "1.34": {
      therapy: {
        tr: "Akut paronişide ılık antiseptik banyolar ve dalgalanan apse varsa drenaj esastır; kronik paronişide nemden korunma ve topikal kortikosteroid/antifungal uygulanır.[1] Tırnak batmasında (unguis incarnatus) erken evrede ılık banyo, pamuk/oluk tamponadı ve uygun ayakkabı; ileri evrede parsiyel matriks eksizyonu (fenolizasyon/cerrahi) yapılır.[1]",
        de: "Bei akuter Paronychie stehen warme antiseptische Bäder und bei Abszess die Drainage im Vordergrund; chronisch Nässeschutz plus topisches Steroid/Antimykotikum.[1] Beim Unguis incarnatus frühzeitig Fußbäder, Tamponade/Nagelspange; fortgeschritten partielle Matrixexzision.[1]",
        en: "Acute paronychia is managed with warm antiseptic soaks and drainage of any abscess; chronic paronychia requires moisture avoidance plus topical steroids/antifungals.[1] Early ingrown toenail uses warm soaks, cotton/gutter splinting, and wide footwear; advanced stages require partial matrixectomy.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Diyabet, periferik arter hastalığı, yayılan selülit, tekrarlayan granülasyon dokusu veya tek parmakta kronik destrüktif paronişide (SCC/melanom dışlaması) cerrahi/dermatolojiye yönlendir.[1]",
        de: "Bei Diabetes, pAVK, Phlegmone, therapieresistentem Granulationsgewebe oder chronischer Monodaktylie (Ausschluss SCC/Melanom) chirurgisch/fachärztlich überweisen.[1]",
        en: "Refer to surgery/dermatology for diabetes, PAD, spreading cellulitis, persistent granulation tissue, or chronic single-digit paronychia (to exclude SCC/melanoma).[1]"
      },
      sources: ["ingrown_rev"]
    },

    "1.35": {
      therapy: {
        tr: "Perioral dermatitte ilk ve en önemli adım sıfır tedavidir (tüm kozmetik, nemlendirici ve özellikle topikal kortikosteroidlerin kesilmesi; geçici rebound konusunda hasta bilgilendirilir).[1] İnflamatuvar olgularda topikal azelaik asit/metronidazol veya topikal kalsinörin inhibitörleri (endikasyon dışı) ya da oral doksisiklin kullanılır.[1][2]",
        de: "Wichtigste Maßnahme bei perioraler Dermatitis ist die Nulltherapie (Absetzen aller Kosmetika, Pflegecremes und insbesondere topischer Kortikosteroide; über Rebound aufklären).[1] Bei Bedarf folgen topisches Azelain/Metronidazol, topische Calcineurininhibitoren (off-label) oder orales Doxycyclin.[1][2]",
        en: "First-line management of perioral dermatitis is zero therapy (stopping all cosmetics, moisturisers, and especially topical corticosteroids, with counselling on transient rebound).[1] When needed, topical azelaic acid/metronidazole, topical calcineurin inhibitors (off-label), or oral doxycycline are used.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Pimekrolimus 10 mg/g (krem; perioral dermatitte endikasyon dışı)", de: "Pimecrolimus 10 mg/g (Creme; bei perioraler Dermatitis off-label)", en: "Pimecrolimus 10 mg/g (cream; off-label in perioral dermatitis)" },
          product: "Pimecrolimus 1 %",
          use: { tr: "Steroid kesilmesine bağlı şiddetli reboundda etkilenen perioral bölgeye çok ince tabaka halinde sür; başka kozmetik ekleme.", de: "Bei ausgeprägtem Steroid-Rebound sehr dünn auf die periorale Haut auftragen; keine weiteren Kosmetika verwenden.", en: "Apply very thinly to the affected perioral area during severe steroid-withdrawal rebound; avoid other cosmetics." },
          frequency: { tr: "Günde 2 kez.", de: "Zweimal täglich.", en: "Twice daily." },
          duration: { tr: "Belirtiler yatışana kadar kısa süreli; 6 haftada düzelme yoksa yeniden değerlendir.", de: "Kurzfristig bis zum Abklingen; ohne Besserung nach 6 Wochen neu bewerten.", en: "Short-term until symptoms settle; reassess if no improvement after 6 weeks." },
          cautions: { tr: "Ürün bilgisinde yalnızca atopik dermatit için ruhsatlıdır (endikasyon dışı); 2 yaş altında kullanılmaz, UV maruziyetinden kaçın.", de: "Laut Fachinformation nur für atopisches Ekzem zugelassen (off-label); nicht unter 2 Jahren, UV-Exposition meiden.", en: "Authorised only for atopic dermatitis in the SmPC (off-label); not for under 2 years, avoid UV exposure." },
          refs: ["elidel", "pod_rev"]
        }
      ],
      escalate: {
        tr: "Granülomatöz perioral dermatit (özellikle çocuklarda), göz kapağı/perioküler yayılım veya topikal tedaviye yanıtsızlıkta oral tetrasiklin/makrolid için dermatolojiye yönlendir.[2]",
        de: "Bei granulomatöser Form (v. a. Kinder), periokulärer Beteiligung oder Therapieresistenz fachärztlich zur oralen Therapie überweisen.[2]",
        en: "Refer to dermatology for oral therapy in granulomatous perioral dermatitis (especially in children), periocular involvement, or topical failure.[2]"
      },
      sources: ["elidel", "pod_rev"]
    },

    "1.36": {
      therapy: {
        tr: "Pitiriyazis alba genellikle çocukluk çağında görülen hafif bir ekzematöz durumdur ve kendiliğinden düzelir; temel yaklaşım nazik temizlik, düzenli yağlandırıcı bakım ve güneş korumasıdır (bronzlaşma kontrastı artırır).[1] Hafif inflamasyonda kısa süreli zayıf steroid veya topikal kalsinörin inhibitörü (endikasyon dışı) düşünülebilir.[1][2]",
        de: "Pityriasis alba ist eine harmlose, meist im Kindesalter auftretende Minimalvariante des atopischen Ekzems mit spontaner Rückbildung; Basis sind milde Reinigung, konsequente Rückfettung und Sonnenschutz.[1] Bei leichter Entzündung ggf. kurzfristig schwaches Steroid oder Calcineurininhibitor (off-label).[1][2]",
        en: "Pityriasis alba is a benign, self-limiting mild eczematous condition mainly in children; management centres on gentle cleansing, regular emollients, and sun protection (tanning accentuates contrast).[1] A short mild steroid or topical calcineurin inhibitor (off-label) may be used for erythema.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Pimekrolimus 10 mg/g (krem; pitiriyazis albada endikasyon dışı)", de: "Pimecrolimus 10 mg/g (Creme; bei Pityriasis alba off-label)", en: "Pimecrolimus 10 mg/g (cream; off-label in pityriasis alba)" },
          product: "Pimecrolimus 1 %",
          use: { tr: "Yalnızca belirgin eritem/kaşıntı varsa ince tabaka halinde sür; aksi halde yalnızca nemlendirici ve güneş koruyucu yeterlidir.", de: "Nur bei deutlichem Erythem/Juckreiz dünn auftragen; sonst genügen Basispflege und Sonnenschutz.", en: "Apply thinly only if distinct erythema/pruritus is present; otherwise emollients and sunscreen suffice." },
          frequency: { tr: "Günde 2 kez.", de: "Zweimal täglich.", en: "Twice daily." },
          duration: { tr: "Eritem yatışana kadar kısa süreli; repigmentasyon aylar içinde kendiliğinden olur.", de: "Kurzfristig bis zum Abklingen des Erythems; Repigmentierung erfolgt spontan über Monate.", en: "Short-term until erythema settles; repigmentation occurs spontaneously over months." },
          cautions: { tr: "Ürün bilgisinde atopik dermatit için ruhsatlıdır; 2 yaş altında kullanılmaz ve güneşte bırakılmaz.", de: "Zugelassen für atopisches Ekzem; nicht unter 2 Jahren anwenden, UV-Schutz beachten.", en: "Authorised for atopic dermatitis; not for under 2 years, maintain sun protection." },
          refs: ["elidel", "palba_rev"]
        }
      ],
      escalate: {
        tr: "Tam depigmente süt beyazı maküller (vitiligo şüphesi), skuamlı mantar görünümü (tinea versicolor/tinea faciei) veya Wood lambası gereksiniminde dermatolojiye danış.[1]",
        de: "Bei komplett depigmentierten Maculae (V. a. Vitiligo), schuppenden Herden (Tinea) oder unklarem Befund fachärztlich abklären.[1]",
        en: "Refer to dermatology if completely depigmented macules (suspected vitiligo) or scaling (tinea) are present.[1]"
      },
      sources: ["palba_rev", "elidel"]
    },

    "1.38": {
      therapy: {
        tr: "Postinflamatuvar hiperpigmentasyonda (PIH) temel adım altta yatan inflamatuvar dermatozun (akne, egzama vb.) kontrolü ve günlük geniş spektrumlu UV/görünür ışık korumasıdır; pigment genellikle aylar içinde yavaşça solar.[1] Ek olarak topikal azelaik asit, retinoid veya hidrokinon gibi ajanlar cilt tipine göre seçilir.[1]",
        de: "Bei postinflammatorischer Hyperpigmentierung (PIH) stehen die Kontrolle der Grunderkrankung (Akne, Ekzem etc.) und täglicher UV-/Blaulichtschutz im Vordergrund; die Pigmentierung blasst meist über Monate ab.[1] Ergänzend kommen z. B. Azelainsäure oder Retinoide in Betracht.[1]",
        en: "In post-inflammatory hyperpigmentation (PIH), controlling the underlying dermatosis (acne, eczema, etc.) and daily broad-spectrum UV/visible-light protection are primary; pigment fades gradually over months.[1] Topical azelaic acid or retinoids may be added according to skin phototype.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Koyu cilt tiplerinde agresif kimyasal peeling/lazer paradoksal PIH’yi artırabileceğinden işlem planlaması için dermatoloji uzmanına yönlendir.[1]",
        de: "Bei dunkleren Hauttypen können aggressive Peelings/Laser eine paradoxe PIH auslösen; Eingriffe nur fachärztlich planen.[1]",
        en: "Refer to dermatology before chemical peels or lasers, especially in darker skin phototypes, due to risk of paradoxical PIH.[1]"
      },
      sources: ["pih_rev"]
    },

    "1.40": {
      therapy: {
        tr: "Rozaseada tetikleyicilerden kaçınma ve günlük UV koruması temeldir.[3] Papülopüstüler rozaseada topikal ivermektin 10 mg/g krem veya azelaik asit %15 jel (ya da metronidazol) ilk basamaktır; oküler rozasea veya ağır/rinofimatöz olgularda oral doksisiklin/izotretinoin değerlendirilir.[1][2][3]",
        de: "Bei Rosazea sind Triggerkarenz und täglicher Sonnenschutz Basis.[3] Bei papulopustulöser Rosazea sind topisches Ivermectin 10 mg/g Creme oder Azelainsäure 15 % Gel (bzw. Metronidazol) Erstlinie; bei schwerem/okulärem Befall orales Doxycyclin.[1][2][3]",
        en: "In rosacea, trigger avoidance and daily sun protection are foundational.[3] For papulopustular rosacea, topical ivermectin 10 mg/g cream or azelaic acid 15% gel (or metronidazole) are first-line; oral doxycycline is used for severe or ocular disease.[1][2][3]"
      },
      prescriptions: [
        {
          substance: { tr: "İvermektin 10 mg/g (krem)", de: "Ivermectin 10 mg/g (Creme)", en: "Ivermectin 10 mg/g (cream)" },
          product: "Ivermectin 1 %",
          use: { tr: "Yüzün beş bölgesine (alın, çene, burun, iki yanak) birer bezelye büyüklüğünde ince tabaka halinde sür; göz ve dudaklardan kaçın.", de: "Je eine erbsengroße Menge auf Stirn, Kinn, Nase und beide Wangen dünn auftragen; Augen und Lippen aussparen.", en: "Apply a pea-sized amount thinly to each of the five facial zones (forehead, chin, nose, both cheeks); avoid eyes and lips." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "4 aya kadar günlük kullanım (tekrarlanabilir); 3 ayda düzelme yoksa tedaviyi kes.", de: "Täglich bis zu 4 Monate (wiederholbar); bei ausbleibender Besserung nach 3 Monaten absetzen.", en: "Daily for up to 4 months (may be repeated); discontinue if no improvement after 3 months." },
          cautions: { tr: "Gebelikte önerilmez; emzirmede yarar-risk değerlendirmesi gerekir.", de: "In der Schwangerschaft nicht empfohlen; in der Stillzeit Nutzen-Risiko abwägen.", en: "Not recommended in pregnancy; weigh benefit–risk during breastfeeding." },
          refs: ["soolantra"]
        },
        {
          substance: { tr: "Azelaik asit %15 (jel)", de: "Azelainsäure 15 % (Gel)", en: "Azelaic acid 15% (gel)" },
          product: "Azelainsäure 15 %",
          use: { tr: "Temizlenmiş yüz derisine (~0,5 g = 2,5 cm) ince tabaka halinde nazikçe yedir.", de: "Dünn auf die gereinigte Gesichtshaut auftragen (ca. 0,5 g = 2,5 cm Gelstrang).", en: "Rub gently as a thin layer onto cleansed facial skin (~0.5 g = 2.5 cm gel)." },
          frequency: { tr: "Günde 2 kez (sabah ve akşam).", de: "Zweimal täglich (morgens und abends).", en: "Twice daily (morning and evening)." },
          duration: { tr: "Klinik yanıta göre genellikle 4–8 haftadan itibaren değerlendirilir.", de: "Beurteilung je nach Ansprechen meist ab 4–8 Wochen.", en: "Response is typically assessed from 4–8 weeks onwards." },
          cautions: { tr: "Göz ve mukozalarla temas ettirme; başlangıçta geçici yanma/batma olabilir.", de: "Kontakt mit Augen und Schleimhäuten meiden; anfangs vorübergehendes Brennen möglich.", en: "Avoid eyes and mucous membranes; transient stinging or burning may occur initially." },
          refs: ["skinoren15"]
        }
      ],
      escalate: {
        tr: "Oküler rozasea (göz kızarıklığı/yanma/fotofobi), nodüler/granülomatöz rozasea veya fimatöz değişikliklerde oftalmoloji ve dermatolojiye yönlendir.[3]",
        de: "Bei okulärer Rosazea, granulomatöser Rosazea oder phymatösen Veränderungen augen- bzw. hautärztlich überweisen.[3]",
        en: "Refer to ophthalmology/dermatology for ocular rosacea, granulomatous rosacea, or phymatous changes.[3]"
      },
      sources: ["soolantra", "skinoren15", "rosacea_gl"]
    },

    "1.42": {
      therapy: {
        tr: "Seboreik keratoz benign bir epidermal tümördür ve tıbbi tedavi gerektirmez.[1] Sürtünme, takılma veya kozmetik nedenlerle istenirse küretaj, tıraş eksizyon, kriyoterapi veya ablatif lazer uygulanabilir; öncesinde melanom/pigmentli BCC mutlaka dermoskopi ile dışlanmalıdır.[1]",
        de: "Die seborrhoische Keratose ist benigne und nicht behandlungsbedürftig.[1] Bei Irritation oder Wunsch sind Kürettage, Shave-Exzision, Kryotherapie oder ablativer Laser möglich; zuvor Melanom/pigmentiertes BCC dermatoskopisch sicher ausschließen.[1]",
        en: "Seborrheic keratosis is a benign epidermal tumour requiring no medical treatment.[1] If irritated or desired, curettage, shave excision, cryotherapy, or ablative laser may be used after excluding melanoma/pigmented BCC by dermoscopy.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Atipik dermoskopi, hızlı büyüme, kanama veya ani çok sayıda eruptif lezyon (Leser-Trélat belirtisi açısından değerlendirme) varsa biyopsi ve dermatoloji sevki yap.[1]",
        de: "Bei atypischer Dermatoskopie, raschem Wachstum, Blutung oder plötzlich eruptiven Herden Biopsie bzw. fachärztliche Abklärung veranlassen.[1]",
        en: "Perform biopsy or refer to dermatology for atypical dermoscopy, rapid growth, bleeding, or sudden eruptive lesions.[1]"
      },
      sources: ["sk_rev"]
    },

    "1.44": {
      therapy: {
        tr: "Güneş yanığında (dermatitis solaris) öncelik ek UV maruziyetinin kesilmesi, serinletici ıslak kompresler, hafif nemlendirici losyonlar ve yeterli sıvı alımıdır.[1] Şiddetli eritemde kısa süreli orta-güçlü topikal kortikosteroid (ör. prednikarbat) ve ağrı için oral NSAİ kullanılabilir; büllöz yanıkta büller korunur.[1][2]",
        de: "Bei Sonnenbrand stehen sofortige UV-Karenz, kühlende feuchte Umschläge, milde Emulsionen und Hydratation im Vordergrund.[1] Bei ausgeprägtem Erythem kurzfristig ein topisches Glukokortikoid (z. B. Prednicarbat) und ggf. orale Analgesie; Blasen belassen.[1][2]",
        en: "In sunburn, immediate UV avoidance, cool wet compresses, bland soothing lotions, and oral hydration are primary.[1] A short course of a topical glucocorticoid (e.g. prednicarbate) and oral analgesia may help marked erythema; leave blisters intact.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Prednikarbat 2,5 mg/g (krem; şiddetli akut eritemde kısa süreli)", de: "Prednicarbat 2,5 mg/g (Creme; kurzfristig bei starkem Erythem)", en: "Prednicarbate 2.5 mg/g (cream; short-term for marked erythema)" },
          product: "Prednicarbat 0,25 %",
          use: { tr: "Güneş yanığı eritemine ince tabaka halinde sür; geniş yüzey ve açık büllü alanlarda dikkatli ol.", de: "Dünn auf das akut entzündete Erythem auftragen; bei großen Flächen und offenen Blasen zurückhaltend.", en: "Apply thinly to acutely inflamed erythema; use cautiously over large areas or open blisters." },
          frequency: { tr: "Günde 1 kez.", de: "1-mal täglich.", en: "Once daily." },
          duration: { tr: "Yalnızca birkaç gün (akut faz yatışana kadar; 4 haftayı aşma).", de: "Nur wenige Tage bis zum Abklingen der Akutphase.", en: "Only a few days until the acute phase settles." },
          cautions: { tr: "Göz çevresinden kaçın; sekonder enfeksiyonda tek başına steroid kullanılmaz.", de: "Augenkontakt meiden; bei Superinfektion nicht allein anwenden.", en: "Avoid eye contact; do not use alone if superinfected." },
          refs: ["dermatop"]
        }
      ],
      escalate: {
        tr: "Geniş büllöz yanık, ateş, titreme, baş ağrısı, kusma veya çocuklarda dehidratasyon bulgularında acil tıbbi değerlendirme gerekir.[1]",
        de: "Bei großflächiger Blasenbildung, Fieber, Schüttelfrost, Erbrechen oder Dehydratation (v. a. Kinder) umgehend ärztlich/klinisch vorstellen.[1]",
        en: "Seek urgent medical evaluation for extensive blistering, fever, chills, vomiting, or signs of dehydration (especially in children).[1]"
      },
      sources: ["sunburn_rev", "dermatop"]
    },

    "1.45": {
      therapy: {
        tr: "Staz dermatitinde temel tedavi kompresyon (tıbbi kompresyon çorabı/bandaj; öncesinde arteriyel dolaşım ABI ile doğrulanmalıdır) ve bariyer nemlendiricidir.[1] Akut egzamatöz alevlenmede kısa süreli orta-güçlü topikal kortikosteroid (ör. prednikarbat veya mometazon) uygulanır.[1][2]",
        de: "Basis bei Stauungsdermatitis sind konsequente Kompressionstherapie (nach Ausschluss einer relevanten pAVK/ABI-Prüfung) und rückfettende Basispflege.[1] Im akuten Ekzemschub kurzfristig ein topisches Glukokortikoid (z. B. Prednicarbat).[1][2]",
        en: "Core management of stasis dermatitis is compression therapy (after confirming adequate arterial perfusion via ABI) and regular emollients.[1] Acute eczematous flares are treated with a short course of a topical glucocorticoid (e.g. prednicarbate).[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Prednikarbat 2,5 mg/g (krem)", de: "Prednicarbat 2,5 mg/g (Creme)", en: "Prednicarbate 2.5 mg/g (cream)" },
          product: "Prednicarbat 0,25 %",
          use: { tr: "Alt ekstremitedeki egzamatöz staz alanlarına ince tabaka halinde sür; eş zamanlı nemlendirici ve kompresyonu sürdür.", de: "Dünn auf die entzündeten Stauungsareale am Unterschenkel auftragen; Basispflege und Kompression fortführen.", en: "Apply thinly to inflamed lower-leg stasis areas; continue emollients and compression." },
          frequency: { tr: "Günde 1 kez (gerekirse günde 2 kez).", de: "1-mal täglich (bei Bedarf 2-mal täglich).", en: "Once daily (may increase to twice daily if needed)." },
          duration: { tr: "Kısa süreli (1–2 hafta); 4 haftadan uzun kesintisiz uygulamadan kaçın.", de: "Kurzfristig (1–2 Wochen); ununterbrochene Dauer über 4 Wochen vermeiden.", en: "Short-term (1–2 weeks); avoid continuous use beyond 4 weeks." },
          cautions: { tr: "Atrofik bacak derisinde uzun süreli güçlü steroidlerden kaçın; selülit/erizipel ve kontakt dermatiti (ör. lanolin/neomisin) ayırt et.", de: "Auf atropher Unterschenkelhaut längere Steroidgabe vermeiden; Erysipel und Kontaktallergien (z. B. Topika) abgrenzen.", en: "Avoid prolonged steroid use on atrophic lower-leg skin; differentiate cellulitis/erysipelas and contact allergy." },
          refs: ["dermatop"]
        }
      ],
      escalate: {
        tr: "Ülserasyon, ateş/şiddetli ağrı (erizipel şüphesi), düşük ABI (<0,8) veya venöz girişim ihtiyacı için fleboloji/damar cerrahisine yönlendir.[1]",
        de: "Bei Ulzeration, Fieber/Erysipel-Verdacht, erniedrigtem ABI oder Indikation zur Venensanierung phlebologisch/gefäßchirurgisch überweisen.[1]",
        en: "Refer to phlebology/vascular surgery for ulceration, fever/suspected erysipelas, reduced ABI, or venous intervention.[1]"
      },
      sources: ["stasis_rev", "dermatop"]
    },

    "1.46": {
      therapy: {
        tr: "Sebase hiperplazi benign bir yağ bezi büyümesidir ve tıbbi tedavi gerektirmez.[1] Kozmetik olarak rahatsız edici lezyonlarda hafif elektrokoter, kriyoterapi veya lazer uygulanabilir; ancak inci parlaklığı ve telenjiektaziler nedeniyle nodüler BCC dışlanmadan işlem yapılmamalıdır.[1]",
        de: "Talgdrüsenhyperplasien sind benigne und medizinisch nicht behandlungsbedürftig.[1] Bei kosmetischem Wunsch kommen Elektrodesikkation, Kryotherapie oder Laser infrage; zuvor ist ein noduläres Basalzellkarzinom dermatoskopisch sicher auszuschließen.[1]",
        en: "Sebaceous hyperplasia is benign and requires no medical treatment.[1] For cosmetic concerns, light electrodesiccation, cryotherapy, or laser may be used, provided nodular basal cell carcinoma has been excluded by dermoscopy.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "Ülserasyon, kanama, asimetrik dallanan damarlar veya büyüme varsa nodüler BCC dışlamak için biyopsi yap.[1]",
        de: "Bei Ulzeration, Blutung, atypischen Gefäßen oder Wachstum Biopsie zum Ausschluss eines Basalzellkarzinoms.[1]",
        en: "Biopsy to exclude basal cell carcinoma if ulceration, bleeding, atypical arborising vessels, or enlargement occur.[1]"
      },
      sources: ["seb_hyp_rev"]
    },

    "1.47": {
      therapy: {
        tr: "Telogen efluvyumda asıl tedavi altta yatan tetikleyicinin (ateşli hastalık, doğum, cerrahi, ciddi stres, demir eksikliği, tiroid bozukluğu veya ilaçlar) saptanıp düzeltilmesi ve hastaya saç döngüsünün 3–6 ay içinde kendiliğinden toparlayacağı bilgisinin verilmesidir.[1] Özgün bir ilaç tedavisi gerekmez.[1]",
        de: "Beim telogenen Effluvium stehen die Abklärung und Behebung des Auslösers (Infekt, Geburt, OP, Stress, Eisenmangel, Schilddrüse, Medikamente) sowie die Aufklärung über die meist spontane Erholung innerhalb von 3–6 Monaten im Vordergrund.[1]",
        en: "Management of telogen effluvium centres on identifying and correcting the trigger (febrile illness, childbirth, surgery, severe stress, iron deficiency, thyroid dysfunction, or drugs) and reassuring patients of expected recovery over 3–6 months.[1]"
      },
      prescriptions: [],
      escalate: {
        tr: "6 aydan uzun süren kronik dökülme, açılma/androgenetik patern, kaş/kirpik kaybı veya skatrisyel alopesi bulgularında dermatolojiye yönlendir.[1]",
        de: "Bei >6 Monaten Persistenz, Lichtung nach androgenetischem Muster oder Zeichen einer vernarbenden Alopezie fachärztlich vorstellen.[1]",
        en: "Refer to dermatology if shedding persists > 6 months or if patterned thinning or scarring features develop.[1]"
      },
      sources: ["telogen_rev"]
    },

    "1.50": {
      therapy: {
        tr: "Sağlıklı çocuklarda suçiçeği genellikle kendini sınırlar; antipiretik (parasetamol; çocuklarda Reye sendromu riski nedeniyle ASA verilmez), kaşıntı giderici bakım ve tırnakların kısa kesilmesi yeterlidir.[2] Risk gruplarında (ergen/erişkin, immünosüpresyon, gebelik) ilk 24 saat içinde sistemik asiklovir değerlendirilir.[1][2]",
        de: "Bei gesunden Kindern verläuft Varizellen meist mild und selbstlimitierend (Antipyrese mit Paracetamol, kein ASS wegen Reye-Syndrom; Juckreizlinderung).[2] Bei Risikopatienten (Jugendliche/Erwachsene, Immunsuppression, Schwangerschaft) frühzeitige systemische Aciclovir-Therapie prüfen.[1][2]",
        en: "In healthy children, varicella is usually self-limiting (antipyretics such as paracetamol—avoid aspirin due to Reye syndrome—and antipruritic care).[2] In higher-risk patients (adolescents/adults, immunosuppression, pregnancy), early systemic aciclovir should be considered.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Asiklovir 800 mg (tablet; yüksek riskli varisella/zoster grubunda)", de: "Aciclovir 800 mg (Tabletten; bei Risiko-Varizellen/Zoster)", en: "Aciclovir 800 mg (tablets; for high-risk varicella/zoster)" },
          product: "Aciclovir",
          use: { tr: "Döküntü başlangıcından itibaren ilk 24 saat içinde başlanır; bol sıvı alımı sağlanır (böbrek fonksiyonuna göre doz ayarlanır).", de: "Möglichst innerhalb von 24 Stunden nach Exanthembeginn einnehmen; ausreichende Hydratation sichern (Nierenfunktion beachten).", en: "Start ideally within 24 hours of rash onset; maintain adequate hydration (adjust dose for renal function)." },
          frequency: { tr: "Günde 5 kez 800 mg (~4 saat arayla, gece dozu hariç).", de: "5-mal täglich 800 mg (ca. alle 4 Stunden, nachts Pause).", en: "800 mg 5 times daily (~every 4 hours, omitting the night dose)." },
          duration: { tr: "5–7 gün (kılavuza ve immün duruma göre).", de: "5 bis 7 Tage (je nach Leitlinie und Immunstatus).", en: "5 to 7 days depending on guideline and immune status." },
          cautions: { tr: "Böbrek yetmezliğinde doz azaltılır; immünsüpresyon ve gebelikte iv asiklovir ve hastane değerlendirmesi gerekir.", de: "Dosisanpassung bei Niereninsuffizienz; bei Immunsuppression oder Schwangerschaft i.v.-Therapie/Klinik prüfen.", en: "Adjust dose in renal impairment; intravenous therapy and hospital assessment may be required in immunosuppression or pregnancy." },
          refs: ["aciclovir", "varicella_rev"]
        }
      ],
      escalate: {
        tr: "Pnömoni (öksürük/nefes darlığı), ensefalit/ataksi, bakteriyel süperenfeksiyon, gebelik veya immünsüpresyonda acil hastane sevki yap.[2]",
        de: "Bei Pneumonie, ZNS-Symptomen (Ataxie/Enzephalitis), Superinfektion, Schwangerschaft oder Immunsuppression umgehend klinisch einweisen.[2]",
        en: "Urgently refer to hospital for pneumonia, CNS signs (ataxia/encephalitis), bacterial superinfection, pregnancy, or immunosuppression.[2]"
      },
      sources: ["aciclovir", "varicella_rev"]
    },

    "1.51": {
      therapy: {
        tr: "Kutanöz siğillerin çoğu 1–2 yıl içinde kendiliğinden geriler; aktif tedavi gerekirse salisilik asit veya salisilik asit + 5-florourasil solüsyonu ya da kriyoterapi ilk basamaktır.[1][2]",
        de: "Viele kutane Warzen bilden sich innerhalb von 1–2 Jahren spontan zurück; bei Therapiebedarf sind Salicylsäure, Salicylsäure + 5-Fluorouracil oder Kryotherapie Erstlinie.[1][2]",
        en: "Many cutaneous warts resolve spontaneously within 1–2 years; when treatment is desired, salicylic acid, salicylic acid + 5-fluorouracil, or cryotherapy are first-line.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "5-Fluorourasil %0,5 + Salisilik asit %10 (solüsyon)", de: "Fluorouracil 0,5 % + Salicylsäure 10 % (Lösung)", en: "Fluorouracil 0.5% + salicylic acid 10% (solution)" },
          product: "5-Fluorouracil 0,5 % / Salicylsäure 10 %",
          use: { tr: "Yalnızca siğilin üzerine noktasal sür (çevre sağlam deriye taşırma; öncesinde oluşan beyaz filmi soy).", de: "Nur punktuell auf jede Warze auftragen (umgebende gesunde Haut schützen; Film vorher abziehen).", en: "Apply strictly to each wart only (protect surrounding healthy skin; peel off old film before reapplying)." },
          frequency: { tr: "Günde 2–3 kez.", de: "2- bis 3-mal täglich.", en: "2 to 3 times daily." },
          duration: { tr: "Ortalama 6 hafta; iyileşme sonrası yaklaşık 1 hafta daha devam edilir.", de: "Durchschnittlich 6 Wochen; nach Abheilung noch ca. 1 Woche fortführen.", en: "Average 6 weeks; continue for about 1 week after clearance." },
          cautions: { tr: "Bebeklerde ve emzirme döneminde kontrendike; böbrek yetmezliğinde geniş alana uygulanmaz, gözden uzak tut.", de: "Kontraindiziert bei Säuglingen und in der Stillzeit; nicht großflächig bei Niereninsuffizienz, Augenkontakt meiden.", en: "Contraindicated in infants and during breastfeeding; avoid large areas in renal impairment and keep away from eyes." },
          refs: ["verrumal"]
        }
      ],
      escalate: {
        tr: "İmmünosüpresyon, ülsere/kanamalı hızlı büyüyen periungual/plantar lezyon (verrüköz karsinom veya amelanotik melanom dışlaması) için biyopsi ve dermatoloji sevki yap.[2]",
        de: "Bei Immunsuppression oder ulzerierten, rasch wachsenden periungualen/plantaren Läsionen (Ausschluss verruköses Karzinom/Melanom) Biopsie veranlassen.[2]",
        en: "Refer for biopsy in immunosuppression or ulcerated, rapidly growing periungual/plantar lesions to exclude verrucous carcinoma or melanoma.[2]"
      },
      sources: ["verrumal", "warts_rev"]
    },

    "1.52": {
      therapy: {
        tr: "Sınırlı non-segmental vitiligoda (özellikle yüz ve aktif alanlar) topikal kalsinörin inhibitörleri, güçlü topikal kortikosteroidler (kısa/aralıklı) ve ≥ 12 yaş yüz/vücut tutulumunda (%10 VYA’ya kadar) topikal ruksolitinib 15 mg/g krem seçeneklerdir.[1][2] Yaygın veya hızla ilerleyen vitiligoda dar bant UVB (NB-UVB) standarttır.[2]",
        de: "Bei begrenzter nicht-segmentaler Vitiligo sind topische Calcineurininhibitoren, potente topische Glukokortikoide (intermittierend) sowie ab 12 Jahren (bis 10 % KOF) Ruxolitinib 15 mg/g Creme Optionen.[1][2] Bei ausgedehntem oder aktiv progredientem Befall ist Schmalband-UVB (NB-UVB) Standard.[2]",
        en: "In limited non-segmental vitiligo, topical calcineurin inhibitors, intermittent potent topical glucocorticoids, and topical ruxolitinib 15 mg/g cream (aged ≥ 12 years, up to 10% BSA) are options.[1][2] Narrowband UVB (NB-UVB) is standard for widespread or rapidly progressing disease.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Ruksolitinib 15 mg/g (krem; ≥ 12 yaş non-segmental vitiligo)", de: "Ruxolitinib 15 mg/g (Creme; nicht-segmentale Vitiligo ab 12 Jahren)", en: "Ruxolitinib 15 mg/g (cream; non-segmental vitiligo aged ≥ 12)" },
          product: "Ruxolitinib 1,5 %",
          use: { tr: "Vücut yüzeyinin en fazla %10’una kadar depigmente alanlara ince tabaka halinde sür; iki uygulama arasında en az 8 saat bırak.", de: "Dünn auf depigmentierte Areale bis maximal 10 % der Körperoberfläche auftragen; mindestens 8 Stunden Abstand zwischen zwei Anwendungen.", en: "Apply thinly to depigmented areas up to a maximum of 10% BSA; leave at least 8 hours between applications." },
          frequency: { tr: "Günde 2 kez.", de: "Zweimal täglich.", en: "Twice daily." },
          duration: { tr: "Uzman hekim başlatır ve izler; tatmin edici repigmentasyon çoğu hastada 24 hafta ve üzerinde değerlendirilir.", de: "Einleitung und Überwachung fachärztlich; Ansprechen wird oft ab 24 Wochen beurteilt.", en: "Initiated and monitored by specialists; satisfactory repigmentation is typically assessed at 24+ weeks." },
          cautions: { tr: "Gebelik ve emzirmede kontrendike; tedavi alanında akne veya lokal reaksiyonlar görülebilir.", de: "Kontraindiziert in Schwangerschaft und Stillzeit; lokale Akne oder Reaktionen im Behandlungsfeld möglich.", en: "Contraindicated in pregnancy and breastfeeding; application-site acne or local reactions may occur." },
          refs: ["opzelura"]
        }
      ],
      escalate: {
        tr: "Hızlı yayılan aktif vitiligo (mini-nabız sistemik steroid/NB-UVB değerlendirmesi), geniş tutulum (>%10 VYA) veya psikososyal etkide dermatolojiye yönlendir.[2]",
        de: "Bei rascher Progression (Prüfung von NB-UVB/Systemtherapie), Ausdehnung >10 % KOF oder starker Belastung fachärztlich überweisen.[2]",
        en: "Refer to dermatology for rapidly spreading active vitiligo (NB-UVB/systemic pulse consideration), >10% BSA, or marked psychosocial impact.[2]"
      },
      sources: ["opzelura", "vitiligo_gl"]
    },

    "1.53": {
      therapy: {
        tr: "Kserozis kutis ve yaşlılık kaşıntısında temel tedavi ılık kısa duşlar, sabunsuz/pH-nötr temizleyiciler ve düzenli lipid/nem tutucu (ör. %5–10 üre) içeren bariyer kremlerdir.[1] Asteatotik egzama (ekzema kraküle) gelişirse kısa süreli hafif-orta topikal kortikosteroid (ör. prednikarbat) eklenir.[1][2]",
        de: "Basis bei Xerosis cutis und Alterspruritus sind kurzes lauwarmes Duschen, milde syndetbasierte Reinigung und konsequente rückfettende Basispflege (z. B. 5–10 % Harnstoff).[1] Bei Exsikkationsekzem wird kurzfristig ein topisches Glukokortikoid (z. B. Prednicarbat) ergänzt.[1][2]",
        en: "In xerosis cutis and pruritus of ageing, brief lukewarm bathing, soap-free cleansers, and regular lipid- and humectant-rich emollients (e.g. 5–10% urea) are foundational.[1] If asteatotic eczema develops, add a short course of a mild-to-moderate topical glucocorticoid (e.g. prednicarbate).[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Prednikarbat 2,5 mg/g (krem; asteatotik egzama alevlenmesinde)", de: "Prednicarbat 2,5 mg/g (Creme; bei Exsikkationsekzem)", en: "Prednicarbate 2.5 mg/g (cream; for asteatotic eczema flare)" },
          product: "Prednicarbat 0,25 %",
          use: { tr: "Çatlak, kızarık egzamatöz alanlara ince tabaka halinde sür; düzenli üre/lipid nemlendirici ile birlikte kullan.", de: "Dünn auf gerötete, rissige Ekzemareale auftragen; parallel tägliche Basispflege fortführen.", en: "Apply thinly to fissured, erythematous eczematous areas; continue daily emollients alongside." },
          frequency: { tr: "Günde 1 kez.", de: "1-mal täglich.", en: "Once daily." },
          duration: { tr: "Kısa süreli (1–2 hafta); 4 haftadan uzun kesintisiz uygulamadan kaçın.", de: "Kurzfristig (1–2 Wochen); nicht länger als 4 Wochen ununterbrochen anwenden.", en: "Short-term (1–2 weeks); avoid continuous treatment beyond 4 weeks." },
          cautions: { tr: "Atrofik yaşlı derisinde uzun süreli steroidlerden kaçın; sekonder enfeksiyonda tek başına kullanılmaz.", de: "Auf atropher Altershaut lange Steroidgabe vermeiden; bei Superinfektion nicht allein anwenden.", en: "Avoid prolonged steroids on atrophic elderly skin; do not use alone if superinfected." },
          refs: ["dermatop"]
        }
      ],
      escalate: {
        tr: "Deri kuruluğu düzeltilmesine rağmen süren yaygın kaşıntıda sistemik nedenleri (böbrek/karaciğer, tiroid, demir, hematolojik) araştır ve uyuz/büllöz pemfigoidi dışla.[1]",
        de: "Bei trotz Basispflege persistierendem Pruritus internistische Ursachen (Niere, Leber, Schilddrüse, Eisen, Hämatologie) sowie Skabies/bullöses Pemphigoid abklären.[1]",
        en: "If pruritus persists despite optimal emollients, investigate systemic causes (renal, hepatic, thyroid, iron, haematology) and exclude scabies or bullous pemphigoid.[1]"
      },
      sources: ["xerosis_gl", "dermatop"]
    }
  };

  for (const entry of Object.values(B2)) {
    entry.sources = entry.sources.map(key => S[key]);
    for (const item of entry.prescriptions) item.refs = item.refs.map(key => S[key]);
  }
  window.DOCUTIS_PRAXIS_TREATMENTS = Object.freeze(Object.assign({}, window.DOCUTIS_PRAXIS_TREATMENTS || {}, B2));
})();
