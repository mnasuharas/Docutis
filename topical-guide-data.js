/* Docutis Topical Therapy & Corticosteroid Practical Guide (TR / DE / EN).
   Educational draft; INN names only. Lazy-loaded with the Reference screen. */
(function (root) {
  "use strict";
  const L = (en, tr, de) => ({ en, tr, de });

  const data = {
    disclaimer: L(
      "Educational draft for clinicians and trainees. It is not a prescription, not a substitute for the current guideline or product information, and not clinician-reviewed. Confirm potency class, licensed age, site and duration before use.",
      "Klinisyenler ve eğitim alanlar için eğitim taslağıdır. Reçete, güncel kılavuz veya ürün bilgisinin yerini tutmaz; hekim incelemesinden geçmemiştir. Kullanmadan önce etki sınıfını, ruhsat yaşını, bölgeyi ve süreyi doğrulayın.",
      "Lehrentwurf für Ärztinnen, Ärzte und Lernende. Ersetzt weder eine Verordnung noch die aktuelle Leitlinie oder Fachinformation und ist nicht ärztlich geprüft. Wirkstärke, zugelassenes Alter, Lokalisation und Dauer vor der Anwendung prüfen."
    ),
    sources: [
      { id: 1, citation: "S3-Leitlinie Atopische Dermatitis (AWMF-Registernr. 013-027), Version 4.8, Stand 2026. https://register.awmf.org/de/leitlinien/detail/013-027", url: "https://register.awmf.org/de/leitlinien/detail/013-027" },
      { id: 2, citation: "S3-Leitlinie Therapie der Psoriasis vulgaris (AWMF-Registernr. 013-001), Version 8.2, Stand 2025. https://register.awmf.org/de/leitlinien/detail/013-001", url: "https://register.awmf.org/de/leitlinien/detail/013-001" },
      { id: 3, citation: "Niedner R. Glukokortikosteroide in der Dermatologie: Kontrollierter Einsatz erforderlich. Dtsch Arztebl. 1996;93:A-2868–A-2872.", url: "https://www.aerzteblatt.de/archiv/glukokortikosteroide-in-der-dermatologie-kontrollierter-einsatz-erforderlich-fd7326a4-a3a9-4b56-941e-a0c50553ca74" },
      { id: 4, citation: "Long CC, Finlay AY. The finger-tip unit—a new practical measure. Clin Exp Dermatol. 1991;16(6):444–447.", url: "https://doi.org/10.1111/j.1365-2230.1991.tb01232.x" },
      { id: 5, citation: "Long CC, Mills CM, Finlay AY. A practical guide to topical therapy in children. Br J Dermatol. 1998;138(2):293–296.", url: "https://doi.org/10.1046/j.1365-2133.1998.02077.x" },
      { id: 6, citation: "Oakley A. Fingertip unit. DermNet NZ, reviewed 2023.", url: "https://dermnetnz.org/topics/fingertip-unit" },
      { id: 7, citation: "Wollenberg A, Barbarot S, Bieber T, et al. Consensus-based European guidelines for treatment of atopic eczema (atopic dermatitis) in adults and children. J Eur Acad Dermatol Venereol. 2018;32(5):657–682.", url: "https://doi.org/10.1111/jdv.14891" }
    ],
    sections: [
      {
        id: "classes",
        title: L("Niedner potency classes I–IV", "Niedner etki sınıfları I–IV", "Niedner-Wirkstärkeklassen I–IV"),
        intro: L(
          "German practice groups topical glucocorticosteroids into four Niedner classes. Potency depends on the INN, concentration and vehicle. The lists below give representative INN names only.",
          "Almanya pratiğinde topikal glukokortikosteroidler dört Niedner sınıfına ayrılır. Etki; INN, konsantrasyon ve taşıyıcıya bağlıdır. Aşağıdaki listeler yalnızca örnek INN adlarını verir.",
          "In der deutschen Praxis werden topische Glukokortikosteroide in vier Niedner-Klassen eingeteilt. Die Wirkstärke hängt von INN, Konzentration und Grundlage ab. Die Listen nennen nur beispielhafte INN-Namen."
        ),
        sourceIds: [3, 1],
        classes: [
          { id: "I", label: L("Class I — mild", "Sınıf I — zayıf", "Klasse I — schwach"), inns: ["hydrocortisone", "hydrocortisone acetate", "prednisolone"], use: L("Mild facial or flexural eczema; short courses on thin skin.", "Hafif yüz veya kıvrım ekzeması; ince deride kısa süreli.", "Leichte Gesichts- oder Beugenekzeme; kurze Anwendung an dünner Haut.") },
          { id: "II", label: L("Class II — moderate", "Sınıf II — orta", "Klasse II — mittelstark"), inns: ["hydrocortisone butyrate", "prednicarbate", "methylprednisolone aceponate", "triamcinolone acetonide"], use: L("Usual first anti-inflammatory step for atopic dermatitis on the trunk and limbs; selected agents have a favourable benefit–risk profile.", "Gövde ve ekstremitede atopik dermatit için olağan ilk antienflamatuvar basamak; seçilmiş maddelerin yarar-risk oranı daha elverişlidir.", "Üblicher erster antiinflammatorischer Schritt bei atopischer Dermatitis an Stamm und Extremitäten; ausgewählte Stoffe haben ein günstiges Nutzen-Risiko-Profil.") },
          { id: "III", label: L("Class III — potent", "Sınıf III — güçlü", "Klasse III — stark"), inns: ["betamethasone valerate", "betamethasone dipropionate", "mometasone furoate", "fluticasone propionate"], use: L("Thicker plaques, including limited plaque psoriasis; avoid prolonged use on face, folds and in young children.", "Kalın plaklar, sınırlı plak psoriazis dahil; yüzde, kıvrımlarda ve küçük çocuklarda uzun süreli kullanımdan kaçının.", "Dickere Plaques, einschließlich begrenzter Plaque-Psoriasis; längere Anwendung im Gesicht, in Falten und bei kleinen Kindern vermeiden.") },
          { id: "IV", label: L("Class IV — very potent", "Sınıf IV — çok güçlü", "Klasse IV — sehr stark"), inns: ["clobetasol propionate"], use: L("Short, specialist-supervised courses on thick palmoplantar or lichenified plaques. Not for the face or folds.", "Kalın palmoplantar veya likenifiye plaklarda kısa, uzman gözetimli kürler. Yüz ve kıvrımlar için uygun değildir.", "Kurze, fachärztlich überwachte Anwendungen an dicken palmoplantaren oder lichenifizierten Plaques. Nicht für Gesicht oder Falten.") }
        ]
      },
      {
        id: "vehicle",
        title: L("Vehicle selection", "Taşıyıcı seçimi", "Grundlagenwahl"),
        intro: L(
          "Match the vehicle to acuity and body site. Acute weeping skin prefers a less occlusive base; chronic lichenified skin prefers a lipid-rich ointment. Scalp and folds need vehicles that stay in place without heavy occlusion.",
          "Taşıyıcıyı akutluğa ve vücut bölgesine göre seçin. Akut sulantılı deri daha az oklüzif bir baz ister; kronik likenifiye deri lipid zengin merhem ister. Saçlı deri ve kıvrımlar, ağır oklüzyon olmadan yerinde kalan taşıyıcı ister.",
          "Die Grundlage an Akuität und Körperstelle anpassen. Akut nässende Haut bevorzugt eine weniger okklusive Basis; chronisch lichenifizierte Haut eine lipidreiche Salbe. Kopfhaut und Falten brauchen Grundlagen, die ohne starke Okklusion haften."
        ),
        sourceIds: [1, 7],
        rows: [
          { site: L("Acute weeping or crusted eczema", "Akut sulantılı veya krutlu ekzema", "Akut nässendes oder krustiges Ekzem"), vehicle: L("Lotion, cream or solution; avoid ointment occlusion", "Losyon, krem veya çözelti; merhem oklüzyonundan kaçının", "Lotion, Creme oder Lösung; Salbenokklusion vermeiden") },
          { site: L("Chronic dry or lichenified plaques", "Kronik kuru veya likenifiye plaklar", "Chronisch trockene oder lichenifizierte Plaques"), vehicle: L("Ointment", "Merhem", "Salbe") },
          { site: L("Scalp", "Saçlı deri", "Kopfhaut"), vehicle: L("Solution, gel, foam or lotion", "Çözelti, jel, köpük veya losyon", "Lösung, Gel, Schaum oder Lotion") },
          { site: L("Intertriginous or genital skin", "İntertriginöz veya genital deri", "Intertriginöse oder genitale Haut"), vehicle: L("Cream; short course of a mild or moderate agent", "Krem; zayıf veya orta etkili kısa kür", "Creme; kurze Anwendung eines schwachen oder mittelstarken Stoffes") },
          { site: L("Face and eyelids", "Yüz ve göz kapakları", "Gesicht und Lider"), vehicle: L("Cream; class I–II only and only for a few days if a corticosteroid is used", "Krem; kortikosteroid kullanılacaksa yalnızca sınıf I–II ve birkaç gün", "Creme; bei Glukokortikosteroid nur Klasse I–II und nur wenige Tage") }
        ]
      },
      {
        id: "ftu",
        title: L("Fingertip-unit dosing", "Parmak ucu ünitesi dozlaması", "Dosierung nach Finger-Tip-Unit"),
        intro: L(
          "One fingertip unit (FTU) is the amount squeezed from a 5 mm nozzle from the distal crease to the tip of an adult index finger. The atopic dermatitis guideline gives about 0.5 g per FTU, enough for two adult palms. Adult male FTU is about 0.5 g and adult female FTU about 0.4 g. For children, measure an adult FTU and use the age-band chart.",
          "Bir parmak ucu ünitesi (FTU), 5 mm ağızlı tüpten yetişkin işaret parmağının distal kıvrımından ucuna kadar sıkılan miktardır. Atopik dermatit kılavuzu FTU başına yaklaşık 0,5 g verir; bu, iki yetişkin avuç içi için yeterlidir. Yetişkin erkek FTU yaklaşık 0,5 g, yetişkin kadın FTU yaklaşık 0,4 g’dır. Çocuklarda yetişkin FTU ölçülür ve yaş tablosu kullanılır.",
          "Eine Finger-Tip-Unit (FTU) ist die Menge aus einer 5-mm-Tube vom distalen Gelenk bis zur Spitze des erwachsenen Zeigefingers. Die Leitlinie zur atopischen Dermatitis nennt etwa 0,5 g je FTU, ausreichend für zwei Erwachsenenhandflächen. Die FTU eines erwachsenen Mannes entspricht etwa 0,5 g, die einer erwachsenen Frau etwa 0,4 g. Bei Kindern eine Erwachsenen-FTU abmessen und die Alterstabelle verwenden."
        ),
        sourceIds: [1, 4, 5, 6]
      },
      {
        id: "safety",
        title: L("Special zones and safety rules", "Özel bölgeler ve güvenlik kuralları", "Problemzonen und Sicherheitsregeln"),
        intro: L(
          "Sensitive sites, children, pregnancy and signs of corticosteroid harm change class, duration and follow-up. These points summarise guideline cautions; they do not replace individual assessment.",
          "Hassas bölgeler, çocuklar, gebelik ve kortikosteroid zarar belirtileri sınıfı, süreyi ve izlemi değiştirir. Bu maddeler kılavuz uyarılarını özetler; bireysel değerlendirmenin yerini tutmaz.",
          "Empfindliche Areale, Kinder, Schwangerschaft und Zeichen einer Glukokortikosteroid-Schädigung ändern Klasse, Dauer und Kontrolle. Die Punkte fassen Leitlinienhinweise zusammen und ersetzen keine individuelle Beurteilung."
        ),
        sourceIds: [1, 2, 7],
        items: [
          { title: L("Face and eyelids", "Yüz ve göz kapakları", "Gesicht und Lider"), text: L("If a topical corticosteroid is used on the face or eyelids, keep to class I–II and a few days. Calcineurin inhibitors are preferred for longer anti-inflammatory treatment of problem areas. Watch for steroid rosacea, perioral dermatitis and a corticosteroid withdrawal pattern.", "Yüz veya göz kapaklarında topikal kortikosteroid kullanılacaksa sınıf I–II ve birkaç gün ile sınırlayın. Sorunlu bölgelerde daha uzun antienflamatuvar tedavi için kalsinörin inhibitörleri tercih edilir. Steroid rozasea, perioral dermatit ve kortikosteroid kesilme tablosuna dikkat edin.", "Wird im Gesicht oder an den Lidern ein topisches Glukokortikosteroid eingesetzt, Klasse I–II und wenige Tage einhalten. Für längere antiinflammatorische Behandlung von Problemarealen werden Calcineurininhibitoren bevorzugt. Auf Steroidrosazea, periorale Dermatitis und ein Absetzsyndrom achten."), sourceIds: [1] },
          { title: L("Folds, genitals, children", "Kıvrımlar, genital bölge, çocuklar", "Falten, Genitale, Kinder"), text: L("Thin and occluded skin absorbs more. Prefer class I–II, short courses, and avoid class IV. In children, match potency to age, site and licensed use; class III–IV is exceptional.", "İnce ve oklüde deri daha fazla emer. Sınıf I–II, kısa kür tercih edin; sınıf IV’ten kaçının. Çocuklarda etkiyi yaşa, bölgeye ve ruhsata göre seçin; sınıf III–IV istisnadır.", "Dünne und okkludierte Haut resorbiert stärker. Klasse I–II und kurze Anwendungen bevorzugen; Klasse IV meiden. Bei Kindern Wirkstärke an Alter, Lokalisation und Zulassung anpassen; Klasse III–IV ist die Ausnahme."), sourceIds: [1, 7] },
          { title: L("Pregnancy and lactation", "Gebelik ve emzirme", "Schwangerschaft und Stillzeit"), text: L("The atopic dermatitis guideline supports reactive or proactive class II–III topical corticosteroids in pregnancy, with caution on large areas and on breast or thigh skin because of striae. Very potent agents and long courses need specialist review. Agents with a favourable benefit–risk profile named in the guideline include prednicarbate, mometasone furoate and methylprednisolone aceponate. Fluticasone propionate is noted as not metabolised by the placenta.", "Atopik dermatit kılavuzu gebelikte reaktif veya proaktif sınıf II–III topikal kortikosteroidleri destekler; geniş alanlarda ve meme veya uyluk derisinde stria riski nedeniyle dikkat ister. Çok güçlü ajanlar ve uzun kürler uzman değerlendirmesi gerektirir. Kılavuzda yarar-risk oranı elverişli anılan maddeler prednikarbat, mometazon furoat ve metilprednizolon aseponattır. Flutikazon propiyonatın plasentada metabolize edilmediği belirtilir.", "Die Leitlinie zur atopischen Dermatitis unterstützt reaktive oder proaktive topische Glukokortikosteroide der Klasse II–III in der Schwangerschaft, mit Vorsicht an großen Flächen sowie an Brust- und Oberschenkelhaut wegen Striae. Sehr starke Stoffe und lange Anwendungen brauchen fachärztliche Prüfung. Als Stoffe mit günstigem Nutzen-Risiko-Profil nennt die Leitlinie Prednicarbat, Mometasonfuroat und Methylprednisolonaceponat. Fluticasonpropionat wird als plazentar nicht metabolisiert genannt."), sourceIds: [1] },
          { title: L("Harm red flags", "Zarar kırmızı bayrakları", "Warnzeichen einer Schädigung"), text: L("Stop and reassess if atrophy, striae, telangiectasia, purpura, tachyphylaxis, steroid rosacea, perioral dermatitis or suspected withdrawal dermatitis appear. Unexpected spread or pustules raise infection, including tinea incognito after unsupervised corticosteroid use.", "Atrofi, stria, telenjiektazi, purpura, taşiflaksi, steroid rozasea, perioral dermatit veya kuşkulu kesilme dermatiti görülürse durun ve yeniden değerlendirin. Beklenmedik yayılım veya püstüller, denetimsiz kortikosteroid sonrası tinea inkognito dahil enfeksiyonu düşündürür.", "Bei Atrophie, Striae, Teleangiektasien, Purpura, Tachyphylaxie, Steroidrosazea, perioraler Dermatitis oder vermuteter Absetzdermatitis pausieren und neu bewerten. Unerwartete Ausbreitung oder Pusteln sprechen für eine Infektion, einschließlich Tinea incognito nach unkontrollierter Glukokortikosteroid-Anwendung."), sourceIds: [1, 2] },
          { title: L("Proactive and tapering therapy", "Proaktif ve azaltarak tedavi", "Proaktive Therapie und Ausschleichen"), text: L("After a flare is controlled, atopic dermatitis guidance supports proactive twice-weekly anti-inflammatory treatment of previously involved sites plus daily emollients. Plaque psoriasis likewise uses topical corticosteroids as a core local option, with step-up when special sites or inadequate response require it. Do not stop a potent course abruptly on widespread disease without a planned step-down.", "Alevlenme kontrol edildikten sonra atopik dermatit kılavuzu, daha önce tutulan bölgelere haftada iki kez proaktif antienflamatuvar tedavi ve günlük emoliyan önerir. Plak psoriaziste de topikal kortikosteroidler temel lokal seçenektir; özel bölgeler veya yetersiz yanıt basamak yükseltmeyi gerektirir. Yaygın hastalıkta güçlü bir kürü plansız birden kesmeyin.", "Nach Kontrolle eines Schubs unterstützt die Leitlinie zur atopischen Dermatitis eine proaktive zweimal wöchentliche antiinflammatorische Behandlung zuvor betroffener Areale plus tägliche Emollienzien. Auch bei Plaque-Psoriasis sind topische Glukokortikosteroide eine zentrale Lokaloption, mit Eskalation bei Speziallokalisationen oder unzureichendem Ansprechen. Eine starke Anwendung bei ausgedehnter Erkrankung nicht abrupt ohne geplanten Abbau beenden."), sourceIds: [1, 2] }
        ]
      }
    ]
  };

  const FTU = {
    gramsPerFtu: { adultMale: 0.5, adultFemale: 0.4, child: 0.5 },
    bands: {
      adult: {
        faceNeck: 2.5, trunkFront: 7, trunkBack: 7,
        arm: 3, hand: 1, leg: 6, foot: 2
      },
      "6-10y": {
        faceNeck: 2, trunkFront: 3.5, trunkBack: 5,
        armHand: 2.5, legFoot: 4.5
      },
      "3-5y": {
        faceNeck: 1.5, trunkFront: 3, trunkBack: 3.5,
        armHand: 2, legFoot: 2
      },
      "1-2y": {
        faceNeck: 1.5, trunkFront: 2, trunkBack: 3,
        armHand: 1.5, legFoot: 2
      },
      "3-6m": {
        faceNeck: 1, trunkFront: 1, trunkBack: 1.5,
        armHand: 1, legFoot: 1.5
      }
    }
  };

  function gramsPerFtu(ageBand, sex) {
    if (ageBand === "adult") return sex === "female" ? FTU.gramsPerFtu.adultFemale : FTU.gramsPerFtu.adultMale;
    return FTU.gramsPerFtu.child;
  }

  function calculateFtu(input) {
    const ageBand = input && input.ageBand;
    const chart = FTU.bands[ageBand];
    if (!chart) throw new Error("Unknown age band");
    const applicationsPerDay = Number(input.applicationsPerDay);
    const days = Number(input.days);
    if (!(applicationsPerDay > 0) || !(days > 0)) throw new Error("Applications and days must be positive");
    const areas = Array.isArray(input.areas) ? input.areas : [];
    let ftu = 0;
    for (const area of areas) {
      const key = area && area.id;
      const count = Number(area && area.count == null ? 1 : area.count);
      if (!key || !(count > 0) || chart[key] == null) throw new Error("Unknown body area");
      ftu += chart[key] * count;
    }
    const per = gramsPerFtu(ageBand, input.sex);
    const grams = Math.round(ftu * per * applicationsPerDay * days * 10) / 10;
    return { ftu: Math.round(ftu * 10) / 10, gramsPerFtu: per, grams };
  }

  root.DOCUTIS_TOPICAL_GUIDE = data;
  root.DOCUTIS_TOPICAL_FTU = { chart: FTU, calculate: calculateFtu, gramsPerFtu };
})(typeof window !== "undefined" ? window : globalThis);
