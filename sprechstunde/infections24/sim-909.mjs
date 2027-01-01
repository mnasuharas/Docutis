import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-909",
  skill: "safety",
  delayDays: 0,
  exam: {
    de: "Auf vorbestehendem Ekzem zahlreiche ausgestanzte Erosionen, einzelne schlaffe Bläschen an Händen und um den Mund. Temperatur 38,4 °C. Augen unauffällig.",
    tr: "Önceden var olan egzama üzerinde çok sayıda zımba deliği erozyon, ellerde ve ağız çevresinde tek tek gevşek veziküller. Ateş 38,4 °C. Gözler normal.",
    en: "Numerous punched-out erosions on pre-existing eczema, a few flaccid blisters on the hands and around the mouth. Temperature 38.4 °C. Eyes unremarkable."
  },
  feedback: {
    de: "Warum ist das kein gewöhnlicher Ekzemschub?",
    tr: "Bu neden olağan bir egzama atağı değil?",
    en: "Why is this not an ordinary eczema flare?"
  },
  result: {
    de: "Fieber, Trinkschwäche und ausgestanzte Erosionen auf Ekzemhaut nach Kontakt zu Kindern mit Hand und Mund Bläschen sprechen für ein Eczema coxsackium. Differenzialdiagnosen sind ein Eczema herpeticum, eine Impetigo und ein schwerer Ekzemschub. Ein Abstrich kann Enteroviren nachweisen, die Versorgung wartet nicht darauf. Kortison allein ist unzureichend. Augenbefall oder schlechter Allgemeinzustand ändern die Dringlichkeit. Die Kitafrage richtet sich nach dem klinischen Bild und den örtlichen Regeln.",
    tr: "Ateş, az içme ve kreşte el ağız vezikülü olan çocuklarla temastan sonra egzama derisinde zımba deliği erozyonlar eczema coxsackium düşündürür. Ayırıcı tanıda eczema herpeticum, impetigo ve ağır egzama atağı vardır. Sürüntü enterovirüs gösterebilir, bakım bunu beklemez. Yalnızca kortizon yetersizdir. Göz tutulumu veya kötü genel durum aciliyeti değiştirir. Kreş konusu klinik tabloya ve yerel kurallara göredir.",
    en: "Fever, poor drinking and punched-out erosions on eczema skin after contact with children who had hand and mouth blisters suggest eczema coxsackium. Differentials include eczema herpeticum, impetigo and a severe eczema flare. A swab can detect enterovirus, but care does not wait for it. Corticosteroid alone is insufficient. Eye involvement or a poor general condition changes urgency. The nursery question follows the clinical picture and local rules."
  },
  sources: [
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC4074616/",
    "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6112a5.htm"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Mein Kind mit Neurodermitis hat plötzlich viele wunde Stellen und Fieber.",
    tr: "Kurgusal eğitim vakası · Nörodermitli çocuğumda birden çok yara ve ateş çıktı.",
    en: "Hypothetical teaching case · My child with atopic eczema suddenly has many raw spots and fever."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Wie schnell kam das?",
        tr: "Ne kadar hızlı başladı?",
        en: "How quickly did this start?"
      },
      answer: {
        de: "Seit gestern, zuerst an den Armen, dann im Gesicht.",
        tr: "Dünden beri, önce kollarda, sonra yüzde.",
        en: "Since yesterday, first on the arms, then on the face."
      }
    },
    {
      id: "q02",
      question: {
        de: "Gibt es Bläschen im Umfeld?",
        tr: "Çevrede suçiçeği veya benzeri var mı?",
        en: "Are there blisters in the surroundings?"
      },
      answer: {
        de: "In der Kita hatten zwei Kinder Bläschen an Händen und Mund.",
        tr: "Kreşte iki çocukta ellerde ve ağızda su toplamaları vardı.",
        en: "At nursery two children had blisters on hands and mouth."
      }
    },
    {
      id: "q03",
      question: {
        de: "Trinkt das Kind?",
        tr: "Çocuk su içiyor mu?",
        en: "Is the child drinking?"
      },
      answer: {
        de: "Wenig, der Mund tut weh.",
        tr: "Az, ağzı ağrıyor.",
        en: "Little, the mouth hurts."
      }
    },
    {
      id: "q04",
      question: {
        de: "Welche Creme läuft gerade?",
        tr: "Şu an hangi krem kullanılıyor?",
        en: "Which cream is being used now?"
      },
      answer: {
        de: "Eine Kortisoncreme, wie immer beim Schub.",
        tr: "Atakta her zamanki gibi kortizon kremi.",
        en: "A corticosteroid cream, as usual in a flare."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Kind heute klinisch einschätzen, Flüssigkeit sichern und Erregerprobe nehmen",
        tr: "Çocuğu bugün klinik değerlendirmek, sıvıyı güvenceye almak ve etken örneği almak",
        en: "Assess the child clinically today, secure fluids and take an organism sample"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur die Kortisoncreme verstärken",
        tr: "Yalnızca kortizon kremi güçlendirmek",
        en: "Only strengthen the corticosteroid cream"
      }
    },
    {
      id: "a03",
      label: {
        de: "Als gewöhnlichen Ekzemschub nach Hause schicken",
        tr: "Olağan egzama atağı diye eve göndermek",
        en: "Send home as an ordinary eczema flare"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "safety",
      label: {
        de: "Fieber, Trinkschwäche und rasche Ausbreitung",
        tr: "Ateş, az içme ve hızlı yayılma",
        en: "Fever, poor drinking and rapid spread"
      }
    },
    {
      id: "r02",
      nextSkill: "history",
      label: {
        de: "Bläschen in der Kita",
        tr: "Kreşte su toplamaları",
        en: "Blisters at nursery"
      }
    },
    {
      id: "r03",
      nextSkill: "morphology",
      label: {
        de: "Ausgestanzte Erosionen auf Ekzemhaut",
        tr: "Egzama derisinde zımba deliği erozyonlar",
        en: "Punched-out erosions on eczema skin"
      }
    }
  ]
}
