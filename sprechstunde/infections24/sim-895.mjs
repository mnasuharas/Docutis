// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: false,
  id: "sim-895",
  skill: "differential",
  level: "resident",
  patient: {
    who: {
      de: "Patient, 29 Jahre",
      tr: "29 yaşında erkek hasta",
      en: "Man, 29"
    },
    visit: {
      de: "Erstvorstellung, ohne Überweisung",
      tr: "İlk başvuru, sevksiz",
      en: "First visit, no referral"
    }
  },
  opening: {
    de: "Seit zehn Tagen habe ich eine wunde Stelle. Sie tut kaum weh. Eine Creme hat nichts geändert.",
    tr: "On gündür yara olan bir yerim var. Pek ağrımıyor. Krem bir şey değiştirmedi.",
    en: "For ten days I have had a sore place. It hardly hurts. A cream changed nothing."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Wo sitzt die Stelle, und wie hat sie angefangen?",
        tr: "Yara nerede, nasıl başladı?",
        en: "Where is the sore, and how did it start?"
      },
      answer: {
        de: "Am Penisschaft. Zuerst ein kleiner Knoten, dann ging die Haut auf.",
        tr: "Penis gövdesinde. Önce küçük bir kabarıklık, sonra deri açıldı.",
        en: "On the penile shaft. First a small lump, then the skin opened."
      },
      note: {
        kind: "positive",
        text: {
          de: "Einzelnes Ulkus am Penisschaft seit zehn Tagen",
          tr: "On gündür penis gövdesinde tek ülser",
          en: "Single ulcer on the penile shaft for ten days"
        }
      },
      why: {
        text: {
          de: "Jedes anogenitale Ulkus muss als mögliche Syphilis gelten, bis etwas anderes belegt ist.",
          tr: "Her anogenital ülser, aksi gösterilene dek olası sifiliz sayılmalıdır.",
          en: "Any anogenital ulcer must be treated as possible syphilis until something else is shown."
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
      id: "q02",
      topic: "symptoms",
      weight: "useful",
      question: {
        de: "Schmerzt die Stelle, und gibt es Bläschen?",
        tr: "Yara ağrıyor mu, su toplaması var mı?",
        en: "Does the sore hurt, and are there blisters?"
      },
      answer: {
        de: "Kaum Schmerz. Bläschen habe ich nicht gesehen.",
        tr: "Neredeyse ağrı yok. Su toplaması görmedim.",
        en: "Hardly any pain. I have not seen blisters."
      },
      note: {
        kind: "negative",
        text: {
          de: "Wenig Schmerz, keine Bläschen bemerkt",
          tr: "Az ağrı, su toplaması fark edilmedi",
          en: "Little pain, no blisters noticed"
        }
      },
      why: {
        text: {
          de: "Schmerzarmut ist typisch, aber ein schmerzhaftes Ulkus schließt die Diagnose nicht aus.",
          tr: "Az ağrı tipiktir ama ağrılı ülser tanıyı dışlamaz.",
          en: "Little pain is typical, but a painful ulcer does not exclude the diagnosis."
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
      id: "q03",
      topic: "contacts",
      weight: "safety",
      question: {
        de: "Hatten Sie in den letzten drei Monaten neue oder wechselnde Sexualkontakte?",
        tr: "Son üç ayda yeni veya değişen cinsel temasınız oldu mu?",
        en: "Have you had new or changing sexual contacts in the last three months?"
      },
      answer: {
        de: "Ja, zwei Kontakte, nicht immer mit Kondom. Ein Partner hat nichts bemerkt.",
        tr: "Evet, iki temas, her zaman kondom yoktu. Bir partner bir şey fark etmedi.",
        en: "Yes, two contacts, not always with a condom. One partner noticed nothing."
      },
      note: {
        kind: "positive",
        text: {
          de: "Zwei Kontakte in drei Monaten, Kondom nicht durchgehend",
          tr: "Üç ayda iki temas, kondom sürekli değil",
          en: "Two contacts in three months, condom not always used"
        }
      },
      why: {
        text: {
          de: "Partner der letzten Monate müssen untersucht und je nach Befund behandelt werden. Die Inkubationszeit ist lang.",
          tr: "Son ayların partnerleri muayene edilmeli ve bulguya göre tedavi edilmelidir. Kuluçka uzundur.",
          en: "Partners from recent months need examination and treatment according to findings. The incubation period is long."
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
      id: "q04",
      topic: "previous",
      weight: "key",
      question: {
        de: "Hatten Sie früher schon eine Geschlechtskrankheit oder einen Test?",
        tr: "Daha önce cinsel yolla bulaşan hastalık veya test oldu mu?",
        en: "Have you had a sexually transmitted infection or a test before?"
      },
      answer: {
        de: "Vor zwei Jahren ein negativer HIV Test. Sonst nichts.",
        tr: "İki yıl önce negatif HIV testi. Başka bir şey yok.",
        en: "A negative HIV test two years ago. Nothing else."
      },
      note: {
        kind: "negative",
        text: {
          de: "Früherer HIV Test negativ, keine bekannte STI",
          tr: "Önceki HIV testi negatif, bilinen CYBE yok",
          en: "Earlier HIV test negative, no known STI"
        }
      },
      why: {
        text: {
          de: "Ein alter negativer Test ersetzt die heutige Untersuchung nicht. HIV und weitere Erreger gehören dazu.",
          tr: "Eski negatif test bugünkü incelemeyi karşılamaz. HIV ve diğer etkenler dahildir.",
          en: "An old negative test does not replace today’s examination. HIV and other organisms belong in it."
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
      id: "q05",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Haben Sie Vorerkrankungen?",
        tr: "Bilinen hastalığınız var mı?",
        en: "Do you have medical conditions?"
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
          en: "No medical condition"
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
      topic: "medication",
      weight: "useful",
      question: {
        de: "Was haben Sie auf die Stelle getan?",
        tr: "Yaraya ne sürdünüz?",
        en: "What have you put on the sore?"
      },
      answer: {
        de: "Eine antiseptische Creme, fünf Tage.",
        tr: "Beş gün antiseptik krem.",
        en: "An antiseptic cream for five days."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Fünf Tage antiseptische Creme",
          tr: "Beş gün antiseptik krem",
          en: "Antiseptic cream for five days"
        }
      }
    },
    {
      id: "q07",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Sehstörung, Hörverlust, Kopfschmerz oder Fieber?",
        tr: "Görme bozukluğu, işitme kaybı, baş ağrısı veya ateş?",
        en: "Visual change, hearing loss, headache or fever?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine neurologischen Warnzeichen",
          tr: "Nörolojik uyarı yok",
          en: "No neurological warning signs"
        }
      },
      why: {
        text: {
          de: "Augen, Ohren und Nervensystem müssen erfragt werden, auch wenn das Ulkus klein ist.",
          tr: "Ülser küçük olsa da göz, kulak ve sinir sistemi sorulmalıdır.",
          en: "Eyes, ears and the nervous system must be asked about, even if the ulcer is small."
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
      id: "q08",
      after: { asked: ["q03"] },
      topic: "reproductive",
      weight: "useful",
      question: {
        de: "Gibt es eine Partnerin, die schwanger sein könnte?",
        tr: "Gebe olabilecek bir partneriniz var mı?",
        en: "Is there a partner who could be pregnant?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Schwangerschaft im Umfeld angegeben",
          tr: "Çevrede gebelik bildirilmiyor",
          en: "No pregnancy reported among contacts"
        }
      }
    },
    {
      id: "q09",
      topic: "allergy",
      weight: "safety",
      question: {
        de: "Welche Arzneimittel vertragen Sie nicht, besonders Penicillin?",
        tr: "Özellikle penisilin olmak üzere hangi ilaçları kullanamıyorsunuz?",
        en: "Which medicines can you not take, especially penicillin?"
      },
      answer: {
        de: "Penicillin habe ich früher gut vertragen.",
        tr: "Penisilini daha önce iyi tolere ettim.",
        en: "I tolerated penicillin well in the past."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Penicillinallergie angegeben",
          tr: "Penisilin alerjisi bildirilmiyor",
          en: "No penicillin allergy reported"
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
        de: "Ob ich jemanden anstecken kann und wer Bescheid wissen muss.",
        tr: "Birine bulaştırıp bulaştırmayacağım ve kimin bilmesi gerektiği.",
        en: "Whether I can infect someone and who needs to know."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Ansteckung und Partnern",
          tr: "Bulaş ve partner sorusu",
          en: "Question about contagion and partners"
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
        de: "Ulkus ansehen und tasten",
        tr: "Ülseri görmek ve ellemek",
        en: "Look at and feel the ulcer"
      },
      findings: [
        {
          aspect: "primary",
          kind: "positive",
          text: {
            de: "Einzelnes, 8 mm großes, derbes Ulkus mit sauberem Grund am Penisschaft",
            tr: "Penis gövdesinde tek, 8 mm, sert, temiz tabanlı ülser",
            en: "Single firm 8 mm ulcer with a clean base on the penile shaft"
          }
        },
        {
          aspect: "palpation",
          kind: "positive",
          text: {
            de: "Rand derb, kaum druckschmerzhaft",
            tr: "Kenar sert, basmakla pek ağrımıyor",
            en: "Firm rim, hardly tender"
          }
        }
      ],
      why: {
        text: {
          de: "Ein einzelnes derbes Ulkus ist typisch, das Bild kann aber auch schmerzhaft und mehrfach sein.",
          tr: "Tek sert ülser tipiktir ama tablo ağrılı ve çok sayıda da olabilir.",
          en: "A single firm ulcer is typical, but the picture can also be painful and multiple."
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
      id: "e02",
      weight: "safety",
      label: {
        de: "Leiste, Haut und Mund",
        tr: "Kasık, deri ve ağız",
        en: "Groin, skin and mouth"
      },
      findings: [
        {
          aspect: "nodes",
          kind: "positive",
          text: {
            de: "Beidseits derbe, wenig schmerzhafte Leistenlymphknoten",
            tr: "İki kasıkta sert, az ağrılı lenf nodları",
            en: "Firm, slightly tender groin nodes on both sides"
          }
        },
        {
          aspect: "mucosa",
          kind: "negative",
          text: {
            de: "Mundschleimhaut frei",
            tr: "Ağız mukozası sağlam",
            en: "Oral mucosa clear"
          }
        },
        {
          aspect: "distribution",
          kind: "negative",
          text: {
            de: "Keine weiteren Hautveränderungen an Stamm, Handflächen oder Fußsohlen",
            tr: "Gövde, avuç ve tabanda başka deri değişikliği yok",
            en: "No further skin changes on trunk, palms or soles"
          }
        }
      ],
      why: {
        text: {
          de: "Regionale Lymphknoten gehören zum Bild. Ein Ausschlag an Handflächen würde ein späteres Stadium anzeigen.",
          tr: "Bölgesel lenf nodları tabloya dahildir. Avuç içi döküntü daha geç bir evreyi düşündürür.",
          en: "Regional nodes belong to the picture. A palm rash would suggest a later stage."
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
      id: "e03",
      weight: "useful",
      label: {
        de: "Weitere Genitalhaut und After",
        tr: "Diğer genital deri ve anüs",
        en: "Other genital skin and anus"
      },
      findings: [
        {
          aspect: "other",
          kind: "negative",
          text: {
            de: "Keine weiteren Ulzera, kein Ausfluss",
            tr: "Başka ülser yok, akıntı yok",
            en: "No further ulcers, no discharge"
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
        de: "Direktnachweis vom Ulkusgrund und gezielte Serologie",
        tr: "Ülser tabanından doğrudan inceleme ve hedefli seroloji",
        en: "Direct test from the ulcer base and targeted serology"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Proben sind abgenommen. Ein negativer früher Test schließt die Diagnose nicht sicher aus.",
          tr: "Örnekler alındı. Erken negatif test tanıyı kesin dışlamaz.",
          en: "Samples taken. An early negative test does not safely exclude the diagnosis."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Direktnachweis und Serologie ergänzen sich. In Deutschland meldet das Labor den Nachweis nichtnamentlich an das RKI.",
          tr: "Doğrudan tanı ve seroloji birbirini tamamlar. Almanya’da laboratuvar saptamayı isimsiz olarak RKI’ye bildirir.",
          en: "Direct detection and serology complement each other. In Germany the laboratory reports detection non-nominally to the RKI."
        },
        basis: "guideline",
        refs: [
          [
            "syph",
            "Primary syphilis"
          ],
          [
            "syphrki",
            "§ 7 Abs. 3 IfSG"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "now",
      label: {
        de: "HIV Test und weitere STI Diagnostik anbieten",
        tr: "HIV testi ve diğer CYBE incelemesi önermek",
        en: "Offer HIV testing and further STI tests"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Einverständnis vorausgesetzt.",
          tr: "Onam koşuluyla.",
          en: "Provided consent is given."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Bei Verdacht auf eine STI gehören HIV und weitere Erreger zur Abklärung.",
          tr: "CYBE şüphesinde HIV ve diğer etkenler incelemeye dahildir.",
          en: "If an STI is suspected, HIV and other organisms belong in the work-up."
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
      id: "i03",
      timing: "none",
      label: {
        de: "Nur abwarten, bis ein Ausschlag kommt",
        tr: "Döküntü çıkana kadar yalnızca beklemek",
        en: "Just wait until a rash appears"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Abwarten verzögert Behandlung und Partnerinformation.",
          tr: "Beklemek tedaviyi ve partner bilgisini geciktirir.",
          en: "Waiting delays treatment and partner information."
        }
      },
      grade: "unsafe",
      why: {
        text: {
          de: "Auf ein späteres Stadium zu warten ist gefährlich, besonders wenn die Person nicht wiederkommt.",
          tr: "Daha geç bir evreyi beklemek, özellikle kişi geri gelmeyecekse tehlikelidir.",
          en: "Waiting for a later stage is hazardous, especially if the person may not return."
        },
        basis: "guideline",
        refs: [
          [
            "syph",
            "Primary syphilis"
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
        de: "Welche Untersuchung gehört heute dazu?",
        tr: "Bugün hangi inceleme gerekir?",
        en: "Which investigation belongs today?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Ulkusprobe und Serologie, dazu HIV anbieten",
            tr: "Ülser örneği ve seroloji, HIV önermek",
            en: "Ulcer sample and serology, offer HIV testing"
          },
          why: {
            text: {
              de: "Jedes anogenitale Ulkus braucht diese Abklärung. Ein einzelner negativer Test in der Frühphase reicht nicht immer.",
              tr: "Her anogenital ülser bu incelemeyi ister. Erken dönemde tek negatif test her zaman yetmez.",
              en: "Every anogenital ulcer needs this work-up. A single negative test in the early phase is not always enough."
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
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur einen Abstrich auf Bläschenviren machen",
            tr: "Yalnızca vezikül virüsleri için sürüntü almak",
            en: "Take only a swab for blister viruses"
          },
          why: {
            text: {
              de: "Ein viraler Abstrich kann sinnvoll sein, ersetzt aber die weitere Ulkusdiagnostik nicht.",
              tr: "Viral sürüntü yararlı olabilir ama ülserin diğer incelemesinin yerini tutmaz.",
              en: "A viral swab can be useful, but does not replace the rest of the ulcer work-up."
            },
            basis: "guideline",
            refs: [
              [
                "hsv",
                "First episode and PCR"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Nur die Creme fortsetzen und in vier Wochen wiederkommen",
            tr: "Yalnızca kreme devam edip dört hafta sonra gelmek",
            en: "Continue the cream only and return in four weeks"
          },
          why: {
            text: {
              de: "Unbehandelte frühe Syphilis bleibt ansteckend.",
              tr: "Tedavi edilmemiş erken sifiliz bulaşıcı kalır.",
              en: "Untreated early syphilis remains infectious."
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
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Sofort eine Hautbiopsie ohne Serologie",
            tr: "Seroloji olmadan hemen deri biyopsisi",
            en: "Immediate skin biopsy without serology"
          },
          why: {
            text: {
              de: "Die Serologie und der Direktnachweis sind der übliche Weg. Eine Biopsie ist nicht der erste Schritt.",
              tr: "Seroloji ve doğrudan tanı olağan yoldur. Biyopsi ilk adım değildir.",
              en: "Serology and direct detection are the usual path. Biopsy is not the first step."
            },
            basis: "interpretation",
            refs: [
              [
                "syph",
                "Primary syphilis"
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
        de: "Wie gehen Sie mit Partnern um?",
        tr: "Partnerler konusunda ne yaparsınız?",
        en: "How do you handle partners?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Partner der letzten Monate zur Untersuchung rufen",
            tr: "Son ayların partnerlerini muayeneye çağırmak",
            en: "Call partners from recent months for examination"
          },
          why: {
            text: {
              de: "Partnerbenachrichtigung und Untersuchung gehören zur Behandlung der frühen Syphilis.",
              tr: "Partner bildirimi ve muayene erken sifiliz tedavisinin parçasıdır.",
              en: "Partner notification and examination belong to the care of early syphilis."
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
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur den letzten Partner zur Untersuchung einbestellen",
            tr: "Yalnızca son partneri muayeneye çağırmak",
            en: "Invite only the last partner for examination"
          },
          why: {
            text: {
              de: "Die Inkubationszeit reicht weiter zurück als der letzte Kontakt.",
              tr: "Kuluçka süresi son temastan daha geriye uzanır.",
              en: "The incubation period reaches further back than the last contact."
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
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Niemanden informieren, um die Privatsphäre zu schützen",
            tr: "Mahremiyet için kimseyi bilgilendirmemek",
            en: "Inform nobody, to protect privacy"
          },
          why: {
            text: {
              de: "Ohne Partnerinformation bleibt die Infektionskette offen. Die Beratung muss die Privatsphäre trotzdem wahren.",
              tr: "Partner bilgisi olmadan bulaş zinciri açık kalır. Danışmanlık yine de mahremiyeti korumalıdır.",
              en: "Without partner information the chain stays open. Counselling still has to protect privacy."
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
          id: "a04",
          grade: "conditional",
          label: {
            de: "Behandlung schon bei hochgradigem Verdacht beginnen",
            tr: "Kuvvetli şüphede tedaviye başlamak",
            en: "Start treatment already on strong suspicion"
          },
          why: {
            text: {
              de: "Wenn die Person wahrscheinlich nicht wiederkommt, kann eine Behandlung vor dem kompletten Befund nötig sein. Das entscheidet die Ärztin.",
              tr: "Kişi büyük olasılıkla geri gelmeyecekse tam sonuçtan önce tedavi gerekebilir. Bunu hekim kararlaştırır.",
              en: "If the person is unlikely to return, treatment before the full result may be needed. The physician decides."
            },
            basis: "conditional",
            refs: [
              [
                "syph",
                "Primary syphilis"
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
        de: "Was gehört zur Kontrolle?",
        tr: "Kontrole ne dahildir?",
        en: "What belongs to the review?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Verlauf und Serologie nach Plan kontrollieren",
            tr: "Seyri ve serolojiyi plana göre kontrol etmek",
            en: "Review course and serology on schedule"
          },
          why: {
            text: {
              de: "Die europäische Leitlinie verlangt serologische Kontrollen nach Behandlung der frühen Syphilis.",
              tr: "Avrupa kılavuzu erken sifiliz tedavisinden sonra serolojik kontrol ister.",
              en: "The European guideline asks for serological follow-up after treatment of early syphilis."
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
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur fragen, ob das Ulkus inzwischen geschlossen ist",
            tr: "Yalnızca ülserin kapanıp kapanmadığını sormak",
            en: "Only ask whether the ulcer has closed by now"
          },
          why: {
            text: {
              de: "Das Ulkus kann abheilen, während die Infektion weiter besteht.",
              tr: "Ülser kapanırken enfeksiyon sürebilir.",
              en: "The ulcer can heal while infection continues."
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
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Bei geschlossenem Ulkus alle Kontrollen streichen",
            tr: "Ülser kapanınca bütün kontrolleri silmek",
            en: "Cancel all reviews once the ulcer has closed"
          },
          why: {
            text: {
              de: "Die Heilung der Haut ersetzt die Serologie nicht.",
              tr: "Derinin iyileşmesi serolojinin yerini tutmaz.",
              en: "Skin healing does not replace serology."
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
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Lebenslang monatlich testen ohne Anlass",
            tr: "Gerekçe olmadan ömür boyu her ay test",
            en: "Test monthly for life without a reason"
          },
          why: {
            text: {
              de: "Die Kontrollen folgen dem Stadium und dem Verlauf, nicht einem endlosen Schema.",
              tr: "Kontroller sonsuz bir şemaya değil, evreye ve seyre göredir.",
              en: "Reviews follow stage and course, not an endless schedule."
            },
            basis: "interpretation",
            refs: [
              [
                "syph",
                "Primary syphilis"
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
      de: "Nach 7 Tagen zur Befundbesprechung",
      tr: "7 gün sonra sonuç görüşmesi",
      en: "After 7 days to discuss results"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Das Ulkus ist kleiner. Die Serologie ist reaktiv. Ein Partner ist noch nicht erschienen.",
          tr: "Ülser küçülmüş. Seroloji reaktif. Bir partner henüz gelmedi.",
          en: "The ulcer is smaller. Serology is reactive. One partner has not yet attended."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Ulkus kleiner, Grund sauber",
              tr: "Ülser daha küçük, taban temiz",
              en: "Ulcer smaller, base clean"
            }
          },
          {
            kind: "positive",
            text: {
              de: "Ein Partner fehlt noch",
              tr: "Bir partner hâlâ gelmedi",
              en: "One partner still missing"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Ein kaum schmerzhaftes Genitalulkus nicht als harmlose Wunde abtun.",
      tr: "Az ağrılı genital ülseri zararsız yara diye geçiştirmemek.",
      en: "Do not dismiss a hardly painful genital ulcer as a harmless sore."
    },
    second: {
      de: "Partner und weitere STI Tests mitdenken, bevor das Ulkus abheilt.",
      tr: "Ülser kapanmadan partnerleri ve diğer CYBE testlerini düşünmek.",
      en: "Think of partners and further STI tests before the ulcer heals."
    },
    takeaway: {
      text: {
        de: "Jedes anogenitale Ulkus: Syphilisdiagnostik, HIV Angebot und Partner der letzten Monate.",
        tr: "Her anogenital ülser: sifiliz incelemesi, HIV önerisi ve son ayların partnerleri.",
        en: "Every anogenital ulcer: syphilis testing, an HIV offer, and partners from recent months."
      },
      basis: "guideline",
      refs: [
        [
          "syph",
          "Primary syphilis"
        ]
      ]
    },
    summary: {
      text: {
        de: "Ein 29 Jahre alter Mann hat seit zehn Tagen ein kaum schmerzhaftes Ulkus am Penisschaft und derbe Leistenlymphknoten. Es gab zwei Sexualkontakte in drei Monaten.",
        tr: "29 yaşındaki erkekte on gündür penis gövdesinde az ağrılı ülser ve sert kasık lenf nodları var. Üç ayda iki cinsel temas olmuş.",
        en: "A 29-year-old man has had a hardly painful ulcer on the penile shaft for ten days and firm groin nodes. There were two sexual contacts in three months."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Im Lehrverlauf primäre Syphilis mit reaktiver Serologie. Der frühe Direktnachweis kann negativ sein. In Deutschland ist der Labornachweis nichtnamentlich an das RKI meldepflichtig.",
        tr: "Eğitim seyrinde reaktif serolojiyle primer sifiliz. Erken doğrudan tanı negatif olabilir. Almanya’da laboratuvar saptaması isimsiz olarak RKI’ye bildirilmelidir.",
        en: "In the teaching course, primary syphilis with reactive serology. Early direct detection can be negative. In Germany laboratory detection must be reported non-nominally to the RKI."
      },
      basis: "interpretation",
      refs: [
        [
          "syph",
          "Primary syphilis"
        ],
        [
          "syphrki",
          "§ 7 Abs. 3 IfSG"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Herpes genitalis",
          tr: "Genital herpes",
          en: "Genital herpes"
        },
        note: {
          text: {
            de: "Meist schmerzhaft, oft Bläschen oder gruppierte Erosionen. Ein Abstrich klärt das, ersetzt die Syphilisserologie aber nicht.",
            tr: "Genellikle ağrılıdır, sıklıkla su toplaması veya gruplu erozyon vardır. Sürüntü bunu ayırır ama sifiliz serolojisinin yerini tutmaz.",
            en: "Usually painful, often blisters or grouped erosions. A swab clarifies this, but does not replace syphilis serology."
          },
          basis: "guideline",
          refs: [
            [
              "hsv",
              "First episode and PCR"
            ]
          ]
        }
      },
      {
        name: {
          de: "Ulcus molle",
          tr: "Yumuşak şankr",
          en: "Chancroid"
        },
        note: {
          text: {
            de: "Meist schmerzhaft und weich. In Deutschland selten, trotzdem nicht allein klinisch auszuschließen.",
            tr: "Genellikle ağrılı ve yumuşaktır. Almanya’da nadirdir, yine de yalnızca klinikle dışlanmaz.",
            en: "Usually painful and soft. Rare in Germany, yet not excluded by clinic alone."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Trauma",
          tr: "Travma",
          en: "Trauma"
        },
        note: {
          text: {
            de: "Eine Verletzung heilt meist rasch und macht keine derben Leistenknoten.",
            tr: "Yara genellikle hızla iyileşir ve sert kasık nodu yapmaz.",
            en: "An injury usually heals quickly and does not cause firm groin nodes."
          },
          basis: "interpretation",
          refs: []
        }
      }
    ],
    exam: {
      text: {
        de: "Ulkus, Leisten, Mund, Stamm, Handflächen und Fußsohlen ansehen.",
        tr: "Ülser, kasık, ağız, gövde, avuç ve taban incelenir.",
        en: "Inspect ulcer, groins, mouth, trunk, palms and soles."
      },
      basis: "guideline",
      refs: [
        [
          "syph",
          "Primary syphilis"
        ]
      ]
    },
    medication: { text: { de: "Die europäische Leitlinie nennt Benzathin-Benzylpenicillin als erste Wahl der frühen Syphilis und schließt Azithromycin aus. Das MSD Manual nennt 2,4 Millionen Einheiten einmalig in den Muskel, meist auf beide Gesäßseiten verteilt. Schwangerschaft und Penicillinallergie ändern den Weg.", tr: "Avrupa kılavuzu erken sifilizde ilk seçenek olarak benzatin benzilpenisilin belirtir ve azitromisini dışlar. MSD Manual kas içine bir kez 2,4 milyon ünite verir, doz genellikle iki kalçaya bölünür. Gebelik ve penisilin alerjisi yolu değiştirir.", en: "The European guideline names benzathine benzylpenicillin as first choice for early syphilis and excludes azithromycin. The MSD Manual gives 2.4 million units once into the muscle, usually split between both buttocks. Pregnancy and penicillin allergy change the path." }, basis: "guideline", refs: [["syph", "Primary syphilis"], ["msdsy", "Treatment of Syphilis, primary, secondary and early latent syphilis"]] },
    safety: [
      {
        text: {
          de: "Die Meldung ist nichtnamentlich und Sache des Labors. Die Ärztin muss das Labor unterstützen.",
          tr: "Bildirim isimsizdir ve laboratuvarın işidir. Hekim laboratuvara destek olmalıdır.",
          en: "Notification is non-nominal and the laboratory’s duty. The physician must support the laboratory."
        },
        basis: "guideline",
        refs: [
          [
            "syphrki",
            "§ 7 Abs. 3 IfSG"
          ]
        ]
      },
      {
        text: {
          de: "Seh, Hör oder Nervenzeichen brauchen eine sofortige andere Abklärung.",
          tr: "Görme, işitme veya sinir belirtileri hemen ayrı bir inceleme ister.",
          en: "Visual, hearing or nerve signs need immediate separate assessment."
        },
        basis: "guideline",
        refs: [
          [
            "syph",
            "Primary syphilis"
          ]
        ]
      },
      { text: { de: "Vor der ersten Dosis aufklären: Binnen 6 bis 12 Stunden können Fieber, Schüttelfrost und Kopfschmerz auftreten. Diese Jarisch-Herxheimer-Reaktion ist keine Penicillinallergie.", tr: "İlk dozdan önce bilgilendirin: 6 ile 12 saat içinde ateş, titreme ve baş ağrısı olabilir. Bu Jarisch-Herxheimer reaksiyonu penisilin alerjisi değildir.", en: "Explain before the first dose: fever, rigors and headache can occur within 6 to 12 hours. This Jarisch-Herxheimer reaction is not a penicillin allergy." }, basis: "interpretation", refs: [["msdsy", "Jarisch-Herxheimer reaction (JHR)"]] }
    ],
    followup: {
      text: {
        de: "Serologische Kontrolle und Partnerstatus gehören zur Nachsorge.",
        tr: "Serolojik kontrol ve partner durumu izleme dahildir.",
        en: "Serological review and partner status belong to follow-up."
      },
      basis: "guideline",
      refs: [
        [
          "syph",
          "Primary syphilis"
        ]
      ]
    },
    changes: {
      text: {
        de: "Schmerz, Bläschen oder ein negativer Verlauf der Serologie würden die Einordnung verschieben.",
        tr: "Ağrı, su toplaması veya serolojinin negatif seyri değerlendirmeyi değiştirirdi.",
        en: "Pain, blisters or a negative serological course would shift the assessment."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Schmerzarmut ist ein Hinweis, kein Beweis. Ein einzelnes Ulkus kann mehr als eine Ursache haben.",
        tr: "Az ağrı ipucudur, kanıt değildir. Tek ülserin birden fazla nedeni olabilir.",
        en: "Little pain is a clue, not proof. A single ulcer can have more than one cause."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "ECDC und WHO zählen die frühe Syphilis unterschiedlich lang. Für die Behandlung der primären Form ist das weniger wichtig als für die Einteilung der Latenz.",
          tr: "ECDC ve WHO erken sifilizi farklı sürelerle tanımlar. Primer biçimin tedavisinde bu, latent evre ayrımından daha az önemlidir.",
          en: "ECDC and WHO count early syphilis for different lengths of time. For treating the primary form this matters less than for staging latency."
        },
        basis: "guideline",
        refs: [
          [
            "syph",
            "Primary syphilis"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Dosierung, Schwangerschaft und Penicillinallergie bitte anhand der Leitlinie und der Fachinformation ärztlich prüfen.",
      tr: "Doz, gebelik ve penisilin alerjisini kılavuz ve ürün bilgisine göre hekim kontrol etsin.",
      en: "Please have a physician check dose, pregnancy and penicillin allergy against the guideline and product information."
    }
  ]
}
