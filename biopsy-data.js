/* Biopsy & Excision outpatient resident atlas (EN/TR; German translations live in german-locale.js).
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
    },
    {
      id: "pmc-curettage-melanoma",
      short: "Dermatopathology (2026, PMC13511405)",
      title: "Surgical Management of Cutaneous Neoplasms: Biopsy Strategies, Margin Assessment, and Special Considerations (Dermatopathology, PMC13511405)",
      authors: "MDPI Dermatopathology Contributors",
      year: 2026,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13511405/"
    },
    {
      id: "pmc-nadir-la",
      short: "Nadir et al. (2026, PMC13187960)",
      title: "How to minimize pain with local anesthesia and improve patient experiences: a review (An Bras Dermatol, PMC13187960)",
      authors: "Nadir U, Scaburi A, Cerci FB",
      year: 2026,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13187960/"
    },
    {
      id: "fachinfo-articaine",
      short: "Fachinformation Ultracain (Articain)",
      title: "Zusammenfassung der Merkmale des Arzneimittels: Ultracain D-S / Ultracain D (Articainhydrochlorid 40 mg/ml)",
      authors: "Septodont GmbH",
      year: 2025,
      url: "https://www.ultracain.de/"
    },
    {
      id: "fachinfo-mepivacaine",
      short: "Fachinformation Scandicain (Mepivacain)",
      title: "Fachinformation Scandicain 1% / 2% Injektionslösung (Mepivacainhydrochlorid)",
      authors: "Aspen Germany GmbH",
      year: 2025,
      url: "https://www.fachinfo.de/"
    },
    {
      id: "pmc-biopsy-opt",
      short: "Dermatopathology (2026, PMC13605635)",
      title: "Basic Principles of Skin Biopsy Optimization in Dermatopathology (Dermatopathology, PMC13605635)",
      authors: "MDPI Dermatopathology Contributors",
      year: 2026,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13605635/"
    }
  ];

  const photos = {
    "punch-4mm": {
      src: "assets/media/biopsy/biopsy-punch-4mm.jpg",
      width: 1200,
      height: 900,
      creator: "Ajay Kumar Chaurasiya",
      title: "Disposable Biopsy Punch-4 mm",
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
      creator: "Dermatopathology (PMC13511405)",
      title: "Unintended curettage of malignant melanoma resulting in fragmented specimen",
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
      creator: "Dermatopathology (PMC13605635)",
      title: "Pigmented lesion orientation marking (derm-dotting) for pathology correlation",
      titleDe: "Orientierungsmarkierung einer pigmentierten Läsion für die pathologische Zuordnung (Derm-Dotting)",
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
      titleDe: "Serielle Querschnitte (Bread-Loaf-Technik)",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bread_loafing.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      consentBasis: "Gross pathology sectioning photograph; no patient depicted. Released under CC BY-SA 3.0 on Wikimedia Commons."
    }
  };

  const modules = [
    {
      id: "technique",
      number: 1,
      title: { en: "Choosing the Technique", tr: "Teknik Seçimi" },
      summary: {
        en: "Match the biopsy or excision method to the suspected diagnosis, depth requirement, and anatomical site so the pathologist receives an interpretable specimen.",
        tr: "Biyopsi veya eksizyon yöntemini ön tanıya, gereken derinliğe ve anatomik bölgeye göre seçin; böylece patolojiye yorumlanabilir bir örnek ulaşsın."
      },
      steps: [
        {
          photoId: "punch-4mm",
          caption: {
            en: "Select a 3–4 mm disposable punch for diagnostic sampling of non-melanoma tumours or inflammatory dermatoses.",
            tr: "Melanom dışı tümörlerde veya inflamatuvar dermatozlarda tanısal örnekleme için 3–4 mm tek kullanımlık punch seçin."
          },
          alt: {
            en: "Sterile 4 mm disposable skin biopsy punch in blister pack",
            tr: "Ambalajında steril 4 mm tek kullanımlık deri biyopsi punch'ı"
          }
        },
        {
          photoId: "punch-defects",
          caption: {
            en: "Rotate the punch perpendicular (90°) down to the subcutis so epidermis, dermis, and fat stay intact.",
            tr: "Epidermis, dermis ve yağ dokusunun bütün kalması için punch'ı 90° dik açıyla subkutise dek döndürerek ilerletin."
          },
          alt: {
            en: "Full-thickness circular punch biopsy defects on skin",
            tr: "Deride tam kat yuvarlak punch biyopsi defektleri"
          }
        },
        {
          photoId: "punch-formalin",
          caption: {
            en: "Lift the core gently without crushing and place it immediately into 10% buffered formalin.",
            tr: "Doku silindirini ezmeden nazikçe kaldırın ve hemen %10 tamponlu formaline koyun."
          },
          alt: {
            en: "Cylindrical skin punch biopsy core submerged in formalin vial",
            tr: "Formalin şişesi içinde silindirik punch biyopsi örneği"
          }
        }
      ],
      techniques: [
        {
          id: "shave-saucerization",
          title: {
            en: "Shave Biopsy & Deep Saucerization",
            tr: "Tıraş (Shave) Biyopsi ve Derin Saucerization",
            de: "Shave-Biopsie und tiefe Saucerisation"
          },
          indication: {
            en: "Elevated, clearly benign exophytic lesions (e.g. seborrheic keratosis, skin tags) or superficial basal cell carcinoma confirmation; deep saucerization reaches the reticular dermis.",
            tr: "Kabarık, açıkça benign ekzofitik lezyonlar (ör. seboreik keratoz, akrokordon) veya yüzeyel BCC doğrulaması; derin saucerization retiküler dermise ulaşır.",
            de: "Exophytische, eindeutig benigne Läsionen (z. B. seborrhoische Keratose, Fibrom) oder Sicherung eines superfiziellen Basalzellkarzinoms; tiefe Saucerisation erreicht die retikuläre Dermis."
          },
          indicationCitations: ["pmc-alguire", "awmf-bcc"],
          contraindication: {
            en: "Never use superficial shave or curettage for suspected melanoma or invasive cSCC, because base transection prevents Breslow thickness or invasion-depth staging.",
            tr: "Melanom şüphesi veya invaziv cSCC'de asla yüzeyel shave veya küretaj uygulamayın; tabanın kesilmesi Breslow kalınlığı veya invazyon derinliği evrelemesini engeller.",
            de: "Niemals oberflächliche Shave-Biopsie oder Kürettage bei Melanomverdacht oder invasivem cSCC anwenden, da eine Basisdurchtrennung die Breslow- oder Eindringtiefenbestimmung verhindert."
          },
          contraindicationCitations: ["awmf-melanoma", "awmf-cscc", "pmc-curettage-melanoma"],
          equipment: [
            { en: "Flexible razor blade or #15 scalpel blade", tr: "Esnek tıraş bıçağı veya 15 numara bistüri", de: "Flexible Rasierklinge oder 15er-Skalpell" },
            { en: "Local anaesthetic with epinephrine (unless contraindicated)", tr: "Adrenalinli lokal anestezik (kontrendike değilse)", de: "Lokalanästhetikum mit Adrenalin (sofern nicht kontraindiziert)" },
            { en: "Aluminium chloride 20%–35% or electrocautery for haemostasis, plus 10% buffered formalin vial", tr: "Hemostaz için %20–35 alüminyum klorür veya koter, ayrıca %10 tamponlu formalin şişesi", de: "Aluminiumchlorid 20–35 % oder Kauter zur Blutstillung sowie 10-%-Formalin-Gefäß" }
          ],
          steps: [
            {
              caption: { en: "Mark the lesion border prior to anaesthesia and create an intradermal wheal to elevate the lesion.", tr: "Anestezi öncesi lezyon sınırını işaretleyin ve lezyonu kabartmak için intradermal kabarcık oluşturun.", de: "Läsionsgrenze vor Anästhesie markieren und Läsion durch intradermale Quaddel anheben." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Hold the blade parallel (superficial shave) or curved gently downward (saucerization) and glide smoothly under the lesion base.", tr: "Bıçağı paralel (yüzeyel shave) veya hafif içbükey eğimle (saucerization) tutarak lezyon tabanının altından tek hamlede ilerletin.", de: "Klinge parallel (oberflächlicher Shave) oder leicht konvex nach unten geführt (Saucerisation) gleichmäßig unter der Läsionsbasis durchziehen." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Transfer the specimen flat into 10% buffered formalin without forceps crush.", tr: "Örneği pensle ezmeden düz biçimde %10 tamponlu formaline aktarın.", de: "Präparat ohne Quetschung plan in 10 % gepuffertes Formalin überführen." },
              photoId: "punch-formalin",
              alt: { en: "Skin biopsy specimen submerged in 10% buffered formalin", tr: "%10 tamponlu formalin şişesi içinde deri biyopsi örneği", de: "Hautbiopsiepräparat in gepuffertem Formalin" },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Avoid curettage on pigmented or suspicious lesions: fragmented specimens destroy margin and depth assessment.", tr: "Pigmente veya şüpheli lezyonlarda küretajdan kaçının: parçalanmış doku sınır ve derinlik değerlendirmesini bozar.", de: "Kürettage bei pigmentierten oder suspekten Läsionen vermeiden: fragmentiertes Gewebe verhindert Rand- und Tiefenbeurteilung." },
              photoId: "curettage-melanoma",
              alt: { en: "Fragmented melanoma specimen after unintended curettage", tr: "İstenmeyen küretaj sonrası parçalanmış melanom örneği", de: "Fragmentiertes Melanompräparat nach versehentlicher Kürettage" },
              citationIds: ["pmc-curettage-melanoma"]
            }
          ],
          pitfalls: [
            { en: "Transecting the base of an invasive melanoma or cSCC, making re-excision and sentinel node planning unreliable.", tr: "İnvaziv melanom veya cSCC tabanını keserek re-eksizyon ve sentinel lenf nodu planlamasını bozmak.", de: "Durchtrennung der Basis eines invasiven Melanoms oder cSCC, was Nachresektion und Sentinel-Planung erschwert." },
            { en: "Sawing back and forth, leaving ragged epidermal ridges that heal poorly.", tr: "Testere gibi ileri-geri keserek düzensiz ve kötü iyileşen epidermal kenar bırakmak.", de: "Sägende Schnittführung mit ausgefransten Epidermisrändern und schlechterer Abheilung." },
            { en: "Using curettage on a flat pigmented patch mistaken for seborrheic keratosis or Bowen disease.", tr: "Seboreik keratoz veya Bowen hastalığı sanılan yassı pigmente lezyona küretaj uygulamak.", de: "Kürettage einer flachen pigmentierten Läsion bei Verwechslung mit seborrhoischer Keratose oder Morbus Bowen." }
          ],
          refer: [
            { en: "Any lesion with melanoma suspicion or deep nodular induration (perform complete excisional biopsy or refer).", tr: "Melanom şüphesi veya derin nodüler endürasyon taşıyan tüm lezyonlar (tam eksizyonel biyopsi yapın veya sevk edin).", de: "Jede Läsion mit Melanomverdacht oder tiefer nodulärer Induration (komplette Exzisionsbiopsie oder Überweisung)." }
          ]
        },
        {
          id: "punch-biopsy",
          title: {
            en: "Punch Biopsy (2–8 mm)",
            tr: "Punch Biyopsi (2–8 mm)",
            de: "Stanzbiopsie (2–8 mm)"
          },
          indication: {
            en: "Inflammatory dermatoses (typically 4 mm from an active untreated border), alopecia (4 mm parallel to hair shafts), and diagnostic sampling of non-melanoma skin cancer (3–4 mm).",
            tr: "İnflamatuvar dermatozlar (genellikle aktif tedavi edilmemiş kenardan 4 mm), alopesi (kıl şaftlarına paralel 4 mm) ve melanom dışı deri kanseri doğrulaması (3–4 mm).",
            de: "Entzündliche Dermatosen (typisch 4 mm vom aktiven unbehandelten Rand), Alopezie (4 mm parallel zum Haarschaft) und diagnostische Probenahme bei nicht-melanozytärem Hautkrebs (3–4 mm)."
          },
          indicationCitations: ["pmc-alguire", "awmf-bcc"],
          contraindication: {
            en: "Do not use a small partial punch as a substitute for complete excisional biopsy in suspected melanoma unless the lesion is too large or in a cosmetically sensitive area (e.g. facial lentigo maligna).",
            tr: "Lezyon çok büyük veya kozmetik açıdan hassas bölgede (ör. yüzde lentigo maligna) değilse, melanom şüphesinde tam eksizyonel biyopsi yerine küçük kısmi punch kullanmayın.",
            de: "Keine kleine Teilstanze als Ersatz für eine komplette Exzisionsbiopsie bei Melanomverdacht, außer bei sehr großen Läsionen oder empfindlichen Lokalisationen (z. B. Lentigo maligna im Gesicht)."
          },
          contraindicationCitations: ["awmf-melanoma", "eado-melanoma"],
          equipment: [
            { en: "Disposable cylindrical biopsy punch (2–8 mm; 3–4 mm standard)", tr: "Tek kullanımlık silindirik biyopsi punch'ı (2–8 mm; standart 3–4 mm)", de: "Einmal-Hautstanze (2–8 mm; Standard 3–4 mm)" },
            { en: "Fine atraumatic forceps, iris scissors, and 10% buffered formalin vial", tr: "İnce atravmatik penset, iris makası ve %10 tamponlu formalin şişesi", de: "Feine atraumatische Pinzette, Irisschere und 10-%-Formalin-Gefäß" },
            { en: "Simple interrupted suture (for >=4 mm defects) or haemostatic dressing", tr: ">=4 mm defektler için basit tek sütür veya hemostatik pansuman", de: "Einzelknopfnaht (bei Defekten >=4 mm) oder hämostatischer Verband" }
          ],
          steps: [
            {
              caption: { en: "Select a 3–4 mm disposable punch (2 mm only for delicate cosmetic sites; 6–8 mm for larger deeper cores).", tr: "3–4 mm tek kullanımlık punch seçin (hassas kozmetik alanlarda 2 mm; daha geniş derin silindir için 6–8 mm).", de: "3–4 mm Einmalstanze wählen (2 mm nur an sensiblen Lokalisationen; 6–8 mm für größere tiefe Zylinder)." },
              photoId: "punch-4mm",
              alt: { en: "Sterile 4 mm disposable skin biopsy punch in blister pack", tr: "Ambalajında steril 4 mm tek kullanımlık deri biyopsi punch'ı", de: "Sterile 4-mm-Einmal-Hautstanze" },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Stretch the skin perpendicular to RSTL before rotating the punch 90° down to the subcutis so the defect relaxes into an oval.", tr: "Punch'ı 90° dik açıyla subkutise ilerletmeden önce deriyi RSTL'ye dik gerin; böylece defekt ovalleşerek daha kolay kapanır.", de: "Haut vor der senkrechten (90°) Drehung bis in die Subkutis quer zu den RSTL spannen, damit ein ovaler Defekt entsteht." },
              photoId: "punch-defects",
              alt: { en: "Full-thickness circular punch biopsy defects on skin", tr: "Deride tam kat yuvarlak punch biyopsi defektleri", de: "Vollständige runde Stanzbiopsiedefekte der Haut" },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Elevate the core gently by its deep fat/dermis base and snip at the subcutis level without crushing the epidermis.", tr: "Doku silindirini derin yağ/dermis tabanından nazikçe kaldırıp subkutis düzeyinden kesin; epidermisi ezmeyin.", de: "Gewebezylinder an der tiefen Basis vorsichtig anheben und subkutan absetzen, ohne die Epidermis zu quetschen." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Place immediately into 10% buffered formalin and close >=4 mm defects with 1–2 simple interrupted sutures if needed.", tr: "Örneği hemen %10 tamponlu formaline koyun; >=4 mm defektleri gerekirse 1–2 tek sütürle kapatın.", de: "Sofort in 10 % gepuffertes Formalin einlegen; Defekte >=4 mm bei Bedarf mit 1–2 Einzelknopfnähten verschließen." },
              photoId: "punch-formalin",
              alt: { en: "Cylindrical skin punch biopsy core submerged in formalin vial", tr: "Formalin şişesi içinde silindirik punch biyopsi örneği", de: "Hautstanzzylinder in gepuffertem Formalin" },
              citationIds: ["pmc-alguire"]
            }
          ],
          pitfalls: [
            { en: "Crushing the epidermis with toothed forceps, creating histopathologic crush artifact.", tr: "Dişli pensetle epidermisi sıkarak histopatolojik ezilme artefaktı oluşturmak.", de: "Quetschen der Epidermis mit chirurgischer Pinzette (Quetschartefakt in der Histologie)." },
            { en: "Stopping too shallow in the mid-dermis when panniculitis or deep vasculitis is suspected.", tr: "Pannikülit veya derin vaskülit şüphesinde orta dermiste çok yüzeyel kalmak.", de: "Zu oberflächliche Entnahme in der mittleren Dermis bei Verdacht auf Pannikulitis oder tiefe Vaskulitis." },
            { en: "Sampling a central necrotic crust or excoriated lesion instead of the active border.", tr: "Aktif kenar yerine ortadaki nekrotik krut veya ekskoriye alanı örneklemek.", de: "Probenahme aus zentraler Nekrose/Exkoriation statt aus dem aktiven Randbereich." }
          ],
          refer: [
            { en: "Nail-matrix lesions (>3 mm bands) or periorbital/nasal ala defects needing specialist repair.", tr: "Tırnak matriksi lezyonları (>3 mm bantlar) veya uzman onarımı gerektiren periorbital/burun kanadı defektleri.", de: "Nagelmatrixläsionen (>3 mm Bandbreite) oder Defekte an Lid/Nasenflügel mit Bedarf an plastischer Rekonstruktion." }
          ]
        },
        {
          id: "incisional-excisional",
          title: {
            en: "Incisional vs. Excisional Biopsy",
            tr: "İnsizyonel ve Eksizyonel Biyopsi",
            de: "Inzisions- vs. Exzisionsbiopsie"
          },
          indication: {
            en: "Excisional biopsy (complete removal into subcutis, ~2 mm margin for suspected melanoma) is preferred whenever feasible; incisional biopsy samples the thickest/most atypical area of large facial or acral lesions.",
            tr: "Mümkün olan her durumda subkutise dek tam eksizyonel biyopsi (melanom şüphesinde ~2 mm sınır) tercih edilir; insizyonel biyopsi büyük yüz/akral lezyonların en kalın/en atipik alanına saklanır.",
            de: "Die Exzisionsbiopsie (komplette Entfernung bis in die Subkutis, ~2 mm Abstand bei Melanomverdacht) ist Methode der Wahl; die Inzisionsbiopsie bleibt großen fazialen oder akralen Läsionen vorbehalten."
          },
          indicationCitations: ["awmf-melanoma", "eado-melanoma"],
          contraindication: {
            en: "Avoid incisional sampling of small (<1.5–2 cm) pigmented lesions where complete excision is straightforward.",
            tr: "Tam eksizyonun kolaylıkla yapılabileceği küçük (<1,5–2 cm) pigmente lezyonlarda insizyonel örneklemeden kaçının.",
            de: "Keine Inzisionsbiopsie bei kleinen (<1,5–2 cm) pigmentierten Läsionen, die problemlos komplett exzidiert werden können."
          },
          contraindicationCitations: ["awmf-melanoma"],
          equipment: [
            { en: "Surgical skin marker, #15 scalpel, skin hooks or atraumatic forceps", tr: "Cerrahi işaretleme kalemi, 15 numara bistüri, deri çengeli veya atravmatik penset", de: "Hautmarkierungsstift, 15er-Skalpell, Hautkaken oder atraumatische Pinzette" },
            { en: "Non-absorbable orientation suture (e.g. 12 o'clock) and 10% buffered formalin", tr: "Emilmeyen yön sütürü (ör. saat 12) ve %10 tamponlu formalin", de: "Nicht-resorbierbarer Orientierungsfaden (z. B. 12 Uhr) und 10 % Formalin" }
          ],
          steps: [
            {
              caption: { en: "Outline the lesion and planned margin (~2 mm for suspected melanoma) before injecting local anaesthetic.", tr: "Lokal anestezik enjekte etmeden önce lezyonu ve planlanan sınırı (melanom şüphesinde ~2 mm) çizin.", de: "Läsion und Sicherheitsabstand (~2 mm bei Melanomverdacht) vor Lokalanästhesie anzeichnen." },
              photoId: "marking-melanoma",
              alt: { en: "Preoperative surgical marking around a melanoma in situ lesion", tr: "Melanoma in situ lezyonu çevresinde preoperatif cerrahi işaretleme", de: "Präoperative chirurgische Anzeichnung um ein Melanoma in situ" },
              citationIds: ["awmf-melanoma", "pmc-alguire"]
            },
            {
              caption: { en: "Incise vertically at 90° down to the subcutis (never bevel inward) so the deep margin stays intact.", tr: "Derin sınırın sağlam kalması için bistüriyi 90° dik tutarak subkutise inin (asla içe doğru eğmeyin).", de: "Senkrechte Inzision im 90°-Winkel bis in die Subkutis (nie nach innen abschrägen), um den tiefen Schnittrand zu sichern." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Dissect cleanly along the superficial subcutis plane, place a 12 o'clock orientation suture, and submit in formalin.", tr: "Yüzeyel subkutis planında temizce serbestleştirin, saat 12 yön sütürü koyun ve formaline gönderin.", de: "Sauber in der oberflächlichen Subkutis abpräparieren, 12-Uhr-Faden setzen und in Formalin einsenden." },
              citationIds: ["awmf-melanoma"]
            }
          ],
          pitfalls: [
            { en: "Taking an overly wide initial margin (>5 mm) before histology, which can distort lymphatic drainage for later sentinel node biopsy.", tr: "Histoloji öncesi aşırı geniş (>5 mm) ilk sınır almak; sonraki sentinel lenf nodu biyopsisi için lenfatik drenajı bozabilir.", de: "Zu weiter primärer Sicherheitsabstand (>5 mm) vor Histologie, was die Lymphabflusswege für eine spätere Sentinel-Biopsie stören kann." },
            { en: "Closing with excessive tension or without deep dermal approximation on high-tension trunk/limb wounds.", tr: "Yüksek gerilimli gövde/ekstremite yaralarını derin dermal yaklaşım olmadan aşırı gerilimle kapatmak.", de: "Verschluss unter zu hoher Spannung ohne tiefe Dermisnaht an Rumpf oder Extremitäten." },
            { en: "Forgetting to document the exact orientation suture meaning on the pathology request.", tr: "Yön sütürünün tam anatomik karşılığını patoloji istemine yazmayı unutmak.", de: "Fehlende Dokumentation der Fadenmarkierung auf dem Einsendeschein." }
          ],
          refer: [
            { en: "Confirmed invasive melanoma requiring wide re-excision, sentinel node staging, or tumour board review.", tr: "Geniş re-eksizyon, sentinel lenf nodu evrelemesi veya tümör kurulu gerektiren doğrulanmış invaziv melanom.", de: "Gesichertes invasives Melanom mit Bedarf an Nachresektion, Sentinel-Lymphknotenbiopsie oder Tumorboard." }
          ]
        }
      ],
      cards: [
        {
          title: { en: "Shave & Deep Saucerization", tr: "Tıraş (Shave) ve Derin Saucerization" },
          body: {
            en: "Superficial shave removes epidermis and upper dermis for clearly benign exophytic lesions (e.g. seborrheic keratosis, skin tags) or superficial basal cell carcinoma confirmation. Deep saucerization reaches the reticular dermis but still risks transecting the base of an invasive tumour.",
            tr: "Yüzeyel tıraş (shave) biyopsi, açıkça benign ekzofitik lezyonlarda (ör. seboreik keratoz, akrokordon) veya yüzeyel bazal hücreli karsinom doğrulamasında epidermis ve üst dermisi alır. Derin saucerization retiküler dermise ulaşır ancak invaziv bir tümörün tabanını kesme riskini hâlâ taşır."
          },
          citationIds: ["pmc-alguire", "awmf-bcc"]
        },
        {
          title: { en: "Curettage — When NOT to Use", tr: "Küretaj — Ne Zaman UYGULANMAZ" },
          body: {
            en: "Curettage fragments tissue and destroys architectural orientation and deep margins. Never curette suspected melanoma, invasive squamous cell carcinoma, or infiltrative/morpheaform basal cell carcinoma.",
            tr: "Küretaj dokuyu parçalar; yapısal bütünlüğü ve derin cerrahi sınır değerlendirmesini ortadan kaldırır. Melanom şüphesi, invaziv skuamöz hücreli karsinom veya infiltratif/morfeiform bazal hücreli karsinomda asla küretaj yapmayın."
          },
          citationIds: ["awmf-melanoma", "awmf-cscc", "awmf-bcc"]
        },
        {
          title: { en: "Punch Biopsy (3–4 mm Typical)", tr: "Punch Biyopsi (Genellikle 3–4 mm)" },
          body: {
            en: "A 3–4 mm cylindrical punch captures epidermis, dermis, and superficial subcutis, making it standard for inflammatory dermatoses (sample the active border), alopecia (4 mm parallel to hair shafts), and confirming non-melanoma skin cancer before definitive planning.",
            tr: "3–4 mm silindirik punch; epidermis, dermis ve yüzeyel subkutisi birlikte alır. İnflamatuvar dermatozlarda (aktif kenardan), alopeside (kıl şaftlarına paralel 4 mm) ve kesin cerrahi öncesi melanom dışı deri kanseri doğrulamasında standarttır."
          },
          citationIds: ["pmc-alguire"]
        },
        {
          title: { en: "Incisional vs Excisional Biopsy", tr: "İnsizyonel ve Eksizyonel Biyopsi" },
          body: {
            en: "Excisional biopsy removes the entire lesion into subcutis with a narrow margin (around 2 mm for suspected melanoma) and is preferred whenever feasible. Incisional biopsy is reserved for large or cosmetically sensitive lesions (e.g. facial lentigo maligna, large acral lesions) where immediate complete excision is impractical.",
            tr: "Eksizyonel biyopsi lezyonun tamamını subkutise dek dar bir sınırla (melanom şüphesinde yaklaşık 2 mm) çıkarır ve mümkün olduğunda tercih edilir. İnsizyonel biyopsi, doğrudan tam eksizyonun pratik olmadığı büyük veya kozmetik açıdan hassas lezyonlara (ör. yüzde lentigo maligna, büyük akral lezyonlar) saklanır."
          },
          citationIds: ["awmf-melanoma", "eado-melanoma"]
        }
      ],
      table: {
        title: { en: "Technique Selection by Clinical Scenario", tr: "Klinik Senaryoya Göre Teknik Seçimi" },
        citationIds: ["awmf-melanoma", "eado-melanoma", "awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "pmc-alguire", "pmc-grover-nail", "pmc-dika-nail"],
        headers: {
          en: ["Suspected Lesion", "Preferred Approach", "Avoid / Red Flag"],
          tr: ["Şüphelenilen Lezyon", "Önerilen Yaklaşım", "Kaçınılacak / Kırmızı Bayrak"]
        },
        rows: [
          {
            cells: {
              en: [
                "Suspected melanoma",
                "Complete excisional biopsy with ~2 mm lateral margin into subcutis.",
                "Avoid superficial shave or curettage; partial punch only for large facial/acral lesions."
              ],
              tr: [
                "Melanom şüphesi",
                "Subkutise uzanan ~2 mm lateral sınırla tam eksizyonel biyopsi.",
                "Yüzeyel shave ve küretajdan kaçının; kısmi punch yalnızca büyük yüz/akral lezyonlarda."
              ]
            },
            citationIds: ["awmf-melanoma", "eado-melanoma"]
          },
          {
            cells: {
              en: [
                "Basal cell carcinoma (BCC)",
                "3–4 mm punch or deep shave to confirm subtype; primary excision (3–5 mm) for small low-risk lesions.",
                "Superficial shave can miss deep infiltrative/morpheaform components."
              ],
              tr: [
                "Bazal hücreli karsinom (BCC)",
                "Alt tipi doğrulamak için 3–4 mm punch veya derin shave; küçük düşük riskli lezyonda 3–5 mm primer eksizyon.",
                "Yüzeyel shave derin infiltratif/morfeiform bileşeni atlayabilir."
              ]
            },
            citationIds: ["awmf-bcc", "eado-bcc"]
          },
          {
            cells: {
              en: [
                "cSCC / Keratoacanthoma",
                "Excisional or deep incisional biopsy reaching subcutis to assess invasion depth.",
                "Superficial shave cannot distinguish keratoacanthoma from invasive cSCC."
              ],
              tr: [
                "cSCC / Keratoakantom",
                "İnvazyon derinliğini değerlendirmek için subkutise ulaşan eksizyonel veya derin insizyonel biyopsi.",
                "Yüzeyel shave, keratoakantomu invaziv cSCC'den ayıramaz."
              ]
            },
            citationIds: ["awmf-cscc", "eado-cscc"]
          },
          {
            cells: {
              en: [
                "Inflammatory dermatoses",
                "4 mm punch from an active, untreated border (include subcutis if panniculitis suspected).",
                "Avoid excoriated, secondary-infected, or resolving lesions."
              ],
              tr: [
                "İnflamatuvar dermatozlar",
                "Aktif, tedavi edilmemiş kenardan 4 mm punch (pannikülit şüphesinde subkutisi dahil edin).",
                "Ekskoriye, sekonder enfekte veya gerilemekte olan lezyonlardan kaçının."
              ]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: [
                "Nail unit / Acral pigment",
                "Matrix punch (<=3 mm) for narrow bands; lateral longitudinal excision for wider or lateral lesions.",
                "Do not biopsy only the nail plate; refer complex matrix lesions."
              ],
              tr: [
                "Tırnak ünitesi / Akral pigment",
                "Dar bantlarda <=3 mm matriks punch; geniş veya lateral lezyonlarda lateral longitudinal eksizyon.",
                "Yalnızca tırnak plağından biyopsi almayın; karmaşık matriks lezyonlarını yönlendirin."
              ]
            },
            citationIds: ["pmc-grover-nail", "pmc-dika-nail"]
          },
          {
            cells: {
              en: [
                "Scalp alopecia",
                "4 mm punch oriented strictly parallel to emerging hair shafts into subcutis.",
                "Oblique angles transect follicles and reduce diagnostic yield."
              ],
              tr: [
                "Saçlı deri alopesisi",
                "Çıkan kıl şaftlarına tam paralel yönde subkutise kadar 4 mm punch.",
                "Eğik açılar folikülleri keser ve tanısal verimi düşürür."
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
      refer: {
        title: { en: "When to Refer", tr: "Ne Zaman Sevk Edilmeli" },
        items: [
          {
            en: "Large facial lentigo maligna, nail-matrix lesions, or lesions near free margins where partial sampling or reconstruction requires specialist dermatosurgery.",
            tr: "Kısmi örnekleme veya onarım için uzman dermatoşirürji gerektiren büyük yüz lentigo maligna, tırnak matriksi veya serbest kenar lezyonları."
          }
        ]
      },
      sourceIds: ["awmf-melanoma", "eado-melanoma", "awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "pmc-alguire", "pmc-grover-nail", "pmc-dika-nail", "pmc-curettage-melanoma"]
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
      steps: [
        {
          photoId: "marking-melanoma",
          caption: {
            en: "Outline the lesion border and planned excision margin with a sterile surgical marker prior to local anaesthetic infiltration.",
            tr: "Lokal anestezik infiltrasyonundan önce lezyon sınırını ve planlanan eksizyon payını steril cerrahi kalemle çizin.",
            de: "Läsionsrand und geplanten Exzisionsabstand vor Infiltration der Lokalanästhesie steril markieren."
          },
          alt: {
            en: "Preoperative surgical marking around a melanoma in situ lesion",
            tr: "Melanoma in situ lezyonu çevresinde preoperatif cerrahi işaretleme",
            de: "Präoperative chirurgische Anzeichnung um ein Melanoma in situ"
          },
          citationIds: ["awmf-melanoma", "pmc-alguire"]
        },
        {
          photoId: "marking-defect",
          caption: {
            en: "Mark the fusiform ellipse along relaxed skin tension lines before infiltration; here, purple markings align with the cheek/nasolabial crease.",
            tr: "İnfiltrasyon öncesi fuziform elipsi gevşek deri gerilim çizgileri boyunca işaretleyin; burada mor çizgiler yanak/nazolabial olukla hizalanmıştır."
          },
          alt: {
            en: "Purple surgical skin markings around a fusiform excision defect below the right eye",
            tr: "Sağ göz altında fuziform eksizyon defekti çevresinde mor cerrahi işaretleme çizgileri"
          }
        },
        {
          photoId: "primary-closure",
          caption: {
            en: "After excision into subcutis, verify tension-free linear approximation without distorting adjacent free margins.",
            tr: "Subkutise dek eksizyon sonrası komşu serbest kenarları çekmeden gerilimsiz doğrusal kapanmayı doğrulayın."
          },
          alt: {
            en: "Primary linear suture closure of the infraorbital defect aligned with facial crease",
            tr: "Yüz çizgisiyle hizalanmış infraorbital defektin primer doğrusal sütür kapatması"
          }
        }
      ],
      table: {
        title: {
          en: "Diagnostic Excision vs. Definitive Re-Excision Margins",
          tr: "Tanısal Eksizyon ve Kesin Re-Eksizyon Sınırları",
          de: "Diagnostische Exzision vs. definitive Nachresektion"
        },
        citationIds: ["awmf-melanoma", "eado-melanoma", "awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc"],
        headers: {
          en: ["Tumour / Situation", "Initial / Diagnostic", "Definitive Margin (Guideline)"],
          tr: ["Tümör / Durum", "Başlangıç / Tanısal", "Kesin Güvenlik Sınırı (Kılavuz)"],
          de: ["Tumor / Situation", "Initial / Diagnostisch", "Definitiver Sicherheitsabstand (Leitlinie)"]
        },
        rows: [
          {
            cells: {
              en: ["Melanoma (in situ or invasive)", "Complete excision with ~2 mm margin", "In situ: 5 mm; Breslow <=2 mm: 10 mm; >2 mm: 20 mm"],
              tr: ["Melanom (in situ veya invaziv)", "~2 mm sınırla tam eksizyon", "İn situ: 5 mm; Breslow <=2 mm: 10 mm; >2 mm: 20 mm"],
              de: ["Melanom (in situ oder invasiv)", "Komplette Exzision mit ~2 mm Abstand", "In situ: 5 mm; Breslow <=2 mm: 10 mm; >2 mm: 20 mm"]
            },
            citationIds: ["awmf-melanoma", "eado-melanoma"]
          },
          {
            cells: {
              en: ["Basal cell carcinoma (low-risk)", "3–4 mm punch or primary excision", "3–5 mm (or margin-controlled / Mohs for high-risk)"],
              tr: ["Bazal hücreli karsinom (düşük risk)", "3–4 mm punch veya primer eksizyon", "3–5 mm (yüksek riskte mikrografik / Mohs)"],
              de: ["Basalzellkarzinom (Low-Risk)", "3–4 mm Stanze oder Primärexzision", "3–5 mm (High-Risk: mikrographisch kontrolliert)"]
            },
            citationIds: ["awmf-bcc", "eado-bcc"]
          },
          {
            cells: {
              en: ["Cutaneous SCC (cSCC)", "Excisional or deep incisional biopsy", "Low-risk: 5 mm; High-risk: 6–10 mm (or margin-controlled)"],
              tr: ["Kutanöz SCC (cSCC)", "Eksizyonel veya derin insizyonel biyopsi", "Düşük risk: 5 mm; Yüksek risk: 6–10 mm (veya sınır kontrollü)"],
              de: ["Kutanes Plattenepithelkarzinom (cSCC)", "Exzisions- oder tiefe Inzisionsbiopsie", "Low-Risk: 5 mm; High-Risk: 6–10 mm (oder mikrographisch)"]
            },
            citationIds: ["awmf-cscc", "eado-cscc"]
          }
        ]
      },
      cards: [
        {
          title: { en: "Mark Before Anaesthesia", tr: "Anestezi Öncesi İşaretleme" },
          body: {
            en: "Outline the clinical/dermoscopic lesion border first, then draw the planned surgical margin and ellipse with a surgical skin marker before injecting local anaesthetic. Infiltration swells tissues and epinephrine blanches erythema, obscuring true borders.",
            tr: "Lokal anestezik enjekte etmeden önce klinik/dermoskopik lezyon sınırını, ardından planlanan cerrahi sınırı ve elipsi cerrahi kalemle çizin. İnfiltrasyon dokuyu şişirir, adrenalin ise eritemi soldurarak gerçek sınırları gizler."
          },
          citationIds: ["pmc-alguire"]
        },
        {
          title: { en: "Ellipse Geometry (3:1–4:1, <=30°)", tr: "Elips Geometrisi (3:1–4:1, <=30°)" },
          body: {
            en: "Classic fusiform excisions use a length-to-width ratio of 3:1 to 4:1 with apical (vertex) angles of 30° or less to prevent standing-cone ('dog-ear') deformities. Mathematical modelling notes that exact 3:1 geometry can yield wider angles depending on curvature, so check apices visually before incising.",
            tr: "Klasik fuziform eksizyonlarda 'köpek kulağı' (standing-cone) deformitesini önlemek için 3:1–4:1 uzunluk:genişlik oranı ve <=30° tepe açısı kullanılır. Matematiksel modellemeler eğriliğe bağlı olarak 3:1 oranın daha geniş açılar verebildiğini gösterdiğinden kesi öncesi uçları görsel olarak kontrol edin."
          },
          citationIds: ["pmc-kang-dogear", "pmc-zou-ellipse"]
        },
        {
          title: { en: "RSTL & Melanoma Limb Exception", tr: "RSTL ve Ekstremite Melanomu İstisnası" },
          body: {
            en: "Orient standard excisions parallel to Relaxed Skin Tension Lines (RSTLs) to minimize closure tension and scar widening. Exception: for suspected melanoma on the extremities, orient the diagnostic excision longitudinally along the limb axis (considering lymphatic drainage and future wide re-excision).",
            tr: "Standart eksizyonları kapatma gerilimini ve skar genişlemesini azaltmak için Gevşek Deri Gerilim Çizgilerine (RSTL) paralel planlayın. İstisna: ekstremitelerde melanom şüphesinde, lenfatik drenaj ve olası geniş re-eksizyon nedeniyle tanısal eksizyonu ekstremite aksına paralel (longitudinal) yönlendirin."
          },
          citationIds: ["awmf-melanoma", "pmc-alguire"]
        },
        {
          title: { en: "Orientation Suture for Pathology", tr: "Patoloji İçin Yön Sütürü" },
          body: {
            en: "Place a single non-absorbable orientation stitch (for example at 12 o'clock / superior) immediately upon excision and record its exact anatomical meaning on the pathology request form.",
            tr: "Eksizyonun hemen ardından tek bir emilmeyen yön sütürü (örneğin saat 12 / süperior) koyun ve bunun tam anatomik karşılığını patoloji istem formuna yazın."
          },
          citationIds: ["awmf-melanoma"]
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
      refer: {
        title: { en: "When to Refer", tr: "Ne Zaman Sevk Edilmeli" },
        items: [
          {
            en: "When planned margins or ellipse length would cross a cosmetic subunit boundary, pull a free margin (eyelid, lip, nasal ala), or require a local flap.",
            tr: "Planlanan sınır veya elips uzunluğu kozmetik alt ünite sınırını aşacaksa, serbest kenarı (göz kapağı, dudak, burun kanadı) çekecekse ya da lokal flep gerektirecekse."
          }
        ]
      },
      sourceIds: ["awmf-melanoma", "eado-melanoma", "awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "pmc-kang-dogear", "pmc-zou-ellipse", "pmc-alguire"]
    },
    {
      id: "regions",
      number: 3,
      title: { en: "Regional Guide", tr: "Bölgesel Rehber" },
      summary: {
        en: "Anatomical landmarks, cosmetic subunits, danger zones, and closure considerations across six outpatient body regions.",
        tr: "Poliklinik pratiğinde altı anatomik bölgede önemli işaret noktaları, kozmetik alt üniteler, tehlike bölgeleri ve kapatma yaklaşımları."
      },
      steps: [
        {
          photoId: "eyelid-suturing",
          caption: {
            en: "Face / Periocular: place fine 5-0 or 6-0 monofilament sutures along natural creases without tension on free margins.",
            tr: "Yüz / Periorbital: serbest kenarlarda gerilim oluşturmadan doğal kıvrımlar boyunca ince 5-0 veya 6-0 monofilaman sütürler koyun."
          },
          alt: {
            en: "Intraoperative fine suture closure along the upper eyelid crease",
            tr: "Üst göz kapağı kıvrımı boyunca intraoperatif ince sütür kapatması"
          }
        },
        {
          photoId: "mohs-ear",
          caption: {
            en: "Ear & Nose: thin skin over cartilage and free rims creates high distortion risk; refer cartilage-involving or subunit-crossing defects for Mohs/MKC.",
            tr: "Kulak ve Burun: kıkırdak üzerindeki ince deri ve serbest kenarlar yüksek çekilme riski taşır; kıkırdak veya alt ünite defektlerini Mohs/MKC'ye yönlendirin.",
            de: "Ohr und Nase: Dünne Haut über Knorpel und freien Rändern birgt hohes Verziehungsrisiko; knorpelnahe Defekte für MKC/Mohs überweisen."
          },
          alt: {
            en: "Post-Mohs surgical defect of the ear showing exposed cartilage contour",
            tr: "Kıkırdak konturunu gösteren kulak Mohs cerrahi defekti",
            de: "Mohs-Operationsdefekt am Ohr mit Knorpelkontur"
          },
          citationIds: ["awmf-bcc"]
        },
        {
          photoId: "scalp-closure",
          caption: {
            en: "Scalp / Forehead: bevel incisions parallel to hair shafts and control brisk galeal bleeding; larger defects require flap planning.",
            tr: "Saçlı deri / Alın: kesileri kıl şaftlarına paralel açıyla yapın ve galea kanamasını kontrol edin; geniş defektler flep planlaması gerektirir."
          },
          alt: {
            en: "Interrupted suture closure of a forehead and scalp reconstruction",
            tr: "Alın ve saçlı deri rekonstrüksiyonunun tek tek sütürlerle kapatılması"
          }
        },
        {
          photoId: "shoulder-closure",
          caption: {
            en: "Trunk & Shoulder: high resting tension requires buried dermal sutures and 10–14 days of epidermal support to limit scar widening.",
            tr: "Gövde ve Omuz: yüksek istirahat gerilimi skar genişlemesini önlemek için gömülü dermal sütür ve 10–14 günlük epidermal destek gerektirir."
          },
          alt: {
            en: "Closed surgical incision on the shoulder one week after excision",
            tr: "Eksizyondan bir hafta sonra omuzdaki kapalı cerrahi kesi"
          }
        },
        {
          photoId: "nail-melanoma",
          caption: {
            en: "Nail Unit: longitudinal melanonychia or nail-plate dystrophy requires matrix evaluation; refer suspected nail melanoma.",
            tr: "Tırnak Ünitesi: longitudinal melanonişi veya plak distrofisi matriks değerlendirmesi gerektirir; tırnak melanomu şüphesini sevk edin."
          },
          alt: {
            en: "Clinical photograph of longitudinal melanonychia with nail plate dystrophy",
            tr: "Tırnak plağı distrofisiyle birlikte longitudinal melanonişi klinik fotoğrafı"
          }
        },
        {
          photoId: "acral-sole",
          caption: {
            en: "Acral Sole: thick stratum corneum and minimal laxity limit primary closure; plan biopsy orientation carefully.",
            tr: "Akral Taban: kalın stratum korneum ve sınırlı deri gevşekliği primer kapatmayı sınırlar; biyopsi yönünü dikkatle planlayın."
          },
          alt: {
            en: "Clinical photograph of pigmented macules on plantar skin",
            tr: "Plantar deride pigmente maküllerin klinik fotoğrafı"
          }
        }
      ],
      cards: [
        {
          title: { en: "Face: Subunits, Free Margins & Nerve Danger Zones", tr: "Yüz: Alt Üniteler, Serbest Kenarlar ve Sinir Tehlike Bölgeleri" },
          body: {
            en: "Respect cosmetic subunits and avoid distorting free margins (eyelid, lip, nasal ala). Temporal branch of CN VII: runs superficially over the zygomatic arch inside the triangle (0.5 cm below tragus to 1.5–2.0 cm above lateral brow and 1.5–2.0 cm lateral to outer canthus) — injury causes frontalis paralysis. Marginal mandibular branch: runs up to 1–2 cm below the inferior mandibular border posterior to the facial vessels — injury causes asymmetric smile/lower lip drop.",
            tr: "Kozmetik alt ünitelere uyun ve serbest kenarları (göz kapağı, dudak, burun kanadı) çekmeyin. Fasiyal sinirin temporal dalı: zigomatik ark üzerinde yüzeyel seyreder (tragustan 0,5 cm aşağıdan lateral kaşın 1,5–2,0 cm üstüne ve dış kantusun 1,5–2,0 cm lateraline uzanan üçgen) — yaralanması frontalis felcine yol açar. Marjinal mandibular dal: fasiyal damarların posteriorunda mandibula alt kenarının 1–2 cm altına dek inebilir — yaralanması asimetrik gülümsemeye yol açar."
          },
          citationIds: ["pmc-myckatyn-nerve"]
        },
        {
          title: {
            en: "Posterior Cervical Triangle: Spinal Accessory Nerve (CN XI)",
            tr: "Arka Servikal Üçgen: Spinal Aksesuar Sinir (CN XI)",
            de: "Hinteres Halsdreieck: Nervus accessorius (N. XI)"
          },
          body: {
            en: "In the posterior cervical triangle, the spinal accessory nerve courses superficially beneath skin and subcutaneous fat along the posterior border of the sternocleidomastoid toward the trapezius. Deep excision or blind undermining here risks trapezius palsy and winging/shoulder drop; keep biopsies superficial or refer.",
            tr: "Arka servikal üçgende spinal aksesuar sinir sternokleidomastoid kasın arka kenarından trapeziusa doğru deri ve subkutan yağ dokusunun hemen altında yüzeyel seyreder. Burada derin eksizyon veya kör undermining trapezius felcine yol açabilir; biyopsiyi yüzeyel tutun veya sevk edin.",
            de: "Im hinteren Halsdreieck verläuft der N. accessorius oberflächlich unter Haut und Subkutis vom Hinterrand des M. sternocleidomastoideus zum M. trapezius. Tiefe Exzisionen oder blindes Unterminieren riskieren eine Trapeziusparese; Eingriffe oberflächlich halten oder überweisen."
          },
          citationIds: ["pmc-myckatyn-nerve"]
        },
        {
          title: { en: "Scalp: Vascularity, Hair Direction & Closure", tr: "Saçlı Deri: Damarlanma, Kıl Yönü ve Kapatma" },
          body: {
            en: "Rich vascularity leads to brisk bleeding; bevel incisions parallel to hair shafts to avoid permanent follicular transection and alopecia. Galeal inelasticity limits primary closure of larger defects; subgaleal undermining or referral for flap/secondary intention healing may be needed.",
            tr: "Zengin damarlanma hızlı kanamaya yol açar; kalıcı folikül kesisi ve alopesiyi önlemek için kesileri kıl şaftlarına paralel açıyla yapın. Galea esnekliğinin az olması büyük defektlerde primer kapatmayı sınırlar; subgaleal undermining veya flep/sekonder iyileşme için yönlendirme gerekebilir."
          },
          citationIds: ["pmc-alguire"]
        },
        {
          title: { en: "Trunk & Back: Tension & Spread Scars", tr: "Gövde ve Sırt: Gerilim ve Genişleyen Skarlar" },
          body: {
            en: "Thick dermis and high resting tension (especially upper back and shoulders) predispose to widened scars and dehiscence. Buried dermal absorbable sutures are essential to offload tension, and epidermal sutures often remain 10–14 days on the back.",
            tr: "Kalın dermis ve yüksek istirahat gerilimi (özellikle üst sırt ve omuzlar) skar genişlemesine ve yara ayrılmasına zemin hazırlar. Gerilimi azaltmak için gömülü dermal emilebilir sütürler şarttır; sırtta epidermal dikişler sıklıkla 10–14 gün bırakılır."
          },
          citationIds: ["pmc-alguire"]
        },
        {
          title: { en: "Extremities: Lymphatics & Dependent Oedema", tr: "Ekstremiteler: Lenfatikler ve Bağımlı Ödem" },
          body: {
            en: "Lower legs heal more slowly due to lower vascularity, thin subcutaneous tissue over the shin, and dependent oedema. For suspected melanoma on limbs, orient diagnostic excisions longitudinally along the extremity.",
            tr: "Alt ekstremiteler daha düşük damarlanma, tibia ön yüzünde ince subkutis ve bağımlı ödem nedeniyle daha yavaş iyileşir. Ekstremitelerde melanom şüphesinde tanısal eksizyonu ekstremite aksına paralel (longitudinal) planlayın."
          },
          citationIds: ["awmf-melanoma", "pmc-alguire"]
        },
        {
          title: { en: "Hands, Feet & Acral Skin", tr: "Eller, Ayaklar ve Akral Deri" },
          body: {
            en: "Thick stratum corneum and minimal skin laxity make primary closure tight; avoid deep blind dissection near digital nerves and tendons. For suspected acral melanoma, orient excisions carefully and refer complex plantar/digital reconstructions.",
            tr: "Kalın stratum korneum ve sınırlı deri gevşekliği primer kapatmayı gergin kılar; dijital sinirler ve tendonlar yakınında kör derin diseksiyondan kaçının. Akral melanom şüphesinde eksizyon yönünü dikkatle planlayın ve karmaşık plantar/dijital onarımları yönlendirin."
          },
          citationIds: ["awmf-melanoma"]
        },
        {
          title: { en: "Nail Unit: Matrix Preservation & Referral", tr: "Tırnak Ünitesi: Matriks Korunması ve Yönlendirme" },
          body: {
            en: "Narrow longitudinal melanonychia (<=3 mm) in the distal matrix may be sampled with a <=3 mm matrix punch; wider bands or lateral lesions often require lateral longitudinal excision. Refer proximal matrix lesions, suspected nail melanoma, or patients without local nail-surgery experience.",
            tr: "Distal matriksteki dar longitudinal melanonişi (<=3 mm) <=3 mm matriks punch ile örneklenebilir; daha geniş bantlar veya lateral lezyonlar sıklıkla lateral longitudinal eksizyon gerektirir. Proksimal matriks lezyonlarını, tırnak melanomu şüphesini veya cerrahi deneyimi olmayan olguları yönlendirin."
          },
          citationIds: ["pmc-grover-nail", "pmc-dika-nail"]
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
      refer: {
        title: { en: "When to Refer", tr: "Ne Zaman Sevk Edilmeli" },
        items: [
          {
            en: "Facial H-zone tumours, proximal nail-matrix lesions, large scalp defects needing flap/graft closure, or acral lesions near tendons and digital nerves.",
            tr: "Yüzün H-zonu tümörleri, proksimal tırnak matriksi lezyonları, flep/greft gerektiren geniş saçlı deri defektleri veya tendon/dijital sinir komşuluğundaki akral lezyonlar."
          }
        ]
      },
      sourceIds: ["pmc-myckatyn-nerve", "awmf-melanoma", "awmf-bcc", "pmc-grover-nail", "pmc-dika-nail", "pmc-alguire"]
    },
    {
      id: "anaesthesia",
      number: 4,
      title: { en: "Anaesthesia & Haemostasis", tr: "Anestezi ve Hemostaz" },
      summary: {
        en: "Safe maximum lidocaine dosing, modern evidence on epinephrine in digits and nose, and evidence-based antithrombotic management.",
        tr: "Güvenli maksimum lidokain dozları, parmak ve burunda adrenalin kullanımına dair güncel kanıtlar ve kanıta dayalı antikoagülan/antiagregan yönetimi."
      },
      techniques: [
        {
          id: "local-anaesthesia-infiltration",
          title: {
            en: "Local Infiltration, Buffering & Field Block",
            tr: "Lokal İnfiltrasyon, Tamponlama ve Alan Bloğu",
            de: "Lokale Infiltration, Pufferung und Feldblockade"
          },
          indication: {
            en: "Outpatient skin biopsies, excisions, and repair; field block (ring infiltration around the perimeter) is preferred when direct intralesional injection would distort anatomy or spread infection.",
            tr: "Poliklinik deri biyopsileri, eksizyonlar ve onarım; doğrudan lezyon içi enjeksiyonun anatomiyi bozacağı veya enfeksiyonu yayacağı durumlarda alan bloğu tercih edilir.",
            de: "Ambulante Hautbiopsien, Exzisionen und Wundverschluss; die Feldblockade wird bevorzugt, wenn eine direkte Infiltration die Anatomie verzieht oder eine Infektion verschleppt."
          },
          indicationCitations: ["pmc-nadir-la", "pmc-alguire"],
          contraindication: {
            en: "True amide anaesthetic allergy or exceeding weight-based maximum doses; avoid epinephrine in active Raynaud's phenomenon, severe peripheral arterial disease, or thromboangiitis obliterans.",
            tr: "Gerçek amid lokal anestezik alerjisi veya kiloya göre maksimum dozun aşılması; aktif Raynaud, ağır periferik arter hastalığı veya tromboanjiitis obliteransta adrenalinden kaçının.",
            de: "Echte Amid-Allergie oder Überschreiten der gewichtsbezogenen Maximaldosis; bei aktivem Raynaud-Syndrom, schwerer pAVK oder Endangiitis obliterans auf Adrenalin verzichten."
          },
          contraindicationCitations: ["pmc-lalonde-epi", "fachinfo-articaine"],
          equipment: [
            { en: "30G (or 27G) fine needle and 3–5 ml syringe", tr: "30G (veya 27G) ince iğne ve 3–5 ml enjektör", de: "30G- (oder 27G-) Kanüle und 3–5-ml-Spritze" },
            { en: "Lidocaine 1%–2%, articaine 4%, or mepivacaine 1%–2% (± epinephrine 1:100,000–1:200,000)", tr: "Lidokain %1–2, artikain %4 veya mepivakain %1–2 (± adrenalin 1:100.000–1:200.000)", de: "Lidocain 1–2 %, Articain 4 % oder Mepivacain 1–2 % (± Adrenalin 1:100.000–1:200.000)" },
            { en: "Optional sodium bicarbonate 8.4% (1:9–1:10) for buffering acidic epinephrine solutions", tr: "Asidik adrenalinli çözeltileri tamponlamak için isteğe bağlı %8,4 sodyum bikarbonat (1:9–1:10)", de: "Optional Natriumbicarbonat 8,4 % (1:9–1:10) zur Pufferung saurer Adrenalin-Lösungen" }
          ],
          steps: [
            {
              caption: { en: "Calculate the patient's weight-based maximum dose before drawing up solution and mark the lesion border prior to injection.", tr: "Çözeltiyi çekmeden önce kiloya göre maksimum dozu hesaplayın ve enjeksiyon öncesi lezyon sınırını işaretleyin.", de: "Vor dem Aufziehen gewichtsbezogene Maximaldosis berechnen und Läsionsgrenzen markieren." },
              citationIds: ["pmc-alguire", "fachinfo-articaine"]
            },
            {
              caption: { en: "Warm the solution toward body temperature and buffer acidic lidocaine-epinephrine (1:9–1:10 with 8.4% sodium bicarbonate) to reduce injection sting.", tr: "Enjeksiyon yanmasını azaltmak için çözeltiyi vücut sıcaklığına yaklaştırın ve asidik adrenalinli lidokaini (%8,4 bikarbonat ile 1:9–1:10) tamponlayın.", de: "Lösung anwärmen und saure Lidocain-Adrenalin-Lösung (1:9–1:10 mit Natriumbicarbonat 8,4 %) puffern, um den Injektionsschmerz zu senken." },
              citationIds: ["pmc-nadir-la"]
            },
            {
              caption: { en: "Insert a 30G needle into the subdermal plane, aspirate in vascular zones, and inject slowly while advancing (or perform a perimeter field block).", tr: "30G iğneyi subdermal plana yerleştirin, damarlı bölgelerde aspire edin ve yavaşça ilerleterek enjekte edin (veya çevre alan bloğu yapın).", de: "30G-Kanüle subdermal einführen, in gefäßreichen Zonen aspirieren und langsam injizieren (bzw. Feldblockade um das Areal setzen)." },
              citationIds: ["pmc-nadir-la", "pmc-alguire"]
            },
            {
              caption: { en: "Wait 7–10 minutes after epinephrine-containing infiltration before incising so vasoconstriction reaches peak haemostatic effect.", tr: "Vazokonstriktif hemostazın tepe etkisine ulaşması için adrenalinli infiltrasyondan sonra kesi öncesi 7–10 dakika bekleyin.", de: "Nach Adrenalin-haltiger Infiltration 7–10 Minuten bis zum Schnitt warten, damit die Vasokonstriktion voll einsetzt." },
              citationIds: ["pmc-lalonde-epi"]
            }
          ],
          pitfalls: [
            { en: "Injecting rapidly into the tight superficial dermis, causing unnecessary pain.", tr: "Sıkı yüzeyel dermise hızlı enjeksiyon yaparak gereksiz ağrı oluşturmak.", de: "Zu rasche Injektion in die straffe oberflächliche Dermis (starker Schmerz)." },
            { en: "Incising immediately before epinephrine vasoconstriction takes effect.", tr: "Adrenalin vazokonstriksiyonu başlamadan hemen kesi yapmak.", de: "Sofortige Inzision vor Eintritt der Adrenalin-Vasokonstriktion." },
            { en: "Forgetting to aspirate or exceeding maximum mg/kg limits in elderly or low-weight patients.", tr: "Yaşlı veya düşük kilolu hastalarda aspirasyonu unutmak ya da mg/kg üst sınırını aşmak.", de: "Fehlende Aspiration oder Überschreiten der mg/kg-Grenze bei älteren oder untergewichtigen Patienten." }
          ],
          refer: [
            { en: "Extensive field reconstructions exceeding safe local anaesthetic limits or suspected true amide allergy.", tr: "Güvenli lokal anestezik doz sınırını aşan geniş onarımlar veya gerçek amid alerjisi şüphesi.", de: "Ausgedehnte Rekonstruktionen oberhalb der LA-Maximaldosis oder Verdacht auf echte Amid-Allergie." }
          ]
        }
      ],
      table: {
        title: {
          en: "Maximum Single-Session Local Anaesthetic Doses (Adults)",
          tr: "Erişkinlerde Tek Seans Maksimum Lokal Anestezik Dozları",
          de: "Maximale Einzeldosen von Lokalanästhetika (Erwachsene)"
        },
        citationIds: ["pmc-alguire", "fachinfo-articaine", "fachinfo-mepivacaine"],
        headers: {
          en: ["Agent", "Max Weight-Based Dose", "Typical Adult Cap", "Notes"],
          tr: ["Ajan", "Maks. Kiloya Göre Doz", "Tipik Erişkin Üst Sınır", "Notlar"],
          de: ["Wirkstoff", "Max. Dosis (kg KG)", "Übliche Obergrenze", "Hinweise"]
        },
        rows: [
          {
            cells: {
              en: ["Lidocaine (plain)", "4.5 mg/kg", "~300–350 mg", "Always use the lowest effective dose."],
              tr: ["Lidokain (adrenalinsiz)", "4,5 mg/kg", "~300–350 mg", "Her zaman etkili en düşük dozu kullanın."],
              de: ["Lidocain (ohne Adrenalin)", "4,5 mg/kg", "~300–350 mg", "Stets kleinste wirksame Dosis verwenden."]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: ["Lidocaine + epinephrine", "7 mg/kg", "~500 mg", "Wait 7–10 min for vasoconstriction."],
              tr: ["Lidokain + adrenalin", "7 mg/kg", "~500 mg", "Vazokonstriksiyon için 7–10 dk bekleyin."],
              de: ["Lidocain + Adrenalin", "7 mg/kg", "~500 mg", "7–10 Min. bis zur Vasokonstriktion warten."]
            },
            citationIds: ["pmc-alguire"]
          },
          {
            cells: {
              en: ["Articaine + epinephrine (40 mg/ml)", "7 mg/kg", "500 mg (12.5 ml)", "With aspiration control; 4 mg/kg without epinephrine."],
              tr: ["Artikain + adrenalin (40 mg/ml)", "7 mg/kg", "500 mg (12,5 ml)", "Aspirasyon kontrolüyle; adrenalinsiz 4 mg/kg."],
              de: ["Articain + Adrenalin (40 mg/ml)", "7 mg/kg", "500 mg (12,5 ml)", "Unter Aspirationskontrolle; ohne Adrenalin 4 mg/kg."]
            },
            citationIds: ["fachinfo-articaine"]
          },
          {
            cells: {
              en: ["Mepivacaine (1%–2%)", "~3 mg/kg (ENT) / ~6 mg/kg (periph.)", "200 mg (ENT) / 400 mg (periph.)", "Lower doses in frail or hepatic-impaired patients."],
              tr: ["Mepivakain (%1–2)", "~3 mg/kg (KBB) / ~6 mg/kg (perif.)", "200 mg (KBB) / 400 mg (perif.)", "Düşkün veya karaciğer yetmezlikli hastalarda doz azaltın."],
              de: ["Mepivacain (1–2 %)", "~3 mg/kg (HNO) / ~6 mg/kg (periph.)", "200 mg (HNO) / 400 mg (periph.)", "Reduzierte Dosis bei geschwächten oder leberkranken Patienten."]
            },
            citationIds: ["fachinfo-mepivacaine"]
          }
        ]
      },
      cards: [
        {
          title: { en: "Lidocaine Dosing Limits (Adults)", tr: "Lidokain Maksimum Dozları (Erişkin)" },
          body: {
            en: "Plain lidocaine: maximum 4.5 mg/kg (commonly capped at ~300–350 mg). Lidocaine with epinephrine: maximum 7 mg/kg (commonly capped at ~500 mg). Aspirate before injecting in vascular zones and monitor for early systemic toxicity (perioral numbness, tinnitus).",
            tr: "Adrenalinsiz lidokain: maksimum 4,5 mg/kg (genellikle ~300–350 mg üst sınır). Adrenalinli lidokain: maksimum 7 mg/kg (genellikle ~500 mg üst sınır). Damarlı bölgelerde enjeksiyon öncesi aspire edin ve erken sistemik toksisite bulgularını (perioral uyuşma, kulak çınlaması) izleyin."
          },
          citationIds: ["pmc-alguire"]
        },
        {
          title: { en: "Epinephrine in Digits & Nose", tr: "Parmak ve Burunda Adrenalin Kullanımı" },
          body: {
            en: "Large prospective series show standard commercial lidocaine with epinephrine (1:100,000–1:200,000) is safe in healthy digits and nose, with phentolamine available as a reversal agent. Avoid or use extreme caution in severe peripheral vascular disease, active Raynaud's phenomenon, or thromboangiitis obliterans.",
            tr: "Geniş prospektif seriler standart ticari adrenalinli lidokainin (1:100.000–1:200.000) sağlıklı parmak ve burunda güvenli olduğunu, gerekirse fentolamin ile geri döndürülebileceğini göstermektedir. Ağır periferik arter hastalığı, aktif Raynaud fenomeni veya tromboanjiitis obliteransta kaçının."
          },
          citationIds: ["pmc-lalonde-epi"]
        },
        {
          title: { en: "Anticoagulants & Antiplatelets", tr: "Antikoagülan ve Antiagreganlar" },
          body: {
            en: "Systematic reviews support continuing single antiplatelet therapy (e.g. aspirin) and therapeutic warfarin (INR <=3.0–3.5) for minor cutaneous procedures, as stopping them raises thromboembolic risk. DOACs (apixaban, rivaroxaban, dabigatran, edoxaban) are also frequently continued for low-risk minor excisions with meticulous haemostasis; coordinate complex or dual-therapy patients with the prescribing physician.",
            tr: "Sistematik derlemeler, kesilmesinin tromboembolik riski artırması nedeniyle minör kutanöz işlemlerde tekli antiagreganın (ör. aspirin) ve terapötik varfarinin (INR <=3,0–3,5) devamını destekler. DOAK'lar (apiksaban, rivaroksaban, dabigatran, edoksaban) da düşük kanama riskli minör eksizyonlarda özenli hemostazla sıklıkla devam ettirilir; karmaşık veya ikili tedavili hastaları reçete eden hekimle koordine edin."
          },
          citationIds: ["scherer-antithrombotic"]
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
      refer: {
        title: { en: "When to Refer", tr: "Ne Zaman Sevk Edilmeli" },
        items: [
          {
            en: "High bleeding-risk procedures on dual antiplatelet/anticoagulant therapy, severe coagulopathy, or extensive reconstructions exceeding safe local anaesthetic dosing.",
            tr: "İkili antiagregan/antikoagülan altında yüksek kanama riskli işlemler, ağır koagülopati veya güvenli lokal anestezik doz sınırını aşan geniş rekonstrüksiyonlar."
          }
        ]
      },
      sourceIds: ["pmc-lalonde-epi", "scherer-antithrombotic", "pmc-alguire", "pmc-nadir-la", "fachinfo-articaine", "fachinfo-mepivacaine"]
    },
    {
      id: "closure",
      number: 5,
      title: { en: "Closure & Wound Care", tr: "Kapatma ve Yara Bakımı" },
      summary: {
        en: "Layered closure reduces tension and scar spread. Select suture calibre and removal timing by anatomical region.",
        tr: "Katmanlı kapatma gerilimi ve skar genişlemesini azaltır. Sütür kalınlığını ve dikiş alma zamanını anatomik bölgeye göre belirleyin."
      },
      steps: [
        {
          photoId: "simple-interrupted",
          caption: {
            en: "Simple interrupted sutures allow precise edge eversion and individual tension adjustment along straight or curved defects.",
            tr: "Basit tek tek sütürler düz veya kavisli defektlerde hassas kenar eversiyonu ve her dikişte ayrı gerginlik ayarı sağlar.",
            de: "Einzelknopfnähte ermöglichen eine präzise Wundrand-Eversion und individuelle Spannungsanpassung."
          },
          alt: {
            en: "Placement of simple interrupted sutures with needle driver and forceps",
            tr: "Portegü ve penset ile basit tek tek sütür yerleştirilmesi",
            de: "Platzierung von Einzelknopfnähten mit Nadelhalter und Pinzette"
          },
          citationIds: ["pmc-alguire"]
        },
        {
          photoId: "eyelid-suturing",
          caption: {
            en: "Approximate wound edges gently with fine monofilament sutures without strangulating oedematous tissue.",
            tr: "Ödemli dokuyu boğmadan yara dudaklarını ince monofilaman sütürlerle nazikçe yaklaştırın."
          },
          alt: {
            en: "Fine monofilament suture placement with needle driver and forceps",
            tr: "Portegü ve penset ile ince monofilaman sütür yerleştirilmesi"
          }
        },
        {
          photoId: "shoulder-closure",
          caption: {
            en: "On high-tension trunk or shoulder sites, use buried dermal sutures and keep epidermal sutures 10–14 days.",
            tr: "Yüksek gerilimli gövde veya omuz bölgelerinde gömülü dermal sütür kullanın ve epidermal dikişleri 10–14 gün tutun."
          },
          alt: {
            en: "Healing shoulder excision scar one week post-operatively",
            tr: "Ameliyattan bir hafta sonra omuzda iyileşen eksizyon skarı"
          }
        }
      ],
      techniques: [
        {
          id: "under-buried-dermal",
          title: {
            en: "Haemostasis, Undermining & Deep Dermal Buried Sutures",
            tr: "Hemostaz, Undermining ve Derin Dermal Gömülü Sütürler",
            de: "Blutstillung, Unterminierung und tief-dermale versenkte Naht"
          },
          indication: {
            en: "High-tension wounds (trunk, back, extremities) and defects >5–6 mm wide to offload epidermal tension and prevent scar widening.",
            tr: "Epidermal gerilimi azaltmak ve skar genişlemesini önlemek için yüksek gerilimli yaralar (gövde, sırt, ekstremite) ve >5–6 mm defektler.",
            de: "Spannungsreiche Wunden (Rumpf, Rücken, Extremitäten) und Defekte >5–6 mm Breite zur Entlastung der Epidermis und Vermeidung breiter Narben."
          },
          indicationCitations: ["pmc-alguire", "pmc-kang-dogear"],
          contraindication: {
            en: "Infected/contaminated wounds or thin-dermis areas (e.g. pretibial elderly skin) where buried sutures tear through or spit.",
            tr: "Enfekte/kontamine yaralar veya gömülü sütürün yırtılacağı/dışarı atılacağı ince dermisli alanlar (ör. yaşlı pretibial deri).",
            de: "Infizierte Wunden oder sehr dünne Dermis (z. B. atrophe Unterschenkelhaut), wo versenkte Nähte ausreißen."
          },
          contraindicationCitations: ["pmc-alguire"],
          equipment: [
            { en: "Bipolar/monopolar cautery or ligation for haemostasis; blunt-tipped undermining scissors", tr: "Hemostaz için bipolar/monopolar koter veya ligasyon; küt uçlu undermining makası", de: "Bipolare/monopolare Koagulation zur Blutstillung; stumpfe Präparierschere" },
            { en: "Absorbable braided or monofilament dermal suture (3-0 to 5-0 by region)", tr: "Bölgeye göre emilebilir örgülü veya monofilaman dermal sütür (3-0 – 5-0)", de: "Resorbierbares Nahtmaterial (3-0 bis 5-0 je nach Region)" }
          ],
          steps: [
            {
              caption: { en: "Achieve meticulous haemostasis before undermining or closing so dead space does not collect a haematoma.", tr: "Ölü boşlukta hematom birikmemesi için undermining ve kapatma öncesinde özenli hemostaz sağlayın.", de: "Vor dem Unterminieren und Verschluss sorgfältige Blutstillung zur Hämatomprophylaxe." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Undermine symmetrically in the superficial subcutaneous fat plane (avoiding superficial facial/neck nerve danger zones).", tr: "Yüzeyel subkutan yağ planında simetrik undermining yapın (yüz/boyun sinir tehlike bölgelerinden kaçının).", de: "Symmetrisches Unterminieren in der oberflächlichen Subkutis (Nerven-Gefahrenzonen aussparen)." },
              citationIds: ["pmc-myckatyn-nerve", "pmc-alguire"]
            },
            {
              caption: { en: "Place inverted buried dermal sutures (deep-to-superficial on far side, superficial-to-deep on near side) so the knot sits deep.", tr: "Düğümün derinde kalması için ters gömülü dermal sütürler atın (karşıda derinden yüzeye, yakında yüzeyden derine).", de: "Versenkte tief-dermale Einzelknopfnähte legen (tief-oberflächlich, dann oberflächlich-tief), sodass der Knoten in der Tiefe liegt." },
              photoId: "shoulder-closure",
              alt: { en: "Healing shoulder excision scar one week post-operatively", tr: "Ameliyattan bir hafta sonra omuzda iyileşen eksizyon skarı", de: "Abheilende Schulterexzisionsnarbe eine Woche postoperativ" },
              citationIds: ["pmc-alguire"]
            }
          ],
          pitfalls: [
            { en: "Placing the buried knot too superficially, causing suture spitting through the epidermis.", tr: "Gömülü düğümü çok yüzeyel bırakmak; epidermisten sütür atmasına (spitting) yol açar.", de: "Zu oberflächliche Knotenlage mit späterer Fadenabstoßung." },
            { en: "Deep blind undermining in the temple or posterior cervical triangle.", tr: "Şakak bölgesinde veya arka servikal üçgende kör derin undermining yapmak.", de: "Tiefes blindes Unterminieren an Schläfe oder lateralem Halsdreieck." },
            { en: "Closing over active oozing without pressure or cautery.", tr: "Aktif sızıntı üzerine baskı veya koter olmadan kapatmak.", de: "Verschluss über aktiver Sickerblutung ohne Blutstillung." }
          ],
          refer: [
            { en: "Persistent arterial bleeding or large defects still under high tension after proper undermining.", tr: "Durmayan arteriyel kanama veya uygun undermining sonrası hâlâ yüksek gerilim altında kalan geniş defektler.", de: "Persistierende arterielle Blutung oder große Defekte trotz korrekter Unterminierung unter starker Spannung." }
          ]
        },
        {
          id: "epidermal-suture-types",
          title: {
            en: "Simple Interrupted, Mattress & Running Subcuticular Sutures",
            tr: "Basit Tek, Matris ve Devamlı Subkutiküler Sütürler",
            de: "Einzelknopf-, Rückstich- und fortlaufende Intrakutannaht"
          },
          indication: {
            en: "Simple interrupted: versatile standard closure. Vertical mattress (Donati): strong edge eversion on thick/inverted skin. Horizontal mattress: distributes tension on friable edges. Running subcuticular: avoids track marks on low-tension linear wounds.",
            tr: "Basit tek: çok yönlü standart kapatma. Vertikal matris (Donati): kalın/içe dönük kenarlarda güçlü eversiyon. Horizontal matris: frajil kenarlarda gerilimi dağıtır. Devamlı subkutiküler: düşük gerilimli düz yaralarda dikiş izini önler.",
            de: "Einzelknopfnaht: universeller Standard. Vertikale Rückstichnaht (Donati): kräftige Eversion bei dicker Haut. Horizontale Rückstichnaht: Spannungsverteilung bei fragilen Rändern. Fortlaufende Intrakutannaht: keine Stichkanalmarken bei geringer Spannung."
          },
          indicationCitations: ["pmc-alguire"],
          contraindication: {
            en: "Avoid tight running subcuticular sutures on high-tension or contaminated wounds where localized drainage/release may be needed.",
            tr: "Lokal drenaj veya tek dikiş alımı gerekebilecek yüksek gerilimli veya kontamine yaralarda sıkı devamlı subkutiküler sütürden kaçının.",
            de: "Keine fortlaufende Intrakutannaht bei hoher Spannung oder kontaminierten Wunden, bei denen einzelne Fäden gelöst werden müssten."
          },
          contraindicationCitations: ["pmc-alguire"],
          equipment: [
            { en: "Needle driver, toothed/atraumatic forceps, suture scissors", tr: "Portegü, dişli/atravmatik penset, sütür makası", de: "Nadelhalter, chirurgische/atraumatische Pinzette, Fadenschere" },
            { en: "Non-absorbable monofilament (3-0 to 6-0) or absorbable monofilament for subcuticular closure", tr: "Emilmeyen monofilaman (3-0 – 6-0) veya subkutiküler kapatma için emilebilir monofilaman", de: "Nicht-resorbierbares Monofilament (3-0 bis 6-0) oder resorbierbares Monofilament intrakutan" }
          ],
          steps: [
            {
              caption: { en: "Enter the skin perpendicularly at 90° with equal bite depth and width on both sides to achieve natural edge eversion.", tr: "Doğal kenar eversiyonu için her iki tarafta eşit derinlik ve genişlikte 90° dik açıyla girin.", de: "Senkrechter Einstich im 90°-Winkel mit symmetrischer Stichbreite und -tiefe für eine natürliche Eversion." },
              photoId: "simple-interrupted",
              alt: { en: "Placement of simple interrupted sutures with needle driver and forceps", tr: "Portegü ve penset ile basit tek tek sütür yerleştirilmesi", de: "Platzierung von Einzelknopfnähten mit Nadelhalter und Pinzette" },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Use vertical mattress ('far-far, near-near') when edges tend to invert, or horizontal mattress for friable skin.", tr: "Kenarlar içe dönüyorsa vertikal matris ('uzak-uzak, yakın-yakın'), frajil deride horizontal matris kullanın.", de: "Vertikale Rückstichnaht ('weit-weit, nah-nah') bei einrollenden Rändern, horizontale Rückstichnaht bei fragiler Haut." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "In cosmetic facial creases, place fine 5-0 or 6-0 monofilament sutures and remove in 3–5 days.", tr: "Kozmetik yüz kıvrımlarında ince 5-0 veya 6-0 monofilaman sütürler koyun ve 3–5 günde alın.", de: "In fazialen Falten feines 5-0/6-0 Monofilament verwenden und nach 3–5 Tagen entfernen." },
              photoId: "eyelid-suturing",
              alt: { en: "Fine monofilament suture placement along the upper eyelid crease", tr: "Üst göz kapağı kıvrımı boyunca ince monofilaman sütür yerleştirilmesi", de: "Feine Monofilamentnaht in der Oberlidumschlagfalte" },
              citationIds: ["pmc-alguire"]
            }
          ],
          pitfalls: [
            { en: "Tying knots too tightly, strangulating oedematous wound edges.", tr: "Düğümleri aşırı sıkı bağlayarak ödemli yara kenarlarını boğmak.", de: "Zu fest geknotete Nähte mit Strangulation ödematöser Wundränder." },
            { en: "Leaving facial sutures beyond 5 days, causing permanent railroad track marks.", tr: "Yüz dikişlerini 5 günden uzun bırakarak kalıcı tren rayı izine yol açmak.", de: "Belassen von Gesichtsnähten über 5 Tage hinaus (Stichkanalnarben)." },
            { en: "Uneven bite depths creating a step-off deformity across the scar.", tr: "Eşitsiz dikiş derinlikleriyle skarda basamaklanma (step-off) oluşturmak.", de: "Ungleiche Stichtiefen mit Stufenbildung entlang der Narbe." }
          ],
          refer: [
            { en: "Wound edges that cannot approximate without blanching, or complex multi-layer facial subunit repairs.", tr: "Soluklaşma olmadan yaklaşmayan yara dudakları veya karmaşık çok katmanlı yüz alt ünite onarımları.", de: "Wundränder, die sich nicht ohne Abblassung adaptieren lassen, oder komplexe faziale Untereinheiten." }
          ]
        },
        {
          id: "wound-care-complications",
          title: {
            en: "Dressings, Aftercare & Complication Management",
            tr: "Pansuman, Ameliyat Sonrası Bakım ve Komplikasyon Yönetimi",
            de: "Verband, Nachsorge und Komplikationsmanagement"
          },
          indication: {
            en: "All closed or secondary-intention dermatologic wounds require a moist, clean dressing for the first 24–48 hours and clear written aftercare instructions.",
            tr: "Primer kapatılan veya sekonder iyileşmeye bırakılan tüm dermatolojik yaralar ilk 24–48 saatte nemli, temiz pansuman ve net yazılı bakım talimatı gerektirir.",
            de: "Alle primär verschlossenen oder sekundär heilenden Wunden benötigen in den ersten 24–48 Stunden einen sauberen, feuchten Verband und klare schriftliche Hinweise."
          },
          indicationCitations: ["pmc-alguire"],
          contraindication: {
            en: "Avoid tight circumferential dressings on digits/extremities or occlusive potent topical steroids on fresh sutured wounds.",
            tr: "Parmak/ekstremitelerde sıkı dairesel sargılardan veya taze sütürlü yaralarda oklüziv güçlü topikal steroidlerden kaçının.",
            de: "Keine zirkulär einschnürenden Verbände an Fingern/Extremitäten und keine potenten topischen Steroide auf frischen Nahtwunden."
          },
          contraindicationCitations: ["pmc-alguire"],
          equipment: [
            { en: "Plain petrolatum ointment, non-adherent pad, breathable tape/pressure dressing", tr: "Sade vazelin pomad, yapışmayan steril ped, nefes alan flaster/baskılı pansuman", de: "Neutrale Vaseline, nicht-haftende Wundauflage, atmungsaktives Pflaster/Druckverband" },
            { en: "Written suture-removal date and red-flag contact instructions", tr: "Yazılı dikiş alım tarihi ve acil başvuru belirtileri", de: "Schriftlicher Fadenzug-Termin und Warnzeichen-Merkblatt" }
          ],
          steps: [
            {
              caption: { en: "Apply a thin layer of plain petrolatum and a pressure dressing for 24–48 hours to minimize oozing and haematoma.", tr: "Sızıntı ve hematomu azaltmak için ince tabaka sade vazelin ve 24–48 saat baskılı pansuman uygulayın.", de: "Dünn Vaseline auftragen und für 24–48 Stunden einen Druckverband gegen Nachblutung/Hämatom anlegen." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Allow gentle showering after 24–48 hours; pat dry and keep moist with petrolatum until suture removal (avoid soaking/swimming).", tr: "24–48 saat sonra nazik duşa izin verin; tamponlayarak kurulayın ve dikiş alımına kadar vazelinle nemli tutun (küvet/havuzdan kaçının).", de: "Nach 24–48 Stunden kurzes Duschen erlauben; vorsichtig abtupfen und bis zum Fadenzug feucht halten (kein Vollbad/Schwimmen)." },
              citationIds: ["pmc-alguire"]
            },
            {
              caption: { en: "Recognize early complications: expanding tense haematoma (evacuate + control bleeder), purulent infection (culture + targeted antibiotic), dehiscence (secondary healing vs. delayed closure), spitting suture (trim exposed loop), and hypertrophic scar/keloid (silicone/intralesional steroid after healing).", tr: "Erken komplikasyonları tanıyın: büyüyen gergin hematom (boşalt + kanamayı durdur), pürülan enfeksiyon (kültür + uygun antibiyotik), yara ayrılması (sekonder iyileşme/geç kapatma), sütür atması (çıkan halkayı kes) ve hipertrofik skar/keloid (iyileşme sonrası silikon/lezyon içi steroid).", de: "Komplikationen erkennen: expandierendes Hämatom (Entlastung + Blutstillung), eitrige Infektion (Abstrich + Antibiose), Dehiszenz (sekundäre Heilung), Fadenabstoßung (Fadenende kürzen) und hypertrophe Narbe/Keloid (Silikon/intraläsionales Steroid nach Abheilung)." },
              citationIds: ["pmc-alguire", "pmc-kang-dogear"]
            }
          ],
          pitfalls: [
            { en: "Discharging a patient on antithrombotics without a 24-hour pressure dressing or bleeding instructions.", tr: "Antitrombotik kullanan hastayı 24 saatlik baskılı pansuman ve kanama talimatı olmadan göndermek.", de: "Entlassung unter Antikoagulation ohne Druckverband und Verhaltensregeln bei Nachblutung." },
            { en: "Confusing normal mild peri-incisional erythema (first 48 h) with wound infection and prescribing unnecessary antibiotics.", tr: "İlk 48 saatteki normal hafif yara kenarı kızarıklığını enfeksiyonla karıştırıp gereksiz antibiyotik başlamak.", de: "Verwechslung eines milden frühen Nahterythems (erste 48 h) mit einer Wundinfektion." },
            { en: "Re-suturing a contaminated, dehisced wound instead of allowing secondary intention healing.", tr: "Kontamine ve ayrılmış bir yarayı sekonder iyileşmeye bırakmak yerine hemen yeniden dikmek.", de: "Sofortige Sekundärnaht einer kontaminierten, dehiszenten Wunde statt offener Heilung." }
          ],
          refer: [
            { en: "Expanding haematoma with skin necrosis risk, deep surgical-site infection, or refractory keloids.", tr: "Deri nekrozu riski taşıyan büyüyen hematom, derin cerrahi alan enfeksiyonu veya dirençli keloidler.", de: "Expandierendes Hämatom mit Hautnekroserisiko, tiefe Wundinfektion oder therapierefraktäre Keloide." }
          ]
        }
      ],
      table: {
        title: { en: "Suture Material, Size & Removal Timing by Region", tr: "Bölgeye Göre Sütür Materyali, Kalınlığı ve Alım Zamanı" },
        citationIds: ["pmc-alguire"],
        headers: {
          en: ["Region", "Deep Dermal (Absorbable)", "Epidermal (Non-absorbable)", "Removal Timing", "Notes"],
          tr: ["Bölge", "Derin Dermal (Emilebilir)", "Epidermal (Emilmeyen)", "Alım Zamanı", "Notlar"]
        },
        rows: [
          {
            cells: {
              en: [
                "Face",
                "5-0 absorbable (e.g. polyglactin) if tension present",
                "5-0 or 6-0 monofilament (nylon / polypropylene)",
                "3–5 days",
                "Early removal prevents cross-hatch track marks."
              ],
              tr: [
                "Yüz",
                "Gerilim varsa 5-0 emilebilir (ör. poliglaktin)",
                "5-0 veya 6-0 monofilaman (naylon / polipropilen)",
                "3–5 gün",
                "Erken alım dikiş izi (tren rayı) oluşumunu önler."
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
                "Good vascularity; choose high-contrast suture colour in dark hair."
              ],
              tr: [
                "Saçlı deri",
                "4-0 emilebilir (gerekirse; derinse galeal)",
                "4-0 veya 5-0 monofilaman (veya stapler)",
                "7–10 gün",
                "Damarlanması iyidir; koyu saçta kontrast renkli sütür seçin."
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
                "Duration varies (7–10 vs 10–14 days) depending on back tension and deep sutures."
              ],
              tr: [
                "Gövde ve Sırt",
                "3-0 veya 4-0 emilebilir gömülü dermal",
                "3-0 veya 4-0 monofilaman",
                "7–14 gün (sırtta 10–14 gün)",
                "Süre sırt gerilimi ve derin sütür varlığına göre 7–10 ila 10–14 gün arası değişir."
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
                "Extend toward 10–14 days over joints."
              ],
              tr: [
                "Üst Ekstremiteler",
                "4-0 emilebilir gömülü dermal",
                "3-0 veya 4-0 monofilaman",
                "7–10 gün",
                "Eklem üzerlerinde 10–14 güne uzatın."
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
                "Slower healing and dependent oedema require longer support."
              ],
              tr: [
                "Alt Ekstremiteler",
                "4-0 emilebilir gömülü dermal",
                "3-0 veya 4-0 monofilaman",
                "10–14 gün",
                "Yavaş iyileşme ve bağımlı ödem nedeniyle daha uzun destek gerekir."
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
          },
          citationIds: ["pmc-alguire", "pmc-kang-dogear"]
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
      refer: {
        title: { en: "When to Refer", tr: "Ne Zaman Sevk Edilmeli" },
        items: [
          {
            en: "Defects that cannot be closed primarily without excessive tension, dog-ears requiring complex revision, or post-operative wound dehiscence.",
            tr: "Aşırı gerilim olmadan primer kapatılamayan defektler, karmaşık revizyon gerektiren köpek kulağı deformiteleri veya ameliyat sonrası yara ayrılması."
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
      steps: [
        {
          photoId: "scalp-defect",
          caption: {
            en: "Large forehead/scalp defects where primary closure is impossible require specialist flap or graft planning after margin control.",
            tr: "Primer kapatmanın mümkün olmadığı geniş alın/saçlı deri defektleri, sınır kontrolü sonrası uzman flep veya greft planlaması gerektirir."
          },
          alt: {
            en: "Large forehead and scalp surgical defect with flap markings",
            tr: "Flep işaretlemeleriyle geniş alın ve saçlı deri cerrahi defekti"
          }
        },
        {
          photoId: "scalp-healed",
          caption: {
            en: "Specialist reconstruction preserves eyebrow symmetry and facial nerve function once R0 margins are confirmed.",
            tr: "R0 sınırları doğrulandıktan sonra yapılan uzman rekonstrüksiyon kaş simetrisini ve fasiyal sinir fonksiyonunu korur."
          },
          alt: {
            en: "Healed postoperative outcome following forehead and scalp reconstruction",
            tr: "Alın ve saçlı deri rekonstrüksiyonu sonrası iyileşmiş sonuç"
          }
        }
      ],
      cards: [
        {
          title: { en: "High-Risk Anatomical Sites & Free Margins", tr: "Yüksek Riskli Anatomik Bölgeler ve Serbest Kenarlar" },
          body: {
            en: "Refer lesions in the facial H-zone (eyelids, nose, lips, ears, periorbital/canthal areas), nail unit, or genitalia, especially when primary closure would distort free margins.",
            tr: "Yüzün H-zonundaki (göz kapakları, burun, dudaklar, kulaklar, periorbital/kantal bölgeler), tırnak ünitesindeki veya genital bölgedeki lezyonları, özellikle primer kapatma serbest kenarları bozacaksa sevk edin."
          },
          citationIds: ["awmf-bcc", "eado-bcc"]
        },
        {
          title: { en: "Tumour Factors (MKC / Mohs Criteria)", tr: "Tümör Faktörleri (MKC / Mohs Ölçütleri)" },
          body: {
            en: "Refer for MKC (3D paraffin histology or Mohs) in recurrent BCC/cSCC, poorly defined clinical borders, high-risk BCC subtypes (infiltrative, morpheaform/sclerosing), or high-risk cSCC (diameter >=2 cm, thickness >6 mm or invasion beyond subcutis, perineural invasion, or poor differentiation G3/G4).",
            tr: "Nüks BCC/cSCC, belirsiz klinik sınırlar, yüksek riskli BCC alt tipleri (infiltratif, morfeiform/sklerozan) veya yüksek riskli cSCC (çap >=2 cm, kalınlık >6 mm veya subkutis ötesi invazyon, perinöral invazyon, kötü diferansiasyon G3/G4) durumlarında MKC (3D parafin histoloji veya Mohs) için sevk edin."
          },
          citationIds: ["awmf-bcc", "awmf-cscc", "eado-cscc"]
        },
        {
          title: { en: "Reconstruction & Trainee Experience", tr: "Onarım İhtiyacı ve Asistan Deneyimi" },
          body: {
            en: "Refer whenever closure requires local flaps or skin grafts, when R0 confirmation is needed before complex reconstruction (guidelines advise against immediate flap closure before tumour-free margins are confirmed in high-risk facial tumours), or when the procedure exceeds your supervised surgical experience.",
            tr: "Kapatma lokal flep veya deri grefti gerektiriyorsa, karmaşık onarım öncesi R0 doğrulaması şartsa (kılavuzlar, yüksek riskli yüz tümörlerinde tümörsüz sınır doğrulanmadan hemen flep kapatmasını önermez) veya işlem gözetimli cerrahi deneyiminizi aşıyorsa sevk edin."
          },
          citationIds: ["awmf-bcc", "eado-bcc"]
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
      refer: {
        title: { en: "Immediate Referral Triggers", tr: "Doğrudan Sevk Gerekçeleri" },
        items: [
          {
            en: "High-risk H-zone tumours, recurrent or perineural cSCC, nail-unit melanoma, or any defect requiring flap or graft reconstruction.",
            tr: "Yüksek riskli H-zonu tümörleri, nüks veya perinöral cSCC, tırnak ünitesi melanomu ya da flep/greft onarımı gerektiren tüm defektler."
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
      steps: [
        {
          photoId: "specimen-formalin",
          caption: {
            en: "Immerse the oriented specimen immediately in an adequate volume of 10% buffered formalin and label the container at the bedside.",
            tr: "Yönlendirilmiş örneği hemen yeterli hacimde %10 tamponlu formaline koyun ve kabı hasta başında etiketleyin."
          },
          alt: {
            en: "Surgical skin excision specimen submerged in a labelled formalin container",
            tr: "Etiketli formalin kabı içinde cerrahi deri eksizyon örneği"
          }
        },
        {
          photoId: "gross-sectioning",
          caption: {
            en: "Pathology slices oriented ellipses serially (bread-loafing) to assess central depth and lateral/deep margins.",
            tr: "Patoloji, santral derinliği ve lateral/derin sınırları değerlendirmek için yönlendirilmiş elipsi seri dilimler (bread-loafing)."
          },
          alt: {
            en: "Serial gross sectioning diagram of an elliptical skin excision specimen",
            tr: "Elips şeklindeki deri eksizyon örneğinin seri makroskopik kesit şeması"
          }
        },
        {
          photoId: "bread-loafing",
          caption: {
            en: "Standard bread-loafing samples representative cross-sections; 3D margin-controlled histology evaluates the entire outer perimeter.",
            tr: "Standart bread-loafing temsili kesitleri inceler; 3D sınır kontrollü histoloji ise tüm dış çevreyi değerlendirir."
          },
          alt: {
            en: "Gross pathology photograph illustrating bread-loafing cross-sections",
            tr: "Bread-loafing kesitlerini gösteren makroskopik patoloji fotoğrafı"
          }
        },
        {
          photoId: "orientation-ink",
          caption: {
            en: "Where precise margin or focal orientation is needed, pair a 12 o'clock suture (or dual-colour surgical inking/derm-dotting) with a labelled diagram.",
            tr: "Hassas sınır veya odak yönelimi gerektiğinde saat 12 sütürünü (veya çift renkli cerrahi mürekkep/derm-dotting) etiketli bir krokiyle eşleştirin.",
            de: "Bei Bedarf an präziser Rand- oder Fokusorientierung 12-Uhr-Faden (oder zweifarbige Tusche/Derm-Dotting) mit einer beschrifteten Skizze kombinieren."
          },
          alt: {
            en: "Pigmented skin excision specimen oriented with dual-colour marking for pathology correlation",
            tr: "Patoloji korelasyonu için çift renkli işaretlemeyle yönlendirilmiş pigmente deri eksizyon örneği",
            de: "Zweifarbig orientiertes Exzidatgewebe zur pathologischen Korrelation"
          },
          citationIds: ["pmc-biopsy-opt"]
        }
      ],
      cards: [
        {
          title: { en: "Clinical & Dermoscopic Context", tr: "Klinik ve Dermoskopik Bağlam" },
          body: {
            en: "Include age, sex, exact anatomical site, lesion size, duration/change, immunosuppression, and your leading dermoscopic suspicion (e.g. 'pigmented lesion with atypical network, rule out melanoma' or 'suspected infiltrative BCC').",
            tr: "Yaş, cinsiyet, tam anatomik yerleşim, lezyon boyutu, süre/değişim öyküsü, immünsüpresyon durumu ve başlıca dermoskopik şüphenizi (ör. 'atipik ağlı pigmente lezyon, melanom ekartasyonu' veya 'infiltratif BCC şüphesi') yazın."
          },
          citationIds: ["awmf-melanoma", "eado-melanoma"]
        },
        {
          title: { en: "Orientation & Margin Mapping", tr: "Yönelim ve Sınır İşaretleme" },
          body: {
            en: "State the orientation stitch position (e.g. 'long suture at 12 o'clock / superior') and include a simple anatomical sketch so any positive margin can be re-excised accurately.",
            tr: "Yön sütürünün yerini (ör. 'uzun sütür saat 12 / süperior') belirtin ve pozitif bir sınır saptandığında doğru yerden re-eksizyon yapılabilmesi için basit bir anatomik kroki ekleyin."
          },
          citationIds: ["awmf-melanoma"]
        },
        {
          title: { en: "Specimen Capability by Technique", tr: "Tekniğe Göre Örnek Yeterliliği" },
          body: {
            en: "Complete excision enables full Breslow thickness, Clark level, ulceration, and lateral/deep margin assessment. Punch biopsy assesses epidermal/dermal architecture but only samples one focal area; superficial shave cannot assess deep invasion.",
            tr: "Tam eksizyon; Breslow kalınlığı, Clark düzeyi, ülserasyon ve lateral/derin sınır değerlendirmesini sağlar. Punch biyopsi epidermal/dermal mimariyi gösterir ancak yalnızca tek bir odağı örnekler; yüzeyel shave derin invazyonu değerlendiremez."
          },
          citationIds: ["pmc-alguire", "awmf-melanoma"]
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
      refer: {
        title: { en: "When to Refer", tr: "Ne Zaman Sevk Edilmeli" },
        items: [
          {
            en: "R1 / positive margins in high-risk sites or recurrent tumours requiring 3D margin-controlled re-excision.",
            tr: "Yüksek riskli bölgelerde R1 / pozitif cerrahi sınırlar veya 3D sınır kontrollü re-eksizyon gerektiren nüks tümörler."
          }
        ]
      },
      sourceIds: ["awmf-melanoma", "eado-melanoma", "pmc-alguire", "pmc-biopsy-opt"]
    }
  ];

  const pocketCard = {
    title: {
      en: "OP-Day Pocket Card (One-Screen Summary)",
      tr: "OP-Günü Cep Kartı (Tek Ekran Özeti)",
      de: "OP-Tag Kitteltaschenkarte (Ein-Seiten-Übersicht)"
    },
    printButton: {
      en: "Print Pocket Card",
      tr: "Cep Kartını Yazdır",
      de: "Kitteltaschenkarte drucken"
    },
    printHint: {
      en: "Compact checklist for outpatient surgical days (educational aid).",
      tr: "Poliklinik cerrahi günleri için kompakt kontrol listesi (eğitim amaçlı).",
      de: "Kompakte Checkliste für den ambulanten OP-Tag (Ausbildungshilfe)."
    },
    cards: [
      {
        title: { en: "1. Mark & Anaesthesia", tr: "1. İşaretleme ve Anestezi", de: "1. Anzeichnen & Anästhesie" },
        items: [
          { en: "Mark border + 3:1–4:1 ellipse (<=30° apex) along RSTL BEFORE LA.", tr: "LA ÖNCESİ sınırı ve RSTL boyunca 3:1–4:1 elipsi (<=30° tepe) çizin.", de: "VOR LA Grenzen + 3:1–4:1-Ellipse (<=30°) entlang RSTL anzeichnen." },
          { en: "Wait 7–10 min for epinephrine vasoconstriction.", tr: "Adrenalin vazokonstriksiyonu için 7–10 dk bekleyin.", de: "7–10 Min. auf Adrenalin-Vasokonstriktion warten." },
          { en: "Max LA: Lidocaine 4.5 mg/kg plain / 7 mg/kg + epi; Articaine 7 mg/kg + epi.", tr: "Maks LA: Lidokain 4,5 mg/kg sade / 7 mg/kg + adr.; Artikain 7 mg/kg + adr.", de: "Max. LA: Lidocain 4,5 mg/kg pur / 7 mg/kg + Adr.; Articain 7 mg/kg + Adr." }
        ]
      },
      {
        title: { en: "2. Margins & Technique", tr: "2. Sınırlar ve Teknik", de: "2. Abstände & Technik" },
        items: [
          { en: "Suspected melanoma: ~2 mm excision into subcutis (no superficial shave).", tr: "Melanom şüphesi: subkutise ~2 mm eksizyon (yüzeyel shave yok).", de: "Melanomverdacht: ~2 mm Exzision bis Subkutis (kein oberfl. Shave)." },
          { en: "Low-risk BCC: 3–5 mm; cSCC: 5 mm (low-risk) / 6–10 mm (high-risk).", tr: "Düşük risk BCC: 3–5 mm; cSCC: 5 mm (düşük) / 6–10 mm (yüksek).", de: "Low-Risk-BCC: 3–5 mm; cSCC: 5 mm (Low-Risk) / 6–10 mm (High-Risk)." },
          { en: "Place 12 o'clock stitch + sketch for pathology.", tr: "Saat 12 sütürü + patoloji isteminde anatomik kroki.", de: "12-Uhr-Faden + Skizze für die Pathologie." }
        ]
      },
      {
        title: { en: "3. Suture & Removal", tr: "3. Sütür ve Dikiş Alımı", de: "3. Naht & Fadenzug" },
        items: [
          { en: "Face: 5-0/6-0 monofilament, remove 3–5 days.", tr: "Yüz: 5-0/6-0 monofilaman, 3–5 günde alın.", de: "Gesicht: 5-0/6-0 Monofilament, Fadenzug nach 3–5 Tagen." },
          { en: "Scalp / Upper limb: 7–10 days; Trunk / Back / Lower limb: 10–14 days.", tr: "Saçlı deri / Üst ekst.: 7–10 gün; Gövde / Sırt / Alt ekst.: 10–14 gün.", de: "Kopf / ob. Extremität: 7–10 Tage; Rumpf / unt. Extremität: 10–14 Tage." },
          { en: "Buried dermal sutures offload tension on trunk/back.", tr: "Gömülü dermal sütürler gövde/sırtta gerilimi azaltır.", de: "Versenkte Dermisnaht entlastet Rumpf/Rücken." }
        ]
      },
      {
        title: { en: "4. Red Flags & Referral", tr: "4. Kırmızı Bayrak ve Sevk", de: "4. Warnzeichen & Überweisung" },
        items: [
          { en: "Facial H-zone, free margins (eyelid/lip/ala), or nerve danger zones -> MKC/specialist.", tr: "Yüz H-zonu, serbest kenar (kapak/dudak/kanat) veya sinir bölgesi -> MKC/uzman.", de: "H-Zone, freie Ränder (Lid/Lippe/Nasenflügel), Nervenzonen -> MKC/Facharzt." },
          { en: "24–48 h pressure dressing; return if expanding haematoma or purulent drainage.", tr: "24–48 saat baskılı pansuman; büyüyen hematom veya pürülan akıntıda kontrol.", de: "24–48 h Druckverband; Wiedervorstellung bei Hämatom/Eiterung." }
        ]
      }
    ]
  };

  window.DOCUTIS_BIOPSY_DATA = Object.freeze({
    disclaimer: {
      en: "Educational use only. Does not replace supervised surgical training or local guidelines.",
      tr: "Eğitim amaçlıdır. Gözetimli cerrahi eğitimin ve yerel kılavuzların yerini tutmaz."
    },
    sources: Object.freeze(sources),
    photos: Object.freeze(photos),
    modules: Object.freeze(modules),
    pocketCard: Object.freeze(pocketCard)
  });
}());
