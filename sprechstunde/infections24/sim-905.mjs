import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-905",
  skill: "differential",
  delayDays: 4,
  exam: {
    de: "Am Unterschenkel mehrere gerötete Knoten und Pusteln, dazu ein blasser schuppender Ring. Keine Fluktuation.",
    tr: "Baldırda birkaç kızarık nodül ve püstül, ayrıca soluk skuamlı bir halka. Fluktuasyon yok.",
    en: "Several red nodules and pustules on the lower leg, plus a pale scaly ring. No fluctuation."
  },
  feedback: {
    de: "Warum reicht eine Creme gegen Bakterien hier nicht?",
    tr: "Burada bakteri kremi neden yetmez?",
    en: "Why is an antibacterial cream not enough here?"
  },
  result: {
    de: "Knoten nach Kortison auf einem früheren Ring sprechen für ein Majocchi Granulom, eine tiefe Dermatophyteninfektion. Differenzialdiagnosen sind bakterielle Follikulitis, Furunkel und ein Erythema nodosum. Die Probe gehört vom schuppenden Rand, bei Knoten kann Gewebe nötig sein. Eine alleinige Lokaltherapie reicht bei tiefer Beteiligung oft nicht. Die Tinea Leitlinie verlangt Mikroskopie und Kultur. Eine systemische Therapie wird hier nicht dosiert.",
    tr: "Kortizon sonrası önceki halka üzerindeki nodüller derin dermatofit enfeksiyonu olan Majocchi granülomunu düşündürür. Ayırıcı tanıda bakteriyel folikülit, fronkül ve eritema nodozum vardır. Örnek skuamlı kenardan alınır, nodülde doku gerekebilir. Derin tutulumda yalnızca lokal tedavi çoğu zaman yetmez. Tinea kılavuzu mikroskopi ve kültür ister. Burada sistemik tedavi dozlanmaz.",
    en: "Lumps after corticosteroid on an earlier ring suggest Majocchi granuloma, a deep dermatophyte infection. Differentials include bacterial folliculitis, boils and erythema nodosum. The sample comes from the scaly edge, and tissue may be needed from a nodule. Local treatment alone is often not enough when disease is deep. The tinea guideline asks for microscopy and culture. Systemic treatment is not dosed here."
  },
  sources: [
    "https://www.oegstd.at/net/images/doc/leitlinien/013-002.pdf",
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-033l_S1_Tinea_capitis_2026-01-komprimiert.pdf"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Am Unterschenkel sind nach der Kortisoncreme Knoten entstanden.",
    tr: "Kurgusal eğitim vakası · Kortizon kreminden sonra baldırda nodüller çıktı.",
    en: "Hypothetical teaching case · After the corticosteroid cream, lumps appeared on my lower leg."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Was war zuerst da?",
        tr: "Önce ne vardı?",
        en: "What was there first?"
      },
      answer: {
        de: "Ein juckender Ring. Die Creme nahm den Juckreiz, dann kamen die Knoten.",
        tr: "Kaşıntılı bir halka. Krem kaşıntıyı aldı, sonra nodüller çıktı.",
        en: "An itchy ring. The cream took the itch away, then the lumps came."
      }
    },
    {
      id: "q02",
      question: {
        de: "Wie lange geht das schon?",
        tr: "Ne zamandır sürüyor?",
        en: "How long has this been going on?"
      },
      answer: {
        de: "Seit fünf Wochen.",
        tr: "Beş haftadır.",
        en: "For five weeks."
      }
    },
    {
      id: "q03",
      question: {
        de: "Rasieren Sie die Beine?",
        tr: "Bacaklarınızı tıraş ediyor musunuz?",
        en: "Do you shave your legs?"
      },
      answer: {
        de: "Ja, regelmäßig.",
        tr: "Evet, düzenli.",
        en: "Yes, regularly."
      }
    },
    {
      id: "q04",
      question: {
        de: "Haben Sie Fieber?",
        tr: "Ateşiniz var mı?",
        en: "Do you have a fever?"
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
        de: "Schuppen und wenn nötig Gewebe auf Pilze untersuchen",
        tr: "Skuamı ve gerekirse dokuyu mantar için incelemek",
        en: "Examine scale and, if needed, tissue for fungi"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur die Kortisoncreme fortsetzen",
        tr: "Yalnızca kortizon kreme devam etmek",
        en: "Continue corticosteroid cream only"
      }
    },
    {
      id: "a03",
      label: {
        de: "Die Knoten als bakterielle Abszesse eröffnen",
        tr: "Nodülleri bakteriyel apse gibi açmak",
        en: "Open the lumps as bacterial abscesses"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Knoten nach Kortison auf einem früheren Ring",
        tr: "Önceki halka üzerinde kortizon sonrası nodüller",
        en: "Lumps after corticosteroid on an earlier ring"
      }
    },
    {
      id: "r02",
      nextSkill: "morphology",
      label: {
        de: "Knoten neben einem schuppenden Rand",
        tr: "Skuamlı kenarın yanında nodüller",
        en: "Nodules beside a scaly edge"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Fehlendes Fieber",
        tr: "Ateş olmaması",
        en: "Absence of fever"
      }
    }
  ]
}
