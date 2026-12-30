import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-012', skill: 'safety', delayDays: 1,
  complaint: t("Unsere Tochter hat Schuppen und an einer Stelle kürzere Haare.", "Kızımızın başı kepekleniyor, bir yerde saçları kısaldı.", "Our daughter has flakes and a patch of shorter hair."),
  history: [
    [t("Wie alt ist sie und seit wann fällt das auf?", "Kaç yaşında, ne zamandır fark ediyorsunuz?", "How old is she and when did you notice it?"),
     t("Acht. Die Stelle wird seit vier Wochen größer.", "Sekiz yaşında. Alan dört haftadır büyüyor.", "Eight. The patch has spread over four weeks.")],
    [t("Tut die Stelle weh oder nässt sie?", "O bölgede ağrı ya da akıntı var mı?", "Is the patch sore or weeping?"),
     t("Sie kratzt sich, Schmerzen hat sie keine. Es ist trocken.", "Kaşıyor ama ağrısı yok. Kuru.", "She scratches but it doesn’t hurt. It’s dry.")],
    [t("Gibt es Tierkontakte oder ähnliche Fälle?", "Hayvan teması ya da benzer yakınması olan biri var mı?", "Any animal contact or similar cases?"),
     t("Sie spielt oft mit Nachbars Katze. Ähnliche Fälle kenne ich nicht.", "Komşunun kedisiyle sık oynuyor. Çevrede benzer şikâyet duymadım.", "She often plays with the neighbour’s cat. No similar cases that I know of.")]
  ],
  exam: t("Parietal schuppendes Erythem mit umschriebener Ausdünnung und kurz abgebrochenen Haaren. Keine druckdolente Schwellung.", "Parietal bölgede skuamlı eritem, sınırlı seyrelme ve kısa kırık saçlar. Hassas şişlik yok.", "Scaly parietal erythema with focal thinning and short broken hairs. No tender swelling."),
  actions: [
    t("Haarschäfte trichoskopisch beurteilen", "Saç tellerini trikoskopiyle incele", "Inspect hair shafts with trichoscopy"),
    t("Weitere Befallsstellen und Kontakte erfassen", "Diğer tutulum alanlarını ve temasları araştır", "Check other sites and relevant contacts"),
    t("Haare und Schuppen mykologisch untersuchen", "Saç ve skuamdan mikolojik inceleme iste", "Arrange mycology of hairs and scales")
  ],
  reasons: [
    ['morphology', t("Haarbruch grenzt die Ursachen ein.", "Saç kırılması olasılıkları daraltıyor.", "Breakage narrows the possibilities.")],
    ['history', t("Mögliche Kontakte sind noch unklar.", "Olası temaslar henüz net değil.", "Possible contacts are still unclear.")],
    ['followup', t("Ein Laborbefund könnte die weitere Planung ändern.", "Laboratuvar sonucu sonraki planı değiştirebilir.", "A laboratory result could change the plan.")]
  ],
  feedback: t("Welcher Teil des Befunds würde bei einer reinen Beschreibung der Schuppen fehlen?", "Yalnızca kepeği tarif etmek hangi bulguyu eksik bırakır?", "What would be missed by describing the scale alone?"),
  result: t("Haarbruch und fokale Ausdünnung mit Schuppung sprechen für eine mögliche Tinea capitis. Seborrhoisches Ekzem und Psoriasis können ebenfalls schuppen. Eine Alopecia areata schuppt meist nicht. Tierkontakt belegt keine Übertragung. Mikroskopie sowie Kultur oder PCR klären den Verdacht, der Erreger bestimmt die Wahl des Mittels.", "Saç kırılması ve skuamla birlikte sınırlı seyrelme tinea kapitisi düşündürür. Seboreik dermatit ve psoriazis de skuam yapabilir. Alopesi areata genellikle skuam yapmaz. Hayvan teması bulaşı kanıtlamaz. Mikroskopi ile kültür veya PCR şüpheyi netleştirir, ilaç seçimini etken belirler.", "Broken hairs and focal thinning with scale raise suspicion of tinea capitis. Seborrhoeic dermatitis and psoriasis can also scale. Alopecia areata usually does not. Animal contact does not prove transmission. Microscopy with culture or PCR clarifies the suspicion, and the organism determines the choice of drug."),
  sources: [
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-033l_S1_Tinea_capitis_2026-01-komprimiert.pdf",
    "https://www.cdc.gov/ringworm/hcp/clinical-overview/index.html"
  ]
})
