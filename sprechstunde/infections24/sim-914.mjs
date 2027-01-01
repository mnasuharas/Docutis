import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-914",
  skill: "morphology",
  delayDays: 3,
  exam: {
    de: "Mehrere weiche, hautfarbene, teils gestielte Papeln am Penisschaft. Kein Ulkus. Leistenlymphknoten unauffällig.",
    tr: "Penis gövdesinde birkaç yumuşak, ten rengi, kısmen saplı papül. Ülser yok. Kasık lenf nodları normal.",
    en: "Several soft, skin-coloured, partly stalked papules on the penile shaft. No ulcer. Groin nodes unremarkable."
  },
  feedback: {
    de: "Wann muss eine Gewebeprobe trotzdem erfolgen?",
    tr: "Yine de ne zaman doku örneği gerekir?",
    en: "When is a tissue sample still required?"
  },
  result: {
    de: "Weiche hautfarbene Papeln passen zu Condylomata acuminata. Differenzialdiagnosen sind Condylomata lata der Syphilis, Dellwarzen und eine intraepitheliale Neoplasie. Die europäische Leitlinie von 2019, derzeit in Überarbeitung, erlaubt die klinische Diagnose typischer Warzen. Blutung, Ulzeration oder ein derber Befund verlangen eine Gewebeprobe. Ein einzelnes Ulkus muss auf Syphilis untersucht werden. Partner und weitere STI gehören in die Beratung. Eine Therapie wird hier nicht festgelegt.",
    tr: "Yumuşak ten rengi papüller kondiloma akuminataya uyar. Ayırıcı tanıda sifilizin kondiloma latası, molluskum ve intraepitelyal neoplazi vardır. 2019 Avrupa kılavuzu, şu an yenilenmekte, tipik siğillerde klinik tanıya izin verir. Kanama, ülserasyon veya sert bulgu doku örneği ister. Tek ülser sifiliz için incelenmelidir. Partner ve diğer CYBE danışmaya dahildir. Burada tedavi belirlenmez.",
    en: "Soft skin-coloured papules fit condylomata acuminata. Differentials include condylomata lata of syphilis, molluscum and intraepithelial neoplasia. The 2019 European guideline, currently under review, allows clinical diagnosis of typical warts. Bleeding, ulceration or a firm finding require a tissue sample. A single ulcer must be tested for syphilis. Partners and other STIs belong in counselling. No treatment is set here."
  },
  sources: [
    "https://iusti.org/wp-content/uploads/2026/03/IUSTIHPVGuidelines2020.pdf",
    "https://iusti.org/wp-content/uploads/2026/03/2020-Syphilis-guideline.pdf"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Im Genitalbereich sind kleine hautfarbene Knötchen gewachsen.",
    tr: "Kurgusal eğitim vakası · Genital bölgede küçük ten rengi kabarıklıklar büyüdü.",
    en: "Hypothetical teaching case · Small skin-coloured bumps have grown in the genital area."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Seit wann, und jucken sie?",
        tr: "Ne zamandır, kaşınıyor mu?",
        en: "For how long, and do they itch?"
      },
      answer: {
        de: "Seit vier Wochen. Sie jucken leicht.",
        tr: "Dört haftadır. Hafif kaşınıyor.",
        en: "For four weeks. They itch a little."
      }
    },
    {
      id: "q02",
      question: {
        de: "Bluten sie oder werden sie wund?",
        tr: "Kanıyor mu, yara oluyor mu?",
        en: "Do they bleed or become raw?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      }
    },
    {
      id: "q03",
      question: {
        de: "Hatten Sie früher schon solche Knötchen?",
        tr: "Daha önce böyle kabarıklık oldu mu?",
        en: "Have you had such bumps before?"
      },
      answer: {
        de: "Vor zwei Jahren, damals von selbst weg.",
        tr: "İki yıl önce, o zaman kendiliğinden geçti.",
        en: "Two years ago, they went away on their own then."
      }
    },
    {
      id: "q04",
      question: {
        de: "Gibt es ein einzelnes Geschwür?",
        tr: "Tek bir yara var mı?",
        en: "Is there a single sore?"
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
        de: "Klinisch einordnen, bei Unsicherheit oder Blutung Gewebe sichern und STI mitdenken",
        tr: "Klinik değerlendirmek, belirsizlik veya kanamada doku almak ve CYBE düşünmek",
        en: "Assess clinically, secure tissue if uncertain or bleeding, and consider other STIs"
      }
    },
    {
      id: "a02",
      label: {
        de: "Die Knötchen ohne Untersuchung als harmlos abtun",
        tr: "Muayene etmeden kabarıklıkları zararsız saymak",
        en: "Dismiss the bumps as harmless without examination"
      }
    },
    {
      id: "a03",
      label: {
        de: "Sofort großflächig vereisen, ohne den Partner anzusprechen",
        tr: "Partneri konuşmadan hemen geniş alanı dondurmak",
        en: "Freeze a wide area at once, without mentioning the partner"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "morphology",
      label: {
        de: "Weiche gestielte Papeln ohne Ulkus",
        tr: "Ülsersiz yumuşak saplı papüller",
        en: "Soft stalked papules without ulcer"
      }
    },
    {
      id: "r02",
      nextSkill: "history",
      label: {
        de: "Frühere gleiche Episode",
        tr: "Daha önce aynı atak",
        en: "Earlier similar episode"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Fehlende Blutung",
        tr: "Kanama olmaması",
        en: "Absence of bleeding"
      }
    }
  ]
}
