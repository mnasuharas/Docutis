import { t, visit } from '../sprechstunde/simulations/format.mjs'

// These histories, examination findings and follow-up observations are fictional.
// Links are clinical references only. No images are sourced from these pages.
export const common = [
  visit({
    id: 'sim-706', skill: 'morphology', delayDays: 0,
    complaint: t('Auf meinem Handrücken wächst ein Ring aus kleinen Knötchen.', 'Elimin üstünde küçük kabarıklıklar halka şeklinde büyüyor.', 'A ring of tiny bumps is growing on the back of my hand.'),
    history: [
      [t('Wie hat es angefangen?', 'Nasıl başladı?', 'How did it start?'),
       t('Vor vier Monaten mit drei Knötchen. Jetzt ist die Mitte wieder frei.', 'Dört ay önce üç kabarıklık vardı. Şimdi ortası açıldı.', 'Four months ago there were three bumps. The middle is clear now.')],
      [t('Juckt oder schuppt sich die Stelle?', 'Kaşınıyor ya da pullanıyor mu?', 'Does it itch or flake?'),
       t('Nein, die Haut fühlt sich glatt an.', 'Hayır, yüzeyi pürüzsüz.', 'No, the surface feels smooth.')],
      [t('Haben Sie etwas aufgetragen?', 'Üzerine bir şey sürdünüz mü?', 'Have you applied anything?'),
       t('Nur meine normale Handcreme.', 'Yalnızca her zamanki el kremimi.', 'Just my usual hand cream.')]
    ],
    exam: t('Über dem rechten Handrücken ein 3 cm großer Ring aus festen, hautfarbenen bis rosigen Papeln. Keine Randschuppung. Die Mitte ist leicht eingesunken.', 'Sağ el sırtında sert, deri renginde ve pembe papüllerin oluşturduğu 3 cm çapında halka. Kenarda skuam yok. Merkez hafif çökük.', 'A 3 cm ring of firm skin-coloured to pink papules on the back of the right hand. No peripheral scale. The centre is slightly depressed.'),
    actions: [
      t('Den Rand bei seitlichem Licht inspizieren und abtasten', 'Kenarı yandan ışıkla incele ve palpe et', 'Inspect the rim with side lighting and palpate it'),
      t('Weitere Papeln an Händen und Füßen suchen', 'El ve ayaklarda başka papül ara', 'Look for other papules on the hands and feet'),
      t('Klären, wann eine Biopsie sinnvoll wäre', 'Biyopsinin ne zaman yararlı olacağını değerlendir', 'Discuss when biopsy would be useful')
    ],
    reasons: [
      ['morphology', t('Ein tastbarer Papelsaum unterscheidet sich von einem Schuppenrand.', 'Ele gelen papül dizisi ile skuamlı kenar farklı bulgulardır.', 'A palpable row of papules differs from a scaly border.')],
      ['differential', t('Auch eine Pilzinfektion kann ringförmig wachsen.', 'Mantar enfeksiyonu da halka şeklinde büyüyebilir.', 'A fungal infection can also grow in a ring.')],
      ['communication', t('Die Sorge vor Ansteckung sollte angesprochen werden.', 'Bulaşma kaygısını konuşmak gerekir.', 'Concerns about transmission deserve discussion.')]
    ],
    feedback: t('Welcher Befund am Rand würde Sie eher an eine Tinea denken lassen?', 'Kenarda hangi bulgu tinea olasılığını artırırdı?', 'Which finding at the rim would make tinea more likely?'),
    result: t('Der glatte Ring aus festen Papeln spricht für ein lokalisiertes Granuloma anulare. Eine schuppende Randzone würde den Verdacht eher auf eine Tinea lenken. Bei typischem, beschwerdefreiem Befund ist Beobachten möglich. Bleibt die Diagnose unklar, kann eine Biopsie helfen.', 'Sert papüllerden oluşan pürüzsüz halka lokalize granüloma anülareyi düşündürür. Kenarda skuam olsaydı tinea olasılığı artardı. Tipik ve yakınmasız lezyon izlenebilir. Tanı belirsiz kalırsa biyopsi yardımcı olabilir.', 'A smooth ring of firm papules favours localised granuloma annulare. Scale at the edge would shift suspicion towards tinea. Observation is reasonable for a typical asymptomatic lesion. Biopsy may help if the diagnosis remains uncertain.'),
    sources: ['https://dermnetnz.org/topics/granuloma-annulare']
  }),
  visit({
    id: 'sim-707', skill: 'differential', delayDays: 0,
    complaint: t('Beim Haareschneiden ist hinten eine kahle Stelle aufgefallen.', 'Saçımı kestirirken arkada saçsız bir alan fark edildi.', 'My hairdresser noticed a bare patch at the back.'),
    history: [
      [t('Seit wann ist die Stelle sichtbar?', 'Ne zamandır görülüyor?', 'When was it first noticed?'),
       t('Seit zwei Wochen. Beim letzten Schnitt war da nichts.', 'İki haftadır. Önceki kesimde yoktu.', 'Two weeks ago. It was not there at my last haircut.')],
      [t('Gab es Schmerzen, Krusten oder Juckreiz?', 'Ağrı, kabuklanma veya kaşıntı oldu mu?', 'Any pain, crusting or itching?'),
       t('Nein, ich hätte es selbst nicht bemerkt.', 'Hayır, kendim fark etmezdim.', 'No, I would never have noticed.')],
      [t('Sind andere Stellen betroffen?', 'Başka bölgelerde de dökülme var mı?', 'Any hair loss elsewhere?'),
       t('Die Augenbrauen sind unverändert. Am Bart fehlt mir seit gestern ein kleines Stück.', 'Kaşlarım aynı. Dün sakalımda da küçük bir açıklık gördüm.', 'My eyebrows look the same. Yesterday I noticed a tiny gap in my beard.')]
    ],
    exam: t('Am Hinterkopf ein rundes, glattes, scharf begrenztes haarloses Areal mit erhaltenen Follikelöffnungen. Keine Schuppen oder Pusteln. Am Kinn eine zweite kleine Lücke.', 'Oksipital bölgede yuvarlak, pürüzsüz, keskin sınırlı alopesik alan. Folikül ağızları korunmuş. Skuam ve püstül yok. Çenede ikinci küçük odak var.', 'A smooth, sharply defined round patch of hair loss on the occiput with preserved follicular openings. No scale or pustules. A second small patch on the chin.'),
    actions: [
      t('Den Rand trichoskopisch untersuchen', 'Odağın kenarını trikoskopi ile incele', 'Examine the margin with trichoscopy'),
      t('Die gesamte Kopfhaut untersuchen und den Befall dokumentieren', 'Saçlı derinin tamamını muayene et ve yaygınlığı kaydet', 'Examine the entire scalp and document the extent'),
      t('Nägel und übrige Körperbehaarung beurteilen', 'Tırnakları ve diğer kıllı bölgeleri değerlendir', 'Assess the nails and other hair-bearing sites')
    ],
    reasons: [
      ['differential', t('Erhaltene Follikelöffnungen sprechen gegen eine ausgeprägte Vernarbung.', 'Folikül ağızlarının korunması belirgin skarlaşma aleyhinedir.', 'Preserved follicular openings argue against established scarring.')],
      ['morphology', t('Kurze Haare am Rand können Hinweise auf Aktivität geben.', 'Kenardaki kısa kıllar aktiviteyi gösterebilir.', 'Short hairs at the edge can suggest disease activity.')],
      ['followup', t('Der Ausgangsbefund erleichtert spätere Vergleiche.', 'Başlangıç bulguları sonraki karşılaştırmaları kolaylaştırır.', 'Baseline findings help assess later changes.')]
    ],
    feedback: t('Was würden Sie bei fehlenden Follikelöffnungen neu bewerten?', 'Folikül ağızları kaybolmuş olsaydı hangi olasılığı yeniden değerlendirirdin?', 'What would you reconsider if follicular openings were absent?'),
    result: t('Am Rand zeigen sich kurze Haare, die zur Kopfhaut hin dünner werden. Diese Ausrufezeichenhaare stützen zusammen mit dem glatten Herd den Verdacht auf aktive Alopecia areata. Fehlende Follikelöffnungen wären Anlass, eine vernarbende Alopezie abzuklären.', 'Kenarda saçlı deriye doğru incelen kısa kıllar görülüyor. Bu ünlem işareti kılları pürüzsüz odakla birlikte aktif alopesi areatayı destekler. Folikül ağızları kaybolmuş olsaydı skatrisyel alopesi araştırılmalıydı.', 'Short hairs at the edge taper towards the scalp. These exclamation mark hairs and the smooth patch support active alopecia areata. Loss of follicular openings would warrant investigation for scarring alopecia.'),
    sources: ['https://dermnetnz.org/topics/alopecia-areata', 'https://dermnetnz.org/topics/trichoscopy-of-localised-cicatricial-hair-loss']
  }),
  visit({
    id: 'sim-708', skill: 'followup', delayDays: 0,
    complaint: t('Nach der Behandlung sind die hellen Flecken am Rücken noch da.', 'Tedaviden sonra sırtımdaki açık renkli lekeler hâlâ duruyor.', 'The pale patches on my back are still there after treatment.'),
    history: [
      [t('Wann traten die Flecken auf?', 'Lekeler ne zaman çıktı?', 'When did the patches appear?'),
       t('Im heißen Sommer nach dem Trainingslager, wie im Vorjahr.', 'Geçen yılki gibi yaz sıcağında antrenman kampından sonra.', 'In hot weather after training camp, just like last year.')],
      [t('Was hat sich seit der Behandlung verändert?', 'Tedaviden beri ne değişti?', 'What has changed since treatment?'),
       t('Seit zwei Wochen rieseln keine Schüppchen mehr. Neue Flecken sehe ich nicht.', 'İki haftadır pullanma yok. Yeni leke görmedim.', 'No flaking for two weeks. I have seen no new spots.')],
      [t('Wurde vor der Behandlung eine Probe genommen?', 'Tedaviden önce örnek alındı mı?', 'Was a sample taken before treatment?'),
       t('Ja, die Praxis hat mir den Befund mitgegeben.', 'Evet, raporu da yanımda getirdim.', 'Yes, I brought a copy of the report.')]
    ],
    exam: t('Am oberen Rücken zahlreiche teils zusammenfließende hypopigmentierte Flecken. Auch bei vorsichtigem Schaben keine feine Schuppung.', 'Sırtın üst bölümünde yer yer birleşen çok sayıda hipopigmente makül. Hafif kazımayla da ince skuam yok.', 'Numerous partly confluent hypopigmented macules on the upper back. No fine scale even on gentle scraping.'),
    actions: [
      t('Den früheren mikroskopischen Befund prüfen', 'Önceki mikroskopi sonucunu incele', 'Review the earlier microscopy report'),
      t('Andere Stellen am Oberkörper auf Schuppung prüfen', 'Üst gövdede başka skuamlı odak ara', 'Look for scaling elsewhere on the upper trunk'),
      t('Besprechen, wann eine erneute Untersuchung sinnvoll ist', 'Ne zaman tekrar muayene gerektiğini konuş', 'Discuss when reassessment would help')
    ],
    reasons: [
      ['history', t('Der Zeitpunkt der Probenentnahme ist entscheidend.', 'Örneğin ne zaman alındığı önemli.', 'The timing of sampling matters.')],
      ['morphology', t('Schuppung kann auf fortbestehende Aktivität hinweisen.', 'Skuam devam eden aktiviteyi düşündürebilir.', 'Scale can suggest ongoing activity.')],
      ['communication', t('Die Hautfarbe kann sich erst verzögert angleichen.', 'Deri renginin düzelmesi zaman alabilir.', 'Skin colour can take time to recover.')]
    ],
    feedback: t('Belegt ein früherer positiver Befund, dass die Erkrankung heute noch aktiv ist?', 'Önceki pozitif sonuç hastalığın bugün hâlâ aktif olduğunu gösterir mi?', 'Does a previous positive test establish activity today?'),
    result: t('Im Kalilaugenpräparat vor der Behandlung fanden sich kurze Hyphen und Hefezellen, passend zu Pityriasis versicolor. Ohne neue Herde oder Schuppung kann die Restaufhellung noch Wochen bis Monate bestehen. Sie allein rechtfertigt keine erneute Therapie.', 'Tedavi öncesi KOH preparatında pitiriyazis versikolor ile uyumlu kısa hifler ve maya hücreleri görülmüş. Yeni odak veya skuam olmadan da renk açılması haftalarca hatta aylarca sürebilir. Tek başına bu bulgu tedaviyi tekrarlamak için yeterli değildir.', 'The pretreatment KOH preparation showed short hyphae and yeast cells consistent with pityriasis versicolor. Pale areas can persist for weeks or months without new lesions or scale. Residual colour change alone does not justify retreatment.'),
    sources: ['https://dermnetnz.org/topics/pityriasis-versicolor']
  }),
  visit({
    id: 'sim-709', skill: 'communication', delayDays: 0,
    complaint: t('Die weißen Stellen an beiden Handgelenken fallen mir jeden Tag mehr auf.', 'İki bileğimdeki beyaz alanlar her gün daha çok gözüme çarpıyor.', 'The white patches on both wrists are getting more noticeable.'),
    history: [
      [t('Seit wann sehen Sie die Flecken?', 'Lekeleri ne zamandır görüyorsunuz?', 'How long have you noticed them?'),
       t('Seit einem halben Jahr. Eine kleine Stelle am Mund ist neu.', 'Altı aydır. Ağız kenarımdaki küçük leke yeni.', 'Six months. A small patch beside my mouth is new.')],
      [t('War die Haut dort vorher entzündet?', 'Öncesinde bu alanlarda kızarıklık veya döküntü oldu mu?', 'Was there a rash there beforehand?'),
       t('Nein, weder Ausschlag noch Juckreiz.', 'Hayır, döküntü veya kaşıntı olmadı.', 'No rash or itching.')],
      [t('Was belastet Sie besonders?', 'Sizi en çok ne rahatsız ediyor?', 'What worries you most?'),
       t('Bei der Arbeit fragen alle danach. Ich trage jetzt lange Ärmel.', 'İş yerinde herkes soruyor. Artık uzun kollu giyiniyorum.', 'People keep asking about it at work. I wear long sleeves now.')]
    ],
    exam: t('Beide Handgelenke zeigen symmetrische, scharf begrenzte milchweiße Areale ohne Schuppung. Kleiner ähnlicher Fleck am linken Mundwinkel.', 'Her iki bilekte simetrik, keskin sınırlı, süt beyazı, skuamsız alanlar. Sol ağız köşesinde benzer küçük makül.', 'Symmetric sharply demarcated milky-white patches without scale on both wrists. A similar small macule at the left corner of the mouth.'),
    actions: [
      t('Die Areale im abgedunkelten Raum mit der Wood-Lampe prüfen', 'Karanlık odada Wood lambasıyla incele', 'Examine under a Wood lamp in a dark room'),
      t('Die Ausdehnung dokumentieren und nach weiteren Stellen suchen', 'Yaygınlığı kaydet ve başka odak ara', 'Document extent and look for additional sites'),
      t('Belastung und persönliche Behandlungsziele besprechen', 'Yaşamına etkisini ve tedaviden beklentilerini konuş', 'Explore the impact and personal treatment goals')
    ],
    reasons: [
      ['morphology', t('Der Kontrast hilft, die Grenzen zu erkennen.', 'Kontrast artışı sınırları görmeyi kolaylaştırır.', 'Increased contrast helps define the margins.')],
      ['history', t('Neu hinzugekommene Flecken sprechen für Aktivität.', 'Yeni lekeler aktiviteyi düşündürür.', 'New lesions suggest activity.')],
      ['communication', t('Auch kleine sichtbare Stellen können sehr belasten.', 'Görünür yerde küçük lekeler bile kişiyi çok etkileyebilir.', 'Even small visible patches can cause considerable distress.')]
    ],
    feedback: t('Wie würden Sie zwischen stärkerem Farbkontrast und tatsächlicher Ausbreitung unterscheiden?', 'Kontrast artışı ile gerçek yayılmayı nasıl ayırırsın?', 'How would you distinguish increased contrast from actual spread?'),
    result: t('Unter der Wood-Lampe treten die depigmentierten Areale deutlich hervor. Der erworbene symmetrische Befund passt zu nichtsegmentaler Vitiligo. Der neue Herd am Mund spricht für Aktivität. Verlauf und Belastung sollten getrennt erfasst werden.', 'Wood lambasında depigmente alanlar belirginleşiyor. Edinsel, simetrik dağılım nonsegmental vitiligoyla uyumlu. Ağız kenarındaki yeni odak aktiviteyi düşündürüyor. Yayılım ve yaşam kalitesine etkisi ayrı ayrı izlenmeli.', 'The depigmented areas stand out under the Wood lamp. The acquired symmetric pattern fits non-segmental vitiligo. The new patch near the mouth suggests activity. Track spread and impact on daily life separately.'),
    sources: ['https://dermnetnz.org/topics/vitiligo']
  }),
  visit({
    id: 'sim-710', skill: 'history', delayDays: 0,
    complaint: t('Beide Schienbeine tun weh, als hätte ich mich überall gestoßen.', 'İki kaval kemiğimin üstü de bir yere çarpmışım gibi ağrıyor.', 'Both shins hurt as if I had bumped them all over.'),
    history: [
      [t('Wie hat sich das entwickelt?', 'Nasıl ilerledi?', 'How did this develop?'),
       t('Seit zehn Tagen kommen neue rote Knoten. Die ersten sehen jetzt wie blaue Flecken aus.', 'On gündür yeni kırmızı şişlikler çıkıyor. İlk çıkanlar morluk gibi oldu.', 'New red lumps have appeared for ten days. The first ones now look bruised.')],
      [t('Gab es kürzlich einen Infekt?', 'Yakın zamanda enfeksiyon geçirdiniz mi?', 'Any recent infection?'),
       t('Vor drei Wochen hatte ich starke Halsschmerzen. Ein Abstrich wurde nicht gemacht.', 'Üç hafta önce boğazım çok ağrıdı. Sürüntü alınmadı.', 'Three weeks ago I had a severe sore throat. No swab was taken.')],
      [t('Wie geht es den Gelenken und der Atmung?', 'Eklemlerinizde ya da solunumunuzda sorun var mı?', 'Any joint or breathing symptoms?'),
       t('Beide Knöchel schmerzen. Seit zwei Wochen habe ich trockenen Husten, aber keine Luftnot.', 'İki ayak bileğim de ağrıyor. İki haftadır kuru öksürüğüm var ama nefes darlığım yok.', 'Both ankles ache. I have had a dry cough for two weeks but no breathlessness.')]
    ],
    exam: t('Kreislauf stabil. Beidseits prätibial mehrere druckschmerzhafte subkutane Knoten, teils rot, teils livide. Keine Ulzeration. Beide Sprunggelenke leicht geschwollen.', 'Hemodinami stabil. Her iki pretibial bölgede basmakla ağrılı, bazıları kırmızı, bazıları morumsu subkutan nodüller. Ülserasyon yok. İki ayak bileğinde hafif şişlik var.', 'Haemodynamically stable. Multiple tender red to violaceous subcutaneous nodules on both shins without ulceration. Mild bilateral ankle swelling.'),
    actions: [
      t('Wegen Husten und Gelenkbefund ein Röntgenbild des Thorax veranlassen', 'Öksürük ve eklem bulguları nedeniyle akciğer grafisi iste', 'Arrange a chest radiograph given the cough and ankle findings'),
      t('Hinweise auf einen vorausgegangenen Streptokokkeninfekt prüfen', 'Geçirilmiş streptokok enfeksiyonuna ilişkin kanıtları araştır', 'Investigate evidence of preceding streptococcal infection'),
      t('Medikamente, Darmsymptome und Tuberkulosekontakte erfragen', 'İlaçları, bağırsak yakınmalarını ve tüberküloz temasını sor', 'Ask about medicines, bowel symptoms and tuberculosis exposure')
    ],
    reasons: [
      ['differential', t('Die Gelenkbeschwerden und der Husten könnten zusammenhängen.', 'Eklem yakınmaları ile öksürük bağlantılı olabilir.', 'Joint symptoms and cough may be linked.')],
      ['history', t('Halsschmerzen allein belegen keinen bestimmten Erreger.', 'Boğaz ağrısı tek başına etkeni göstermez.', 'A sore throat alone does not identify the pathogen.')],
      ['safety', t('Auch eine systemische Grunderkrankung kommt infrage.', 'Altta sistemik bir hastalık olabilir.', 'An underlying systemic disease is possible.')]
    ],
    feedback: t('Welche Erklärung für die Knoten könnten Sie übersehen, wenn Sie sich auf den Halsinfekt festlegen?', 'Boğaz enfeksiyonuna odaklanırsan nodüllerin hangi nedenini atlayabilirsin?', 'What cause of the nodules might you overlook by focusing on the sore throat?'),
    result: t('Der Hautbefund passt zu Erythema nodosum. Im Röntgenbild zeigen sich beidseits vergrößerte Hiluslymphknoten. Zusammen mit den Sprunggelenkbeschwerden spricht das für ein Löfgren-Syndrom. Eine internistische Abklärung einschließlich möglicher infektiöser Ursachen ist angezeigt.', 'Deri bulguları eritema nodozumla uyumlu. Akciğer grafisinde bilateral hiler lenfadenopati var. Ayak bileği yakınmalarıyla birlikte Löfgren sendromunu düşündürür. Olası enfeksiyöz nedenleri de kapsayan dahili değerlendirme gerekir.', 'The skin findings fit erythema nodosum. Chest radiography shows bilateral hilar lymphadenopathy. Together with ankle symptoms this suggests Löfgren syndrome. Arrange medical assessment that also considers infectious causes.'),
    sources: ['https://dermnetnz.org/topics/erythema-nodosum']
  })
]
