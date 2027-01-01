import { detailed } from './detailed.mjs'

export default detailed(821, 'safety', 'resident', 'parent', 0, {
  who: "Mädchen, 6 Wochen|6 haftalık kız bebek|Girl, 6 weeks",
  visit: "Mutter in der Akutsprechstunde|Annesiyle akut başvuru|Same-day visit with mother",
  opening: "Das rote Pölsterchen drückt ihr das Auge zu. Bis zur U4 ist noch Zeit.|Şu kırmızı kabarıklık gözünü kapatıyor. U4 kontrolüne daha var.|That red bump is closing her eye. Her U4 check is still weeks away.",
  answers: [
    "Bei Geburt sah man fast nichts.|Doğduğunda neredeyse görünmüyordu.|Almost invisible at birth.",
    "Seit Woche 2 wächst es jeden Tag.|2. haftadan beri her gün büyüyor.|Growing daily since week 2.",
    "Nur Bilder fürs U-Heft gemacht.|Çocuk takip defteri için fotoğraf çektik.|Just photos for her child health record.",
    "Nur Vitamin D.|Sadece D vitamini.|Just vitamin D.",
    "Reif geboren, trinkt gut.|Zamanında doğdu, iyi emiyor.|Born at term, feeds well.",
    "Meine Schwester sagt, das geht von allein weg.|Ablam kendiliğinden geçer diyor.|My sister says it'll go away."
  ],
  probes: [
    ["symptoms","Wie öffnet sie die Augen im Wachzustand?|Uyanıkken gözlerini nasıl açıyor?|How does she open her eyes when awake?","Links bleibt das Lid seit gestern halb unten.|Dünden beri sol kapağı yarı kapalı.|The left lid has stayed halfway down since yesterday.","positive"],
    ["symptoms","Was fällt beim Atmen oder Trinken auf?|Nefes alırken veya emerken ne fark ettiniz?|Anything unusual when breathing or feeding?","Keine Geräusche, keine Pausen.|Ses yok, duraklama yok.|No noises or pauses.","negative"],
    ["complaint","Hat es geblutet oder genässt?|Kanama veya sulanma oldu mu?|Any bleeding or weeping?","Die Haut blieb zu.|Derisi açılmadı.|The skin stayed intact.","negative"],
    ["family","Ähnliche Flecken in der Familie?|Ailede benzer lekeler var mı?|Similar marks in the family?","Mir sind keine bekannt.|Bildiğim kadarıyla yok.|None I know of.","negative"]
  ],
  exam: [
    ["primary","Lidhaut ansehen|Kapak derisini incelemek|Inspect lid skin","positive","Hellroter gelappter Tumor am linken Oberlid, 14 mm, intakte Oberfläche.|Sol üst kapakta 14 mm parlak kırmızı lobüle kitle, yüzeyi sağlam.|Bright red lobulated 14 mm mass on left upper lid, surface intact."],
    ["eyes","Lidstellung in Ruhe prüfen|İstirahatte kapak konumuna bakmak|Check resting lid position","positive","Lidrand verdeckt einen Teil der Pupille.|Kapak kenarı pupili kısmen örtüyor.|Lid margin covers part of the pupil."],
    ["distribution","Haut und Gesicht überblicken|Deri ve yüz dağılımını taramak|Survey skin and face","negative","Keine weiteren Herde, kein flächiger Gesichtsbefall.|Başka odak veya geniş yüz tutulumu yok.|No other lesions or broad facial involvement."]
  ],
  tests: [
    ["now","Mit datierten Elternfotos vergleichen|Tarihli aile fotoğraflarıyla kıyaslamak|Compare dated family photos","positive","Vor 6 Tagen war die Pupille frei.|6 gün önce pupil açıktı.|Pupil unobstructed 6 days ago.","supported","Der Vergleich zeigt den Funktionsverlust.|Karşılaştırma işlev kaybını ortaya koyar.|Comparison shows loss of function."],
    ["none","Routinemäßige MRT des Schädels|Rutin kraniyal MR|Routine head MRI","unavailable","Hier nicht verfügbar.|Burada yapılamıyor.|Unavailable here.","unnecessary","Bei typischem fokalem Befund keine Voraussetzung für die Zuweisung.|Tipik fokal bulguda sevk için ön koşul değildir.|Not a referral prerequisite in a typical focal lesion."]
  ],
  dx: [
    ["supported","Infantiles Hämangiom|İnfantil hemanjiyom|Infantile haemangioma","Wachstum nach Geburt und rote Lobulierung sprechen für ein infantiles Hämangiom.|Doğum sonrası büyüme ve kırmızı lobülasyon infantil hemanjiyomu destekler.|Postnatal growth and red lobules favour infantile haemangioma."],
    ["incomplete","Kapilläre Malformation|Kapiller malformasyon|Capillary malformation","Die Farbe passt, der rasche Volumenzuwachs weniger.|Renk uyar, hızlı hacim artışı uymaz.|Colour fits better than rapid bulk growth."],
    ["incomplete","Angeborenes voll entwickeltes Hämangiom|Doğumda tam gelişmiş konjenital hemanjiyom|Fully developed congenital haemangioma","Dann wäre bei Geburt bereits eine Raumforderung zu erwarten.|Doğumda belirgin kitle beklenirdi.|A substantial mass would be expected at birth."]
  ],
  planPrompt: "Wie organisieren Sie die Versorgung?|Bakımı nasıl düzenlersiniz?|How will you arrange care?",
  plan: [
    ["supported","Heute Augenklinik und Gefäßteam einschalten|Bugün göz kliniği ve damar anomalileri ekibine ulaşmak|Contact ophthalmology and vascular team today","Bei verdeckter Sehachse zählt jeder weitere Wachstumsschritt. Heute die Augenuntersuchung sichern.|Görme aksı kapanırken her büyüme önemlidir. Göz değerlendirmesini bugün sağlayın.|Further growth threatens the visual axis. Secure eye assessment today."],
    ["alternative","Heute über Kinderklinik mit augenärztlichem Dienst zuweisen|Bugün göz konsültasyonu olan çocuk kliniğine sevk etmek|Refer today via paediatrics with eye cover","Geeignet, wenn dort die Augenbeurteilung heute gelingt.|Bugün göz muayenesi sağlanıyorsa uygun.|Works if eye assessment happens today."],
    ["unsafe","Engmaschige Fotokontrolle bis zur U4|U4 kontrolüne kadar sık fotoğraf takibi|Frequent photo checks until the U4 visit","Fotos zeigen Wachstum, verhindern aber keine Amblyopie.|Fotoğraf büyümeyi gösterir, ambliyopiyi önlemez.|Photos track growth but cannot prevent amblyopia."],
    ["unsafe","Erst ambulanten Ultraschalltermin abwarten|Önce poliklinik ultrason randevusunu beklemek|Wait for outpatient ultrasound first","Bildgebung bei Unklarheit darf die Zuweisung nicht verzögern.|Belirsizlikte görüntüleme sevki geciktirmemeli.|Imaging for uncertainty must not delay referral."]
  ],
  when: "Noch heute|Bugün içinde|Later today",
  review: "Die Klinik fragt bei der Übergabe, was sie heute prüfen soll.|Klinik devirde bugün neye bakılacağını soruyor.|At handover the hospital asks what to assess today.",
  rescue: "Die Mutter ruft zurück. Das Lid hängt tiefer. Sie erreichen jetzt die Augenklinik.|Anne geri arıyor. Kapak daha düşük. Şimdi göz kliniğine ulaşıyorsunuz.|Mother calls back. The lid droops further. You reach the eye unit now.",
  returnPrompt: "Welcher Auftrag hat bei der Übergabe Vorrang?|Devirde hangi değerlendirme öncelikli?|What takes priority at handover?",
  follow: [
    ["supported","Sehachse und Refraktion heute prüfen|Bugün görme aksını ve refraksiyonu incelemek|Check visual axis and refraction today","Auch Hornhautverformung kann Amblyopie fördern. Den Therapiebedarf interdisziplinär klären.|Kornea şekil değişikliği de ambliyopiye yol açabilir. Tedavi gereğini ekipçe değerlendirin.|Corneal distortion can also cause amblyopia. Discuss treatment need across specialties."],
    ["incomplete","Rückbildungschance mit der Familie abschätzen|Aileyle gerileme olasılığını konuşmak|Discuss likely regression with the family","Spätere Rückbildung schützt die Sehentwicklung heute nicht.|İleride gerilemesi bugün görme gelişimini korumaz.|Later regression cannot protect vision today."],
    ["unnecessary","Leberultraschall wegen des Einzelherds priorisieren|Tek lezyon nedeniyle karaciğer ultrasonuna öncelik vermek|Prioritise liver ultrasound for the single lesion","Ein einzelner Herd begründet kein Routinescreening.|Tek odak rutin tarama gerekçesi değildir.|A single lesion does not warrant routine screening."],
    ["incomplete","Hautintegrität zur Ulkusprophylaxe beurteilen|Ülser riskine karşı deri bütünlüğünü değerlendirmek|Assess skin integrity for ulcer prevention","Sinnvoll, doch die Sehachse ist bereits betroffen.|Yararlı ama görme aksı zaten etkilenmiş.|Useful, but the visual axis is already affected."]
  ],
  objective: "Wachstum am Lid triagieren|Kapakta büyümeyi triyaj etmek|Triage growth on an eyelid",
  clue: "Rasche Zunahme mit neuer einseitiger Ptosis bedroht die Sehentwicklung.|Yeni tek taraflı pitozla hızlı büyüme görme gelişimini tehdit ediyor.|Rapid enlargement with new unilateral ptosis threatens visual development.",
  safety: "Sehbehinderung erfordert dringende Hilfe, Stridor eine sofortige Notfallversorgung.|Görme engeli acil değerlendirme, stridor derhal acil müdahale gerektirir.|Visual obstruction needs urgent care. Stridor requires emergency response.",
  takeaway: "Am Lid entscheidet die Funktion über das Tempo.|Göz kapağında aciliyeti işlev belirler.|On the eyelid, function sets the pace.",
  changes: "Ausgedehnter segmentaler Befall ändert die Fehlbildungsdiagnostik.|Geniş segmental tutulum anomali araştırmasını değiştirir.|Extensive segmental involvement changes the anomaly workup.",
  reconsider: "Was kostet das Warten während der Wachstumsphase?|Büyüme evresinde beklemenin bedeli nedir?|What is the cost of waiting during proliferation?",
  detail: "Okklusion und induzierter Astigmatismus sind getrennte Risiken.|Oklüzyon ve indüklenmiş astigmatizma ayrı risklerdir.|Occlusion and induced astigmatism are distinct risks.",
  gap: "Welches regionale Zentrum übernimmt heute?|Bugün hangi bölgesel merkez devralabilir?|Which regional centre can take over today?"
})
