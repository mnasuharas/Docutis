import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-907",
  skill: "morphology",
  delayDays: 2,
  exam: {
    de: "Rechte Handfläche mit feiner, mehliger Schuppung in den Hautlinien. Beide Fußsohlen schuppend, zwei Zehennägel verdickt. Linke Hand frei.",
    tr: "Sağ avuçta deri çizgilerinde ince unsu skuam. İki taban skuamlı, iki ayak tırnağı kalın. Sol el sağlam.",
    en: "Right palm with fine floury scale in the skin lines. Both soles scaling, two toenails thickened. Left hand clear."
  },
  feedback: {
    de: "Warum muss die Probe mehr als die Hand umfassen?",
    tr: "Örnek neden elden fazlasını kapsamalı?",
    en: "Why must the sample include more than the hand?"
  },
  result: {
    de: "Eine schuppende Hand und beide Füße passen zum Zwei Füße eine Hand Syndrom. Differenzialdiagnosen sind ein Handekzem, eine Psoriasis und eine Kontaktdermatitis. Die Probe gehört von Hand, Füßen und auffälligen Nägeln. Kortison allein verschleiert die Schuppung. Die Tinea Leitlinie verlangt Mikroskopie und bei Nagelbefall eine Kultur vor innerer Therapie.",
    tr: "Soyulan bir el ve iki ayak iki ayak bir el sendromuna uyar. Ayırıcı tanıda el egzaması, psoriazis ve kontakt dermatit vardır. Örnek el, ayak ve bozuk tırnaklardan alınır. Yalnızca kortizon skuamı gizler. Tinea kılavuzu mikroskopi ve tırnak tutulumunda sistemik tedaviden önce kültür ister.",
    en: "One scaling hand and both feet fit the two feet one hand syndrome. Differentials include hand eczema, psoriasis and contact dermatitis. The sample belongs from hand, feet and abnormal nails. Corticosteroid alone masks the scale. The tinea guideline asks for microscopy and, with nail disease, culture before internal treatment."
  },
  sources: [
    "https://www.oegstd.at/net/images/doc/leitlinien/013-002.pdf"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Eine Hand schuppt, und beide Füße jucken seit Monaten.",
    tr: "Kurgusal eğitim vakası · Bir elim soyuluyor, iki ayağım da aylardır kaşınıyor.",
    en: "Hypothetical teaching case · One hand is scaling, and both feet have itched for months."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Welche Hand ist betroffen?",
        tr: "Hangi el etkilenmiş?",
        en: "Which hand is affected?"
      },
      answer: {
        de: "Nur die rechte. Die linke ist frei.",
        tr: "Yalnızca sağ. Sol sağlam.",
        en: "Only the right. The left is clear."
      }
    },
    {
      id: "q02",
      question: {
        de: "Was ist mit den Füßen?",
        tr: "Ayaklarda ne var?",
        en: "What about the feet?"
      },
      answer: {
        de: "Beide Fußsohlen schuppen, die Nägel sind dick.",
        tr: "İki taban da soyuluyor, tırnaklar kalın.",
        en: "Both soles scale, and the nails are thick."
      }
    },
    {
      id: "q03",
      question: {
        de: "Was haben Sie benutzt?",
        tr: "Ne kullandınız?",
        en: "What have you used?"
      },
      answer: {
        de: "Eine Kortisoncreme für die Hand, zwei Wochen.",
        tr: "El için iki hafta kortizon kremi.",
        en: "A corticosteroid cream for the hand, for two weeks."
      }
    },
    {
      id: "q04",
      question: {
        de: "Haben Sie Diabetes oder Durchblutungsstörungen?",
        tr: "Diyabet veya dolaşım bozukluğu var mı?",
        en: "Do you have diabetes or poor circulation?"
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
        de: "Hand, Füße und Nägel gemeinsam beproben",
        tr: "El, ayak ve tırnaklardan birlikte örnek almak",
        en: "Sample hand, feet and nails together"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur die Hand weiter mit Kortison behandeln",
        tr: "Yalnızca eli kortizonla tedaviye devam",
        en: "Continue treating only the hand with corticosteroid"
      }
    },
    {
      id: "a03",
      label: {
        de: "Nur die Nägel lackieren, ohne Probe",
        tr: "Örnek almadan yalnızca tırnaklara cila",
        en: "Lacquer only the nails, without a sample"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "morphology",
      label: {
        de: "Eine Hand und beide Füße",
        tr: "Bir el ve iki ayak",
        en: "One hand and both feet"
      }
    },
    {
      id: "r02",
      nextSkill: "history",
      label: {
        de: "Monatelanger Verlauf",
        tr: "Aylardır süren seyir",
        en: "Course over months"
      }
    },
    {
      id: "r03",
      nextSkill: "differential",
      label: {
        de: "Freie linke Hand",
        tr: "Sağlam sol el",
        en: "Clear left hand"
      }
    }
  ]
}
