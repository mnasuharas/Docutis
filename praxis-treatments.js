/* Praxis treatment blocks (batch 1): options, example prescriptions with frequency and duration, cautions and escalation.
   Every number is taken from the cited German Fachinformation (SmPC). Educational draft, clinician review pending.
   Languages: English (en), Turkish (tr), and German (de). */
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
  const mometasone = (formTr, formDe, formEn, extraTr, extraDe, extraEn, childAge = 2) => ({
    substance: { tr: "Mometazon furoat 1 mg/g (" + formTr + ")", de: "Mometasonfuroat 1 mg/g (" + formDe + ")", en: "Mometasone furoate 1 mg/g (" + formEn + ")" },
    product: "Mometasonfuroat 0,1 %",
    use: { tr: "Etkilenen alanlara ince tabaka. " + extraTr, de: "Dünn auf die betroffenen Hautstellen auftragen. " + extraDe, en: "Apply thinly to the affected skin areas. " + extraEn },
    frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
    duration: {
      tr: "3 haftadan uzun veya vücut yüzeyinin %20’sinden geniş uygulamadan kaçın; yüzde en fazla 5 gün. " + childAge + " yaş üstü çocuklarda en fazla 3 hafta ve vücut yüzeyinin %10’undan küçük alanda.",
      de: "Anwendung länger als 3 Wochen oder auf mehr als 20 % der Körperoberfläche vermeiden; im Gesicht höchstens 5 Tage. Bei Kindern über " + childAge + " Jahren höchstens 3 Wochen und nur auf weniger als 10 % der Körperoberfläche.",
      en: "Avoid use for longer than 3 weeks or on more than 20% of body surface area; on the face for at most 5 days. In children over " + childAge + " years of age, at most 3 weeks and only on less than 10% of body surface area."
    },
    maintenance: {
      tr: "Düzelme olunca daha zayıf bir kortikosteroide geçmek sıklıkla önerilir. Tandem (günde 1 kez etkin madde, 12 saat sonra etkin maddesiz bakım ürünü) veya yaklaşık haftalık dönüşümlü aralıklı uygulama uygun olabilir.",
      de: "Nach klinischer Besserung ist häufig ein schwächeres Kortikosteroid zu empfehlen. Tandem-Therapie (einmal täglich Wirkstoff, nach 12 Stunden wirkstofffreies Externum) oder Intervalltherapie mit etwa wöchentlichem Wechsel kann geeignet sein.",
      en: "After clinical improvement, switching to a weaker corticosteroid is often recommended. Tandem therapy (active agent once daily, followed 12 hours later by an active-free emollient/topical) or interval therapy alternating roughly weekly may be appropriate."
    },
    cautions: {
      tr: "Yüzde rozasea, akne, perioral dermatit, atrofi, perianal/genital kaşıntı, bez dermatiti ile bakteriyel, viral (ör. herpes, zona, suçiçeği) ve mantar enfeksiyonlarında kontrendike. Gözle temas ettirme. Gebelik ve emzirmede yalnızca hekimle birlikte yarar-risk değerlendirmesiyle; emzirirken meme bölgesine uygulanmaz.",
      de: "Kontraindiziert u. a. bei fazialer Rosazea, Akne, perioraler Dermatitis, Hautatrophie, perianalem/genitalem Pruritus, Windeldermatitis sowie bakteriellen, viralen (z. B. Herpes, Zoster, Varizellen) und mykotischen Infektionen im Behandlungsfeld. Kontakt mit den Augen vermeiden. In Schwangerschaft und Stillzeit nur nach ärztlicher Nutzen-Risiko-Abwägung; in der Stillzeit nicht im Brustbereich anwenden.",
      en: "Contraindicated in facial rosacea, acne, perioral dermatitis, skin atrophy, perianal/genital pruritus, nappy dermatitis, and bacterial, viral (e.g. herpes, zoster, varicella), or fungal infections in the treatment area. Avoid contact with the eyes. During pregnancy and breastfeeding, use only after medical benefit–risk assessment; do not apply to the breast area while breastfeeding."
    },
    refs: ["ecural"]
  });

  const terbinafineCream = (indicationTr, indicationDe, indicationEn, frequencyTr, frequencyDe, frequencyEn, durationTr, durationDe, durationEn) => ({
    substance: { tr: "Terbinafin hidroklorür 10 mg/g (krem) · " + indicationTr, de: "Terbinafinhydrochlorid 10 mg/g (Creme) · " + indicationDe, en: "Terbinafine hydrochloride 10 mg/g (cream) · " + indicationEn },
    product: "Terbinafin 1 %",
    use: {
      tr: "Alanı ve elleri temizleyip kurula; ince tabakayı etkilenen ve çevre deriye hafifçe yedir. İntertriginöz alanlarda özellikle geceleri gazlı bezle ört. Uygulamadan sonra elleri yıka.",
      de: "Befallene Stellen und Hände reinigen und abtrocknen; dünn auf befallene und umgebende Haut auftragen und leicht einreiben. Bei intertriginösem Befall besonders nachts mit einem Gazestreifen abdecken. Danach Hände waschen.",
      en: "Clean and dry the affected areas and hands; apply thinly to the affected and surrounding skin and rub in gently. In intertriginous areas, cover with a gauze strip especially at night. Wash hands afterwards."
    },
    frequency: { tr: frequencyTr, de: frequencyDe, en: frequencyEn },
    duration: { tr: durationTr, de: durationDe, en: durationEn },
    cautions: {
      tr: "12 yaş altında yeterli veri olmadığından önerilmez. Gebelikte yalnızca kesin gereklilikte. Emzirirken bebek tedavi edilen alana (meme dahil) temas etmemeli. Düzensiz kullanım veya erken bırakma nüks riskini artırır.",
      de: "Unter 12 Jahren wegen unzureichender Daten nicht empfohlen. In der Schwangerschaft nur bei absoluter Notwendigkeit. In der Stillzeit dürfen Säuglinge nicht mit behandelten Arealen (einschließlich der Brust) in Kontakt kommen. Unregelmäßige Anwendung oder vorzeitiges Beenden erhöht das Rezidivrisiko.",
      en: "Not recommended under 12 years of age due to insufficient data. Use in pregnancy only if strictly necessary. During breastfeeding, infants must not come into contact with treated areas (including the breast). Irregular use or premature discontinuation increases the risk of recurrence."
    },
    refs: ["lamisil"]
  });

  const T = {
    "1.6": {
      therapy: {
        tr: "Atakta, glukokortikoide yanıt veren inflamatuvar alanlara topikal kortikosteroid (ör. mometazon furoat) seçenektir.[1] Yüz, boyun ve fleksural alanlar dahil bölgelerde topikal kalsinörin inhibitörü takrolimus kullanılabilir; ataklar düzeldikten sonra haftada 2 gün proaktif idame tedavisi ruhsatlıdır.[2]",
        de: "Im Schub sind topische Glukokortikoide (z. B. Mometasonfuroat) für glukokortikoid-sensible entzündliche Areale eine Option.[1] Der topische Calcineurininhibitor Tacrolimus kann auch an Gesicht, Hals und Beugen angewendet werden; nach Abheilung ist eine proaktive Erhaltungstherapie an 2 Tagen pro Woche zugelassen.[2]",
        en: "During a flare, topical glucocorticoids (e.g. mometasone furoate) are an option for glucocorticoid-responsive inflammatory areas.[1] The topical calcineurin inhibitor tacrolimus can also be used on the face, neck, and flexures; after clearance, proactive maintenance therapy twice weekly is authorised.[2]"
      },
      prescriptions: [
        mometasone("krem", "Fettcreme", "fatty cream", "Çok kuru, pullu ve çatlak alanlarda merhem formu tercih edilir.", "Für sehr trockene, schuppige und rissige Areale bevorzugt die Salbe.", "For very dry, scaly, and fissured areas, the ointment is preferred."),
        {
          substance: { tr: "Takrolimus %0,1 merhem (16 yaş ve üzeri); 2–16 yaşta yalnızca %0,03", de: "Tacrolimus 0,1 % Salbe (ab 16 Jahren); von 2 bis 16 Jahren ausschließlich 0,03 %", en: "Tacrolimus 0.1% ointment (aged 16 years and older); ages 2 to 16 years 0.03% only" },
          product: "Tacrolimus 0,1 %",
          use: { tr: "Etkilenen veya sık tutulan alanlara ince tabaka; mukozalar hariç, yüz, boyun ve fleksural alanlar dahil. Oklüzyon altında kullanılmaz.", de: "Dünn auf erkrankte oder üblicherweise betroffene Areale; außer Schleimhäuten auch an Gesicht, Hals und Beugen. Nicht unter Okklusion.", en: "Apply thinly to affected or commonly involved areas; excluding mucous membranes, including the face, neck, and flexures. Do not use under occlusion." },
          frequency: { tr: "Atakta günde 2 kez.", de: "Im Schub zweimal täglich.", en: "Twice daily during a flare." },
          duration: { tr: "Lezyonlar iyileşene veya hafif kalana dek; sürekli uzun süreli uygulanmaz. Düzelme genellikle ilk haftada başlar; 2 haftada düzelme yoksa başka seçenekleri değerlendir.", de: "Bis zur Abheilung oder nur noch leichten Läsionen; keine kontinuierliche Langzeitbehandlung. Besserung meist innerhalb einer Woche; ohne Besserung nach 2 Wochen andere Optionen erwägen.", en: "Until lesions clear or remain only mild; do not use as continuous long-term therapy. Improvement usually begins within the first week; if there is no improvement after 2 weeks, consider other options." },
          maintenance: { tr: "En fazla 6 haftalık günde 2 kez tedaviye yanıt verenlerde: haftada 2 kez (ör. pazartesi ve perşembe) günde 1 kez, sık tutulan alanlara; uygulamalar arasında 2–3 gün ara. 12 ayda devam kararı için kontrol.", de: "Bei Ansprechen auf bis zu 6 Wochen zweimal tägliche Behandlung: zweimal pro Woche (z. B. Montag und Donnerstag) einmal täglich auf üblicherweise betroffene Areale, mit 2–3 behandlungsfreien Tagen dazwischen. Nach 12 Monaten ärztliche Überprüfung der Fortführung.", en: "In patients responding to up to 6 weeks of twice-daily treatment: once daily twice a week (e.g. Monday and Thursday) to commonly affected areas, with 2–3 treatment-free days between applications. Medical review of continued treatment after 12 months." },
          cautions: { tr: "2 yaş altında kullanılmaz. Tedavi sırasında güneş ışığından ve solaryum, UVB veya PUVA’dan kaçın. Gebelikte açıkça gerekmedikçe kullanılmaz; emzirme önerilmez.", de: "Nicht bei Kindern unter 2 Jahren. Sonnenlicht sowie Solarium, UVB oder PUVA während der Behandlung meiden. In der Schwangerschaft nur, wenn eindeutig erforderlich; Stillen wird nicht empfohlen.", en: "Do not use in children under 2 years of age. Avoid sunlight as well as sunbeds, UVB, or PUVA during treatment. Use in pregnancy only if clearly necessary; breastfeeding is not recommended." },
          refs: ["protopic"]
        }
      ],
      escalate: {
        tr: "Takrolimusla 2 haftada düzelme yoksa başka tedavi seçeneklerini değerlendir.[2] Kortikosteroid sınırlarına (süre, alan, yüz) uyulamıyorsa tedavi planını yeniden düzenle.[1]",
        de: "Ohne Besserung nach 2 Wochen Tacrolimus andere Therapieoptionen erwägen.[2] Wenn die Grenzen für topische Steroide (Dauer, Fläche, Gesicht) nicht einzuhalten sind, Therapieplan neu festlegen.[1]",
        en: "If there is no improvement after 2 weeks on tacrolimus, consider alternative treatment options.[2] If topical steroid limits (duration, area, face) cannot be met, revise the treatment plan.[1]"
      },
      sources: ["ecural", "protopic"]
    },
    "1.23": {
      therapy: {
        tr: "Tetikleyiciden kaçınmanın yanında, iritan veya alerjik kontakt dermatitte glukokortikoide yanıt veren inflamasyona topikal kortikosteroid (ör. mometazon furoat) ruhsatlı bir seçenektir.[1]",
        de: "Neben der Allergen- bzw. Irritanzienkarenz ist bei irritativer oder allergischer Kontaktdermatitis ein topisches Glukokortikoid (z. B. Mometasonfuroat) eine zugelassene Option.[1]",
        en: "Alongside avoiding the trigger allergen or irritant, a topical glucocorticoid (e.g. mometasone furoate) is an authorised option for glucocorticoid-responsive inflammation in irritant or allergic contact dermatitis.[1]"
      },
      prescriptions: [mometasone("krem", "Fettcreme", "fatty cream", "Yüzde en fazla 5 gün.", "Im Gesicht höchstens 5 Tage.", "On the face for at most 5 days.")],
      escalate: {
        tr: "Yüz uzun süre etkileniyorsa veya steroid süresi ve alan sınırları aşılacaksa planı yeniden değerlendir.[1]",
        de: "Bei länger betroffenem Gesicht oder wenn Dauer- und Flächengrenzen überschritten würden, Plan neu bewerten.[1]",
        en: "If the face is affected for a prolonged period or if duration and surface-area limits would be exceeded, reassess the plan.[1]"
      },
      sources: ["ecural"]
    },
    "1.7": {
      therapy: {
        tr: "Atak tedavisinde topikal kortikosteroid (ör. mometazon furoat) seçenektir; çok kuru, pullu ve çatlak el egzamasında merhem formu tercih edilir.[1]",
        de: "Zur Schubbehandlung ist ein topisches Glukokortikoid (z. B. Mometasonfuroat) eine Option; bei sehr trockenen, schuppigen und rissigen Handekzemen wird die Salbe bevorzugt.[1]",
        en: "For flare treatment, a topical glucocorticoid (e.g. mometasone furoate) is an option; in very dry, scaly, and fissured hand eczema, the ointment is preferred.[1]"
      },
      prescriptions: [mometasone("merhem", "Salbe", "ointment", "Çok kuru, pullu ve çatlak alanlarda merhem tercih edilir; gözle temas ettirme.", "Für sehr trockene, schuppige und rissige Hautareale bevorzugt; Kontakt mit den Augen vermeiden.", "Preferred for very dry, scaly, and fissured skin areas; avoid contact with the eyes.", 6)],
      escalate: {
        tr: "Kortikosteroid süre ve alan sınırları içinde kontrol sağlanamıyorsa tedavi planını yeniden düzenle.[1]",
        de: "Wenn innerhalb der Dauer- und Flächengrenzen keine Kontrolle gelingt, Therapieplan neu festlegen.[1]",
        en: "If control is not achieved within the duration and surface-area limits, revise the treatment plan.[1]"
      },
      sources: ["ecural"]
    },
    "1.39": {
      therapy: {
        tr: "Erişkinde psoriasis vulgaris atağında kalsipotriol/betametazon dipropiyonat sabit kombinasyonu ruhsatlı bir topikal seçenektir; yanıt verenlerde haftada 2 gün idame uygulanabilir.[1] Saçlı deri psoriasisinde mometazon furoat solüsyonu bir seçenektir.[2]",
        de: "Bei Psoriasis vulgaris im Erwachsenenalter ist die Fixkombination Calcipotriol/Betamethasondipropionat eine zugelassene topische Option; bei Ansprechen ist eine Erhaltung an 2 Tagen pro Woche möglich.[1] Für die Kopfhaut ist Mometasonfuroat-Lösung eine Option.[2]",
        en: "In adults with psoriasis vulgaris flares, the fixed combination calcipotriol/betamethasone dipropionate is an authorised topical option; in responders, twice-weekly maintenance is possible.[1] For the scalp, mometasone furoate solution is an option.[2]"
      },
      prescriptions: [
        {
          substance: { tr: "Kalsipotriol 50 µg/g + betametazon 0,5 mg/g (köpük), erişkin", de: "Calcipotriol 50 µg/g + Betamethason 0,5 mg/g (Schaum), Erwachsene", en: "Calcipotriol 50 µg/g + betamethasone 0.5 mg/g (foam), adults" },
          product: "Calcipotriol / Betamethason",
          use: { tr: "Kutuyu çalkala, ciltten yaklaşık 3 cm uzaklıktan etkilenen plaklara uygula. 0,5 g köpük yaklaşık bir erişkin el yüzeyi kadar alanı kaplar. Uygulamadan sonra elleri yıka.", de: "Dose schütteln, aus etwa 3 cm Abstand auf die betroffenen Plaques sprühen. 0,5 g Schaum bedecken etwa die Fläche einer Erwachsenenhand. Danach Hände waschen.", en: "Shake the can and spray onto affected plaques from about 3 cm away. 0.5 g of foam covers roughly the area of an adult hand. Wash hands afterwards." },
          frequency: { tr: "Atakta günde 1 kez.", de: "Im Schub einmal täglich.", en: "Once daily during a flare." },
          duration: { tr: "Önerilen süre 4 hafta. Günlük en fazla 15 g (60 g’lık kutu en az 4 gün yetmeli); tedavi edilen alan vücut yüzeyinin %30’unu geçmemeli.", de: "Empfohlene Dauer 4 Wochen. Höchstens 15 g pro Tag (eine 60-g-Dose soll mindestens 4 Tage reichen); behandelte Fläche höchstens 30 % der Körperoberfläche.", en: "Recommended duration is 4 weeks. At most 15 g per day (a 60 g can should last at least 4 days); treated area must not exceed 30% of body surface area." },
          maintenance: { tr: "4 haftalık tedaviye yanıt verenlerde haftada 2 kez, ardışık olmayan günlerde, önceden tutulan alanlara (aralarında 2–3 gün ara). Nüks bulgusunda atak şemasına dön.", de: "Nach Ansprechen auf 4 Wochen: zweimal wöchentlich an nicht aufeinanderfolgenden Tagen auf zuvor betroffene Areale (2–3 Tage Abstand). Bei Rezidiv erneut Schubbehandlung.", en: "After responding to 4 weeks: twice weekly on non-consecutive days to previously affected areas (2–3 days apart). Resume flare treatment if relapse occurs." },
          cautions: { tr: "Yüz ve genital bölgeye uygulanmaz. Eritrodermik ve püstüler psoriasiste ve kalsiyum metabolizması bozukluğunda kontrendike. Aynı alana başka steroid eklenmez; kalsipotriol içeren tüm ürünlerin toplamı günde 15 g’ı geçmemeli. 18 yaş altında doz önerisi yok. Gebelikte yalnızca olası yarar riski haklı çıkarıyorsa.", de: "Nicht im Gesicht und Genitalbereich anwenden. Kontraindiziert bei erythrodermischer und pustulöser Psoriasis sowie Störungen des Kalziumstoffwechsels. Keine weiteren Steroide auf dieselbe Fläche; alle calcipotriolhaltigen Präparate zusammen höchstens 15 g pro Tag. Unter 18 Jahren keine Dosisempfehlung. In der Schwangerschaft nur, wenn der Nutzen das Risiko rechtfertigt.", en: "Do not apply to the face or genital area. Contraindicated in erythrodermic and pustular psoriasis and disorders of calcium metabolism. Do not apply other steroids to the same area; total calcipotriol-containing products must not exceed 15 g per day. No dosing recommendation under 18 years of age. Use in pregnancy only if the potential benefit justifies the risk." },
          refs: ["enstilar"]
        },
        {
          substance: { tr: "Mometazon furoat 1 mg/g solüsyon (saçlı deri)", de: "Mometasonfuroat 1 mg/g Lösung (Kopfhaut)", en: "Mometasone furoate 1 mg/g solution (scalp)" },
          product: "Mometasonfuroat 0,1 %",
          use: { tr: "Saçlı derideki etkilenen alanlara birkaç damla.", de: "Einige Tropfen auf die betroffenen behaarten Areale der Kopfhaut.", en: "Apply a few drops to the affected hairy areas of the scalp." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "3 haftadan uzun veya vücut yüzeyinin %20’sinden geniş uygulamadan kaçın. Çocuklarda (6 yaş üstü) en fazla 3 hafta, küçük alanda.", de: "Anwendung länger als 3 Wochen oder auf mehr als 20 % der Körperoberfläche vermeiden. Bei Kindern (über 6 Jahre) höchstens 3 Wochen und kleinflächig.", en: "Avoid use for longer than 3 weeks or on more than 20% of body surface area. In children (over 6 years of age), at most 3 weeks and on a small area." },
          cautions: { tr: "Gözle temas ettirme. Saçlı deride enfeksiyon veya atrofi varsa kullanılmaz.", de: "Kontakt mit den Augen vermeiden. Nicht bei Infektion oder Atrophie im Behandlungsfeld.", en: "Avoid contact with the eyes. Do not use if infection or atrophy is present in the treatment area." },
          refs: ["ecural"]
        }
      ],
      escalate: {
        tr: "4 haftadan sonra devam veya yeniden başlama gerekiyorsa hekim kontrolü ve düzenli izlemle sürdür.[1] Yaygın tutulum (vücut yüzeyinin %30’undan fazlası) topikal sınırların dışındadır; sistemik veya ışık tedavisi için değerlendir.[1]",
        de: "Ist nach 4 Wochen eine Fortsetzung oder ein Neustart nötig, nur nach ärztlicher Kontrolle und unter regelmäßiger Überwachung.[1] Befall über 30 % der Körperoberfläche liegt außerhalb der topischen Grenzen; Licht- oder Systemtherapie prüfen.[1]",
        en: "If continuation or re-initiation is needed after 4 weeks, proceed only after medical review and under regular monitoring.[1] Involvement exceeding 30% of body surface area is beyond topical limits; consider phototherapy or systemic therapy.[1]"
      },
      sources: ["enstilar", "ecural"]
    },
    "1.41": {
      therapy: {
        tr: "Erişkinde seboreik dermatitte topikal ketokonazol %2 krem ruhsatlı bir seçenektir; nüksleri önlemek için haftada 1 kez idame yapılabilir.[1]",
        de: "Bei seborrhoischer Dermatitis Erwachsener ist Ketoconazol 2 % Creme eine zugelassene Option; zur Rezidivprophylaxe ist eine einmal wöchentliche Erhaltung möglich.[1]",
        en: "In adults with seborrhoeic dermatitis, ketoconazole 2% cream is an authorised option; once-weekly maintenance may be used to prevent relapse.[1]"
      },
      prescriptions: [{
        substance: { tr: "Ketokonazol %2 (krem)", de: "Ketoconazol 2 % (Creme)", en: "Ketoconazole 2% (cream)" },
        product: "Ketoconazol 2 %",
        use: { tr: "Etkilenen deri ve çevresindeki yaklaşık 1–2 cm’lik alana sür, emilene dek parmakla yedir. Göze kaçırma.", de: "Auf die erkrankte Haut und etwa 1–2 cm Umgebung auftragen und einmassieren, bis sie eingezogen ist. Nicht in die Augen bringen.", en: "Apply to the affected skin and about 1–2 cm of surrounding skin and rub in until absorbed. Keep out of the eyes." },
        frequency: { tr: "Günde 1–2 kez.", de: "Ein- bis zweimal täglich.", en: "Once or twice daily." },
        duration: { tr: "Başlangıçta genellikle 2–4 hafta; yakınmalar geçtikten sonra birkaç gün daha sürdür.", de: "Anfangs üblicherweise 2–4 Wochen; einige Tage über das Abklingen der Beschwerden hinaus fortsetzen.", en: "Initially usually 2–4 weeks; continue for a few days after symptoms resolve." },
        maintenance: { tr: "Aralıklı idame: haftada 1 kez.", de: "Intermittierende Erhaltung: einmal wöchentlich.", en: "Intermittent maintenance: once weekly." },
        cautions: { tr: "Önceki uzun süreli topikal kortikosteroid tedavisinden sonra rebound etkisine dikkat; ürün bilgisindeki geçiş önerisini uygula.", de: "Nach vorangegangener längerer topischer Steroidtherapie auf einen Rebound-Effekt achten; Hinweise der Fachinformation zum Übergang beachten.", en: "Watch for a rebound effect after prior prolonged topical corticosteroid therapy; follow the SmPC guidance on transitioning." },
        refs: ["terzolin"]
      }],
      escalate: {
        tr: "4 haftalık tedaviye rağmen klinik düzelme yoksa tanıyı yeniden gözden geçir.[1]",
        de: "Ohne klinische Besserung nach 4 Wochen die Diagnose überdenken.[1]",
        en: "If there is no clinical improvement after 4 weeks, reconsider the diagnosis.[1]"
      },
      sources: ["terzolin"]
    },
    "1.37": {
      therapy: {
        tr: "Pityriasis versicolorda topikal ketokonazol %2 krem[1] veya terbinafin %1 krem[2] ruhsatlı seçeneklerdir.",
        de: "Bei Pityriasis versicolor sind Ketoconazol 2 % Creme[1] oder Terbinafin 1 % Creme[2] zugelassene topische Optionen.",
        en: "In pityriasis versicolor, ketoconazole 2% cream[1] or terbinafine 1% cream[2] are authorised topical options."
      },
      prescriptions: [
        {
          substance: { tr: "Ketokonazol %2 (krem)", de: "Ketoconazol 2 % (Creme)", en: "Ketoconazole 2% (cream)" },
          product: "Ketoconazol 2 %",
          use: { tr: "Etkilenen deri ve çevresindeki yaklaşık 1–2 cm’lik alana sür, emilene dek yedir.", de: "Auf die erkrankte Haut und etwa 1–2 cm Umgebung auftragen und einmassieren.", en: "Apply to the affected skin and about 1–2 cm of surrounding skin and rub in." },
          frequency: { tr: "Günde 1 kez.", de: "Einmal täglich.", en: "Once daily." },
          duration: { tr: "Genellikle 2–3 hafta; yakınmalar geçtikten sonra birkaç gün daha.", de: "Üblicherweise 2–3 Wochen; einige Tage über das Abklingen hinaus.", en: "Usually 2–3 weeks; continue for a few days after symptoms resolve." },
          cautions: { tr: "Göze kaçırma.", de: "Nicht in die Augen bringen.", en: "Keep out of the eyes." },
          refs: ["terzolin"]
        },
        terbinafineCream("pityriasis versicolor", "Pityriasis versicolor", "pityriasis versicolor", "Günde 1–2 kez.", "Ein- bis zweimal täglich.", "Once or twice daily.", "2 hafta.", "2 Wochen.", "2 weeks.")
      ],
      escalate: {
        tr: "Ketokonazolle 4 haftada düzelme yoksa tanıyı yeniden gözden geçir.[1]",
        de: "Ohne Besserung nach 4 Wochen Ketoconazol die Diagnose überdenken.[1]",
        en: "If there is no improvement after 4 weeks with ketoconazole, reconsider the diagnosis.[1]"
      },
      sources: ["terzolin", "lamisil"]
    },
    "1.48": {
      therapy: {
        tr: "Sınırlı tinea pedis, korporis ve krurisde topikal terbinafin %1 krem ruhsatlı bir seçenektir; süre lokalizasyona göre değişir.[1]",
        de: "Bei umschriebener Tinea pedis, corporis und cruris ist Terbinafin 1 % Creme eine zugelassene Option; die Dauer richtet sich nach der Lokalisation.[1]",
        en: "For localised tinea pedis, corporis, and cruris, terbinafine 1% cream is an authorised option; duration depends on the site.[1]"
      },
      prescriptions: [terbinafineCream("tinea pedis / korporis / kruris", "Tinea pedis / corporis / cruris", "tinea pedis / corporis / cruris",
        "İnterdigital tinea pedis ile tinea korporis ve krurisde günde 1 kez; plantar tinea pedisde günde 2 kez.",
        "Tinea pedis interdigitalis sowie Tinea corporis und cruris einmal täglich; Tinea pedis plantaris zweimal täglich.",
        "Interdigital tinea pedis as well as tinea corporis and cruris once daily; plantar tinea pedis twice daily.",
        "İnterdigital, korporis ve kruris: 1 hafta. Plantar: 2 hafta.",
        "Interdigital, corporis und cruris: 1 Woche. Plantar: 2 Wochen.",
        "Interdigital, corporis, and cruris: 1 week. Plantar: 2 weeks.")],
      escalate: {
        tr: "2 haftada düzelme yoksa yeniden değerlendir.[1] Yaygın tutulumda (vücut yüzeyinin %10’undan fazlası) ürün bilgisindeki farmakokinetik uyarıyı dikkate al.[1]",
        de: "Ohne Besserung nach 2 Wochen erneut beurteilen.[1] Bei großflächiger Anwendung (mehr als 10 % der Körperoberfläche) die pharmakokinetischen Hinweise zum Präparat beachten.[1]",
        en: "If there is no improvement after 2 weeks, reassess.[1] For extensive application (more than 10% of body surface area), note the pharmacokinetic guidance for the product.[1]"
      },
      sources: ["lamisil"]
    },
    "1.24": {
      therapy: {
        tr: "Kutanöz kandidozda topikal terbinafin %1 krem ruhsatlı bir seçenektir; intertriginöz alanlarda geceleri gazlı bezle örtmek önerilir.[1]",
        de: "Bei Hautcandidose ist Terbinafin 1 % Creme eine zugelassene Option; intertriginös wird nachts eine Abdeckung mit Gazestreifen empfohlen.[1]",
        en: "In cutaneous candidiasis, terbinafine 1% cream is an authorised option; in intertriginous areas, covering with a gauze strip at night is recommended.[1]"
      },
      prescriptions: [terbinafineCream("kutanöz kandidoz", "Hautcandidose", "cutaneous candidiasis", "Günde 1–2 kez.", "Ein- bis zweimal täglich.", "Once or twice daily.", "1–2 hafta.", "1–2 Wochen.", "1–2 weeks.")],
      escalate: {
        tr: "2 haftada düzelme yoksa tanıyı ve tedaviyi yeniden değerlendir.[1]",
        de: "Ohne Besserung nach 2 Wochen Diagnose und Therapie erneut beurteilen.[1]",
        en: "If there is no improvement after 2 weeks, reassess the diagnosis and treatment.[1]"
      },
      sources: ["lamisil"]
    },
    "1.17": {
      therapy: {
        tr: "İmmünkompetan erişkinde zona ve zona oftalmikusta oral valasiklovir, tanıdan sonra olabildiğince erken başlanan bir seçenektir; döküntüden 72 saat sonra başlanan tedaviye ilişkin veri yoktur.[1]",
        de: "Bei immunkompetenten Erwachsenen mit Herpes zoster oder Zoster ophthalmicus ist orales Valaciclovir eine Option, möglichst früh nach Diagnosestellung begonnen; zu einem Beginn mehr als 72 Stunden nach Exanthembeginn gibt es keine Daten.[1]",
        en: "In immunocompetent adults with herpes zoster or herpes zoster ophthalmicus, oral valaciclovir is an option started as early as possible after diagnosis; there are no data for initiation more than 72 hours after rash onset.[1]"
      },
      prescriptions: [{
        substance: { tr: "Valasiklovir 1000 mg (tablet), erişkin", de: "Valaciclovir 1000 mg (Tabletten), Erwachsene", en: "Valaciclovir 1000 mg (tablets), adults" },
        product: "Valaciclovir",
        use: { tr: "Ağızdan.", de: "Zum Einnehmen.", en: "Oral use." },
        frequency: { tr: "Günde 3 kez 1000 mg (günlük toplam 3000 mg).", de: "Dreimal täglich 1000 mg (Tagesgesamtdosis 3000 mg).", en: "1000 mg three times daily (total daily dose 3000 mg)." },
        duration: { tr: "İmmünkompetan: art arda 7 gün. İmmünsüpresif: en az 7 gün ve lezyonlar kabuklandıktan sonra 2 gün daha.", de: "Immunkompetent: 7 aufeinanderfolgende Tage. Immungeschwächt: mindestens 7 Tage und noch 2 Tage nach Verkrustung der Läsionen.", en: "Immunocompetent: 7 consecutive days. Immunocompromised: at least 7 days and for 2 days after crusting of lesions." },
        cautions: { tr: "Doz kreatinin klirensine göre azaltılır. Gebelik kayıt verileri malformasyon veya fetal toksisite düşündürmüyor; yarar-risk değerlendirmesi yap.", de: "Dosis an die Kreatinin-Clearance anpassen. Schwangerschaftsregisterdaten deuten nicht auf Fehlbildungen oder fetale Toxizität hin; Nutzen-Risiko abwägen.", en: "Adjust dose according to creatinine clearance. Pregnancy registry data do not suggest malformations or foetal toxicity; weigh benefits and risks." },
        refs: ["valaciclovir"]
      }],
      escalate: {
        tr: "İç organ tutulumu, dissemine zona, motor nöropati, ensefalit veya serebrovasküler komplikasyonda ve immünsüpresif hastada zona oftalmikusta intravenöz antiviral tedavi gerekir; yönlendir.[1] Oral tedaviye yanıt yetersizse intravenöz tedavi düşünülmelidir.[1]",
        de: "Bei Organbeteiligung, disseminiertem Zoster, Motorneuropathie, Enzephalitis oder zerebrovaskulären Komplikationen sowie bei Zoster ophthalmicus unter Immunsuppression ist eine intravenöse antivirale Therapie angezeigt; einweisen.[1] Bei unzureichendem Ansprechen auf die orale Therapie intravenöse Therapie erwägen.[1]",
        en: "In visceral involvement, disseminated zoster, motor neuropathy, encephalitis, or cerebrovascular complications, as well as herpes zoster ophthalmicus in immunocompromised patients, intravenous antiviral therapy is indicated; refer/admit.[1] Consider intravenous therapy if response to oral therapy is inadequate.[1]"
      },
      sources: ["valaciclovir"]
    },
    "1.16": {
      therapy: {
        tr: "Erişkin ve adolesanda herpes labialiste oral valasiklovir tek günlük şema ruhsatlı bir seçenektir; ilk belirtilerde (karıncalanma, kaşıntı, yanma) başlanır.[1]",
        de: "Bei Herpes labialis Erwachsener und Jugendlicher ist das orale Eintagesschema mit Valaciclovir eine zugelassene Option; Beginn bei den ersten Symptomen (Kribbeln, Jucken, Brennen).[1]",
        en: "In adults and adolescents with herpes labialis, the oral single-day valaciclovir regimen is an authorised option; start at the first symptoms (tingling, itching, burning).[1]"
      },
      prescriptions: [{
        substance: { tr: "Valasiklovir 1000 mg (tablet) · herpes labialis", de: "Valaciclovir 1000 mg (Tabletten) · Herpes labialis", en: "Valaciclovir 1000 mg (tablets) · herpes labialis" },
        product: "Valaciclovir",
        use: { tr: "Ağızdan; ikinci doz yaklaşık 12 saat sonra (6 saatten önce değil).", de: "Zum Einnehmen; zweite Dosis nach etwa 12 Stunden (nicht früher als nach 6 Stunden).", en: "Oral use; second dose about 12 hours later (not earlier than 6 hours)." },
        frequency: { tr: "Günde 2 kez 2000 mg.", de: "Zweimal 2000 mg an einem Tag.", en: "2000 mg twice on one day." },
        duration: { tr: "Yalnızca 1 gün; daha uzun tedavi ek yarar göstermemiştir.", de: "Nur 1 Tag; eine längere Behandlung zeigte keinen zusätzlichen Nutzen.", en: "1 day only; longer treatment has shown no additional benefit." },
        cautions: { tr: "Doz kreatinin klirensine göre azaltılır. İmmünsüpresif erişkinde farklı şema geçerlidir (günde 2 kez 1000 mg, en az 5 gün).", de: "Dosis an die Kreatinin-Clearance anpassen. Bei Immunsupprimierten gilt ein anderes Schema (zweimal täglich 1000 mg, mindestens 5 Tage).", en: "Adjust dose according to creatinine clearance. A different regimen applies in immunocompromised patients (1000 mg twice daily for at least 5 days)." },
        refs: ["valaciclovir"]
      }],
      escalate: {
        tr: "İmmünsüpresif hastada ağır veya ilk enfeksiyonda tedavi 10 güne uzatılabilir; lezyonları yakından izle.[1]",
        de: "Bei Immunsupprimierten mit schwerer oder Erstinfektion kann eine Verlängerung auf 10 Tage nötig sein; Läsionen engmaschig beobachten.[1]",
        en: "In immunocompromised patients with severe or primary infection, extension to 10 days may be necessary; monitor lesions closely.[1]"
      },
      sources: ["valaciclovir"]
    },
    "1.43": {
      therapy: {
        tr: "Skabieste topikal permetrin %5 krem 2 aylıktan itibaren ruhsatlıdır.[1] Tanısı doğrulanmış skabieste oral ivermektin tek doz bir seçenektir.[2] Yakın temaslılar, özellikle aile ve partner, aynı dönemde değerlendirilip gerekirse tedavi edilmelidir.[1][2]",
        de: "Zur Skabiesbehandlung ist Permethrin 5 % Creme ab dem vollendeten 2. Lebensmonat zugelassen.[1] Bei gesicherter Skabies ist orales Ivermectin als Einmalgabe eine Option.[2] Enge Kontaktpersonen, vor allem Familie und Partner, sollen zeitnah untersucht und ggf. mitbehandelt werden.[1][2]",
        en: "For scabies treatment, permethrin 5% cream is authorised from 2 months of age.[1] In confirmed scabies, oral ivermectin as a single dose is an option.[2] Close contacts, especially family members and partners, should be examined promptly and treated if indicated.[1][2]"
      },
      prescriptions: [
        {
          substance: { tr: "Permetrin %5 (krem)", de: "Permethrin 5 % (Creme)", en: "Permethrin 5% (cream)" },
          product: "Permethrin 5 %",
          use: {
            tr: "Tüm vücuda ince ve eşit sür: boyun, ense, avuç içi ve ayak tabanları dahil; parmak ve ayak parmağı araları, tırnak altları, el bilekleri, dirsek içleri, koltuk altları, dış genital ve kalçalara özen göster. Erişkinde baş ve yüz lezyon yoksa atlanabilir; çocuklarda ve 65 yaş üstünde yüz, kulaklar ve saçlı deri de (göz ve ağız çevresi hariç). Miktar: 12 yaş üstü en fazla 30 g, 6–12 yaş en fazla 15 g, 2 ay–5 yaş en fazla 7,5 g (rehber değerler).",
            de: "Gleichmäßig dünn auf den ganzen Körper auftragen, inkl. Hals, Nacken, Handflächen und Fußsohlen; besonders Finger- und Zehenzwischenräume, unter den Nägeln, Handgelenke, Ellenbeugen, Achseln, äußeres Genitale und Gesäß. Bei Erwachsenen Kopf und Gesicht nur bei Befall; bei Kindern und über 65-Jährigen auch Gesicht, Ohren und Kopfhaut (Augen- und Mundumgebung aussparen). Menge: über 12 Jahre bis 30 g, 6–12 Jahre bis 15 g, 2 Monate–5 Jahre bis 7,5 g (Richtwerte).",
            en: "Apply evenly and thinly to the entire body, including the neck, nape, palms, and soles; pay particular attention to finger and toe webs, under the nails, wrists, antecubital fossae, axillae, external genitalia, and buttocks. In adults, include the head and face only if affected; in children and adults over 65 years, also treat the face, ears, and scalp (sparing the eye and mouth areas). Amount: over 12 years up to 30 g, 6–12 years up to 15 g, 2 months–5 years up to 7.5 g (guide values)."
          },
          frequency: { tr: "Tek uygulama; en az 8 saat (ör. gece boyunca) deride kalmalı, sonra yıkanır.", de: "Einmalige Anwendung; mindestens 8 Stunden einwirken lassen (z. B. über Nacht), danach abwaschen.", en: "Single application; leave on the skin for at least 8 hours (e.g. overnight), then wash off." },
          duration: { tr: "Genellikle tek uygulama yeterlidir; süren veya yeniden infestasyonda 14 gün sonra tekrar gerekebilir.", de: "In der Regel reicht eine Anwendung; bei andauerndem oder erneutem Befall kann eine Wiederholung nach 14 Tagen nötig sein.", en: "Usually a single application suffices; in persistent or recurrent infestation, a repeat application after 14 days may be necessary." },
          cautions: { tr: "Göz, mukoza ve açık yaralarla temas ettirme. Gebeliğin ilk üç ayında klinik olarak gerekmedikçe kaçınılır; ikinci ve üçüncü üç ayda düşünülebilir. 2–23 ay arası bebeklerde yakın hekim gözetimiyle.", de: "Kontakt mit Augen, Schleimhäuten und offenen Wunden vermeiden. Im ersten Trimenon nur bei klinischer Notwendigkeit; im zweiten und dritten Trimenon kann sie erwogen werden. Bei Kindern von 2 bis 23 Monaten unter engmaschiger ärztlicher Aufsicht.", en: "Avoid contact with eyes, mucous membranes, and open wounds. In the first trimester, use only if clinically necessary; it may be considered in the second and third trimesters. In infants aged 2 to 23 months, use under close medical supervision." },
          refs: ["infectoscab"]
        },
        {
          substance: { tr: "İvermektin 3 mg (tablet)", de: "Ivermectin 3 mg (Tabletten)", en: "Ivermectin 3 mg (tablets)" },
          product: "Ivermectin 3 mg",
          use: { tr: "Ağızdan, 200 µg/kg vücut ağırlığı.", de: "Zum Einnehmen, 200 µg/kg Körpergewicht.", en: "Oral use, 200 µg/kg body weight." },
          frequency: { tr: "Tek doz.", de: "Einmalgabe.", en: "Single dose." },
          duration: {
            tr: "Kesin iyileşme ancak 4 hafta sonra değerlendirilebilir; süren kaşıntı tek başına ikinci doz gerekçesi değildir. 2 hafta içinde ikinci doz yalnızca yeni özgül lezyon veya pozitif parazitolojik bulguda. Yaygın ve kabuklu skabieste 8–15 gün içinde ikinci doz ve/veya topikal tedavi gerekebilir.",
            de: "Von einer Abheilung ist erst 4 Wochen nach der Behandlung auszugehen; anhaltender Juckreiz allein rechtfertigt keine zweite Gabe. Zweite Dosis innerhalb von 2 Wochen nur bei neuen spezifischen Läsionen oder positivem parasitologischem Befund. Bei ausgedehnter und Krustenskabies kann eine zweite Dosis innerhalb von 8–15 Tagen und/oder eine topische Begleittherapie nötig sein.",
            en: "Cure can only be assessed 4 weeks after treatment; persistent pruritus alone does not justify a second dose. A second dose within 2 weeks is indicated only if new specific lesions appear or parasitological testing is positive. In extensive or crusted scabies, a second dose within 8–15 days and/or concomitant topical therapy may be necessary."
          },
          cautions: { tr: "15 kg altındaki çocuklarda güvenlilik kanıtlanmamıştır. Gebelikte yalnızca sıkı endikasyonla.", de: "Sicherheit bei Kindern unter 15 kg nicht erwiesen. In der Schwangerschaft nur nach strenger Indikationsstellung.", en: "Safety has not been established in children weighing less than 15 kg. Use in pregnancy only under strict indication." },
          refs: ["scabioral"]
        }
      ],
      escalate: {
        tr: "Kabuklu veya yaygın skabieste tedavi kombinasyonu ve tekrar dozu gerekebilir; yakın izle.[2] Giysi, yatak takımı ve havlular 4 gün boyunca her gün değiştirilip en az 60 °C’de yıkanmalıdır.[1]",
        de: "Bei Krusten- oder ausgedehnter Skabies können Kombination und Zweitgabe nötig sein; engmaschig kontrollieren.[2] Kleidung, Bettwäsche und Handtücher 4 Tage lang täglich wechseln und bei mindestens 60 °C waschen.[1]",
        en: "In crusted or extensive scabies, combination therapy and a repeat dose may be required; monitor closely.[2] Clothing, bed linen, and towels should be changed daily for 4 days and washed at at least 60 °C.[1]"
      },
      sources: ["infectoscab", "scabioral"]
    },
    "1.49": {
      therapy: {
        tr: "Kronik idiyopatik ürtikerin semptomatik tedavisinde ikinci kuşak antihistaminik setirizin ruhsatlıdır.[1]",
        de: "Zur symptomatischen Behandlung der chronischen idiopathischen Urtikaria ist das Antihistaminikum der zweiten Generation Cetirizin zugelassen.[1]",
        en: "For symptomatic treatment of chronic idiopathic urticaria, the second-generation antihistamine cetirizine is authorised.[1]"
      },
      prescriptions: [{
        substance: { tr: "Setirizin dihidroklorür 10 mg (tablet)", de: "Cetirizindihydrochlorid 10 mg (Filmtabletten)", en: "Cetirizine dihydrochloride 10 mg (film-coated tablets)" },
        product: "Cetirizin 10 mg",
        use: { tr: "Ağızdan. 6–12 yaş: günde 2 kez 5 mg (yarım tablet). 6 yaş altında tablet formu önerilmez.", de: "Zum Einnehmen. 6–12 Jahre: zweimal täglich 5 mg (eine halbe Tablette). Unter 6 Jahren ist die Tablettenform nicht empfohlen.", en: "Oral use. Ages 6–12 years: 5 mg twice daily (half a tablet). The tablet formulation is not recommended under 6 years of age." },
        frequency: { tr: "Erişkinde günde 1 kez 10 mg.", de: "Erwachsene einmal täglich 10 mg.", en: "Adults: 10 mg once daily." },
        duration: { tr: "Ürün bilgisi sabit bir süre vermez; yanıt ve gereksinime göre hekim belirler.", de: "Die Fachinformation nennt keine feste Dauer; Festlegung nach Ansprechen und Bedarf.", en: "The SmPC does not specify a fixed duration; determine according to response and need." },
        cautions: { tr: "Böbrek fonksiyonuna göre doz: eGFR 30–<60 günde 1 kez 5 mg; 15–<30 iki günde bir 5 mg; <15 (diyaliz) kontrendike. Gebelikte dikkatli kullan; anne sütüne geçer. Kesildiğinde kaşıntı ve ürtiker görülebilir.", de: "Dosis nach Nierenfunktion: eGFR 30–<60 einmal täglich 5 mg; 15–<30 alle 2 Tage 5 mg; <15 (dialysepflichtig) kontraindiziert. In der Schwangerschaft mit Vorsicht; geht in die Muttermilch über. Nach Absetzen können Pruritus und Urtikaria auftreten.", en: "Adjust dose for renal function: eGFR 30–<60: 5 mg once daily; 15–<30: 5 mg every 2 days; <15 (requiring dialysis): contraindicated. Use with caution in pregnancy; passes into breast milk. Pruritus and urticaria may occur after discontinuation." },
        refs: ["cetirizin"]
      }],
      escalate: {
        tr: "Standart dozla kontrol sağlanamayan kronik ürtikerde ileri basamak tedavi için değerlendir; doz artırımı ürün bilgisinin dışındadır.[1] Dil veya boğaz şişliği, nefes darlığında acil yönlendirme.",
        de: "Bei unzureichender Kontrolle unter Standarddosis weiterführende Therapie prüfen; eine Dosiserhöhung liegt außerhalb der Zulassung.[1] Bei Zungen- oder Rachenschwellung bzw. Atemnot Notfallversorgung.",
        en: "If control is inadequate on the standard dose, consider further-line therapy; dose escalation is outside the marketing authorisation.[1] Seek emergency care in case of tongue or throat swelling or shortness of breath."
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
