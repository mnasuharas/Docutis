"use strict";
// Each block contains a skill, question, pitfall, boundary and four case-specific cues.
// All language columns are authored together. Nothing here is a scored key.
const blocks = [
`globules DCA-0393 study-20261202-14 DCA-0395 study-20261202-12
Compare peripheral globules|Periferik globülleri karşılaştır|Periphere Globuli vergleichen
How evenly are the globules spaced along the rim?|Globüller kenar boyunca ne kadar düzenli dağılıyor?|Wie gleichmäßig verteilen sich die Globuli am Rand?
Inspect the entire circumference before judging regularity.|Düzeni değerlendirmeden önce tüm çevreyi incele.|Vor der Beurteilung der Regelmäßigkeit den gesamten Rand prüfen.
One sector cannot establish a growth pattern.|Tek bir kesim büyüme paternini göstermez.|Ein einzelner Abschnitt belegt kein Wachstumsmuster.
Relatively regular globules along much of the rim|Kenarın büyük kısmında görece düzenli globüller|Über weite Randabschnitte relativ regelmäßige Globuli
Eccentric peripheral globules beside an atypical network in the report|Kaynakta atipik ağ ile birlikte eksantrik periferik globüller|Im Bericht exzentrische periphere Globuli und atypisches Netz
Asymmetric globules clustered towards the upper left|Sol üstte kümelenen asimetrik globüller|Links oben gehäufte asymmetrische Globuli
Subtle globules and a reported post-biopsy crust|Silik globüller ve kaynakta biyopsi sonrası oluştuğu belirtilen krut|Dezente Globuli und laut Bericht eine Kruste nach Biopsie`,
`veil pink-03 ISIC_8790782 g30-02 d20261224-09
Separate veils from fine granularity|Tül görünümünü ince granülariteden ayır|Schleier von feiner Granularität unterscheiden
Is the blue-white colour continuous or resolved into small dots?|Mavi-beyaz renk kesintisiz mi, küçük noktalara ayrılıyor mu?|Ist die blauweiße Farbe flächig oder in kleine Punkte aufgelöst?
Inspect white scale separately from deeper colours.|Beyaz skuamı alttaki renklerden ayrı değerlendir.|Weiße Schuppen getrennt von den darunter sichtbaren Farben beurteilen.
A pale zone alone cannot prove regression.|Açık bir alan tek başına regresyonu kanıtlamaz.|Ein helles Areal allein beweist keine Regression.
Source-reported blue-white veil with focal dark pigment|Kaynakta fokal koyu pigmentle birlikte mavi-beyaz tül|Laut Quelle blauweißer Schleier mit fokalem dunklem Pigment
Central grey-blue granularity in the draft caption|Taslak açıklamada merkezî gri-mavi granülarite|Im Bildtextentwurf zentrale graublaue Granularität
White scale and shiny white structures on pink|Pembe zeminde beyaz skuam ve parlak beyaz yapılar|Weiße Schuppung und glänzend weiße Strukturen auf Rosa
Whitish streaks over a blue-black nodule with red areas|Kırmızı alanlar içeren mavi-siyah nodülde beyazımsı çizgiler|Weißliche Streifen auf einem blauschwarzen Knoten mit roten Arealen`,
`acral g27-03 g27-01 g26-03 g26-04
Trace pigment along skin markings|Pigmenti deri çizgileri boyunca izle|Pigment entlang der Hautleisten verfolgen
Which bands carry pigment and how wide are the pale intervals?|Hangi bantlar pigmentli, açık renkli aralıklar ne kadar geniş?|Welche Bänder tragen Pigment und wie breit sind die hellen Zwischenräume?
Oblique strokes can obscure the course of the lines.|Eğik çizgiler hatların seyrini maskeleyebilir.|Schräge Striche können den Linienverlauf verdecken.
Band width alone cannot establish ridge location.|Tek başına bant genişliği pigmentin sırtta olduğunu göstermez.|Die Bandbreite allein belegt keine Pigmentierung der Leisten.
Broad brown bands between white lines|Beyaz çizgiler arasında geniş kahverengi bantlar|Breite braune Bänder zwischen weißen Linien
Thin brown lines with broad pale intervals|Geniş açık aralıklı ince kahverengi çizgiler|Dünne braune Linien mit breiten hellen Zwischenräumen
Uneven groups of short strokes and dots|Düzensiz dağılan kısa çizgiler ve noktalar|Ungleich verteilte kurze Striche und Punkte
A sharply bounded homogeneous maroon field|Keskin sınırlı homojen bordo alan|Scharf begrenztes homogenes dunkelrotes Areal`,
`nail g27-05 g26-07 b20261202-18 g27-06
Compare longitudinal bands|Uzunlamasına bantları karşılaştır|Längsbänder vergleichen
Do individual lines vary in width or colour?|Çizgilerin kalınlığı veya rengi değişiyor mu?|Variieren die einzelnen Linien in Breite oder Farbe?
Do not confuse a dark patch with parallel lines.|Koyu bir alanı paralel çizgilerle karıştırma.|Einen dunklen Fleck nicht mit parallelen Linien verwechseln.
A single frame cannot establish evolution.|Tek kareyle zaman içindeki değişim belirlenemez.|Ein Einzelbild zeigt keinen zeitlichen Verlauf.
Narrow band of evenly spaced lines|Eşit aralıklı çizgilerden oluşan dar bant|Schmales Band mit gleichmäßigen Linienabständen
Bands of different widths and colours|Farklı genişlik ve renklerde bantlar|Bänder unterschiedlicher Breite und Farbe
One fine brown line|Tek ince kahverengi çizgi|Eine feine braune Linie
Dark red field with rounded peripheral globules|Kenarda yuvarlak globüller içeren koyu kırmızı alan|Dunkelrotes Areal mit rundlichen randständigen Globuli`,
`mesh g25-02 d20261224-16 b20261130-01 t20261203-05
Describe reticular pigment|Retiküler pigmenti tarif et|Retikuläre Pigmentierung beschreiben
Where do lines intersect or give way to dots?|Çizgiler nerede kesişiyor veya yerini noktalara bırakıyor?|Wo kreuzen sich Linien oder gehen in Punkte über?
Crossing hairs may imitate parts of a mesh.|Kesişen kıllar ağ görünümünü taklit edebilir.|Sich kreuzende Haare können ein Netz vortäuschen.
Uneven lines alone do not establish melanoma.|Çizgi düzensizliği tek başına melanom tanısı koydurmaz.|Unregelmäßige Linien allein belegen kein Melanom.
Brown network thicker centrally|Merkezde kalınlaşan kahverengi ağ|Zentral verdicktes braunes Netz
Thin interrupted black lines|İnce kesintili siyah çizgiler|Dünne unterbrochene schwarze Linien
Peripheral brown mesh around a pink centre|Pembe merkez çevresinde kahverengi ağ|Peripheres braunes Netz um ein rosa Zentrum
Small brown dots around a darker centre|Koyu merkez çevresinde küçük kahverengi noktalar|Kleine braune Punkte um ein dunkleres Zentrum`,
`openings t20261203-04 study-20261202-11 b20261203-20 t20261203-05
Separate openings from dots|Açıklıkları noktalardan ayır|Öffnungen von Punkten unterscheiden
What surrounds the small dark elements?|Küçük koyu öğelerin çevresinde ne var?|Was umgibt die kleinen dunklen Elemente?
A round dark mark need not be a keratin plug.|Yuvarlak koyu bir odak her zaman keratin tıkacı değildir.|Ein runder dunkler Fleck ist nicht zwingend ein Keratinpfropf.
Surface detail alone cannot determine lesion origin.|Yüzey ayrıntısı tek başına lezyonun kökenini göstermez.|Oberflächendetails allein klären den Ursprung nicht.
Dark openings in a lobulated tan area|Lobüle açık kahverengi alanda koyu açıklıklar|Dunkle Öffnungen in einem gelappten hellbraunen Areal
Reported comedo-like openings and milia-like cysts|Kaynakta bildirilen komedon benzeri açıklıklar ve milia benzeri kistler|Beschriebene komedoartige Öffnungen und milienartige Zysten
Brown recesses and tan crust|Kahverengi çukurluklar ve açık kahverengi krut|Braune Vertiefungen und hellbraune Kruste
Small dots around central pigment|Merkezî pigment çevresinde küçük noktalar|Kleine Punkte um zentrales Pigment`,
`blue b20261203-07 b20261203-09 b20261202-08 d20261224-18
Map blue-grey pigment|Mavi-gri pigmentin dağılımını belirle|Blaugraues Pigment räumlich zuordnen
Is the colour clustered, confluent or central?|Renk kümelenmiş mi, birleşik mi, merkezde mi?|Ist die Farbe gruppiert, zusammenfließend oder zentral?
Blue-grey alone does not define an ovoid nest.|Mavi-gri renk tek başına ovoid yuva anlamına gelmez.|Blaugrau allein definiert kein ovoides Nest.
Colour cannot distinguish BCC from melanoma on its own.|Renk tek başına BHK ile melanomu ayırt ettirmez.|Farbe allein trennt Basalzellkarzinom und Melanom nicht.
Separated blue-grey and brown clusters on pink|Pembe zeminde ayrı mavi-gri ve kahverengi kümeler|Getrennte blaugraue und braune Gruppen auf Rosa
Uneven dark areas among several colours|Çeşitli renkler arasında düzensiz koyu alanlar|Ungleichmäßige dunkle Areale zwischen mehreren Farbtönen
Blue-black structureless area with adjacent spot|Yanında küçük odak bulunan mavi-siyah yapısız alan|Blauschwarzes strukturloses Areal mit benachbartem Fleck
Central blue-grey area with dots and brown rim|Noktalar ve kahverengi kenar içeren mavi-gri merkez|Blaugraues Zentrum mit Punkten und braunem Saum`,
`scale b20261203-18 b20261203-16 x20261203-01 g32-01
Distinguish scale from crust|Skuamı kruttan ayır|Schuppen von Krusten unterscheiden
Where do pale flakes meet red or brown areas?|Açık skuamlar kırmızı veya kahverengi alanlarla nerede birleşiyor?|Wo grenzen helle Schuppen an rote oder braune Areale?
Red points are not automatically dotted vessels.|Her kırmızı nokta noktasal damar değildir.|Rote Punkte sind nicht automatisch Punktgefäße.
Scale cannot establish invasion.|Skuam invazyonu göstermez.|Schuppung belegt keine Invasion.
Grouped red-brown points with pale flakes|Açık skuamlarla birlikte kümelenmiş kırmızı-kahverengi noktalar|Gruppierte rotbraune Punkte mit hellen Schuppen
Uneven white flaking on pink|Pembe zeminde düzensiz beyaz skuam|Ungleichmäßige weiße Schuppung auf Rosa
Fine pale scale and sparse red points|İnce açık skuam ve seyrek kırmızı noktalar|Feine helle Schuppung und vereinzelte rote Punkte
Adherent reddish crust with peripheral vessels|Çevresinde damarlar bulunan yapışık kırmızımsı krut|Haftende rötliche Kruste mit peripheren Gefäßen`,
`branch b20261203-03 d20261224-25 x20261203-08 d20261224-26
Follow red lines to their origin|Kırmızı çizgileri başlangıçlarına kadar izle|Rote Linien bis zum Ursprung verfolgen
How do the branches relate to nearby structures?|Dalların komşu yapılarla ilişkisi nasıl?|Wie liegen die Äste zu benachbarten Strukturen?
Several lines meeting centrally can resemble branching.|Merkezde birleşen çizgiler dallanmayı taklit edebilir.|Zentral zusammentreffende Linien können eine Verzweigung vortäuschen.
Branching alone does not prove BCC.|Dallanma tek başına BHK tanısı koydurmaz.|Verzweigungen allein belegen kein Basalzellkarzinom.
Branching vessels with a blue-grey oval area|Mavi-gri oval alanla birlikte dallanan damarlar|Verzweigte Gefäße mit blaugrauem ovalem Areal
Branching vessels near a crusted centre|Krutlu merkez yakınında dallanan damarlar|Verzweigte Gefäße neben zentraler Kruste
Branching red lines on pink with a bright focus|Pembe zeminde dallanan kırmızı çizgiler ve parlak odak|Verzweigte rote Linien auf Rosa mit hellem Fokus
Fine vessels radiating from one point|Tek noktadan ışınsal yayılan ince damarlar|Von einem Punkt ausstrahlende feine Gefäße`,
`centre b20261203-22 d20261224-08 x20261203-02 b20261203-14
Compare centre and rim|Merkez ve kenarı karşılaştır|Zentrum und Rand vergleichen
Where is the palest area and how sharp is the edge?|En açık alan nerede ve sınır ne kadar keskin?|Wo liegt das hellste Areal und wie scharf ist die Grenze?
Pale centres need not represent scar tissue.|Açık renkli merkez her zaman skar dokusu değildir.|Ein helles Zentrum ist nicht zwingend Narbengewebe.
The centre alone cannot establish dermatofibroma.|Yalnızca merkez görünümüyle dermatofibrom tanısı konamaz.|Das Zentrum allein sichert kein Dermatofibrom.
Round pale centre with an even brown halo|Düzenli kahverengi halolu yuvarlak açık merkez|Rundes helles Zentrum mit gleichmäßigem braunem Hof
Paler centre with scale and a soft edge|Skuamlı açık merkez ve silik kenar|Helleres Zentrum mit Schuppen und unscharfem Rand
Several pale areas within a darker rim|Koyu kenar içinde birkaç açık alan|Mehrere helle Areale innerhalb eines dunkleren Saums
Even brown centre fading at the edge|Kenara doğru solan homojen kahverengi merkez|Gleichmäßig braunes Zentrum mit weichem Rand`,
`chambers study-20261202-22 d20261224-10 d20261224-12 d20261224-09
Inspect rounded compartments|Yuvarlak bölmeleri incele|Rundliche Kompartimente prüfen
Are pale partitions visible between dark areas?|Koyu alanların arasında açık bölmeler seçiliyor mu?|Sind helle Trennlinien zwischen dunklen Arealen erkennbar?
A dark clod is not necessarily a vascular space.|Koyu bir globül her zaman damar boşluğu değildir.|Eine dunkle Scholle ist nicht zwingend ein Gefäßraum.
Dark colour alone does not identify the contents.|Koyu renk tek başına içeriği belirlemez.|Die dunkle Farbe allein verrät den Inhalt nicht.
Reported clusters of red to violet lacunae|Kaynakta kümelenmiş kırmızı-mor lakünler|Beschriebene Gruppen roter bis violetter Lakunen
Sharply bounded black circles on violet|Mor zeminde keskin sınırlı siyah yuvarlak alanlar|Scharf begrenzte schwarze Kreise auf Violett
Even dark red lobulated field|Homojen koyu kırmızı lobüle alan|Gleichmäßig dunkelrotes gelapptes Feld
Blue-black nodule with crusted edge and bleeding|Krutlu kenarı ve kanaması olan mavi-siyah nodül|Blauschwarzer Knoten mit verkrustetem Rand und Blutung`,
`edge t20261203-01 x20261203-04 d20261224-15 b20261203-13
Locate eccentric pigment|Eksantrik pigmenti bul|Exzentrisches Pigment lokalisieren
How does the darkest focus relate to the outline?|En koyu odağın dış sınırla ilişkisi nasıl?|Wie liegt der dunkelste Fokus zur Außenkontur?
A pointed extension alone is insufficient to name pseudopods.|Tek bir sivri uzantı psödopod tanımlamak için yeterli değildir.|Ein spitzer Ausläufer allein belegt keine Pseudopodien.
An irregular edge alone cannot establish malignancy.|Düzensiz kenar tek başına maligniteyi kanıtlamaz.|Ein unregelmäßiger Rand allein beweist keine Malignität.
Off-centre dark area with unequal extensions|Eşit olmayan uzantılarla birlikte eksantrik koyu alan|Exzentrisches dunkles Areal mit ungleichen Ausläufern
Small eccentric focus beside lighter brown|Açık kahverengi yanında küçük eksantrik odak|Kleiner exzentrischer Fokus neben hellerem Braun
Jagged edge with a pointed extension|Sivri uzantılı testere dişli kenar|Gezackter Rand mit spitzem Ausläufer
Deep brown focus beside softer brown areas|Daha açık kahverengi alanların yanında koyu kahverengi odak|Dunkelbrauner Fokus neben helleren braunen Arealen`
];
module.exports=blocks;
