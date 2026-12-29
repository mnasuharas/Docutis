// Recommendations are read-only. Only the evidence engine schedules reviews.
import { day } from './engine.mjs'
import { t, l, say, esc, btn, lang } from './ui.mjs'

const reasons = {
  confident: 'Sicher geantwortet, aber falsch|Emin olduğun hâlde yanlış|Confident but incorrect',
  repeated: 'Wiederholt falsch|Tekrarlanan hata|Repeated error',
  wrong: 'Falsch beantwortet|Yanlış yanıt|Incorrect answer',
  uncertain: 'Unsicher|Emin değildin|Unsure',
  pending: 'Bestätigung mit Abstand ausstehend|Aralıklı doğrulama bekliyor|Delayed check pending',
  open: 'Offen gelassen|Boş bıraktın|Unanswered',
  fragile: 'Richtig mit wenig Sicherheit|Doğru ama emin değildin|Correct with low confidence',
  flagged: 'Markiert|İşaretledin|Flagged',
}

export function reviewPlan(session, all) {
  if (!['sim', 'exam'].includes(session.mode)) return []
  const items = session.score?.items
  const entries = Array.isArray(items) && items.length ? items : session.queue
  const rows = new Map(all.flatMap(topic => topic.rows.map(q => [q.id, { topic, q }])))
  const used = new Set(entries.map(e => e?.id))
  const seen = new Set()
  const candidates = []
  for (const e of entries) {
    const ref = rows.get(e?.id)
    if (!ref || seen.has(e.id)) continue
    const { q, topic } = ref
    if (!q.options || (e.rev != null && e.rev !== q.rev)) continue
    const picked = Number.isInteger(e.pick) && q.options[e.pick]
    if (!picked && e.pick != null) continue
    seen.add(e.id)
    const wrong = picked && picked[0] !== q.a[0]
    const repeated = wrong && q.wrongAttempts >= 2
    let reason
    if (!picked) reason = e.rating === 'unsure' ? 'uncertain' : 'open'
    else if (wrong) reason = e.confidence === 'high' ? 'confident' : repeated ? 'repeated' : 'wrong'
    else if (q.unresolvedError) reason = 'pending'
    else if (e.confidence === 'low') reason = 'fragile'
    else if (e.flagged === true) reason = 'flagged'
    else continue
    const last = q.lastMeaningfulAttempt
    const checkAt = picked && last > 0 && Number.isFinite(last) && Number.isFinite(q.due) && Math.max(last + day, q.due) < 8640000000000000
      ? Math.max(last + day, q.due) : null
    candidates.push({ topic, q, reason, repeated, checkAt })
  }
  const priority = Object.keys(reasons)
  candidates.sort((a,b) => priority.indexOf(a.reason) - priority.indexOf(b.reason) ||
    Number(b.repeated) - Number(a.repeated))
  const plan = []
  for (const c of candidates) {
    if (plan.some(p => p.topic.id === c.topic.id)) continue
    const fresh = c.topic.rows.find(r => r.options && r.skill !== 'dd' && r.skill === c.q.skill &&
      !used.has(r.id) && !r.seen && !r.count)
    plan.push({ ...c, fresh })
    if (plan.length === 3) break
  }
  return plan
}

export function coach(session, all) {
  const plan = reviewPlan(session, all)
  if (!plan.length) return ''
  const format = new Intl.DateTimeFormat(lang(), { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' })
  return `<section class="panel ft-coach">
    <h3>${esc(t('Dein Wiederholungsplan|Kişisel tekrar planın|Your review plan'))}</h3>
    <ol>${plan.map(({topic,q,reason,repeated,checkAt,fresh}) => `<li>
      <strong>${esc(say(topic.name))} · ${esc(l(q.skill))}</strong>
      <p>${esc(t(reasons[reason]))}${repeated && reason !== 'repeated' ? ' · '+esc(t(reasons.repeated)) : ''}</p>
      ${checkAt ? `<small>${esc(t('Mit Abstand erneut prüfen ab|Aralıklı kontrol için en erken|Delayed check from'))} ${esc(format.format(checkAt))}</small>` : ''}
      ${fresh ? btn('one:'+fresh.id, esc(t('Neue Frage dazu|Aynı konuda yeni soru|Try a related question')), 'ft-btn-secondary')
        : `<a href="#detail/${esc(topic.id)}">${esc(t('Thema öffnen|Konuyu aç|Open topic'))}</a>`}
    </li>`).join('')}</ol>
  </section>`
}

// Native disclosures and self-checks never emit a learning event.
export function oralCheck(q) {
  const points = q.expected?.length ? q.expected : [q.a, q.extra]
  return `<div class="ft-oral-check">
    ${q.critical ? `<p class="ft-fb-pitfall"><strong>${esc(t('Nicht übersehen|Atlama|Do not miss'))}</strong> · ${esc(say(q.critical))}</p>` : ''}
    <details><summary>${esc(t('Was hast du selbst genannt?|Kendin hangi noktaları söyledin?|Which points did you mention?'))}</summary>
      ${points.map(point => `<label><input type="checkbox" autocomplete="off"><span>${esc(say(point))}</span></label>`).join('')}
      <small>${esc(t('Nur zur Selbstkontrolle, ohne Punkte.|Yalnızca öz değerlendirme, puanı etkilemez.|Self-check only, no points.'))}</small>
    </details>
    ${q.followUp && q.followUpAnswer ? `<p><strong>${esc(t('Nachfrage|Ek soru|Follow-up'))}</strong> · ${esc(say(q.followUp))}</p>
    <details><summary>${esc(t('Antwort vergleichen|Yanıtını karşılaştır|Compare answers'))}</summary><p>${esc(say(q.followUpAnswer))}</p></details>` : ''}
  </div>`
}
