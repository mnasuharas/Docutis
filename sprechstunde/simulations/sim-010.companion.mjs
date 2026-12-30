import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-010', status: review, kind: 'simulation',
  oberarzt: [
    t("Welche Befunde gehören an den Anfang der Übergabe?", "Devirde önce hangi bulguları aktarırsınız?", "Which findings should lead the handover?"),
    t("Wie kennzeichnen Sie den Verdacht ohne vorschnelle Allergiefestlegung?", "Alerjiyi kesinleştirmeden şüpheyi nasıl kaydedersiniz?", "How would you document suspicion without a definitive allergy label?")
  ],
  teachBack: {
    prompt: t("Wie korrigieren Sie diese Zuordnung, ohne die Einweisung aufzuhalten?", "Sevki geciktirmeden bu nedensellik yorumunu nasıl düzeltirsiniz?", "How would you challenge that attribution without delaying transfer?"),
    flawedInference: t("Das zuletzt eingenommene Mittel ist der Auslöser.", "Sorumlu olan son alınan ilaçtır.", "The last medicine taken must be responsible.")
  },
  whatIf: {
    hypothetical: t("Beide Mittel wären erst nach Ausschlagbeginn eingenommen worden.", "İki ilaca da döküntüden sonra başlanmış olsaydı?", "What if both drugs were started after rash onset?"),
    discussion: t("Dann erklären sie den Beginn nicht. Die Warnzeichen bleiben ein Notfall, frühere Expositionen sind zu erfragen.", "Bu ilaçlar başlangıcı açıklamaz. Aciliyet sürer, önceki maruziyetler sorgulanır.", "Neither would explain onset. The red flags remain an emergency and earlier exposures matter.")
  },
  befund: t("Progredientes schmerzhaftes Exanthem mit oralen Erosionen und konjunktivaler Rötung. Verdacht auf schwere Arzneimittelreaktion, dringliche Klinikeinweisung indiziert.", "İlerleyen ağrılı ekzantem, oral erozyonlar ve konjonktival hiperemi. Ciddi ilaç reaksiyonu şüphesiyle acil hastane sevki endike.", "Progressive painful eruption with oral erosions and conjunctival injection. Suspected severe drug reaction requiring emergency transfer."),
  therapy: t("Wie verhindert das Team eine versehentliche Reexposition? Wie prüfen Sie das Verständnis der Warnhinweise und organisieren später die allergologische Abklärung?", "Ekip kazara yeniden maruziyeti nasıl önler? Uyarıların anlaşıldığını nasıl kontrol eder, sonrasında alerji değerlendirmesini nasıl düzenlersiniz?", "How would the team prevent inadvertent re-exposure, check understanding of warnings and arrange subsequent allergy assessment?")
}
