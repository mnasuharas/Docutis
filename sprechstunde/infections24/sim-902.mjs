import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-902",
  skill: "history",
  delayDays: 1,
  exam: {
    de: "Am Zeigefinger eine scharf begrenzte, violette Plaque mit aufgeworfenem Rand und zentraler Abblassung. Kein Eiter, keine Lymphangitis.",
    tr: "İşaret parmağında keskin sınırlı, kabarık kenarlı, ortası soluk mor plak. İrin ve lenfanjit yok.",
    en: "Sharply defined purple plaque on the index finger with a raised edge and central clearing. No pus, no lymphangitis."
  },
  feedback: {
    de: "Warum reicht die bisherige Salbe nicht?",
    tr: "Şimdiye kadarki merhem neden yetmez?",
    en: "Why is the ointment used so far not enough?"
  },
  result: {
    de: "Das Bild und die Fischverletzung passen zu einem Erysipeloid. Differenzialdiagnosen sind Erysipel, ein Panaritium und ein Kontaktekzem. Die IDSA Leitlinie nennt Penicillin oder Amoxicillin für 7 bis 10 Tage und weist auf die Resistenz gegen Vancomycin hin. Eine Dosis wird in diesem Entwurf nicht zusätzlich festgelegt. Bei Fieber oder Gelenkbeschwerden muss an eine tiefere Infektion gedacht werden.",
    tr: "Tablo ve balık yaralanması erysipeloid ile uyumludur. Ayırıcı tanıda erizipel, dolama ve kontakt dermatit vardır. IDSA kılavuzu 7 ila 10 gün penisilin veya amoksisilin belirtir ve vankomisin direncine dikkat çeker. Bu taslakta ek doz belirlenmez. Ateş veya eklem yakınmasında daha derin enfeksiyon düşünülmelidir.",
    en: "The picture and the fish injury fit erysipeloid. Differentials include erysipelas, felon and contact dermatitis. The IDSA guideline names penicillin or amoxicillin for 7 to 10 days and notes resistance to vancomycin. This draft does not set an additional dose. Fever or joint symptoms should prompt concern for deeper infection."
  },
  sources: [
    "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Am Finger ist eine violette Stelle, die langsam größer wird.",
    tr: "Kurgusal eğitim vakası · Parmağımda yavaş büyüyen mor bir lezyon var.",
    en: "Hypothetical teaching case · There is a purple spot on my finger that is slowly getting bigger."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Was machen Sie beruflich oder in der Freizeit mit den Händen?",
        tr: "Ellerinizle işte veya boş zamanda ne yapıyorsunuz?",
        en: "What do you do with your hands at work or in free time?"
      },
      answer: {
        de: "Ich verkaufe Fisch auf dem Markt und habe mich vor fünf Tagen geschnitten.",
        tr: "Pazarda balık satıyorum, beş gün önce kestim.",
        en: "I sell fish at the market and cut myself five days ago."
      }
    },
    {
      id: "q02",
      question: {
        de: "Juckt oder schmerzt die Stelle?",
        tr: "Lezyon kaşınıyor mu, ağrıyor mu?",
        en: "Does the spot itch or hurt?"
      },
      answer: {
        de: "Sie brennt leicht und juckt.",
        tr: "Hafif yanıyor ve kaşınıyor.",
        en: "It burns a little and itches."
      }
    },
    {
      id: "q03",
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
    },
    {
      id: "q04",
      question: {
        de: "Welche Mittel haben Sie genommen?",
        tr: "Hangi ilaçları kullandınız?",
        en: "Which medicines have you taken?"
      },
      answer: {
        de: "Eine antibiotische Salbe, zwei Tage.",
        tr: "İki gün antibiyotikli merhem.",
        en: "An antibiotic ointment for two days."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Berufsanamnese und gezielte Therapie nach Leitlinie",
        tr: "Meslek öyküsü ve kılavuza göre hedefli tedavi",
        en: "Occupational history and targeted treatment by guideline"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur die Salbe fortsetzen",
        tr: "Yalnızca merheme devam etmek",
        en: "Continue the ointment only"
      }
    },
    {
      id: "a03",
      label: {
        de: "Sofort chirurgisch eröffnen",
        tr: "Hemen cerrahi olarak açmak",
        en: "Open it surgically at once"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Schnitt bei der Arbeit mit Fisch",
        tr: "Balık işinde kesik",
        en: "Cut while working with fish"
      }
    },
    {
      id: "r02",
      nextSkill: "morphology",
      label: {
        de: "Violette Plaque mit Randwall",
        tr: "Kenar kabarıklıklı mor plak",
        en: "Purple plaque with a raised rim"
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
