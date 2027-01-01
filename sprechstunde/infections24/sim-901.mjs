import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-901",
  skill: "morphology",
  delayDays: 2,
  exam: {
    de: "Am Unterschenkel ein 1,5 cm großes, ausgestanztes Ulkus mit festhaftender Kruste und gerötetem Rand. Fußpulse tastbar.",
    tr: "Baldırda 1,5 cm zımba deliği gibi ülser, yapışık kabuk ve kızarık kenar. Ayak nabızları alınıyor.",
    en: "A 1.5 cm punched-out ulcer on the lower leg with adherent crust and a red rim. Foot pulses palpable."
  },
  feedback: {
    de: "Welche Probe gehört zum Ulkusgrund, nicht nur zur Oberfläche?",
    tr: "Yüzeye değil, ülser tabanına hangi örnek gerekir?",
    en: "Which sample belongs to the ulcer base, not only the surface?"
  },
  result: {
    de: "Das Bild passt zu einem Ecthyma, einer tieferen Form der Impetigo. Differenzialdiagnosen sind ein venöses Ulkus, eine Vaskulitis und ein Trauma. Ein oberflächlicher Abstrich von der Kruste ist weniger geeignet als Material vom Ulkusgrund. Fehlendes Fieber schließt die Diagnose nicht aus. Die historische Staphylokokkenleitlinie und die IDSA Leitlinie empfehlen bei tieferer Infektion eine systemische Therapie. Eine Dosis wird hier nicht freigegeben.",
    tr: "Tablo daha derin bir impetigo biçimi olan ecthyma ile uyumludur. Ayırıcı tanıda venöz ülser, vaskülit ve travma vardır. Kabuktan yüzeyel sürüntü, ülser tabanından alınan örnekten daha az uygundur. Ateş olmaması tanıyı dışlamaz. Tarihsel stafilokok kılavuzu ve IDSA kılavuzu daha derin enfeksiyonda sistemik tedavi önerir. Burada doz önerilmez.",
    en: "The picture fits ecthyma, a deeper form of impetigo. Differentials include venous ulcer, vasculitis and trauma. A superficial swab of the crust is less suitable than material from the ulcer base. Absence of fever does not exclude the diagnosis. The historical staphylococcal guideline and the IDSA guideline recommend systemic treatment for deeper infection. No dose is endorsed here."
  },
  sources: [
    "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/",
    "https://www.cdc.gov/yellow-book/hcp/post-travel-evaluation/post-travel-dermatologic-conditions.html",
    "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Aerzte/Leitlinien/013-038l_S2k_Staphyococcus_aureus_2011-09.pdf"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Am Unterschenkel ist aus einer kleinen Wunde ein tiefes Loch geworden.",
    tr: "Kurgusal eğitim vakası · Baldırdaki küçük yara derin bir çukura döndü.",
    en: "Hypothetical teaching case · A small wound on my lower leg has become a deep hole."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Seit wann besteht die Wunde?",
        tr: "Yara ne zamandır var?",
        en: "How long has the wound been there?"
      },
      answer: {
        de: "Seit zwölf Tagen. Zuerst eine Pustel, dann eine Kruste, dann das Loch.",
        tr: "On iki gündür. Önce püstül, sonra kabuk, sonra çukur.",
        en: "Twelve days. First a pustule, then a crust, then the hole."
      }
    },
    {
      id: "q02",
      question: {
        de: "Haben Sie Fieber oder rote Streifen?",
        tr: "Ateş veya kırmızı çizgi var mı?",
        en: "Do you have fever or red streaks?"
      },
      answer: {
        de: "Kein Fieber. Die Umgebung ist gerötet.",
        tr: "Ateş yok. Çevre kızarık.",
        en: "No fever. The surrounding skin is red."
      }
    },
    {
      id: "q03",
      question: {
        de: "Was haben Sie aufgetragen?",
        tr: "Ne sürdünüz?",
        en: "What have you applied?"
      },
      answer: {
        de: "Nur eine Wundsalbe.",
        tr: "Yalnızca yara merhemi.",
        en: "Only a wound ointment."
      }
    },
    {
      id: "q04",
      question: {
        de: "Gibt es Durchblutungsstörungen oder Diabetes?",
        tr: "Dolaşım bozukluğu veya diyabet var mı?",
        en: "Is there poor circulation or diabetes?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Abstrich vom Ulkusgrund und systemische Therapie prüfen",
        tr: "Ülser tabanından sürüntü alıp sistemik tedaviyi değerlendirmek",
        en: "Swab the ulcer base and assess systemic treatment"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur weiter verbinden und die Kruste belassen",
        tr: "Yalnızca pansumana devam edip kabuğu bırakmak",
        en: "Continue dressing only and leave the crust"
      }
    },
    {
      id: "a03",
      label: {
        de: "Die Stelle als venöses Ulkus ohne Abstrich einordnen",
        tr: "Sürüntüsüz venöz ülser olarak değerlendirmek",
        en: "Classify it as a venous ulcer without a swab"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "morphology",
      label: {
        de: "Ausgestanztes Ulkus mit festhaftender Kruste",
        tr: "Yapışık kabuklu zımba deliği ülser",
        en: "Punched-out ulcer with adherent crust"
      }
    },
    {
      id: "r02",
      nextSkill: "history",
      label: {
        de: "Entwicklung über zwölf Tage aus einer Pustel",
        tr: "On iki günde püstülden gelişme",
        en: "Development from a pustule over twelve days"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Fehlendes Fieber allein",
        tr: "Tek başına ateş olmaması",
        en: "Absence of fever alone"
      }
    }
  ]
}
