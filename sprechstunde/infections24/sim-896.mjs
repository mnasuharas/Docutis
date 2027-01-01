// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "patient",
  urgent: true,
  id: "sim-896",
  skill: "safety",
  level: "resident",
  patient: {
    who: {
      de: "Patientin, 68 Jahre",
      tr: "68 yaşında kadın hasta",
      en: "Woman, 68"
    },
    visit: {
      de: "Notfall am Vormittag",
      tr: "Sabah acil başvuru",
      en: "Morning emergency"
    }
  },
  opening: {
    de: "Seit gestern brennt die Stirn auf einer Seite. Heute ist das Auge rot, und Licht tut weh.",
    tr: "Dünden beri alnımın bir tarafı yanıyor. Bugün gözüm kızardı, ışık rahatsız ediyor.",
    en: "Since yesterday my forehead burns on one side. Today the eye is red and light hurts."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Was war zuerst da, der Schmerz oder die Haut?",
        tr: "Önce ağrı mı vardı, deri mi?",
        en: "What came first, the pain or the skin?"
      },
      answer: {
        de: "Zuerst Brennen an Stirn und Kopfhaut, seit heute Bläschen und das rote Auge.",
        tr: "Önce alın ve saçlı deride yanma, bugünden beri su toplamaları ve kızarık göz.",
        en: "First burning on forehead and scalp, since today blisters and the red eye."
      },
      note: {
        kind: "positive",
        text: {
          de: "Schmerz vor den Bläschen, dann Augenrötung",
          tr: "Su toplamalarından önce ağrı, sonra göz kızarıklığı",
          en: "Pain before blisters, then red eye"
        }
      },
      why: {
        text: {
          de: "Schmerz kann den Bläschen vorausgehen. Das Auge kann auch ohne Nasenbefall betroffen sein.",
          tr: "Ağrı su toplamalarından önce gelebilir. Burun tutulmasa da göz etkilenebilir.",
          en: "Pain can precede blisters. The eye can be involved even without nasal lesions."
        },
        basis: "guideline",
        refs: [
          [
            "zosterj",
            "Ophthalmic zoster and antiviral timing"
          ]
        ]
      }
    },
    {
      id: "q02",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Sehen Sie schlechter, und schmerzt das Auge selbst?",
        tr: "Daha mı kötü görüyorsunuz, gözün kendisi ağrıyor mu?",
        en: "Is your vision worse, and does the eye itself hurt?"
      },
      answer: {
        de: "Links etwas unscharf, das Auge tränt und schmerzt.",
        tr: "Sol taraf biraz bulanık, göz yaşarıyor ve ağrıyor.",
        en: "A little blurred on the left, the eye waters and hurts."
      },
      note: {
        kind: "positive",
        text: {
          de: "Unscharfes Sehen, Tränen und Augenschmerz links",
          tr: "Solda bulanık görme, yaşarma ve göz ağrısı",
          en: "Blurred vision, tearing and eye pain on the left"
        }
      },
      why: {
        text: {
          de: "Sehminderung, Augenschmerz und Lichtscheu sind Hinweise auf eine Augenbeteiligung.",
          tr: "Görme azalması, göz ağrısı ve ışık hassasiyeti göz tutulumunu düşündürür.",
          en: "Reduced vision, eye pain and light sensitivity suggest eye involvement."
        },
        basis: "guideline",
        refs: [
          [
            "zosterj",
            "Ophthalmic zoster and antiviral timing"
          ]
        ]
      }
    },
    {
      id: "q03",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Nehmen Sie Medikamente, die die Abwehr schwächen?",
        tr: "Bağışıklığı zayıflatan ilaç kullanıyor musunuz?",
        en: "Do you take medicines that weaken immunity?"
      },
      answer: {
        de: "Nein. Blutdruckmittel ja.",
        tr: "Hayır. Tansiyon ilacı evet.",
        en: "No. Blood pressure medicine, yes."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Immunsuppression, Blutdruckmittel",
          tr: "Bağışıklık baskısı yok, tansiyon ilacı var",
          en: "No immunosuppression, blood pressure medicine"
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
      id: "q04",
      topic: "previous",
      weight: "useful",
      question: {
        de: "Hatten Sie früher Windpocken oder eine ähnliche Episode?",
        tr: "Daha önce suçiçeği veya benzer bir atak geçirdiniz mi?",
        en: "Have you had chickenpox or a similar episode before?"
      },
      answer: {
        de: "Als Kind Windpocken. So etwas noch nie.",
        tr: "Çocukken suçiçeği. Böyle bir şey hiç olmadı.",
        en: "Chickenpox as a child. Never anything like this."
      },
      note: {
        kind: "positive",
        text: {
          de: "Windpocken in der Kindheit, keine frühere gleiche Episode",
          tr: "Çocuklukta suçiçeği, daha önce aynı atak yok",
          en: "Childhood chickenpox, no earlier similar episode"
        }
      }
    },
    {
      id: "q05",
      topic: "medication",
      weight: "useful",
      question: {
        de: "Was haben Sie schon genommen?",
        tr: "Şimdiye kadar ne aldınız?",
        en: "What have you already taken?"
      },
      answer: {
        de: "Ibuprofen seit gestern Abend.",
        tr: "Dün akşamdan beri ibuprofen.",
        en: "Ibuprofen since last evening."
      },
      note: {
        kind: "neutral",
        text: {
          de: "Ibuprofen seit dem Vorabend",
          tr: "Önceki akşamdan beri ibuprofen",
          en: "Ibuprofen since the previous evening"
        }
      }
    },
    {
      id: "q06",
      topic: "contacts",
      weight: "safety",
      question: {
        de: "Haben Sie Kontakt zu Schwangeren, Neugeborenen oder abwehrgeschwächten Menschen?",
        tr: "Gebe, yenidoğan veya bağışıklığı zayıf kişilerle temasınız var mı?",
        en: "Do you have contact with pregnant people, newborns or immunocompromised people?"
      },
      answer: {
        de: "Meine Tochter ist im achten Monat. Sie kommt heute Nachmittag.",
        tr: "Kızım sekiz aylık gebe. Bugün öğleden sonra gelecek.",
        en: "My daughter is eight months pregnant. She is coming this afternoon."
      },
      note: {
        kind: "positive",
        text: {
          de: "Kontakt zu einer Schwangeren geplant",
          tr: "Gebe biriyle temas planlı",
          en: "Contact with a pregnant person planned"
        }
      },
      why: {
        text: {
          de: "Offene Bläschen können empfängliche Kontaktpersonen gefährden. Der Kontakt muss besprochen werden.",
          tr: "Açık su toplamaları duyarlı temaslıları riske atabilir. Temas konuşulmalıdır.",
          en: "Open blisters can endanger susceptible contacts. The contact has to be discussed."
        },
        basis: "interpretation",
        refs: [
          [
            "zoster",
            "Zoster ophthalmicus"
          ]
        ]
      }
    },
    {
      id: "q07",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Nackensteifigkeit, Erbrechen oder Verwirrtheit?",
        tr: "Ense sertliği, kusma veya bilinç bulanıklığı?",
        en: "Neck stiffness, vomiting or confusion?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine meningealen Zeichen",
          tr: "Menenks bulgusu yok",
          en: "No meningeal signs"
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
      after: { asked: ["q02"] },
      topic: "family",
      weight: "background",
      question: {
        de: "Tragen Sie Kontaktlinsen?",
        tr: "Kontakt lens kullanıyor musunuz?",
        en: "Do you wear contact lenses?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Kontaktlinsen",
          tr: "Kontakt lens yok",
          en: "No contact lenses"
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
        de: "Was ich jetzt tun muss und wann ich wiederkommen soll.",
        tr: "Şimdi ne yapmam gerektiği ve ne zaman döneceğim.",
        en: "What I must do now and when I should return."
      },
      note: {
        kind: "positive",
        text: {
          de: "Frage nach Plan und Kontrolle",
          tr: "Plan ve kontrol sorusu",
          en: "Question about plan and review"
        }
      }
    }
  ],
  meds: [],
  exam: [
    {
      id: "e01",
      weight: "safety",
      label: {
        de: "Auge und Sehen grob prüfen",
        tr: "Gözü ve görmeyi kabaca kontrol etmek",
        en: "Check the eye and vision briefly"
      },
      findings: [
        {
          aspect: "eyes",
          kind: "positive",
          text: {
            de: "Linkes Auge gerötet, Lid geschwollen, lichtscheu",
            tr: "Sol göz kızarık, kapak şiş, ışık hassas",
            en: "Left eye red, lid swollen, light sensitive"
          }
        },
        {
          aspect: "eyes",
          kind: "positive",
          text: {
            de: "Sehen links subjektiv unscharf",
            tr: "Solda görme öznel olarak bulanık",
            en: "Vision subjectively blurred on the left"
          }
        }
      ],
      why: {
        text: {
          de: "Jedes rote, schmerzhafte Auge in diesem Bild braucht eine augenärztliche Mitbeurteilung.",
          tr: "Bu tabloda kızarık ve ağrılı her göz göz hekimi değerlendirmesi ister.",
          en: "Every red, painful eye in this picture needs ophthalmology review."
        },
        basis: "guideline",
        refs: [
          [
            "zosterj",
            "Ophthalmic zoster and antiviral timing"
          ]
        ]
      }
    },
    {
      id: "e02",
      weight: "key",
      label: {
        de: "Stirn, Nase und behaarte Kopfhaut",
        tr: "Alın, burun ve saçlı deri",
        en: "Forehead, nose and scalp"
      },
      findings: [
        {
          aspect: "distribution",
          kind: "positive",
          text: {
            de: "Einseitig gruppierte Bläschen an Stirn und Kopfhaut links, Nasenspitze frei",
            tr: "Solda alın ve saçlı deride tek taraflı gruplu veziküller, burun ucu sağlam",
            en: "Unilateral grouped blisters on left forehead and scalp, nasal tip clear"
          }
        },
        {
          aspect: "border",
          kind: "negative",
          text: {
            de: "Mittellinie nicht überschritten",
            tr: "Orta hat aşılmamış",
            en: "Midline not crossed"
          }
        }
      ],
      why: {
        text: {
          de: "Eine freie Nasenspitze schließt eine Augenbeteiligung nicht aus.",
          tr: "Burun ucunun sağlam olması göz tutulumunu dışlamaz.",
          en: "A clear nasal tip does not exclude eye involvement."
        },
        basis: "guideline",
        refs: [
          [
            "zosterj",
            "Ophthalmic zoster and antiviral timing"
          ]
        ]
      }
    },
    {
      id: "e03",
      weight: "useful",
      label: {
        de: "Übrige Haut",
        tr: "Derinin geri kalanı",
        en: "Rest of the skin"
      },
      findings: [
        {
          aspect: "distribution",
          kind: "negative",
          text: {
            de: "Keine Bläschen am Stamm",
            tr: "Gövdede vezikül yok",
            en: "No blisters on the trunk"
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
        de: "Abstrich vom Bläschengrund",
        tr: "Vezikül tabanından sürüntü",
        en: "Swab from the blister base"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Kann die Diagnose stützen, darf die Behandlung aber nicht verzögern.",
          tr: "Tanıyı destekleyebilir ama tedaviyi geciktirmemelidir.",
          en: "Can support the diagnosis but must not delay treatment."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Die PCR ist der beste Labornachweis. Beim typischen Bild beginnt die Therapie klinisch.",
          tr: "PCR en iyi laboratuvar tanısıdır. Tipik tabloda tedavi klinik olarak başlar.",
          en: "PCR is the best laboratory proof. In a typical picture, treatment starts clinically."
        },
        basis: "guideline",
        refs: [
          [
            "zosterj",
            "Ophthalmic zoster and antiviral timing"
          ]
        ]
      }
    },
    {
      id: "i02",
      timing: "none",
      label: {
        de: "Erst in drei Tagen zum Augenarzt",
        tr: "Göz hekimine ancak üç gün sonra",
        en: "Ophthalmology only in three days"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "Bei rotem, schmerzhaftem Auge zu spät.",
          tr: "Kızarık ve ağrılı gözde çok geç.",
          en: "Too late for a red, painful eye."
        }
      },
      grade: "unsafe",
      why: {
        text: {
          de: "Die Leitlinie empfiehlt augenärztliche Mitbehandlung zum Ausschluss einer Augenbeteiligung.",
          tr: "Kılavuz göz tutulumunu dışlamak için göz hekimi ile birlikte değerlendirme önerir.",
          en: "The guideline recommends ophthalmology review to exclude eye involvement."
        },
        basis: "guideline",
        refs: [
          [
            "zoster",
            "Zoster ophthalmicus"
          ]
        ]
      }
    },
    {
      id: "i03",
      timing: "now",
      label: {
        de: "Fluoreszeinprobe in der Praxis ohne Augenarzt",
        tr: "Göz hekimi olmadan muayenehanede floresein",
        en: "Fluorescein test in the practice without ophthalmology"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Kann einen Hornhautschaden zeigen, ersetzt die Fachuntersuchung nicht.",
          tr: "Kornea hasarını gösterebilir, uzman muayenesinin yerini tutmaz.",
          en: "Can show corneal damage, does not replace specialist examination."
        }
      },
      grade: "conditional",
      why: {
        text: {
          de: "Eine orientierende Probe ist möglich, die Therapie und die Nachkontrolle legt die Augenheilkunde fest.",
          tr: "Yönlendirici bir deneme yapılabilir, tedavi ve kontrolü göz hastalıkları belirler.",
          en: "A screening test is possible. Ophthalmology sets treatment and follow-up."
        },
        basis: "interpretation",
        refs: [
          [
            "zosterj",
            "Ophthalmic zoster and antiviral timing"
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
        de: "Was ist jetzt richtig?",
        tr: "Şimdi doğru olan nedir?",
        en: "What is right now?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Heute augenärztlich vorstellen, antiviral behandeln",
            tr: "Bugün göz hekimine göstermek, antiviral tedavi",
            en: "Same-day ophthalmology, antiviral treatment"
          },
          why: {
            text: {
              de: "Bei Befall des ersten Trigeminusasts soll die antivirale Therapie rasch beginnen und das Auge fachärztlich gesehen werden.",
              tr: "Birinci trigeminal dal tutulumunda antiviral tedavi hızla başlamalı ve göz uzman tarafından görülmelidir.",
              en: "With involvement of the first trigeminal branch, antiviral treatment should start promptly and the eye should be seen by a specialist."
            },
            basis: "guideline",
            refs: [
              [
                "zosterj",
                "Ophthalmic zoster and antiviral timing"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "unsafe",
          label: {
            de: "Nur Schmerzmittel geben und in einer Woche wiedersehen",
            tr: "Yalnızca ağrı kesici verip bir hafta sonra görmek",
            en: "Give only pain relief and review in a week"
          },
          why: {
            text: {
              de: "Warten riskiert bleibende Augenschäden.",
              tr: "Beklemek kalıcı göz hasarı riski taşır.",
              en: "Waiting risks lasting eye damage."
            },
            basis: "guideline",
            refs: [
              [
                "zoster",
                "Zoster ophthalmicus"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Nur eine antibiotische Augensalbe geben",
            tr: "Yalnızca antibiyotikli göz merhemi vermek",
            en: "Give only an antibiotic eye ointment"
          },
          why: {
            text: {
              de: "Die Salbe behandelt das Virus nicht. Bei unscharfem Sehen und Augenschmerz gehen dadurch Stunden bis zur wirksamen Therapie verloren.",
              tr: "Merhem virüsü tedavi etmez. Bulanık görme ve göz ağrısında etkili tedaviye kadar saatler yitirilir.",
              en: "The ointment does not treat the virus. With blurred vision and eye pain, hours are lost before effective treatment."
            },
            basis: "interpretation",
            refs: [
              [
                "zosterj",
                "Ophthalmic zoster and antiviral timing"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "unsafe",
          label: {
            de: "Kortisonhaltige Augentropfen ohne Augenarzt beginnen",
            tr: "Göz hekimi olmadan kortizonlu damla başlamak",
            en: "Start steroid eye drops without ophthalmology"
          },
          why: {
            text: {
              de: "Steroidtropfen gehören nur unter augenärztliche Kontrolle bei bestimmten Befunden.",
              tr: "Steroid damla yalnızca belirli bulgularda göz hekimi kontrolünde kullanılır.",
              en: "Steroid drops belong only under ophthalmology supervision for selected findings."
            },
            basis: "guideline",
            refs: [
              [
                "zosterj",
                "Ophthalmic zoster and antiviral timing"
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
        de: "Wann beginnen Sie die antivirale Therapie?",
        tr: "Antiviral tedaviye ne zaman başlarsınız?",
        en: "When do you start antiviral treatment?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Sofort, auch wenn der Schmerz schon länger als drei Tage besteht",
            tr: "Hemen, ağrı üç günden uzun sürse bile",
            en: "At once, even if pain has lasted more than three days"
          },
          why: {
            text: {
              de: "Beim Befall des Auges kann die Therapie auch später als 72 Stunden noch begonnen werden, besonders solange neue Bläschen entstehen.",
              tr: "Göz tutulumunda tedavi 72 saatten sonra da başlanabilir, özellikle yeni vezikül çıkıyorsa.",
              en: "When the eye is involved, treatment can still start after 72 hours, especially while new blisters form."
            },
            basis: "guideline",
            refs: [
              [
                "zosterj",
                "Ophthalmic zoster and antiviral timing"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Erst nach dem PCR Ergebnis",
            tr: "Ancak PCR sonucundan sonra",
            en: "Only after the PCR result"
          },
          why: {
            text: {
              de: "Das Ergebnis darf die Therapie nicht aufhalten.",
              tr: "Sonuç tedaviyi geciktirmemelidir.",
              en: "The result must not hold up treatment."
            },
            basis: "guideline",
            refs: [
              [
                "zosterj",
                "Ophthalmic zoster and antiviral timing"
              ]
            ]
          }
        },
        {
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Bei freier Nasenspitze keine antivirale Therapie beginnen",
            tr: "Burun ucu sağlamken antiviral tedaviye başlamamak",
            en: "Start no antiviral treatment while the nasal tip is clear"
          },
          why: {
            text: {
              de: "Ein fehlendes Nasenzeichen schließt das Auge nicht aus.",
              tr: "Burun bulgusunun olmaması gözü dışlamaz.",
              en: "A missing nasal sign does not exclude the eye."
            },
            basis: "guideline",
            refs: [
              [
                "zosterj",
                "Ophthalmic zoster and antiviral timing"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "unsafe",
          label: {
            de: "Nur lokal auf die Stirn behandeln",
            tr: "Yalnızca alına lokal tedavi",
            en: "Treat only the forehead locally"
          },
          why: {
            text: {
              de: "Ohne systemische Therapie drohen bleibende Schäden an Hornhaut und Sehen. Lokale Maßnahmen ergänzen nur.",
              tr: "Sistemik tedavi olmazsa korneada ve görmede kalıcı hasar olabilir. Lokal önlemler yalnızca destekler.",
              en: "Without systemic treatment there is a risk of lasting damage to the cornea and to sight. Local measures are only adjuncts."
            },
            basis: "guideline",
            refs: [
              [
                "zosterj",
                "Ophthalmic zoster and antiviral timing"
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
        de: "Was sagen Sie zur schwangeren Tochter?",
        tr: "Gebe kızınız için ne söylersiniz?",
        en: "What do you say about the pregnant daughter?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Kontakt zu offenen Bläschen meiden, bis sie verkrustet sind",
            tr: "Kabuklanana dek açık veziküllerle teması önlemek",
            en: "Avoid contact with open blisters until they crust"
          },
          why: {
            text: {
              de: "Empfängliche Kontaktpersonen sollen offene Bläschen nicht berühren. Die genaue Beratung prüft die Ärztin.",
              tr: "Duyarlı temaslılar açık veziküllere dokunmamalıdır. Ayrıntılı danışmayı hekim denetler.",
              en: "Susceptible contacts should not touch open blisters. The physician checks the exact advice."
            },
            basis: "interpretation",
            refs: [
              [
                "zoster",
                "Zoster ophthalmicus"
              ]
            ]
          }
        },
        {
          id: "a02",
          grade: "incomplete",
          label: {
            de: "Besuch wie geplant, nur Hände waschen",
            tr: "Planlandığı gibi ziyaret, yalnızca el yıkamak",
            en: "Visit as planned, just wash hands"
          },
          why: {
            text: {
              de: "Händehygiene allein reicht bei offenen Bläschen im Gesicht nicht.",
              tr: "Yüzdeki açık veziküllerde yalnızca el hijyeni yetmez.",
              en: "Hand hygiene alone is not enough with open facial blisters."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a03",
          grade: "unnecessary",
          label: {
            de: "Die Tochter vorsorglich antiviral behandeln, obwohl sie selbst keine Bläschen hat",
            tr: "Kızın kendisinde vezikül yokken onu önlem olarak antiviral tedavi etmek",
            en: "Treat the daughter with antivirals as a precaution although she has no blisters herself"
          },
          why: {
            text: {
              de: "Ohne eigene Erkrankung keine Behandlung der Kontaktperson.",
              tr: "Kendi hastalığı yoksa temaslı tedavi edilmez.",
              en: "A contact without illness of her own is not treated."
            },
            basis: "interpretation",
            refs: []
          }
        },
        {
          id: "a04",
          grade: "incomplete",
          label: {
            de: "Das Thema nicht ansprechen",
            tr: "Konuyu açmamak",
            en: "Not raise the topic"
          },
          why: {
            text: {
              de: "Der geplante Kontakt muss besprochen werden.",
              tr: "Planlanan temas konuşulmalıdır.",
              en: "The planned contact has to be discussed."
            },
            basis: "interpretation",
            refs: []
          }
        }
      ]
    }
  ],
  followup: {
    delayDays: 0,
    when: {
      de: "Am selben Tag nach der Augenarztvorstellung",
      tr: "Aynı gün göz muayenesinden sonra",
      en: "Same day after the eye review"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Die Augenärztin hat das Auge gesehen. Die Patientin fragt, ob sie die Tabletten weiternehmen soll und wann die Tochter kommen darf.",
          tr: "Göz hekimi gözü gördü. Hasta tabletlere devam edip etmeyeceğini ve kızının ne zaman gelebileceğini soruyor.",
          en: "The ophthalmologist has seen the eye. The patient asks whether to continue the tablets and when her daughter may visit."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Bläschen an der Stirn weiter vorhanden",
              tr: "Alındaki veziküller duruyor",
              en: "Forehead blisters still present"
            }
          },
          {
            kind: "negative",
            text: {
              de: "Kein Fieber, keine Nackensteife",
              tr: "Ateş yok, ense sertliği yok",
              en: "No fever, no neck stiffness"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Ein rotes Auge mit einseitigem Stirnschmerz nicht ambulant liegen lassen.",
      tr: "Tek taraflı alın ağrısıyla kızarık gözü ayaktan bekletmemek.",
      en: "Do not leave a red eye with one-sided forehead pain waiting as a routine visit."
    },
    second: {
      de: "Eine freie Nasenspitze nicht als Entwarnung nehmen.",
      tr: "Sağlam burun ucunu tehlike geçti diye almamak.",
      en: "Do not take a clear nasal tip as an all-clear."
    },
    takeaway: {
      text: {
        de: "Einseitige Stirnbläschen und ein rotes Auge: antiviral behandeln und das Auge noch am selben Tag fachärztlich zeigen.",
        tr: "Tek taraflı alın vezikülleri ve kızarık göz: antiviral tedavi ve aynı gün göz uzmanı.",
        en: "One-sided forehead blisters and a red eye: antiviral treatment and same-day specialist eye review."
      },
      basis: "guideline",
      refs: [
        [
          "zosterj",
          "Ophthalmic zoster and antiviral timing"
        ]
      ]
    },
    summary: {
      text: {
        de: "Eine 68 Jahre alte Frau hat seit einem Tag Brennen an der linken Stirn, dann Bläschen und ein rotes, lichtscheues Auge. Die Nasenspitze ist frei. Ihre Tochter ist schwanger.",
        tr: "68 yaşındaki kadında bir gündür sol alında yanma, sonra su toplamaları ve kızarık, ışığa hassas göz var. Burun ucu sağlam. Kızı gebe.",
        en: "A 68-year-old woman has had burning on the left forehead for a day, then blisters and a red, light-sensitive eye. The nasal tip is clear. Her daughter is pregnant."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Klinisch Zoster ophthalmicus mit möglicher Augenbeteiligung. Die Leitlinie von 2019 ist formal abgelaufen und in Überarbeitung. Die Empfehlung zur augenärztlichen Mitbehandlung bleibt die zitierte Grundlage, bis eine neue Fassung vorliegt.",
        tr: "Klinik olarak olası göz tutulumlu oftalmik zoster. 2019 kılavuzunun süresi dolmuştur ve yenilenmektedir. Yeni metin çıkana dek göz hekimi önerisi kaynak alınan temeldir.",
        en: "Clinically herpes zoster ophthalmicus with possible eye involvement. The 2019 guideline has formally expired and is under revision. The advice for ophthalmology review remains the cited basis until a new version exists."
      },
      basis: "interpretation",
      refs: [
        [
          "zoster",
          "Zoster ophthalmicus"
        ],
        [
          "zosterj",
          "Ophthalmic zoster and antiviral timing"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Herpes simplex am Auge",
          tr: "Gözde herpes simpleks",
          en: "Herpes simplex of the eye"
        },
        note: {
          text: {
            de: "Kann ähnlich aussehen. Die einseitige dermatomale Verteilung spricht eher für Zoster. Die PCR trennt die Viren.",
            tr: "Benzer görünebilir. Tek taraflı dermatomal dağılım daha çok zosteri düşündürür. PCR virüsleri ayırır.",
            en: "Can look similar. Unilateral dermatomal spread favours zoster. PCR separates the viruses."
          },
          basis: "guideline",
          refs: [
            [
              "zosterj",
              "Ophthalmic zoster and antiviral timing"
            ]
          ]
        }
      },
      {
        name: {
          de: "Bakterielle Konjunktivitis",
          tr: "Bakteriyel konjonktivit",
          en: "Bacterial conjunctivitis"
        },
        note: {
          text: {
            de: "Erklärt nicht die vorausgehenden dermatomalen Schmerzen und Bläschen.",
            tr: "Önceki dermatomal ağrıyı ve vezikülleri açıklamaz.",
            en: "Does not explain the preceding dermatomal pain and blisters."
          },
          basis: "interpretation",
          refs: []
        }
      },
      {
        name: {
          de: "Migräne oder Cluster Kopfschmerz",
          tr: "Migren veya küme baş ağrısı",
          en: "Migraine or cluster headache"
        },
        note: {
          text: {
            de: "Schmerz allein kann täuschen, bis die Bläschen kommen. Das rote Auge bleibt ein Warnzeichen.",
            tr: "Veziküller çıkana dek yalnızca ağrı yanıltabilir. Kızarık göz uyarı işaretidir.",
            en: "Pain alone can mislead until blisters appear. The red eye remains a warning sign."
          },
          basis: "interpretation",
          refs: []
        }
      }
    ],
    exam: {
      text: {
        de: "Auge, Sehen, Nasenspitze, Dermatom und weitere Haut prüfen.",
        tr: "Göz, görme, burun ucu, dermatom ve diğer deri kontrol edilir.",
        en: "Check eye, vision, nasal tip, dermatome and the rest of the skin."
      },
      basis: "guideline",
      refs: [
        [
          "zosterj",
          "Ophthalmic zoster and antiviral timing"
        ]
      ]
    },
    medication: {
      text: {
        de: "Die deutsche Fachinformation nennt bei Herpes zoster 800 mg Aciclovir 5 mal täglich. Ob in diesem Augenfall oral oder intravenös behandelt wird, entscheidet die Klinik, besonders bei Sehverlust.",
        tr: "Alman ürün bilgisi herpes zostarda günde 5 kez 800 mg asiklovir belirtir. Bu göz olgusunda ağızdan veya damardan tedaviye, özellikle görme kaybında, klinik karar verir.",
        en: "The German product information names aciclovir 800 mg 5 times daily for herpes zoster. Whether this eye case is treated orally or intravenously is a clinical decision, especially with vision loss."
      },
      basis: "guideline",
      refs: [
        [
          "zosterj",
          "Ophthalmic zoster and antiviral timing"
        ],
        [
          "fiaci",
          "4.2 herpes zoster 800 mg five times daily"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Sehminderung und Augenschmerz sind Gründe für eine sofortige Vorstellung.",
          tr: "Görme azalması ve göz ağrısı hemen başvuru nedenidir.",
          en: "Reduced vision and eye pain are reasons for immediate review."
        },
        basis: "guideline",
        refs: [
          [
            "hzo",
            "Vision impairment, importance of early diagnosis and referral"
          ],
          [
            "zoster",
            "Zoster ophthalmicus"
          ]
        ]
      },
      {
        text: {
          de: "Schwangere und abwehrgeschwächte Kontaktpersonen brauchen eine eigene Beratung.",
          tr: "Gebe ve bağışıklığı zayıf temaslılar ayrı danışma ister.",
          en: "Pregnant and immunocompromised contacts need their own counselling."
        },
        basis: "interpretation",
        refs: []
      }
    ],
    followup: {
      text: {
        de: "Die augenärztliche Nachkontrolle wird vom Augenarzt festgelegt.",
        tr: "Göz kontrolünü göz hekimi belirler.",
        en: "Ophthalmology sets the eye follow-up."
      },
      basis: "guideline",
      refs: [
        [
          "zosterj",
          "Ophthalmic zoster and antiviral timing"
        ]
      ]
    },
    changes: {
      text: {
        de: "Fieber, Nackensteife oder beidseitiger Befall würden eine andere Dringlichkeit bedeuten.",
        tr: "Ateş, ense sertliği veya iki taraflı tutulum başka bir aciliyet demektir.",
        en: "Fever, neck stiffness or bilateral disease would mean a different urgency."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Nicht jeder Stirnschmerz ist eine Migräne. Nicht jedes freie Nasenzeichen entlastet das Auge.",
        tr: "Her alın ağrısı migren değildir. Her sağlam burun bulgusu gözü rahatlatmaz.",
        en: "Not every forehead pain is migraine. Not every clear nasal sign reassures the eye."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Die formale Gültigkeit der Leitlinie ist abgelaufen. Neue Empfehlungen nach der Überarbeitung prüfen.",
          tr: "Kılavuzun formal süresi dolmuştur. Yenilemeden sonraki önerileri kontrol edin.",
          en: "The guideline’s formal validity has expired. Check recommendations after the revision."
        },
        basis: "open",
        refs: [
          [
            "zoster",
            "Zoster ophthalmicus"
          ]
        ]
      }
    ]
  },
  gaps: [
    {
      de: "Ob in diesem Fall oral oder intravenös behandelt wird, bitte augenärztlich und dermatologisch festlegen.",
      tr: "Bu vakada ağızdan mı damardan mı tedavi edileceğini göz ve deri hekimi belirlesin.",
      en: "Please have ophthalmology and dermatology decide oral versus intravenous treatment in this case."
    }
  ]
}
