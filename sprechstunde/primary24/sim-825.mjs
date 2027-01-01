import { detailed } from './detailed.mjs'

export default detailed(825, 'communication', 'resident', 'patient', 7, {
  who: "Frau, 38 Jahre|38 yaşında kadın|Woman, 38",
  visit: "Kosmetische Beratung|Kozmetik danışma|Cosmetic consultation",
  opening: "Das Gelbe an den Augen geht selbst mit Make-up nicht weg. Lasern Sie so was?|Gözlerimin yanındaki sarılık makyajla bile kapanmıyor. Lazer yapıyor musunuz?|Even concealer won't cover the yellow bits near my eyes. Do you laser those?",
  answers: [
    "Erst ein Fleck im rechten Augenwinkel.|Önce sağ göz pınarında leke vardı.|First a patch by the inner corner of my right eye.",
    "Über 2 Jahre kam links einer dazu.|2 yıl içinde solda da çıktı.|Over 2 years one appeared on the left too.",
    "Nur abgedeckt.|Sadece kapatıcı kullandım.|Only concealer.",
    "Keine Dauermedikamente.|Sürekli ilaç yok.|No regular medicines.",
    "Beim letzten Check war der Zucker normal.|Son kontrolde şekerim normaldi.|My last blood sugar was normal.",
    "Sieht man nachher Narben?|Sonra iz kalır mı?|Would it leave scars?"
  ],
  probes: [
    ["family","Herzinfarkte in der Familie und in welchem Alter?|Ailede kim kaç yaşında kalp krizi geçirdi?|Any heart attacks in the family and at what age?","Papa mit 44, sein Bruder auch sehr früh.|Babam 44 yaşında, amcam da çok gençken.|Dad at 44, his brother very young too.","positive"],
    ["symptoms","Brustdruck oder Luftnot bei Belastung?|Eforla göğüste baskı veya nefes darlığı?|Chest pressure or breathlessness on exertion?","Nein, auch nicht beim Joggen.|Hayır, koşarken de yok.|No, even when running.","negative"],
    ["previous","Wann wurden die Blutfette bestimmt?|Kan yağlarına ne zaman bakıldı?|When were your lipids measured?","Ich glaube noch nie.|Sanırım hiç.|I don't think they ever were.","unknown"],
    ["environment","Welche Kosmetik benutzen Sie?|Ne tür kozmetik kullanıyorsunuz?|What cosmetics do you use?","Seit Jahren dieselbe Marke.|Yıllardır aynı marka.|Same brand for years.","neutral"]
  ],
  exam: [
    ["primary","Lidhaut untersuchen|Kapak derisini incelemek|Examine lid skin","positive","Beidseits medial flache weiche gelbe Plaques an den Oberlidern.|İki üst kapağın iç kısmında yassı yumuşak sarı plaklar.|Flat soft yellow plaques on both medial upper lids."],
    ["border","Ränder und Wimpern prüfen|Sınırları ve kirpikleri incelemek|Check borders and lashes","negative","Keine Ulzeration, kein Wimpernausfall.|Ülser veya kirpik kaybı yok.|No ulceration or lash loss."],
    ["palpation","Achillessehnen palpieren|Aşil tendonlarını palpe etmek|Palpate Achilles tendons","negative","Keine tastbaren Knoten.|Ele gelen nodül yok.|No palpable nodules."]
  ],
  tests: [
    ["later","Vollständiges Lipidprofil|Tam lipit profili|Full lipid profile","positive","Gesamtcholesterin 9,6 mmol/l, LDL 7,5 mmol/l.|Total kolesterol 9,6 mmol/l, LDL 7,5 mmol/l.|Total cholesterol 9.6 mmol/l, LDL 7.5 mmol/l.","supported","Ein Profil erlaubt gezielte weitere Abklärung.|Profil ileri incelemeyi yönlendirir.|A profile guides further investigation."],
    ["none","Primäre genetische Untersuchung der Familie|İlk adım olarak aileye genetik test|Upfront genetic testing of the family","unavailable","Keine Probe.|Örnek yok.|No sample.","unnecessary","Zuerst den Verdacht bei der Patientin einordnen.|Önce hastadaki şüpheyi değerlendirin.|Assess the index patient first."]
  ],
  dx: [
    ["supported","Xanthelasma palpebrarum|Göz kapağı ksantelazması|Eyelid xanthelasma","Weiche gelbe mediale Plaques sprechen für Xanthelasmen, auch bei normalen Lipiden möglich.|Yumuşak sarı mediyal plaklar ksantelazmayı destekler. Normal lipitlerle de görülebilir.|Soft yellow medial plaques favour xanthelasma, possible even with normal lipids."],
    ["incomplete","Gruppierte periokuläre Milien|Gruplaşmış perioküler milyumlar|Grouped periocular milia","Milien sind eher kleine feste weiße Zysten.|Milyumlar daha çok küçük sert beyaz kistlerdir.|Milia tend to be tiny firm white cysts."],
    ["incomplete","Multiple Syringome|Çok sayıda siringom|Multiple syringomas","Eher einzelne feste Papeln unter den Augen.|Daha çok göz altında ayrı sert papüller.|Usually separate firm papules below the eyes."]
  ],
  planPrompt: "Wie beraten Sie vor einem Eingriff?|İşlem öncesi ne önerirsiniz?|What do you advise before a procedure?",
  plan: [
    ["supported","Lipidstatus prüfen und Entfernungsrisiken erklären|Lipitleri kontrol edip işlem risklerini açıklamak|Check lipids and discuss removal risks","Früher Infarkt beim Vater verstärkt den Abklärungsbedarf. Rezidive und Narben sind möglich.|Babada erken enfarktüs incelemeyi önemli kılar. Nüks ve iz olabilir.|Father's early infarct strengthens the case for testing. Recurrence and scars are possible."],
    ["alternative","Zeitnahen Hausarztcheck verabreden und Beratung fortsetzen|Yakın aile hekimi kontrolü ayarlayıp danışmayı sürdürmek|Arrange prompt GP lipid review and continue counselling","Mit klarer Zuständigkeit sinnvoll.|Sorumluluk netse uygun.|Reasonable with clear ownership."],
    ["incomplete","Kosmetische Behandlung nach Hautbefund planen|Deri bulgusuna göre kozmetik işlem planlamak|Plan cosmetic treatment based on skin findings","Der ästhetische Wunsch erklärt den Besuch, das Familienrisiko bleibt.|Estetik istek başvuruyu açıklar, ailesel risk sürer.|Appearance explains attendance, family risk remains."],
    ["unsafe","Familiäre Hypercholesterinämie direkt attestieren|Ailesel hiperkolesterolemi tanısını doğrudan belgelemek|Certify familial hypercholesterolaemia on appearance","Lidplaques allein reichen dafür nicht.|Kapak plakları tek başına yetmez.|Lid plaques alone are insufficient."]
  ],
  counselPrompt: "Sie fragt, ob das Lasern den Herzinfarkt verhindert. Was antworten Sie?|Lazerin kalp krizini önleyip önlemeyeceğini soruyor. Ne dersiniz?|She asks if laser prevents heart attacks. How do you respond?",
  counsel: [
    ["supported","Aussehen und Gefäßrisiko getrennt besprechen|Görünümle damar riskini ayrı konuşmak|Discuss appearance and vascular risk separately","Lokale Entfernung verändert das Lipidprofil nicht. Das Risiko wird unabhängig beurteilt.|Lokal çıkarma lipit profilini değiştirmez. Risk bağımsız değerlendirilir.|Local removal does not change the lipid profile. Assess risk independently."],
    ["alternative","Vor der kosmetischen Entscheidung eine Risikoberatung anbieten|Kozmetik karardan önce risk danışmanlığı önermek|Offer risk counselling before the cosmetic decision","Das gibt Zeit für eine informierte Entscheidung, wenn das Ziel der Behandlung klar ist.|Tedavi hedefi açıksa bilinçli karar için zaman sağlar.|This gives time for informed choice if the treatment goal is clear."],
    ["incomplete","Das Risiko an der Größe der Plaques abschätzen|Riski plak boyutuyla tahmin etmek|Estimate risk from plaque size","Die Fläche ersetzt keine kardiovaskuläre Risikobeurteilung.|Alan kardiyovasküler risk değerlendirmesinin yerini tutmaz.|Area cannot replace cardiovascular assessment."],
    ["incomplete","Nach Entfernung den Erfolg am Ausbleiben neuer Plaques messen|İşlem sonrası başarıyı yeni plak çıkmamasıyla ölçmek|Judge success by absence of new plaques after removal","Ein lokales Ergebnis sagt wenig über die Gefäße.|Yerel sonuç damarlar hakkında az bilgi verir.|A local outcome tells little about the arteries."]
  ],
  when: "Nach 7 Tagen|7 gün sonra|After 7 days",
  review: "Sie bringt zusätzlich einen früheren Betriebsarztbefund mit Gesamtcholesterin 9,4 mmol/l mit.|Ayrıca işyeri hekiminden total kolesterolü 9,4 mmol/l gösteren eski bir sonuç getiriyor.|She also brings an occupational health record with total cholesterol 9.4 mmol/l.",
  rescue: "Sie findet einen alten Befund mit Gesamtcholesterin 9,4 mmol/l.|Total kolesterolün 9,4 mmol/l olduğu eski bir sonuç buluyor.|She finds an old result showing total cholesterol 9.4 mmol/l.",
  returnPrompt: "Was folgt aus dem alten Befund?|Eski sonuçtan sonra ne yapılmalı?|What follows from the old result?",
  follow: [
    ["supported","Lipidambulanz und Abklärung sekundärer Ursachen|Lipit kliniğine sevk ve ikincil nedenleri araştırmak|Lipid referral and assessment of secondary causes","Werte überprüfen, sekundäre Ursachen suchen und familiäre Störung fachärztlich prüfen lassen.|Değerleri doğrulayın, ikincil nedenleri araştırın ve ailesel bozukluk için uzman değerlendirmesi sağlayın.|Verify results, check secondary causes and seek specialist assessment for inherited disease."],
    ["incomplete","Zuerst 1 Jahr Lebensstiländerung versuchen|Önce 1 yıl yaşam tarzı değişikliği denemek|Try lifestyle changes alone for 1 year","Beratung ist sinnvoll, diese Höhe verlangt frühere Abklärung.|Danışma yararlı, bu düzey daha erken inceleme gerektirir.|Counselling helps, this level warrants earlier investigation."],
    ["incomplete","Bei unauffälligen Sehnen reguläre Vorsorge fortführen|Tendonlar normalse rutin taramayı sürdürmek|Continue routine screening if tendons look normal","Fehlende Sehnenknoten schließen die Störung nicht aus.|Tendon nodülü olmaması hastalığı dışlamaz.|Absent tendon nodules do not exclude it."],
    ["unnecessary","Die Lidplaques zur Lipidtypisierung biopsieren|Lipit tipini belirlemek için kapak biyopsisi almak|Biopsy eyelid plaques to classify lipid disorder","Histologie ersetzt die Stoffwechseldiagnostik nicht.|Histoloji metabolik incelemenin yerini tutmaz.|Histology cannot replace metabolic assessment."]
  ],
  objective: "Kosmetikwunsch und Familienrisiko verbinden|Kozmetik talep ile aile riskini ilişkilendirmek|Connect cosmetic concerns with family risk",
  clue: "Typische Lidplaques und früher Infarkt eines Elternteils begründen eine Lipidabklärung.|Tipik kapak plakları ve ebeveynde erken enfarktüs lipit incelemesini gerektirir.|Typical lid plaques and early parental infarction warrant lipid assessment.",
  safety: "Akuter Brustdruck erfordert Notfallhilfe. Lokale Destruktion bei atypischem Lidbefund zurückstellen.|Akut göğüs baskısında acil yardım gerekir. Atipik kapak bulgusunda destrüksiyonu erteleyin.|Acute chest pressure needs emergency care. Defer destruction of atypical lid lesions.",
  takeaway: "Ein Lidbefund ist ein Gesprächsanlass, kein Lipidwert.|Kapak bulgusu konuşma fırsatıdır, lipit ölçümü değildir.|An eyelid finding opens a conversation. It cannot measure cholesterol.",
  changes: "Einseitige Ulzeration verlangt andere Diagnostik.|Tek taraflı ülser başka inceleme gerektirir.|Unilateral ulceration changes the workup.",
  reconsider: "Wurde der frühe Infarkt aktiv erfragt?|Erken enfarktüs özellikle soruldu mu?|Did you ask about premature infarction?",
  detail: "Xanthelasmen und Sehnenxanthome haben verschiedenes diagnostisches Gewicht.|Ksantelazma ve tendon ksantomunun tanısal ağırlığı farklıdır.|Xanthelasma and tendon xanthomas carry different diagnostic weight.",
  gap: "Welche Lipidsprechstunde übernimmt die Familienabklärung?|Aile değerlendirmesini hangi lipit kliniği üstlenir?|Which lipid clinic handles family assessment?"
})
