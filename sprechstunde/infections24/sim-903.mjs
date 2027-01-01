import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-903",
  skill: "history",
  delayDays: 0,
  exam: {
    de: "Zahlreiche follikuläre Papeln und Pusteln an Stamm und Gesäß, Gesicht frei. Einzelne druckschmerzhafte Knoten in der Achsel.",
    tr: "Gövde ve kalçada çok sayıda foliküler papül ve püstül, yüz sağlam. Koltuk altında tek tek hassas nodüller.",
    en: "Numerous follicular papules and pustules on trunk and buttocks, face clear. A few tender nodules in the axilla."
  },
  feedback: {
    de: "Wann reicht Beobachten nicht mehr?",
    tr: "İzlemek ne zaman yetmez?",
    en: "When is observation no longer enough?"
  },
  result: {
    de: "Das Bild passt zu einer Pseudomonas Follikulitis nach Whirlpool. Differenzialdiagnosen sind eine bakterielle Follikulitis anderer Ursache und Insektenstiche. Die CDC beschreibt Beginn wenige Tage nach belastetem Wasser, Betonung unter dem Badeanzug und meist spontane Abheilung. Schwere, anhaltende oder abwehrgeschwächte Verläufe brauchen eine andere Therapie. Kortison behandelt die Ursache nicht. Das Wasser muss geprüft und der Pool gereinigt werden.",
    tr: "Tablo jakuzi sonrası Pseudomonas foliküliti ile uyumludur. Ayırıcı tanıda başka nedenli bakteriyel folikülit ve böcek ısırıkları vardır. CDC, kirli sudan birkaç gün sonra başlangıç, mayo altında belirginleşme ve çoğu zaman kendiliğinden iyileşme tanımlar. Ağır, süren veya bağışıklığı zayıf seyirler başka tedavi ister. Kortizon nedeni tedavi etmez. Su kontrol edilmeli ve havuz temizlenmelidir.",
    en: "The picture fits Pseudomonas folliculitis after a whirlpool. Differentials include bacterial folliculitis of other cause and insect bites. CDC describes onset a few days after contaminated water, accentuation under the swimsuit and usually spontaneous healing. Severe, persistent or immunocompromised courses need different treatment. Corticosteroid does not treat the cause. The water must be checked and the pool cleaned."
  },
  sources: [
    "https://www.cdc.gov/healthy-swimming/prevention/preventing-hot-tub-rash.html",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC5193203/"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Nach dem Wochenende juckt der Rumpf, und es sind Pusteln gekommen.",
    tr: "Kurgusal eğitim vakası · Hafta sonundan sonra gövdem kaşınıyor ve püstüller çıktı.",
    en: "Hypothetical teaching case · After the weekend my trunk itches and pustules have appeared."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Wo waren Sie am Wochenende, auch im Wasser?",
        tr: "Hafta sonu suda dahil nerelerdeydiniz?",
        en: "Where were you at the weekend, including in water?"
      },
      answer: {
        de: "Zwei Stunden im privaten Whirlpool. Andere aus der Gruppe haben Ähnliches.",
        tr: "Özel jakuzide iki saat. Gruptan başkalarında da benzeri var.",
        en: "Two hours in a private whirlpool. Others in the group have something similar."
      }
    },
    {
      id: "q02",
      question: {
        de: "Wo sitzen die Pusteln?",
        tr: "Püstüller nerede?",
        en: "Where are the pustules?"
      },
      answer: {
        de: "Vor allem dort, wo der Badeanzug saß.",
        tr: "Özellikle mayonun oturduğu yerde.",
        en: "Mostly where the swimsuit sat."
      }
    },
    {
      id: "q03",
      question: {
        de: "Haben Sie Fieber oder Ohrenschmerz?",
        tr: "Ateş veya kulak ağrısı var mı?",
        en: "Do you have fever or ear pain?"
      },
      answer: {
        de: "Leichtes Unwohlsein, kein hohes Fieber.",
        tr: "Hafif kırgınlık, yüksek ateş yok.",
        en: "Mild malaise, no high fever."
      }
    },
    {
      id: "q04",
      question: {
        de: "Was haben Sie schon benutzt?",
        tr: "Şimdiye kadar ne kullandınız?",
        en: "What have you already used?"
      },
      answer: {
        de: "Eine Kortisoncreme seit gestern.",
        tr: "Dünden beri kortizon kremi.",
        en: "A corticosteroid cream since yesterday."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Exposition klären, Badewasser prüfen lassen und Verlauf beobachten",
        tr: "Maruziyeti netleştirmek, suyu kontrol ettirmek ve seyri izlemek",
        en: "Clarify exposure, have the water checked and observe the course"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur Kortisoncreme fortsetzen",
        tr: "Yalnızca kortizon kreme devam etmek",
        en: "Continue corticosteroid cream only"
      }
    },
    {
      id: "a03",
      label: {
        de: "Sofort ein orales Antibiotikum für alle Kontaktpersonen",
        tr: "Tüm temaslılara hemen ağızdan antibiyotik",
        en: "Immediate oral antibiotic for all contacts"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Beginn nach dem Whirlpool bei mehreren Personen",
        tr: "Jakuziden sonra birden fazla kişide başlangıç",
        en: "Onset after the whirlpool in several people"
      }
    },
    {
      id: "r02",
      nextSkill: "morphology",
      label: {
        de: "Follikuläre Pusteln unter dem Badeanzug",
        tr: "Mayo altında foliküler püstüller",
        en: "Follicular pustules under the swimsuit"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Leichtes Unwohlsein",
        tr: "Hafif kırgınlık",
        en: "Mild malaise"
      }
    }
  ]
}
