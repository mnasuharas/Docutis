import { review, validatePack, version, viewFor } from './contract.mjs'

// Neutral text without clinical content, for engine and interface checks.
const t = (de, tr, en) => ({ de, tr, en })
const s = (de, tr, en) => ({ text: t(de, tr, en), basis: 'interpretation', refs: [] })
const why = s('Begründung zur Übung', 'Alıştırma gerekçesi', 'Practice rationale')
const option = (id, de, tr, en, grade, rest = {}) => ({ id, label: t(de, tr, en), grade, why, ...rest })
const draft = {
  version, kind: 'fixture', status: review, level: 'foundation', urgent: false, speaker: 'patient',
  patient: { who: t('Erwachsene Person', 'Erişkin', 'Adult'), visit: t('Übung', 'Alıştırma', 'Practice') },
  history: [
    { id: 'q01', topic: 'onset', question: t('Seit wann?', 'Ne zamandır?', 'Since when?'), answer: t('Seit letzter Woche.', 'Geçen haftadan beri.', 'Since last week.'),
      note: { kind: 'positive', text: t('Beginn letzte Woche', 'Başlangıç geçen hafta', 'Onset last week') }, weight: 'key', why },
    { id: 'q02', topic: 'medication', question: t('Was nehmen Sie?', 'Ne kullanıyorsunuz?', 'What do you take?'), answer: t('Ich habe die Packung dabei.', 'Kutusu yanımda.', 'I have the box with me.'),
      note: { kind: 'neutral', text: t('Packung liegt vor', 'Kutusu mevcut', 'Box available') }, weight: 'useful', med: 'm01' },
    { id: 'q03', topic: 'adherence', question: t('Wie oft genau?', 'Tam olarak ne sıklıkta?', 'How often exactly?'), answer: t('Selten.', 'Nadiren.', 'Rarely.'),
      note: { kind: 'negative', text: t('Selten verwendet', 'Nadiren kullanılmış', 'Rarely used'), conflicts: ['q02'] }, weight: 'safety', why, after: { asked: ['q02'] } }
  ],
  meds: [{ id: 'm01', name: t('Übungspräparat', 'Alıştırma ürünü', 'Practice product'), basis: 'interpretation', refs: [], rows: [
    { aspect: 'ingredient', value: t('Wirkstoff Muster', 'Örnek etken madde', 'Sample ingredient'), from: null },
    { aspect: 'use', value: t('Selten verwendet', 'Nadiren kullanılmış', 'Rarely used'), from: 'q03' }] }],
  exam: [
    { id: 'e01', label: t('Haut ansehen', 'Deriye bak', 'Look at the skin'), findings: [{ aspect: 'primary', kind: 'positive', text: t('Übungsbefund', 'Alıştırma bulgusu', 'Practice finding') }], weight: 'key', why },
    { id: 'e02', label: t('Nägel ansehen', 'Tırnaklara bak', 'Look at the nails'), findings: [{ aspect: 'nails', kind: 'negative', text: t('Nägel unauffällig', 'Tırnaklar olağan', 'Nails unremarkable') }], weight: 'background' }
  ],
  tests: [
    { id: 'i01', label: t('Probe einsenden', 'Örnek gönder', 'Send a sample'), timing: 'later', result: { kind: 'negative', text: t('Probe ohne Befund', 'Örnekte bulgu yok', 'Sample without findings') }, grade: 'supported', why },
    { id: 'i02', label: t('Weitere Probe', 'Ek örnek', 'Further sample'), timing: 'now', result: { kind: 'neutral', text: t('Kein Zusatznutzen', 'Ek yarar yok', 'No added value') }, grade: 'unnecessary', why }
  ],
  steps: [
    { id: 'd01', kind: 'differential', visit: 1, prompt: t('Was ist am ehesten?', 'En olası olan nedir?', 'What is most likely?'), pick: [1, 2], ranked: true, options: [
      option('a01', 'Annahme eins', 'Birinci varsayım', 'Assumption one', 'supported'), option('a02', 'Annahme zwei', 'İkinci varsayım', 'Assumption two', 'incomplete'),
      option('a03', 'Annahme drei', 'Üçüncü varsayım', 'Assumption three', 'alternative')] },
    { id: 'd02', kind: 'management', visit: 1, prompt: t('Wie geht es weiter?', 'Nasıl devam edilir?', 'What comes next?'), pick: [1, 1], ranked: false, options: [
      option('a01', 'Plan eins', 'Birinci plan', 'Plan one', 'conditional', { adjust: [{ when: { not: { asked: ['q03'] } }, grade: 'unsafe', why }] }),
      option('a02', 'Plan zwei', 'İkinci plan', 'Plan two', 'supported'), option('a03', 'Plan drei', 'Üçüncü plan', 'Plan three', 'alternative', { after: { asked: ['q03'] } })] },
    { id: 'd03', kind: 'followup', visit: 2, prompt: t('Und nun?', 'Peki şimdi?', 'And now?'), pick: [1, 1], ranked: false, options: [
      option('a01', 'Weiterführen', 'Sürdür', 'Continue', 'supported'), option('a02', 'Beenden', 'Sonlandır', 'Stop', 'alternative')] }
  ],
  followup: { delayDays: 2, when: t('Nach 2 Tagen', '2 gün sonra', 'After 2 days'), scenes: [
    { id: 's01', when: { picked: ['d02.a01'] }, text: t('Szene nach Plan eins', 'Birinci plandan sonraki sahne', 'Scene after plan one'), findings: [] },
    { id: 's02', text: t('Allgemeine Szene', 'Genel sahne', 'General scene'), findings: [{ kind: 'neutral', text: t('Unverändert', 'Değişmemiş', 'Unchanged') }] }] },
  report: { objective: t('Lernziel', 'Öğrenme hedefi', 'Objective'), second: t('Nebenziel', 'İkinci hedef', 'Second objective'), takeaway: why, summary: s('Übung beendet.', 'Alıştırma tamamlandı.', 'Practice complete.'),
    diagnosis: why, differentials: [{ name: t('Annahme zwei', 'İkinci varsayım', 'Assumption two'), note: why }], exam: why, medication: why, safety: [why], followup: why, changes: why, reconsider: why, detail: [why] },
  gaps: [t('Übungstext ohne Quelle', 'Kaynaksız alıştırma metni', 'Practice text without a source')]
}
const make = (id, skill, de, tr, en) => ({ ...structuredClone(draft), id, skill, opening: t(de, tr, en) })
export const fixtures = validatePack([
  make('fx-001', 'communication', 'Erstgespräch', 'İlk görüşme', 'First visit'),
  make('fx-002', 'history', 'Rückfrage zum Verlauf', 'Seyir hakkında ek soru', 'Question about timing'),
  make('fx-003', 'followup', 'Kontrolltermin', 'Kontrol randevusu', 'Follow-up appointment')
])

export const states = {
  open: { asked: [], examined: [], ordered: [], decisions: {} },
  assess: { asked: ['q01', 'q02', 'q03'], examined: ['e01'], ordered: ['i01'], decisions: {} },
  waiting: { asked: ['q02'], examined: ['e01'], ordered: ['i01'], decisions: { d01: { picks: ['a01'], confidence: 'medium' }, d02: { picks: ['a02'], confidence: null } } },
  done: { asked: ['q02'], examined: ['e01'], ordered: ['i01'], decisions: { d01: { picks: ['a01'], confidence: 'medium' }, d02: { picks: ['a01'], confidence: null }, d03: { picks: ['a01'], confidence: null } } }
}
export function preview(name = 'open', lang = 'de') {
  const stage = { open: 'open', assess: 'open', waiting: 'waiting', done: 'done' }[name]
  return viewFor(fixtures[0], { id: 'fx-001', stage, late: [], ...structuredClone(states[name]) }, lang)
}
