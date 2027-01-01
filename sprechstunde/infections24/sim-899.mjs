// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: false,
  id: "sim-899",
  skill: "differential",
  level: "advanced",
  patient: {
    who: {
      de: "Patientin, 54 Jahre",
      tr: "54 yaşında kadın hasta",
      en: "Woman, 54"
    },
    visit: {
      de: "Überweisung wegen einer hartnäckigen Gesichtsplaque",
      tr: "İnatçı yüz plağı nedeniyle sevk",
      en: "Referral for a persistent facial plaque"
    }
  },
  opening: {
    de: "Auf der Wange habe ich seit acht Monaten eine braunrote Stelle. Kortison half kurz, dann kam sie wieder.",
    tr: "Yanağımda sekiz aydır kahverengi kırmızı bir lezyon var. Kortizon kısa süre iyi geldi, sonra geri geldi.",
    en: "I have had a brown-red patch on my cheek for eight months. Cortisone helped briefly, then it came back."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Wie hat die Stelle angefangen, und hat sie sich verändert?",
        tr: "Lezyon nasıl başladı, değişti mi?",
        en: "How did the patch start, and has it changed?"
      },
      answer: {
        de: "Zuerst ein kleiner Knoten, dann eine flache Plaque, die langsam größer wurde.",
        tr: "Önce küçük bir kabarıklık, sonra yavaş büyüyen düz bir plak.",
        en: "First a small lump, then a flat plaque that slowly grew."
      },
      note: {
        kind: "positive",
        text: {
          de: "Acht Monate langsam wachsende Plaque nach einem Knoten",
          tr: "Nodülden sonra sekiz ay yavaş büyüyen plak",
          en: "Slowly growing plaque for eight months after a lump"
        }
      },
      why: {
        text: {
          de: "Eine über Monate wachsende Plaque im Gesicht ist keine banale Entzündung, solange die Ursache offen ist.",
          tr: "Nedeni açıkken yüzde aylarca büyüyen plak sıradan bir inflamasyon değildir.",
          en: "A facial plaque growing over months is not a trivial inflammation while the cause is open."
        },
        basis: "interpretation",
        refs: [
          [
            "tb",
            "Meldepflicht"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "previous",
      weight: "key",
      question: {
        de: "Welche Cremes und Tabletten gab es schon?",
        tr: "Şimdiye kadar hangi krem ve tabletler kullanıldı?",
        en: "Which creams and tablets have already been used?"
      },
      answer: {
        de: "Mehrfach Kortisoncreme, einmal eine Antibiotikacreme. Keine Besserung auf Dauer.",
        tr: "Birkaç kez kortizon kremi, bir kez antibiyotik kremi. Kalıcı düzelme yok.",
        en: "Corticosteroid cream several times, antibiotic cream once. No lasting improvement."
      },
      note: {
        kind: "positive",
        text: {
          de: "Wiederholt Kortison ohne dauerhafte Besserung",
          tr: "Tekrarlayan kortizon, kalıcı düzelme yok",
          en: "Repeated corticosteroid without lasting improvement"
        }
      },
      why: {
        text: {
          de: "Wiederholtes Kortison ohne Diagnose kann eine Infektion verschleiern.",
          tr: "Tanısız tekrarlayan kortizon enfeksiyonu gizleyebilir.",
          en: "Repeated corticosteroid without a diagnosis can mask an infection."
        },
        basis: "interpretation",
        refs: []
      }
    },
    {
      id: "q03",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Husten, Nachtschweiß, Fieber oder Gewichtsabnahme?",
        tr: "Öksürük, gece terlemesi, ateş veya kilo kaybı?",
        en: "Cough, night sweats, fever or weight loss?"
      },
      answer: {
        de: "Nein, ich fühle mich sonst wohl.",
        tr: "Hayır, onun dışında iyiyim.",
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
          de: "Auch ohne Lungenzeichen muss bei Verdacht auf behandlungsbedürftige Tuberkulose gemeldet werden.",
          tr: "Akciğer bulgusu olmasa da tedavi gerektiren tüberküloz şüphesinde bildirim gerekir.",
          en: "Even without lung signs, suspected tuberculosis that needs treatment must be notified."
        },
        basis: "guideline",
        refs: [
          [
            "tb",
            "Meldepflicht"
          ]
        ]
      }
    },
    {
      id: "q04",
      topic: "contacts",
      weight: "useful",
      question: {
        de: "Gab es in der Familie eine langwierige Lungenkrankheit mit Isolation?",
        tr: "Ailede izolasyon gerektiren uzun süreli bir akciğer hastalığı oldu mu?",
        en: "Has anyone in the family had a long lung illness that needed isolation?"
      },
      answer: {
        de: "Mein Vater war vor vielen Jahren deshalb mehrere Monate in Behandlung.",
        tr: "Babam yıllar önce bu yüzden birkaç ay tedavi gördü.",
        en: "My father was treated for several months many years ago because of that."
      },
      note: {
        kind: "positive",
        text: {
          de: "Vater früher monatelang wegen einer Lungenkrankheit behandelt",
          tr: "Baba geçmişte akciğer hastalığı nedeniyle aylarca tedavi görmüş",
          en: "Father treated for months in the past for a lung illness"
        }
      }
    },
    {
      id: "q05",
      after: { asked: ["q04"] },
      topic: "environment",
      weight: "useful",
      question: {
        de: "Kommen Sie aus einem Land, in dem eine bestimmte Lungenkrankheit häufig ist, oder waren Sie lange dort?",
        tr: "Belirli bir akciğer hastalığının sık olduğu bir ülkeden misiniz, uzun süre orada bulundunuz mu?",
        en: "Are you from a country where a certain lung disease is common, or did you stay there long?"
      },
      answer: {
        de: "Ich bin in Deutschland geboren und lebe hier.",
        tr: "Almanya’da doğdum ve burada yaşıyorum.",
        en: "I was born in Germany and live here."
      },
      note: {
        kind: "negative",
        text: {
          de: "In Deutschland geboren und lebend",
          tr: "Almanya’da doğmuş ve yaşıyor",
          en: "Born and living in Germany"
        }
      }
    },
    {
      id: "q06",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Haben Sie eine Immunschwäche oder nehmen Sie entsprechende Medikamente?",
        tr: "Bağışıklık sorununuz veya buna yönelik ilacınız var mı?",
        en: "Do you have immune deficiency or take related medicines?"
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
          en: "No immune deficiency reported"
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
      topic: "occupation",
      weight: "background",
      question: {
        de: "Was arbeiten Sie?",
        tr: "Ne iş yapıyorsunuz?",
        en: "What work do you do?"
      },
      answer: {
        de: "Ich arbeite in der Verwaltung.",
        tr: "İdari işte çalışıyorum.",
        en: "I work in administration."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Verwaltungsarbeit",
          tr: "İdari iş",
          en: "Administrative work"
        }
      }
    },
    {
      id: "q08",
      topic: "medication",
      weight: "useful",
      question: {
        de: "Wurde schon einmal eine Gewebeprobe genommen?",
        tr: "Daha önce doku örneği alındı mı?",
        en: "Has a tissue sample ever been taken?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Bisher keine Gewebeprobe",
          tr: "Şimdiye dek doku örneği yok",
          en: "No tissue sample so far"
        }
      },
      why: {
        text: {
          de: "Ohne Gewebe bleiben Histologie, Kultur und PCR unmöglich.",
          tr: "Doku olmadan histoloji, kültür ve PCR yapılamaz.",
          en: "Without tissue, histology, culture and PCR are impossible."
        },
        basis: "interpretation",
        refs: [
          [
            "tb",
            "Meldepflicht"
          ]
        ]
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
        de: "Plaque im Gesicht ansehen",
        tr: "Yüzdeki plağı incelemek",
        en: "Inspect the facial plaque"
      },
      findings: [
        {
          aspect: "primary",
          kind: "positive",
          text: {
            de: "3 cm große braunrote Plaque an der rechten Wange, Rand leicht erhaben",
            tr: "Sağ yanakta 3 cm kahverengi kırmızı plak, kenar hafif kabarık",
            en: "3 cm brown-red plaque on the right cheek, edge slightly raised"
          }
        },
        {
          aspect: "surface",
          kind: "positive",
          text: {
            de: "Einzelne gelbliche Knötchen am Rand, bei Glasspateldruck sichtbar",
            tr: "Kenarda tek tek sarımsı kabarıklıklar, cam baskıda görünür",
            en: "Single yellowish papules at the edge, visible under glass pressure"
          }
        }
      ],
      why: {
        text: {
          de: "Gelbliche Knötchen unter Glasspateldruck sind ein Hinweis, kein Beweis.",
          tr: "Cam baskıda sarımsı kabarıklıklar ipucudur, kanıt değildir.",
          en: "Yellowish papules under glass pressure are a clue, not proof."
        },
        basis: "interpretation",
        refs: [
          [
            "tb",
            "Meldepflicht"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "safety",
      label: {
        de: "Weitere Haut, Lymphknoten und Mund",
        tr: "Diğer deri, lenf nodları ve ağız",
        en: "Other skin, nodes and mouth"
      },
      findings: [
        {
          aspect: "distribution",
          kind: "negative",
          text: {
            de: "Keine weiteren Plaques",
            tr: "Başka plak yok",
            en: "No further plaques"
          }
        },
        {
          aspect: "nodes",
          kind: "negative",
          text: {
            de: "Keine vergrößerten Halslymphknoten",
            tr: "Büyümüş boyun lenf nodu yok",
            en: "No enlarged neck nodes"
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
        de: "Lunge grob klinisch einschätzen",
        tr: "Akciğeri kabaca klinik değerlendirmek",
        en: "Assess the lungs briefly clinically"
      },
      findings: [
        {
          aspect: "general",
          kind: "negative",
          text: {
            de: "Atmung unauffällig, kein Husten in der Praxis",
            tr: "Solunum normal, muayenehanede öksürük yok",
            en: "Breathing unremarkable, no cough in the practice"
          }
        }
      ],
      why: {
        text: {
          de: "Ein unauffälliger Lungenbefund schließt eine Hauttuberkulose nicht aus.",
          tr: "Normal akciğer bulgusu deri tüberkülozunu dışlamaz.",
          en: "A normal lung finding does not exclude cutaneous tuberculosis."
        },
        basis: "guideline",
        refs: [
          [
            "tb",
            "Meldepflicht"
          ]
        ]
      }
    }
  ],
  tests: [
    {
      id: "i01",
      timing: "later",
      label: {
        de: "Zwei Gewebeproben, eine für Histologie, eine unfixiert für Kultur und PCR",
        tr: "İki doku örneği, biri histoloji, biri kültür ve PCR için fikse edilmeden",
        en: "Two tissue samples, one for histology, one unfixed for culture and PCR"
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
          de: "Kultur und PCR sichern den Erreger. Gewebe für die Kultur darf nicht in Formalin.",
          tr: "Kültür ve PCR etkeni doğrular. Kültür dokusu formaline konmamalıdır.",
          en: "Culture and PCR secure the organism. Tissue for culture must not go into formalin."
        },
        basis: "guideline",
        refs: [
          [
            "tbfd",
            "NTM excluded from TB notification"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "now",
      label: {
        de: "Nur ein Hautabstrich",
        tr: "Yalnızca deri sürüntüsü",
        en: "Only a skin swab"
      },
      result: {
        kind: "negative",
        text: {
          de: "Kein wegweisender Befund.",
          tr: "Yönlendirici bulgu yok.",
          en: "No decisive finding."
        }
      },
      grade: "incomplete",
      why: {
        text: {
          de: "Ein Abstrich von der Oberfläche reicht bei dieser Plaque nicht.",
          tr: "Bu plakta yüzey sürüntüsü yetmez.",
          en: "A surface swab is not enough for this plaque."
        },
        basis: "interpretation",
        refs: [
          [
            "tb",
            "Meldepflicht"
          ]
        ]
      }
    },
    {
      id: "i03",
      timing: "later",
      label: {
        de: "Röntgenaufnahme der Lunge",
        tr: "Akciğer grafisi",
        en: "Chest radiograph"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Zur Kontrolle.",
          tr: "Kontrolde.",
          en: "At review."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Auch bei Hautbefall soll nach einem weiteren Herd gesucht werden.",
          tr: "Deri tutulumu olsa da başka odak aranmalıdır.",
          en: "Even with skin disease, a further focus should be sought."
        },
        basis: "guideline",
        refs: [
          [
            "tb",
            "Meldepflicht"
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
        de: "Welche Probe ist jetzt richtig?",
        tr: "Şimdi doğru örnek hangisidir?",
        en: "Which sample is right now?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Gewebe teilen, Kulturprobe nicht in Formalin",
            tr: "Dokuyu ayırmak, kültür örneğini formaline koymamak",
            en: "Split the tissue, keep culture material out of formalin"
          },
          why: {
            text: {
              de: "Histologie allein beweist den Erreger nicht. Die Kultur braucht unfixiertes Gewebe.",
              tr: "Histoloji tek başına etkeni kanıtlamaz. Kültür fikse edilmemiş doku ister.",
              en: "Histology alone does not prove the organism. Culture needs unfixed tissue."
            },
            basis: "guideline",
            refs: [
              [
                "tbfd",
                "NTM excluded from TB notification"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Das gesamte entnommene Gewebe in Formalin geben",
            tr: "Alınan dokunun tamamını formaline koymak",
            en: "Put all of the removed tissue into formalin"
          },
          why: {
            text: {
              de: "Die Histologie gelingt, aber die Kultur ist verloren. Dann braucht es eine zweite Biopsie.",
              tr: "Histoloji yapılabilir ama kültür kaybolur. O zaman ikinci bir biyopsi gerekir.",
              en: "Histology is possible, but the culture is lost. A second biopsy is then needed."
            },
            basis: "interpretation",
            refs: [
              [
                "tbfd",
                "NTM excluded from TB notification"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "incomplete",
          label: {
            de: "Nur weiter Kortisoncreme",
            tr: "Yalnızca kortizon kreme devam",
            en: "Continue corticosteroid cream only"
          },
          why: {
            text: {
              de: "Ohne Diagnose bleibt die Ursache unbehandelt.",
              tr: "Tanı olmadan neden tedavisiz kalır.",
              en: "Without a diagnosis the cause stays untreated."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "unnecessary",
          label: {
            de: "Sofort die ganze Plaque ohne Probe entfernen",
            tr: "Örnek almadan plağın tamamını hemen çıkarmak",
            en: "Remove the whole plaque at once without a sample"
          },
          why: {
            text: {
              de: "Ohne Gewebe fehlen Diagnose und Erregernachweis.",
              tr: "Doku olmadan tanı ve etken gösterilemez.",
              en: "Without tissue, diagnosis and organism proof are missing."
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
        de: "Was gilt bis zum Befund?",
        tr: "Sonuç gelene dek ne geçerlidir?",
        en: "What applies until the result?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Kortison stoppen, Befund abwarten, Lunge mituntersuchen",
            tr: "Kortizonu kesmek, sonucu beklemek, akciğeri de incelemek",
            en: "Stop corticosteroid, await the result, examine the lungs as well"
          },
          why: {
            text: {
              de: "Bis zur Klärung keine weitere Kortisontherapie. Die Lunge gehört zur Suche nach einem weiteren Herd.",
              tr: "Netleşene dek kortizon yok. Akciğer başka odak arayışına dahildir.",
              en: "No further corticosteroid until clarified. The lungs belong to the search for a further focus."
            },
            basis: "guideline",
            refs: [
              [
                "tb",
                "Meldepflicht"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "unsafe",
          label: {
            de: "Schon jetzt eine Kombinationstherapie ohne Befund beginnen",
            tr: "Sonuç olmadan şimdiden kombine tedavi başlamak",
            en: "Start combination treatment now without a result"
          },
          why: {
            text: {
              de: "Die Therapie ist lang und belastend. Ohne begründeten Verdacht und ohne Plan ist das nicht der erste Schritt.",
              tr: "Tedavi uzun ve yüklüdür. Gerekçeli şüphe ve plan olmadan ilk adım bu değildir.",
              en: "Treatment is long and burdensome. Without founded suspicion and a plan, this is not the first step."
            },
            basis: "interpretation",
            refs: [
              [
                "tb",
                "Meldepflicht"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "incomplete",
          label: {
            de: "Nur die Wange weiter beobachten, ohne Probe",
            tr: "Örnek almadan yanağı izlemeye devam",
            en: "Keep watching the cheek only, without a sample"
          },
          why: {
            text: {
              de: "Acht Monate ohne Diagnose sind genug für eine Probe.",
              tr: "Tanısız sekiz ay örnek için yeterlidir.",
              en: "Eight months without a diagnosis are enough for a sample."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Gesundheitsamt informieren, sobald der Verdacht behandlungsbedürftig ist",
            tr: "Şüphe tedavi gerektirecek düzeye gelince sağlık müdürlüğüne haber vermek",
            en: "Inform the health office once suspicion reaches the treatment threshold"
          },
          why: {
            text: {
              de: "Behandlungsbedürftige Tuberkulose ist meldepflichtig, auch ohne bakteriologischen Nachweis. Wann der Verdacht diese Schwelle erreicht, prüft die Ärztin.",
              tr: "Tedavi gerektiren tüberküloz, bakteriyolojik kanıt olmasa da bildirime tabidir. Şüphenin bu eşiğe ne zaman geldiğini hekim denetler.",
              en: "Tuberculosis that needs treatment is notifiable, even without bacteriological proof. The physician checks when suspicion reaches that threshold."
            },
            basis: "conditional",
            refs: [
              [
                "tb",
                "Meldepflicht"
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
        de: "Der Befund liegt vor. Was folgt?",
        tr: "Sonuç geldi. Ne yapılır?",
        en: "The result is back. What follows?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Therapie und Meldung mit Fachstelle und Gesundheitsamt abstimmen",
            tr: "Tedavi ve bildirimi birim ve sağlık müdürlüğüyle eşlemek",
            en: "Align treatment and notification with specialists and the health office"
          },
          why: {
            text: {
              de: "Die Behandlung der Tuberkulose gehört in fachkundige Hand. Die Meldung geht innerhalb von 24 Stunden an das Gesundheitsamt.",
              tr: "Tüberküloz tedavisi uzman ele aittir. Bildirim 24 saat içinde sağlık müdürlüğüne gider.",
              en: "Tuberculosis treatment belongs in expert hands. Notification goes to the health office within 24 hours."
            },
            basis: "guideline",
            refs: [
              [
                "tb",
                "Meldepflicht"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Nur die Haut behandeln, die Lunge ignorieren",
            tr: "Yalnızca deriyi tedavi edip akciğeri yok saymak",
            en: "Treat only the skin and ignore the lungs"
          },
          why: {
            text: {
              de: "Ein weiterer Herd muss gesucht werden.",
              tr: "Başka bir odak aranmalıdır.",
              en: "A further focus must be sought."
            },
            basis: "guideline",
            refs: [
              [
                "tb",
                "Meldepflicht"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Bei negativer Kultur den Verdacht sofort fallen lassen, wenn die Histologie passt",
            tr: "Histoloji uyuyorsa negatif kültürde şüpheyi hemen bırakmak",
            en: "Drop the suspicion at once if the culture is negative but histology fits"
          },
          why: {
            text: {
              de: "Hauttuberkulose kann erregerarm sein. Ein negatives Ergebnis schließt sie nicht sicher aus.",
              tr: "Deri tüberkülozu az etkenli olabilir. Negatif sonuç kesin dışlamaz.",
              en: "Cutaneous tuberculosis can be paucibacillary. A negative result does not safely exclude it."
            },
            basis: "interpretation",
            refs: [
              [
                "tbfd",
                "NTM excluded from TB notification"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "conditional",
          label: {
            de: "Nichttuberkulöse Mykobakterien gesondert bewerten",
            tr: "Tüberküloz dışı mikobakterileri ayrı değerlendirmek",
            en: "Assess nontuberculous mycobacteria separately"
          },
          why: {
            text: {
              de: "Nichttuberkulöse Mykobakteriosen sind keine Tuberkulose und nicht auf demselben Weg meldepflichtig.",
              tr: "Tüberküloz dışı mikobakteriyoz tüberküloz değildir ve aynı yolla bildirilmez.",
              en: "Nontuberculous mycobacterial disease is not tuberculosis and is not notifiable by the same route."
            },
            basis: "conditional",
            refs: [
              [
                "tbfd",
                "NTM excluded from TB notification"
              ]
            ]
          }
        }
      ]
    }
  ],
  followup: {
    delayDays: 21,
    when: {
      de: "Nach 21 Tagen mit Histologie und Kultur",
      tr: "21 gün sonra histoloji ve kültürle",
      en: "After 21 days with histology and culture"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Die Histologie zeigt granulomatöse Entzündung. Die Kultur wächst noch. Die Patientin fragt, ob sie weiter Kortison nehmen darf.",
          tr: "Histoloji granülomatöz inflamasyon gösteriyor. Kültür hâlâ ürüyor. Hasta kortizona devam edip edemeyeceğini soruyor.",
          en: "Histology shows granulomatous inflammation. The culture is still growing. The patient asks whether she may continue corticosteroid."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Plaque unverändert",
              tr: "Plak aynı",
              en: "Plaque unchanged"
            }
          },
          {
            kind: "unknown",
            text: {
              de: "Kultur noch nicht abgeschlossen",
              tr: "Kültür henüz bitmedi",
              en: "Culture not yet finished"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Eine monatelange Gesichtsplaque nicht weiter ohne Gewebe mit Kortison behandeln.",
      tr: "Aylardır süren yüz plağını doku almadan kortizonla sürdürmemek.",
      en: "Stop treating a facial plaque of many months with corticosteroid and no tissue."
    },
    second: {
      de: "Kulturmaterial nicht in Formalin geben.",
      tr: "Kültür materyalini formaline koymamak.",
      en: "Do not put culture material into formalin."
    },
    takeaway: {
      text: {
        de: "Hartnäckige Plaque: zwei Proben, Kultur unfixiert, Lunge mitdenken, Meldepflicht bei behandlungsbedürftiger Tuberkulose.",
        tr: "İnatçı plak: iki örnek, kültür fikse edilmeden, akciğeri düşünmek, tedavi gereken tüberkülozda bildirim.",
        en: "Persistent plaque: two samples, culture unfixed, think of the lungs, notification if tuberculosis needs treatment."
      },
      basis: "interpretation",
      refs: [
        [
          "tb",
          "Meldepflicht"
        ],
        [
          "tbfd",
          "NTM excluded from TB notification"
        ]
      ]
    },
    summary: {
      text: {
        de: "Eine 54 Jahre alte Frau hat seit acht Monaten eine wachsende Plaque an der Wange. Kortison half nur kurz. Der Vater hatte früher eine Lungentuberkulose. Eine Probe wurde nie genommen.",
        tr: "54 yaşındaki kadında sekiz aydır yanakta büyüyen plak var. Kortizon kısa süre iyi geldi. Babası geçmişte akciğer tüberkülozu geçirdi. Hiç örnek alınmadı.",
        en: "A 54-year-old woman has had a growing cheek plaque for eight months. Corticosteroid helped only briefly. Her father previously had pulmonary tuberculosis. No sample was ever taken."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Im Lehrverlauf Verdacht auf kutane Tuberkulose, Histologie granulomatös, Kultur noch offen. Die Diagnose ist nicht abgeschlossen. Nichttuberkulöse Mykobakterien wären anders zu melden.",
        tr: "Eğitim seyrinde kutanöz tüberküloz şüphesi, histoloji granülomatöz, kültür henüz açık. Tanı tamamlanmadı. Tüberküloz dışı mikobakteriler farklı bildirilirdi.",
        en: "In the teaching course, suspected cutaneous tuberculosis, granulomatous histology, culture still open. The diagnosis is not closed. Nontuberculous mycobacteria would be notified differently."
      },
      basis: "interpretation",
      refs: [
        [
          "tb",
          "Meldepflicht"
        ],
        [
          "tbfd",
          "NTM excluded from TB notification"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Sarkoidose",
          tr: "Sarkoidoz",
          en: "Sarcoidosis"
        },
        note: {
          text: {
            de: "Kann ähnliche Plaques machen. Kultur und PCR müssen trotzdem versucht werden.",
            tr: "Benzer plak yapabilir. Yine de kültür ve PCR denenmelidir.",
            en: "Can cause similar plaques. Culture and PCR must still be attempted."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Lupus erythematodes",
          tr: "Lupus eritematozus",
          en: "Lupus erythematosus"
        },
        note: {
          text: {
            de: "Andere Verteilung und andere Histologie möglich. Ohne Probe nicht zu trennen.",
            tr: "Farklı dağılım ve histoloji olabilir. Örnek olmadan ayrılamaz.",
            en: "Different distribution and histology are possible. Cannot be separated without a sample."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Basalzellkarzinom",
          tr: "Bazal hücreli karsinom",
          en: "Basal cell carcinoma"
        },
        note: {
          text: {
            de: "Ein Tumor bleibt möglich. Deshalb gehört Histologie zur Probe.",
            tr: "Tümör mümkün kalır. Bu yüzden histoloji örneğe dahildir.",
            en: "A tumour remains possible. That is why histology belongs in the sample."
          },
          basis: "interpretation",
          refs: []
        }
      }
    ],
    exam: {
      text: {
        de: "Plaque, Glasspatel, Lymphknoten, Mund und Lunge dokumentieren.",
        tr: "Plak, cam baskı, lenf nodu, ağız ve akciğer kaydedilir.",
        en: "Document plaque, glass pressure, nodes, mouth and lungs."
      },
      basis: "interpretation",
      refs: [
        [
          "tb",
          "Meldepflicht"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine Tuberkulosetherapie und keine Dosis in diesem Entwurf. Die Behandlung gehört in fachkundige Hand.",
        tr: "Bu taslakta tüberküloz tedavisi ve doz yok. Tedavi uzman ele aittir.",
        en: "No tuberculosis treatment and no dose in this draft. Treatment belongs in expert hands."
      },
      basis: "guideline",
      refs: [
        [
          "tb",
          "Meldepflicht"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Behandlungsbedürftige Tuberkulose ist innerhalb von 24 Stunden namentlich zu melden, auch ohne Erregernachweis.",
          tr: "Tedavi gereken tüberküloz, etken gösterilmese de 24 saat içinde ismen bildirilmelidir.",
          en: "Tuberculosis that needs treatment must be notified by name within 24 hours, even without organism proof."
        },
        basis: "guideline",
        refs: [
          [
            "tb",
            "Meldepflicht"
          ]
        ]
      },
      {
        text: {
          de: "Eine latente Infektion ohne Organbefund ist nicht als Erkrankung meldepflichtig.",
          tr: "Organ bulgusu olmayan latent enfeksiyon hastalık olarak bildirilmez.",
          en: "Latent infection without organ disease is not notifiable as disease."
        },
        basis: "guideline",
        refs: [
          [
            "tbfd",
            "NTM excluded from TB notification"
          ]
        ]
      }
    ],
    followup: {
      text: {
        de: "Kultur abwarten, Kortison meiden, Fachstelle einbeziehen.",
        tr: "Kültürü beklemek, kortizondan kaçınmak, ilgili birimi katmak.",
        en: "Await culture, avoid corticosteroid, involve the specialist service."
      },
      basis: "interpretation",
      refs: []
    },
    changes: {
      text: {
        de: "Husten oder ein Lungenherd würden die Dringlichkeit und die Umgebungsuntersuchung ändern.",
        tr: "Öksürük veya akciğer odağı aciliyeti ve çevre incelemesini değiştirirdi.",
        en: "Cough or a lung focus would change urgency and contact investigation."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Nicht jede granulomatöse Plaque ist Sarkoidose. Nicht jede negative Kultur entlastet.",
        tr: "Her granülomatöz plak sarkoidoz değildir. Her negatif kültür rahatlatmaz.",
        en: "Not every granulomatous plaque is sarcoidosis. Not every negative culture is reassuring."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Der alleinige mikroskopische Nachweis säurefester Stäbchen gilt nicht als labordiagnostischer Nachweis der Tuberkulose.",
          tr: "Asit dirençli çomakların yalnızca mikroskopta görülmesi tüberkülozun laboratuvar kanıtı sayılmaz.",
          en: "Microscopic detection of acid-fast rods alone does not count as laboratory proof of tuberculosis."
        },
        basis: "guideline",
        refs: [
          [
            "tbfd",
            "NTM excluded from TB notification"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Ob die Hautform ohne Lungenherd dieselbe Meldefrist auslöst, bitte anhand des RKI Ratgebers ärztlich bestätigen.",
      tr: "Akciğer odağı olmayan deri formunun aynı bildirim süresini doğurup doğurmadığını RKI rehberine göre hekim doğrulasın.",
      en: "Please have a physician confirm from the RKI guidance whether the skin form without a lung focus triggers the same notification deadline."
    }
  ]
}
