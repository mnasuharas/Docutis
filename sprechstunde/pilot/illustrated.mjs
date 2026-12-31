// Fictional encounters. Each figure illustrates morphology only.
import { visit, t } from '../simulations/format.mjs'

export const illustrated = [
  visit({
    id: 'sim-781', skill: 'history', delayDays: 1,
    complaint: t('Die Stelle am kleinen Finger heilt einfach nicht.', 'Serçe parmağımdaki yara bir türlü geçmiyor.', 'The patch on my little finger just won’t heal.'),
    history: [
      [t('Seit wann besteht die Stelle?', 'Ne zamandır var?', 'When did this start?'),
       t('Seit Jahren. Sie wächst langsam.', 'Yıllardır var. Yavaş büyüyor.', 'Years ago. It grows slowly.')],
      [t('Was machen Sie in Ihrer Freizeit?', 'Boş zamanlarınızda neler yaparsınız?', 'What do you do in your spare time?'),
       t('Ich reinige mein Aquarium ohne Handschuhe.', 'Akvaryumumu eldivensiz temizlerim.', 'I clean my fish tank without gloves.')],
      [t('Was haben Sie schon versucht?', 'Şimdiye kadar ne denediniz?', 'What have you tried?'),
       t('Mehrere Kortisoncremes haben kaum geholfen.', 'Birkaç kortizonlu krem denedim, pek faydası olmadı.', 'Several steroid creams made little difference.')]
    ],
    exam: t('Einzelne rötlich-livide Plaque am rechten Kleinfinger. Die Beweglichkeit ist erhalten.', 'Sağ serçe parmakta tek, kırmızı mor plak. Eklem hareketleri korunmuş.', 'Solitary reddish-purple plaque on the right little finger. Range of motion is preserved.'),
    actions: [
      t('Biopsie für Histologie und gezielte Mikrobiologie planen', 'Histoloji ve hedefli mikrobiyolojik inceleme için biyopsi planla', 'Plan biopsy for histology and targeted microbiology'),
      t('Zunächst nur einen Epikutantest planen', 'Öncelikle yalnız yama testi planla', 'Start with patch testing alone'),
      t('Die bisherige Creme unverändert fortsetzen', 'Aynı kremleri sürdür', 'Continue the same creams')
    ],
    reasons: [
      ['history', t('Wasserkontakt und Verlauf passen zusammen.', 'Su teması ve kronik seyir birbiriyle uyumlu.', 'The aquatic exposure fits the time course.')],
      ['differential', t('Die Lokalisation allein spricht für ein Ekzem.', 'Yerleşim tek başına egzamayı düşündürüyor.', 'Location alone suggests eczema.')]
    ],
    feedback: t('Welche Information braucht das Labor?', 'Laboratuvara hangi bilgiyi iletirsin?', 'What should the laboratory know?'),
    result: t('Mycobacterium marinum. Im publizierten Fall waren keine säurefesten Stäbchen sichtbar. Kultur und molekulare Identifizierung sicherten die Diagnose. Den Verdacht mit dem Labor besprechen. Ein Epikutantest allein klärt die Infektion nicht.',
      'Mycobacterium marinum. Yayınlanan olguda aside dirençli basil görülmedi. Tanı kültür ve moleküler incelemeyle doğrulandı. Şüpheyi laboratuvara bildir. Yama testi tek başına enfeksiyonu açıklamaz.',
      'Mycobacterium marinum. No acid-fast bacilli were seen in the published case. Culture and molecular testing confirmed the diagnosis. Alert the laboratory to the suspicion. Patch testing alone cannot establish this infection.'),
    sources: ['https://doi.org/10.1186/s40409-015-0008-9']
  }),
  visit({
    id: 'sim-782', skill: 'differential', delayDays: 0,
    complaint: t('Die roten Ringe sind wieder da.', 'Kırmızı halkalar yine çıktı.', 'The red rings are back.'),
    history: [
      [t('Wann treten die Flecken auf?', 'Ne zaman çıkıyor?', 'When do they appear?'),
       t('Jeden Sommer. Im Herbst verschwinden sie.', 'Her yaz çıkıp sonbaharda kayboluyor.', 'Every summer. They clear in autumn.')],
      [t('Wie verändert sich ein einzelner Ring?', 'Tek bir halka nasıl değişiyor?', 'How does each ring change?'),
       t('Er wird langsam größer und juckt.', 'Yavaşça genişliyor ve kaşınıyor.', 'It expands slowly and itches.')],
      [t('Wie geht es Ihnen sonst?', 'Başka bir yakınmanız var mı?', 'How do you otherwise feel?'),
       t('Gut, kein Fieber, keine Gelenkschmerzen.', 'İyiyim, ateşim veya eklem ağrım yok.', 'Well, no fever or joint pain.')]
    ],
    exam: t('An Armen und Beinen mehrere anuläre Plaques, zum Teil mit feiner Schuppung am Rand.', 'Kol ve bacaklarda bazıları kenardan ince skuamlı anüler plaklar.', 'Multiple annular plaques on the arms and legs, some with fine peripheral scale.'),
    actions: [
      t('Allein nach der Ringform eine Tinea diagnostizieren', 'Sadece halka şekline bakarak tinea tanısı koy', 'Diagnose tinea from the ring shape alone'),
      t('Schuppen mykologisch untersuchen, bei Unklarheit biopsieren', 'Skuamdan mantar incelemesi yap, belirsizlik sürerse biyopsi al', 'Examine scale for fungi and biopsy if uncertainty persists')
    ],
    reasons: [
      ['morphology', t('Die Ringform ist spezifisch.', 'Halka şekli özgüldür.', 'The ring shape is specific.')],
      ['history', t('Verlauf und Schuppung müssen zusammenpassen.', 'Seyir ve skuam birlikte değerlendirilmeli.', 'Both the course and scale matter.')]
    ],
    feedback: t('Was spricht gegen einen vorschnellen Schluss?', 'Hangi bilgi erken tanı koymanı engeller?', 'What argues against jumping to a diagnosis?'),
    result: t('Jährlich rezidivierendes Erythema anulare centrifugum (EAC). Im Bericht stützten der saisonale Verlauf und die Histologie die Diagnose. Die KOH-Mikroskopie war negativ. Weder dieser Befund noch die Ringform allein beweist ein EAC.',
      'Her yıl tekrarlayan eritema anülare santrifüj (EAC). Yayında mevsimsel seyir ve histoloji tanıyı destekliyordu. KOH incelemesi negatifti. Tek başına negatif KOH ya da halka şekli EAC tanısı koydurmaz.',
      'Annually recurring erythema annulare centrifugum (EAC). The seasonal course and histology supported the diagnosis in the report. KOH microscopy was negative. Neither this finding nor the ring shape alone establishes EAC.'),
    sources: ['https://doi.org/10.1186/s13256-015-0718-1']
  }),
  visit({
    id: 'sim-783', skill: 'safety', delayDays: 1,
    complaint: t('Jetzt schmerzen neben dem Ausschlag auch die Gelenke.', 'Döküntüye bir de eklem ağrısı eklendi.', 'Now my joints hurt as well as having this rash.'),
    history: [
      [t('Wann fing der Ausschlag an?', 'Döküntü ne zaman başladı?', 'When did the rash begin?'),
       t('Erst nach meinem 65. Geburtstag.', '65 yaşından sonra başladı.', 'Only after I turned 65.')],
      [t('Gibt es frühere Hautbefunde?', 'Önceki deri incelemelerinde ne söylendi?', 'Any previous skin reports?'),
       t('Die erste Biopsie wurde als tiefes EAC gedeutet.', 'İlk biyopsi derin EAC olarak yorumlandı.', 'The first biopsy was interpreted as deep EAC.')],
      [t('Was fiel im Blut auf?', 'Kan tetkiklerinde ne çıktı?', 'Were any blood tests abnormal?'),
       t('Die Entzündungswerte bleiben hoch, ich habe eine Anämie.', 'İltihap değerlerim yüksek seyrediyor, kansızlığım var.', 'My inflammatory markers remain high and I have anaemia.')]
    ],
    exam: t('Älterer Mann mit ausgedehnten, palpabel derben anulären Plaques und geschwollenen Gelenken.', 'İleri yaşta erkek. Yaygın, palpasyonla sert anüler plaklar ve eklem şişliği var.', 'Older man with widespread indurated annular plaques and swollen joints.'),
    actions: [
      t('Systemisch abklären, Hämatologie und Rheumatologie einbeziehen', 'Hematoloji ve romatoloji ile sistemik değerlendirme yap', 'Investigate systemic disease with haematology and rheumatology'),
      t('Nur die Haut im Verlauf kontrollieren', 'Yalnız deri bulgularını izle', 'Follow up the skin lesions alone')
    ],
    reasons: [
      ['safety', t('Arthritis und Anämie erfordern eine neue Einordnung.', 'Artrit ve anemi yeniden değerlendirmeyi gerektirir.', 'Arthritis and anaemia warrant reassessment.')],
      ['morphology', t('Der alte Befund erklärt alle Symptome.', 'Eski biyopsi tüm belirtileri açıklıyor.', 'The previous biopsy explains every symptom.')]
    ],
    feedback: t('Welche Befunde erklärt die erste Biopsie nicht?', 'İlk biyopsi hangi bulguları açıklamıyor?', 'Which findings does the first biopsy leave unexplained?'),
    result: t('VEXAS-Syndrom. Bei später Manifestation, systemischer Entzündung und auffälligem Blutbild die Diagnose neu prüfen. Im publizierten Fall bestätigte eine somatische pathogene UBA1-Variante den Verdacht. Ein Hautfoto kann das Syndrom nicht sichern.',
      'VEXAS sendromu. Geç başlangıç, sistemik inflamasyon ve kan sayımı bozukluğu tanıyı yeniden sorgulatmalı. Yayınlanan olguda somatik patojenik UBA1 varyantı şüpheyi doğruladı. Deri fotoğrafı tek başına tanı koydurmaz.',
      'VEXAS syndrome. Late onset, systemic inflammation and an abnormal blood count should prompt reassessment. A pathogenic somatic UBA1 variant confirmed the suspicion in the published case. A skin photograph alone cannot establish this syndrome.'),
    sources: ['https://doi.org/10.1093/omcr/omag121']
  })
]

export const figures = {
  'sim-781': ['w781', 'Sette et al. (2015)', t('Plaque am Kleinfinger', 'Serçe parmakta plak', 'Plaque on the little finger')],
  'sim-782': ['w782', 'Mandel et al. (2015)', t('Anuläre Plaques an Armen und Beinen', 'Kol ve bacaklarda anüler plaklar', 'Annular plaques on arms and legs')],
  'sim-783': ['w783', 'Tesch et al. (2026)', t('Ausgedehnte rötliche Plaques in vier Ansichten', 'Yaygın kırmızı plakların dört görünümü', 'Four views of widespread red plaques')]
}
