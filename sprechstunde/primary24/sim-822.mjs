import { detailed } from './detailed.mjs'

export default detailed(822, 'safety', 'advanced', 'patient', 0, {
  who: "Frau, 49 Jahre|49 yaşında kadın|Woman, 49",
  visit: "Akuttermin wegen Gesichtsrötung|Yüz kızarıklığı için akut randevu|Urgent visit for facial redness",
  opening: "Meine Wangen glühen wieder. Und links tut mir jetzt das Auge weh.|Yanaklarım yine yanıyor. Şimdi bir de sol gözüm ağrıyor.|My cheeks are burning again. Now my left eye hurts too.",
  answers: [
    "Seit Jahren werde ich bei Wärme knallrot.|Yıllardır sıcakta kıpkırmızı oluyorum.|For years I've flushed in the heat.",
    "Seit Monaten Sandgefühl, seit heute links richtiger Schmerz.|Aylardır kum hissi, bugün solda gerçek ağrı başladı.|Gritty for months, actual pain on the left today.",
    "Eine kühle Kompresse half kurz.|Soğuk kompres kısa süre iyi geldi.|A cool compress helped briefly.",
    "Zurzeit keine, auch keine Tropfen.|Şu anda yok, damla da kullanmıyorum.|None currently, no drops either.",
    "Sonst bin ich gesund.|Başka bir rahatsızlığım yok.|Otherwise well.",
    "Kann ich nachher selbst heimfahren?|Birazdan kendim araba kullanıp eve gidebilir miyim?|Can I drive myself home?"
  ],
  probes: [
    ["previous","Was war früher an den Lidern los?|Daha önce kapaklarda ne oldu?|Any past lid problems?","Ständig diese dicken Knubbel am Lidrand.|Kapak kenarında sürekli şişlik çıkıyor.|I keep getting lumps on the lid margins.","positive"],
    ["symptoms","Wie sind Licht und Sehen heute?|Bugün ışık ve görme nasıl?|How are light and vision today?","Licht sticht. Links sehe ich verschwommen.|Işık batıyor. Solda bulanık görüyorum.|Light hurts. Left side is blurry.","positive"],
    ["environment","Kontaktlinsen, Verletzung oder Spritzer?|Lens, yaralanma veya göze sıçrama oldu mu?|Contacts, injury or splashes?","Nur Brille, kein Unfall.|Sadece gözlük, kaza olmadı.|Just glasses, no accident.","negative"],
    ["contacts","Wer hat ähnliche Beschwerden?|Kimde benzer yakınmalar var?|Anyone with similar symptoms?","Niemand im Büro.|Ofiste kimse yok.|Nobody at work.","negative"]
  ],
  exam: [
    ["eyes","Lidkanten und Bindehaut inspizieren|Kapak kenarları ve konjonktivaya bakmak|Inspect lid margins and conjunctiva","positive","Lidrandteleangiektasien beidseits, links starke Injektion.|İki kapak kenarında telenjiektazi, solda belirgin hiperemi.|Bilateral lid margin telangiectasia, marked left injection."],
    ["eyes","Sekret und Pupillen vergleichen|Akıntı ve pupilleri kıyaslamak|Compare discharge and pupils","negative","Kein Eiter, keine sichtbare Anisokorie.|İrin veya görünür anizokori yok.|No pus or visible anisocoria."],
    ["distribution","Gesicht bei Tageslicht prüfen|Yüzü gün ışığında incelemek|Inspect face in daylight","positive","Zentrofaziales Erythem mit Papeln und feinen Gefäßen.|Orta yüzde eritem, papüller ve ince damarlar.|Central facial erythema, papules and fine vessels."]
  ],
  tests: [
    ["now","Seitengetrennter Visus mit Brille|Gözlükle her gözün görme keskinliği|Corrected acuity in each eye","positive","Links gegenüber rechts vermindert.|Sol sağdan düşük.|Reduced on left compared with right.","supported","Seitenvergleich bei Übergabe nennen, keinen Zeitverlust riskieren.|Farkı devirde bildirin, gecikmeyin.|Report asymmetry at handover if obtainable without delay."],
    ["none","Routinemäßige Bindehautkultur vor Zuweisung|Sevk öncesi rutin konjonktiva kültürü|Routine conjunctival culture before referral","unavailable","Kein Sofortbefund.|Hemen sonuç yok.|No immediate result.","unnecessary","Ein Abstrich klärt die Hornhaut nicht.|Sürüntü korneayı değerlendirmez.|A swab cannot assess the cornea."]
  ],
  dx: [
    ["supported","Okuläre Rosazea mit möglicher Keratitis|Olası keratitli oküler rozase|Ocular rosacea with possible keratitis","Rezidivierende Lidbeschwerden und Gesichtsbefund passen zu okulärer Rosazea. Die Schmerzursache bleibt offen.|Tekrarlayan kapak sorunları ve yüz bulguları oküler rozaseye uyar. Ağrının nedeni henüz açık değil.|Recurrent lid problems and facial signs fit ocular rosacea. The cause of pain remains open."],
    ["alternative","Akute anteriore Uveitis als Schmerzursache|Ağrı nedeni olarak akut ön üveit|Acute anterior uveitis causing pain","Schmerz und Lichtscheu passen auch hierzu. Spaltlampe nötig.|Ağrı ve fotofobi buna da uyar. Biyomikroskopi gerekir.|Pain and photophobia fit too. Slit lamp assessment needed."],
    ["incomplete","Unkomplizierte allergische Konjunktivitis|Komplike olmayan alerjik konjonktivit|Uncomplicated allergic conjunctivitis","Rötung passt. Sehverlust und Schmerz sind untypisch.|Kızarıklık uyar. Görme kaybı ve ağrı atipiktir.|Redness fits. Visual loss and pain are atypical."]
  ],
  planPrompt: "Wo soll die Patientin jetzt hin?|Hasta şimdi nereye gitmeli?|Where should she go now?",
  plan: [
    ["supported","Jetzt begleitet in die Augennotaufnahme|Hemen refakatle göz aciline|Accompanied to eye emergency care now","Schmerz mit Photophobie oder Visusabfall ist ein Notfall. Nicht selbst fahren.|Fotofobi veya görme kaybıyla ağrı acildir. Araç kullanmamalı.|Pain with photophobia or reduced acuity is an emergency. No driving."],
    ["alternative","Sofortige direkte augenärztliche Übernahme vereinbaren|Derhal göz uzmanının devralmasını sağlamak|Arrange immediate direct ophthalmic assessment","Nur bei verbindlicher sofortiger Übernahme und sicherem Transport.|Ancak derhal kabul ve güvenli ulaşım sağlanırsa.|Requires immediate acceptance and safe transport."],
    ["unsafe","Mit Lidpflege bis zur morgigen Frühsprechstunde|Sabah polikliniğine kadar kapak bakımı|Lid hygiene until tomorrow's early clinic","Bei chronischer Reizung hilfreich, heute droht Sehschaden.|Kronik tahrişte yararlı, bugün görme tehlikede.|Useful for chronic irritation, vision is at risk today."],
    ["unsafe","Tränenersatz und Kontrolle nach Feierabend|Suni gözyaşı ve mesai bitiminde kontrol|Artificial tears and reassessment after work","Trockenheit erklärt den akuten Wechsel nicht ausreichend.|Kuruluk ani değişimi yeterince açıklamaz.|Dryness poorly explains the sudden change."]
  ],
  when: "Bei der Übergabe|Devir sırasında|At handover",
  review: "Kurz vor der Übergabe fragt sie nach alten kortisonhaltigen Augentropfen.|Devirden hemen önce evdeki eski kortizonlu göz damlasını soruyor.|Just before handover she asks about old steroid eye drops.",
  rescue: "Im Rückruf berichtet sie schlechteres Sehen und fragt nach alten Kortisontropfen.|Telefonda görmesinin kötüleştiğini söylüyor ve eski kortizon damlasını soruyor.|She calls with worsening vision and asks about old steroid drops.",
  returnPrompt: "Was sagen Sie zu den Tropfen?|Damla için ne dersiniz?|What do you advise about the drops?",
  follow: [
    ["supported","Nicht anwenden, sofort Hornhaut prüfen lassen|Kullanmamak, korneayı derhal değerlendirtmek|Hold drops, seek immediate corneal assessment","Infektiöse Keratitis muss mitbedacht werden. Augenärztliche Notfallabklärung jetzt.|Enfeksiyöz keratit de düşünülmeli. Şimdi acil göz değerlendirmesi gerekir.|Infectious keratitis is also possible. Emergency eye assessment now."],
    ["unsafe","Früheres Tropfschema bis zur Untersuchung nutzen|Muayeneye kadar eski damla düzenine dönmek|Reuse the previous regimen pending assessment","Eine frühere Indikation gilt nicht automatisch erneut.|Eski endikasyon bugün geçerli olmayabilir.|A previous indication may not apply today."],
    ["unsafe","Wirkung einer Probeanwendung abwarten|Bir deneme dozunun etkisini beklemek|Wait for response to a trial application","Linderung schließt eine Infektion nicht aus.|Rahatlama enfeksiyonu dışlamaz.|Relief cannot exclude infection."],
    ["incomplete","Zuerst den alten Augenarztbrief besorgen|Önce eski göz raporunu getirtmek|Retrieve the prior eye report first","Vorbefunde können nachgereicht werden.|Önceki bulgular sonra iletilebilir.|Old notes can follow later."]
  ],
  objective: "Augenwarnzeichen vor der Hauttherapie erkennen|Deri tedavisinden önce göz alarm bulgularını tanımak|Recognise eye red flags before skin treatment",
  clue: "Chronische Lidrandreizung mit neuem einseitigem Schmerz verlangt einen neuen Blick.|Kronik kapak tahrişine eklenen tek taraflı ağrı yeniden değerlendirme gerektirir.|New unilateral pain changes the picture of chronic lid irritation.",
  safety: "Lichtscheu oder Sehverschlechterung erfordern sofortige Augenabklärung.|Fotofobi veya görmede bozulma derhal göz değerlendirmesi gerektirir.|Photophobia or worsening vision requires immediate eye assessment.",
  takeaway: "Ein rotes Gesicht macht ein schmerzhaftes rotes Auge nicht harmlos.|Yüz kızarıklığı ağrılı kırmızı gözü masum kılmaz.|Facial redness does not make a painful red eye benign.",
  changes: "Isoliertes chronisches Fremdkörpergefühl ohne Warnzeichen erlaubt andere Fristen.|Alarm bulgusu olmayan tek başına kronik batma farklı zamanlanabilir.|Isolated chronic grittiness without red flags allows different timing.",
  reconsider: "Welche Beschwerden erklärt die Hautdiagnose nicht zuverlässig?|Deri tanısı hangi yakınmayı güvenle açıklamaz?|What does the skin diagnosis fail to explain reliably?",
  detail: "Die Hornhaut muss auch bei geringem Hautbefund nach den Augensymptomen beurteilt werden.|Deri bulguları hafif olsa da göz belirtilerine göre kornea değerlendirilmelidir.|Eye symptoms warrant corneal assessment even with mild skin findings.",
  gap: "Welcher lokale Notdienst hat eine Spaltlampe?|Hangi yerel acil birimde biyomikroskop var?|Which local emergency service has a slit lamp?"
})
