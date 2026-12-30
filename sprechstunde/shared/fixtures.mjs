import { review, validatePack, viewFor } from './contract.mjs'

const t = (de, tr, en) => ({ de, tr, en })
const draft = {
  version: 1, kind: 'fixture', status: review,
  history: [
    { id: 'q01', question: t('Seit wann?', 'Ne zamandır?', 'Since when?'),
      answer: t('Seit letzter Woche.', 'Geçen haftadan beri.', 'Since last week.') },
    { id: 'q02', question: t('Was möchten Sie klären?', 'Neyi öğrenmek istiyorsunuz?', 'What would you like to clarify?'),
      answer: t('Wie es weitergeht.', 'Bundan sonra ne olacağını.', 'What happens next.') }
  ],
  exam: t('Übungsansicht ohne Foto.', 'Fotoğrafsız alıştırma ekranı.', 'Practice view without a photograph.'),
  actions: [
    { id: 'a01', label: t('Rückfrage stellen', 'Ek soru sor', 'Ask another question') },
    { id: 'a02', label: t('Verlauf besprechen', 'Seyri konuş', 'Discuss the course') }
  ],
  reasons: [
    { id: 'r01', label: t('Zeitangabe fehlt', 'Zaman bilgisi eksik', 'Timing unclear'), nextSkill: 'history' },
    { id: 'r02', label: t('Nächster Schritt offen', 'Sonraki adım belirsiz', 'Next step unclear'), nextSkill: 'followup' }
  ],
  feedback: t('Welche Information fehlt?', 'Hangi bilgi eksik?', 'Which information is missing?'),
  result: t('Übung beendet.', 'Alıştırma tamamlandı.', 'Practice complete.'),
  delayDays: 2, sources: []
}

export const fixtures = validatePack([
  { ...structuredClone(draft), id: 'fx-001', skill: 'communication',
    complaint: t('Erstgespräch', 'İlk görüşme', 'First visit') },
  { ...structuredClone(draft), id: 'fx-002', skill: 'history',
    complaint: t('Rückfrage zum Verlauf', 'Seyir hakkında ek soru', 'Question about timing') },
  { ...structuredClone(draft), id: 'fx-003', skill: 'followup',
    complaint: t('Kontrolltermin', 'Kontrol randevusu', 'Follow-up appointment') }
])

export function preview(stage = 'history', lang = 'de') {
  const decision = ['pending', 'revealed'].includes(stage)
    ? { action: 'a02', reason: 'r02', confidence: 'medium' } : null
  return viewFor(fixtures[0], { id: 'fx-001', stage, asked: ['q01'], decision }, lang)
}
