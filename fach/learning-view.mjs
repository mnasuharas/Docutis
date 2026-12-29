import { t, l } from './ui.mjs'
import { plan } from './engine.mjs'

export const pendingLabel = () => t('Bestätigung offen|Tekrar doğrulanmalı|Confirmation pending')

export function reviewNote(q) {
  if (!q.unresolvedError) return ''
  if (q.skill === 'dd' && q.options)
    return t('Ohne Themenhinweis im gemischten Diagnosetest erneut prüfen.|Konu ipucu olmadan karma tanı testinde yeniden dene.|Try again without a topic hint in the mixed diagnostic test.')
  if (!q.options)
    return t('Nach mindestens 24 Stunden erneut selbst einschätzen.|En az 24 saat sonra tekrar kendini değerlendir.|Reassess your recall after at least 24 hours.')
  return t('Nach mindestens 24 Stunden ohne Hilfe erneut beantworten.|En az 24 saat sonra yardım almadan tekrar yanıtla.|Answer again unaided after at least 24 hours.')
}

const strong = (level) => ['secure', 'long_term'].includes(level)
export function explain(s) {
  const notes = []
  const pending = s.rows.find(q => q.unresolvedError)
  if (pending) notes.push(reviewNote(pending))
  else if (strong(s.practisedEvidenceLevel) && s.used < s.rows.length)
    notes.push(t('Bisherige Aufgaben sicher, weitere Aufgaben offen.|Çalıştığın sorularda başarılısın. Henüz çözmediğin sorular var.|Previously practised items are secure. Other items remain open.'))
  else if (s.used && s.used < s.rows.length)
    notes.push(t('Weitere Aufgaben offen.|Henüz çözülmemiş sorular var.|More items to practise.'))
  else if (s.evidenceLevel === 'long_term')
    notes.push(t('Auch nach mindestens 30 Tagen sicher abgerufen.|En az 30 gün sonra da doğru hatırladın.|Recalled successfully after at least 30 days.'))
  else if (s.ready && strong(s.evidenceLevel))
    notes.push(t('Bisher sicher. Jetzt zur Auffrischung wiederholen.|Önceki başarın korunuyor. Şimdi tekrar zamanı.|Previously secure. A refresher is due.'))
  else if (s.evidenceLevel === 'single_question_retained')
    notes.push(t('Eine Frage mit Abstand richtig beantwortet.|Aynı soruyu farklı günlerde doğru yanıtladın.|One item recalled correctly on separate occasions.'))
  else if (s.evidenceLevel === 'self_reported_stable')
    notes.push(t('Mehrfach selbst als richtig eingeschätzt.|Birden fazla tekrarda kendini başarılı değerlendirdin.|Repeatedly rated correct by you.'))
  else if (s.recommendedNextAction === 'independent_check')
    notes.push(t('Noch einmal ohne Hilfe prüfen.|Yardım almadan tekrar dene.|Check again without help.'))
  if (!s.masteryEligible && s.used && s.rows.length)
    notes.push(s.objectiveItems === 0
      ? t('Nur Selbsteinschätzung verfügbar.|Yalnızca öz değerlendirme var.|Self-assessment only.')
      : t('Für „Sicher“ fehlt eine zweite Frage.|Pekiştirmek için ikinci soru eksik.|Secure status needs a second item.'))
  return notes.join(' ')
}

// Use only questions with no named-topic introduction. The exam route withholds feedback.
// No topic selection or pre-announced order. Avoid another graded attempt inside 24 hours.
export function differentialRound(all, random = Math.random) {
  const pool = plan(all, 5, q => q.skill === 'dd' && q.options && !q.recentlyPractised)
  if (new Set(pool.map(q => q.topic)).size < 2) return []
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool
}
export function practiceReason(q) {
  if (q.ready) return l('due')
  if (q.unresolvedError) return pendingLabel()
  return q.count ? l('deepen') : l('open')
}
