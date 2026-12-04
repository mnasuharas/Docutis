/* Praxis treatment blocks (batch 1): options, example prescriptions with frequency and duration, cautions and escalation.
   Every number is taken from the cited German Fachinformation (SmPC). Educational draft, clinician review pending.
   Languages: Turkish (tr) and German (de) only.
   TODO(en): English is intentionally not written yet. Add an `en` string next to every `tr`/`de` pair in this file
   (therapy, escalate, substance, use, frequency, duration, maintenance, cautions); praxis-pilot.js then shows it in EN mode. */
(function () {
  "use strict";

  const S = {
    ecural: ["Fachinformation · Ecural 1 mg/g (Mometasonfuroat, Organon)", "https://www.organon.com/germany/wp-content/uploads/sites/38/2025/05/007691_73514_100_DL_ECURAL_229062.pdf"],
    protopic: ["Fachinformation · Protopic 0,1 % (Tacrolimus)", "https://de.dermaworld.eu/-/media/gdm/dermaworld/germany/fi-gi/protopic/fachinformation-protopic-01-salbe.pdf"],
    enstilar: ["Fachinformation · Enstilar 50 µg/g + 0,5 mg/g (Calcipotriol/Betamethason)", "https://www.fachinfo.de/fi/pdf/021096"],
    terzolin: ["Fachinformation · Terzolin 2 % (Ketoconazol, STADA)", "https://fachinformation.srz.de/pdf/stada/terzolin2creme.pdf"],
    lamisil: ["Fachinformation · Lamisil 10 mg/g (Terbinafin)", "https://info-patient.de/lamisil-creme-181191/zusammenfassende-informationen"],
    valaciclovir: ["Fachinformation · Valaciclovir HEXAL 500/1000 mg", "https://info-patient.de/valaciclovir-hexal-500-mg-filmtabletten-190569/zusammenfassende-informationen"],
    infectoscab: ["Fachinformation · InfectoScab 5 % (Permethrin)", "https://info-patient.de/infectoscab-5procent-180427/zusammenfassende-informationen"],
    scabioral: ["Fachinformation · Scabioral 3 mg (Ivermectin)", "https://info-patient.at/scabioral-3-mg-tabletten-109984/zusammenfassende-informationen"],
    cetirizin: ["Fachinformation · Cetirizin AbZ 10 mg", "https://info-patient.de/cetirizin-abz-10-mg-filmtabletten-173147/zusammenfassende-informationen"]
  };

  // Mometasone fluoride cream: shared label facts used by several eczema chapters.
  const mometasone = (formTr, formDe, extraTr, extraDe, childAge = 2) => ({
    substance: { tr: "Mometazon furoat 1 mg/g (" + formTr + ")", de: "Mometasonfuroat 1 mg/g (" + formDe + ")" },
    product: "Ecural",
    use: { tr: "Etkilenen alanlara ince tabaka. " + extraTr, de: "Dünn auf die betroffenen Hautstellen auftragen. " + extraDe },
    frequency: { tr: "Günde 1 kez.", de: "Einmal täglich." },
    duration: {
      tr: "3 haftadan uzun veya vücut yüzeyinin %20’sinden geniş uygulamadan kaçın; yüzde en fazla 5 gün. " + childAge + " yaş üstü çocuklarda en fazla 3 hafta ve vücut yüzeyinin %10’undan küçük alanda.",
      de: "Anwendung länger als 3 Wochen oder auf mehr als 20 % der Körperoberfläche vermeiden; im Gesicht höchstens 5 Tage. Bei Kindern über " + childAge + " Jahren höchstens 3 Wochen und nur auf weniger als 10 % der Körperoberfläche."
    },
    maintenance: {
      tr: "Düzelme olunca daha zayıf bir kortikosteroide geçmek sıklıkla önerilir. Tandem (günde 1 kez etkin madde, 12 saat sonra etkin maddesiz bakım ürünü) veya yaklaşık haftalık dönüşümlü aralıklı uygulama uygun olabilir.",
      de: "Nach klinischer Besserung ist häufig ein schwächeres Kortikosteroid zu empfehlen. Tandem-Therapie (einmal täglich Wirkstoff, nach 12 Stunden wirkstofffreies Externum) oder Intervalltherapie mit etwa wöchentlichem Wechsel kann geeignet sein."
    },
    cautions: {
      tr: "Yüzde rozasea, akne, perioral dermatit, atrofi, perianal/genital kaşıntı, bez dermatiti ile bakteriyel, viral (ör. herpes, zona, suçiçeği) ve mantar enfeksiyonlarında kontrendike. Gözle temas ettirme. Gebelik ve emzirmede yalnızca hekimle birlikte yarar-risk değerlendirmesiyle; emzirirken meme bölgesine uygulanmaz.",
      de: "Kontraindiziert u. a. bei fazialer Rosazea, Akne, perioraler Dermatitis, Hautatrophie, perianalem/genitalem Pruritus, Windeldermatitis sowie bakteriellen, viralen (z. B. Herpes, Zoster, Varizellen) und mykotischen Infektionen im Behandlungsfeld. Kontakt mit den Augen vermeiden. In Schwangerschaft und Stillzeit nur nach ärztlicher Nutzen-Risiko-Abwägung; in der Stillzeit nicht im Brustbereich anwenden."
    },
    refs: ["ecural"]
  });

  const terbinafineCream = (indicationTr, indicationDe, frequencyTr, frequencyDe, durationTr, durationDe) => ({
    substance: { tr: "Terbinafin hidroklorür 10 mg/g (krem) · " + indicationTr, de: "Terbinafinhydrochlorid 10 mg/g (Creme) · " + indicationDe },
    product: "Lamisil",
    use: {
      tr: "Alanı ve elleri temizleyip kurula; ince tabakayı etkilenen ve çevre deriye hafifçe yedir. İntertriginöz alanlarda özellikle geceleri gazlı bezle ört. Uygulamadan sonra elleri yıka.",
      de: "Befallene Stellen und Hände reinigen und abtrocknen; dünn auf befallene und umgebende Haut auftragen und leicht einreiben. Bei intertriginösem Befall besonders nachts mit einem Gazestreifen abdecken. Danach Hände waschen."
    },
    frequency: { tr: frequencyTr, de: frequencyDe },
    duration: { tr: durationTr, de: durationDe },
    cautions: {
      tr: "12 yaş altında yeterli veri olmadığından önerilmez. Gebelikte yalnızca kesin gereklilikte. Emzirirken bebek tedavi edilen alana (meme dahil) temas etmemeli. Düzensiz kullanım veya erken bırakma nüks riskini artırır.",
      de: "Unter 12 Jahren wegen unzureichender Daten nicht empfohlen. In der Schwangerschaft nur bei absoluter Notwendigkeit. In der Stillzeit dürfen Säuglinge nicht mit behandelten Arealen (einschließlich der Brust) in Kontakt kommen. Unregelmäßige Anwendung oder vorzeitiges Beenden erhöht das Rezidivrisiko."
    },
    refs: ["lamisil"]
  });

  const T = {
    "1.6": {
      therapy: {
        tr: "Atakta, glukokortikoide yanıt veren inflamatuvar alanlara topikal kortikosteroid (ör. mometazon furoat) seçenektir.[1] Yüz, boyun ve fleksural alanlar dahil bölgelerde topikal kalsinörin inhibitörü takrolimus kullanılabilir; ataklar düzeldikten sonra haftada 2 gün proaktif idame tedavisi ruhsatlıdır.[2]",
        de: "Im Schub sind topische Glukokortikoide (z. B. Mometasonfuroat) für glukokortikoid-sensible entzündliche Areale eine Option.[1] Der topische Calcineurininhibitor Tacrolimus kann auch an Gesicht, Hals und Beugen angewendet werden; nach Abheilung ist eine proaktive Erhaltungstherapie an 2 Tagen pro Woche zugelassen.[2]"
      },
      prescriptions: [
        mometasone("krem", "Fettcreme", "Çok kuru, pullu ve çatlak alanlarda merhem formu tercih edilir.", "Für sehr trockene, schuppige und rissige Areale bevorzugt die Salbe."),
        {
          substance: { tr: "Takrolimus %0,1 merhem (16 yaş ve üzeri); 2–16 yaşta yalnızca %0,03", de: "Tacrolimus 0,1 % Salbe (ab 16 Jahren); von 2 bis 16 Jahren ausschließlich 0,03 %" },
          product: "Protopic",
          use: { tr: "Etkilenen veya sık tutulan alanlara ince tabaka; mukozalar hariç, yüz, boyun ve fleksural alanlar dahil. Oklüzyon altında kullanılmaz.", de: "Dünn auf erkrankte oder üblicherweise betroffene Areale; außer Schleimhäuten auch an Gesicht, Hals und Beugen. Nicht unter Okklusion." },
          frequency: { tr: "Atakta günde 2 kez.", de: "Im Schub zweimal täglich." },
          duration: { tr: "Lezyonlar iyileşene veya hafif kalana dek; sürekli uzun süreli uygulanmaz. Düzelme genellikle ilk haftada başlar; 2 haftada düzelme yoksa başka seçenekleri değerlendir.", de: "Bis zur Abheilung oder nur noch leichten Läsionen; keine kontinuierliche Langzeitbehandlung. Besserung meist innerhalb einer Woche; ohne Besserung nach 2 Wochen andere Optionen erwägen." },
          maintenance: { tr: "En fazla 6 haftalık günde 2 kez tedaviye yanıt verenlerde: haftada 2 kez (ör. pazartesi ve perşembe) günde 1 kez, sık tutulan alanlara; uygulamalar arasında 2–3 gün ara. 12 ayda devam kararı için kontrol.", de: "Bei Ansprechen auf bis zu 6 Wochen zweimal tägliche Behandlung: zweimal pro Woche (z. B. Montag und Donnerstag) einmal täglich auf üblicherweise betroffene Areale, mit 2–3 behandlungsfreien Tagen dazwischen. Nach 12 Monaten ärztliche Überprüfung der Fortführung." },
          cautions: { tr: "2 yaş altında kullanılmaz. Tedavi sırasında güneş ışığından ve solaryum, UVB veya PUVA’dan kaçın. Gebelikte açıkça gerekmedikçe kullanılmaz; emzirme önerilmez.", de: "Nicht bei Kindern unter 2 Jahren. Sonnenlicht sowie Solarium, UVB oder PUVA während der Behandlung meiden. In der Schwangerschaft nur, wenn eindeutig erforderlich; Stillen wird nicht empfohlen." },
          refs: ["protopic"]
        }
      ],
      escalate: {
        tr: "Takrolimusla 2 haftada düzelme yoksa başka tedavi seçeneklerini değerlendir.[2] Kortikosteroid sınırlarına (süre, alan, yüz) uyulamıyorsa tedavi planını yeniden düzenle.[1]",
        de: "Ohne Besserung nach 2 Wochen Tacrolimus andere Therapieoptionen erwägen.[2] Wenn die Grenzen für topische Steroide (Dauer, Fläche, Gesicht) nicht einzuhalten sind, Therapieplan neu festlegen.[1]"
      },
      sources: ["ecural", "protopic"]
    },
    "1.23": {
      therapy: {
        tr: "Tetikleyiciden kaçınmanın yanında, iritan veya alerjik kontakt dermatitte glukokortikoide yanıt veren inflamasyona topikal kortikosteroid (ör. mometazon furoat) ruhsatlı bir seçenektir.[1]",
        de: "Neben der Allergen- bzw. Irritanzienkarenz ist bei irritativer oder allergischer Kontaktdermatitis ein topisches Glukokortikoid (z. B. Mometasonfuroat) eine zugelassene Option.[1]"
      },
      prescriptions: [mometasone("krem", "Fettcreme", "Yüzde en fazla 5 gün.", "Im Gesicht höchstens 5 Tage.")],
      escalate: {
        tr: "Yüz uzun süre etkileniyorsa veya steroid süresi ve alan sınırları aşılacaksa planı yeniden değerlendir.[1]",
        de: "Bei länger betroffenem Gesicht oder wenn Dauer- und Flächengrenzen überschritten würden, Plan neu bewerten.[1]"
      },
      sources: ["ecural"]
    },
    "1.7": {
      therapy: {
        tr: "Atak tedavisinde topikal kortikosteroid (ör. mometazon furoat) seçenektir; çok kuru, pullu ve çatlak el egzamasında merhem formu tercih edilir.[1]",
        de: "Zur Schubbehandlung ist ein topisches Glukokortikoid (z. B. Mometasonfuroat) eine Option; bei sehr trockenen, schuppigen und rissigen Handekzemen wird die Salbe bevorzugt.[1]"
      },
      prescriptions: [mometasone("merhem", "Salbe", "Çok kuru, pullu ve çatlak alanlarda merhem tercih edilir; gözle temas ettirme.", "Für sehr trockene, schuppige und rissige Hautareale bevorzugt; Kontakt mit den Augen vermeiden.", 6)],
      escalate: {
        tr: "Kortikosteroid süre ve alan sınırları içinde kontrol sağlanamıyorsa tedavi planını yeniden düzenle.[1]",
        de: "Wenn innerhalb der Dauer- und Flächengrenzen keine Kontrolle gelingt, Therapieplan neu festlegen.[1]"
      },
      sources: ["ecural"]
    },
    "1.39": {
      therapy: {
        tr: "Erişkinde psoriasis vulgaris atağında kalsipotriol/betametazon dipropiyonat sabit kombinasyonu ruhsatlı bir topikal seçenektir; yanıt verenlerde haftada 2 gün idame uygulanabilir.[1] Saçlı deri psoriasisinde mometazon furoat solüsyonu bir seçenektir.[2]",
        de: "Bei Psoriasis vulgaris im Erwachsenenalter ist die Fixkombination Calcipotriol/Betamethasondipropionat eine zugelassene topische Option; bei Ansprechen ist eine Erhaltung an 2 Tagen pro Woche möglich.[1] Für die Kopfhaut ist Mometasonfuroat-Lösung eine Option.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Kalsipotriol 50 µg/g + betametazon 0,5 mg/g (köpük), erişkin", de: "Calcipotriol 50 µg/g + Betamethason 0,5 mg/g (Schaum), Erwachsene" },
          product: "Enstilar",
          use: { tr: "Kutuyu çalkala, ciltten yaklaşık 3 cm uzaklıktan etkilenen plaklara uygula. 0,5 g köpük yaklaşık bir erişkin el yüzeyi kadar alanı kaplar. Uygulamadan sonra elleri yıka.", de: "Dose schütteln, aus etwa 3 cm Abstand auf die betroffenen Plaques sprühen. 0,5 g Schaum bedecken etwa die Fläche einer Erwachsenenhand. Danach Hände waschen." },
          frequency: { tr: "Atakta günde 1 kez.", de: "Im Schub einmal täglich." },
          duration: { tr: "Önerilen süre 4 hafta. Günlük en fazla 15 g (60 g’lık kutu en az 4 gün yetmeli); tedavi edilen alan vücut yüzeyinin %30’unu geçmemeli.", de: "Empfohlene Dauer 4 Wochen. Höchstens 15 g pro Tag (eine 60-g-Dose soll mindestens 4 Tage reichen); behandelte Fläche höchstens 30 % der Körperoberfläche." },
          maintenance: { tr: "4 haftalık tedaviye yanıt verenlerde haftada 2 kez, ardışık olmayan günlerde, önceden tutulan alanlara (aralarında 2–3 gün ara). Nüks bulgusunda atak şemasına dön.", de: "Nach Ansprechen auf 4 Wochen: zweimal wöchentlich an nicht aufeinanderfolgenden Tagen auf zuvor betroffene Areale (2–3 Tage Abstand). Bei Rezidiv erneut Schubbehandlung." },
          cautions: { tr: "Yüz ve genital bölgeye uygulanmaz. Eritrodermik ve püstüler psoriasiste ve kalsiyum metabolizması bozukluğunda kontrendike. Aynı alana başka steroid eklenmez; kalsipotriol içeren tüm ürünlerin toplamı günde 15 g’ı geçmemeli. 18 yaş altında doz önerisi yok. Gebelikte yalnızca olası yarar riski haklı çıkarıyorsa.", de: "Nicht im Gesicht und Genitalbereich anwenden. Kontraindiziert bei erythrodermischer und pustulöser Psoriasis sowie Störungen des Kalziumstoffwechsels. Keine weiteren Steroide auf dieselbe Fläche; alle calcipotriolhaltigen Präparate zusammen höchstens 15 g pro Tag. Unter 18 Jahren keine Dosisempfehlung. In der Schwangerschaft nur, wenn der Nutzen das Risiko rechtfertigt." },
          refs: ["enstilar"]
        },
        {
          substance: { tr: "Mometazon furoat 1 mg/g solüsyon (saçlı deri)", de: "Mometasonfuroat 1 mg/g Lösung (Kopfhaut)" },
          product: "Ecural",
          use: { tr: "Saçlı derideki etkilenen alanlara birkaç damla.", de: "Einige Tropfen auf die betroffenen behaarten Areale der Kopfhaut." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich." },
          duration: { tr: "3 haftadan uzun veya vücut yüzeyinin %20’sinden geniş uygulamadan kaçın. Çocuklarda (6 yaş üstü) en fazla 3 hafta, küçük alanda.", de: "Anwendung länger als 3 Wochen oder auf mehr als 20 % der Körperoberfläche vermeiden. Bei Kindern (über 6 Jahre) höchstens 3 Wochen und kleinflächig." },
          cautions: { tr: "Gözle temas ettirme. Saçlı deride enfeksiyon veya atrofi varsa kullanılmaz.", de: "Kontakt mit den Augen vermeiden. Nicht bei Infektion oder Atrophie im Behandlungsfeld." },
          refs: ["ecural"]
        }
      ],
      escalate: {
        tr: "4 haftadan sonra devam veya yeniden başlama gerekiyorsa hekim kontrolü ve düzenli izlemle sürdür.[1] Yaygın tutulum (vücut yüzeyinin %30’undan fazlası) topikal sınırların dışındadır; sistemik veya ışık tedavisi için değerlendir.[1]",
        de: "Ist nach 4 Wochen eine Fortsetzung oder ein Neustart nötig, nur nach ärztlicher Kontrolle und unter regelmäßiger Überwachung.[1] Befall über 30 % der Körperoberfläche liegt außerhalb der topischen Grenzen; Licht- oder Systemtherapie prüfen.[1]"
      },
      sources: ["enstilar", "ecural"]
    },
    "1.41": {
      therapy: {
        tr: "Erişkinde seboreik dermatitte topikal ketokonazol %2 krem ruhsatlı bir seçenektir; nüksleri önlemek için haftada 1 kez idame yapılabilir.[1]",
        de: "Bei seborrhoischer Dermatitis Erwachsener ist Ketoconazol 2 % Creme eine zugelassene Option; zur Rezidivprophylaxe ist eine einmal wöchentliche Erhaltung möglich.[1]"
      },
      prescriptions: [{
        substance: { tr: "Ketokonazol %2 (krem)", de: "Ketoconazol 2 % (Creme)" },
        product: "Terzolin",
        use: { tr: "Etkilenen deri ve çevresindeki yaklaşık 1–2 cm’lik alana sür, emilene dek parmakla yedir. Göze kaçırma.", de: "Auf die erkrankte Haut und etwa 1–2 cm Umgebung auftragen und einmassieren, bis sie eingezogen ist. Nicht in die Augen bringen." },
        frequency: { tr: "Günde 1–2 kez.", de: "Ein- bis zweimal täglich." },
        duration: { tr: "Başlangıçta genellikle 2–4 hafta; yakınmalar geçtikten sonra birkaç gün daha sürdür.", de: "Anfangs üblicherweise 2–4 Wochen; einige Tage über das Abklingen der Beschwerden hinaus fortsetzen." },
        maintenance: { tr: "Aralıklı idame: haftada 1 kez.", de: "Intermittierende Erhaltung: einmal wöchentlich." },
        cautions: { tr: "Önceki uzun süreli topikal kortikosteroid tedavisinden sonra rebound etkisine dikkat; ürün bilgisindeki geçiş önerisini uygula.", de: "Nach vorangegangener längerer topischer Steroidtherapie auf einen Rebound-Effekt achten; Hinweise der Fachinformation zum Übergang beachten." },
        refs: ["terzolin"]
      }],
      escalate: {
        tr: "4 haftalık tedaviye rağmen klinik düzelme yoksa tanıyı yeniden gözden geçir.[1]",
        de: "Ohne klinische Besserung nach 4 Wochen die Diagnose überdenken.[1]"
      },
      sources: ["terzolin"]
    },
    "1.37": {
      therapy: {
        tr: "Pityriasis versicolorda topikal ketokonazol %2 krem[1] veya terbinafin %1 krem[2] ruhsatlı seçeneklerdir.",
        de: "Bei Pityriasis versicolor sind Ketoconazol 2 % Creme[1] oder Terbinafin 1 % Creme[2] zugelassene topische Optionen."
      },
      prescriptions: [
        {
          substance: { tr: "Ketokonazol %2 (krem)", de: "Ketoconazol 2 % (Creme)" },
          product: "Terzolin",
          use: { tr: "Etkilenen deri ve çevresindeki yaklaşık 1–2 cm’lik alana sür, emilene dek yedir.", de: "Auf die erkrankte Haut und etwa 1–2 cm Umgebung auftragen und einmassieren." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich." },
          duration: { tr: "Genellikle 2–3 hafta; yakınmalar geçtikten sonra birkaç gün daha.", de: "Üblicherweise 2–3 Wochen; einige Tage über das Abklingen hinaus." },
          cautions: { tr: "Göze kaçırma.", de: "Nicht in die Augen bringen." },
          refs: ["terzolin"]
        },
        terbinafineCream("pityriasis versicolor", "Pityriasis versicolor", "Günde 1–2 kez.", "Ein- bis zweimal täglich.", "2 hafta.", "2 Wochen.")
      ],
      escalate: {
        tr: "Ketokonazolle 4 haftada düzelme yoksa tanıyı yeniden gözden geçir.[1]",
        de: "Ohne Besserung nach 4 Wochen Ketoconazol die Diagnose überdenken.[1]"
      },
      sources: ["terzolin", "lamisil"]
    },
    "1.48": {
      therapy: {
        tr: "Sınırlı tinea pedis, korporis ve krurisde topikal terbinafin %1 krem ruhsatlı bir seçenektir; süre lokalizasyona göre değişir.[1]",
        de: "Bei umschriebener Tinea pedis, corporis und cruris ist Terbinafin 1 % Creme eine zugelassene Option; die Dauer richtet sich nach der Lokalisation.[1]"
      },
      prescriptions: [terbinafineCream("tinea pedis / korporis / kruris", "Tinea pedis / corporis / cruris",
        "İnterdigital tinea pedis ile tinea korporis ve krurisde günde 1 kez; plantar tinea pedisde günde 2 kez.",
        "Tinea pedis interdigitalis sowie Tinea corporis und cruris einmal täglich; Tinea pedis plantaris zweimal täglich.",
        "İnterdigital, korporis ve kruris: 1 hafta. Plantar: 2 hafta.",
        "Interdigital, corporis und cruris: 1 Woche. Plantar: 2 Wochen.")],
      escalate: {
        tr: "2 haftada düzelme yoksa yeniden değerlendir.[1] Yaygın tutulumda (vücut yüzeyinin %10’undan fazlası) ürün bilgisindeki farmakokinetik uyarıyı dikkate al.[1]",
        de: "Ohne Besserung nach 2 Wochen erneut beurteilen.[1] Bei großflächiger Anwendung (mehr als 10 % der Körperoberfläche) die pharmakokinetischen Hinweise zum Präparat beachten.[1]"
      },
      sources: ["lamisil"]
    },
    "1.24": {
      therapy: {
        tr: "Kutanöz kandidozda topikal terbinafin %1 krem ruhsatlı bir seçenektir; intertriginöz alanlarda geceleri gazlı bezle örtmek önerilir.[1]",
        de: "Bei Hautcandidose ist Terbinafin 1 % Creme eine zugelassene Option; intertriginös wird nachts eine Abdeckung mit Gazestreifen empfohlen.[1]"
      },
      prescriptions: [terbinafineCream("kutanöz kandidoz", "Hautcandidose", "Günde 1–2 kez.", "Ein- bis zweimal täglich.", "1–2 hafta.", "1–2 Wochen.")],
      escalate: {
        tr: "2 haftada düzelme yoksa tanıyı ve tedaviyi yeniden değerlendir.[1]",
        de: "Ohne Besserung nach 2 Wochen Diagnose und Therapie erneut beurteilen.[1]"
      },
      sources: ["lamisil"]
    },
    "1.17": {
      therapy: {
        tr: "İmmünkompetan erişkinde zona ve zona oftalmikusta oral valasiklovir, tanıdan sonra olabildiğince erken başlanan bir seçenektir; döküntüden 72 saat sonra başlanan tedaviye ilişkin veri yoktur.[1]",
        de: "Bei immunkompetenten Erwachsenen mit Herpes zoster oder Zoster ophthalmicus ist orales Valaciclovir eine Option, möglichst früh nach Diagnosestellung begonnen; zu einem Beginn mehr als 72 Stunden nach Exanthembeginn gibt es keine Daten.[1]"
      },
      prescriptions: [{
        substance: { tr: "Valasiklovir 1000 mg (tablet), erişkin", de: "Valaciclovir 1000 mg (Tabletten), Erwachsene" },
        product: "Valaciclovir HEXAL",
        use: { tr: "Ağızdan.", de: "Zum Einnehmen." },
        frequency: { tr: "Günde 3 kez 1000 mg (günlük toplam 3000 mg).", de: "Dreimal täglich 1000 mg (Tagesgesamtdosis 3000 mg)." },
        duration: { tr: "İmmünkompetan: art arda 7 gün. İmmünsüpresif: en az 7 gün ve lezyonlar kabuklandıktan sonra 2 gün daha.", de: "Immunkompetent: 7 aufeinanderfolgende Tage. Immungeschwächt: mindestens 7 Tage und noch 2 Tage nach Verkrustung der Läsionen." },
        cautions: { tr: "Doz kreatinin klirensine göre azaltılır. Gebelik kayıt verileri malformasyon veya fetal toksisite düşündürmüyor; yarar-risk değerlendirmesi yap.", de: "Dosis an die Kreatinin-Clearance anpassen. Schwangerschaftsregisterdaten deuten nicht auf Fehlbildungen oder fetale Toxizität hin; Nutzen-Risiko abwägen." },
        refs: ["valaciclovir"]
      }],
      escalate: {
        tr: "İç organ tutulumu, dissemine zona, motor nöropati, ensefalit veya serebrovasküler komplikasyonda ve immünsüpresif hastada zona oftalmikusta intravenöz antiviral tedavi gerekir; yönlendir.[1] Oral tedaviye yanıt yetersizse intravenöz tedavi düşünülmelidir.[1]",
        de: "Bei Organbeteiligung, disseminiertem Zoster, Motorneuropathie, Enzephalitis oder zerebrovaskulären Komplikationen sowie bei Zoster ophthalmicus unter Immunsuppression ist eine intravenöse antivirale Therapie angezeigt; einweisen.[1] Bei unzureichendem Ansprechen auf die orale Therapie intravenöse Therapie erwägen.[1]"
      },
      sources: ["valaciclovir"]
    },
    "1.16": {
      therapy: {
        tr: "Erişkin ve adolesanda herpes labialiste oral valasiklovir tek günlük şema ruhsatlı bir seçenektir; ilk belirtilerde (karıncalanma, kaşıntı, yanma) başlanır.[1]",
        de: "Bei Herpes labialis Erwachsener und Jugendlicher ist das orale Eintagesschema mit Valaciclovir eine zugelassene Option; Beginn bei den ersten Symptomen (Kribbeln, Jucken, Brennen).[1]"
      },
      prescriptions: [{
        substance: { tr: "Valasiklovir 1000 mg (tablet) · herpes labialis", de: "Valaciclovir 1000 mg (Tabletten) · Herpes labialis" },
        product: "Valaciclovir HEXAL",
        use: { tr: "Ağızdan; ikinci doz yaklaşık 12 saat sonra (6 saatten önce değil).", de: "Zum Einnehmen; zweite Dosis nach etwa 12 Stunden (nicht früher als nach 6 Stunden)." },
        frequency: { tr: "Günde 2 kez 2000 mg.", de: "Zweimal 2000 mg an einem Tag." },
        duration: { tr: "Yalnızca 1 gün; daha uzun tedavi ek yarar göstermemiştir.", de: "Nur 1 Tag; eine längere Behandlung zeigte keinen zusätzlichen Nutzen." },
        cautions: { tr: "Doz kreatinin klirensine göre azaltılır. İmmünsüpresif erişkinde farklı şema geçerlidir (günde 2 kez 1000 mg, en az 5 gün).", de: "Dosis an die Kreatinin-Clearance anpassen. Bei Immunsupprimierten gilt ein anderes Schema (zweimal täglich 1000 mg, mindestens 5 Tage)." },
        refs: ["valaciclovir"]
      }],
      escalate: {
        tr: "İmmünsüpresif hastada ağır veya ilk enfeksiyonda tedavi 10 güne uzatılabilir; lezyonları yakından izle.[1]",
        de: "Bei Immunsupprimierten mit schwerer oder Erstinfektion kann eine Verlängerung auf 10 Tage nötig sein; Läsionen engmaschig beobachten.[1]"
      },
      sources: ["valaciclovir"]
    },
    "1.43": {
      therapy: {
        tr: "Skabieste topikal permetrin %5 krem 2 aylıktan itibaren ruhsatlıdır.[1] Tanısı doğrulanmış skabieste oral ivermektin tek doz bir seçenektir.[2] Yakın temaslılar, özellikle aile ve partner, aynı dönemde değerlendirilip gerekirse tedavi edilmelidir.[1][2]",
        de: "Zur Skabiesbehandlung ist Permethrin 5 % Creme ab dem vollendeten 2. Lebensmonat zugelassen.[1] Bei gesicherter Skabies ist orales Ivermectin als Einmalgabe eine Option.[2] Enge Kontaktpersonen, vor allem Familie und Partner, sollen zeitnah untersucht und ggf. mitbehandelt werden.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Permetrin %5 (krem)", de: "Permethrin 5 % (Creme)" },
          product: "InfectoScab",
          use: {
            tr: "Tüm vücuda ince ve eşit sür: boyun, ense, avuç içi ve ayak tabanları dahil; parmak ve ayak parmağı araları, tırnak altları, el bilekleri, dirsek içleri, koltuk altları, dış genital ve kalçalara özen göster. Erişkinde baş ve yüz lezyon yoksa atlanabilir; çocuklarda ve 65 yaş üstünde yüz, kulaklar ve saçlı deri de (göz ve ağız çevresi hariç). Miktar: 12 yaş üstü en fazla 30 g, 6–12 yaş en fazla 15 g, 2 ay–5 yaş en fazla 7,5 g (rehber değerler).",
            de: "Gleichmäßig dünn auf den ganzen Körper auftragen, inkl. Hals, Nacken, Handflächen und Fußsohlen; besonders Finger- und Zehenzwischenräume, unter den Nägeln, Handgelenke, Ellenbeugen, Achseln, äußeres Genitale und Gesäß. Bei Erwachsenen Kopf und Gesicht nur bei Befall; bei Kindern und über 65-Jährigen auch Gesicht, Ohren und Kopfhaut (Augen- und Mundumgebung aussparen). Menge: über 12 Jahre bis 30 g, 6–12 Jahre bis 15 g, 2 Monate–5 Jahre bis 7,5 g (Richtwerte)."
          },
          frequency: { tr: "Tek uygulama; en az 8 saat (ör. gece boyunca) deride kalmalı, sonra yıkanır.", de: "Einmalige Anwendung; mindestens 8 Stunden einwirken lassen (z. B. über Nacht), danach abwaschen." },
          duration: { tr: "Genellikle tek uygulama yeterlidir; süren veya yeniden infestasyonda 14 gün sonra tekrar gerekebilir.", de: "In der Regel reicht eine Anwendung; bei andauerndem oder erneutem Befall kann eine Wiederholung nach 14 Tagen nötig sein." },
          cautions: { tr: "Göz, mukoza ve açık yaralarla temas ettirme. Gebeliğin ilk üç ayında klinik olarak gerekmedikçe kaçınılır; ikinci ve üçüncü üç ayda düşünülebilir. 2–23 ay arası bebeklerde yakın hekim gözetimiyle.", de: "Kontakt mit Augen, Schleimhäuten und offenen Wunden vermeiden. Im ersten Trimenon nur bei klinischer Notwendigkeit; im zweiten und dritten Trimenon kann sie erwogen werden. Bei Kindern von 2 bis 23 Monaten unter engmaschiger ärztlicher Aufsicht." },
          refs: ["infectoscab"]
        },
        {
          substance: { tr: "İvermektin 3 mg (tablet)", de: "Ivermectin 3 mg (Tabletten)" },
          product: "Scabioral",
          use: { tr: "Ağızdan, 200 µg/kg vücut ağırlığı.", de: "Zum Einnehmen, 200 µg/kg Körpergewicht." },
          frequency: { tr: "Tek doz.", de: "Einmalgabe." },
          duration: {
            tr: "Kesin iyileşme ancak 4 hafta sonra değerlendirilebilir; süren kaşıntı tek başına ikinci doz gerekçesi değildir. 2 hafta içinde ikinci doz yalnızca yeni özgül lezyon veya pozitif parazitolojik bulguda. Yaygın ve kabuklu skabieste 8–15 gün içinde ikinci doz ve/veya topikal tedavi gerekebilir.",
            de: "Von einer Abheilung ist erst 4 Wochen nach der Behandlung auszugehen; anhaltender Juckreiz allein rechtfertigt keine zweite Gabe. Zweite Dosis innerhalb von 2 Wochen nur bei neuen spezifischen Läsionen oder positivem parasitologischem Befund. Bei ausgedehnter und Krustenskabies kann eine zweite Dosis innerhalb von 8–15 Tagen und/oder eine topische Begleittherapie nötig sein."
          },
          cautions: { tr: "15 kg altındaki çocuklarda güvenlilik kanıtlanmamıştır. Gebelikte yalnızca sıkı endikasyonla.", de: "Sicherheit bei Kindern unter 15 kg nicht erwiesen. In der Schwangerschaft nur nach strenger Indikationsstellung." },
          refs: ["scabioral"]
        }
      ],
      escalate: {
        tr: "Kabuklu veya yaygın skabieste tedavi kombinasyonu ve tekrar dozu gerekebilir; yakın izle.[2] Giysi, yatak takımı ve havlular 4 gün boyunca her gün değiştirilip en az 60 °C’de yıkanmalıdır.[1]",
        de: "Bei Krusten- oder ausgedehnter Skabies können Kombination und Zweitgabe nötig sein; engmaschig kontrollieren.[2] Kleidung, Bettwäsche und Handtücher 4 Tage lang täglich wechseln und bei mindestens 60 °C waschen.[1]"
      },
      sources: ["infectoscab", "scabioral"]
    },
    "1.49": {
      therapy: {
        tr: "Kronik idiyopatik ürtikerin semptomatik tedavisinde ikinci kuşak antihistaminik setirizin ruhsatlıdır.[1]",
        de: "Zur symptomatischen Behandlung der chronischen idiopathischen Urtikaria ist das Antihistaminikum der zweiten Generation Cetirizin zugelassen.[1]"
      },
      prescriptions: [{
        substance: { tr: "Setirizin dihidroklorür 10 mg (tablet)", de: "Cetirizindihydrochlorid 10 mg (Filmtabletten)" },
        product: "Cetirizin AbZ",
        use: { tr: "Ağızdan. 6–12 yaş: günde 2 kez 5 mg (yarım tablet). 6 yaş altında tablet formu önerilmez.", de: "Zum Einnehmen. 6–12 Jahre: zweimal täglich 5 mg (eine halbe Tablette). Unter 6 Jahren ist die Tablettenform nicht empfohlen." },
        frequency: { tr: "Erişkinde günde 1 kez 10 mg.", de: "Erwachsene einmal täglich 10 mg." },
        duration: { tr: "Ürün bilgisi sabit bir süre vermez; yanıt ve gereksinime göre hekim belirler.", de: "Die Fachinformation nennt keine feste Dauer; Festlegung nach Ansprechen und Bedarf." },
        cautions: { tr: "Böbrek fonksiyonuna göre doz: eGFR 30–<60 günde 1 kez 5 mg; 15–<30 iki günde bir 5 mg; <15 (diyaliz) kontrendike. Gebelikte dikkatli kullan; anne sütüne geçer. Kesildiğinde kaşıntı ve ürtiker görülebilir.", de: "Dosis nach Nierenfunktion: eGFR 30–<60 einmal täglich 5 mg; 15–<30 alle 2 Tage 5 mg; <15 (dialysepflichtig) kontraindiziert. In der Schwangerschaft mit Vorsicht; geht in die Muttermilch über. Nach Absetzen können Pruritus und Urtikaria auftreten." },
        refs: ["cetirizin"]
      }],
      escalate: {
        tr: "Standart dozla kontrol sağlanamayan kronik ürtikerde ileri basamak tedavi için değerlendir; doz artırımı ürün bilgisinin dışındadır.[1] Dil veya boğaz şişliği, nefes darlığında acil yönlendirme.",
        de: "Bei unzureichender Kontrolle unter Standarddosis weiterführende Therapie prüfen; eine Dosiserhöhung liegt außerhalb der Zulassung.[1] Bei Zungen- oder Rachenschwellung bzw. Atemnot Notfallversorgung."
      },
      sources: ["cetirizin"]
    }
  };

  for (const entry of Object.values(T)) {
    entry.sources = entry.sources.map(key => S[key]);
    for (const item of entry.prescriptions) item.refs = item.refs.map(key => S[key]);
  }
  window.DOCUTIS_PRAXIS_TREATMENTS = Object.freeze(T);
})();
