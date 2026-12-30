import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-007', status: review, kind: 'simulation',
  oberarzt: [
    t("Wie trennen Sie Auslöser und Ursache?", "Tetikleyici ile nedeni nasıl ayırırsınız?", "How would you distinguish trigger from cause?"),
    t("Welche Augenbeschwerden ändern die Dringlichkeit?", "Hangi göz yakınmaları aciliyeti değiştirir?", "Which eye symptoms change urgency?")
  ],
  teachBack: {
    prompt: t("Welche Zeitangaben sollte der Kollege noch einmal vergleichen?", "Asistan hangi iki olayın zamanını yeniden karşılaştırmalı?", "Which two events should your colleague put back in chronological order?"),
    flawedInference: t("Das Peeling erklärt auch die früheren Schübe.", "Önceki ataklar da peeling yüzündendir.", "The exfoliant accounts for the earlier episodes too.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei neuer Visusminderung?", "Yeni görme azalması olsaydı?", "What if vision declined?"),
    discussion: t("Eine Visusminderung erfordert rasche augenärztliche Abklärung. Die Ursache darf nicht vorschnell der Haut zugeschrieben werden.", "Görme azalması hızla göz hekimince değerlendirilmelidir. Nedeni peşinen deri hastalığına bağlanamaz.", "Reduced vision calls for prompt ophthalmic assessment. Its cause should not be assumed to be cutaneous.")
  },
  befund: t("Zentrofaziales Erythem mit Flush und Teleangiektasien. Abends Fremdkörpergefühl ohne berichtete Visusminderung.", "Sentrofasiyal eritem, kızarma atakları ve telenjiektaziler. Akşam gözde yabancı cisim hissi, tarif edilen görme kaybı yok.", "Central facial erythema, flushing and telangiectasia. Evening ocular grittiness without reported visual loss."),
  therapy: t("Welche Inhaltsstoffe werden nicht vertragen? Welche vereinfachte Pflege ist machbar? Wie kontrollieren Sie Haut und Augen getrennt?", "Hangi bileşenler tolere edilmiyor? Nasıl bir sade bakım sürdürülebilir? Deri ve göz yakınmaları ayrı ayrı nasıl izlenir?", "Which ingredients are poorly tolerated? What simpler routine is feasible? How will you review skin and eye symptoms separately?")
}
