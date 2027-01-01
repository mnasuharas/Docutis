// Fictional teaching visit. Draft, clinician review required. No patient photograph.
export default {
  version: 2,
  kind: "simulation",
  status: "clinician review required",
  speaker: "parent",
  urgent: true,
  id: "sim-891",
  skill: "safety",
  level: "resident",
  patient: {
    who: {
      de: "Kind, 3 Jahre, mit dem Vater",
      tr: "3 yaşında çocuk, babasıyla",
      en: "Child, 3 years, with the father"
    },
    visit: {
      de: "Notfallvorstellung am Nachmittag",
      tr: "Öğleden sonra acil başvuru",
      en: "Afternoon emergency visit"
    }
  },
  opening: {
    de: "Mein Sohn hat seit gestern Fieber. Heute früh war die Haut um den Mund rot, jetzt schält sie sich am Hals, wenn ich ihn anfasse. Er will nichts trinken.",
    tr: "Oğlumun dünden beri ateşi var. Bu sabah ağzının çevresi kızardı, şimdi boynuna dokununca deri soyuluyor. Hiçbir şey içmek istemiyor.",
    en: "My son has had a fever since yesterday. This morning the skin around his mouth was red, and now it peels on the neck when I touch him. He will not drink."
  },
  history: [
    {
      id: "q01",
      topic: "onset",
      weight: "key",
      question: {
        de: "Wann hat das angefangen, und was kam zuerst?",
        tr: "Ne zaman başladı, önce ne oldu?",
        en: "When did it start, and what came first?"
      },
      answer: {
        de: "Gestern Abend Fieber, heute früh Rötung um den Mund, seit Mittag löst sich die Haut.",
        tr: "Dün akşam ateş, bu sabah ağız çevresinde kızarıklık, öğleden beri deri kalkıyor.",
        en: "Fever last evening, redness around the mouth this morning, skin lifting since midday."
      },
      note: {
        kind: "positive",
        text: {
          de: "Fieber vor der Hautablösung, Beginn perioral",
          tr: "Deri ayrılmasından önce ateş, ağız çevresinde başlangıç",
          en: "Fever before skin peeling, onset around the mouth"
        }
      },
      why: {
        text: {
          de: "Beim toxinvermittelten Bild gehen Fieber und periorale Rötung der flächenhaften Ablösung oft voraus.",
          tr: "Toksin aracılı tabloda ateş ve ağız çevresi kızarıklığı yaygın soyulmadan önce gelebilir.",
          en: "In the toxin-mediated picture, fever and perioral redness often precede widespread peeling."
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
      id: "q02",
      topic: "symptoms",
      weight: "safety",
      question: {
        de: "Trinkt er, und wie ist er sonst?",
        tr: "Su içiyor mu, genel durumu nasıl?",
        en: "Is he drinking, and how is he otherwise?"
      },
      answer: {
        de: "Er ist schlapp, die Windel war heute Mittag noch nass, seitdem kaum.",
        tr: "Halsiz, öğlen bezi hâlâ ıslaktı, o zamandan beri neredeyse hiç.",
        en: "He is floppy. The nappy was still wet at midday, hardly since."
      },
      note: {
        kind: "positive",
        text: {
          de: "Reduzierter Allgemeinzustand, zuletzt wenig Urin",
          tr: "Genel durum bozuk, son idrar az",
          en: "Reduced general condition, little urine since midday"
        }
      },
      why: {
        text: {
          de: "Flüssigkeitsmangel und Schmerz entscheiden über die Versorgung, nicht die Fläche allein.",
          tr: "Sıvı kaybı ve ağrı bakımı belirler, yalnızca tutulan alan değil.",
          en: "Fluid loss and pain decide the level of care, not the area alone."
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
      topic: "medication",
      weight: "safety",
      question: {
        de: "Welche Mittel hat er bekommen, auch gegen Fieber oder Schmerz?",
        tr: "Ateş veya ağrı için hangi ilaçları aldı?",
        en: "Which medicines has he had, including for fever or pain?"
      },
      answer: {
        de: "Nur Paracetamolsaft heute früh. Kein neues Antibiotikum, keine neue Creme.",
        tr: "Bu sabah yalnızca parasetamol şurubu. Yeni antibiyotik veya krem yok.",
        en: "Only paracetamol syrup this morning. No new antibiotic and no new cream."
      },
      note: {
        kind: "negative",
        text: {
          de: "Kein neues Arzneimittel vor dem Ausschlag",
          tr: "Döküntüden önce yeni ilaç yok",
          en: "No new medicine before the rash"
        }
      },
      why: {
        text: {
          de: "Ein neues Arzneimittel würde eine schwere Arzneimittelreaktion in die Nähe rücken. Hier fehlt dieser Hinweis.",
          tr: "Yeni bir ilaç ağır ilaç reaksiyonunu öne çıkarırdı. Burada bu ipucu yok.",
          en: "A new medicine would raise a severe drug reaction. That clue is missing here."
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
      id: "q04",
      topic: "previous",
      weight: "useful",
      question: {
        de: "Hatte er früher schon Hautprobleme oder ähnliche Schübe?",
        tr: "Daha önce cilt sorunu veya benzer atak oldu mu?",
        en: "Has he had skin problems or similar bouts before?"
      },
      answer: {
        de: "Nur trockene Ellenbeugen im Winter. So etwas noch nie.",
        tr: "Kışın yalnızca dirsek içleri kururdu. Böyle bir şey hiç olmadı.",
        en: "Only dry elbow creases in winter. Never anything like this."
      },
      note: {
        kind: "negative",
        text: {
          de: "Kein früherer gleicher Schub",
          tr: "Daha önce aynı atak yok",
          en: "No earlier similar bout"
        }
      }
    },
    {
      id: "q05",
      topic: "contacts",
      weight: "useful",
      question: {
        de: "Gibt es in der Kita oder zu Hause eitrige Hautstellen?",
        tr: "Kreşte veya evde irinli deri lezyonu olan var mı?",
        en: "Does anyone at nursery or at home have pus-filled skin spots?"
      },
      answer: {
        de: "In der Gruppe hatte ein Kind letzte Woche gelbe Krusten am Kinn. Mein Sohn hatte nichts.",
        tr: "Geçen hafta grupta bir çocuğun çenesinde sarı kabuklar vardı. Oğlumda yoktu.",
        en: "Last week a child in the group had yellow crusts on the chin. My son had none."
      },
      note: {
        kind: "positive",
        text: {
          de: "Kontakt zu krustigen Hautstellen in der Kita",
          tr: "Kreşte kabuklu deri lezyonu teması",
          en: "Nursery contact with crusted skin lesions"
        }
      },
      why: {
        text: {
          de: "Impetigo in der Gemeinschaftseinrichtung ist ein eigenes Thema. Der Kontakt erklärt die Exposition, nicht die jetzige Fläche.",
          tr: "Toplu bakımda impetigo ayrı bir konudur. Temas maruziyeti açıklar, şimdiki yaygın tabloyu değil.",
          en: "Impetigo in a community facility is a separate issue. Contact explains exposure, not the current widespread picture."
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
      id: "q06",
      topic: "comorbid",
      weight: "safety",
      question: {
        de: "Welche Erkrankungen hat er, und ist er geimpft?",
        tr: "Hangi hastalıkları var, aşıları tam mı?",
        en: "Which illnesses does he have, and is he vaccinated?"
      },
      answer: {
        de: "Gesund, Impfungen nach Plan. Keine Immunschwäche bekannt.",
        tr: "Sağlıklı, aşıları takvimine uygun. Bilinen bağışıklık yetmezliği yok.",
        en: "Healthy, vaccines on schedule. No known immune deficiency."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine bekannte Grunderkrankung",
          tr: "Bilinen hastalık yok",
          en: "No known underlying disease"
        }
      },
      why: {
        text: {
          de: "Auch ohne Grunderkrankung kann das Bild schwer verlaufen. Die Frage ändert die Dringlichkeit nicht.",
          tr: "Hastalık olmasa da tablo ağır seyredebilir. Bu soru aciliyeti değiştirmez.",
          en: "The picture can be severe without an underlying disease. The question does not change urgency."
        },
        basis: "interpretation",
        refs: []
      }
    },
    {
      id: "q07",
      topic: "allergy",
      weight: "safety",
      question: {
        de: "Verträgt er alle Medikamente?",
        tr: "Bütün ilaçları tolere ediyor mu?",
        en: "Does he tolerate all medicines?"
      },
      answer: {
        de: "Bisher ja.",
        tr: "Şimdiye kadar evet.",
        en: "Yes, so far."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine bekannte Arzneimittelunverträglichkeit",
          tr: "Bilinen ilaç intoleransı yok",
          en: "No known medicine intolerance"
        }
      },
      why: {
        text: {
          de: "Vor einer systemischen Therapie muss die Verträglichkeit feststehen.",
          tr: "Sistemik tedaviden önce tolerans bilinmelidir.",
          en: "Tolerance has to be known before systemic treatment."
        },
        basis: "interpretation",
        refs: []
      }
    },
    {
      id: "q08",
      topic: "environment",
      weight: "background",
      question: {
        de: "War er in den letzten Tagen in der Sonne oder im Schwimmbad?",
        tr: "Son günlerde güneşe veya havuza gitti mi?",
        en: "Was he in the sun or a pool in the last few days?"
      },
      answer: {
        de: "Nein, er war erkältet zu Hause.",
        tr: "Hayır, nezle olduğu için evdeydi.",
        en: "No, he stayed home with a cold."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine Sonnen oder Badeexposition",
          tr: "Güneş veya havuz teması yok",
          en: "No sun or pool exposure"
        }
      }
    },
    {
      id: "q09",
      topic: "expectations",
      weight: "useful",
      question: {
        de: "Was beunruhigt Sie am meisten?",
        tr: "Sizi en çok ne kaygılandırıyor?",
        en: "What worries you most?"
      },
      answer: {
        de: "Dass die Haut weiter abgeht und er austrocknet.",
        tr: "Derinin daha da soyulması ve susuz kalması.",
        en: "That the skin keeps coming off and he dries out."
      },
      note: {
        kind: "positive",
        text: {
          de: "Sorge vor weiterer Ablösung und Austrocknung",
          tr: "Daha fazla soyulma ve sıvı kaybı kaygısı",
          en: "Worry about further peeling and drying out"
        }
      }
    },
    {
      id: "q10",
      after: { asked: ["q04"] },
      topic: "family",
      weight: "background",
      question: {
        de: "Hat jemand in der Familie eine blasenbildende Hautkrankheit?",
        tr: "Ailede su toplayan bir deri hastalığı olan var mı?",
        en: "Does anyone in the family have a blistering skin disease?"
      },
      answer: {
        de: "Nein.",
        tr: "Hayır.",
        en: "No."
      },
      note: {
        kind: "negative",
        text: {
          de: "Keine familiäre Blasenkrankheit angegeben",
          tr: "Ailede büllü hastalık bildirilmiyor",
          en: "No familial blistering disease reported"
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
        de: "Allgemeinzustand und Schleimhäute",
        tr: "Genel durum ve mukozalar",
        en: "General condition and mucosae"
      },
      findings: [
        {
          aspect: "vitals",
          kind: "positive",
          text: {
            de: "Temperatur 38,6 °C, Kind wirkt krank, Schleimhäute feucht",
            tr: "Ateş 38,6 °C, çocuk hasta görünüyor, mukozalar nemli",
            en: "Temperature 38.6 °C, child looks ill, mucosae moist"
          }
        },
        {
          aspect: "mucosa",
          kind: "negative",
          text: {
            de: "Mund, Augen und Genitale ohne Erosionen",
            tr: "Ağız, göz ve genital bölgede erozyon yok",
            en: "Mouth, eyes and genitals without erosions"
          }
        }
      ],
      why: {
        text: {
          de: "Freie Schleimhäute sprechen gegen eine schwere Arzneimittelreaktion mit Schleimhautbefall. Fieber und Trinkschwäche bleiben Warnzeichen.",
          tr: "Mukozaların sağlam olması, mukoza tutulumlu ağır ilaç reaksiyonuna karşıdır. Ateş ve içememe uyarı işaretidir.",
          en: "Spared mucosae argue against a severe drug reaction with mucosal involvement. Fever and poor drinking remain warning signs."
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
      id: "e02",
      weight: "key",
      label: {
        de: "Haut am Hals und am Rumpf ansehen",
        tr: "Boyun ve gövde derisine bakmak",
        en: "Look at the skin of neck and trunk"
      },
      findings: [
        {
          aspect: "primary",
          kind: "positive",
          text: {
            de: "Diffuse Rötung, großflächige oberflächliche Ablösung am Hals, Nikolski auslösbar",
            tr: "Yaygın kızarıklık, boyunda geniş yüzeyel soyulma, Nikolski alınabiliyor",
            en: "Diffuse redness, widespread superficial peeling on the neck, Nikolsky sign elicitable"
          }
        },
        {
          aspect: "distribution",
          kind: "positive",
          text: {
            de: "Betonung um Mund, Hals und Leisten, keine prallen Blasen",
            tr: "Ağız çevresi, boyun ve kasıklarda belirgin, gergin bül yok",
            en: "Accentuated around mouth, neck and flexures, no tense blisters"
          }
        }
      ],
      why: {
        text: {
          de: "Die Spaltebene liegt oberflächlich. Schmerz und Ablösung bei leichtem Druck gehören zum Befund.",
          tr: "Ayrılma yüzeyeldir. Hafif basıyla ağrı ve soyulma bulgunun parçasıdır.",
          en: "The split is superficial. Pain and peeling on light pressure belong to the finding."
        },
        basis: "guideline",
        refs: [
          [
            "strep",
            "SSSS"
          ],
          [
            "sau",
            "Impetigo and SSSS"
          ]
        ]
      }
    },
    {
      id: "e03",
      weight: "useful",
      label: {
        de: "Eintrittspforte suchen",
        tr: "Giriş yerini aramak",
        en: "Look for a portal of entry"
      },
      findings: [
        {
          aspect: "secondary",
          kind: "positive",
          text: {
            de: "Kleine honiggelbe Kruste am linken Naseneingang",
            tr: "Sol burun girişinde küçük bal rengi kabuk",
            en: "Small honey-coloured crust at the left nostril"
          }
        },
        {
          aspect: "nodes",
          kind: "negative",
          text: {
            de: "Keine tastbaren Halslymphknoten",
            tr: "Ele gelen boyun lenf nodu yok",
            en: "No palpable neck nodes"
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
        de: "Abstrich von Nase und einer frischen Erosion",
        tr: "Burun ve taze bir erozyondan sürüntü",
        en: "Swab from the nose and a fresh erosion"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Ergebnis steht noch aus. Die Versorgung wartet nicht darauf.",
          tr: "Sonuç henüz yok. Bakım bunu beklemez.",
          en: "Result still pending. Care does not wait for it."
        }
      },
      grade: "supported",
      why: {
        text: {
          de: "Blasen sind hier meist steril. Ergiebiger sind Nase, Rachen, Bindehaut und die Haut um Mund und After. Der Abstrich darf die Versorgung nicht verzögern.",
          tr: "Büller burada çoğunlukla sterildir. Burun, boğaz, konjonktiva ile ağız ve anüs çevresi daha verimlidir. Sürüntü bakımı geciktirmemelidir.",
          en: "Blisters are mostly sterile here. Nose, throat, conjunctiva and the skin around mouth and anus yield more. The swab must not delay care."
        },
        basis: "guideline",
        refs: [
          [
            "ssk",
            "Introduction"
          ],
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
        de: "Hautbiopsie noch heute in der Praxis",
        tr: "Bugün muayenehanede deri biyopsisi",
        en: "Skin biopsy in the practice today"
      },
      result: {
        kind: "unavailable",
        text: {
          de: "In dieser Lage nicht der erste Schritt.",
          tr: "Bu durumda ilk adım değildir.",
          en: "Not the first step in this situation."
        }
      },
      grade: "unnecessary",
      why: {
        text: {
          de: "Die Diagnose ist klinisch. Eine Biopsie kann später helfen, wenn das Bild unklar bleibt, ersetzt aber keine Akutversorgung.",
          tr: "Tanı kliniktir. Tablo belirsiz kalırsa biyopsi sonra yardımcı olabilir, acil bakımın yerini tutmaz.",
          en: "The diagnosis is clinical. Biopsy can help later if the picture stays unclear, but it does not replace acute care."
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
      id: "i03",
      timing: "now",
      label: {
        de: "Blutbild und Entzündungswerte",
        tr: "Kan sayımı ve inflamasyon belirteçleri",
        en: "Blood count and inflammatory markers"
      },
      result: {
        kind: "unknown",
        text: {
          de: "Nur sinnvoll, wenn die stationäre Aufnahme ohnehin erfolgt.",
          tr: "Yalnızca yatış zaten olacaksa anlamlıdır.",
          en: "Useful only if admission is already happening."
        }
      },
      grade: "conditional",
      why: {
        text: {
          de: "Laborwerte steuern die Aufnahme nicht allein. Der Allgemeinzustand tut es.",
          tr: "Laboratuvar tek başına yatışı belirlemez. Genel durum belirler.",
          en: "Laboratory values alone do not decide admission. The general condition does."
        },
        basis: "interpretation",
        refs: [
          [
            "sau",
            "Impetigo and SSSS"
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
        de: "Was ist jetzt der nächste Schritt?",
        tr: "Şimdi sonraki adım nedir?",
        en: "What is the next step now?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Kind stationär einweisen und Flüssigkeit sichern",
            tr: "Çocuğu yatırıp sıvıyı güvenceye almak",
            en: "Admit the child and secure fluids"
          },
          why: {
            text: {
              de: "Fieber, Schmerz, Trinkschwäche und flächenhafte Ablösung gehören in stationäre Behandlung.",
              tr: "Ateş, ağrı, içememe ve yaygın soyulma hastane tedavisini gerektirir.",
              en: "Fever, pain, poor drinking and widespread peeling belong in hospital care."
            },
            basis: "guideline",
            refs: [
              [
                "ssk",
                "Introduction"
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
          grade: "unsafe",
          label: {
            de: "Mit einer Pflegecreme nach Hause schicken und ambulant belassen",
            tr: "Bakım kremiyle eve gönderip ayaktan izlemek",
            en: "Send home with a care cream and keep outpatient"
          },
          why: {
            text: {
              de: "Zu Hause fehlen Überwachung, Schmerztherapie und Flüssigkeit. Das ist hier nicht vertretbar.",
              tr: "Evde izlem, ağrı tedavisi ve sıvı yoktur. Bu durumda kabul edilemez.",
              en: "Home lacks monitoring, pain care and fluids. That is not acceptable here."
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
          id: "a03",
          grade: "unsafe",
          label: {
            de: "Nur den Nasenabstrich abwarten",
            tr: "Yalnızca burun sürüntüsünü beklemek",
            en: "Wait only for the nasal swab"
          },
          why: {
            text: {
              de: "Auf das Ergebnis zu warten verzögert Flüssigkeit, Schmerztherapie und Überwachung. Der Abstrich darf die Einweisung nicht aufhalten.",
              tr: "Sonucu beklemek sıvı, ağrı tedavisi ve izlemi geciktirir. Sürüntü yatışı geciktirmemelidir.",
              en: "Waiting for the result delays fluids, pain relief and monitoring. The swab must not hold up admission."
            },
            basis: "guideline",
            refs: [
              [
                "strep",
                "SSSS"
              ],
              [
                "sau",
                "Impetigo and SSSS"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "unsafe",
          label: {
            de: "Ein Kortisonpräparat auf die gerötete Haut geben",
            tr: "Kızarık deriye kortizon vermek",
            en: "Apply a corticosteroid to the red skin"
          },
          why: {
            text: {
              de: "Glukokortikoide sind bei diesem Bild nicht die Behandlung und können schaden.",
              tr: "Bu tabloda glukokortikoid tedavi değildir ve zarar verebilir.",
              en: "Glucocorticoids are not the treatment for this picture and can harm."
            },
            basis: "guideline",
            refs: [
              [
                "sau",
                "Impetigo and SSSS"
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
        de: "Welche Behandlung gehört zur Einweisung?",
        tr: "Yatışa hangi tedavi eşlik eder?",
        en: "Which treatment belongs with the admission?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Systemische Antibiotika nach Klinikstandard beginnen",
            tr: "Klinik standardına göre sistemik antibiyotik",
            en: "Start systemic antibiotics by hospital standard"
          },
          why: {
            text: {
              de: "Das generalisierte Bild braucht eine systemische Therapie gegen Staphylokokken. Die genaue Wahl folgt Resistenzlage und Fachinformation.",
              tr: "Yaygın tablo stafilokoklara yönelik sistemik tedavi ister. Kesin seçim direnç durumu ve ürün bilgisine göredir.",
              en: "The generalised picture needs systemic treatment aimed at staphylococci. The exact choice follows resistance patterns and product information."
            },
            basis: "guideline",
            refs: [
              [
                "strep",
                "SSSS"
              ],
              [
                "ssk",
                "Introduction"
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
          grade: "unsafe",
          label: {
            de: "Nur lokal antiseptisch behandeln und systemisch abwarten",
            tr: "Yalnızca lokal antiseptik uygulayıp sistemiği beklemek",
            en: "Treat only with a local antiseptic and wait on systemic care"
          },
          why: {
            text: {
              de: "Beim generalisierten Bild ersetzen Lokalmaßnahmen die systemische Therapie nicht. Ohne sie schreitet die toxinbedingte Ablösung bei einem kranken Kleinkind fort.",
              tr: "Yaygın tabloda lokal önlemler sistemik tedavinin yerini tutmaz. Sistemik tedavi olmazsa hasta bir küçük çocukta toksine bağlı soyulma ilerler.",
              en: "In the generalised picture, local measures do not replace systemic treatment. Without it, toxin-related peeling progresses in an unwell small child."
            },
            basis: "guideline",
            refs: [
              [
                "strep",
                "SSSS"
              ],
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
            de: "Die Kultur abwarten und bis dahin keine Therapie beginnen",
            tr: "Kültür sonucunu bekleyip o zamana dek tedavi başlamamak",
            en: "Wait for the culture and start no treatment until then"
          },
          why: {
            text: {
              de: "Warten verlängert Schmerz und Flüssigkeitsverlust.",
              tr: "Beklemek ağrıyı ve sıvı kaybını uzatır.",
              en: "Waiting prolongs pain and fluid loss."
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
          grade: "incomplete",
          label: {
            de: "Nur Paracetamol weitergeben",
            tr: "Yalnızca parasetamole devam etmek",
            en: "Continue paracetamol alone"
          },
          why: {
            text: {
              de: "Fiebersenkung lindert, behandelt die Ursache nicht.",
              tr: "Ateşi düşürmek rahatlatır, nedeni tedavi etmez.",
              en: "Lowering fever gives comfort. It does not treat the cause."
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
        de: "Was sagen Sie dem Vater zur Kita?",
        tr: "Babaya kreş konusunda ne söylersiniz?",
        en: "What do you tell the father about nursery?"
      },
      options: [
        {
          id: "a01",
          grade: "supported",
          label: {
            de: "Einrichtung informieren, Rückkehr nach ärztlichem Urteil",
            tr: "Kurumu bilgilendirmek, dönüşü hekim kararına bırakmak",
            en: "Inform the facility, return after medical judgement"
          },
          why: {
            text: {
              de: "Das staphylogene Schälbild steht nicht als Impetigo in § 34 Abs. 1. Wird zusätzlich Impetigo oder eine andere gelistete Krankheit vermutet, gelten die Betretungsverbote. Die Rückkehr richtet sich nach dem ärztlichen Urteil.",
              tr: "Stafilokoksik soyulma tablosu § 34 Abs. 1 içinde impetigo olarak yazılı değildir. Ayrıca impetigo veya listelenmiş başka bir hastalık düşünülürse devam kısıtı geçerlidir. Dönüş hekim kararına bağlıdır.",
              en: "The staphylococcal peeling picture is not listed as impetigo in § 34 paragraph 1. If impetigo or another listed disease is also suspected, attendance rules apply. Return follows a medical judgement."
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
            de: "Morgen wieder in die Kita, wenn das Fieber weg ist",
            tr: "Ateş düşerse yarın kreşe göndermek",
            en: "Back to nursery tomorrow if the fever is gone"
          },
          why: {
            text: {
              de: "Fieberfreiheit allein beendet die Ansteckungsgefahr nicht.",
              tr: "Ateşin düşmesi bulaştırıcılığı tek başına bitirmez.",
              en: "Being free of fever alone does not end infectiousness."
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
            de: "Die ganze Gruppe vorsorglich antibiotisch behandeln",
            tr: "Tüm grubu önlem olarak antibiyotikle tedavi etmek",
            en: "Treat the whole group with antibiotics as a precaution"
          },
          why: {
            text: {
              de: "Kontaktpersonen werden nicht blind behandelt. Die Einrichtung und das Gesundheitsamt klären das weitere Vorgehen.",
              tr: "Temaslılar körlemesine tedavi edilmez. Kurum ve sağlık müdürlüğü sonraki adımı belirler.",
              en: "Contacts are not treated blindly. The facility and the health office clarify the next steps."
            },
            basis: "interpretation",
            refs: [
              [
                "ifsg34",
                "Abs. 1"
              ]
            ]
          }
        },
        {
          id: "a04",
          grade: "incomplete",
          label: {
            de: "Der Einrichtung und den anderen Familien nichts mitteilen",
            tr: "Kuruma ve diğer ailelere haber vermemek",
            en: "Tell the facility and the other families nothing"
          },
          why: {
            text: {
              de: "Die Eltern müssen die Einrichtung unterrichten, wenn eine solche Krankheit vorliegt oder vermutet wird.",
              tr: "Böyle bir hastalık varsa veya düşünülüyorsa veliler kurumu bilgilendirmelidir.",
              en: "Parents must inform the facility if such a disease is present or suspected."
            },
            basis: "guideline",
            refs: [
              [
                "ifsg34",
                "Abs. 6"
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
      de: "Am nächsten Tag, telefonische Rückmeldung aus der Klinik",
      tr: "Ertesi gün, klinikten telefonla bilgi",
      en: "Next day, telephone report from the hospital"
    },
    scenes: [
      {
        id: "s01",
        text: {
          de: "Das Kind trinkt wieder. Die Ablösung steht. Die Klinik fragt, ob die Nase weiter behandelt werden soll und wann die Kita wieder möglich ist.",
          tr: "Çocuk yeniden su içiyor. Soyulma durmuş. Klinik, burnun tedavisine devam edilip edilmeyeceğini ve kreşe ne zaman dönülebileceğini soruyor.",
          en: "The child is drinking again. Peeling has stopped. The hospital asks whether the nose still needs treatment and when nursery is possible again."
        },
        findings: [
          {
            kind: "positive",
            text: {
              de: "Weiterhin Kruste am Naseneingang",
              tr: "Burun girişinde kabuk sürüyor",
              en: "Crust still present at the nostril"
            }
          },
          {
            kind: "negative",
            text: {
              de: "Keine neuen schlaffen Hautareale",
              tr: "Yeni gevşek deri alanı yok",
              en: "No new areas of loose skin"
            }
          }
        ]
      }
    ]
  },
  report: {
    objective: {
      de: "Ein fieberndes Kleinkind mit schmerzhafter Hautablösung richtig einordnen und nicht ambulant abwarten.",
      tr: "Ateşli, ağrılı deri soyulması olan küçük çocuğu doğru değerlendirmek ve ayaktan beklememek.",
      en: "Place a febrile toddler with painful skin peeling correctly and do not wait as an outpatient."
    },
    second: {
      de: "Schleimhäute und Arzneimittelanamnese prüfen, bevor eine schwere Arzneimittelreaktion angenommen wird.",
      tr: "Ağır ilaç reaksiyonu düşünmeden önce mukozaları ve ilaç öyküsünü kontrol etmek.",
      en: "Check mucosae and medicine history before assuming a severe drug reaction."
    },
    takeaway: {
      text: {
        de: "Fieber, perioraler Beginn, freie Schleimhäute und flächenhafte oberflächliche Ablösung: stationär versorgen, nicht auf den Abstrich warten.",
        tr: "Ateş, ağız çevresinde başlangıç, sağlam mukoza ve yaygın yüzeyel soyulma: hastanede bak, sürüntüyü bekleme.",
        en: "Fever, perioral onset, spared mucosae and widespread superficial peeling: hospital care, do not wait for the swab."
      },
      basis: "interpretation",
      refs: [
        [
          "strep",
          "SSSS"
        ],
        [
          "sau",
          "Impetigo and SSSS"
        ]
      ]
    },
    summary: {
      text: {
        de: "Ein 3 Jahre altes Kind hat seit einem Tag Fieber. Um den Mund begann eine Rötung, danach löste sich die Haut am Hals bei Berührung. Es trinkt schlecht. Die Schleimhäute sind frei. Am Naseneingang sitzt eine kleine Kruste.",
        tr: "3 yaşındaki çocukta bir gündür ateş var. Kızarıklık ağız çevresinde başladı, sonra boyunda dokunmakla deri kalktı. Az içiyor. Mukozalar sağlam. Burun girişinde küçük bir kabuk var.",
        en: "A 3-year-old has had fever for a day. Redness began around the mouth, then neck skin lifted on touch. He drinks poorly. Mucosae are spared. A small crust sits at the nostril."
      },
      basis: "interpretation",
      refs: []
    },
    diagnosis: {
      text: {
        de: "Klinisch vereinbar mit einem staphylogenen Syndrom der verbrühten Haut. Die kleine Kruste an der Nase kann die Eintrittspforte sein. Ein Erregernachweis liegt in diesem Lehrfall nicht vor.",
        tr: "Klinik tablo stafilokoksik haşlanmış deri sendromu ile uyumludur. Burundaki küçük kabuk giriş yeri olabilir. Bu eğitim vakasında etken gösterilmemiştir.",
        en: "Clinically compatible with staphylococcal scalded skin syndrome. The small nasal crust may be the portal. No organism has been demonstrated in this teaching case."
      },
      basis: "interpretation",
      refs: [
        [
          "sau",
          "Impetigo and SSSS"
        ],
        [
          "strep",
          "SSSS"
        ]
      ]
    },
    differentials: [
      {
        name: {
          de: "Toxische epidermale Nekrolyse",
          tr: "Toksik epidermal nekroliz",
          en: "Toxic epidermal necrolysis"
        },
        note: {
          text: {
            de: "Meist nach neuem Arzneimittel, Schleimhäute oft betroffen, tiefere Spaltebene. Beides hier nicht passend.",
            tr: "Genellikle yeni ilaçtan sonra, mukozalar sık tutulur, ayrılma daha derindir. İkisi de burada uymuyor.",
            en: "Usually after a new medicine, mucosae often involved, deeper split. Neither fits here."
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
          de: "Bullöse Impetigo",
          tr: "Büllöz impetigo",
          en: "Bullous impetigo"
        },
        note: {
          text: {
            de: "Dort bleiben die Blasen örtlich. Hier löst sich die Haut fern der Kruste.",
            tr: "Orada büller yerel kalır. Burada deri kabuktan uzakta da ayrılıyor.",
            en: "There the blisters stay local. Here skin lifts away from the crust."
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
        name: {
          de: "Verbrühung oder Verätzung",
          tr: "Haşlanma veya kimyasal yanık",
          en: "Scald or chemical burn"
        },
        note: {
          text: {
            de: "Die Anamnese nennt kein heißes Wasser und keine Chemikalie. Fieber spricht dagegen.",
            tr: "Öyküde sıcak su veya kimyasal yok. Ateş aleyhinedir.",
            en: "The history names no hot water and no chemical. Fever argues against it."
          },
          basis: "interpretation",
          refs: []
        }
      }
    ],
    exam: {
      text: {
        de: "Ganzkörperstatus, Schleimhäute, Eintrittspforte und Trinkmenge gehören zur ersten Untersuchung.",
        tr: "İlk muayenede tüm vücut, mukozalar, giriş yeri ve içilen sıvı yer alır.",
        en: "Whole-body status, mucosae, portal of entry and fluid intake belong to the first examination."
      },
      basis: "interpretation",
      refs: [
        [
          "strep",
          "SSSS"
        ]
      ]
    },
    medication: {
      text: {
        de: "Keine Dosis wird in diesem Entwurf freigegeben. Die stationäre Wahl folgt Fachinformation, Alter und Resistenzlage. Glukokortikoide sind nicht angezeigt.",
        tr: "Bu taslakta doz önerilmez. Hastane seçimi ürün bilgisi, yaş ve dirence göredir. Glukokortikoid endike değildir.",
        en: "No dose is endorsed in this draft. Hospital choice follows product information, age and resistance. Glucocorticoids are not indicated."
      },
      basis: "guideline",
      refs: [
        [
          "ssk",
          "Introduction"
        ],
        [
          "sau",
          "Impetigo and SSSS"
        ]
      ]
    },
    safety: [
      {
        text: {
          de: "Impetigo und Verdacht darauf betreffen die Gemeinschaftseinrichtung. Die Eltern müssen die Kita unterrichten.",
          tr: "İmpetigo ve şüphesi toplu bakım kurumunu ilgilendirir. Veliler kreşi bilgilendirmelidir.",
          en: "Impetigo and suspected impetigo concern the community facility. Parents must inform the nursery."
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
          de: "Die RKI Tabelle zur Wiederzulassung nennt bei wirksamer Therapie eine frühere Rückkehr als ohne Therapie. Das ärztliche Urteil bleibt maßgeblich.",
          tr: "RKI yeniden kabul tablosu etkili tedavide tedavisiz duruma göre daha erken dönüşe izin verir. Hekim kararı esastır.",
          en: "The RKI readmission table allows earlier return with effective treatment than without. Medical judgement remains decisive."
        },
        basis: "interpretation",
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
        de: "Nach Stabilisierung Kruste an der Nase weiter behandeln und Geschwister beobachten. Kein erfundener Verlauf.",
        tr: "Stabilizasyondan sonra burundaki kabuğu izlemek ve kardeşleri gözlemek. Uydurma seyir yok.",
        en: "After stabilisation, keep treating the nasal crust and watch siblings. No invented course."
      },
      basis: "interpretation",
      refs: []
    },
    changes: {
      text: {
        de: "Schleimhautbefall, neues Arzneimittel oder fehlendes Fieber würden die Einordnung verschieben.",
        tr: "Mukoza tutulumu, yeni ilaç veya ateş olmaması değerlendirmeyi değiştirirdi.",
        en: "Mucosal involvement, a new medicine or absent fever would shift the assessment."
      },
      basis: "interpretation",
      refs: []
    },
    reconsider: {
      text: {
        de: "Nicht jede schälende Haut beim Kind ist eine Arzneimittelreaktion. Nicht jede Kruste ist nur eine lokale Impetigo.",
        tr: "Çocukta her soyulan deri ilaç reaksiyonu değildir. Her kabuk yalnızca yerel impetigo değildir.",
        en: "Not every peeling skin in a child is a drug reaction. Not every crust is only local impetigo."
      },
      basis: "interpretation",
      refs: []
    },
    detail: [
      {
        text: {
          de: "Die Leitlinie von 2011 ist historisch. Aktuelle Fachinformation und Klinikstandard gehen vor, wo sie abweichen.",
          tr: "2011 kılavuzu tarihseldir. Farklılıkta güncel ürün bilgisi ve klinik standart öne geçer.",
          en: "The 2011 guideline is historical. Current product information and hospital standard prevail where they differ."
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
      de: "Aktuelle deutsche Fachinformation und pädiatrische Dosis durch die prüfende Ärztin festlegen.",
      tr: "Güncel Alman ürün bilgisi ve pediatrik dozu inceleyen hekim belirlemelidir.",
      en: "The reviewing physician should set current German product information and the paediatric dose."
    },
    {
      de: "Ob die historische AWMF Leitlinie noch zitiert werden darf, ist offen.",
      tr: "Tarihsel AWMF kılavuzunun hâlâ kaynak gösterilip gösterilemeyeceği açıktır.",
      en: "Whether the historical AWMF guideline may still be cited remains open."
    }
  ]
}
