/* Docutis interactive clinical decision trees (TR / DE / EN).
   Educational algorithms only. Lazy-loaded with the Reference screen. */
(function (root) {
  "use strict";
  const L = (en, tr, de) => ({ en, tr, de });

  const sources = [
    { id: 1, citation: "S3-Leitlinie Therapie der Psoriasis vulgaris (AWMF-Registernr. 013-001).", url: "https://register.awmf.org/de/leitlinien/detail/013-001" },
    { id: 2, citation: "S3-Leitlinie Atopische Dermatitis (AWMF-Registernr. 013-027).", url: "https://register.awmf.org/de/leitlinien/detail/013-027" },
    { id: 3, citation: "S1-Leitlinie Tinea capitis (AWMF-Registernr. 013-033).", url: "https://register.awmf.org/de/leitlinien/detail/013-033" },
    { id: 4, citation: "S3-Leitlinie Diagnostik und Therapie der Alopecia areata (AWMF-Registernr. 013-104).", url: "https://register.awmf.org/de/leitlinien/detail/013-104" },
    { id: 5, citation: "UK guidelines for the management of Stevens–Johnson syndrome/toxic epidermal necrolysis in adults 2016. Br J Dermatol. 2016;174(6):1194–1227.", url: "https://doi.org/10.1111/bjd.14530" },
    { id: 6, citation: "Braun RP, Baran R, Le Gal FA, et al. Diagnosis and management of nail pigmentations. J Am Acad Dermatol. 2007;56(5):835–847.", url: "https://pubmed.ncbi.nlm.nih.gov/17320240/" },
    { id: 7, citation: "S2k-Leitlinie Diagnostik, Therapie und Nachsorge des Melanoms (AWMF-Registernr. 032-024).", url: "https://register.awmf.org/de/leitlinien/detail/032-024" }
  ];

  function q(id, prompt, choices, sourceIds) {
    return { id, type: "question", prompt, choices, sourceIds: sourceIds || [] };
  }
  function r(id, title, summary, differential, redFlags, actions, links, sourceIds) {
    return { id, type: "result", title, summary, differential, redFlags, actions, links, sourceIds: sourceIds || [] };
  }
  function c(id, label, next) { return { id, label, next }; }

  const trees = [
    {
      id: "scaly-plaque",
      title: L("Erythematous scaly plaque", "Eritemli skuamlı plak", "Erythematöse schuppende Plaque"),
      lead: L("Work through site, scale, nail or joint clues and whether a scraping is needed before naming a favourite diagnosis.", "Favori tanıyı koymadan önce yerleşim, skuam, tırnak veya eklem ipuçları ve kazıntı gerekip gerekmediğini adım adım değerlendirin.", "Vor einer Favoritendiagnose Lokalisation, Schuppung, Nagel- oder Gelenkhinweise und die Notwendigkeit eines Geschabsels schrittweise prüfen."),
      start: "sp1",
      nodes: {
        sp1: q("sp1", L("Is the plaque on a typical psoriasis site such as elbows, knees, scalp or sacrum, with thick silvery scale?", "Plak dirsek, diz, saçlı deri veya sakrum gibi tipik psoriazis bölgesinde ve kalın gümüş skuamlı mı?", "Liegt die Plaque an einer typischen Psoriasisstelle wie Ellenbogen, Knie, Kopfhaut oder Sakrum und trägt dicke silbrige Schuppen?"), [
          c("yes", L("Yes", "Evet", "Ja"), "sp2"),
          c("no", L("No", "Hayır", "Nein"), "sp3")
        ], [1]),
        sp2: q("sp2", L("Are there nail pits, oil spots or inflammatory joint symptoms?", "Tırnakta pitting, yağ lekesi veya enflamatuvar eklem belirtileri var mı?", "Bestehen Tüpfelnägel, Ölflecken oder entzündliche Gelenkbeschwerden?"), [
          c("yes", L("Yes", "Evet", "Ja"), "sp-pso"),
          c("no", L("No", "Hayır", "Nein"), "sp3")
        ], [1]),
        sp3: q("sp3", L("Is there an active raised rim, central clearing, or a household or animal contact that suggests tinea?", "Aktif kabarık kenar, merkezi iyileşme veya tinea düşündüren ev içi ya da hayvan teması var mı?", "Gibt es einen aktiven erhabenen Rand, zentrale Abheilung oder Kontakt zu Haushalt oder Tieren, der an Tinea denken lässt?"), [
          c("yes", L("Yes", "Evet", "Ja"), "sp4"),
          c("no", L("No", "Hayır", "Nein"), "sp5")
        ], [3]),
        sp4: q("sp4", L("Has a KOH or other mycological test already been done?", "KOH veya başka bir mikolojik test yapıldı mı?", "Wurde bereits ein KOH- oder anderer mykologischer Test durchgeführt?"), [
          c("yes-pos", L("Yes, and it supports dermatophyte infection", "Evet ve dermatofit enfeksiyonunu destekliyor", "Ja, und er stützt eine Dermatophyteninfektion"), "sp-tinea"),
          c("yes-neg", L("Yes, and it is negative or not yet available", "Evet ve negatif veya henüz yok", "Ja, und er ist negativ oder noch nicht verfügbar"), "sp5"),
          c("no", L("No — a scraping is still needed", "Hayır — kazıntı hâlâ gerekli", "Nein — ein Geschabsel ist noch nötig"), "sp-koh")
        ], [3]),
        sp5: q("sp5", L("Is the scale fine, with poorly demarcated itchy patches in flexures or a chronic itch history?", "Skuam ince mi; kıvrımlarda sınırları belirsiz kaşıntılı yamalar veya kronik kaşıntı öyküsü var mı?", "Ist die Schuppung fein, mit unscharf begrenzten juckenden Herden in Beugen oder chronischem Juckreiz?"), [
          c("yes", L("Yes", "Evet", "Ja"), "sp-ecz"),
          c("no", L("No", "Hayır", "Nein"), "sp6")
        ], [2]),
        sp6: q("sp6", L("Did a herald patch appear, followed by oval truncal patches along skin lines?", "Önce bir madalyon plak, ardından deri çizgileri boyunca gövdede oval yamalar mı çıktı?", "Trat zuerst eine Primärplaque auf, gefolgt von ovalen Stammherden entlang der Hautspaltlinien?"), [
          c("yes", L("Yes", "Evet", "Ja"), "sp-pr"),
          c("no", L("No", "Hayır", "Nein"), "sp7")
        ], []),
        sp7: q("sp7", L("Is this a single persistent plaque on sun-damaged skin, especially if it is eroded, indurated or growing?", "Bu, özellikle erode, endüre veya büyüyen, güneş hasarlı deride tek ve süregen bir plak mı?", "Handelt es sich um eine einzelne persistierende Plaque auf lichtgeschädigter Haut, besonders bei Erosion, Induration oder Wachstum?"), [
          c("yes", L("Yes", "Evet", "Ja"), "sp-tumour"),
          c("no", L("No", "Hayır", "Nein"), "sp-mixed")
        ], [7])
      ,
        "sp-pso": r("sp-pso", L("Favour plaque psoriasis", "Plak psoriazis önde", "Plaque-Psoriasis im Vordergrund"),
          L("Site, thick scale and nail or joint clues support psoriasis. Confirm the full skin, nail and joint examination.", "Yerleşim, kalın skuam ve tırnak veya eklem ipuçları psoriazisi destekler. Tüm deri, tırnak ve eklem muayenesini tamamlayın.", "Lokalisation, dicke Schuppen und Nagel- oder Gelenkhinweise stützen eine Psoriasis. Haut, Nägel und Gelenke vollständig untersuchen."),
          [L("Plaque psoriasis", "Plak psoriazis", "Plaque-Psoriasis"), L("Tinea corporis if the rim is active", "Kenar aktifse tinea korporis", "Tinea corporis bei aktivem Rand"), L("Nummular or contact eczema", "Nummuler veya kontakt ekzema", "Nummuläres oder Kontaktekzem")],
          [L("Erythroderma, pustules or systemic illness need urgent review.", "Eritrodermi, püstül veya sistemik hastalık acil değerlendirme ister.", "Erythrodermie, Pusteln oder systemische Krankheit brauchen eine dringende Beurteilung.")],
          [L("Open the plaque psoriasis record and review topical options in the corticosteroid guide.", "Plak psoriazis kaydını açın ve kortikosteroid rehberindeki topikal seçenekleri gözden geçirin.", "Den Eintrag Plaque-Psoriasis öffnen und topische Optionen im Glukokortikosteroid-Leitfaden prüfen.")],
          [{ href: "?condition=plaque-psoriasis", label: L("Plaque psoriasis record", "Plak psoriazis kaydı", "Eintrag Plaque-Psoriasis") }, { href: "#topicalGuideModule", label: L("Topical therapy guide", "Topikal tedavi rehberi", "Leitfaden topische Therapie") }],
          [1]),
        "sp-tinea": r("sp-tinea", L("Favour tinea", "Tinea önde", "Tinea im Vordergrund"),
          L("An active rim plus supporting mycology favours dermatophyte infection. Avoid unsupervised corticosteroid monotherapy.", "Aktif kenar ve destekleyen mikoloji dermatofit enfeksiyonunu öne çıkarır. Denetimsiz kortikosteroid monoterapisinden kaçının.", "Aktiver Rand plus stützende Mykologie sprechen für eine Dermatophyteninfektion. Unkontrollierte Glukokortikosteroid-Monotherapie vermeiden."),
          [L("Tinea corporis", "Tinea korporis", "Tinea corporis"), L("Psoriasis", "Psoriazis", "Psoriasis"), L("Nummular eczema", "Nummuler ekzema", "Nummuläres Ekzem")],
          [L("Face, groin or widespread disease after steroids may be tinea incognito.", "Steroid sonrası yüz, kasık veya yaygın hastalık tinea inkognito olabilir.", "Gesicht, Leiste oder ausgedehnte Erkrankung nach Steroiden kann eine Tinea incognito sein.")],
          [L("Complete mycological confirmation and check household or animal sources.", "Mikolojik doğrulamayı tamamlayın; ev içi veya hayvan kaynaklarını sorun.", "Mykologische Bestätigung abschließen und Quellen in Haushalt oder bei Tieren prüfen.")],
          [{ href: "?condition=tinea-corporis", label: L("Tinea corporis record", "Tinea korporis kaydı", "Eintrag Tinea corporis") }],
          [3]),
        "sp-koh": r("sp-koh", L("Do not skip the scraping", "Kazıntıyı atlamayın", "Das Geschabsel nicht überspringen"),
          L("When tinea is possible, take scale for microscopy and culture or PCR before treating as eczema or psoriasis.", "Tinea olasıysa ekzema veya psoriazis gibi tedavi etmeden önce mikroskopi ve kültür veya PCR için skuam alın.", "Wenn Tinea möglich ist, Schuppen für Mikroskopie und Kultur oder PCR entnehmen, bevor wie bei Ekzem oder Psoriasis behandelt wird."),
          [L("Tinea corporis", "Tinea korporis", "Tinea corporis"), L("Psoriasis", "Psoriazis", "Psoriasis"), L("Eczema", "Ekzema", "Ekzem")],
          [L("A previous antifungal cream can make microscopy falsely negative.", "Önceki antifungal krem mikroskopiyi yalancı negatif yapabilir.", "Eine vorherige Antimykotikum-Creme kann die Mikroskopie falsch negativ machen.")],
          [L("Arrange the scraping, then reopen this tree with the result.", "Kazıntıyı planlayın, ardından sonucuyla bu ağacı yeniden açın.", "Geschabsel veranlassen und den Baum danach mit dem Ergebnis erneut öffnen.")],
          [{ href: "?condition=tinea-corporis", label: L("Tinea corporis record", "Tinea korporis kaydı", "Eintrag Tinea corporis") }],
          [3]),
        "sp-ecz": r("sp-ecz", L("Favour eczema", "Ekzema önde", "Ekzem im Vordergrund"),
          L("Fine scale, itch and flexural or chronic eczema morphology support atopic or contact dermatitis. Look for triggers and infection.", "İnce skuam, kaşıntı ve kıvrım veya kronik ekzema morfolojisi atopik veya kontakt dermatiti destekler. Tetikleyicileri ve enfeksiyonu arayın.", "Feine Schuppung, Juckreiz und Beugen- oder chronische Ekzemmorphologie stützen eine atopische oder Kontaktdermatitis. Auslöser und Infektion suchen."),
          [L("Atopic dermatitis", "Atopik dermatit", "Atopische Dermatitis"), L("Contact dermatitis", "Kontakt dermatit", "Kontaktdermatitis"), L("Psoriasis", "Psoriazis", "Psoriasis")],
          [L("Eczema herpeticum with punched-out erosions is an emergency.", "Zımba deliği erozyonlu ekzema herpetikum acildir.", "Eczema herpeticum mit ausgestanzten Erosionen ist ein Notfall.")],
          [L("Open the atopic dermatitis record and the topical therapy guide.", "Atopik dermatit kaydını ve topikal tedavi rehberini açın.", "Den Eintrag atopische Dermatitis und den Leitfaden topische Therapie öffnen.")],
          [{ href: "?condition=atopic-dermatitis", label: L("Atopic dermatitis record", "Atopik dermatit kaydı", "Eintrag atopische Dermatitis") }, { href: "#topicalGuideModule", label: L("Topical therapy guide", "Topikal tedavi rehberi", "Leitfaden topische Therapie") }],
          [2]),
        "sp-pr": r("sp-pr", L("Favour pityriasis rosea", "Pitriyazis rozea önde", "Pityriasis rosea im Vordergrund"),
          L("A herald patch and later oval truncal patches along skin lines support pityriasis rosea. Recheck if palms, soles, mucosa or a drug history point elsewhere.", "Madalyon plak ve ardından deri çizgileri boyunca gövde oval yamaları pitriyazis rozeayı destekler. Avuç, taban, mukoza veya ilaç öyküsü başka yöne işaret ederse yeniden bakın.", "Eine Primärplaque und spätere ovale Stammherde entlang der Spaltlinien stützen Pityriasis rosea. Palmae, Plantae, Schleimhaut oder Arzneimittelanamnese erneut prüfen."),
          [L("Pityriasis rosea", "Pitriyazis rozea", "Pityriasis rosea"), L("Secondary syphilis if palms, soles or mucosa are involved", "Avuç, taban veya mukoza tutulmuşsa sekonder sifiliz", "Sekundäre Syphilis bei Beteiligung von Palmae, Plantae oder Schleimhaut"), L("Guttate psoriasis", "Guttat psoriazis", "Psoriasis guttata")],
          [L("Do not miss syphilis if the distribution is atypical.", "Dağılım atipikse sifilizi atlamayın.", "Bei atypischer Verteilung eine Syphilis nicht übersehen.")],
          [L("Open the pityriasis rosea record after outpatient data load.", "Ayaktan veri yüklendikten sonra pitriyazis rozea kaydını açın.", "Nach Laden der ambulanten Daten den Eintrag Pityriasis rosea öffnen.")],
          [{ href: "?condition=pityriasis-rosea", label: L("Pityriasis rosea record", "Pitriyazis rozea kaydı", "Eintrag Pityriasis rosea") }],
          []),
        "sp-tumour": r("sp-tumour", L("Exclude Bowen disease or superficial BCC", "Bowen hastalığı veya yüzeyel BCC’yi dışlayın", "Morbus Bowen oder superfizielles BCC ausschließen"),
          L("A single persistent scaly plaque on sun-damaged skin needs a tumour pathway, not repeated eczema treatment.", "Güneş hasarlı deride tek süregen skuamlı plak, tekrarlayan ekzema tedavisi değil tümör yolunu gerektirir.", "Eine einzelne persistierende schuppende Plaque auf lichtgeschädigter Haut braucht den Tumorpfad, keine wiederholte Ekzemtherapie."),
          [L("Squamous cell carcinoma in situ (Bowen)", "Skuamöz hücreli karsinom in situ (Bowen)", "Plattenepithelkarzinom in situ (Morbus Bowen)"), L("Superficial basal cell carcinoma", "Yüzeyel bazal hücreli karsinom", "Superfizielles Basalzellkarzinom"), L("Psoriasis or eczema", "Psoriazis veya ekzema", "Psoriasis oder Ekzem")],
          [L("Ulceration, rapid growth or a non-healing plaque needs prompt specialist review.", "Ülserasyon, hızlı büyüme veya iyileşmeyen plak hızlı uzman değerlendirmesi ister.", "Ulzeration, rasches Wachstum oder eine nicht heilende Plaque brauchen rasche fachärztliche Prüfung.")],
          [L("Open the in-situ carcinoma or BCC record.", "İn situ karsinom veya BCC kaydını açın.", "Den Eintrag In-situ-Karzinom oder BCC öffnen.")],
          [{ href: "?condition=squamous-cell-carcinoma-in-situ", label: L("Bowen / SCC in situ record", "Bowen / SCC in situ kaydı", "Eintrag Bowen / PEK in situ") }, { href: "?condition=basal-cell-carcinoma", label: L("BCC record", "BCC kaydı", "Eintrag BCC") }],
          [7]),
        "sp-mixed": r("sp-mixed", L("Keep a mixed scaly-plaque differential", "Karışık skuamlı plak ayırıcı tanısını koruyun", "Gemischte Differentialdiagnose der schuppenden Plaque behalten"),
          L("No single branch is decisive. Re-examine distribution, scrape if tinea is possible, and compare psoriasis, eczema and pityriasis rosea.", "Tek bir dal belirleyici değil. Dağılımı yeniden inceleyin, tinea olasıysa kazıyın; psoriazis, ekzema ve pitriyazis rozeayı karşılaştırın.", "Kein einzelner Ast ist entscheidend. Verteilung erneut prüfen, bei möglicher Tinea schaben und Psoriasis, Ekzem und Pityriasis rosea vergleichen."),
          [L("Psoriasis", "Psoriazis", "Psoriasis"), L("Tinea", "Tinea", "Tinea"), L("Eczema", "Ekzema", "Ekzem"), L("Pityriasis rosea", "Pitriyazis rozea", "Pityriasis rosea")],
          [L("A solitary non-healing plaque still needs a tumour check.", "İyileşmeyen tek plak yine tümör kontrolü ister.", "Eine einzelne nicht heilende Plaque braucht weiterhin eine Tumorkontrolle.")],
          [L("Return to the first question after new findings.", "Yeni bulgulardan sonra ilk soruya dönün.", "Nach neuen Befunden zur ersten Frage zurückkehren.")],
          [{ href: "#searchPanel", label: L("Reference search", "Tanı rehberi araması", "Nachschlagewerk-Suche") }],
          [1, 2])
      }
    },
    {
      id: "bullous",
      title: L("Bullous eruption", "Büllöz erüpsiyon", "Bullöse Eruption"),
      lead: L("Separate emergency necrolysis from autoimmune and infectious blisters using pain, mucosa, Nikolsky sign and blister tension.", "Ağrı, mukoza, Nikolsky belirtisi ve bül gerginliği ile acil nekrolizi otoimmün ve enfeksiyöz büllerden ayırın.", "Notfall-Nekrolyse von autoimmunen und infektiösen Blasen anhand von Schmerz, Schleimhaut, Nikolski-Zeichen und Blasenspannung trennen."),
      start: "bu1",
      nodes: {
        bu1: q("bu1", L("Is the eruption painful, with mucosal erosions, skin tenderness, or a new drug in the last 4 weeks?", "Erüpsiyon ağrılı mı; mukozal erozyon, deri hassasiyeti veya son 4 haftada yeni ilaç var mı?", "Ist die Eruption schmerzhaft, mit Schleimhauterosionen, Hautempfindlichkeit oder einem neuen Arzneimittel in den letzten 4 Wochen?"), [
          c("yes", L("Yes", "Evet", "Ja"), "bu2"),
          c("no", L("No", "Hayır", "Nein"), "bu3")
        ], [5]),
        bu2: q("bu2", L("Are there flaccid blisters, a positive Nikolsky sign, or sheet-like detachment?", "Gevşek büller, pozitif Nikolsky belirtisi veya tabaka halinde ayrılma var mı?", "Bestehen schlaffe Blasen, ein positives Nikolski-Zeichen oder flächige Ablösung?"), [
          c("yes", L("Yes", "Evet", "Ja"), "bu-sjs"),
          c("no", L("No", "Hayır", "Nein"), "bu3")
        ], [5]),
        bu3: q("bu3", L("Are the remaining blisters flaccid rather than tense?", "Kalan büller gergin değil de gevşek mi?", "Sind die verbliebenen Blasen eher schlaff als prall?"), [
          c("yes", L("Yes, flaccid", "Evet, gevşek", "Ja, schlaff"), "bu4"),
          c("no", L("No, tense", "Hayır, gergin", "Nein, prall"), "bu5")
        ], []),
        bu4: q("bu4", L("Is there oral or other mucosal involvement?", "Oral veya başka mukoza tutulumu var mı?", "Besteht eine orale oder andere Schleimhautbeteiligung?"), [
          c("yes", L("Yes", "Evet", "Ja"), "bu-pv"),
          c("no", L("No", "Hayır", "Nein"), "bu-inf")
        ], []),
        bu5: q("bu5", L("Are tense blisters on erythematous or urticarial skin, especially in an older adult, with itch more than pain?", "Gergin büller eritemli veya ürtikeryal deride, özellikle ileri yaşta ve ağrıdan çok kaşıntıyla mı?", "Liegen pralle Blasen auf erythematöser oder urtikarieller Haut, besonders im höheren Alter, mit mehr Juckreiz als Schmerz?"), [
          c("yes", L("Yes", "Evet", "Ja"), "bu-bp"),
          c("no", L("No", "Hayır", "Nein"), "bu-inf")
        ], [])
      ,
        "bu-sjs": r("bu-sjs", L("Treat as possible SJS/TEN until excluded", "Dışlanana kadar olası SJS/TEN gibi ele alın", "Bis zum Ausschluss als mögliche SJS/TEN behandeln"),
          L("Painful skin, mucosal erosions, flaccid blisters or Nikolsky positivity after a new drug is an emergency pathway.", "Yeni ilaç sonrası ağrılı deri, mukozal erozyon, gevşek bül veya Nikolsky pozitifliği acil yoldur.", "Schmerzhafte Haut, Schleimhauterosionen, schlaffe Blasen oder Nikolski-Positivität nach neuem Arzneimittel sind ein Notfallpfad."),
          [L("Stevens–Johnson syndrome / toxic epidermal necrolysis", "Stevens–Johnson sendromu / toksik epidermal nekroliz", "Stevens-Johnson-Syndrom / toxische epidermale Nekrolyse"), L("Pemphigus vulgaris", "Pemfigus vulgaris", "Pemphigus vulgaris"), L("Generalised bullous fixed drug eruption", "Yaygın büllöz fiks ilaç erüpsiyonu", "Generalisierte bullöse fixe Arzneimittelreaktion")],
          [L("Stop the culprit drug, arrange emergency transfer, and examine eyes, mouth and genitals the same day.", "Suçlanan ilacı kesin, acil sevki düzenleyin; göz, ağız ve genital bölgeyi aynı gün muayene edin.", "Das verdächtige Arzneimittel absetzen, Notfallverlegung organisieren und Augen, Mund und Genitale am selben Tag untersuchen.")],
          [L("This tree does not estimate detached body-surface area or replace burn-centre criteria.", "Bu ağaç ayrılmış vücut yüzey alanını hesaplamaz ve yanık merkezi ölçütlerinin yerini tutmaz.", "Dieser Baum schätzt keine abgelöste Körperoberfläche und ersetzt keine Verbrennungszentrum-Kriterien.")],
          [{ href: "#searchPanel", label: L("Reference search", "Tanı rehberi araması", "Nachschlagewerk-Suche") }, { href: "?condition=pemphigus-vulgaris", label: L("Pemphigus vulgaris differential record", "Pemfigus vulgaris ayırıcı tanı kaydı", "Differentialeintrag Pemphigus vulgaris") }],
          [5]),
        "bu-pv": r("bu-pv", L("Favour pemphigus vulgaris", "Pemfigus vulgaris önde", "Pemphigus vulgaris im Vordergrund"),
          L("Flaccid blisters with mucosal erosions suggest pemphigus. Confirm with histology and immunofluorescence pathways.", "Mukoza erozyonlu gevşek büller pemfigusu düşündürür. Histoloji ve immünofloresan yollarıyla doğrulayın.", "Schlaffe Blasen mit Schleimhauterosionen sprechen für Pemphigus. Mit Histologie und Immunfluoreszenz bestätigen."),
          [L("Pemphigus vulgaris", "Pemfigus vulgaris", "Pemphigus vulgaris"), L("SJS/TEN if the course is acute and drug-related", "Seyir akut ve ilaç ilişkiliyse SJS/TEN", "SJS/TEN bei akutem arzneimittelbezogenem Verlauf"), L("Bullous impetigo if localised and crusted", "Lokalize ve krutluysa büllöz impetigo", "Bullöse Impetigo bei lokalisierter krustiger Form")],
          [L("Extensive erosions, poor intake or ocular disease need urgent specialist care.", "Yaygın erozyon, yetersiz alım veya göz hastalığı acil uzman bakımı ister.", "Ausgedehnte Erosionen, unzureichende Aufnahme oder Augenbeteiligung brauchen dringende Fachversorgung.")],
          [L("Open the pemphigus vulgaris record.", "Pemfigus vulgaris kaydını açın.", "Den Eintrag Pemphigus vulgaris öffnen.")],
          [{ href: "?condition=pemphigus-vulgaris", label: L("Pemphigus vulgaris record", "Pemfigus vulgaris kaydı", "Eintrag Pemphigus vulgaris") }],
          []),
        "bu-bp": r("bu-bp", L("Favour bullous pemphigoid", "Büllöz pemfigoid önde", "Bullöses Pemphigoid im Vordergrund"),
          L("Tense blisters, itch and older age support bullous pemphigoid. Mucosal disease is less typical than in pemphigus.", "Gergin büller, kaşıntı ve ileri yaş büllöz pemfigoidi destekler. Mukoza hastalığı pemfigustan daha az tipiktir.", "Pralle Blasen, Juckreiz und höheres Alter stützen ein bullöses Pemphigoid. Schleimhautbefall ist weniger typisch als bei Pemphigus."),
          [L("Bullous pemphigoid", "Büllöz pemfigoid", "Bullöses Pemphigoid"), L("Epidermolysis bullosa acquisita", "Edinsel epidermolizis bülloza", "Epidermolysis bullosa acquisita"), L("Bullous arthropod or drug reaction", "Büllöz artropod veya ilaç reaksiyonu", "Bullöse Arthropoden- oder Arzneimittelreaktion")],
          [L("Widespread erosions or inability to eat or drink need urgent review.", "Yaygın erozyon veya yiyememe/içememe acil değerlendirme ister.", "Ausgedehnte Erosionen oder Unfähigkeit zu essen oder zu trinken brauchen eine dringende Beurteilung.")],
          [L("Open the bullous pemphigoid record.", "Büllöz pemfigoid kaydını açın.", "Den Eintrag bullöses Pemphigoid öffnen.")],
          [{ href: "?condition=bullous-pemphigoid", label: L("Bullous pemphigoid record", "Büllöz pemfigoid kaydı", "Eintrag bullöses Pemphigoid") }],
          []),
        "bu-inf": r("bu-inf", L("Consider herpes or impetigo", "Herpes veya impetigoyu düşünün", "Herpes oder Impetigo erwägen"),
          L("Localised blisters, crusts or grouped vesicles without necrolysis features often fit infection. Confirm with the clinical pattern and tests as needed.", "Nekroliz bulgusu olmayan lokalize bül, krut veya grup veziküller sıklıkla enfeksiyona uyar. Klinik patern ve gerektiğinde testlerle doğrulayın.", "Lokalisierte Blasen, Krusten oder gruppierte Bläschen ohne Nekrolysezeichen passen oft zu einer Infektion. Klinisches Muster und bei Bedarf Tests nutzen."),
          [L("Herpes simplex or zoster", "Herpes simpleks veya zoster", "Herpes simplex oder Zoster"), L("Bullous or non-bullous impetigo", "Büllöz veya non-büllöz impetigo", "Bullöse oder nicht-bullöse Impetigo"), L("Localised autoimmune blistering disease", "Lokalize otoimmün büllöz hastalık", "Lokalisierte autoimmune blasenbildende Erkrankung")],
          [L("Facial zoster with eye symptoms, or rapidly spreading painful erosions, needs same-day review.", "Göz belirtili yüz zosteri veya hızla yayılan ağrılı erozyonlar aynı gün değerlendirme ister.", "Gesichtszoster mit Augensymptomen oder rasch zunehmende schmerzhafte Erosionen brauchen eine Beurteilung am selben Tag.")],
          [L("Open the herpes simplex or impetigo record.", "Herpes simpleks veya impetigo kaydını açın.", "Den Eintrag Herpes simplex oder Impetigo öffnen.")],
          [{ href: "?condition=herpes-simplex", label: L("Herpes simplex record", "Herpes simpleks kaydı", "Eintrag Herpes simplex") }, { href: "?condition=impetigo", label: L("Impetigo record", "İmpetigo kaydı", "Eintrag Impetigo") }],
          [])
      }
    },
    {
      id: "alopecia",
      title: L("Hair loss / alopecia", "Saç dökülmesi / alopesi", "Haarausfall / Alopezie"),
      lead: L("First separate scarring from non-scarring loss, then diffuse from patchy loss, and use trichoscopy clues.", "Önce skatrisyel ve skatrisyel olmayan dökülmeyi, sonra yaygın ve yamalı dökülmeyi ayırın; trikoskopi ipuçlarını kullanın.", "Zuerst vernarbenden von nicht vernarbendem Ausfall trennen, dann diffus von fleckförmig, und Trichoskopiehinweise nutzen."),
      start: "al1",
      nodes: {
        al1: q("al1", L("Are follicular openings lost, with scarring, atrophy or tufting?", "Folikül ağızları kayıp mı; skatris, atrofi veya tutamlaşma var mı?", "Sind Follikelöffnungen verloren, mit Vernarbung, Atrophie oder Büschelbildung?"), [
          c("yes", L("Yes", "Evet", "Ja"), "al-scar"),
          c("no", L("No", "Hayır", "Nein"), "al2")
        ], [4]),
        al2: q("al2", L("Is the loss patchy rather than diffuse?", "Dökülme yaygın değil de yamalı mı?", "Ist der Ausfall eher fleckförmig als diffus?"), [
          c("yes", L("Yes, patchy", "Evet, yamalı", "Ja, fleckförmig"), "al3"),
          c("no", L("No, diffuse", "Hayır, yaygın", "Nein, diffus"), "al4")
        ], [4]),
        al3: q("al3", L("Is there scale, broken hairs, pustules or occipital nodes that suggest tinea capitis?", "Tinea kapitis düşündüren skuam, kırık kıllar, püstül veya oksipital lenf nodu var mı?", "Gibt es Schuppen, abgebrochene Haare, Pusteln oder okzipitale Lymphknoten, die an Tinea capitis denken lassen?"), [
          c("yes", L("Yes", "Evet", "Ja"), "al-tinea"),
          c("no", L("No — look for exclamation-mark hairs or smooth patches", "Hayır — ünlem işareti kılları veya düzgün yamalar arayın", "Nein — Ausrufezeichenhaare oder glatte Herde suchen"), "al-aa")
        ], [3, 4]),
        al4: q("al4", L("Is there a patterned frontal or vertex miniaturisation rather than a sudden shed after a trigger?", "Tetik sonrası ani dökülmeden çok paternli frontal veya verteks incelmesi mi var?", "Besteht eine gemusterte frontale oder vertexbetonte Miniaturisierung statt eines plötzlichen Effluviums nach Auslöser?"), [
          c("yes", L("Yes, patterned", "Evet, paternli", "Ja, gemustert"), "al-aga"),
          c("no", L("No — consider telogen effluvium", "Hayır — telogen efluvium düşünün", "Nein — Telogeneffluvium erwägen"), "al-te")
        ], [])
      ,
        "al-scar": r("al-scar", L("Scarring alopecia pathway", "Skatrisyel alopesi yolu", "Pfad der vernarbenden Alopezie"),
          L("Loss of follicular openings is a red flag. Frontal fibrosing alopecia and lichen planopilaris need prompt specialist assessment and usually histology.", "Folikül ağızlarının kaybı kırmızı bayraktır. Frontal fibrozan alopesi ve liken planopilaris hızlı uzman değerlendirmesi ve genellikle histoloji ister.", "Verlust der Follikelöffnungen ist ein Warnzeichen. Frontale fibrosierende Alopezie und Lichen planopilaris brauchen rasche fachärztliche Beurteilung und meist Histologie."),
          [L("Frontal fibrosing alopecia", "Frontal fibrozan alopesi", "Frontale fibrosierende Alopezie"), L("Lichen planopilaris", "Liken planopilaris", "Lichen planopilaris"), L("Discoid lupus or folliculitis decalvans", "Diskoid lupus veya folikülitis dekalvans", "Diskoider Lupus oder Folliculitis decalvans")],
          [L("Do not treat scarring alopecia as ordinary telogen shed.", "Skatrisyel alopesiyi sıradan telogen dökülme gibi tedavi etmeyin.", "Vernarbende Alopezie nicht wie ein gewöhnliches Telogeneffluvium behandeln.")],
          [L("Open the scalp and hair guide.", "Saçlı deri ve saç rehberini açın.", "Den Leitfaden Kopfhaut und Haare öffnen.")],
          [{ href: "#scalpHairModule", label: L("Scalp and hair guide", "Saçlı deri ve saç rehberi", "Leitfaden Kopfhaut und Haare") }],
          [4]),
        "al-tinea": r("al-tinea", L("Favour tinea capitis", "Tinea kapitis önde", "Tinea capitis im Vordergrund"),
          L("Patchy scalp hair loss with scale or broken hairs needs mycology. Treatment is systemic plus topical once the diagnosis is supported.", "Skuam veya kırık kıllı yamalı saçlı deri dökülmesi mikoloji ister. Tanı desteklenince tedavi sistemik artı topikaldir.", "Fleckförmiger Kopfhaarausfall mit Schuppen oder abgebrochenen Haaren braucht Mykologie. Nach gestützter Diagnose systemisch plus topisch behandeln."),
          [L("Tinea capitis", "Tinea kapitis", "Tinea capitis"), L("Alopecia areata", "Alopesi areata", "Alopecia areata"), L("Trichotillomania", "Trikotillomani", "Trichotillomanie")],
          [L("Kerion with boggy swelling needs urgent treatment to limit scarring.", "Hamur kıvamında şişlikli kerion, skatriği sınırlamak için acil tedavi ister.", "Ein Kerion mit teigiger Schwellung braucht dringende Behandlung, um Vernarbung zu begrenzen.")],
          [L("Open the tinea capitis record and the hair guide.", "Tinea kapitis kaydını ve saç rehberini açın.", "Den Eintrag Tinea capitis und den Haar-Leitfaden öffnen.")],
          [{ href: "?condition=tinea-capitis", label: L("Tinea capitis record", "Tinea kapitis kaydı", "Eintrag Tinea capitis") }, { href: "#scalpHairModule", label: L("Scalp and hair guide", "Saçlı deri ve saç rehberi", "Leitfaden Kopfhaut und Haare") }],
          [3]),
        "al-aa": r("al-aa", L("Favour alopecia areata", "Alopesi areata önde", "Alopecia areata im Vordergrund"),
          L("Smooth patchy loss without scale, sometimes with exclamation-mark hairs, supports alopecia areata. Check nails and autoimmune history.", "Skuamsız düzgün yamalı dökülme, bazen ünlem işareti kıllarıyla, alopesi areatayı destekler. Tırnakları ve otoimmün öyküyü kontrol edin.", "Glatte fleckförmige Areale ohne Schuppen, mitunter mit Ausrufezeichenhaaren, stützen Alopecia areata. Nägel und Autoimmunanamnese prüfen."),
          [L("Alopecia areata", "Alopesi areata", "Alopecia areata"), L("Tinea capitis", "Tinea kapitis", "Tinea capitis"), L("Trichotillomania", "Trikotillomani", "Trichotillomanie")],
          [L("Rapid total scalp or body hair loss needs specialist review.", "Hızlı total saçlı deri veya vücut kılı kaybı uzman değerlendirmesi ister.", "Rascher totaler Kopf- oder Körperhaarverlust braucht fachärztliche Prüfung.")],
          [L("Open the alopecia areata record.", "Alopesi areata kaydını açın.", "Den Eintrag Alopecia areata öffnen.")],
          [{ href: "?condition=alopecia-areata", label: L("Alopecia areata record", "Alopesi areata kaydı", "Eintrag Alopecia areata") }, { href: "#scalpHairModule", label: L("Scalp and hair guide", "Saçlı deri ve saç rehberi", "Leitfaden Kopfhaut und Haare") }],
          [4]),
        "al-aga": r("al-aga", L("Favour androgenetic alopecia", "Androgenetik alopesi önde", "Androgenetische Alopezie im Vordergrund"),
          L("Patterned miniaturisation supports androgenetic alopecia. Exclude scarring at the frontal hairline in women.", "Paternli incelme androgenetik alopesiyi destekler. Kadınlarda frontal saç çizgisinde skatriği dışlayın.", "Gemusterte Miniaturisierung stützt androgenetische Alopezie. Bei Frauen Vernarbung an der Stirnhaargrenze ausschließen."),
          [L("Androgenetic alopecia", "Androgenetik alopesi", "Androgenetische Alopezie"), L("Telogen effluvium", "Telogen efluvium", "Telogeneffluvium"), L("Frontal fibrosing alopecia", "Frontal fibrozan alopesi", "Frontale fibrosierende Alopezie")],
          [L("Loss of follicular openings at the hairline is not ordinary pattern hair loss.", "Saç çizgisinde folikül ağızlarının kaybı sıradan patern dökülme değildir.", "Verlust der Follikelöffnungen an der Haargrenze ist kein gewöhnlicher Musterhaarausfall.")],
          [L("Open the androgenetic alopecia record.", "Androgenetik alopesi kaydını açın.", "Den Eintrag androgenetische Alopezie öffnen.")],
          [{ href: "?condition=androgenetic-alopecia", label: L("Androgenetic alopecia record", "Androgenetik alopesi kaydı", "Eintrag androgenetische Alopezie") }, { href: "#scalpHairModule", label: L("Scalp and hair guide", "Saçlı deri ve saç rehberi", "Leitfaden Kopfhaut und Haare") }],
          []),
        "al-te": r("al-te", L("Favour telogen effluvium", "Telogen efluvium önde", "Telogeneffluvium im Vordergrund"),
          L("Diffuse shed weeks after illness, childbirth, crash dieting or a new medicine often fits telogen effluvium. Look for iron deficiency and thyroid disease when indicated.", "Hastalık, doğum, aşırı diyet veya yeni ilaçtan haftalar sonra yaygın dökülme sıklıkla telogen efluviuma uyar. Endike olduğunda demir eksikliği ve tiroid hastalığını arayın.", "Diffuses Effluvium Wochen nach Krankheit, Geburt, Crash-Diät oder neuem Arzneimittel passt oft zu Telogeneffluvium. Bei Indikation Eisenmangel und Schilddrüsenerkrankung suchen."),
          [L("Telogen effluvium", "Telogen efluvium", "Telogeneffluvium"), L("Androgenetic alopecia", "Androgenetik alopesi", "Androgenetische Alopezie"), L("Diffuse alopecia areata", "Yaygın alopesi areata", "Diffuse Alopecia areata")],
          [L("Patchy loss, scarring or systemic illness needs a wider work-up.", "Yamalı dökülme, skatris veya sistemik hastalık daha geniş inceleme ister.", "Fleckförmiger Ausfall, Vernarbung oder systemische Krankheit brauchen eine breitere Abklärung.")],
          [L("Open the scalp and hair guide.", "Saçlı deri ve saç rehberini açın.", "Den Leitfaden Kopfhaut und Haare öffnen.")],
          [{ href: "#scalpHairModule", label: L("Scalp and hair guide", "Saçlı deri ve saç rehberi", "Leitfaden Kopfhaut und Haare") }],
          [])
      }
    },
    {
      id: "melanonychia",
      title: L("Pigmented nail band (melanonychia)", "Pigmentli tırnak bandı (melanonişi)", "Pigmentiertes Nagelband (Melanonychie)"),
      lead: L("Separate likely benign bands from those that need referral or matrix biopsy using digit number, Hutchinson sign, width, irregularity, trauma and drugs.", "Parmak sayısı, Hutchinson belirtisi, genişlik, düzensizlik, travma ve ilaçlarla olası benign bantları sevk veya matriks biyopsisi gerekenlerden ayırın.", "Wahrscheinliche gutartige Bänder von überweisungs- oder matrixbiopsiepflichtigen Befunden anhand von Fingerzahl, Hutchinson-Zeichen, Breite, Unregelmäßigkeit, Trauma und Arzneimitteln trennen."),
      start: "mn1",
      nodes: {
        mn1: q("mn1", L("Is only a single digit involved?", "Yalnızca tek bir parmak mı tutulmuş?", "Ist nur ein einzelner Finger oder Zeh betroffen?"), [
          c("yes", L("Yes, single digit", "Evet, tek parmak", "Ja, einzelner Finger oder Zeh"), "mn2"),
          c("no", L("No, several digits", "Hayır, birkaç parmak", "Nein, mehrere Finger oder Zehen"), "mn5")
        ], [6]),
        mn2: q("mn2", L("Is there a Hutchinson sign, nail dystrophy, or a triangular widening band?", "Hutchinson belirtisi, tırnak distrofisi veya üçgen şeklinde genişleyen bant var mı?", "Bestehen ein Hutchinson-Zeichen, Nageldystrophie oder ein dreieckig breiter werdendes Band?"), [
          c("yes", L("Yes", "Evet", "Ja"), "mn-refer"),
          c("no", L("No", "Hayır", "Nein"), "mn3")
        ], [6, 7]),
        mn3: q("mn3", L("Is the band wider than about 3–6 mm, irregular in colour, or changing?", "Bant yaklaşık 3–6 mm’den geniş, rengi düzensiz veya değişiyor mu?", "Ist das Band breiter als etwa 3–6 mm, farblich unregelmäßig oder veränderlich?"), [
          c("yes", L("Yes", "Evet", "Ja"), "mn-refer"),
          c("no", L("No", "Hayır", "Nein"), "mn4")
        ], [6]),
        mn4: q("mn4", L("Is there a clear trauma history with a proximal clearing edge, or a friction site such as the great toe?", "Proksimalde açılan kenarlı net travma öyküsü veya ayak başparmağı gibi sürtünme bölgesi var mı?", "Gibt es eine klare Traumaanamnese mit proximal aufhellendem Rand oder eine Reibungsstelle wie die Großzehe?"), [
          c("yes", L("Yes", "Evet", "Ja"), "mn-watch"),
          c("no", L("No", "Hayır", "Nein"), "mn-refer")
        ], [6]),
        mn5: q("mn5", L("Did the bands start after a new medicine, pregnancy, or a known ethnic or frictional pattern without a single outlier nail?", "Bantlar yeni bir ilaç, gebelik veya tek aykırı tırnak olmadan bilinen etnik ya da sürtünme paterni sonrası mı başladı?", "Begannen die Bänder nach neuem Arzneimittel, Schwangerschaft oder einem bekannten ethnischen oder Reibungsmuster ohne einzelnen Ausreißer-Nagel?"), [
          c("yes", L("Yes", "Evet", "Ja"), "mn-watch"),
          c("no", L("No — one nail is different from the others", "Hayır — bir tırnak diğerlerinden farklı", "Nein — ein Nagel unterscheidet sich von den anderen"), "mn2")
        ], [6])
      ,
        "mn-refer": r("mn-refer", L("Refer for specialist nail assessment", "Uzman tırnak değerlendirmesine sevk edin", "Zur fachärztlichen Nagelbeurteilung überweisen"),
          L("Single-digit melanonychia with Hutchinson sign, dystrophy, width, irregularity or unexplained change needs dermoscopy and often matrix biopsy. Width alone is not a diagnosis.", "Hutchinson belirtisi, distrofi, genişlik, düzensizlik veya açıklanamayan değişimi olan tek parmak melanonişisi dermoskopi ve sıklıkla matriks biyopsisi ister. Genişlik tek başına tanı değildir.", "Einzelne Melanonychie mit Hutchinson-Zeichen, Dystrophie, Breite, Unregelmäßigkeit oder unerklärter Änderung braucht Dermatoskopie und oft eine Matrixbiopsie. Die Breite allein ist keine Diagnose."),
          [L("Nail-unit melanoma", "Tırnak ünitesi melanomu", "Nagelmelanom"), L("Nail-matrix naevus or lentigo", "Tırnak matriks nevüsü veya lentigo", "Nagelmatrixnävus oder Lentigo"), L("Subungual haematoma", "Subungual hematom", "Subunguales Hämatom")],
          [L("Do not reassure a changing single-digit band without specialist review.", "Değişen tek parmak bandını uzman bakışı olmadan güven vermeyin.", "Ein sich änderndes Einzelband nicht ohne fachärztliche Prüfung beruhigen.")],
          [L("Open the nail changes guide.", "Tırnak değişiklikleri rehberini açın.", "Den Leitfaden Nagelveränderungen öffnen.")],
          [{ href: "#nailChangesModule", label: L("Nail changes guide", "Tırnak değişiklikleri rehberi", "Leitfaden Nagelveränderungen") }],
          [6, 7]),
        "mn-watch": r("mn-watch", L("Benign monitoring is reasonable if the band stays stable", "Bant stabil kalırsa benign izlem makuldür", "Gutartige Kontrolle ist vertretbar, wenn das Band stabil bleibt"),
          L("Multiple similar bands, a drug or ethnic pattern, or a haematoma that grows out with the nail can be observed. Photograph and review if a single nail changes.", "Birbirine benzer çoklu bantlar, ilaç veya etnik patern ya da tırnakla birlikte çıkan hematom izlenebilir. Tek tırnak değişirse fotoğraflayın ve yeniden bakın.", "Mehrere ähnliche Bänder, ein Arzneimittel- oder ethnisches Muster oder ein mit dem Nagel herauswachsendes Hämatom können beobachtet werden. Fotografieren und prüfen, wenn sich ein einzelner Nagel ändert."),
          [L("Ethnic or frictional melanonychia", "Etnik veya sürtünmeye bağlı melanonişi", "Ethnische oder reibungsbedingte Melanonychie"), L("Drug-induced pigmentation", "İlaca bağlı pigmentasyon", "Arzneimittelbedingte Pigmentierung"), L("Subungual haematoma", "Subungual hematom", "Subunguales Hämatom")],
          [L("A new Hutchinson sign, dystrophy or a band that no longer grows out needs referral.", "Yeni Hutchinson belirtisi, distrofi veya artık dışarı büyümeyen bant sevk ister.", "Ein neues Hutchinson-Zeichen, Dystrophie oder ein Band, das nicht mehr herauswächst, braucht eine Überweisung.")],
          [L("Open the nail changes guide.", "Tırnak değişiklikleri rehberini açın.", "Den Leitfaden Nagelveränderungen öffnen.")],
          [{ href: "#nailChangesModule", label: L("Nail changes guide", "Tırnak değişiklikleri rehberi", "Leitfaden Nagelveränderungen") }],
          [6])
      }
    }
  ];

  root.DOCUTIS_DECISION_TREES = {
    disclaimer: L(
      "Educational step-by-step algorithms only. They do not diagnose, do not replace examination or tests, and are not clinician-reviewed. Red-flag cards mean seek urgent in-person care.",
      "Yalnızca eğitim amaçlı adım adım algoritmalardır. Tanı koymaz, muayene veya testlerin yerini tutmaz ve hekim incelemesinden geçmemiştir. Kırmızı bayrak kartları acil yüz yüze bakım anlamına gelir.",
      "Nur lehrhafte Schritt-für-Schritt-Algorithmen. Sie stellen keine Diagnose, ersetzen weder Untersuchung noch Tests und sind nicht ärztlich geprüft. Warnkarten bedeuten, dringend persönliche Versorgung aufzusuchen."
    ),
    sources,
    trees
  };
})(typeof window !== "undefined" ? window : globalThis);
