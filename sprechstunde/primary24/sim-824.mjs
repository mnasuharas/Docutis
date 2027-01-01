import { detailed } from './detailed.mjs'

export default detailed(824, 'history', 'advanced', 'patient', 2, {
  who: "Frau, 61 Jahre|61 yaşında kadın|Woman, 61",
  visit: "Hausärztliche Überweisung|Aile hekimi sevki|GP referral",
  opening: "Ich kratze mich nachts wund. Welche Creme hilft endlich?|Gece kaşıya kaşıya yara yaptım. Hangi krem işe yarayacak artık?|I scratch myself raw at night. Is there a cream that actually helps?",
  answers: [
    "Vor 3 Monaten an den Handflächen.|3 ay önce avuçlarımda.|On my palms 3 months ago.",
    "Jetzt überall, besonders an den Sohlen.|Şimdi her yerde, özellikle tabanlarda.|Everywhere now, especially the soles.",
    "Fettcreme macht die Haut weicher, der Juckreiz bleibt.|Yağlı krem yumuşatıyor ama kaşıntı geçmiyor.|Greasy cream softens the skin but I still itch.",
    "Seit Jahren dieselbe Blutdrucktablette, nichts Neues.|Yıllardır aynı tansiyon hapı, yeni ilaç yok.|Same blood pressure pill for years, nothing new.",
    "Hoher Blutdruck, sonst nichts bekannt.|Tansiyon dışında bilinen hastalığım yok.|High blood pressure, nothing else known.",
    "Ich schlafe kaum noch.|Artık pek uyuyamıyorum.|I'm barely sleeping."
  ],
  probes: [
    ["onset","Wie sah die Haut vor dem Kratzen aus?|Kaşımadan önce deri nasıldı?|What did the skin look like before scratching?","Ganz normal, keine Flecken.|Normaldi, leke yoktu.|Quite normal, no marks.","negative"],
    ["symptoms","Fieber, Gewichtsverlust, Nachtschweiß oder Gelbfärbung?|Ateş, kilo kaybı, gece terlemesi veya sararma?|Fever, weight loss, night sweats or yellowing?","Nichts davon.|Hiçbiri yok.|None of those.","negative"],
    ["contacts","Wen juckt es noch zu Hause?|Evde başka kim kaşınıyor?|Who else itches at home?","Meinen Mann jedenfalls nicht.|Eşimde yok.|My husband doesn't.","negative"],
    ["environment","Was hat sich bei der Wäsche geändert?|Çamaşır yıkamada ne değişti?|Any laundry changes?","Das gleiche Waschmittel wie früher.|Hep aynı deterjan.|Same detergent as before.","neutral"]
  ],
  exam: [
    ["distribution","Gesamte Haut und Zwischenfinger ansehen|Tüm deri ve parmak aralarını incelemek|Examine skin including finger webs","positive","Lineare Exkoriationen in Reichweite, leichte Xerose, kein Primärexanthem oder Gang.|Ulaşılabilen yerlerde çizgisel ekskoriasyon, hafif kseroz, primer döküntü veya tünel yok.|Linear excoriations within reach, mild xerosis, no primary rash or burrows."],
    ["nodes","Lymphknoten und Bauch untersuchen|Lenf düğümleri ve karnı incelemek|Check nodes and abdomen","negative","Keine tastbaren Lymphknotenpakete oder Organomegalie.|Ele gelen lenf düğümü paketi veya organomegali yok.|No palpable nodal masses or organ enlargement."],
    ["eyes","Skleren prüfen|Skleraları incelemek|Inspect sclerae","negative","Kein sichtbarer Ikterus.|Görünür sarılık yok.|No visible jaundice."]
  ],
  tests: [
    ["later","Basislabor einschließlich AP, GGT und Bilirubin|ALP, GGT ve bilirubin içeren temel tetkikler|Baseline screen including ALP, GGT and bilirubin","positive","AP und GGT deutlich erhöht, Bilirubin bei Abnahme normal. Übriges Basislabor unauffällig.|ALP ve GGT belirgin yüksek, örnek alındığında bilirubin normal. Diğer temel sonuçlar olağan.|ALP and GGT markedly raised, bilirubin normal at sampling. Rest of screen unremarkable.","supported","Cholestatische Muster können auch ohne Ikterus auffallen.|Sarılık olmadan da kolestatik patern görülebilir.|Cholestatic patterns can occur without jaundice."],
    ["none","Breites Nahrungsmittelallergiepanel|Geniş besin alerjisi paneli|Broad food allergy panel","unavailable","Keine gezielte Fragestellung.|Hedefli soru yok.|No specific trigger identified.","unnecessary","Eine reproduzierbare Sofortreaktion fehlt.|Tekrarlanabilir ani reaksiyon yok.|No reproducible immediate reaction."]
  ],
  dx: [
    ["supported","Pruritus mit möglicher Systemursache|Sistemik neden olasılıklı pruritus|Pruritus with possible systemic cause","Bei primär unauffälliger Haut ist systemischer Pruritus abzuklären.|Başlangıçta normal deride sistemik kaşıntı nedenleri araştırılmalı.|Initially normal skin warrants assessment for systemic causes of itch."],
    ["conditional","Xerose als alleiniger Auslöser|Tek neden olarak kseroz|Xerosis as the sole trigger","Trockenheit trägt bei, erklärt die Intensität nur teilweise.|Kuruluk katkıda bulunur, şiddeti kısmen açıklar.|Dryness contributes but only partly explains severity."],
    ["incomplete","Skabies bei nächtlichem Juckreiz|Gece kaşıntısı nedeniyle uyuz|Scabies causing nocturnal itch","Nachts typisch, aber Gänge und Kontaktfälle fehlen.|Gece tipik ama tünel ve temaslı vaka yok.|Night itch fits but burrows and affected contacts are lacking."]
  ],
  planPrompt: "Was gehört zur ersten Abklärung?|İlk değerlendirmede ne gerekir?|What belongs in the first workup?",
  plan: [
    ["supported","Basislabor und Medikamentenabgleich|Temel tetkikler ve ilaç kontrolü|Baseline tests and medication review","Blutbild mit Differenzierung, BSG, CRP, Ferritin, Nierenwerte, Leberprofil, LDH, TSH und Glukosestoffwechsel prüfen.|Diferansiyel kan sayımı, sedimantasyon, CRP, ferritin, böbrek ve karaciğer testleri, LDH, TSH ve glukoz metabolizmasına bakın.|Check differential count, ESR, CRP, ferritin, renal and liver profiles, LDH, TSH and glucose metabolism."],
    ["alternative","Basisdiagnostik zeitnah über Hausarztpraxis koordinieren|Temel incelemeyi aile hekimiyle hızla düzenlemek|Coordinate prompt first-line tests via GP","Bei vereinbartem Befundrücklauf gut umsetzbar.|Sonuç takibi planlanırsa uygun.|Reasonable with agreed tracking."],
    ["incomplete","Intensivierte Rückfettung für weitere Wochen|Haftalarca daha yoğun nemlendirme|Intensify emollients for several more weeks","Pflege begleitet die Ursachensuche.|Bakım neden araştırmasına eşlik eder.|Skin care complements investigation."],
    ["unnecessary","Primär aus einer Kratzspur biopsieren|Önce kaşıma izinden biyopsi almak|Biopsy a scratch mark first","Sekundäre Veränderungen liefern oft wenig Information.|İkincil değişiklikler sıkça az bilgi verir.|Secondary changes often yield little information."]
  ],
  when: "Nach 2 Tagen|2 gün sonra|After 2 days",
  withResult: "Sie fragt, ob normales Bilirubin Entwarnung bedeutet. Seit heute ist der Urin dunkel. Kein Fieber oder Schmerz.|Normal bilirubinin rahatlatıcı olup olmadığını soruyor. Bugün idrarı koyulaşmış. Ateş ve ağrı yok.|She asks if normal bilirubin is reassuring. Her urine turned dark today. No fever or pain.",
  review: "Zur Befundbesprechung berichtet sie neu über dunklen Urin, kein Fieber oder Schmerz.|Sonuç görüşmesinde yeni koyu idrar bildiriyor, ateş ve ağrı yok.|At review she reports new dark urine without fever or pain.",
  rescue: "Sie ruft wegen neuem dunklem Urin an. Kein Fieber oder Schmerz.|İdrarı yeni koyulaştığı için arıyor. Ateş ve ağrı yok.|She calls about new dark urine. No fever or pain.",
  returnPrompt: "Wie reagieren Sie auf die neue Urinfarbe?|İdrar rengi değişince ne yaparsınız?|How do you respond to the urine change?",
  follow: [
    ["supported","Heute internistisch abklären, Leberprofil und Sonografie|Bugün dahili değerlendirme, karaciğer testleri ve ultrason|Medical review today, liver tests and ultrasound","Urin prüfen, Leberwerte einsehen oder erheben und Gallenwege sonografisch beurteilen.|İdrarı inceleyin, karaciğer testlerini kontrol edin veya isteyin ve safra yollarını ultrasonla değerlendirin.|Check urine, obtain or review liver tests and assess bile ducts by ultrasound."],
    ["incomplete","Flüssigkeitszufuhr steigern und nächste Woche rückfragen|Sıvıyı artırıp gelecek hafta telefonla kontrol etmek|Increase fluids and check by phone next week","Konzentrierter Urin ist möglich, das Gesamtbild verlangt Abklärung.|Konsantre idrar olabilir, tüm tablo araştırma gerektiriyor.|Concentrated urine is possible but the whole picture needs assessment."],
    ["unsafe","Eine autoimmune Gallengangserkrankung direkt behandeln|Otoimmün safra yolu hastalığını doğrudan tedavi etmek|Start treatment for autoimmune biliary disease","Die Ursache ist offen, insbesondere eine Obstruktion.|Özellikle tıkanıklık dahil neden henüz belirsiz.|The cause remains open, including obstruction."],
    ["incomplete","Zuerst eine dermatologische Lichttherapie planen|Önce dermatolojik fototerapi planlamak|Arrange dermatological phototherapy first","Symptomkontrolle klärt den Urinbefund nicht.|Semptom kontrolü idrar bulgusunu açıklamaz.|Symptom control does not explain dark urine."]
  ],
  objective: "Primäre und sekundäre Effloreszenzen trennen|Primer ve sekonder lezyonları ayırmak|Separate primary and secondary lesions",
  clue: "Die Kratzspuren folgten dem generalisierten Juckreiz.|Kaşıma izleri yaygın kaşıntıdan sonra gelişti.|Scratch marks followed generalised itch.",
  safety: "Fieber mit Ikterus oder Oberbauchschmerz erfordert Notfallabklärung.|Sarılık veya üst karın ağrısıyla ateş acil değerlendirme gerektirir.|Fever with jaundice or upper abdominal pain needs emergency assessment.",
  takeaway: "Fragen Sie, wie die Haut vor dem Kratzen aussah.|Kaşımadan önce derinin nasıl olduğunu sorun.|Ask how the skin looked before scratching.",
  changes: "Neue Blasen lenken zur erneuten dermatologischen Diagnostik.|Yeni büller yeniden dermatolojik inceleme gerektirir.|New blisters prompt renewed dermatological assessment.",
  reconsider: "Erklärt leichte Trockenheit diesen Schlafverlust?|Hafif kuruluk bu uykusuzluğu açıklıyor mu?|Does mild dryness explain this sleep loss?",
  detail: "Erhöhte AP mit erhöhter GGT stützt einen hepatobiliären Ursprung, keine einzelne Diagnose.|ALP ve GGT yüksekliği hepatobiliyer kökeni destekler, özgül tanı koydurmaz.|Raised ALP with raised GGT supports a hepatobiliary origin without specifying the cause.",
  gap: "Wer verfolgt ausstehende Laborbefunde?|Bekleyen sonuçları kim izleyecek?|Who tracks outstanding results?"
})
