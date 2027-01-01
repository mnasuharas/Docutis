import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-910",
  skill: "history",
  delayDays: 7,
  exam: {
    de: "Am Finger ein 1,2 cm großer Knoten mit zentraler Kruste und blassem Randsaum. Achsellymphknoten druckschmerzhaft.",
    tr: "Parmakta 1,2 cm nodül, ortada kabuk ve soluk kenar. Koltuk altı lenf nodu hassas.",
    en: "A 1.2 cm nodule on the finger with central crust and a pale rim. Tender axillary node."
  },
  feedback: {
    de: "Wann wäre eine Operation trotzdem nötig?",
    tr: "Ameliyat yine de ne zaman gerekir?",
    en: "When would surgery still be needed?"
  },
  result: {
    de: "Knoten nach Kontakt zu Lämmern mit Maulkrusten passt zu einer Orf Infektion. Differenzialdiagnosen sind ein Panaritium, eine atypische Mykobakteriose und ein Melkerknoten. Die meisten Verläufe heilen ohne spezifische Therapie. Eine Operation ist nicht der erste Schritt, außer bei unklarer Diagnose oder Komplikation. Sekundäre bakterielle Infektion und Augenbeteiligung müssen beachtet werden. Der publizierte Fall in PMC10908620 beschreibt den Verlauf, ist aber keine Leitlinie.",
    tr: "Ağız kabuklu kuzularla temastan sonra nodül orf enfeksiyonuna uyar. Ayırıcı tanıda dolama, atipik mikobakteri ve sağımcı nodülü vardır. Çoğu seyir özgül tedavi olmadan iyileşir. Tanı belirsiz veya komplikasyon yoksa cerrahi ilk adım değildir. İkincil bakteri enfeksiyonu ve göz tutulumu izlenmelidir. PMC10908620 olgusu seyri anlatır ama kılavuz değildir.",
    en: "A nodule after contact with lambs that had mouth crusts fits orf infection. Differentials include felon, atypical mycobacteria and milker’s nodule. Most courses heal without specific treatment. Surgery is not the first step unless the diagnosis is unclear or there is a complication. Secondary bacterial infection and eye involvement need attention. The published case in PMC10908620 describes the course but is not a guideline."
  },
  sources: [
    "https://www.cdc.gov/orf-virus/about/",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC10908620/"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Am Finger ist ein derber Knoten entstanden, der in der Mitte aufgeht.",
    tr: "Kurgusal eğitim vakası · Parmağımda ortası açılan sert bir nodül çıktı.",
    en: "Hypothetical teaching case · A firm lump has appeared on my finger and is opening in the centre."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Was haben Sie in den letzten Wochen mit Tieren gemacht?",
        tr: "Son haftalarda hayvanlarla ne yaptınız?",
        en: "What have you done with animals in recent weeks?"
      },
      answer: {
        de: "Ich habe Lämmer mit der Flasche gefüttert. Eines hatte Krusten am Maul.",
        tr: "Kuzuları biberonla besledim. Birinin ağzında kabuklar vardı.",
        en: "I bottle-fed lambs. One had crusts on the mouth."
      }
    },
    {
      id: "q02",
      question: {
        de: "Seit wann besteht der Knoten?",
        tr: "Nodül ne zamandır var?",
        en: "How long has the lump been there?"
      },
      answer: {
        de: "Seit zehn Tagen. Zuerst ein roter Fleck.",
        tr: "On gündür. Önce kırmızı bir leke.",
        en: "For ten days. First a red spot."
      }
    },
    {
      id: "q03",
      question: {
        de: "Fieber oder geschwollene Knoten?",
        tr: "Ateş veya şiş bezeler?",
        en: "Fever or swollen glands?"
      },
      answer: {
        de: "Leichtes Krankheitsgefühl, die Achsel ist druckschmerzhaft.",
        tr: "Hafif hastalık hali, koltuk altı hassas.",
        en: "Mild feeling of illness, the armpit is tender."
      }
    },
    {
      id: "q04",
      question: {
        de: "Was haben Sie aufgetragen?",
        tr: "Ne sürdünüz?",
        en: "What have you applied?"
      },
      answer: {
        de: "Eine antibiotische Salbe.",
        tr: "Antibiyotikli merhem.",
        en: "An antibiotic ointment."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Tierkontakt einordnen, Wunde schützen und Verlauf kontrollieren",
        tr: "Hayvan temasını değerlendirmek, yarayı korumak ve seyri izlemek",
        en: "Assess animal contact, protect the wound and review the course"
      }
    },
    {
      id: "a02",
      label: {
        de: "Den Knoten sofort herausschneiden",
        tr: "Nodülü hemen kesip çıkarmak",
        en: "Cut the lump out at once"
      }
    },
    {
      id: "a03",
      label: {
        de: "Nur die Antibiotikasalbe fortsetzen",
        tr: "Yalnızca antibiyotik merheme devam",
        en: "Continue the antibiotic ointment only"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Füttern von Lämmern mit Krusten am Maul",
        tr: "Ağzı kabuklu kuzuları beslemek",
        en: "Feeding lambs with crusts on the mouth"
      }
    },
    {
      id: "r02",
      nextSkill: "morphology",
      label: {
        de: "Knoten mit zentraler Kruste und blassem Rand",
        tr: "Ortası kabuklu, kenarı soluk nodül",
        en: "Nodule with central crust and pale rim"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Druckschmerzhafte Achsel",
        tr: "Hassas koltuk altı",
        en: "Tender armpit"
      }
    }
  ]
}
