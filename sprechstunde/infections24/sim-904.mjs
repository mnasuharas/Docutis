import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-904",
  skill: "differential",
  delayDays: 3,
  exam: {
    de: "Perioral und am Kinn gruppierte Pusteln und einzelne Knoten. Wenige Komedonen. Keine Teleangiektasien.",
    tr: "Ağız çevresi ve çenede gruplu püstüller ve tek tek nodüller. Az komedon. Telenjiektazi yok.",
    en: "Grouped pustules and a few nodules around the mouth and chin. Few comedones. No telangiectasia."
  },
  feedback: {
    de: "Welche Probe trennt diese Form von der gewöhnlichen Akne?",
    tr: "Bu biçimi olağan akneden hangi örnek ayırır?",
    en: "Which sample separates this form from ordinary acne?"
  },
  result: {
    de: "Lange Antibiotikagabe und neue periorale Pusteln sprechen für eine gramnegative Follikulitis. Differenzialdiagnosen sind eine Verschlechterung der Akne, eine Hefefollikulitis und eine Steroidakne. Eine Kultur aus der Pustel ist sinnvoll, weil die Therapie vom Erreger abhängt. Eine weitere Verlängerung desselben Antibiotikums ohne Probe ist unzureichend. Die historische Staphylokokkenleitlinie verlangt bei Therapieversagen Kultur und Antibiogramm.",
    tr: "Uzun antibiyotik kullanımı ve yeni perioral püstüller gram negatif foliküliti düşündürür. Ayırıcı tanıda aknenin kötüleşmesi, maya foliküliti ve steroid aknesi vardır. Tedavi etkene bağlı olduğu için püstül kültürü yararlıdır. Örnek almadan aynı antibiyotiği uzatmak yetersizdir. Tarihsel stafilokok kılavuzu tedavi başarısızlığında kültür ve antibiyogram ister.",
    en: "Long antibiotic use and new perioral pustules suggest gram-negative folliculitis. Differentials include worsening acne, yeast folliculitis and steroid acne. Culture from a pustule is useful because treatment depends on the organism. Extending the same antibiotic without a sample is insufficient. The historical staphylococcal guideline asks for culture and susceptibility testing when treatment fails."
  },
  sources: [
    "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Aerzte/Leitlinien/013-038l_S2k_Staphyococcus_aureus_2011-09.pdf",
    "https://www.mdpi.com/2079-9284/10/3/89"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Trotz langer Antibiotikatherapie kommen im Gesicht neue Pusteln.",
    tr: "Kurgusal eğitim vakası · Uzun antibiyotik tedavisine rağmen yüzde yeni püstüller çıkıyor.",
    en: "Hypothetical teaching case · Despite long antibiotic treatment, new pustules keep appearing on my face."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Wie lange nehmen Sie schon Tabletten gegen die Haut?",
        tr: "Cilt için ne zamandır hap alıyorsunuz?",
        en: "How long have you been taking tablets for the skin?"
      },
      answer: {
        de: "Seit acht Monaten, zuletzt Doxycyclin.",
        tr: "Sekiz aydır, son olarak doksisiklin.",
        en: "For eight months, most recently doxycycline."
      }
    },
    {
      id: "q02",
      question: {
        de: "Wo sitzen die neuen Pusteln?",
        tr: "Yeni püstüller nerede?",
        en: "Where are the new pustules?"
      },
      answer: {
        de: "Um Mund und Kinn, nicht auf der Stirn.",
        tr: "Ağız ve çene çevresinde, alında değil.",
        en: "Around the mouth and chin, not on the forehead."
      }
    },
    {
      id: "q03",
      question: {
        de: "Juckt es, oder schmerzt es?",
        tr: "Kaşınıyor mu, ağrıyor mu?",
        en: "Does it itch or hurt?"
      },
      answer: {
        de: "Es schmerzt eher.",
        tr: "Daha çok ağrıyor.",
        en: "It hurts more than itches."
      }
    },
    {
      id: "q04",
      question: {
        de: "Haben Sie Kortison im Gesicht benutzt?",
        tr: "Yüzde kortizon kullandınız mı?",
        en: "Have you used corticosteroid on the face?"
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
        de: "Pustelinhalt für Gramfärbung und Kultur gewinnen",
        tr: "Gram ve kültür için püstül içeriği almak",
        en: "Take pustule contents for Gram stain and culture"
      }
    },
    {
      id: "a02",
      label: {
        de: "Das Antibiotikum einfach verlängern",
        tr: "Antibiyotiği yalnızca uzatmak",
        en: "Simply extend the antibiotic"
      }
    },
    {
      id: "a03",
      label: {
        de: "Nur die Pflege umstellen",
        tr: "Yalnızca bakımı değiştirmek",
        en: "Change skin care only"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Monatelange Antibiotikatherapie",
        tr: "Aylarca antibiyotik tedavisi",
        en: "Antibiotic treatment for months"
      }
    },
    {
      id: "r02",
      nextSkill: "morphology",
      label: {
        de: "Neue Pusteln um Mund und Kinn",
        tr: "Ağız ve çene çevresinde yeni püstüller",
        en: "New pustules around mouth and chin"
      }
    },
    {
      id: "r03",
      nextSkill: "differential",
      label: {
        de: "Fehlende Komedonen",
        tr: "Komedon olmaması",
        en: "Absence of comedones"
      }
    }
  ]
}
