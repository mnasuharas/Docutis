/* Original teaching diagrams. Coordinates describe drawings, never pixels of a case.
   All schematics are clearly distinguishable from clinical photographs.
   Review required. Diagnosis-bearing references stay hidden until explicit reveal. */
(function (root) {
  "use strict";
  const registry = root.DOCUTIS_PATTERNS || { patterns: [], sources: {} };
  const patterns = new Map((registry.patterns || []).map(p => [p.id, p]));
  const index = lang => lang === "tr" ? 1 : lang === "de" ? 2 : 0;

  // Original 10 canonical pilot structures (kept as .ids for compatibility).
  const coreIds = Object.freeze([
    "polymorphous-vessels",
    "atypical-pigment-network",
    "parallel-ridge-pattern",
    "parallel-furrow-pattern",
    "perifollicular-gray-dots",
    "facial-pseudonetwork",
    "fibrillar-pattern",
    "irregular-acral-pigmentation",
    "longitudinal-nail-plate-lines",
    "hemorrhagic-structureless-area"
  ]);

  // Structure catalog: [enName, trName, deName, enTip, trTip, deTip, group, sourceIds, enWhy, trWhy, deWhy]
  const catalog = {
    "polymorphous-vessels": [
      "More than one vessel shape",
      "Birden fazla damar biçimi",
      "Polymorphe Gefäße",
      "Compare the outlines of individual vessels. Can you distinguish at least two shapes?",
      "Damarların şekillerini tek tek karşılaştır. En az iki farklı şekil seçebiliyor musun?",
      "Vergleiche die Form einzelner Gefäße. Erkennst du mindestens zwei verschiedene Formen?",
      "vascular",
      ["isd-dermoscopy-terminology-2016"],
      "Different vessel geometries reflect heterogeneous dermal vascular architecture within the same lesion.",
      "Farklı damar biçimlerinin bir arada bulunması aynı lezyon içinde değişken dermal damar mimarisini yansıtır.",
      "Unterschiedliche Gefäßformen spiegeln eine heterogene dermale Gefäßarchitektur innerhalb derselben Läsion wider."
    ],
    "atypical-pigment-network": [
      "Atypical pigment network",
      "Atipik pigment ağı",
      "Atypisches Pigmentnetz",
      "Trace the brown mesh. Where do lines become thicker, darker or interrupted?",
      "Kahverengi ağı takip et. Çizgiler nerede kalınlaşıyor, koyulaşıyor veya kesintiye uğruyor?",
      "Folge dem braunen Netz. Wo werden die Linien breiter, dunkler oder unterbrochen?",
      "networks",
      ["isd-dermoscopy-terminology-2016", "eado-melanoma-diagnostics-2024"],
      "Uneven rete ridge elongation and irregular melanin distribution produce variable line widths and mesh holes.",
      "Rete çıkıntılarının düzensiz uzaması ve eşit olmayan melanin dağılımı farklı kalınlıkta ağ çizgileri oluşturur.",
      "Ungleichmäßig verlängerte Reteleisten und variable Melaninverteilung erzeugen unterschiedlich breite Netzlinien und Maschen."
    ],
    "parallel-ridge-pattern": [
      "Parallel ridge pattern",
      "Paralel sırt paterni",
      "Parallel-Leisten-Muster",
      "On palms and soles, look for pigment on broad ridges. If visible, sweat pores lie on the pigmented bands.",
      "Avuç içi ve ayak tabanında geniş sırtlar boyunca pigment ara. Ter bezi gözenekleri seçilebiliyorsa pigmentli bantların üzerinde yer alır.",
      "Achte an Handflächen und Fußsohlen auf Pigment auf den breiten Leisten. Sichtbare Schweißporen liegen auf den pigmentierten Bändern.",
      "acral",
      ["saida-acral-dermoscopy-2004", "isd-dermoscopy-terminology-2016"],
      "Pigment concentrates along the crista profunda intermedia beneath the broad surface ridges where eccrine ducts open.",
      "Pigment, ter bezi kanallarının açıldığı geniş yüzey sırtlarının altındaki crista profunda intermedia boyunca yoğunlaşır.",
      "Pigment sammelt sich entlang der Crista profunda intermedia unterhalb der breiten Oberflächenleisten mit den Schweißdrüsenporen."
    ],
    "parallel-furrow-pattern": [
      "Parallel furrow pattern",
      "Paralel oluk paterni",
      "Parallel-Furchen-Muster",
      "On palms and soles, follow the thin pigmented furrows. Look for the wider, pale ridges between them.",
      "Avuç içi ve ayak tabanında ince pigmentli olukları takip et. Aralarındaki daha geniş, açık renkli sırtları ara.",
      "Folge an Handflächen und Fußsohlen den schmalen pigmentierten Furchen. Dazwischen liegen breitere, helle Leisten.",
      "acral",
      ["saida-acral-dermoscopy-2004", "isd-dermoscopy-terminology-2016"],
      "Pigment sits preferentially along the crista profunda limitans beneath the narrow surface furrows.",
      "Pigment ağırlıklı olarak dar yüzey oluklarının altındaki crista profunda limitans boyunca yerleşir.",
      "Pigment liegt bevorzugt entlang der Crista profunda limitans unterhalb der schmalen Oberflächenfurchen."
    ],
    "perifollicular-gray-dots": [
      "Gray dots around follicular openings",
      "Folikül açıklıkları çevresinde gri noktalar",
      "Graue Punkte um Follikelöffnungen",
      "On the face, find a pale follicular opening. Do gray dots surround it evenly or cluster on one side?",
      "Yüzde açık renkli bir folikül açıklığı bul. Gri noktalar çevresine eşit mi dağılmış, yoksa bir tarafta mı kümelenmiş?",
      "Suche im Gesicht eine helle Follikelöffnung. Umgeben graue Punkte sie gleichmäßig oder häufen sie sich auf einer Seite?",
      "facial",
      ["schiffner-lentigo-maligna-2000", "isd-dermoscopy-terminology-2016"],
      "Pigment located deeper in the superficial dermis around hair follicles scatters light toward blue-gray wavelengths.",
      "Kıl folikülleri çevresinde yüzeyel dermiste yerleşen pigment, ışığı mavi-gri dalga boylarına doğru saçar.",
      "Tiefer in der oberflächlichen Dermis um Haarfollikel liegendes Pigment erscheint durch Lichtstreuung grau."
    ],
    "facial-pseudonetwork": [
      "Facial pseudo-network",
      "Yüzde psödoağ",
      "Pseudonetz im Gesicht",
      "Look for pale follicular openings interrupting a brown field on the face. These openings create the net-like appearance.",
      "Yüzde kahverengi zemin üzerindeki açık renkli folikül açıklıklarını ara. Bu açıklıklar ağ benzeri bir görünüm oluşturur.",
      "Suche im Gesicht nach hellen Follikelöffnungen, die eine braune Fläche unterbrechen. So entsteht der netzartige Eindruck.",
      "facial",
      ["schiffner-lentigo-maligna-2000", "isd-dermoscopy-terminology-2016"],
      "Flat dermal-epidermal junction on sun-exposed facial skin lacks deep rete ridges; pale follicular ostia perforate a diffuse pigment sheet.",
      "Yüz derisinde dermal-epidermal bileşke düz olduğundan gerçek rete ağı yoktur; açık renkli folikül açıklıkları yaygın pigment tabakasını deler.",
      "Da die Gesichtshaut flache Reteleisten hat, durchbrechen helle Follikelöffnungen eine flächige Pigmentierung und erzeugen ein Pseudonetz."
    ],
    "fibrillar-pattern": [
      "Fibrillar pattern",
      "Fibriler patern",
      "Fibrilläres Muster",
      "On palms and soles, look for short oblique strokes. Compare their spacing, direction and color.",
      "Avuç içi ve ayak tabanında kısa, eğik çizgileri ara. Aralıklarını, yönlerini ve renklerini karşılaştır.",
      "Suche an Handflächen und Fußsohlen nach kurzen schrägen Strichen. Vergleiche Abstände, Richtung und Farbe.",
      "acral",
      ["saida-acral-dermoscopy-2004", "isd-dermoscopy-terminology-2016"],
      "Mechanical shear on weight-bearing acral stratum corneum shifts vertical pigment columns into oblique parallel streaks.",
      "Yük binen akral stratum korneumdaki mekanik kayma, dikey pigment sütunlarını eğik paralel çizgilere kaydırır.",
      "Mechanische Scherkräfte in der dicken akralen Hornschicht verschieben Pigmentsäulen zu kurzen schrägen Linien."
    ],
    "irregular-acral-pigmentation": [
      "Irregular acral pigmentation",
      "Düzensiz akral pigmentasyon",
      "Irreguläre akrale Pigmentierung",
      "On palms and soles, compare shades across the field. Look for uneven pigmentation without an orderly arrangement of lines.",
      "Avuç içi ve ayak tabanında farklı bölgelerin renk tonlarını karşılaştır. Düzenli çizgiler oluşturmayan, eşit dağılmamış pigmenti ara.",
      "Vergleiche an Handflächen und Fußsohlen die Farbtöne. Achte auf ungleichmäßig verteiltes Pigment ohne regelmäßiges Linienmuster.",
      "acral",
      ["saida-acral-dermoscopy-2004", "isd-dermoscopy-terminology-2016"],
      "Patchy, non-uniform pigment distribution obscures normal furrow-and-ridge anatomy across acral skin.",
      "Düzensiz ve yamalı pigment dağılımı akral derinin normal oluk ve sırt anatomisini örter.",
      "Ungleichmäßige, fleckige Pigmentverteilung überlagert die reguläre Furchen- und Leistenarchitektur akraler Haut."
    ],
    "longitudinal-nail-plate-lines": [
      "Longitudinal pigmented lines in the nail plate",
      "Tırnak plağında boyuna pigmentli çizgiler",
      "Longitudinale pigmentierte Linien in der Nagelplatte",
      "Follow the lines along the nail plate. Compare their width, spacing, color and parallelism.",
      "Tırnak plağı boyunca uzanan çizgileri takip et. Kalınlıklarını, aralıklarını, renklerini ve birbirine paralel olup olmadıklarını değerlendir.",
      "Folge den Linien in Längsrichtung der Nagelplatte. Vergleiche Breite, Abstand, Farbe und Parallelität.",
      "nail",
      ["ronger-nail-pigmentation-2002", "isd-dermoscopy-terminology-2016"],
      "Pigment produced in the nail matrix is incorporated into the growing nail plate as longitudinal bands.",
      "Tırnak matriksinde üretilen pigment, uzayan tırnak plağına boyuna bantlar hâlinde yerleşir.",
      "In der Nagelmatrix gebildetes Pigment wird beim Wachstum als longitudinale Linien in die Nagelplatte eingebaut."
    ],
    "hemorrhagic-structureless-area": [
      "Red to black structureless blood area",
      "Kırmızı-siyah yapısız kanama alanı",
      "Rot-schwarze strukturlose Blutung",
      "Look for a red, maroon or red-black area. Check whether you can distinguish lines or a network within it.",
      "Kırmızı, bordo veya kırmızı-siyah bir alan ara. İçinde çizgi ya da ağ yapısı seçebiliyor musun?",
      "Suche ein rotes, weinrotes oder rot-schwarzes Areal. Erkennst du darin Linien oder ein Netz?",
      "structureless",
      ["elmas-subcorneal-hematoma-2019", "isd-dermoscopy-terminology-2016"],
      "Extravasated blood in the stratum corneum or beneath the nail plate appears red, purple-maroon or dark black depending on age and depth.",
      "Stratum korneumda veya tırnak altında biriken kan, yaşına ve derinliğine göre kırmızı, bordo veya koyu siyah görünür.",
      "Ausgetretenes Blut in der Hornschicht oder unter der Nagelplatte erscheint je nach Alter und Tiefe rot, weinrot oder schwarz."
    ],

    // Expanded original schematics (17 additional morphologies grounded in IDS 2016 / Kittler)
    "typical-pigment-network": [
      "Typical pigment network",
      "Tipik pigment ağı",
      "Typisches Pigmentnetz",
      "Look for a uniform light-to-medium brown honeycomb mesh with regular line thickness and evenly sized holes.",
      "Eşit kalınlıkta açık-orta kahverengi çizgiler ve düzenli aralıklarla oluşan homojen bal peteği ağına bak.",
      "Achte auf ein gleichmäßiges hell- bis mittelbraunes Netz mit konstanter Linienbreite und regulären Maschen.",
      "networks",
      ["isd-dermoscopy-terminology-2016"],
      "Uniformly elongated rete ridges with even basal pigmentation project as a regular honeycomb grid.",
      "Eşit uzunluktaki rete çıkıntıları ve düzenli bazal pigmentasyon homojen bal peteği görünümü verir.",
      "Gleichmäßig ausgebildete Reteleisten mit homogener basaler Pigmentierung erscheinen als reguläres Netz."
    ],
    "negative-pigment-network": [
      "Negative pigment network",
      "Negatif pigment ağı",
      "Negatives Pigmentnetz",
      "Look for pale, serpiginous intersecting lines surrounding darker elongated or globular areas.",
      "Daha koyu uzamış ya da yuvarlak alanları çevreleyen açık renkli, kıvrımlı kesişen çizgileri ara.",
      "Suche nach hellen, gewundenen Linien, die dunklere längliche oder schollenartige Areale umgeben.",
      "networks",
      ["isd-dermoscopy-terminology-2016"],
      "Hypopigmented elongated rete ridges bridged over pigmented dermal papillae invert the usual dark-line mesh.",
      "Hipopigmente uzamış rete çıkıntılarının pigmentli dermal papillaları çevrelemesi klasik ağ görünümünü tersine çevirir.",
      "Hypopigmentierte schmale Reteleisten über pigmentierten Papillen kehren das übliche Netzmuster um."
    ],
    "regular-dots-globules": [
      "Regular dots and globules",
      "Düzenli nokta ve globüller",
      "Regelmäßige Punkte und Schollen",
      "Check whether round brown structures share similar size, shape and colour across the lesion.",
      "Yuvarlak kahverengi yapıların lezyon genelinde benzer boyut, biçim ve renkte olup olmadığını kontrol et.",
      "Prüfe, ob die runden braunen Strukturen in Größe, Form und Farbe gleichmäßig verteilt sind.",
      "dots-globules",
      ["isd-dermoscopy-terminology-2016"],
      "Well-ordered clusters of pigmented cells at uniform depth produce evenly sized round dots and larger clods.",
      "Eşit derinlikte düzenli hücre kümeleri benzer boyutta yuvarlak nokta ve globüller oluşturur.",
      "Gleichmäßig angeordnete Zellnester in konstanter Tiefe erzeugen einheitliche Punkte und Schollen."
    ],
    "irregular-dots-globules": [
      "Irregular dots and globules",
      "Düzensiz nokta ve globüller",
      "Unregelmäßige Punkte und Schollen",
      "Compare sizes, colours and locations: do dots and globules vary markedly or cluster eccentrically at the edge?",
      "Boyut, renk ve dağılımı karşılaştır: nokta ve globüller belirgin farklılık gösteriyor veya kenarda eksantrik kümeleniyor mu?",
      "Vergleiche Größe, Farbe und Verteilung: Variieren Punkte und Schollen deutlich oder liegen sie exzentrisch am Rand?",
      "dots-globules",
      ["isd-dermoscopy-terminology-2016"],
      "Variable cluster sizes at different epidermal and superficial dermal depths cause uneven shapes and shades.",
      "Epidermis ve yüzeyel dermiste farklı derinlik ve boyuttaki kümeler düzensiz şekil ve renk tonları oluşturur.",
      "Unterschiedlich große Nester in variabler Tiefe führen zu ungleichmäßigen Größen, Farben und exzentrischer Verteilung."
    ],
    "radial-lines-streaks": [
      "Radial lines / streaks",
      "Radyal çizgiler / ışınsal uzantılar",
      "Radiäre Linien / Ausläufer",
      "Inspect the lesion perimeter for linear extensions radiating outward. Note whether they are focal or circumferential.",
      "Lezyon kenarını dışa doğru uzanan doğrusal çıkıntılar açısından incele. Odaksal mı yoksa tüm çevrede mi olduğuna bak.",
      "Prüfe den Rand auf linear nach außen ziehende Ausläufer und achte darauf, ob sie fokal oder zirkulär auftreten.",
      "lines-streaks",
      ["isd-dermoscopy-terminology-2016"],
      "Radial growth along the dermo-epidermal junction projects outward as linear pigmented extensions at the periphery.",
      "Dermo-epidermal bileşke boyunca dışa yönelen büyüme, kenarda doğrusal pigmentli uzantılar şeklinde izlenir.",
      "Radiales Wachstum entlang der Junktionszone erscheint am Rand als linear ausstrahlende Pigmentlinien."
    ],
    "pseudopods": [
      "Pseudopods",
      "Psödopodlar",
      "Pseudopodien",
      "Look along the periphery for dark, bulbous finger-like projections connected to the main body by a narrower stalk.",
      "Lezyon kenarında ana kitleye daha ince bir sapla bağlanan koyu, şişkin parmaksı uzantıları ara.",
      "Suche am Rand nach dunklen, kolbenförmigen Ausläufern mit schmaler Verbindung zum Zentrum.",
      "pseudopods",
      ["isd-dermoscopy-terminology-2016"],
      "Confluent peripheral junctional nests extending horizontally create bulbous projections at the lesion margin.",
      "Periferde yatay uzanan birleşik bileşke kümeleri kenarda ucu şişkin çıkıntılar oluşturur.",
      "Horizontal auswachsende junktionale Randnester bilden kolbenförmige Ausläufer am Läsionsrand."
    ],
    "structureless-area": [
      "Structureless area",
      "Yapısız alan",
      "Strukturloses Areal",
      "Look for a homogeneous zone that contains no discernible lines, dots, globules or vessels.",
      "İçinde seçilebilen çizgi, nokta, globül veya damar bulunmayan homojen bir alan ara.",
      "Suche ein homogenes Areal ohne erkennbare Linien, Punkte, Schollen oder Gefäße.",
      "structureless",
      ["isd-dermoscopy-terminology-2016"],
      "Dense diffuse pigment, fibrosis, or loss of rete architecture removes recognizable geometric structures.",
      "Yoğun yaygın pigment, fibrozis veya rete mimarisinin silinmesi seçilebilir geometrik yapıları ortadan kaldırır.",
      "Dichtes diffuses Pigment, Fibrose oder der Verlust der Reteleisten lassen keine Einzelstrukturen mehr erkennen."
    ],
    "blue-white-veil": [
      "Blue-white structureless zone",
      "Mavi-beyaz yapısız alan",
      "Blau-weißer Schleier",
      "Look for an irregular, confluent blue-gray pigmentation overlaid by a hazy, ground-glass white film.",
      "Üzerinde buzlu cam benzeri beyaz bir örtü bulunan düzensiz, birleşik mavi-gri pigmentasyon ara.",
      "Achte auf eine unregelmäßige blaugraue Fläche mit darüberliegendem milchglasartigem weißem Schleier.",
      "white",
      ["isd-dermoscopy-terminology-2016"],
      "Deep dermal melanin combined with overlying compact orthokeratosis or acanthosis produces the blue-white optical haze.",
      "Derin dermal melanin ile üzerindeki kalınlaşmış epidermisin birlikteliği mavi-beyaz optik örtü oluşturur.",
      "Tiefes dermales Melanin unter einer verdickten Epidermis erzeugt den charakteristischen blau-weißen Schleier."
    ],
    "arborizing-vessels": [
      "Arborizing vessels",
      "Ağaçsı dallanan damarlar",
      "Arborisierende Gefäße",
      "Look for bright red, sharply focused vessels that branch like tree limbs from thicker stems into fine capillaries.",
      "Kalın gövdelerden ince kılcallara ağaç dalı gibi ayrılan parlak kırmızı, keskin sınırlı damarları ara.",
      "Suche nach hellroten, scharf abgebildeten Gefäßen, die sich baumartig von dicken Stämmen in feine Äste verzweigen.",
      "vascular",
      ["s2k-bcc-2024", "isd-dermoscopy-terminology-2016"],
      "Superficial dilated dermal vessels lying just beneath a thin epidermis appear sharply focused and bright red.",
      "İnce epidermisin hemen altındaki genişlemiş yüzeyel dermal damarlar parlak kırmızı ve keskin sınırlı görünür.",
      "Oberflächlich gelegene erweiterte dermale Gefäße direkt unter einer dünnen Epidermis erscheinen scharf begrenzt und hellrot."
    ],
    "dotted-vessels": [
      "Dotted vessels",
      "Noktasal damarlar",
      "Punktgefäße",
      "Look for tiny pinpoint red dots arranged regularly or in clusters across a pink background.",
      "Pembe zemin üzerinde düzenli veya kümeler hâlinde yerleşen toplu iğne başı büyüklüğünde kırmızı noktaları ara.",
      "Achte auf winzige stecknadelkopfgroße rote Punkte in regelmäßiger oder gruppierter Verteilung.",
      "vascular",
      ["isd-dermoscopy-terminology-2016"],
      "Capillary loops oriented vertically toward the skin surface appear end-on as pinpoint red dots.",
      "Deri yüzeyine dik uzanan kapiller halkalar üstten bakıldığında kırmızı noktalar şeklinde izlenir.",
      "Senkrecht zur Hautoberfläche verlaufende Kapillarschlingen erscheinen in der Aufsicht als rote Punkte."
    ],
    "shiny-white-lines": [
      "Shiny white lines",
      "Parlak beyaz çizgiler",
      "Glänzend weiße Linien",
      "Under polarized light, look for short, bright white linear streaks often oriented perpendicularly to one another.",
      "Polarize ışıkta genellikle birbirine dik yönlenen kısa, parlak beyaz doğrusal çizgileri ara.",
      "Suche im polarisierten Licht nach kurzen, hellweißen Linien, die oft senkrecht zueinander stehen.",
      "white",
      ["isd-dermoscopy-terminology-2016"],
      "Birefringent altered dermal collagen bundles become visible as bright orthogonal white lines under polarized dermoscopy.",
      "Değişime uğramış dermal kollajen demetleri polarize dermatoskopide birbirine dik parlak beyaz çizgiler olarak seçilir.",
      "Doppelbrechende veränderte dermale Kollagenbündel werden in der polarisierten Dermatoskopie als helle orthogonale Linien sichtbar."
    ],
    "regression-pepper-granules": [
      "Regression structures (gray granules / white scar-like areas)",
      "Regresyon yapıları (gri granüller / beyaz skar benzeri alan)",
      "Regressionsstrukturen (graue Granula / weißliche Areale)",
      "Look for fine blue-gray pepper-like dots beside pale, porcelain-white flat areas.",
      "Soluk, porselen beyazı düz alanların yanında ince mavi-gri karabiber benzeri noktaları ara.",
      "Suche nach feinen blaugrauen pfefferkornartigen Punkten neben blassen, narbenartigen weißen Arealen.",
      "regression",
      ["isd-dermoscopy-terminology-2016"],
      "Dermal melanophages create gray peppering while localized dermal fibrosis produces flat white scar-like zones.",
      "Dermal melanofajlar gri noktacıkları, yerel dermal fibrozis ise düz beyaz skar benzeri alanları oluşturur.",
      "Dermale Melanophagen erzeugen graue Granula, während lokale Fibrose flache weißliche narbenartige Areale bildet."
    ],
    "annular-granular-pattern": [
      "Annular-granular pattern",
      "Anüler-granüler patern",
      "Annulär-granuläres Muster",
      "On facial skin, check whether fine gray-brown dots form rings or half-rings hugging the follicular openings.",
      "Yüz derisinde ince gri-kahverengi noktaların folikül açıklıklarını halka veya yarım halka şeklinde sarıp sarmadığına bak.",
      "Prüfe im Gesicht, ob feine grau-braune Punkte Ringe oder Halbringe um die Follikelöffnungen bilden.",
      "facial",
      ["schiffner-lentigo-maligna-2000", "isd-dermoscopy-terminology-2016"],
      "Pigmented cells and melanophages accumulating around follicular infundibula outline the openings with granular rings.",
      "Folikül infundibulaları çevresinde biriken pigmentli hücre ve melanofajlar açıklıkları granüler halkalarla çevreler.",
      "Um die Follikelinfundibula angesammelte pigmentierte Zellen und Melanophagen umrahmen die Öffnungen ringförmig."
    ],
    "rhomboidal-structures": [
      "Rhomboidal structures",
      "Romboidal yapılar",
      "Rhomboide Strukturen",
      "On facial skin, look for dark brown or gray straight lines joining around follicular openings into four-sided polygons.",
      "Yüz derisinde folikül açıklıkları çevresinde birleşerek dörtgen çokgenler oluşturan koyu kahverengi veya gri çizgileri ara.",
      "Suche im Gesicht nach dunkelbraunen oder grauen geraden Linien, die sich um Follikelöffnungen zu Vielecken verbinden.",
      "facial",
      ["schiffner-lentigo-maligna-2000", "isd-dermoscopy-terminology-2016"],
      "Confluent pigmented lines bridging adjacent follicles create geometric polygonal rings on photodamaged facial skin.",
      "Komşu foliküller arasında birleşen pigmentli çizgiler fotohasarlı yüz derisinde çokgen halkalar oluşturur.",
      "Konfluierende pigmentierte Linien zwischen benachbarten Follikeln bilden polygonale Strukturen in der Gesichtshaut."
    ],
    "nail-plate-destruction": [
      "Nail plate destruction / dystrophy",
      "Tırnak plağı destrüksiyonu / distrofisi",
      "Nagelplattendestruktion / Dystrophie",
      "Inspect the nail surface for longitudinal splitting, crumbling, thinning or focal loss of plate continuity.",
      "Tırnak yüzeyini boyuna yarılma, ufalanma, incelme veya plak bütünlüğünde odaksal kayıp açısından incele.",
      "Prüfe die Nageloberfläche auf Längsspaltung, Bröckeln, Ausdünnung oder fokalen Substanzverlust.",
      "nail",
      ["ronger-nail-pigmentation-2002"],
      "Disruption of nail matrix function weakens keratin plate formation, leading to splitting or focal dystrophy.",
      "Tırnak matriks işlevinin bozulması keratin plağı yapımını zayıflatarak yarılma veya distrofiye yol açar.",
      "Eine Störung der Nagelmatrix beeinträchtigt die Keratinbildung und führt zu Spaltung oder lokaler Dystrophie."
    ],
    "blue-gray-ovoid-nests": [
      "Blue-gray ovoid nests",
      "Mavi-gri oval yuvalar",
      "Blaugraue ovaläre Nester",
      "Look for well-circumscribed, oval blue-gray clods larger than globules and separate from any pigment network.",
      "Globüllerden daha büyük, sınırları seçilebilir, ağ yapısından bağımsız oval mavi-gri kütleleri ara.",
      "Suche nach scharf begrenzten, ovalen blaugrauen Schollen, die größer als Globuli und unabhängig von einem Netz sind.",
      "dots-globules",
      ["s2k-bcc-2024", "isd-dermoscopy-terminology-2016"],
      "Large pigmented dermal tumor islands scatter light through the overlying dermis, appearing blue-gray.",
      "Dermiste yerleşen büyük pigmentli hücre adacıkları ışığı saçarak mavi-gri oval kütleler olarak görünür.",
      "Große pigmentierte dermale Zellinseln erscheinen durch optische Streuung in der Dermis blaugrau."
    ],
    "maple-leaf-like-areas": [
      "Maple-leaf-like areas",
      "Akçaağaç yaprağı benzeri alanlar",
      "Ahornblattartige Areale",
      "Look at the periphery for translucent brown-to-gray bulbous lobules connected at their base like leaf fingers.",
      "Kenarda tabanından birleşik, yaprak loblarını andıran yarı saydam kahverengi-gri şişkin uzantıları ara.",
      "Suche am Rand nach durchscheinenden braun-grauen, blattartig gelappten Arealen mit gemeinsamer Basis.",
      "lines-streaks",
      ["s2k-bcc-2024", "isd-dermoscopy-terminology-2016"],
      "Superficial multifocal pigmented dermal lobules connected beneath the epidermis form characteristic leaf-like silhouettes.",
      "Epidermis altında tabanından bağlantılı yüzeyel çok odaklı pigmentli lobüller yaprak benzeri siluetler oluşturur.",
      "Oberflächliche multifokale pigmentierte Lobuli unter der Epidermis bilden charakteristische blattartige Umrisse."
    ]
  };

  const allIds = Object.freeze(Object.keys(catalog));

  const groups = Object.freeze([
    { id: "networks", label: ["Pigment networks", "Pigment ağları", "Pigmentnetze"], items: ["typical-pigment-network", "atypical-pigment-network", "negative-pigment-network"] },
    { id: "dots-globules", label: ["Dots & globules", "Nokta ve globüller", "Punkte & Schollen"], items: ["regular-dots-globules", "irregular-dots-globules", "blue-gray-ovoid-nests"] },
    { id: "lines-streaks", label: ["Lines & streaks", "Çizgiler ve uzantılar", "Linien & Ausläufer"], items: ["radial-lines-streaks", "maple-leaf-like-areas"] },
    { id: "pseudopods", label: ["Pseudopods", "Psödopodlar", "Pseudopodien"], items: ["pseudopods"] },
    { id: "structureless", label: ["Structureless areas", "Yapısız alanlar", "Strukturlose Areale"], items: ["structureless-area", "hemorrhagic-structureless-area"] },
    { id: "vascular", label: ["Vascular structures", "Damar yapıları", "Gefäßstrukturen"], items: ["polymorphous-vessels", "arborizing-vessels", "dotted-vessels"] },
    { id: "white", label: ["White structures", "Beyaz yapılar", "Weiße Strukturen"], items: ["shiny-white-lines", "blue-white-veil"] },
    { id: "regression", label: ["Regression structures", "Regresyon yapıları", "Regressionsstrukturen"], items: ["regression-pepper-granules"] },
    { id: "facial", label: ["Facial patterns", "Yüz paternleri", "Gesichtsmuster"], items: ["facial-pseudonetwork", "perifollicular-gray-dots", "annular-granular-pattern", "rhomboidal-structures"] },
    { id: "acral", label: ["Acral patterns", "Akral paternler", "Akrale Muster"], items: ["parallel-ridge-pattern", "parallel-furrow-pattern", "fibrillar-pattern", "irregular-acral-pigmentation"] },
    { id: "nail", label: ["Nail patterns", "Tırnak paternleri", "Nagelmuster"], items: ["longitudinal-nail-plate-lines", "nail-plate-destruction"] }
  ]);

  function label(id, lang) {
    if (!Object.hasOwn(catalog, id)) return ["Other structure", "Diğer yapı", "Andere Struktur"][index(lang)];
    const p = patterns.get(id);
    const i = index(lang);
    if (p && i === 0) return p.displayName;
    if (p && i === 2 && p.displayNameDe) return p.displayNameDe;
    return catalog[id][i];
  }

  function tip(id, lang) {
    if (!Object.hasOwn(catalog, id)) return "";
    return catalog[id][3 + index(lang)];
  }

  function mechanism(id, lang) {
    if (!Object.hasOwn(catalog, id)) return "";
    return catalog[id][8 + index(lang)];
  }

  function shape(parent, tag, attributes) {
    const item = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attributes)) item.setAttribute(key, value);
    parent.appendChild(item);
    return item;
  }

  let serial = 0;
  function icon(id) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "gdp-icon");
    svg.setAttribute("viewBox", "0 0 96 96");
    svg.setAttribute("width", 60);
    svg.setAttribute("height", 60);
    svg.setAttribute("aria-hidden", "true");
    if (!Object.hasOwn(catalog, id)) return svg;
    const uid = "gdp-" + ++serial;
    const defs = shape(svg, "defs", {});
    const boundary = { cx: 48, cy: 48, r: 45 };
    shape(shape(defs, "clipPath", { id: uid }), "circle", boundary);
    const field = shape(svg, "g", { "clip-path": "url(#" + uid + ")" });
    function gradient(name, center, edge) {
      const grad = shape(defs, "radialGradient", { id: uid + name, cx: "42%", cy: "43%", r: "60%" });
      shape(grad, "stop", { offset: "0%", "stop-color": center });
      shape(grad, "stop", { offset: "100%", "stop-color": edge });
      return "url(#" + uid + name + ")";
    }
    const line = (d, stroke, width) => shape(field, "path", { d, stroke, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" });
    const dot = (cx, cy, r, fill) => shape(field, "circle", { cx, cy, r, fill });
    const pink = ["polymorphous-vessels", "hemorrhagic-structureless-area", "arborizing-vessels", "dotted-vessels", "shiny-white-lines"].includes(id);
    const pseudo = ["facial-pseudonetwork", "annular-granular-pattern", "rhomboidal-structures"].includes(id);
    dot(48, 48, 46, gradient("base", pink ? "#ffd7cb" : pseudo ? "#a9633f" : "#edbf97", pink ? "#fff0de" : pseudo ? "#d69e75" : "#fae5cd"));

    switch (id) {
      case "polymorphous-vessels":
        for (const [x, y] of [[19, 32], [28, 39], [18, 47], [35, 32], [27, 51], [62, 60], [72, 55], [67, 72], [79, 66]]) dot(x, y, 2.6, "#b83b39");
        line("M37 12q18 4 8 14t8 12 M60 16q-8 13 3 14t5 13 M21 69q12-14 18-1t12 2 M38 49q10-9 16 4", "#ae2837", 3.3);
        break;
      case "atypical-pigment-network":
        line("M9 16L28 14L37 30L23 43L5 35 M28 14L35 1 M23 43L28 61L9 70 M28 61L46 65L52 83L44 97 M52 83L71 79L85 88 M71 79L76 62L95 58 M70 27L79 10", "#a06641", 2.6);
        line("M37 30L52 20L70 27L65 45L46 49L37 30 M52 20L51 4 M70 27L93 33 M65 45L76 62 M46 49L46 65", "#704026", 5.4);
        line("M13 71L20 79M47 65L56 62M30 42L37 46", "#8b5332", 3);
        break;
      case "typical-pigment-network":
        for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
          const cx = 12 + c * 18 + (r % 2) * 9, cy = 12 + r * 16;
          line(`M${cx - 8} ${cy}L${cx - 4} ${cy - 7}L${cx + 4} ${cy - 7}L${cx + 8} ${cy}L${cx + 4} ${cy + 7}L${cx - 4} ${cy + 7}Z`, "#8c5634", 2.3);
        }
        break;
      case "negative-pigment-network":
        shape(field, "rect", { x: 0, y: 0, width: 96, height: 96, fill: "#8f5939" });
        for (const [cx, cy, rx, ry] of [[24, 24, 10, 7], [52, 22, 12, 8], [76, 30, 9, 7], [22, 48, 11, 8], [48, 48, 13, 9], [74, 54, 10, 7], [30, 72, 12, 8], [58, 74, 11, 8]]) {
          shape(field, "ellipse", { cx, cy, rx, ry, fill: "#673a22" });
        }
        line("M6 36Q28 32 42 36T88 40 M8 60Q32 58 54 62T90 64 M36 6Q38 30 34 52T42 90 M64 8Q60 34 65 58T68 92", "#f6dfc5", 3.6);
        break;
      case "regular-dots-globules":
        for (const [x, y, r] of [[26, 28, 4.2], [44, 24, 4.4], [62, 27, 4.1], [22, 46, 4.3], [38, 42, 4.6], [56, 44, 4.4], [72, 46, 4.2], [28, 64, 4.3], [46, 62, 4.5], [64, 65, 4.2], [38, 76, 3.8], [56, 77, 3.9]]) {
          dot(x, y, r, "#7b482b");
        }
        break;
      case "irregular-dots-globules":
        for (const [x, y, r, col] of [[22, 24, 2.2, "#46281c"], [31, 20, 5.5, "#6b3b23"], [48, 28, 2.6, "#3a231c"], [70, 24, 6.4, "#4b291a"], [78, 36, 2.8, "#2e1c17"], [24, 50, 3.2, "#874e2d"], [44, 48, 7.2, "#59311d"], [64, 56, 2.1, "#35211a"], [75, 62, 4.8, "#7c4527"], [34, 72, 2.4, "#2f1c16"], [56, 75, 5.8, "#47271a"], [70, 74, 2.5, "#3a2219"]]) {
          dot(x, y, r, col);
        }
        break;
      case "radial-lines-streaks":
        dot(48, 48, 22, gradient("core", "#58311f", "#8a5333"));
        for (let a = -55; a <= 65; a += 17) {
          const rad = a * Math.PI / 180;
          line(`M${(48 + 18 * Math.cos(rad)).toFixed(1)} ${(48 + 18 * Math.sin(rad)).toFixed(1)}L${(48 + 41 * Math.cos(rad)).toFixed(1)} ${(48 + 41 * Math.sin(rad)).toFixed(1)}`, "#4a2719", 3.1);
        }
        break;
      case "pseudopods":
        dot(46, 50, 21, gradient("pcore", "#512c1c", "#864e2f"));
        for (const a of [-75, -42, -12, 22, 54, 155]) {
          const rad = a * Math.PI / 180;
          const x1 = 46 + 17 * Math.cos(rad), y1 = 50 + 17 * Math.sin(rad);
          const x2 = 46 + 34 * Math.cos(rad), y2 = 50 + 34 * Math.sin(rad);
          line(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, "#462518", 2.8);
          dot(x2.toFixed(1), y2.toFixed(1), 5.2, "#3f2014");
        }
        break;
      case "structureless-area":
        shape(field, "path", { d: "M16 42Q20 14 50 16T82 46Q84 78 52 80T16 42", fill: gradient("sl", "#7c4c30", "#c9926b") });
        break;
      case "blue-white-veil":
        shape(field, "path", { d: "M15 44Q18 16 52 18T82 48Q80 78 46 80T15 44", fill: gradient("bw1", "#3e526b", "#7a5343") });
        shape(field, "path", { d: "M24 44Q32 24 58 28T72 56Q62 72 36 68T24 44", fill: gradient("bw2", "#dce7f2", "#6e86a1"), opacity: "0.72" });
        break;
      case "arborizing-vessels":
        line("M10 64Q34 52 54 44T86 24", "#c3202e", 3.6);
        line("M32 54Q42 36 46 18 M44 48Q60 54 78 66 M56 42Q66 32 70 16 M42 36Q30 30 20 22 M64 56Q70 68 68 82", "#c92735", 2.2);
        line("M46 28L56 22 M72 62L84 58 M28 28L24 16", "#d63845", 1.3);
        break;
      case "dotted-vessels":
        for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
          const x = 16 + c * 15 + (r % 2) * 6, y = 18 + r * 15 + (c % 2) * 3;
          dot(x, y, 2.3, "#c42b38");
        }
        break;
      case "shiny-white-lines":
        shape(field, "path", { d: "M14 48Q18 18 48 16T82 50Q78 80 48 80T14 48", fill: gradient("swbg", "#d78b82", "#efb7aa") });
        for (const d of ["M24 34L44 34", "M34 24L34 44", "M52 28L72 28", "M62 18L62 38", "M28 60L48 60", "M38 50L38 70", "M54 62L74 62", "M64 52L64 72"]) {
          line(d, "#ffffff", 3.1);
        }
        break;
      case "regression-pepper-granules":
        shape(field, "path", { d: "M14 46Q20 18 52 20T80 54Q72 78 42 78T14 46", fill: gradient("regw", "#f5f4f7", "#d8d3dc") });
        for (const [x, y] of [[28, 34], [34, 38], [31, 45], [40, 32], [46, 42], [52, 36], [58, 44], [64, 38], [36, 54], [44, 58], [52, 52], [60, 58], [48, 64], [38, 62], [66, 48]]) {
          dot(x, y, 1.9, "#545d6d");
        }
        break;
      case "parallel-ridge-pattern":
      case "parallel-furrow-pattern": {
        const ridge = id === "parallel-ridge-pattern";
        field.setAttribute("transform", "rotate(-24 48 48)");
        for (let x = 8; x < 96; x += 20) {
          line("M" + x + " -3q6 22 0 49t0 54", ridge ? "#84442a" : "#edd2af", 14);
          line("M" + (x + 10) + " -3q6 22 0 49t0 54", ridge ? "#ffe9cb" : "#78422b", ridge ? 2 : 4);
          for (const [dx, y] of [[2, 10], [3, 24], [1, 38], [-1, 52], [-3, 66], [-3, 80]]) dot(x + dx, y, 2, "#fff8e8");
        }
        break;
      }
      case "perifollicular-gray-dots":
      case "facial-pseudonetwork":
      case "annular-granular-pattern":
      case "rhomboidal-structures":
        for (let row = 0; row < 5; row++) for (let col = 0; col < 4; col++) {
          const x = 3 + col * 26 + (row % 2) * 13, y = 4 + row * 22 + (col % 2) * 2;
          dot(x, y, 9, id === "facial-pseudonetwork" ? "#d89669" : "#c69271");
          dot(x, y, 7.3, "#fff0d4");
          dot(x - 1, y + 1, 2.8, "#ebc7a1");
          if (id === "perifollicular-gray-dots") {
            for (let j = 0; j < 5; j++) {
              const t = j * 0.55 + col + row * 2;
              dot(x + 10.8 * Math.cos(t), y + 10.8 * Math.sin(t), 1.95, "#505564");
            }
          } else if (id === "annular-granular-pattern") {
            for (let j = 0; j < 10; j++) {
              const t = (j / 10) * Math.PI * 2;
              dot(x + 10.4 * Math.cos(t), y + 10.4 * Math.sin(t), 1.8, "#4c5160");
            }
          } else if (id === "rhomboidal-structures") {
            line(`M${x - 12} ${y}L${x} ${y - 11}L${x + 12} ${y}L${x} ${y + 11}Z`, "#493e44", 3);
          }
        }
        break;
      case "fibrillar-pattern":
        for (let row = 0; row < 6; row++) for (let col = 0; col < 9; col++) {
          line("M" + (col * 11 - 3 + (row % 2) * 4) + " " + (row * 17 + 9 + (col % 3)) + "l8 -11", col % 3 ? "#834a2a" : "#a5673f", 2.6);
        }
        break;
      case "irregular-acral-pigmentation":
        shape(field, "path", { d: "M13 30Q7 8 39 14T76 25Q91 37 78 63T47 76Q13 90 21 66T13 30", fill: gradient("patch", "#754638", "#cb8760") });
        shape(field, "path", { d: "M42 36Q34 27 55 19T79 34L73 44Q80 60 58 54T42 36", fill: gradient("spot", "#442d31", "#755046") });
        break;
      case "longitudinal-nail-plate-lines":
        shape(field, "rect", { x: 19, y: 0, width: 58, height: 96, fill: "#ca926c" });
        for (const [x, w, color] of [[22, 3, "#8a5135"], [31, 6, "#703c29"], [38, 2, "#965a3b"], [49, 4, "#6a3827"], [56, 2, "#7c4b30"], [65, 5, "#9c603e"], [74, 2, "#6d4029"]]) {
          line("M" + x + " 0v96", color, w);
        }
        break;
      case "nail-plate-destruction":
        shape(field, "rect", { x: 18, y: 0, width: 60, height: 96, fill: "#d9b08c" });
        line("M32 0L34 38L28 66L36 96", "#6b3d28", 4.2);
        line("M54 0L51 32L58 58L48 96", "#59301e", 5.5);
        shape(field, "path", { d: "M44 26L62 24L59 54L46 58Z", fill: "#b07c58" });
        line("M26 42L44 40 M58 46L74 44 M38 72L64 70", "#7c4d35", 2.2);
        break;
      case "hemorrhagic-structureless-area":
        shape(field, "path", { d: "M17 37C21 22 44 8 67 18Q86 27 78 50C77 72 56 86 32 76Q8 67 17 37", fill: gradient("blood", "#461428", "#9c2a37") });
        break;
      case "blue-gray-ovoid-nests":
        shape(field, "ellipse", { cx: 34, cy: 36, rx: 14, ry: 10, transform: "rotate(-18 34 36)", fill: gradient("ov1", "#3a4c66", "#62738c") });
        shape(field, "ellipse", { cx: 62, cy: 56, rx: 16, ry: 11, transform: "rotate(14 62 56)", fill: gradient("ov2", "#35455d", "#5b6d85") });
        shape(field, "ellipse", { cx: 34, cy: 66, rx: 9, ry: 6.5, fill: "#4a5c76" });
        break;
      case "maple-leaf-like-areas":
        shape(field, "path", { d: "M48 72C42 54 22 58 20 44C18 34 30 34 36 42C30 28 38 16 48 20C58 16 66 28 60 42C66 34 78 34 76 44C74 58 54 54 48 72Z", fill: gradient("leaf", "#6b4f47", "#9a7e72") });
        break;
    }
    shape(svg, "circle", { ...boundary, stroke: "#884628", "stroke-opacity": 0.25, fill: "none" });
    return svg;
  }

  // Native <dialog> lightbox for inspecting an enlarged schematic illustration.
  let activeDialog = null;
  function openLightbox(id, lang = "en", revealed = false) {
    if (typeof document === "undefined" || !Object.hasOwn(catalog, id)) return;
    const i = index(lang);
    if (!activeDialog) {
      activeDialog = document.createElement("dialog");
      activeDialog.className = "gdp-dialog";
      activeDialog.setAttribute("closedby", "any");
      // Pointer-outside fallback for browsers without native dialog closedby="any" (e.g. Safari).
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        let pressedOutside = false;
        const outside = e => {
          const r = activeDialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        activeDialog.addEventListener("pointerdown", e => { pressedOutside = outside(e); });
        activeDialog.addEventListener("pointerup", e => { if (pressedOutside && outside(e)) activeDialog.close(); });
      }
      document.body.appendChild(activeDialog);
    }
    activeDialog.replaceChildren();
    const titleId = "gdp-dlg-title-" + serial;
    activeDialog.setAttribute("aria-labelledby", titleId);

    const header = document.createElement("div");
    header.className = "gdp-dialog-head";
    const h = document.createElement("h1");
    h.id = titleId;
    h.textContent = label(id, lang);
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "gdp-dialog-close";
    closeBtn.setAttribute("aria-label", ["Close", "Kapat", "Schließen"][i]);
    closeBtn.textContent = "×";
    closeBtn.onclick = () => activeDialog.close();
    header.append(h, closeBtn);

    const fig = document.createElement("figure");
    fig.className = "gdp-dialog-figure";
    const bigIcon = icon(id);
    bigIcon.setAttribute("width", 180);
    bigIcon.setAttribute("height", 180);
    const cap = document.createElement("figcaption");
    cap.textContent = [
      "Schematic illustration — not a clinical photograph",
      "Şematik çizim — klinik fotoğraf değildir",
      "Schematische Darstellung — kein klinisches Foto"
    ][i];
    fig.append(bigIcon, cap);

    const body = document.createElement("div");
    body.className = "gdp-dialog-body";
    const lookH = document.createElement("strong");
    lookH.textContent = ["What to look for", "Nelere bakmalı?", "Worauf achten?"][i];
    const lookP = document.createElement("p");
    lookP.textContent = tip(id, lang);
    body.append(lookH, lookP);

    const whyText = mechanism(id, lang);
    if (whyText) {
      const det = document.createElement("details");
      det.className = "gdp-why";
      const sum = document.createElement("summary");
      sum.textContent = ["Why does this structure occur?", "Bu yapı neden oluşur?", "Wie entsteht diese Struktur?"][i];
      const wp = document.createElement("p");
      wp.textContent = whyText;
      det.append(sum, wp);
      body.append(det);
    }

    if (revealed === true) {
      const srcIds = patterns.get(id)?.sourceIds || catalog[id][7] || [];
      const validLinks = srcIds.map(k => registry.sources?.[k]).filter(s => s?.url?.startsWith("https://"));
      if (validLinks.length) {
        const refs = document.createElement("details");
        const rsum = document.createElement("summary");
        rsum.textContent = ["Reading", "Kaynaklar", "Quellen"][i];
        refs.append(rsum);
        for (const source of validLinks) {
          const a = document.createElement("a");
          a.textContent = source.title;
          a.href = source.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          refs.append(a);
        }
        body.append(refs);
      }
    }

    activeDialog.append(header, fig, body);
    if (typeof activeDialog.showModal === "function") activeDialog.showModal();
    else activeDialog.setAttribute("open", "");
  }

  // Expandable card (<details>). Bibliography titles may name diagnoses and are only available after reveal.
  function card(id, lang, revealed = false) {
    const i = index(lang);
    function node(tag, text) {
      const element = document.createElement(tag);
      if (text) element.textContent = text;
      return element;
    }
    const box = node("details");
    box.className = "gdp-card";
    const heading = node("summary");
    heading.append(icon(id), node("span", label(id, lang)));
    box.append(heading);
    if (!Object.hasOwn(catalog, id)) return box;
    const body = node("div");
    body.className = "gdp-body";
    const diagram = node("figure");
    diagram.append(icon(id), node("figcaption", ["Schematic", "Şema", "Schema"][i]));
    const enlarge = node("button", ["Enlarge", "Büyüt", "Vergrößern"][i]);
    enlarge.type = "button";
    enlarge.className = "gdp-enlarge";
    enlarge.onclick = () => openLightbox(id, lang, revealed);
    diagram.append(enlarge);
    const text = node("div");
    text.append(node("strong", ["What to look for", "Nelere bakmalı?", "Worauf achten?"][i]), node("p", tip(id, lang)));
    if (revealed === true) {
      const srcIds = patterns.get(id)?.sourceIds || catalog[id][7] || [];
      const refs = node("details");
      refs.append(node("summary", ["Reading", "Kaynaklar", "Quellen"][i]));
      for (const key of srcIds) {
        const source = registry.sources?.[key];
        if (!source?.url?.startsWith("https://")) continue;
        const a = node("a", source.title);
        a.href = source.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        refs.append(a);
      }
      text.append(refs);
    }
    body.append(diagram, text);
    box.append(body);
    return box;
  }

  // Compact visual criterion button/chip used inside Stage 1 questions.
  function visualChip(id, lang, revealed = false) {
    const i = index(lang);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gdp-vchip";
    btn.onclick = () => openLightbox(id, lang, revealed);
    const svg = icon(id);
    svg.setAttribute("width", 48);
    svg.setAttribute("height", 48);
    const copy = document.createElement("span");
    copy.className = "gdp-vchip-copy";
    const name = document.createElement("strong");
    name.textContent = label(id, lang);
    const badge = document.createElement("small");
    badge.textContent = ["Schematic · Tap to enlarge", "Şema · Büyütmek için dokun", "Schema · Zum Vergrößern tippen"][i];
    copy.append(name, badge);
    btn.append(svg, copy);
    return btn;
  }

  const api = Object.freeze({
    ids: coreIds,
    allIds,
    groups,
    icon,
    card,
    visualChip,
    openLightbox,
    label,
    tip,
    mechanism
  });
  root.GUIDED_PATTERNS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
