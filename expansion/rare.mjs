import { t, visit } from '../sprechstunde/simulations/format.mjs'

export const rare = [
  visit({
    id: 'sim-701', skill: 'followup', delayDays: 2,
    complaint: t('Unter der Kleidung breiten sich die Flecken langsam aus.', 'Giysilerimin altında kalan lekeler yavaş yavaş büyüyor.', 'The patches under my clothes are slowly spreading.'),
    history: [
      [t('Wann ist Ihnen die erste Stelle aufgefallen?', 'İlk lekeyi ne zaman fark ettiniz?', 'When did you first notice a patch?'),
       t('Vor drei Jahren an der Hüfte. Inzwischen sind mehrere dazugekommen.', 'Üç yıl önce kalçamda başladı. Sonra yenileri çıktı.', 'Three years ago on my hip. More have appeared since.')],
      [t('Wie wirken die bisherigen Cremes?', 'Şimdiye kadarki kremler nasıl etki etti?', 'How have the creams worked?'),
       t('Mit Kortison verblassen die Stellen, kommen aber wieder.', 'Kortizonla soluyorlar ama yine belirginleşiyorlar.', 'They fade with steroid cream but come back.')],
      [t('Was ergab die erste Gewebeprobe?', 'İlk biyopside ne çıktı?', 'What did the first biopsy show?'),
       t('Nur eine unspezifische Entzündung. Ich hatte bis zum Vortag gecremt.', 'Özgül olmayan iltihap dediler. Bir gün öncesine kadar kortizon sürmüştüm.', 'Just nonspecific inflammation. I used the steroid until the day before.')]
    ],
    exam: t('An Gesäß und proximalen Oberschenkeln asymmetrisch verteilte, unterschiedlich große, fein schuppende rötlich braune Flecken. Einzelne Areale wirken knittrig.', 'Kalçalarda ve uylukların üst bölümünde asimetrik, farklı boyutlarda, ince skuamlı kızıl kahverengi yamalar var. Bazı alanlar ince kırışık görünüyor.', 'Asymmetric red-brown patches of varying sizes with fine scale on the buttocks and upper thighs. Some areas appear finely wrinkled.'),
    actions: [
      t('Verlauf fotografisch dokumentieren und kontrollieren', 'Seyri fotoğraflarla belgeleyip kontrol planla', 'Document the distribution and arrange photographic follow-up'),
      t('Nach abgestimmter Therapiepause mehrere typische Stellen biopsieren', 'Tedaviye planlı ara verip birkaç tipik odaktan biyopsi al', 'Plan a treatment break and biopsy several representative sites'),
      t('Vorbefund mit der Dermatopathologie besprechen', 'Önceki sonucu dermatopatolojiyle değerlendir', 'Review the previous specimen with dermatopathology')
    ],
    reasons: [
      ['history', t('Die Vorbehandlung kann den Befund verändern.', 'Önceki tedavi bulguları değiştirebilir.', 'Recent treatment may alter histology.')],
      ['morphology', t('Die Herde unterscheiden sich voneinander.', 'Odakların görünümü birbirinden farklı.', 'The lesions differ in appearance.')],
      ['differential', t('Auch ein Ekzem kann vorübergehend abblassen.', 'Egzama da geçici olarak solabilir.', 'Eczema can also fade temporarily.')]
    ],
    feedback: t('Wie viel Sicherheit gibt eine einzelne Probe unter Therapie?', 'Tedavi sırasında alınan tek biyopsi ne kadar güven verir?', 'How reassuring is one biopsy taken during treatment?'),
    result: t('Neben einem Ekzem kommt eine frühe Mycosis fungoides infrage. Die erste Probe schließt sie nicht aus. Nach ärztlich geplanter Kortisonpause mehrere repräsentative Herde biopsieren und Klinik und Histologie zusammen beurteilen. Bei unklarem Befund Verlaufskontrollen vereinbaren.', 'Egzamanın yanı sıra erken mikozis fungoides de düşünülebilir. İlk biyopsi bunu dışlamaz. Hekim gözetiminde topikal kortizona ara verildikten sonra birkaç tipik odaktan biyopsi alınmalı, klinik ve histoloji birlikte yorumlanmalı. Sonuç belirsizse izlem planlanmalı.', 'Consider early mycosis fungoides as well as eczema. The first biopsy does not exclude it. After a supervised topical steroid break, sample several representative lesions and correlate histology with the clinical picture. Arrange follow-up if findings remain inconclusive.'),
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC9673193/']
  }),
  visit({
    id: 'sim-702', skill: 'safety', delayDays: 0,
    complaint: t('Seit der Wundreinigung ist das Loch am Bein größer geworden.', 'Yara temizlendiğinden beri bacağımdaki oyuk büyüdü.', 'The hole in my leg got bigger after the wound was cleaned.'),
    history: [
      [t('Wie fing es an?', 'Nasıl başladı?', 'How did it start?'),
       t('Vor sechs Tagen mit einer kleinen Eiterblase am Schienbein.', 'Altı gün önce kaval kemiğimin üzerinde küçük, irinli bir kabarcık vardı.', 'Six days ago with a small pustule on my shin.')],
      [t('Wie geht es Ihnen jetzt?', 'Şu anda nasılsınız?', 'How do you feel now?'),
       t('Die Schmerzen nehmen rasch zu. Fieber habe ich nicht gemessen.', 'Ağrı hızla artıyor. Ateşimi ölçmedim.', 'The pain is getting worse fast. I haven’t checked my temperature.')],
      [t('Welche Vorerkrankungen haben Sie?', 'Bilinen hastalıklarınız neler?', 'What other medical conditions do you have?'),
       t('Ich werde wegen Colitis ulcerosa behandelt.', 'Ülseratif kolit nedeniyle tedavi görüyorum.', 'I’m being treated for ulcerative colitis.')]
    ],
    exam: t('Sehr druckschmerzhaftes, rasch wachsendes Ulkus prätibial mit lividem, unterminiertem Rand und geröteter Umgebung.', 'Tibia önünde hızla genişleyen, dokunmakla çok ağrılı, morumsu, altı oyuk kenarlı ülser ve çevresinde eritem.', 'A rapidly enlarging, exquisitely tender pretibial ulcer with a violaceous undermined border and surrounding erythema.'),
    actions: [
      t('Sofort klinisch und chirurgisch auf tiefe Infektion prüfen lassen', 'Derin enfeksiyon için hemen acil ve cerrahi değerlendirme sağla', 'Arrange immediate emergency and surgical assessment for deep infection'),
      t('Parallel die Dermatologie zur Randbiopsie hinzuziehen', 'Eş zamanlı olarak kenar biyopsisi için dermatolojiye danış', 'In parallel, involve dermatology to plan an edge biopsy'),
      t('Bei der Notfallabklärung Gewebe für Kulturen sichern', 'Acil değerlendirme sırasında kültür için doku al', 'Obtain tissue cultures during emergency assessment')
    ],
    reasons: [
      ['safety', t('Schmerz und Tempo sind Warnzeichen.', 'Ağrı ve hızlı ilerleme alarm bulgularıdır.', 'Pain and rapid progression are warning signs.')],
      ['history', t('Die Wunde wuchs nach einem Eingriff.', 'Yara müdahale sonrası büyüdü.', 'The wound enlarged after a procedure.')],
      ['morphology', t('Der Rand ist livide und unterminiert.', 'Kenar morumsu ve altı oyuk.', 'The edge is violaceous and undermined.')]
    ],
    feedback: t('Welche Gefahr darf die Abklärung der Hauterkrankung nicht verzögern?', 'Deri hastalığını araştırırken hangi tehlikeye müdahale gecikmemeli?', 'What emergency must the skin work-up never delay treating?'),
    result: t('Sofort in der Klinik eine nekrotisierende Infektion abklären und bei Verdacht unverzüglich chirurgisch handeln. Nicht auf die Histologie warten. Auch Pyoderma gangraenosum ist möglich. Randbiopsie und Kulturen helfen bei der Abgrenzung. Unnötiges Débridement kann durch Pathergie schaden.', 'Nekrotizan enfeksiyon açısından hemen hastanede değerlendirme ve şüphe halinde gecikmeden cerrahi müdahale gerekir. Histoloji beklenmez. Piyoderma gangrenozum da olasıdır. Kenar biyopsisi ve kültürler ayrıma yardımcı olur. Gereksiz debridman paterji nedeniyle yarayı büyütebilir.', 'Assess immediately in hospital for necrotising infection. If suspected, urgent surgical management must not wait for histology. Pyoderma gangrenosum is also possible. Edge biopsy and cultures help distinguish mimics. Unnecessary debridement can worsen the ulcer through pathergy.'),
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC9362768/', 'https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/']
  }),
  visit({
    id: 'sim-703', skill: 'history', delayDays: 0,
    complaint: t('Die Knöchel sind rot und beim Föhnen werden meine Arme müde.', 'Parmak eklemlerim kızardı, saçımı kuruturken kollarım yoruluyor.', 'My knuckles are red and my arms tire when I dry my hair.'),
    history: [
      [t('Wie kommen Sie aus einem tiefen Sessel hoch?', 'Alçak koltuktan nasıl kalkıyorsunuz?', 'How do you get out of a low chair?'),
       t('Seit vier Wochen drücke ich mich mit beiden Händen hoch.', 'Dört haftadır iki elimle destek alıyorum.', 'For four weeks I’ve had to push up with both hands.')],
      [t('Verschlucken Sie sich beim Trinken?', 'Su içerken boğazınıza kaçıyor mu?', 'Do you choke when drinking?'),
       t('Nein, das klappt gut.', 'Hayır, rahat içiyorum.', 'No, drinking is fine.')],
      [t('Haben Sie Luftnot oder trockenen Husten?', 'Nefes darlığınız veya kuru öksürüğünüz var mı?', 'Any breathlessness or dry cough?'),
       t('Nein, auf der Treppe machen mir die Beine zu schaffen.', 'Hayır, merdivende bacaklarım zorlanıyor.', 'No, it’s my legs that struggle on stairs.')]
    ],
    exam: t('Symmetrische violettrote, flache Papeln über Fingergrund- und Mittelgelenken. Kraft bei Schulterabduktion und Hüftbeugung beidseits vermindert.', 'El parmaklarının metakarpofalangeal ve proksimal interfalangeal eklemlerinde simetrik, mor kırmızı, yassı papüller. İki taraflı omuz abdüksiyonu ve kalça fleksiyonu zayıf.', 'Symmetric flat violaceous papules over the MCP and PIP joints. Shoulder abduction and hip flexion are weak bilaterally.'),
    actions: [
      t('Muskelkraft dokumentieren und CK bestimmen', 'Kas gücünü kaydet ve CK ölç', 'Document strength and measure CK'),
      t('Dringliche interdisziplinäre Myositisabklärung organisieren', 'Gecikmeden multidisipliner miyozit değerlendirmesi düzenle', 'Arrange urgent multidisciplinary assessment for myositis'),
      t('Schluckfunktion und Lungenbeteiligung gezielt prüfen', 'Yutma işlevini ve akciğer tutulumunu araştır', 'Assess swallowing and pulmonary involvement')
    ],
    reasons: [
      ['morphology', t('Die Papeln sitzen genau über den Gelenken.', 'Papüller tam eklem üzerlerinde.', 'The papules sit directly over joints.')],
      ['differential', t('Die Schwäche betrifft beide Schulter- und Beckengürtelregionen.', 'Omuz ve pelvik kuşak kasları iki taraflı zayıf.', 'Both shoulder and pelvic girdle muscles are weak.')],
      ['safety', t('Eine Organbeteiligung kann die Dringlichkeit ändern.', 'Organ tutulumu aciliyeti değiştirebilir.', 'Organ involvement can change urgency.')]
    ],
    feedback: t('Welche Befunde erklärt ein isoliertes Handekzem schlecht?', 'Hangi bulgular tek başına el egzamasıyla zor açıklanır?', 'Which findings would isolated hand eczema struggle to explain?'),
    result: t('Gottron-Papeln und symmetrische proximale Schwäche sprechen für Dermatomyositis. Die Myositis und eine mögliche Lungenbeteiligung zeitnah fachärztlich abklären. Ein normaler CK-Wert schließt die Erkrankung nicht aus. Neue Atemnot oder Schluckstörungen erfordern sofortige Beurteilung.', 'Gottron papülleri ve simetrik proksimal güçsüzlük dermatomiyoziti düşündürür. Miyozit ve olası akciğer tutulumu gecikmeden uzmanlarca araştırılmalı. Normal CK hastalığı dışlamaz. Yeni nefes darlığı veya yutma güçlüğü derhal değerlendirilmelidir.', 'Gottron papules and symmetric proximal weakness suggest dermatomyositis. Arrange prompt specialist assessment of muscle and lung involvement. A normal CK does not exclude the disease. New breathing or swallowing difficulty warrants immediate assessment.'),
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC5898966/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7021146/', 'https://doi.org/10.1002/art.42860']
  }),
  visit({
    id: 'sim-704', skill: 'differential', delayDays: 1,
    complaint: t('Nach den Quaddeln bleiben dunkle Flecken.', 'Kabarıklıklar sönünce koyu lekeler kalıyor.', 'My welts leave dark marks.'),
    history: [
      [t('Wie lange bleibt dieselbe Quaddel?', 'Tek bir kabarıklık ne kadar sürüyor?', 'How long does one welt last?'),
       t('Die am Arm habe ich vorgestern umrandet. Sie ist noch da.', 'Kolumdakinin çevresini iki gün önce çizdim. Hâlâ duruyor.', 'I outlined one on my arm two days ago. It’s still there.')],
      [t('Wie fühlen sich die Stellen an?', 'Bu alanlarda ne hissediyorsunuz?', 'How do the spots feel?'),
       t('Sie brennen mehr als sie jucken.', 'Kaşıntıdan çok yanma var.', 'They burn more than they itch.')],
      [t('Was fällt Ihnen sonst auf?', 'Başka yakınmanız var mı?', 'What else have you noticed?'),
       t('Seit einigen Wochen schmerzen auch meine Knie.', 'Birkaç haftadır dizlerim de ağrıyor.', 'My knees have also ached for several weeks.')]
    ],
    exam: t('Am Stamm und an den Armen ödematöse Plaques mit einzelnen nicht wegdrückbaren Punkten. Daneben bräunliche Flecken.', 'Gövde ve kollarda yer yer basmakla solmayan noktalar içeren ödemli plaklar ve yanlarında kahverengimsi lekeler.', 'Oedematous plaques with scattered non-blanching dots on the trunk and arms, alongside brownish patches.'),
    actions: [
      t('Eine frische aktive Läsion biopsieren', 'Yeni, aktif bir lezyondan biyopsi al', 'Biopsy a fresh active lesion'),
      t('Urin und Nierenfunktion prüfen', 'İdrar tahlili ve böbrek işlevlerini değerlendir', 'Check urinalysis and kidney function'),
      t('Komplement bestimmen und Systemzeichen erfragen', 'Kompleman düzeylerini ölç ve sistemik belirtileri sorgula', 'Check complement and assess systemic symptoms')
    ],
    reasons: [
      ['history', t('Einzelne Quaddeln bleiben über einen Tag bestehen.', 'Her bir kabarıklık bir günden uzun sürüyor.', 'Individual wheals persist beyond a day.')],
      ['morphology', t('Die Haut bleibt nach dem Abschwellen verfärbt.', 'Şişlik indikten sonra renk değişikliği kalıyor.', 'Discolouration persists after swelling subsides.')],
      ['safety', t('Gelenkbeschwerden können auf weitere Beteiligung hinweisen.', 'Eklem yakınmaları sistemik tutuluma işaret edebilir.', 'Joint pain may signal systemic involvement.')]
    ],
    feedback: t('Warum ist die Dauer einer einzelnen Quaddel wichtiger als die Gesamtdauer des Schubs?', 'Tek bir plağın süresi neden tüm atağın süresinden daha ayırt edici?', 'Why does the duration of a single wheal matter more than that of the entire flare?'),
    result: t('Brennende Quaddeln über 24 Stunden mit Restpigmentierung sprechen für eine Urtikariavaskulitis. Zur Abgrenzung von spontaner Urtikaria eine aktive Läsion histologisch untersuchen. Urin, Kreatinin und Komplement helfen, Organbeteiligung und Risiko einzuschätzen.', '24 saatten uzun süren, yanan ve pigmentasyon bırakan ürtikeryal plaklar ürtikeryal vasküliti düşündürür. Spontan ürtikerden ayırmak için aktif lezyonun histolojisi değerlendirilir. İdrar tahlili, kreatinin ve kompleman düzeyleri organ tutulumu ve risk değerlendirmesine yardımcı olur.', 'Burning wheals lasting over 24 hours with residual pigmentation suggest urticarial vasculitis. Examine an active lesion histologically to distinguish it from spontaneous urticaria. Urinalysis, creatinine and complement help assess systemic involvement and risk.'),
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC10587388/', 'https://doi.org/10.3389/falgy.2022.808543']
  }),
  visit({
    id: 'sim-705', skill: 'morphology', delayDays: 0,
    complaint: t('Erst dieser Juckreiz, jetzt kommen Blasen dazu.', 'Önce kaşınıyordum, şimdi su kabarcıkları da çıktı.', 'First the itching, now blisters too.'),
    history: [
      [t('Seit wann juckt es?', 'Kaşıntı ne zamandır var?', 'How long have you been itching?'),
       t('Seit zwei Monaten. Mit 81 habe ich so etwas noch nie erlebt.', 'İki aydır. 81 yaşındayım, böyle bir şey yaşamadım.', 'For two months. I’m 81 and have never had this before.')],
      [t('Wie entwickeln sich die Blasen?', 'Kabarcıklar nasıl değişiyor?', 'How do the blisters evolve?'),
       t('Seit gestern kommen neue dazu. Die meisten platzen nicht.', 'Dünden beri yenileri çıkıyor. Çoğu patlamıyor.', 'New ones have appeared since yesterday. Most stay intact.')],
      [t('Haben Sie wunde Stellen im Mund oder Augenbeschwerden?', 'Ağızda yara veya göz yakınması var mı?', 'Any mouth sores or eye symptoms?'),
       t('Nein, nur die Haut juckt.', 'Hayır, yalnızca derim kaşınıyor.', 'No, just the itchy skin.')]
    ],
    exam: t('Pralle klare Blasen auf urtikariellen Plaques am Unterbauch und an den Oberschenkeln. Mundschleimhaut unauffällig.', 'Alt karında ve uyluklarda ürtikeryal plaklar üzerinde berrak içerikli gergin büller. Ağız mukozası doğal.', 'Tense clear blisters on urticarial plaques on the lower abdomen and thighs. Oral mucosa appears normal.'),
    actions: [
      t('Frischen Blasenrand für Histologie biopsieren', 'Histoloji için yeni bül kenarından biyopsi al', 'Biopsy a fresh blister edge for histology'),
      t('Blasenfreie Nachbarhaut für direkte Immunfluoreszenz biopsieren', 'Direkt immünfloresan için komşu bülsüz deriden biyopsi al', 'Sample adjacent non-blistered skin for direct immunofluorescence'),
      t('Ergänzend BP180-Antikörper bestimmen', 'Ek olarak BP180 antikorlarına bak', 'Add BP180 antibody testing')
    ],
    reasons: [
      ['differential', t('Die Spalthöhe hilft bei der Einordnung.', 'Ayrışmanın seviyesi ayırıcı tanıya yardımcı olur.', 'The level of cleavage helps distinguish blistering disorders.')],
      ['safety', t('Die Entnahmestelle beeinflusst die Aussagekraft.', 'Örnekleme bölgesi sonucun güvenilirliğini etkiler.', 'Sampling site affects diagnostic yield.')],
      ['communication', t('Die beiden Proben beantworten unterschiedliche Fragen.', 'İki örnek farklı soruları yanıtlar.', 'The two samples answer different questions.')]
    ],
    feedback: t('Warum werden zwei verschiedene Hautstellen benötigt?', 'Neden iki ayrı bölgeden örnek almak gerekir?', 'Why sample two different sites?'),
    result: t('Ein bullöses Pemphigoid ist wahrscheinlich. Zeitnah dermatologisch abklären. Die Histologie am frischen Blasenrand zeigt die Spalthöhe. Für direkte Immunfluoreszenz separat blasenfreie Nachbarhaut entnehmen. Typisch sind lineare IgG- oder C3-Ablagerungen entlang der Basalmembran. Serologie ergänzt die Diagnostik.', 'Büllöz pemfigoid olasıdır. Dermatolojik değerlendirme geciktirilmemeli. Yeni bülün kenarından alınan histoloji ayrışma düzeyini gösterir. Direkt immünfloresan için komşu bülsüz deriden ayrı örnek alınır. Bazal membran boyunca lineer IgG veya C3 birikimi tipiktir. Seroloji tanıyı destekler.', 'Bullous pemphigoid is likely. Arrange prompt dermatology assessment. Histology of a fresh blister edge locates the split. Take a separate sample of adjacent non-blistered skin for direct immunofluorescence. Linear IgG or C3 along the basement membrane is typical. Serology complements these tests.'),
    sources: ['https://doi.org/10.1111/jdv.18220']
  })
]
