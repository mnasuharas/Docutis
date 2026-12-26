/* Outpatient dermatosurgery · educational draft pending clinical review. */
(() => {
  "use strict";
  const photos = {
    "punch-4mm": {
      src: "assets/media/biopsy/biopsy-punch-4mm.jpg",
      width: 1200,
      height: 900,
      creator: "Ajay Kumar Chaurasiya",
      title: "Disposable Biopsy Punch-4 mm",
      titleTr: "Tek kullanımlık 4 mm biyopsi zımbası",
      titleDe: "Einmal-Biopsiestanze (4 mm)",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Disposable_Biopsy_Punch-4_mm.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      consentBasis: "Instrument photograph only; no patient depicted. Released under CC BY-SA 4.0 on Wikimedia Commons."
    },
    "punch-defects": {
      src: "assets/media/biopsy/biopsy-punch-defects.jpg",
      width: 1200,
      height: 800,
      creator: "Zpuckr200",
      title: "A human skin explant with punch biopsies removed",
      titleTr: "Zımba biyopsileri alınmış deri örneği",
      titleDe: "Menschliches Hautexplantat nach Entnahme von Stanzbiopsien",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:A_human_skin_explant_with_punch_biopsies_removed.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      consentBasis: "De-identified ex vivo skin explant tissue sample; no identifiable person. Released under CC BY-SA 4.0 on Wikimedia Commons."
    },
    "punch-formalin": {
      src: "assets/media/biopsy/biopsy-punch-formalin.jpg",
      width: 1200,
      height: 900,
      creator: "Ajay Kumar Chaurasiya",
      title: "Punch Biopsy",
      titleTr: "Zımba biyopsisi",
      titleDe: "Stanzbiopsie",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_Biopsy.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      consentBasis: "Specimen container photograph only; no patient depicted. Released under CC BY-SA 4.0 on Wikimedia Commons."
    },
    "marking-melanoma": {
      src: "assets/media/biopsy/biopsy-marking-melanoma.webp",
      width: 1080,
      height: 1440,
      creator: "Nakos histopathology",
      title: "Melanoma in situ on operation room (preoperative excision marking)",
      titleTr: "İn situ melanomda eksizyon işaretlemesi",
      titleDe: "Melanoma in situ im OP (präoperative Exzisionsmarkierung)",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Melanoma_in_situ_on_operation_room.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      consentBasis: "De-identified operating room skin marking photograph; no face or identifying features. Released under CC BY-SA 4.0 on Wikimedia Commons."
    },
    "curettage-melanoma": {
      src: "assets/media/biopsy/biopsy-curettage-melanoma.webp",
      width: 1251,
      height: 444,
      creator: "Daruish and Stefanato, Dermatopathology 2026 (PMC13511405)",
      title: "Unintended curettage of malignant melanoma resulting in fragmented specimen",
      titleTr: "Küretajla parçalanmış melanom örneği",
      titleDe: "Unbeabsichtigte Kürettage eines malignen Melanoms mit fragmentiertem Präparat",
      sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13511405/",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      consentBasis: "Open-access clinical/histopathologic teaching figure from PMC13511405 under CC BY 4.0; no identifiable patient."
    },
    "marking-defect": {
      src: "assets/media/biopsy/biopsy-marking-defect.jpg",
      width: 620,
      height: 372,
      creator: "Forgood2",
      title: "Mohs Surgery Excision Defect Below the Right Eye",
      titleTr: "Sağ göz altında eksizyon defekti",
      titleDe: "Exzisionsdefekt unter dem rechten Auge nach Mohs-Chirurgie",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mohs_Surgery_Excision_Defect_Below_the_Right_Eye.png",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      consentBasis: "Author-contributed surgical close-up with no full-face identification, dedicated to the public domain under CC0 1.0 on Wikimedia Commons."
    },
    "primary-closure": {
      src: "assets/media/biopsy/biopsy-primary-closure.jpg",
      width: 762,
      height: 448,
      creator: "Forgood2",
      title: "Mohs Surgery Primary Closure Below the Right Eye",
      titleTr: "Sağ göz altında primer kapatma",
      titleDe: "Primärverschluss unter dem rechten Auge nach Mohs-Chirurgie",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mohs_Surgery_Primary_Closure_Below_the_Right_Eye.png",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      consentBasis: "Author-contributed surgical close-up with no full-face identification, dedicated to the public domain under CC0 1.0 on Wikimedia Commons."
    },
    "eyelid-suturing": {
      src: "assets/media/biopsy/biopsy-eyelid-suturing.jpg",
      width: 1200,
      height: 800,
      creator: "Richard Balikian MD",
      title: "Upper Blepharoplasty Suture Closure",
      titleTr: "Üst göz kapağı dikişi",
      titleDe: "Nahtverschluss bei Oberlidblepharoplastik",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Upper_Blepharoplasty_Suture_Closure.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      consentBasis: "Intraoperative close-up of eyelid crease suturing only; no identifiable face. Released under CC BY 4.0 on Wikimedia Commons."
    },
    "scalp-closure": {
      src: "assets/media/biopsy/biopsy-scalp-closure.jpg",
      width: 886,
      height: 1332,
      creator: "A.prkic",
      title: "Forehead scalp defect picture 3",
      titleTr: "Saçlı deri onarımı",
      titleDe: "Stirn-Kopfhaut-Defekt (Bild 3)",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Forehead_scalp_defect_picture_3.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      consentBasis: "Eyes and lower face masked by the source author; released under CC BY-SA 3.0 on Wikimedia Commons."
    },
    "shoulder-closure": {
      src: "assets/media/biopsy/biopsy-shoulder-closure.jpg",
      width: 1200,
      height: 900,
      creator: "Whoisjohngalt",
      title: "Mohs Shoulder 66 Year Old",
      titleTr: "Omuzda Mohs cerrahisi",
      titleDe: "Mohs-Chirurgie an der Schulter bei einer 66-jährigen Person",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mohs_Shoulder_66_Year_Old.jpg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      consentBasis: "Close-up of shoulder wound only; no face or identifying features. Dedicated to the public domain under CC0 1.0 on Wikimedia Commons."
    },
    "mohs-ear": {
      src: "assets/media/biopsy/biopsy-mohs-ear.webp",
      width: 679,
      height: 1200,
      creator: "Cullen328",
      title: "Mohs surgical defect of the ear",
      titleTr: "Kulakta Mohs defekti",
      titleDe: "Defekt am Ohr nach Mohs-Chirurgie",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mohs_ear.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      consentBasis: "Close-up surgical photograph of the ear only; no full face depicted. Released under CC BY-SA 3.0 on Wikimedia Commons."
    },
    "simple-interrupted": {
      src: "assets/media/biopsy/biopsy-simple-interrupted.webp",
      width: 1200,
      height: 798,
      creator: "U.S. Navy / Wikimedia Commons",
      title: "Simple interrupted suture placement training",
      titleTr: "Basit tek dikiş uygulaması",
      titleDe: "Übung zum Setzen von Einzelknopfnähten",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:US_Navy_100925-N-6070S-072_Members_of_U.S._Coast_Guard_Tactical_Law_Enforcement,_Det._404_practice_simple_interrupted_sutures_during_combat_casualt.jpg",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      consentBasis: "U.S. Federal Government public domain training photograph; no patient depicted."
    },
    "nail-melanoma": {
      src: "assets/media/cases/case-45-clinical.jpg",
      width: 590,
      height: 525,
      creator: "Emi Dika and coauthors",
      title: "Nail-unit melanoma clinical photograph",
      titleTr: "Tırnak ünitesi melanomu",
      titleDe: "Klinisches Foto eines Melanoms am Nagelapparat",
      sourceUrl: "https://doi.org/10.3390/jcm10030478",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      consentBasis: "The article states that written informed consent was obtained from the patients. The frame shows a toe only."
    },
    "acral-sole": {
      src: "assets/media/cases/case-46-clinical.jpg",
      width: 394,
      height: 300,
      creator: "Akari Terada and coauthors",
      title: "Agminated melanocytic nevi of the sole",
      titleTr: "Ayak tabanında kümelenmiş melanositik nevüsler",
      titleDe: "Agminierte melanozytäre Nävi der Fußsohle",
      sourceUrl: "https://doi.org/10.1016/j.jdcr.2026.05.048",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      consentBasis: "The article states that written consent was obtained from the patient. The frame shows sole skin only."
    },
    "scalp-defect": {
      src: "assets/media/biopsy/biopsy-scalp-defect.jpg",
      width: 886,
      height: 1332,
      creator: "A.prkic",
      title: "Forehead scalp defect picture 1",
      titleTr: "Saçlı deri defekti",
      titleDe: "Stirn-Kopfhaut-Defekt (Bild 1)",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Forehead_scalp_defect_picture_1.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      consentBasis: "Eyes and lower face masked by the source author; released under CC BY-SA 3.0 on Wikimedia Commons."
    },
    "scalp-healed": {
      src: "assets/media/biopsy/biopsy-scalp-healed.jpg",
      width: 886,
      height: 1332,
      creator: "A.prkic",
      title: "Forehead scalp defect picture 4",
      titleTr: "İyileşmiş saçlı deri",
      titleDe: "Stirn-Kopfhaut-Defekt (Bild 4)",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Forehead_scalp_defect_picture_4.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      consentBasis: "Eyes and lower face masked by the source author; released under CC BY-SA 3.0 on Wikimedia Commons."
    },
    "specimen-formalin": {
      src: "assets/media/biopsy/biopsy-specimen-formalin.jpg",
      width: 1200,
      height: 900,
      creator: "Ajay Kumar Chaurasiya",
      title: "Biopsy in formalin",
      titleTr: "Formalinde biyopsi örneği",
      titleDe: "Biopsiepräparat in Formalin",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Biopsy_in_formalin.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      consentBasis: "Specimen container photograph only; no patient depicted. Released under CC BY-SA 4.0 on Wikimedia Commons."
    },
    "gross-sectioning": {
      src: "assets/media/biopsy/biopsy-gross-sectioning.jpg",
      width: 1190,
      height: 1200,
      creator: "Mikael Häggström, M.D.",
      title: "Tissue selection from skin excision with 4-8 mm suspected malignant lesion",
      titleTr: "Deri eksizyonundan doku seçimi",
      titleDe: "Gewebeauswahl aus einer Hautexzision mit 4–8 mm großer malignitätsverdächtiger Läsion",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tissue_selection_from_skin_excision_with_4-8_mm_suspected_malignant_lesion.png",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      consentBasis: "Gross pathology specimen diagram/photograph dedicated to the public domain under CC0 1.0 on Wikimedia Commons."
    },
    "orientation-ink": {
      src: "assets/media/biopsy/biopsy-orientation-ink.webp",
      width: 1335,
      height: 1400,
      creator: "Llamas-Velasco et al., Dermatopathology 2026 (PMC13605635)",
      title: "Pigmented lesion orientation marking (derm-dotting) for pathology correlation",
      titleTr: "Patolojik eşleştirme için yön işareti",
      titleDe: "Orientierungsmarkierung einer pigmentierten Läsion für die pathologische Zuordnung",
      sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605635/",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      consentBasis: "Open-access specimen orientation figure from PMC13605635 under CC BY 4.0; no identifiable patient."
    },
    "bread-loafing": {
      src: "assets/media/biopsy/biopsy-bread-loafing.jpg",
      width: 640,
      height: 480,
      creator: "Northerncedar",
      title: "Bread loafing",
      titleTr: "Seri enine kesitler",
      titleDe: "Serielle Querschnitte",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bread_loafing.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      consentBasis: "Gross pathology sectioning photograph; no patient depicted. Released under CC BY-SA 3.0 on Wikimedia Commons."
    }
  };

  const sources = {
    tension: ["DermNet · RSTL", "https://dermnetnz.org/topics/skin-tension-lines"],
    duct: ["PMC3577598", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3577598/"],
    toxicity: ["IPSIS · LAST", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13276539/"],
    diagnosis: ["Cancer Council Australia", "https://www.cancer.org.au/assets/pdf/ocp/melanoma-2nd-edition#page=28"],
    skin: ["DermNet · 2016", "https://dermnetnz.org/topics/skin-biopsy"],
    ellipse: ["Zou et al.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10600676/"],
    face: ["Myckatyn et al.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2884691/"],
    neck: ["CN XI", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4230559/"],
    blood: ["BSDS · 2023", "https://bsds.org.uk/wp-content/uploads/2023/08/BSDS-antithrombotics-and-skin-surgery-guideline-text-08.08.23.pdf"],
    pre: ["JAAD · I", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9491024/"],
    endo: ["AHA", "https://www.heart.org/en/health-topics/infective-endocarditis/"],
    doses: ["University of Iowa", "https://iowaprotocols.medicine.uiowa.edu/protocols/maximum-recommended-doses-and-duration-local-anesthetics"],
    pril: ["SmPC · 870", "https://www.medicines.org.uk/emc/product/870/smpc"],
    ropi: ["SmPC · 15803", "https://www.medicines.org.uk/emc/product/15803/smpc"],
    buffer: ["ASDS", "https://www.asds.net/Portals/0/PDF/asdsa/joint-position-buffered-lidocaine.pdf"],
    blocks: ["Nanayakkara et al.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5220386/"],
    last: ["ASRA · LAST", "https://asra.com/docs/default-source/guidelines-articles/local-anesthetic-systemic-toxicity-rgb.pdf"],
    needle: ["DermNet · 2023", "https://dermnetnz.org/topics/suture-materials"],
    repair: ["AAFP · 2017", "https://www.aafp.org/afp/2017/0515/p628"],
    recon: ["Meaike et al.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4961510/"],
    graft: ["Shimizu et al.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3335647/"],
    post: ["JAAD · II", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9491026/"],
    scar: ["DermNet · 2022", "https://dermnetnz.org/topics/keloid-and-hypertrophic-scar"],
    bcc: ["S2k · 032-021", "https://register.awmf.org/de/leitlinien/detail/032-021"],
    scc: ["S3 · 032-022OL", "https://www.leitlinienprogramm-onkologie.de/leitlinien/aktinische-keratosen-und-plattenepithelkarzinom-der-haut/"],
    aad: ["AAD · cSCC", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6652228/"],
    mm: ["S3 · 032/024OL", "https://www.leitlinienprogramm-onkologie.de/leitlinien/melanom/"],
    esmo: ["ESMO", "https://www.esmo.org/guidelines/living-guidelines/esmo-living-guideline-cutaneous-melanoma/management-of-local-locoregional-disease/wide-local-excision-of-primary-tumours"],
    mohs: ["Forchhammer et al.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10108614/"]
  };

  const t = (en, tr, de) => ({en, tr, de});
  const labels = {
    title: t("Outpatient dermatosurgery", "Ayaktan dermatolojik cerrahi", "Ambulante Dermatochirurgie"),
    sub: t("Biopsy & Excision", "Biyopsi ve Eksizyon", "Biopsie und Exzision"),
    note: t("Educational draft only · Not a medical device. Follow local guidance and supervised training.", "Eğitim amaçlı taslaktır · Tıbbi cihaz değildir. Yerel kılavuzlara uyun ve gözetim altında eğitim alın.", "Lehrentwurf · Kein Medizinprodukt. Lokale Leitlinien beachten und Eingriffe unter Anleitung erlernen."),
    sources: t("Sources","Kaynaklar","Quellen"),
    gallery: t("Clinical photographs","Klinik fotoğraflar","Klinische Aufnahmen"),
    adapted: t("Adapted","Uyarlanmıştır","Bearbeitet"),
    pocket: t("Pocket reference","Cep kartı","Taschenkarte"),
    print: t("Print card","Kartı yazdır","Karte drucken"),
    kg: t("Adult weight (kg)","Erişkin ağırlığı (kg)","Körpergewicht bei Erwachsenen (kg)"),
    invalid: t("Enter 30–200 kg.","30–200 kg arasında bir değer girin.","30–200 kg eingeben."),
    drug: t("Agent","Etken madde","Wirkstoff"),
    site: t("Site","Bölge","Region"),
    fields: t("Buried · absorbable|Skin · monofilament|Needle|Removal (days)","Gömülü · emilebilir|Deri · monofilaman|İğne|Alım (gün)","Versenkt · resorbierbar|Haut · monofil|Nadel|Entfernung (Tage)"),
    needle: t("Reverse cutting","Ters keskin","Außen schneidend"),
    yes: t("Correct.","Doğru.","Richtig."),
    no: t("Reconsider.","Yeniden değerlendirin.","Bitte überdenken.")
  };
  const tabs = [
    t("Plan & Risk","Plan ve risk","Planung und Risiken"),
    t("Anaesthesia & Procedures","Anestezi ve işlemler","Anästhesie und Eingriffe"),
    t("Closure & Complications","Kapatma ve komplikasyonlar","Wundverschluss und Komplikationen"),
    t("Oncologic Surgery & Pathology","Onkolojik cerrahi ve patoloji","Tumorchirurgie und Pathologie"),
    t("Cases & Pocket Card","Olgular ve cep kartı","Fälle und Taschenkarte")
  ];
  // Each row pairs a decision or landmark with its clinical implications.
  const plan = [
    t("Choose the sample","Örnek seçimi","Probenwahl"),
    t("Suspected melanoma|Remove the entire lesion with 2 mm lateral clearance into subcutis for Breslow measurement. Refer large facial, acral or nail lesions for mapped sampling.",
      "Melanom şüphesi|Breslow ölçümü için lezyonu 2 mm yan sınırla deri altına kadar bütünüyle çıkarın. Büyük yüz, akral bölge veya tırnak lezyonlarını haritalı örnekleme için sevk edin.",
      "Melanomverdacht|Für die Breslow-Messung vollständig mit 2 mm seitlichem Abstand bis in die Subkutis exzidieren. Große Gesichts-, Akren- oder Nagelläsionen zur kartierten Probenentnahme überweisen."),
    t("Surface or depth?|Shave a raised benign epidermal lesion. Sample a suspected invasive tumour deeply at its thickest viable point. Punch an active untreated inflammatory edge.",
      "Yüzey mi, derinlik mi?|Kabarık benign epidermal lezyonda tıraş biyopsisi yapın. İnvazyon şüphesinde canlı tümörün en kalın yerinden derin örnek alın. İnflamasyonda tedavi görmemiş aktif kenardan zımba biyopsisi alın.",
      "Oberfläche oder Tiefe?|Erhabene gutartige epidermale Läsion tangential abtragen. Bei Invasionsverdacht den dicksten vitalen Anteil tief erfassen. Bei Entzündung am aktiven unbehandelten Rand stanzen.")
  ];
  const geometry = [
    t("Incision planning","Kesi planı","Schnittplanung"),
    t("Fusiform ellipse|Mark before infiltration. Start at 3:1–4:1 length to width, about 30° at each tip. Map the 12 o’clock stitch to a named landmark.",
      "Fuziform elips|İnfiltrasyondan önce işaretleyin. Başlangıçta uzunluk/genişlik 3:1–4:1, uçlar yaklaşık 30° olsun. Saat 12 dikişinin yönünü anatomik bir noktayla belirtin.",
      "Spindelexzision|Vor Infiltration markieren. Als Richtwert Länge zu Breite 3:1–4:1, Spitzenwinkel etwa 30°. Den 12-Uhr-Faden einer anatomischen Landmarke zuordnen."),
    t("Relaxed skin tension lines (RSTL)|Pinch in several directions at rest. Align the long axis with local folds if margins permit. Simulate closure to check lid and lip traction.",
      "Gevşek deri gerilim çizgileri (RSTL)|Gevşek deriyi farklı yönlerde sıkıştırın. Cerrahi sınırlar uygunsa uzun ekseni kıvrımlara paralel çizin. Kenarları yaklaştırarak göz kapağı ve dudaktaki çekilmeyi kontrol edin.",
      "Hautspannungslinien in Ruhe (RSTL)|Haut in Ruhe aus mehreren Richtungen zusammenschieben. Längsachse bei ausreichendem Sicherheitsabstand parallel zu den Falten planen. Wundränder probeweise annähern und Zug an Lid und Lippe prüfen.")
  ];
  const zones = [
    t("Danger zones · schematic only","Riskli bölgeler · şematik","Gefahrenzonen · schematisch"),
    t("1 · VII, temporal|Tragus to lateral brow across the zygomatic arch. Deep dissection risks loss of brow elevation.",
      "1 · VII, temporal dal|Tragustan zigomatik ark üzerinden kaş dışına uzanır. Derin diseksiyon kaş kaldırma işlevini bozabilir.",
      "1 · VII, Schläfenast|Vom Tragus über den Jochbogen zur lateralen Braue. Tiefe Präparation gefährdet die Brauenhebung."),
    t("2 · VII, marginal mandibular|May dip below the jaw near the facial vessels. Injury causes an asymmetric lower lip.",
      "2 · VII, marjinal mandibular dal|Fasiyal damarlar yakınında çene altına inebilir. Hasar alt dudakta asimetri yapar.",
      "2 · VII, Unterkieferrandast|Kann an den Gesichtsgefäßen unter den Kieferrand ziehen. Läsion führt zur Unterlippenasymmetrie."),
    t("3 · XI|Near, often above Erb’s point at the posterior sternocleidomastoid border. Shoulder droop and weak shrug. Refer deep lateral neck masses.",
      "3 · XI|Sternokleidomastoid kasın arka kenarında Erb noktasının yakınında, sıklıkla üstündedir. Omuz düşer, omuz silkme zayıflar. Derin yan boyun kitlelerini sevk edin.",
      "3 · XI|Am Hinterrand des M. sternocleidomastoideus nahe, oft oberhalb des Erb-Punkts. Schulter hängt, Schulterheben abgeschwächt. Tiefe seitliche Halstumoren überweisen."),
    t("4 · Superficial temporal artery|Palpate anterior to the tragus above the arch. Brisk bleeding or pulsatile haematoma. Avoid blind clamping.",
      "4 · Yüzeyel temporal arter|Tragus önünde ark üzerinde nabzı palpe edin. Şiddetli kanama veya pulsatil hematom gelişebilir. Körlemesine klemp koymayın.",
      "4 · A. temporalis superficialis|Vor dem Tragus über dem Jochbogen tasten. Starke Blutung oder pulsierendes Hämatom möglich. Nie blind klemmen."),
    t("5 · Angular artery|Nasal sidewall to medial canthus. Bleeding may compromise a flap. Visual symptoms require emergency assessment.",
      "5 · Angüler arter|Burun yan duvarından iç kantusa uzanır. Kanama flebi tehlikeye atabilir. Görme belirtilerinde acil değerlendirme gerekir.",
      "5 · A. angularis|Seitliche Nasenwand bis zum medialen Lidwinkel. Blutung kann den Lappen gefährden. Sehstörungen sofort abklären."),
    t("6 · Parotid duct|Tragus to upper lip across masseter. Saliva leak or meal-related swelling warrants urgent specialist review.",
      "6 · Parotis kanalı|Tragustan masseter üzerinden üst dudağa uzanır. Tükürük sızıntısı veya yemekle şişme acil uzman değerlendirmesi gerektirir.",
      "6 · Ductus parotideus|Vom Tragus über den Masseter zur Oberlippe. Bei Speichelaustritt oder Schwellung beim Essen umgehend fachärztlich abklären.")
  ];
  const prevention = [
    t("Antithrombotics & prophylaxis","Antitrombotikler ve profilaksi","Antithrombotika und Prophylaxe"),
    t("Acetylsalicylic acid|Usually continue. Confirm indication and plan pressure dressing.",
      "Asetilsalisilik asit|Genellikle sürdürün. Endikasyonu doğrulayın ve basınçlı pansuman planlayın.",
      "Acetylsalicylsäure|In der Regel fortführen. Indikation prüfen und Druckverband planen."),
    t("Clopidogrel|Continue for minor surgery. For dual therapy or recent stent, defer elective complex repair if possible and consult cardiology before any change.",
      "Klopidogrel|Küçük girişimde sürdürün. İkili tedavide veya yeni stentte elektif karmaşık onarımı mümkünse erteleyin. Değişiklik öncesi kardiyolojiye danışın.",
      "Clopidogrel|Bei kleinen Eingriffen fortführen. Bei dualer Therapie oder frischem Stent komplexe elektive Eingriffe möglichst verschieben. Änderungen kardiologisch abstimmen."),
    t("Apixaban, rivaroxaban, dabigatran, edoxaban|Usually continue for simple closure. For large flaps and low thrombotic risk, discuss a 24–48 h pause with the prescriber. Adjust for renal clearance, especially dabigatran. Resume only after secure haemostasis, often at 24 h.",
      "Apiksaban, rivaroksaban, dabigatran, edoksaban|Basit kapatmada genellikle sürdürün. Büyük flepte tromboz riski düşükse tedaviyi düzenleyen hekimle 24–48 saat ara vermeyi görüşün. Özellikle dabigatranda böbrek işlevini dikkate alın. Hemostaz sağlandıktan sonra, çoğunlukla 24. saatte yeniden başlayın.",
      "Apixaban, Rivaroxaban, Dabigatran, Edoxaban|Bei einfacher Naht meist fortführen. Bei großem Lappen und geringem Thromboserisiko 24–48 h Pause ärztlich abstimmen. Nierenfunktion besonders bei Dabigatran berücksichtigen. Erst bei sicherer Hämostase wieder beginnen, oft nach 24 h."),
    t("Warfarin, phenprocoumon|Check recent INR. Continue within target and <3.5 (BSDS). If above target or ≥3.5 defer elective surgery and consult. No routine heparin bridging.",
      "Varfarin, fenprokumon|Güncel INR hedef aralıktaysa ve <3,5 ise sürdürün (BSDS). Hedef üstünde veya ≥3,5 ise elektif işlemi erteleyip danışın. Rutin heparin köprülemesi yapmayın.",
      "Warfarin, Phenprocoumon|Aktuelle INR im Zielbereich und <3,5 (BSDS) voraussetzen, dann fortführen. Darüber oder bei ≥3,5 elektiven Eingriff verschieben und Rücksprache halten. Keine routinemäßige Heparinüberbrückung."),
    t("Surgical site|No routine antibiotics for clean minor excisions. Assess lower-leg grafts, contamination and immunosuppression individually. Treat active infection and defer elective repair.",
      "Cerrahi alan|Temiz küçük eksizyonlarda rutin antibiyotik gerekmez. Alt bacak grefti, kontaminasyon ve immünosupresyonda bireysel değerlendirin. Aktif enfeksiyonu tedavi edip elektif onarımı erteleyin.",
      "Operationsgebiet|Keine routinemäßigen Antibiotika bei sauberen kleinen Exzisionen. Bei Unterschenkeltransplantaten, Kontamination oder Immunsuppression individuell entscheiden. Infektion behandeln und elektive Deckung verschieben."),
    t("Endocarditis|No routine prophylaxis for intact clean skin. For a prosthetic valve or prior endocarditis plus infected skin surgery or oral mucosal perforation, check local prophylaxis guidance with cardiology.",
      "Endokardit|Temiz sağlam deride rutin profilaksi gerekmez. Protez kapak veya endokardit öyküsü varsa enfekte deri cerrahisi ya da ağız mukozası perforasyonu öncesi yerel profilaksi kılavuzunu kardiyolojiyle değerlendirin.",
      "Endokarditis|Bei sauberer intakter Haut keine Routineprophylaxe. Bei Klappenprothese oder früherer Endokarditis vor Eingriffen an infizierter Haut oder Perforation der Mundschleimhaut lokale Prophylaxeempfehlungen kardiologisch abstimmen.")
  ];
  // Single-agent reference limits. Concentration is expressed as mg/mL.
  const drugs = [
    [t("Lidocaine","Lidokain","Lidocain"), [4.5], 300, [10,20]],
    [t("Lidocaine {strength} + epinephrine","Lidokain {strength} + epinefrin","Lidocain {strength} + Epinephrin"), [7], 500, [10,20]],
    [t("Bupivacaine","Bupivakain","Bupivacain"), [2,2.5], 175, [2.5]],
    [t("Ropivacaine","Ropivakain","Ropivacain"), [3], 200, [2]],
    [t("Prilocaine","Prilokain","Prilocain"), [6], 400, [10]]
  ];
  const dose = [
    t("Local anaesthesia · upper limits","Lokal anestezi · üst sınırlar","Lokalanästhesie · Höchstgrenzen"),
    t("Healthy adults, single infiltration only. Use the lower of weight limit and absolute cap. Check the epinephrine dose separately. These are ceilings, not targets. Check the product information. Toxicity is additive. Never combine maxima.",
      "Yalnızca sağlıklı erişkinde tek infiltrasyon için ağırlığa göre sınır ile mutlak tavanın düşüğünü kullanın. Epinefrin dozunu ayrıca kontrol edin. Üst sınır hedef doz değildir. Ürün bilgisini kontrol edin. Toksisite birikir. Azami dozları birleştirmeyin.",
      "Nur für eine einmalige Infiltration bei gesunden Erwachsenen. Es gilt der niedrigere gewichtsbezogene oder absolute Grenzwert. Epinephrindosis separat prüfen. Keine Zieldosen. Fachinformation prüfen. Toxizität ist additiv. Höchstdosen nie kombinieren."),
    t("Reduce for frailty, cardiac or hepatic disease. In obesity use lean weight and specialist guidance. Prefer the lower bupivacaine limit. Prilocaine can cause methaemoglobinaemia, particularly with anaemia or oxidising drugs.",
      "Kırılganlık, kalp veya karaciğer hastalığında dozu azaltın. Obezitede yağsız ağırlığı esas alıp uzmana danışın. Bupivakainde alt sınırı tercih edin. Prilokain özellikle anemide veya oksidan ilaçlarla methemoglobinemi yapabilir.",
      "Bei Gebrechlichkeit, Herz- oder Lebererkrankung reduzieren. Bei Adipositas fettfreie Körpermasse zugrunde legen und fachlich rückfragen. Für Bupivacain die untere Grenze bevorzugen. Prilocain kann besonders bei Anämie oder oxidierenden Arzneimitteln eine Methämoglobinämie auslösen.")
  ];
  const blocks = [
    t("Infiltration & nerve blocks","İnfiltrasyon ve sinir blokları","Infiltration und Leitungsanästhesie"),
    t("Buffering|Freshly mix 1 part 8.4% sodium bicarbonate with 9–10 parts compatible lidocaine (1:9–1:10). Count the original drug mass. Aspirate repeatedly and inject slowly in fractions. Stop for pain, resistance or paraesthesia.",
      "Tamponlama|1 ölçü %8,4 sodyum bikarbonatı 9–10 ölçü uyumlu lidokainle işlem öncesi karıştırın (1:9–1:10). Başlangıçtaki ilaç miktarını hesaba katın. Aralıklı aspirasyonla yavaş ve bölerek verin. Ağrı, direnç veya parestezide durun.",
      "Pufferung|1 Teil Natriumhydrogencarbonat 8,4 % mit 9–10 Teilen kompatibler Lidocainlösung frisch mischen (1:9–1:10). Ursprüngliche Wirkstoffmenge anrechnen. Wiederholt aspirieren, langsam fraktioniert injizieren. Bei Schmerz, Widerstand oder Parästhesie stoppen."),
    t("Supraorbital · infraorbital · mental|Forehead at the superior orbital notch, cheek and upper lip below the orbital rim, chin and lower lip near the second lower premolar. Deposit beside the foramen, never inside it or the orbit.",
      "Supraorbital · infraorbital · mental|Alın için üst orbita çentiği, yanak ve üst dudak için alt orbita kenarının altı, çene ve alt dudak için alt ikinci küçük azı hizası. Foramen yanına uygulayın, içine veya orbitaya girmeyin.",
      "Supraorbital · infraorbital · mental|Stirn an der oberen Orbitakerbe, Wange und Oberlippe unter dem Orbitarand, Kinn und Unterlippe nahe dem zweiten unteren Prämolaren betäuben. Neben dem Foramen deponieren, nie im Foramen oder in der Orbita."),
    t("Digital|Block both sides at the digit base using small volumes. Dilute epinephrine (1:100,000–1:200,000) may be used with normal perfusion. Avoid with Raynaud phenomenon, ischaemia or crush injury. Recheck perfusion.",
      "Parmak|Parmak tabanında iki yana düşük hacim uygulayın. Dolaşım normalse seyreltik epinefrin (1:100.000–1:200.000) kullanılabilir. Raynaud fenomeni, iskemi veya ezilmede kaçının. Dolaşımı tekrar kontrol edin.",
      "Finger und Zehen|Beidseits an der Basis mit kleinen Volumina blockieren. Verdünntes Epinephrin (1:100.000–1:200.000) bei normaler Perfusion möglich. Bei Raynaud-Phänomen, Ischämie oder Quetschung meiden. Durchblutung erneut prüfen.")
  ];
  const rescue = [
    t("LAST · systemic toxicity","LAST · sistemik toksisite","LAST · systemische Toxizität"),
    t("Perioral numbness, metallic taste, tinnitus, seizures, arrhythmia or collapse → stop injection, call emergency services, secure airway, oxygenate and ventilate. Benzodiazepine for seizures. Start CPR if indicated and follow ASRA modified resuscitation.",
      "Ağız çevresinde uyuşma, metalik tat, kulak çınlaması, nöbet, aritmi veya kollaps → enjeksiyonu durdurun, acil yardım çağırın, hava yolunu açın, oksijen ve ventilasyon sağlayın. Nöbette benzodiazepin verin. Gerekiyorsa resüsitasyona başlayın ve ASRA algoritmasını izleyin.",
      "Periorale Taubheit, Metallgeschmack, Tinnitus, Krampfanfall, Arrhythmie oder Kollaps → Injektion stoppen, Rettungsdienst rufen, Atemwege sichern, Sauerstoff geben und beatmen. Bei Krampf Benzodiazepin. Bei Bedarf Reanimation nach modifiziertem ASRA-Schema."),
    t("Early IV lipid emulsion 20%|≤70 kg → 1.5 mL/kg over 2–3 min then 0.25 mL/kg/min. >70 kg → about 100 mL over 2–3 min then 250 mL over 15–20 min. If unstable repeat bolus and double infusion. Continue >15 min after stability, total ≤12 mL/kg. Transfer for monitoring.",
      "Erken IV %20 lipid emülsiyonu|≤70 kg → 2–3 dk içinde 1,5 mL/kg, ardından 0,25 mL/kg/dk. >70 kg → 2–3 dk içinde yaklaşık 100 mL, ardından 15–20 dk içinde 250 mL. İnstabilite sürerse bolusu tekrarlayıp infüzyon hızını ikiye katlayın. Stabilizasyondan sonra >15 dk sürdürün, toplam ≤12 mL/kg. İzlem için hastaneye nakledin.",
      "Frühzeitig Lipidemulsion 20 % i.v.|≤70 kg → 1,5 mL/kg über 2–3 min, dann 0,25 mL/kg/min. >70 kg → etwa 100 mL über 2–3 min, dann 250 mL über 15–20 min. Bei Instabilität Bolus wiederholen und Infusionsrate verdoppeln. Nach Stabilisierung >15 min fortführen, insgesamt ≤12 mL/kg. Zur Überwachung einweisen.")
  ];
  const procedures = [
    t("Sampling steps & pitfalls","Örnekleme adımları ve hatalar","Entnahme und Fehlerquellen"),
    t("Shave / saucerization|Draw the blade tangentially for epidermal lesions. A deeper scoop includes reticular dermis. Avoid transecting a suspected melanoma or scraping away its base.",
      "Tıraş / çanak biyopsisi|Epidermal lezyonda bıçağı teğet ilerletin. Derin çanak örneğine retiküler dermisi katın. Melanom şüphesinde tabanı kesmeyin veya kürete etmeyin.",
      "Tangentiale Abtragung / tiefe Schalenbiopsie|Klinge bei epidermalen Läsionen tangential führen. Tiefe Schale bis in die retikuläre Dermis führen. Bei Melanomverdacht Basis weder durchtrennen noch kürettieren."),
    t("Punch|Stretch perpendicular to folds, rotate a 4 mm punch vertically into fat. Lift gently by fat and cut the pedicle. For panniculitis take a deeper wedge with generous fat.",
      "Zımba|Kıvrımlara dik gerin, 4 mm zımbayı dik tutup döndürerek yağa ulaşın. Yağdan nazikçe kaldırıp tabanı kesin. Pannikülitte bol yağ içeren derin kama alın.",
      "Stanze|Quer zur Falte spannen, 4-mm-Stanze senkrecht bis ins Fett drehen. Am Fett vorsichtig anheben und Basis abtrennen. Bei Pannikulitis tiefen Keil mit reichlich Fett entnehmen."),
    t("Incision / excision|For a large heterogeneous lesion map representative viable areas and label partial samples separately. For complete removal incise vertically along markings, preserve the deep margin and orient before transfer.",
      "İnsizyon / eksizyon|Büyük heterojen lezyonda temsilî canlı alanları haritalayın, kısmi örnekleri ayrı etiketleyin. Tam eksizyonda işaretleri dik keserek izleyin, derin sınırı koruyup göndermeden yönü belirtin.",
      "Inzision / Exzision|Bei großen heterogenen Läsionen vitale repräsentative Areale kartieren und Teilproben getrennt beschriften. Bei vollständiger Entfernung senkrecht entlang der Markierung schneiden, tiefen Rand schonen und Präparat vor Übergabe orientieren.")
  ];
  // Site, buried and superficial USP examples, needle arc, removal interval.
  const sites = [
    [t("Face","Yüz","Gesicht"),"5-0","5-0 / 6-0","⅜","3–5"],
    [t("Eyelid · specialist","Göz kapağı · uzman","Lid · fachärztlich"),"—","6-0 / 7-0","⅜","3–5"],
    [t("Scalp","Saçlı deri","Kopfhaut"),"3-0 / 4-0","3-0 / 4-0","⅜","7–10"],
    [t("Trunk / back","Gövde / sırt","Rumpf / Rücken"),"3-0 / 4-0","3-0 / 4-0","⅜","10–14"],
    [t("Upper limb","Üst ekstremite","Obere Extremität"),"4-0","4-0 / 5-0","⅜","7–10"],
    [t("Lower limb","Alt ekstremite","Untere Extremität"),"3-0 / 4-0","4-0","⅜","10–14"],
    [t("Hands / feet","El / ayak","Hände / Füße"),"4-0","4-0 / 5-0","⅜","10–14"],
    [t("Palm / sole","Avuç içi / ayak tabanı","Handfläche / Fußsohle"),"3-0 / 4-0","3-0 / 4-0","⅜","14–21"]
  ];
  const closure = [
    t("Suture selection","Dikiş seçimi","Nahtauswahl"),
    t("Examples for uncomplicated wounds. Use the finest adequate calibre. Reassess tension, perfusion and healing before removal. Refer lid margin or canalicular injuries.",
      "Komplikasyonsuz yara örnekleridir. Yeterli en ince ipliği seçin. Almadan önce gerginlik, perfüzyon ve iyileşmeyi değerlendirin. Kapak kenarı veya kanalikül yaralanmasını sevk edin.",
      "Beispiele für unkomplizierte Wunden. Dünnsten ausreichend stabilen Faden wählen. Vor Entfernung Spannung, Durchblutung und Heilung prüfen. Lidrand- oder Tränenkanalverletzungen überweisen.")
  ];
  const layers = [
    t("Haemostasis & eversion","Hemostaz ve eversiyon","Blutstillung und Eversion"),
    t("Before closure|Compress, identify the vessel, ligate or coagulate selectively. Undermine only as needed in a known safe plane. Minimise dead space and preserve the subdermal plexus.",
      "Kapatmadan önce|Bası uygulayın, damarı belirleyip bağlayın veya seçici koagülasyon yapın. Güvenli düzlemde gerektiği kadar serbestleştirin. Ölü boşluğu azaltıp subdermal pleksusu koruyun.",
      "Vor Verschluss|Komprimieren, Gefäß darstellen, gezielt ligieren oder koagulieren. Nur bei sicher bekannter Schicht so weit wie nötig unterminieren. Totraum reduzieren und subdermalen Plexus schonen."),
    t("Buried dermal|Deep to superficial, mirror back to deep. Bury the knot to unload the skin.",
      "Gömülü dermal|Derinden yüzeye çıkıp karşıda simetrik olarak derine dönün. Cilt gerilimini azaltmak için düğümü gömün.",
      "Versenkte Koriumnaht|Von tief nach oberflächlich, gegenüber spiegelbildlich zurück. Knoten tief versenken und Haut entlasten."),
    t("Simple interrupted|Equal bites, knot to one side. A running suture suits long low-tension edges.",
      "Tek tek basit dikiş|Eşit pay alın, düğümü yana koyun. Uzun ve gerginliği az kenarlarda devamlı dikiş uygundur.",
      "Einzelknopfnaht|Symmetrisch fassen und seitlich knoten. Fortlaufende Naht bei langen spannungsarmen Rändern."),
    t("Vertical mattress|Far–far deep, near–near superficial for eversion. Loosen if edges blanch.",
      "Dikey matris|Eversiyon için uzaktan uzağa derin, yakından yakına yüzeyel geçin. Kenarlar solarsa gevşetin.",
      "Vertikale Rückstichnaht|Weit–weit tief, nah–nah oberflächlich zur Eversion. Bei Abblassen lockern.")
  ];
  const ladder = [
    t("Reconstruction ladder","Rekonstrüksiyon basamakları","Rekonstruktionsleiter"),
    t("Secondary intention|Small shallow concavities at the medial canthus, temple or concha if contraction cannot distort a free margin. Protect the lacrimal system.",
      "Sekonder iyileşme|İç kantus, şakak veya kulak konkası gibi küçük yüzeyel çöküntülerde kontraksiyon serbest kenarı bozmayacaksa seçin. Gözyaşı yollarını koruyun.",
      "Sekundärheilung|Kleine flache Defekte in konkaven Arealen an medialem Lidwinkel, Schläfe oder Ohrmuschel, sofern Schrumpfung keinen freien Rand verzieht. Tränenwege schonen."),
    t("Primary closure|Prefer direct apposition if the pinch test shows little tension and no displacement.",
      "Primer kapatma|Sıkıştırma testinde gerilim ve yer değiştirme yoksa doğrudan yaklaştırmayı tercih edin.",
      "Primärverschluss|Direkt adaptieren, wenn die Probeannäherung wenig Spannung und keine Verziehung zeigt."),
    t("Local flap|After clearance, advance adjacent laxity, rotate in an arc or transpose a rhomboid flap from a lax donor axis. Refer if pedicle supply or lid position is uncertain.",
      "Lokal flep|Sınırlar temizse komşu gevşek deriyi ilerletin, yay çizerek döndürün veya gevşek eksenden romboid flep aktarın. Pedikül dolaşımı veya kapak konumu belirsizse sevk edin.",
      "Lokaler Lappen|Nach gesicherter Tumorfreiheit lockere Nachbarhaut vorschieben, bogenförmig rotieren oder Rhombuslappen aus nachgiebiger Achse transponieren. Bei unsicherer Stielversorgung oder Lidstellung überweisen."),
    t("Graft|Full thickness (FTSG) for small facial defects with colour match, split thickness (STSG) for broad superficial beds with greater contraction. Require vascularised bed, haemostasis and immobilisation.",
      "Greft|Küçük yüz defektine renk uyumlu tam kalınlıkta (FTSG), geniş yüzeyel alana daha fazla büzüşen kısmi kalınlıkta (STSG) greft seçin. Damarlı yatak, hemostaz ve immobilizasyon gerekir.",
      "Transplantat|Vollhaut (FTSG) bei kleinen Gesichtsdefekten mit passender Farbe, stärker schrumpfende Spalthaut (STSG) für große oberflächliche Flächen. Durchblutetes Bett, Blutstillung und Ruhigstellung erforderlich.")
  ];
  const after = [
    t("Dressings & complications","Pansuman ve komplikasyonlar","Verband und Komplikationen"),
    t("Dressing|Use plain petrolatum and non-adherent cover for simple wounds. Provide written care, contact and review date.",
      "Pansuman|Basit yarada saf vazelin ve yapışmayan örtü kullanın. Bakım, iletişim ve kontrol tarihini yazılı verin.",
      "Verband|Einfache Wunden mit weißer Vaseline und nicht haftender Auflage versorgen. Pflege, Kontakt und Kontrolltermin schriftlich mitgeben."),
    t("Bleeding|Apply continuous pressure for 15–20 min. Persistent bleeding or expanding haematoma needs urgent exploration, evacuation and haemostasis. Airway or visual symptoms are emergencies.",
      "Kanama|15–20 dk kesintisiz bası yapın. Süren kanama veya büyüyen hematom acil eksplorasyon, boşaltma ve hemostaz gerektirir. Solunum veya görme bozukluğu acildir.",
      "Blutung|15–20 min ohne Unterbrechung komprimieren. Anhaltende Blutung oder wachsendes Hämatom dringend revidieren, ausräumen und Blutung stillen. Atem- oder Sehstörung ist ein Notfall."),
    t("Dehiscence|Consider early repeat closure only for clean viable edges without tension. Never close over pus, necrosis or unresolved haematoma.",
      "Ayrışma|Erken tekrar dikişi yalnız temiz, canlı ve gerilimsiz kenarlarda düşünün. İrin, nekroz veya boşaltılmamış hematom üzerine kapatmayın.",
      "Dehiszenz|Frühe erneute Naht nur bei sauberen vitalen spannungsfreien Rändern erwägen. Nie über Eiter, Nekrosen oder verbliebenem Hämatom verschließen."),
    t("Infection|Drain collections, culture pus and treat spreading cellulitis per local guidance. Rapid progression, disproportionate pain or systemic illness requires emergency review.",
      "Enfeksiyon|Koleksiyonu boşaltın, irinden kültür alın ve yayılan selüliti yerel kılavuza göre tedavi edin. Hızlı ilerleme, orantısız ağrı veya sistemik bulguda acil değerlendirin.",
      "Infektion|Ansammlung drainieren, Eiter mikrobiologisch untersuchen, ausbreitende Phlegmone leitliniengerecht behandeln. Bei rascher Ausbreitung, unverhältnismäßigem Schmerz oder Allgemeinsymptomen sofort abklären."),
    t("Raised scar|Hypertrophy stays within wound borders, keloid extends beyond. Start silicone after epithelialisation. Refer persistent lesions for intralesional corticosteroid, avoid isolated keloid excision.",
      "Kabarık skar|Hipertrofik skar yara sınırında kalır, keloid aşar. Epitelizasyon sonrası silikon başlayın. Dirençli olguyu intralezyonel kortikosteroid için sevk edin. Keloidde tek başına eksizyondan kaçının.",
      "Erhabene Narbe|Hypertrophe Narbe bleibt im Wundgebiet, Keloid wächst darüber hinaus. Silikon nach Epithelisierung. Bei Persistenz zur intraläsionalen Kortikosteroidtherapie überweisen. Keine alleinige Keloidexzision.")
  ];
  const oncology = [
    t("Clinical margins & margin control","Klinik sınırlar ve sınır kontrolü","Klinische Abstände und Randkontrolle"),
    t("Low-risk BCC|Well-defined, primary, non-aggressive subtype in a low-risk location → 3–5 mm with histology.",
      "Düşük riskli BHK|Düşük riskli bölgede iyi sınırlı, primer, agresif olmayan alt tip → 3–5 mm ve histoloji.",
      "Basalzellkarzinom, niedriges Risiko|Scharf begrenzter Primärtumor ohne aggressiven Subtyp in Niedrigrisikozone → 3–5 mm mit Histologie."),
    t("High-risk BCC|Recurrence, infiltrative growth, indistinct border or critical facial site → refer for micrographic surgery (MKC / Mohs, 3D histology). If unavailable, conventional margin >5 mm tailored to risk.",
      "Yüksek riskli BHK|Nüks, infiltratif büyüme, belirsiz sınır veya kritik yüz bölgesi → mikrografik cerrahiye (MKC / Mohs, üç boyutlu histoloji) sevk edin. Erişilemiyorsa riske göre >5 mm konvansiyonel sınır planlayın.",
      "Basalzellkarzinom, hohes Risiko|Rezidiv, infiltratives Wachstum, unscharfer Rand oder kritische Gesichtslokalisation → zur mikroskopisch kontrollierten Chirurgie (MKC / Mohs, 3D-Histologie) überweisen. Falls nicht verfügbar, konventionell risikoadaptiert >5 mm."),
    t("Low-risk cSCC|AAD → 4–6 mm to mid-subcutaneous fat with histological margin assessment. German S3 emphasises complete removal with risk-adapted control.",
      "Düşük riskli kutanöz SHK|AAD → 4–6 mm, deri altı yağın ortasına kadar, histolojik sınır kontrolüyle. Alman S3 kılavuzu riske göre kontrolle tam eksizyonu vurgular.",
      "Kutanes Plattenepithelkarzinom, niedriges Risiko|AAD → 4–6 mm bis ins mittlere Unterhautfett mit histologischer Randprüfung. S3 betont die vollständige Entfernung mit risikoadaptierter Kontrolle."),
    t("High-risk cSCC|Ear or lip, recurrence, immunosuppression, poor differentiation, deep or perineural invasion → MKC / Mohs and nodal assessment. No universal fixed margin. Defer complex flap until clear.",
      "Yüksek riskli kutanöz SHK|Kulak veya dudak, nüks, immünosupresyon, kötü diferansiyasyon, derin veya perinöral invazyon → MKC / Mohs ve lenf nodu değerlendirmesi. Tek bir sabit sınır yoktur. Karmaşık flebi sınırlar temizlenene kadar erteleyin.",
      "Kutanes Plattenepithelkarzinom, hohes Risiko|Ohr oder Lippe, Rezidiv, Immunsuppression, geringe Differenzierung, tiefe oder perineurale Invasion → MKC / Mohs und Lymphknotenstatus. Kein pauschaler Abstand. Aufwendige Lappenplastik erst bei freien Rändern."),
    t("Melanoma · diagnosis|Complete full-depth excision with 2 mm clinical margin where feasible. Avoid broad undermining or flap before staging.",
      "Melanom · tanı|Mümkünse 2 mm klinik sınırla tam kat eksizyon yapın. Evreleme öncesi geniş serbestleştirmeden ve flepten kaçının.",
      "Melanom · Diagnostik|Möglichst vollständige Exzision mit 2 mm klinischem Abstand bis ins Fett. Vor Stadienbestimmung keine weite Unterminierung oder Lappenplastik."),
    t("Melanoma · definitive|In situ → 5 mm initially. Facial lentigo maligna may need staged margin control. Invasive Breslow ≤2 mm → 1 cm, >2 mm → 2 cm. Plan around the biopsy scar with the melanoma team.",
      "Melanom · kesin tedavi|İn situ → başlangıçta 5 mm. Yüzde lentigo maligna aşamalı sınır kontrolü gerektirebilir. İnvaziv Breslow ≤2 mm → 1 cm, >2 mm → 2 cm. Biyopsi skarı çevresindeki eksizyonu melanom ekibiyle planlayın.",
      "Melanom · Nachexzision|In situ → zunächst 5 mm. Faziale Lentigo maligna kann eine mehrzeitige Randkontrolle erfordern. Invasiv bei Breslow ≤2 mm → 1 cm, >2 mm → 2 cm. Um die Biopsienarbe mit dem Melanomzentrum planen.")
  ];
  const pathology = [
    t("Specimen handover & referral","Örnek teslimi ve sevk","Präparateübergabe und Überweisung"),
    t("Orientation|Confirm two patient identifiers, exact site and side. One labelled pot per site. Draw the 12 o’clock stitch and specify its direction. Map peripheral and deep margins for complete 3D control. Routine cross-sections sample only part of the edge.",
      "Yönlendirme|İki kimlik bilgisiyle hastayı, bölgeyi ve tarafı doğrulayın. Her bölge için ayrı etiketli kap kullanın. Saat 12 dikişini çizip yönünü belirtin. Tam üç boyutlu kontrol için çevresel ve derin sınırları haritalayın. Rutin kesitler sınırın bir kısmını örnekler.",
      "Orientierung|Zwei Patientenmerkmale, genaue Stelle und Seite prüfen. Je Entnahmestelle ein beschriftetes Gefäß. 12-Uhr-Faden einzeichnen und Richtung benennen. Für vollständige 3D-Kontrolle seitliche und tiefe Ränder kartieren. Routinequerschnitte erfassen nur Randanteile."),
    t("Request|Record dimensions, duration, differential, prior therapy, immune status, technique and completeness. Routine histology in 10% neutral buffered formalin. For suspected autoimmune blistering disease send separate perilesional tissue for direct immunofluorescence in laboratory-approved medium, never formalin.",
      "İstem|Boyut, süre, ayırıcı tanı, önceki tedavi, bağışıklık durumu, yöntem ve eksizyonun tamlığını yazın. Rutin histolojide %10 nötral tamponlu formalin kullanın. Otoimmün büllöz hastalık şüphesinde direkt immünfloresan için ayrı perilezyonel örneği laboratuvarın belirttiği ortamda gönderin, formalin kullanmayın.",
      "Auftrag|Größe, Dauer, Differenzialdiagnosen, Vorbehandlung, Immunstatus, Technik und Vollständigkeit angeben. Routinehistologie in 10 % neutral gepuffertem Formalin. Bei Verdacht auf bullöse Autoimmundermatose separate periläsionale Probe für direkte Immunfluoreszenz im vereinbarten Labormedium einsenden, nie in Formalin."),
    t("Close the loop|Track results and inform the patient. Check margins, subtype, invasion and perineural spread. For melanoma request Breslow and ulceration. Refer positive margins, discordant pathology or palpable nodes promptly. Discuss sentinel node staging before reconstruction.",
      "Sonuç takibi|Raporu izleyip hastayı bilgilendirin. Sınırları, alt tipi, invazyonu ve perinöral yayılımı kontrol edin. Melanomda Breslow ve ülserasyon isteyin. Pozitif sınır, uyumsuz patoloji veya palpabl nodda gecikmeden sevk edin. Rekonstrüksiyon öncesi bekçi lenf nodu evrelemesini görüşün.",
      "Befundkontrolle|Eingang nachverfolgen und Patienten informieren. Ränder, Subtyp, Invasion und perineurale Ausbreitung prüfen. Bei Melanom Breslow-Dicke und Ulzeration anfordern. Bei positiven Rändern, diskordantem Befund oder tastbaren Lymphknoten zeitnah überweisen. Wächterlymphknoten vor Rekonstruktion besprechen.")
  ];
  // Question | options | rationale. Index is zero-based.
  const cases = [
    [1,"diagnosis",t("Changing asymmetric 7 mm pigmented lesion on the back. First step?|Superficial shave|Complete excision with 2 mm margin|Preserve the base and architecture for Breslow measurement.",
      "Sırtta değişen asimetrik 7 mm pigmentli lezyon. İlk adım?|Yüzeyel tıraş|2 mm sınırla tam eksizyon|Breslow ölçümü için tabanı ve mimariyi koruyun.",
      "Veränderliche asymmetrische 7 mm große Pigmentläsion am Rücken. Erster Schritt?|Oberflächliche Abtragung|Komplettexzision mit 2 mm Abstand|Basis und Architektur für die Breslow-Messung erhalten.")],
    [0,"bcc",t("Primary nodular 6 mm low-risk BCC on a lax shoulder. Plan?|3–5 mm and tension-free linear repair|1 mm and immediate rotation flap|Submit for histology and track clearance. Laxity allows primary closure.",
      "Gevşek omuz derisinde primer nodüler 6 mm düşük riskli BHK. Plan?|3–5 mm ve gerilimsiz doğrusal kapatma|1 mm ve hemen rotasyon flebi|Histolojiye gönderip sınırları izleyin. Deri gevşekliği primer kapatmaya uygundur.",
      "Primäres noduläres 6-mm-Basalzellkarzinom mit niedrigem Risiko an lockerer Schulterhaut. Vorgehen?|3–5 mm und spannungsfreie lineare Naht|1 mm und sofortige Rotationsplastik|Histologische Randkontrolle nachverfolgen. Hautreserve erlaubt Primärverschluss.")],
    [1,"blood",t("Apixaban after pulmonary embolism last month. Necessary 4 mm punch today?|Stop for two days independently|Usually continue with local pressure|Recent embolism carries high thrombotic risk. Discuss changes with the prescriber.",
      "Bir ay önce pulmoner emboli geçiren hasta apiksaban alıyor. Bugün 4 mm zımba biyopsisi gerekli. Ne yaparsınız?|Kendiliğinden iki gün kesin|Genellikle sürdürün ve bası uygulayın|Yeni embolide tromboz riski yüksektir. Değişikliği tedaviyi düzenleyen hekimle görüşün.",
      "Apixaban nach Lungenembolie vor einem Monat. Heute notwendige 4-mm-Stanze. Vorgehen?|Eigenständig zwei Tage pausieren|Meist fortführen und lokal komprimieren|Nach frischer Embolie ist das Thromboserisiko hoch. Änderungen ärztlich abstimmen.")],
    [0,"neck",t("Fixed deep lump behind the sternocleidomastoid near Erb’s point. Next step?|Specialist assessment|Blind office dissection|Accessory nerve injury can cause shoulder weakness.",
      "Erb noktasına yakın sternokleidomastoid arkasında sabit derin kitle. Sonraki adım?|Uzman değerlendirmesi|Muayenehanede kör diseksiyon|Aksesuar sinir hasarı omuz güçsüzlüğü yapabilir.",
      "Fixierter tiefer Knoten hinter dem Kopfwender nahe dem Erb-Punkt. Nächster Schritt?|Fachärztliche Abklärung|Blinde Präparation in der Praxis|Eine Accessoriusläsion kann die Schulter schwächen.")],
    [0,"skin",t("Untreated annular inflammatory plaque with an active edge. Sample?|4 mm punch at active edge|Shave the scratched centre|Include dermis and avoid secondary scratch changes.",
      "Aktif kenarlı tedavisiz halkasal inflamatuvar plak. Nereden örnek alırsınız?|Aktif kenardan 4 mm zımba|Kaşınmış merkezden tıraş|Dermisi dahil edin ve kaşıma değişikliklerinden kaçının.",
      "Unbehandelte ringförmige entzündliche Plaque mit aktivem Rand. Probe?|4-mm-Stanze am aktiven Rand|Zerkratztes Zentrum tangential abtragen|Dermis erfassen und sekundäre Kratzveränderungen meiden.")],
    [1,"post",t("Day four, painful separated edges and pus. Action?|Re-suture immediately|Drain, culture and assess spread|Treat infection first. Evaluate systemic signs urgently.",
      "Dördüncü gün ağrılı yara ayrışması ve irin var. Ne yaparsınız?|Hemen tekrar dikin|Drene edin, kültür alın ve yayılımı değerlendirin|Önce enfeksiyonu tedavi edin. Sistemik bulguları acilen değerlendirin.",
      "Tag vier, schmerzhafte Dehiszenz mit Eiter. Vorgehen?|Sofort wieder vernähen|Drainieren, Kultur anlegen und Ausbreitung prüfen|Zuerst Infektion behandeln. Systemzeichen dringend abklären.")],
    [1,"bcc",t("Recurrent infiltrative nasal BCC. How to preserve tissue?|3 mm then immediate flap|Mapped micrographic excision before repair|Check deep and peripheral margins before rearranging tissue.",
      "Burunda nüks infiltratif BHK. Dokuyu nasıl korursunuz?|3 mm ardından hemen flep|Onarımdan önce haritalı mikrografik eksizyon|Doku aktarımından önce derin ve çevresel sınırları kontrol edin.",
      "Rezidiv eines infiltrativen Basalzellkarzinoms der Nase. Gewebeschonendes Vorgehen?|3 mm und sofortige Lappenplastik|Kartierte MKC vor Deckung|Tiefe und seitliche Ränder vor Gewebeverschiebung prüfen.")]
  ];
  const pocket = [
    t("Before incision|Consent, side, allergies, antithrombotics, dose total, rescue kit. Mark folds and danger zones.",
      "Kesi öncesi|Onam, taraf, alerji, antitrombotikler, toplam doz, acil seti. Kıvrımları ve riskli bölgeleri işaretleyin.",
      "Vor Schnitt|Einwilligung, Seite, Allergien, Antithrombotika, Gesamtdosis, Notfallset. Falten und Gefahrenzonen markieren."),
    t("Margins|Low-risk BCC 3–5 mm, low-risk cSCC 4–6 mm (AAD). High risk → margin control. Melanoma diagnosis 2 mm. Definitive in situ 5 mm, invasive ≤2 mm → 1 cm, >2 mm → 2 cm.",
      "Sınırlar|Düşük riskli BHK 3–5 mm, düşük riskli SHK 4–6 mm (AAD). Yüksek riskte sınır kontrolü. Melanom tanısı 2 mm. Kesin sınır in situ 5 mm, invaziv ≤2 mm → 1 cm, >2 mm → 2 cm.",
      "Abstände|Niedriges Risiko bei Basalzellkarzinom 3–5 mm, bei Plattenepithelkarzinom 4–6 mm (AAD). Hohes Risiko → Randkontrolle. Melanomdiagnostik 2 mm. Definitiv in situ 5 mm, invasiv ≤2 mm → 1 cm, >2 mm → 2 cm."),
    t("Handover|Map 12 o’clock, label site and side, select medium. Confirm haemostasis and perfusion. Give bleeding precautions, removal date and track pathology.",
      "Teslim|Saat 12 yönünü çizin, bölge ve tarafı yazın, uygun ortamı seçin. Hemostaz ve dolaşımı kontrol edin. Kanama önlemlerini ve dikiş alım tarihini bildirin, patolojiyi izleyin.",
      "Übergabe|12-Uhr-Richtung skizzieren, Ort und Seite beschriften, Medium wählen. Hämostase und Perfusion prüfen. Verhalten bei Blutung und Fadenzugtermin mitteilen, Befund nachverfolgen.")
  ];
  window.DOCUTIS_BIOPSY_DATA = Object.freeze({sources, photos, labels, tabs, plan, geometry, zones, prevention,
    drugs, dose, blocks, rescue, procedures, sites, closure, layers, ladder, after, oncology, pathology, cases, pocket});
})();
