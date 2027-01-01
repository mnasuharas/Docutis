import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "tinea: Features, diagnosis and treatment | fa: Causes and treatment | cl: 4.1–4.5"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Restfarbe allein zeigt keine Aktivität.", "Sadece renk aktivite göstermez.", "Colour alone does not imply activity.")),
    explain(t("Vor einem Wirkstoffwechsel vorhandene Kultur prüfen oder erneut schaben.", "İlaç değişiminden önce kültürü inceleyin veya yeniden kazıyın.", "Review any culture or resample before switching.")),
    explain(t("Steroid stoppen und tiefe Infektion zeitnah mykologisch prüfen.", "Steroidi kesip derin enfeksiyonu gecikmeden mikolojik araştırın.", "Stop steroid and promptly investigate deep infection."))
  ]

export default visit({
  id: "sim-925", skill: "differential", level: "resident",
  patient: { who: t("Landwirt, 46", "Çiftçi, erkek, 46", "Male farmer, 46"), visit: t("Fleck rechts im Gesicht", "Yüzün sağında leke", "Right facial patch") },
  opening: t("Auf dem Hoffoto sieht man den Fleck sogar von weitem. Kann ich wieder die weiße Creme nehmen?", "Çiftlik fotoğrafında uzaktan bile görünüyor. Beyaz kremi tekrar süreyim mi?", "Even from across the yard you can see it in the photo. Can I restart the white cream?"),
  history: [
    q("q01", "onset", "useful", t("Wie fing es an?", "Nasıl başladı?", "How did it start?"),
      t("Vor 5 Wochen münzgroß am rechten Jochbein.", "5 hafta önce sağ elmacık kemiğimde bozuk para kadardı.", "Coin-sized over my right cheekbone 5 weeks ago."), "positive", t("Seit 5 Wochen rechts zygomatisch, initial münzgroß", "5 hafta önce sağ elmacık kemiğimde bozuk para kadardı.", "Coin-sized over my right cheekbone 5 weeks ago.")),
    q("q02", "symptoms", "useful", t("Was spüren Sie?", "Ne hissediyorsunuz?", "How does it feel?"),
      t("Abends juckt der Rand.", "Akşam kenarı kaşınıyor.", "The edge itches at night."), "positive", t("Abendlicher Randpruritus", "Akşam kenarı kaşınıyor.", "The edge itches at night.")),
    q("q03", "medication", "key", t("Welche Tube war das?", "Hangi tüptü?", "Which tube?"),
      t("Meine Frau schickt ein Foto vom Etikett.", "Eşim etiketin fotoğrafını gönderiyor.", "My wife is sending a photo of the label."), "positive", t("Etikettfoto durch Ehefrau", "Eşim etiketin fotoğrafını gönderiyor.", "My wife is sending a photo of the label."), { med: "m01", why: explain(t("Das Steroid kann die Randbetonung verwischen.", "Steroid kenarı belirsizleştirebilir.", "Steroids may blur the margin.")) }),
    q("q04", "application", "useful", t("Wie angewendet?", "Nasıl sürdünüz?", "How did you apply it?"),
      t("14 Abende dünn auf die ganze Stelle.", "14 akşam tüm lekeye ince sürdüm.", "A thin layer over the whole patch for 14 evenings."), "positive", t("14 Abende dünn auf gesamten Herd", "14 akşam tüm lekeye ince sürdüm.", "A thin layer over the whole patch for 14 evenings."), { after: { asked: ["q03"] } }),
    q("q05", "adherence", "useful", t("Warum aufgehört?", "Neden bıraktınız?", "Why stop?"),
      t("Blasser, aber doppelt so groß. Seit 4 Tagen nichts mehr.", "Soldu ama iki katına çıktı. 4 gündür sürmüyorum.", "Paler but twice as wide. Nothing for 4 days."), "positive", t("Blasser bei Größenverdopplung, seit 4 Tagen Therapiepause", "Soldu ama iki katına çıktı. 4 gündür sürmüyorum.", "Paler but twice as wide. Nothing for 4 days."), { after: { asked: ["q04"] } }),
    q("q06", "contacts", "key", t("Tierpflege auf dem Hof?", "Hayvanlara bakıyor musunuz?", "Animal care on the farm?"),
      t("Ein Fundkätzchen schläft an meiner Wange.", "Bulduğum yavru kedi yanağımda uyuyor.", "A rescue kitten sleeps against my cheek."), "positive", t("Enger Kontakt zu Fundkatze", "Bulduğum yavru kedi yanağımda uyuyor.", "A rescue kitten sleeps against my cheek."), { why: explain(t("Direkter Tierkontakt eröffnet eine Ansteckungsquelle.", "Doğrudan temas olası bulaş kaynağıdır.", "Direct animal contact suggests a source.")) }),
    q("q07", "contacts", "useful", t("Fellveränderungen?", "Tüylerinde değişiklik?", "Any coat changes?"),
      t("Kahle Stelle am Ohr.", "Kulağında tüysüz alan var.", "A bald spot by its ear."), "positive", t("Alopezie am Katzenohr", "Kulağında tüysüz alan var.", "A bald spot by its ear."), { after: { asked: ["q06"] } }),
    q("q08", "symptoms", "useful", t("Schmerzen beim Rasieren?", "Tıraşta ağrı?", "Pain shaving?"),
      t("Nein, auch keine lockeren Barthaare.", "Yok, sakalım da dökülmüyor.", "No pain or loose beard hairs."), "negative", t("Keine Rasurschmerzen oder lockeren Barthaare", "Yok, sakalım da dökülmüyor.", "No pain or loose beard hairs.")),
    q("q09", "previous", "useful", t("Andere Lokaltherapie?", "Başka krem?", "Other topicals?"),
      t("Nur Wasser seit der Pause.", "Bıraktığımdan beri sadece su.", "Just water since stopping."), "negative", t("Seit Pause nur Wasser", "Bıraktığımdan beri sadece su.", "Just water since stopping.")),
    q("q10", "allergy", "useful", t("Arzneireaktionen oder Dauermittel?", "İlaç reaksiyonu veya düzenli ilaç?", "Drug reactions or regular medicines?"),
      t("Keine bekannt, keine Medikamente.", "Bilinen reaksiyon ve ilacım yok.", "No known reactions or medicines."), "negative", t("Keine bekannten Arzneireaktionen, keine Medikation", "Bilinen reaksiyon ve ilacım yok.", "No known reactions or medicines.")),
    q("q11", "contacts", "useful", t("Andere Betroffene auf dem Hof?", "Çiftlikte başka döküntü var mı?", "Others on the farm affected?"),
      t("Meine Frau hat jetzt einen juckenden Fleck am Arm.", "Eşimin kolunda yeni kaşıntılı leke var.", "My wife now has an itchy arm patch."), "positive", t("Ehefrau mit neuem juckendem Armherd", "Eşimin kolunda yeni kaşıntılı leke var.", "My wife now has an itchy arm patch."), { after: { asked: ["q07"] } })
  ],
  meds: [
    med("m01", t("Hydrocortison", "Hidrokortizon", "Hydrocortisone"), "interpretation", "", [["ingredient", t("Hydrocortison", "Hidrokortizon", "Hydrocortisone")], ["form", t("Creme 1 %", "%1 krem", "1% cream")], ["use", t("14 Abende dünn auf die ganze Stelle.", "14 akşam tüm lekeye ince sürdüm.", "A thin layer over the whole patch for 14 evenings."), "q04"], ["response", t("Blasser, aber doppelt so groß. Seit 4 Tagen nichts mehr.", "Soldu ama iki katına çıktı. 4 gündür sürmüyorum.", "Paler but twice as wide. Nothing for 4 days."), "q05"]])
  ],
  exam: [
    e("e01", "key", t("Wangen vergleichen", "Yanakları karşılaştır", "Compare cheeks"), [
      ["border", "positive", t("Rechts 5 cm flaches Erythem, lateral bogenförmig schuppend mit 3 Pusteln, zentral noch rot. Links frei.", "Sağda 5 cm düz eritem, dışta yay şeklinde skuam ve 3 püstül, orta kısım hâlâ kırmızı. Sol temiz.", "Flat 5 cm right erythema, arc of lateral scale with 3 pustules, centre still red. Left clear.")]
    ], { why: explain(t("Hier liegt der aktive Probenrand.", "Aktif örnekleme kenarı burada.", "This is the active sampling edge.")) }),
    e("e02", "useful", t("Bart und Kopfhaut", "Sakal ve saçlı deri", "Beard and scalp"), [
      ["hair", "negative", t("Keine Haarbrüche, Knoten oder Infiltration.", "Kırık kıl, nodül veya infiltrasyon yok.", "No broken hairs, nodules or induration.")]
    ]),
    e("e03", "useful", t("Füße und Nägel", "Ayak ve tırnak", "Feet and nails"), [
      ["distribution", "negative", t("Zehenzwischenräume trocken, Nägel glatt.", "Parmak araları kuru, tırnaklar düzgün.", "Dry toe webs, smooth nails.")]
    ])
  ],
  tests: [
    i("i01", "now", t("KOH vom Schuppenrand", "Skuamlı kenardan KOH", "Edge scraping for KOH"), "positive", t("Verzweigte septierte Hyphen.", "Dallanan septalı hifler.", "Branching septate hyphae."),
      "supported", explain(t("Nach Cremepause reichlich Randmaterial abschaben.", "Krem arasından sonra kenardan bol skuam kazıyın.", "Scrape ample peripheral scale after the cream break."))),
    i("i02", "later", t("Kultur aus Randmaterial", "Kenardan kültür", "Culture of edge scale"), "positive", t("Microsporum canis nach 18 Tagen.", "18 günde Microsporum canis.", "Microsporum canis at 18 days."),
      "supported", explain(t("Passt zum Tierkontakt, beweist die Quelle nicht.", "Temasla uyumlu, kaynağı ispatlamaz.", "Fits animal exposure but cannot establish the source."))),
    i("i03", "none", t("Stanzbiopsie", "Punch biyopsi", "Punch biopsy"), "unavailable", t("Heute kein Gewebe entnommen.", "Bugün doku alınmadı.", "No tissue taken today."),
      "unnecessary", explain(t("Bei wiederholt negativer Mykologie und Persistenz erwägen.", "Mikoloji tekraren negatifse ve leke sürerse düşünün.", "Reserve for persistence despite repeatedly negative mycology.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Was erklärt das Wachstum?", "Büyümeyi ne açıklar?", "Why is the patch expanding?"), [
      a("a01", "supported", t("Tinea faciei incognito", "Tinea fasiyes inkognito", "Tinea faciei incognito"),
        explain(t("Einseitiger aktiver Rand trotz zentraler Restentzündung.", "Ortada inflamasyon sürse de aktif kenar tek taraflı.", "Unilateral active edge despite residual central inflammation."))),
      a("a02", "incomplete", t("Nummuläres Ekzem", "Nummüler egzama", "Discoid eczema"),
        explain(t("Eher flächige Schuppung, Hyphen wären atypisch.", "Daha yaygın skuam beklenir, hif beklenmez.", "More uniform scale expected, hyphae atypical."))),
      a("a03", "incomplete", t("Papulopustulöse Rosazea", "Papülopüstüler rozase", "Papulopustular rosacea"),
        explain(t("Die Pusteln folgen einem Bogen statt der Gesichtsmitte.", "Püstüller yüzde merkezi değil yay biçiminde.", "Pustules trace an arc rather than a central facial field.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Vorgehen an der Wange?", "Yanağa yaklaşım?", "Cheek treatment?"), [
      a("a01", "supported", t("Steroid absetzen, lokal Clotrimazol", "Steroidi kesip lokal klotrimazol", "Stop steroid, use topical clotrimazole"),
        explain(t("Begrenzte glatte Haut ohne klinischen Haarbefall erlaubt einen lokalen Versuch.", "Kıl tutulumu olmayan sınırlı alanda topikal tedavi denenebilir.", "Limited glabrous disease permits a topical trial."))),
      a("a02", "alternative", t("Nach Abschabung anderes lokales Azol", "Skuam örneği sonrası lokal azol", "Topical azole after scale sampling"),
        explain(t("Ein geeignetes anderes Azol nach Fachinformation ist vertretbar, Steroid pausiert lassen.", "Steroid kesiliyken ürün bilgisine göre başka uygun azol olabilir.", "Another appropriate labelled azole is reasonable while off steroids."))),
      a("a03", "unsafe", t("Hydrocortison erneut verordnen", "Tekrar hidrokortizon yaz", "Repeat hydrocortisone alone"),
        explain(t("Die Rötung kann abnehmen, während der Herd wächst.", "Kızarıklık azalırken odak büyüyebilir.", "Erythema can fade as infection spreads."))),
      a("a04", "conditional", t("Direkt oral behandeln", "Doğrudan oral başla", "Start oral therapy initially"),
        explain(t("Bei tiefer, ausgedehnter oder lokal refraktärer Erkrankung eher gerechtfertigt.", "Derin, yaygın veya lokal tedaviye dirençli tabloda daha uygun.", "More appropriate for deep, extensive or locally refractory disease.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Umgang mit möglicher Quelle?", "Olası kaynak için ne yapılmalı?", "Possible source control?"), [
      a("a01", "supported", t("Tierärztliche Abklärung", "Veteriner değerlendirmesi", "Veterinary assessment"),
        explain(t('Die kahle Ohrstelle macht Rückübertragung plausibel. Auch den neuen Herd am Arm der Ehefrau ansehen und beproben.', 'Kulaktaki açıklık yeniden bulaşı düşündürür. Eşinin kolundaki yeni odağa da bakın ve örnek alın.', 'The bald ear patch makes reinfection plausible. Also look at and sample the new patch on his wife’s arm.'))),
      a("a02", "incomplete", t("Nur Rasierer wechseln", "Yalnız tıraş bıçağını değiştir", "Replace the razor alone"),
        explain(t("Der enge Tierkontakt bleibt bestehen.", "Yakın hayvan teması sürer.", "Close animal exposure continues."))),
      a("a03", "incomplete", t("Alle Haustiere selbst eincremen", "Evde tüm hayvanlara krem sür", "Apply cream to every pet"),
        explain(t("Die Tierdiagnostik gehört in tierärztliche Hände.", "Hayvanları veteriner değerlendirmeli.", "Animal diagnosis belongs with a veterinarian.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei tiefen Bartknoten?", "Derin sakal nodüllerinde?", "If deep beard nodules appear?"), [
      a("a01", "supported", t("Haarprobe und Systemtherapie prüfen", "Kıl örneği ve sistemik tedaviyi değerlendir", "Sample hairs and assess oral therapy"),
        explain(t("Nach 4 Wochen Rand und Haare prüfen, bei Knoten früher. Follikelbefall verändert die Therapie.", "4 haftada kenarı ve kılları, nodül varsa daha erken kontrol edin. Folikül tutulumu tedaviyi değiştirir.", "Review edge and hairs at 4 weeks, sooner for nodules. Follicular disease changes treatment."))),
      a("a02", "incomplete", t("Lokaltherapie einfach verlängern", "Mevcut topikal tedavinin süresini uzat", "Extend topical treatment alone"),
        explain(t("Tiefe Follikel werden unzureichend erreicht.", "Derin foliküllere yeterince ulaşmaz.", "Deep follicles are poorly reached.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Kurs abschließen und beobachten", "Kürü bitirip izle", "Finish course and observe"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Mykologie klären, Anwendung prüfen", "Mikolojiyi netleştir, kullanımı sorgula", "Resolve mycology and check use"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Bartbefall dringlich abklären", "Sakal tutulumunu hızla araştır", "Promptly assess beard involvement"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 28, when: t("Kontrolle nach 28 Tagen", "28 gün sonra kontrol", "Review after 28 days"), scenes: [
    scene("s01", complication, t("Unter erneuter Steroidcreme jetzt Rasurschmerz.", "Yeniden steroidle tıraş ağrısı başladı.", "Shaving hurts after restarting steroid."), [
      ["neutral", t("2 tiefe Pustelknoten im Bart.", "Sakalda 2 derin püstüler nodül.", "2 deep pustular beard nodules.")]
    ]),
    scene("s02", omission, t("Ohne Direktprobe zögerte er mit dem Eincremen.", "Direkt inceleme olmayınca kremi geciktirmiş.", "He delayed cream without direct microscopy."), [
      ["neutral", t("Noch 2 cm schuppender Rand.", "2 cm skuamlı kenar kaldı.", "2 cm scaly edge remains.")]
    ]),
    scene("s03", null, t("Die Wange juckt nicht mehr.", "Yanağı artık kaşınmıyor.", "Cheek no longer itchy."), [
      ["neutral", t("Nur flache Restpigmentierung, keine Schuppen.", "Yalnız düz pigment kaldı, skuam yok.", "Flat pigment only, no scale.")]
    ])
  ] },
  report: {
    objective: t("Steroidmaskierung erkennen", "Steroidin maskelemesini tanı", "Recognise steroid masking"),
    second: t("Die kahle Ohrstelle macht Rückübertragung plausibel.", "Kulaktaki açıklık yeniden bulaşı düşündürür.", "The bald ear patch raises reinfection risk."),
    takeaway: explain(t("Ausdehnung trotz Abblassen wiegt mehr als die fehlende Ringform.", "Solarken genişleme halka olmamasından daha önemlidir.", "Expansion despite fading outweighs an incomplete ring.")),
    summary: explain(combine(t("Landwirt, 46", "Çiftçi, erkek, 46", "Male farmer, 46"), t("Fleck rechts im Gesicht", "Yüzün sağında leke", "Right facial patch"), t("Tinea faciei incognito", "Tinea fasiyes inkognito", "Tinea faciei incognito"))),
    diagnosis: explain(combine(t("Tinea faciei incognito", "Tinea fasiyes inkognito", "Tinea faciei incognito"), t("Einseitiger aktiver Rand trotz zentraler Restentzündung.", "Ortada inflamasyon sürse de aktif kenar tek taraflı.", "Unilateral active edge despite residual central inflammation."))),
    exam: explain(t("Einseitiger aktiver Rand trotz zentraler Restentzündung.", "Ortada inflamasyon sürse de aktif kenar tek taraflı.", "Unilateral active edge despite residual central inflammation.")),
    medication: explain(t("Clotrimazol 1 % Creme dünn 2-mal täglich auf die Wange, mindestens 4 Wochen. Augen aussparen.", "%1 klotrimazol kremi yanağa ince tabaka halinde günde 2 kez en az 4 hafta sürün. Gözden uzak tutun.", "Clotrimazole 1% cream thinly to cheek 2 times daily for at least 4 weeks. Avoid eyes.")),
    differentials: [
      ddx(t("Nummuläres Ekzem", "Nummüler egzama", "Discoid eczema"), explain(t("Eher flächige Schuppung, Hyphen wären atypisch.", "Daha yaygın skuam beklenir, hif beklenmez.", "More uniform scale expected, hyphae atypical."))),
      ddx(t("Papulopustulöse Rosazea", "Papülopüstüler rozase", "Papulopustular rosacea"), explain(t("Die Pusteln folgen einem Bogen statt der Gesichtsmitte.", "Püstüller yüzde merkezi değil yay biçiminde.", "Pustules trace an arc rather than a central facial field.")))
    ],
    safety: [explain(t("Nicht bei Überempfindlichkeit. Polyene wie Nystatin können an Wirkung verlieren.", "Aşırı duyarlılıkta kullanmayın. Nistatin gibi polienlerin etkisi azalabilir.", "Avoid in hypersensitivity. Polyenes such as nystatin may lose efficacy."))],
    detail: [explain(t("Begrenzte glatte Haut ohne klinischen Haarbefall erlaubt einen lokalen Versuch.", "Kıl tutulumu olmayan sınırlı alanda topikal tedavi denenebilir.", "Limited glabrous disease permits a topical trial."))],
    followup: explain(t("Nach 4 Wochen Rand und Haare prüfen, bei Knoten früher. Follikelbefall verändert die Therapie.", "4 haftada kenarı ve kılları, nodül varsa daha erken kontrol edin. Folikül tutulumu tedaviyi değiştirir.", "Review edge and hairs at 4 weeks, sooner for nodules. Follicular disease changes treatment.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Schwelle für orale Therapie bei Tierkontakt?", "Hayvan temasında oral tedavi eşiği?", "Oral treatment threshold with animal contact?")]
})
