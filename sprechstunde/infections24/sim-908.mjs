import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-908",
  skill: "differential",
  delayDays: 2,
  exam: {
    de: "Am oberen Rücken zahlreiche gleichförmige follikuläre Papeln und Pusteln. Keine Komedonen. Gesicht frei.",
    tr: "Üst sırtta çok sayıda birbirinin aynı foliküler papül ve püstül. Komedon yok. Yüz sağlam.",
    en: "Numerous uniform follicular papules and pustules on the upper back. No comedones. Face clear."
  },
  feedback: {
    de: "Warum verschlechtern weitere Antibiotika das Bild oft?",
    tr: "Daha fazla antibiyotik tabloyu neden sık kötüleştirir?",
    en: "Why do further antibiotics often worsen the picture?"
  },
  result: {
    de: "Gleichförmige juckende Pusteln ohne Komedonen sprechen für eine Malassezia Follikulitis. Differenzialdiagnosen sind Akne, bakterielle Follikulitis und Steroidakne. Die Mikroskopie des Pustelinhalts kann Hefen zeigen. Antibiotika behandeln die Ursache nicht und können das Bild verschlechtern. Eine antimykotische Therapie wird hier nicht dosiert. Rückfälle sind häufig.",
    tr: "Komedonsuz birbirinin aynı kaşıntılı püstüller Malassezia folikülitini düşündürür. Ayırıcı tanıda akne, bakteriyel folikülit ve steroid aknesi vardır. Püstül içeriğinin mikroskopisi maya gösterebilir. Antibiyotikler nedeni tedavi etmez ve tabloyu kötüleştirebilir. Burada antifungal tedavi dozlanmaz. Nüksler sıktır.",
    en: "Uniform itchy pustules without comedones suggest Malassezia folliculitis. Differentials include acne, bacterial folliculitis and steroid acne. Microscopy of pustule contents can show yeasts. Antibiotics do not treat the cause and can worsen the picture. Antifungal treatment is not dosed here. Relapses are common."
  },
  sources: [
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC11633069/"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Auf dem Rücken jucken gleich große Pickel, die auf Aknemittel nicht besser werden.",
    tr: "Kurgusal eğitim vakası · Sırtımda aynı boyda sivilceler kaşınıyor, akne ilaçlarıyla düzelmiyor.",
    en: "Hypothetical teaching case · On my back, equal-sized spots itch and do not improve with acne treatment."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Wie lange, und was wurde gegeben?",
        tr: "Ne zamandır, ne verildi?",
        en: "For how long, and what was given?"
      },
      answer: {
        de: "Seit drei Monaten. Zwei Antibiotikacremes.",
        tr: "Üç aydır. İki antibiyotik kremi.",
        en: "For three months. Two antibiotic creams."
      }
    },
    {
      id: "q02",
      question: {
        de: "Juckt es, oder schmerzt es?",
        tr: "Kaşınıyor mu, ağrıyor mu?",
        en: "Does it itch or hurt?"
      },
      answer: {
        de: "Es juckt deutlich.",
        tr: "Belirgin kaşınıyor.",
        en: "It itches clearly."
      }
    },
    {
      id: "q03",
      question: {
        de: "Gibt es Mitesser?",
        tr: "Siyah nokta var mı?",
        en: "Are there blackheads?"
      },
      answer: {
        de: "Nein, die Stellen sehen alle gleich aus.",
        tr: "Hayır, lezyonların hepsi aynı görünüyor.",
        en: "No, the spots all look the same."
      }
    },
    {
      id: "q04",
      question: {
        de: "Schwitzen Sie stark oder tragen Sie enge Kleidung?",
        tr: "Çok terliyor musunuz, dar giysi giyiyor musunuz?",
        en: "Do you sweat heavily or wear tight clothes?"
      },
      answer: {
        de: "Ja, beim Sport.",
        tr: "Evet, sporda.",
        en: "Yes, during sport."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Pustelinhalt mikroskopisch auf Hefen untersuchen",
        tr: "Püstül içeriğini maya için mikroskopta incelemek",
        en: "Examine pustule contents microscopically for yeasts"
      }
    },
    {
      id: "a02",
      label: {
        de: "Ein weiteres Antibiotikum geben",
        tr: "Bir antibiyotik daha vermek",
        en: "Give another antibiotic"
      }
    },
    {
      id: "a03",
      label: {
        de: "Nur die Sportkleidung wechseln",
        tr: "Yalnızca spor giysisini değiştirmek",
        en: "Change sports clothing only"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "morphology",
      label: {
        de: "Gleichförmige Pusteln ohne Komedonen",
        tr: "Komedonsuz birbirinin aynı püstüller",
        en: "Uniform pustules without comedones"
      }
    },
    {
      id: "r02",
      nextSkill: "history",
      label: {
        de: "Juckreiz und fehlendes Ansprechen auf Antibiotika",
        tr: "Kaşıntı ve antibiyotiğe yanıtsızlık",
        en: "Itch and failure to respond to antibiotics"
      }
    },
    {
      id: "r03",
      nextSkill: "differential",
      label: {
        de: "Freies Gesicht",
        tr: "Sağlam yüz",
        en: "Clear face"
      }
    }
  ]
}
