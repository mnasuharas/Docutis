/* ENTWURF — ÄRZTLICHE PRÜFUNG ERFORDERLICH. Deutsche Fassung, nicht ärztlich geprüft. */
(function (root) {
  "use strict";
  (root.DDX_I18N = root.DDX_I18N || {}).de = {
    ui: {
      title: "Differenzialdiagnose-Trainer", tagline: "Warum ähnelt diese Läsion einer anderen Diagnose, und welche Befunde helfen bei der Unterscheidung?",
      prototype: "Forschungsprototyp v0.1", draftLocal: "Entwurf – ärztliche Prüfung erforderlich.",
      disclaimer: "Nur zu Ausbildungszwecken. Kein Diagnoseinstrument und kein Ersatz für ärztliches Urteil, Histopathologie oder aktuelle Leitlinien.",
      sessionOnly: "Der Fortschritt besteht nur in diesem Tab und geht beim Schließen oder Neuladen verloren.",
      language: "Sprache", mode: "Lernmodus", difficulty: "Schwierigkeit", group: "Diagnosegruppe", allLevels: "Alle Stufen", allGroups: "Alle Gruppen",
      level1: "Grundlagen", level2: "Fortgeschritten", level3: "Anspruchsvoll", start: "Sitzung starten", available: "{n} passende Übungen", none: "Zu dieser Auswahl gibt es keine Übung. Bitte einen Filter erweitern.",
      modeA: "Direkter Vergleich", modeAd: "Zwei anonymisierte Läsionen. Finden Sie die gesuchte Diagnose.",
      modeB: "Entscheidendes Merkmal finden", modeBd: "Wählen Sie den dokumentierten Befund, der am meisten weiterhilft.",
      modeC: "Geführter Vergleich", modeCd: "Legen Sie sich auf einen ersten Eindruck fest und gehen Sie dann den vollständigen Vergleich durch.",
      modeD: "Diagnostische Unsicherheit", modeDd: "Entscheiden Sie, ob die Bilder überhaupt eine Diagnose tragen.",
      exit: "Sitzung beenden", progress: "Übung {i} von {n}", caseA: "Fall A", caseB: "Fall B", dermoscopy: "Dermatoskopie", clinical: "Klinisches Foto",
      imageAlt: "{case}, {modality}, Diagnose verdeckt", imageAltDone: "{case}, {modality}, dokumentierte Diagnose: {dx}", imageError: "Dieses Bild konnte nicht geladen werden.",
      zoomIn: "Vergrößern", zoomOut: "Verkleinern", reset: "Ansicht zurücksetzen", enlarge: "Großansicht", close: "Schließen", switchTo: "Zu {case} wechseln", showCase: "Fall anzeigen",
      viewerHelp: "Zoom mit + und −, Verschieben mit den Pfeiltasten, Zurücksetzen mit 0. Nach dem Vergrößern lässt sich das Bild ziehen.",
      letterNote: "Ein in das Bild gedruckter Buchstabe stammt aus der Originalabbildung. Er hat nichts mit Fall A oder Fall B zu tun.",
      arrowNote: "Die farbigen Pfeile stammen in beiden Bildern von den Autoren der Quelle. Es sind keine Docutis-Markierungen.",
      qA: "Bei welchem Fall ist „{dx}“ dokumentiert?", qB: "Ein Fall ist als „{dx1}“ dokumentiert, der andere als „{dx2}“. Welcher Befund hilft bei diesen beiden Bildern am meisten?",
      qC: "Erster Eindruck: Bei welchem Fall ist „{dx}“ dokumentiert?", qD: "„{dx1}“ oder „{dx2}“: Was geben diese Bilder her?",
      optA: "Fall A", optB: "Fall B", optUnsure: "Anhand dieser Bilder nicht zu entscheiden", optDA: "Bei Fall A ist „{dx}“ wahrscheinlicher", optDB: "Bei Fall B ist „{dx}“ wahrscheinlicher", optDU: "Diese Bilder allein erlauben keine verlässliche Unterscheidung",
      confidence: "Wie sicher sind Sie?", low: "Wenig", medium: "Mäßig", high: "Sehr", check: "Antwort prüfen", needBoth: "Bitte zuerst eine Antwort und die Sicherheit angeben.",
      correct: "Deckt sich mit den dokumentierten Befunden", incorrect: "Deckt sich nicht mit den dokumentierten Befunden", cautious: "Eine zurückhaltende Antwort",
      cautiousText: "Zurückhaltung ist in der Praxis vertretbar. Bei diesen beiden Bildern spricht ein dokumentierter Befund aber für eine Seite.",
      overcall: "Mehr Sicherheit, als die Bilder hergeben", overcallHit: "Ihre Wahl entspricht der dokumentierten Diagnose. Die dokumentierten Befunde tragen diesen Schluss jedoch nicht.", overcallMiss: "Ihre Wahl entspricht nicht der dokumentierten Diagnose. Eine verlässliche Trennung ist anhand der dokumentierten Befunde nicht möglich.",
      impression: "Erster Eindruck festgehalten", impressionText: "Der geführte Vergleich wird nicht gewertet. Gleichen Sie Ihren Eindruck mit den folgenden Befunden ab.",
      yourAnswer: "Ihre Antwort", recorded: "Dokumentierte Diagnose", highWrong: "Sie waren sehr sicher. Gerade solche Fehler lohnen eine zweite Betrachtung.",
      whyOptions: "Warum die einzelnen Antworten passen oder nicht", best: "Am hilfreichsten", notBest: "Weniger hilfreich",
      compare: "Geführter Vergleich", whySimilar: "Warum sich die Läsionen ähneln", shared: "Gemeinsame Befunde", differences: "Unterschiede in diesen beiden Bildern", clue: "Hilfreichster dokumentierter Befund", noClue: "Kein dokumentierter Befund trennt diese beiden Bilder verlässlich.",
      misleading: "Möglicherweise irreführend", trap: "Häufiger Denkfehler", uncertainty: "Verbleibende Unsicherheit", limits: "Grenzen dieser Bilder", takeHome: "Merksatz",
      general: "Allgemeines Wissen aus der Literatur", generalNote: "Dieser Abschnitt beschreibt die Krankheitsbilder allgemein, nicht die Befunde dieser beiden Fälle.",
      evidence: "Evidenz und Bildquelle", references: "Literatur", caseId: "Fall-ID", pairId: "Vergleichs-ID", site: "Lokalisation", verification: "Diagnosesicherung", sourceNote: "Originalwortlaut (Englisch)", licence: "Lizenz", source: "Quelle", changes: "Bildbearbeitung", review: "Status der ärztlichen Prüfung", notReviewed: "Nicht ärztlich geprüft", objective: "Lernziel",
      next: "Nächste Übung", finish: "Zur Auswertung", summary: "Auswertung der Sitzung", sumDone: "Beantwortet", sumCorrect: "Durch Befunde gestützt", sumCautious: "Zurückhaltend", sumReview: "Zu wiederholen", sumHigh: "Nicht zutreffend trotz hoher Sicherheit", sumUnscored: "Nicht gewertete Eindrücke",
      sumNote: "Die Zahlen beziehen sich nur auf diese Sitzung. Sie sind kein Maß für fachliche Kompetenz.", repeat: "{n} Übungen wiederholen", newSession: "Neue Sitzung", item: "Übung", result: "Ergebnis", conf: "Sicherheit", allClear: "In dieser Sitzung gibt es nichts zu wiederholen.",
      tierLesion: "Histopathologie in der Originalpublikation für diese Läsion berichtet", tierStudy: "Histopathologie für die Studie insgesamt angegeben, nicht für dieses einzelne Bild", tierDataset: "Histopathologie in den Metadaten des Datensatzes vermerkt; Befund und Schnitte liegen nicht vor", tierLabel: "Nur Diagnoseangabe der Quelle; keine Histopathologie dokumentiert", tierUnspecified: "Histopathologie genannt, Quelle nicht nachvollziehbar",
      creditLater: "Bildnachweise und Lizenzen erscheinen zusammen mit der Antwort.", answered: "Beantwortet", chosen: "Ihre Wahl", modality: "Modalität", skip: "Zum Inhalt springen",
      translation: "Deutsche Fassung ohne ärztliche Prüfung. Im Zweifel gilt der englische Quelltext."
    },
    groups: {
      "mel-nevus": "Melanom vs. melanozytärer Nävus", "mel-sk": "Melanom vs. seborrhoische Keratose", "bcc-mel": "Pigmentiertes BZK vs. Melanom", "lm-lentigo": "Lentigo maligna / Melanoma in situ vs. Lentigo", "lm-pak": "Lentigo maligna vs. pigmentierte aktinische Keratose",
      "df-nevus": "Dermatofibrom vs. melanozytärer Nävus", "bcc-sgh": "BZK vs. Talgdrüsenhyperplasie", "mel-pink-bcc": "Amelanotisches Melanom vs. BZK", "scc-ka": "PEK vs. Keratoakanthom", "ak-scc": "Aktinische Keratose vs. PEK", "vasc-mel": "Vaskuläre Läsion vs. Melanom",
      "nail-blood": "Subunguale Blutung vs. Nagelmelanom", "nail-band": "Nagelmatrixnävus vs. subunguales Melanoma in situ", "acral": "Akraler Nävus vs. akrales Melanoma in situ", "bcc-tb": "BZK vs. Trichoblastom"
    },
    sites: {
      "case-g25-01": "Rechter Oberschenkel", "case-g25-02": "Rechter Unterschenkel", "case-m20261224-17": "Rücken", "case-m20261224-18": "Rücken", "case-b20261203-10": "Obere Extremität", "case-b20261203-12": "Rücken",
      "case-d20261224-13": "Kopf-Hals-Bereich", "case-d20261224-14": "Kopf-Hals-Bereich", "case-s20261204-01": "Rücken", "case-s20261204-02": "Vorderer Rumpf", "case-b20261203-07": "Rücken", "case-b20261203-09": "Rücken",
      "case-g25-05": "Gesicht, periorbital", "case-g25-06": "Gesicht, Oberlid", "case-g30-01": "Gesicht, Wange unterhalb des Auges", "case-m20261224-21": "Kopf-Hals-Bereich", "case-m20261224-22": "Kopf-Hals-Bereich", "case-b20261203-22": "Untere Extremität", "case-b20261203-14": "Untere Extremität",
      "case-bcc-nodular-dermoscopy": "Nicht angegeben", "case-g21-08": "Brust", "case-g25-03": "Kopfhaut, Vertex", "case-x20261203-09": "Kopf-Hals-Bereich", "case-b20261203-15": "Obere Extremität", "case-g18-16": "Nicht angegeben", "case-x20261203-06": "Kopf-Hals-Bereich", "case-x20261203-01": "Kopf-Hals-Bereich",
      "case-b20261203-16": "Untere Extremität", "case-b20261203-19": "Kopf-Hals-Bereich", "case-d20261224-09": "Vorderer Rumpf", "case-d20261224-10": "Nicht angegeben", "case-g26-07": "Großzehe, Nagelorgan", "case-g27-06": "Nagelorgan, Finger oder Zehe nicht angegeben", "case-b20261203-01": "Nagelorgan", "case-g27-05": "Fingernagel",
      "case-g26-03": "Fußsohle", "case-g26-02": "Ferse, Fußsohle", "case-b20261203-03": "Nasenflügel", "case-b20261203-02": "Nasenflügel"
    },
    dx: {
      "case-g25-01": "Melanoma in situ", "case-g25-02": "Lentiginöser melanozytärer Nävus mit zytologischer Atypie", "case-m20261224-17": "Melanoma in situ", "case-m20261224-18": "Atypischer melanozytärer Nävus", "case-b20261203-10": "Melanom, Subtyp nicht angegeben", "case-b20261203-12": "Melanozytärer Nävus",
      "case-d20261224-13": "Kutanes Melanom", "case-d20261224-14": "Seborrhoische Keratose", "case-s20261204-01": "Kutanes Melanom", "case-s20261204-02": "Seborrhoische Keratose", "case-b20261203-07": "Basalzellkarzinom", "case-b20261203-09": "Melanom, Subtyp nicht angegeben",
      "case-g25-05": "Lentigo maligna (Melanoma in situ)", "case-g25-06": "Lentigo solaris", "case-g30-01": "Pigmentierte aktinische Keratose", "case-m20261224-21": "Melanoma in situ", "case-m20261224-22": "Lentigo, Typ nicht angegeben", "case-b20261203-22": "Dermatofibrom", "case-b20261203-14": "Melanozytärer Nävus",
      "case-bcc-nodular-dermoscopy": "Noduläres Basalzellkarzinom", "case-g21-08": "Talgdrüsenhyperplasie", "case-g25-03": "Noduläres Melanom, amelanotisch", "case-x20261203-09": "Basalzellkarzinom", "case-b20261203-15": "Kutanes Plattenepithelkarzinom, Subtyp nicht angegeben", "case-g18-16": "Keratoakanthom",
      "case-x20261203-06": "Plattenepithelkarzinom", "case-x20261203-01": "Aktinische Keratose", "case-b20261203-16": "Kutanes Plattenepithelkarzinom, Subtyp nicht angegeben", "case-b20261203-19": "Aktinische Keratose", "case-d20261224-09": "Kutanes Melanom", "case-d20261224-10": "Angiokeratom",
      "case-g26-07": "Melanom des Nagelorgans", "case-g27-06": "Subunguale Blutung", "case-b20261203-01": "Subunguales Melanoma in situ", "case-g27-05": "Nagelmatrixnävus", "case-g26-03": "Akrolentiginöses Melanoma in situ", "case-g26-02": "Akraler melanozytärer Nävus", "case-b20261203-03": "Nodulär-infiltratives Basalzellkarzinom", "case-b20261203-02": "Trichoblastom"
    },
    pairs: {
      "ddx-001": {
        objective: "Erkennen, wann ein atypisches Pigmentnetz die Diagnose nicht entscheidet.",
        whySimilar: "Beide sind kleine braune Flecken am Bein. Die Autoren bezeichnen das Pigmentnetz in beiden Fällen als atypisch.",
        shared: ["Unregelmäßiges braunes Netz, zum Zentrum hin dunkler und dicker", "Unregelmäßige Begrenzung"],
        target: ["Einzelne kleine dunkle Punkte im dunkleren Zentrum", "Abgesetzter brauner Anteil an einer Seite"],
        other: ["Gleichartiges Netz ohne dokumentierte dunkle Punkte", "Luftblasen und Haare verdecken Teile des Netzes"],
        misleading: ["Die zentralen Punkte sind spärlich und nur wahrscheinlich vorhanden. Eine Regel lässt sich daraus nicht ableiten."],
        trap: "Das atypische Netz als Melanombeweis lesen oder nach einem gutartigen Befund die nächste Läsion verharmlosen.",
        uncertainty: "Nicht die Dermatoskopie, sondern die Histopathologie hat diese beiden Läsionen unterschieden. Beide wurden exzidiert.",
        limits: "Zwei Einzelaufnahmen aus einer Publikation, geringe Auflösung, keine Verlaufsbilder.",
        takeHome: "Ein atypisches Netz rechtfertigt die histologische Klärung. Das Ergebnis sagt es nicht voraus.",
        general: "In einer Studie mit 1285 flachen pigmentierten Läsionen war ein atypisches Netz mit dem Melanoma in situ assoziiert. Im Vergleich allein mit exzidierten Nävi blieben unregelmäßige hyperpigmentierte Areale und betonte Hautfurchen als starke Hinweise übrig."
      },
      "ddx-002": {
        objective: "Bemerken, wenn die auffälligere Läsion die Diagnose an sich zieht.",
        whySimilar: "Beide sind dunkelbraune Läsionen am Rücken mit helleren Anteilen am Rand.",
        shared: ["Dunkelbrauner Grundton", "Hellere Areale in der Peripherie"],
        target: ["Große ovale Läsion, die zum Rand hin rötlich-braun ausläuft", "Feine helle Linien im Zentrum und ein gelblich-brauner Anteil links unten"],
        other: ["Schmale Läsion mit kantiger Begrenzung", "Mehrere dunkle Areale fließen exzentrisch zusammen, an beiden Enden hellere Zonen"],
        misleading: ["Der Nävus zeigt den stärkeren Kontrast und die kantigere Begrenzung."],
        trap: "Annehmen, dass das bedrohlichere Bild das Melanom sein muss.",
        uncertainty: "Dokumentiert sind Unterschiede in Form und Farbe. Keiner davon ist für dieses Paar ein validiertes Unterscheidungsmerkmal.",
        limits: "Nur Dermatoskopie. Es fehlen klinische Übersicht, Verlauf und der Vergleich mit den übrigen Nävi.",
        takeHome: "Wenn keines der Bilder die Diagnose erklärt, sollte man das aussprechen und das Fehlende einholen: Kontext, Vergleichsläsionen oder Gewebe.",
        general: "Die europäische Leitlinie fordert bei Melanomverdacht immer eine histopathologische Untersuchung. Bei Hochrisikopatienten kann die sequenzielle digitale Dermatoskopie die Früherkennung verbessern."
      },
      "ddx-003": {
        objective: "Nicht nur das braune Pigment, sondern auch rosa Anteile und Übergänge beurteilen.",
        whySimilar: "Beide zeigen zartes hellbraunes Pigment ohne durchgehend scharfe Begrenzung.",
        shared: ["Braunes Pigment, zumindest teilweise unscharf auslaufend"],
        target: ["Diffuse rosa Areale mit fleckigem braunem Pigment", "Unscharfe Übergänge zwischen den Anteilen"],
        other: ["Ein einzelnes gebogenes braunes Band", "Das Band läuft am Rand hellbraun aus"],
        misleading: ["Blasses Pigment wirkt harmlos und kann die tatsächliche Ausdehnung verschleiern.", "Die beiden Aufnahmen haben unterschiedliche Farbstiche."],
        clue: "Diffuse rosa Areale mit fleckigem braunem Pigment gegenüber einem einzelnen, gleichmäßig auslaufenden Band.",
        trap: "Wenig Pigment mit geringem Risiko gleichsetzen.",
        uncertainty: "Rosa ist unspezifisch und kommt auch bei Entzündung oder Irritation vor.",
        limits: "Unterschiedliche Lokalisation und Beleuchtung. Subtyp und Tumordicke des Melanoms sind nicht dokumentiert.",
        takeHome: "Bei pigmentarmen Läsionen verdient der rosa Anteil dieselbe Aufmerksamkeit wie der braune.",
        general: "Bei Melanomen ohne nennenswertes Pigment ist die Dermatoskopie weniger treffsicher als bei stärker pigmentierten. In einer großen multizentrischen Studie zählten unregelmäßig geformte Depigmentierung, mehrere Farben und ein zentral betontes Gefäßmuster zu den positiven Prädiktoren.",
        options: [
          ["Diffuse rosa Areale mit fleckigem braunem Pigment", "Nur in einem Bild dokumentiert. Der Befund beschreibt eine gemischte, unscharf begrenzte Läsion und hilft hier am meisten."],
          ["Unscharf auslaufendes braunes Pigment", "In beiden Bildern dokumentiert und deshalb zur Trennung ungeeignet."],
          ["Unregelmäßige Streifen in der Peripherie", "Ein anerkanntes Dermatoskopiekriterium, hier aber in keinem der Bilder dokumentiert."],
          ["Bläulicher Farbstich der Aufnahme", "Das liegt an Licht und Kameraeinstellung, nicht an der Haut."]
        ]
      },
      "ddx-004": {
        objective: "Eine erhabene braune Läsion am behaarten Kopf anhand von Farbvielfalt und Rand hinterfragen.",
        whySimilar: "Beide sind erhabene braune Läsionen in behaarter Haut und werden leicht übersehen oder als seborrhoische Keratose abgetan.",
        shared: ["Erhabene braune Läsion", "Haare überlagern das Bild"],
        target: ["Braune, blaugraue und schwarze Areale nebeneinander", "Unregelmäßiger Rand, dunkle Punkte und getrennte Pigmentflecken in der Umgebung"],
        other: ["Aneinandergrenzende, gleichmäßig braune Areale", "Scharfer Rand und kleine helle Schuppen, kein blaugraues Areal erkennbar"],
        misleading: ["Eine höckerige Oberfläche passt zu einer Keratose, schließt ein Melanom aber nicht aus."],
        clue: "Blaugraue und schwarze Areale bei unregelmäßigem Rand.",
        trap: "Jede erhabene braune Läsion am Kopf als seborrhoische Keratose einordnen.",
        uncertainty: "Fehlendes Blaugrau in einer Aufnahme beweist keine Gutartigkeit.",
        limits: "Haare verdecken Teile beider Läsionen. Die Beleuchtung ist unterschiedlich.",
        takeHome: "Blaugrau und Schwarz in einer vermeintlichen Keratose sprechen gegen eine vorschnelle Entwarnung.",
        general: "Von 134 histologisch gesicherten Melanomen, die einer seborrhoischen Keratose ähnelten, wirkten 17,9 % auch dermatoskopisch wie eine Keratose. In der multivariaten Analyse war nur das blauschwarze Zeichen signifikant mit der richtigen Diagnose assoziiert.",
        options: [
          ["Blaugraue und schwarze Areale bei unregelmäßigem Rand", "In einem Bild dokumentiert und im anderen ausdrücklich nicht erkennbar. Das ist der stärkste dokumentierte Unterschied."],
          ["Erhabene braune Oberfläche", "Bei beiden Läsionen vorhanden."],
          ["Zahlreiche Pseudohornzysten", "Allgemein ein typischer Hinweis auf eine Keratose, hier aber in keinem der Bilder dokumentiert."],
          ["Haare über der Läsion", "Ein Merkmal der Lokalisation, nicht der Läsion. Haare können Strukturen verdecken."]
        ]
      },
      "ddx-005": {
        objective: "Läsionen nicht danach einordnen, wie spektakulär sie aussehen.",
        whySimilar: "Beide sind pigmentierte Läsionen in lichtgeschädigter Haut am Rumpf mit einem dunkelbraunen bis grauen Fokus.",
        shared: ["Dunkelbrauner bis grauer Fokus", "Feine Gefäße in oder um die Läsion"],
        target: ["Asymmetrisches braun-graues Areal mit dunklerem Zentrum", "Zarte hellbraune Pigmentflecken daneben"],
        other: ["Breite, warm-hellbraune, unregelmäßig begrenzte Plaque mit exzentrischer dunkler Ansammlung", "Winzige helle Punkte"],
        misleading: ["Die Keratose ist größer, mehrfarbiger und hat den auffälligeren dunklen Fokus.", "Das Melanom ist klein und unscheinbar."],
        trap: "Die größere und buntere Läsion für das Melanom halten.",
        uncertainty: "Die winzigen hellen Punkte sind beschrieben, aber nicht als Pseudohornzysten bezeichnet. Als Beweis für eine Keratose taugen sie nicht.",
        limits: "Zwei verschiedene Personen und Lokalisationen. Schnitte und Befunde liegen nicht vor.",
        takeHome: "Eine kleine, unscheinbare Läsion kann das Melanom sein, und eine Keratose kann bedrohlich aussehen.",
        general: "Melanome und seborrhoische Keratosen können dermatoskopisch Oberflächenmerkmale teilen. In einer Serie keratoseähnlicher Melanome fanden sich bei 30,5 % komedoartige Öffnungen und bei 22,4 % Pseudohornzysten."
      },
      "ddx-006": {
        objective: "Bei blaugrauen und dunklen Arealen auf die Anordnung achten, nicht nur auf ihr Vorhandensein.",
        whySimilar: "Beide Läsionen am Rücken zeigen mehrere dunkle Areale mit blaugrauen und braunen Tönen.",
        shared: ["Mehrere dunkle Areale mit helleren Zonen dazwischen", "Blaugraue und braune Farbtöne"],
        target: ["Einzeln stehende dunkle, blaugraue bis braune Ansammlungen", "Rosa Gewebe zwischen den Ansammlungen"],
        other: ["Mehrere ungleichmäßige dunkle Areale", "Blaugraue, braune und rosa Töne nebeneinander"],
        misleading: ["Blaugrau kommt in beiden Läsionen vor."],
        clue: "Abgegrenzte blaugraue bis braune Ansammlungen mit rosa Gewebe dazwischen.",
        trap: "Blaugrau mit Melanom gleichsetzen.",
        uncertainty: "Beschrieben sind Ansammlungen. Ovoide Nester oder ahornblattartige Areale werden nicht benannt. Ein BZK-Subtyp ist nicht angegeben.",
        limits: "Einzelaufnahmen. Gefäße sind zu keinem der Bilder beschrieben.",
        takeHome: "Bei blaugrauem Pigment immer nach der Verteilung und nach einem Pigmentnetz fragen.",
        general: "Das klassische Modell für das pigmentierte BZK verlangt das Fehlen eines Pigmentnetzes und mindestens ein positives Merkmal, etwa große blaugraue ovoide Nester, ahornblattartige Areale oder baumartig verzweigte Gefäße. Im Testdatensatz lag die Spezifität gegenüber invasiven Melanomen bei 93 %.",
        options: [
          ["Einzeln stehende dunkle Ansammlungen mit rosa Gewebe dazwischen", "In einem Bild dokumentiert. Das andere zeigt ungleichmäßige dunkle Areale mit mehreren Farbtönen nebeneinander."],
          ["Blaugraue Farbe", "In beiden Bildern dokumentiert. Die Farbe allein entscheidet nicht."],
          ["Speichenradartige Areale", "Eine anerkannte Struktur, hier aber in keinem der Bilder dokumentiert."],
          ["Mehr als ein dunkles Areal", "Beide Läsionen haben mehrere dunkle Areale."]
        ]
      },
      "ddx-007": {
        objective: "Im Gesicht auf Grau um die Follikelöffnungen achten, statt sich auf das Pseudonetz zu verlassen.",
        whySimilar: "Beide sind flache braune Flecken in Augennähe. Follikelöffnungen unterbrechen das Pigment und erzeugen ein Pseudonetz.",
        shared: ["Flacher brauner Fleck in lichtgeschädigter Gesichtshaut", "Pigment, das von hellen Follikelöffnungen unterbrochen wird"],
        target: ["Graue und graubraune Punkte um mehrere Öffnungen, als wahrscheinlich eingestuft", "Pigment auf einer Seite dichter und dunkler"],
        other: ["Orangebraunes Pigment um die Öffnungen", "Keine grauen Punkte erkennbar; feine Gefäße und weiße Schuppung am Rand"],
        misleading: ["Das faziale Pseudonetz findet sich in beiden Läsionen."],
        clue: "Graue Punkte um die Follikelöffnungen.",
        trap: "Sich von einem fazialen Pseudonetz beruhigen lassen.",
        uncertainty: "Die grauen Punkte sind nur stellenweise deutlich. Dass sie im anderen Bild nicht zu sehen sind, schließt eine Lentigo maligna nicht aus.",
        limits: "Die Histopathologie ist für die Studie insgesamt angegeben, nicht für jedes Einzelbild.",
        takeHome: "Grau um die Follikel verlangt genaues Hinsehen und eine niedrige Schwelle zur Biopsie.",
        general: "Eine Serie fazialer Läsionen nannte asymmetrisch pigmentierte Follikelöffnungen, dunkle rhomboidale Strukturen sowie schiefergraue Punkte und Globuli als wichtigste Merkmale der Lentigo maligna. In einer anderen Serie war Grau bei 88,6 % der Lentigo-maligna-Fälle vorhanden.",
        options: [
          ["Graue Punkte um die Follikelöffnungen", "In einem Bild dokumentiert, im anderen nicht erkennbar. Der Befund ist als wahrscheinlich eingestuft."],
          ["Von hellen Follikelöffnungen unterbrochenes Pigment", "Dieses faziale Pseudonetz ist in beiden Bildern vorhanden."],
          ["Dunkle rhomboidale Strukturen", "Allgemein ein wichtiges Kriterium, hier aber in keinem der Bilder dokumentiert."],
          ["Aufgedruckte Skala am Bildrand", "Teil der Aufnahme, kein Hautbefund."]
        ]
      },
      "ddx-008": {
        objective: "Zwei ähnliche Gesichtsläsionen mit Bedacht unterscheiden und die verbleibende Überschneidung akzeptieren.",
        whySimilar: "Beide sind flache braune periorbitale Läsionen mit Pseudonetz in lichtgeschädigter Haut.",
        shared: ["Von Follikelöffnungen unterbrochenes braunes Pigment", "Lichtgeschädigte Gesichtshaut"],
        target: ["Graue und graubraune Punkte um mehrere Öffnungen, als wahrscheinlich eingestuft", "Pigment auf einer Seite dunkler und dichter"],
        other: ["Homogenes braunes retikuläres Pigment, das die Öffnungen ausspart", "Keine grauen Punkte erkennbar; feine Gefäße auf geröteter Haut"],
        misleading: ["Die pigmentierte aktinische Keratose ist eine bekannte Imitatorin der Lentigo maligna. Das gilt in beide Richtungen."],
        clue: "Graue Punkte um Follikel mit einseitiger Verdichtung gegenüber gleichmäßig braunem Pigment, das die Öffnungen ausspart.",
        trap: "Jedes faziale Pseudonetz als Lentigo maligna werten oder bei fehlendem Grau Entwarnung geben.",
        uncertainty: "Beide Diagnosen teilen viele Merkmale. Dieses Bildpaar zeigt eine Konstellation, keine Regel.",
        limits: "Histopathologie auf Studienebene angegeben. Die tastbare Rauigkeit lässt sich am Bild nicht beurteilen.",
        takeHome: "Eine Diagnose zu bevorzugen ist hier vertretbar. Sich allein auf das Bild zu verlassen, ist es nicht.",
        general: "In einem multizentrischen Vergleich sprachen graue Rhomben, nicht erkennbare Follikel und intensive Pigmentierung für eine Lentigo maligna. Weiße Kreise, Schuppung und Rötung sprachen für eine pigmentierte aktinische Keratose. Die Autoren bezeichnen die Genauigkeit der Dermatoskopie bei dieser Frage als begrenzt.",
        options: [
          ["Graue Punkte um Follikel mit einseitig dichterem Pigment", "In einem Bild dokumentiert. Das andere zeigt homogenes braunes Pigment ohne graue Punkte."],
          ["Braunes Pseudonetz", "In beiden Bildern vorhanden und typisch für Gesichtshaut."],
          ["Weiße Kreise", "In der Literatur hilfreich, hier aber in keinem der Bilder dokumentiert."],
          ["Lage in Augennähe", "Beide Läsionen liegen periorbital."]
        ]
      },
      "ddx-009": {
        objective: "Akzeptieren, dass sich ein flacher hellbrauner Fleck anhand eines einzigen Dermatoskopiebildes unter Umständen nicht einordnen lässt.",
        whySimilar: "Beide sind breite hellbraune Flecken im Kopf-Hals-Bereich mit wiederkehrenden hellen Öffnungen.",
        shared: ["Breiter, hellbrauner, flach wirkender Fleck", "Wiederkehrende kleine runde helle Öffnungen"],
        target: ["Geschwungene, recht deutliche Begrenzung um Inseln rosafarbener Haut", "Einzelne etwas dunklere Flecken im unteren Anteil"],
        other: ["Unregelmäßige Begrenzung zwischen kurzen dunklen Haaren", "Keine dunkelgrauen Linien zwischen den Öffnungen"],
        misleading: ["Das gleichmäßige Hellbraun des Melanoma in situ wirkt harmlos."],
        trap: "Einen flachen braunen Fleck am Kopf trotz Zweifel ohne Gewebeprobe als Lentigo bezeichnen.",
        uncertainty: "Die etwas dunkleren Flecken sind diskret. Grau wird beim Melanoma in situ nicht beschrieben, die vertraute Warnfarbe fehlt also.",
        limits: "Nur Dermatoskopie. Der Typ der Lentigo ist in der Quelle nicht angegeben, und das Melanom ist nicht als Lentigo maligna bezeichnet.",
        takeHome: "Fehlende klassische Kriterien schließen ein Melanoma in situ nicht aus.",
        general: "Grau ist bei der Lentigo maligna häufig, aber nicht immer vorhanden. In einer Serie von 201 Fällen fehlte es bei etwa jedem neunten."
      },
      "ddx-010": {
        objective: "Das klassische Muster aus Zentrum und Peripherie am Bein erkennen und seine Grenzen kennen.",
        whySimilar: "Beide sind kleine bräunliche Läsionen am Bein.",
        shared: ["Kleine, annähernd runde Läsion an der unteren Extremität", "Hell- bis mittelbraune Farbe"],
        target: ["Zentrales helles rundes Areal", "Recht gleichmäßiger hellbrauner Hof"],
        other: ["Überwiegend gleichmäßig braunes Zentrum", "Etwas weicher auslaufender Rand"],
        misleading: ["Ein brauner Randsaum kann an eine melanozytäre Läsion denken lassen, wenn man das Zentrum nicht beachtet."],
        clue: "Helles Zentrum mit gleichmäßigem hellbraunem Hof.",
        trap: "Nur die Farbe des Randes und nicht das Zentrum beurteilen.",
        uncertainty: "Ein helles Zentrum ist nicht spezifisch. Auch Narben und Regression können hell erscheinen.",
        limits: "Derbheit und Fitzpatrick-Zeichen lassen sich nur durch Palpation prüfen.",
        takeHome: "Am Bein Zentrum und Peripherie vergleichen und dann palpieren.",
        general: "Bei 412 Dermatofibromen war das Muster aus zentralem weißem Areal und peripherem Pigmentnetz das häufigste, machte aber nur 34,7 % aus. Andere Muster können ein Melanom imitieren.",
        options: [
          ["Helles Zentrum mit gleichmäßigem hellbraunem Hof", "In einem Bild dokumentiert. Die andere Läsion hat ein gleichmäßig braunes Zentrum."],
          ["Braune Farbe", "In beiden Bildern vorhanden."],
          ["Atypisches Pigmentnetz", "In keinem der Bilder dokumentiert."],
          ["Lage an der unteren Extremität", "Beide Läsionen liegen an der unteren Extremität, die Lokalisation hilft also nicht."]
        ]
      },
      "ddx-011": {
        objective: "Bei rosa bis hautfarbenen Papeln Gefäße und Hintergrundstruktur vergleichen.",
        whySimilar: "Beide können als kleine rosa bis hautfarbene Papeln auftreten, und bei beiden können Gefäße sichtbar sein.",
        shared: ["Kein regelmäßiges Pigmentnetz beschrieben", "Rosa bis gelblicher Hintergrund"],
        target: ["Verzweigte, teleangiektatische Gefäße, die über die Läsion ziehen", "Transparent wirkender bis rosa Hintergrund"],
        other: ["Gruppierte gelb-weiße Läppchen", "Mehrere gruppierte Läsionen im Bildfeld"],
        misleading: ["Ein Gefäß an einer Papel macht noch kein BZK."],
        clue: "Verzweigte Gefäße über der Läsion gegenüber gruppierten gelb-weißen Läppchen.",
        trap: "Jede glänzende Papel als BZK oder jede gelbliche Papel als Talgdrüsenhyperplasie bezeichnen.",
        uncertainty: "Für keines der Bilder ist eine Histopathologie dokumentiert. Beide Diagnosen stammen von den Autoren der Quellen.",
        limits: "Die Talgdrüsenhyperplasie liegt linear angeordnet an der Brust, das ist ungewöhnlich. Die Lokalisation des BZK ist nicht angegeben.",
        takeHome: "Erst Gefäße und Hintergrund beschreiben, dann die Papel benennen.",
        general: "Baumartig verzweigte Gefäße fanden sich in einer Studie bei 82,1 % der BZK mit sichtbaren Gefäßen und in einer systematischen Übersicht bei 59 %. Gelblich-weiße läppchenartige Strukturen waren bei allen 31 Personen einer Serie zur Talgdrüsenhyperplasie vorhanden, Kronengefäße bei etwa einem Drittel.",
        options: [
          ["Verzweigte Gefäße über der Läsion", "In einem Bild dokumentiert. Das andere ist durch gelb-weiße Läppchen beschrieben."],
          ["Rosa Hintergrund", "Zu unspezifisch und in gewissem Maß in beiden Bildern vorhanden."],
          ["Blaugraue ovoide Nester", "Typisch für das pigmentierte BZK, hier aber in keinem der Bilder dokumentiert."],
          ["Gelblase am Bildrand", "Ein Artefakt des Kontaktmediums."]
        ]
      },
      "ddx-012": {
        objective: "Die Gefäßmorphologie einer rosa Papel genau beschreiben.",
        whySimilar: "Beide sind rosa, erhabene Läsionen im Kopf-Hals-Bereich mit sichtbaren Gefäßen, kleiner Kruste und ohne braunes Netz.",
        shared: ["Rosa Bildfeld ohne braunes Netz", "Sichtbare Gefäße", "Kleine Kruste"],
        target: ["Feine purpurrote Linien in kurzen unregelmäßigen Bögen", "Verstreute kleine rote Punkte in deren Umgebung"],
        other: ["Auffällige gewundene rote Linien um ein rosa Areal", "Kleine braunrote Kruste"],
        misleading: ["Fehlendes Pigment senkt das Risiko nicht.", "Eine Kruste findet sich in beiden Läsionen."],
        clue: "Feine, kurze, unregelmäßige Gefäße zusammen mit roten Punkten gegenüber großen, auffälligen Gefäßen.",
        trap: "Jede rosa Papel mit Gefäßen als BZK bezeichnen.",
        uncertainty: "Die Gefäße im Melanombild sind fein und bei dieser Auflösung nur als wahrscheinlich einzustufen.",
        limits: "Einzelaufnahmen. Weiße Haare überlagern das Melanombild.",
        takeHome: "Mehrere Gefäßtypen in einer rosa Läsion sind auch ohne Pigment ein Grund zur Biopsie.",
        general: "In einer Studie an exzidierten Läsionen mit Gefäßen hatten baumartig verzweigte Gefäße einen positiven prädiktiven Wert von 94,1 % für das BZK. Beim Melanom waren linear-irreguläre, punktförmige und polymorphe Gefäße am häufigsten.",
        options: [
          ["Feine unregelmäßige Gefäße zusammen mit roten Punkten", "In einem Bild dokumentiert. Das andere zeigt große, auffällig gewundene Gefäße."],
          ["Kleine Kruste", "In beiden Bildern vorhanden."],
          ["Fehlendes braunes Netz", "Trifft auf beide zu und ist kein Grund zur Entwarnung."],
          ["Milchig-rote Globuli", "Ein anerkannter Melanomhinweis, hier aber in keinem der Bilder dokumentiert."]
        ]
      },
      "ddx-013": {
        objective: "Verstehen, warum sich ein kraterförmiger verhornender Knoten anhand eines Fotos nicht sicher einordnen lässt.",
        whySimilar: "Beide sind erhabene Läsionen mit dunklem zentralem Material und rotem oder rosa Randwall.",
        shared: ["Dunkle zentrale Verhornung, Kruste oder Hornpfropf", "Roter bis rosa Rand"],
        target: ["Erhabener dunkler graubrauner Knoten mit dichter Kruste", "Rosa Rand"],
        other: ["Runder roter Knoten, der fast das ganze Bild ausfüllt", "Dunkleres Zentrum, das wie ein Hornpfropf oder Krater wirkt"],
        misleading: ["Ein symmetrischer Krater wirkt überzeugend, beweist aber kein Keratoakanthom."],
        trap: "Auf eine Spontanregression warten, weil die Läsion wie ein Keratoakanthom aussieht.",
        uncertainty: "Die Diagnose Keratoakanthom stammt aus einer Atlastafel ohne zitierten Gewebebefund. Die Wachstumsanamnese ist bei beiden Läsionen unbekannt.",
        limits: "Nur klinische Fotos. Die Atlastafel ist unscharf und detailarm. Eine zweite kleine Läsion im PEK-Bild ist in der Quelle nicht beschrieben.",
        takeHome: "Einen kraterförmigen verhornenden Knoten bis zum histologischen Befund als mögliches PEK behandeln.",
        general: "Dermatoskopisch war zentrales Keratin beim Keratoakanthom häufiger als beim PEK (51,2 % gegenüber 30,0 %), die Merkmale überschnitten sich aber stark. Ob das Keratoakanthom eine eigene Entität oder eine PEK-Variante ist, wird weiter diskutiert. Laut europäischer Leitlinie wird das PEK histopathologisch gesichert."
      },
      "ddx-014": {
        objective: "Eine umschriebene Hornmasse in lichtgeschädigter Haut als Warnzeichen erkennen.",
        whySimilar: "Beide zeigen rosa, lichtgeschädigte Haut im Kopf-Hals-Bereich mit Keratin oder Schuppung.",
        shared: ["Rosa bis roter Hintergrund", "Lichtgeschädigte Haut im Kopf-Hals-Bereich"],
        target: ["Zentrale gelb-weiße Hornmasse", "Umgebende rosa Haut mit feinen roten Linien"],
        other: ["Diffuse Rosafärbung mit feiner heller Schuppung", "Einzelne kleine rote Punkte, keine dicke zentrale Kruste"],
        misleading: ["Eine Rötung ist in beiden Läsionen vorhanden."],
        clue: "Umschriebene zentrale Hornmasse gegenüber feiner, diffuser Schuppung.",
        trap: "Eine keratotische Läsion als dicke aktinische Keratose hinnehmen, ohne die Basis zu untersuchen.",
        uncertainty: "Auch eine hypertrophe aktinische Keratose kann dick verhornt sein. Keratin beweist keine Invasion.",
        limits: "Druckschmerz, Induration und Wachstum sind nicht dokumentiert.",
        takeHome: "Umschriebenes dickes Keratin auf roter Basis muss palpiert werden. Die Schwelle zur Biopsie ist niedrig.",
        general: "In einer Serie fazialer Läsionen waren eine zentrale Hornmasse, weiße strukturlose Areale, Haarnadel- oder linear-irreguläre Gefäße und Ulzeration mit dem invasiven PEK assoziiert, ein rotes Pseudonetz mit der aktinischen Keratose. Gegenüber aktinischer Keratose und Morbus Bowen hatte Keratin für PEK oder Keratoakanthom einen positiven prädiktiven Wert von nur 50 %.",
        options: [
          ["Umschriebene zentrale Hornmasse", "In einem Bild dokumentiert. Zum anderen ist ausdrücklich vermerkt, dass keine dicke zentrale Kruste sichtbar ist."],
          ["Rosa Hintergrund", "In beiden Bildern vorhanden."],
          ["Weiße Kreise", "In der Literatur ein spezifischer Hinweis, hier aber in keinem der Bilder dokumentiert."],
          ["Lichtgeschädigte Umgebungshaut", "Beiden Läsionen gemeinsam."]
        ]
      },
      "ddx-015": {
        objective: "Erkennen, dass Schuppung auf einem rosa Areal nichts darüber aussagt, ob ein Tumor invasiv wächst.",
        whySimilar: "Beide zeigen unregelmäßige weiße Schuppung auf einem rosa Areal.",
        shared: ["Weiße Schuppung", "Darunterliegendes rosa Areal"],
        target: ["Unregelmäßige weiße Schuppen auf einem breiten rosa Areal"],
        other: ["Unregelmäßig verzweigte Linien weißlicher Schuppung auf dem rosa Areal"],
        misleading: ["Die Menge der Schuppen wird leicht mit dem Ausmaß der Invasion verwechselt."],
        trap: "Eine flache schuppende Läsion als aktinische Keratose einordnen, ohne Verlauf, Basis und Therapieansprechen zu berücksichtigen.",
        uncertainty: "Die dokumentierten Befunde sind nahezu gleich. Die Form der Schuppung ist kein validiertes Unterscheidungsmerkmal.",
        limits: "Unterschiedliche Lokalisation. Subtyp und Invasionstiefe des PEK sind nicht dokumentiert. Schuppen verdecken darunterliegende Gefäße.",
        takeHome: "Verdeckt Schuppung die Basis, ist das Bild unvollständig: palpieren, Schuppen gegebenenfalls ablösen und eine Biopsie erwägen.",
        general: "Aktinische Keratose, intraepidermales Karzinom und invasives PEK wurden als Progressionsmodell mit überlappenden dermatoskopischen Merkmalen beschrieben. Laut europäischer Leitlinie wird das invasive PEK histopathologisch gesichert."
      },
      "ddx-016": {
        objective: "Scharf begrenzte dunkle Lakunen von einem Gemisch aus Schwarz, Blau und Rot unterscheiden.",
        whySimilar: "Beide enthalten schwarze und blaue Töne und wirken auf den ersten Blick sehr dunkel.",
        shared: ["Schwarze und blaue Farbtöne", "Rote oder rosa Areale in oder neben der Läsion"],
        target: ["Schwarzer bis blaugrauer Knoten mit roten Arealen und weißlichen Streifen", "Dunkler verkrusteter Rand und frisches Blut"],
        other: ["Mehrere runde, scharf begrenzte schwarze Areale in einer blauvioletten Läsion", "Kein braunes Netz"],
        misleading: ["Schwarz kann von Blut oder von Melanin stammen.", "Blutungen kommen bei vaskulären Läsionen ebenso vor wie beim Melanom."],
        clue: "Mehrere runde, scharf begrenzte dunkle Areale auf blauviolettem Grund.",
        trap: "Einen schwarzen blutenden Knoten als thrombosierte Gefäßläsion erklären.",
        uncertainty: "Die Diagnose Angiokeratom ist in der Quelle nicht histologisch gesichert.",
        limits: "Dieses Paar enthält kein als thrombosiertes Angiom bezeichnetes Bild. Die Lokalisation des Angiokeratoms ist nicht angegeben.",
        takeHome: "Eine vaskuläre Läsion nur diagnostizieren, wenn die Lakunen durchgehend klar erkennbar sind. Sonst histologisch klären.",
        general: "In einer Studie mit 256 Läsionen hatten dunkle Lakunen für das solitäre Angiokeratom eine Sensitivität von 93,8 % und eine Spezifität von 99,1 %. Bei den 32 untersuchten Melanomen kamen sie nicht vor.",
        options: [
          ["Mehrere runde, scharf begrenzte dunkle Areale", "In einem Bild dokumentiert. Sie entsprechen der Beschreibung dunkler Lakunen in der Literatur."],
          ["Schwarze und blaue Farbtöne", "In beiden Bildern vorhanden."],
          ["Atypisches Pigmentnetz", "In keinem der Bilder dokumentiert."],
          ["Skalenstriche am Rand", "Teil des Geräts, nicht der Läsion."]
        ]
      },
      "ddx-017": {
        objective: "Am Nagel einen rundlichen Blutfleck von längs verlaufenden Pigmentbändern unterscheiden.",
        whySimilar: "Beide Nägel sind dunkel verfärbt, und die Nagelplatte ist geschädigt.",
        shared: ["Dunkle Verfärbung des Nagels", "Geschädigte Nageloberfläche oder Nagelplatte"],
        target: ["Gelbbraune bis dunkelbraune Längsbänder unterschiedlicher Breite und Farbe", "Zentraler Spalt mit weißer Schuppung und schwarzbraunen Punkten"],
        other: ["Homogenes schwarzes bis dunkelrotes Areal", "Rundliche rote bis rotschwarze Globuli am Rand und rote Streifen am distalen Ende"],
        misleading: ["Linien innerhalb des Blutflecks gehören zur Struktur der Nagelplatte und sind kein Pigmentband.", "Blut schließt einen darunterliegenden Tumor nicht aus."],
        clue: "Längsbänder unterschiedlicher Breite und Farbe gegenüber einem homogenen rotschwarzen Areal mit Globuli am Rand.",
        trap: "Sich von Blut beruhigen lassen, ohne das Herauswachsen zu kontrollieren.",
        uncertainty: "Für keinen der Nägel ist eine Histopathologie dokumentiert. Zur Blutung gibt die Quelle keinen Verlauf an.",
        limits: "Verschiedene Finger oder Zehen und verschiedene Quellen. Ein Einzelbild kann das Herauswachsen nicht zeigen.",
        takeHome: "Vermutetes Blut fotografisch dokumentieren und kontrollieren, bis es herausgewachsen ist. Bleibt es bestehen, weiter abklären.",
        general: "In einer Studie fanden sich unregelmäßige Längsbänder bei 81 % der Nagelmelanome und bei keiner subungualen Blutung. 92 % der Blutungen zeigten ein homogenes Muster, 42 % Globuli.",
        options: [
          ["Längsbänder unterschiedlicher Breite und Farbe", "In einem Bild dokumentiert. Zum anderen ist vermerkt, dass kein Band aus braunen Linien vorliegt."],
          ["Dunkle Verfärbung des Nagels", "Bei beiden Nägeln vorhanden."],
          ["Schädigung der Nagelplatte", "In beiden Bildern zu sehen und sowohl nach Trauma als auch bei einem Tumor möglich."],
          ["Luftblasen im Bild", "Ein Artefakt des Kontaktmediums."]
        ]
      },
      "ddx-018": {
        objective: "Bei jedem pigmentierten Nagelband die periunguale Haut mitbeurteilen.",
        whySimilar: "Beide zeigen braunes Pigment am Nagelorgan.",
        shared: ["Braunes längs verlaufendes Pigment in der Nagelplatte"],
        target: ["Ungleichmäßiges hell- und dunkelbraunes Pigment am proximalen Nagelwall", "Pigment des Nagelwalls geht in das Pigment der Nagelplatte über"],
        other: ["Schmales Band aus dünnen, parallelen Linien mit gleichmäßigem Abstand", "Kein Pigment am Nagelwall erkennbar; Nagelplatte intakt"],
        misleading: ["Ein schmales regelmäßiges Band ist beruhigend, aber keine Garantie."],
        clue: "Ungleichmäßiges Pigment am Nagelwall, das sich in die Nagelplatte fortsetzt.",
        trap: "Nur die Nagelplatte untersuchen und die umgebende Haut übersehen.",
        uncertainty: "Pigment am Nagelwall kommt auch bei gutartigen Veränderungen vor. Im anderen Bild ist die Peripherie unscharf.",
        limits: "Das Melanombild ist sehr klein. Die Aufnahmen zeigen unterschiedliche Abschnitte des Nagelorgans.",
        takeHome: "Nagelwall, Hyponychium und Nagelplatte immer gemeinsam untersuchen.",
        general: "Als verdächtige Merkmale des frühen Nagelmelanoms sind unregelmäßige Linien auf braunem Grund, das Mikro-Hutchinson-Zeichen, ein breites Band und eine dreieckige Pigmentierung beschrieben. In einer Verlaufsstudie blieben Läsionen mit intermediären Befunden eine Grauzone.",
        options: [
          ["Ungleichmäßiges Pigment am Nagelwall", "In einem Bild dokumentiert. Im anderen ist kein Pigment am Nagelwall erkennbar."],
          ["Braunes Pigment in der Nagelplatte", "In beiden Bildern vorhanden."],
          ["Zerstörung der Nagelplatte", "In keinem dieser Bilder dokumentiert."],
          ["Dreieckige Form des Bandes", "Ein Kriterium aus der Literatur, das hier nicht dokumentiert ist."]
        ]
      },
      "ddx-019": {
        objective: "Bei einem fibrillären Muster an der Fußsohle die Regelmäßigkeit beurteilen, nicht nur das Vorhandensein.",
        whySimilar: "Beide zeigen kurze schräge braune Striche an belasteter plantarer Haut.",
        shared: ["Kurze schräge braune Striche", "Plantare Lage"],
        target: ["Ungleichmäßig verteilte Striche und kleine Punkte", "Dichte dunkle neben spärlichen hellen Arealen"],
        other: ["Feine Striche in gleichmäßigen parallelen Reihen", "Einheitliches Hellbraun ohne flächiges dunkles Areal"],
        misleading: ["Die fibrilläre Anordnung selbst kommt in beiden Läsionen vor."],
        clue: "Unregelmäßige Verteilung von Strichen und Punkten gegenüber gleichmäßigen Reihen in einem Farbton.",
        trap: "Jedes fibrilläre Muster als gutartig bezeichnen.",
        uncertainty: "Leisten und Furchen lassen sich in keinem der Bilder verlässlich zuordnen.",
        limits: "Zwei Läsionen aus zwei Studien. Histopathologie auf Studienebene angegeben.",
        takeHome: "An belasteter Haut zählt die Regelmäßigkeit mehr als der Name des Musters.",
        general: "In einer multizentrischen Studie mit 712 akralen Läsionen hatte das Parallel-Leisten-Muster für das Melanom eine Spezifität von 99,0 %, eine unregelmäßige diffuse Pigmentierung von 96,6 %. Beide Muster dürfen hier nicht unterstellt werden, da die Leisten nicht abgrenzbar sind.",
        options: [
          ["Unregelmäßige Verteilung von Strichen und Punkten", "In einem Bild dokumentiert. Das andere zeigt gleichmäßige Reihen in einem Farbton."],
          ["Kurze schräge braune Striche", "In beiden Bildern vorhanden."],
          ["Parallel-Leisten-Muster", "In der Literatur hochspezifisch, hier aber in keinem der Bilder zu bestätigen."],
          ["Aufgedruckte Skala am Rand", "Teil des Bildes, kein Befund."]
        ]
      },
      "ddx-020": {
        objective: "Die Grenzen der BZK-Kriterien erkennen, wenn ein Trichoblastom infrage kommt.",
        whySimilar: "Beide sind teilweise pigmentierte Knoten am Nasenflügel mit verzweigten Gefäßen und einem großen blaugrauen Areal.",
        shared: ["Verzweigte rote Gefäße", "Großes blaugraues ovales Areal"],
        target: ["Kleinere dunkle Herde neben dem blaugrauen Areal"],
        other: ["Dunkle Kruste an der Oberfläche"],
        misleading: ["Verzweigte Gefäße und blaugraue Areale gelten als BZK-Kriterien, kommen aber auch bei diesem Trichoblastom vor."],
        trap: "Verzweigte Gefäße oder blaugraue Areale als Beweis für ein BZK werten.",
        uncertainty: "Die übrigen Unterschiede sind gering. Auch die Originalstudie hält diese Merkmale zur Unterscheidung nicht für verlässlich.",
        limits: "Sehr kleine Bilder. Die aufgedruckten Pfeile lenken den Blick. Die Histopathologie ist für die Studie insgesamt beschrieben.",
        takeHome: "Bei dieser Differenzialdiagnose kann die Dermatoskopie die Histopathologie nicht ersetzen.",
        general: "Im Vergleich von 502 BZK mit 61 gutartigen trichoblastischen Tumoren war eine Ulzeration beim BZK häufiger, braune Punkte und Globuli waren bei den trichoblastischen Tumoren häufiger. Eine Unterscheidung anhand dieser Merkmale ist laut den Autoren nicht verlässlich."
      }
    }
  };
}(typeof window === "undefined" ? globalThis : window));
