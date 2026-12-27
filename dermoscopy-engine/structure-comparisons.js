/* Frequently confused dermoscopic structures. General teaching text, never a statement about one case.
   Educational draft. Clinician review required. Needs knowledge-base.js. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB;
  const t = (en, tr, de) => Object.freeze({ en, tr, de });
  const comparisons = [], byKey = new Map();
  const key = (a, b) => [a, b].sort().join("|");
  function C(a, b, d) {
    if (!KB.get(a) || !KB.get(b)) throw new Error("Unknown structure in comparison: " + a + ", " + b);
    if (byKey.has(key(a, b))) throw new Error("Duplicate comparison: " + a + ", " + b);
    const row = Object.freeze({
      id: a + "--" + b, structures: Object.freeze([a, b]),
      inCommon: d.common, keyDifference: d.diff, recognitionTip: d.tip, frequentError: d.error, limitation: d.lim,
      relevantDiagnoses: Object.freeze([...new Set([...KB.get(a).associatedDiagnoses, ...KB.get(b).associatedDiagnoses])]),
      referenceIds: Object.freeze(d.refs), reviewStatus: KB.reviewStatus, clinicalReview: null
    });
    comparisons.push(row); byKey.set(key(a, b), row);
  }

  C("typical-pigment-network", "atypical-pigment-network", {
    common: t("Both are brown lines that join around pale holes.", "İkisi de açık boşlukların çevresinde birleşen kahverengi çizgilerdir.", "Beide bestehen aus braunen Linien, die sich um helle Maschen verbinden."),
    diff: t("The typical network stays even. The atypical one changes in width, color or spacing and is spread unevenly.", "Tipik ağ her yerde benzerdir. Atipik ağ kalınlık, renk veya aralık bakımından değişir ve eşit dağılmaz.", "Das typische Netz bleibt gleichmäßig. Das atypische wechselt in Breite, Farbe oder Abstand und ist ungleich verteilt."),
    tip: t("Compare two opposite fields at the same zoom.", "Karşılıklı iki alanı aynı büyütmede karşılaştır.", "Vergleiche zwei gegenüberliegende Felder bei gleicher Vergrößerung."),
    error: t("Judging the network from its darkest field alone.", "Ağı yalnızca en koyu alanına bakarak değerlendirmek.", "Das Netz nur nach seinem dunkelsten Feld zu beurteilen."),
    lim: t("There is no sharp border between the two, and readers often disagree.", "İkisi arasında keskin sınır yoktur; gözlemciler sıklıkla farklı karar verir.", "Es gibt keine scharfe Grenze, und Untersucher sind sich oft uneinig."),
    refs: ["kittler-terminology-2016", "carrera-criteria-2016", "williams-structures-2021"]
  });
  C("facial-pseudonetwork", "typical-pigment-network", {
    common: t("Both look like a brown mesh with pale gaps.", "İkisi de açık boşluklu kahverengi ağ gibi görünür.", "Beide wirken wie ein braunes Netz mit hellen Lücken."),
    diff: t("In a true network the lines are the structure. In the pseudo-network flat pigment is interrupted by follicular openings.", "Gerçek ağda yapı çizgilerdir. Psödoağda düz pigmenti folikül açıklıkları keser.", "Beim echten Netz sind die Linien die Struktur. Beim Pseudonetz unterbrechen Follikelöffnungen flächiges Pigment."),
    tip: t("Look for hairs or a pale ring in the holes. Both point to follicles.", "Boşluklarda kıl veya soluk halka ara. İkisi de folikülü gösterir.", "Suche in den Löchern Haare oder einen hellen Ring. Beides spricht für Follikel."),
    error: t("Concluding that a facial lesion is melanocytic because it seems to have a network.", "Ağ var gibi göründüğü için yüz lezyonunu melanositik saymak.", "Eine Gesichtsläsion wegen eines scheinbaren Netzes als melanozytär einzustufen."),
    lim: t("Neither finding names a diagnosis on the face.", "Yüzde iki bulgu da tek başına tanı koydurmaz.", "Im Gesicht legt keiner der Befunde eine Diagnose fest."),
    refs: ["kittler-terminology-2016", "marghoob-afp-2013", "dermnet-correlation"]
  });
  C("negative-pigment-network", "shiny-white-streaks", {
    common: t("Both appear as white or pale lines.", "İkisi de beyaz veya açık renkli çizgi olarak görünür.", "Beide erscheinen als weiße oder helle Linien."),
    diff: t("Negative network lines connect and wind around brown globules. Shiny streaks are short, separate, and seen with polarized light only.", "Negatif ağın çizgileri birleşir ve kahverengi globüllerin çevresinde kıvrılır. Parlak çizgiler kısa, ayrı ve yalnızca polarize ışıkta görünür.", "Linien des negativen Netzes verbinden sich um braune Globuli. Glänzende Streifen sind kurz, getrennt und nur polarisiert sichtbar."),
    tip: t("Switch off polarization. Shiny streaks fade, a negative network remains.", "Polarizasyonu kapat. Parlak çizgiler kaybolur, negatif ağ kalır.", "Schalte die Polarisation aus. Glänzende Streifen verschwinden, das negative Netz bleibt."),
    error: t("Naming white lines without knowing the light mode of the image.", "Görüntünün ışık türünü bilmeden beyaz çizgiyi adlandırmak.", "Weiße Linien zu benennen, ohne den Lichtmodus des Bildes zu kennen."),
    lim: t("Both occur in melanoma, Spitz nevus and dermatofibroma, and they can coexist.", "İkisi de melanom, Spitz nevüs ve dermatofibromda görülür ve birlikte bulunabilir.", "Beide kommen bei Melanom, Spitz-Nävus und Dermatofibrom vor und können gemeinsam auftreten."),
    refs: ["kittler-terminology-2016", "rosendahl-prediction-2014", "pizzichetta-negative-network-2013", "benvenuto-polarised-2007"]
  });
  C("regular-globules", "irregular-globules", {
    common: t("Both are round to oval clods larger than dots.", "İkisi de noktalardan büyük, yuvarlak-oval kümelerdir.", "Beide sind runde bis ovale Schollen, größer als Punkte."),
    diff: t("Regular globules resemble each other and are evenly placed. Irregular ones vary and cluster unevenly.", "Düzenli globüller birbirine benzer ve eşit dağılır. Düzensizler değişkendir ve eşit olmayan biçimde toplanır.", "Regelmäßige Globuli gleichen sich und sind gleichmäßig verteilt. Unregelmäßige variieren und häufen sich ungleich."),
    tip: t("Compare the largest with the smallest, then compare the two halves.", "En büyükle en küçüğü, sonra iki yarıyı karşılaştır.", "Vergleiche den größten mit dem kleinsten, dann die beiden Hälften."),
    error: t("Calling globules irregular because one of them differs.", "Bir tanesi farklı diye globüllere düzensiz demek.", "Globuli als unregelmäßig zu bezeichnen, weil einer abweicht."),
    lim: t("The difference is gradual and agreement between readers is limited.", "Fark derecelidir ve gözlemci uyumu sınırlıdır.", "Der Unterschied ist fließend und die Übereinstimmung begrenzt."),
    refs: ["kittler-terminology-2016", "carrera-criteria-2016", "annessi-algorithms-2007"]
  });
  C("peripheral-globules", "irregular-globules", {
    common: t("Both can place brown clods at the edge of the lesion.", "İkisinde de lezyon kenarında kahverengi kümeler bulunabilir.", "Bei beiden können braune Schollen am Läsionsrand liegen."),
    diff: t("A rim follows the edge in order, with similar globules. Irregular peripheral clods occupy a segment and vary.", "Halka, benzer globüllerle kenarı düzenli izler. Düzensiz periferik kümeler bir bölümde toplanır ve değişkendir.", "Ein Saum folgt geordnet dem Rand mit ähnlichen Globuli. Unregelmäßige periphere Schollen besetzen ein Segment und variieren."),
    tip: t("Go round the edge like a clock face and note the empty hours.", "Kenarı saat kadranı gibi dolaş ve boş saatleri not et.", "Gehe den Rand wie ein Zifferblatt ab und notiere die leeren Stunden."),
    error: t("Assuming that any peripheral globules mean a growing benign nevus.", "Her periferik globülü büyüyen iyi huylu nevüs saymak.", "Periphere Globuli immer als wachsenden gutartigen Nävus zu deuten."),
    lim: t("Studies differ on whether distribution and age separate nevi from melanoma.", "Dağılım ve yaşın nevüsü melanomdan ayırıp ayırmadığı konusunda çalışmalar farklıdır.", "Studien sind uneinig, ob Verteilung und Alter Nävi von Melanomen trennen."),
    refs: ["pampin-peripheral-2021", "carbone-peripheral-2021", "avci-peripheral-2024", "kittler-terminology-2016"]
  });
  C("milky-red-globules", "red-lacunae", {
    common: t("Both are red rounded areas in a raised lesion.", "İkisi de kabarık lezyonda kırmızı yuvarlak alanlardır.", "Beide sind rote rundliche Areale in einer erhabenen Läsion."),
    diff: t("Lacunae have sharp borders and pale tissue between them. Milky-red globules are blurred and pink.", "Lakünler keskin sınırlıdır ve aralarında soluk doku vardır. Süt kırmızısı globüller bulanık ve pembedir.", "Lakunen sind scharf begrenzt mit hellem Gewebe dazwischen. Milchig-rote Globuli sind unscharf und rosa."),
    tip: t("Check for vessels inside the clods. A hemangioma pattern has none.", "Kümelerin içinde damar olup olmadığına bak. Hemanjiyom paterninde yoktur.", "Prüfe auf Gefäße in den Schollen. Beim Hämangiommuster fehlen sie."),
    error: t("Reassurance from red color in a new or changing nodule.", "Yeni veya değişen nodülde kırmızı rengi güven verici bulmak.", "Sich bei einem neuen oder veränderten Knoten von der roten Farbe beruhigen zu lassen."),
    lim: t("Melanoma metastases can show lacuna-like areas.", "Melanom metastazları lakün benzeri alanlar gösterebilir.", "Melanommetastasen können lakunenartige Areale zeigen."),
    refs: ["kittler-terminology-2016", "rosendahl-prediction-2014", "argenziano-vessels-2004", "donghia-metastases-2026"]
  });
  C("peppering", "blue-gray-dots-globules", {
    common: t("Both consist of small blue-gray points.", "İkisi de küçük mavi-gri noktalardan oluşur.", "Beide bestehen aus kleinen blaugrauen Punkten."),
    diff: t("Peppering is very fine and dense. Blue-gray globules are larger, rounder and scattered.", "Biberleme çok ince ve yoğundur. Mavi-gri globüller daha büyük, daha yuvarlak ve dağınıktır.", "Die Pfefferung ist sehr fein und dicht. Blaugraue Globuli sind größer, runder und verstreut."),
    tip: t("Search the rest of the lesion. Arborizing vessels and leaf-like areas favour one, network remnants the other.", "Lezyonun kalanını ara. Dallanan damar ve yaprak benzeri alan birini, ağ kalıntısı diğerini destekler.", "Suche im Rest der Läsion. Arborisierende Gefäße und Blattareale sprechen für das eine, Netzreste für das andere."),
    error: t("Deciding on dot size alone at low image resolution.", "Düşük çözünürlükte yalnızca nokta boyutuna göre karar vermek.", "Bei geringer Auflösung allein nach der Punktgröße zu entscheiden."),
    lim: t("Blue-gray dots occur in melanoma as well as in basal cell carcinoma.", "Mavi-gri noktalar hem melanomda hem bazal hücreli karsinomda görülür.", "Blaugraue Punkte kommen bei Melanomen und bei Basalzellkarzinomen vor."),
    refs: ["kittler-terminology-2016", "menzies-bcc-2000", "popadic-blue-2017", "menzies-hypomelanotic-2008"]
  });
  C("segmental-radial-lines", "pseudopods", {
    common: t("Both project outwards at the edge of a pigmented lesion.", "İkisi de pigmentli lezyonun kenarından dışa uzanır.", "Beide ragen am Rand einer pigmentierten Läsion nach außen."),
    diff: t("A pseudopod ends in a knob. A radial line does not.", "Psödopod topuzla biter. Radyal çizgide topuz yoktur.", "Ein Pseudopodium endet mit einem Kolben. Eine radiale Linie nicht."),
    tip: t("Enlarge the tips, then assess how much of the edge is involved.", "Uçları büyüt, sonra kenarın ne kadarının tutulduğunu değerlendir.", "Vergrößere die Spitzen und beurteile dann, wie viel des Randes betroffen ist."),
    error: t("Spending time on the name and overlooking that the distribution is segmental.", "Ada takılıp dağılımın segmental olduğunu gözden kaçırmak.", "Sich am Namen aufzuhalten und die segmentale Verteilung zu übersehen."),
    lim: t("Many checklists group them as streaks, so study results are often shared.", "Birçok ölçüt listesinde birlikte sayılırlar; çalışma sonuçları çoğu kez ortaktır.", "Viele Checklisten fassen sie als Streifen zusammen, daher gelten Studienergebnisse oft für beide."),
    refs: ["kittler-terminology-2016", "williams-structures-2021", "weber-dermatoscopy-2018"]
  });
  C("starburst-pattern", "segmental-radial-lines", {
    common: t("Both show lines running outwards at the edge.", "İkisinde de kenarda dışa uzanan çizgiler görülür.", "Beide zeigen am Rand nach außen ziehende Linien."),
    diff: t("Starburst surrounds the entire lesion evenly. Segmental lines occupy one part.", "Yıldız patlaması tüm lezyonu eşit çevreler. Segmental çizgiler tek bölümdedir.", "Das Starburst-Muster umgibt die ganze Läsion gleichmäßig. Segmentale Linien besetzen einen Teil."),
    tip: t("If you can find a gap of one quadrant, do not call it starburst.", "Bir çeyreklik boşluk varsa yıldız patlaması deme.", "Fehlt ein ganzer Quadrant, ist es kein Starburst-Muster."),
    error: t("Treating a symmetric starburst as always harmless.", "Simetrik yıldız patlamasını her zaman zararsız saymak.", "Ein symmetrisches Starburst-Muster stets für harmlos zu halten."),
    lim: t("Melanoma can look like a Spitz or Reed nevus. Management depends on symmetry, elevation and age.", "Melanom, Spitz veya Reed nevüse benzeyebilir. Yaklaşım simetriye, kabarıklığa ve yaşa bağlıdır.", "Ein Melanom kann wie ein Spitz- oder Reed-Nävus aussehen. Das Vorgehen richtet sich nach Symmetrie, Erhabenheit und Alter."),
    refs: ["kittler-terminology-2016", "lallas-spitz-2017", "argenziano-spitz-1999"]
  });
  C("angulated-lines", "rhomboidal-structures", {
    common: t("Both are gray-brown lines that meet at angles.", "İkisi de açı yaparak birleşen gri-kahverengi çizgilerdir.", "Beide sind graubraune Linien, die in Winkeln zusammentreffen."),
    diff: t("Rhomboids belong to facial skin and frame follicles. Angulated lines belong to non-facial skin.", "Romboidler yüz derisine aittir ve folikülleri çerçeveler. Açılı çizgiler yüz dışı deridedir.", "Rhomben gehören zur Gesichtshaut und umrahmen Follikel. Gewinkelte Linien gehören zur nichtfazialen Haut."),
    tip: t("Establish the site first. It decides the term.", "Önce bölgeyi belirle. Terimi bölge belirler.", "Kläre zuerst die Lokalisation. Sie bestimmt den Begriff."),
    error: t("Transferring accuracy data from one site to the other.", "Bir bölgenin doğruluk verisini diğerine aktarmak.", "Daten zur Genauigkeit von einer Lokalisation auf die andere zu übertragen."),
    lim: t("Consensus treats them as related terms, kept apart by site only.", "Uzlaşı metni bunları yalnızca bölgeyle ayrılan yakın terimler sayar.", "Der Konsens betrachtet sie als verwandte Begriffe, die nur die Lokalisation trennt."),
    refs: ["kittler-terminology-2016", "jaimes-sun-damaged-2015", "lallas-lm-pak-2016"]
  });
  C("blue-white-veil", "regression-structures", {
    common: t("Both combine blue and white color.", "İkisinde de mavi ve beyaz renk bir aradadır.", "Beide verbinden blaue und weiße Farbe."),
    diff: t("In the veil, white haze lies over blue in the same place. In regression, white and granular blue-gray areas lie side by side.", "Peçede beyaz pus aynı yerde mavinin üzerindedir. Regresyonda beyaz ve granüllü mavi-gri alanlar yan yanadır.", "Beim Schleier liegt weißer Dunst über dem Blau. Bei Regression liegen weiße und körnig-blaugraue Areale nebeneinander."),
    tip: t("Use palpation or oblique light. The veil usually belongs to a raised part.", "Palpasyon veya eğik ışık kullan. Peçe çoğunlukla kabarık bölümdedir.", "Nutze Palpation oder Schräglicht. Der Schleier gehört meist zu einem erhabenen Anteil."),
    error: t("Using the term blue-white structure without saying which one is meant.", "Hangisi olduğunu belirtmeden mavi-beyaz yapı demek.", "Von blau-weißen Strukturen zu sprechen, ohne zu sagen, welche gemeint ist."),
    lim: t("The three-point checklist has a single item for blue-white structures, so its data do not separate the two.", "Üç nokta listesinde mavi-beyaz yapılar tek maddedir; verileri bu ayrımı göstermez.", "Die Drei-Punkte-Checkliste führt blau-weiße Strukturen als einen Punkt, ihre Daten trennen beide daher nicht."),
    refs: ["kittler-terminology-2016", "seidenari-regression-2010", "soyer-three-point-2004", "marghoob-afp-2013"]
  });
  C("blue-white-veil", "homogeneous-blue-pattern", {
    common: t("Both are blue areas without lines or dots.", "İkisi de çizgi veya nokta içermeyen mavi alanlardır.", "Beide sind blaue Areale ohne Linien oder Punkte."),
    diff: t("The veil covers part of a lesion with other structures. The homogeneous pattern fills all of it.", "Peçe, başka yapılar da içeren lezyonun bir bölümünü kaplar. Homojen patern tümünü doldurur.", "Der Schleier bedeckt einen Teil einer Läsion mit weiteren Strukturen. Das homogene Muster füllt sie ganz aus."),
    tip: t("Search the edge for a second color.", "Kenarda ikinci bir renk ara.", "Suche am Rand nach einer zweiten Farbe."),
    error: t("Calling an evenly blue lesion a blue nevus without asking about change.", "Değişimi sormadan eşit mavi lezyona mavi nevüs demek.", "Eine gleichmäßig blaue Läsion ohne Frage nach Veränderung als blauen Nävus einzustufen."),
    lim: t("Combined blue nevi are partly blue and can resemble melanoma.", "Kombine mavi nevüsler kısmen mavidir ve melanoma benzeyebilir.", "Kombinierte blaue Nävi sind nur teilweise blau und können Melanomen ähneln."),
    refs: ["popadic-blue-2017", "stojkovic-combined-blue-2021", "kittler-terminology-2016"]
  });
  C("central-blotch", "irregular-blotch", {
    common: t("Both are dark areas that hide other structures.", "İkisi de diğer yapıları örten koyu alanlardır.", "Beide sind dunkle Areale, die andere Strukturen verdecken."),
    diff: t("The regular blotch is single and central. The irregular one is off center or multiple.", "Düzenli blotch tek ve merkezidir. Düzensiz olan merkez dışındadır veya birden fazladır.", "Der regelmäßige Blotch ist einzeln und zentral. Der unregelmäßige liegt exzentrisch oder ist multipel."),
    tip: t("Mark the geometric center first, then the dark area.", "Önce geometrik merkezi, sonra koyu alanı işaretle.", "Markiere zuerst den geometrischen Mittelpunkt, dann das dunkle Areal."),
    error: t("Letting a dark center distract from the edge.", "Koyu merkeze takılıp kenarı atlamak.", "Sich vom dunklen Zentrum vom Rand ablenken zu lassen."),
    lim: t("Reader agreement on blotches is modest.", "Blotch değerlendirmesinde gözlemci uyumu sınırlıdır.", "Die Übereinstimmung bei Blotches ist mäßig."),
    refs: ["kittler-terminology-2016", "lallas-mis-2018", "weber-dermatoscopy-2018"]
  });
  C("scar-like-depigmentation", "central-white-patch", {
    common: t("Both are white areas without distinct structures.", "İkisi de belirgin yapı içermeyen beyaz alanlardır.", "Beide sind weiße Areale ohne klare Strukturen."),
    diff: t("The white patch of a dermatofibroma is central. Scar-like areas can lie anywhere in the lesion.", "Dermatofibromun beyaz alanı merkezdedir. Skar benzeri alanlar lezyonun her yerinde olabilir.", "Das weiße Areal eines Dermatofibroms liegt zentral. Narbenartige Areale können überall liegen."),
    tip: t("Look for a delicate, even network around the white and feel the lesion.", "Beyazın çevresinde ince ve düzenli ağ ara, lezyonu elle.", "Suche ein zartes, gleichmäßiges Netz um das Weiß und taste die Läsion."),
    error: t("Diagnosing dermatofibroma from white color alone.", "Yalnızca beyaz renge bakıp dermatofibrom demek.", "Allein wegen weißer Farbe ein Dermatofibrom zu diagnostizieren."),
    lim: t("Many dermatofibromas lack the classic picture, and some imitate melanoma.", "Birçok dermatofibrom klasik görünümü göstermez, bazıları melanomu taklit eder.", "Vielen Dermatofibromen fehlt das klassische Bild, einige ahmen Melanome nach."),
    refs: ["zaballos-dermatofibroma-2008", "kittler-terminology-2016"]
  });
  C("milky-red-areas", "hemorrhagic-structureless-area", {
    common: t("Both are red areas without visible vessels.", "İkisi de damar seçilmeyen kırmızı alanlardır.", "Beide sind rote Areale ohne sichtbare Gefäße."),
    diff: t("Milky-red areas are pale pink and hazy. Blood is dark red to black and even.", "Süt kırmızısı alanlar soluk pembe ve pusludur. Kan koyu kırmızı-siyah ve homojendir.", "Milchig-rote Areale sind blassrosa und trüb. Blut ist dunkelrot bis schwarz und gleichmäßig."),
    tip: t("Press gently. Color from flowing blood fades, old blood does not.", "Hafifçe bastır. Akan kanın rengi solar, eski kanınki solmaz.", "Drücke leicht. Farbe von fließendem Blut verblasst, altes Blut bleibt."),
    error: t("Accepting blood as the full explanation of a red lesion.", "Kanı kırmızı lezyonun tek açıklaması saymak.", "Blut als vollständige Erklärung einer roten Läsion zu akzeptieren."),
    lim: t("Bleeding and tumor can occur together.", "Kanama ve tümör birlikte bulunabilir.", "Blutung und Tumor können gemeinsam vorliegen."),
    refs: ["kittler-terminology-2016", "elmas-hematoma-2020", "ronger-nail-2002"]
  });
  C("shiny-white-streaks", "shiny-white-blotches-strands", {
    common: t("Both are bright white and need polarized light.", "İkisi de parlak beyazdır ve polarize ışık gerektirir.", "Beide sind hell weiß und brauchen polarisiertes Licht."),
    diff: t("Streaks are short lines at right angles. Blotches and strands are areas or long, loose bands.", "Çizgiler kısa ve birbirine diktir. Alan ve şeritler geniş ya da uzun ve dağınıktır.", "Streifen sind kurze, rechtwinklige Linien. Flecken und Stränge sind Flächen oder lange, lockere Bänder."),
    tip: t("Ask whether you could draw it with short straight strokes.", "Bunu kısa düz çizgilerle çizebilir miydin, diye sor.", "Frage, ob du es mit kurzen geraden Strichen zeichnen könntest."),
    error: t("Reporting shiny white structures without the subtype.", "Alt tipini belirtmeden parlak beyaz yapı demek.", "Glänzend weiße Strukturen ohne Untertyp zu melden."),
    lim: t("The subtypes shift the odds but do not separate melanoma from basal cell carcinoma for certain.", "Alt tipler olasılığı değiştirir, melanomu bazal hücreli karsinomdan kesin ayırmaz.", "Die Untertypen verschieben die Wahrscheinlichkeit, trennen Melanom und Basalzellkarzinom aber nicht sicher."),
    refs: ["kittler-terminology-2016", "navarrete-white-blotches-2016", "verzi-white-2018"]
  });
  C("dotted-vessels", "glomerular-vessels", {
    common: t("Both look like small red points at low zoom.", "Düşük büyütmede ikisi de küçük kırmızı nokta gibi görünür.", "Beide wirken bei geringer Vergrößerung wie kleine rote Punkte."),
    diff: t("Dots stay dots when enlarged. Glomerular vessels resolve into coils.", "Noktalar büyütünce de nokta kalır. Glomerüler damarlar kıvrım yumağına açılır.", "Punkte bleiben auch vergrößert Punkte. Glomeruläre Gefäße lösen sich in Knäuel auf."),
    tip: t("Enlarge one single vessel and look for a loop.", "Tek bir damarı büyüt ve halka ara.", "Vergrößere ein einzelnes Gefäß und suche eine Schlinge."),
    error: t("Naming the vessel in an image whose resolution cannot show coils.", "Yumakları gösteremeyecek çözünürlükteki görüntüde damarı adlandırmak.", "Das Gefäß in einem Bild zu benennen, dessen Auflösung keine Knäuel zeigen kann."),
    lim: t("Both occur in inflammatory disease, and tightly coiled vessels can look like dots.", "İkisi de inflamatuvar hastalıkta görülür; sıkı yumaklar nokta gibi görünebilir.", "Beide kommen bei Entzündungen vor, und enge Knäuel können wie Punkte aussehen."),
    refs: ["kittler-terminology-2016", "rosendahl-prediction-2014", "ayhan-vessels-2015"]
  });
  C("comma-vessels", "hairpin-vessels", {
    common: t("Both are short curved vessels.", "İkisi de kısa, kavisli damarlardır.", "Beide sind kurze, gebogene Gefäße."),
    diff: t("A comma has one limb with a gentle bend. A hairpin has two parallel limbs and a turn.", "Virgülde hafif kavisli tek kol vardır. Firketede iki paralel kol ve bir dönüş bulunur.", "Ein Komma hat einen sanft gebogenen Schenkel. Eine Haarnadel hat zwei parallele Schenkel und eine Kehre."),
    tip: t("Count the limbs.", "Kolları say.", "Zähle die Schenkel."),
    error: t("Overlooking the second, fainter limb of a hairpin vessel.", "Firkete damarın daha soluk ikinci kolunu gözden kaçırmak.", "Den zweiten, schwächeren Schenkel eines Haarnadelgefäßes zu übersehen."),
    lim: t("Transitional forms occur, and vessel shape is weaker evidence than pigment structures.", "Geçiş biçimleri vardır; damar şekli pigment yapılarından daha zayıf kanıttır.", "Es gibt Übergangsformen, und die Gefäßform ist ein schwächerer Hinweis als Pigmentstrukturen."),
    refs: ["kittler-terminology-2016", "ayhan-vessels-2015", "argenziano-vessels-2004"]
  });
  C("arborizing-vessels", "linear-irregular-vessels", {
    common: t("Both are red linear vessels with bends.", "İkisi de kıvrımlı, kırmızı çizgisel damarlardır.", "Beide sind rote, lineare Gefäße mit Biegungen."),
    diff: t("Arborizing vessels have a thick stem that divides into thinner branches. Irregular linear vessels lack this order.", "Dallanan damarda ince dallara ayrılan kalın bir ana dal vardır. Düzensiz çizgisel damarda bu düzen yoktur.", "Arborisierende Gefäße haben einen dicken Stamm mit dünneren Ästen. Linear-irregulären Gefäßen fehlt diese Ordnung."),
    tip: t("Follow one vessel from thick to thin. If you cannot, do not call it arborizing.", "Bir damarı kalından inceye izle. İzleyemiyorsan dallanan deme.", "Folge einem Gefäß von dick nach dünn. Gelingt das nicht, ist es nicht arborisierend."),
    error: t("Calling every branching vessel arborizing and stopping the search for other clues.", "Her dallanan damara bu adı verip diğer ipuçlarını aramayı bırakmak.", "Jedes verzweigte Gefäß arborisierend zu nennen und die Suche nach weiteren Hinweisen zu beenden."),
    lim: t("Branched vessels also occur in cysts, adnexal tumors and thick melanoma.", "Dallanan damar kist, adneks tümörü ve kalın melanomda da olur.", "Verzweigte Gefäße kommen auch bei Zysten, Adnextumoren und dicken Melanomen vor."),
    refs: ["kittler-terminology-2016", "ayhan-vessels-2015", "argenziano-vessels-2004"]
  });
  C("arborizing-vessels", "crown-vessels", {
    common: t("Both can appear on yellowish facial papules.", "İkisi de sarımsı yüz papüllerinde görülebilir.", "Beide können auf gelblichen Papeln im Gesicht vorkommen."),
    diff: t("Crown vessels stay at the edge and stop before the center. Arborizing vessels cross the lesion.", "Taç damarlar kenarda kalır ve merkezden önce biter. Dallanan damarlar lezyonu geçer.", "Kronengefäße bleiben am Rand und enden vor dem Zentrum. Arborisierende Gefäße kreuzen die Läsion."),
    tip: t("Draw a line through the center and see whether any vessel crosses it.", "Merkezden bir çizgi geçir; onu geçen damar var mı bak.", "Lege eine Linie durch das Zentrum und prüfe, ob ein Gefäß sie kreuzt."),
    error: t("Being reassured by yellow lobules and ignoring crossing vessels.", "Sarı lobüllere güvenip geçen damarları göz ardı etmek.", "Sich von gelben Läppchen beruhigen zu lassen und kreuzende Gefäße zu ignorieren."),
    lim: t("The rule is a teaching aid. Doubtful papules need clinical assessment.", "Bu kural öğretim amaçlıdır. Kuşkulu papüller klinik değerlendirme gerektirir.", "Die Regel ist eine Lernhilfe. Unklare Papeln müssen klinisch beurteilt werden."),
    refs: ["kittler-terminology-2016", "ayhan-vessels-2015"]
  });
  C("maple-leaf-like-areas", "segmental-radial-lines", {
    common: t("Both are pigmented projections at the edge.", "İkisi de kenardaki pigmentli uzantılardır.", "Beide sind pigmentierte Ausläufer am Rand."),
    diff: t("Leaf projections join at their own base and have no network. Radial lines arise from the body of the lesion.", "Yaprak uzantıları kendi tabanında birleşir ve ağ içermez. Radyal çizgiler lezyonun gövdesinden çıkar.", "Blattausläufer verbinden sich an eigener Basis ohne Netz. Radiale Linien gehen vom Läsionskörper aus."),
    tip: t("Look for a pigment network. Its presence argues against basal cell carcinoma.", "Pigment ağı ara. Varlığı bazal hücreli karsinoma karşıttır.", "Suche ein Pigmentnetz. Es spricht gegen ein Basalzellkarzinom."),
    error: t("Counting leaf-like areas as streaks and scoring the lesion as melanocytic.", "Yaprak benzeri alanları radyal çizgi sayıp lezyonu melanositik puanlamak.", "Blattartige Areale als Streifen zu zählen und die Läsion als melanozytär zu bewerten."),
    lim: t("Heavily pigmented basal cell carcinomas often contain features that look melanocytic.", "Yoğun pigmentli bazal hücreli karsinomlar sıklıkla melanositik görünümlü bulgular içerir.", "Stark pigmentierte Basalzellkarzinome enthalten oft melanozytär wirkende Merkmale."),
    refs: ["menzies-bcc-2000", "altamura-bcc-2010", "kittler-terminology-2016"]
  });
  C("spoke-wheel-areas", "concentric-structures", {
    common: t("Both have a darker center and belong to basal cell carcinoma.", "İkisinin de merkezi koyudur ve bazal hücreli karsinomla ilişkilidir.", "Beide haben ein dunkleres Zentrum und gehören zum Basalzellkarzinom."),
    diff: t("Spokes radiate in one. The other is a plain clod within a clod.", "Birinde ışınsal uzantılar vardır. Diğeri yalnızca küme içinde kümedir.", "Beim einen strahlen Speichen aus. Das andere ist nur eine Scholle in der Scholle."),
    tip: t("Look for at least a few radial lines before saying spoke-wheel.", "Tekerlek demeden önce en az birkaç radyal çizgi ara.", "Suche wenigstens einige radiale Linien, bevor du von einem Speichenrad sprichst."),
    error: t("Counting the same structure twice.", "Aynı yapıyı iki kez saymak.", "Dieselbe Struktur doppelt zu zählen."),
    lim: t("The consensus notes that both names have been used for one another.", "Uzlaşı metni bu adların birbirinin yerine kullanıldığını belirtir.", "Der Konsens weist darauf hin, dass beide Namen füreinander verwendet wurden."),
    refs: ["kittler-terminology-2016", "altamura-bcc-2010", "reiter-bcc-features-2020"]
  });
  C("blue-gray-ovoid-nests", "blue-white-veil", {
    common: t("Both are larger blue areas in a pigmented lesion.", "İkisi de pigmentli lezyonda geniş mavi alanlardır.", "Beide sind größere blaue Areale in einer pigmentierten Läsion."),
    diff: t("Nests are oval with clear borders. The veil is irregular, blurred and covered by white haze.", "Yuvalar oval ve belirgin sınırlıdır. Peçe düzensiz, bulanık ve beyaz pusla örtülüdür.", "Nester sind oval und klar begrenzt. Der Schleier ist unregelmäßig, unscharf und weißlich überzogen."),
    tip: t("Trace the border with your eye. If you can, think of a nest.", "Sınırı gözünle izle. İzleyebiliyorsan yuva düşün.", "Folge der Grenze mit dem Auge. Gelingt das, denke an ein Nest."),
    error: t("Assuming melanoma whenever blue is present.", "Mavi gören her yerde melanom varsaymak.", "Bei Blau immer von einem Melanom auszugehen."),
    lim: t("Blue-white areas also occur in basal cell carcinoma, so look at the whole lesion.", "Mavi-beyaz alanlar bazal hücreli karsinomda da olur; lezyonun tümüne bak.", "Blau-weiße Areale kommen auch beim Basalzellkarzinom vor, daher zählt die ganze Läsion."),
    refs: ["kittler-terminology-2016", "altamura-bcc-2010", "popadic-blue-2017"]
  });
  C("milia-like-cysts", "comedo-like-openings", {
    common: t("Both contain keratin and occur in seborrheic keratosis.", "İkisi de keratin içerir ve seboreik keratozda görülür.", "Beide enthalten Keratin und kommen bei seborrhoischer Keratose vor."),
    diff: t("Cysts are closed and white. Openings reach the surface and look yellow-brown to dark.", "Kistler kapalı ve beyazdır. Açıklıklar yüzeye ulaşır ve sarı-kahverengiden koyuya değişir.", "Zysten sind geschlossen und weiß. Öffnungen reichen zur Oberfläche und wirken gelbbraun bis dunkel."),
    tip: t("Look without contact. A pit is visible for the opening only.", "Temassız bak. Yalnızca açıklıkta çukur görünür.", "Schaue ohne Kontakt. Nur bei der Öffnung ist eine Vertiefung sichtbar."),
    error: t("Reading dark openings as globules and white cysts as depigmentation.", "Koyu açıklıkları globül, beyaz kistleri depigmentasyon sanmak.", "Dunkle Öffnungen als Globuli und weiße Zysten als Depigmentierung zu deuten."),
    lim: t("Neither excludes melanoma when other clues are present.", "Başka ipuçları varsa hiçbiri melanomu dışlamaz.", "Keines von beiden schließt bei weiteren Hinweisen ein Melanom aus."),
    refs: ["braun-sk-2002", "marghoob-afp-2013", "benvenuto-polarised-2007", "rosendahl-prediction-2014"]
  });
  C("white-circles", "milia-like-cysts", {
    common: t("Both are small, round and white.", "İkisi de küçük, yuvarlak ve beyazdır.", "Beide sind klein, rund und weiß."),
    diff: t("A white circle is a ring. A milia-like cyst is a filled dot.", "Beyaz halka bir çemberdir. Milia benzeri kist içi dolu noktadır.", "Ein weißer Kreis ist ein Ring. Eine milienartige Zyste ist ein gefüllter Punkt."),
    tip: t("Look at the middle. Yellow or orange inside a ring supports a white circle.", "Ortasına bak. Halka içindeki sarı veya turuncu, beyaz halkayı destekler.", "Schau in die Mitte. Gelb oder Orange im Ring spricht für einen weißen Kreis."),
    error: t("Calling a keratinizing tumor a seborrheic keratosis because of white dots.", "Beyaz noktalar nedeniyle keratinize tümöre seboreik keratoz demek.", "Einen verhornenden Tumor wegen weißer Punkte als seborrhoische Keratose zu bezeichnen."),
    lim: t("Accuracy data for white circles come mainly from raised non-pigmented lesions.", "Beyaz halkanın doğruluk verileri çoğunlukla kabarık pigmentsiz lezyonlardandır.", "Daten zu weißen Kreisen stammen vor allem von erhabenen nicht pigmentierten Läsionen."),
    refs: ["rosendahl-scc-2012", "braun-sk-2002", "kittler-terminology-2016"]
  });
  C("asymmetric-follicular-openings", "perifollicular-gray-dots", {
    common: t("Both place pigment around facial follicles.", "İkisinde de pigment yüz foliküllerinin çevresindedir.", "Beide zeigen Pigment um Follikel im Gesicht."),
    diff: t("One is an incomplete pigmented ring. The other consists of separate gray dots.", "Biri tamamlanmamış pigment halkasıdır. Diğeri ayrı gri noktalardan oluşur.", "Das eine ist ein unvollständiger Pigmentring. Das andere besteht aus einzelnen grauen Punkten."),
    tip: t("Choose one follicle and describe its rim: continuous, partial or dotted.", "Bir folikül seç ve kenarını tanımla: kesintisiz, kısmi veya noktalı.", "Wähle einen Follikel und beschreibe seinen Rand: durchgehend, teilweise oder gepunktet."),
    error: t("Giving both the same weight. The incomplete ring is regarded as more specific.", "İkisine aynı ağırlığı vermek. Tamamlanmamış halka daha özgül kabul edilir.", "Beiden dasselbe Gewicht zu geben. Der unvollständige Ring gilt als spezifischer."),
    lim: t("Pigmented actinic keratosis can show both.", "Pigmentli aktinik keratozda ikisi de görülebilir.", "Eine pigmentierte aktinische Keratose kann beides zeigen."),
    refs: ["kittler-terminology-2016", "tanaka-lm-2011", "akay-pak-2010", "schiffner-lm-2000"]
  });
  C("parallel-ridge-pattern", "parallel-furrow-pattern", {
    common: t("Both form parallel pigmented lines on palms and soles.", "İkisi de avuç içi ve ayak tabanında paralel pigmentli çizgiler oluşturur.", "Beide bilden parallele pigmentierte Linien an Handflächen und Fußsohlen."),
    diff: t("Ridge pigment is broad and carries the pores. Furrow pigment is thin and lies between the rows of pores.", "Sırt pigmenti geniştir ve gözenekleri taşır. Oluk pigmenti incedir ve gözenek sıralarının arasındadır.", "Leistenpigment ist breit und trägt die Poren. Furchenpigment ist dünn und liegt zwischen den Porenreihen."),
    tip: t("Find the row of white pores first, then decide where the pigment lies.", "Önce beyaz gözenek sırasını bul, sonra pigmentin yerine karar ver.", "Suche zuerst die Reihe weißer Poren und entscheide dann, wo das Pigment liegt."),
    error: t("Deciding by line width when the pores cannot be seen.", "Gözenekler görünmezken çizgi kalınlığına göre karar vermek.", "Nach der Linienbreite zu entscheiden, wenn keine Poren sichtbar sind."),
    lim: t("Acral melanoma can lack the ridge pattern and even contain a furrow pattern.", "Akral melanomda sırt paterni bulunmayabilir, hatta oluk paterni görülebilir.", "Ein akrales Melanom kann ohne Leistenmuster auftreten und sogar ein Furchenmuster enthalten."),
    refs: ["kittler-terminology-2016", "saida-acral-2004", "saida-acral-2011", "lallas-braaff-2015", "weber-dermatoscopy-2018"]
  });
  C("lattice-like-pattern", "fibrillar-pattern", {
    common: t("In both, lines cross the ridges of volar skin.", "İkisinde de çizgiler volar derinin sırtlarını keser.", "Bei beiden kreuzen Linien die Leisten der Volarhaut."),
    diff: t("The lattice has furrow lines joined by right-angle crossings. The fibrillar pattern has many oblique strokes.", "Kafeste oluk çizgilerini dik geçişler birleştirir. Fibriler paternde çok sayıda eğik çizgi vardır.", "Das Gitter verbindet Furchenlinien rechtwinklig. Das fibrilläre Muster besteht aus vielen schrägen Strichen."),
    tip: t("Check the angle between the crossing line and the furrow.", "Geçen çizgi ile oluk arasındaki açıya bak.", "Achte auf den Winkel zwischen kreuzender Linie und Furche."),
    error: t("Regarding an even fibrillar pattern as suspicious only because it looks unfamiliar.", "Yalnızca alışılmadık göründüğü için düzenli fibriler paterni riskli saymak.", "Ein gleichmäßiges fibrilläres Muster nur wegen des ungewohnten Bildes für verdächtig zu halten."),
    lim: t("Both descriptions assume an even pattern. Irregular lines need a separate assessment.", "Her iki tanım da düzenli patern içindir. Düzensiz çizgiler ayrıca değerlendirilir.", "Beide Beschreibungen setzen ein gleichmäßiges Muster voraus. Unregelmäßige Linien sind gesondert zu beurteilen."),
    refs: ["kittler-terminology-2016", "costello-volar-2018", "saida-acral-2004"]
  });
  C("regular-nail-lines", "irregular-nail-lines", {
    common: t("Both form a longitudinal pigmented band in the nail.", "İkisi de tırnakta boyuna pigmentli bant oluşturur.", "Beide bilden ein longitudinales pigmentiertes Band im Nagel."),
    diff: t("Regular lines match in color, width and spacing and run parallel. Irregular lines fail at least one of these points.", "Düzenli çizgiler renk, kalınlık ve aralıkta benzer ve paraleldir. Düzensizlerde bunlardan en az biri bozulur.", "Regelmäßige Linien gleichen sich in Farbe, Breite und Abstand und verlaufen parallel. Unregelmäßige verletzen mindestens einen Punkt."),
    tip: t("Write down the four features separately before giving an overall verdict.", "Genel karardan önce dört özelliği ayrı ayrı yaz.", "Notiere die vier Merkmale einzeln, bevor du ein Gesamturteil fällst."),
    error: t("Judging the band by its darkness.", "Bandı koyuluğuna göre değerlendirmek.", "Das Band nach seiner Dunkelheit zu beurteilen."),
    lim: t("Nevi can look irregular, above all in children.", "Özellikle çocuklarda nevüsler düzensiz görünebilir.", "Nävi können, besonders bei Kindern, unregelmäßig wirken."),
    refs: ["ronger-nail-2002", "benati-nail-2017", "koga-nail-2011", "weber-dermatoscopy-2018"]
  });
  C("hemorrhagic-structureless-area", "longitudinal-nail-plate-lines", {
    common: t("Both darken the nail and can look black.", "İkisi de tırnağı koyulaştırır ve siyah görünebilir.", "Beide verdunkeln den Nagel und können schwarz wirken."),
    diff: t("Blood forms even areas or round globules with red tones. Melanin bands consist of brown to black lines along the plate.", "Kan, kırmızı tonlu homojen alan veya yuvarlak globül oluşturur. Melanin bantları plak boyunca kahverengi-siyah çizgilerdir.", "Blut bildet gleichmäßige Areale oder runde Globuli mit Rottönen. Melaninbänder bestehen aus braunen bis schwarzen Längslinien."),
    tip: t("Look at the edges. Red round spots favour blood, parallel lines favour melanin.", "Kenarlara bak. Kırmızı yuvarlak lekeler kanı, paralel çizgiler melanini destekler.", "Achte auf die Ränder. Rote runde Flecken sprechen für Blut, parallele Linien für Melanin."),
    error: t("Closing the case once blood has been found.", "Kan görünce değerlendirmeyi bitirmek.", "Die Beurteilung zu beenden, sobald Blut gefunden ist."),
    lim: t("Nail melanoma can bleed, so blood does not exclude it.", "Tırnak melanomu kanayabilir; kan onu dışlamaz.", "Ein Nagelmelanom kann bluten, Blut schließt es daher nicht aus."),
    refs: ["ronger-nail-2002", "braun-nail-2007", "elmas-hematoma-2020"]
  });

  const lang = value => KB.languages.includes(value) ? value : "en";
  const get = (a, b) => byKey.get(key(a, b)) || null;
  const forStructure = id => comparisons.filter(row => row.structures.includes(id));
  function localise(a, b, language) {
    const row = get(a, b), l = lang(language);
    if (!row) return null;
    const out = { ...row, language: l };
    for (const field of ["inCommon", "keyDifference", "recognitionTip", "frequentError", "limitation"]) out[field] = row[field][l];
    out.structures = row.structures.map(id => ({ id, name: KB.get(id).name[l] }));
    out.relevantDiagnoses = row.relevantDiagnoses.map(code => ({ code, label: KB.DIAGNOSES[code].label[l] }));
    return out;
  }
  root.DOCUTIS_DERMO_COMPARISONS = Object.freeze({
    schemaVersion: 1, reviewStatus: KB.reviewStatus, comparisons: Object.freeze(comparisons), get, forStructure, localise
  });
})(typeof window !== "undefined" ? window : globalThis);
