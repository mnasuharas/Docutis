/* Visual examples for In Situ Hunter clue cards. Loaded lazily with BASE_SCRIPTS. */
(function () {
  "use strict";

  const CC_BY_4 = Object.freeze({
    name: "CC BY 4.0",
    url: "https://creativecommons.org/licenses/by/4.0/"
  });
  const CC0_1 = Object.freeze({
    name: "CC0 1.0",
    url: "https://creativecommons.org/publicdomain/zero/1.0/"
  });

  const images = Object.freeze({
    "case-33-derm": Object.freeze({
      id: "case-33-derm",
      file: "assets/media/cases/case-33-dermoscopy.jpg",
      width: 360,
      height: 268,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ",
        tr: "Melanoma in situ",
        de: "Melanoma in situ"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "De Giorgi et al., Cancers 2026, Figure 2B",
      sourceUrl: "https://doi.org/10.3390/cancers18142183"
    }),
    "case-34-derm": Object.freeze({
      id: "case-34-derm",
      file: "assets/media/cases/case-34-dermoscopy.jpg",
      width: 360,
      height: 268,
      diagnosisLabel: Object.freeze({
        en: "Lentiginous melanocytic nevus with cytologic atypia (contrast)",
        tr: "Sitolojik atipili lentiginöz melanositik nevüs (karşılaştırma)",
        de: "Lentiginöser melanozytärer Nävus mit zytologischer Atypie (Kontrast)"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "De Giorgi et al., Cancers 2026, Figure 2D",
      sourceUrl: "https://doi.org/10.3390/cancers18142183"
    }),
    "case-37-derm": Object.freeze({
      id: "case-37-derm",
      file: "assets/media/cases/case-37-dermoscopy.jpg",
      width: 382,
      height: 287,
      diagnosisLabel: Object.freeze({
        en: "Lentigo maligna (melanoma in situ)",
        tr: "Lentigo maligna (melanoma in situ)",
        de: "Lentigo maligna (Melanoma in situ)"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Rubegni et al., Diagnostics 2024, Figure 1f",
      sourceUrl: "https://doi.org/10.3390/diagnostics14222571"
    }),
    "case-38-derm": Object.freeze({
      id: "case-38-derm",
      file: "assets/media/cases/case-38-dermoscopy.jpg",
      width: 382,
      height: 287,
      diagnosisLabel: Object.freeze({
        en: "Solar lentigo (contrast)",
        tr: "Solar lentigo (karşılaştırma)",
        de: "Lentigo solaris (Kontrast)"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Rubegni et al., Diagnostics 2024, Figure 1d",
      sourceUrl: "https://doi.org/10.3390/diagnostics14222571"
    }),
    "case-53-clin": Object.freeze({
      id: "case-53-clin",
      file: "assets/media/cases/case-53-clinical.jpg",
      width: 676,
      height: 507,
      diagnosisLabel: Object.freeze({
        en: "Pigmented actinic keratosis (clinical)",
        tr: "Pigmente aktinik keratoz (klinik)",
        de: "Pigmentierte aktinische Keratose (klinisch)"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Rubegni et al., Diagnostics 2024",
      sourceUrl: "https://doi.org/10.3390/diagnostics14222571"
    }),
    "case-53-derm": Object.freeze({
      id: "case-53-derm",
      file: "assets/media/cases/case-53-dermoscopy.jpg",
      width: 673,
      height: 505,
      diagnosisLabel: Object.freeze({
        en: "Pigmented actinic keratosis (contrast)",
        tr: "Pigmente aktinik keratoz (karşılaştırma)",
        de: "Pigmentierte aktinische Keratose (Kontrast)"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Rubegni et al., Diagnostics 2024",
      sourceUrl: "https://doi.org/10.3390/diagnostics14222571"
    }),
    "case-60-derm": Object.freeze({
      id: "case-60-derm",
      file: "assets/media/cases/case-60-dermoscopy.jpg",
      width: 1150,
      height: 1330,
      diagnosisLabel: Object.freeze({
        en: "Lentigo maligna (melanoma in situ)",
        tr: "Lentigo maligna (melanoma in situ)",
        de: "Lentigo maligna (Melanoma in situ)"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Hosseini, Kravvas & Jerkovic Gulin, Life 2026, Figure 2",
      sourceUrl: "https://doi.org/10.3390/life16050863"
    }),
    "ISIC_0010785": Object.freeze({
      id: "ISIC_0010785",
      file: "assets/media/insitu/ISIC_0010785.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ",
        tr: "Melanoma in situ",
        de: "Melanoma in situ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0010785/"
    }),
    "ISIC_0011633": Object.freeze({
      id: "ISIC_0011633",
      file: "assets/media/insitu/ISIC_0011633.jpg",
      width: 720,
      height: 479,
      diagnosisLabel: Object.freeze({
        en: "Lichenoid actinic keratosis (contrast)",
        tr: "Likenoid aktinik keratoz (karşılaştırma)",
        de: "Lichenoide aktinische Keratose (Kontrast)"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0011633/"
    }),
    "ISIC_0022070": Object.freeze({
      id: "ISIC_0022070",
      file: "assets/media/insitu/ISIC_0022070.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ",
        tr: "Melanoma in situ",
        de: "Melanoma in situ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0022070/"
    }),
    "ISIC_0023021": Object.freeze({
      id: "ISIC_0023021",
      file: "assets/media/insitu/ISIC_0023021.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ, lentigo maligna type",
        tr: "Melanoma in situ, lentigo maligna tipi",
        de: "Melanoma in situ, Lentigo-maligna-Typ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0023021/"
    }),
    "ISIC_0024114": Object.freeze({
      id: "ISIC_0024114",
      file: "assets/media/insitu/ISIC_0024114.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Atypical (dysplastic) nevus (contrast)",
        tr: "Atipik (displastik) nevüs (karşılaştırma)",
        de: "Atypischer (dysplastischer) Nävus (Kontrast)"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0024114/"
    }),
    "ISIC_2884038": Object.freeze({
      id: "ISIC_2884038",
      file: "assets/media/insitu/ISIC_2884038.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ, lentigo maligna type",
        tr: "Melanoma in situ, lentigo maligna tipi",
        de: "Melanoma in situ, Lentigo-maligna-Typ"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Memorial Sloan Kettering Cancer Center (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_2884038/"
    }),
    "ISIC_8133350": Object.freeze({
      id: "ISIC_8133350",
      file: "assets/media/insitu/ISIC_8133350.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ",
        tr: "Melanoma in situ",
        de: "Melanoma in situ"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Memorial Sloan Kettering Cancer Center (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_8133350/"
    }),
    "ISIC_8790782": Object.freeze({
      id: "ISIC_8790782",
      file: "assets/media/insitu/ISIC_8790782.jpg",
      width: 720,
      height: 405,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ, superficial spreading type",
        tr: "Melanoma in situ, yüzeyel yayılan tip",
        de: "Melanoma in situ, superfiziell spreitender Typ"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Dept. of Dermatology, Univ. of Athens; A. Stratigos, K. Liopyris (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_8790782/"
    }),
    "ISIC_8806986": Object.freeze({
      id: "ISIC_8806986",
      file: "assets/media/insitu/ISIC_8806986.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ, lentigo maligna type",
        tr: "Melanoma in situ, lentigo maligna tipi",
        de: "Melanoma in situ, Lentigo-maligna-Typ"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Memorial Sloan Kettering Cancer Center (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_8806986/"
    }),
    "ISIC_0021094": Object.freeze({
      id: "ISIC_0021094",
      file: "assets/media/insitu-clues/ISIC_0021094.jpg",
      width: 900,
      height: 675,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ",
        tr: "Melanoma in situ",
        de: "Melanoma in situ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0021094/"
    }),
    "ISIC_0021167": Object.freeze({
      id: "ISIC_0021167",
      file: "assets/media/insitu-clues/ISIC_0021167.jpg",
      width: 900,
      height: 675,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ",
        tr: "Melanoma in situ",
        de: "Melanoma in situ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0021167/"
    }),
    "ISIC_8021816": Object.freeze({
      id: "ISIC_8021816",
      file: "assets/media/insitu-clues/ISIC_8021816.jpg",
      width: 900,
      height: 747,
      diagnosisLabel: Object.freeze({
        en: "Melanoma, NOS",
        tr: "Melanom, NOS",
        de: "Melanom, NOS"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Hospital Italiano de Buenos Aires (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_8021816/"
    }),
    "ISIC_5646747": Object.freeze({
      id: "ISIC_5646747",
      file: "assets/media/insitu-clues/ISIC_5646747.jpg",
      width: 760,
      height: 900,
      diagnosisLabel: Object.freeze({
        en: "Melanoma, NOS",
        tr: "Melanom, NOS",
        de: "Melanom, NOS"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Hospital Italiano de Buenos Aires (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_5646747/"
    }),
    "ISIC_0010207": Object.freeze({
      id: "ISIC_0010207",
      file: "assets/media/insitu-clues/ISIC_0010207.jpg",
      width: 900,
      height: 675,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ, lentigo maligna type",
        tr: "Melanoma in situ, lentigo maligna tipi",
        de: "Melanoma in situ, Lentigo-maligna-Typ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0010207/"
    }),
    "ISIC_0010067": Object.freeze({
      id: "ISIC_0010067",
      file: "assets/media/insitu-clues/ISIC_0010067.jpg",
      width: 900,
      height: 675,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ, lentigo maligna type",
        tr: "Melanoma in situ, lentigo maligna tipi",
        de: "Melanoma in situ, Lentigo-maligna-Typ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0010067/"
    }),
    "ISIC_0010036": Object.freeze({
      id: "ISIC_0010036",
      file: "assets/media/insitu-clues/ISIC_0010036.jpg",
      width: 900,
      height: 675,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ, lentigo maligna type",
        tr: "Melanoma in situ, lentigo maligna tipi",
        de: "Melanoma in situ, Lentigo-maligna-Typ"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0010036/"
    }),
    "PMC3663390_fig1": Object.freeze({
      id: "PMC3663390_fig1",
      file: "assets/media/insitu-clues/PMC3663390_fig1.jpg",
      width: 800,
      height: 592,
      diagnosisLabel: Object.freeze({
        en: "Back overview: benign nevi (1, 2, 4) and outlier melanoma in situ (3)",
        tr: "Sırt genel görünüm: benign nevüsler (1, 2, 4) ve aykırı melanoma in situ (3)",
        de: "Rückenübersicht: benigne Nävi (1, 2, 4) und Ausreißer-Melanoma-in-situ (3)"
      }),
      confirmType: "histopathology (lesion 3)",
      license: CC_BY_4,
      attribution: "Inskip M et al., Dermatol Pract Concept 2013, Figure 1",
      sourceUrl: "https://doi.org/10.5826/dpc.0302a09"
    }),
    "PMC3663390_fig2": Object.freeze({
      id: "PMC3663390_fig2",
      file: "assets/media/insitu-clues/PMC3663390_fig2.jpg",
      width: 668,
      height: 187,
      diagnosisLabel: Object.freeze({
        en: "Same patient: three benign signature nevi (A, B, C)",
        tr: "Aynı hasta: üç benign imza nevüs (A, B, C)",
        de: "Derselbe Patient: drei benigne Signatur-Nävi (A, B, C)"
      }),
      confirmType: "clinical & dermoscopic comparison",
      license: CC_BY_4,
      attribution: "Inskip M et al., Dermatol Pract Concept 2013, Figure 2",
      sourceUrl: "https://doi.org/10.5826/dpc.0302a09"
    }),
    "PMC3663390_fig3": Object.freeze({
      id: "PMC3663390_fig3",
      file: "assets/media/insitu-clues/PMC3663390_fig3.jpg",
      width: 800,
      height: 617,
      diagnosisLabel: Object.freeze({
        en: "Melanoma in situ (lesion 3, dermoscopic ugly duckling)",
        tr: "Melanoma in situ (lezyon 3, dermoskopik çirkin ördek yavrusu)",
        de: "Melanoma in situ (Läsion 3, dermatoskopisches hässliches Entlein)"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Inskip M et al., Dermatol Pract Concept 2013, Figure 3",
      sourceUrl: "https://doi.org/10.5826/dpc.0302a09"
    }),
    "PMC4230257_seq1": Object.freeze({
      id: "PMC4230257_seq1",
      file: "assets/media/insitu-clues/PMC4230257_seq1.jpg",
      width: 800,
      height: 248,
      diagnosisLabel: Object.freeze({
        en: "Sequential dermoscopy: melanoma detected at follow-up",
        tr: "Ardışık dermoskopi: takipte saptanan melanom",
        de: "Sequenzielle Dermatoskopie: im Verlauf erkanntes Melanom"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Salerni G et al., Dermatol Pract Concept 2014, Figure 3 (row 1)",
      sourceUrl: "https://doi.org/10.5826/dpc.0404a07"
    }),
    "PMC4230257_seq4": Object.freeze({
      id: "PMC4230257_seq4",
      file: "assets/media/insitu-clues/PMC4230257_seq4.jpg",
      width: 800,
      height: 318,
      diagnosisLabel: Object.freeze({
        en: "Sequential dermoscopy: asymmetric growth over 5 months",
        tr: "Ardışık dermoskopi: 5 ayda asimetrik büyüme",
        de: "Sequenzielle Dermatoskopie: asymmetrisches Wachstum über 5 Monate"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Salerni G et al., Dermatol Pract Concept 2014, Figure 3 (row 4)",
      sourceUrl: "https://doi.org/10.5826/dpc.0404a07"
    }),
    "ISIC_0023861": Object.freeze({
      id: "ISIC_0023861",
      file: "assets/media/insitu/ISIC_0023861.jpg",
      width: 720,
      height: 598,
      diagnosisLabel: Object.freeze({
        en: "Solar or actinic keratosis",
        tr: "Solar veya aktinik keratoz",
        de: "Solare bzw. aktinische Keratose"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0023861/"
    }),
    "ISIC_0717152": Object.freeze({
      id: "ISIC_0717152",
      file: "assets/media/insitu/ISIC_0717152.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Solar or actinic keratosis",
        tr: "Solar veya aktinik keratoz",
        de: "Solare bzw. aktinische Keratose"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Memorial Sloan Kettering Cancer Center (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0717152/"
    }),
    "ISIC_0011609": Object.freeze({
      id: "ISIC_0011609",
      file: "assets/media/insitu/ISIC_0011609.jpg",
      width: 720,
      height: 478,
      diagnosisLabel: Object.freeze({
        en: "Solar or actinic keratosis",
        tr: "Solar veya aktinik keratoz",
        de: "Solare bzw. aktinische Keratose"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0011609/"
    }),
    "ISIC_0023729": Object.freeze({
      id: "ISIC_0023729",
      file: "assets/media/insitu/ISIC_0023729.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Actinic keratosis, lichenoid",
        tr: "Likenoid aktinik keratoz",
        de: "Lichenoide aktinische Keratose"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0023729/"
    }),
    "ISIC_0021715": Object.freeze({
      id: "ISIC_0021715",
      file: "assets/media/insitu/ISIC_0021715.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Actinic keratosis, lichenoid",
        tr: "Likenoid aktinik keratoz",
        de: "Lichenoide aktinische Keratose"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0021715/"
    }),
    "ISIC_9152603": Object.freeze({
      id: "ISIC_9152603",
      file: "assets/media/insitu/ISIC_9152603.jpg",
      width: 720,
      height: 480,
      diagnosisLabel: Object.freeze({
        en: "Solar lentigo",
        tr: "Solar lentigo",
        de: "Lentigo solaris"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Memorial Sloan Kettering Cancer Center (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_9152603/"
    }),
    "ISIC_4320764": Object.freeze({
      id: "ISIC_4320764",
      file: "assets/media/insitu/ISIC_4320764.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Solar lentigo",
        tr: "Solar lentigo",
        de: "Lentigo solaris"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Memorial Sloan Kettering Cancer Center (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_4320764/"
    }),
    "ISIC_4889696": Object.freeze({
      id: "ISIC_4889696",
      file: "assets/media/insitu/ISIC_4889696.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Seborrheic keratosis, clonal type",
        tr: "Seboreik keratoz, klonal tip",
        de: "Seborrhoische Keratose, klonaler Typ"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Dr. Cristian Navarrete et al. (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_4889696/"
    }),
    "ISIC_0022815": Object.freeze({
      id: "ISIC_0022815",
      file: "assets/media/insitu/ISIC_0022815.jpg",
      width: 720,
      height: 720,
      diagnosisLabel: Object.freeze({
        en: "Seborrheic keratosis",
        tr: "Seboreik keratoz",
        de: "Seborrhoische Keratose"
      }),
      confirmType: "histopathology",
      license: CC0_1,
      attribution: "Anonymous (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_0022815/"
    }),
    "ISIC_1327512": Object.freeze({
      id: "ISIC_1327512",
      file: "assets/media/insitu/ISIC_1327512.jpg",
      width: 720,
      height: 540,
      diagnosisLabel: Object.freeze({
        en: "Seborrheic keratosis",
        tr: "Seboreik keratoz",
        de: "Seborrhoische Keratose"
      }),
      confirmType: "histopathology",
      license: CC_BY_4,
      attribution: "Memorial Sloan Kettering Cancer Center (ISIC Archive)",
      sourceUrl: "https://api.isic-archive.com/images/ISIC_1327512/"
    })
  });

  const clues = Object.freeze({
    "focal-atypical-network": Object.freeze({
      items: Object.freeze([
        {
          imageId: "case-33-derm",
          role: "example",
          caption: {
            en: "Melanoma in situ: focal thickened, irregular dark lines in the lower-left and central network.",
            tr: "Melanoma in situ: sol alt ve merkezde fokal kalınlaşmış, düzensiz koyu ağ çizgileri.",
            de: "Melanoma in situ: fokal verdickte, unregelmäßige dunkle Netzlinien links unten und zentral."
          },
          markers: [{ type: "circle", cx: 42, cy: 58, r: 16 }]
        },
        {
          imageId: "ISIC_0010785",
          role: "example",
          caption: {
            en: "Melanoma in situ: asymmetric darker patch with broadened network holes in one quadrant.",
            tr: "Melanoma in situ: tek kadranda koyulaşmış ve delikleri genişlemiş asimetrik ağ odağı.",
            de: "Melanoma in situ: asymmetrischer dunkler Fokus mit erweiterten Netzmaschen in einem Quadranten."
          },
          markers: [{ type: "circle", cx: 54, cy: 42, r: 18 }]
        },
        {
          imageId: "case-34-derm",
          role: "contrast",
          caption: {
            en: "Contrast (atypical nevus): irregular network overall, but without a sharp, dark melanoma-like focal abrupt cutoff.",
            tr: "Karşılaştırma (atipik nevüs): yer yer düzensiz ağ görülse de keskin koyu melanom odağı belirgin değil.",
            de: "Kontrast (atypischer Nävus): insgesamt unruhiges Netz, jedoch ohne scharf abgesetzten dunklen Fokus."
          }
        }
      ])
    }),

    "peripheral-dots-globules": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_8790782",
          role: "example",
          caption: {
            en: "Melanoma in situ: uneven black/brown dots clustered along one peripheral edge.",
            tr: "Melanoma in situ: tek bir periferik kenar boyunca kümelenen düzensiz siyah/kahverengi noktalar.",
            de: "Melanoma in situ: ungleiche schwarz-braune Punkte entlang eines einzelnen Randabschnitts."
          },
          markers: [{ type: "circle", cx: 74, cy: 52, r: 12 }]
        },
        {
          imageId: "PMC3663390_fig3",
          role: "example",
          caption: {
            en: "Melanoma in situ: focal peripheral radial lines and dark projections along the upper-right border.",
            tr: "Melanoma in situ: sağ üst kenarda fokal periferik ışınsal çizgiler ve koyu uzantılar.",
            de: "Melanoma in situ: fokale periphere radiäre Linien und dunkle Ausläufer am oberen rechten Rand."
          },
          markers: [{ type: "circle", cx: 66, cy: 38, r: 16 }]
        },
        {
          imageId: "ISIC_0024114",
          role: "contrast",
          caption: {
            en: "Contrast (atypical nevus): scattered central globules without focal peripheral melanoma clumping.",
            tr: "Karşılaştırma (atipik nevüs): fokal periferik kümelenme olmadan dağınık santral globüller.",
            de: "Kontrast (atypischer Nävus): verstreute zentrale Schollen ohne fokale periphere Klumpung."
          }
        }
      ])
    }),

    "regression": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_8790782",
          role: "example",
          caption: {
            en: "Melanoma in situ: extensive grey-blue peppering granules across the central regression zone.",
            tr: "Melanoma in situ: santral regresyon alanında yaygın gri-mavi biber serpilmesi granülleri.",
            de: "Melanoma in situ: ausgedehnte graublaue Pfefferkorn-Granula in der zentralen Regressionszone."
          },
          markers: [{ type: "circle", cx: 46, cy: 52, r: 20 }]
        },
        {
          imageId: "ISIC_0022070",
          role: "example",
          caption: {
            en: "Melanoma in situ: grey-blue dots paired with a pale pink-white regression area.",
            tr: "Melanoma in situ: soluk pembe-beyaz regresyon alanına eşlik eden gri-mavi noktalar.",
            de: "Melanoma in situ: graublaue Punkte neben einem blass rosa-weißen Regressionsareal."
          },
          markers: [{ type: "circle", cx: 52, cy: 48, r: 18 }]
        },
        {
          imageId: "ISIC_0021094",
          role: "example",
          caption: {
            en: "Melanoma in situ: bright white scar-like regression zone beside residual brown pigment.",
            tr: "Melanoma in situ: kalıntı kahverengi pigment yanında parlak beyaz skar benzeri regresyon alanı.",
            de: "Melanoma in situ: helles narbenartiges weißes Regressionsareal neben verbliebenem braunem Pigment."
          },
          markers: [{ type: "circle", cx: 60, cy: 58, r: 16 }]
        }
      ])
    }),

    "white-lines": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_0021167",
          role: "example",
          caption: {
            en: "Melanoma in situ (polarized): short shiny white lines intersecting on a pink-brown background.",
            tr: "Melanoma in situ (polarize): pembe-kahverengi zeminde kısa parlak beyaz çizgiler.",
            de: "Melanoma in situ (polarisiert): kurze glänzende weiße Linien auf rosa-braunem Grund."
          },
          markers: [{ type: "circle", cx: 65, cy: 58, r: 14 }]
        },
        {
          imageId: "ISIC_8021816",
          role: "example",
          caption: {
            en: "Melanoma (polarized): prominent orthogonal shiny white lines across the central pink zone.",
            tr: "Melanom (polarize): santral pembe alanda belirgin dik kesişen parlak beyaz çizgiler.",
            de: "Melanom (polarisiert): markante orthogonale glänzende weiße Linien im zentralen rosa Areal."
          },
          markers: [{ type: "circle", cx: 56, cy: 44, r: 16 }]
        },
        {
          imageId: "ISIC_5646747",
          role: "example",
          caption: {
            en: "Melanoma (polarized): bright white streaks embedded in an asymmetric pink-brown plaque.",
            tr: "Melanom (polarize): asimetrik pembe-kahverengi plakta parlak beyaz çizgilenmeler.",
            de: "Melanom (polarisiert): helle weiße Streifen in einer asymmetrischen rosa-braunen Plaque."
          },
          markers: [{ type: "circle", cx: 56, cy: 40, r: 14 }]
        }
      ])
    }),

    "asymmetry-multicomponent": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_8806986",
          role: "example",
          caption: {
            en: "Melanoma in situ: chaotic mix of pink, brown, structureless areas, and focal dark granules.",
            tr: "Melanoma in situ: pembe, kahverengi, yapısız alanlar ve fokal koyu granüllerin kaotik birleşimi.",
            de: "Melanoma in situ: chaotische Mischung aus Rosa, Braun, strukturlosen Zonen und dunklen Granula."
          }
        },
        {
          imageId: "ISIC_5646747",
          role: "example",
          caption: {
            en: "Melanoma: multiple colors (pink, light brown, dark brown/black) in an asymmetric distribution.",
            tr: "Melanom: asimetrik dağılımlı çoklu renkler (pembe, açık kahve, koyu kahve/siyah).",
            de: "Melanom: mehrere Farben (Rosa, Hellbraun, Dunkelbraun/Schwarz) in asymmetrischer Verteilung."
          }
        },
        {
          imageId: "ISIC_0024114",
          role: "contrast",
          caption: {
            en: "Contrast (atypical nevus): slightly irregular border, but fewer competing colours and lower chaos.",
            tr: "Karşılaştırma (atipik nevüs): hafif düzensiz sınır, ancak daha az renk ve daha düşük yapısal kaos.",
            de: "Kontrast (atypischer Nävus): leicht unregelmäßiger Rand, aber weniger konkurrierende Farben und Strukturen."
          }
        }
      ])
    }),

    "ugly-duckling": Object.freeze({
      items: Object.freeze([
        {
          imageId: "PMC3663390_fig1",
          role: "overview",
          caption: {
            en: "Clinical back overview: lesion 3 stands out darker than the patient's other nevi (1, 2, 4).",
            tr: "Sırt klinik görünümü: 3 numaralı lezyon hastanın diğer nevüslerinden (1, 2, 4) daha koyu aykırıdır.",
            de: "Klinische Rückenübersicht: Läsion 3 hebt sich dunkler von den übrigen Nävi (1, 2, 4) ab."
          },
          markers: [{ type: "circle", cx: 54, cy: 48, r: 7 }]
        },
        {
          imageId: "PMC3663390_fig2",
          role: "contrast",
          caption: {
            en: "Same patient's benign signature nevi (A, B, C): uniform structureless tan pattern with curved vessels.",
            tr: "Aynı hastanın benign imza nevüsleri (A, B, C): tekdüze yapısız açık kahve patern ve kıvrımlı damarlar.",
            de: "Benigne Signatur-Nävi desselben Patienten (A, B, C): einheitliches strukturloses Muster mit gebogenen Gefäßen."
          }
        },
        {
          imageId: "PMC3663390_fig3",
          role: "example",
          caption: {
            en: "Lesion 3 dermoscopy (melanoma in situ): peripheral radial lines break the patient's benign pattern.",
            tr: "Lezyon 3 dermoskopisi (melanoma in situ): periferik ışınsal çizgiler hastanın benign paternini bozar.",
            de: "Dermatoskopie Läsion 3 (Melanoma in situ): periphere radiäre Linien durchbrechen das benigne Muster."
          }
        }
      ])
    }),

    "change-over-time": Object.freeze({
      items: Object.freeze([
        {
          imageId: "PMC4230257_seq1",
          role: "sequential",
          caption: {
            en: "Sequential dermoscopy (10.9.2012 → 7/12/2013): asymmetric enlargement and new peripheral network.",
            tr: "Ardışık dermoskopi (10.9.2012 → 7/12/2013): asimetrik büyüme ve yeni periferik ağ gelişimi.",
            de: "Sequenzielle Dermatoskopie (10.9.2012 → 7/12/2013): asymmetrische Größenzunahme und neues Randnetz."
          }
        },
        {
          imageId: "PMC4230257_seq4",
          role: "sequential",
          caption: {
            en: "Sequential dermoscopy (29.3.2012 → 10.9.2012): rapid asymmetric expansion and focal darkening over 5 months.",
            tr: "Ardışık dermoskopi (29.3.2012 → 10.9.2012): 5 ayda hızlı asimetrik genişleme ve fokal koyulaşma.",
            de: "Sequenzielle Dermatoskopie (29.3.2012 → 10.9.2012): rasche asymmetrische Ausbreitung und fokale Verdunklung."
          }
        }
      ])
    }),

    "changing-lesion-adult": Object.freeze({
      note: Object.freeze({
        en: "Clinical history clue: a single static photograph cannot show patient-reported onset or growth after age 40–50. The sequential pairs below illustrate what clinically relevant change looks like when documented over months.",
        tr: "Klinik öykü ipucu: 40–50 yaş sonrası yeni çıkma veya büyüme öyküsü tek bir statik fotoğrafla gösterilemez. Aşağıdaki ardışık görüntüler aylar içindeki anlamlı değişimi örnekler.",
        de: "Anamnese-Hinweis: Ein einzelnes statisches Foto kann das patientenberichtete Neuauftreten oder Wachstum ab 40–50 Jahren nicht abbilden. Die Verlaufsbilder zeigen, wie relevante Veränderung über Monate aussieht."
      }),
      items: Object.freeze([
        {
          imageId: "PMC4230257_seq4",
          role: "sequential",
          caption: {
            en: "Example of documented change (29.3.2012 → 10.9.2012): asymmetric growth prompting excision.",
            tr: "Belgelenmiş değişim örneği (29.3.2012 → 10.9.2012): eksizyon gerektiren asimetrik büyüme.",
            de: "Beispiel dokumentierter Veränderung (29.3.2012 → 10.9.2012): asymmetrisches Wachstum als Exzisionsgrund."
          }
        },
        {
          imageId: "PMC4230257_seq1",
          role: "sequential",
          caption: {
            en: "Subtle early evolution (10.9.2012 → 7/12/2013): even slow expansion in an adult warrants biopsy.",
            tr: "İnce erken evrim (10.9.2012 → 7/12/2013): erişkinde yavaş genişleme bile biyopsi gerektirir.",
            de: "Subtile frühe Evolution (10.9.2012 → 7/12/2013): auch langsame Ausdehnung im Erwachsenenalter rechtfertigt Biopsie."
          }
        }
      ])
    }),

    "asymmetric-follicular-openings": Object.freeze({
      items: Object.freeze([
        {
          imageId: "case-37-derm",
          role: "example",
          caption: {
            en: "Lentigo maligna: dark brown/grey pigment hugging only one side of several pale follicular openings.",
            tr: "Lentigo maligna: soluk folikül ağızlarının yalnızca bir tarafını saran koyu kahve/gri pigment.",
            de: "Lentigo maligna: dunkelbraun-graues Pigment, das einzelne blasse Follikelöffnungen einseitig umgreift."
          },
          markers: [{ type: "circle", cx: 50, cy: 48, r: 18 }]
        },
        {
          imageId: "ISIC_0023021",
          role: "example",
          caption: {
            en: "Melanoma in situ (LM type): eccentric crescents of pigment around facial hair follicles.",
            tr: "Melanoma in situ (LM tipi): yüz kıl folikülleri çevresinde eksantrik pigment hilalleri.",
            de: "Melanoma in situ (LM-Typ): exzentrische Pigment-Halbmonde um faziale Haarfollikel."
          },
          markers: [{ type: "circle", cx: 48, cy: 50, r: 18 }]
        },
        {
          imageId: "case-38-derm",
          role: "contrast",
          caption: {
            en: "Contrast (solar lentigo): uniform orange-brown background with crisp, symmetric pale openings.",
            tr: "Karşılaştırma (solar lentigo): düzgün turuncu-kahve zeminde keskin ve simetrik soluk açıklıklar.",
            de: "Kontrast (Lentigo solaris): gleichmäßiger orange-brauner Hintergrund mit symmetrischen blassen Öffnungen."
          }
        }
      ])
    }),

    "grey-dots-circles": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_0023021",
          role: "example",
          caption: {
            en: "Melanoma in situ (LM type): fine slate-grey dots and partial circles clustered around follicles.",
            tr: "Melanoma in situ (LM tipi): foliküller çevresinde ince arduvaz grisi noktalar ve yarım halkalar.",
            de: "Melanoma in situ (LM-Typ): feine schiefergraue Punkte und Teilkreise um Follikel gruppiert."
          },
          markers: [{ type: "circle", cx: 48, cy: 50, r: 18 }]
        },
        {
          imageId: "ISIC_2884038",
          role: "example",
          caption: {
            en: "Melanoma in situ (LM type): focal grey dots forming incomplete rings on sun-damaged facial skin.",
            tr: "Melanoma in situ (LM tipi): güneş hasarlı yüz derisinde tam olmayan halkalar yapan fokal gri noktalar.",
            de: "Melanoma in situ (LM-Typ): fokale graue Punkte als unvollständige Ringe auf sonnengeschädigter Haut."
          },
          markers: [{ type: "circle", cx: 50, cy: 48, r: 18 }]
        },
        {
          imageId: "ISIC_0011633",
          role: "contrast",
          caption: {
            en: "Contrast (lichenoid actinic keratosis): coarse, evenly distributed grey dots across the whole field.",
            tr: "Karşılaştırma (likenoid aktinik keratoz): tüm alana eşit dağılmış kaba gri noktalar.",
            de: "Kontrast (lichenoide aktinische Keratose): grobe, gleichmäßig über das gesamte Feld verteilte graue Punkte."
          }
        }
      ])
    }),

    "annular-granular": Object.freeze({
      items: Object.freeze([
        {
          imageId: "case-60-derm",
          role: "example",
          caption: {
            en: "Lentigo maligna: grey-brown granules ringing pale follicular ostia in an annular-granular pattern.",
            tr: "Lentigo maligna: soluk folikül ağızlarını halka şeklinde saran anüler-granüler gri-kahve noktalar.",
            de: "Lentigo maligna: graubraune Granula, die blasse Follikelostien anulär-granulär umringen."
          },
          markers: [{ type: "circle", cx: 52, cy: 52, r: 18 }]
        },
        {
          imageId: "ISIC_2884038",
          role: "example",
          caption: {
            en: "Melanoma in situ (LM type): coalescing perifollicular dots forming granular collars.",
            tr: "Melanoma in situ (LM tipi): perifoliküler noktaların birleşerek granüler yakalıklar oluşturması.",
            de: "Melanoma in situ (LM-Typ): konfluierende perifollikuläre Punkte als granuläre Kragen."
          },
          markers: [{ type: "circle", cx: 50, cy: 48, r: 18 }]
        },
        {
          imageId: "ISIC_0011633",
          role: "contrast",
          caption: {
            en: "Contrast (lichenoid actinic keratosis): similar grey stippling can mimic LM — clinical context and biopsy decide.",
            tr: "Karşılaştırma (likenoid aktinik keratoz): benzer gri noktalanma LM'yi taklit edebilir; klinik ve biyopsi belirleyicidir.",
            de: "Kontrast (lichenoide aktinische Keratose): ähnliche graue Tüpfelung kann eine LM imitieren; Klinik und Biopsie entscheiden."
          }
        }
      ])
    }),

    "angulated-lines-polygons": Object.freeze({
      items: Object.freeze([
        {
          imageId: "case-37-derm",
          role: "example",
          caption: {
            en: "Lentigo maligna: straight dark segments meeting at sharp angles between follicles.",
            tr: "Lentigo maligna: foliküller arasında keskin açılarla birleşen düz koyu çizgi segmentleri.",
            de: "Lentigo maligna: gerade dunkle Segmente, die zwischen den Follikeln spitzwinklig zusammentreffen."
          },
          markers: [{ type: "circle", cx: 50, cy: 48, r: 18 }]
        },
        {
          imageId: "case-60-derm",
          role: "example",
          caption: {
            en: "Lentigo maligna: interconnected angulated lines outlining polygonal spaces.",
            tr: "Lentigo maligna: poligonal boşlukları çevreleyen birbirine bağlı açılı çizgiler.",
            de: "Lentigo maligna: miteinander verbundene gewinkelte Linien um polygonale Felder."
          },
          markers: [{ type: "circle", cx: 52, cy: 52, r: 18 }]
        },
        {
          imageId: "ISIC_0010207",
          role: "example",
          caption: {
            en: "Melanoma in situ (LM type): linear dark zig-zag lines linking adjacent follicular openings.",
            tr: "Melanoma in situ (LM tipi): komşu folikül ağızlarını birleştiren çizgisel koyu zikzak hatlar.",
            de: "Melanoma in situ (LM-Typ): lineare dunkle Zickzacklinien zwischen benachbarten Follikelöffnungen."
          },
          markers: [{ type: "circle", cx: 50, cy: 52, r: 14 }]
        }
      ])
    }),

    "rhomboidal-structures": Object.freeze({
      items: Object.freeze([
        {
          imageId: "case-60-derm",
          role: "example",
          caption: {
            en: "Lentigo maligna: dark brown/grey rhomboids enclosing pale hair follicles.",
            tr: "Lentigo maligna: soluk kıl foliküllerini çevreleyen koyu kahve/gri eşkenar dörtgen yapılar.",
            de: "Lentigo maligna: dunkelbraun-graue Rhomboide, die blasse Haarfollikel einrahmen."
          },
          markers: [{ type: "circle", cx: 52, cy: 52, r: 18 }]
        },
        {
          imageId: "case-37-derm",
          role: "example",
          caption: {
            en: "Lentigo maligna: thickened dark bands forming rhomboidal polygons around ostia.",
            tr: "Lentigo maligna: folikül ostiumları çevresinde romboidal poligonlar oluşturan kalın koyu bantlar.",
            de: "Lentigo maligna: verdickte dunkle Bänder als rhomboidale Polygone um die Ostien."
          },
          markers: [{ type: "circle", cx: 50, cy: 48, r: 18 }]
        },
        {
          imageId: "case-53-derm",
          role: "contrast",
          caption: {
            en: "Contrast (pigmented actinic keratosis): pale follicles on a uniform brown pseudonetwork without dark rhomboids.",
            tr: "Karşılaştırma (pigmente aktinik keratoz): koyu romboid olmadan homojen kahverengi psödo-ağda soluk foliküller.",
            de: "Kontrast (pigmentierte aktinische Keratose): blasse Follikel in homogenem braunem Pseudonetz ohne dunkle Rhomboide."
          }
        }
      ])
    }),

    "obliterated-follicles": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_8133350",
          role: "example",
          caption: {
            en: "Melanoma in situ: dense dark structureless blotch completely obscuring underlying follicular openings.",
            tr: "Melanoma in situ: alttaki folikül ağızlarını tamamen kapatan yoğun koyu yapısız leke.",
            de: "Melanoma in situ: dichter dunkler strukturloser Fleck, der die Follikelöffnungen vollständig verdeckt."
          },
          markers: [{ type: "circle", cx: 50, cy: 50, r: 16 }]
        },
        {
          imageId: "ISIC_0010067",
          role: "example",
          caption: {
            en: "Melanoma in situ (LM type): focal dark homogeneous zone obliterating normal follicle openings on the right.",
            tr: "Melanoma in situ (LM tipi): sağda normal folikül ağızlarını silen fokal koyu homojen alan.",
            de: "Melanoma in situ (LM-Typ): fokales dunkles homogenes Areal rechts mit Verlegung der Follikelöffnungen."
          },
          markers: [{ type: "circle", cx: 57, cy: 57, r: 14 }]
        },
        {
          imageId: "ISIC_0010036",
          role: "example",
          caption: {
            en: "Melanoma in situ (LM type): confluent brown-grey structureless area where pale ostia disappear.",
            tr: "Melanoma in situ (LM tipi): soluk ostiumların kaybolduğu birleşen kahve-gri yapısız alan.",
            de: "Melanoma in situ (LM-Typ): konfluierendes braun-graues strukturloses Areal mit Verlust der blassen Ostien."
          },
          markers: [{ type: "circle", cx: 52, cy: 52, r: 18 }]
        }
      ])
    })
  });

  const inverse = Object.freeze({
    "pigmented-ak": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_0023861",
          role: "example",
          caption: {
            en: "Actinic keratosis: prominent white circles around follicular openings within a tan pseudonetwork.",
            tr: "Aktinik keratoz: açık kahve psödo-ağ içinde folikül ağızlarını çevreleyen belirgin beyaz halkalar.",
            de: "Aktinische Keratose: deutliche weiße Kreise um Follikelöffnungen in einem hellbraunen Pseudonetz."
          },
          markers: [{ type: "circle", cx: 40, cy: 48, r: 16 }]
        },
        {
          imageId: "ISIC_0717152",
          role: "example",
          caption: {
            en: "Actinic keratosis: red strawberry-like background erythema with patchy brown pigment.",
            tr: "Aktinik keratoz: yamalı kahverengi pigmentin eşlik ettiği kırmızı çilek benzeri zemin eritemi.",
            de: "Aktinische Keratose: rotes erdbeerartiges Hintergrunderythem mit fleckigem braunem Pigment."
          },
          markers: [{ type: "circle", cx: 48, cy: 48, r: 18 }]
        },
        {
          imageId: "ISIC_0023729",
          role: "example",
          caption: {
            en: "Actinic keratosis (lichenoid): central white surface scales on an erythematous base.",
            tr: "Aktinik keratoz (likenoid): eritemli zeminde santral beyaz yüzey skuamları.",
            de: "Aktinische Keratose (lichenoid): zentrale weiße Oberflächenschuppen auf erythematösem Grund."
          },
          markers: [{ type: "circle", cx: 48, cy: 62, r: 14 }]
        },
        {
          imageId: "ISIC_0011609",
          role: "example",
          caption: {
            en: "Actinic keratosis: inner grey-brown halo around ostia with red background and fine scale.",
            tr: "Aktinik keratoz: kırmızı zemin ve ince skuam ile birlikte ostium çevresinde iç gri-kahve halo.",
            de: "Aktinische Keratose: innerer grau-brauner Halo um die Ostien bei rotem Grund und feiner Schuppung."
          },
          markers: [{ type: "circle", cx: 46, cy: 52, r: 16 }]
        },
        {
          imageId: "case-53-clin",
          role: "clinical",
          caption: {
            en: "Clinical view (pigmented AK): ill-defined flat brown macule on sun-damaged cheek skin.",
            tr: "Klinik görünüm (pigmente AK): güneş hasarlı yanak derisinde belirsiz sınırlı düz kahverengi makül.",
            de: "Klinisches Bild (pigmentierte AK): unscharf begrenzte flache braune Makula auf sonnengeschädigter Wange."
          }
        }
      ]),
      compare: Object.freeze({
        mimic: {
          imageId: "ISIC_0023861",
          caption: {
            en: "Pigmented AK: white circles, red erythema and symmetric ostia favour AK.",
            tr: "Pigmente AK: beyaz halkalar, kırmızı eritem ve simetrik ostiumlar AK lehinedir.",
            de: "Pigmentierte AK: weiße Kreise, rotes Erythem und symmetrische Ostien sprechen für AK."
          }
        },
        lm: {
          imageId: "case-60-derm",
          caption: {
            en: "Lentigo maligna: asymmetric dark follicular rims, grey granules and rhomboids.",
            tr: "Lentigo maligna: asimetrik koyu folikül kenarları, gri granüller ve romboid yapılar.",
            de: "Lentigo maligna: asymmetrische dunkle Follikelsäume, graue Granula und Rhomboide."
          }
        }
      })
    }),

    "solar-lentigo-flat-sk": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_9152603",
          role: "example",
          caption: {
            en: "Solar lentigo: sharply demarcated, scalloped ('moth-eaten') border with uniform light-brown pigment.",
            tr: "Solar lentigo: homojen açık kahve pigmentli, keskin ve oyuntulu ('güve yeniği') sınır.",
            de: "Lentigo solaris: scharf begrenzter, bogig eingekerbter ('mottenfraßartiger') Rand mit homogenem Hellbraun."
          },
          markers: [{ type: "circle", cx: 49, cy: 54, r: 13 }]
        },
        {
          imageId: "ISIC_4889696",
          role: "example",
          caption: {
            en: "Flat/clonal seborrheic keratosis: fingerprint-like parallel tan ridges and sharp demarcation.",
            tr: "Düz/klonal seboreik keratoz: parmak izi benzeri paralel açık kahve sırtlar ve keskin sınır.",
            de: "Flache/klonale seborrhoische Keratose: fingerabdruckartige parallele Leisten und scharfe Begrenzung."
          },
          markers: [{ type: "circle", cx: 22, cy: 44, r: 16 }]
        },
        {
          imageId: "ISIC_0022815",
          role: "example",
          caption: {
            en: "Seborrheic keratosis: bright white-yellow milia-like cysts within a sharply bordered brown plaque.",
            tr: "Seboreik keratoz: keskin sınırlı kahverengi plakta parlak beyaz-sarı milia benzeri kistler.",
            de: "Seborrhoische Keratose: helle weiß-gelbe milienartige Zysten in einer scharf begrenzten braunen Plaque."
          },
          markers: [{ type: "circle", cx: 48, cy: 54, r: 16 }]
        },
        {
          imageId: "ISIC_1327512",
          role: "example",
          caption: {
            en: "Seborrheic keratosis: comedo-like openings (dark keratotic plugs) and well-demarcated border.",
            tr: "Seboreik keratoz: komedon benzeri açıklıklar (koyu keratotik tıkaçlar) ve belirgin sınır.",
            de: "Seborrhoische Keratose: komedonenartige Öffnungen (dunkle Hornpfröpfe) und scharfer Rand."
          },
          markers: [{ type: "circle", cx: 45, cy: 65, r: 14 }]
        }
      ]),
      compare: Object.freeze({
        mimic: {
          imageId: "ISIC_4320764",
          caption: {
            en: "Solar lentigo: sharp scalloped border and uniform tan pseudonetwork without grey dots.",
            tr: "Solar lentigo: gri nokta olmadan keskin oyuntulu sınır ve homojen açık kahve psödo-ağ.",
            de: "Lentigo solaris: scharfer bogiger Rand und gleichmäßiges hellbraunes Pseudonetz ohne graue Punkte."
          }
        },
        lm: {
          imageId: "ISIC_0023021",
          caption: {
            en: "Lentigo maligna: blurred border with eccentric dark crescents and slate-grey dots.",
            tr: "Lentigo maligna: belirsiz sınır, eksantrik koyu hilaller ve arduvaz grisi noktalar.",
            de: "Lentigo maligna: unscharfer Rand mit exzentrischen dunklen Halbmonden und schiefergrauen Punkten."
          }
        }
      })
    }),

    "lichenoid-keratosis": Object.freeze({
      items: Object.freeze([
        {
          imageId: "ISIC_0011633",
          role: "example",
          caption: {
            en: "Lichenoid keratosis: coarse, evenly distributed grey dots across the entire lesion field.",
            tr: "Likenoid keratoz: tüm lezyon alanına eşit dağılmış kaba gri noktalar.",
            de: "Lichenoide Keratose: grobe, gleichmäßig über das gesamte Läsionsfeld verteilte graue Punkte."
          }
        },
        {
          imageId: "ISIC_0021715",
          role: "example",
          caption: {
            en: "Lichenoid keratosis: widespread coarse grey-brown granules over pale regression-like skin.",
            tr: "Likenoid keratoz: soluk regresyon benzeri zeminde yaygın kaba gri-kahve granüller.",
            de: "Lichenoide Keratose: großflächige grobe grau-braune Granula auf blassem regressionsartigem Grund."
          }
        },
        {
          imageId: "ISIC_0023729",
          role: "example",
          caption: {
            en: "Lichenoid keratosis: residual tan scale/erythema beside grey-brown stippling — biopsy still settles doubt.",
            tr: "Likenoid keratoz: gri-kahve noktalanma yanında kalıntı skuam/eritem; şüphede biyopsi karar verir.",
            de: "Lichenoide Keratose: verbliebene Schuppung/Erythem neben grau-brauner Tüpfelung; bei Zweifel Biopsie."
          }
        }
      ]),
      compare: Object.freeze({
        mimic: {
          imageId: "ISIC_0011633",
          caption: {
            en: "Lichenoid keratosis: coarser, regular grey dots spread diffusely across the field.",
            tr: "Likenoid keratoz: alana yaygın ve düzenli dağılmış daha kaba gri noktalar.",
            de: "Lichenoide Keratose: gröbere, regelmäßig und diffus verteilte graue Punkte."
          }
        },
        lm: {
          imageId: "ISIC_2884038",
          caption: {
            en: "Lentigo maligna: finer focal grey granules forming asymmetric rings around follicles.",
            tr: "Lentigo maligna: foliküller çevresinde asimetrik halkalar yapan ince odaksal gri granüller.",
            de: "Lentigo maligna: feinere fokale graue Granula als asymmetrische Ringe um Follikel."
          }
        }
      })
    })
  });

  const decisionFlow = Object.freeze({
    printButton: Object.freeze({
      en: "Print pocket card",
      tr: "Cep kartını yazdır",
      de: "Taschenkarte drucken"
    }),
    printHint: Object.freeze({
      en: "Compact A5/A6 layout for examination rooms",
      tr: "Muayene odası için kompakt A5/A6 çıktı",
      de: "Kompaktes A5/A6-Format für das Untersuchungszimmer"
    }),
    outcomesHeading: Object.freeze({
      en: "Management Outcomes",
      tr: "Yönetim Sonuçları",
      de: "Handlungskonsequenzen"
    }),
    intro: Object.freeze({
      en: "One-screen examination algorithm for provisional biopsy or short-interval follow-up decisions. It does not establish a diagnosis.",
      tr: "Geçici biyopsi veya kısa aralıklı takip kararları için tek ekranlık muayene algoritması. Tanı koymaz.",
      de: "Kompakter Untersuchungsalgorithmus als Hilfe bei der vorläufigen Entscheidung zwischen Biopsie und kurzfristiger Verlaufskontrolle. Er stellt keine Diagnose."
    }),
    entry: Object.freeze({
      step: "1",
      title: Object.freeze({
        en: "Compare & Ask, Then Note the Site",
        tr: "Karşılaştır, Sor ve Bölgeyi Belirle",
        de: "Vergleichen, Fragen und Lokalisation prüfen"
      }),
      bullets: Object.freeze([
        {
          text: {
            en: "Ugly duckling: does the lesion differ from the patient's other lesions?",
            tr: "Çirkin ördek yavrusu: lezyon hastanın diğer lezyonlarından farklı mı?",
            de: "Hässliches Entlein: Weicht die Läsion von den übrigen Läsionen derselben Person ab?"
          },
          sources: ["gaudy2017"]
        },
        {
          text: {
            en: "New or changing? Check for a previous image for side-by-side comparison.",
            tr: "Yeni veya değişen lezyon mu? Yan yana karşılaştırma için önceki görüntüyü ara.",
            de: "Neu oder verändert? Voraufnahme für den Direktvergleich prüfen."
          },
          sources: ["rosendahl2012", "argenziano2010"]
        }
      ]),
      splitLabel: Object.freeze({
        en: "Anatomic site?",
        tr: "Anatomik bölge?",
        de: "Lokalisation?"
      })
    }),
    branches: Object.freeze([
      {
        id: "trunk",
        badge: { en: "Trunk, Limbs & Acral", tr: "Gövde, Ekstremite ve Akral", de: "Rumpf, Extremitäten und akrale Areale" },
        tabTarget: "clues",
        tabLink: { en: "Open trunk clues →", tr: "Gövde ipuçlarını aç →", de: "Hinweise am Rumpf öffnen →" },
        steps: [
          {
            title: { en: "TADA: Rule out unequivocal benign", tr: "TADA: Kesin benigni dışla", de: "TADA: Eindeutig benigne Befunde vorab erkennen" },
            body: {
              en: "Angioma, dermatofibroma or unequivocal seborrheic keratosis → routine check. Otherwise check TADA criteria (sensitivity 94.8%, specificity 72.3%): architectural disorder, starburst, blue-black/grey, white structures, negative network, ulcer, vessels.",
              tr: "Anjiyom, dermatofibrom veya kesin seboreik keratoz → rutin kontrol. Değilse TADA ölçütlerini ara (duyarlılık %94,8, özgüllük %72,3): mimari düzensizlik, yıldız patlaması, mavi-siyah/gri, beyaz yapılar, negatif ağ, ülser, damarlar.",
              de: "Angiom, Dermatofibrom oder eindeutige seborrhoische Keratose → Routinekontrolle. Sonst TADA-Kriterien prüfen (Sensitivität 94,8 %, Spezifität 72,3 %): Architekturstörung, Starburst, Blau-Schwarz/Grau, weiße Strukturen, negatives Netz, Ulkus, Gefäße."
            },
            sources: ["rogers2016"]
          },
          {
            title: { en: "Chaos & Clues: Asymmetry + ≥ 1 clue?", tr: "Chaos & Clues: Asimetri + ≥ 1 ipucu?", de: "Chaos & Clues: Asymmetrie + ≥ 1 Kriterium?" },
            body: {
              en: "Chaos (pattern/colour asymmetry, not shape) + ≥ 1 clue (eccentric structureless area, thick reticular lines, grey dots, peripheral black dots/clods, segmental radial lines/pseudopods, white lines, polymorphous vessels, parallel ridge pattern) → adequate, preferably excisional biopsy (unless unequivocal SK).",
              tr: "Chaos (şekle değil patern/renk asimetrisi) + ≥ 1 ipucu (eksantrik yapısız alan, kalın retiküler çizgiler, gri noktalar, periferik siyah nokta/globül, segmental radyal çizgi/psödopod, beyaz çizgiler, polimorf damarlar, paralel sırt) → yeterli, tercihen eksizyonel biyopsi (kesin SK değilse).",
              de: "Chaos (Muster-/Farbasymmetrie, nicht Form) + ≥ 1 Kriterium (exzentrisches strukturloses Areal, dicke Netzlinien, graue Punkte, periphere schwarze Punkte/Schollen, segmentale radiäre Linien/Pseudopodien, weiße Linien, polymorphe Gefäße, paralleles Leistenmuster) → adäquate, vorzugsweise exzisionale Biopsie (außer bei eindeutiger seborrhoischer Keratose)."
            },
            sources: ["rosendahl2012"]
          },
          {
            title: { en: "No chaos? Check 4 exceptions", tr: "Chaos yoksa 4 istisnayı kontrol et", de: "Kein Chaos? 4 Ausnahmen prüfen" },
            body: {
              en: "Still consider biopsy for: (1) changing lesion in an adult, (2) dermoscopic grey on head/neck, (3) nodular pigmented lesion, (4) acral parallel ridge pattern. (Three-Point Checklist ≥ 2: screening aid, sensitivity 96.3%, specificity 32.8% in non-experts.)",
              tr: "Şunlarda yine biyopsi düşün: (1) erişkinde değişen lezyon, (2) baş/boyunda dermoskopik gri, (3) nodüler pigmentli lezyon, (4) akral paralel sırt paterni. (Üç Noktalı Kontrol Listesi ≥ 2: tarama yardımı, uzman olmayanlarda duyarlılık %96,3, özgüllük %32,8.)",
              de: "Dennoch Biopsie erwägen bei: (1) sich verändernder Läsion im Erwachsenenalter, (2) dermatoskopischem Grau an Kopf/Hals, (3) nodulärer pigmentierter Läsion, (4) akralem parallelem Leistenmuster. (3-Punkte-Checkliste ≥ 2: Screening-Hilfe; bei Untersuchenden ohne Expertenkenntnisse: Sensitivität 96,3 %, Spezifität 32,8 %.)"
            },
            sources: ["rosendahl2012", "soyer2004", "dermoscopedia_3pt"]
          }
        ]
      },
      {
        id: "face",
        badge: { en: "Face, Head & Neck", tr: "Yüz, Baş ve Boyun", de: "Gesicht, Kopf & Hals" },
        tabTarget: "face",
        tabLink: { en: "Open facial clues →", tr: "Yüz ipuçlarını aç →", de: "Gesichts-Kriterien öffnen →" },
        steps: [
          {
            title: { en: "1. Search for Lentigo Maligna clues", tr: "1. Lentigo Maligna ipuçlarını ara", de: "1. Lentigo-maligna-Kriterien suchen" },
            body: {
              en: "Asymmetric pigmented follicular openings, grey dots/circles, annular-granular pattern, angulated lines, rhomboids, obliterated follicles, or any dermoscopic grey → biopsy indication.",
              tr: "Asimetrik pigmente folikül ağızları, gri nokta/halkalar, anüler-granüler patern, açılı çizgiler, romboidler, silinmiş foliküller veya baş-boyunda dermoskopik gri → biyopsi endikasyonu.",
              de: "Asymmetrische pigmentierte Follikelöffnungen, graue Punkte/Kreise, anulär-granuläres Muster, gewinkelte Linien, Rhomboide, verlegte Follikel oder jedes dermatoskopische Grau → Biopsieindikation."
            },
            sources: ["schiffner2000", "rosendahl2012", "lallas2016"]
          },
          {
            title: { en: "2. No clear clue? Apply Inverse Approach", tr: "2. Net ipucu yoksa Ters Yaklaşımı uygula", de: "2. Kein klares Kriterium? Inverser Ansatz" },
            body: {
              en: "Look for a prevalent benign pattern: pigmented AK (white circles 14×, scales 8×, red colour 4×; inner grey halo) or solar lentigo / flat SK. Note: grey dots in lichenoid keratosis tend to be coarser, regular and widespread.",
              tr: "Baskın benign paterni ara: pigmente AK (beyaz halkalar 14×, skuam 8×, kırmızı renk 4×; iç gri halo) veya solar lentigo / düz SK. Likenoid keratozda gri noktalar daha kaba, düzenli ve yaygındır.",
              de: "Nach vorherrschendem benignem Muster suchen: pigmentierte AK (weiße Kreise 14×, Schuppen 8×, Rot 4×; innerer grauer Halo) oder Lentigo solaris / flache SK. Bei lichenoider Keratose sind graue Punkte meist gröber, regelmäßig und diffus."
            },
            sources: ["lallas2016", "lallas2021", "dermoscopedia_lm"]
          },
          {
            title: { en: "3. Neither clues nor benign pattern?", tr: "3. Ne ipucu ne de benign patern varsa?", de: "3. Weder Kriterien noch benignes Muster?" },
            body: {
              en: "Do not reassure on a single look: proceed to biopsy or digital monitoring. Do not rely on a 3-month interval for suspicious facial lesions.",
              tr: "Tek bakışla güven verme: biyopsi veya dijital izleme geç. Şüpheli yüz lezyonlarında 3 aylık takibe güvenme.",
              de: "Nicht auf einen Blick entwarnen: Biopsie oder digitale Verlaufskontrolle veranlassen. Bei verdächtigen Gesichtsläsionen nicht auf 3 Monate vertrauen."
            },
            sources: ["dermoscopedia_lm", "argenziano2010"]
          }
        ]
      }
    ]),
    outcomes: Object.freeze([
      {
        id: "biopsy",
        tone: "biopsy",
        title: { en: "Biopsy / Adequate Excision", tr: "Biyopsi / Yeterli Eksizyon", de: "Biopsie / Adäquate Exzision" },
        points: [
          { en: "Chaos + ≥ 1 clue (Chaos & Clues), or any of its 4 exceptions", tr: "En az 1 ipucuyla chaos veya 4 istisnadan biri", de: "Chaos + ≥ 1 Kriterium oder eine der 4 Ausnahmen" },
          { en: "≥ 1 TADA criterion (if not an unequivocal benign pattern)", tr: "Kesin benign olmayan lezyonda ≥ 1 TADA ölçütü", de: "≥ 1 TADA-Kriterium (sofern nicht eindeutig benigne)" },
          { en: "Facial LM clues, dermoscopic grey, or neither clues nor benign pattern", tr: "Yüzde LM ipuçları, dermoskopik gri veya belirsiz patern", de: "Hinweise auf Lentigo maligna im Gesicht, dermatoskopisches Grau oder weder verdächtige Hinweise noch ein benignes Muster" },
          { en: "Three-Point score ≥ 2 (screening prompt for closer assessment)", tr: "Üç Noktalı puan ≥ 2 (yakın değerlendirme uyarısı)", de: "3-Punkte-Score ≥ 2 (Screening-Hinweis zur Abklärung)" }
        ],
        sources: ["rosendahl2012", "rogers2016", "soyer2004", "dermoscopedia_lm"]
      },
      {
        id: "follow-up",
        tone: "follow-up",
        title: { en: "Short-Interval Digital Follow-Up (3 Months)", tr: "Kısa Aralıklı Dijital Takip (3 Ay)", de: "Kurzfristige digitale Verlaufskontrolle (3 Monate)" },
        points: [
          { en: "Mildly/moderately atypical flat lesions without melanoma-specific features: 3 months (median 3.0, range 2.5–4.5 mo; 6 weeks did not replace it)", tr: "Melanoma özgü özelliği olmayan hafif/orta atipik düz lezyonlar: 3 ay (ortanca 3,0, aralık 2,5–4,5 ay; 6 hafta yerini almadı)", de: "Leicht/mäßig atypische flache Läsionen ohne spezifische Melanommerkmale: 3 Monate (Median 3,0 Monate, Spanne 2,5–4,5 Monate; 6 Wochen ersetzten das 3-Monats-Intervall nicht)" },
          { en: "Any morphological change → excision; unchanged at 3 mo → 99.2% benign on later follow-up", tr: "Herhangi bir morfolojik değişim → eksizyon; 3. ayda değişmeyenler %99,2 benign", de: "Jede morphologische Änderung → Exzision; nach 3 Monaten unverändert → 99,2 % im weiteren Verlauf benigne" },
          { en: "Graded schedule (multiple atypical lesions): 3 mo (84% compliance), 6 mo (63%), annual (30%)", tr: "Dereceli program (çoklu atipik lezyon): 3 ay (%84 uyum), 6 ay (%63), yıllık (%30)", de: "Gestufter Plan (mehrere atypische Läsionen): 3 Mo. (84 % Adhärenz), 6 Mo. (63 %), jährlich (30 %)" },
          { en: "Caution: 3-mo SDDI detected 75% of LM melanomas vs 93% of other in situ melanomas — do not rely on 3 mo for suspicious facial lesions", tr: "Uyarı: 3 aylık SDDI LM melanomların %75'ini, diğer in situ'ların %93'ünü saptadı — şüpheli yüz lezyonunda 3 aya güvenme", de: "Warnung: 3-Mo.-SDDI erkannte 75 % der LM-Melanome vs. 93 % anderer In-situ-Melanome — bei suspekten Gesichtsläsionen nicht auf das 3-Monats-Intervall verlassen" }
        ],
        sources: ["menzies2001", "altamura2008", "argenziano2008", "argenziano2010"]
      },
      {
        id: "routine",
        tone: "routine",
        title: { en: "Routine Check / Orderly Benign Pattern", tr: "Rutin Kontrol / Düzenli Benign Patern", de: "Routinekontrolle / Geordnetes benignes Muster" },
        points: [
          { en: "Unequivocal angioma, dermatofibroma, or seborrheic keratosis (TADA / Chaos & Clues)", tr: "Kesin anjiyom, dermatofibrom veya seboreik keratoz", de: "Eindeutiges Angiom, Dermatofibrom oder seborrhoische Keratose (TADA / Chaos & Clues)" },
          { en: "Orderly benign pattern with no chaos, no clue, no adult change and no exceptions", tr: "Chaos, ipucu, erişkinde değişim ve istisna içermeyen düzenli benign patern", de: "Geordnetes benignes Muster ohne Chaos, verdächtige Hinweise, Veränderung bei Erwachsenen oder Ausnahme" },
          { en: "Facial lesion with a convincing benign inverse pattern (PAK or solar lentigo / flat SK)", tr: "İnandırıcı benign ters patern gösteren yüz lezyonu (PAK veya solar lentigo / düz SK)", de: "Gesichtsläsion mit überzeugendem benignem Inversemuster (PAK oder Lentigo solaris / flache SK)" }
        ],
        sources: ["rogers2016", "rosendahl2012", "lallas2021"]
      }
    ]),
    quickThumbs: Object.freeze([
      { imageId: "case-33-derm", tab: "clues", label: { en: "Atypical network", tr: "Atipik ağ", de: "Atypisches Netz" } },
      { imageId: "ISIC_8790782", tab: "clues", label: { en: "Regression / dots", tr: "Regresyon / nokta", de: "Regression / Punkte" } },
      { imageId: "case-60-derm", tab: "face", label: { en: "LM rhomboids", tr: "LM romboid", de: "LM-Rhomboide" } },
      { imageId: "ISIC_0023861", tab: "face", label: { en: "PAK white circles", tr: "PAK beyaz halka", de: "PAK weiße Kreise" } }
    ])
  });

  window.DOCUTIS_INSITU_CLUE_MEDIA = Object.freeze({ images, clues, inverse, decisionFlow });
})();
