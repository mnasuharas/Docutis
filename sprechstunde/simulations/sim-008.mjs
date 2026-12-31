import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-008', skill: 'morphology', delayDays: 2,
  complaint: t("Mein großer Zehennagel wird immer dicker.", "Ayak başparmağımdaki tırnak giderek kalınlaşıyor.", "My big toenail keeps getting thicker."),
  history: [
    [t("Welche Schuhe tragen Sie beruflich?", "İşte nasıl ayakkabı giyiyorsunuz?", "What footwear do you use at work?"),
     t("Seit einem Jahr Sicherheitsschuhe. Rechts drücken sie.", "Bir yıldır iş ayakkabısı giyiyorum. Sağ taraf sıkıyor.", "Safety boots for a year. The right one pinches.")],
    [t("Was fiel Ihnen zuerst auf?", "İlk neyi fark ettiniz?", "What did you first notice?"),
     t("Vor einem halben Jahr wurde eine Ecke gelb.", "Altı ay önce bir köşesi sarardı.", "One corner turned yellow six months ago.")],
    [t("Gibt es Beschwerden zwischen den Zehen?", "Parmak aralarında yakınma var mı?", "Any symptoms between the toes?"),
     t("Manchmal juckt es nach der Schicht.", "Vardiya sonrası bazen kaşınıyor.", "Sometimes it itches after work.")]
  ],
  exam: t("Rechts distal-laterale Onycholyse der Großzehe mit gelblicher subungualer Hyperkeratose. Interdigital feine Schuppung.", "Sağ ayak başparmağında distal lateral onikoliz ve sarımsı subungual hiperkeratoz. Parmak aralarında ince skuam.", "Distal lateral onycholysis and yellowish subungual hyperkeratosis of the right great toenail. Fine interdigital scale."),
  actions: [
    t("Druckstellen und Schuhpassform prüfen", "Bası noktalarını ve ayakkabı uyumunu incele", "Check pressure points and boot fit"),
    t("Material vom Nagel zur Mykologie gewinnen", "Mikoloji için tırnaktan örnek al", "Collect a nail sample for mycology"),
    t("Übrige Nägel und Fußhaut untersuchen", "Diğer tırnakları ve ayak derisini incele", "Examine remaining nails and foot skin")
  ],
  reasons: [
    ['history', t("Dauernder Druck könnte mitwirken.", "Sürekli bası katkıda bulunabilir.", "Repeated pressure could contribute.")],
    ['differential', t("Ähnliche Nagelbilder haben verschiedene Ursachen.", "Benzer tırnak görünümlerinin farklı nedenleri var.", "Different causes produce similar nail changes.")],
    ['followup', t("Die Ausdehnung ist für die Kontrolle wichtig.", "Tutulum düzeyi izlem açısından önemli.", "Extent matters for later comparison.")]
  ],
  feedback: t("Was wissen Sie über den Nagel selbst und was nur über seine Umgebung?", "Tırnağın kendisiyle ilgili ne biliyorsunuz, çevresiyle ilgili ne biliyorsunuz?", "Which clues concern the nail itself and which concern surrounding skin?"),
  result: t("Eine Onychomykose ist möglich. Druckschäden und Nagelpsoriasis können ähnlich aussehen. Schuppung am Fuß stützt den Verdacht, belegt aber keinen Nagelbefall. Vor einer antimykotischen Therapie sollte der Erreger am Nagel nachgewiesen werden, vor Tabletten ist das zwingend. Eine antimykotische Vorbehandlung kann die Kultur falsch negativ machen, danach wurde noch nicht gefragt.", "Onikomikoz olasıdır. Basıya bağlı hasar ve tırnak psoriazisi benzer görünebilir. Ayaktaki skuam şüpheyi artırır ama tırnak tutulumunu kanıtlamaz. Antifungal tedaviden önce etkenin tırnakta gösterilmesi önerilir, tablet tedavisinden önce ise zorunludur. Önceden kullanılan antifungal kültürü yanlış negatif yapabilir, bu henüz sorulmadı.", "Onychomycosis is possible. Pressure damage and nail psoriasis can look similar. Foot scale adds suspicion but does not prove nail infection. The organism should be demonstrated in the nail before antifungal treatment, and must be before tablets. Previous antifungal use can make culture falsely negative and has not been asked about yet."),
  sources: [
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-003k_S1_Onychomykose_2022-09_1.pdf",
    "https://www.cdc.gov/ringworm/hcp/clinical-overview/index.html",
    "https://www.cdc.gov/ringworm/treatment/index.html",
    "https://pubmed.ncbi.nlm.nih.gov/26667504/"
  ]
})
