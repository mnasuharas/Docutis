import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

// Adult female acne with hormonal history and treatment selection.
const alarm = { picked: ['d02.a03'] }
const warning = st("guideline", "khk: 4.3–4.4", "Migräne mit Aura spricht gegen kombinierte hormonelle Kontrazeption. Neue Sehstörungen sofort neurologisch abklären.", "Auralı migrende kombine hormonal kontrasepsiyon kontrendikedir. Yeni görme bozukluğu acil nörolojik değerlendirme gerektirir.", "Migraine with aura contraindicates combined hormonal contraception. New visual symptoms require immediate neurological assessment.")
const routine = { adjust: [adj(alarm, "unsafe", warning)] }

export default visit({
  id: "sim-924", skill: "history", level: "resident",
  patient: { who: t("Patientin, 31 Jahre, Steuerfachangestellte", "Kadın hasta, 31 yaşında, vergi memuru", "Woman, 31, tax clerk"), visit: t("Erstvorstellung, Kinn und Unterkiefer", "İlk başvuru, çene ve alt çene", "First visit, chin and jawline") },
  opening: t("Seit zwei Jahren kommen am Kinn immer wieder schmerzhafte Stellen, besonders vor der Periode. Cremes aus der Drogerie helfen kaum.", "İki yıldır çenemde özellikle adetten önce ağrılı yerler çıkıyor. Drogeri kremleri pek işe yaramıyor.", "For two years painful spots keep coming on my chin, especially before my period. Creams from the drugstore hardly help."),
  history: [
    q("q01", "complaint", "useful", t("Was stört Sie am meisten?", "Sizi en çok ne rahatsız ediyor?", "What bothers you most?"),
      t("Die schmerzhaften Stellen am Kinn und die dunklen Flecken danach.", "Çenedeki ağrılı yerler ve sonrasındaki koyu lekeler.", "The painful spots on the chin and the dark marks afterwards."),
      "positive", t("Schmerzhafte Kinnstellen, postinflammatorische Flecken", "Ağrılı çene yerleri, iltihap sonrası lekeler", "Painful chin spots, post-inflammatory marks")),
    q("q02", "onset", "useful", t("Seit wann, und gibt es einen Zyklusbezug?", "Ne zamandır var, döngüyle ilişkisi var mı?", "Since when, and is there a cycle link?"),
      t("Seit zwei Jahren, klar schlimmer in der Woche vor der Blutung.", "İki yıldır, kanamadan önceki hafta belirgin kötü.", "For two years, clearly worse in the week before bleeding."),
      "positive", t("Seit 2 Jahren, prämenstruelle Verschlechterung", "2 yıldır, adet öncesi kötüleşme", "For 2 years, premenstrual worsening")),
    q("q03", "reproductive", "key", t("Wie ist Ihr Zyklus, und gibt es vermehrten Haarwuchs?", "Adetleriniz nasıl, tüylenme artışı var mı?", "How are your periods, and is there more hair growth?"),
      t("Unregelmäßig, manchmal 40 Tage. Am Kinn muss ich zupfen.", "Düzensiz, bazen 40 gün. Çenemden kıl alıyorum.", "Irregular, sometimes 40 days. I pluck hairs on the chin."),
      "positive", t("Unregelmäßiger Zyklus, vermehrter Kinnhaarwuchs", "Düzensiz adet, çenede artmış kıl", "Irregular cycle, increased chin hair"), { why: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Zyklus und Haarwuchs steuern die Therapiewahl.", "Döngü ve kıl tedavi seçimini yönlendirir.", "Cycle and hair growth steer treatment choice.") }),
    q("q04", "reproductive", "safety", t("Besteht ein Kinderwunsch oder eine Schwangerschaft?", "Gebelik planı veya gebelik var mı?", "Is there a wish for pregnancy or a pregnancy?"),
      t("Kein Kinderwunsch. Ich verhüte mit Kondomen.", "Gebelik planı yok. Kondomla korunuyorum.", "No wish for pregnancy. I use condoms."),
      "positive", t("Kein Kinderwunsch, Kondome", "Gebelik planı yok, kondom", "No pregnancy wish, condoms"), { why: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Retinoide und einige Hormone brauchen diese Angabe.", "Retinoidler ve bazı hormonlar bu bilgiyi ister.", "Retinoids and some hormones need this detail.") }),
    q("q05", "medication", "key", t("Welche Mittel haben Sie schon benutzt?", "Hangi ürünleri kullandınız?", "Which products have you already used?"),
      t("Eine Tube mit weißem Gel, Name weiß ich nicht. Unregelmäßig.", "Beyaz jelli bir tüp, adını bilmiyorum. Düzensiz.", "A tube with white gel, I do not know the name. Irregularly."),
      "unknown", t("Unbekanntes Gel, unregelmäßig", "Bilinmeyen jel, düzensiz", "Unknown gel, irregular"), { after: { asked: ["q01"] }, med: "m01", why: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Diese Angabe ändert die heutige Einordnung oder Sicherheit.", "Bu bilgi bugünkü değerlendirmeyi veya güvenliği değiştirir.", "This detail changes today’s reading or safety.") }),
    q("q06", "previous", "useful", t("Wurde schon einmal eine Hormonbehandlung besprochen?", "Daha önce hormon tedavisi konuşuldu mu?", "Has hormone treatment been discussed before?"),
      t("Die Frauenärztin sagte, die Pille könne helfen. Ich wollte das nicht.", "Kadın doğumcu hapın yardımcı olabileceğini söyledi. İstemedim.", "The gynaecologist said the pill might help. I did not want that."),
      "positive", t("Pille angeboten, abgelehnt", "Hap önerilmiş, reddedilmiş", "Pill offered, declined")),
    q("q07", "comorbid", "useful", t("Haben Sie weitere Erkrankungen?", "Başka hastalığınız var mı?", "Do you have other conditions?"),
      t("Migräne mit Aura. Sonst nichts.", "Auralı migren. Başka bir şey yok.", "Migraine with aura. Nothing else."),
      "positive", t("Migräne mit Aura", "Auralı migren", "Migraine with aura")),
    q("q08", "adverse", "useful", t("Reizt die bisherige Pflege die Haut?", "Önceki bakım cildi tahriş ediyor mu?", "Does previous care irritate the skin?"),
      t("Manchmal spannt es.", "Bazen geriliyor.", "Sometimes it feels tight."),
      "positive", t("Gelegentliches Spannen", "Ara sıra gerginlik", "Occasional tightness")),
    q("q09", "psychosocial", "useful", t("Wie sehr belastet Sie das?", "Bu sizi ne kadar yüklüyor?", "How much does this burden you?"),
      t("Ich decke das Kinn mit Make-up ab.", "Çenemi makyajla kapatıyorum.", "I cover the chin with make-up."),
      "positive", t("Make-up zum Abdecken", "Kapatmak için makyaj", "Make-up to cover")),
    q("q10", "family", "background", t("Gibt es ähnliche Haut in der Familie?", "Ailede benzer cilt var mı?", "Is there similar skin in the family?"),
      t("Meine Mutter hatte das auch am Kinn.", "Annemde de çenede vardı.", "My mother also had this on the chin."),
      "positive", t("Mutter mit ähnlichem Kinnbefund", "Annede benzer çene bulgusu", "Mother with similar chin findings")),
    q("q11", "expectations", "useful", t("Was erwarten Sie von der Behandlung?", "Tedaviden ne bekliyorsunuz?", "What do you expect from treatment?"),
      t("Weniger Schübe vor der Periode, keine Tabletten mit Hormonen.", "Adet öncesi daha az atak, hormonlu hap yok.", "Fewer flares before the period, no hormone tablets."),
      "positive", t("Weniger Schübe, keine hormonelle Pille gewünscht", "Daha az atak, hormonlu hap istenmiyor", "Fewer flares, no hormonal pill wanted")),
    q("q12", "occupation", "background", t("Tragen Sie bei der Arbeit etwas, das am Kinn reibt?", "İşte çeneye sürtünen bir şey var mı?", "Do you wear anything at work that rubs the chin?"),
      t("Nein.", "Hayır.", "No."),
      "negative", t("Keine Reibung am Kinn", "Çenede sürtünme yok", "No friction on the chin")),
  ],
  meds: [
    med("m01", t("Unbekanntes Gel", "Bilinmeyen jel", "Unknown gel"), "interpretation", "", [
      ["ingredient", t("Wirkstoff unbekannt", "Etken madde bilinmiyor", "Ingredient unknown")],
      ["use", t("Unregelmäßig", "Düzensiz", "Irregular")],
    ]),
  ],
  exam: [
    e("e01", "key", t("Gesicht und Kinn untersuchen", "Yüz ve çeneyi incelemek", "Examine face and chin"), [
      ["distribution", "positive", t("Kinn und Unterkiefer, wenige Stellen an den Wangen", "Çene ve alt çene, yanaklarda az yer", "Chin and jawline, a few spots on the cheeks")],
      ["primary", "positive", t("Komedonen, Papeln, zwei kleine Knoten am Kinn", "Komedon, papül, çenede iki küçük nodül", "Comedones, papules, two small nodules on the chin")],
      ["hair", "positive", t("Einzelne kräftigere Haare am Kinn", "Çenede tek tek daha kalın kıllar", "A few coarser hairs on the chin")],
    ], { why: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Verteilung und Knoten bestimmen die Einordnung.", "Dağılım ve nodüller değerlendirmeyi belirler.", "Distribution and nodules set the reading.") }),
    e("e02", "useful", t("Brust und Rücken ansehen", "Göğüs ve sırta bakmak", "Look at chest and back"), [
      ["extent", "negative", t("Stamm weitgehend frei", "Gövde büyük ölçüde temiz", "Trunk largely clear")],
    ]),
    e("e03", "useful", t("Narben und Flecken prüfen", "İz ve lekeleri kontrol etmek", "Check scars and marks"), [
      ["colour", "positive", t("Mehrere braune Restflecken am Kinn", "Çenede birkaç kahverengi leke", "Several brown residual marks on the chin")],
    ]),
  ],
  tests: [
    i("i01", "now", t("Zykluskalender der letzten Monate ansehen", "Son ayların adet takvimine bakmak", "Review the cycle calendar of recent months"), "positive",
      t("Abstände 32 bis 45 Tage", "Aralıklar 32 ile 45 gün", "Intervals 32 to 45 days"), "supported",
      st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Der unregelmäßige Zyklus gehört zur Einordnung.", "Düzensiz döngü değerlendirmeye aittir.", "The irregular cycle belongs in the reading.")),
    i("i02", "now", t('Androgene und Zyklus gynäkologisch abklären lassen', 'Androjen ve döngünün jinekolojide değerlendirilmesi', 'Arrange a gynaecology work-up of androgens and cycle'), "neutral",
      t('Überweisung ist ausgestellt, Ergebnisse stehen aus', 'Sevk yapıldı, sonuçlar bekleniyor', 'Referral made, results pending'), 'supported',
      st('guideline', 'ac: 3.9 acne tarda', 'Kräftige Kinnhaare und ein unregelmäßiger Zyklus weisen auf einen Androgenüberschuss hin. Die Leitlinie verlangt dann eine sorgfältige Abklärung, vor allem auf ein polyzystisches Ovarialsyndrom.', 'Kalın çene kılları ve düzensiz döngü androjen fazlalığını düşündürür. Kılavuz bu durumda özenli inceleme ister, öncelikle polikistik over sendromu için.', 'Coarse chin hairs and an irregular cycle point to androgen excess. The guideline then asks for a careful work-up, above all for polycystic ovary syndrome.')),
    i("i03", "now", t("Abstrich aus einer Papel", "Bir papülden kültür", "Swab from a papule"), "neutral",
      t("Nicht entnommen", "Alınmadı", "Not taken"), "unnecessary",
      st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Beim typischen Bild nicht der erste Schritt.", "Tipik tabloda ilk adım değil.", "Not the first step in a typical picture.")),
  ],
  steps: [
    d("d01", "differential", 1, [1, 2], t("Wie ordnen Sie den Befund ein?", "Bulguyu nasıl değerlendirirsiniz?", "How do you classify the findings?"), [
      a("a01", "supported", t("Zyklusabhängige Akne", "Döngüyle ilişkili akne", "Cycle-related acne"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Kinn, Zyklus und Haarwuchs tragen diese Einordnung.", "Çene, döngü ve kıl bu değerlendirmeyi taşır.", "Chin, cycle and hair carry this reading.")),
      a("a02", "incomplete", t('Nur eine Kosmetikreaktion am Kinn', 'Yalnızca çenede kozmetik tepkisi', 'Only a cosmetic reaction on the chin'),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Komedonen und Knoten sprechen dagegen.", "Komedon ve nodüller buna karşıdır.", "Comedones and nodules argue against this.")),
      a("a03", 'supported', t('Androgenüberschuss mit abklären', 'Androjen fazlalığını araştırmak', 'Work up androgen excess as well'),
        st('guideline', 'ac: 3.9 acne tarda', 'Zykluslängen von 32 bis 45 Tagen und Kinnhaare passen zu einem polyzystischen Ovarialsyndrom. Bewiesen ist es ohne Abklärung nicht.', '32 ile 45 gün arası döngüler ve çene kılları polikistik over sendromuna uyar. İnceleme yapılmadan kanıtlanmış sayılmaz.', 'Cycles of 32 to 45 days and chin hairs fit polycystic ovary syndrome. Without a work-up it is not proven.')),
      a("a04", "incomplete", t("Reine Rosazea", "Yalnızca rozase", "Pure rosacea"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Komedonen und Zyklusbezug passen nicht.", "Komedon ve döngü ilişkisi uymaz.", "Comedones and cycle link do not fit.")),
    ]),
    d("d02", "management", 1, [1, 1], t("Welche Therapie wählen Sie heute?", "Bugün hangi tedaviyi seçersiniz?", "Which treatment do you choose today?"), [
      a("a01", "supported", t("Lokal kombinieren, Antiandrogen besprechen", "Topikal kombinasyon ve antiandrojen görüşmesi", "Topical combination, discuss antiandrogens"),
        st("interpretation", 'ac: 3.8 spironolactone | khk: 4.3 to 4.4', 'Die Leitlinie nennt bei Frauen Spironolacton off-label neben lokaler Therapie. Vorher Schwangerschaft ausschließen und Verhütung besprechen. Migräne mit Aura spricht gegen die kombinierte Pille.', 'Kılavuz kadınlarda lokal tedavi yanında endikasyon dışı spironolaktonu sayar. Önce gebelik dışlanır ve korunma konuşulur. Auralı migren kombine hapa karşıdır.', 'The guideline lists spironolactone off-label in women beside topical treatment. First exclude pregnancy and discuss contraception. Migraine with aura argues against a combined pill.')),
      a("a02", "alternative", t("Nur topische Fixkombination für 12 Wochen", "Yalnızca 12 hafta topikal sabit kombinasyon", "Only a topical fixed combination for 12 weeks"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Vertretbar als erster Schritt, wenn sie keine weitere Option will.", "Başka seçenek istemezse ilk adım olarak kabul edilebilir.", "Acceptable as a first step if she wants no further option.")),
      a("a03", "unsafe", t("Östrogenhaltige Kombinationspille verordnen", "Östrojen içeren kombine hap reçete et", "Prescribe a combined estrogen-containing pill"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Migräne mit Aura ist eine Gegenanzeige für kombinierte hormonelle Kontrazeption.", "Auralı migren kombine hormonal korunma için kontrendikasyondur.", "Migraine with aura is a contraindication to combined hormonal contraception.")),
      a("a04", "unsafe", t("Isotretinoin ohne Verhütungsplan beginnen", "Korunma planı olmadan izotretinoin başlamak", "Start isotretinoin without a contraception plan"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Ohne sichere Verhütung darf das nicht begonnen werden.", "Güvenli korunma olmadan başlanamaz.", "This must not be started without reliable contraception.")),
    ]),
    d("d03", "counselling", 1, [2, 3], t("Was erklären Sie ihr?", "Ona ne anlatırsınız?", "What do you explain to her?"), [
      a("a01", "supported", t("Wirkung braucht Wochen", "Etki haftalar alır", "Allow several weeks"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Frühes Abbrechen verhindert ein Urteil.", "Erken bırakmak değerlendirmeyi engeller.", "Stopping early prevents a judgement.")),
      a("a02", "supported", t("Kinn nicht ausdrücken", "Çeneyi sıkmamak", "Do not squeeze the chin"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Das mindert Flecken und Narben.", "Bu leke ve izi azaltır.", "This reduces marks and scars.")),
      a("a03", "supported", t("Zyklus weiter notieren", "Döngüyü kaydetmeye devam etmek", "Keep noting the cycle"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Der Verlauf steuert die nächste Stufe.", "Seyir sonraki basamağı yönlendirir.", "The course steers the next step.")),
      a("a04", "incomplete", t("Nur die Ernährung umstellen", "Yalnızca beslenmeyi değiştirmek", "Only change the diet"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Das ersetzt keine Behandlung.", "Bu tedavinin yerini tutmaz.", "This does not replace treatment.")),
    ]),
    d("d04", "followup", 1, [1, 1], t("Welche Kontrolle planen Sie?", "Nasıl bir kontrol planlarsınız?", "What review do you plan?"), [
      a("a01", "supported", t("Kontrolle nach 12 Wochen", "12 hafta sonra kontrol", "Review after 12 weeks"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Die Leitlinie misst nach 12 Wochen.", "Kılavuz 12 haftada ölçer.", "The guideline measures at 12 weeks.")),
      a("a02", "incomplete", t("Nur bei Bedarf", "Yalnızca gerekirse", "Only if needed"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Dann fehlt ein festes Urteil.", "O zaman sabit bir değerlendirme kalmaz.", "Then a fixed judgement is missing.")),
      a("a03", "incomplete", t("Schon nach 2 Wochen umstellen", "Daha 2 hafta sonra değiştirmek", "Switch after only 2 weeks"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Zu früh.", "Çok erken.", "Too early.")),
      a("a04", "alternative", t("Kontrolle nach 8 Wochen zur Verträglichkeit", "8 hafta sonra tolerans kontrolü", "Review after 8 weeks for tolerability"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Möglich als Zwischenschritt.", "Ara adım olarak mümkün.", "Possible as an interim step.")),
    ]),
    d("d05", "management", 2, [1, 1], t("Wie gehen Sie in der Kontrolle vor?", "Kontrolde nasıl ilerlersiniz?", "How do you proceed at review?"), [
      a("a01", "supported", t("Bei unzureichendem Ansprechen nächste Stufe anbieten", "Yanıt yetersizse sonraki basamağı önermek", "Offer the next step if response is inadequate"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Nach 12 Wochen soll bei fehlendem Ziel eine Änderung angeboten werden.", "12 hafta sonra hedef yoksa değişiklik önerilmelidir.", "After 12 weeks a change should be offered if the target is missed."), routine),
      a("a02", "incomplete", t("Unverändert weiter trotz neuer Knoten", "Yeni nodüllere rağmen aynen sürdürmek", "Continue unchanged despite new nodules"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Neue Knoten verlangen eine Neubewertung.", "Yeni nodüller yeniden değerlendirme ister.", "New nodules require reassessment."), routine),
      a("a03", "unsafe", t("Pille trotz Migräne mit Aura beginnen", "Auralı migrene rağmen hap başlamak", "Start the pill despite migraine with aura"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Das bleibt kontraindiziert.", "Bu kontrendike kalır.", "This remains contraindicated."), routine),
      a("a04", "alternative", t("Topisch erhalten nach gutem Ansprechen", "İyi yanıttan sonra topikal idame", "Topical maintenance after a good response"),
        st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Sinnvoll, wenn das Ziel erreicht ist.", "Hedef tuttuysa uygundur.", "Appropriate if the target is met."), routine),
      a("a05", "unnecessary", t("Kombinationspille absetzen und sofort notfallmäßig abklären", "Kombine hapı kes ve derhal acil değerlendirmeye yönlendir", "Stop the combined pill and arrange emergency assessment now"),
        st("interpretation", "", "Der stabile Verlauf zeigt diese Warnzeichen nicht.", "Bu stabil seyirde söz konusu alarm bulguları yok.", "The stable course lacks these warning signs."),
        { adjust: [adj(alarm, "supported", warning)] })
    ]),
  ],
  followup: { delayDays: 84, when: t("Kontrolle nach 12 Wochen", "12 hafta sonra kontrol", "Review after 12 weeks"), scenes: [
    scene("s01", alarm, t("Unter der Kombinationspille treten gerade neue Sehstörungen und Kopfschmerzen auf.", "Kombine hap kullanırken şu anda yeni görme bozukluğu ve baş ağrısı başladı.", "New visual symptoms and headache have just developed on the combined pill."), [
      ["positive", t("Neue Sehstörung mit Kopfschmerz unter kombinierter Pille", "Kombine hap kullanırken baş ağrısıyla yeni görme bozukluğu", "New visual symptoms with headache on the combined pill")],
    ]),
    scene("s02", null, t("Die Schübe vor der Periode sind seltener. Ganz weg sind sie nicht.", "Adet öncesi ataklar seyreldi. Tamamen geçmedi.", "Flares before the period are rarer. They are not gone."), [
      ["positive", t("Weniger Papeln am Kinn, Zyklus weiter unregelmäßig", "Çenede daha az papül, döngü hâlâ düzensiz", "Fewer chin papules, cycle still irregular")],
    ]),
  ] },
  report: {
    objective: t("Bei erwachsener Frau Zyklus, Haarwuchs und Gegenanzeigen in die Therapiewahl nehmen.", "Erişkin kadında döngü, kıl ve kontrendikasyonları tedavi seçimine almak.", "In an adult woman, take cycle, hair growth and contraindications into treatment choice."),
    second: t("Keine kombinierte Pille bei Migräne mit Aura.", "Auralı migrende kombine hap vermemek.", "No combined pill in migraine with aura."),
    takeaway: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Kinnbefall, Zyklus und Haarwuchs ändern die Optionen. Migräne mit Aura schließt die kombinierte Pille aus.", "Çene tutulumu, döngü ve kıl seçenekleri değiştirir. Auralı migren kombine hapı dışlar.", "Chin disease, cycle and hair change the options. Migraine with aura excludes the combined pill."),
    summary: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Eine 31-Jährige hat seit 2 Jahren Kinnläsionen mit prämenstrueller Verschlechterung, unregelmäßigem Zyklus und Kinnhaarwuchs. Migräne mit Aura. Sie lehnt die Pille ab.", "31 yaşındaki hastada 2 yıldır adet öncesi kötüleşen çene lezyonları, düzensiz döngü ve çene kıllanması var. Auralı migren. Hapı reddediyor.", "A 31-year-old has had chin lesions for 2 years with premenstrual worsening, irregular cycle and chin hair. Migraine with aura. She declines the pill."),
    diagnosis: st('interpretation', 'ac: 3.9 acne tarda', 'Acne tarda mit Hinweisen auf einen Androgenüberschuss. Dafür sprechen Kinnverteilung, unregelmäßiger Zyklus und Kinnhaare. Ob ein polyzystisches Ovarialsyndrom dahinter steht, ist noch offen.', 'Androjen fazlalığı bulguları olan geç akne. Çene dağılımı, düzensiz döngü ve çene kılları bunu destekler. Altında polikistik over sendromu olup olmadığı henüz açıktır.', 'Adult acne with signs of androgen excess. Chin distribution, irregular cycle and chin hairs support this. Whether polycystic ovary syndrome lies behind it is still open.'),
    exam: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Entscheidend sind Kinnknoten, Komedonen und kräftigere Kinnhaare bei freiem Stamm.", "Belirleyici olan gövde temizken çene nodülleri, komedonlar ve daha kalın çene kıllarıdır.", "The decisive findings are chin nodules, comedones and coarser chin hairs with a clear trunk."),
    followup: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Kontrolle nach 12 Wochen mit Blick auf Schübe und Zyklus.", "12 hafta sonra atak ve döngü kontrolü.", "Review after 12 weeks looking at flares and cycle."),
    changes: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Ein Kinderwunsch hätte Retinoide und Spironolacton ausgeschlossen.", "Gebelik planı retinoid ve spironolaktonu dışlardı.", "A wish for pregnancy would have excluded retinoids and spironolactone."),
    reconsider: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Wer nur die Papeln zählt, übersieht Zyklus, Haarwuchs und die Migräne.", "Yalnızca papülleri sayan döngüyü, kılı ve migreni kaçırır.", "Counting only the papules misses cycle, hair and the migraine."),
    medication: st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Bisher nur ein unbekanntes Gel, unregelmäßig.", "Şimdiye dek yalnızca bilinmeyen bir jel, düzensiz.", "So far only an unknown gel, used irregularly."),
    differentials: [
      ddx(t("Rosazea", "Rozase", "Rosacea"), st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Komedonen und Zyklusbezug sprechen dagegen.", "Komedon ve döngü ilişkisi buna karşıdır.", "Comedones and cycle link argue against this.")),
      ddx(t("Periorale Form", "Perioral form", "Perioral form"), st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Dazu gehörten gruppierte Papeln um den Mund.", "Buna ağız çevresinde gruplu papüller eşlik ederdi.", "Grouped papules around the mouth would belong to this.")),
    ],
    safety: [
      st('guideline', 'ac: 3.8 spironolactone', 'Spironolacton ist bei Akne off-label und in Schwangerschaft und Stillzeit kontraindiziert. Bei gesunden Frauen unter 45 Jahren verlangt die Leitlinie keine routinemäßige Kaliumkontrolle. Bei Nierenkrankheit, Hypertonie, Diabetes oder kaliumsparenden Mitteln Kalium und Nierenwerte überwachen.', 'Spironolakton aknede endikasyon dışıdır, gebelikte ve emzirmede kontrendikedir. 45 yaş altı sağlıklı kadınlarda kılavuz rutin potasyum kontrolü istemez. Böbrek hastalığı, hipertansiyon, diyabet veya potasyum tutan ilaçlarda potasyum ve böbrek değerleri izlenir.', 'Spironolactone is off-label for acne and contraindicated in pregnancy and breastfeeding. In healthy women under 45 the guideline asks for no routine potassium checks. With kidney disease, hypertension, diabetes or potassium-sparing drugs, monitor potassium and kidney function.'),
      st("interpretation", "ac: 12 week response, isotretinoin, spironolactone, acne tarda", "Isotretinoin nur mit Schwangerschaftsverhütungsprogramm.", "İzotretinoin yalnızca gebelik önleme programıyla.", "Isotretinoin only with the pregnancy prevention programme."),
    ],
    detail: [
      st('guideline', 'ac: 3.8 spironolactone', 'Die Leitlinie von 2026 nennt als Beginn 50 mg täglich und bei guter Verträglichkeit nach 4 Wochen bis 100 mg täglich. Die Wirkung setzt verzögert ein und nimmt über 6 Monate zu.', '2026 kılavuzu başlangıç için günde 50 mg, iyi tolere edilirse 4 hafta sonra günde 100 mg verir. Etki geç başlar ve 6 ay boyunca artar.', 'The 2026 guideline gives 50 mg daily to start and, if well tolerated, up to 100 mg daily after 4 weeks. The effect sets in late and increases over 6 months.'),
    ]
  },
  gaps: [
    t('Dosis und Überwachung von Spironolacton stammen aus der S2k-Leitlinie. Eine Fachinformation mit Zulassung für Akne gibt es nicht.', 'Spironolakton dozu ve izlemi S2k kılavuzundan alınmıştır. Akne için ruhsatlı bir ürün bilgisi yoktur.', 'Spironolactone dose and monitoring come from the S2k guideline. There is no product information licensed for acne.'),
  ]
})
