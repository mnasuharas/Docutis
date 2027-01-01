import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "mo: 4.1–4.4 | atro: Cutaneous side effects"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"asked": ["q04"]}}
const nextCare = [
    explain(t("Struktur erholt sich langsamer als die Wunde.", "Doku yaradan yavaş iyileşir.", "Texture recovers more slowly than tears.")),
    explain(t("Verdeckte Doppelexposition suchen.", "Gizli çift kullanımı araştırın.", "Check duplicate exposure.")),
    explain(t("Infektzeichen direkt kontrollieren.", "Enfeksiyon bulgularını hemen inceleyin.", "Inspect promptly for infection."))
  ]

export default visit({
  id: "sim-931", skill: "safety", level: "resident",
  patient: { who: t("Rentnerin, 63", "Emekli, kadın, 63", "Retired woman, 63"), visit: t("Blaue Flecken", "Morluklar", "Bruising") },
  opening: t("Der Ärmel reicht schon, dann blute ich. Ist das mein Alter?", "Kolum giysiye sürtünse kanıyor. Yaştan mı?", "Even my sleeve makes me bleed. Is it age?"),
  history: [
    q("q01", "onset", "useful", t("Wann erstmals?", "İlk ne zaman?", "First noticed?"),
      t("Vor 6 Wochen links am Unterarm.", "6 hafta önce sol önkolda.", "Left forearm 6 weeks ago."), "positive", t("Beginn linker Unterarm vor 6 Wochen", "6 hafta önce sol önkolda.", "Left forearm 6 weeks ago.")),
    q("q02", "previous", "useful", t("Anlass der Behandlung?", "Tedavi nedeni?", "Original reason?"),
      t("Ein juckender Fleck nach Gartenarbeit.", "Bahçe işi sonrası kaşıntılı leke.", "Itchy patch after gardening."), "positive", t("Initial juckender Herd nach Gartenarbeit", "Bahçe işi sonrası kaşıntılı leke.", "Itchy patch after gardening.")),
    q("q03", "medication", "key", t("Welche Salbe?", "Hangi pomad?", "Which ointment?"),
      t("Die aus dem alten Arztbrief.", "Eski rapordaki.", "The one in my old letter."), "positive", t("Salbe laut Vorbrief", "Eski rapordaki.", "The one in my old letter."), { med: "m01", why: explain(t("Mometason ist stark wirksam.", "Mometazon güçlüdür.", "Mometasone is potent.")) }),
    q("q04", "application", "key", t("Wie lange und wie oft?", "Ne kadar ve ne sıklıkta?", "Duration and frequency?"),
      t("Seit 7 Monaten morgens und abends dick links.", "7 aydır sabah akşam sola kalın sürüyorum.", "Thickly on the left twice daily for 7 months."), "positive", t("Seit 7 Monaten zweimal täglich dick links", "7 aydır sabah akşam sola kalın sürüyorum.", "Thickly on the left twice daily for 7 months."), { after: { asked: ["q03"] }, why: explain(t("Lange Exposition erklärt lokale Fragilität.", "Uzun kullanım bölgesel kırılganlığı açıklar.", "Prolonged use explains local fragility.")) }),
    q("q05", "adherence", "useful", t("Warum weiter?", "Neden sürdürdünüz?", "Why continue?"),
      t("Nach 5 Tagen abgeheilt, seither vorbeugend.", "5 günde geçti, sonra korumak için.", "Clear in 5 days, then prevention."), "positive", t("Abheilung nach 5 Tagen, danach prophylaktisch weiter", "5 günde geçti, sonra korumak için.", "Clear in 5 days, then prevention."), { after: { asked: ["q04"] } }),
    q("q06", "environment", "useful", t("Abdeckung?", "Üstünü örttünüz mü?", "Covered?"),
      t("Nachts mit Küchenfolie.", "Gece streç filmle.", "Kitchen film overnight."), "positive", t("Nächtliche Folienokklusion", "Gece streç filmle.", "Kitchen film overnight."), { after: { asked: ["q04"] } }),
    q("q07", "comorbid", "useful", t("Blutverdünner?", "Kan sulandırıcı?", "Blood thinners?"),
      t("Auch kein ASS.", "Aspirin bile yok.", "Not even aspirin."), "negative", t("Keine Antithrombotika inkl. ASS", "Aspirin bile yok.", "Not even aspirin.")),
    q("q08", "symptoms", "useful", t("Andere Blutungen?", "Başka kanama?", "Other bleeding?"),
      t("Keine Nasen- oder Zahnfleischblutung.", "Burun ve diş eti kanaması yok.", "No nose or gum bleeding."), "negative", t("Keine Schleimhautblutungen", "Burun ve diş eti kanaması yok.", "No nose or gum bleeding.")),
    q("q09", "adverse", "useful", t("Schmerzen?", "Ağrı?", "Tenderness?"),
      t("Nur wenn es einreißt.", "Sadece yırtılınca.", "Only on tearing."), "positive", t("Schmerz nur bei Einriss", "Sadece yırtılınca.", "Only on tearing.")),
    q("q10", "environment", "useful", t("Sonne?", "Güneş?", "Sun exposure?"),
      t("Beide Arme im Sommer frei.", "Yazın iki kol açık.", "Both arms bare in summer."), "positive", t("Beide Arme sonnenexponiert", "Yazın iki kol açık.", "Both arms bare in summer.")),
    q("q11", "medication", "useful", t("Weitere Packungen im Haushalt?", "Evde başka kutu var mı?", "More tubes at home?"),
      t("Eine Ersatztube in der Handtasche, gleicher Name.", "Çantamda aynı isimli yedek tüp var.", "A spare with the same name in my bag."), "positive", t("Gleichnamige Ersatztube vorhanden", "Çantamda aynı isimli yedek tüp var.", "A spare with the same name in my bag."), { after: { asked: ["q03"] } })
  ],
  meds: [
    med("m01", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate"), "interpretation", "", [["ingredient", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate")], ["form", t("1 mg/g Salbe", "1 mg/g pomad", "1 mg/g ointment")], ["use", t("Seit 7 Monaten morgens und abends dick links.", "7 aydır sabah akşam sola kalın sürüyorum.", "Thickly on the left twice daily for 7 months."), "q04"], ["response", t("Nach 5 Tagen abgeheilt, seither vorbeugend.", "5 günde geçti, sonra korumak için.", "Clear in 5 days, then prevention."), "q05"]])
  ],
  exam: [
    e("e01", "useful", t("Unterarme vergleichen", "Önkolları karşılaştır", "Compare forearms"), [
      ["surface", "positive", t("Links 8 cm glänzend transparente gefältelte Haut mit sichtbaren Gefäßen, rechts normale Dicke.", "Solda 8 cm parlak saydam kırışık deri, belirgin damarlar, sağ normal kalınlıkta.", "Left 8 cm shiny translucent wrinkled skin with visible vessels, normal thickness on right.")]
    ]),
    e("e02", "useful", t("Glasspatel", "Diyaskopi", "Diascopy"), [
      ["colour", "positive", t("3 flache livide nicht wegdrückbare Flecken.", "3 düz mor, basmakla solmayan leke.", "3 flat nonblanching violaceous patches.")]
    ]),
    e("e03", "useful", t("Wundrand", "Yara kenarı", "Tear margin"), [
      ["secondary", "positive", t("4 mm oberflächlicher Einriss ohne Eiter.", "4 mm yüzeyel yırtık, irin yok.", "4 mm superficial tear without pus.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Belichtungs- und Auftragungsareal vergleichen", "Güneş ve sürme alanını karşılaştır", "Map sun and application fields"), "positive", t("Scharfer Stopp an Salbengrenze.", "Pomad sınırında bitiyor.", "Stops at ointment margin."),
      "alternative", explain(t("Lokaler Zusammenhang stärker als Alter allein.", "Yerleşim tek başına yaştan daha açıklayıcı.", "Site match outweighs age alone."))),
    i("i02", "none", t("Gerinnungslabor", "Pıhtılaşma paneli", "Coagulation panel"), "unavailable", t("Keine aktuelle Probe.", "Yeni örnek yok.", "No current sample."),
      "conditional", explain(t("Bei generalisierter Purpura neu entscheiden.", "Yaygın purpurada yeniden değerlendirin.", "Revisit if purpura generalises.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Ursache?", "Neden?", "Cause?"), [
      a("a01", "supported", t("Lokale Steroidatrophie", "Lokal steroid atrofisi", "Local steroid atrophy"),
        explain(t("Papierdünne Haut nur unter Dauerokklusion.", "Kâğıt inceliği yalnız sürekli örtülen yerde.", "Paper-thin skin confined to chronic occlusion."))),
      a("a02", "conditional", t("Aktinische Purpura", "Aktinik purpura", "Actinic purpura"),
        explain(t("Sonne kann beitragen, erklärt Asymmetrie schlecht.", "Güneş katkısı olabilir, asimetriyi açıklamaz.", "Sun may contribute but poorly explains asymmetry."))),
      a("a03", "incomplete", t("Kleingefäßvaskulitis", "Küçük damar vasküliti", "Small vessel vasculitis"),
        explain(t("Keine tastbare Purpura oder Nekrose.", "Palpabl purpura ve nekroz yok.", "No palpable purpura or necrosis."))),
      a("a04", "conditional", t("Medikamentöse Blutungsneigung", "İlaca bağlı kanama eğilimi", "Drug-related bleeding tendency"),
        explain(t("Bei Antikoagulation oder multiplen Lokalisationen relevanter.", "Antikoagülasyon veya çoklu bölgede daha olası.", "More likely with anticoagulants or multiple sites.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Heute am Arm?", "Bugün kolda?", "Arm today?"), [
      a("a01", "supported", t("Mometason stoppen, Wunde schützen", "Mometazonu kes, yarayı koru", "Stop mometasone, protect tear"),
        explain(t("Auf atropher Haut kontraindiziert. Atraumatische Auflage.", "Atrofik deride kontrendike. Travmasız örtü.", "Contraindicated on atrophic skin. Use nonadherent dressing."))),
      a("a02", "alternative", t("Absetzen und Wundambulanz einbinden", "Kesip yara bakım birimine danış", "Stop and involve wound nursing"),
        explain(t("Bei Problemen mit Verbandwechsel sinnvoll.", "Pansuman zorluğunda uygun.", "Useful if dressing changes are difficult."))),
      a("a03", "unsafe", t("Mometason unter Folie ausschleichen", "Mometazonu film altında azalt", "Taper mometasone under film"),
        explain(t("Okklusion verstärkt Aufnahme.", "Oklüzyon emilimi artırır.", "Occlusion increases absorption.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Bei erneutem Jucken?", "Kaşıntı tekrarlarsa?", "Recurrent itch?"), [
      a("a01", "supported", t("Hautbefund erneut abklären", "Nedeni yeniden araştır", "Reassess the skin changes"),
        explain(t("Kein aktiver entzündlicher Herd sichtbar.", "Aktif inflamasyon görünmüyor.", "No active inflammation visible."))),
      a("a02", "incomplete", t("Altes Dauerrezept erneuern", "Eski sürekli reçeteyi yenile", "Renew repeat prescription"),
        explain(t("Vorbeugender Dauereinsatz war das Problem.", "Sürekli koruyucu kullanım sorundu.", "Continuous preventive use caused harm.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei neuen Schleimhautblutungen?", "Yeni mukoza kanamasında?", "New mucosal bleeding?"), [
      a("a01", "supported", t("Heute Blutbild und Gerinnung", "Bugün hemogram ve koagülasyon", "Check counts and clotting today"),
        explain(t("Systemische Blutungszeichen separat abklären.", "Sistemik kanamayı ayrıca araştırın.", "Investigate systemic bleeding separately."))),
      a("a02", 'unsafe', t("Nur Fotokontrolle in vier Wochen", "Dört haftada fotoğraf kontrolü", "Only repeat photos in four weeks"),
        explain(t('Schleimhautblutungen erklärt der lokale Schaden nicht. Vier Wochen Warten kann eine schwere Gerinnungsstörung übersehen.', 'Mukoza kanamasını lokal hasar açıklamaz. Dört hafta beklemek ağır bir pıhtılaşma bozukluğunu kaçırabilir.', 'Local damage does not explain mucosal bleeding. Waiting four weeks can miss a serious clotting disorder.')))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Weiter schonen", "Korumayı sürdür", "Continue protection"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Alle Tuben prüfen", "Tüm tüpleri incele", "Reconcile all tubes"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Folie ab, Wundversorgung", "Filmi kaldır, yara bakımı", "Remove wrap, dress wound"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 28, when: t("Kontrolle nach 28 Tagen", "28 gün sonra kontrol", "Review after 28 days"), scenes: [
    scene("s01", complication, t("Unter Folie erneuter Hautabriss.", "Film altında yeni yırtık.", "Another tear under film."), [
      ["neutral", t("12 mm Erosion nässt.", "12 mm sulantılı erozyon.", "12 mm weeping erosion.")]
    ]),
    scene("s02", omission, t("Ohne Mengenabgleich nutzt sie eine zweite Tube.", "Miktar konuşulmayınca ikinci tüpü kullanıyor.", "Without dose review she uses a second tube."), [
      ["neutral", t("2 frische Hämatome rechts.", "Sağda 2 yeni hematom.", "2 new right bruises.")]
    ]),
    scene("s03", null, t("Keine Folie mehr.", "Artık film yok.", "No more film."), [
      ["neutral", t("Einriss zu, Gefäße sichtbar.", "Yırtık kapandı, damarlar belirgin.", "Tear closed, vessels visible.")]
    ])
  ] },
  report: {
    objective: t("Lokale Fragilität erkennen", "Lokal kırılganlığı tanı", "Identify local fragility"),
    second: t("Kein aktiver entzündlicher Herd sichtbar.", "Aktif inflamasyon görünmüyor.", "No active inflammation visible."),
    takeaway: explain(t("Die Auftragsgrenze ist hier diagnostisch wertvoll.", "Sürme sınırı tanıya yardım eder.", "Application margins are diagnostic clues.")),
    summary: explain(combine(t("Rentnerin, 63", "Emekli, kadın, 63", "Retired woman, 63"), t("Blaue Flecken", "Morluklar", "Bruising"), t("Lokale Steroidatrophie", "Lokal steroid atrofisi", "Local steroid atrophy"))),
    diagnosis: explain(combine(t("Lokale Steroidatrophie", "Lokal steroid atrofisi", "Local steroid atrophy"), t("Papierdünne Haut nur unter Dauerokklusion.", "Kâğıt inceliği yalnız sürekli örtülen yerde.", "Paper-thin skin confined to chronic occlusion."))),
    exam: explain(t("Papierdünne Haut nur unter Dauerokklusion.", "Kâğıt inceliği yalnız sürekli örtülen yerde.", "Paper-thin skin confined to chronic occlusion.")),
    medication: explain(t("Mometason 1 mg/g regulär einmal täglich dünn, länger als 3 Wochen vermeiden. Hier keine weitere Gabe.", "Mometazon 1 mg/g normalde günde bir ince, 3 haftayı aşmaktan kaçının. Burada kesin.", "Mometasone 1 mg/g normally thinly daily, avoid beyond 3 weeks. No further use here.")),
    differentials: [
      ddx(t("Aktinische Purpura", "Aktinik purpura", "Actinic purpura"), explain(t("Sonne kann beitragen, erklärt Asymmetrie schlecht.", "Güneş katkısı olabilir, asimetriyi açıklamaz.", "Sun may contribute but poorly explains asymmetry."))),
      ddx(t("Kleingefäßvaskulitis", "Küçük damar vasküliti", "Small vessel vasculitis"), explain(t("Keine tastbare Purpura oder Nekrose.", "Palpabl purpura ve nekroz yok.", "No palpable purpura or necrosis."))),
      ddx(t("Medikamentöse Blutungsneigung", "İlaca bağlı kanama eğilimi", "Drug-related bleeding tendency"), explain(t("Bei Antikoagulation oder multiplen Lokalisationen relevanter.", "Antikoagülasyon veya çoklu bölgede daha olası.", "More likely with anticoagulants or multiple sites.")))
    ],
    safety: [explain(t("Bei großer okkludierter Fläche systemische Effekte mitprüfen.", "Geniş oklüzyonda sistemik etkileri değerlendirin.", "Assess systemic effects with extensive occlusion."))],
    detail: [explain(t("Auf atropher Haut kontraindiziert. Atraumatische Auflage.", "Atrofik deride kontrendike. Travmasız örtü.", "Contraindicated on atrophic skin. Use nonadherent dressing."))],
    followup: explain(t("Systemische Blutungszeichen separat abklären.", "Sistemik kanamayı ayrıca araştırın.", "Investigate systemic bleeding separately.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Ausmaß der Resorptionsabklärung?", "Emilim değerlendirmesinin kapsamı?", "Extent of absorption workup?")]
})
