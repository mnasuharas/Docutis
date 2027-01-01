// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: false,
  id: "sim-892",
  skill: "differential",
  level: "foundation",
  patient: {
    who: {
      de: "Kind, 4 Jahre, mit der Mutter",
      tr: "4 yaşında çocuk, annesiyle",
      en: "Child, 4 years, with the mother"
    },
    visit: {
      de: "Erstvorstellung, Geschwister warten draußen",
      tr: "İlk başvuru, kardeşler dışarıda bekliyor",
      en: "First visit, siblings waiting outside"
    }
  },
  opening: {
    de: "Seit drei Tagen hat meine Tochter Blasen am Bauch. Eine ist schon aufgegangen, darunter ist die Haut wund. Fieber hat sie nicht.",
    tr: "Üç gündür kızımın karnında su toplamaları var. Biri açıldı, altındaki deri yara. Ateşi yok.",
    en: "For three days my daughter has had blisters on her belly. One has already opened and the skin underneath is raw. She has no fever."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Wie sah die erste Stelle aus, und wo begann es?",
        tr: "İlk lezyon nasıldı, nerede başladı?",
        en: "What did the first spot look like, and where did it begin?"
      },
      answer: {
        de: "Zuerst eine kleine Blase am Bauch, dann zwei weitere. Der Inhalt war erst klar, dann trüb.",
        tr: "Önce karında küçük bir su toplaması, sonra iki tane daha. İçerik önce berrak, sonra bulanıktı.",
        en: "First a small blister on the belly, then two more. The fluid was clear, then cloudy."
      },
      note: {
        kind: "positive",
        text: {
          de: "Wenige schlaffe Blasen, Beginn am Rumpf",
          tr: "Az sayıda gevşek bül, gövdede başlangıç",
          en: "Few flaccid blisters, onset on the trunk"
        }
      },
      why: {
        text: {
          de: "Die großblasige Form bleibt örtlich. Flächenhafte Ablösung wäre ein anderes Bild.",
          tr: "Büyük büllü biçim yerel kalır. Yaygın soyulma başka bir tablodur.",
          en: "The large-blister form stays local. Widespread peeling would be a different picture."
        },
        basis: "guideline",
        refs: [
          [
            "strep",
            "Impetigo"
          ],
          [
            "sau",
            "Impetigo and SSSS"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Hat sie Fieber, und trinkt sie normal?",
        tr: "Ateşi var mı, normal içiyor mu?",
        en: "Does she have fever, and is she drinking normally?"
      },
      answer: {
        de: "Kein Fieber, sie isst und trinkt wie immer.",
        tr: "Ateş yok, her zamanki gibi yiyor ve içiyor.",
        en: "No fever, she eats and drinks as usual."
      },
      note: {
        kind: "negative",
        text: {
          de: "Kein Fieber, Trinken unauffällig",
          tr: "Ateş yok, içme normal",
          en: "No fever, drinking normal"
        }
      },
      why: {
        text: {
          de: "Fieber und Krankheitsgefühl würden die Dringlichkeit ändern.",
          tr: "Ateş ve hastalık hali aciliyeti değiştirirdi.",
          en: "Fever and feeling ill would change the urgency."
        },
        basis: "interpretation",
        refs: [
          [
            "strep",
            "SSSS"
          ]
        ]
      }
    },
    {
      id: "q03",
      topic: "contacts",
      weight: "useful",
      question: {
        de: "Hat jemand in der Familie ähnliche Stellen?",
        tr: "Ailede benzer lezyonu olan var mı?",
        en: "Does anyone in the family have similar spots?"
      },
      answer: {
        de: "Der kleine Bruder hat seit gestern eine gelbe Kruste unter der Nase.",
        tr: "Küçük kardeşin dünden beri burnunun altında sarı kabuk var.",
        en: "The little brother has had a yellow crust under the nose since yesterday."
      },
      note: {
        kind: "positive",
        text: {
          de: "Geschwisterkind mit Kruste im Gesicht",
          tr: "Kardeşte yüzde kabuk",
          en: "Sibling with a facial crust"
        }
      },
      why: {
        text: {
          de: "Weitere Fälle in der Familie gehören zur Beratung, auch wenn das Kind selbst kein Fieber hat.",
          tr: "Çocuğun ateşi olmasa da ailedeki diğer olgular danışmanın parçasıdır.",
          en: "Further cases in the family belong in the counselling, even if this child has no fever."
        },
        basis: "guideline",
        refs: [
          [
            "ifsg34",
            "Abs. 1"
          ]
        ]
      }
    },
    {
      id: "q04",
      topic: "previous",
      weight: "useful",
      question: {
        de: "Was haben Sie schon aufgetragen?",
        tr: "Şimdiye kadar ne sürdünüz?",
        en: "What have you already applied?"
      },
      answer: {
        de: "Eine Wundsalbe aus der Apotheke, zweimal. Es wurde nicht besser.",
        tr: "Eczaneden bir yara merhemi, iki kez. Düzelmedi.",
        en: "A wound ointment from the pharmacy, twice. It did not get better."
      },
      note: {
        kind: "positive",
        text: {
          de: "Kurzer Versuch mit Wundsalbe ohne Besserung",
          tr: "Yara merhemiyle kısa deneme, düzelme yok",
          en: "Short trial of wound ointment without improvement"
        }
      }
    },
    {
      id: "q05",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Hat sie Hauterkrankungen oder nimmt sie regelmäßig etwas?",
        tr: "Deri hastalığı var mı, düzenli ilaç alıyor mu?",
        en: "Does she have skin disease or take anything regularly?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Vorerkrankung",
          tr: "Hastalık yok",
          en: "No prior illness"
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
      after: { asked: ["q03"] },
      topic: "occupation",
      weight: "useful",
      question: {
        de: "Geht sie in die Kita?",
        tr: "Kreşe gidiyor mu?",
        en: "Does she go to nursery?"
      },
      answer: {
        de: "Ja, jeden Tag.",
        tr: "Evet, her gün.",
        en: "Yes, every day."
      },
      note: {
        kind: "positive",
        text: {
          de: "Täglicher Besuch der Kita",
          tr: "Her gün kreş",
          en: "Attends nursery every day"
        }
      },
      why: {
        text: {
          de: "Für die Kita gelten eigene Regeln, auch bei der blasigen Form.",
          tr: "Büllü biçimde de kreş için ayrı kurallar vardır.",
          en: "Nursery has its own rules, including for the blistering form."
        },
        basis: "guideline",
        refs: [
          [
            "ifsg34",
            "Abs. 1"
          ],
          [
            "rkiwz",
            "Impetigo"
          ]
        ]
      }
    },
    {
      id: "q07",
      topic: "environment",
      weight: "background",
      question: {
        de: "Gab es eine Verletzung oder einen Insektenstich vorher?",
        tr: "Öncesinde yara veya böcek ısırığı oldu mu?",
        en: "Was there an injury or insect bite beforehand?"
      },
      answer: {
        de: "Sie hat sich am Bauch gekratzt, mehr weiß ich nicht.",
        tr: "Karnını kaşımış, başka bir şey bilmiyorum.",
        en: "She scratched her belly, that is all I know."
      },
      note: {
        kind: "unknown",
        text: {
          de: "Kratzspur, keine sichere Verletzung",
          tr: "Kaşıma izi, kesin yara yok",
          en: "Scratch mark, no certain injury"
        }
      }
    },
    {
      id: "q08",
      topic: "medication",
      weight: "safety",
      question: {
        de: "Hat sie in den letzten Wochen ein neues Medikament bekommen?",
        tr: "Son haftalarda yeni bir ilaç aldı mı?",
        en: "Has she had a new medicine in recent weeks?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Kein neues Arzneimittel",
          tr: "Yeni ilaç yok",
          en: "No new medicine"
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
      id: "q09",
      topic: "allergy",
      weight: "safety",
      question: {
        de: "Welche Medikamente vertragen Sie nicht?",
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
          de: "Keine Unverträglichkeit angegeben",
          tr: "İntolerans bildirilmiyor",
          en: "No intolerance reported"
        }
      },
      why: {
        text: {
          de: "Vor jeder Verordnung muss die Verträglichkeit feststehen.",
          tr: "Her reçeteden önce tolerans bilinmelidir.",
          en: "Tolerance has to be known before any prescription."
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
        de: "Was soll am Ende dieses Besuchs klar sein?",
        tr: "Bu görüşmenin sonunda ne netleşsin?",
        en: "What should be clear by the end of this visit?"
      },
      answer: {
        de: "Ob ich andere anstecken kann und was als Nächstes kommt.",
        tr: "Başkalarına bulaştırıp bulaştırmayacağım ve sırada ne olduğu.",
        en: "Whether I can infect others and what comes next."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Ansteckung und weiterem Vorgehen",
          tr: "Bulaş ve sonraki adım sorusu",
          en: "Question about contagion and next steps"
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
        de: "Blasen und Erosionen am Rumpf",
        tr: "Gövdede büller ve erozyonlar",
        en: "Blisters and erosions on the trunk"
      },
      findings: [
        {
          aspect: "primary",
          kind: "positive",
          text: {
            de: "Zwei schlaffe Blasen und eine flache Erosion mit Krustenrand am Bauch",
            tr: "Karında iki gevşek bül ve kabuk kenarlı yüzeyel erozyon",
            en: "Two flaccid blisters and one shallow erosion with a crusted rim on the belly"
          }
        },
        {
          aspect: "distribution",
          kind: "negative",
          text: {
            de: "Übrige Haut frei, keine flächenhafte Rötung",
            tr: "Derinin geri kalanı sağlam, yaygın kızarıklık yok",
            en: "Rest of the skin clear, no widespread redness"
          }
        }
      ],
      why: {
        text: {
          de: "Örtliche schlaffe Blasen und Krusten sprechen für die lokale Form.",
          tr: "Yerel gevşek büller ve kabuklar lokal biçimi düşündürür.",
          en: "Local flaccid blisters and crusts favour the local form."
        },
        basis: "guideline",
        refs: [
          [
            "sau",
            "Impetigo and SSSS"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "safety",
      label: {
        de: "Schleimhäute und Allgemeinzustand",
        tr: "Mukozalar ve genel durum",
        en: "Mucosae and general condition"
      },
      findings: [
        {
          aspect: "general",
          kind: "negative",
          text: {
            de: "Kind spielt, Temperatur 36,9 °C",
            tr: "Çocuk oynuyor, ateş 36,9 °C",
            en: "Child playing, temperature 36.9 °C"
          }
        },
        {
          aspect: "mucosa",
          kind: "negative",
          text: {
            de: "Mundschleimhaut unauffällig",
            tr: "Ağız mukozası normal",
            en: "Oral mucosa unremarkable"
          }
        }
      ],
      why: {
        text: {
          de: "Guter Allgemeinzustand und freie Schleimhäute erlauben eine ambulante Planung, wenn die Fläche klein bleibt.",
          tr: "İyi genel durum ve sağlam mukoza, alan küçük kalırsa ayaktan planlamaya izin verir.",
          en: "Good general condition and spared mucosae allow outpatient planning if the area stays small."
        },
        basis: "interpretation",
        refs: [
          [
            "strep",
            "SSSS"
          ]
        ]
      }
    },
    {
      id: "e03",
      weight: "useful",
      label: {
        de: "Geschwisterkind ansehen, soweit erlaubt",
        tr: "İzin verilirse kardeşe bakmak",
        en: "Look at the sibling if allowed"
      },
      findings: [
        {
          aspect: "secondary",
          kind: "positive",
          text: {
            de: "Honiggelbe Kruste unter der Nase des Bruders",
            tr: "Kardeşin burnunun altında bal rengi kabuk",
            en: "Honey-coloured crust under the brother’s nose"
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
        de: "Abstrich vom Blasengrund",
        tr: "Bül tabanından sürüntü",
        en: "Swab from the blister base"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Probe ist abgenommen, Ergebnis folgt.",
          tr: "Örnek alındı, sonuç sonra gelecek.",
          en: "Sample taken, result to follow."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Bei unklarem oder ausgedehntem Befund ist ein Abstrich sinnvoll. Die Behandlung kann klinisch beginnen.",
          tr: "Belirsiz veya yaygın tabloda sürüntü yararlıdır. Tedavi klinik olarak başlayabilir.",
          en: "A swab is useful if the finding is unclear or extensive. Treatment can start clinically."
        },
        basis: "guideline",
        refs: [
          [
            "sau",
            "Impetigo and SSSS"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "none",
      label: {
        de: "Sofortige Hautbiopsie",
        tr: "Hemen deri biyopsisi",
        en: "Immediate skin biopsy"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Bei typischem örtlichem Befund nicht der erste Schritt.",
          tr: "Tipik yerel bulguda ilk adım değildir.",
          en: "Not the first step with a typical local finding."
        }
      },
      grade: "unnecessary",
      why: {
        text: {
          de: "Eine Biopsie wäre bei atypischem Verlauf zu erwägen, nicht routinemäßig.",
          tr: "Atipik seyirde biyopsi düşünülür, rutin değildir.",
          en: "Biopsy would be considered for an atypical course, not routinely."
        },
        basis: "interpretation",
        refs: [
          [
            "sau",
            "Impetigo and SSSS"
          ]
        ]
      }
    },
    {
      id: "i03",
      timing: "later",
      label: {
        de: "Kontrolle in zwei Tagen",
        tr: "İki gün sonra kontrol",
        en: "Review in two days"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Der Verlauf entscheidet, ob die Fläche zunimmt.",
          tr: "Alanın artıp artmadığı seyirle anlaşılır.",
          en: "The course shows whether the area increases."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Eine kurze Kontrolle prüft Ausbreitung und Kitafrage.",
          tr: "Kısa kontrol yayılımı ve kreş konusunu denetler.",
          en: "A short review checks spread and the nursery question."
        },
        basis: "interpretation",
        refs: [
          [
            "rkiwz",
            "Impetigo"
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
        de: "Welche Einordnung trägt der Befund?",
        tr: "Bulgu hangi değerlendirmeyi taşır?",
        en: "Which assessment does the finding support?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Örtliche blasige Hautinfektion, Geschwister mitsehen",
            tr: "Yerel büllü deri enfeksiyonu, kardeşi de görmek",
            en: "Local blistering skin infection, see the sibling too"
          },
          why: {
            text: {
              de: "Schlaffe Blasen und Krusten ohne Fieber und ohne Flächenablösung passen zur örtlichen Form.",
              tr: "Ateşsiz ve yaygın soyulmasız gevşek bül ve kabuklar yerel biçime uyar.",
              en: "Flaccid blisters and crusts without fever or widespread peeling fit the local form."
            },
            basis: "guideline",
            refs: [
              [
                "strep",
                "Impetigo"
              ],
              [
                "sau",
                "Impetigo and SSSS"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur eine allergische Reaktion auf die Wundsalbe",
            tr: "Yalnızca yara merhemine alerjik tepki",
            en: "Only an allergic reaction to the wound ointment"
          },
          why: {
            text: {
              de: "Die Blasen begannen vor der Salbe. Die Salbe erklärt den Beginn nicht.",
              tr: "Büller merhemden önce başladı. Merhem başlangıcı açıklamaz.",
              en: "The blisters began before the ointment. The ointment does not explain the start."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a03",
          grade: "incomplete",
          label: {
            de: "Flächenhafte Ablösung wie bei einem schweren Allgemeinbild annehmen",
            tr: "Ağır genel tablodaki gibi yaygın soyulma kabul etmek",
            en: "Assume widespread peeling as in a severe systemic picture"
          },
          why: {
            text: {
              de: "Dafür fehlen Fieber, Schmerz und Ablösung fern der Blasen.",
              tr: "Bunun için ateş, ağrı ve büllerden uzakta soyulma yok.",
              en: "Fever, pain and peeling away from the blisters are missing for that."
            },
            basis: "guideline",
            refs: [
              [
                "strep",
                "SSSS"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "incomplete",
          label: {
            de: "Windpocken als Einordnung der Blasen",
            tr: "Bülleri suçiçeği olarak değerlendirmek",
            en: "Chickenpox as the reading of the blisters"
          },
          why: {
            text: {
              de: "Wenige örtliche Blasen ohne Fieber und ohne Schübe passen schlecht dazu.",
              tr: "Ateşsiz ve ataksız az sayıda yerel bül buna uymaz.",
              en: "Few local blisters without fever or crops fit poorly."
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
        de: "Wie behandeln Sie heute?",
        tr: "Bugün nasıl tedavi edersiniz?",
        en: "How do you treat today?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Lokal behandeln und bei Ausbreitung systemisch erweitern",
            tr: "Lokal tedavi etmek, yayılırsa sistemiğe geçmek",
            en: "Treat locally and widen to systemic treatment if it spreads"
          },
          why: {
            text: {
              de: "Die kleinflächige Form kann lokal behandelt werden. Ausdehnung oder mehrere Personen sprechen für eine systemische Therapie.",
              tr: "Küçük alanlı biçim lokal tedavi edilebilir. Yayılma veya birden fazla kişi sistemik tedaviyi düşündürür.",
              en: "Limited disease can be treated locally. Spread or several affected people favour systemic treatment."
            },
            basis: "guideline",
            refs: [
              [
                "strep",
                "Impetigo"
              ],
              [
                "sau",
                "Impetigo and SSSS"
              ],
              [
                "idsa",
                "Impetigo"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Ohne Fieber nur abwarten und keine lokale Therapie beginnen",
            tr: "Ateş yokken yalnızca bekleyip lokal tedavi başlamamak",
            en: "Just wait while there is no fever and start no local treatment"
          },
          why: {
            text: {
              de: "Fehlendes Fieber schließt eine behandlungsbedürftige Infektion nicht aus.",
              tr: "Ateş olmaması tedavi gerektiren enfeksiyonu dışlamaz.",
              en: "Absence of fever does not exclude an infection that needs treatment."
            },
            basis: "guideline",
            refs: [
              [
                "sau",
                "Impetigo and SSSS"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Ein starkes Kortison auf die offenen Blasen und Erosionen geben",
            tr: "Açık bül ve erozyonlara güçlü kortizon sürmek",
            en: "Apply a potent corticosteroid to the open blisters and erosions"
          },
          why: {
            text: {
              de: "Das behandelt die Ursache nicht und kann die Infektion verschleiern.",
              tr: "Nedeni tedavi etmez ve enfeksiyonu gizleyebilir.",
              en: "This does not treat the cause and can mask the infection."
            },
            basis: "interpretation",
            refs: [
              [
                "sau",
                "Impetigo and SSSS"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Sofort die ganze Familie innerlich behandeln",
            tr: "Tüm aileyi hemen ağızdan tedavi etmek",
            en: "Treat the whole family by mouth at once"
          },
          why: {
            text: {
              de: "Nur betroffene Personen behandeln. Gesunde Kontakte brauchen keine blinde Therapie.",
              tr: "Yalnızca etkilenen kişiler tedavi edilir. Sağlam temaslılara kör tedavi gerekmez.",
              en: "Treat only affected people. Healthy contacts do not need blind treatment."
            },
            basis: "interpretation",
            refs: [
              [
                "ifsg34",
                "Abs. 1"
              ]
            ]
          }
        }
      ]
    },
    {
      id: "d03",
      kind: "counselling",
      visit: 2,
      pick: [
        1,
        1
      ],
      ranked: false,
      prompt: {
        de: "Was gilt für die Kita?",
        tr: "Kreş için ne geçerlidir?",
        en: "What applies for nursery?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Kita informieren, Rückkehr nach ärztlichem Urteil",
            tr: "Kreşi bilgilendirmek, dönüşü hekim kararına bırakmak",
            en: "Inform the nursery, return after medical judgement"
          },
          why: {
            text: {
              de: "Die blasige Form gehört zu derselben Regelung wie die krustige. Die RKI Empfehlung unterscheidet Therapie und Abheilung.",
              tr: "Büllü biçim kabuklu biçimle aynı kurala girer. RKI önerisi tedavi ile iyileşmeyi ayırır.",
              en: "The blistering form falls under the same rule as the crusted form. The RKI advice separates treatment from healing."
            },
            basis: "guideline",
            refs: [
              [
                "ifsg34",
                "Abs. 1"
              ],
              [
                "rkiwz",
                "Impetigo"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Das Kind morgen wieder in die Einrichtung schicken",
            tr: "Çocuğu yarın yeniden kreşe veya kuruma göndermek",
            en: "Send the child back to the setting tomorrow"
          },
          why: {
            text: {
              de: "Fieberfreiheit allein reicht für die Rückkehr nicht.",
              tr: "Ateşin olmaması dönüş için tek başına yetmez.",
              en: "Being free of fever alone is not enough for return."
            },
            basis: "guideline",
            refs: [
              [
                "rkiwz",
                "Impetigo"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unnecessary",
          label: {
            de: "Die Erzieherinnen vorsorglich behandeln",
            tr: "Bakıcıları önlem olarak tedavi etmek",
            en: "Treat the nursery staff as a precaution"
          },
          why: {
            text: {
              de: "Ohne eigene Läsion keine Behandlung der Betreuenden.",
              tr: "Kendi lezyonu yoksa bakıcı tedavi edilmez.",
              en: "Carers without their own lesions are not treated."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "incomplete",
          label: {
            de: "Nichts sagen, solange die Blasen klein sind",
            tr: "Büller küçükken bir şey söylememek",
            en: "Say nothing while the blisters are small"
          },
          why: {
            text: {
              de: "Die Eltern müssen die Einrichtung unterrichten.",
              tr: "Veliler kurumu bilgilendirmelidir.",
              en: "Parents must inform the facility."
            },
            basis: "guideline",
            refs: [
              [
                "ifsg34",
                "Abs. 5"
              ]
            ]
          }
        }
      ]
    }
  ],
  followup: {
    delayDays: 2,
    when: {
      de: "Nach 2 Tagen zur Kontrolle",
      tr: "2 gün sonra kontrol",
      en: "Review after 2 days"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Die Erosionen sind trockener. Der Bruder hat weiter die Kruste unter der Nase. Die Mutter fragt, ob beide wieder in die Kita dürfen.",
          tr: "Erozyonlar daha kuru. Kardeşin burnunun altındaki kabuk duruyor. Anne ikisinin de kreşe dönüp dönemeyeceğini soruyor.",
          en: "The erosions are drier. The brother still has the crust under the nose. The mother asks whether both may return to nursery."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Erosionen am Bauch eingetrocknet",
              tr: "Karındaki erozyonlar kurumuş",
              en: "Belly erosions dried"
            }
          },
          {
            kind: "positive",
            text: {
              de: "Kruste beim Bruder unverändert",
              tr: "Kardeşte kabuk aynı",
              en: "Crust on the brother unchanged"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Örtliche Blasen von der flächenhaften Ablösung trennen und die Kitafrage mitdenken.",
      tr: "Yerel bülleri yaygın soyulmadan ayırmak ve kreş konusunu düşünmek.",
      en: "Separate local blisters from widespread peeling and include the nursery question."
    },
    second: {
      de: "Geschwister mit ansehen, auch wenn nur ein Kind angemeldet ist.",
      tr: "Yalnızca bir çocuk kayıtlı olsa da kardeşe de bakmak.",
      en: "Look at siblings too, even if only one child is booked."
    },
    takeaway: {
      text: {
        de: "Wenige schlaffe Blasen ohne Fieber sind etwas anderes als flächenhafte Ablösung. Die Kita muss trotzdem informiert werden.",
        tr: "Ateşsiz az sayıda gevşek bül, yaygın soyulmadan farklıdır. Yine de kreş bilgilendirilmelidir.",
        en: "A few flaccid blisters without fever are different from widespread peeling. The nursery still has to be told."
      },
      basis: "interpretation",
      refs: [
        [
          "sau",
          "Impetigo and SSSS"
        ],
        [
          "ifsg34",
          "Abs. 1"
        ]
      ]
    },
    summary: {
      text: {
        de: "Ein 4 Jahre altes Mädchen hat seit drei Tagen schlaffe Blasen am Bauch, ohne Fieber. Der Bruder hat eine Kruste unter der Nase. Beide gehen in die Kita.",
        tr: "4 yaşındaki kızda üç gündür karında gevşek büller var, ateş yok. Kardeşinin burnunun altında kabuk var. İkisi de kreşe gidiyor.",
        en: "A 4-year-old girl has had flaccid blisters on the belly for three days, without fever. Her brother has a crust under the nose. Both attend nursery."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Klinisch bullöse Impetigo, örtlich begrenzt. Der Bruder hat wahrscheinlich dieselbe Erkrankung in krustiger Form. Ein Erregernachweis steht aus.",
        tr: "Klinik olarak sınırlı büllöz impetigo. Kardeşte büyük olasılıkla aynı hastalığın kabuklu biçimi var. Etken henüz gösterilmedi.",
        en: "Clinically bullous impetigo, locally limited. The brother probably has the same disease in crusted form. No organism has been shown yet."
      },
      basis: "interpretation",
      refs: [
        [
          "sau",
          "Impetigo and SSSS"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Flächenhafte toxinvermittelte Ablösung",
          tr: "Yaygın toksin aracılı soyulma",
          en: "Widespread toxin-mediated peeling"
        },
        note: {
          text: {
            de: "Fieber, Schmerz und Ablösung fern der Blasen fehlen.",
            tr: "Ateş, ağrı ve büllerden uzakta soyulma yok.",
            en: "Fever, pain and peeling away from the blisters are absent."
          },
          basis: "guideline",
          refs: [
            [
              "strep",
              "SSSS"
            ]
          ]
        }
      },
      {
        name: {
          de: "Insektenstichreaktion",
          tr: "Böcek ısırığı tepkisi",
          en: "Insect bite reaction"
        },
        note: {
          text: {
            de: "Juckende Quaddeln ohne schlaffe Blasen und Krustenrand wären typischer.",
            tr: "Gevşek bül ve kabuk kenarı olmadan kaşıntılı kabarıklık daha tipik olurdu.",
            en: "Itchy wheals without flaccid blisters and a crusted rim would be more typical."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Verbrennung",
          tr: "Yanık",
          en: "Burn"
        },
        note: {
          text: {
            de: "Keine Hitzeanamnese, Geschwister ebenfalls betroffen.",
            tr: "Isı öyküsü yok, kardeş de etkilenmiş.",
            en: "No heat history, and a sibling is affected too."
          },
          basis: "interpretation",
          refs: []
        }
      }
    ],
    exam: {
      text: {
        de: "Zahl, Schlaffheit und Umgebung der Blasen sowie Fieber und Schleimhäute entscheiden die Einordnung.",
        tr: "Büllerin sayısı, gevşekliği ve çevresi ile ateş ve mukozalar değerlendirmeyi belirler.",
        en: "Number, flaccidity and surroundings of the blisters, plus fever and mucosae, decide the assessment."
      },
      basis: "guideline",
      refs: [
        [
          "sau",
          "Impetigo and SSSS"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine Dosis in diesem Entwurf. Lokaltherapie und systemische Therapie richten sich nach Fläche, Zahl der Betroffenen und Fachinformation.",
        tr: "Bu taslakta doz yok. Lokal ve sistemik tedavi alan, etkilenen kişi sayısı ve ürün bilgisine göredir.",
        en: "No dose in this draft. Local and systemic treatment depend on area, number affected and product information."
      },
      basis: "guideline",
      refs: [
        [
          "idsa",
          "Impetigo"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Beide Kinder dürfen die Kita nicht besuchen, bis eine Weiterverbreitung nicht mehr zu befürchten ist.",
          tr: "Bulaşma korkusu kalmayana dek iki çocuk da kreşe gidemez.",
          en: "Neither child may attend nursery until further spread is no longer a concern."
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
          de: "Die Wiederzulassung unterscheidet wirksame antibiotische Therapie und Abheilung ohne Therapie. Einzelheiten gehören in die ärztliche Prüfung.",
          tr: "Yeniden kabul, etkili antibiyotik tedavisi ile tedavisiz iyileşmeyi ayırır. Ayrıntı hekim incelemesine aittir.",
          en: "Readmission distinguishes effective antibiotic treatment from healing without treatment. Details belong to physician review."
        },
        basis: "guideline",
        refs: [
          [
            "rkiwz",
            "Impetigo"
          ]
        ]
      }
    ],
    followup: {
      text: {
        de: "Kurze Kontrolle, Ausbreitung prüfen, Geschwister einbeziehen.",
        tr: "Kısa kontrol, yayılımı bakmak, kardeşi dahil etmek.",
        en: "Short review, check spread, include the sibling."
      },
      basis: "interpretation",
      refs: []
    },
    changes: {
      text: {
        de: "Fieber, Schmerz oder Ablösung außerhalb der Blasen würden eine Einweisung nötig machen.",
        tr: "Ateş, ağrı veya bül dışındaki soyulma yatışı gerektirirdi.",
        en: "Fever, pain or peeling outside the blisters would make admission necessary."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Nicht jede Blase beim Kind ist Windpocken. Nicht jede Impetigo darf in die Kita.",
        tr: "Çocukta her bül suçiçeği değildir. Her impetigo kreşe gidemez.",
        en: "Not every blister in a child is chickenpox. Not every impetigo may go to nursery."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Die Unterscheidung blasig gegen nicht blasig sagt den Erreger nicht sicher voraus.",
          tr: "Büllü ve büllöz olmayan ayrımı etkeni kesin göstermez.",
          en: "The split between blistering and non-blistering does not reliably predict the organism."
        },
        basis: "guideline",
        refs: [
          [
            "sau",
            "Impetigo and SSSS"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Ob bei zwei betroffenen Geschwistern sofort systemisch behandelt werden soll, bitte ärztlich festlegen.",
      tr: "İki kardeş etkilenmişse hemen sistemik tedavi gerekip gerekmediğini hekim belirlesin.",
      en: "Please have a physician decide whether two affected siblings need immediate systemic treatment."
    }
  ]
}
