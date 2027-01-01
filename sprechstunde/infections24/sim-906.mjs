import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-906",
  skill: "morphology",
  delayDays: 3,
  exam: {
    de: "Im Bartbereich gerötete, infiltrierte Plaques mit Pusteln. Einzelne Haare lassen sich schmerzarm herausziehen. Regionale Lymphknoten leicht vergrößert.",
    tr: "Sakal bölgesinde püstüllü, kızarık, infiltre plaklar. Tek tek kıllar az ağrıyla çekiliyor. Bölgesel lenf nodları hafif büyük.",
    en: "Red, infiltrated plaques with pustules in the beard area. Single hairs pull out with little pain. Regional nodes slightly enlarged."
  },
  feedback: {
    de: "Warum ist eine alleinige Antibiotikasalbe unzureichend?",
    tr: "Yalnızca antibiyotik merhem neden yetersiz?",
    en: "Why is antibiotic ointment alone insufficient?"
  },
  result: {
    de: "Lockere Haare, Pusteln und Tierkontakt sprechen für eine Tinea barbae. Differenzialdiagnosen sind eine bakterielle tiefe Follikulitis und eine Akne. Die Probe braucht Haare und Pustelinhalt, nicht nur einen Oberflächenabstrich. Eine tiefe Form braucht meist eine systemische Therapie. Die Capitis Leitlinie zeigt, dass die Mittelwahl von der Erregerart abhängt. Kortison verschleiert das Bild.",
    tr: "Gevşek kıllar, püstüller ve hayvan teması tinea barbae düşündürür. Ayırıcı tanıda derin bakteriyel folikülit ve akne vardır. Örnek yalnızca yüzey sürüntüsü değil, kıl ve püstül içeriği ister. Derin biçim çoğu zaman sistemik tedavi ister. Kapitis kılavuzu ilaç seçiminin etken türüne bağlı olduğunu gösterir. Kortizon tabloyu gizler.",
    en: "Loose hairs, pustules and animal contact suggest tinea barbae. Differentials include deep bacterial folliculitis and acne. The sample needs hairs and pustule contents, not only a surface swab. A deep form usually needs systemic treatment. The capitis guideline shows that drug choice depends on the species. Corticosteroid masks the picture."
  },
  sources: [
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-033l_S1_Tinea_capitis_2026-01-komprimiert.pdf",
    "https://www.oegstd.at/net/images/doc/leitlinien/013-002.pdf"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Im Bart sind schmerzhafte Knoten, und Haare lassen sich leicht herausziehen.",
    tr: "Kurgusal eğitim vakası · Sakalımda ağrılı nodüller var, kıllar kolay çekiliyor.",
    en: "Hypothetical teaching case · There are painful lumps in my beard, and hairs pull out easily."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Seit wann, und was haben Sie versucht?",
        tr: "Ne zamandır, ne denediniz?",
        en: "For how long, and what have you tried?"
      },
      answer: {
        de: "Seit drei Wochen. Eine Kortisoncreme und eine Antibiotikasalbe.",
        tr: "Üç haftadır. Kortizon kremi ve antibiyotik merhemi.",
        en: "For three weeks. A corticosteroid cream and an antibiotic ointment."
      }
    },
    {
      id: "q02",
      question: {
        de: "Haben Sie Kontakt zu Tieren?",
        tr: "Hayvanlarla temasınız var mı?",
        en: "Do you have contact with animals?"
      },
      answer: {
        de: "Ich helfe manchmal im Stall eines Freundes.",
        tr: "Bazen bir arkadaşımın ahırında yardım ediyorum.",
        en: "I sometimes help in a friend’s stable."
      }
    },
    {
      id: "q03",
      question: {
        de: "Fieber oder geschwollene Knoten am Hals?",
        tr: "Ateş veya boyunda şiş beze?",
        en: "Fever or swollen glands in the neck?"
      },
      answer: {
        de: "Die Halsseite ist etwas druckschmerzhaft.",
        tr: "Boynun o tarafı biraz hassas.",
        en: "That side of the neck is a little tender."
      }
    },
    {
      id: "q04",
      question: {
        de: "Rasieren Sie sich nass?",
        tr: "Islak tıraş mı oluyorsunuz?",
        en: "Do you wet-shave?"
      },
      answer: {
        de: "Ja, jeden zweiten Tag.",
        tr: "Evet, iki günde bir.",
        en: "Yes, every other day."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Haare und Pustelinhalt mykologisch untersuchen",
        tr: "Kıl ve püstül içeriğini mikolojik incelemek",
        en: "Examine hairs and pustule contents mycologically"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur weiter Antibiotikasalbe",
        tr: "Yalnızca antibiyotik merheme devam",
        en: "Continue antibiotic ointment only"
      }
    },
    {
      id: "a03",
      label: {
        de: "Die Knoten ohne Probe eröffnen",
        tr: "Nodülleri örnek almadan açmak",
        en: "Open the lumps without a sample"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "morphology",
      label: {
        de: "Lockere Haare in infiltrierten Plaques",
        tr: "İnfiltre plaklarda gevşek kıllar",
        en: "Loose hairs in infiltrated plaques"
      }
    },
    {
      id: "r02",
      nextSkill: "history",
      label: {
        de: "Tierkontakt und vorherige Cremes",
        tr: "Hayvan teması ve önceki kremler",
        en: "Animal contact and previous creams"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Leicht vergrößerte Lymphknoten",
        tr: "Hafif büyümüş lenf nodları",
        en: "Slightly enlarged nodes"
      }
    }
  ]
}
