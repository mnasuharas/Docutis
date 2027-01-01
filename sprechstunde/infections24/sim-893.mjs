// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: false,
  id: "sim-893",
  skill: "history",
  level: "resident",
  patient: {
    who: {
      de: "Patient, 34 Jahre",
      tr: "34 yaşında erkek hasta",
      en: "Man, 34"
    },
    visit: {
      de: "Erstvorstellung, überwiesen vom Hausarzt",
      tr: "İlk başvuru, aile hekiminden sevk",
      en: "First visit, referred by the GP"
    }
  },
  opening: {
    de: "Am Unterarm habe ich seit sechs Wochen eine offene Stelle. Antibiotika haben nicht geholfen. Es tut kaum weh.",
    tr: "Ön kolumda altı haftadır açık bir yara var. Antibiyotikler işe yaramadı. Pek ağrımıyor.",
    en: "I have had an open sore on my forearm for six weeks. Antibiotics did not help. It hardly hurts."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Wie hat die Stelle angefangen?",
        tr: "Yara nasıl başladı?",
        en: "How did the sore start?"
      },
      answer: {
        de: "Zuerst ein kleiner Knoten, dann eine Kruste, dann ging die Mitte auf.",
        tr: "Önce küçük bir kabarıklık, sonra kabuk, sonra ortası açıldı.",
        en: "First a small lump, then a crust, then the centre opened."
      },
      note: {
        kind: "positive",
        text: {
          de: "Knoten, dann krustiges Ulkus über Wochen",
          tr: "Haftalar içinde nodül, sonra kabuklu ülser",
          en: "Lump, then crusted ulcer over weeks"
        }
      },
      why: {
        text: {
          de: "Ein über Wochen wachsendes, wenig schmerzhaftes Ulkus nach einem Knoten ist ein anderes Muster als eine akute bakterielle Wunde.",
          tr: "Haftalar içinde büyüyen, az ağrılı, nodülden sonra oluşan ülser akut bakteriyel yaradan farklıdır.",
          en: "An ulcer that grows over weeks after a lump and hurts little is a different pattern from an acute bacterial wound."
        },
        basis: "consensus",
        refs: [
          [
            "leishwho",
            "2.2.3"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "environment",
      weight: "key",
      question: {
        de: "Wo waren Sie in den letzten Monaten, auch beruflich?",
        tr: "Son aylarda iş dahil nerelerde bulundunuz?",
        en: "Where have you been in recent months, including for work?"
      },
      answer: {
        de: "Im Frühjahr drei Wochen bei der Familie in Südspanien, abends oft draußen.",
        tr: "İlkbaharda üç hafta Güney İspanya’da ailemin yanındaydım, akşamları sık dışarıdaydım.",
        en: "In spring I spent three weeks with family in southern Spain, often outside in the evening."
      },
      note: {
        kind: "positive",
        text: {
          de: "Aufenthalt in Südspanien Wochen vor Beginn",
          tr: "Başlangıçtan haftalar önce Güney İspanya’da bulunma",
          en: "Stay in southern Spain weeks before onset"
        }
      },
      why: {
        text: {
          de: "Die Reise gehört in die Anamnese, sie steht aber nicht im Titel und nicht am Anfang des Gesprächs.",
          tr: "Seyahat öyküde yer alır, başlıkta ve konuşmanın başında yer almaz.",
          en: "Travel belongs in the history. It is not in the title and not at the start of the conversation."
        },
        basis: "consensus",
        refs: [
          [
            "leish",
            "Cutaneous disease"
          ]
        ]
      }
    },
    {
      id: "q03",
      topic: "previous",
      weight: "useful",
      question: {
        de: "Welche Behandlungen gab es schon?",
        tr: "Şimdiye kadar hangi tedaviler oldu?",
        en: "Which treatments have already been tried?"
      },
      answer: {
        de: "Zweimal Tabletten vom Hausarzt, jeweils eine Woche. Die Stelle blieb offen.",
        tr: "Aile hekimi iki kez birer hafta hap verdi. Yara açık kaldı.",
        en: "The GP gave tablets twice, one week each time. The sore stayed open."
      },
      note: {
        kind: "positive",
        text: {
          de: "Zwei kurze Antibiotikagaben ohne Schluss der Wunde",
          tr: "İki kısa antibiyotik kürü, yara kapanmadı",
          en: "Two short antibiotic courses, wound not closed"
        }
      }
    },
    {
      id: "q04",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Fieber, Gewichtsabnahme oder geschwollene Knoten?",
        tr: "Ateş, kilo kaybı veya şiş bezeler var mı?",
        en: "Fever, weight loss or swollen glands?"
      },
      answer: {
        de: "Nein, ich fühle mich sonst gesund.",
        tr: "Hayır, onun dışında kendimi sağlıklı hissediyorum.",
        en: "No, otherwise I feel well."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Allgemeinsymptome",
          tr: "Sistemik belirti yok",
          en: "No systemic symptoms"
        }
      },
      why: {
        text: {
          de: "Allgemeinsymptome würden eine andere Ausbreitung prüfen lassen.",
          tr: "Sistemik belirtiler başka bir yayılımı araştırmayı gerektirirdi.",
          en: "Systemic symptoms would prompt a search for other spread."
        },
        basis: "interpretation",
        refs: [
          [
            "leishwho",
            "2.2.3"
          ]
        ]
      }
    },
    {
      id: "q05",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Haben Sie Erkrankungen oder nehmen Sie Medikamente?",
        tr: "Hastalığınız veya kullandığınız ilaç var mı?",
        en: "Do you have illnesses or take medicines?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Immunschwäche angegeben",
          tr: "Bağışıklık sorunu bildirilmiyor",
          en: "No immune problem reported"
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
      topic: "occupation",
      weight: "useful",
      question: {
        de: "Was arbeiten Sie?",
        tr: "Ne iş yapıyorsunuz?",
        en: "What work do you do?"
      },
      answer: {
        de: "Ich arbeite im Lager, keine Tierhaltung.",
        tr: "Depoda çalışıyorum, hayvan bakmıyorum.",
        en: "I work in a warehouse, no animal husbandry."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Lagerarbeit, keine Tierhaltung",
          tr: "Depo işi, hayvan bakımı yok",
          en: "Warehouse work, no animal care"
        }
      }
    },
    {
      id: "q07",
      topic: "contacts",
      weight: "background",
      question: {
        de: "Hat jemand in der Familie eine ähnliche Stelle?",
        tr: "Ailede benzer yarası olan var mı?",
        en: "Does anyone in the family have a similar sore?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine weiteren Fälle",
          tr: "Başka olgu yok",
          en: "No further cases"
        }
      }
    },
    {
      id: "q08",
      after: { asked: ["q03"] },
      topic: "medication",
      weight: "useful",
      question: {
        de: "Haben Sie die Stelle selbst behandelt?",
        tr: "Yarayı kendiniz tedavi ettiniz mi?",
        en: "Have you treated the sore yourself?"
      },
      answer: {
        de: "Nur desinfiziert und ein Pflaster.",
        tr: "Yalnızca dezenfekte edip yara bandı koydum.",
        en: "Only disinfected it and used a plaster."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Nur Desinfektion und Pflaster",
          tr: "Yalnızca dezenfeksiyon ve bant",
          en: "Disinfection and plaster only"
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
        de: "Ob es ansteckend ist und wie es weitergeht.",
        tr: "Bulaşıcı olup olmadığı ve sonra ne olacağı.",
        en: "Whether it is contagious and what happens next."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Ansteckung und Plan",
          tr: "Bulaş ve plan sorusu",
          en: "Question about contagion and plan"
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
        de: "Ulkus und Randwall ansehen",
        tr: "Ülseri ve kenar kabarıklığını incelemek",
        en: "Inspect the ulcer and its raised edge"
      },
      findings: [
        {
          aspect: "primary",
          kind: "positive",
          text: {
            de: "2 cm großes Ulkus am linken Unterarm mit derbem Randwall und zentraler Kruste",
            tr: "Sol ön kolda 2 cm ülser, sert kenar kabarıklığı ve ortada kabuk",
            en: "2 cm ulcer on the left forearm with a firm raised rim and central crust"
          }
        },
        {
          aspect: "palpation",
          kind: "negative",
          text: {
            de: "Kaum druckschmerzhaft",
            tr: "Basmakla pek ağrımıyor",
            en: "Hardly tender"
          }
        }
      ],
      why: {
        text: {
          de: "Randwall und geringe Schmerzhaftigkeit gehören zur Beschreibung, nicht zur Namensnennung.",
          tr: "Kenar kabarıklığı ve az ağrı betimlemenin parçasıdır, ad koymanın değil.",
          en: "The raised rim and low tenderness belong to the description, not to naming the disease."
        },
        basis: "consensus",
        refs: [
          [
            "leishwho",
            "2.2.3"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "safety",
      label: {
        de: "Weitere Haut und Lymphknoten",
        tr: "Diğer deri ve lenf nodları",
        en: "Other skin and lymph nodes"
      },
      findings: [
        {
          aspect: "distribution",
          kind: "negative",
          text: {
            de: "Keine weiteren Herde, auch nicht im Gesicht",
            tr: "Yüz dahil başka lezyon yok",
            en: "No further lesions, including the face"
          }
        },
        {
          aspect: "nodes",
          kind: "negative",
          text: {
            de: "Keine vergrößerten Lymphknoten am Arm",
            tr: "Kolda büyümüş lenf nodu yok",
            en: "No enlarged nodes on the arm"
          }
        },
        {
          aspect: "mucosa",
          kind: "negative",
          text: {
            de: "Nase und Mund unauffällig",
            tr: "Burun ve ağız normal",
            en: "Nose and mouth unremarkable"
          }
        }
      ],
      why: {
        text: {
          de: "Zahl, Ort und Schleimhaut entscheiden, ob eine lokale Behandlung überhaupt in Frage kommt.",
          tr: "Sayı, yer ve mukoza lokal tedavinin düşünülüp düşünülemeyeceğini belirler.",
          en: "Number, site and mucosa decide whether local treatment is even an option."
        },
        basis: "consensus",
        refs: [
          [
            "leishwho",
            "2.2.3"
          ]
        ]
      }
    },
    {
      id: "e03",
      weight: "useful",
      label: {
        de: "Wundgrund beschreiben",
        tr: "Yara tabanını tanımlamak",
        en: "Describe the wound bed"
      },
      findings: [
        {
          aspect: "surface",
          kind: "positive",
          text: {
            de: "Feuchter, rötlicher Grund, kein freiliegender Knochen",
            tr: "Nemlı kırmızı taban, açıkta kemik yok",
            en: "Moist reddish bed, no exposed bone"
          }
        }
      ]
    }
  ],
  tests: [
    {
      id: "i01",
      timing: "later",
      label: {
        de: "Gewebeprobe vom Rand, geteilt für Histologie und Erregerdiagnostik",
        tr: "Kenardan doku örneği, histoloji ve etken için ayrılmış",
        en: "Tissue from the rim, split for histology and organism tests"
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
          de: "Ein Abstrich von der Oberfläche reicht nicht. Gewebe vom Rand kann Histologie, Kultur oder PCR ermöglichen.",
          tr: "Yüzey sürüntüsü yetmez. Kenar dokusu histoloji, kültür veya PCR sağlayabilir.",
          en: "A surface swab is not enough. Tissue from the rim can allow histology, culture or PCR."
        },
        basis: "consensus",
        refs: [
          [
            "leishwho",
            "2.2.3"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "now",
      label: {
        de: "Nur ein oberflächlicher Wundabstrich",
        tr: "Yalnızca yüzeyel yara sürüntüsü",
        en: "Only a superficial wound swab"
      },
      result: {
        kind: "negative",
        text: {
          de: "Kein wegweisender Befund im Lehrfall.",
          tr: "Eğitim vakasında yönlendirici bulgu yok.",
          en: "No decisive finding in the teaching case."
        }
      },
      grade: "incomplete",
      why: {
        text: {
          de: "Ein negativer Oberflächenabstrich schließt die wichtigen Ursachen eines chronischen Ulkus nicht aus.",
          tr: "Negatif yüzey sürüntüsü kronik ülserin önemli nedenlerini dışlamaz.",
          en: "A negative surface swab does not exclude the important causes of a chronic ulcer."
        },
        basis: "interpretation",
        refs: [
          [
            "leishwho",
            "2.2.3"
          ]
        ]
      }
    },
    {
      id: "i03",
      timing: "none",
      label: {
        de: "Sofortige operative Entfernung ohne Probe",
        tr: "Örnek almadan hemen cerrahi çıkarma",
        en: "Immediate surgical removal without a sample"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Nicht sinnvoll vor der Einordnung.",
          tr: "Değerlendirmeden önce uygun değil.",
          en: "Not sensible before the assessment."
        }
      },
      grade: "unsafe",
      why: {
        text: {
          de: "Ohne Gewebe geht die Diagnose verloren, und ein Tumor wäre nicht ausgeschlossen.",
          tr: "Doku olmadan tanı kaybolur ve tümör dışlanmamış olur.",
          en: "Without tissue the diagnosis is lost, and a tumour would not be excluded."
        },
        basis: "interpretation",
        refs: []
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
        de: "Was ist der nächste diagnostische Schritt?",
        tr: "Sonraki tanı adımı nedir?",
        en: "What is the next diagnostic step?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Randgewebe für Histologie und Erregersuche sichern",
            tr: "Histoloji ve etken için kenar dokusu almak",
            en: "Take rim tissue for histology and organism search"
          },
          why: {
            text: {
              de: "Ein chronisches Ulkus nach Auslandsaufenthalt braucht Gewebe, nicht nur einen weiteren Antibiotikaversuch.",
              tr: "Yurt dışı sonrası kronik ülser doku ister, yalnızca yeni bir antibiyotik denemesi değil.",
              en: "A chronic ulcer after travel abroad needs tissue, not only another antibiotic trial."
            },
            basis: "consensus",
            refs: [
              [
                "leishwho",
                "2.2.3"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nach zwei erfolglosen Kuren ein drittes gleiches Antibiotikum für zwei Wochen geben",
            tr: "İki başarısız kürden sonra iki hafta üçüncü kez aynı antibiyotiği vermek",
            en: "After two failed courses, give a third similar antibiotic for two weeks"
          },
          why: {
            text: {
              de: "Zwei erfolglose Kuren machen einen dritten gleichen Versuch schwach.",
              tr: "İki başarısız kür üçüncü benzer denemeyi zayıflatır.",
              en: "Two failed courses make a third similar trial weak."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Die Stelle ohne Probe herausschneiden",
            tr: "Örnek almadan yarayı kesip çıkarmak",
            en: "Cut the sore out without a sample"
          },
          why: {
            text: {
              de: "Ohne Gewebe fehlen Diagnose und Tumorkontrolle.",
              tr: "Doku olmadan tanı ve tümör kontrolü eksik kalır.",
              en: "Without tissue, diagnosis and tumour check are missing."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Nur Blutkultur abnehmen",
            tr: "Yalnızca kan kültürü almak",
            en: "Take only a blood culture"
          },
          why: {
            text: {
              de: "Bei fehlenden Allgemeinsymptomen ist die Blutkultur nicht der erste Schritt.",
              tr: "Sistemik belirti yokken kan kültürü ilk adım değildir.",
              en: "Without systemic symptoms, blood culture is not the first step."
            },
            basis: "interpretation",
            refs: [
              [
                "leish",
                "Cutaneous disease"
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
        de: "Wie versorgen Sie die Wunde bis zum Ergebnis?",
        tr: "Sonuç gelene kadar yarayı nasıl izlersiniz?",
        en: "How do you care for the wound until the result?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Wundrand schützen und Kontrolle mit dem Befund planen",
            tr: "Yara kenarını korumak ve sonucu kontrole bağlamak",
            en: "Protect the wound edge and plan review with the result"
          },
          why: {
            text: {
              de: "Bis zur Einordnung steht saubere Wundversorgung. Eine spezifische Therapie folgt erst nach Diagnose und Artbestimmung, soweit möglich.",
              tr: "Değerlendirmeye kadar temiz yara bakımı yapılır. Özgül tedavi tanıdan ve mümkünse tür tayininden sonra gelir.",
              en: "Until the assessment, clean wound care comes first. Specific treatment follows diagnosis and, where possible, species identification."
            },
            basis: "consensus",
            refs: [
              [
                "leishwho",
                "2.2.3"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "unsafe",
          label: {
            de: "Schon heute eine systemische Therapie ohne Diagnose beginnen",
            tr: "Tanı olmadan bugün sistemik tedavi başlamak",
            en: "Start systemic treatment today without a diagnosis"
          },
          why: {
            text: {
              de: "Die Mittel sind belastend. Ohne gesicherte Einordnung und ohne Prüfung von Ort und Zahl ist das nicht der erste Schritt.",
              tr: "İlaçlar yüklüdür. Tanı ve yer ile sayı netleşmeden ilk adım bu değildir.",
              en: "The drugs are burdensome. Without a secured assessment and a check of site and number, this is not the first step."
            },
            basis: "interpretation",
            refs: [
              [
                "leishwho",
                "2.2.3"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "incomplete",
          label: {
            de: "Nur ein Kortisonpräparat auf den Wundrand geben und sonst abwarten",
            tr: "Yara kenarına yalnızca kortizon sürüp gerisini beklemek",
            en: "Apply only a corticosteroid to the wound rim and otherwise wait"
          },
          why: {
            text: {
              de: "Das kann eine Infektion verschleiern und die Probe verfälschen.",
              tr: "Enfeksiyonu gizleyebilir ve örneği bozabilir.",
              en: "This can mask infection and spoil the sample."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "incomplete",
          label: {
            de: "Die Stelle offen lassen und nicht wiederkommen",
            tr: "Yarayı açık bırakıp kontrole gelmemek",
            en: "Leave the sore open and not return"
          },
          why: {
            text: {
              de: "Ein chronisches Ulkus braucht einen Plan für das Ergebnis.",
              tr: "Kronik ülser sonucun planını ister.",
              en: "A chronic ulcer needs a plan for the result."
            },
            basis: "interpretation",
            refs: []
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
        de: "Der Befund liegt vor. Was folgt daraus?",
        tr: "Sonuç geldi. Bundan ne çıkar?",
        en: "The result is back. What follows?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Art und Ausdehnung mit der Fachstelle besprechen",
            tr: "Tür ve yayılımı ilgili birimle konuşmak",
            en: "Discuss species and extent with the specialist service"
          },
          why: {
            text: {
              de: "Die Behandlung hängt von Art, Zahl, Ort und Immunstatus ab. Ein einzelnes Ulkus am Arm ist nicht dasselbe wie ein Herd im Gesicht.",
              tr: "Tedavi tür, sayı, yer ve bağışıklığa bağlıdır. Koldaki tek ülser yüzdeki lezyonla aynı değildir.",
              en: "Treatment depends on species, number, site and immune status. A single arm ulcer is not the same as a facial lesion."
            },
            basis: "consensus",
            refs: [
              [
                "leishwho",
                "2.2.3"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur weiter verbinden, auch wenn der Befund eine behandelbare Ursache zeigt",
            tr: "Sonuç tedavi edilebilir bir neden gösterse de yalnızca pansuman",
            en: "Keep dressing only, even if the result shows a treatable cause"
          },
          why: {
            text: {
              de: "Ein positiver Befund ändert den Plan.",
              tr: "Pozitif sonuç planı değiştirir.",
              en: "A positive result changes the plan."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a03",
          grade: "incomplete",
          label: {
            de: "Die frühere Antibiotikatherapie wiederholen",
            tr: "Önceki antibiyotik tedavisini yinelemek",
            en: "Repeat the earlier antibiotic treatment"
          },
          why: {
            text: {
              de: "Wenn der Befund eine andere Ursache zeigt, ist die Wiederholung falsch.",
              tr: "Sonuç başka bir neden gösteriyorsa yinelemek yanlıştır.",
              en: "If the result shows another cause, repeating it is wrong."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Bei kleinem einzelnem Herd lokale Therapie prüfen",
            tr: "Küçük tek lezyonda lokal tedaviyi değerlendirmek",
            en: "Consider local treatment for a small single lesion"
          },
          why: {
            text: {
              de: "Lokale Verfahren kommen nur bei geeigneter Lage, geringer Zahl und ohne Schleimhautbefall in Frage. Das entscheidet die Fachstelle.",
              tr: "Lokal yöntemler yalnızca uygun yer, az sayı ve mukoza tutulumu yoksa düşünülür. Bunu ilgili birim kararlaştırır.",
              en: "Local methods are an option only for a suitable site, low number and no mucosal disease. The specialist service decides."
            },
            basis: "conditional",
            refs: [
              [
                "leishwho",
                "2.2.3"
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
      de: "Nach 7 Tagen mit dem Gewebebefund",
      tr: "7 gün sonra doku sonucuyla",
      en: "After 7 days with the tissue result"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Der Befund beschreibt Parasiten im Gewebe. Die Stelle ist unverändert. Sie fragen nach der weiteren Behandlung.",
          tr: "Sonuç dokuda parazit bildiriyor. Yara aynı. Sonraki tedaviyi soruyorsunuz.",
          en: "The report describes parasites in the tissue. The sore is unchanged. You ask about further treatment."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Ulkus unverändert 2 cm",
              tr: "Ülser hâlâ 2 cm",
              en: "Ulcer still 2 cm"
            }
          },
          {
            kind: "negative",
            text: {
              de: "Keine neuen Herde",
              tr: "Yeni lezyon yok",
              en: "No new lesions"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Ein chronisches Ulkus nach Reise nicht weiter nur antibiotisch behandeln.",
      tr: "Seyahat sonrası kronik ülseri yalnızca antibiyotikle sürdürmemek.",
      en: "Stop treating a chronic ulcer after travel with antibiotics alone."
    },
    second: {
      de: "Die Reise erst in der Anamnese erheben, nicht aus dem Titel ablesen.",
      tr: "Seyahati başlıktan değil, öyküden öğrenmek.",
      en: "Take the travel history in the consultation, not from the title."
    },
    takeaway: {
      text: {
        de: "Wenig schmerzhaftes Ulkus über Wochen: Gewebe vom Rand, nicht der dritte Antibiotikaversuch.",
        tr: "Haftalardır az ağrılı ülser: kenardan doku, üçüncü antibiyotik denemesi değil.",
        en: "A little-painful ulcer for weeks: tissue from the rim, not a third antibiotic trial."
      },
      basis: "interpretation",
      refs: [
        [
          "leishwho",
          "2.2.3"
        ]
      ]
    },
    summary: {
      text: {
        de: "Ein 34 Jahre alter Mann hat seit sechs Wochen ein kaum schmerzhaftes Ulkus am Unterarm. Zwei Antibiotikakuren halfen nicht. In der Anamnese steht ein Aufenthalt in Südspanien.",
        tr: "34 yaşındaki erkekte altı haftadır ön kolda az ağrılı ülser var. İki antibiyotik kürü işe yaramadı. Öyküde Güney İspanya seyahati var.",
        en: "A 34-year-old man has had a hardly painful forearm ulcer for six weeks. Two antibiotic courses did not help. The history includes a stay in southern Spain."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Im Lehrbefund kutane Leishmaniose. Die Art ist nicht bestimmt. Gesicht, Schleimhaut und weitere Herde fehlen, das spricht für eine begrenzte Form, ersetzt aber keine Fachberatung.",
        tr: "Eğitim sonucunda kutanöz layşmanyaz. Tür belirlenmedi. Yüz, mukoza ve başka lezyon yok, bu sınırlı biçimi düşündürür ama uzman görüşünün yerini tutmaz.",
        en: "In the teaching result, cutaneous leishmaniasis. The species is not named. Face, mucosa and further lesions are absent, which suggests limited disease but does not replace specialist advice."
      },
      basis: "interpretation",
      refs: [
        [
          "leishwho",
          "2.2.3"
        ],
        [
          "leish",
          "Cutaneous disease"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Chronische bakterielle Ulzeration",
          tr: "Kronik bakteriyel ülser",
          en: "Chronic bacterial ulceration"
        },
        note: {
          text: {
            de: "Zwei Antibiotikakuren ohne Schluss machen das weniger wahrscheinlich, schließen es nicht allein aus.",
            tr: "Kapanmayan iki antibiyotik kürü bunu azaltır, tek başına dışlamaz.",
            en: "Two antibiotic courses without closure make this less likely, but do not exclude it alone."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Plattenepithelkarzinom",
          tr: "Skuamöz hücreli karsinom",
          en: "Squamous cell carcinoma"
        },
        note: {
          text: {
            de: "Ein derber Rand kann auch ein Tumor sein. Deshalb gehört Histologie zur Probe.",
            tr: "Sert kenar tümör de olabilir. Bu yüzden histoloji örneğe dahildir.",
            en: "A firm rim can also be a tumour. That is why histology belongs in the sample."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Pyoderma gangraenosum",
          tr: "Piyoderma gangrenozum",
          en: "Pyoderma gangrenosum"
        },
        note: {
          text: {
            de: "Meist stärker schmerzhaft und oft mit Grunderkrankung. Beides fehlt hier.",
            tr: "Genellikle daha ağrılıdır ve sıklıkla altta hastalık vardır. İkisi de burada yok.",
            en: "Usually more painful and often linked to underlying disease. Both are missing here."
          },
          basis: "interpretation",
          refs: []
        }
      }
    ],
    exam: {
      text: {
        de: "Rand, Schmerz, Zahl der Herde, Lymphknoten und Schleimhaut dokumentieren.",
        tr: "Kenar, ağrı, lezyon sayısı, lenf nodu ve mukoza kaydedilir.",
        en: "Document rim, pain, number of lesions, nodes and mucosa."
      },
      basis: "consensus",
      refs: [
        [
          "leishwho",
          "2.2.3"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine Therapie und keine Dosis werden hier freigegeben. WHO Texte unterscheiden einfache und komplexe Formen. Die Wahl gehört in die Fachberatung.",
        tr: "Burada tedavi ve doz önerilmez. WHO metinleri basit ve karmaşık biçimleri ayırır. Seçim uzman değerlendirmesine aittir.",
        en: "No treatment and no dose are endorsed here. WHO texts separate simple and complex forms. The choice belongs to specialist review."
      },
      basis: "interpretation",
      refs: [
        [
          "leishwho",
          "2.2.3"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Schleimhautbeschwerden oder ein Herd im Gesicht ändern die Dringlichkeit.",
          tr: "Mukoza yakınması veya yüzde lezyon aciliyeti değiştirir.",
          en: "Mucosal symptoms or a facial lesion change the urgency."
        },
        basis: "interpretation",
        refs: [
          [
            "leish",
            "Cutaneous disease"
          ]
        ]
      },
      {
        text: {
          de: "Immunschwäche muss vor der Therapieplanung erfragt sein.",
          tr: "Tedavi planından önce bağışıklık durumu sorulmuş olmalıdır.",
          en: "Immune status must be asked before treatment planning."
        },
        basis: "interpretation",
        refs: []
      }
    ],
    followup: {
      text: {
        de: "Befund besprechen, Fachstelle einbeziehen, Wunde weiter kontrollieren.",
        tr: "Sonucu konuşmak, ilgili birimi katmak, yarayı izlemek.",
        en: "Discuss the result, involve the specialist service, keep reviewing the wound."
      },
      basis: "interpretation",
      refs: []
    },
    changes: {
      text: {
        de: "Mehr als wenige Herde, Gesicht, Schleimhaut oder Immunschwäche würden die Einordnung ändern.",
        tr: "Birkaçtan fazla lezyon, yüz, mukoza veya bağışıklık sorunu değerlendirmeyi değiştirirdi.",
        en: "More than a few lesions, face, mucosa or immune deficiency would change the assessment."
      },
      basis: "interpretation",
      refs: [
        [
          "leishwho",
          "2.2.3"
        ]
      ]
    },
    reconsider: {
      text: {
        de: "Ein Ulkus ohne starken Schmerz ist nicht automatisch harmlos. Ein Ulkus nach Reise ist nicht automatisch importiert.",
        tr: "Şiddetli ağrısı olmayan ülser kendiliğinden zararsız değildir. Seyahat sonrası ülser kendiliğinden dış kaynaklı değildir.",
        en: "An ulcer without severe pain is not automatically harmless. An ulcer after travel is not automatically imported."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Welche Methode in Deutschland zuerst steht, PCR, Kultur oder Mikroskopie, soll die prüfende Ärztin festlegen.",
          tr: "Almanya’da önce PCR, kültür veya mikroskopiden hangisinin geleceğini inceleyen hekim belirlemelidir.",
          en: "The reviewing physician should decide whether PCR, culture or microscopy comes first in Germany."
        },
        basis: "open",
        refs: [
          [
            "leishwho",
            "2.2.3"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Deutsche Verfügbarkeit der Artbestimmung und der Therapie bitte fachärztlich prüfen.",
      tr: "Tür tayini ve tedavinin Almanya’daki erişimini uzman hekim kontrol etsin.",
      en: "Please have a specialist check German access to species identification and treatment."
    }
  ]
}
