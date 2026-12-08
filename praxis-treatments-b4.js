/* Praxis treatment blocks (Batch 4 of 4): chapters 2.21–2.39.
   Loaded lazily after praxis-treatments-b3.js and merged into window.DOCUTIS_PRAXIS_TREATMENTS.
   Every dose, frequency, duration, age limit, and contraindication is taken from the cited source.
   Educational draft, clinician review pending. Languages: Turkish (tr), German (de), English (en). */
(function () {
  "use strict";

  const S = {
    dermoxin: ["Fachinformation · Dermoxin 0,5 mg/g (Clobetasolpropionat)", "https://info-patient.de/dermoxin-creme-174943/zusammenfassende-informationen"],
    ecural: ["Fachinformation · Ecural 1 mg/g (Mometasonfuroat, Organon)", "https://www.organon.com/germany/wp-content/uploads/sites/38/2025/05/007691_73514_100_DL_ECURAL_229062.pdf"],
    cetirizin: ["Fachinformation · Cetirizin AbZ 10 mg", "https://info-patient.de/cetirizin-abz-10-mg-filmtabletten-173147/zusammenfassende-informationen"],
    lp_gl: ["European S1 Lichen Planus Guideline (PubMed 32678513)", "https://pubmed.ncbi.nlm.nih.gov/32678513/"],
    ls_gl: ["Evidence-based S3 Lichen Sclerosus Guideline (PubMed 27229264)", "https://pubmed.ncbi.nlm.nih.gov/27229264/"],
    mel_gl: ["ESMO Cutaneous Melanoma Guideline (PubMed 39550033)", "https://pubmed.ncbi.nlm.nih.gov/39550033/"],
    mcc_gl: ["ESMO-EURACAN Merkel Cell Carcinoma Guideline (PubMed 38796285)", "https://pubmed.ncbi.nlm.nih.gov/38796285/"],
    mf_gl: ["ESMO Primary Cutaneous Lymphoma Guideline (PubMed 29878045)", "https://pubmed.ncbi.nlm.nih.gov/29878045/"],
    nf_rev: ["Necrotizing Fasciitis Management Review (PubMed 38250213)", "https://pubmed.ncbi.nlm.nih.gov/38250213/"],
    ped_rev: ["Pediculosis Capitis Treatment Review (PubMed 37829988)", "https://pubmed.ncbi.nlm.nih.gov/37829988/"],
    pv_gl: ["EADV S2k Pemphigus Guideline (PubMed 32830877)", "https://pubmed.ncbi.nlm.nih.gov/32830877/"],
    photo_rev: ["Drug-Induced Photosensitivity Review (PubMed 30888626)", "https://pubmed.ncbi.nlm.nih.gov/30888626/"],
    pr_rev: ["Pityriasis Rosea Updated Review (PubMed 32964824)", "https://pubmed.ncbi.nlm.nih.gov/32964824/"],
    prp_rev: ["Pityriasis Rubra Pilaris Management Review (PubMed 29184428)", "https://pubmed.ncbi.nlm.nih.gov/29184428/"],
    ple_rev: ["Polymorphic Light Eruption Management (PubMed 34676645)", "https://pubmed.ncbi.nlm.nih.gov/34676645/"],
    pn_gl: ["BAD Living Guideline for Nodular Prurigo (PubMed 41783941)", "https://pubmed.ncbi.nlm.nih.gov/41783941/"],
    ssss_rev: ["Pediatric SSSS Systematic Review (PubMed 40650480)", "https://pubmed.ncbi.nlm.nih.gov/40650480/"],
    syph_gl: ["2020 European Syphilis Guideline (PubMed 33094521)", "https://pubmed.ncbi.nlm.nih.gov/33094521/"],
    tc_gl: ["S1 Guideline: Tinea Capitis (PubMed 32026639)", "https://pubmed.ncbi.nlm.nih.gov/32026639/"],
    tc_coch: ["Systemic Antifungal Therapy for Tinea Capitis (PubMed 27816294)", "https://pubmed.ncbi.nlm.nih.gov/27816294/"],
    ulcus_coch: ["Compression for Venous Leg Ulcers (PubMed 34308565)", "https://pubmed.ncbi.nlm.nih.gov/34308565/"],
    diaper_rev: ["Diaper Dermatitis Presentation and Treatment (PubMed 37861874)", "https://pubmed.ncbi.nlm.nih.gov/37861874/"],
    morph_gl: ["S2k Guideline: Localized Scleroderma (PubMed 38426689)", "https://pubmed.ncbi.nlm.nih.gov/38426689/"]
  };

  const B4 = {
    "2.21": {
      therapy: {
        tr: "Kutanöz liken planusta ilk basamak güçlü veya çok güçlü topikal kortikosteroidlerdir (ör. klobetazol propionat %0,05 veya mometazon furoat %0,1) [1][2][3]. Erozif oral veya genital tutulumda topikal kalsinörin inhibitörleri (takrolimus, endikasyon dışı) düşünülebilir; yaygın, hipertrofik veya skar bırakan saçlı deri/tırnak tutulumunda sistemik retinoidler, kısa süreli sistemik steroid veya fototerapi uzmanlık değerlendirmesiyle planlanır [1].",
        de: "Erstlinientherapie des kutanen Lichen planus sind starke bis sehr starke topische Kortikosteroide (z. B. Clobetasolpropionat 0,05 % oder Mometasonfuroat 0,1 %) [1][2][3]. Bei erosivem oralem oder genitalem Befall können topische Calcineurininhibitoren (Tacrolimus, off-label) erwogen werden; bei ausgedehntem, hypertrophem oder vernarbendem Kopfhaut-/Nagelbefall erfolgen systemische Retinoide, kurzzeitige systemische Steroide oder Phototherapie fachärztlich [1].",
        en: "First-line therapy for cutaneous lichen planus is potent to superpotent topical corticosteroids (e.g., clobetasol propionate 0.05% or mometasone furoate 0.1%) [1][2][3]. For erosive oral or genital involvement, topical calcineurin inhibitors (tacrolimus, off-label) may be considered; extensive, hypertrophic, or scarring scalp/nail disease requires specialist systemic retinoids, short-course systemic steroids, or phototherapy [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Klobetazol propionat 0,5 mg/g krem", de: "Clobetasolpropionat 0,5 mg/g Creme", en: "Clobetasol propionate 0.5 mg/g cream" },
          product: "Clobetasolpropionat 0,05 %",
          use: { tr: "Deri lezyonlarına ince tabaka halinde", de: "Dünn auf die betroffenen Hautstellen auftragen", en: "Apply thinly to affected skin lesions" },
          frequency: { tr: "Günde 1–2 kez [2]", de: "1–2x täglich [2]", en: "1–2 times daily [2]" },
          duration: { tr: "En fazla 2–3 hafta (maks. 50 g/hafta) [2]", de: "Maximal 2–3 Wochen (max. 50 g/Woche) [2]", en: "Maximum 2–3 weeks (max. 50 g/week) [2]" },
          cautions: { tr: "1 yaş altında kontrendike; yüz ve intertriginöz alanlarda kaçının [2].", de: "Unter 1 Jahr kontraindiziert; Gesicht und Intertrigines meiden [2].", en: "Contraindicated under 1 year; avoid face and intertriginous areas [2]." },
          refs: ["dermoxin", "lp_gl"]
        }
      ],
      escalate: {
        tr: "Erozif oral/genital ülserasyon, saçlı deride skar bırakan alopesi (liken planopilaris), tırnak matriksi harabiyeti veya 2–4 haftada yanıtsızlıkta dermatolojiye yönlendirin [1].",
        de: "Bei erosiven oralen/genitalen Ulzerationen, vernarbender Alopezie (Lichen planopilaris), Nagelmatrixverlust oder fehlendem Ansprechen nach 2–4 Wochen fachärztlich überweisen [1].",
        en: "Refer to dermatology for erosive oral/genital ulceration, scarring scalp alopecia (lichen planopilaris), nail matrix damage, or no response after 2–4 weeks [1]."
      },
      sources: ["lp_gl", "dermoxin", "ecural"]
    },
    "2.22": {
      therapy: {
        tr: "Anogenital liken sklerozda ilk basamak çok güçlü topikal kortikosteroid (klobetazol propionat %0,05 merhem/krem) indüksiyonudur [1][2]. Yanıt alındıktan sonra relapsı ve skar gelişimini önlemek için haftada 1–2 kez idame tedavisi planlanabilir [1]. Yumuşatıcı bariyer bakımı eşlik eder; takrolimus (endikasyon dışı) seçilmiş vakalarda alternatiftir [1].",
        de: "Erstlinientherapie des anogenitalen Lichen sclerosus ist eine Induktion mit sehr starken topischen Kortikosteroiden (Clobetasolpropionat 0,05 %) [1][2]. Nach Ansprechen kann eine Erhaltungstherapie (1–2x/Woche) Rezidive und Vernarbung mindern [1]. Begleitend rückfettende Barrierepflege; Tacrolimus (off-label) als Alternative [1].",
        en: "First-line treatment for anogenital lichen sclerosus is induction with a superpotent topical corticosteroid (clobetasol propionate 0.05%) [1][2]. After response, maintenance therapy (1–2 times weekly) helps prevent relapse and scarring [1]. Adjunct barrier emollients are recommended; tacrolimus (off-label) is an alternative [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Klobetazol propionat 0,5 mg/g krem", de: "Clobetasolpropionat 0,5 mg/g Creme", en: "Clobetasol propionate 0.5 mg/g cream" },
          product: "Clobetasolpropionat 0,05 %",
          use: { tr: "Anogenital etkilenen alana bezelye büyüklüğünde ince tabaka", de: "Dünn auf die betroffenen anogenitalen Areale auftragen", en: "Apply thinly to affected anogenital areas" },
          frequency: { tr: "Günde 1 kez [1]", de: "1x täglich [1]", en: "Once daily [1]" },
          duration: { tr: "4–12 hafta indüksiyon (SmPC deri sınırı 2–3 hafta; anogenital uzun süreli şema kılavuz kapsamındadır) [1][2]", de: "4–12 Wochen Induktion (Fachinfo-Grenze 2–3 Wochen; längeres Anogenital-Schema gemäß Leitlinie) [1][2]", en: "4–12 weeks induction (SmPC skin limit 2–3 weeks; extended anogenital regimen per guideline) [1][2]" },
          cautions: { tr: "Kalıcı ülser, hiperkeratoz veya nodülde skuamöz hücreli karsinomu dışlamak için biyopsi gerekir [1].", de: "Bei persistierendem Ulkus, Hyperkeratose oder Knoten Biopsie zum Ausschluss eines Plattenepithelkarzinoms [1].", en: "Biopsy persistent ulcers, hyperkeratosis, or nodules to exclude squamous cell carcinoma [1]." },
          refs: ["ls_gl", "dermoxin"]
        }
      ],
      escalate: {
        tr: "Tedaviye dirençli hiperkeratotik/ülserli alan, hızlı mimari kayıp, fimozis veya çocukluk çağı tutulumu durumunda dermatoloji/jinekoloji/ürolojiye yönlendirin [1].",
        de: "Bei therapieresistenten hyperkeratotischen/ulzerierten Arealen, raschem Architekturverlust, Phimose oder Befall im Kindesalter fachärztlich überweisen [1].",
        en: "Refer to dermatology/gynecology/urology for treatment-resistant hyperkeratotic/ulcerated areas, rapid architectural loss, phimosis, or pediatric disease [1]."
      },
      sources: ["ls_gl", "dermoxin"]
    },
    "2.23": {
      therapy: {
        tr: "Kutanöz melanomda birinci basamak tedavi, şüpheli primer lezyonun eksizyonel biyopsisi ve histolojik kalınlığa (Breslow) göre belirlenen güvenlik sınırıyla yeniden eksizyonudur [1]. Sentinel lenf nodu biyopsisi ve evre III/IV hastalıkta adjuvan veya sistemik immünoterapi/hedefe yönelik tedavi multidisipliner tümör kurulunda planlanır [1]. Ayaktan ilaç reçetesi uygulanmaz [1].",
        de: "Primärtherapie des kutanen Melanoms ist die Exzisionsbiopsie der suspekten Läsion sowie die Nachexzision mit Sicherheitsabstand gemäß Tumordicke (Breslow) [1]. Sentinel-Lymphknotenbiopsie sowie adjuvante oder systemische Immun-/zielgerichtete Therapien ab Stadium III/IV erfolgen über ein interdisziplinäres Tumorboard [1]. Keine ambulante Arzneimittelverordnung [1].",
        en: "Primary therapy for cutaneous melanoma is excisional biopsy of the suspicious lesion followed by wide local excision with margins guided by Breslow thickness [1]. Sentinel lymph node biopsy and adjuvant or systemic immunotherapy/targeted therapy for stage III/IV disease are planned by a multidisciplinary tumor board [1]. No outpatient drug prescription applies [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "Klinik veya dermoskopik olarak melanom şüphesi taşıyan tüm lezyonları gecikmeden eksizyonel biyopsi ve evreleme için dermato-onkolojik merkeze yönlendirin [1].",
        de: "Alle klinisch oder dermatoskopisch melanomsuspekten Läsionen zeitnah zur Exzisionsbiopsie und ggf. Ausbreitungsdiagnostik dermato-onkologisch überweisen [1].",
        en: "Refer all lesions clinically or dermoscopically suspicious for melanoma promptly for excisional biopsy and dermato-oncology staging [1]."
      },
      sources: ["mel_gl"]
    },
    "2.24": {
      therapy: {
        tr: "Merkel hücreli karsinomda tedavi primer tümörün yeterli cerrahi sınırla eksizyonu, sentinel lenf nodu biyopsisi ve yüksek lokal/bölgesel nüks riski nedeniyle çoğu olguda adjuvan radyoterapiden oluşur [1]. Lokal ileri veya metastatik hastalıkta immün kontrol noktası inhibitörleri (avelumab, pembrolizumab) tümör kurulunda planlanır [1]. Ayaktan ilaç reçetesi uygulanmaz [1].",
        de: "Die Therapie des Merkelzellkarzinoms umfasst die weite Exzision des Primärtumors, Sentinel-Lymphknotenbiopsie und meist eine adjuvante Radiotherapie aufgrund des hohen Rezidivrisikos [1]. Bei lokal fortgeschrittener oder metastasierter Erkrankung erfolgen Immuncheckpoint-Inhibitoren (Avelumab, Pembrolizumab) über das Tumorboard [1]. Keine ambulante Arzneimittelverordnung [1].",
        en: "Management of Merkel cell carcinoma comprises wide surgical excision of the primary tumor, sentinel lymph node biopsy, and adjuvant radiotherapy in most cases due to high recurrence risk [1]. Locally advanced or metastatic disease is treated with immune checkpoint inhibitors (avelumab, pembrolizumab) via a tumor board [1]. No outpatient drug prescription applies [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "Merkel hücreli karsinom şüphesi veya histolojik tanısı alan tüm hastaları acilen multidisipliner dermato-onkoloji merkezine yönlendirin [1].",
        de: "Alle Patientinnen und Patienten mit Verdacht auf oder gesichertem Merkelzellkarzinom umgehend an ein zertifiziertes dermato-onkologisches Zentrum überweisen [1].",
        en: "Refer all patients with suspected or confirmed Merkel cell carcinoma urgently to a multidisciplinary dermato-oncology center [1]."
      },
      sources: ["mcc_gl"]
    },
    "2.25": {
      therapy: {
        tr: "Erken evre mikozis fungoideste (yama/plak) deri yönelimli tedaviler tercih edilir: yüksek potent topikal kortikosteroidler, dar bant UVB veya PUVA fototerapi [1]. Tanısal biyopsiler öncesi topikal steroidlere ara verilmesi gerektiğinden tedavi seçimi ve evreleme uzman lenfoma merkezince yürütülür [1]. İleri evrelerde retinoidler, interferon, metotreksat veya hedefe yönelik ajanlar kullanılır [1].",
        de: "In frühen Stadien der Mycosis fungoides (Patch-/Plaque-Stadium) werden hautgerichtete Therapien eingesetzt: hochpotente topische Kortikosteroide, Schmalspektrum-UVB oder PUVA [1]. Da vor diagnostischen Biopsien eine Steroidpause nötig ist, erfolgen Indikationsstellung und Staging fachärztlich im Lymphomzentrum [1]. Fortgeschrittene Stadien erfordern systemische Therapien [1].",
        en: "In early-stage mycosis fungoides (patch/plaque), skin-directed therapies are used: high-potency topical corticosteroids, narrowband UVB, or PUVA [1]. Because topical steroids must be paused before diagnostic biopsies, staging and treatment selection are directed by a specialist lymphoma center [1]. Advanced stages require systemic agents [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "Mikozis fungoides şüphesi, dirençli yama/plaklar, tümör gelişimi veya eritrodermi (Sézary sendromu şüphesi) durumunda kutanöz lenfoma merkezine yönlendirin [1].",
        de: "Bei Verdacht auf Mycosis fungoides, therapieresistenten Patches/Plaques, Tumorbildung oder Erythrodermie (V. a. Sézary-Syndrom) an ein Zentrum für kutane Lymphome überweisen [1].",
        en: "Refer to a cutaneous lymphoma center for suspected mycosis fungoides, refractory patches/plaques, tumor nodules, or erythroderma (suspected Sézary syndrome) [1]."
      },
      sources: ["mf_gl"]
    },
    "2.26": {
      therapy: {
        tr: "Nekrotizan fasiit acil cerrahi ve yoğun bakım gerektiren yaşamı tehdit eden bir yumuşak doku enfeksiyonudur [1]. Tanısal görüntüleme cerrahi eksplorasyonu ve acil radikal debridmanı geciktirmemelidir [1]. Eş zamanlı olarak hastanede intravenöz geniş spektrumlu ampirik antibiyotik tedavisi başlanır [1]. Ayaktan ilaç tedavisi kesinlikle uygulanmaz [1].",
        de: "Die nekrotisierende Fasziitis ist ein lebensbedrohlicher chirurgischer Notfall [1]. Bildgebung darf die sofortige chirurgische Exploration und radikale Nekrosektomie nicht verzögern [1]. Gleichzeitig erfolgt stationär eine kalkulierte intravenöse Breitspektrum-Antibiotikatherapie [1]. Keine ambulante Arzneimitteltherapie [1].",
        en: "Necrotizing fasciitis is a life-threatening surgical emergency [1]. Diagnostic imaging must not delay immediate surgical exploration and radical debridement [1]. Concurrent inpatient intravenous broad-spectrum empiric antibiotics are required [1]. Outpatient pharmacotherapy is never appropriate [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "Bulgularla orantısız ağrı, hızla ilerleyen eritem, hemorajik bül, krepitasyon veya sepsis bulgularında derhal acil servis / cerrahi sevki yapın [1].",
        de: "Bei unverhältnismäßig starken Schmerzen, rasch progredientem Erythem, hämorrhagischen Blasen, Krepitation oder Sepsiszeichen sofortige notärztliche/chirurgische Einweisung [1].",
        en: "Arrange immediate emergency surgical transfer for pain out of proportion, rapidly spreading erythema, hemorrhagic bullae, crepitus, or sepsis [1]."
      },
      sources: ["nf_rev"]
    },
    "2.27": {
      therapy: {
        tr: "Saç bitlenmesinde (pediculosis capitis) ilk basamak fiziksel etki gösteren dimetikon bazlı topikal ürünler veya topikal pedikülisitlerdir (ör. permetrin) [1]. Tüm ürünlerde yumurtadan yeni çıkabilecek nimfleri yakalamak için 8.–10. günde tekrar uygulama ve düzenli ıslak tarama (sirke tarağı) önerilir [1].",
        de: "Erstlinientherapie der Pediculosis capitis sind physikalisch wirksame Dimeticon-Präparate oder topische Pedikulozide (z. B. Permethrin) [1]. Entscheidend ist die Wiederholungsbehandlung an Tag 8–10 gegen nachgeschlüpfte Larven sowie konsequentes nasses Auskämmen mit dem Nissenkamm [1].",
        en: "First-line treatment for pediculosis capitis is physically acting dimeticone preparations or topical pediculicides (e.g., permethrin) [1]. Repeating application on day 8–10 to target newly hatched nymphs plus systematic wet combing with a fine-toothed nit comb is essential [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Dimetikon %4 veya Permetrin %0,5 solüsyon", de: "Dimeticon 4 % oder Permethrin 0,5 % Lösung", en: "Dimeticone 4% or Permethrin 0.5% solution" },
          product: "Dimeticon / Permethrin",
          use: { tr: "Kuru veya nemli (ürüne göre) saç derisi ve tüm saça tam doyurma, ardından ıslak tarama", de: "Kopfhaut und Haar vollständig benetzen (gemäß Präparat), anschließend nass auskämmen", en: "Saturate scalp and hair per product instructions, followed by wet combing" },
          frequency: { tr: "1. gün uygulama, 8–10. günde 1 kez tekrar [1]", de: "Anwendung an Tag 1, Wiederholung 1x an Tag 8–10 [1]", en: "Apply on day 1, repeat once on day 8–10 [1]" },
          duration: { tr: "2 kür (1. ve 8.–10. gün); her 3–4 günde ıslak tarama [1]", de: "2 Anwendungen (Tag 1 und Tag 8–10); nasses Auskämmen alle 3–4 Tage [1]", en: "2 applications (day 1 and day 8–10); wet combing every 3–4 days [1]" },
          cautions: { tr: "Süt çocuklarında yaş sınırını ve yanıcı (alkol içeren) ürün uyarılarını kontrol edin; yakın temaslıları tarayın [1].", de: "Altersgrenzen bei Säuglingen und Entflammbarkeit beachten; enge Kontaktpersonen untersuchen [1].", en: "Check infant age limits and flammability warnings; examine close contacts [1]." },
          refs: ["ped_rev"]
        }
      ],
      escalate: {
        tr: "İki doğru kür sonrası dirençli canlı bit varlığında, sekonder bakteriyel enfeksiyonda veya süt çocuğunda hekim değerlendirmesi gerekir [1].",
        de: "Bei Persistenz lebender Läuse nach zwei korrekten Zyklen, Sekundärinfektion oder Befall bei Säuglingen ärztlich vorstellen [1].",
        en: "Seek medical review if live lice persist after two correct cycles, if secondary bacterial infection occurs, or in infants [1]."
      },
      sources: ["ped_rev"]
    },
    "2.28": {
      therapy: {
        tr: "Pemfigus vulgariste ilk basamak tedavi sistemik kortikosteroidler ile birlikte rituksimab veya steroid koruyucu immünsüpresiflerdir (azatioprin, mikofenolat mofetil) [1]. Tanı (biyopsi + DİF + seroloji) ve tedavi başlangıcı genellikle hastane veya otoimmün büllöz hastalıklar merkezinde yapılır; ayaktan ilk reçete önerilmez [1].",
        de: "Erstlinientherapie des Pemphigus vulgaris sind systemische Kortikosteroide in Kombination mit Rituximab oder steroidsparenden Immunsuppressiva (Azathioprin, Mycophenolatmofetil) [1]. Diagnostik (Biopsie, DIF, Serologie) und Therapieeinleitung erfolgen stationär oder in spezialisierten Zentren [1].",
        en: "First-line therapy for pemphigus vulgaris is systemic corticosteroids combined with rituximab or steroid-sparing immunosuppressants (azathioprine, mycophenolate mofetil) [1]. Diagnosis (biopsy, DIF, serology) and initiation take place inpatient or at specialist autoimmune blistering centers [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "Ağrılı oral erozyonlar, gevşek büller veya pozitif Nikolsky bulgusunda acil dermatoloji / yataklı merkez sevki yapın [1].",
        de: "Bei schmerzhaften oralen Erosionen, schlaffen Blasen oder positivem Nikolski-Zeichen umgehend dermatologisch/stationär einweisen [1].",
        en: "Refer urgently to inpatient dermatology for painful oral erosions, flaccid blisters, or a positive Nikolsky sign [1]."
      },
      sources: ["pv_gl"]
    },
    "2.29": {
      therapy: {
        tr: "Fototoksik ve fotoalerjik reaksiyonlarda temel adım sorumlu sistemik veya topikal ajanın (veya bitki temasının / fitofotodermatit) kesilmesi ve sıkı UV korunmasıdır [1]. Akut dönemde soğuk kompresler, yatıştırıcı nemlendiriciler ve inflamasyonu baskılamak için kısa süreli orta-güçlü topikal kortikosteroidler kullanılır [1][2].",
        de: "Basistherapie phototoxischer und photoallergischer Reaktionen ist das Absetzen des auslösenden Agens (inkl. Pflanzenkontakt bei Phytophotodermatitis) und konsequenter UV-Schutz [1]. Akut helfen kühlende Umschläge, Basistherapie und kurzzeitig mittelstarke bis starke topische Kortikosteroide [1][2].",
        en: "Core management of phototoxic and photoallergic reactions is stopping the culprit systemic/topical agent (or plant exposure in phytophotodermatitis) and strict UV protection [1]. Acute flares are treated with cool compresses, emollients, and short-term potent topical corticosteroids [1][2]."
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g krem", de: "Mometasonfuroat 1 mg/g Creme", en: "Mometasone furoate 1 mg/g cream" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Akut eritemli inflamatuvar alana ince tabaka halinde", de: "Dünn auf akut entzündete Hautareale auftragen", en: "Apply thinly to acutely inflamed areas" },
          frequency: { tr: "Günde 1 kez [2]", de: "1x täglich [2]", en: "Once daily [2]" },
          duration: { tr: "Kısa süreli (genellikle 5–7 gün; yüzde maks. 5 gün) [2]", de: "Kurzzeitig (meist 5–7 Tage; Gesicht max. 5 Tage) [2]", en: "Short-term (typically 5–7 days; face max. 5 days) [2]" },
          cautions: { tr: "2 yaş altında kontrendike; sorumlu ilaç kesilmeden önce reçete eden hekimle koordine olun [1][2].", de: "Unter 2 Jahren kontraindiziert; Absetzen systemischer Auslöser mit verordnender Praxis abstimmen [1][2].", en: "Contraindicated under 2 years; coordinate stopping systemic culprit drugs with the prescriber [1][2]." },
          refs: ["ecural", "photo_rev"]
        }
      ],
      escalate: {
        tr: "Yaygın büllöz yanık tablosu, yüz/göz tutulumu, sistemik semptomlar veya tetikleyicinin belirsiz kaldığı tekrarlayan fotoalerjik dermatitte dermatolojiye yönlendirin [1].",
        de: "Bei großflächiger Blasenbildung, Gesichts-/Augenbeteiligung, systemischen Symptomen oder unklarem photoallergischem Auslöser fachärztlich überweisen [1].",
        en: "Refer for widespread blistering, facial/ocular involvement, systemic symptoms, or unclear recurrent photoallergic triggers [1]."
      },
      sources: ["photo_rev", "ecural"]
    },
    "2.30": {
      therapy: {
        tr: "Pitriyazis rozea kendini sınırlayan (genellikle 4–10 haftada gerileyen) bir tablodur ve çoğu hastada yalnızca bilgilendirme ile semptomatik bakım (yumuşatıcılar, ılık duş) yeterlidir [1]. Kaşıntı belirginse oral H1-antihistaminik veya lokalize kaşıntılı plaklara kısa süreli hafif-orta topikal kortikosteroid eklenebilir [1][2].",
        de: "Pityriasis rosea ist selbstlimitierend (Abheilung meist in 4–10 Wochen); in den meisten Fällen genügen Aufklärung und milde Basistherapie [1]. Bei ausgeprägtem Pruritus können ein orales H1-Antihistaminikum oder kurzzeitig milde bis mittelstarke topische Kortikosteroide eingesetzt werden [1][2].",
        en: "Pityriasis rosea is self-limiting (typically resolving in 4–10 weeks), and reassurance plus bland emollients suffice for most patients [1]. For bothersome pruritus, an oral H1-antihistamine or short-term mild-to-moderate topical corticosteroid may be added [1][2]."
      },
      prescriptions: [
        {
          substance: { tr: "Setirizin dihidroklorür 10 mg film tablet", de: "Cetirizindihydrochlorid 10 mg Filmtabletten", en: "Cetirizine dihydrochloride 10 mg film-coated tablets" },
          product: "Cetirizin 10 mg",
          use: { tr: "Belirgin kaşıntıda oral semptomatik rahatlama için", de: "Zur symptomatischen Juckreizlinderung oral", en: "Oral symptomatic relief of pruritus" },
          frequency: { tr: "12 yaş üzeri: günde 1 kez 10 mg (6–12 yaş: günde 2 kez 5 mg) [2]", de: "Ab 12 Jahren: 1x täglich 10 mg (6–12 Jahre: 2x täglich 5 mg) [2]", en: "Age 12+: 10 mg once daily (age 6–12: 5 mg twice daily) [2]" },
          duration: { tr: "Kaşıntı süresince semptomatik [1][2]", de: "Symptomatisch für die Dauer des Pruritus [1][2]", en: "Symptomatic while pruritus persists [1][2]" },
          cautions: { tr: "Ağır böbrek yetmezliğinde doz ayarı gerekir; 6 yaş altında tablet uygun değildir [2].", de: "Dosisanpassung bei schwerer Niereninsuffizienz; Tablette unter 6 Jahren nicht geeignet [2].", en: "Adjust dose in severe renal impairment; tablets not suitable under age 6 [2]." },
          refs: ["cetirizin", "pr_rev"]
        }
      ],
      escalate: {
        tr: "Avuç içi/taban tutulumu (sekonder sifiliz dışlanmalı), gebelikte başlangıç, atipik veziküler/mukozal lezyonlar veya 12 haftayı aşan seyirde dermatolojiye yönlendirin [1].",
        de: "Bei Palmoplantarbefall (Syphilis-Ausschluss), Auftreten in der Schwangerschaft, atypischen Bläschen/Schleimhautbefall oder Verlauf über 12 Wochen fachärztlich abklären [1].",
        en: "Refer for palmoplantar lesions (exclude secondary syphilis), onset in pregnancy, atypical vesicular/mucosal lesions, or duration beyond 12 weeks [1]."
      },
      sources: ["pr_rev", "cetirizin"]
    },
    "2.31": {
      therapy: {
        tr: "Pitriyazis rubra pilariste (PRP) bariyer onarıcı yoğun nemlendiriciler temel destektir; ancak hastalık sıklıkla eritrodermiye ilerleyebildiğinden sistemik tedavi (asitretin, metotreksat veya seçilmiş dirençli olgularda endikasyon dışı biyolojikler) dermatoloji uzmanlığınca planlanır [1]. Ayaktan standart ilk reçete verilmez [1].",
        de: "Bei Pityriasis rubra pilaris (PRP) bilden intensive Emollienzien die Basis; wegen des häufigen Übergangs in eine Erythrodermie erfolgt die systemische Therapie (Acitretin, Methotrexat oder off-label Biologika) fachärztlich dermatologisch [1]. Keine ambulante Standardverordnung [1].",
        en: "In pityriasis rubra pilaris (PRP), intensive emollients provide supportive care, while systemic therapy (acitretin, methotrexate, or off-label biologics in refractory cases) is initiated by dermatology due to frequent progression toward erythroderma [1]. No standard outpatient prescription applies [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "PRP şüphesi olan tüm hastaları histolojik doğrulama ve sistemik tedavi planlaması için dermatolojiye yönlendirin [1].",
        de: "Alle Patientinnen und Patienten mit Verdacht auf PRP zur histologischen Sicherung und Systemtherapie fachärztlich überweisen [1].",
        en: "Refer all patients with suspected PRP to dermatology for histological confirmation and systemic therapy planning [1]."
      },
      sources: ["prp_rev"]
    },
    "2.32": {
      therapy: {
        tr: "Polimorf ışık erüpsiyonunda temel yaklaşım yüksek koruma faktörlü geniş spektrumlu (UVA + UVB) güneşten koruyucu, koruyucu giysi ve kademeli UV maruziyeti ile önlemedir [1]. Akut kaşıntılı döküntülerde kısa süreli topikal kortikosteroid ve oral H1-antihistaminik semptomatik rahatlama sağlar [1][2][3].",
        de: "Basis bei polymorpher Lichtdermatose ist die Prävention durch hochpotenten Breitband-UV-Schutz (UVA + UVB), Lichtschutzkleidung und schrittweise UV-Exposition [1]. Akute Schübe werden symptomatisch mit kurzzeitigen topischen Kortikosteroiden und oralen H1-Antihistaminika behandelt [1][2][3].",
        en: "Primary management of polymorphic light eruption is prevention with high-SPF broad-spectrum (UVA + UVB) sunscreens, protective clothing, and graded UV exposure [1]. Acute pruritic flares respond symptomatically to short-term topical corticosteroids and oral H1-antihistamines [1][2][3]."
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g krem", de: "Mometasonfuroat 1 mg/g Creme", en: "Mometasone furoate 1 mg/g cream" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Akut kaşıntılı güneş gören alanlara ince tabaka halinde", de: "Dünn auf akut betroffene lichtexponierte Areale auftragen", en: "Apply thinly to acutely affected sun-exposed areas" },
          frequency: { tr: "Günde 1 kez [2]", de: "1x täglich [2]", en: "Once daily [2]" },
          duration: { tr: "Kısa süreli (5–7 gün; yüzde maks. 5 gün) [2]", de: "Kurzzeitig (5–7 Tage; Gesicht max. 5 Tage) [2]", en: "Short-term (5–7 days; face max. 5 days) [2]" },
          cautions: { tr: "2 yaş altında kontrendike; lupus veya ilaç fotosensitivitesini dışlayın [1][2].", de: "Unter 2 Jahren kontraindiziert; Lupus und Phototoxizität abgrenzen [1][2].", en: "Contraindicated under 2 years; exclude lupus and drug photosensitivity [1][2]." },
          refs: ["ecural", "ple_rev"]
        },
        {
          substance: { tr: "Setirizin dihidroklorür 10 mg film tablet", de: "Cetirizindihydrochlorid 10 mg Filmtabletten", en: "Cetirizine dihydrochloride 10 mg film-coated tablets" },
          product: "Cetirizin 10 mg",
          use: { tr: "Akut dönemde kaşıntının azaltılması için oral", de: "Oral zur Juckreizlinderung im akuten Schub", en: "Oral relief of acute pruritus" },
          frequency: { tr: "12 yaş üzeri: günde 1 kez 10 mg [3]", de: "Ab 12 Jahren: 1x täglich 10 mg [3]", en: "Age 12+: 10 mg once daily [3]" },
          duration: { tr: "Akut şikayet süresince [1][3]", de: "Für die Dauer akuter Beschwerden [1][3]", en: "During acute symptoms [1][3]" },
          cautions: { tr: "Ağır böbrek yetmezliğinde doz uyarlaması gerekir [3].", de: "Bei schwerer Niereninsuffizienz Dosis anpassen [3].", en: "Adjust dose in severe renal impairment [3]." },
          refs: ["cetirizin", "ple_rev"]
        }
      ],
      escalate: {
        tr: "Çok düşük UV maruziyetinde bile şiddetli alevlenme, yüz/sistemik bulgular (lupus şüphesi) veya fotohardening gereksiniminde dermatolojiye yönlendirin [1].",
        de: "Bei schweren Schüben schon nach minimaler UV-Exposition, Gesichts-/Systemzeichen (V. a. Lupus) oder Bedarf an Photohardening fachärztlich überweisen [1].",
        en: "Refer for severe flares after minimal UV exposure, facial/systemic signs (suspected lupus), or need for medical photohardening [1]."
      },
      sources: ["ple_rev", "ecural", "cetirizin"]
    },
    "2.33": {
      therapy: {
        tr: "Kronik nodüler prurigoda temel basamak düzenli bariyer nemlendiricileri, kaşıntı-kaşıma döngüsünün kırılması ve kalınlaşmış nodüllere kısa süreli çok güçlü topikal kortikosteroid uygulanmasıdır [1][2]. Altta yatan sistemik/nöropatik nedenler araştırılır; orta-ağır dirençli olgularda fototerapi veya hedefe yönelik biyolojikler (dupilumab, nemolizumab) dermatoloji tarafından başlanır [1].",
        de: "Basistherapie der chronischen nodulären Prurigo sind konsequente Emollienzien, Durchbrechung des Juck-Kratz-Zyklus und kurzzeitige sehr starke topische Kortikosteroide auf verdickte Knoten [1][2]. Systemische Ursachen müssen abgeklärt werden; bei Therapieresistenz erfolgen Phototherapie oder Biologika (Dupilumab, Nemolizumab) fachärztlich [1].",
        en: "Baseline therapy for chronic nodular prurigo consists of regular emollients, breaking the itch-scratch cycle, and short-term superpotent topical corticosteroids on thickened nodules [1][2]. Underlying systemic causes should be evaluated; refractory cases require dermatology-led phototherapy or biologics (dupilumab, nemolizumab) [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Klobetazol propionat 0,5 mg/g krem", de: "Clobetasolpropionat 0,5 mg/g Creme", en: "Clobetasol propionate 0.5 mg/g cream" },
          product: "Clobetasolpropionat 0,05 %",
          use: { tr: "Yalnızca kalınlaşmış hiperkeratotik nodüller üzerine ince tabaka", de: "Dünn gezielt auf verdickte hyperkeratotische Knoten auftragen", en: "Apply thinly to thickened hyperkeratotic nodules only" },
          frequency: { tr: "Günde 1–2 kez [2]", de: "1–2x täglich [2]", en: "1–2 times daily [2]" },
          duration: { tr: "En fazla 2–3 hafta (maks. 50 g/hafta) [2]", de: "Maximal 2–3 Wochen (max. 50 g/Woche) [2]", en: "Maximum 2–3 weeks (max. 50 g/week) [2]" },
          cautions: { tr: "1 yaş altında kontrendike; çevre sağlam deriye ve yüze sürmeyin [2].", de: "Unter 1 Jahr kontraindiziert; umgebende gesunde Haut und Gesicht aussparen [2].", en: "Contraindicated under 1 year; spare surrounding normal skin and face [2]." },
          refs: ["dermoxin", "pn_gl"]
        }
      ],
      escalate: {
        tr: "Topikal tedaviye yanıtsız yaygın nodüller, uyku bozukluğu veya sistemik kaşıntı nedeni şüphesinde fototerapi ve biyolojik değerlendirme için dermatolojiye yönlendirin [1].",
        de: "Bei therapieresistenten ausgedehnten Knoten, Schlafstörungen oder Verdacht auf systemische Pruritusursache zur Phototherapie oder Systemtherapie fachärztlich überweisen [1].",
        en: "Refer to dermatology for phototherapy or systemic biologic evaluation in widespread refractory nodules, sleep disruption, or suspected systemic pruritus [1]."
      },
      sources: ["pn_gl", "dermoxin"]
    },
    "2.34": {
      therapy: {
        tr: "Stafilokokal haşlanmış deri sendromu (SSSS) özellikle süt çocukları ve küçük çocuklarda acil yataklı pediatrik/dermatolojik tedavi gerektirir [1]. Tedavide intravenöz anti-stafilokokal antibiyotik (ör. flukloksasilin), sıvı-elektrolit desteği, ağrı kontrolü ve yapışmayan nazik yara örtüleri yer alır; topikal veya sistemik steroid verilmez [1].",
        de: "Das Staphylococcal Scalded Skin Syndrome (SSSS) erfordert insbesondere bei Säuglingen und Kleinkindern eine sofortige stationäre pädiatrisch-dermatologische Therapie [1]. Diese umfasst intravenöse staphylokokkenwirksame Antibiotika (z. B. Flucloxacillin), Flüssigkeits-/Elektrolytausgleich, Analgesie und nicht-haftende Wundauflagen; keine Steroide [1].",
        en: "Staphylococcal scalded skin syndrome (SSSS) requires urgent inpatient pediatric/dermatology management, especially in infants and young children [1]. Care comprises intravenous anti-staphylococcal antibiotics (e.g., flucloxacillin), fluid/electrolyte replacement, analgesia, and non-adherent wound dressings; avoid steroids [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "Çocukta ağrılı yaygın eritem, kıvrımlarda yüzeysel soyulma veya pozitif Nikolsky bulgusunda derhal acil pediatrik hastane sevki yapın [1].",
        de: "Bei schmerzhaftem diffusem Erythem, oberflächlicher Ablösung in den Beugen oder positivem Nikolski-Zeichen im Kindesalter sofortige stationäre Einweisung [1].",
        en: "Arrange immediate pediatric inpatient referral for tender diffuse erythema, flexural superficial desquamation, or positive Nikolsky sign in a child [1]."
      },
      sources: ["ssss_rev"]
    },
    "2.35": {
      therapy: {
        tr: "Sifilizde evreye göre tek doz veya haftalık üç doz intramusküler benzatin benzilpenisilin standart ilk basamak tedavidir [1]. Penisilin alerjisi, gebelik, HIV koenfeksiyonu veya nöro-/oküler/otik tutulumda kılavuza özgü alternatifler ve desensitizasyon/IV rejimler uzmanlık gerektirir; partner tedavisi ve serolojik takip şarttır [1].",
        de: "Standardtherapie der Syphilis ist stadienabhängig Benzathin-Benzylpenicillin intramuskulär (einmalig im Frühstadium, dreimal wöchentlich bei Spätlatenz) [1]. Bei Penicillinallergie, Schwangerschaft, HIV-Koinfektion oder Neuro-/Okulär-/Otosyphilis gelten spezielle Leitlinienprotokolle; Partnertherapie und serologische Kontrolle sind obligat [1].",
        en: "Standard therapy for syphilis is stage-directed intramuscular benzathine penicillin G (single dose in early syphilis; three weekly doses in late latent syphilis) [1]. Penicillin allergy, pregnancy, HIV co-infection, or neuro-/ocular/otic syphilis require specialist guideline regimens; partner management and serological follow-up are mandatory [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Benzatin benzilpenisilin 2,4 Mio. I.E.", de: "Benzathin-Benzylpenicillin 2,4 Mio. I.E.", en: "Benzathine benzylpenicillin 2.4 million IU" },
          product: "Benzathin-Benzylpenicillin",
          use: { tr: "Erken sifiliz (primer, sekonder, <1 yıl erken latent): derin intramusküler enjeksiyon", de: "Frühsyphilis (primär, sekundär, <1 Jahr frühlatent): tief intramuskulär", en: "Early syphilis (primary, secondary, <1 year early latent): deep intramuscular injection" },
          frequency: { tr: "Tek doz (geç latent/bilinmeyen sürede: haftada 1 kez, gün 1, 8, 15) [1]", de: "Einmalgabe (bei Spätlatenz/unklarer Dauer: 1x wöchentlich an Tag 1, 8, 15) [1]", en: "Single dose (late latent/unknown duration: once weekly on days 1, 8, 15) [1]" },
          duration: { tr: "1 gün (geç latentte 3 hafta) [1]", de: "1 Tag (bei Spätlatenz 3 Wochen) [1]", en: "1 day (3 weeks in late latent) [1]" },
          cautions: { tr: "Asla intravenöz enjekte etmeyin; Jarisch-Herxheimer reaksiyonu ve penisilin alerjisi açısından bilgilendirin ve gözlemleyin [1].", de: "Niemals intravasal injizieren; über Jarisch-Herxheimer-Reaktion aufklären und Penicillinallergie ausschließen [1].", en: "Never inject intravascularly; exclude penicillin allergy and counsel on Jarisch-Herxheimer reaction [1]." },
          refs: ["syph_gl"]
        }
      ],
      escalate: {
        tr: "Nörolojik, oküler veya otik belirtilerde, gebelikte veya penisilin alerjisi olan gebelerde acil enfeksiyon hastalıkları / dermatoloji merkezine yönlendirin [1].",
        de: "Bei neurologischen, okulären oder otologischen Symptomen, in der Schwangerschaft oder bei Penicillinallergie in der Schwangerschaft sofort an ein infektiologisches/dermatologisches Zentrum überweisen [1].",
        en: "Refer urgently to infectious diseases/dermatology for neurological, ocular, or otic symptoms, pregnancy, or penicillin allergy in pregnancy [1]."
      },
      sources: ["syph_gl"]
    },
    "2.36": {
      therapy: {
        tr: "Tinea kapitis yalnızca topikal tedaviyle iyileşmez; mikolojik örnek alındıktan sonra etken mantara (Trichophyton vs. Microsporum) göre sistemik antifungal (terbinafin, itrakonazol, flukonazol veya griseofulvin) verilir [1][2]. Spor yayılımını azaltmak için topikal antifungal şampuan (ör. ketokonazol veya selenyum sülfür) eklenir; aile içi tarama yapılır [1].",
        de: "Die Tinea capitis heilt topisch allein nicht aus; nach mykologischer Probenahme erfolgt eine erregerspezifische (Trichophyton vs. Microsporum) systemische Antimykose (Terbinafin, Itraconazol, Fluconazol oder Griseofulvin) [1][2]. Begleitend antimykotisches Shampoo (z. B. Ketoconazol) zur Sporenreduktion sowie Familienuntersuchung [1].",
        en: "Tinea capitis does not resolve with topical therapy alone; after mycological sampling, pathogen-directed systemic antifungals (terbinafine, itraconazole, fluconazole, or griseofulvin) are required based on Trichophyton vs. Microsporum species [1][2]. Adjunct antifungal shampoo (e.g., ketoconazole) reduces spore shedding, and household contacts should be screened [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Terbinafin oral (kiloya göre çocuk dozu; erişkin 250 mg tablet)", de: "Terbinafin oral (gewichtsadaptiert bei Kindern; Erwachsene 250 mg Tablette)", en: "Oral terbinafine (weight-based in children; adults 250 mg tablet)" },
          product: "Terbinafin 250 mg",
          use: { tr: "Trichophyton türlerinde ilk tercih (çocuklarda ürün yaş sınırına göre endikasyon dışı olabilir) [1][2]", de: "Mittel der Wahl bei Trichophyton-Spezies (bei Kindern je nach Präparat ggf. off-label) [1][2]", en: "Preferred for Trichophyton species (may be off-label in children depending on product license) [1][2]" },
          frequency: { tr: "Günde 1 kez (>40 kg ve erişkin: 250 mg; 20–40 kg: 125 mg; <20 kg: 62,5 mg) [1]", de: "1x täglich (>40 kg und Erwachsene: 250 mg; 20–40 kg: 125 mg; <20 kg: 62,5 mg) [1]", en: "Once daily (>40 kg and adults: 250 mg; 20–40 kg: 125 mg; <20 kg: 62.5 mg) [1]" },
          duration: { tr: "Genellikle 4 hafta (mikolojik iyileşmeye göre uyarlanır) [1]", de: "Meist 4 Wochen (Anpassung nach mykologischer Kontrolle) [1]", en: "Typically 4 weeks (guided by mycological clearance) [1]" },
          cautions: { tr: "Microsporum canis'te itrakonazol veya griseofulvin tercih edilebilir; tedavi öncesi/sırasında karaciğer enzimlerini ve çocuk ruhsat durumunu kontrol edin [1][2].", de: "Bei Microsporum canis sind Itraconazol oder Griseofulvin oft überlegen; Leberwerte und pädiatrische Zulassung prüfen [1][2].", en: "For Microsporum canis, itraconazole or griseofulvin may be preferred; check liver function and pediatric licensing [1][2]." },
          refs: ["tc_gl", "tc_coch"]
        }
      ],
      escalate: {
        tr: "Kerion (ağrılı püstüler kitle — insizyon yapılmamalı), kreş/okul salgını, Microsporum şüphesi veya yanıt vermeyen çocukluk çağı olgularını dermatolojiye/pediatriye yönlendirin [1].",
        de: "Bei Kerion celsi (nicht inzidieren!), Kita-/Schulausbruch, V. a. Microsporum oder fehlendem Ansprechen im Kindesalter dermatologisch/pädiatrisch überweisen [1].",
        en: "Refer for kerion (do not incise!), daycare/school outbreaks, suspected Microsporum, or non-responding pediatric cases [1]."
      },
      sources: ["tc_gl", "tc_coch"]
    },
    "2.37": {
      therapy: {
        tr: "Venöz bacak ülserinde temel tedavi, arteriyel dolaşım (ABI/Doppler) doğrulandıktan sonra uygulanan kademeli kompresyon tedavisidir [1]. Nemli yara bakımı ve çevre staz dermatitinin korunması eşlik eder; klinik enfeksiyon yoksa rutin sistemik antibiyotik verilmez ve standart ayaktan ilaç reçetesi gerekmez [1].",
        de: "Grundpfeiler der Therapie des Ulcus cruris venosum ist nach Ausschluss einer relevanten PAVK (ABI/Doppler) die konsequente Kompressionstherapie [1]. Begleitend feuchte Wundbehandlung und Hautschutz der Umgebung; ohne klinische Infektion keine routinemäßige systemische Antibiose [1].",
        en: "The cornerstone of venous leg ulcer treatment is graduated compression therapy after excluding significant arterial disease (ABPI/Doppler) [1]. Moist wound care and periwound skin protection accompany compression; routine systemic antibiotics are avoided without clinical infection [1]."
      },
      prescriptions: [],
      escalate: {
        tr: "Düşük ABI/iskemi bulgusu, hızla yayılan selülit/sepsis veya 4–6 haftalık kompresyona rağmen iyileşmeyen atipik ülserde (biyopsi gereksinimi) damar cerrahisi/dermatolojiye yönlendirin [1].",
        de: "Bei pathologischem ABI/Ischämiezeichen, rascher Phlegmone/Sepsis oder fehlender Heilung nach 4–6 Wochen konsequenter Kompression (Biopsie erwägen) gefäßmedizinisch/dermatologisch überweisen [1].",
        en: "Refer to vascular surgery/dermatology for low ABPI/ischemia, spreading cellulitis/sepsis, or atypical ulcers failing to heal after 4–6 weeks of compression (consider biopsy) [1]."
      },
      sources: ["ulcus_coch"]
    },
    "2.38": {
      therapy: {
        tr: "İrritan bez dermatitinde ilk basamak sık bez değişimi, bezsiz havalandırma, nazik temizlik ve çinko oksit veya petrolatum bazlı koruyucu bariyer pastalardır [1]. Kıvrım tutulumu ve satellit püstüllerle seyreden Candida süperenfeksiyonunda topikal nistatin veya azol eklenir [1].",
        de: "Erstlinientherapie der irritativen Windeldermatitis sind häufiges Wickeln, Luftkontakt, milde Reinigung sowie Barrierepasten mit Zinkoxid oder Petrolatum [1]. Bei Befall der Hautfalten und Satellitenpusteln (Candida-Superinfektion) wird topisch mit Nystatin oder einem Azol behandelt [1].",
        en: "First-line management of irritant diaper dermatitis is frequent diaper changes, diaper-free airing, gentle cleansing, and barrier pastes containing zinc oxide or petrolatum [1]. When folds and satellite pustules indicate Candida superinfection, topical nystatin or an azole is added [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Çinko oksit bariyer pastası (Candida varsa Nistatin 100.000 I.E./g + Çinko oksit)", de: "Zinkoxid-Schutzpaste (bei Candida: Nystatin 100.000 I.E./g + Zinkoxid)", en: "Zinc oxide barrier paste (if Candida: Nystatin 100,000 IU/g + zinc oxide)" },
          product: "Nystatin / Zinkoxid",
          use: { tr: "Temiz ve kuru bez bölgesine ince koruyucu tabaka halinde", de: "Dünn auf die gereinigte, trockene Windelregion auftragen", en: "Apply thinly to clean, dry diaper area" },
          frequency: { tr: "Her bez değişiminde (antimikotik eklenirse günde 2–4 kez) [1]", de: "Bei jedem Windelwechsel (mit Antimykotikum 2–4x täglich) [1]", en: "With every diaper change (if antifungal added: 2–4 times daily) [1]" },
          duration: { tr: "Belirtiler gerileyene kadar (Candida için iyileşme sonrası birkaç gün daha) [1]", de: "Bis zur Abheilung (bei Candida einige Tage darüber hinaus) [1]", en: "Until resolution (for Candida, continue a few days past clearance) [1]" },
          cautions: { tr: "Güçlü topikal steroidlerden bez bölgesinde (oklüzyon etkisi) kaçının [1].", de: "Starke topische Steroide im Windelbereich wegen Okklusionswirkung meiden [1].", en: "Avoid potent topical steroids in the diaper area due to occlusion [1]." },
          refs: ["diaper_rev"]
        }
      ],
      escalate: {
        tr: "Ülserasyon, nodüler lezyonlar, purpura, ateş, gelişme geriliği veya tedaviye dirençte (psoriasis, Langerhans hücreli histiyositoz, çinko eksikliği ayırımı için) pediatri/dermatolojiye yönlendirin [1].",
        de: "Bei Ulzerationen, Knoten, Purpura, Fieber, Gedeihstörung oder Therapieresistenz (Abgrenzung Psoriasis, Langerhans-Zell-Histiozytose, Zinkmangel) pädiatrisch/dermatologisch abklären [1].",
        en: "Refer to pediatrics/dermatology for ulceration, nodules, purpura, fever, failure to thrive, or refractory disease (to exclude psoriasis, Langerhans cell histiocytosis, or zinc deficiency) [1]."
      },
      sources: ["diaper_rev"]
    },
    "2.39": {
      therapy: {
        tr: "Sınırlı yüzeysel aktif morfea plaklarında güçlü veya çok güçlü topikal kortikosteroidler (ör. mometazon furoat veya klobetazol propionat) ya da topikal takrolimus/kalsipotriol (endikasyon dışı) uygulanır [1][2][3]. Lineer, derin, jeneralize veya yüz/eklem çevresi tutulumunda sistemik metotreksat ve sistemik steroidler uzmanlıkça başlatılır [1].",
        de: "Bei umschriebenen oberflächlichen aktiven Morphea-Plaques werden starke bis sehr starke topische Kortikosteroide (z. B. Mometasonfuroat oder Clobetasolpropionat) oder topisches Tacrolimus/Calcipotriol (off-label) eingesetzt [1][2][3]. Lineare, tiefe, generalisierte oder gelenk-/gesichtsnahe Formen erfordern systemisches Methotrexat plus systemische Steroide fachärztlich [1].",
        en: "Limited superficial active morphea plaques are treated with potent to superpotent topical corticosteroids (e.g., mometasone furoate or clobetasol propionate) or topical tacrolimus/calcipotriol (off-label) [1][2][3]. Linear, deep, generalized, or facial/periarticular disease requires specialist systemic methotrexate and corticosteroids [1]."
      },
      prescriptions: [
        {
          substance: { tr: "Mometazon furoat 1 mg/g krem", de: "Mometasonfuroat 1 mg/g Creme", en: "Mometasone furoate 1 mg/g cream" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Aktif lila kenarlı yüzeysel morfea plaklarına ince tabaka", de: "Dünn auf aktive oberflächliche Plaques (Lilac Ring) auftragen", en: "Apply thinly to active superficial plaques (lilac ring)" },
          frequency: { tr: "Günde 1 kez [2]", de: "1x täglich [2]", en: "Once daily [2]" },
          duration: { tr: "3–4 hafta değerlendirme; uzun süreli kullanımda dermatoloji takibi [1][2]", de: "3–4 Wochen; längere Anwendung nur unter fachärztlicher Verlaufskontrolle [1][2]", en: "3–4 weeks review; longer courses under dermatology follow-up [1][2]" },
          cautions: { tr: "2 yaş altında kontrendike; deri atrofisi açısından izleyin [2].", de: "Unter 2 Jahren kontraindiziert; auf Hautatrophie achten [2].", en: "Contraindicated under 2 years; monitor for skin atrophy [2]." },
          refs: ["ecural", "morph_gl"]
        }
      ],
      escalate: {
        tr: "Lineer morfea (eklem kontraktürü, büyüme geriliği, en coup de sabre), derin fasyal tutulum veya Raynaud/organ bulgularında (sistemik skleroz dışlaması) dermatoloji/romatolojiye yönlendirin [1].",
        de: "Bei linearer Morphea (Gelenkkontraktur, Wachstumsstörung, En coup de sabre), tiefer Beteiligung oder Raynaud-/Organzeichen (Ausschluss systemische Sklerodermie) dermatologisch/rheumatologisch überweisen [1].",
        en: "Refer to dermatology/rheumatology for linear morphea (joint contracture, growth restriction, en coup de sabre), deep involvement, or Raynaud/organ signs (exclude systemic sclerosis) [1]."
      },
      sources: ["morph_gl", "ecural", "dermoxin"]
    }
  };

  for (const entry of Object.values(B4)) {
    entry.sources = entry.sources.map(key => S[key]);
    for (const item of entry.prescriptions) item.refs = item.refs.map(key => S[key]);
  }
  window.DOCUTIS_PRAXIS_TREATMENTS = Object.freeze(Object.assign({}, window.DOCUTIS_PRAXIS_TREATMENTS || {}, B4));
})();
