// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: false,
  id: "sim-897",
  skill: "history",
  level: "advanced",
  patient: {
    who: {
      de: "Patient, 41 Jahre",
      tr: "41 yaşında erkek hasta",
      en: "Man, 41"
    },
    visit: {
      de: "Kontrolle nach auswärtiger Behandlung",
      tr: "Dışarıdaki tedaviden sonra kontrol",
      en: "Review after treatment elsewhere"
    }
  },
  opening: {
    de: "Die Ringe an Leiste und Bauch sind nach den Tabletten nicht weg. Jetzt juckt es stärker, und die Ränder sind dunkler.",
    tr: "Kasık ve karındaki halkalar tabletlerden sonra geçmedi. Şimdi daha çok kaşınıyor, kenarlar daha koyu.",
    en: "The rings on groin and belly did not go after the tablets. Now it itches more, and the edges are darker."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Wie lange besteht das, und wo hat es begonnen?",
        tr: "Ne zamandır var, nerede başladı?",
        en: "How long has this been present, and where did it start?"
      },
      answer: {
        de: "Seit vier Monaten, zuerst in der Leiste, dann am Bauch.",
        tr: "Dört aydır, önce kasıkta, sonra karında.",
        en: "For four months, first in the groin, then on the belly."
      },
      note: {
        kind: "positive",
        text: {
          de: "Vier Monate, Beginn in der Leiste, dann Bauch",
          tr: "Dört ay, kasıkta başlangıç, sonra karın",
          en: "Four months, start in the groin, then belly"
        }
      },
      why: {
        text: {
          de: "Ausgedehnte, therapieresistente Herde brauchen eine Erregerbestimmung, nicht nur eine längere Wiederholung derselben Tabletten.",
          tr: "Yaygın ve tedaviye dirençli lezyonlar aynı tabletin uzatılmasını değil, etken tayinini ister.",
          en: "Extensive treatment-resistant lesions need organism identification, not only a longer repeat of the same tablets."
        },
        basis: "consensus",
        refs: [
          [
            "indo",
            "Sampling and European cases including Germany"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "medication",
      weight: "key",
      question: {
        de: "Welche Tabletten waren das, wie lange, und haben Sie sie wirklich genommen?",
        tr: "Hangi tabletlerdi, ne kadar süre, gerçekten aldınız mı?",
        en: "Which tablets were they, for how long, and did you actually take them?"
      },
      answer: {
        de: "Terbinafin über sechs Wochen, jeden Tag. Eine Creme dazu, unregelmäßig.",
        tr: "Altı hafta her gün terbinafin. Yanında düzensiz bir krem.",
        en: "Terbinafine every day for six weeks. A cream as well, irregularly."
      },
      note: {
        kind: "positive",
        text: {
          de: "Sechs Wochen Terbinafin, Creme unregelmäßig",
          tr: "Altı hafta terbinafin, krem düzensiz",
          en: "Six weeks of terbinafine, cream irregular"
        }
      },
      why: {
        text: {
          de: "Erst wenn Einnahme und Dauer stimmen, darf von Versagen gesprochen werden. Hier wurde das Mittel genommen.",
          tr: "Ancak kullanım ve süre doğruysa başarısızlıktan söz edilir. Burada ilaç alınmış.",
          en: "Only when intake and duration are correct may failure be discussed. Here the medicine was taken."
        },
        basis: "consensus",
        refs: [
          [
            "indo",
            "Sampling and European cases including Germany"
          ]
        ]
      }
    },
    {
      id: "q03",
      topic: "environment",
      weight: "useful",
      question: {
        de: "Waren Sie im letzten Jahr verreist, oder hatte jemand in der Nähe Ähnliches?",
        tr: "Son bir yılda seyahat ettiniz mi, yakınınızda benzeri olan var mı?",
        en: "Have you travelled in the last year, or has anyone nearby had something similar?"
      },
      answer: {
        de: "Kein Fernreiseziel. Mein Partner hatte vor Monaten juckende Ringe am Oberschenkel.",
        tr: "Uzak bir seyahat yok. Partnerimin aylar önce uyluğunda kaşıntılı halkalar vardı.",
        en: "No long-distance travel. Months ago my partner had itchy rings on the thigh."
      },
      note: {
        kind: "positive",
        text: {
          de: "Keine Fernreise, Partner mit ähnlichen Ringen",
          tr: "Uzak seyahat yok, partnerde benzer halkalar",
          en: "No long-distance travel, partner with similar rings"
        }
      },
      why: {
        text: {
          de: "Eine Reise ist nicht mehr Voraussetzung. Auch ohne Fernreise muss an resistente Erreger gedacht werden.",
          tr: "Seyahat artık şart değildir. Uzak seyahat olmasa da dirençli etken düşünülmelidir.",
          en: "Travel is no longer a prerequisite. Resistant organisms must be considered even without long-distance travel."
        },
        basis: "consensus",
        refs: [
          [
            "indo",
            "Sampling and European cases including Germany"
          ]
        ]
      }
    },
    {
      id: "q04",
      topic: "previous",
      weight: "useful",
      question: {
        de: "Wurde schon einmal Hautmaterial untersucht?",
        tr: "Daha önce deri örneği incelendi mi?",
        en: "Has skin material ever been examined?"
      },
      answer: {
        de: "Nein, die Tabletten kamen ohne Probe.",
        tr: "Hayır, tabletler örnek alınmadan verildi.",
        en: "No, the tablets were given without a sample."
      },
      note: {
        kind: "negative",
        text: {
          de: "Bisher keine mykologische Probe",
          tr: "Şimdiye dek mikolojik örnek yok",
          en: "No mycological sample so far"
        }
      },
      why: {
        text: {
          de: "Ohne Probe bleibt unklar, ob überhaupt ein Pilz vorliegt und welche Art.",
          tr: "Örnek yoksa mantar olup olmadığı ve türü belirsiz kalır.",
          en: "Without a sample it stays unclear whether a fungus is present at all and which species."
        },
        basis: "guideline",
        refs: [
          [
            "tinea",
            "Microscopy and culture"
          ]
        ]
      }
    },
    {
      id: "q05",
      after: { asked: ["q02"] },
      topic: "application",
      weight: "useful",
      question: {
        de: "Haben Sie zwischendurch Kortisoncreme benutzt?",
        tr: "Arada kortizon krem kullandınız mı?",
        en: "Have you used corticosteroid cream in between?"
      },
      answer: {
        de: "Ja, zwei Wochen, weil es wie ein Ekzem aussah.",
        tr: "Evet, egzamaya benzediği için iki hafta.",
        en: "Yes, for two weeks, because it looked like eczema."
      },
      note: {
        kind: "positive",
        text: {
          de: "Zwei Wochen Kortisoncreme",
          tr: "İki hafta kortizon kremi",
          en: "Two weeks of corticosteroid cream"
        }
      }
    },
    {
      id: "q06",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Haben Sie Lebererkrankungen oder nehmen Sie andere Tabletten?",
        tr: "Karaciğer hastalığınız veya başka tabletiniz var mı?",
        en: "Do you have liver disease or take other tablets?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Lebererkrankung angegeben",
          tr: "Karaciğer hastalığı bildirilmiyor",
          en: "No liver disease reported"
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
      topic: "contacts",
      weight: "safety",
      question: {
        de: "Soll Ihr Partner mituntersucht werden?",
        tr: "Partnerinizin de incelenmesi gerekir mi?",
        en: "Should your partner be examined as well?"
      },
      answer: {
        de: "Er hat noch einen blassen Ring. Er wollte nicht mitkommen.",
        tr: "Onda hâlâ soluk bir halka var. Gelmek istemedi.",
        en: "He still has a pale ring. He did not want to come."
      },
      note: {
        kind: "positive",
        text: {
          de: "Partner mit blassem Ring, nicht anwesend",
          tr: "Partnerde soluk halka, kendisi yok",
          en: "Partner with a pale ring, not present"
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
      id: "q08",
      topic: "occupation",
      weight: "background",
      question: {
        de: "Schwitzen Sie beruflich stark?",
        tr: "İşinizde çok terliyor musunuz?",
        en: "Do you sweat heavily at work?"
      },
      answer: {
        de: "Manchmal, ich arbeite in der Küche.",
        tr: "Bazen, mutfakta çalışıyorum.",
        en: "Sometimes, I work in a kitchen."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Küchenarbeit mit Schwitzen",
          tr: "Terlemeli mutfak işi",
          en: "Kitchen work with sweating"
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
        de: "Warum es nicht weggeht und was jetzt anders laufen soll.",
        tr: "Neden geçmediği ve şimdi neyin değişmesi gerektiği.",
        en: "Why it is not going away and what should change now."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Therapieversagen",
          tr: "Tedavi başarısızlığı sorusu",
          en: "Question about treatment failure"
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
        de: "Ränder der Herde ansehen",
        tr: "Lezyon kenarlarına bakmak",
        en: "Look at the edges of the lesions"
      },
      findings: [
        {
          aspect: "border",
          kind: "positive",
          text: {
            de: "Mehrere große Ringe mit dunklem, schuppendem Rand an Leiste und Unterbauch",
            tr: "Kasık ve alt karında koyu, skuamlı kenarlı birkaç büyük halka",
            en: "Several large rings with a dark scaly edge on groin and lower belly"
          }
        },
        {
          aspect: "surface",
          kind: "positive",
          text: {
            de: "Mitte blasser, Rand aktiv",
            tr: "Orta daha soluk, kenar aktif",
            en: "Centre paler, edge active"
          }
        }
      ],
      why: {
        text: {
          de: "Der aktive Rand ist die richtige Stelle für die Probe.",
          tr: "Aktif kenar örnek için doğru yerdir.",
          en: "The active edge is the right place for the sample."
        },
        basis: "guideline",
        refs: [
          [
            "tinea",
            "Microscopy and culture"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "useful",
      label: {
        de: "Füße und Nägel",
        tr: "Ayaklar ve tırnaklar",
        en: "Feet and nails"
      },
      findings: [
        {
          aspect: "nails",
          kind: "negative",
          text: {
            de: "Zehennägel unauffällig",
            tr: "Ayak tırnakları normal",
            en: "Toenails unremarkable"
          }
        },
        {
          aspect: "distribution",
          kind: "negative",
          text: {
            de: "Zehenzwischenräume frei",
            tr: "Parmak araları sağlam",
            en: "Toe webs clear"
          }
        }
      ]
    },
    {
      id: "e03",
      weight: "safety",
      label: {
        de: "Ausdehnung und Zeichen einer tiefen Entzündung",
        tr: "Yayılım ve derin inflamasyon bulguları",
        en: "Extent and signs of deep inflammation"
      },
      findings: [
        {
          aspect: "extent",
          kind: "positive",
          text: {
            de: "Mehrere Handflächen große Herde",
            tr: "Birkaç avuç içi büyüklüğünde lezyon",
            en: "Several palm-sized lesions"
          }
        },
        {
          aspect: "palpation",
          kind: "negative",
          text: {
            de: "Keine Knoten, kein Eiter",
            tr: "Nodül yok, irin yok",
            en: "No nodules, no pus"
          }
        }
      ],
      why: {
        text: {
          de: "Knoten oder Eiter würden eine tiefere Infektion anzeigen und die Probe ändern.",
          tr: "Nodül veya irin daha derin enfeksiyonu düşündürür ve örneği değiştirir.",
          en: "Nodules or pus would suggest deeper infection and change the sample."
        },
        basis: "interpretation",
        refs: []
      }
    }
  ],
  tests: [
    {
      id: "i01",
      timing: "later",
      label: {
        de: "Schuppen vom Rand für Mikroskopie, Kultur und Artbestimmung",
        tr: "Kenar skuamı, mikroskopi, kültür ve tür tayini için",
        en: "Scale from the edge for microscopy, culture and species identification"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Ergebnis zur Kontrolle.",
          tr: "Sonuç kontrolde.",
          en: "Result at review."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Bei Versagen von Terbinafin soll die Art bestimmt werden, möglichst mit Resistenzhinweisen.",
          tr: "Terbinafin başarısızsa tür belirlenmeli, mümkünse direnç ipuçlarıyla.",
          en: "If terbinafine fails, the species should be identified, with resistance clues where possible."
        },
        basis: "consensus",
        refs: [
          [
            "indo",
            "Sampling and European cases including Germany"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "now",
      label: {
        de: "Nur weiter dieselbe Tablette ohne Probe",
        tr: "Örnek almadan aynı tablete devam",
        en: "Continue the same tablet without a sample"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Ohne neue Probe bleibt das Versagen ungeklärt.",
          tr: "Yeni örnek olmadan başarısızlık açıklanamaz.",
          en: "Without a new sample the failure stays unexplained."
        }
      },
      grade: "incomplete",
      why: {
        text: {
          de: "Eine weitere gleiche Kur ohne Diagnostik wiederholt den Fehler.",
          tr: "Tanı olmadan aynı kürü yinelemek hatayı tekrarlar.",
          en: "Repeating the same course without diagnostics repeats the error."
        },
        basis: "consensus",
        refs: [
          [
            "indo",
            "Sampling and European cases including Germany"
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
          de: "Bei schuppendem Rand ist die Schuppenprobe der erste Schritt.",
          tr: "Skuamlı kenarda ilk adım skuam örneğidir.",
          en: "With a scaly edge, the scale sample is the first step."
        }
      },
      grade: "unnecessary",
      why: {
        text: {
          de: "Die Biopsie bleibt atypischen oder tiefen Verläufen vorbehalten.",
          tr: "Biyopsi atipik veya derin seyirlere saklanır.",
          en: "Biopsy is reserved for atypical or deep courses."
        },
        basis: "guideline",
        refs: [
          [
            "tinea",
            "Microscopy and culture"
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
        de: "Was tun Sie vor der nächsten Verordnung?",
        tr: "Sonraki reçeteden önce ne yaparsınız?",
        en: "What do you do before the next prescription?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Probe vom Rand nehmen, Art bestimmen lassen",
            tr: "Kenardan örnek almak, tür tayini istemek",
            en: "Sample the edge, ask for species identification"
          },
          why: {
            text: {
              de: "Ohne Art und ohne Prüfung der Einnahme ist ein Wechsel der Tablette nur geraten.",
              tr: "Tür ve kullanım kontrolü olmadan tablet değiştirmek yalnızca tahmindir.",
              en: "Without species and a check of intake, switching the tablet is only a guess."
            },
            basis: "consensus",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Terbinafin sechs weitere Wochen unverändert geben",
            tr: "Terbinafini altı hafta daha aynı şekilde vermek",
            en: "Give terbinafine unchanged for six more weeks"
          },
          why: {
            text: {
              de: "Nach korrekter Einnahme und fehlendem Ansprechen ist die Wiederholung allein schwach.",
              tr: "Doğru kullanıma ve yanıtsızlığa rağmen yalnızca yinelemek zayıftır.",
              en: "After correct intake and no response, repeating alone is weak."
            },
            basis: "consensus",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Nur eine Kortisoncreme gegen den Juckreiz",
            tr: "Kaşıntı için yalnızca kortizon kremi",
            en: "Only a corticosteroid cream for the itch"
          },
          why: {
            text: {
              de: "Kortison kann das Bild weiter verändern und die Probe erschweren.",
              tr: "Kortizon tabloyu daha da değiştirebilir ve örneği zorlaştırır.",
              en: "Corticosteroid can further change the picture and make sampling harder."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Sofort eine Leberbiopsie",
            tr: "Hemen karaciğer biyopsisi",
            en: "Immediate liver biopsy"
          },
          why: {
            text: {
              de: "Vor einer neuen inneren Therapie Leberwerte prüfen, nicht die Leber biopsieren.",
              tr: "Yeni sistemik tedaviden önce karaciğer değerlerine bakılır, biyopsi yapılmaz.",
              en: "Before a new internal treatment, check liver values, do not biopsy the liver."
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
        de: "Wie beraten Sie bis zum Ergebnis?",
        tr: "Sonuç gelene dek nasıl danışırsınız?",
        en: "How do you counsel until the result?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Kortison stoppen, Partner einbestellen und Alltagshygiene erklären",
            tr: "Kortizonu kesmek, partneri çağırmak ve günlük hijyeni anlatmak",
            en: "Stop corticosteroid, invite the partner and explain daily hygiene"
          },
          why: {
            text: {
              de: "Bis zur Artbestimmung keine weitere Kortisoncreme. Kontaktpersonen mit Hautzeichen sollen untersucht werden.",
              tr: "Tür belli olana dek kortizon krem yok. Deri bulgusu olan temaslılar muayene edilmelidir.",
              en: "No further corticosteroid cream until the species is known. Contacts with skin signs should be examined."
            },
            basis: "interpretation",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur abwarten und den Partner nicht zur Untersuchung einbestellen",
            tr: "Yalnızca bekleyip partneri muayeneye çağırmamak",
            en: "Just wait and do not invite the partner for examination"
          },
          why: {
            text: {
              de: "Ein unbehandelter Partner kann die Infektion zurücktragen.",
              tr: "Tedavi edilmeyen partner enfeksiyonu geri taşıyabilir.",
              en: "An untreated partner can carry the infection back."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Dieselbe Creme und dieselbe Tablette bis zum Befund unverändert lassen",
            tr: "Aynı krem ve aynı tableti sonuca dek değiştirmeden bırakmak",
            en: "Leave the same cream and the same tablet unchanged until the result"
          },
          why: {
            text: {
              de: "Das wiederholt das bisherige Versagen.",
              tr: "Bu, önceki başarısızlığı tekrarlar.",
              en: "This repeats the previous failure."
            },
            basis: "consensus",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Bei sicherem Pilznachweis Therapie umstellen",
            tr: "Mantar kesinleşince tedaviyi değiştirmek",
            en: "Change treatment once fungus is confirmed"
          },
          why: {
            text: {
              de: "Die Umstellung hängt von Art und Resistenz ab. Ein europäischer Konsens nennt Itraconazol als häufige Alternative, das ist keine Leitlinie.",
              tr: "Değişiklik tür ve dirence bağlıdır. Bir Avrupa uzlaşısı itrakonazolü sık alternatif olarak anar, bu bir kılavuz değildir.",
              en: "The switch depends on species and resistance. A European consensus names itraconazole as a common alternative. That is not a guideline."
            },
            basis: "conditional",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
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
        de: "Der Befund nennt einen resistenten Dermatophyten. Was folgt?",
        tr: "Sonuç dirençli bir dermatofit bildiriyor. Ne yapılır?",
        en: "The result names a resistant dermatophyte. What follows?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Therapie nach Art und Verträglichkeit festlegen",
            tr: "Tedaviyi tür ve toleransa göre belirlemek",
            en: "Set treatment by species and tolerance"
          },
          why: {
            text: {
              de: "Die Wahl gehört zur ärztlichen Prüfung. Leitlinien und Konsenspapiere sind hier nicht deckungsgleich.",
              tr: "Seçim hekim değerlendirmesine aittir. Kılavuzlar ve uzlaşı metinleri burada örtüşmez.",
              en: "The choice belongs to physician review. Guidelines and consensus papers do not fully agree here."
            },
            basis: "consensus",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Wieder Terbinafin, nur höher dosiert",
            tr: "Terbinafini yalnızca daha yüksek dozda yinelemek",
            en: "Repeat terbinafine, only at a higher dose"
          },
          why: {
            text: {
              de: "Bei nachgewiesener Resistenz ist die höhere Dosis keine verlässliche Lösung.",
              tr: "Direnç gösterilmişse daha yüksek doz güvenilir bir çözüm değildir.",
              en: "If resistance is shown, a higher dose is not a reliable solution."
            },
            basis: "consensus",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "incomplete",
          label: {
            de: "Die Behandlung nach gewachsener Kultur beenden",
            tr: "Kültür üredikten sonra tedaviyi bitirmek",
            en: "Stop treatment after the culture has grown"
          },
          why: {
            text: {
              de: "Der Nachweis ist der Beginn der gezielten Therapie, nicht ihr Ende.",
              tr: "Tanı hedefli tedavinin başlangıcıdır, sonu değil.",
              en: "The identification is the start of targeted treatment, not its end."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Partner mit gleichem Befund mitbehandeln",
            tr: "Aynı bulgusu olan partneri de tedavi etmek",
            en: "Treat the partner as well if the finding is the same"
          },
          why: {
            text: {
              de: "Wenn der Partner denselben Erreger hat, gehört er in denselben Plan.",
              tr: "Partnerde aynı etken varsa aynı plana girer.",
              en: "If the partner has the same organism, he belongs in the same plan."
            },
            basis: "conditional",
            refs: [
              [
                "indo",
                "Sampling and European cases including Germany"
              ]
            ]
          }
        }
      ]
    }
  ],
  followup: {
    delayDays: 14,
    when: {
      de: "Nach 14 Tagen mit dem mykologischen Befund",
      tr: "14 gün sonra mikoloji sonucuyla",
      en: "After 14 days with the mycology result"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Die Kultur nennt Trichophyton indotineae. Die Ringe sind unverändert. Der Partner ist heute mitgekommen.",
          tr: "Kültür Trichophyton indotineae bildiriyor. Halkalar aynı. Partner bugün geldi.",
          en: "The culture names Trichophyton indotineae. The rings are unchanged. The partner has come today."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Ringe an Leiste und Bauch unverändert",
              tr: "Kasık ve karındaki halkalar aynı",
              en: "Rings on groin and belly unchanged"
            }
          },
          {
            kind: "positive",
            text: {
              de: "Partner mit schuppendem Ring am Oberschenkel",
              tr: "Partnerin uyluğunda skuamlı halka",
              en: "Partner with a scaly ring on the thigh"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Nach korrekter Tabletteneinnahme nicht einfach dieselbe Kur verlängern.",
      tr: "Tablet doğru kullanıldıysa aynı kürü uzatmamak.",
      en: "Do not simply extend the same course after correct tablet intake."
    },
    second: {
      de: "Auch ohne Fernreise an resistente Erreger und an den Partner denken.",
      tr: "Uzak seyahat olmasa da dirençli etkeni ve partneri düşünmek.",
      en: "Think of resistant organisms and the partner even without long-distance travel."
    },
    takeaway: {
      text: {
        de: "Ausgedehnte Ringe nach richtiger Terbinafineinnahme: Probe, Artbestimmung, Partner mitdenken.",
        tr: "Doğru terbinafin kullanımından sonra yaygın halkalar: örnek, tür tayini, partneri düşünmek.",
        en: "Extensive rings after correct terbinafine intake: sample, identify the species, think of the partner."
      },
      basis: "consensus",
      refs: [
        [
          "indo",
          "Sampling and European cases including Germany"
        ]
      ]
    },
    summary: {
      text: {
        de: "Ein 41 Jahre alter Mann hat seit vier Monaten Ringe an Leiste und Bauch. Sechs Wochen Terbinafin halfen nicht. Eine Probe fehlte. Der Partner hat einen ähnlichen Herd. Eine Fernreise wird verneint.",
        tr: "41 yaşındaki erkekte dört aydır kasık ve karında halkalar var. Altı haftalık terbinafin işe yaramadı. Örnek alınmamış. Partnerde benzer lezyon var. Uzak seyahat yok.",
        en: "A 41-year-old man has had rings on groin and belly for four months. Six weeks of terbinafine did not help. No sample was taken. His partner has a similar lesion. Long-distance travel is denied."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Im Lehrbefund therapieresistente Dermatophytose durch Trichophyton indotineae. ECDC hat 2023 zur Überwachung aufgerufen. Fälle sind auch aus Deutschland berichtet. Ein verbindlicher deutscher Leitlinienstandard zur Resistenztherapie fehlt in diesem Entwurf.",
        tr: "Eğitim sonucunda Trichophyton indotineae’ye bağlı tedaviye dirençli dermatofitoz. ECDC 2023’te izlem çağrısı yaptı. Almanya’dan da olgular bildirildi. Bu taslakta direnç tedavisine dair bağlayıcı bir Alman kılavuz standardı yok.",
        en: "In the teaching result, treatment-resistant dermatophytosis due to Trichophyton indotineae. ECDC called for surveillance in 2023. Cases have also been reported from Germany. This draft has no binding German guideline standard for resistance treatment."
      },
      basis: "interpretation",
      refs: [
        [
          "indo",
          "Sampling and European cases including Germany"
        ],
        [
          "ecdc",
          "T. indotineae alert"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Ekzem nach Kortison",
          tr: "Kortizon sonrası egzama",
          en: "Eczema after corticosteroid"
        },
        note: {
          text: {
            de: "Kortison kann das Bild ändern. Der scharfe Rand und der Partner sprechen für eine Infektion.",
            tr: "Kortizon tabloyu değiştirebilir. Keskin kenar ve partner enfeksiyonu düşündürür.",
            en: "Corticosteroid can change the picture. The sharp edge and the partner favour infection."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Psoriasis der Leisten",
          tr: "Kasık psoriazisi",
          en: "Groin psoriasis"
        },
        note: {
          text: {
            de: "Meist weniger randbetont und ohne Partnerbefall.",
            tr: "Genellikle kenarı daha az belirgin ve partner tutulumu yoktur.",
            en: "Usually less edge-dominant and without partner involvement."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Candidose der Leisten",
          tr: "Kasık kandidiyazı",
          en: "Groin candidiasis"
        },
        note: {
          text: {
            de: "Oft satellitenförmige Pusteln. Die Probe trennt Hefen von Fadenpilzen.",
            tr: "Sıklıkla uydu püstüller olur. Örnek mayayı küften ayırır.",
            en: "Often satellite pustules. The sample separates yeasts from moulds."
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
        de: "Aktiven Rand, Füße, Nägel und Ausdehnung dokumentieren.",
        tr: "Aktif kenar, ayaklar, tırnaklar ve yayılım kaydedilir.",
        en: "Document active edge, feet, nails and extent."
      },
      basis: "guideline",
      refs: [
        [
          "tinea",
          "Microscopy and culture"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine Dosis freigegeben. Ein Delphi Konsens von 2026 nennt Itraconazol, das ist keine AWMF Leitlinie. Die ältere Tinea Leitlinie wird überarbeitet.",
        tr: "Doz önerilmez. 2026 Delphi uzlaşısı itrakonazol anar, bu bir AWMF kılavuzu değildir. Eski tinea kılavuzu yenilenmektedir.",
        en: "No dose endorsed. A 2026 Delphi consensus names itraconazole. That is not an AWMF guideline. The older tinea guideline is being revised."
      },
      basis: "open",
      refs: [
        [
          "indo",
          "Sampling and European cases including Germany"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Leberwerte und Wechselwirkungen vor einer neuen inneren Therapie prüfen.",
          tr: "Yeni sistemik tedaviden önce karaciğer değerleri ve etkileşimler kontrol edilir.",
          en: "Check liver values and interactions before a new internal treatment."
        },
        basis: "interpretation",
        refs: []
      },
      {
        text: {
          de: "Partner mit Hautzeichen mituntersuchen.",
          tr: "Deri bulgusu olan partneri de muayene etmek.",
          en: "Examine a partner who has skin signs."
        },
        basis: "consensus",
        refs: [
          [
            "indo",
            "Sampling and European cases including Germany"
          ]
        ]
      },
      { text: { de: "Itraconazol ist bei Herzinsuffizienz in der Vorgeschichte kontraindiziert, außer die Infektion ist lebensbedrohlich. Es hemmt CYP3A4. Simvastatin und Atorvastatin dürfen nicht gleichzeitig laufen.", tr: "Öyküde kalp yetmezliği varsa itrakonazol kontrendikedir, hayatı tehdit eden enfeksiyon dışında. CYP3A4 enzimini baskılar. Simvastatin ve atorvastatin aynı anda kullanılmaz.", en: "Itraconazole is contraindicated with a history of heart failure unless the infection is life-threatening. It inhibits CYP3A4. Simvastatin and atorvastatin must not run at the same time." }, basis: "guideline", refs: [["fiitra", "4.3 to 4.5"]] }
    ],
    followup: {
      text: {
        de: "Befund, Partner und neue Therapie gemeinsam festlegen. Kontrolle bis zur Abheilung.",
        tr: "Sonuç, partner ve yeni tedavi birlikte belirlenir. İyileşene dek kontrol.",
        en: "Set result, partner and new treatment together. Review until healing."
      },
      basis: "interpretation",
      refs: []
    },
    changes: {
      text: {
        de: "Wenn die Tabletten gar nicht genommen wurden, wäre zuerst die Einnahme zu klären.",
        tr: "Tabletler hiç alınmadıysa önce kullanım netleştirilirdi.",
        en: "If the tablets were never taken, intake would have to be clarified first."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Therapieversagen ist nicht immer Resistenz. Manchmal wurde das Mittel nicht genommen oder die Diagnose war falsch.",
        tr: "Tedavi başarısızlığı her zaman direnç değildir. Bazen ilaç alınmamıştır veya tanı yanlıştır.",
        en: "Treatment failure is not always resistance. Sometimes the medicine was not taken or the diagnosis was wrong."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Ob Deutschland eine eigene Melde oder Therapieempfehlung hat, war in den geöffneten Quellen nicht als Leitlinie zu finden.",
          tr: "Almanya’nın ayrı bir bildirim veya tedavi önerisi açılan kaynaklarda kılavuz olarak bulunamadı.",
          en: "A separate German notification or treatment recommendation was not found as a guideline in the sources opened."
        },
        basis: "open",
        refs: [
          [
            "ecdc",
            "T. indotineae alert"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Resistenztherapie und Labormethode bitte fachärztlich und mykologisch festlegen.",
      tr: "Direnç tedavisi ve laboratuvar yöntemini uzman hekim ve mikoloji belirlesin.",
      en: "Please have specialist and mycology review set resistance treatment and laboratory method."
    }
  ]
}
