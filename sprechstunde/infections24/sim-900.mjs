import { a, d, ddx, e, i, q, scene, st, t, visit } from "./format.mjs"

// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: false,
  id: "sim-900",
  skill: "history",
  level: "resident",
  patient: {
    who: {
      de: "Patient, 27 Jahre",
      tr: "27 yaşında erkek hasta",
      en: "Man, 27"
    },
    visit: {
      de: "Überweisung wegen schmerzhaftem Stuhlgang",
      tr: "Ağrılı dışkılama nedeniyle sevk",
      en: "Referral for painful bowel movements"
    }
  },
  opening: {
    de: "Seit zwei Wochen tut der Stuhlgang weh, und in der Leiste ist ein schmerzhafter Knoten. Antibiotika für eine Woche haben nicht geholfen.",
    tr: "İki haftadır dışkılama ağrılı, kasıkta da ağrılı bir şişlik var. Bir haftalık antibiyotik işe yaramadı.",
    en: "For two weeks bowel movements have hurt, and there is a painful lump in the groin. Antibiotics for one week did not help."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Was kam zuerst, der Schmerz beim Stuhlgang oder der Knoten?",
        tr: "Önce dışkılama ağrısı mı, şişlik mi?",
        en: "What came first, pain on passing stool or the lump?"
      },
      answer: {
        de: "Zuerst Ausfluss und Schmerz, dann der Knoten in der Leiste.",
        tr: "Önce akıntı ve ağrı, sonra kasıktaki şişlik.",
        en: "First discharge and pain, then the lump in the groin."
      },
      note: {
        kind: "positive",
        text: {
          de: "Proktitisbeschwerden vor dem Leistenknoten",
          tr: "Kasık şişliğinden önce proktit yakınması",
          en: "Proctitis symptoms before the groin lump"
        }
      },
      why: {
        text: {
          de: "Bei Proktitis und Leistenknoten muss an diese Ursache gedacht werden, besonders nach einer kurzen Standardtherapie ohne Erfolg.",
          tr: "Proktit ve kasık nodunda, kısa standart tedavi işe yaramadıysa bu neden düşünülmelidir.",
          en: "With proctitis and a groin node, this cause must be considered, especially after a short standard course without success."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "contacts",
      weight: "safety",
      question: {
        de: "Gab es in den letzten Wochen neue Sexualkontakte?",
        tr: "Son haftalarda yeni cinsel temas oldu mu?",
        en: "Have there been new sexual contacts in recent weeks?"
      },
      answer: {
        de: "Ja, Kontakte mit Männern, nicht immer mit Kondom.",
        tr: "Evet, erkeklerle temas, her zaman kondom yoktu.",
        en: "Yes, contacts with men, not always with a condom."
      },
      note: {
        kind: "positive",
        text: {
          de: "Neue Kontakte mit Männern, Kondom nicht durchgehend",
          tr: "Erkeklerle yeni temas, kondom sürekli değil",
          en: "New contacts with men, condom not always used"
        }
      },
      why: {
        text: {
          de: "In Europa betrifft diese Erkrankung vor allem Männer, die Sex mit Männern haben. Die Partneruntersuchung gehört dazu.",
          tr: "Avrupa’da bu hastalık özellikle erkeklerle seks yapan erkekleri etkiler. Partner muayenesi dahildir.",
          en: "In Europe this disease mainly affects men who have sex with men. Partner examination belongs in the care."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    },
    {
      id: "q03",
      topic: "previous",
      weight: "key",
      question: {
        de: "Welches Antibiotikum war das, und wie lange?",
        tr: "Hangi antibiyotikti, ne kadar süre?",
        en: "Which antibiotic was it, and for how long?"
      },
      answer: {
        de: "Doxycyclin für sieben Tage. Es wurde nicht besser.",
        tr: "Yedi gün doksisiklin. Düzelmedi.",
        en: "Doxycycline for seven days. It did not get better."
      },
      note: {
        kind: "positive",
        text: {
          de: "Sieben Tage Doxycyclin ohne Besserung",
          tr: "Yedi gün doksisiklin, düzelme yok",
          en: "Seven days of doxycycline without improvement"
        }
      },
      why: {
        text: {
          de: "Sieben Tage reichen für diese Form nicht. Die Leitlinie nennt 21 Tage.",
          tr: "Bu biçim için yedi gün yetmez. Kılavuz 21 gün der.",
          en: "Seven days are not enough for this form. The guideline names 21 days."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    },
    {
      id: "q04",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Wie ist Ihr letzter HIV Test, und nehmen Sie PrEP?",
        tr: "Son HIV testiniz nasıl, PrEP kullanıyor musunuz?",
        en: "What was your last HIV test, and do you take PrEP?"
      },
      answer: {
        de: "Negativ vor acht Monaten. PrEP ja.",
        tr: "Sekiz ay önce negatif. PrEP evet.",
        en: "Negative eight months ago. PrEP, yes."
      },
      note: {
        kind: "positive",
        text: {
          de: "PrEP, HIV Test vor acht Monaten negativ",
          tr: "PrEP, HIV testi sekiz ay önce negatif",
          en: "PrEP, HIV test negative eight months ago"
        }
      },
      why: {
        text: {
          de: "Diese Angabe ändert Untersuchung, Behandlung oder Schutz anderer.",
          tr: "Bu bilgi muayeneyi, tedaviyi veya başkalarının korunmasını değiştirir.",
          en: "This information changes examination, treatment or protection of others."
        },
        basis: "interpretation",
        refs: []
      }
    },
    {
      id: "q05",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Fieber, Blut im Stuhl oder starke Bauchschmerzen?",
        tr: "Ateş, dışkıda kan veya şiddetli karın ağrısı?",
        en: "Fever, blood in the stool or severe abdominal pain?"
      },
      answer: {
        de: "Leichtes Fieber, kein Blut.",
        tr: "Hafif ateş, kan yok.",
        en: "Mild fever, no blood."
      },
      note: {
        kind: "positive",
        text: {
          de: "Leichtes Fieber, kein Blut im Stuhl",
          tr: "Hafif ateş, dışkıda kan yok",
          en: "Mild fever, no blood in the stool"
        }
      },
      why: {
        text: {
          de: "Diese Angabe ändert Untersuchung, Behandlung oder Schutz anderer.",
          tr: "Bu bilgi muayeneyi, tedaviyi veya başkalarının korunmasını değiştirir.",
          en: "This information changes examination, treatment or protection of others."
        },
        basis: "interpretation",
        refs: []
      }
    },
    {
      id: "q06",
      topic: "previous",
      weight: "useful",
      question: {
        de: "Wurde schon ein Abstrich gemacht?",
        tr: "Daha önce sürüntü alındı mı?",
        en: "Has a swab already been taken?"
      },
      answer: {
        de: "Ja, der Befund war positiv. Die genaue Form wurde nicht bestimmt.",
        tr: "Evet, sonuç pozitifti. Kesin biçim belirlenmedi.",
        en: "Yes, the result was positive. The exact form was not determined."
      },
      note: {
        kind: "positive",
        text: {
          de: "Positiver Abstrich ohne Bestimmung der Form",
          tr: "Biçim ayrımı olmadan pozitif sürüntü",
          en: "Positive swab without typing the form"
        }
      },
      why: {
        text: {
          de: "Ein positiver Nachweis muss bei diesem Bild auf die invasive Form geprüft werden.",
          tr: "Bu tabloda pozitif sonuç invaziv biçim için kontrol edilmelidir.",
          en: "A positive result in this picture must be checked for the invasive form."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    },
    {
      id: "q07",
      topic: "symptoms",
      weight: "useful",
      question: {
        de: "Gibt es ein Geschwür?",
        tr: "Ülser var mı?",
        en: "Is there an ulcer?"
      },
      answer: {
        de: "Ich habe keines bemerkt.",
        tr: "Fark etmedim.",
        en: "I have not noticed one."
      },
      note: {
        kind: "negative",
        text: {
          de: "Kein Ulkus bemerkt",
          tr: "Ülser fark edilmedi",
          en: "No ulcer noticed"
        }
      }
    },
    {
      id: "q08",
      topic: "medication",
      weight: "background",
      question: {
        de: "Nehmen Sie sonst regelmäßig etwas?",
        tr: "Başka düzenli ilaç kullanıyor musunuz?",
        en: "Do you take anything else regularly?"
      },
      answer: {
        de: "Nur die PrEP.",
        tr: "Yalnızca PrEP.",
        en: "PrEP only."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Nur PrEP",
          tr: "Yalnızca PrEP",
          en: "PrEP only"
        }
      }
    },
    {
      id: "q09",
      topic: "allergy",
      weight: "safety",
      question: {
        de: "Welche Arzneimittel vertragen Sie nicht?",
        tr: "Hangi ilaçları kullanamıyorsunuz?",
        en: "Which medicines can you not take?"
      },
      answer: {
        de: "Keine bekannt.",
        tr: "Bilinen yok.",
        en: "None known."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Unverträglichkeit",
          tr: "İntolerans yok",
          en: "No intolerance"
        }
      },
      why: {
        text: {
          de: "Diese Angabe ändert Untersuchung, Behandlung oder Schutz anderer.",
          tr: "Bu bilgi muayeneyi, tedaviyi veya başkalarının korunmasını değiştirir.",
          en: "This information changes examination, treatment or protection of others."
        },
        basis: "interpretation",
        refs: []
      }
    },
    {
      id: "q10",
      topic: "expectations",
      weight: "useful",
      question: {
        de: "Was möchten Sie heute geklärt haben?",
        tr: "Bugün neyin netleşmesini istiyorsunuz?",
        en: "What do you want clarified today?"
      },
      answer: {
        de: "Ob die Stelle gefährlich ist und welche Probe nötig ist.",
        tr: "Lezyonun tehlikeli olup olmadığı ve hangi örneğin gerektiği.",
        en: "Whether the lesion is dangerous and which sample is needed."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Gefahr und Probe",
          tr: "Tehlike ve örnek sorusu",
          en: "Question about danger and sample"
        }
      }
    }
  ],
  meds: [],
  exam: [
    {
      id: "e01",
      weight: "key",
      label: {
        de: "Leiste und Afterregion ansehen",
        tr: "Kasık ve anüs bölgesine bakmak",
        en: "Inspect groin and anal region"
      },
      findings: [
        {
          aspect: "nodes",
          kind: "positive",
          text: {
            de: "Rechts ein druckschmerzhafter, vergrößerter Leistenlymphknoten",
            tr: "Sağda hassas, büyümüş kasık lenf nodu",
            en: "Tender enlarged groin node on the right"
          }
        },
        {
          aspect: "mucosa",
          kind: "positive",
          text: {
            de: "Rötung und Schleim am After, kein sichtbares Ulkus",
            tr: "Anüste kızarıklık ve mukus, görünür ülser yok",
            en: "Redness and mucus at the anus, no visible ulcer"
          }
        }
      ],
      why: {
        text: {
          de: "Leistenknoten und Proktitis zusammen sind der Anlass für die gezielte Diagnostik.",
          tr: "Kasık nodu ve proktit birlikte hedefli tanının gerekçesidir.",
          en: "Groin nodes and proctitis together are the reason for targeted testing."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "safety",
      label: {
        de: "Bauch und Allgemeinzustand",
        tr: "Karın ve genel durum",
        en: "Abdomen and general condition"
      },
      findings: [
        {
          aspect: "general",
          kind: "positive",
          text: {
            de: "Temperatur 37,8 °C",
            tr: "Ateş 37,8 °C",
            en: "Temperature 37.8 °C"
          }
        },
        {
          aspect: "other",
          kind: "negative",
          text: {
            de: "Bauch weich, kein Loslassschmerz",
            tr: "Karın yumuşak, bırakma ağrısı yok",
            en: "Abdomen soft, no rebound tenderness"
          }
        }
      ],
      why: {
        text: {
          de: "Dieser Untersuchungsschritt ändert die Einordnung oder die Sicherheit.",
          tr: "Bu muayene adımı değerlendirmeyi veya güvenliği değiştirir.",
          en: "This examination step changes the assessment or safety."
        },
        basis: "interpretation",
        refs: []
      }
    },
    {
      id: "e03",
      weight: "useful",
      label: {
        de: "Genitale Haut",
        tr: "Genital deri",
        en: "Genital skin"
      },
      findings: [
        {
          aspect: "primary",
          kind: "negative",
          text: {
            de: "Kein Ulkus am Genitale",
            tr: "Genitalde ülser yok",
            en: "No genital ulcer"
          }
        }
      ]
    }
  ],
  tests: [
    {
      id: "i01",
      timing: "now",
      label: {
        de: "Abstrich aus dem Enddarm mit Bestimmung der invasiven Form",
        tr: "İnvaziv biçim tayiniyle rektum sürüntüsü",
        en: "Rectal swab with typing of the invasive form"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Probe abgenommen.",
          tr: "Örnek alındı.",
          en: "Sample taken."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Ein positiver Chlamydiennachweis soll mit einem zweiten Test der invasiven Form zugeordnet werden.",
          tr: "Pozitif klamidya sonucu ikinci bir testle invaziv biçime ayrılmalıdır.",
          en: "A positive chlamydia result should be assigned to the invasive form by a second test."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "now",
      label: {
        de: "HIV und weitere STI Diagnostik anbieten",
        tr: "HIV ve diğer CYBE incelemesi önermek",
        en: "Offer HIV and further STI tests"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Mit Einverständnis.",
          tr: "Onamla.",
          en: "With consent."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Begleitinfektionen sind häufig genug, um sie anzubieten.",
          tr: "Eşlik eden enfeksiyonlar önerilecek kadar sıktır.",
          en: "Accompanying infections are common enough to offer testing."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    },
    {
      id: "i03",
      timing: "none",
      label: {
        de: "Den Knoten ohne Probe aufschneiden",
        tr: "Şişliği örnek almadan kesmek",
        en: "Incise the lump without a sample"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Nicht der erste Schritt.",
          tr: "İlk adım değildir.",
          en: "Not the first step."
        }
      },
      grade: "unsafe",
      why: {
        text: {
          de: "Eine Inzision ohne Diagnostik und ohne Therapieplan kann schaden.",
          tr: "Tanı ve tedavi planı olmadan kesi zarar verebilir.",
          en: "Incision without diagnostics and a treatment plan can harm."
        },
        basis: "interpretation",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    }
  ],
  steps: [
    {
      id: "d01",
      kind: "differential",
      visit: 1,
      pick: [
        1,
        1
      ],
      ranked: true,
      prompt: {
        de: "Was fehlt nach der ersten Woche Antibiotikum?",
        tr: "Bir haftalık antibiyotikten sonra ne eksik?",
        en: "What is missing after the first week of antibiotic?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Invasive Form gezielt nachweisen lassen",
            tr: "İnvaziv biçimi hedefli olarak göstermek",
            en: "Have the invasive form specifically identified"
          },
          why: {
            text: {
              de: "Ohne Typisierung bleibt unklar, ob die kurze Therapie ausreicht.",
              tr: "Tiplendirme olmadan kısa tedavinin yetip yetmediği belirsiz kalır.",
              en: "Without typing it stays unclear whether the short course is enough."
            },
            basis: "guideline",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Dieselbe Woche Antibiotikum wiederholen",
            tr: "Aynı bir haftalık antibiyotiği yinelemek",
            en: "Repeat the same week of antibiotic"
          },
          why: {
            text: {
              de: "Die Wiederholung der zu kurzen Therapie löst das Problem nicht.",
              tr: "Çok kısa tedaviyi yinelemek sorunu çözmez.",
              en: "Repeating the too-short course does not solve the problem."
            },
            basis: "guideline",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Den Knoten als Abszess ohne Probe eröffnen",
            tr: "Şişliği örnek almadan apse gibi açmak",
            en: "Open the lump as an abscess without a sample"
          },
          why: {
            text: {
              de: "Ohne Diagnose und ohne passenden Therapieplan ist die Eröffnung riskant.",
              tr: "Tanı ve uygun tedavi planı olmadan açmak risklidir.",
              en: "Opening it without a diagnosis and a suitable treatment plan is risky."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Nur eine Stuhlprobe auf gewöhnliche Darmkeime",
            tr: "Yalnızca olağan bağırsak etkenleri için dışkı örneği",
            en: "Only a stool sample for ordinary bowel organisms"
          },
          why: {
            text: {
              de: "Das kann ergänzen, ersetzt die gezielte Diagnostik nicht.",
              tr: "Bu destek olabilir, hedefli tanının yerini tutmaz.",
              en: "This can add information. It does not replace targeted testing."
            },
            basis: "interpretation",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        }
      ]
    },
    {
      id: "d02",
      kind: "management",
      visit: 1,
      pick: [
        1,
        1
      ],
      ranked: false,
      prompt: {
        de: "Wie lange behandeln Sie bei bestätigter invasiver Form?",
        tr: "İnvaziv biçim doğrulanınca ne kadar tedavi edersiniz?",
        en: "How long do you treat once the invasive form is confirmed?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Therapie über drei Wochen nach Leitlinie",
            tr: "Kılavuza göre üç haftalık tedavi",
            en: "Three weeks of treatment according to the guideline"
          },
          why: {
            text: {
              de: "Die europäische Leitlinie empfiehlt Doxycyclin über 21 Tage, auch bei Kontaktpersonen.",
              tr: "Avrupa kılavuzu temaslılarda da 21 gün doksisiklin önerir.",
              en: "The European guideline recommends doxycycline for 21 days, including for contacts."
            },
            basis: "guideline",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Weitere sieben Tage, weil die erste Woche schon lief",
            tr: "İlk hafta geçtiği için yedi gün daha",
            en: "Another seven days, because the first week already ran"
          },
          why: {
            text: {
              de: "Die Gesamtdauer muss die Leitlinie erreichen, nicht nur ein paar Zusatztage.",
              tr: "Toplam süre birkaç ek gün değil, kılavuz süresine ulaşmalıdır.",
              en: "The total duration must reach the guideline length, not just a few extra days."
            },
            basis: "guideline",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Therapie beenden, weil der erste Test schon positiv war",
            tr: "İlk test pozitif olduğu için tedaviyi bitirmek",
            en: "Stop treatment because the first test was already positive"
          },
          why: {
            text: {
              de: "Ein positiver Test ohne ausreichende Dauer heilt diese Form nicht.",
              tr: "Yeterli süre olmadan pozitif test bu biçimi iyileştirmez.",
              en: "A positive test without adequate duration does not cure this form."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Andere Mittel nur, wenn Doxycyclin nicht möglich ist",
            tr: "Doksisiklin mümkün değilse başka ilaç",
            en: "Other drugs only if doxycycline is not possible"
          },
          why: {
            text: {
              de: "Für kürzere oder andere Schemata fehlt ausreichende Evidenz. Dann ist eine Kontrolle des Erfolgs nötig.",
              tr: "Daha kısa veya başka şemalar için yeterli kanıt yok. O zaman başarı kontrolü gerekir.",
              en: "Evidence for shorter or other schedules is insufficient. Then a check of success is needed."
            },
            basis: "conditional",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        }
      ]
    },
    {
      id: "d03",
      kind: "followup",
      visit: 2,
      pick: [
        1,
        1
      ],
      ranked: false,
      prompt: {
        de: "Was gilt für Partner?",
        tr: "Partnerler için ne geçerlidir?",
        en: "What applies to partners?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Partner untersuchen und nach Leitlinie behandeln",
            tr: "Partnerleri muayene etmek ve kılavuza göre tedavi etmek",
            en: "Examine partners and treat them according to the guideline"
          },
          why: {
            text: {
              de: "Kontaktpersonen gehören zur Behandlung, auch wenn sie keine Beschwerden haben.",
              tr: "Yakınması olmasa da temaslılar tedaviye dahildir.",
              en: "Contacts belong in the treatment, even if they have no symptoms."
            },
            basis: "guideline",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur Partner mit Beschwerden behandeln",
            tr: "Yalnızca yakınması olan partnerleri tedavi etmek",
            en: "Treat only partners who have symptoms"
          },
          why: {
            text: {
              de: "Beschwerdefreie Kontakte können trotzdem infiziert sein.",
              tr: "Yakınmasız temaslılar yine de enfekte olabilir.",
              en: "Contacts without symptoms can still be infected."
            },
            basis: "guideline",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Partner nicht informieren",
            tr: "Partnerleri bilgilendirmemek",
            en: "Not informing partners"
          },
          why: {
            text: {
              de: "Ohne Partnerinformation bleibt die Kette offen.",
              tr: "Partner bilgisi olmadan zincir açık kalır.",
              en: "Without partner information the chain stays open."
            },
            basis: "guideline",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Bei anderer Therapie als der Leitlinie den Erfolg kontrollieren",
            tr: "Kılavuz dışı tedavide başarıyı kontrol etmek",
            en: "Check success if treatment differs from the guideline"
          },
          why: {
            text: {
              de: "Nach abweichender Therapie ist eine Kontrolle des Erregers empfohlen.",
              tr: "Farklı tedaviden sonra etken kontrolü önerilir.",
              en: "After a different treatment, a check for the organism is recommended."
            },
            basis: "conditional",
            refs: [
              [
                "lgv",
                "Testing and doxycycline"
              ]
            ]
          }
        }
      ]
    }
  ],
  followup: {
    delayDays: 7,
    when: {
      de: "Nach 7 Tagen zur Verlaufskontrolle",
      tr: "7 gün sonra seyir kontrolü",
      en: "After 7 days for review"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Der Schmerz ist etwas besser. Der Knoten ist kleiner. Ein Partner war noch nicht da.",
          tr: "Ağrı biraz azaldı. Şişlik küçüldü. Bir partner henüz gelmedi.",
          en: "Pain is a little better. The lump is smaller. One partner has not yet attended."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Leistenknoten kleiner",
              tr: "Kasık nodu daha küçük",
              en: "Groin node smaller"
            }
          },
          {
            kind: "positive",
            text: {
              de: "Ein Partner fehlt",
              tr: "Bir partner eksik",
              en: "One partner missing"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Nach kurzer Standardtherapie und anhaltender Proktitis die invasive Form nicht übersehen.",
      tr: "Kısa standart tedaviden sonra süren proktitte invaziv biçimi atlamamak.",
      en: "Do not miss the invasive form when proctitis continues after a short standard course."
    },
    second: {
      de: "Sieben Tage nicht mit der Leitliniendauer verwechseln.",
      tr: "Yedi günü kılavuz süresiyle karıştırmamak.",
      en: "Do not confuse seven days with the guideline duration."
    },
    takeaway: {
      text: {
        de: "Proktitis, Leistenknoten und Versagen von sieben Tagen: invasive Form suchen und 21 Tage behandeln.",
        tr: "Proktit, kasık nodu ve yedi günün yetmemesi: invaziv biçimi ara ve 21 gün tedavi et.",
        en: "Proctitis, groin node and failure of seven days: look for the invasive form and treat for 21 days."
      },
      basis: "guideline",
      refs: [
        [
          "lgv",
          "Testing and doxycycline"
        ]
      ]
    },
    summary: {
      text: {
        de: "Ein 27 Jahre alter Mann hat seit zwei Wochen schmerzhafte Proktitis und einen Leistenknoten. Sieben Tage Doxycyclin halfen nicht. Ein Chlamydiennachweis liegt vor, die Form wurde nicht bestimmt.",
        tr: "27 yaşındaki erkekte iki haftadır ağrılı proktit ve kasık nodu var. Yedi gün doksisiklin işe yaramadı. Klamidya saptanmış, biçim belirlenmemiş.",
        en: "A 27-year-old man has had painful proctitis and a groin node for two weeks. Seven days of doxycycline did not help. Chlamydia was detected, the form was not typed."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Im Lehrverlauf Lymphogranuloma venereum. Die Typisierung steht in diesem Entwurf noch aus, die Klinik und die zu kurze Vortherapie tragen den Verdacht.",
        tr: "Eğitim seyrinde lenfogranüloma venereum. Bu taslakta tiplendirme henüz yok, klinik ve çok kısa önceki tedavi şüpheyi taşır.",
        en: "In the teaching course, lymphogranuloma venereum. Typing is still pending in this draft. The clinic and the too-short previous treatment carry the suspicion."
      },
      basis: "interpretation",
      refs: [
        [
          "lgv",
          "Testing and doxycycline"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Gewöhnliche Chlamydieninfektion",
          tr: "Olağan klamidya enfeksiyonu",
          en: "Ordinary chlamydia infection"
        },
        note: {
          text: {
            de: "Kann Proktitis machen, erklärt aber die zu kurze Therapie und den Knoten weniger gut.",
            tr: "Proktit yapabilir ama çok kısa tedaviyi ve nodu daha az açıklar.",
            en: "Can cause proctitis, but explains the too-short treatment and the node less well."
          },
          basis: "guideline",
          refs: [
            [
              "lgv",
              "Testing and doxycycline"
            ]
          ]
        }
      },
      {
        name: {
          de: "Gonorrhoe",
          tr: "Gonore",
          en: "Gonorrhoea"
        },
        note: {
          text: {
            de: "Muss mitgetestet werden. Sie erklärt nicht allein den persistierenden Knoten nach Doxycyclin.",
            tr: "Birlikte test edilmelidir. Doksisiklinden sonra süren nodu tek başına açıklamaz.",
            en: "Must be tested as well. It does not alone explain the persistent node after doxycycline."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Perianaler Abszess",
          tr: "Perianal apse",
          en: "Perianal abscess"
        },
        note: {
          text: {
            de: "Kann schmerzen. Der Leistenknoten und der fehlende Eiterherd passen weniger.",
            tr: "Ağrı yapabilir. Kasık nodu ve irin odağının olmaması daha az uyar.",
            en: "Can hurt. The groin node and the missing pus focus fit less well."
          },
          basis: "interpretation",
          refs: []
        }
      }
    ],
    exam: {
      text: {
        de: "Leiste, After, Genitale und Bauch untersuchen.",
        tr: "Kasık, anüs, genital ve karın muayene edilir.",
        en: "Examine groin, anus, genitals and abdomen."
      },
      basis: "guideline",
      refs: [
        [
          "lgv",
          "Testing and doxycycline"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine Dosis über die Leitlinienangabe hinaus. Doxycyclin 100 mg zweimal täglich über 21 Tage ist die genannte Ersttherapie. Schwangerschaft und Unverträglichkeit ändern den Weg.",
        tr: "Kılavuz dışında doz yok. Günde iki kez 100 mg doksisiklin, 21 gün, belirtilen ilk tedavidir. Gebelik ve intolerans yolu değiştirir.",
        en: "No dose beyond the guideline statement. Doxycycline 100 mg twice daily for 21 days is the named first treatment. Pregnancy and intolerance change the path."
      },
      basis: "guideline",
      refs: [
        [
          "lgv",
          "Testing and doxycycline"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Partner behandeln, auch ohne Beschwerden.",
          tr: "Yakınması olmasa da partnerleri tedavi etmek.",
          en: "Treat partners, even without symptoms."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      },
      {
        text: {
          de: "Starke Bauchschmerzen oder Blut im Stuhl würden eine sofortige andere Abklärung nötig machen.",
          tr: "Şiddetli karın ağrısı veya dışkıda kan hemen ayrı inceleme gerektirirdi.",
          en: "Severe abdominal pain or blood in the stool would require immediate separate assessment."
        },
        basis: "interpretation",
        refs: []
      }
    ],
    followup: {
      text: {
        de: "Verlauf kontrollieren, Partnerstatus klären, bei abweichender Therapie den Erreger erneut prüfen.",
        tr: "Seyri kontrol etmek, partner durumunu netleştirmek, farklı tedavide etkeni yeniden bakmak.",
        en: "Review the course, clarify partner status, recheck the organism if treatment differed."
      },
      basis: "guideline",
      refs: [
        [
          "lgv",
          "Testing and doxycycline"
        ]
      ]
    },
    changes: {
      text: {
        de: "Ein negativer Typisierungstest würde die Dauer und die Differenzialdiagnose neu bewerten lassen.",
        tr: "Negatif tiplendirme süresi ve ayırıcı tanıyı yeniden değerlendirmeyi gerektirirdi.",
        en: "A negative typing test would require duration and differential to be reassessed."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Nicht jede Chlamydieninfektion ist diese Form. Nicht jede kurze Therapie ist ausreichend.",
        tr: "Her klamidya enfeksiyonu bu biçim değildir. Her kısa tedavi yeterli değildir.",
        en: "Not every chlamydia infection is this form. Not every short course is enough."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Die Leitlinie von 2019 ist die aktuelle europäische Fassung, die auf der IUSTI Seite verlinkt ist.",
          tr: "2019 kılavuzu IUSTI sayfasında bağlı güncel Avrupa metnidir.",
          en: "The 2019 guideline is the current European version linked on the IUSTI page."
        },
        basis: "guideline",
        refs: [
          [
            "lgv",
            "Testing and doxycycline"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Ob in Deutschland eine eigene Meldepflicht für diese Form besteht, bitte rechtlich prüfen. In den geöffneten Quellen war sie nicht als eigene IfSG Position zu finden.",
      tr: "Almanya’da bu biçim için ayrı bildirim yükümlülüğü olup olmadığını hukuken kontrol edin. Açılan kaynaklarda ayrı bir IfSG maddesi bulunamadı.",
      en: "Please check legally whether Germany has a separate notification duty for this form. No separate IfSG item was found in the sources opened."
    }
  ]
}
