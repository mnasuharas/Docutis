import { t, visit } from './format.mjs'

// Fictional compact visit. Draft, clinician review required. No photograph.
export default {
  version: 1,
  kind: "simulation",
  status: "clinician review required",
  id: "sim-912",
  skill: "safety",
  delayDays: 10,
  exam: {
    de: "Im Gesicht drei gerötete Knoten, einer mit kleiner Fistelöffnung. Keine Fluktuation im Sinne eines reifen Abszesses.",
    tr: "Yüzde üç kızarık nodül, birinde küçük fistül ağzı. Olgun apse anlamında fluktuasyon yok.",
    en: "Three red nodules on the face, one with a small draining opening. No fluctuation of a mature abscess."
  },
  feedback: {
    de: "Warum muss das Labor vorher Bescheid wissen?",
    tr: "Laboratuvar neden önceden bilmeli?",
    en: "Why must the laboratory know in advance?"
  },
  result: {
    de: "Knoten und Fisteln Wochen nach einem kosmetischen Eingriff und nach zwei erfolglosen Antibiotikakuren sprechen für eine atypische Mykobakteriose. Differenzialdiagnosen sind eine gewöhnliche bakterielle Infektion, eine Fremdkörperreaktion und eine tiefe Pilzinfektion. Gewebe für Kultur und PCR darf nicht vollständig in Formalin. Das Labor muss Mykobakterien gezielt suchen und lange bebrüten. Nichttuberkulöse Mykobakteriosen sind nach der RKI Falldefinition keine Tuberkulose und nicht auf demselben Weg meldepflichtig. Eine Therapie wird hier nicht festgelegt.",
    tr: "Kozmetik işlemden haftalar sonra ve iki başarısız antibiyotik küründen sonra nodül ve fistüller atipik mikobakteriyozu düşündürür. Ayırıcı tanıda olağan bakteri enfeksiyonu, yabancı cisim tepkisi ve derin mantar enfeksiyonu vardır. Kültür ve PCR dokusu tamamen formaline konmamalıdır. Laboratuvar mikobakterileri hedefli aramalı ve uzun süre üretmelidir. RKI olgu tanımına göre tüberküloz dışı mikobakteriyoz tüberküloz değildir ve aynı yolla bildirilmez. Burada tedavi belirlenmez.",
    en: "Lumps and draining tracts weeks after a cosmetic procedure and after two failed antibiotic courses suggest atypical mycobacterial infection. Differentials include ordinary bacterial infection, foreign-body reaction and deep fungal infection. Tissue for culture and PCR must not all go into formalin. The laboratory must look specifically for mycobacteria and incubate for a long time. By the RKI case definition, nontuberculous mycobacterial disease is not tuberculosis and is not notifiable by the same route. No treatment is set here."
  },
  sources: [
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC12065458/",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC10824548/",
    "https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Tuberkulose.html",
    "https://www.rki.de/DE/Themen/Infektionskrankheiten/Meldewesen/Falldefinitionen/Downloads/Tuberkulose.pdf?__blob=publicationFile&v=3"
  ],
  complaint: {
    de: "Fiktiver Lehrfall · Nach einer Unterspritzung sind an den Einstichstellen Knoten und Fisteln entstanden.",
    tr: "Kurgusal eğitim vakası · Dolgu işleminden sonra iğne yerlerinde nodül ve fistüller çıktı.",
    en: "Hypothetical teaching case · After an injection treatment, lumps and draining tracts appeared at the needle sites."
  },
  history: [
    {
      id: "q01",
      question: {
        de: "Wann war der Eingriff, und wo?",
        tr: "İşlem ne zaman ve nerede yapıldı?",
        en: "When was the procedure, and where?"
      },
      answer: {
        de: "Vor sechs Wochen in einem Kosmetikstudio, nicht in einer Arztpraxis.",
        tr: "Altı hafta önce bir güzellik salonunda, hekim muayenehanesinde değil.",
        en: "Six weeks ago in a cosmetic studio, not in a medical practice."
      }
    },
    {
      id: "q02",
      question: {
        de: "Was wurde bisher gegeben?",
        tr: "Şimdiye kadar ne verildi?",
        en: "What has been given so far?"
      },
      answer: {
        de: "Zwei Antibiotikakuren ohne dauerhafte Besserung.",
        tr: "İki antibiyotik kürü, kalıcı düzelme yok.",
        en: "Two antibiotic courses without lasting improvement."
      }
    },
    {
      id: "q03",
      question: {
        de: "Fieber oder weitere Herde?",
        tr: "Ateş veya başka lezyon?",
        en: "Fever or further lesions?"
      },
      answer: {
        de: "Kein Fieber. Drei Stellen im Gesicht.",
        tr: "Ateş yok. Yüzde üç lezyon.",
        en: "No fever. Three sites on the face."
      }
    },
    {
      id: "q04",
      question: {
        de: "Wurde schon eine Probe genommen?",
        tr: "Daha önce örnek alındı mı?",
        en: "Has a sample already been taken?"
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
        de: "Gewebe für Kultur und PCR gewinnen, Labor über Mykobakterien informieren",
        tr: "Kültür ve PCR için doku almak, laboratuvara mikobakteri bildirmek",
        en: "Obtain tissue for culture and PCR and tell the laboratory about mycobacteria"
      }
    },
    {
      id: "a02",
      label: {
        de: "Eine dritte gewöhnliche Antibiotikakur geben",
        tr: "Üçüncü bir olağan antibiyotik kürü vermek",
        en: "Give a third ordinary antibiotic course"
      }
    },
    {
      id: "a03",
      label: {
        de: "Alles Gewebe in Formalin geben",
        tr: "Bütün dokuyu formaline koymak",
        en: "Put all tissue into formalin"
      }
    }
  ],
  reasons: [
    {
      id: "r01",
      nextSkill: "history",
      label: {
        de: "Knoten Wochen nach einem kosmetischen Eingriff",
        tr: "Kozmetik işlemden haftalar sonra nodüller",
        en: "Lumps weeks after a cosmetic procedure"
      }
    },
    {
      id: "r02",
      nextSkill: "safety",
      label: {
        de: "Zwei erfolglose Antibiotikakuren",
        tr: "İki başarısız antibiyotik kürü",
        en: "Two failed antibiotic courses"
      }
    },
    {
      id: "r03",
      nextSkill: "morphology",
      label: {
        de: "Fistelöffnung an einem Knoten",
        tr: "Bir nodülde fistül ağzı",
        en: "Draining opening on one lump"
      }
    }
  ]
}
