// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: true,
  id: "sim-898",
  skill: "safety",
  level: "advanced",
  patient: {
    who: {
      de: "Patient, 32 Jahre",
      tr: "32 yaşında erkek hasta",
      en: "Man, 32"
    },
    visit: {
      de: "Akutsprechstunde",
      tr: "Akut başvuru",
      en: "Acute clinic"
    }
  },
  opening: {
    de: "Seit vier Tagen habe ich Fieber und geschwollene Knoten am Hals. Jetzt kommen einzelne derbe Stellen dazu, eine davon im Genitalbereich.",
    tr: "Dört gündür ateşim ve boynumda şiş bezeler var. Şimdi tek tek sert lezyonlar çıkıyor, biri genital bölgede.",
    en: "For four days I have had fever and swollen glands in the neck. Now single firm spots are appearing, one of them in the genital area."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "In welcher Reihenfolge kamen Fieber, Knoten und Hautstellen?",
        tr: "Ateş, bezeler ve deri lezyonları hangi sırayla çıktı?",
        en: "In what order did fever, glands and skin spots appear?"
      },
      answer: {
        de: "Zuerst Fieber und Halsknoten, zwei Tage später die ersten Hautstellen.",
        tr: "Önce ateş ve boyun bezeleri, iki gün sonra ilk deri lezyonları.",
        en: "First fever and neck glands, two days later the first skin spots."
      },
      note: {
        kind: "positive",
        text: {
          de: "Fieber und Lymphknoten vor den Hautstellen",
          tr: "Deri lezyonlarından önce ateş ve lenf nodları",
          en: "Fever and nodes before the skin spots"
        }
      },
      why: {
        text: {
          de: "Fieber, Hautstellen und Lymphknoten gehören zum klinischen Bild. Die Reihenfolge hilft, ersetzt aber den Nachweis nicht.",
          tr: "Ateş, deri lezyonları ve lenf nodları klinik tabloya dahildir. Sıra yardımcı olur ama tanının yerini tutmaz.",
          en: "Fever, skin lesions and nodes belong to the clinical picture. The order helps, but does not replace detection."
        },
        basis: "guideline",
        refs: [
          [
            "mpoxfd",
            "Clinical and PCR criteria"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "contacts",
      weight: "safety",
      question: {
        de: "Gab es in den letzten drei Wochen engen Hautkontakt oder Sexualkontakt?",
        tr: "Son üç haftada yakın deri teması veya cinsel temas oldu mu?",
        en: "Has there been close skin or sexual contact in the last three weeks?"
      },
      answer: {
        de: "Ja, ein neuer Kontakt vor zehn Tagen. Danach hatte die andere Person ähnliche Stellen.",
        tr: "Evet, on gün önce yeni bir temas. Sonra diğer kişide benzer lezyonlar oldu.",
        en: "Yes, a new contact ten days ago. Afterwards the other person had similar spots."
      },
      note: {
        kind: "positive",
        text: {
          de: "Neuer Kontakt vor zehn Tagen, Kontaktperson mit ähnlichen Stellen",
          tr: "On gün önce yeni temas, temaslıda benzer lezyonlar",
          en: "New contact ten days ago, contact with similar spots"
        }
      },
      why: {
        text: {
          de: "Schon der Verdacht ist in Deutschland meldepflichtig. Kontaktpersonen müssen benannt werden können.",
          tr: "Almanya’da şüphe bile bildirime tabidir. Temaslılar belirlenebilmelidir.",
          en: "In Germany even suspicion is notifiable. Contacts must be identifiable."
        },
        basis: "guideline",
        refs: [
          [
            "mpox",
            "Meldepflicht § 6 Abs. 1 Nr. 1"
          ]
        ]
      }
    },
    {
      id: "q03",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Schmerzen beim Schlucken, im Enddarm oder beim Wasserlassen?",
        tr: "Yutkunurken, makatta veya idrar yaparken ağrı var mı?",
        en: "Pain on swallowing, in the rectum or when passing urine?"
      },
      answer: {
        de: "Der After schmerzt seit gestern, Wasserlassen geht.",
        tr: "Dünden beri makat ağrıyor, idrar yapmak sorun değil.",
        en: "The anus has hurt since yesterday, passing urine is fine."
      },
      note: {
        kind: "positive",
        text: {
          de: "Analschmerz seit einem Tag",
          tr: "Bir gündür anal ağrı",
          en: "Anal pain for one day"
        }
      },
      why: {
        text: {
          de: "Schleimhautschmerz ändert die Untersuchung und die Isolation.",
          tr: "Mukoza ağrısı muayeneyi ve izolasyonu değiştirir.",
          en: "Mucosal pain changes examination and isolation."
        },
        basis: "interpretation",
        refs: [
          [
            "mpox",
            "Meldepflicht § 6 Abs. 1 Nr. 1"
          ]
        ]
      }
    },
    {
      id: "q04",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Haben Sie eine bekannte Immunschwäche oder nehmen Sie PrEP?",
        tr: "Bilinen bağışıklık sorununuz var mı, PrEP kullanıyor musunuz?",
        en: "Do you have known immune deficiency or take PrEP?"
      },
      answer: {
        de: "HIV negativ vor einem Jahr. PrEP ja.",
        tr: "Bir yıl önce HIV negatif. PrEP evet.",
        en: "HIV negative one year ago. PrEP, yes."
      },
      note: {
        kind: "positive",
        text: {
          de: "PrEP, letzter HIV Test vor einem Jahr",
          tr: "PrEP, son HIV testi bir yıl önce",
          en: "PrEP, last HIV test one year ago"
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
      topic: "previous",
      weight: "useful",
      question: {
        de: "Hatten Sie eine Impfung gegen Pocken?",
        tr: "Çiçek aşınız var mı?",
        en: "Have you had a smallpox vaccination?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Pockenimpfung",
          tr: "Çiçek aşısı yok",
          en: "No smallpox vaccination"
        }
      }
    },
    {
      id: "q06",
      topic: "occupation",
      weight: "safety",
      question: {
        de: "Arbeiten Sie mit vielen Menschen oder in der Pflege?",
        tr: "Çok insanla veya bakımda mı çalışıyorsunuz?",
        en: "Do you work with many people or in care?"
      },
      answer: {
        de: "Ich arbeite in einem Büro.",
        tr: "Ofiste çalışıyorum.",
        en: "I work in an office."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Büroarbeit",
          tr: "Ofis işi",
          en: "Office work"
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
      id: "q07",
      after: { asked: ["q02"] },
      topic: "environment",
      weight: "useful",
      question: {
        de: "Waren Sie in den letzten Wochen im Ausland?",
        tr: "Son haftalarda yurt dışında mıydınız?",
        en: "Have you been abroad in recent weeks?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Auslandsreise",
          tr: "Yurt dışı seyahat yok",
          en: "No travel abroad"
        }
      }
    },
    {
      id: "q08",
      topic: "medication",
      weight: "background",
      question: {
        de: "Haben Sie schon etwas eingenommen?",
        tr: "Şimdiye kadar bir şey aldınız mı?",
        en: "Have you already taken anything?"
      },
      answer: {
        de: "Nur Ibuprofen.",
        tr: "Yalnızca ibuprofen.",
        en: "Ibuprofen only."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Nur Ibuprofen",
          tr: "Yalnızca ibuprofen",
          en: "Ibuprofen only"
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
        de: "Ob ich andere schützen muss und was als Nächstes kommt.",
        tr: "Başkalarını korumam gerekip gerekmediği ve sonraki adım.",
        en: "Whether I must protect others and what comes next."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Schutz anderer",
          tr: "Başkalarını koruma sorusu",
          en: "Question about protecting others"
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
        de: "Hautstellen ansehen",
        tr: "Deri lezyonlarına bakmak",
        en: "Look at the skin lesions"
      },
      findings: [
        {
          aspect: "primary",
          kind: "positive",
          text: {
            de: "Einzelne derbe Papeln mit zentraler Delle an Stamm und Genitale, nicht alle im gleichen Stadium",
            tr: "Gövde ve genitalde ortası çökük tek tek sert papüller, hepsi aynı evrede değil",
            en: "Single firm papules with central dell on trunk and genitals, not all at the same stage"
          }
        },
        {
          aspect: "distribution",
          kind: "positive",
          text: {
            de: "Wenige Herde, kein generalisierter Ausschlag",
            tr: "Az sayıda lezyon, yaygın döküntü yok",
            en: "Few lesions, no generalised rash"
          }
        }
      ],
      why: {
        text: {
          de: "Derbe genabelte Papeln sind verdächtig, das klinische Bild allein bestätigt die Diagnose nicht.",
          tr: "Sert göbekli papüller şüphelidir, klinik tablo tek başına tanıyı doğrulamaz.",
          en: "Firm umbilicated papules are suspicious. The clinical picture alone does not confirm the diagnosis."
        },
        basis: "guideline",
        refs: [
          [
            "mpoxfd",
            "Clinical and PCR criteria"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "safety",
      label: {
        de: "Lymphknoten, Mund und After",
        tr: "Lenf nodları, ağız ve anüs",
        en: "Nodes, mouth and anus"
      },
      findings: [
        {
          aspect: "nodes",
          kind: "positive",
          text: {
            de: "Druckschmerzhafte Halslymphknoten beidseits",
            tr: "İki yanda hassas boyun lenf nodları",
            en: "Tender neck nodes on both sides"
          }
        },
        {
          aspect: "mucosa",
          kind: "positive",
          text: {
            de: "Rötung am After, keine sichtbare Blutung",
            tr: "Anüste kızarıklık, görünür kanama yok",
            en: "Redness at the anus, no visible bleeding"
          }
        }
      ],
      why: {
        text: {
          de: "Schleimhautbefall und Allgemeinsymptome gehören zur Einschätzung der Isolation.",
          tr: "Mukoza tutulumu ve genel belirtiler izolasyon değerlendirmesine dahildir.",
          en: "Mucosal involvement and systemic symptoms belong to the isolation assessment."
        },
        basis: "guideline",
        refs: [
          [
            "mpox",
            "Meldepflicht § 6 Abs. 1 Nr. 1"
          ]
        ]
      }
    },
    {
      id: "e03",
      weight: "useful",
      label: {
        de: "Handflächen und Fußsohlen",
        tr: "Avuçlar ve tabanlar",
        en: "Palms and soles"
      },
      findings: [
        {
          aspect: "distribution",
          kind: "negative",
          text: {
            de: "Handflächen und Fußsohlen frei",
            tr: "Avuç ve taban sağlam",
            en: "Palms and soles clear"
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
        de: "Abstrich von einer Hautstelle für den Erregernachweis",
        tr: "Etken için bir deri lezyonundan sürüntü",
        en: "Swab from a skin lesion for organism detection"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Probe abgenommen. Das Ergebnis steht aus.",
          tr: "Örnek alındı. Sonuç bekleniyor.",
          en: "Sample taken. Result pending."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Der Nukleinsäurenachweis bestätigt die Diagnose. Ein Orthopockenbefund muss noch der Art nach zugeordnet werden.",
          tr: "Nükleik asit tanıyı doğrular. Ortopoks sonucu ayrıca türe ayrılmalıdır.",
          en: "Nucleic acid detection confirms the diagnosis. An orthopox result still has to be assigned to the species."
        },
        basis: "guideline",
        refs: [
          [
            "mpoxfd",
            "Clinical and PCR criteria"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "now",
      label: {
        de: "Weitere STI Diagnostik und HIV Test anbieten",
        tr: "Diğer CYBE incelemesi ve HIV testi önermek",
        en: "Offer further STI tests and an HIV test"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Nur mit Einverständnis.",
          tr: "Yalnızca onamla.",
          en: "Only with consent."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Begleitende Infektionen sind möglich und ändern die Beratung.",
          tr: "Eşlik eden enfeksiyonlar olabilir ve danışmayı değiştirir.",
          en: "Accompanying infections are possible and change counselling."
        },
        basis: "interpretation",
        refs: [
          [
            "mpox",
            "Meldepflicht § 6 Abs. 1 Nr. 1"
          ]
        ]
      }
    },
    {
      id: "i03",
      timing: "none",
      label: {
        de: "Auf den Befund warten und die Person im Wartezimmer sitzen lassen",
        tr: "Sonucu bekleyip kişiyi bekleme salonunda oturtmak",
        en: "Wait for the result and leave the person in the waiting room"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Bei Verdacht keine gemeinsame Wartezeit.",
          tr: "Şüphede ortak bekleme yok.",
          en: "No shared waiting if suspected."
        }
      },
      grade: "unsafe",
      why: {
        text: {
          de: "Verdacht verpflichtet zu Maßnahmen, nicht erst der bestätigte Befund.",
          tr: "Şüphe önlem gerektirir, yalnızca doğrulanmış sonuç değil.",
          en: "Suspicion requires measures, not only the confirmed result."
        },
        basis: "guideline",
        refs: [
          [
            "mpox",
            "Meldepflicht § 6 Abs. 1 Nr. 1"
          ]
        ]
      }
    }
  ],
  steps: [
    {
      id: "d01",
      kind: "urgency",
      visit: 1,
      pick: [
        1,
        1
      ],
      ranked: false,
      prompt: {
        de: "Was tun Sie sofort?",
        tr: "Hemen ne yaparsınız?",
        en: "What do you do immediately?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Person separieren, Probe nehmen und das Gesundheitsamt informieren",
            tr: "Kişiyi ayırmak, örnek almak ve sağlık müdürlüğüne haber vermek",
            en: "Separate the person, take a sample and inform the health office"
          },
          why: {
            text: {
              de: "Krankheitsverdacht ist namentlich und innerhalb von 24 Stunden zu melden. Die ältere FAQ nennt eine andere Absatznummer, maßgeblich ist der aktuelle Ratgeber.",
              tr: "Hastalık şüphesi ismen ve 24 saat içinde bildirilmelidir. Eski SSS başka bir fıkra numarası verir, güncel rehber esastır.",
              en: "Suspected disease must be notified by name within 24 hours. An older FAQ cites a different paragraph number. The current guidance prevails."
            },
            basis: "guideline",
            refs: [
              [
                "mpox",
                "Meldepflicht § 6 Abs. 1 Nr. 1"
              ],
              [
                "ifsg34",
                "Abs. 1"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "unsafe",
          label: {
            de: "Nur eine Salbe geben und die Person nach Hause schicken",
            tr: "Yalnızca merhem verip kişiyi eve göndermek",
            en: "Give only an ointment and send the person home"
          },
          why: {
            text: {
              de: "Ohne Isolation und Meldung können weitere Kontakte entstehen.",
              tr: "İzolasyon ve bildirim olmadan yeni temaslar olabilir.",
              en: "Without isolation and notification, further contacts can occur."
            },
            basis: "guideline",
            refs: [
              [
                "mpox",
                "Meldepflicht § 6 Abs. 1 Nr. 1"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Erst das Laborergebnis abwarten, bevor irgendetwas geschieht",
            tr: "Hiçbir şey yapmadan önce laboratuvar sonucunu beklemek",
            en: "Wait for the laboratory result before anything happens"
          },
          why: {
            text: {
              de: "Der Verdacht allein löst Trennung und Meldung aus. Bis zum Laborergebnis könnten sich weitere Menschen anstecken.",
              tr: "Şüphe tek başına ayırmayı ve bildirimi gerektirir. Laboratuvar sonucuna kadar başkaları da bulaş alabilir.",
              en: "Suspicion alone triggers separation and notification. Until the result arrives, more people could be infected."
            },
            basis: "guideline",
            refs: [
              [
                "mpox",
                "Meldepflicht § 6 Abs. 1 Nr. 1"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "incomplete",
          label: {
            de: "Nur einen Syphilistest machen und sonst nichts veranlassen",
            tr: "Yalnızca sifiliz testi yapmak ve başka bir şey istememek",
            en: "Do only a syphilis test and arrange nothing else"
          },
          why: {
            text: {
              de: "Weitere Tests können nötig sein, ersetzen aber Isolation und Probe nicht.",
              tr: "Diğer testler gerekebilir ama izolasyon ve örneğin yerini tutmaz.",
              en: "Further tests may be needed, but they do not replace isolation and sampling."
            },
            basis: "interpretation",
            refs: []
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
        de: "Wie beraten Sie zu Kontakten?",
        tr: "Temaslılar için nasıl danışırsınız?",
        en: "How do you counsel about contacts?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Enge Kontakte benennen, Maßnahmen dem Gesundheitsamt lassen",
            tr: "Yakın temaslıları bildirmek, önlemleri sağlık müdürlüğüne bırakmak",
            en: "Name close contacts, leave measures to the health office"
          },
          why: {
            text: {
              de: "Die Maßnahmen für Kontaktpersonen steuert der öffentliche Gesundheitsdienst. Die Praxis meldet und berät.",
              tr: "Temaslı önlemlerini kamu sağlık hizmeti yönetir. Muayenehane bildirir ve danışır.",
              en: "Public health directs contact measures. The practice notifies and counsels."
            },
            basis: "guideline",
            refs: [
              [
                "mpox",
                "Meldepflicht § 6 Abs. 1 Nr. 1"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur den letzten Sexualkontakt über die Diagnose informieren",
            tr: "Yalnızca son cinsel teması tanı hakkında bilgilendirmek",
            en: "Inform only the last sexual contact about the diagnosis"
          },
          why: {
            text: {
              de: "Auch enger Hautkontakt kann zählen. Die Liste darf nicht zu eng sein.",
              tr: "Yakın deri teması da sayılabilir. Liste çok dar olmamalıdır.",
              en: "Close skin contact can also count. The list must not be too narrow."
            },
            basis: "interpretation",
            refs: [
              [
                "mpoxfd",
                "Clinical and PCR criteria"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Kontaktpersonen in der Beratung nicht erwähnen und keine Liste führen",
            tr: "Danışmada temaslılardan söz etmemek ve liste tutmamak",
            en: "Do not mention contacts in counselling and keep no list"
          },
          why: {
            text: {
              de: "Ohne Kontaktliste kann die Weiterverbreitung nicht unterbrochen werden.",
              tr: "Temas listesi olmadan yayılma kesilemez.",
              en: "Without a contact list, spread cannot be interrupted."
            },
            basis: "guideline",
            refs: [
              [
                "mpox",
                "Meldepflicht § 6 Abs. 1 Nr. 1"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Bei schwerem Verlauf stationär einweisen",
            tr: "Ağır seyirde hastaneye yatırmak",
            en: "Admit if the course is severe"
          },
          why: {
            text: {
              de: "Starke Schmerzen, Schleimhautbefall oder Immunschwäche können eine Aufnahme nötig machen.",
              tr: "Şiddetli ağrı, mukoza tutulumu veya bağışıklık sorunu yatış gerektirebilir.",
              en: "Severe pain, mucosal disease or immune deficiency can make admission necessary."
            },
            basis: "conditional",
            refs: [
              [
                "mpox",
                "Meldepflicht § 6 Abs. 1 Nr. 1"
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
        de: "Wann endet die Isolation?",
        tr: "İzolasyon ne zaman biter?",
        en: "When does isolation end?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Nach Abfallen aller Krusten und nach Rücksprache",
            tr: "Tüm kabuklar dökülünce ve danıştıktan sonra",
            en: "After all crusts have fallen off and after consultation"
          },
          why: {
            text: {
              de: "Nach dem RKI Ratgeber dauert die Isolation, bis Allgemeinsymptome abgeklungen sind und Schorf und Krusten abgeheilt oder abgefallen sind. Das Gesundheitsamt bleibt eingebunden.",
              tr: "RKI rehberine göre izolasyon, genel belirtiler geçene ve kabuklar iyileşip dökülene dek sürer. Sağlık müdürlüğü işin içinde kalır.",
              en: "According to the RKI guidance, isolation lasts until systemic symptoms have settled and scabs and crusts have healed or fallen off. The health office remains involved."
            },
            basis: "guideline",
            refs: [
              [
                "rkiwz",
                "Mpox"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Sobald das Fieber weg ist",
            tr: "Ateş düşünce",
            en: "As soon as the fever is gone"
          },
          why: {
            text: {
              de: "Fieberfreiheit allein beendet die Ansteckungsfähigkeit nicht.",
              tr: "Ateşin düşmesi bulaştırıcılığı tek başına bitirmez.",
              en: "Being free of fever alone does not end infectiousness."
            },
            basis: "guideline",
            refs: [
              [
                "rkiwz",
                "Mpox"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Morgen wieder zur Arbeit gehen",
            tr: "Yarın yeniden işe dönmek",
            en: "Go back to work tomorrow"
          },
          why: {
            text: {
              de: "Wenige Stellen können trotzdem anstecken.",
              tr: "Az sayıda lezyon yine de bulaştırabilir.",
              en: "Few lesions can still infect others."
            },
            basis: "guideline",
            refs: [
              [
                "mpox",
                "Meldepflicht § 6 Abs. 1 Nr. 1"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Die ganze Abteilung vorsorglich impfen lassen, ohne Gesundheitsamt",
            tr: "Sağlık müdürlüğü olmadan tüm bölümü önlem aşısına almak",
            en: "Vaccinate the whole department as a precaution, without the health office"
          },
          why: {
            text: {
              de: "Eine Impfung nach Kontakt folgt der Empfehlung der zuständigen Stellen, nicht einer spontanen Praxisentscheidung.",
              tr: "Temas sonrası aşı, muayenehanenin ani kararına değil yetkili birimlerin önerisine göredir.",
              en: "Vaccination after contact follows the recommendation of the responsible services, not a spontaneous practice decision."
            },
            basis: "interpretation",
            refs: [
              [
                "rkiwz",
                "Mpox"
              ]
            ]
          }
        }
      ]
    }
  ],
  followup: {
    delayDays: 0,
    when: {
      de: "Am selben Tag, Rückmeldung des Gesundheitsamts",
      tr: "Aynı gün, sağlık müdürlüğünün dönüşü",
      en: "Same day, feedback from the health office"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Das Gesundheitsamt hat sich gemeldet. Der Abstrich ist noch unterwegs. Die Person fragt, ob sie die Wohnung verlassen darf.",
          tr: "Sağlık müdürlüğü dönüş yaptı. Sürüntü hâlâ yolda. Kişi evden çıkıp çıkamayacağını soruyor.",
          en: "The health office has replied. The swab is still pending. The person asks whether they may leave the flat."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Hautstellen unverändert",
              tr: "Deri lezyonları aynı",
              en: "Skin lesions unchanged"
            }
          },
          {
            kind: "negative",
            text: {
              de: "Keine Atemnot, trinkt ausreichend",
              tr: "Nefes darlığı yok, yeterince içiyor",
              en: "No breathlessness, drinking enough"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Bei verdächtigen Hautstellen mit Fieber Isolation und Meldung nicht vom Labor abhängig machen.",
      tr: "Ateşle birlikte şüpheli deri lezyonlarında izolasyon ve bildirimi laboratuvara bağlamamak.",
      en: "With suspicious skin lesions and fever, do not make isolation and notification depend on the laboratory."
    },
    second: {
      de: "Die aktuelle Meldenorm vom älteren FAQ Text trennen.",
      tr: "Güncel bildirim kuralını eski SSS metninden ayırmak.",
      en: "Separate the current notification rule from the older FAQ text."
    },
    takeaway: {
      text: {
        de: "Verdacht auf diese Erkrankung: separieren, Probe nehmen, Gesundheitsamt innerhalb von 24 Stunden informieren.",
        tr: "Bu hastalık şüphesi: ayır, örnek al, 24 saat içinde sağlık müdürlüğüne haber ver.",
        en: "Suspicion of this disease: separate, sample, inform the health office within 24 hours."
      },
      basis: "guideline",
      refs: [
        [
          "mpox",
          "Meldepflicht § 6 Abs. 1 Nr. 1"
        ]
      ]
    },
    summary: {
      text: {
        de: "Ein 32 Jahre alter Mann hat seit vier Tagen Fieber, Halslymphknoten und einzelne genabelte Papeln, eine davon genital. Ein Kontakt hatte ähnliche Stellen. Er nimmt PrEP.",
        tr: "32 yaşındaki erkekte dört gündür ateş, boyun lenf nodları ve tek tek göbekli papüller var, biri genital. Bir temaslıda benzer lezyonlar oldu. PrEP kullanıyor.",
        en: "A 32-year-old man has had fever, neck nodes and single umbilicated papules for four days, one of them genital. A contact had similar spots. He takes PrEP."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Klinischer Verdacht auf Mpox. Bestätigt ist die Diagnose erst durch den Erregernachweis. Der RKI Ratgeber vom Januar 2026 nennt § 6 Abs. 1 Nr. 1 IfSG. Eine ältere FAQ nennt § 6 Abs. 1 Nr. 5. Für diesen Entwurf gilt der Ratgeber.",
        tr: "Mpox için klinik şüphe. Tanı ancak etken gösterilince doğrulanır. Ocak 2026 RKI rehberi IfSG § 6 Abs. 1 Nr. 1 der. Eski bir SSS § 6 Abs. 1 Nr. 5 der. Bu taslakta rehber geçerlidir.",
        en: "Clinical suspicion of mpox. The diagnosis rests only on organism detection. The January 2026 RKI guidance cites IfSG § 6 paragraph 1 number 1. An older FAQ cites § 6 paragraph 1 number 5. This draft follows the guidance."
      },
      basis: "interpretation",
      refs: [
        [
          "mpox",
          "Meldepflicht § 6 Abs. 1 Nr. 1"
        ],
        [
          "mpoxfd",
          "Clinical and PCR criteria"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Windpocken",
          tr: "Suçiçeği",
          en: "Chickenpox"
        },
        note: {
          text: {
            de: "Meist mehr Herde in verschiedenen Stadien, oft ohne die derben genabelten Papeln und ohne diese Lymphknoten.",
            tr: "Genellikle farklı evrelerde daha çok lezyon, çoğu zaman sert göbekli papül ve bu lenf nodları olmadan.",
            en: "Usually more lesions in different stages, often without firm umbilicated papules and without these nodes."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Syphilis",
          tr: "Sifiliz",
          en: "Syphilis"
        },
        note: {
          text: {
            de: "Kann einzelne Ulzera machen. Fieber und genabelte Papeln passen weniger. Die Serologie gehört trotzdem dazu.",
            tr: "Tek ülser yapabilir. Ateş ve göbekli papüller daha az uyar. Yine de seroloji dahildir.",
            en: "Can cause single ulcers. Fever and umbilicated papules fit less well. Serology still belongs in the work-up."
          },
          basis: "guideline",
          refs: [
            [
              "syph",
              "Primary syphilis"
            ]
          ]
        }
      },
      {
        name: {
          de: "Herpes",
          tr: "Herpes",
          en: "Herpes"
        },
        note: {
          text: {
            de: "Gruppierte Bläschen sind typischer. Ein Abstrich kann beide Fragen klären.",
            tr: "Gruplu veziküller daha tipiktir. Sürüntü iki soruyu da ayırabilir.",
            en: "Grouped blisters are more typical. A swab can clarify both questions."
          },
          basis: "guideline",
          refs: [
            [
              "hsv",
              "First episode and PCR"
            ]
          ]
        }
      }
    ],
    exam: {
      text: {
        de: "Haut, Schleimhaut und Lymphknoten dokumentieren, ohne die Diagnose vorwegzunehmen.",
        tr: "Tanıyı öne almadan deri, mukoza ve lenf nodları kaydedilir.",
        en: "Document skin, mucosa and nodes without anticipating the diagnosis."
      },
      basis: "guideline",
      refs: [
        [
          "mpoxfd",
          "Clinical and PCR criteria"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine antivirale Dosis in diesem Entwurf. Die meisten Verläufe brauchen supportive Therapie. Spezifische Mittel gehören in die fachliche Prüfung.",
        tr: "Bu taslakta antiviral doz yok. Çoğu seyir destek tedavisi ister. Özgül ilaçlar uzman incelemesine aittir.",
        en: "No antiviral dose in this draft. Most courses need supportive care. Specific drugs belong to specialist review."
      },
      basis: "interpretation",
      refs: [
        [
          "mpox",
          "Meldepflicht § 6 Abs. 1 Nr. 1"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Meldung innerhalb von 24 Stunden, namentlich an das Gesundheitsamt.",
          tr: "24 saat içinde sağlık müdürlüğüne ismen bildirim.",
          en: "Notification by name to the health office within 24 hours."
        },
        basis: "guideline",
        refs: [
          [
            "mpox",
            "Meldepflicht § 6 Abs. 1 Nr. 1"
          ]
        ]
      },
      {
        text: {
          de: "Orthopockenkrankheiten stehen auf der Liste der Gemeinschaftseinrichtungen.",
          tr: "Ortopoks hastalıkları toplu bakım listesindedir.",
          en: "Orthopox diseases are on the community facility list."
        },
        basis: "guideline",
        refs: [
          [
            "ifsg34",
            "Abs. 1"
          ]
        ]
      }
    ],
    followup: {
      text: {
        de: "Isolation und Rückkehr folgen dem Abheilen und der Absprache mit dem Gesundheitsamt.",
        tr: "İzolasyon ve dönüş iyileşmeye ve sağlık müdürlüğüyle görüşmeye bağlıdır.",
        en: "Isolation and return follow healing and agreement with the health office."
      },
      basis: "guideline",
      refs: [
        [
          "rkiwz",
          "Mpox"
        ]
      ]
    },
    changes: {
      text: {
        de: "Ein negativer spezifischer Nachweis würde die Isolation und die Differenzialdiagnose neu bewerten lassen.",
        tr: "Negatif özgül sonuç izolasyonu ve ayırıcı tanıyı yeniden değerlendirmeyi gerektirirdi.",
        en: "A negative specific result would require isolation and the differential to be reassessed."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Nicht jede genabelte Papel ist diese Erkrankung. Nicht jeder unauffällige Kontakt ist ohne Risiko.",
        tr: "Her göbekli papül bu hastalık değildir. Her yakınmasız temas risksiz değildir.",
        en: "Not every umbilicated papule is this disease. Not every contact without symptoms is free of risk."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Die abweichende Paragraphenangabe in der älteren FAQ muss vor Veröffentlichung ärztlich und rechtlich geprüft werden.",
          tr: "Eski SSS’deki farklı madde bilgisi yayımdan önce hekim ve hukuk açısından kontrol edilmelidir.",
          en: "The differing paragraph citation in the older FAQ must be checked medically and legally before publication."
        },
        basis: "open",
        refs: [
          [
            "mpox",
            "Meldepflicht § 6 Abs. 1 Nr. 1"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Aktuelle Isolationsdauer und Impfempfehlung nach Kontakt bitte mit dem RKI Text abgleichen.",
      tr: "Güncel izolasyon süresi ve temas sonrası aşı önerisini RKI metniyle karşılaştırın.",
      en: "Please reconcile current isolation duration and post-exposure vaccine advice with the RKI text."
    }
  ]
}
