// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: false,
  id: "sim-894",
  skill: "safety",
  level: "advanced",
  patient: {
    who: {
      de: "Patientin, 81 Jahre, mit der Tochter",
      tr: "81 yaşında kadın, kızıyla",
      en: "Woman, 81, with her daughter"
    },
    visit: {
      de: "Überweisung aus dem Pflegeheim",
      tr: "Bakımevinden sevk",
      en: "Referral from the nursing home"
    }
  },
  opening: {
    de: "Meine Mutter kratzt sich kaum, aber die Hände und die Füße sind dick verhornt. Zwei Pflegerinnen juckt es seit Tagen.",
    tr: "Annem pek kaşınmıyor ama elleri ve ayakları kalın kabuklu. İki bakıcı günlerdir kaşınıyor.",
    en: "My mother hardly scratches, but her hands and feet are thick and crusted. Two carers have been itching for days."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Seit wann sind die Hände so, und juckt es sie selbst?",
        tr: "Eller ne zamandır böyle, kendisi kaşınıyor mu?",
        en: "How long have the hands been like this, and does she itch?"
      },
      answer: {
        de: "Seit etwa vier Wochen. Sie kratzt sich wenig. Nachts ist sie ruhig.",
        tr: "Yaklaşık dört haftadır. Az kaşınıyor. Geceleri sakin.",
        en: "For about four weeks. She scratches little. She is quiet at night."
      },
      note: {
        kind: "positive",
        text: {
          de: "Vier Wochen Hyperkeratose, wenig Juckreiz",
          tr: "Dört haftadır hiperkeratoz, az kaşıntı",
          en: "Four weeks of hyperkeratosis, little itch"
        }
      },
      why: {
        text: {
          de: "Wenig Juckreiz schließt die schwere Form nicht aus. Die hohe Milbenzahl macht sie trotzdem hoch ansteckend.",
          tr: "Az kaşıntı ağır biçimi dışlamaz. Yüksek akar sayısı yine de çok bulaştırıcıdır.",
          en: "Little itch does not exclude the severe form. The high mite burden still makes it highly contagious."
        },
        basis: "guideline",
        refs: [
          [
            "scab",
            "Scabies crustosa"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "contacts",
      weight: "safety",
      question: {
        de: "Wer hatte engen Kontakt, auch in der Pflege?",
        tr: "Bakım dahil kimler yakın temas etti?",
        en: "Who had close contact, including in care?"
      },
      answer: {
        de: "Die Tochter, zwei Pflegerinnen und die Zimmernachbarin. Die Pflegerinnen kratzen sich.",
        tr: "Kızı, iki bakıcı ve oda arkadaşı. Bakıcılar kaşınıyor.",
        en: "Her daughter, two carers and the room mate. The carers are scratching."
      },
      note: {
        kind: "positive",
        text: {
          de: "Mehrere Kontaktpersonen, zwei mit Juckreiz",
          tr: "Birden fazla temaslı, ikisinde kaşıntı",
          en: "Several contacts, two with itch"
        }
      },
      why: {
        text: {
          de: "Schon kurzer Kontakt und Schuppen können reichen. Kontakte der letzten Wochen gehören in die Liste.",
          tr: "Kısa temas ve kabuklar bile yetebilir. Son haftaların temaslıları listeye girer.",
          en: "Even brief contact and scales can be enough. Contacts from recent weeks belong on the list."
        },
        basis: "guideline",
        refs: [
          [
            "scab",
            "Scabies crustosa"
          ],
          [
            "ifsg34",
            "Abs. 1"
          ]
        ]
      }
    },
    {
      id: "q03",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Welche Erkrankungen und Medikamente hat sie?",
        tr: "Hangi hastalıkları ve ilaçları var?",
        en: "Which illnesses and medicines does she have?"
      },
      answer: {
        de: "Demenz, Pflegegrad. Seit Monaten Kortisontabletten wegen Gelenkschmerzen.",
        tr: "Demans, bakım ihtiyacı. Aylardır eklem ağrısı için kortizon hapı.",
        en: "Dementia, care needs. Corticosteroid tablets for months because of joint pain."
      },
      note: {
        kind: "positive",
        text: {
          de: "Demenz und längere Kortisontherapie",
          tr: "Demans ve uzun süreli kortizon",
          en: "Dementia and prolonged corticosteroid treatment"
        }
      },
      why: {
        text: {
          de: "Alter, Pflege und Immunschwäche begünstigen die krustige Form.",
          tr: "Yaş, bakım ve bağışıklık baskısı kabuklu biçimi kolaylaştırır.",
          en: "Age, care needs and immune suppression favour the crusted form."
        },
        basis: "guideline",
        refs: [
          [
            "scab",
            "Scabies crustosa"
          ]
        ]
      }
    },
    {
      id: "q04",
      topic: "previous",
      weight: "useful",
      question: {
        de: "Was wurde bisher aufgetragen?",
        tr: "Şimdiye kadar ne sürüldü?",
        en: "What has been applied so far?"
      },
      answer: {
        de: "Eine Pflegecreme gegen trockene Haut. Einmal eine Kortisoncreme.",
        tr: "Kuru cilt için nemlendirici. Bir kez kortizon kremi.",
        en: "A care cream for dry skin. Once a corticosteroid cream."
      },
      note: {
        kind: "positive",
        text: {
          de: "Pflege und einmal Kortisoncreme",
          tr: "Nemlendirici ve bir kez kortizon kremi",
          en: "Emollient and once a corticosteroid cream"
        }
      }
    },
    {
      id: "q05",
      topic: "occupation",
      weight: "useful",
      question: {
        de: "Wo lebt sie, und wie eng ist der Kontakt dort?",
        tr: "Nerede yaşıyor, oradaki temas ne kadar yakın?",
        en: "Where does she live, and how close is contact there?"
      },
      answer: {
        de: "Im Pflegeheim, Hilfe beim Waschen und Anziehen.",
        tr: "Bakımevinde, yıkanma ve giyinmede yardım alıyor.",
        en: "In a nursing home, with help washing and dressing."
      },
      note: {
        kind: "positive",
        text: {
          de: "Pflegeheim mit Körperpflege durch Personal",
          tr: "Personelin yıkayıp giydirdiği bakımevi",
          en: "Nursing home with personal care by staff"
        }
      }
    },
    {
      id: "q06",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Fieber, offene Stellen oder Eiter?",
        tr: "Ateş, açık yara veya irin var mı?",
        en: "Fever, open sores or pus?"
      },
      answer: {
        de: "Keine Fieber. An den Fersen sind Risse.",
        tr: "Ateş yok. Topuklarda çatlaklar var.",
        en: "No fever. There are cracks on the heels."
      },
      note: {
        kind: "positive",
        text: {
          de: "Fissuren an den Fersen, kein Fieber",
          tr: "Topuklarda fissür, ateş yok",
          en: "Heel fissures, no fever"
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
      topic: "previous",
      weight: "background",
      question: {
        de: "Gab es früher schon einmal eine ähnliche Hautveränderung?",
        tr: "Daha önce benzer bir deri değişikliği oldu mu?",
        en: "Has there been a similar skin change before?"
      },
      answer: {
        de: "Nicht dass ich wüsste.",
        tr: "Bildiğim kadarıyla hayır.",
        en: "Not that I know of."
      },
      note: {
        kind: "unknown",
        text: {
          de: "Frühere Episoden unbekannt",
          tr: "Önceki atak bilinmiyor",
          en: "Earlier episodes unknown"
        }
      }
    },
    {
      id: "q08",
      after: { asked: ["q05"] },
      topic: "environment",
      weight: "background",
      question: {
        de: "Wurde die Wäsche schon getrennt?",
        tr: "Çamaşırlar ayrıldı mı?",
        en: "Has the laundry already been separated?"
      },
      answer: {
        de: "Nein, noch nicht.",
        tr: "Hayır, henüz değil.",
        en: "No, not yet."
      },
      note: {
        kind: "negative",
        text: {
          de: "Wäsche noch nicht gesondert behandelt",
          tr: "Çamaşır henüz ayrılmadı",
          en: "Laundry not yet handled separately"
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
        de: "Ob andere gefährdet sind und was als Nächstes kommt.",
        tr: "Başkalarının risk altında olup olmadığı ve sonraki adım.",
        en: "Whether others are at risk and what comes next."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Risiko für andere",
          tr: "Başkaları için risk sorusu",
          en: "Question about risk to others"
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
        de: "Hände, Füße und Nägel ansehen",
        tr: "Eller, ayaklar ve tırnaklara bakmak",
        en: "Look at hands, feet and nails"
      },
      findings: [
        {
          aspect: "primary",
          kind: "positive",
          text: {
            de: "Dicke gelbliche Hornlagen an Handflächen, Fußsohlen und unter den Nägeln",
            tr: "Avuç, taban ve tırnak altında kalın sarımsı keratin",
            en: "Thick yellowish scale on palms, soles and under the nails"
          }
        },
        {
          aspect: "nails",
          kind: "positive",
          text: {
            de: "Verdickte, bröckelnde Nägel",
            tr: "Kalınlaşmış, ufalanan tırnaklar",
            en: "Thickened, crumbling nails"
          }
        }
      ],
      why: {
        text: {
          de: "Bei der krustigen Form reichen oft schon Schuppen für den Nachweis. Gänge können fehlen.",
          tr: "Kabuklu biçimde tanı için kabuklar çoğu zaman yeter. Tünel olmayabilir.",
          en: "In the crusted form, scales alone often suffice for detection. Burrows may be absent."
        },
        basis: "guideline",
        refs: [
          [
            "scabll",
            "Scabies crustosa diagnosis"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "safety",
      label: {
        de: "Stamm, Kopf und Allgemeinzustand",
        tr: "Gövde, baş ve genel durum",
        en: "Trunk, head and general condition"
      },
      findings: [
        {
          aspect: "distribution",
          kind: "positive",
          text: {
            de: "Schuppen auch an Ellenbogen und am Haaransatz",
            tr: "Dirsek ve saç çizgisinde de skuam",
            en: "Scale also on elbows and hairline"
          }
        },
        {
          aspect: "general",
          kind: "negative",
          text: {
            de: "Kein Fieber, wirkt nicht septisch",
            tr: "Ateş yok, septik görünmüyor",
            en: "No fever, does not look septic"
          }
        }
      ],
      why: {
        text: {
          de: "Kopf und Gesicht können mitbetroffen sein. Das unterscheidet sich von der gewöhnlichen Form beim Erwachsenen.",
          tr: "Baş ve yüz tutulabilir. Bu, erişkindeki olağan biçimden ayrılır.",
          en: "Head and face can be involved. This differs from ordinary adult disease."
        },
        basis: "guideline",
        refs: [
          [
            "scab",
            "Scabies crustosa"
          ]
        ]
      }
    },
    {
      id: "e03",
      weight: "useful",
      label: {
        de: "Eine Schuppe mikroskopieren",
        tr: "Bir kabuğu mikroskopta incelemek",
        en: "Look at a scale under the microscope"
      },
      findings: [
        {
          aspect: "other",
          kind: "positive",
          text: {
            de: "Schuppe unter dem Mikroskop auffällig, Auswertung im Befund",
            tr: "Kabuk mikroskopta dikkat çekici, değerlendirme sonuçta",
            en: "Scale abnormal under the microscope, interpretation in the result"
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
        de: "Schuppe oder Nagelmaterial mikroskopieren",
        tr: "Kabuk veya tırnak örneğini mikroskopta incelemek",
        en: "Microscopy of scale or nail material"
      },
      result: {
        kind: "positive",
        text: {
          de: "Milben und Eier nachweisbar.",
          tr: "Akar ve yumurta görülüyor.",
          en: "Mites and eggs visible."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Der Nachweis aus Schuppen ist bei dieser Form oft leicht und ändert das Umfeldmanagement sofort.",
          tr: "Bu biçimde kabuktan tanı çoğu zaman kolaydır ve çevre önlemlerini hemen değiştirir.",
          en: "Detection from scales is often easy in this form and immediately changes contact measures."
        },
        basis: "guideline",
        refs: [
          [
            "scabll",
            "Scabies crustosa diagnosis"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "now",
      label: {
        de: "Nur die juckenden Pflegerinnen untersuchen",
        tr: "Yalnızca kaşınan bakıcıları muayene etmek",
        en: "Examine only the itching carers"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Das reicht nicht. Auch Personen ohne Juckreiz gehören dazu.",
          tr: "Bu yetmez. Kaşıntısı olmayanlar da dahildir.",
          en: "That is not enough. People without itch belong in the check too."
        }
      },
      grade: "incomplete",
      why: {
        text: {
          de: "Kontakte werden untersucht und in der Regel mitbehandelt, auch ohne Beschwerden.",
          tr: "Temaslılar yakınması olmasa da muayene edilir ve genellikle birlikte tedavi edilir.",
          en: "Contacts are examined and usually treated as well, even without symptoms."
        },
        basis: "guideline",
        refs: [
          [
            "scab",
            "Scabies crustosa"
          ]
        ]
      }
    },
    {
      id: "i03",
      timing: "none",
      label: {
        de: "Hautbiopsie als erster Schritt",
        tr: "İlk adım olarak deri biyopsisi",
        en: "Skin biopsy as the first step"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Bei nachweisbaren Milben in der Schuppe nicht nötig.",
          tr: "Kabukta akar görülüyorsa gerekmez.",
          en: "Not needed if mites are visible in the scale."
        }
      },
      grade: "unnecessary",
      why: {
        text: {
          de: "Die Mikroskopie der Schuppe ist schneller und hier ausreichend.",
          tr: "Kabuk mikroskopisi daha hızlıdır ve burada yeterlidir.",
          en: "Scale microscopy is faster and sufficient here."
        },
        basis: "interpretation",
        refs: [
          [
            "scabll",
            "Scabies crustosa diagnosis"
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
        de: "Was hat jetzt Vorrang?",
        tr: "Şimdi öncelik nedir?",
        en: "What has priority now?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Isolieren, Heim informieren und Kontakte erfassen",
            tr: "İzole etmek, bakımevini bilgilendirmek ve temaslıları kaydetmek",
            en: "Isolate, inform the home and list contacts"
          },
          why: {
            text: {
              de: "Die krustige Form ist hoch ansteckend. Das Heim und die Kontaktliste kommen vor der kosmetischen Pflege.",
              tr: "Kabuklu biçim çok bulaşıcıdır. Bakımevi ve temas listesi kozmetik bakımdan önce gelir.",
              en: "The crusted form is highly contagious. The home and the contact list come before cosmetic care."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Scabies crustosa"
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
            de: "Nur eine Pflegecreme geben und die Patientin ohne Kontaktklärung zurückschicken",
            tr: "Yalnızca nemlendirici verip temaslıları netleştirmeden hastayı geri göndermek",
            en: "Give only a care cream and send her back without clarifying contacts"
          },
          why: {
            text: {
              de: "Ohne Isolation und Kontaktmanagement geht die Übertragung weiter.",
              tr: "İzolasyon ve temas yönetimi olmadan bulaş sürer.",
              en: "Without isolation and contact management, transmission continues."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Scabies crustosa"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "incomplete",
          label: {
            de: "Nur die Mutter behandeln, Kontakte abwarten",
            tr: "Yalnızca anneyi tedavi edip temaslıları beklemek",
            en: "Treat only the mother and wait on contacts"
          },
          why: {
            text: {
              de: "Unbehandelte Kontakte tragen die Infestation zurück.",
              tr: "Tedavi edilmeyen temaslılar enfestasyonu geri taşır.",
              en: "Untreated contacts carry the infestation back."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Scabies crustosa"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "incomplete",
          label: {
            de: "Zuerst ein großes Blutbild abwarten",
            tr: "Önce geniş kan sayımını beklemek",
            en: "Wait first for a full blood count"
          },
          why: {
            text: {
              de: "Das Blutbild erklärt die Hornlagen nicht und stoppt die Übertragung nicht.",
              tr: "Kan sayımı keratin tabakasını açıklamaz ve bulaşı durdurmaz.",
              en: "A blood count does not explain the scale and does not stop transmission."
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
        de: "Wie planen Sie die Behandlung?",
        tr: "Tedaviyi nasıl planlarsınız?",
        en: "How do you plan treatment?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Nach aktuellem Ratgeber behandeln, Nägel und Kopf einbeziehen",
            tr: "Güncel rehbere göre tedavi etmek, tırnak ve başı katmak",
            en: "Treat by current guidance, include nails and scalp"
          },
          why: {
            text: {
              de: "Die krustige Form braucht ein eigenes Schema. Kopf, Nägel und Hornlagen dürfen nicht ausgespart werden. Die genaue Wahl prüft die Ärztin.",
              tr: "Kabuklu biçimin ayrı bir şeması vardır. Baş, tırnak ve keratin atlanmamalıdır. Kesin seçimi hekim denetler.",
              en: "The crusted form needs its own schedule. Scalp, nails and scale must not be skipped. The physician checks the exact choice."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Therapie"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur die juckenden Stellen mit Pflegecreme behandeln",
            tr: "Yalnızca kaşınan yerleri bakım kremiyle tedavi etmek",
            en: "Treat only the itching areas with a care cream"
          },
          why: {
            text: {
              de: "Wenig Juckreiz und dicke Hornlagen machen eine Teilbehandlung unzureichend.",
              tr: "Az kaşıntı ve kalın keratin kısmi tedaviyi yetersiz kılar.",
              en: "Little itch and thick scale make partial treatment insufficient."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Therapie"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Die Kortisoncreme wie bei einem Ekzem weitergeben",
            tr: "Egzamadaki gibi kortizon kreme devam etmek",
            en: "Continue corticosteroid cream as for eczema"
          },
          why: {
            text: {
              de: "Kortison kann die Abwehr weiter senken und das Bild verändern.",
              tr: "Kortizon savunmayı daha da düşürebilir ve tabloyu değiştirebilir.",
              en: "Corticosteroid can further lower defence and change the picture."
            },
            basis: "interpretation",
            refs: [
              [
                "scab",
                "Scabies crustosa"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Stationäre Behandlung, wenn die häusliche Pflege unsicher ist",
            tr: "Evde bakım güvensizse hastanede tedavi",
            en: "Hospital treatment if home care is uncertain"
          },
          why: {
            text: {
              de: "Bei unsicherer Anwendung, Ausbruch im Heim oder Superinfektion kann die Aufnahme richtig sein.",
              tr: "Uygulama güvensizse, bakımevinde salgın veya süperenfeksiyon varsa yatış doğru olabilir.",
              en: "Admission can be right if application is uncertain, there is a home outbreak, or superinfection."
            },
            basis: "conditional",
            refs: [
              [
                "scab",
                "Scabies crustosa"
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
        de: "Was gilt für Wäsche und Kontakte?",
        tr: "Çamaşır ve temaslılar için ne geçerlidir?",
        en: "What applies to laundry and contacts?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Kontakte gleichzeitig behandeln und Textilien heiß aufbereiten",
            tr: "Temaslıları aynı anda tedavi etmek ve tekstili sıcak işlemek",
            en: "Treat contacts at the same time and process textiles with heat"
          },
          why: {
            text: {
              de: "Der Ratgeber verlangt bei dieser Form strengere Umgebungsmaßnahmen als bei der gewöhnlichen Form. Heißes Waschen ist der Lagerung vorzuziehen.",
              tr: "Rehber bu biçimde olağan biçimden daha sıkı çevre önlemi ister. Sıcak yıkama bekletmeye tercih edilir.",
              en: "The guidance asks for stricter environmental measures in this form than in ordinary disease. Hot washing is preferred to storage."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Scabies crustosa"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur die Bettdecke wechseln und Kontakte abwarten",
            tr: "Yalnızca yorganı değiştirip temaslıları beklemek",
            en: "Change only the duvet and wait on contacts"
          },
          why: {
            text: {
              de: "Schuppen können an Kleidung und Pflegeutensilien haften.",
              tr: "Kabuklar giysi ve bakım malzemesine yapışabilir.",
              en: "Scales can stick to clothing and care items."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Scabies crustosa"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Kontaktpersonen erst behandeln, wenn sie selbst Juckreiz entwickeln",
            tr: "Temaslıları ancak kendilerinde kaşıntı başlayınca tedavi etmek",
            en: "Treat contacts only after they themselves develop itch"
          },
          why: {
            text: {
              de: "Beschwerdefreie Kontakte können trotzdem infestiert sein.",
              tr: "Yakınmasız temaslılar yine de enfeste olabilir.",
              en: "Contacts without symptoms can still be infested."
            },
            basis: "guideline",
            refs: [
              [
                "scab",
                "Scabies crustosa"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Das ganze Haus mit Insektenspray behandeln",
            tr: "Tüm binayı böcek spreyiyle ilaçlamak",
            en: "Treat the whole building with insect spray"
          },
          why: {
            text: {
              de: "Entscheidend sind Körperbehandlung, Kontakte und Textilien, nicht ein Raumspray.",
              tr: "Belirleyici olan vücut tedavisi, temaslılar ve tekstildir, oda spreyi değil.",
              en: "Body treatment, contacts and textiles matter, not a room spray."
            },
            basis: "interpretation",
            refs: [
              [
                "scab",
                "Scabies crustosa"
              ]
            ]
          }
        }
      ]
    }
  ],
  followup: {
    delayDays: 3,
    when: {
      de: "Nach 3 Tagen, Rückmeldung aus dem Heim",
      tr: "3 gün sonra, bakımevinden bilgi",
      en: "After 3 days, report from the home"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Die Tochter berichtet, dass zwei weitere Bewohner sich kratzen. Die Mutter wurde behandelt. Das Heim fragt nach der Zimmernachbarin.",
          tr: "Kızı iki sakinin daha kaşındığını söylüyor. Anne tedavi edildi. Bakımevi oda arkadaşını soruyor.",
          en: "The daughter reports that two more residents are scratching. The mother was treated. The home asks about the room mate."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Hornlagen an den Händen noch sichtbar",
              tr: "Ellerde keratin hâlâ görülüyor",
              en: "Scale still visible on the hands"
            }
          },
          {
            kind: "positive",
            text: {
              de: "Weitere juckende Personen im Heim",
              tr: "Bakımevinde kaşınan başka kişiler",
              en: "Further itching people in the home"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Wenig juckende Hornlagen im Pflegeheim als hoch ansteckend erkennen.",
      tr: "Bakımevinde az kaşıntılı keratini çok bulaşıcı olarak tanımak.",
      en: "Recognise little-itching scale in a nursing home as highly contagious."
    },
    second: {
      de: "Kontakte ohne Juckreiz nicht aus der Liste streichen.",
      tr: "Kaşıntısı olmayan temaslıları listeden çıkarmamak.",
      en: "Do not drop contacts without itch from the list."
    },
    takeaway: {
      text: {
        de: "Dicke Hornlagen, wenig Juckreiz und juckende Pflegende: isolieren, nachweisen, Kontakte mitbehandeln.",
        tr: "Kalın keratin, az kaşıntı ve kaşınan bakıcılar: izole et, göster, temaslıları da tedavi et.",
        en: "Thick scale, little itch and itching carers: isolate, confirm, treat contacts too."
      },
      basis: "guideline",
      refs: [
        [
          "scab",
          "Scabies crustosa"
        ]
      ]
    },
    summary: {
      text: {
        de: "Eine 81 Jahre alte Heimbewohnerin hat seit vier Wochen dicke Hornlagen an Händen und Füßen und kratzt sich wenig. Zwei Pflegerinnen jucken. Sie nimmt länger Kortison.",
        tr: "81 yaşındaki bakımevi sakininin dört haftadır ellerinde ve ayaklarında kalın keratin var, az kaşınıyor. İki bakıcı kaşınıyor. Uzun süredir kortizon alıyor.",
        en: "An 81-year-old nursing-home resident has had thick scale on hands and feet for four weeks and scratches little. Two carers itch. She has taken corticosteroids for a long time."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Im Lehrfall zeigt die Mikroskopie eine Scabies crustosa. Die gewöhnliche Skabies der Kontaktpersonen ist davon zu trennen, das Management aber gemeinsam.",
        tr: "Eğitim vakasında mikroskopiyle gösterilmiş kabuklu uyuz. Temaslılardaki olağan uyuz ayrıdır, yönetim ise ortaktır.",
        en: "Microscopy showed crusted scabies in the teaching case. Ordinary scabies in contacts is separate, but management is shared."
      },
      basis: "interpretation",
      refs: [
        [
          "scab",
          "Scabies crustosa"
        ],
        [
          "scabll",
          "Scabies crustosa diagnosis"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Psoriasis der Hände",
          tr: "Ellerde psoriazis",
          en: "Psoriasis of the hands"
        },
        note: {
          text: {
            de: "Kann ähnlich verhornen. Juckende Pflegende und Milben in der Schuppe sprechen dagegen.",
            tr: "Benzer keratin yapabilir. Kaşınan bakıcılar ve kabuktaki akarlar aleyhinedir.",
            en: "Can scale similarly. Itching carers and mites in the scale argue against it."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Hyperkeratotisches Ekzem",
          tr: "Hiperkeratotik egzama",
          en: "Hyperkeratotic eczema"
        },
        note: {
          text: {
            de: "Erklärt keine Milben und keine Häufung beim Personal.",
            tr: "Akarları ve personeldeki kümelenmeyi açıklamaz.",
            en: "Does not explain mites or clustering among staff."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Tinea der Hände",
          tr: "Ellerde tinea",
          en: "Tinea of the hands"
        },
        note: {
          text: {
            de: "Einseitige Schuppung wäre typischer. Die Mikroskopie trennt Milben von Pilzfäden.",
            tr: "Tek taraflı skuam daha tipik olurdu. Mikroskopi akarı mantar ipliğinden ayırır.",
            en: "One-sided scaling would be more typical. Microscopy separates mites from fungal threads."
          },
          basis: "interpretation",
          refs: [
            [
              "tinea",
              "Microscopy and culture"
            ]
          ]
        }
      }
    ],
    exam: {
      text: {
        de: "Hände, Füße, Nägel, Kopf und eine Schuppe gehören zur Untersuchung.",
        tr: "Eller, ayaklar, tırnaklar, baş ve bir kabuk muayeneye dahildir.",
        en: "Hands, feet, nails, scalp and a scale belong to the examination."
      },
      basis: "guideline",
      refs: [
        [
          "scabll",
          "Scabies crustosa diagnosis"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine Dosis in diesem Entwurf. Die krustige Form folgt dem aktuellen RKI Ratgeber. Die ältere AWMF Leitlinie ist abgelaufen, eine S3 Fassung ist angemeldet.",
        tr: "Bu taslakta doz yok. Kabuklu biçim güncel RKI rehberine göredir. Eski AWMF kılavuzunun süresi dolmuştur, S3 hazırlığı kayıtlıdır.",
        en: "No dose in this draft. The crusted form follows the current RKI guidance. The older AWMF guideline has expired, and an S3 revision is registered."
      },
      basis: "guideline",
      refs: [
        [
          "scab",
          "Therapie"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Skabies in der Gemeinschaftseinrichtung löst Betretungsverbote aus.",
          tr: "Toplu bakımda uyuz kuruma devam yasağı doğurur.",
          en: "Scabies in a community facility triggers attendance restrictions."
        },
        basis: "guideline",
        refs: [
          [
            "ifsg34",
            "Abs. 1"
          ]
        ]
      },
      {
        text: {
          de: "Schon kurze Kontakte und Schuppen können übertragen.",
          tr: "Kısa temas ve kabuklar bile bulaştırabilir.",
          en: "Even brief contact and scales can transmit."
        },
        basis: "guideline",
        refs: [
          [
            "scab",
            "Scabies crustosa"
          ]
        ]
      }
    ],
    followup: {
      text: {
        de: "Kontrolle, Kontaktliste und Textilien gehören zum Plan. Ein Ausbruch im Heim braucht das Gesundheitsamt.",
        tr: "Kontrol, temas listesi ve tekstil plana dahildir. Bakımevinde salgın sağlık müdürlüğünü gerektirir.",
        en: "Review, contact list and textiles belong to the plan. An outbreak in the home needs the health office."
      },
      basis: "guideline",
      refs: [
        [
          "scab",
          "Scabies crustosa"
        ]
      ]
    },
    changes: {
      text: {
        de: "Fieber oder eitrige Risse würden zusätzlich eine bakterielle Infektion prüfen lassen.",
        tr: "Ateş veya irinli çatlaklar ayrıca bakteriyel enfeksiyonu araştırmayı gerektirirdi.",
        en: "Fever or purulent cracks would additionally prompt a search for bacterial infection."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Wenig Juckreiz ist bei dieser Form kein gutes Zeichen. Es kann die Abwehrschwäche anzeigen.",
        tr: "Bu biçimde az kaşıntı iyi işaret değildir. Savunma zayıflığını gösterebilir.",
        en: "Little itch is not a good sign in this form. It can indicate weak defence."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Die S1 Leitlinie ist abgelaufen. Bis zur S3 Fassung gilt der RKI Ratgeber von 2025 als aktuelle deutsche Quelle.",
          tr: "S1 kılavuzunun süresi dolmuştur. S3 çıkana dek 2025 RKI rehberi güncel Alman kaynağıdır.",
          en: "The S1 guideline has expired. Until the S3 version, the 2025 RKI guidance is the current German source."
        },
        basis: "open",
        refs: [
          [
            "scabll",
            "Scabies crustosa diagnosis"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Dosierung und Wiederholung der Therapie bitte anhand des aktuellen RKI Ratgebers ärztlich festlegen.",
      tr: "Tedavi dozu ve tekrarını güncel RKI rehberine göre hekim belirlesin.",
      en: "Please have a physician set dose and repeat treatment from the current RKI guidance."
    }
  ]
}
