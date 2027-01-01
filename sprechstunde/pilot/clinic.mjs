import { t, visit } from '../compact/format.mjs'

// Fictional encounters. References support teaching points only. No patient images.
export const clinic = [
  visit({
    id: 'sim-801', skill: 'morphology', delayDays: 0,
    complaint: t("Nach der Schicht riechen meine Füße trotz frischer Socken.", "Vardiya sonunda temiz çorapla bile ayaklarım kokuyor.", "My feet smell after a shift even with fresh socks."),
    history: [
      [t("Was tragen Sie bei der Arbeit?", "İşte ne giyiyorsunuz?", "What do you wear at work?"),
       t("Zehn Stunden Sicherheitsschuhe.", "On saat iş güvenliği ayakkabısı.", "Safety boots for ten hours.")],
      [t("Wie feucht werden die Füße?", "Ayaklarınız ne kadar terliyor?", "How damp do your feet get?"),
       t("Die Socken sind mittags schon nass.", "Öğlene çoraplarım ıslanıyor.", "My socks are soaked by noon.")],
      [t("Was stört Sie am meisten?", "En çok ne rahatsız ediyor?", "What bothers you most?"),
       t("Der Geruch. Es juckt kaum.", "Koku. Kaşıntı çok az.", "The smell. Hardly any itch.")],
    ],
    exam: t("Viele flache Grübchen auf weißlicher Haut an Ballen und Fersen. Zehenzwischenräume frei.", "Ön ayak ve topukta beyazımsı zeminde çok sayıda sığ çukurcuk. Parmak araları normal.", "Numerous shallow pits on whitish skin over heels and forefeet. Toe webs clear."),
    actions: [
      t("Feuchtigkeit reduzieren und lokal antibakteriell behandeln", "Nemi azalt ve lokal antibakteriyel tedavi planla", "Control moisture and use a topical antibacterial"),
      t("Nur eine Pilzcreme anbieten", "Yalnızca mantar kremi öner", "Offer an antifungal alone")
    ],
    reasons: [
      ['morphology', t("Druckzonen mit Grübchen", "Yük binen alanlarda çukurcuklar", "Pits over pressure points")],
      ['history', t("Lange Tragezeit der Schuhe", "Ayakkabının uzun süre giyilmesi", "Long hours in shoes")]
    ],
    feedback: t("Welcher Befund wiegt stärker als der Geruch?", "Hangi bulgu kokudan daha ayırt edici?", "Which finding is more specific than odour?"),
    result: t("Grübchenkeratolyse ist wahrscheinlich. Feuchtigkeit begünstigt auch Pilzinfektionen. Die kleinen Defekte an den belasteten Sohlen sprechen hier für bakteriellen Hornabbau.", "Çukurcuklu keratoliz olası. Nem mantarı da kolaylaştırır. Burada basınç noktalarındaki küçük çukurlar bakteriyel keratin yıkımını düşündürüyor.", "Pitted keratolysis is likely. Moisture also favours fungal infection. The tiny pits at pressure sites suggest bacterial breakdown of keratin."),
    sources: ["https://dermnetnz.org/topics/pitted-keratolysis"]
  }),
  visit({
    id: 'sim-802', skill: 'history', delayDays: 0,
    complaint: t("Der Strich am Fuß wandert jeden Tag ein Stück.", "Ayağımdaki çizgi ertesi gün başka yerde.", "The line on my foot moves overnight."),
    history: [
      [t("Wo waren Sie zuletzt?", "Yakın zamanda nerelere gittiniz?", "Where have you been recently?"),
       t("Barfuß am Strand in Brasilien.", "Brezilya’da kumsalda çıplak ayakla dolaştım.", "Barefoot on a beach in Brazil.")],
      [t("Was verändert sich?", "Ne değişiyor?", "What changes?"),
       t("Die Spitze wandert täglich einige Millimeter.", "Ucu her gün birkaç milimetre ilerliyor.", "The tip advances a few millimetres daily.")],
      [t("Schmerzt es? Haben Sie Fieber?", "Ağrı veya ateş var mı?", "Pain or fever?"),
       t("Nein, es juckt furchtbar.", "Hayır, çok kaşınıyor.", "No, it itches terribly.")],
    ],
    exam: t("Am Fußrand ein gewundener erhabener roter Gang mit Kratzspuren. Keine flächige Überwärmung.", "Ayak kenarında kıvrımlı, kabarık kırmızı bir iz ve ekskoriasyonlar. Yaygın ısı artışı yok.", "Raised winding red track with excoriations along the foot. No diffuse warmth."),
    actions: [
      t("Als lineares Kontaktekzem behandeln", "Çizgisel temas egzaması olarak tedavi et", "Treat as linear contact dermatitis"),
      t("Exposition und Wanderung für eine antiparasitäre Therapie berücksichtigen", "Temas ve ilerleme öyküsüne göre antiparaziter tedaviyi değerlendir", "Use exposure and migration to assess antiparasitic treatment")
    ],
    reasons: [
      ['history', t("Fortschreitendes Ende nach Sandkontakt", "Kum temasından sonra ilerleyen uç", "Advancing tip after sand contact")],
      ['morphology', t("Kratzspuren am Fuß", "Ayakta kaşıma izleri", "Scratch marks on the foot")]
    ],
    feedback: t("Wie hilft ein Foto von gestern?", "Dünkü fotoğraf ne işe yarar?", "How would yesterday’s photo help?"),
    result: t("Eine kutane Larva migrans passt zum langsam wandernden Gang nach Kontakt mit kontaminiertem Sand. Der Vergleich zeigt, ob sich das Ende verlagert. Kratzspuren allein erklären das nicht.", "Kum teması sonrası yavaş ilerleyen kıvrımlı iz kutanöz larva migrans ile uyumlu. Fotoğraf karşılaştırması ucun yer değiştirmesini gösterir. Kaşıma izleri tek başına bunu açıklamaz.", "A slowly advancing track after sand exposure suggests cutaneous larva migrans. Comparing photographs can show movement of the tip. Scratching alone would not explain this."),
    sources: ["https://dermnetnz.org/topics/cutaneous-larva-migrans"]
  }),
  visit({
    id: 'sim-803', skill: 'history', delayDays: 0,
    complaint: t("Die Rötung ist inzwischen größer als meine Handfläche.", "Kızarıklık avucumdan daha büyük oldu.", "The red patch is bigger than my palm now."),
    history: [
      [t("Wann waren Sie im Wald?", "Ormana ne zaman gittiniz?", "When were you in the woods?"),
       t("Vor drei Wochen. Eine Zecke sah ich nicht.", "Üç hafta önce. Kene görmedim.", "Three weeks ago. I never saw a tick.")],
      [t("Wie groß war die Stelle zu Beginn?", "İlk çıktığında ne kadardı?", "How big was it initially?"),
       t("Vor acht Tagen etwa münzgroß.", "Sekiz gün önce bozuk para kadardı.", "Coin-sized eight days ago.")],
      [t("Weitere Beschwerden, etwa Gesichtsschwäche oder Herzstolpern?", "Yüzde güçsüzlük, çarpıntı veya başka şikâyet var mı?", "Any facial weakness, palpitations or other symptoms?"),
       t("Nein, auch kaum Juckreiz.", "Yok, neredeyse hiç kaşınmıyor.", "No, hardly any itch either.")],
    ],
    exam: t("Am Oberschenkel ein flaches, gleichmäßig rotes, nicht schuppendes Erythem von 14 cm. Kein Druckschmerz.", "Uylukta 14 cm çaplı, düz, homojen kırmızı, skuamsız eritem. Basmakla ağrısız.", "Flat, uniformly red, non-scaly 14 cm patch on the thigh. Nontender."),
    actions: [
      t("Zuerst Antikörper abwarten", "Önce antikor sonucunu bekle", "Wait for antibodies first"),
      t("Bei typischem Befund klinisch diagnostizieren und behandeln", "Tipik tabloda klinik tanı koy ve tedaviye başla", "Diagnose clinically and treat if typical")
    ],
    reasons: [
      ['history', t("Verzögertes Auftreten und stetige Ausdehnung", "Gecikmeli başlangıç ve sürekli genişleme", "Delayed onset and steady expansion")],
      ['morphology', t("Fehlende zentrale Aufhellung", "Merkezde solukluk olmaması", "No central clearing")]
    ],
    feedback: t("Muss die Mitte blass sein?", "Merkezin soluk olması şart mı?", "Must the centre be pale?"),
    result: t("Ein Erythema migrans kann homogen rot sein. Bei typischem Verlauf ist weder ein erinnerter Zeckenstich noch ein positiver Antikörpertest nötig. Eine frühe Serologie kann negativ sein.", "Eritema migrans homojen kırmızı olabilir. Tipik seyirde kene ısırığını hatırlamak veya pozitif antikor testi gerekmez. Erken seroloji negatif kalabilir.", "Erythema migrans may be uniformly red. A typical presentation does not require a recalled tick bite or positive antibodies. Early serology can be negative."),
    sources: ["https://dermnetnz.org/topics/lyme-disease", "https://www.nice.org.uk/guidance/ng95/chapter/Recommendations"]
  }),
  visit({
    id: 'sim-804', skill: 'differential', delayDays: 1,
    complaint: t("Der braune Fleck in der Leiste bleibt.", "Kasığımdaki kahverengi leke geçmiyor.", "The brown patch in my groin won’t go away."),
    history: [
      [t("Was haben Sie versucht?", "Ne denediniz?", "What have you tried?"),
       t("Vier Wochen eine Pilzcreme ohne Erfolg.", "Dört hafta mantar kremi fayda etmedi.", "Four weeks of antifungal cream did not help.")],
      [t("Was war vor der ersten Untersuchung?", "İlk muayeneden hemen önce ne yaptınız?", "What did you do just before the first visit?"),
       t("Ich habe gründlich geduscht.", "İyice duş aldım.", "I showered thoroughly.")],
      [t("Wie stark juckt es?", "Kaşıntı ne kadar belirgin?", "How itchy is it?"),
       t("Fast gar nicht.", "Hemen hiç.", "Barely at all.")],
    ],
    exam: t("Scharf begrenzte rotbraune, fein schuppende Flecken beidseits. Die Wood-Lampe zeigte direkt nach der Dusche keine Fluoreszenz.", "İki taraflı, keskin sınırlı, ince skuamlı kırmızı kahverengi yamalar. Duştan hemen sonra Wood ışığında floresans yoktu.", "Sharply defined red-brown patches with fine scale on both sides. No fluorescence just after showering."),
    actions: [
      t("Wood-Licht vor dem Waschen wiederholen und bei Bedarf Schuppen untersuchen", "Yıkamadan önce Wood incelemesini tekrarla, gerekirse skuamı incele", "Repeat Wood lamp examination before washing and sample scale if needed"),
      t("Wegen der fehlenden Fluoreszenz nur die Pilztherapie verlängern", "Floresans olmadığı için yalnız mantar tedavisini uzat", "Extend antifungal therapy solely because there was no fluorescence")
    ],
    reasons: [
      ['history', t("Zeitpunkt des Waschens", "Yıkamanın zamanlaması", "Timing of washing")],
      ['morphology', t("Beidseitige Verteilung", "İki taraflı dağılım", "Bilateral distribution")]
    ],
    feedback: t("Welche Substanz kann abgewaschen werden?", "Hangi madde yıkamayla uzaklaşabilir?", "What can washing remove?"),
    result: t("Bei der Wiederholung leuchten die Flecken korallenrot. Das stützt ein Erythrasma. Wasserlösliche bakterielle Porphyrine können nach dem Waschen fehlen. Eine zusätzliche Mykose bleibt möglich.", "Tekrarda mercan kırmızısı floresans eritrazmayı destekliyor. Suda çözünen bakteriyel porfirinler yıkamayla uzaklaşabilir. Eşlik eden mikoz hâlâ mümkün.", "Coral-red fluorescence on repeat examination supports erythrasma. Washing can remove water-soluble bacterial porphyrins. A concurrent fungal infection remains possible."),
    sources: ["https://dermnetnz.org/topics/erythrasma"]
  }),
  visit({
    id: 'sim-805', skill: 'history', delayDays: 0,
    complaint: t("Im Winter brennen mir abends die Zehen.", "Kışın akşamları ayak parmaklarım yanıyor.", "My toes burn on winter evenings."),
    history: [
      [t("Wann genau beginnt es?", "Tam olarak ne zaman başlıyor?", "When does it start?"),
       t("Ein paar Stunden nach dem Radeln bei nasskaltem Wetter.", "Soğuk ve yağışlı havada bisiklete bindikten birkaç saat sonra.", "Hours after cycling in cold wet weather.")],
      [t("Wie lange bleibt eine Stelle?", "Tek bir lezyon ne kadar kalıyor?", "How long does each spot last?"),
       t("Fast zwei Wochen.", "Neredeyse iki hafta.", "Nearly two weeks.")],
      [t("Auch im Sommer oder mit offenen Stellen?", "Yazın da oluyor mu, yara açılıyor mu?", "In summer too, or with sores?"),
       t("Nie, im Frühjahr ist alles weg.", "Hayır, ilkbaharda geçiyor.", "Never. It clears by spring.")],
    ],
    exam: t("Beidseits druckempfindliche rotviolette Schwellungen an den Zehenrücken. Keine Nekrosen.", "Ayak parmaklarının üstünde iki taraflı, basmakla hassas kırmızı mor şişlikler. Nekroz yok.", "Tender red-purple swellings over toes on both sides. No necrosis."),
    actions: [
      t("Als kurze Gefäßattacken dokumentieren", "Kısa damar spazmı atakları olarak kaydet", "Record brief vasospastic attacks"),
      t("Kälte- und Nässeschutz besprechen und Verlauf kontrollieren", "Soğuk ve nemden korunmayı konuş, seyri izle", "Discuss protection from damp cold and review evolution")
    ],
    reasons: [
      ['history', t("Dauer über mehrere Tage", "Günlerce sürmesi", "Persistence for days")],
      ['morphology', t("Violetter Farbton allein", "Mor renk tek başına", "Purple colour alone")]
    ],
    feedback: t("Wann reicht die saisonale Erklärung nicht mehr?", "Mevsimsel açıklama ne zaman yetersiz kalır?", "When is seasonality insufficient?"),
    result: t("Perniones sind nach feuchter Kälte plausibel. Anders als beim kurzen Vasospasmus bleiben entzündliche Schwellungen bestehen. Bei Ulzera, atypischem Verlauf oder Persistenz in warmer Umgebung sekundäre Ursachen abklären.", "Nemli soğuk sonrası perniyo olası. Kısa vazospazmdan farklı olarak inflamatuvar şişlik sürer. Ülser, atipik seyir veya sıcak ortamda kalıcılık varsa ikincil nedenleri araştır.", "Perniosis fits the damp cold exposure. Inflammatory swelling persists beyond a brief vasospasm. Investigate secondary causes if ulcers develop or lesions persist in warm conditions."),
    sources: ["https://dermnetnz.org/topics/chilblains"]
  }),
  visit({
    id: 'sim-806', skill: 'safety', delayDays: 0,
    complaint: t("Beim Griff ins Kühlregal werden einzelne Finger weiß.", "Soğutucu rafa uzanınca bazı parmaklarım beyazlıyor.", "Some fingers turn white at the chilled food aisle."),
    history: [
      [t("Seit welchem Alter?", "Kaç yaşında başladı?", "At what age did it start?"),
       t("Erst mit 53.", "53 yaşında.", "Only at 53.")],
      [t("Was folgt auf die Blässe?", "Beyazlıktan sonra ne oluyor?", "What happens after the pallor?"),
       t("Erst blau, beim Erwärmen rot.", "Önce morarıyor, ısınınca kızarıyor.", "Blue, then red on warming.")],
      [t("Hat sich die Haut verändert?", "Deride değişiklik oldu mu?", "Any skin changes?"),
       t("Meine Ringe passen nicht mehr.", "Yüzüklerim artık olmuyor.", "My rings no longer fit.")],
    ],
    exam: t("Geschwollene Finger und kleine eingesunkene Narben an zwei Fingerkuppen. Jetzt warm und gut durchblutet.", "Şiş parmaklar ve iki parmak ucunda küçük çökük skarlar. Şu an sıcak ve perfüzyon iyi.", "Puffy fingers and small pitted scars on two fingertips. Currently warm and well perfused."),
    actions: [
      t("Nur Handschuhe empfehlen und als primär einstufen", "Yalnız eldiven önerip primer kabul et", "Recommend gloves alone and classify as primary"),
      t("Nagelfalzkapillaren und Autoantikörper untersuchen, rheumatologisch abklären", "Tırnak kıvrımı kapillerini ve otoantikorları incele, romatolojik değerlendirme iste", "Assess nailfold capillaries and autoantibodies and arrange rheumatology review")
    ],
    reasons: [
      ['safety', t("Später Beginn mit Gewebeschaden", "Geç başlangıç ve doku hasarı", "Late onset with tissue damage")],
      ['history', t("Reproduzierbarer Kältereiz", "Soğukla tekrarlanması", "Reproducible cold trigger")]
    ],
    feedback: t("Was spricht gegen eine rein primäre Form?", "Primer formdan uzaklaştıran nedir?", "What argues against a primary form?"),
    result: t("Raynaud-Phänomen mit Verdacht auf sekundäre Ursache. Schwellung und Grübchennarben erfordern Abklärung auf systemische Sklerose. Anhaltende schmerzhafte Ischämie ist ein Notfall.", "Sekonder Raynaud fenomeninden şüphelen. Şişlik ve çökük skarlar sistemik skleroz açısından inceleme gerektirir. Sürekli ağrılı iskemi acildir.", "Suspect secondary Raynaud phenomenon. Swelling and pitting scars warrant evaluation for systemic sclerosis. Persistent painful ischaemia is an emergency."),
    sources: ["https://dermnetnz.org/topics/raynaud-phenomenon", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7687329/"]
  }),
  visit({
    id: 'sim-807', skill: 'history', delayDays: 0,
    complaint: t("Nach dem ersten sonnigen Wochenende juckt mein Ausschnitt.", "İlk güneşli hafta sonundan sonra dekoltem kaşınıyor.", "My neckline itches after the first sunny weekend."),
    history: [
      [t("Wann nach dem Aufenthalt draußen?", "Dışarı çıktıktan ne kadar sonra?", "How soon after going outside?"),
       t("Erst am Abend, manchmal am nächsten Morgen.", "Akşam, bazen ertesi sabah.", "That evening or the next morning.")],
      [t("Wie lange bleibt der Ausschlag?", "Döküntü ne kadar kalıyor?", "How long does it last?"),
       t("Ein paar Tage, ohne Narben.", "Birkaç gün, iz kalmıyor.", "Several days, without scars.")],
      [t("Wie ist es im Spätsommer?", "Yaz sonuna doğru nasıl?", "What happens in late summer?"),
       t("Dann vertrage ich Sonne besser.", "O zaman güneşe daha iyi dayanıyorum.", "Then I tolerate sunshine better.")],
    ],
    exam: t("Symmetrische juckende Papeln am Dekolleté und an den Unterarmen. Gesicht und bedeckte Areale frei.", "Dekolte ve ön kollarda simetrik kaşıntılı papüller. Yüz ve kapalı alanlar normal.", "Symmetric itchy papules on the upper chest and forearms. Face and covered skin spared."),
    actions: [
      t("Verzögerte Lichtreaktion prüfen und breiten Lichtschutz besprechen", "Gecikmiş ışık reaksiyonunu değerlendir ve geniş spektrumlu korunmayı konuş", "Assess delayed photosensitivity and discuss broad-spectrum protection"),
      t("Als sofortige Lichturtikaria einordnen", "Ani solar ürtiker olarak değerlendir", "Classify as immediate solar urticaria")
    ],
    reasons: [
      ['history', t("Latenz und Dauer einzelner Läsionen", "Gecikme ve tek tek lezyonların süresi", "Latency and duration of individual lesions")],
      ['morphology', t("Symmetrie allein", "Tek başına simetri", "Symmetry alone")]
    ],
    feedback: t("Was würde ein Beginn nach fünf Minuten ändern?", "Beş dakikada başlaması neyi değiştirir?", "What if onset were within five minutes?"),
    result: t("Die polymorphe Lichtdermatose passt zu verzögerten, tagelang anhaltenden Papeln im Frühjahr. Rasch auftretende und wieder abklingende Quaddeln würden eher für Lichturtikaria sprechen.", "İlkbaharda gecikerek başlayan ve günlerce kalan papüller polimorf ışık erüpsiyonunu düşündürür. Hızla çıkıp sönen ürtiker plakları solar ürtikeri desteklerdi.", "Delayed papules lasting days in spring suggest polymorphic light eruption. Wheals appearing and resolving quickly would favour solar urticaria."),
    sources: ["https://dermnetnz.org/topics/polymorphic-light-eruption"]
  }),
  visit({
    id: 'sim-808', skill: 'safety', delayDays: 0,
    complaint: t("Mein Ekzem tut plötzlich weh, sogar am Augenlid.", "Egzamam birden ağrımaya başladı, göz kapağım bile ağrıyor.", "My eczema suddenly hurts, even on my eyelid."),
    history: [
      [t("Was ist diesmal anders?", "Bu sefer farklı olan ne?", "What is different this time?"),
       t("Sonst juckt es. Jetzt brennt jede Berührung.", "Normalde kaşınır. Şimdi dokununca yanıyor.", "Usually it itches. Now every touch burns.")],
      [t("Wie schnell breitet es sich aus?", "Ne hızla yayılıyor?", "How fast is it spreading?"),
       t("Seit gestern vom Hals ins Gesicht. Ich habe Fieber.", "Dünden beri boynumdan yüzüme yayıldı. Ateşim var.", "From neck to face since yesterday. I have a fever.")],
      [t("Wie geht es den Augen?", "Gözleriniz nasıl?", "How are your eyes?"),
       t("Links ist das Auge rot und lichtempfindlich.", "Sol gözüm kızarık, ışık rahatsız ediyor.", "My left eye is red and sensitive to light.")],
    ],
    exam: t("38,8 °C. Auf atopischer Haut zahlreiche gleichförmige ausgestanzte Erosionen und gruppierte Bläschen bis zum linken Lid.", "38,8 °C. Atopik zeminde sol göz kapağına uzanan birbirine benzer zımba deliği tarzı erozyonlar ve gruplaşmış veziküller.", "38.8 °C. Monomorphic punched-out erosions and clustered vesicles on atopic skin extending to the left eyelid."),
    actions: [
      t("Sofort klinisch versorgen, systemisch antiviral behandeln und augenärztlich untersuchen lassen", "Hemen hastanede değerlendir, sistemik antiviral tedavi ve acil göz konsültasyonu başlat", "Arrange emergency hospital care, systemic antivirals and urgent ophthalmology"),
      t("Zunächst ambulant nur den bakteriellen Abstrich abwarten", "Önce ayaktan bakteri kültürünü bekle", "Await a bacterial swab alone as an outpatient")
    ],
    reasons: [
      ['safety', t("Schmerz, Fieber und Augenbeschwerden", "Ağrı, ateş ve göz bulguları", "Pain, fever and eye symptoms")],
      ['history', t("Bekanntes Ekzem", "Bilinen egzama", "Known eczema")]
    ],
    feedback: t("Darf die virologische Bestätigung abgewartet werden?", "Virolojik doğrulama beklenebilir mi?", "Should treatment wait for virological confirmation?"),
    result: t("Verdacht auf Eczema herpeticatum mit möglicher Augenbeteiligung. Sofort handeln. HSV-PCR aus einer frischen Läsion darf die Therapie nicht verzögern. Eine bakterielle Superinfektion kann hinzukommen.", "Göz tutulumu olabilecek egzama herpetikum şüphesi acildir. Taze lezyondan HSV PCR alınması tedaviyi geciktirmemeli. Bakteriyel süperenfeksiyon eşlik edebilir.", "Suspected eczema herpeticum with possible eye involvement is an emergency. HSV PCR from a fresh lesion must not delay treatment. Bacterial superinfection can coexist."),
    sources: ["https://dermnetnz.org/topics/eczema-herpeticum"]
  }),
  visit({
    id: 'sim-809', skill: 'differential', delayDays: 2,
    complaint: t("Erst war da nur ein Knoten am Finger, jetzt kommen weitere dazu.", "Önce parmağımda tek şişlik vardı, şimdi yenileri çıkıyor.", "It started with one lump on my finger. Now there are more."),
    history: [
      [t("Gab es eine Verletzung?", "Bir yaralanma oldu mu?", "Any injury?"),
       t("Beim Umtopfen hat mich ein Dorn gestochen.", "Saksı değiştirirken diken battı.", "A thorn pricked me while repotting.")],
      [t("In welcher Reihenfolge kamen die Knoten?", "Nodüller hangi sırayla çıktı?", "In what order did the lumps appear?"),
       t("Über Wochen vom Finger Richtung Ellenbogen.", "Haftalar içinde parmaktan dirseğe doğru.", "From finger towards elbow over several weeks.")],
      [t("Kontakt zu Aquarien oder Fisch?", "Akvaryum veya balık teması var mı?", "Aquarium or fish contact?"),
       t("Nein. Ich arbeite täglich mit Erde.", "Hayır. Her gün toprakla çalışıyorum.", "No. I work with soil every day.")],
    ],
    exam: t("Ulzerierter Knoten am Zeigefinger, drei wenig schmerzhafte subkutane Knoten in einer Linie am Unterarm. Afebril.", "İşaret parmağında ülsere nodül, ön kolda çizgisel dizilen üç hafif ağrılı subkutan nodül. Ateş yok.", "Ulcerated index finger nodule and three minimally tender subcutaneous nodules in a line up the forearm. Afebrile."),
    actions: [
      t("Nur oberflächlichen Abstrich zur Routinekultur nehmen", "Yalnız yüzeyel sürüntüden rutin kültür al", "Send only a superficial swab for routine culture"),
      t("Gewebe getrennt für Histologie und gezielte Kulturen gewinnen", "Histoloji ve hedefli kültürler için ayrı doku örnekleri al", "Obtain separate tissue samples for histology and targeted cultures")
    ],
    reasons: [
      ['differential', t("Entlang der Lymphbahnen aufsteigende Knoten", "Lenfatik seyir boyunca yukarı ilerleyen nodüller", "Nodules ascending along lymphatics")],
      ['history', t("Fehlendes Fieber", "Ateş olmaması", "Absence of fever")]
    ],
    feedback: t("Welche Erreger soll das Labor zusätzlich suchen?", "Laboratuvardan hangi etkenlerin ayrıca aranmasını istersin?", "Which additional organisms should the lab look for?"),
    result: t("Lymphokutane Sporotrichose ist nach dem Dornenstich plausibel. Das Muster kommt auch bei atypischen Mykobakterien vor. Pilz- und Mykobakterienkulturen vorab absprechen. Kulturmaterial nicht in Formalin geben.", "Diken batması sonrası lenfokutanöz sporotrikoz olası. Atipik mikobakteriler de bu görünümü yapabilir. Mantar ve mikobakteri kültürlerini laboratuvarla planla. Kültür dokusunu formaline koyma.", "Lymphocutaneous sporotrichosis is plausible after a thorn injury. Atypical mycobacteria can mimic it. Arrange fungal and mycobacterial cultures with the lab. Keep culture tissue out of formalin."),
    sources: ["https://dermnetnz.org/topics/sporotrichosis", "https://dermnetnz.org/topics/sporotrichoid-lymphocutaneous-infection", "https://www.cdc.gov/sporotrichosis/hcp/clinical-overview/index.html"]
  }),
  visit({
    id: 'sim-810', skill: 'safety', delayDays: 0,
    complaint: t("Können Sie das rote Knötchen gleich weglasern?", "Bu kırmızı kabarıklığı hemen lazerle alır mısınız?", "Could you laser this red bump off today?"),
    history: [
      [t("Wie lange wächst es schon?", "Ne zamandır büyüyor?", "How long has it been growing?"),
       t("Seit sechs Wochen, anfangs war es winzig.", "Altı haftadır, başlangıçta çok küçüktü.", "Six weeks, it started as a tiny dot.")],
      [t("Wann blutet es?", "Ne zaman kanıyor?", "When does it bleed?"),
       t("Schon beim Abtrocknen.", "Havluyla kurulanırken bile.", "Even when I towel off.")],
      [t("Gab es vorher einen Befund oder eine Gewebeprobe?", "Daha önce değerlendirme veya biyopsi oldu mu?", "Any prior assessment or tissue diagnosis?"),
       t("Nein, ich halte es für ein Blutschwämmchen.", "Hayır, damar beni sandım.", "No, I assumed it was a blood vessel growth.")],
    ],
    exam: t("Neu aufgetretener, leicht verletzlicher roter Knoten mit weißem Randsaum am Unterarm. Klinisch nicht sicher einzuordnen.", "Ön kolda yeni gelişen, kolay kanayan, beyaz yakalıklı kırmızı nodül. Klinik tanı belirsiz.", "New friable red forearm nodule with a white collarette. Clinical diagnosis uncertain."),
    actions: [
      t("Direkt ablativ lasern", "Doğrudan ablatif lazer uygula", "Proceed with laser ablation"),
      t("Zeitnah vollständig zur Histologie exzidieren, sofern möglich", "Mümkünse gecikmeden tam eksizyon yapıp histolojiye gönder", "Arrange prompt complete excision for histology if feasible")
    ],
    reasons: [
      ['safety', t("Rasches Wachstum und unsichere Diagnose", "Hızlı büyüme ve tanı belirsizliği", "Rapid growth and diagnostic uncertainty")],
      ['morphology', t("Ausschließlich rote Farbe", "Yalnız kırmızı renk", "Red colour alone")]
    ],
    feedback: t("Was geht bei der Ablation verloren?", "Ablasyonla hangi bilgi kaybedilir?", "What information does ablation destroy?"),
    result: t("Ein pyogenes Granulom passt, aber auch ein amelanotisches Melanom kann so aussehen. Bei unklarer Dignität braucht es beurteilbares Gewebe. Eine reine Ablation würde diese Möglichkeit nehmen.", "Piyojenik granülom olası, ancak amelanotik melanom da benzer görünebilir. Malignite dışlanamıyorsa histolojik değerlendirme için doku korunmalı. Doğrudan ablasyon bunu engeller.", "Pyogenic granuloma is plausible, but amelanotic melanoma can look similar. Preserve tissue for histology when malignancy remains possible. Ablation alone removes that opportunity."),
    sources: ["https://dermnetnz.org/topics/pyogenic-granuloma"]
  }),
  visit({
    id: 'sim-811', skill: 'safety', delayDays: 0,
    complaint: t("Eine Brustwarze wird immer wieder wund.", "Bir meme ucum sürekli yara oluyor.", "One nipple keeps getting sore."),
    history: [
      [t("Wo begann es genau?", "Tam nerede başladı?", "Where exactly did it start?"),
       t("An der Spitze, jetzt auch am Warzenhof.", "Ucunda başladı, şimdi çevresine de yayıldı.", "At the tip, now on the areola too.")],
      [t("Seit wann, und auf welcher Seite?", "Ne zamandır, hangi tarafta?", "How long and which side?"),
       t("Seit fünf Monaten nur rechts.", "Beş aydır sadece sağda.", "Five months, only on the right.")],
      [t("Wie wirkte die Ekzemcreme?", "Egzama kremi nasıl etki etti?", "Did the eczema cream help?"),
       t("Der Juckreiz ließ nach, die Kruste blieb.", "Kaşıntı azaldı ama kabuk kaldı.", "Less itch, but the crust stayed.")],
    ],
    exam: t("59-jährige Patientin. Rechts erosiv-schuppende Mamille, leichte Einziehung. Kein Knoten tastbar.", "59 yaşında kadın. Sağ meme ucunda erozyon, skuam ve hafif çekinti. Ele gelen kitle yok.", "Woman aged 59. Eroded scaly right nipple with slight retraction. No palpable mass."),
    actions: [
      t("Erneuter langer Therapieversuch als Ekzem", "Egzama için tekrar uzun süreli ampirik tedavi dene", "Repeat a prolonged empirical eczema treatment"),
      t("Zeitnah Mamillenbiopsie und senologische Abklärung veranlassen", "Gecikmeden meme ucu biyopsisi ve meme hastalıkları değerlendirmesi planla", "Arrange prompt nipple biopsy and breast assessment")
    ],
    reasons: [
      ['history', t("Persistierender einseitiger Beginn an der Mamille", "Meme ucunda başlayan kalıcı tek taraflı tutulum", "Persistent unilateral disease starting on the nipple")],
      ['morphology', t("Fehlender Tastbefund", "Ele gelen kitle olmaması", "No palpable mass")]
    ],
    feedback: t("Schließt der Tastbefund eine Grunderkrankung aus?", "Normal palpasyon altta yatan hastalığı dışlar mı?", "Does normal palpation exclude underlying disease?"),
    result: t("Morbus Paget der Mamille ausschließen. Auch ohne tastbare Raumforderung kann ein Mammakarzinom vorliegen. Vorübergehende Linderung des Juckreizes ersetzt keine Gewebediagnostik.", "Memenin Paget hastalığı dışlanmalı. Palpabl kitle olmadan da altta meme karsinomu olabilir. Kaşıntının azalması biyopsi gereğini ortadan kaldırmaz.", "Exclude mammary Paget disease. An underlying breast carcinoma can be present without a palpable mass. Reduced itch does not remove the need for tissue diagnosis."),
    sources: ["https://dermnetnz.org/topics/mammary-paget-disease"]
  }),
  visit({
    id: 'sim-812', skill: 'safety', delayDays: 0,
    complaint: t("Die Beule an der Schläfe tut überhaupt nicht weh.", "Şakağımdaki şişlik hiç ağrımıyor.", "The lump on my temple is completely painless."),
    history: [
      [t("Wie schnell hat sie sich verändert?", "Ne hızla değişti?", "How quickly has it changed?"),
       t("In fünf Wochen fast verdreifacht.", "Beş haftada neredeyse üç katına çıktı.", "Nearly tripled in five weeks.")],
      [t("Welche Medikamente nehmen Sie?", "Hangi ilaçları kullanıyorsunuz?", "What medicines do you take?"),
       t("Seit der Nierentransplantation Immunsuppressiva.", "Böbrek naklinden beri bağışıklık baskılayıcı ilaçlar.", "Immunosuppressants since a kidney transplant.")],
      [t("Entzündung oder Entleerung zuvor?", "Daha önce iltihap veya akıntı oldu mu?", "Any prior inflammation or discharge?"),
       t("Nein, es wächst einfach weiter.", "Hayır, sadece büyüyor.", "No, it just keeps growing.")],
    ],
    exam: t("76-jähriger Mann. Sonnengeschädigte Haut, praller 17-mm-Knoten, rotviolett, glatt, kein Porus.", "76 yaşında erkek. Güneş hasarlı deride gergin, düz yüzeyli, kırmızı mor 17 mm nodül. Punktum yok.", "Man aged 76. Sun-damaged skin with a tense, smooth red-purple 17 mm nodule without a punctum."),
    actions: [
      t("Dringend Gewebe sichern und Immunsuppression der Pathologie mitteilen", "İvedi biyopsi planla ve immün baskılanmayı patolojiye bildir", "Arrange urgent tissue diagnosis and inform pathology of immunosuppression"),
      t("Zunächst als reizlose Zyste beobachten", "Öncelikle sakin bir kist olarak izle", "Observe as a quiet cyst")
    ],
    reasons: [
      ['safety', t("Rasches Wachstum unter Immunsuppression", "İmmün baskı altında hızlı büyüme", "Rapid growth during immunosuppression")],
      ['history', t("Schmerzfreiheit", "Ağrısız olması", "Absence of pain")]
    ],
    feedback: t("Welche seltene Neoplasie gehört in die Differenzialdiagnose?", "Ayırıcı tanıda hangi nadir neoplazi yer almalı?", "Which rare neoplasm belongs in the differential?"),
    result: t("Auch an ein Merkelzellkarzinom denken. Schmerzfreiheit beruhigt bei dieser Dynamik nicht. Andere Tumoren bleiben möglich. Histologie und Immunhistochemie klären die Zelllinie.", "Merkel hücreli karsinomu da düşün. Bu hızda büyüyen ağrısız bir nodül güven vermez. Başka tümörler de olasıdır. Histoloji ve immünohistokimya ayrımı sağlar.", "Include Merkel cell carcinoma. Lack of pain is not reassuring with rapid growth. Other tumours remain possible. Histology and immunohistochemistry help establish the cell lineage."),
    sources: ["https://dermnetnz.org/topics/merkel-cell-carcinoma"]
  }),
  visit({
    id: 'sim-813', skill: 'morphology', delayDays: 0,
    complaint: t("Mein Friseur sieht kahle Stellen mit Krusten.", "Kuaförüm saçımda kabuklu açıklıklar fark etti.", "My barber noticed crusty bald patches."),
    history: [
      [t("Wie lange geht das schon?", "Ne zamandır sürüyor?", "How long has this been going on?"),
       t("Seit neun Monaten, die Stellen werden größer.", "Dokuz aydır, açıklıklar büyüyor.", "Nine months and the patches are growing.")],
      [t("Was spüren Sie am Rand?", "Kenarlarda ne hissediyorsunuz?", "What do you feel at the edge?"),
       t("Es brennt, manchmal kommt Eiter.", "Yanma oluyor, bazen irin geliyor.", "Burning and sometimes pus.")],
      [t("Wächst in der Mitte etwas nach?", "Ortadan tekrar saç çıkıyor mu?", "Any regrowth in the centre?"),
       t("Nein, dort bleibt die Haut glatt.", "Hayır, orası pürüzsüz kaldı.", "No, the skin stays smooth there.")],
    ],
    exam: t("Scheitel mit weißen narbigen Arealen ohne Follikelöffnungen. Am Rand Pusteln und mehrere Haarschäfte aus einem Ostium.", "Vertekste folikül açıklıkları kaybolmuş beyaz skarlı alanlar. Kenarda püstüller ve aynı açıklıktan çıkan çok sayıda saç teli.", "White scarred vertex patches without follicular openings. Peripheral pustules and multiple hairs emerging from single openings."),
    actions: [
      t("Nur den glatten Mittelpunkt beproben", "Yalnız düz merkezden örnek al", "Sample only the smooth centre"),
      t("Aktiven Rand mikrobiologisch untersuchen und dort Biopsie erwägen", "Aktif kenarı mikrobiyolojik incele, bu alandan biyopsiyi değerlendir", "Investigate the active edge microbiologically and consider biopsy there")
    ],
    reasons: [
      ['morphology', t("Büschelhaare neben entzündeten Follikeln", "İnflamasyonlu foliküller yanında demet saçlar", "Tufted hairs beside inflamed follicles")],
      ['history', t("Alter der ersten kahlen Stelle", "İlk açıklığın süresi", "Age of the first patch")]
    ],
    feedback: t("Wo zeigt sich der aktive Prozess?", "Aktif süreç nerede görülür?", "Where is the active process visible?"),
    result: t("Folliculitis decalvans ist möglich. Der entzündete Rand ist für die Diagnostik ergiebiger als die alte Narbe. Auch eine Pilzinfektion ausschließen. Wegen des drohenden dauerhaften Haarverlusts zeitnah abklären.", "Folikülitis dekalvans olası. İnflamasyonlu kenar eski skardan daha bilgilendiricidir. Mantar enfeksiyonunu da dışla. Kalıcı saç kaybı riski nedeniyle değerlendirmeyi geciktirme.", "Consider folliculitis decalvans. The inflamed margin is more informative than the old scar. Exclude fungal infection too. Prompt assessment matters because scarring can cause permanent hair loss."),
    sources: ["https://dermnetnz.org/topics/folliculitis-decalvans"]
  }),
  visit({
    id: 'sim-814', skill: 'communication', delayDays: 0,
    complaint: t("Auf einer Seite werden die Haare immer kürzer.", "Saçımın bir tarafı giderek kısalıyor.", "My hair keeps getting shorter on one side."),
    history: [
      [t("Finden Sie ganze Haare auf dem Kissen?", "Yastıkta uzun saç telleri görüyor musunuz?", "Do you find full-length hairs on the pillow?"),
       t("Eher kurze Stücke auf dem Schreibtisch.", "Daha çok masada kısa parçalar buluyorum.", "Mostly short fragments on my desk.")],
      [t("Was passiert mit den Händen beim Lesen?", "Okurken elleriniz ne yapıyor?", "What do your hands do while reading?"),
       t("Ich drehe und ziehe einzelne Haare, oft unbewusst.", "Bazen fark etmeden saç tellerimi kıvırıp çekiyorum.", "I twist and pull individual hairs, often without realising.")],
      [t("Wie belastet Sie das?", "Bu sizi nasıl etkiliyor?", "How does this affect you?"),
       t("Ich möchte aufhören, aber es gelingt mir nicht.", "Bırakmak istiyorum ama başaramıyorum.", "I want to stop but I can’t.")],
    ],
    exam: t("Unregelmäßige Lichtung frontoparietal. Haare in vielen Längen abgebrochen, Follikelöffnungen erhalten. Keine Schuppen.", "Frontopariyetal düzensiz seyrelme. Farklı uzunluklarda kırık saçlar, korunmuş folikül ağızları. Skuam yok.", "Irregular frontoparietal thinning with hairs broken at many lengths. Follicular openings preserved. No scale."),
    actions: [
      t("Trichoskopie und wertfreies Gespräch über Auslöser anbieten", "Trikoskopi yap, tetikleyicileri yargılamadan konuş", "Offer trichoscopy and a nonjudgmental discussion of triggers"),
      t("Ohne weitere Abklärung als kreisrunden Haarausfall behandeln", "Ek inceleme yapmadan alopesi areata tedavisi başla", "Treat as alopecia areata without further evaluation")
    ],
    reasons: [
      ['communication', t("Unbewusstes Ziehen mit Leidensdruck", "Farkında olmadan çekme ve bundan rahatsızlık", "Automatic pulling with distress")],
      ['morphology', t("Einseitige Verteilung allein", "Yalnız tek taraflı dağılım", "Unilateral distribution alone")]
    ],
    feedback: t("Wie lässt sich Unterstützung anbieten, ohne Schuld zuzuweisen?", "Suçlamadan nasıl destek sunarsın?", "How can you offer help without blame?"),
    result: t("Trichotillomanie ist möglich. Haarbruch und berichtetes Ziehen passen zusammen. Andere Ursachen prüfen und bei entsprechender Diagnose Verhaltenstherapie mit Habit-Reversal besprechen.", "Trikotillomani olası. Saç kırıkları ve çekme öyküsü uyumlu. Diğer nedenleri değerlendir ve tanı desteklenirse alışkanlığı tersine çevirme eğitimini içeren davranışçı terapiyi konuş.", "Trichotillomania is possible. Breakage fits the reported pulling. Assess other causes and discuss behavioural therapy with habit reversal if the diagnosis is supported."),
    sources: ["https://dermnetnz.org/topics/trichotillomania"]
  }),
  visit({
    id: 'sim-815', skill: 'history', delayDays: 1,
    complaint: t("Ein winziger Punkt unter dem Nagel schmerzt höllisch.", "Tırnağımın altında küçücük bir nokta çok ağrıyor.", "One tiny spot under my nail hurts terribly."),
    history: [
      [t("Was löst den Schmerz aus?", "Ağrıyı ne tetikliyor?", "What triggers the pain?"),
       t("Kaltes Wasser oder ganz leichter Druck.", "Soğuk su ya da çok hafif bası.", "Cold water or very light pressure.")],
      [t("Seit wann?", "Ne zamandır?", "For how long?"),
       t("Seit zwei Jahren, immer genau dort.", "İki yıldır hep aynı noktada.", "Two years, always the same spot.")],
      [t("Erinnern Sie sich an einen Unfall?", "Darbe hatırlıyor musunuz?", "Any injury you remember?"),
       t("Nein. Die Stelle wandert auch nicht nach vorne.", "Hayır. Leke ileri doğru da gitmiyor.", "No. The spot does not grow out either.")],
    ],
    exam: t("Unter dem Daumennagel ein bläulicher 4-mm-Fleck mit punktförmigem Druckschmerz. Nagelfalz reizlos.", "Başparmak tırnağı altında 4 mm mavimsi leke ve belirgin noktasal bası hassasiyeti. Tırnak kıvrımı sakin.", "Bluish 4 mm subungual spot on the thumb with exquisite point tenderness. Nail fold uninflamed."),
    actions: [
      t("Als Hämatom weiter abwarten", "Hematom kabul edip beklemeye devam et", "Continue to observe as a haematoma"),
      t("Nagelbett gezielt untersuchen und zur operativen Abklärung überweisen", "Tırnak yatağını hedefli incele ve cerrahi değerlendirmeye yönlendir", "Examine the nail bed and refer for surgical assessment")
    ],
    reasons: [
      ['history', t("Kälteempfindlichkeit und punktgenauer Schmerz", "Soğuk hassasiyeti ve noktasal ağrı", "Cold sensitivity and pinpoint pain")],
      ['morphology', t("Bläuliche Farbe allein", "Yalnız mavimsi renk", "Bluish colour alone")]
    ],
    feedback: t("Warum ist die kleine Fläche kein Argument fürs Abwarten?", "Küçük olması neden beklemek için yeterli değil?", "Why is small size insufficient reassurance?"),
    result: t("Ein subungualer Glomustumor kann trotz geringer Größe stärkste Schmerzen verursachen. Die ortsfeste Läsion spricht gegen einen herauswachsenden Bluterguss. Bildgebung kann bei der Lokalisation helfen, Histologie sichert die Diagnose.", "Subungual glomus tümörü küçükken bile şiddetli ağrı yapabilir. Sabit yerleşim tırnakla ilerleyen hematomla uyumsuzdur. Görüntüleme yerini belirlemeye yardımcı olabilir, tanı histolojiyle doğrulanır.", "A small subungual glomus tumour can cause severe pain. A fixed spot argues against a bruise growing out with the nail. Imaging can aid localisation and histology confirms the diagnosis."),
    sources: ["https://dermnetnz.org/topics/glomus-tumour", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5106475/"]
  }),
  visit({
    id: 'sim-816', skill: 'safety', delayDays: 0,
    complaint: t("Der Oberschenkel tat schon weh, bevor man etwas sah.", "Uyluğum daha hiçbir şey görünmeden ağrıyordu.", "My thigh hurt before there was anything to see."),
    history: [
      [t("Wie stark ist der Schmerz?", "Ağrı ne kadar şiddetli?", "How severe is the pain?"),
       t("Neun von zehn, selbst das Laken tut weh.", "On üzerinden dokuz, çarşaf bile acıtıyor.", "Nine out of ten. Even the sheet hurts.")],
      [t("Welche Vorerkrankungen haben Sie?", "Bilinen hastalıklarınız neler?", "What medical conditions do you have?"),
       t("Seit sechs Jahren Dialyse, dazu Diabetes.", "Altı yıldır diyalizdeyim, diyabetim de var.", "Six years on dialysis and I have diabetes.")],
      [t("Was hat sich seit gestern verändert?", "Dünden beri ne değişti?", "What has changed since yesterday?"),
       t("Die Mitte ist jetzt schwarz.", "Ortası artık siyah.", "The centre has turned black.")],
    ],
    exam: t("Extrem druckschmerzhafte, derbe Plaque mit verzweigter Purpura und zentraler Nekrose am proximalen Oberschenkel.", "Proksimal uylukta son derece hassas, sert, dallanan purpuralı ve merkezi nekrotik plak.", "Exquisitely tender indurated proximal thigh plaque with branching purpura and central necrosis."),
    actions: [
      t("Sofort stationär abklären, akut chirurgisch und nephrologisch beurteilen", "Hemen hastaneye sevk et, acil cerrahi ve nefrolojik değerlendirme sağla", "Arrange immediate hospital, surgical and renal assessment"),
      t("Ambulante Biopsie planen und Histologie abwarten", "Ayaktan biyopsi planla ve histolojiyi bekle", "Plan outpatient biopsy and await histology")
    ],
    reasons: [
      ['safety', t("Starker tiefer Schmerz vor rascher Nekrose", "Hızlı nekroz öncesi derin şiddetli ağrı", "Severe deep pain preceding rapid necrosis")],
      ['history', t("Dauer der Dialyse allein", "Yalnız diyaliz süresi", "Dialysis duration alone")]
    ],
    feedback: t("Welche zweite Gefahr darf nicht übersehen werden?", "Hangi ikinci tehlikeyi atlamamalısın?", "What other emergency must be considered?"),
    result: t("Kalziphylaxie ist möglich. Gleichzeitig muss sofort eine nekrotisierende Infektion ausgeschlossen werden. Schmerztherapie und Akutversorgung haben Priorität. Eine Biopsie wegen möglicher Wundkomplikationen individuell abwägen.", "Kalsifilaksi olası. Eş zamanlı olarak nekrotizan enfeksiyon acilen dışlanmalı. Ağrı kontrolü ve acil bakım önceliklidir. Yara komplikasyonları nedeniyle biyopsi kararı bireyselleştirilir.", "Calciphylaxis is possible. Urgently exclude necrotising infection in parallel. Prioritise acute care and pain relief. Weigh biopsy individually because of potential wound complications."),
    sources: ["https://dermnetnz.org/topics/calciphylaxis", "https://doi.org/10.1093/ckj/sfaf098", "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/necrotizing-fasciitis.html"]
  }),
  visit({
    id: 'sim-817', skill: 'differential', delayDays: 1,
    complaint: t("Seit dem Krankenhausaufenthalt juckt mein Rücken unerträglich.", "Hastanede yattığımdan beri sırtım dayanılmaz kaşınıyor.", "My back has been itching terribly since my hospital stay."),
    history: [
      [t("Wann begann es?", "Ne zaman başladı?", "When did it start?"),
       t("Nach einigen Tagen Bettruhe.", "Birkaç gün yatakta kaldıktan sonra.", "After several days in bed.")],
      [t("Was verschlimmert es?", "Ne artırıyor?", "What makes it worse?"),
       t("Unter der warmen Decke schwitze ich stark.", "Kalın yorganın altında çok terliyorum.", "I sweat heavily under a warm duvet.")],
      [t("Juckt es bei Kontaktpersonen auch?", "Yakınlarınızda da kaşıntı var mı?", "Are close contacts itchy too?"),
       t("Nein, zu Hause nur bei mir.", "Hayır, evde yalnız bende.", "No, just me at home.")],
    ],
    exam: t("68-jähriger Mann. Kleine raue rote Papeln und einzelne verkrustete Bläschen über Brustbein und mittlerem Rücken. Keine erkennbaren Milbengänge.", "68 yaşında erkek. Sternum ve sırt ortasında küçük pürtüklü kırmızı papüller, yer yer krutlu veziküller. Görünür tünel yok.", "Man aged 68. Small rough red papules and scattered crusted vesicles over the sternum and mid-back. No visible burrows."),
    actions: [
      t("Skabies allein durch fehlende Kontaktfälle ausschließen", "Yakınlarında kaşıntı olmadığı için uyuzu dışla", "Exclude scabies solely because contacts are unaffected"),
      t("Verteilung und Wärmebezug prüfen, bei Unklarheit frische Papel biopsieren", "Dağılım ve ısı ilişkisini değerlendir, belirsizlikte yeni papülden biyopsi al", "Assess distribution and heat exposure, biopsy a fresh papule if unclear")
    ],
    reasons: [
      ['morphology', t("Papulovesikel zentral am Rumpf", "Gövde merkezinde papüloveziküller", "Central truncal papulovesicles")],
      ['history', t("Krankenhausaufenthalt allein", "Tek başına hastane yatışı", "Hospital stay alone")]
    ],
    feedback: t("Was könnte die Histologie zeigen?", "Histolojide ne görülebilir?", "What might histology show?"),
    result: t("Morbus Grover passt zu Alter, Lokalisation und Schwitzen. Fokale Akantholyse mit oder ohne Dyskeratose stützt die Diagnose. Fehlende Beschwerden bei Kontakten schließen Skabies nicht aus.", "Yaş, dağılım ve terleme Grover hastalığıyla uyumlu. Diskeratozun eşlik edebildiği fokal akantoliz tanıyı destekler. Temaslılarda yakınma olmaması uyuzu dışlamaz.", "Age, distribution and sweating fit Grover disease. Focal acantholysis with or without dyskeratosis supports it. Asymptomatic contacts do not rule out scabies."),
    sources: ["https://dermnetnz.org/topics/transient-acantholytic-dermatosis"]
  }),
  visit({
    id: 'sim-818', skill: 'communication', delayDays: 0,
    complaint: t("Warum geht die Gänsehaut an den Armen nie weg?", "Kollarımdaki tavuk derisi görünümü neden hiç geçmiyor?", "Why do the goosebumps on my arms never go away?"),
    history: [
      [t("Seit wann kennen Sie das?", "Ne zamandan beri var?", "How long has it been there?"),
       t("Seit der Kindheit. Meine Mutter hat das auch.", "Çocukluğumdan beri. Annemde de var.", "Since childhood. My mother has it too.")],
      [t("Wann ist es am stärksten?", "Ne zaman belirginleşiyor?", "When is it most noticeable?"),
       t("Im Winter bei trockener Haut.", "Kışın cildim kuruyunca.", "In winter when my skin is dry.")],
      [t("Was haben Sie ausprobiert?", "Neler denediniz?", "What have you tried?"),
       t("Ich schrubbe täglich. Dann wird es röter.", "Her gün keseliyorum. Sonra daha çok kızarıyor.", "I scrub every day. It gets redder afterwards.")],
    ],
    exam: t("Symmetrische raue follikuläre Papeln außen an den Oberarmen mit kleinen Hornpfropfen. Keine Pusteln.", "Üst kolların dış yüzünde küçük keratin tıkaçlı simetrik pürtüklü foliküler papüller. Püstül yok.", "Symmetric rough follicular papules with small keratin plugs on the outer upper arms. No pustules."),
    actions: [
      t("Gutartigen Verlauf erklären, Reibung reduzieren und rückfettende Pflege anbieten", "İyi huylu seyri anlat, sürtünmeyi azalt ve nemlendirici öner", "Explain the benign course, reduce friction and offer emollients"),
      t("Als bakterielle Follikulitis lokal antibiotisch behandeln", "Bakteriyel folikülit kabul edip topikal antibiyotik başla", "Start a topical antibiotic for bacterial folliculitis")
    ],
    reasons: [
      ['morphology', t("Hornpfropfen ohne Pusteln", "Püstülsüz keratin tıkaçları", "Keratin plugs without pustules")],
      ['history', t("Rötung nach dem Schrubben", "Kese sonrası kızarıklık", "Redness after scrubbing")]
    ],
    feedback: t("Was ist ein realistisches Behandlungsziel?", "Gerçekçi tedavi hedefi nedir?", "What is a realistic goal?"),
    result: t("Keratosis pilaris ist wahrscheinlich. Die raue Oberfläche lässt sich oft mit Pflege, etwa mit Urea, mildern. Eine dauerhafte vollständige Glättung ist nicht garantiert. Bei Reizung die Pflege anpassen.", "Keratozis pilaris olası. Üre içeren nemlendiriciler pürüzleri azaltabilir. Tam ve kalıcı düzelme garanti edilemez. Tahriş olursa bakımı değiştir.", "Keratosis pilaris is likely. Emollients such as urea creams may soften the roughness. Lasting clearance is not guaranteed. Adjust skin care if irritated."),
    sources: ["https://dermnetnz.org/topics/keratosis-pilaris"]
  }),
]
