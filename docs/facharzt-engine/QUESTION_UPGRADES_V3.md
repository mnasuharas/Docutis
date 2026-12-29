# Klinische Entscheidungsfragen · 60 Änderungsvorschläge

**Ärztliche Prüfung erforderlich.** Alle drei Sprachfassungen und alle Rückmeldungen sind redaktionelle Entwürfe. Es liegt keine klinische Freigabe vor. Die fiktiven Befunde beziehen sich auf keine gespeicherte Aufnahme.

Basis ist `383ac24b2b38ef14ddae5b67f2cdf1bb8935cfef` auf `feature/fach-pruefungssimulation`. Die Vorschläge sind nicht registriert. 60 bestehende Aufgaben aus 25 Themen behalten ID, Kompetenz, Niveau und fachliche Antwort. Alle zehn vorgegebenen Kandidaten wurden übernommen. Die 180 optionsbezogenen Erklärungen ergeben in drei Sprachen 540 Texte, davon 360 zu falschen Antworten.

## Klinische Prüfreihenfolge

1. **high** · Zuerst Anaphylaxie, Arzneireaktionen, akute Infektionen und Tumorrisiken prüfen. Auf zeitkritische Maßnahmen, Biopsietiefe, richtige Spaltebene, AJCC-Ausgabe und Resektionsstatus achten. Bei Syphilis Testprinzip und klinischen Kontext gemeinsam prüfen.
2. **medium** · Probenort, diagnostische Grenzen und plausible Differenzialdiagnosen prüfen. Bei Immunfluoreszenz direkte und indirekte Verfahren trennen.
3. **standard** · Morphologie, Terminologie und Gleichwertigkeit der drei Sprachfassungen kontrollieren.

## Verdacht auf Fehler im Ausgangsbestand

Bei der fachlichen Prüfung der 60 ausgewählten Aufgaben ergab sich kein sicher falscher Lösungsschlüssel. Der automatisierte Durchlauf über alle 494 Aufgaben kann keine medizinische Fehlerfreiheit bestätigen. Folgende Präzisierungen sind besonders wichtig.

- **bcc-residual** · Die bisherige R1-Regel ist im Grundsatz begründet. Operabilität und hohes Risiko machen die Nachexzision im Fall eindeutig. Bei niedrigem Risiko sind Alternativen möglich (S2k S. 30, BAD R22).
- **mel-surface, mel-regional, mel-basin** · Die Aussagen gelten für AJCC 8 bzw. den Beobachtungsarm von MSLT-II. Die Studie definiert keinen universellen deutschen Nachsorgeplan. Bei T2 ist histologisch echte Ulzeration maßgeblich.
- **bp-split** · Eine alleinige Dachbindung ist typisch, aber nicht obligat. Die Frage benennt jetzt die häufigste Konstellation. **pv-pressure** und **pv-lateral** orientieren sich an der im MSD Manual verwendeten Unterscheidung der Manöver. Die eponyme Terminologie variiert.
- **drug-overlap** · Für die flächenbezogene Abgrenzung zählt die epidermale Ablösung, nicht die gesamte Rötung. 20 % liegen eindeutig zwischen den Grenzwerten. **drug-score** fragt nach der Wahrscheinlichkeit von DRESS, nicht nach dem auslösenden Arzneimittel.
- **syph-pair, syph-activity** · Ein extern vorliegender RPR gibt den Ausgangspunkt vor. Daraus folgt keine Vorgabe für den deutschen Suchtest. Die präzisierte Verlaufsantwort nennt bei vorliegendem RPR erneut RPR. VDRL bleibt in einer eigenen Messreihe geeignet.
- **ak-third** · Das klassische KIN-Schema beschreibt die Ausdehnung von Atypien. Eine zwingende Progression von I nach III lässt sich daraus nicht ableiten (S3 PDF S. 33 und 39).
- **ad-crust, nmel-check-dystrophy, club-check-angle** · Verdachtsmerkmale sind keine alleinigen Beweise. Pusteln verstärken den Infektionsverdacht, fehlendes periunguales Pigment schließt ein Melanom nicht aus und ein Nagelwinkel klärt die Ursache nicht.

## Auswahl und Messverfahren

Alle Einträge aus `fach/data.mjs` mit Optionen wurden in derselben Reihenfolge wie im Laufzeitmodul vorbereitet. Die 113 Selbsteinschätzungen und die mündlichen Fälle blieben außer Betracht. Der deutsche Text war die einheitliche Grundlage für die Priorisierung. Danach wurden Schlüssel und Alternativen fachlich geprüft und in sechs Zehnergruppen redigiert. Kurze, präzise Faktenfragen konnten unverändert bleiben.

Die Vorauswahl gewichtete knappe oder wortarme Begründungen mit 3 Punkten. Je 2 Punkte erhielten ein kurzer kontextarmer Stamm, ein Themenhinweis, ein besonders langer Schlüssel, Curriculum-Priorität 1 und die Kompetenzen red, tx, stage, dx oder contra. Hinzu kamen bis zu 2 Punkte für das Längenverhältnis der Ablenker abzüglich eins, ein Punkt für einen wiederholten Einstieg und der dreifache maximale Jaccard-Wert. Der Score sortierte die Sichtung. Klinische Relevanz, Abdeckung, verfügbare Belege und die Abgrenzung benachbarter Aufgaben entschieden die Auswahl.

| Deutscher Text | Alle 494 vorher | Auswahl 60 vorher | Auswahl 60 nachher |
| --- | ---: | ---: | ---: |
| Median Zeichen im Stamm | 132,5 | 72,0 | 148,5 |
| Median Zeichen in why | 163,0 | 49,0 | 142,0 |
| Median längerer/kürzerer Ablenker | 1,16 | 1,17 | 1,17 |
| Median größte Wortmengenähnlichkeit | 0,18 | 0,18 | 0,16 |
| Schlüssel > 1,30 × längster Ablenker | 52 | 15 | 0 |
| Möglicher Themenhinweis | 34 | 30 | 0 |
| Wiederholter Einstieg | 59 | 7 | 0 |
| Knappe oder wortarme Begründung | 48 | 40 | 0 |
| Wenig Kontext nach Heuristik | 83 | 51 | 0 |

Zeichen enthalten Leerzeichen und Satzzeichen. Wörter sind kleingeschriebene Folgen von Wortzeichen. Für die Ähnlichkeit wurde pro Frage das größte Verhältnis von Schnittmenge zu Vereinigung ihrer Stammwörter mit jeder anderen objektiven Frage ermittelt. Nachher wurden die 60 Fassungen im vollständigen Vergleichsbestand ersetzt. Ein Einstieg gilt ab drei gleichen ersten Worttripeln als wiederholt. Ein Mittelpunkt als Themenpräfix oder die wörtliche Antwort in einer dd-Frage zählt als möglicher Hinweis. Die Begründungsheuristik erfasst weniger als 60 Zeichen oder weniger als vier zusätzliche unterschiedliche Wörter gegenüber Stamm und Schlüssel. Die Kontextheuristik erfasst weniger als 85 Zeichen nach einem etwaigen Präfix ohne Altersangabe oder Marker wie „seit“, „nach“, „unter“, „Patient“, „Frau“, „Mann“ oder „Kind“. Die Kennzahlen sind redaktionelle Hinweise. Sie messen weder Schwierigkeit noch Lernerfolg. Die zusätzliche Länge wurde für Befunde und Begründungen genutzt.

Zusatzkontrolle über alle Sprachfassungen der Auswahl mit derselben 1,30-Schwelle für einen auffällig langen Schlüssel. Deutsch 15 → 0, Türkisch 16 → 0, Englisch 15 → 0.

**Themen und Anzahl**

Malignes Melanom (4), Basalzellkarzinom (2), Insektengiftallergie und Anaphylaxie (4), Akne vulgaris (3), Pityriasis versicolor (1), Uhrglasnägel und Trommelschlegelfinger (1), Psoriasis (4), Atopische Dermatitis (4), Kontaktekzem (1), Urtikaria (1), Bullöses Pemphigoid (4), Pemphigus vulgaris (4), Akne inversa / Hidradenitis suppurativa (2), Arzneimittelexantheme einschließlich AGEP und DRESS (4), Staphylokokkenbedingtes Lyell-Syndrom (SSSS) (1), Syphilis (4), Onychomykose (3), Impetigo contagiosa (2), Longitudinale Melanonychie (1), Plattenepithelkarzinom der Haut (3), Aktinische Keratose und Feldkanzerisierung (2), Lupus erythematodes (2), Herpes zoster (1), Masern (1), Scharlach (1).

## Einzelprüfung

„gleich“ bedeutet gleiche fachliche Lösung einschließlich fallbezogener Konkretisierung. Die erste Quelle belegt den Kernpunkt. Weitere Quellen stützen Abgrenzungen und Sicherheitsaspekte. Seitenzahlen mit PDF beziehen sich auf die Dateiansicht.

| ID | Bisherige Schwäche | Änderung | Schlüssel | Quellen und Fundstelle | Ärztlich prüfen | Priorität |
| --- | --- | --- | --- | --- | --- | --- |
| mel-depth | Clark erläutert statt der Messstrecken | Messstrecken am Präparat trennen | gleich | mel, oral-mel · Stage information, Breslow thickness | Granularschicht bei intakter Epidermis | high |
| mel-surface | T-Untergruppe ohne konkreten Vergleich | Gleich dicke Tumoren vergleichen | gleich | mel, qaV3Stage · Table 5 / T categories | Echte Ulzeration von Biopsietrauma trennen | high |
| mel-regional | N ohne Knoten bleibt abstrakt | Regionale Ausbreitung ohne positiven Knoten | gleich | mel, qaV3Stage · Table 6, N1c / In-transit metastases | In-transit-Befund gesichert voraussetzen | high |
| mel-basin | Aktive Beobachtung ohne Modalitätenvergleich | Studienarm von allgemeinem Staging abgrenzen | gleich | qaV3Nodes, qaV3Lymph, mel · MSLT-II observation group / Sentinel node follow-up | Keine pauschale Nachsorgefrequenz ableiten | high |
| bcc-margin | Keine Wahl zwischen Exzisionsarten | Rezidiv an der Nase mit Verfahrenswahl verbinden | gleich | duet352BccS2k, qaV3British · S. 30 / R10 | Verfügbarkeit lückenloser Randkontrolle | high |
| bcc-residual | Risiko und Operabilität fehlen | Operabilität und Risikoprofil ergänzen | gleich | duet352BccS2k, qaV3British · S. 30 / R22 | R1 von knappem R0 abgrenzen | high |
| ana-site | Muskelzugang erklärt die Ortswahl kaum | Akutentscheidung bei Kreislaufabfall | gleich | ana, gpt352AnaphylaxisDE, gpt352Resuscitation · S. 29 / Adrenalin, PDF S. 7 | Keine Verzögerung der i.m. Gabe | high |
| acne-fever | Nekrosen allein erklären die Dringlichkeit nicht | Systemzeichen gegen chronische Verläufe abwägen | gleich | acne, qaV3Fulm, oral-hs · Clinical features, fulminans and conglobata | Infektion als parallele Gefahr bedenken | high |
| vers-check-climate | Zwei ähnlich kalte Alternativen | Rezidive bei Reisen einordnen | gleich | msdVers, qaV3Vers · Predisposing factors / Recurrence | Klima als Risikofaktor werten | standard |
| club-check-angle | Beide Ablenker weit unter der Schwelle | Grenzwert von Überschreitung abgrenzen | gleich | afpNail · Clubbing, Lovibond angle | Winkel allein nicht ätiologisch deuten | medium |
| pso-fold | Überschrift nennt die Krankheitsfamilie | Faltenbefund mit Streckseitenbefund verknüpfen | gleich | pso, gpt352Candida, gpt352Erythrasma · Inverse psoriasis / Clinical features | Koexistierende Infektion möglich | standard |
| pso-drops | Alternativen sind keine typischen Racheninfekte | Zeitbezug zum Infekt herstellen | gleich | qaV3Guttate, pso · Causes / Guttate psoriasis | Auslöser nicht mit Therapieindikation verwechseln | standard |
| pso-nail | Begründung nennt ein weiteres unspezifisches Zeichen | Nagelbefunde gewichten | gleich | onych, oral-pso · Differential diagnosis, Table 1 / Nail changes | Begleitmykose nicht ausschließen | standard |
| pso-digit | Nagelablösung als fachfremde Alternative | Anatomische Ausdehnung beurteilen | gleich | qaV3Psa, pso · Clinical features, sausage digits | Befundbegriff ohne Kausaldiagnose | standard |
| ad-core | Leitsymptom ohne klinischen Verlauf | Leitsymptom aus Anamnese ableiten | gleich | ad, oral-ad, qaV3AD, gpt352Impetigo · Diagnosis and classification, essential features / S3 §1.7 | Schmerz als Komplikationshinweis | medium |
| ad-scratch | Reizfolge ohne morphologische Abgrenzung | Sekundäre Veränderungen unterscheiden | gleich | oral-ad, ad, qaV3Eczema · Clinical features, chronic dermatitis | Palpatorische Verdickung berücksichtigen | standard |
| ad-crust | Krusten ohne zusätzlichen Infektionshinweis | Neue Pusteln im Ekzem deuten | gleich | gpt352Impetigo, oral-ad, gpt352EczemaHerpeticum · Definition / Clinical features | Krusten allein sichern keine Infektion | high |
| ad-check-testing | Absolute Testvoraussetzungen verraten die Lösung | Testindikationen eingrenzen | gleich | ad, qaV3Contact, qaV3AD · Diagnosis and classification / Patch tests / S3 §1.7 | Keine pauschale Allergiediagnostik | medium |
| contact-check-distribution | Beide Ablenker wiederholen dieselbe Kontaktlogik | Expositionsmuster vergleichen | gleich | qaV3Contact, oral-ad · Diagnosis / School-age distribution | Kontaktsensibilisierung kann hinzukommen | medium |
| urt-check-wheal | Alternativen ohne zeitlichen Bezug | Flüchtige Effloreszenz einordnen | gleich | qaV3Urt · Definition and clinical features | Blässe nicht obligat | medium |
| bp-target | Einzelantigen neben Antigenpaaren | Spaltebene mit Antigenen verbinden | gleich | oral-ddg, bp, pv · PDF S. 16, Zielantigene / Pathophysiology | Keine obligate Doppelpositivität | standard |
| bp-sample | Unklarer Bezug zur separaten Histologieprobe | Zwei Biopsiezwecke trennen | gleich | qaV3DIF, bp · Biopsy site, autoimmune bullous diseases / Diagnosis | DIF-Probe und Transportmedium prüfen | high |
| bp-pattern | Ablagerungsort nur in der Kurzbegründung | Immunkomplexe lokalisieren | gleich | bp, qaV3DIF · Diagnosis, DIF image / BMZ patterns | Muster ist nicht exklusiv | medium |
| bp-split | Seltene Doppelbindung nicht erklärt | Substrat und Regelfall präzisieren | gleich | bp · Diagnosis, indirect immunofluorescence on salt-split skin | Seltene beidseitige Bindung berücksichtigen | medium |
| pv-lysis | Begriff ohne histologisches Korrelat | Akantholyse mikroskopisch erkennen | gleich | pv, oral-pv, qaV3Eczema · Pathophysiology / Histology | Abgrenzung von Ödem und basaler Ablösung | medium |
| pv-lateral | Scherung ohne Erklärung des dritten Zeichens | Druckort unterscheiden | gleich | pv, qaV3Mast · Symptoms and signs, Nikolsky / Darier sign | Kein spezifischer Krankheitsbeweis | standard |
| pv-pressure | Zweiter Drucktest ohne Abgrenzung zur Quaddel | Flüssigkeitsverschiebung erkennen | gleich | pv, qaV3Mast · Symptoms and signs, Asboe-Hansen / Darier sign | Eponymvarianten beachten | standard |
| pv-igg | Muster ohne Spaltebene | IgG-Muster aus Spaltebene ableiten | gleich | oral-ddg, pv, qaV3DIF · PDF S. 23, DIF / Diagnosis | DIF allein trennt Pemphigusformen nicht | medium |
| hs-limited | Keine konkrete Belastung durch Abszesse | Abszesszahl gegen Strukturschaden abwägen | gleich | oral-hs · Hurley staging | Klassisches Hurley-System | standard |
| hs-separate | Verteilung der Tunnel nicht explizit geprüft | Getrennte von vernetzten Arealen unterscheiden | gleich | oral-hs · Hurley staging | Stadium regional beurteilen | standard |
| drug-pustules | Keine Latenz zur Exposition | Latenz und Pusteltyp integrieren | gleich | drugs, qaV3Agep, oral-drug · Table 1 / Clinical features | Bei sepsisverdächtigem Bild Infektion parallel bedenken | high |
| drug-score | SCORTEN bleibt unerklärt | Fragestellung des Scores festlegen | gleich | drugs, oral-drug, qaV3Ten · Table 1, likelihood vs causality vs mortality | Score ersetzt keine Akutversorgung | high |
| drug-overlap | Nur eine Flächenangabe | Ablösung vom Gesamterythem trennen | gleich | drugs, qaV3Ten · SJS/TEN classification by detachment | Maximale abgelöste oder ablösbare Fläche | high |
| drug-timeline | Zeitachse ohne konkurrierende Informationsquellen | Zeitachse von Schweregrad unterscheiden | gleich | drugs, oral-drug · Assessment of causality, medication history | Akutmaßnahmen haben Vorrang | high |
| ana-voice | Keine anatomischen Gegenbeispiele | Stimmveränderung anatomisch zuordnen | gleich | ana, gpt352AnaphylaxisDE · ABC signs S. 21 / PDF S. 5 | Bei Atemwegsgefahr keine Diagnostik abwarten | high |
| ana-first | Keine Priorisierung bei gleichzeitigem Giemen | Schock trotz auffälliger Hautsymptome priorisieren | gleich | gpt352Resuscitation, gpt352AnaphylaxisDE, ana · Anaphylaxis / PDF S. 7–9 / Summary | Adrenalin sofort parallel zum Notruf | high |
| ana-referral | Kein konkretes Ziel der Allergiediagnostik | Nachsorge zielgerichtet planen | gleich | gpt352VenomS2k, oral-ana · Abstract, diagnostic approach / Treatment, referral | Auslöser und Indikation zur Immuntherapie prüfen | high |
| ssss-check-cleavage | Chronische Ablenker bei akutem Krankheitsbild | Ablösbarkeit und Schleimhäute einbeziehen | gleich | qaV3Scald, qaV3SSSS, gpt352EczemaHerpeticum, bp · Symptoms and signs / Clinical features | Dringlichkeit und Abgrenzung zur Nekrolyse | high |
| acne-facial | Kein eigenständiges Feedback zur Gefäßkomponente | Gemeinsame Papulopusteln gewichten | gleich | acne, qaV3Rosa · Clinical manifestations / Clinical features | Koexistenz beider Dermatosen möglich | medium |
| acne-pits | Begründung wiederholt nur Narbenklasse | Breite und Randprofil kombinieren | gleich | qaV3Scars · Clinical features, atrophic scars | Mischformen der Narben beachten | medium |
| syph-rash | Keine Abfolge zwischen Ulkus und Exanthem | Zeitliche Abfolge und aktuelle Aktivität | gleich | oral-syph, syph · Secondary syphilis / Clinical stages | Frühlatenz setzt fehlende Klinik voraus | high |
| syph-direct | Beide Antikörpertests gemeinsam abgehandelt | Probenmaterial und Messziel verbinden | gleich | syph, oral-syph · Diagnostic considerations, direct detection | Lokal validierte PCR voraussetzen | high |
| syph-pair | Ausgangsalgorithmus nicht benannt | Testprinzip statt Testwiederholung | gleich | syph · Diagnostic considerations, traditional algorithm | Keinen verbindlichen deutschen Ersttest suggerieren | high |
| syph-activity | Methodenwechsel im Verlauf nicht geprüft | Methodenkonstanz im Verlauf | gleich | syph, gpt352SyphilisFollowUp · Nontreponemal tests / Post treatment serology | Serologie mit Klinik und Exposition bewerten | high |
| onych-pattern | Begründung nennt Zehe statt Befallsmuster | Bestätigten Befall nach Ausgangsort einordnen | gleich | onych, oral-onych · Subtype table / Clinical types | Morphologie allein beweist keine Mykose | standard |
| onych-sample | Proximaler Befallsrand und Nagelwall verwechselbar | Proximalen Krankheitsrand lokalisieren | gleich | gpt352OnychomycosisS1, onych · S. 7, Probenentnahme / Diagnosis | Nicht mit proximalem Nagelwall verwechseln | medium |
| onych-species | Morphologische Methoden gemeinsam abgehandelt | Vitalität von Strukturnachweis trennen | gleich | gpt352OnychomycosisS1, onych · §3.3.2 / Diagnosis | Kulturkontamination berücksichtigen | medium |
| imp-check-sample | Speichel als leicht verwerfbare Alternative | Erregernachweis von Trägerstatus abgrenzen | gleich | cdcImpetigo, gpt352Impetigo · Laboratory testing / Diagnosis | Kultur nur bei entsprechender Fragestellung | medium |
| imp-check-sequence | Keine plausible vesikulöse Alternative | Zeitfolge aus Ausgangsläsion ableiten | gleich | cdcImpetigo, gpt352Impetigo, gpt352HerpesSimplex · Clinical features, non-bullous impetigo | Keine Erregerspezies aus Krusten ableiten | medium |
| nmel-check-dystrophy | Zwei unauffällige Alternativen | Fehlendes Hutchinson-Zeichen einordnen | gleich | gpt352NailMelanoma, qaV3Blood · Clinical features, nail plate dystrophy | Warnzeichen erfordert Abklärung, keine Blickdiagnose | high |
| scc-membrane | Definition ohne histologischen Kontext | Architektur gegen Atypie abgrenzen | gleich | qaV3SCCPath, oral-scc, ak · Histology of SCC / Definition / KIN PDF S. 33 | Adnexausbreitung nicht als Invasion werten | high |
| scc-strands | Stroma ohne Abgrenzung zur Zellform | Wachstum und Stroma gemeinsam interpretieren | gleich | ak, qaV3SCCPath · S3 PDF S. 42 / Desmoplastic SCC | Stromaanteil und perineurales Wachstum prüfen | medium |
| scc-warty | Warzige Form ohne Lokalisation | Plantare Variante klinisch zuordnen | gleich | ak, qaV3Verr, qaV3SCCPath · PDF S. 42 / Carcinoma cuniculatum, clinical features | Hohe Differenzierung schließt Invasion nicht aus | standard |
| ak-persist | Persistenz ohne weiteren Invasionshinweis | Persistenz mit Induration verknüpfen | gleich | qaV3AK, oral-ak · European consensus 2024, diagnosis PDF S. 4, 9 / Diagnosis | Ausreichend tiefe und repräsentative Probe | high |
| ak-third | Historischer Stellenwert des Schemas offen | Schema explizit benennen | gleich | ak · PDF S. 33, 39, KIN | Keine lineare Progressionsprognose ableiten | medium |
| le-ssa | Ablenker aus anderen Kollagenosen | Photosensibles Muster mit Serologie verbinden | gleich | le, qaV3SCLE, oral-le · BAD §6.2 / SCLE, diagnosis | Antikörper weder notwendig noch beweisend | medium |
| le-basal | Muster ohne Beschreibung des Grenzschadens | Basalen Zellschaden interpretieren | gleich | le, qaV3Eczema, pv · BAD, Diagnosis / Spongiosis / Acantholysis | Reaktionsmuster nicht lupusspezifisch | medium |
| zoster-check-crops | Quaddeln und chronische Schuppung als extreme Gegensätze | Frühen Verlauf prognostisch einordnen | gleich | cdcZoster, gpt352Zoster, qaV3Urt · Clinical features, common symptoms | Zeitraum typisch, keine starre Grenze | standard |
| meas-check-direction | Bauch bis Leiste als schwacher Ablenker | Prodrom und Ausbreitungsrichtung verbinden | gleich | cdcMeasles, qaV3Meas, cdcScarlet · Clinical features / Exanthem | Infektionsschutz nicht vom vollständigen Exanthem abhängig machen | high |
| scar-check-surface | Holzartige Induration als schwacher Ablenker | Tastbefund und zeitlichen Verlauf verbinden | gleich | cdcScarlet, gpt352ScarletFever, qaV3Urt · Clinical features, rash characteristics | Kein alleiniger Erregernachweis durch Palpation | standard |

## Technische Übergabe

Vor jeder Anwendung muss die vorbereitete Ursprungsrevision mit `originalRevision` übereinstimmen. Bei Abweichung den Vorschlag zurückstellen und fachlich neu abgleichen. Nur `replacement` an `prepare()` übergeben. Feedback über den von `order()` gelieferten Rohindex auswählen. Eine Umordnung der Optionen erfordert dieselbe Umordnung in `byOption`. Die Rückmeldungen bleiben bis zur Antwort verborgen. Die bisherigen Versionen 1 werden zu Version 2.

Die isolierte Anwendung mit `contentGaps` erhält 607 Kernfragen, 494 objektive Fragen, 125 aktive Themen und 247 Kompetenzen mit ausreichendem Fragenangebot. Alle 60 neuen Revisionen unterscheiden sich von ihren Vorgängern. Die übrigen 547 bleiben unverändert. Der Test simuliert je eine richtige Antwort pro ursprünglicher objektiver Frage. Der Speicherdecoder archiviert 60 alte Versuche und behält 434 gültige Versuche. Die Lernlogik vergibt für abgelöste Versionen keinen Erfolg.

## Literatur

Abruf am 29.12.2026. Bestehende Schlüssel verwenden weiterhin die zentralen Quellen. Für die AK-Biopsieentscheidung wurde der europäische Konsens von 2024 ergänzt, für Anaphylaxie die RCUK-Empfehlung 2025 mit der Detailfassung 2021 und der deutschen Leitlinie von 2021 abgeglichen. Die ältere deutsche Fassung dient als ergänzender Beleg ohne Aussage zur formalen Gültigkeit. Die deutsche Insektengiftleitlinie wurde über den veröffentlichten Abstract geprüft. Internationale Quellen zu Infektionen stützen Klinik und Testprinzipien, keine ausländischen Meldefristen oder Behandlungsschemata. Vor Freigabe aktuellen deutschen Leitlinienstand und lokale Diagnostik prüfen.

- `acne` · [MSD Professional · Acne Vulgaris](https://www.msdmanuals.com/professional/dermatologic-disorders/acne-and-related-disorders/acne-vulgaris)
- `ad` · [AFP · Atopic Dermatitis: Diagnosis and Treatment (2020)](https://www.aafp.org/afp/2020/0515/p590)
- `afpNail` · [Am Fam Physician · Evaluation of Nail Abnormalities](https://www.aafp.org/pubs/afp/issues/2012/0415/p779.html)
- `ak` · [GGPO · Actinic keratosis and squamous cell carcinoma of the skin, S3 v2.0](https://www.leitlinienprogramm-onkologie.de/fileadmin/user_upload/Downloads/Leitlinien/Aktinische_Keratosen_und_PEK/Version_2/GGPO_AK_and_SCC_Longversion_2.0.pdf)
- `ana` · [Resuscitation Council UK · Emergency treatment of anaphylaxis (2021)](https://www.resus.org.uk/media/337/download)
- `bp` · [MSD Professional · Bullous Pemphigoid](https://www.msdmanuals.com/professional/dermatologic-disorders/bullous-diseases/bullous-pemphigoid)
- `cdcImpetigo` · [CDC · Clinical Guidance for Group A Streptococcal Impetigo](https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/impetigo.html)
- `cdcMeasles` · [CDC · Clinical Overview of Measles](https://www.cdc.gov/measles/hcp/clinical-overview/index.html)
- `cdcScarlet` · [CDC · Clinical Guidance for Scarlet Fever](https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/scarlet-fever.html)
- `cdcZoster` · [CDC · Clinical Features of Shingles](https://www.cdc.gov/shingles/hcp/clinical-signs/index.html)
- `drugs` · [Australian Prescriber · The assessment of severe cutaneous adverse drug reactions](https://australianprescriber.tg.org.au/articles/the-assessment-of-severe-cutaneous-adverse-drug-reactions.html)
- `duet352BccS2k` · [DDG · S2k Basalzellkarzinom der Haut, AWMF 032-021](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07_klein.pdf)
- `gpt352AnaphylaxisDE` · [DGAKI et al. · Akuttherapie und Management der Anaphylaxie, Update 2021](https://archiv.dgaki.de/wp-content/uploads/2021/07/Allergo_Journal_01_2021_LL_Anaphylaxie.pdf)
- `gpt352Candida` · [DermNet · Candidal Intertrigo](https://dermnetnz.org/topics/candidiasis-of-skin-folds)
- `gpt352EczemaHerpeticum` · [DermNet · Eczema herpeticum](https://dermnetnz.org/topics/eczema-herpeticum)
- `gpt352Erythrasma` · [DermNet · Erythrasma](https://dermnetnz.org/topics/erythrasma)
- `gpt352HerpesSimplex` · [DermNet · Herpes Simplex: Causes and Treatment](https://dermnetnz.org/topics/herpes-simplex)
- `gpt352Impetigo` · [DermNet · Impetigo (school sores, skin infections): Images, Causes, and Symptoms](https://dermnetnz.org/topics/impetigo)
- `gpt352NailMelanoma` · [DermNet · Melanoma of the nail unit: A Complete Overview](https://dermnetnz.org/topics/melanoma-of-the-nail-unit)
- `gpt352OnychomycosisS1` · [AWMF 013-003 · S1 Onychomykose, Kurzfassung](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-003k_S1_Onychomykose_2022-09_1.pdf)
- `gpt352Resuscitation` · [RCUK · Special circumstances guidelines 2025](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines)
- `gpt352ScarletFever` · [DermNet · Scarlet fever: Causes, Treatment, and Outcome](https://dermnetnz.org/topics/scarlet-fever)
- `gpt352SyphilisFollowUp` · [PHAC · Syphilis guide, treatment and follow-up](https://www.canada.ca/en/public-health/services/infectious-diseases/sexual-health-sexually-transmitted-infections/canadian-guidelines/syphilis/treatment-follow-up.html)
- `gpt352VenomS2k` · [DGAKI et al. · S2k Hymenoptera venom allergy (Abstract, PMID 37854067)](https://pubmed.ncbi.nlm.nih.gov/37854067/)
- `gpt352Zoster` · [DermNet · Herpes zoster. Shingles](https://dermnetnz.org/topics/herpes-zoster)
- `le` · [BAD · Guidelines for the management of people with cutaneous lupus erythematosus (2021)](https://academic.oup.com/bjd/article/185/6/1112/6599926?login=false)
- `mel` · [NCI · Melanoma Treatment (PDQ), health professional version](https://www.cancer.gov/types/skin/hp/melanoma-treatment-pdq)
- `msdVers` · [MSD Manual Professional · Tinea Versicolor](https://www.msdmanuals.com/professional/dermatologic-disorders/fungal-skin-infections/tinea-versicolor)
- `onych` · [AFP · Onychomycosis: Rapid Evidence Review (2021)](https://www.aafp.org/afp/2021/1000/p359)
- `oral-ad` · [DermNet · Atopic dermatitis](https://dermnetnz.org/topics/atopic-dermatitis)
- `oral-ak` · [DermNet · Actinic keratosis](https://dermnetnz.org/topics/actinic-keratosis)
- `oral-ana` · [DermNet · Anaphylaxis](https://dermnetnz.org/topics/anaphylaxis)
- `oral-ddg` · [DDG · S2k 013-071 · April 2026](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-071l_S2k_Diagnostik-Therapie-Pemphigus-vulgaris-foliacea-komp.pdf)
- `oral-drug` · [DermNet · Drug hypersensitivity syndrome](https://dermnetnz.org/topics/drug-hypersensitivity-syndrome)
- `oral-hs` · [DermNet · Hidradenitis suppurativa](https://dermnetnz.org/topics/hidradenitis-suppurativa)
- `oral-le` · [DermNet · Cutaneous lupus erythematosus](https://dermnetnz.org/topics/cutaneous-lupus-erythematosus)
- `oral-mel` · [DermNet · Melanoma](https://dermnetnz.org/topics/melanoma)
- `oral-onych` · [DermNet · Fungal nail infections](https://dermnetnz.org/topics/fungal-nail-infections)
- `oral-pso` · [DermNet · Psoriasis](https://dermnetnz.org/topics/psoriasis)
- `oral-pv` · [DermNet · Pemphigus vulgaris](https://dermnetnz.org/topics/pemphigus-vulgaris)
- `oral-scc` · [DermNet · Cutaneous squamous cell carcinoma](https://dermnetnz.org/topics/cutaneous-squamous-cell-carcinoma)
- `oral-syph` · [DermNet · Syphilis](https://dermnetnz.org/topics/syphilis)
- `pso` · [AFP · Psoriasis: Recognition and Management Strategies (2023)](https://www.aafp.org/afp/2023/1200/psoriasis)
- `pv` · [MSD Professional · Pemphigus Vulgaris](https://www.msdmanuals.com/professional/dermatologic-disorders/bullous-diseases/pemphigus-vulgaris)
- `qaV3AD` · [AWMF 013-027 · S3 Atopische Dermatitis (2023)](https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-027l_S3_Atopische-Dermatitis-AD-Neurodermitis-atopisches-Ekzem_2023-07_1_01.pdf)
- `qaV3AK` · [Kandolf et al. · European consensus guideline on actinic keratoses (2024)](https://cris.maastrichtuniversity.nl/ws/portalfiles/portal/192294163/Mosterd-2024-European-consensus-based-interdisciplinary-guideline.pdf)
- `qaV3Agep` · [DermNet · Acute generalised exanthematous pustulosis (AGEP): Treatment, Images, and Causes](https://dermnetnz.org/topics/acute-generalised-exanthematous-pustulosis)
- `qaV3Blood` · [DermNet · Subungual haemorrhage](https://dermnetnz.org/topics/subungual-haemorrhage)
- `qaV3British` · [BAD · Management of adults with basal cell carcinoma (2021)](https://academic.oup.com/bjd/article/185/5/899/6599942)
- `qaV3Contact` · [DermNet · Contact dermatitis](https://dermnetnz.org/topics/contact-dermatitis)
- `qaV3DIF` · [DermNet · Direct immunofluorescence](https://dermnetnz.org/topics/direct-immunofluorescence)
- `qaV3Eczema` · [DermNet · Eczema pathology](https://dermnetnz.org/topics/eczema-pathology)
- `qaV3Fulm` · [DermNet · Acne fulminans: Overview, Symptoms, and Treatment – DermNet](https://dermnetnz.org/topics/acne-fulminans)
- `qaV3Guttate` · [DermNet · Guttate psoriasis](https://dermnetnz.org/topics/guttate-psoriasis)
- `qaV3Lymph` · [DermNet · Lymph node surgery for melanoma](https://dermnetnz.org/topics/lymph-node-surgery-for-melanoma)
- `qaV3Mast` · [DermNet · Maculopapular cutaneous mastocytosis. Urticaria pigmentosa](https://dermnetnz.org/topics/maculopapular-cutaneous-mastocytosis)
- `qaV3Meas` · [DermNet · Measles (morbilli)](https://dermnetnz.org/topics/measles)
- `qaV3Nodes` · [NCI · MSLT-II nodal surveillance (2017)](https://www.cancer.gov/news-events/cancer-currents-blog/2017/lymph-node-surgery-melanoma)
- `qaV3Psa` · [DermNet · Psoriatic arthritis](https://dermnetnz.org/topics/psoriatic-arthritis)
- `qaV3Rosa` · [DermNet · Rosacea: Symptoms, Causes, and Management](https://dermnetnz.org/topics/rosacea)
- `qaV3SCCPath` · [DermNet · Squamous cell carcinoma pathology](https://dermnetnz.org/topics/squamous-cell-carcinoma-pathology)
- `qaV3SCLE` · [DermNet · Subacute cutaneous lupus erythematosus](https://dermnetnz.org/topics/subacute-cutaneous-lupus-erythematosus)
- `qaV3SSSS` · [DermNet · Staphylococcal Scalded Skin Syndrome (SSSS)](https://dermnetnz.org/topics/staphylococcal-scalded-skin-syndrome)
- `qaV3Scald` · [MSD Manual Professional · Staphylococcal scalded skin syndrome](https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/staphylococcal-scalded-skin-syndrome)
- `qaV3Scars` · [DermNet · Acne Scarring](https://dermnetnz.org/topics/acne-scarring)
- `qaV3Stage` · [Cancer Research UK · TNM staging for melanoma](https://www.cancerresearchuk.org/about-cancer/melanoma/stages-types/tnm-staging)
- `qaV3Ten` · [DermNet · Stevens Johnson Syndrome / Toxic Epidermal Necrolysis. SJS/TEN](https://dermnetnz.org/topics/stevens-johnson-syndrome-toxic-epidermal-necrolysis)
- `qaV3Urt` · [DermNet · Urticaria (Hives): a complete overview](https://dermnetnz.org/topics/urticaria-an-overview)
- `qaV3Verr` · [DermNet · Carcinoma cuniculatum](https://dermnetnz.org/topics/carcinoma-cuniculatum)
- `qaV3Vers` · [DermNet · Pityriasis versicolor. Tinea versicolor](https://dermnetnz.org/topics/pityriasis-versicolor)
- `syph` · [CDC · Syphilis, STI Treatment Guidelines (US)](https://www.cdc.gov/std/treatment-guidelines/syphilis.htm)
