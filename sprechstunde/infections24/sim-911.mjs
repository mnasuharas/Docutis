import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-911",
  skill: "history",
  delayDays: 14,
  exam: {
    de: "Weißliche, abstreifbare Beläge an Wangenschleimhaut und Zunge. Mehrere Nägel verdickt und brüchig. Mundwinkel eingerissen.",
    tr: "Yanak mukozası ve dilde silinebilen beyazımsı tabakalar. Birkaç tırnak kalın ve kırılgan. Ağız köşeleri çatlak.",
    en: "Whitish coatings that wipe off on buccal mucosa and tongue. Several nails thickened and brittle. Mouth corners fissured."
  },
  feedback: {
    de: "Warum reicht ein weiteres lokales Mittel nicht?",
    tr: "Bir lokal ilaç daha neden yetmez?",
    en: "Why is another local medicine not enough?"
  },
  result: {
    de: "Seit der Kindheit wiederkehrende Mundbeläge und Nageldystrophie sprechen für eine chronische mukokutane Candidose. Differenzialdiagnosen sind gewöhnlicher Soor nach Antibiotika, ein Immundefekt anderer Art und eine Nagelmykose allein. Die Abklärung gehört in fachkundige Hand, weil eine Immunstörung zugrunde liegen kann. Ein weiteres lokales Mittel ohne Ursachenklärung ist unzureichend. Eine genetische oder immunologische Diagnose wird in diesem Lehrfall nicht erfunden.",
    tr: "Çocukluktan beri tekrarlayan ağız tabakaları ve tırnak bozukluğu kronik mukokutanöz kandidiyazı düşündürür. Ayırıcı tanıda antibiyotik sonrası olağan pamukçuk, başka tür bağışıklık yetmezliği ve yalnızca tırnak mantarı vardır. Altta bağışıklık bozukluğu olabileceği için inceleme uzman ele aittir. Neden araştırılmadan bir lokal ilaç daha yetersizdir. Bu eğitim vakasında genetik veya immünolojik tanı uydurulmaz.",
    en: "Recurrent mouth coatings and nail dystrophy since childhood suggest chronic mucocutaneous candidiasis. Differentials include ordinary thrush after antibiotics, another immune defect and nail fungus alone. Work-up belongs in expert hands because an immune disorder may underlie it. Another local medicine without looking for the cause is insufficient. No genetic or immune diagnosis is invented in this teaching case."
  },
  sources: [
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC10847319/"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Seit der Kindheit habe ich immer wieder weißliche Beläge im Mund und brüchige Nägel.",
    tr: "Kurgusal eğitim vakası · Çocukluğumdan beri ağızda tekrarlayan beyazımsı tabakalar ve kırılgan tırnaklarım var.",
    en: "Hypothetical teaching case · Since childhood I have had recurrent whitish coatings in the mouth and brittle nails."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Wie oft kommt der Belag im Mund?",
        tr: "Ağızdaki tabaka ne sıklıkta oluyor?",
        en: "How often does the coating in the mouth return?"
      },
      answer: {
        de: "Mehrmals im Jahr, trotz lokaler Mittel.",
        tr: "Yılda birkaç kez, lokal ilaçlara rağmen.",
        en: "Several times a year, despite local treatment."
      }
    },
    {
      id: "q02",
      question: {
        de: "Gibt es weitere Infekte?",
        tr: "Başka enfeksiyonlar var mı?",
        en: "Are there other infections?"
      },
      answer: {
        de: "Häufige Atemwegsinfekte als Kind.",
        tr: "Çocukken sık solunum yolu enfeksiyonu.",
        en: "Frequent respiratory infections as a child."
      }
    },
    {
      id: "q03",
      question: {
        de: "Nehmen Sie Kortison oder Antibiotika dauerhaft?",
        tr: "Sürekli kortizon veya antibiyotik alıyor musunuz?",
        en: "Do you take corticosteroid or antibiotics long term?"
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
        de: "Gibt es ähnliche Fälle in der Familie?",
        tr: "Ailede benzer olgu var mı?",
        en: "Are there similar cases in the family?"
      },
      answer: {
        de: "Meine Schwester hat auch oft Mundbeläge.",
        tr: "Kız kardeşimde de sık ağız tabakası olur.",
        en: "My sister also often has coatings in the mouth."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Wiederkehrenden Verlauf dokumentieren und immunologisch abklären lassen",
        tr: "Tekrarlayan seyri kaydetmek ve immünolojik inceleme istemek",
        en: "Document the recurrent course and arrange immune evaluation"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur erneut ein lokales Mittel geben",
        tr: "Yalnızca yeniden lokal ilaç vermek",
        en: "Give another local medicine only"
      }
    },
    {
      id: "a03",
      label: {
        de: "Die Nägel ohne weitere Abklärung entfernen",
        tr: "Ek inceleme olmadan tırnakları almak",
        en: "Remove the nails without further work-up"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Beginn in der Kindheit und familiäre Häufung",
        tr: "Çocuklukta başlangıç ve ailede kümelenme",
        en: "Childhood onset and familial clustering"
      }
    },
    {
      id: "r02",
      nextSkill: "morphology",
      label: {
        de: "Mundbeläge und Nageldystrophie zusammen",
        tr: "Ağız tabakası ve tırnak bozukluğu birlikte",
        en: "Mouth coatings and nail dystrophy together"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Häufige Infekte in der Kindheit",
        tr: "Çocuklukta sık enfeksiyon",
        en: "Frequent infections in childhood"
      }
    }
  ]
}
