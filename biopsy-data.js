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
    },
    {
      id: "pmc-forchhammer-3d",
      short: "Forchhammer et al. (2023, PMC10108614)",
      title: "Diagnosis of Basal Cell Carcinoma with Ex-vivo Confocal Laser Scanning Microscopy in a Real-life Setting (Acta Derm Venereol, PMC10108614)",
      authors: "Forchhammer S, Grunewald S, Möhrle M et al.",
      year: 2023,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10108614/"
    },
    {
      id: "pmc-meaike-recon",
      short: "Meaike et al. (2016, PMC4961510)",
      title: "Facial Skin Cancer Reconstruction (Semin Plast Surg, PMC4961510)",
      authors: "Meaike JD, Dickey RM, Killion E et al.",
      year: 2016,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4961510/"
    },
    {
      id: "pmc-shimizu-graft",
      short: "Shimizu & Kishi (2012, PMC3335647)",
      title: "Skin Graft (Plast Surg Int, PMC3335647)",
      authors: "Shimizu R, Kishi K",
      year: 2012,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3335647/"
    },
    {
      id: "pmc-austin-nasal",
      short: "Austin & Shockley (2016, PMC5077171)",
      title: "Reconstruction of Nasal Defects: Contemporary Approaches (Curr Opin Otolaryngol Head Neck Surg, PMC5077171)",
      authors: "Austin GK, Shockley WW",
      year: 2016,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5077171/"
    },
    {
      id: "pmc-nanayakkara-foramina",
      short: "Nanayakkara et al. (2016, PMC5220386)",
      title: "Morphometric Analysis of the Infraorbital Foramen: The Clinical Relevance (Anat Res Int, PMC5220386)",
      authors: "Nanayakkara D, Peiris R, Mannapperuma N et al.",
      year: 2016,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5220386/"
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
      creator: "Daruish and Stefanato, Dermatopathology 2026 (PMC13511405)",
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
      creator: "Llamas-Velasco et al., Dermatopathology 2026 (PMC13605635)",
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
    },
    {
      id: "skin-cancer-surgery",
      number: 8,
      title: {
        en: "Skin Cancer Surgery (BCC, cSCC, Melanoma)",
        tr: "Deri Kanseri Cerrahisi (BCC, cSCC, Melanom)",
        de: "Hauttumorchirurgie (BCC, cSCC, Melanom)"
      },
      summary: {
        en: "Guideline-grounded dermatosurgery for basal cell carcinoma, cutaneous squamous cell carcinoma, and melanoma: risk stratification, excision safety margins, 2D vs. 3D margin control, R1 management, non-surgical alternatives, and structured follow-up.",
        tr: "Bazal hücreli karsinom, kutanöz skuamöz hücreli karsinom ve melanom için kılavuz temelli dermatoşirürji: risk sınıflaması, eksizyon güvenlik sınırları, 2D ve 3D sınır kontrolü, R1 yönetimi, cerrahi dışı seçenekler ve yapılandırılmış izlem.",
        de: "Leitlinienbasierte Dermatochirurgie für Basalzellkarzinom, kutanes Plattenepithelkarzinom und Melanom: Risikostratifizierung, Sicherheitsabstände, 2D- vs. 3D-Randkontrolle, R1-Management, nicht-chirurgische Alternativen und strukturierte Nachsorge."
      },
      steps: [
        {
          photoId: "mohs-ear",
          caption: {
            en: "High-risk H-zone tumours (such as auricular, nasal, or periocular BCC) call for 3D microscopically controlled surgery (MKC) to achieve R0 clearance while conserving vital anatomy.",
            tr: "Yüksek riskli H-zonu tümörlerinde (kulak, burun veya periorbital BCC gibi) hayati anatomiyi koruyarak R0 temizliğe ulaşmak için 3D mikroskobik kontrollü cerrahi (MKC) tercih edilir.",
            de: "High-Risk-Tumoren der H-Zone (z. B. Ohr, Nase, Periorbitalregion) erfordern eine 3D-mikroskopisch kontrollierte Chirurgie (MKC), um gewebeschonend eine R0-Resektion zu sichern."
          },
          alt: {
            en: "Post-Mohs surgical defect of the ear showing exposed cartilage contour",
            tr: "Kıkırdak konturunu gösteren kulak Mohs cerrahi defekti",
            de: "Operationsdefekt am Ohr nach mikroskopisch kontrollierter Exzision mit Knorpelkontur"
          },
          citationIds: ["awmf-bcc", "eado-bcc"]
        },
        {
          photoId: "bread-loafing",
          caption: {
            en: "Standard 2D bread-loafing examines representative transverse slices and suits low-risk excisions with full safety margins, whereas 3D MKC evaluates the complete outer margin and base.",
            tr: "Standart 2D bread-loafing temsili enine kesitleri inceler ve tam güvenlik sınırlı düşük riskli eksizyonlar için uygundur; 3D MKC ise tüm dış çevreyi ve tabanı kesintisiz değerlendirir.",
            de: "Die konventionelle 2D-Brotlaibtechnik prüft repräsentative Querschnitte für Low-Risk-Exzisionen mit Sicherheitsabstand, während die 3D-MKC den gesamten Außenrand und die Basis lückenlos beurteilt."
          },
          alt: {
            en: "Gross pathology photograph illustrating bread-loafing cross-sections",
            tr: "Bread-loafing kesitlerini gösteren makroskopik patoloji fotoğrafı",
            de: "Makroskopische Darstellung serieller Querschnitte (Brotlaibtechnik)"
          },
          citationIds: ["awmf-bcc", "pmc-forchhammer-3d"]
        },
        {
          photoId: "marking-melanoma",
          caption: {
            en: "For suspected melanoma, perform a complete ~2 mm diagnostic excision into subcutis first; definitive re-excision margins (5, 10, or 20 mm) are chosen only after Breslow thickness is reported.",
            tr: "Melanom şüphesinde önce subkutise uzanan ~2 mm tanısal tam eksizyon yapın; kesin re-eksizyon sınırları (5, 10 veya 20 mm) yalnızca Breslow kalınlığı raporlandıktan sonra belirlenir.",
            de: "Bei Melanomverdacht zunächst eine komplette diagnostische Exzision mit ~2 mm Abstand bis in die Subkutis durchführen; der definitive Nachresektionsabstand (5, 10 oder 20 mm) richtet sich erst nach der Breslow-Dicke."
          },
          alt: {
            en: "Preoperative surgical marking around a melanoma in situ lesion",
            tr: "Melanoma in situ lezyonu çevresinde preoperatif cerrahi işaretleme",
            de: "Präoperative chirurgische Anzeichnung um ein Melanoma in situ"
          },
          citationIds: ["awmf-melanoma", "eado-melanoma"]
        }
      ],
      tables: [
        {
          title: {
            en: "BCC Risk Stratification (Low-Risk vs. High-Risk Recurrence Features)",
            tr: "BCC Risk Sınıflaması (Düşük ve Yüksek Nüks Riski Özellikleri)",
            de: "BCC-Risikostratifizierung (Low-Risk vs. High-Risk für Rezidive)"
          },
          citationIds: ["awmf-bcc", "eado-bcc"],
          headers: {
            en: ["Criterion", "Low-Risk BCC", "High-Risk BCC"],
            tr: ["Ölçüt", "Düşük Riskli BCC", "Yüksek Riskli BCC"],
            de: ["Kriterium", "Low-Risk-BCC", "High-Risk-BCC"]
          },
          rows: [
            {
              cells: {
                en: [
                  "H-zone (central face, eyelids, eyebrows, nose, lips, chin, mandible, ear/periauricular, temple, genitalia, hands, feet)",
                  "Diameter <6 mm (note: European consensus treats critical central-face/periorificial sites as high-risk regardless of size)",
                  "Diameter >=6 mm, or critical facial/periorificial/auricular subunit involvement"
                ],
                tr: [
                  "H-zonu (orta yüz, göz kapağı, kaş, burun, dudak, çene, mandibula, kulak/periauriküler, şakak, genital, el, ayak)",
                  "Çap <6 mm (not: Avrupa konsensüsü kritik orta yüz ve periorifisyal bölgeleri boyuttan bağımsız yüksek riskli sayar)",
                  "Çap >=6 mm veya kritik yüz/periorifisyal/auriküler alt ünite tutulumu"
                ],
                de: [
                  "H-Zone (zentrales Gesicht, Lider, Brauen, Nase, Lippen, Kinn, Mandibula, Ohr/periaurikulär, Schläfe, Genital, Hände, Füße)",
                  "Durchmesser <6 mm (Hinweis: Der europäische Konsens stuft kritische zentrale Gesichts-/Periorifiziallokalisationen unabhängig von der Größe als High-Risk ein)",
                  "Durchmesser >=6 mm oder kritische faziale/periorifizielle/aurikuläre Lokalisation"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc"]
            },
            {
              cells: {
                en: [
                  "M-zone (cheeks, forehead, scalp, neck, pretibial)",
                  "Diameter <10 mm",
                  "Diameter >=10 mm"
                ],
                tr: [
                  "M-zonu (yanak, alın, saçlı deri, boyun, pretibial)",
                  "Çap <10 mm",
                  "Çap >=10 mm"
                ],
                de: [
                  "M-Zone (Wangen, Stirn, Kapillitium, Hals, prätibial)",
                  "Durchmesser <10 mm",
                  "Durchmesser >=10 mm"
                ]
              },
              citationIds: ["awmf-bcc"]
            },
            {
              cells: {
                en: [
                  "L-zone (trunk and extremities excluding pretibial, hands, feet)",
                  "Diameter <20 mm",
                  "Diameter >=20 mm"
                ],
                tr: [
                  "L-zonu (pretibial, el ve ayak hariç gövde ve ekstremiteler)",
                  "Çap <20 mm",
                  "Çap >=20 mm"
                ],
                de: [
                  "L-Zone (Rumpf und Extremitäten ohne prätibial, Hände, Füße)",
                  "Durchmesser <20 mm",
                  "Durchmesser >=20 mm"
                ]
              },
              citationIds: ["awmf-bcc"]
            },
            {
              cells: {
                en: [
                  "Clinical border & tumour history",
                  "Sharply demarcated, primary tumour",
                  "Poorly defined clinical borders, recurrent tumour, or arising in prior radiotherapy field"
                ],
                tr: [
                  "Klinik sınır ve tümör öyküsü",
                  "Keskin sınırlı, primer tümör",
                  "Belirsiz klinik sınırlar, nüks tümör veya eski radyoterapi alanında gelişim"
                ],
                de: [
                  "Klinische Begrenzung & Tumorstatus",
                  "Scharf begrenzt, Primärtumor",
                  "Unscharf begrenzt, Rezidiv oder Tumor in vorbestrahltem Areal"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc"]
            },
            {
              cells: {
                en: [
                  "Histological subtype",
                  "Nodular or superficial",
                  "Infiltrative, morpheaform/sclerosing, micronodular, or metatypical/basosquamous"
                ],
                tr: [
                  "Histolojik alt tip",
                  "Nodüler veya yüzeyel",
                  "İnfiltratif, morfeiform/sklerozan, mikronodüler veya metatipik/bazoskuamöz"
                ],
                de: [
                  "Histologischer Subtyp",
                  "Nodulär oder superfiziell",
                  "Infiltrativ, sklerodermiform/morpheaform, mikronodulär oder metatypisch/basosquamös"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc"]
            },
            {
              cells: {
                en: [
                  "Deep / neural invasion & patient context",
                  "Confined to dermis/superficial subcutis; no perineural spread",
                  "Perineural invasion or invasion beyond subcutis/cartilage/bone; immunosuppression increases additional primary skin-cancer risk and requires heightened vigilance"
                ],
                tr: [
                  "Derin / nöral invazyon ve hasta bağlamı",
                  "Dermis/yüzeyel subkutisle sınırlı; perinöral yayılım yok",
                  "Perinöral invazyon veya subkutis/kıkırdak/kemik ötesi invazyon; immünsüpresyon yeni primer deri kanseri riskini artırır ve yakın izlem gerektirir"
                ],
                de: [
                  "Tiefe / neurale Invasion & Patientenkontext",
                  "Auf Dermis/oberflächliche Subkutis begrenzt; keine Perineuralscheideninvasion",
                  "Perineurale Invasion oder Ausbreitung über Subkutis/Knorpel/Knochen hinaus; Immunsuppression erhöht das Risiko weiterer Hauttumoren und erfordert engmaschige Wachsamkeit"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc"]
            }
          ]
        },
        {
          title: {
            en: "Guideline Excision Safety Margins & Deep Resection Plane",
            tr: "Kılavuz Eksizyon Güvenlik Sınırları ve Derin Rezeksiyon Planı",
            de: "Leitlinien-Sicherheitsabstände und tiefe Resektionsebene"
          },
          citationIds: ["awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "awmf-melanoma", "eado-melanoma"],
          headers: {
            en: ["Tumour & Risk Group", "Peripheral Clinical Margin", "Deep Plane & Margin Control"],
            tr: ["Tümör ve Risk Grubu", "Periferik Klinik Sınır", "Derin Plan ve Sınır Kontrolü"],
            de: ["Tumor & Risikogruppe", "Peripherer Sicherheitsabstand", "Tiefe Ebene & Randkontrolle"]
          },
          rows: [
            {
              cells: {
                en: [
                  "BCC — low-risk",
                  "3–5 mm (European consensus also cites 3–4 mm)",
                  "Into subcutaneous fat (preserve intact fascia/perichondrium/periosteum); conventional 2D histology acceptable"
                ],
                tr: [
                  "BCC — düşük risk",
                  "3–5 mm (Avrupa konsensüsü 3–4 mm de belirtir)",
                  "Subkutan yağ dokusuna dek (sağlam fasya/perikondriyum/periost korunur); konvansiyonel 2D histoloji uygundur"
                ],
                de: [
                  "BCC — Low-Risk",
                  "3–5 mm (europäischer Konsens nennt auch 3–4 mm)",
                  "Bis in die Subkutis (intakte Faszie/Perichondrium/Periost schonen); konventionelle 2D-Histologie möglich"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc"]
            },
            {
              cells: {
                en: [
                  "BCC — high-risk, recurrent, or critical site",
                  "3D MKC first-line (narrow initial margin, staged to R0); if MKC unavailable, >5 mm (up to 5–15 mm in European consensus)",
                  "Into subcutis down to intact fascia, perichondrium, or periosteum; resect deeper structures only if infiltrated; confirm R0 before flap closure"
                ],
                tr: [
                  "BCC — yüksek risk, nüks veya kritik bölge",
                  "Birinci seçenek 3D MKC (dar ilk sınır, R0 olana dek kademeli); MKC yoksa >5 mm (Avrupa konsensüsünde 5–15 mm)",
                  "Sağlam fasya, perikondriyum veya periosta kadar subkutise; daha derin yapılar yalnızca tutulum varsa alınır; flep öncesi R0 şarttır"
                ],
                de: [
                  "BCC — High-Risk, Rezidiv oder kritische Region",
                  "3D-MKC erste Wahl (gewebeschonend stufenweise bis R0); falls MKC nicht verfügbar >5 mm (europäischer Konsens 5–15 mm)",
                  "Bis auf intakte Faszie, Perichondrium oder Periost; tiefere Resektion nur bei Infiltration; Lappenplastik erst nach R0"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc"]
            },
            {
              cells: {
                en: [
                  "cSCC — low-risk (<=20 mm, <=6 mm thick, G1–G2, no perineural/deep spread)",
                  "5 mm",
                  "Into subcutaneous fat (or down to galea on scalp); complete histologic margin assessment"
                ],
                tr: [
                  "cSCC — düşük risk (<=20 mm, <=6 mm kalınlık, G1–G2, perinöral/derin yayılım yok)",
                  "5 mm",
                  "Subkutan yağ dokusuna dek (saçlı deride galeaya kadar); tam histolojik sınır değerlendirmesi"
                ],
                de: [
                  "cSCC — Low-Risk (<=20 mm, <=6 mm Dicke, G1–G2, keine PNI/tiefe Invasion)",
                  "5 mm",
                  "Bis in die Subkutis (am Kapillitium bis zur Galea); vollständige histologische Randbeurteilung"
                ]
              },
              citationIds: ["awmf-cscc", "eado-cscc"]
            },
            {
              cells: {
                en: [
                  "cSCC — high-risk (>=20 mm, >6 mm or >4 mm desmoplastic, G3–G4, perineural, ear/lip/temple, recurrent, immunosuppressed)",
                  "6–10 mm OR 3D MKC",
                  "Down to fascia, perichondrium, or periosteum as indicated; 3D MKC strongly favoured in head/neck; assess regional lymph nodes"
                ],
                tr: [
                  "cSCC — yüksek risk (>=20 mm, >6 mm veya >4 mm desmoplastik, G3–G4, perinöral, kulak/dudak/şakak, nüks, immünsüpresyon)",
                  "6–10 mm VEYA 3D MKC",
                  "Endikasyona göre fasya, perikondriyum veya periosta dek; baş-boyunda 3D MKC öncelikli; bölgesel lenf nodlarını değerlendirin"
                ],
                de: [
                  "cSCC — High-Risk (>=20 mm, >6 mm oder >4 mm desmoplastisch, G3–G4, PNI, Ohr/Lippe/Schläfe, Rezidiv, Immunsuppression)",
                  "6–10 mm ODER 3D-MKC",
                  "Je nach Befund bis Faszie, Perichondrium oder Periost; im Kopf-Hals-Bereich 3D-MKC bevorzugt; regionäre Lymphknoten beurteilen"
                ]
              },
              citationIds: ["awmf-cscc", "eado-cscc"]
            },
            {
              cells: {
                en: [
                  "Melanoma — diagnostic excision",
                  "~2 mm (complete excisional biopsy)",
                  "Into subcutaneous fat; longitudinal axis on extremities; never superficial shave or curettage"
                ],
                tr: [
                  "Melanom — tanısal eksizyon",
                  "~2 mm (tam eksizyonel biyopsi)",
                  "Subkutan yağ dokusuna dek; ekstremitelerde longitudinal eksende; asla yüzeyel shave veya küretaj yapmayın"
                ],
                de: [
                  "Melanom — diagnostische Exzision",
                  "~2 mm (komplette Exzisionsbiopsie)",
                  "Bis in die Subkutis; an Extremitäten längs zur Achse; niemals oberflächlicher Shave oder Kürettage"
                ]
              },
              citationIds: ["awmf-melanoma", "eado-melanoma"]
            },
            {
              cells: {
                en: [
                  "Melanoma — definitive re-excision by Breslow thickness",
                  "In situ: 5 mm; Breslow <=2.0 mm: 10 mm (1 cm); Breslow >2.0 mm: 20 mm (2 cm)",
                  "Down to muscle fascia (routine resection of uninvolved fascia is not required); coordinate sentinel node biopsy if indicated"
                ],
                tr: [
                  "Melanom — Breslow kalınlığına göre kesin re-eksizyon",
                  "İn situ: 5 mm; Breslow <=2,0 mm: 10 mm (1 cm); Breslow >2,0 mm: 20 mm (2 cm)",
                  "Kas fasyasına kadar (tutulumsuz fasyanın rutin rezeksiyonu gerekmez); endikasyon varsa sentinel lenf nodu biyopsisiyle eş zamanlı planlayın"
                ],
                de: [
                  "Melanom — definitive Nachresektion nach Breslow-Dicke",
                  "In situ: 5 mm; Breslow <=2,0 mm: 10 mm (1 cm); Breslow >2,0 mm: 20 mm (2 cm)",
                  "Bis auf die Muskelfaszie (routinemäßige Mitnahme einer intakten Faszie nicht erforderlich); bei Indikation mit Sentinel-Biopsie koordinieren"
                ]
              },
              citationIds: ["awmf-melanoma", "eado-melanoma"]
            }
          ]
        },
        {
          title: {
            en: "Margin Control: Standard 2D Bread-Loafing vs. 3D Microscopically Controlled Surgery (MKC)",
            tr: "Sınır Kontrolü: Standart 2D Bread-Loafing ve 3D Mikroskobik Kontrollü Cerrahi (MKC)",
            de: "Schnittrandkontrolle: Konventionelle 2D-Brotlaibtechnik vs. 3D-MKC"
          },
          citationIds: ["awmf-bcc", "eado-bcc", "awmf-cscc", "pmc-forchhammer-3d"],
          headers: {
            en: ["Method", "How Margins Are Sectioned", "Best Clinical Use & Key Caveat"],
            tr: ["Yöntem", "Sınırların Kesitlenme Biçimi", "En Uygun Kullanım ve Temel Uyarı"],
            de: ["Verfahren", "Art der Aufarbeitung", "Beste Indikation & wichtiger Hinweis"]
          },
          rows: [
            {
              cells: {
                en: [
                  "Standard 2D bread-loafing",
                  "Serial vertical cross-sections across the ellipse; samples representative slices rather than the entire perimeter",
                  "Appropriate for low-risk BCC/cSCC excised with full safety margins and primary melanoma staging; can miss narrow subclinical extensions"
                ],
                tr: [
                  "Standart 2D bread-loafing",
                  "Elips boyunca seri dikey kesitler alınır; tüm dış çevre yerine temsili dilimler incelenir",
                  "Tam güvenlik sınırı alınmış düşük riskli BCC/cSCC ve primer melanom evrelemesi için uygundur; ince subklinik uzantıları atlayabilir"
                ],
                de: [
                  "Konventionelle 2D-Brotlaibtechnik",
                  "Serielle vertikale Querschnitte; prüft repräsentative Stichproben statt des gesamten Außenrands",
                  "Geeignet für Low-Risk-BCC/-cSCC mit ausreichendem Sicherheitsabstand und primäres Melanomstaging; schmale Ausläufer können übersehen werden"
                ]
              },
              citationIds: ["awmf-bcc", "pmc-forchhammer-3d"]
            },
            {
              cells: {
                en: [
                  "3D paraffin MKC (Tübingen torte / Muffin / Munich method)",
                  "Complete circumferential lateral strip plus separate base (Tübingen torte / Muffin) or serial horizontal sections from base upward (Munich) in paraffin",
                  "Standard German 3D MKC for high-risk/recurrent BCC, high-risk cSCC, and facial lentigo maligna; high cellular detail with delayed closure after R0 confirmation"
                ],
                tr: [
                  "3D parafin MKC (Tübingen torte / Muffin / Münih yöntemi)",
                  "Parafin blokta kesintisiz çepeçevre lateral şerit + ayrı taban kesiti (Tübingen torte / Muffin) veya tabandan yukarı seri yatay kesitler (Münih)",
                  "Yüksek riskli/nüks BCC, yüksek riskli cSCC ve yüz lentigo malignasında standart 3D MKC; yüksek hücresel netlik sağlar, kapatma R0 doğrulaması sonrasına bırakılır"
                ],
                de: [
                  "3D-Paraffin-MKC (Tübinger Torte / Muffin / Münchner Methode)",
                  "Lückenloser Außenrandstreifen plus getrennte Basis (Tübinger Torte / Muffin) oder serielle Horizontalschnitte von der Basis aufwärts (Münchner Methode) im Paraffin",
                  "Standard der deutschen 3D-MKC bei High-Risk-/Rezidiv-BCC, High-Risk-cSCC und fazialer Lentigo maligna; optimale Zytologie, Defektverschluss nach R0-Bestätigung"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc", "pmc-forchhammer-3d"]
            },
            {
              cells: {
                en: [
                  "Mohs micrographic surgery (frozen 3D MKC)",
                  "Bevelled excision flattened into a single horizontal frozen plane so peripheral and deep margins are viewed together",
                  "Same-day staged clearance and reconstruction for high-risk/H-zone BCC and cSCC; requires dedicated Mohs cryostat workflow and training"
                ],
                tr: [
                  "Mohs mikrografik cerrahisi (donmuş kesit 3D MKC)",
                  "Eğik kenarlı eksizyon tek bir yatay donmuş kesit düzlemine yassılaştırılarak yan ve derin sınırlar birlikte incelenir",
                  "Yüksek riskli/H-zonu BCC ve cSCC'de aynı gün kademeli temizlik ve onarım sağlar; özel kriyostat altyapısı ve Mohs eğitimi gerektirir"
                ],
                de: [
                  "Mohs-mikrographische Chirurgie (Gefrierschnitt-3D-MKC)",
                  "Schräg exzidiertes Präparat wird plan in eine horizontale Gefrierschnittebene eingebettet, um Rand und Basis gemeinsam zu prüfen",
                  "Eintägige stufenweise R0-Resektion und Rekonstruktion bei High-Risk-/H-Zonen-BCC und -cSCC; erfordert Kryostat-Workflow und Mohs-Expertise"
                ]
              },
              citationIds: ["awmf-bcc", "eado-bcc", "awmf-cscc"]
            }
          ]
        },
        {
          title: {
            en: "Structured Post-Surgical Follow-Up Intervals by Risk Group",
            tr: "Risk Grubuna Göre Yapılandırılmış Ameliyat Sonrası İzlem Aralıkları",
            de: "Strukturierte Nachsorgeintervalle nach Risikogruppe"
          },
          citationIds: ["awmf-bcc", "awmf-cscc", "awmf-melanoma"],
          headers: {
            en: ["Risk Group (after R0)", "Clinical Skin Exam Interval", "Additional Surveillance / Notes"],
            tr: ["Risk Grubu (R0 sonrası)", "Klinik Deri Muayene Aralığı", "Ek İzlem / Notlar"],
            de: ["Risikogruppe (nach R0)", "Klinisches Untersuchungsintervall", "Zusatzdiagnostik / Hinweise"]
          },
          rows: [
            {
              cells: {
                en: [
                  "BCC — isolated, low recurrence risk",
                  "Once at 6 months, then every 12 months",
                  "Counselling on UV protection and self-examination; no routine imaging"
                ],
                tr: [
                  "BCC — tekil, düşük nüks riskli",
                  "6. ayda bir kez, ardından 12 ayda bir",
                  "UV korunması ve kendi kendine muayene eğitimi; rutin görüntüleme yok"
                ],
                de: [
                  "BCC — isoliert, geringes Rezidivrisiko",
                  "Einmalig nach 6 Monaten, danach alle 12 Monate",
                  "Aufklärung zu UV-Schutz und Selbstuntersuchung; keine Routinebildgebung"
                ]
              },
              citationIds: ["awmf-bcc"]
            },
            {
              cells: {
                en: [
                  "BCC — high recurrence risk, multiple, locally advanced, or syndromic",
                  "Every 3 months until >2 years free of new BCC or recurrence, then every 12 months",
                  "Do not space out to annual while new lesions or recurrences continue; closer intervals individually if needed"
                ],
                tr: [
                  "BCC — yüksek nüks riskli, çoklu, lokal ileri veya sendromik",
                  "Yeni BCC veya nüks olmadan >2 yıl geçene dek 3 ayda bir, ardından 12 ayda bir",
                  "Yeni lezyon veya nüks sürdükçe yıllık izleme geçmeyin; gerekirse bireysel olarak daha sık izleyin"
                ],
                de: [
                  "BCC — hohes Rezidivrisiko, multiple, lokal fortgeschritten oder syndromal",
                  "Alle 3 Monate bis >2 Jahre ohne neues BCC/Rezidiv, danach alle 12 Monate",
                  "Bei fortlaufend neuen Tumoren nicht auf jährliche Kontrolle strecken; bei Bedarf individuell enger"
                ]
              },
              citationIds: ["awmf-bcc"]
            },
            {
              cells: {
                en: [
                  "cSCC — low-risk (<=6 mm, or <=4 mm with desmoplasia, G1–G2)",
                  "Years 1–2: every 6 months; Years 3–5: every 12 months",
                  "Lymph-node ultrasound only if palpation is unclear; routine cross-sectional imaging not scheduled"
                ],
                tr: [
                  "cSCC — düşük risk (<=6 mm veya desmoplazide <=4 mm, G1–G2)",
                  "1–2. yıl: 6 ayda bir; 3–5. yıl: 12 ayda bir",
                  "Lenf nodu ultrasonu yalnızca palpasyon şüpheliyse; rutin kesitsel görüntüleme yok"
                ],
                de: [
                  "cSCC — Low-Risk (<=6 mm bzw. <=4 mm bei Desmoplasie, G1–G2)",
                  "Jahr 1–2: alle 6 Monate; Jahr 3–5: alle 12 Monate",
                  "Lymphknotensonografie nur bei unklarem Tastbefund; keine routinemäßige Schnittbildgebung"
                ]
              },
              citationIds: ["awmf-cscc"]
            },
            {
              cells: {
                en: [
                  "cSCC — high-risk (>6 mm, >4 mm desmoplastic, G3–G4, perineural, immunosuppressed)",
                  "Years 1–2: every 3 months; Years 3–5: every 6 months (3–6 m if immunosuppressed); Years 6–10: every 12 months (3–6 m if immunosuppressed)",
                  "Risk-adapted regional lymph-node ultrasound (1–4x/yr in years 1–2; 0–2x/yr in years 3–5); consider cross-sectional imaging in perineural invasion"
                ],
                tr: [
                  "cSCC — yüksek risk (>6 mm, >4 mm desmoplastik, G3–G4, perinöral, immünsüprese)",
                  "1–2. yıl: 3 ayda bir; 3–5. yıl: 6 ayda bir (immünsüpresede 3–6 ay); 6–10. yıl: 12 ayda bir (immünsüpresede 3–6 ay)",
                  "Riske uyarlı bölgesel lenf nodu ultrasonu (1–2. yılda yılda 1–4 kez; 3–5. yılda 0–2 kez); perinöral invazyonda kesitsel görüntüleme düşünülebilir"
                ],
                de: [
                  "cSCC — High-Risk (>6 mm, >4 mm desmoplastisch, G3–G4, PNI, Immunsuppression)",
                  "Jahr 1–2: alle 3 Monate; Jahr 3–5: alle 6 Monate (bei Immunsuppression 3–6 Mon.); Jahr 6–10: alle 12 Monate (bei Immunsuppression 3–6 Mon.)",
                  "Risikoadaptierte Lymphknotensonografie (Jahr 1–2: 1–4x/Jahr; Jahr 3–5: 0–2x/Jahr); Schnittbildgebung bei Perineuralscheideninvasion erwägen"
                ]
              },
              citationIds: ["awmf-cscc"]
            },
            {
              cells: {
                en: [
                  "Melanoma — Stage 0 & invasive Stages IA–IV (R0)",
                  "In situ: at least annual clinical exam. Stage IA: q6m (yr 1–3), q12m (yr 4–10). IB–IIB: q3m (yr 1–3), q6m (yr 4–5), q6–12m (yr 6–10). IIC–IV R0: q3m (yr 1–5), q6m (yr 6–10)",
                  "10-year structured follow-up for invasive melanoma plus lifelong self-exam; lymph-node ultrasound, S100B, and imaging follow stage-specific protocol"
                ],
                tr: [
                  "Melanom — Evre 0 ve invaziv Evre IA–IV (R0)",
                  "İn situ: en az yılda bir klinik muayene. Evre IA: 6 ayda bir (1–3. yıl), yılda bir (4–10. yıl). IB–IIB: 3 ayda bir (1–3. yıl), 6 ayda bir (4–5. yıl), 6–12 ayda bir (6–10. yıl). IIC–IV R0: 3 ayda bir (1–5. yıl), 6 ayda bir (6–10. yıl)",
                  "İnvaziv melanomda 10 yıllık yapılandırılmış izlem ve ömür boyu kendi kendine muayene; lenf nodu ultrasonu, S100B ve görüntüleme evreye özgü protokole göre"
                ],
                de: [
                  "Melanom — Stadium 0 & invasive Stadien IA–IV (R0)",
                  "In situ: mind. jährlich klinisch. Stadium IA: alle 6 Mon. (Jahr 1–3), alle 12 Mon. (Jahr 4–10). IB–IIB: alle 3 Mon. (Jahr 1–3), alle 6 Mon. (Jahr 4–5), alle 6–12 Mon. (Jahr 6–10). IIC–IV R0: alle 3 Mon. (Jahr 1–5), alle 6 Mon. (Jahr 6–10)",
                  "10-jährige strukturierte Nachsorge beim invasiven Melanom plus lebenslange Selbstuntersuchung; Sonografie, S100B und Bildgebung stadienabhängig"
                ]
              },
              citationIds: ["awmf-melanoma", "eado-melanoma"]
            }
          ]
        }
      ],
      cards: [
        {
          title: {
            en: "Positive / Incomplete Margin (R1) Management",
            tr: "Pozitif / Eksik Cerrahi Sınır (R1) Yönetimi",
            de: "Vorgehen bei positivem / inkomplettem Schnittrand (R1)"
          },
          body: {
            en: "Histologically incomplete (R1) BCC or cSCC should generally be re-excised until R0 — strongly preferring 3D MKC for high-risk subtypes, deep R1, critical facial sites, or recurrent disease. For selected frail or low-risk superficial/nodular BCC patients who decline re-excision, radiotherapy, topical/PDT (superficial low-risk only), or close surveillance may be discussed individually, noting they are not equivalent to R0 resection. Inoperable, locally advanced, or R1/R2 cSCC/BCC unsuitable for re-excision belongs in an interdisciplinary tumour board (radiotherapy, hedgehog pathway inhibitors such as vismodegib/sonidegib, or anti-PD-1 immunotherapy such as cemiplimab per authorised indication).",
            tr: "Histolojik olarak eksik çıkarılmış (R1) BCC veya cSCC genel olarak R0 sağlanana dek yeniden eksize edilmelidir; yüksek riskli alt tipler, derin R1, kritik yüz yerleşimi veya nüks tümörlerde 3D MKC güçlü biçimde tercih edilir. Re-eksizyonu reddeden veya uygun olmayan seçilmiş düşük riskli BCC hastalarında radyoterapi, topikal/PDT (yalnızca yüzeyel düşük risk) ya da yakın izlem bireysel olarak tartışılabilir; ancak bunların R0 rezeksiyona eşdeğer olmadığı belirtilmelidir. Re-eksizyona uygun olmayan, inoperabl veya lokal ileri R1/R2 BCC/cSCC olguları multidisipliner tümör kurulunda değerlendirilmelidir (radyoterapi, onaylı endikasyonuna göre vismodegib/sonidegib gibi Hedgehog yolağı inhibitörleri veya cemiplimab gibi anti-PD-1 immünoterapi).",
            de: "Histologisch inkomplett resezierte (R1) BCC oder cSCC sollten grundsätzlich bis zur R0-Situation nachreseziert werden — bei High-Risk-Subtypen, tiefer R1-Situation, kritischer Lokalisation oder Rezidiv bevorzugt mittels 3D-MKC. Bei ausgewählten Low-Risk-BCC-Patienten, die eine Nachresektion ablehnen oder dafür ungeeignet sind, können Radiotherapie, topische/PDT-Verfahren (nur superfizielles Low-Risk-BCC) oder engmaschige Kontrolle individuell abgewogen werden, sind der R0-Resektion jedoch nicht gleichwertig. Inoperable, lokal fortgeschrittene oder nicht R0-resektable R1/R2-Tumoren gehören ins interdisziplinäre Tumorboard (Radiotherapie, zugelassene Hedgehog-Inhibitoren wie Vismodegib/Sonidegib oder Anti-PD-1-Immuntherapie wie Cemiplimab)."
          },
          citationIds: ["awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc"]
        },
        {
          title: {
            en: "Non-Surgical Topical Options for Low-Risk Superficial BCC (INN Only)",
            tr: "Düşük Riskli Yüzeyel BCC İçin Cerrahi Dışı Topikal Seçenekler (Yalnızca Etken Madde)",
            de: "Nicht-chirurgische topische Optionen bei Low-Risk-superfiziellem BCC (nur Wirkstoffe)"
          },
          body: {
            en: "Reserved for histologically confirmed low-risk superficial BCC when surgery is contraindicated or unsuitable: imiquimod 5% cream (applied 5 nights/week for 6 weeks with ~8 hours on-skin time, response evaluated ~12 weeks post-treatment; not evaluated within 1 cm of eyelids, nose, lips, or hairline) and 5-fluorouracil 5% cream (applied twice daily until ulceration, typically 3–6+ weeks per product labelling; contraindicated in pregnancy/lactation and with brivudine/sorivudine; counsel on subclinical persistence beneath healed skin and ensure clinical follow-up).",
            tr: "Cerrahi kontrendike veya uygun olmadığında histolojik olarak doğrulanmış düşük riskli yüzeyel BCC'ye saklanır: imiquimod %5 krem (6 hafta boyunca haftada 5 gece, ~8 saat ciltte kalacak şekilde; yanıt tedavi bitiminden ~12 hafta sonra değerlendirilir; göz kapağı, burun, dudak veya saç çizgisine 1 cm mesafede değerlendirilmemiştir) ve 5-fluorourasil %5 krem (ürün bilgisine göre ülserasyon gelişene dek günde iki kez, tipik olarak 3–6+ hafta; gebelik/laktasyonda ve brivudin/sorivudin ile kontrendikedir; iyileşen deri altında kalıntı riski nedeniyle klinik izlem şarttır).",
            de: "Nur bei histologisch gesichertem Low-Risk-superfiziellem BCC, wenn eine Operation kontraindiziert oder ungeeignet ist: Imiquimod 5 % Creme (5 Nächte/Woche über 6 Wochen, ~8 Stunden Einwirkzeit, Erfolgskontrolle ~12 Wochen nach Therapieende; innerhalb von 1 cm zu Lid, Nase, Lippe oder Haaransatz nicht untersucht) und 5-Fluorouracil 5 % Creme (2× täglich bis zur Ulzeration gemäß Fachinformation, typisch 3–6+ Wochen; kontraindiziert in Schwangerschaft/Stillzeit sowie mit Brivudin/Sorivudin; engmaschige Kontrolle wegen möglicher subklinischer Persistenz)."
          },
          citationIds: ["awmf-bcc", "eado-bcc"]
        },
        {
          title: {
            en: "PDT, Cryosurgery & Curettage/Electrodesiccation — Narrow Role & Hard Contraindications",
            tr: "PDT, Kriyocerrahi ve Küretaj/Elektrodesikasyon — Dar Rol ve Kesin Kontrendikasyonlar",
            de: "PDT, Kryochirurgie & Kürettage/Elektrodesikkation — enger Einsatzbereich & Kontraindikationen"
          },
          body: {
            en: "Red-light photodynamic therapy (PDT) with 5-aminolevulinic acid or methyl aminolevulinate (two red-light sessions ~1 week apart, assessed at ~3 months; never substitute daylight PDT, which is for actinic keratosis only) is an option for superficial and selected thin low-risk nodular BCC when surgery is unsuitable. Cryosurgery (liquid nitrogen) and curettage with electrodesiccation lack histologic margin control and are restricted to small, well-defined, low-risk trunk/extremity BCC when surgery and topical/PDT options are unsuitable. NEVER use any non-surgical or destructive modality for high-risk, infiltrative, morpheaform/sclerosing, micronodular, basosquamous, or recurrent BCC, deep facial H-zone tumours, or any pigmented/melanocytic lesion.",
            tr: "5-aminolevülinik asit veya metil aminolevülinat ile kırmızı ışık fotodinamik terapi (PDT; ~1 hafta arayla iki kırmızı ışık seansı, ~3. ayda değerlendirme; yalnızca aktinik keratoz için olan gün ışığı PDT'si BCC'de kullanılmaz) cerrahiye uygun olmayan yüzeyel ve seçilmiş ince düşük riskli nodüler BCC'de bir seçenektir. Kriyocerrahi (sıvı azot) ve küretaj + elektrodesikasyon histolojik sınır kontrolü sağlamaz; yalnızca cerrahi ve topikal/PDT'nin uygun olmadığı küçük, keskin sınırlı düşük riskli gövde/ekstremite BCC'leri ile sınırlıdır. Yüksek riskli, infiltratif, morfeiform/sklerozan, mikronodüler, bazoskuamöz veya nüks BCC'de, derin yüz H-zonu tümörlerinde ve hiçbir pigmente/melanositik lezyonda cerrahi dışı veya destrüktif yöntem ASLA kullanılmaz.",
            de: "Rotlicht-photodynamische Therapie (PDT) mit 5-Aminolävulinsäure oder Methylaminolävulinat (zwei Rotlichtsitzungen im Abstand von ~1 Woche, Kontrolle nach ~3 Monaten; Tageslicht-PDT ist nur für aktinische Keratosen zugelassen, nicht für BCC) ist eine Option für superfizielle und ausgewählte dünne Low-Risk-noduläre BCC bei Operationsungeeignetheit. Kryochirurgie (flüssiger Stickstoff) und Kürettage/Elektrodesikkation bieten keine histologische Randkontrolle und bleiben kleinen, scharf begrenzten Low-Risk-BCC an Rumpf/Extremitäten vorbehalten. NIEMALS nicht-chirurgische oder destruktive Verfahren bei High-Risk-, infiltrativen, sklerodermiformen, mikronodulären, basosquamösen oder rezidivierenden BCC, tiefen H-Zonen-Tumoren oder pigmentierten/melanozytären Läsionen einsetzen."
          },
          citationIds: ["awmf-bcc", "eado-bcc"]
        },
        {
          title: {
            en: "Deep Resection Plane & Cartilage/Periosteum Awareness",
            tr: "Derin Rezeksiyon Planı ve Kıkırdak/Periost Farkındalığı",
            de: "Tiefe Resektionsebene & Umgang mit Knorpel/Periost"
          },
          body: {
            en: "Standard skin-cancer excisions remove the tumour vertically down into subcutaneous fat without inward bevelling. On the scalp, forehead, nose, and ear, stop immediately superficial to uninvolved galea, periosteum, or perichondrium unless deep invasion is suspected — preserving intact perichondrium and periosteum protects both structural support and future skin-graft vascularity. In invasive melanoma re-excision, excise down to the muscular fascia without routinely removing an uninvolved fascial sheet.",
            tr: "Standart deri kanseri eksizyonları tümörü içe doğru eğim vermeden dikey olarak subkutan yağ dokusuna dek çıkarır. Saçlı deri, alın, burun ve kulakta derin invazyon şüphesi yoksa sağlam galea, periost veya perikondriyumun hemen yüzeyinde durun; perikondriyum ve periostun korunması hem yapısal desteği hem de olası deri greftinin damarlanmasını korur. İnvaziv melanom re-eksizyonunda kas fasyasına dek inilir, tutulumsuz fasyanın rutin alınması gerekmez.",
            de: "Standardexzisionen von Hauttumoren erfolgen senkrecht ohne nach innen abzuschrägen bis in die Subkutis. An Kapillitium, Stirn, Nase und Ohr bei fehlendem Tiefenverdacht unmittelbar oberhalb intakter Galea, Periost oder Perichondrium bleiben — deren Erhalt sichert Struktur und späteres Transplantatbett. Bei der Melanom-Nachresektion bis auf die Muskelfaszie exzidieren, ohne eine unbefallene Faszie routinemäßig zu entfernen."
          },
          citationIds: ["awmf-bcc", "awmf-cscc", "awmf-melanoma", "pmc-shimizu-graft"]
        }
      ],
      pitfalls: {
        title: {
          en: "Common Dermato-Oncologic Pitfalls",
          tr: "Sık Yapılan Dermato-Onkolojik Hatalar",
          de: "Häufige dermato-onkologische Fehler"
        },
        items: [
          {
            en: "Using topical imiquimod, 5-fluorouracil, PDT, cryosurgery, or curettage on infiltrative, morpheaform, recurrent, or facial H-zone BCC — or on any pigmented lesion without excluding melanoma.",
            tr: "İnfiltratif, morfeiform, nüks veya yüz H-zonu BCC'de ya da melanom dışlanmamış herhangi bir pigmente lezyonda topikal imiquimod, 5-fluorourasil, PDT, kriyocerrahi veya küretaj uygulamak.",
            de: "Einsatz von Imiquimod, 5-Fluorouracil, PDT, Kryochirurgie oder Kürettage bei infiltrativem, sklerodermiformem, rezidivierendem oder H-Zonen-BCC sowie bei pigmentierten Läsionen ohne Melanomausschluss."
          },
          {
            en: "Closing an unverified high-risk facial BCC or cSCC immediately with a local flap, burying residual tumour beneath shifted tissue planes.",
            tr: "Sınırları doğrulanmamış yüksek riskli bir yüz BCC veya cSCC'sini hemen lokal fleple kapatarak kalıntı tümörü kaydırılmış doku planlarının altına gömmek.",
            de: "Sofortige Lappenplastik bei ungesichertem High-Risk-Gesichts-BCC oder -cSCC mit Verlagerung und Verschleierung von Resttumor."
          },
          {
            en: "Taking an empiric 1–2 cm margin on a clinically suspected melanoma before histopathologic confirmation and Breslow staging, disrupting lymphatic mapping for sentinel node biopsy.",
            tr: "Histopatolojik doğrulama ve Breslow evrelemesi yapılmadan melanom şüphesinde doğrudan 1–2 cm geniş sınır almak; sentinel lenf nodu biyopsisi için lenfatik haritalamayı bozar.",
            de: "Empirische 1–2-cm-Exzision bei Melanomverdacht vor histologischer Sicherung und Breslow-Bestimmung, was die Sentinel-Lymphknotendiagnostik stört."
          }
        ]
      },
      refer: {
        title: {
          en: "When to Refer to Specialist Dermatosurgery / MKC / Tumour Board",
          tr: "Uzman Dermatoşirürji / MKC / Tümör Kuruluna Ne Zaman Sevk Edilmeli",
          de: "Wann an Dermatochirurgie / MKC / Tumorboard überweisen"
        },
        items: [
          {
            en: "All high-risk or recurrent BCC/cSCC requiring 3D MKC (Tübingen torte, Munich method, or Mohs), R1/R2 deep or H-zone residuals, perineural or cartilage/bone invasion, and any invasive melanoma requiring wide re-excision or sentinel lymph-node staging.",
            tr: "3D MKC (Tübingen torte, Münih yöntemi veya Mohs) gerektiren tüm yüksek riskli veya nüks BCC/cSCC olguları, derin veya H-zonu R1/R2 kalıntıları, perinöral ya da kıkırdak/kemik invazyonu ve geniş re-eksizyon/sentinel lenf nodu evrelemesi gerektiren tüm invaziv melanomlar.",
            de: "Alle High-Risk- oder Rezidiv-BCC/-cSCC mit Indikation zur 3D-MKC (Tübinger Torte, Münchner Methode oder Mohs), tiefe oder H-Zonen-R1/R2-Befunde, Perineural- oder Knorpel-/Knocheninvasion sowie jedes invasive Melanom mit Bedarf an Nachresektion oder Sentinel-Staging."
          }
        ]
      },
      sourceIds: ["awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "awmf-melanoma", "eado-melanoma", "pmc-forchhammer-3d", "pmc-shimizu-graft"]
    },
    {
      id: "reconstruction-cases",
      number: 9,
      title: {
        en: "Reconstruction & Surgical Cases",
        tr: "Rekonstrüksiyon ve Cerrahi Vakalar",
        de: "Rekonstruktion & Chirurgische Fälle"
      },
      summary: {
        en: "Resident-ready reconstructive principles: nerve danger zones, free-margin traps, regional undermining planes, dog-ear correction, the closure ladder from secondary intention to flaps and grafts, plus four clinical surgical self-check cases.",
        tr: "Asistanlar için pratik rekonstrüktif ilkeler: sinir tehlike bölgeleri, serbest kenar tuzakları, bölgesel undermining planları, köpek kulağı düzeltmesi, sekonder iyileşmeden flep ve greftlere kapatma basamakları ve dört klinik cerrahi öz-değerlendirme vakası.",
        de: "Praxisnahe Rekonstruktionsprinzipien für Assistenzärzte: Nerven-Gefahrenzonen, Risiken an freien Rändern, regionale Unterminierungsebenen, Dog-Ear-Korrektur, Rekonstruktionsleiter von Sekundärheilung bis Lappen und Transplantat sowie vier chirurgische Fallübungen."
      },
      steps: [
        {
          photoId: "marking-defect",
          caption: {
            en: "Respect free margins (eyelid, nasal ala, lip, helical rim): orient tension vectors parallel to the lower lid margin so closure never pulls downward into ectropion.",
            tr: "Serbest kenarlara (göz kapağı, burun kanadı, dudak, heliks kenarı) saygı gösterin: gerilim vektörünü alt göz kapağı kenarına paralel yönlendirin ki kapatma aşağı çekip ektropiyon yapmasın.",
            de: "Freie Ränder (Lid, Nasenflügel, Lippe, Helix) respektieren: Spannungsvektoren parallel zur Lidkante ausrichten, um ein Ektropium zu vermeiden."
          },
          alt: {
            en: "Purple surgical skin markings around a fusiform excision defect below the right eye",
            tr: "Sağ göz altında fuziform eksizyon defekti çevresinde mor cerrahi işaretleme çizgileri",
            de: "Präoperative Anzeichnung einer spindelförmigen Exzision unterhalb des rechten Auges"
          },
          citationIds: ["pmc-meaike-recon"]
        },
        {
          photoId: "scalp-defect",
          caption: {
            en: "On the inelastic scalp, elevate flaps strictly in the avascular subgaleal plane so hair follicles and superficial neurovascular bundles above the galea remain intact.",
            tr: "Esnekliği az olan saçlı deride flepleri yalnızca avasküler subgaleal planda kaldırın; böylece galea üzerindeki kıl folikülleri ve yüzeyel damar-sinir paketleri korunur.",
            de: "Am unelastischen Kapillitium Lappen streng in der avaskulären subgalealen Schicht heben, damit Haarfollikel und oberflächliche Gefäß-Nerven-Bündel über der Galea intakt bleiben."
          },
          alt: {
            en: "Large forehead and scalp surgical defect with flap markings",
            tr: "Flep işaretlemeleriyle geniş alın ve saçlı deri cerrahi defekti",
            de: "Großer Stirn-Kapillitium-Defekt mit eingezeichneter Lappenplastik"
          },
          citationIds: ["pmc-meaike-recon"]
        },
        {
          photoId: "scalp-healed",
          caption: {
            en: "Confirm R0 margins before executing complex facial or scalp local flaps, and align incisions along aesthetic subunit borders to preserve brow and hairline symmetry.",
            tr: "Karmaşık yüz veya saçlı deri lokal fleplerinden önce R0 sınırlarını doğrulayın; kaş ve saç çizgisi simetrisini korumak için kesileri estetik alt ünite sınırlarına yerleştirin.",
            de: "Vor komplexen Gesichts- oder Kopfhautlappen stets R0-Ränder sichern und Narben entlang ästhetischer Untereinheiten platzieren, um Brauen- und Haaransatzsymmetrie zu wahren."
          },
          alt: {
            en: "Healed postoperative outcome following forehead and scalp reconstruction",
            tr: "Alın ve saçlı deri rekonstrüksiyonu sonrası iyileşmiş sonuç",
            de: "Abgeheiltes Ergebnis nach Stirn- und Kopfhautrekonstruktion"
          },
          citationIds: ["awmf-bcc", "pmc-meaike-recon"]
        }
      ],
      tables: [
        {
          title: {
            en: "Anatomical Nerve Danger Zones in Cutaneous Surgery",
            tr: "Deri Cerrahisinde Anatomik Sinir Tehlike Bölgeleri",
            de: "Anatomische Nerven-Gefahrenzonen in der Dermatochirurgie"
          },
          citationIds: ["pmc-myckatyn-nerve", "pmc-nanayakkara-foramina", "pmc-meaike-recon"],
          headers: {
            en: ["Nerve (Type)", "Anatomical Danger Zone", "Clinical Deficit & Protection Rule"],
            tr: ["Sinir (Tip)", "Anatomik Tehlike Bölgesi", "Klinik Kayıp ve Korunma Kuralı"],
            de: ["Nerv (Typ)", "Anatomische Gefahrenzone", "Ausfall & Schutzregel"]
          },
          rows: [
            {
              cells: {
                en: [
                  "Temporal (frontal) branch of CN VII (motor)",
                  "Superficial over zygomatic arch inside triangle from 0.5 cm below tragus to 1.5–2.0 cm above lateral brow / outer canthus",
                  "Frontalis palsy and unilateral brow ptosis; stay strictly dermal/superficial-subdermal and avoid deep blind cautery"
                ],
                tr: [
                  "CN VII temporal (frontal) dalı (motor)",
                  "Zigomatik ark üzerinde yüzeyel (tragusun 0,5 cm altından lateral kaşın ve dış kantusun 1,5–2,0 cm üstüne/dışına uzanan üçgen)",
                  "Frontalis felci ve tek taraflı kaş düşüklüğü; kesinlikle dermis/yüzeyel subdermal planda kalın ve derin kör koterden kaçının"
                ],
                de: [
                  "R. temporalis (frontalis) des N. VII (motorisch)",
                  "Oberflächlich über dem Jochbogen (Dreieck 0,5 cm unter Tragus bis 1,5–2,0 cm über lateraler Braue / lateralem Kanthus)",
                  "Frontalisparese mit Brauenptose; streng dermal/oberflächlich subdermal bleiben, keine blinde tiefe Koagulation"
                ]
              },
              citationIds: ["pmc-myckatyn-nerve"]
            },
            {
              cells: {
                en: [
                  "Marginal mandibular branch of CN VII (motor)",
                  "Courses up to 1–2 cm below the inferior mandibular border posterior to the facial vessels, then crosses superficial to them",
                  "Lower lip depressor palsy and asymmetric smile; stay superficial to platysma/SMAS along the jawline"
                ],
                tr: [
                  "CN VII marjinal mandibular dalı (motor)",
                  "Fasiyal damarların posteriorunda mandibula alt kenarının 1–2 cm altına kadar inip ardından damarların yüzeyinden geçer",
                  "Alt dudak depresör felci ve asimetrik gülümseme; çene hattında platisma/SMAS yüzeyinde kalın"
                ],
                de: [
                  "R. marginalis mandibulae des N. VII (motorisch)",
                  "Verläuft dorsal der Fazialisgefäße bis 1–2 cm unterhalb des Unterkieferrands und kreuzt dann oberflächlich",
                  "Unterlippen-Depressorparese (asymmetrisches Lächeln); entlang der Kieferkante oberflächlich von Platysma/SMAS bleiben"
                ]
              },
              citationIds: ["pmc-myckatyn-nerve", "pmc-meaike-recon"]
            },
            {
              cells: {
                en: [
                  "Spinal accessory nerve CN XI (motor)",
                  "Superficial beneath skin/subcutis in the posterior cervical triangle along the posterior border of the sternocleidomastoid (Erb's point region)",
                  "Trapezius palsy, shoulder drop, and scapular winging; keep neck biopsies superficial or refer deep posterior-triangle tumours"
                ],
                tr: [
                  "Spinal aksesuar sinir CN XI (motor)",
                  "Arka servikal üçgende sternokleidomastoid kasın arka kenarı boyunca (Erb noktası bölgesi) deri/subkutisin hemen altında yüzeyel",
                  "Trapezius felci, omuz düşüklüğü ve kanat skapula; boyun biyopsilerini yüzeyel tutun veya derin arka üçgen tümörlerini sevk edin"
                ],
                de: [
                  "N. accessorius N. XI (motorisch)",
                  "Oberflächlich direkt unter Haut/Subkutis im hinteren Halsdreieck am Hinterrand des M. sternocleidomastoideus (Erb-Punkt)",
                  "Trapeziusparese, Schulterabsenkung und Scapula alata; Biopsien oberflächlich halten, tiefe Tumoren überweisen"
                ]
              },
              citationIds: ["pmc-myckatyn-nerve"]
            },
            {
              cells: {
                en: [
                  "Supraorbital & supratrochlear nerves CN V1 (sensory)",
                  "Emerge from supraorbital notch/foramen (~2–3 cm lateral to midline along superior orbital rim) and medial orbital rim",
                  "Forehead and anterior scalp numbness/paraesthesia; stay superficial to frontalis/periosteum over the medial brow"
                ],
                tr: [
                  "Supraorbital ve supratroklear sinirler CN V1 (duyusal)",
                  "Üst orbital kenar boyunca orta hattın ~2–3 cm lateralindeki supraorbital çentik/foramen ve medial orbital kenardan çıkar",
                  "Alın ve ön saçlı deride uyuşma/parestezi; medial kaş üzerinde frontalis/periost yüzeyinde kalın"
                ],
                de: [
                  "N. supraorbitalis & N. supratrochlearis N. V1 (sensibel)",
                  "Austritt an Incisura/Foramen supraorbitale (~2–3 cm lateral der Mittellinie am oberen Orbitarand) und medialem Orbitarand",
                  "Taubheit/Parästhesien an Stirn und vorderer Kopfhaut; über der medialen Braue oberflächlich von Frontalis/Periost bleiben"
                ]
              },
              citationIds: ["pmc-nanayakkara-foramina", "pmc-meaike-recon"]
            },
            {
              cells: {
                en: [
                  "Infraorbital nerve CN V2 (sensory)",
                  "Exits infraorbital foramen ~8–10 mm below the inferior orbital rim along the mid-pupillary vertical line",
                  "Numbness of medial cheek, lateral nose, and upper lip; stay above periosteum and avoid deep cautery at the foramen"
                ],
                tr: [
                  "İnfraorbital sinir CN V2 (duyusal)",
                  "Mid-pupiller dikey hat üzerinde alt orbital kenarın ~8–10 mm altındaki infraorbital foramenden çıkar",
                  "Medial yanak, burun yan duvarı ve üst dudakta uyuşma; periost üzerinde kalın ve foramen düzeyinde derin koterden kaçının"
                ],
                de: [
                  "N. infraorbitalis N. V2 (sensibel)",
                  "Austritt aus dem Foramen infraorbitale ~8–10 mm unterhalb des unteren Orbitarands in der Medioklavikular-/Pupillarlinie",
                  "Hypästhesie an Wange, seitlicher Nase und Oberlippe; supraperiostal bleiben und tiefe Koagulation am Foramen meiden"
                ]
              },
              citationIds: ["pmc-nanayakkara-foramina"]
            },
            {
              cells: {
                en: [
                  "Mental nerve CN V3 (sensory)",
                  "Exits mental foramen on the anterior mandible along the mid-pupillary / premolar vertical axis",
                  "Ipsilateral chin and lower lip numbness (drooling/biting risk); stay superficial to mentalis muscle and periosteum"
                ],
                tr: [
                  "Mental sinir CN V3 (duyusal)",
                  "Ön mandibulada mid-pupiller / premolar dikey aks üzerindeki mental foramenden çıkar",
                  "Aynı taraf çene ve alt dudakta uyuşma (ısırma/salya riski); mentalis kası ve periost yüzeyinde kalın"
                ],
                de: [
                  "N. mentalis N. V3 (sensibel)",
                  "Austritt aus dem Foramen mentale an der vorderen Mandibula in der Pupillar-/Prämolarenlinie",
                  "Ipsilaterale Taubheit von Kinn und Unterlippe; oberflächlich von M. mentalis und Periost bleiben"
                ]
              },
              citationIds: ["pmc-nanayakkara-foramina"]
            }
          ]
        },
        {
          title: {
            en: "Safe Undermining Planes by Anatomical Region",
            tr: "Anatomik Bölgeye Göre Güvenli Undermining Planları",
            de: "Sichere Unterminierungsebenen nach Körperregion"
          },
          citationIds: ["pmc-meaike-recon", "pmc-myckatyn-nerve", "pmc-alguire"],
          headers: {
            en: ["Region", "Preferred Undermining Plane", "Structure to Protect / Practical Pearl"],
            tr: ["Bölge", "Önerilen Undermining Planı", "Korunacak Yapı / Pratik İpucu"],
            de: ["Region", "Bevorzugte Unterminierungsebene", "Zu schützende Struktur / Praxis-Tipp"]
          },
          rows: [
            {
              cells: {
                en: [
                  "Cheek, perioral & central forehead",
                  "Superficial to mid-subcutaneous fat (above SMAS)",
                  "Preserves subdermal plexus while staying superficial to facial motor branches"
                ],
                tr: [
                  "Yanak, perioral ve santral alın",
                  "Yüzeyel–orta subkutan yağ dokusu (SMAS üzeri)",
                  "Subdermal pleksusu korurken fasiyal motor dalların yüzeyinde kalır"
                ],
                de: [
                  "Wange, Perioralregion & zentrale Stirn",
                  "Oberflächliche bis mittlere Subkutis (oberhalb des SMAS)",
                  "Schont den subdermalen Plexus und bleibt oberhalb der motorischen Fazialisäste"
                ]
              },
              citationIds: ["pmc-meaike-recon", "pmc-myckatyn-nerve"]
            },
            {
              cells: {
                en: [
                  "Temple & jawline / mandibular border",
                  "Strictly high superficial subcutaneous / subdermal plane",
                  "Protects superficial temporal and marginal mandibular CN VII branches; blunt spreading only"
                ],
                tr: [
                  "Şakak ve çene hattı / mandibula kenarı",
                  "Kesinlikle yüksek yüzeyel subkutan / subdermal plan",
                  "Yüzeyel temporal ve marjinal mandibular CN VII dallarını korur; yalnızca küt diseksiyon yapın"
                ],
                de: [
                  "Schläfe & Kieferkante / Mandibularand",
                  "Streng hoch-oberflächliche Subkutis / Subdermalis",
                  "Schützt R. temporalis und R. marginalis mandibulae (N. VII); nur stumpf präparieren"
                ]
              },
              citationIds: ["pmc-myckatyn-nerve", "pmc-meaike-recon"]
            },
            {
              cells: {
                en: [
                  "Scalp",
                  "Avascular subgaleal plane (between galea and pericranium)",
                  "Major vessels and hair follicles sit superficial to the galea; subgaleal release maximises mobility and limits bleeding"
                ],
                tr: [
                  "Saçlı deri",
                  "Avasküler subgaleal plan (galea ile perikranyum arası)",
                  "Büyük damarlar ve kıl folikülleri galea yüzeyindedir; subgaleal serbestleştirme hareketliliği artırır ve kanamayı azaltır"
                ],
                de: [
                  "Kapillitium (behaarte Kopfhaut)",
                  "Avaskuläre subgaleale Schicht (zwischen Galea und Perikranium)",
                  "Hauptgefäße und Haarfollikel liegen oberhalb der Galea; subgaleales Lösen schont sie und reduziert Blutungen"
                ]
              },
              citationIds: ["pmc-meaike-recon"]
            },
            {
              cells: {
                en: [
                  "Neck (especially posterior triangle)",
                  "Very superficial subcutaneous fat (above platysma / investing fascia)",
                  "Prevents CN XI (spinal accessory) and external jugular vein injury"
                ],
                tr: [
                  "Boyun (özellikle arka üçgen)",
                  "Çok yüzeyel subkutan yağ dokusu (platisma / derin fasya üzeri)",
                  "CN XI (spinal aksesuar sinir) ve eksternal jugüler ven yaralanmasını önler"
                ],
                de: [
                  "Hals (insbesondere hinteres Halsdreieck)",
                  "Sehr oberflächliche Subkutis (oberhalb von Platysma / Halsfaszie)",
                  "Verhindert Verletzungen von N. accessorius (N. XI) und V. jugularis externa"
                ]
              },
              citationIds: ["pmc-myckatyn-nerve"]
            },
            {
              cells: {
                en: [
                  "Nose & ear",
                  "Nose: submuscular/supraperichondrial plane; Ear: minimal undermining above perichondrium",
                  "Rich nasal muscular plexus maintains flap viability; avoid stripping perichondrium off cartilage"
                ],
                tr: [
                  "Burun ve kulak",
                  "Burun: submusküler/supraperikondriyal plan; Kulak: perikondriyum üzerinde minimal undermining",
                  "Zengin nazal musküler pleksus flep canlılığını korur; kıkırdaktan perikondriyumu sıyırmayın"
                ],
                de: [
                  "Nase & Ohr",
                  "Nase: submuskulär/supraperichondral; Ohr: minimale Unterminierung über dem Perichondrium",
                  "Erhält die Gefäßversorgung der Nase; Perichondrium nicht vom Knorpel ablösen"
                ]
              },
              citationIds: ["pmc-austin-nasal", "pmc-meaike-recon"]
            },
            {
              cells: {
                en: [
                  "Trunk & extremities",
                  "Mid-to-deep subcutaneous fat above muscular fascia",
                  "Use buried dermal sutures for tension; minimize undermining on thin elderly pretibial skin to avoid edge necrosis"
                ],
                tr: [
                  "Gövde ve ekstremiteler",
                  "Kas fasyası üzerinde orta–derin subkutan yağ dokusu",
                  "Gerilimi almak için gömülü dermal sütür kullanın; ince yaşlı pretibial deride kenar nekrozunu önlemek için undermining'i sınırlı tutun"
                ],
                de: [
                  "Rumpf & Extremitäten",
                  "Mittlere bis tiefe Subkutis oberhalb der Muskelfaszie",
                  "Versenkte Dermisnähte gegen Spannung; an atropher prätibialer Haut nur minimal unterminieren (Randnekroserisiko)"
                ]
              },
              citationIds: ["pmc-alguire"]
            }
          ]
        },
        {
          title: {
            en: "Core Reconstructive Closure Ladder (Indications, Vascularity & Referral)",
            tr: "Temel Rekonstrüktif Kapatma Basamakları (Endikasyonlar, Damarlanma ve Sevk)",
            de: "Rekonstruktionsleiter (Indikationen, Durchblutung & Überweisung)"
          },
          citationIds: ["pmc-meaike-recon", "pmc-shimizu-graft", "pmc-austin-nasal", "awmf-bcc"],
          headers: {
            en: ["Closure Step", "Ideal Indications", "Vascularity & Key Caution / Referral"],
            tr: ["Kapatma Basamağı", "İdeal Endikasyonlar", "Damarlanma, Temel Uyarı ve Sevk"],
            de: ["Rekonstruktionsstufe", "Ideale Indikationen", "Durchblutung, Fallstrick & Überweisung"]
          },
          rows: [
            {
              cells: {
                en: [
                  "1. Secondary intention healing",
                  "Concave sites (medial canthus, conchal bowl, alar crease, temple), superficial wounds, frail patients, or high-risk beds requiring easy recurrence monitoring",
                  "Relies on granulation and epithelial migration (takes weeks); avoid on convex surfaces (nasal tip, helical rim) or near free margins where contracture pulls eyelid/ala"
                ],
                tr: [
                  "1. Sekonder iyileşme",
                  "İçbükey alanlar (medial kantus, konkal çukur, alar oluk, şakak), yüzeyel yaralar, düşkün hastalar veya kolay nüks izlemi gereken yüksek riskli yataklar",
                  "Granülasyon ve epitel göçüne dayanır (haftalar sürer); dışbükey alanlarda (burun ucu, heliks) veya kontraktürün göz kapağını/burun kanadını çekeceği serbest kenarlarda kaçının"
                ],
                de: [
                  "1. Sekundärheilung",
                  "Konkave Regionen (medialer Kanthus, Concha, Nasenflügelfurche, Schläfe), oberflächliche Defekte, multimorbide Patienten oder zur sicheren Rezidivkontrolle",
                  "Erfolgt über Granulation und Epithelialisierung (mehrere Wochen); an konvexen Arealen (Nasenspitze, Helix) und freien Rändern Kontrakturgefahr"
                ]
              },
              citationIds: ["pmc-meaike-recon", "pmc-austin-nasal"]
            },
            {
              cells: {
                en: [
                  "2. Primary linear closure",
                  "First choice whenever tension-free approximation along RSTL is achievable without pulling a free margin",
                  "Best colour/texture match and simplest healing; add buried dermal sutures on high-tension trunk/limb wounds and check for dog-ears"
                ],
                tr: [
                  "2. Primer doğrusal kapatma",
                  "Serbest kenarı çekmeden RSTL boyunca gerilimsiz yaklaşımın mümkün olduğu her durumda ilk seçenek",
                  "En iyi renk/doku uyumu ve en sade iyileşme; yüksek gerilimli gövde/ekstremite yaralarına gömülü dermal sütür ekleyin ve köpek kulağını kontrol edin"
                ],
                de: [
                  "2. Primärer Linearverschluss",
                  "Erste Wahl, wann immer eine spannungsfreie Adaptation entlang der RSTL ohne Verzug freier Ränder möglich ist",
                  "Beste Farb-/Texturanpassung; bei hoher Spannung versenkte Dermisnähte setzen und auf Dog-Ears achten"
                ]
              },
              citationIds: ["pmc-meaike-recon", "pmc-alguire"]
            },
            {
              cells: {
                en: [
                  "3. Basic local flaps (advancement O-T / A-T, rotation O-Z, transposition rhomboid / bilobed)",
                  "Medium defects where primary closure creates excess tension or free-margin distortion (e.g. O-T along brow/hairline, rotation on scalp/cheek, bilobed on distal nose <1.5 cm above alar rim)",
                  "Keeps its own vascular pedicle (random subdermal plexus); NEVER execute over an unverified high-risk facial tumour before R0 confirmation; refer flaps beyond supervised experience"
                ],
                tr: [
                  "3. Temel lokal flepler (ilerletme O-T / A-T, rotasyon O-Z, transpozisyon romboid / bilobed)",
                  "Primer kapatmanın aşırı gerilim veya serbest kenar çekilmesi yaratacağı orta defektler (ör. kaş/saç çizgisinde O-T, saçlı deri/yanakta rotasyon, alar kenar üstü <1,5 cm distal burunda bilobed)",
                  "Kendi damar pedikülünü (subdermal pleksus) korur; R0 doğrulanmadan yüksek riskli yüz tümöründe ASLA çevirmeyin; gözetimli deneyimi aşan flepleri sevk edin"
                ],
                de: [
                  "3. Lokale Nahlappenplastiken (Verschiebelappen O-T/A-T, Rotationslappen O-Z, Transpositionslappen Rhomboid/Bilobed)",
                  "Mittelgroße Defekte, bei denen ein Primärverschluss zu hohe Spannung oder Randverzug verursacht (z. B. O-T an Braue/Haaransatz, Rotation an Kapillitium/Wange, Bilobed an distaler Nase <1,5 cm)",
                  "Behält eigene Gefäßversorgung (subdermaler Plexus); NIEMALS ohne gesichertes R0 bei High-Risk-Gesichtstumoren; anspruchsvolle Lappen überweisen"
                ]
              },
              citationIds: ["pmc-meaike-recon", "pmc-austin-nasal", "awmf-bcc"]
            },
            {
              cells: {
                en: [
                  "4a. Full-thickness skin graft (FTSG)",
                  "Smaller well-vascularised facial/nasal/eyelid/hand defects where flap mobility is limited; donor sites include pre-/postauricular, supraclavicular, nasolabial, or upper lid",
                  "Avascular transfer (imbibition -> inosculation -> neovascularisation); needs complete defattening, a well-vascularised bed (NOT bare bone/cartilage/tendon), and tie-over bolster/quilting; refer to specialist"
                ],
                tr: [
                  "4a. Tam kat deri grefti (FTSG)",
                  "Flep hareketliliğinin kısıtlı olduğu küçük, iyi damarlanan yüz/burun/göz kapağı/el defektleri; verici alanlar pre-/postauriküler, supraklaviküler, nazolabial veya üst kapaktır",
                  "Avasküler transferdir (imbibisyon -> inoskülasyon -> neovaskülarizasyon); tam yağ temizliği, iyi damarlanan yatak (çıplak kemik/kıkırdak/tendon OLMAZ) ve baskılı bolster/kapitone dikiş gerekir; uzmana sevk edin"
                ],
                de: [
                  "4a. Vollhauttransplantat (FTSG)",
                  "Kleinere, gut durchblutete Defekte an Gesicht, Nase, Lid oder Hand; typische Spenderareale: prä-/retroaurikulär, supraklavikulär, nasolabial oder Oberlid",
                  "Avaskulärer Transfer (Imbibition -> Inoskulation -> Neovaskularisation); sorgfältig entfetten, gut durchblutetes Bett nötig (kein freier Knochen/Knorpel/Sehne), Überknüpfverband; Facharztüberweisung"
                ]
              },
              citationIds: ["pmc-shimizu-graft", "pmc-meaike-recon"]
            },
            {
              cells: {
                en: [
                  "4b. Split-thickness skin graft (STSG)",
                  "Large defects (e.g. large scalp or lower-leg cSCC defects) or beds with modest vascularity where recurrence surveillance is prioritized",
                  "Higher survival on suboptimal beds than FTSG and covers larger areas (meshed or unmeshed), but undergoes more secondary contracture and poorer colour/texture match; fails on bare bone/cartilage/tendon; refer to specialist"
                ],
                tr: [
                  "4b. Kısmi kalınlıkta deri grefti (STSG)",
                  "Geniş defektler (ör. büyük saçlı deri veya alt bacak cSCC defektleri) ya da nüks izleminin öncelikli olduğu orta damarlanmalı yataklar",
                  "Daha zayıf yataklarda FTSG'ye göre daha iyi tutar ve geniş alan kapatır (meshli veya düz), ancak daha fazla sekonder kontraktür ve daha zayıf renk/doku uyumu verir; çıplak kemik/kıkırdak/tendonda tutmaz; uzmana sevk edin"
                ],
                de: [
                  "4b. Spalthauttransplantat (STSG)",
                  "Große Defekte (z. B. ausgedehnte Kapillitium- oder Unterschenkel-cSCC) oder mäßig durchblutete Wundbetten mit Bedarf an guter Rezidivkontrolle",
                  "Bessere Einheilung als FTSG auf weniger optimalem Bett, aber stärkere Sekundärkontraktur und geringere Farb-/Texturqualität; heilt nicht auf blankem Knochen/Knorpel/Sehne; Facharztüberweisung"
                ]
              },
              citationIds: ["pmc-shimizu-graft", "pmc-meaike-recon"]
            }
          ]
        }
      ],
      cards: [
        {
          title: {
            en: "Free-Margin Distortion Traps (Eyelid, Nasal Ala, Lip, Helical Rim)",
            tr: "Serbest Kenar Çekilme Tuzakları (Göz Kapağı, Burun Kanadı, Dudak, Heliks)",
            de: "Verzugsrisiken an freien Rändern (Lid, Nasenflügel, Lippe, Helix)"
          },
          body: {
            en: "Free anatomical borders yield easily to perpendicular closure tension. On the lower eyelid, vertical tension pulls the tarsus downward, causing ectropion, scleral show, and corneal exposure — direct tension horizontally. On the nasal ala, direct closure pulls the alar rim upward (notching or external valve collapse). On the lip, mark the vermilion border before anaesthesia and align the white roll first so no visible step-off remains. On the helical rim, excess tension or flat grafting creates cupping or notching; refer marginal defects to specialist dermatosurgery or oculoplastic/plastic surgery.",
            tr: "Serbest anatomik kenarlar kendilerine dik kapatma gerilimine kolayca yenik düşer. Alt göz kapağında dikey gerilim tarsusu aşağı çekerek ektropiyon, skleral görünürlük ve kornea kuruluğuna yol açar — gerilimi yatay yönlendirin. Burun kanadında doğrudan kapatma alar kenarı yukarı çeker (çentiklenme veya nazal valv kollapsı). Dudakta vermilion sınırını anestezi öncesi işaretleyin ve basamaklanma kalmaması için önce beyaz hattı hizalayın. Heliks kenarında aşırı gerilim veya düz greft çanaklaşma/çentiklenme yapar; serbest kenar defektlerini uzman dermatoşirürji veya oküloplastik/plastik cerrahiye sevk edin.",
            de: "Freie anatomische Ränder geben senkrechter Verschlussspannung leicht nach. Am Unterlid zieht vertikale Spannung das Lid nach unten (Ektropium, Skleralshow, Hornhauttrockenheit) — Spannung stets horizontal ausrichten. Am Nasenflügel führt Direktzug zu Retraktion oder Nasenklappenkollaps. An der Lippe das Lippenrot vor der Anästhesie markieren und zuerst stufenfrei adaptieren. An der Helix verursachen Zug oder flache Transplantate Einkerbungen; randnahe Defekte an Fachärzte überweisen."
          },
          citationIds: ["pmc-meaike-recon", "pmc-austin-nasal"]
        },
        {
          title: {
            en: "Dog-Ear (Standing Cone) Correction: Burow Triangle & M-Plasty",
            tr: "Köpek Kulağı (Standing Cone) Düzeltmesi: Burow Üçgeni ve M-Plasti",
            de: "Dog-Ear-Korrektur: Burow-Dreieck und M-Plastik"
          },
          body: {
            en: "Standing cones ('dog-ears') arise when apical angles exceed 30°, the ellipse length-to-width ratio is under 3:1, or wound edges have unequal lengths. To correct with a Burow triangle: elevate the puckered cone with a skin hook, extend the incision along the scar line (or curve gently into a skin crease), drape the excess flap across the incision, and excise the overlapping triangle. Use an M-plasty when lengthening a standard apex would cross a free margin, eyebrow, hairline, or aesthetic subunit border — splitting one 30° apex into two smaller 30° limbs shortens the scar by roughly 25%–30%.",
            tr: "Köpek kulağı (standing cone) deformitesi tepe açısı 30°'yi aştığında, elips uzunluk:genişlik oranı 3:1'in altında kaldığında veya yara kenarları eşit uzunlukta olmadığında oluşur. Burow üçgeni ile düzeltme: kabaran koniyi deri çengeliyle kaldırın, kesiyi skar hattı boyunca (veya doğal kıvrıma doğru hafif kavisle) uzatın, fazla deriyi kesi üzerine yatırıp taşan üçgeni eksize edin. Standart ucun uzatılması serbest kenarı, kaşı, saç çizgisini veya estetik alt ünite sınırını aşacaksa M-plasti kullanın — tek bir 30° ucu iki küçük 30° kola bölmek skar uzunluğunu yaklaşık %25–30 kısaltır.",
            de: "Dog-Ears (Hautbürzel) entstehen bei Spitzenwinkeln >30°, einem Längen-Breiten-Verhältnis <3:1 oder ungleich langen Wundrändern. Korrektur mit Burow-Dreieck: Hautüberschuss mit Häkchen anheben, Schnitt entlang der Narbenlinie (oder leicht in eine Hautfalte) verlängern, Überschuss darüberlegen und überlappendes Dreieck exzidieren. Die M-Plastik teilt eine 30°-Spitze in zwei kleinere 30°-Schenkel und verkürzt die Narbe um ca. 25–30 %, wenn eine reguläre Verlängerung einen freien Rand, Braue oder Haaransatz kreuzen würde."
          },
          citationIds: ["pmc-kang-dogear", "pmc-zou-ellipse"]
        },
        {
          title: {
            en: "Flap Vascularity, R0-Before-Flap Rule & Skin Graft Take",
            tr: "Flep Damarlanması, Flep Öncesi R0 Kuralı ve Deri Grefti Tutunması",
            de: "Lappendurchblutung, R0-vor-Lappen-Regel & Transplantateinheilung"
          },
          body: {
            en: "Local flaps bring their own random-pattern subdermal blood supply and therefore survive over modestly vascularised beds, but excessive pedicle tension, kinking, smoking, or haematoma causes tip necrosis. Never rotate or transpose a flap over a high-risk facial BCC or cSCC before histologically confirming R0 margins. Free skin grafts (FTSG/STSG) have no pedicle and survive only via plasmatic imbibition (first 24–48 h), inosculation, and neovascularisation — they will NOT take on avascular bare cortical bone, bare cartilage, or bare tendon without intact periosteum, perichondrium, or paratenon.",
            tr: "Lokal flepler kendi rastgele subdermal kan dolaşımlarını beraberinde getirir ve orta damarlanmalı yataklarda yaşayabilir; ancak aşırı pedikül gerilimi, bükülme, sigara veya hematom uç nekrozuna yol açar. Histolojik R0 sınırları doğrulanmadan yüksek riskli bir yüz BCC veya cSCC'si üzerine asla flep döndürmeyin ya da aktarmayın. Serbest deri greftlerinin (FTSG/STSG) pedikülü yoktur ve yalnızca plazmatik imbibisyon (ilk 24–48 saat), inoskülasyon ve neovaskülarizasyonla tutunur — sağlam periost, perikondriyum veya paratenonu olmayan çıplak kortikal kemik, çıplak kıkırdak veya çıplak tendon üzerinde TUTMAZ.",
            de: "Lokale Nahlappen bringen ihre eigene subdermale Durchblutung mit, doch übermäßige Spannung, Abknicken, Rauchen oder ein Hämatom führen zur Spitzennekrose. Bei High-Risk-Gesichtstumoren niemals vor histologisch gesicherter R0-Resektion einen Lappen schwenken. Freie Hauttransplantate (FTSG/STSG) besitzen keinen Gefäßstiel und heilen über plasmatische Imbibition (erste 24–48 h), Inoskulation und Neovaskularisation ein — sie heilen NICHT auf blankem kortikalem Knochen, blankem Knorpel oder blanker Sehne ohne Periost, Perichondrium oder Paratenon."
          },
          citationIds: ["awmf-bcc", "pmc-shimizu-graft", "pmc-meaike-recon"]
        }
      ],
      miniCases: [
        {
          id: "mc-bcc-cheek",
          title: {
            en: "Case 1: Well-defined nodular BCC on the lateral cheek",
            tr: "Vaka 1: Lateral yanakta keskin sınırlı nodüler BCC",
            de: "Fall 1: Scharf begrenztes noduläres BCC an der lateralen Wange"
          },
          vignette: {
            en: "A 68-year-old man presents with an 8 mm, sharply demarcated, primary pearly papule on the lateral cheek (M-zone), biopsy-confirmed as nodular BCC with no infiltrative or perineural features. Surrounding cheek skin has good laxity and sits >2 cm away from the lower eyelid.",
            tr: "68 yaşında erkek hastada lateral yanakta (M-zonu) 8 mm çapında, keskin sınırlı, primer inci görünümlü papül mevcut; biyopsi infiltratif veya perinöral özellik taşımayan nodüler BCC olarak doğrulanmış. Çevre yanak derisi gevşek ve alt göz kapağına >2 cm mesafede.",
            de: "Ein 68-jähriger Mann stellt sich mit einer 8 mm großen, scharf begrenzten, primären perlmuttartigen Papel an der lateralen Wange (M-Zone) vor; die Biopsie bestätigt ein noduläres BCC ohne infiltrative oder perineurale Anteile. Die Wangenhaut ist gut verschieblich und >2 cm vom Unterlid entfernt."
          },
          marginQuestion: {
            en: "1. Choose the guideline-concordant margin and surgical method:",
            tr: "1. Kılavuza uygun güvenlik sınırını ve cerrahi yöntemi seçin:",
            de: "1. Leitliniengerechten Sicherheitsabstand und Methode wählen:"
          },
          marginOptions: [
            {
              id: "std-3-5",
              label: {
                en: "Standard excision with 3–5 mm clinical margin into subcutis (2D histology)",
                tr: "Subkutise uzanan 3–5 mm klinik sınırla standart eksizyon (2D histoloji)",
                de: "Standardexzision mit 3–5 mm Sicherheitsabstand bis in die Subkutis (2D-Histologie)"
              }
            },
            {
              id: "topical-imiq",
              label: {
                en: "Topical imiquimod 5% cream as first-line monotherapy",
                tr: "Birinci basamak monoterapi olarak topikal imiquimod %5 krem",
                de: "Topische Imiquimod-5-%-Creme als Erstlinien-Monotherapie"
              }
            },
            {
              id: "wide-10",
              label: {
                en: "Wide excision with 10 mm margin down to parotid fascia",
                tr: "Parotis fasyasına dek 10 mm geniş sınırla eksizyon",
                de: "Weite Exzision mit 10 mm Sicherheitsabstand bis auf die Parotisfaszie"
              }
            }
          ],
          correctMarginId: "std-3-5",
          closureQuestion: {
            en: "2. Choose the most appropriate closure:",
            tr: "2. En uygun kapatma yöntemini seçin:",
            de: "2. Geeignetsten Wundverschluss wählen:"
          },
          closureOptions: [
            {
              id: "primary-rstl",
              label: {
                en: "Primary linear closure parallel to RSTL (buried 5-0 dermal + 5-0/6-0 monofilament, remove 3–5 days)",
                tr: "RSTL'ye paralel primer doğrusal kapatma (gömülü 5-0 dermal + 5-0/6-0 monofilaman, 3–5 günde alım)",
                de: "Primärer Linearverschluss entlang der RSTL (versenkte 5-0 Dermisnaht + 5-0/6-0 Monofilament, Fadenzug nach 3–5 Tagen)"
              }
            },
            {
              id: "bilobed",
              label: {
                en: "Immediate bilobed transposition flap",
                tr: "Hemen bilobed transpozisyon flebi",
                de: "Sofortiger Bilobed-Transpositionslappen"
              }
            },
            {
              id: "stsg",
              label: {
                en: "Meshed split-thickness skin graft from the thigh",
                tr: "Uyluktan meshli kısmi kalınlıkta deri grefti",
                de: "Gemeshtes Spalthauttransplantat vom Oberschenkel"
              }
            }
          ],
          correctClosureId: "primary-rstl",
          rationale: {
            en: "This is a low-risk BCC (M-zone <10 mm, sharply demarcated, primary, nodular). Guidelines recommend complete excision with a 3–5 mm safety margin (3–4 mm in European consensus) and conventional 2D histology. With generous cheek laxity away from the lower eyelid, a tension-free primary linear closure along RSTL gives the best cosmetic outcome without unnecessary flap morbidity. Imiquimod is reserved for low-risk superficial (not nodular) BCC when surgery is unsuitable.",
            tr: "Bu düşük riskli bir BCC'dir (M-zonu <10 mm, keskin sınırlı, primer, nodüler). Kılavuzlar 3–5 mm güvenlik sınırı (Avrupa konsensüsünde 3–4 mm) ve konvansiyonel 2D histoloji ile tam eksizyon önerir. Alt göz kapağından uzak ve gevşek yanak derisinde RSTL boyunca gerilimsiz primer doğrusal kapatma gereksiz flep morbiditesi olmadan en iyi kozmetik sonucu verir. İmiquimod cerrahiye uygun olmayan düşük riskli yüzeyel (nodüler olmayan) BCC için saklanır.",
            de: "Es handelt sich um ein Low-Risk-BCC (M-Zone <10 mm, scharf begrenzt, primär, nodulär). Leitlinien empfehlen eine komplette Exzision mit 3–5 mm Sicherheitsabstand (3–4 mm im europäischen Konsens) und konventioneller 2D-Histologie. Bei guter Wangenverschieblichkeit fern vom Unterlid erzielt der spannungsfreie Linearverschluss entlang der RSTL das beste Ergebnis. Imiquimod bleibt superfiziellen Low-Risk-BCC bei Operationsungeeignetheit vorbehalten."
          },
          citationIds: ["awmf-bcc", "eado-bcc", "pmc-meaike-recon", "pmc-alguire"]
        },
        {
          id: "mc-bcc-nose",
          title: {
            en: "Case 2: Morpheaform BCC on the nasal tip",
            tr: "Vaka 2: Burun ucunda morfeiform BCC",
            de: "Fall 2: Sklerodermiformes BCC an der Nasenspitze"
          },
          vignette: {
            en: "A 72-year-old woman has a 9 mm, pale, scar-like, poorly demarcated plaque on the nasal tip (H-zone). A 3 mm punch biopsy reveals morpheaform (sclerosing) BCC.",
            tr: "72 yaşında kadın hastanın burun ucunda (H-zonu) 9 mm çapında, soluk, skar benzeri, belirsiz sınırlı plak mevcut. 3 mm punch biyopsi morfeiform (sklerozan) BCC gösteriyor.",
            de: "Eine 72-jährige Frau zeigt eine 9 mm große, blasse, narbenartige, unscharf begrenzte Plaque an der Nasenspitze (H-Zone). Eine 3-mm-Stanzbiopsie ergibt ein sklerodermiformes (morpheaformes) BCC."
          },
          marginQuestion: {
            en: "1. Choose the guideline-concordant margin and surgical method:",
            tr: "1. Kılavuza uygun güvenlik sınırını ve cerrahi yöntemi seçin:",
            de: "1. Leitliniengerechten Sicherheitsabstand und Methode wählen:"
          },
          marginOptions: [
            {
              id: "mkc-3d",
              label: {
                en: "Refer for 3D microscopically controlled surgery (MKC: Tübingen torte / Munich method / Mohs) until R0",
                tr: "R0 sağlanana dek 3D mikroskobik kontrollü cerrahiye (MKC: Tübingen torte / Münih yöntemi / Mohs) sevk",
                de: "Überweisung zur 3D-mikroskopisch kontrollierten Chirurgie (MKC: Tübinger Torte / Münchner Methode / Mohs) bis R0"
              }
            },
            {
              id: "std-3-flap",
              label: {
                en: "Standard 3 mm excision with immediate outpatient nasal flap closure",
                tr: "Standart 3 mm eksizyon ve aynı seansta poliklinik burun flebiyle kapatma",
                de: "Standardexzision mit 3 mm Abstand und sofortiger ambulanter Nasenlappenplastik"
              }
            },
            {
              id: "pdt-ce",
              label: {
                en: "Red-light PDT or curettage & electrodesiccation to avoid a nasal scar",
                tr: "Burun skarından kaçınmak için kırmızı ışık PDT veya küretaj + elektrodesikasyon",
                de: "Rotlicht-PDT oder Kürettage/Elektrodesikkation zur Narbenvermeidung"
              }
            }
          ],
          correctMarginId: "mkc-3d",
          closureQuestion: {
            en: "2. Choose the appropriate reconstruction strategy:",
            tr: "2. Uygun rekonstrüksiyon stratejisini seçin:",
            de: "2. Passende Rekonstruktionsstrategie wählen:"
          },
          closureOptions: [
            {
              id: "delayed-r0",
              label: {
                en: "Confirm R0 first, then specialist reconstruction (e.g. bilobed flap, FTSG, or staged nasal flap preserving the alar rim)",
                tr: "Önce R0 doğrulaması, ardından uzman rekonstrüksiyonu (ör. alar kenarı koruyan bilobed flep, FTSG veya kademeli nazal flep)",
                de: "Zuerst R0 sichern, danach Facharztrekonstruktion (z. B. Bilobed-Lappen, FTSG oder gestielter Nasenlappen unter Schonung des Nasenflügels)"
              }
            },
            {
              id: "vertical-primary",
              label: {
                en: "Tight vertical primary linear closure across the nasal tip",
                tr: "Burun ucu boyunca gergin dikey primer doğrusal kapatma",
                de: "Straffer vertikaler Primärverschluss über die Nasenspitze"
              }
            },
            {
              id: "secondary-tip",
              label: {
                en: "Routine secondary intention healing on the convex nasal tip",
                tr: "Dışbükey burun ucunda rutin sekonder iyileşmeye bırakma",
                de: "Routinemäßige Sekundärheilung an der konvexen Nasenspitze"
              }
            }
          ],
          correctClosureId: "delayed-r0",
          rationale: {
            en: "Multiple high-risk factors converge here: H-zone >=6 mm, poorly defined borders, and morpheaform (sclerosing) histology. Guidelines strongly recommend 3D MKC (paraffin 3D histology or Mohs) to verify complete R0 clearance while conserving nasal cartilage and subunit contour. Never perform a local flap before R0 is confirmed, and never use PDT, topicals, or curettage on morpheaform BCC. Convex nasal-tip defects rarely tolerate tight primary closure or secondary intention without alar distortion.",
            tr: "Burada birden fazla yüksek risk faktörü bir aradadır: H-zonu >=6 mm, belirsiz sınırlar ve morfeiform (sklerozan) histoloji. Kılavuzlar burun kıkırdağını ve alt ünite konturunu koruyarak tam R0 temizliği doğrulamak için 3D MKC (3D parafin histoloji veya Mohs) önerir. R0 doğrulanmadan asla lokal flep yapılmaz ve morfeiform BCC'de PDT, topikal tedavi ya da küretaj kesinlikle kullanılmaz. Dışbükey burun ucu defektlerinde gergin primer kapatma veya sekonder iyileşme alar çekilmeye yol açar.",
            de: "Mehrere High-Risk-Faktoren treffen zusammen: H-Zone >=6 mm, unscharfe Begrenzung und sklerodermiforme Histologie. Leitlinien empfehlen klar eine 3D-MKC (3D-Paraffin-Histologie oder Mohs), um gewebeschonend R0 zu erreichen. Niemals vor R0-Nachweis einen Lappen schwenken und niemals PDT, Topika oder Kürettage bei sklerodermiformem BCC anwenden. Konvexe Nasenspitzendefekte verziehen bei straffem Primärverschluss oder Sekundärheilung."
          },
          citationIds: ["awmf-bcc", "eado-bcc", "pmc-austin-nasal", "pmc-meaike-recon"]
        },
        {
          id: "mc-cscc-scalp",
          title: {
            en: "Case 3: High-risk cSCC on the vertex scalp",
            tr: "Vaka 3: Verteks saçlı deride yüksek riskli cSCC",
            de: "Fall 3: High-Risk-cSCC am Kapillitium (Vertex)"
          },
          vignette: {
            en: "A 79-year-old man with chronic sun damage presents with a 2.4 cm, rapidly growing, indurated, ulcerated nodule on the vertex scalp. Deep incisional biopsy confirms poorly differentiated (G3) invasive cSCC. Regional lymph nodes are non-palpable on initial exam.",
            tr: "Kronik güneş hasarlı 79 yaşında erkek hastada verteks saçlı deride 2,4 cm çapında, hızlı büyüyen, indüre ve ülsere nodül mevcut. Derin insizyonel biyopsi kötü diferansiye (G3) invaziv cSCC doğruluyor. İlk muayenede bölgesel lenf nodu palpe edilmiyor.",
            de: "Ein 79-jähriger Mann mit chronischem Lichtschaden stellt sich mit einem 2,4 cm großen, rasch wachsenden, indurierten, ulzerierten Knoten am Vertex des Kapillitiums vor. Die tiefe Inzisionsbiopsie zeigt ein schlecht differenziertes (G3) invasives cSCC. Regionäre Lymphknoten sind palpatorisch unauffällig."
          },
          marginQuestion: {
            en: "1. Choose the guideline-concordant margin and oncologic plan:",
            tr: "1. Kılavuza uygun güvenlik sınırını ve onkolojik planı seçin:",
            de: "1. Leitliniengerechten Sicherheitsabstand und onkologisches Vorgehen wählen:"
          },
          marginOptions: [
            {
              id: "cscc-high",
              label: {
                en: "6–10 mm clinical margin or 3D MKC down to galea/periosteum (preserving uninvolved pericranium), plus regional lymph-node ultrasound",
                tr: "Galea/periosta dek (tutulumsuz perikranyumu koruyarak) 6–10 mm klinik sınır veya 3D MKC ve bölgesel lenf nodu ultrasonu",
                de: "6–10 mm Sicherheitsabstand oder 3D-MKC bis Galea/Periost (intaktes Perikranium schonen) plus regionäre Lymphknotensonografie"
              }
            },
            {
              id: "cscc-3mm",
              label: {
                en: "Standard 3 mm margin into superficial dermis with 2D histology",
                tr: "Yüzeyel dermise 3 mm standart sınır ve 2D histoloji",
                de: "Standardexzision mit 3 mm Abstand in die oberflächliche Dermis (2D-Histologie)"
              }
            },
            {
              id: "cscc-cryo",
              label: {
                en: "Double freeze-thaw cryosurgery in the outpatient clinic",
                tr: "Poliklinikte çift dondurma-çözme kriyocerrahi",
                de: "Zweizeitige Kryochirurgie in der Ambulanz"
              }
            }
          ],
          correctMarginId: "cscc-high",
          closureQuestion: {
            en: "2. Choose the appropriate scalp reconstruction approach after R0:",
            tr: "2. R0 sonrası uygun saçlı deri rekonstrüksiyonunu seçin:",
            de: "2. Passende Kapillitium-Rekonstruktion nach R0 wählen:"
          },
          closureOptions: [
            {
              id: "scalp-specialist",
              label: {
                en: "Refer for specialist scalp reconstruction: subgaleal rotation flap (e.g. O-Z / broad rotation) or STSG/FTSG over intact pericranium (allowing surveillance)",
                tr: "Uzman saçlı deri rekonstrüksiyonuna sevk: subgaleal rotasyon flebi (ör. O-Z / geniş rotasyon) veya sağlam perikranyum üzerine STSG/FTSG (izleme olanak tanır)",
                de: "Überweisung zur fachärztlichen Kapillitium-Rekonstruktion: subgalealer Rotationslappen (z. B. O-Z) oder STSG/FTSG auf intaktem Perikranium (gute Rezidivkontrolle)"
              }
            },
            {
              id: "scalp-tight-linear",
              label: {
                en: "Force direct primary linear closure of the ~4 cm defect under high tension",
                tr: "~4 cm defekti yüksek gerilim altında zorlayarak primer doğrusal kapatma",
                de: "Erzwungener Primärverschluss des ~4 cm großen Defekts unter hoher Spannung"
              }
            },
            {
              id: "scalp-bare-bone-ftsg",
              label: {
                en: "Strip the periosteum down to bare cortical bone and apply an FTSG directly",
                tr: "Periostu çıplak kortikal kemiğe kadar sıyırıp doğrudan FTSG koyma",
                de: "Periost bis auf den blanken kortikalen Knochen entfernen und direkt ein FTSG auflegen"
              }
            }
          ],
          correctClosureId: "scalp-specialist",
          rationale: {
            en: "Diameter >=20 mm and poor differentiation (G3) classify this as high-risk cSCC. Guidelines recommend a 6–10 mm safety margin or 3D MKC down to galea/periosteum, alongside regional lymph-node ultrasound staging and high-risk follow-up (every 3 months in years 1–2). Resulting ~3.5–4.5 cm inelastic vertex defects cannot be closed tightly without ischaemic necrosis; subgaleal rotation flaps or STSG over intact pericranium (never bare cortical bone!) are standard specialist reconstructions.",
            tr: "Çapın >=20 mm olması ve kötü diferansiasyon (G3) bunu yüksek riskli cSCC sınıfına sokar. Kılavuzlar galea/periosta kadar 6–10 mm güvenlik sınırı veya 3D MKC, bölgesel lenf nodu ultrasonu ve yüksek riskli izlem (1–2. yılda 3 ayda bir) önerir. Oluşacak ~3,5–4,5 cm'lik esnemeyen verteks defekti iskemik nekroz riski olmadan zorla primer kapatılamaz; subgaleal rotasyon flepleri veya sağlam perikranyum üzerine STSG (asla çıplak kemik üzerine değil!) standart uzman rekonstrüksiyonlarıdır.",
            de: "Durchmesser >=20 mm und schlechte Differenzierung (G3) definieren ein High-Risk-cSCC. Leitlinien empfehlen 6–10 mm Sicherheitsabstand oder 3D-MKC bis Galea/Periost sowie eine regionäre Lymphknotensonografie und High-Risk-Nachsorge (alle 3 Monate in Jahr 1–2). Der ~3,5–4,5 cm große Defekt am unelastischen Vertex darf nicht unter Ischämiespannung direkt verschlossen werden; subgaleale Rotationslappen oder STSG auf intaktem Perikranium (niemals auf blankem Knochen) sind Standard."
          },
          citationIds: ["awmf-cscc", "eado-cscc", "pmc-meaike-recon", "pmc-shimizu-graft"]
        },
        {
          id: "mc-mel-calf",
          title: {
            en: "Case 4: Suspected cutaneous melanoma on the posterior calf",
            tr: "Vaka 4: Arka baldırda kutanöz melanom şüphesi",
            de: "Fall 4: Verdacht auf kutanes Melanom an der Wade"
          },
          vignette: {
            en: "A 54-year-old woman notices an enlarging, 1.1 cm, asymmetric dark-brown and black plaque with atypical pigment network and blue-white structures on the posterior calf. No biopsy has been performed yet.",
            tr: "54 yaşında kadın hasta arka baldırda büyüyen, 1,1 cm çapında, asimetrik koyu kahverengi-siyah, dermoskopide atipik pigment ağı ve mavi-beyaz yapılar içeren plak fark ediyor. Henüz biyopsi yapılmamış.",
            de: "Eine 54-jährige Frau bemerkt an der Wade eine wachsende, 1,1 cm große, asymmetrische dunkelbraun-schwarze Plaque mit atypischem Pigmentnetz und blau-weißen Strukturen. Eine Biopsie erfolgte noch nicht."
          },
          marginQuestion: {
            en: "1. Choose the correct initial surgical step:",
            tr: "1. Doğru ilk cerrahi adımı seçin:",
            de: "1. Richtigen ersten chirurgischen Schritt wählen:"
          },
          marginOptions: [
            {
              id: "mel-2mm-long",
              label: {
                en: "Complete diagnostic excisional biopsy with ~2 mm lateral margin into subcutis, oriented longitudinally along the limb axis",
                tr: "Ekstremite aksına paralel (longitudinal) yönde, subkutise uzanan ~2 mm lateral sınırla tam tanısal eksizyonel biyopsi",
                de: "Komplette diagnostische Exzisionsbiopsie mit ~2 mm Abstand bis in die Subkutis, längs zur Extremitätenachse orientiert"
              }
            },
            {
              id: "mel-punch-4",
              label: {
                en: "Single 4 mm punch biopsy from the darkest focus",
                tr: "En koyu odaktan tek bir 4 mm punch biyopsi",
                de: "Einzelne 4-mm-Stanzbiopsie aus dem dunkelsten Areal"
              }
            },
            {
              id: "mel-wide-20",
              label: {
                en: "Immediate 20 mm wide excision before histology to save a second procedure",
                tr: "İkinci işlemi önlemek için histoloji öncesi hemen 20 mm geniş eksizyon",
                de: "Sofortige weite Exzision mit 20 mm Abstand vor Histologie zur Vermeidung eines Zweiteingriffs"
              }
            }
          ],
          correctMarginId: "mel-2mm-long",
          closureQuestion: {
            en: "2. Choose the appropriate closure and post-histology plan:",
            tr: "2. Uygun kapatma ve histoloji sonrası planı seçin:",
            de: "2. Passenden Verschluss und weiteres Vorgehen nach Histologie wählen:"
          },
          closureOptions: [
            {
              id: "mel-linear-defer",
              label: {
                en: "Tension-free longitudinal primary closure (buried dermal + 3-0/4-0 monofilament, remove 10–14 days); plan definitive re-excision (5 / 10 / 20 mm) and SLNB only after Breslow thickness is reported",
                tr: "Gerilimsiz longitudinal primer kapatma (gömülü dermal + 3-0/4-0 monofilaman, 10–14 günde alım); kesin re-eksizyon (5 / 10 / 20 mm) ve SLNB'yi yalnızca Breslow kalınlığı raporlandıktan sonra planlayın",
                de: "Spannungsfreier longitudinaler Primärverschluss (versenkte Dermisnaht + 3-0/4-0 Monofilament, Fadenzug nach 10–14 Tagen); Nachresektion (5 / 10 / 20 mm) und SLNB erst nach Breslow-Befund planen"
              }
            },
            {
              id: "mel-transverse-flap",
              label: {
                en: "Transverse excision closed with a rotational calf flap",
                tr: "Transvers eksizyon ve baldır rotasyon flebiyle kapatma",
                de: "Quere Exzision mit Verschluss über einen Rotationslappen an der Wade"
              }
            },
            {
              id: "mel-shave-secondary",
              label: {
                en: "Deep saucerization left to heal by secondary intention",
                tr: "Derin saucerization yapıp sekonder iyileşmeye bırakma",
                de: "Tiefe Saucerisation mit anschließender Sekundärheilung"
              }
            }
          ],
          correctClosureId: "mel-linear-defer",
          rationale: {
            en: "For a readily excisable suspected melanoma, guidelines require complete excisional biopsy with ~2 mm lateral margin into subcutis so full Breslow thickness and ulceration can be staged accurately. On extremities, orient the ellipse longitudinally to preserve lymphatic pathways and simplify later re-excision. Never take a premature 20 mm margin or rotate a flap before histology (which distorts sentinel lymph-node drainage), and never use partial punch or shave when complete excision is straightforward.",
            tr: "Kolayca eksize edilebilen melanom şüphesinde kılavuzlar, Breslow kalınlığı ve ülserasyonun doğru evrelenmesi için subkutise uzanan ~2 mm lateral sınırla tam eksizyonel biyopsi gerektirir. Ekstremitelerde lenfatik yolları korumak ve olası re-eksizyonu kolaylaştırmak için elipsi longitudinal yönlendirin. Histoloji öncesi 20 mm geniş sınır almayın veya flep çevirmeyin (sentinel lenf nodu drenajını bozar) ve tam eksizyon kolayken kısmi punch ya da shave yapmayın.",
            de: "Bei gut exzidierbarem Melanomverdacht fordern Leitlinien eine komplette Exzisionsbiopsie mit ~2 mm Abstand bis in die Subkutis zur exakten Breslow- und Ulzerationsbestimmung. An Extremitäten erfolgt die Schnittführung längs zur Achse, um Lymphabflusswege und Nachresektion nicht zu kompromittieren. Keine vorzeitige 20-mm-Exzision oder Lappenplastik vor Histologie (stört die Sentinel-Diagnostik) und keine Teilstanze oder Shave-Biopsie."
          },
          citationIds: ["awmf-melanoma", "eado-melanoma", "pmc-alguire"]
        }
      ],
      pitfalls: {
        title: {
          en: "Common Reconstructive Pitfalls",
          tr: "Sık Yapılan Rekonstrüktif Hatalar",
          de: "Häufige Rekonstruktionsfehler"
        },
        items: [
          {
            en: "Placing vertical closure tension near the lower eyelid or nasal ala, producing ectropion or alar rim notching.",
            tr: "Alt göz kapağı veya burun kanadı yakınında dikey kapatma gerilimi oluşturarak ektropiyon veya alar çentiklenmeye yol açmak.",
            de: "Vertikale Verschlussspannung nahe Unterlid oder Nasenflügel mit resultierendem Ektropium oder Flügelretraktion."
          },
          {
            en: "Undermining too deeply over the zygomatic arch, jawline, or posterior cervical triangle, risking permanent motor nerve palsy (CN VII / CN XI).",
            tr: "Zigomatik ark, çene hattı veya arka servikal üçgende fazla derin undermining yaparak kalıcı motor sinir felci (CN VII / CN XI) riski doğurmak.",
            de: "Zu tiefes Unterminieren über Jochbogen, Kieferkante oder hinterem Halsdreieck mit Risiko permanenter motorischer Lähmungen (N. VII / N. XI)."
          },
          {
            en: "Applying a free skin graft onto bare bone, cartilage, or tendon stripped of periosteum, perichondrium, or paratenon.",
            tr: "Periostu, perikondriyumu veya paratenonu soyulmuş çıplak kemik, kıkırdak veya tendon üzerine serbest deri grefti yerleştirmek.",
            de: "Aufbringen eines freien Hauttransplantats auf blanken Knochen, Knorpel oder Sehne ohne intaktes Periost, Perichondrium oder Paratenon."
          }
        ]
      },
      refer: {
        title: {
          en: "When to Refer for Specialist Reconstruction",
          tr: "Uzman Rekonstrüksiyonu İçin Ne Zaman Sevk Edilmeli",
          de: "Wann zur fachärztlichen Rekonstruktion überweisen"
        },
        items: [
          {
            en: "Any defect threatening eyelid, nasal ala, lip vermilion, or helical rim contour; defects exposing bare cartilage, bone, or tendon; scalp defects exceeding tension-free primary closure; and all local flaps or skin grafts beyond supervised outpatient training.",
            tr: "Göz kapağı, burun kanadı, dudak vermilionu veya heliks konturunu tehdit eden tüm defektler; çıplak kıkırdak, kemik veya tendonun açığa çıktığı yaralar; gerilimsiz primer kapatmayı aşan saçlı deri defektleri ve gözetimli poliklinik eğitimini aşan tüm lokal flep/greft olguları.",
            de: "Jeder Defekt mit Gefährdung von Lid, Nasenflügel, Lippenrot oder Helix; Defekte mit freiliegendem Knorpel, Knochen oder Sehne; nicht spannungsfrei verschließbare Kapillitiumdefekte sowie alle Lappenplastiken und Transplantate jenseits der supervidierten Ausbildung."
          }
        ]
      },
      sourceIds: ["awmf-bcc", "eado-bcc", "awmf-cscc", "eado-cscc", "awmf-melanoma", "eado-melanoma", "pmc-myckatyn-nerve", "pmc-nanayakkara-foramina", "pmc-meaike-recon", "pmc-shimizu-graft", "pmc-austin-nasal", "pmc-kang-dogear", "pmc-zou-ellipse", "pmc-alguire"]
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
