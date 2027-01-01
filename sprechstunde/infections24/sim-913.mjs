import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-913",
  skill: "differential",
  delayDays: 2,
  exam: {
    de: "Gruppierte, flache Erosionen auf gerötetem Grund an der Vulva. Kein einzelnes derbes Ulkus. Leistenlymphknoten leicht druckschmerzhaft.",
    tr: "Vulvada kızarık zeminde gruplu, yüzeyel erozyonlar. Tek sert ülser yok. Kasık lenf nodları hafif hassas.",
    en: "Grouped shallow erosions on a red base on the vulva. No single firm ulcer. Groin nodes slightly tender."
  },
  feedback: {
    de: "Warum reicht der Blick allein nicht?",
    tr: "Yalnızca bakmak neden yetmez?",
    en: "Why is looking alone not enough?"
  },
  result: {
    de: "Wiederkehrende gruppierte Erosionen mit Kribbeln sprechen für einen genitalen Herpes. Differenzialdiagnosen sind Syphilis, ein Trauma und eine Candidose. Die europäische Leitlinie von 2024 empfiehlt den Nachweis aus der Läsion und bei der ersten Episode eine frühe antivirale Therapie. Ein einzelnes derbes Ulkus muss trotzdem auf Syphilis untersucht werden. Partnerberatung gehört dazu. Eine Dosis wird hier nicht zusätzlich festgelegt. Die Leitlinie rät von topischen Virustatika ab.",
    tr: "Karıncalanmayla tekrarlayan gruplu erozyonlar genital herpes düşündürür. Ayırıcı tanıda sifiliz, travma ve kandidiyaz vardır. 2024 Avrupa kılavuzu lezyondan tanı ve ilk atakta erken antiviral tedavi önerir. Tek sert ülser yine de sifiliz için incelenmelidir. Partner danışmanlığı dahildir. Burada ek doz belirlenmez. Kılavuz topikal antivirallerden kaçınılmasını söyler.",
    en: "Recurrent grouped erosions with tingling suggest genital herpes. Differentials include syphilis, trauma and candidiasis. The 2024 European guideline recommends detection from the lesion and early antiviral treatment in a first episode. A single firm ulcer must still be tested for syphilis. Partner counselling belongs in the care. No additional dose is set here. The guideline advises against topical antivirals."
  },
  sources: [
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC11934026/",
    "https://iusti.org/wp-content/uploads/2026/03/2020-Syphilis-guideline.pdf"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Im Genitalbereich brennt es, und es sind kleine wunde Stellen entstanden.",
    tr: "Kurgusal eğitim vakası · Genital bölgede yanma var ve küçük yaralar çıktı.",
    en: "Hypothetical teaching case · There is burning in the genital area, and small sores have appeared."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Hatten Sie so etwas schon einmal?",
        tr: "Daha önce böyle bir şey oldu mu?",
        en: "Have you had this before?"
      },
      answer: {
        de: "Ja, zweimal in diesem Jahr, immer an derselben Stelle.",
        tr: "Evet, bu yıl iki kez, hep aynı yerde.",
        en: "Yes, twice this year, always in the same place."
      }
    },
    {
      id: "q02",
      question: {
        de: "Was spüren Sie vorher?",
        tr: "Öncesinde ne hissediyorsunuz?",
        en: "What do you feel beforehand?"
      },
      answer: {
        de: "Ein Kribbeln, dann kommen die Stellen.",
        tr: "Karıncalanma, sonra lezyonlar çıkıyor.",
        en: "Tingling, then the spots appear."
      }
    },
    {
      id: "q03",
      question: {
        de: "Gibt es einen derben Knoten in der Leiste?",
        tr: "Kasıkta sert bir şişlik var mı?",
        en: "Is there a firm lump in the groin?"
      },
      answer: {
        de: "Die Leiste ist etwas druckschmerzhaft.",
        tr: "Kasık biraz hassas.",
        en: "The groin is a little tender."
      }
    },
    {
      id: "q04",
      question: {
        de: "Hatten Sie neue Sexualkontakte?",
        tr: "Yeni cinsel temasınız oldu mu?",
        en: "Have you had new sexual contacts?"
      },
      answer: {
        de: "Eine feste Partnerschaft. Der Partner hatte früher Lippenbläschen.",
        tr: "Sabit bir ilişkim var. Partnerimin daha önce dudak uçuğu oldu.",
        en: "A steady relationship. My partner has had lip blisters before."
      }
    }
  ],
  actions: [
    {
      id: "a01",
      label: {
        de: "Abstrich für den Virusnachweis und weitere Ulkusdiagnostik",
        tr: "Virüs tanısı için sürüntü ve diğer ülser incelemesi",
        en: "Swab for virus detection and further ulcer work-up"
      }
    },
    {
      id: "a02",
      label: {
        de: "Nur eine Pflegecreme geben",
        tr: "Yalnızca bakım kremi vermek",
        en: "Give only a care cream"
      }
    },
    {
      id: "a03",
      label: {
        de: "Ohne Test sofort nur gegen eine bakterielle Ursache behandeln",
        tr: "Test yapmadan hemen yalnızca bakteri nedenine yönelik tedavi",
        en: "Treat at once only for a bacterial cause, without a test"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Wiederkehr an derselben Stelle mit Kribbeln",
        tr: "Aynı yerde karıncalanmayla nüks",
        en: "Recurrence at the same site with tingling"
      }
    },
    {
      id: "r02",
      nextSkill: "morphology",
      label: {
        de: "Gruppierte Erosionen statt eines derben Ulkus",
        tr: "Sert ülser yerine gruplu erozyonlar",
        en: "Grouped erosions rather than a firm ulcer"
      }
    },
    {
      id: "r03",
      nextSkill: "safety",
      label: {
        de: "Mögliche weitere Ursachen eines Genitalulkus",
        tr: "Genital ülserin olası diğer nedenleri",
        en: "Possible other causes of a genital ulcer"
      }
    }
  ]
}
