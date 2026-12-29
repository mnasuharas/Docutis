import { bank, refs } from './data.mjs'
import { groups } from './curriculum.mjs'
import { correct, order } from './session.mjs'
import { bar, btn, esc, icon, l, lang, say, sourceLinks, t } from './ui.mjs'

// Timed mock exam. One wall-clock deadline for the whole paper, the key after every answer.
export const secondsPerQuestion = 90
export const sizes = [10, 20, 40]
export const duration = (n) => n * secondsPerQuestion * 1000

export const remaining = (s, now = Date.now()) => Math.max(0, s.ends - now)
export const expired = (s, now = Date.now()) => s?.mode === 'sim' && remaining(s, now) === 0

export function clock(ms) {
  const n = Math.ceil(ms / 1000)
  return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0')
}

// A mock exam samples the curriculum. It does not favour known gaps as the daily planner does,
// because that would push the result down. Topics repeat only once every topic had its turn.
export function simulationRound(all, limit = 10, random = Math.random) {
  const shuffle = (list) => {
    const out = [...list]
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[out[i], out[j]] = [out[j], out[i]]
    }
    return out
  }
  const pools = shuffle(all)
    .map((x) => {
      const rows = shuffle(x.rows.filter((q) => q.options))
      // Questions answered in the last 24 hours come last.
      return [...rows.filter((q) => !q.recentlyPractised), ...rows.filter((q) => q.recentlyPractised)]
    })
    .filter((rows) => rows.length)
    .sort((a, b) => Number(!!a[0].recentlyPractised) - Number(!!b[0].recentlyPractised))
  const out = []
  for (let depth = 0; out.length < limit && pools.some((p) => p.length > depth); depth++)
    for (const p of pools) if (p[depth] && out.length < limit) out.push(p[depth])
  return out
}

export function card(all) {
  const count = all.reduce((n, x) => n + x.rows.filter((q) => q.options).length, 0)
  const available = sizes.filter((n) => n <= count)
  return `<section class="panel ft-exam-card ft-sim-card">
    <div class="ft-exam-head">
      <span class="ft-exam-ico ft-exam-ico-accent">${icon('clock', 'ft-ico')}</span>
      <span class="ft-pill ft-pill-warn">${esc(t('Mit Zeitlimit|Süreli|Timed'))}</span>
    </div>
    <h2>${esc(l('sim'))}</h2>
    <p class="ft-exam-desc">${esc(t('Zufällige Auswahlfragen quer durch das Curriculum. Die Lösung erscheint direkt nach jeder Antwort.|Tüm müfredattan rastgele çoktan seçmeli sorular. Doğru yanıt her sorudan hemen sonra gösterilir.|Random single best answers from across the curriculum. The key appears right after each answer.'))}</p>
    <ul class="ft-exam-facts">
      <li>${esc(t('90 Sekunden pro Frage als gemeinsames Zeitbudget|Soru başına 90 saniye, toplam süre olarak|90 seconds per question as one shared budget'))}</li>
      <li>${esc(t('Die Uhr läuft weiter, auch wenn du die Seite verlässt|Sayfadan çıksan da süre işlemeye devam eder|The clock keeps running if you leave the page'))}</li>
      <li>${esc(t('Auswertung nach Fachgebiet am Ende|Sonunda alanlara göre sonuç|Results by field at the end'))}</li>
    </ul>
    <div class="ft-exam-actions">${
      available.length
        ? `<div class="ft-exam-sizes">${available
            .map((n, i) =>
              btn(
                'sim:' + n,
                `<span>${n} ${esc(t('Fragen|soru|questions'))}<small>${duration(n) / 60000} min</small></span>`,
                i ? 'ft-btn-secondary' : 'primary',
              ),
            )
            .join('')}</div>`
        : `<p class="muted">${esc(l('empty'))}</p>`
    }</div>
  </section>`
}

function choices(q, e, run) {
  const label = (key, mine) =>
    [
      key ? t('Richtige Antwort|Doğru yanıt|Correct answer') : '',
      mine ? t('Deine Wahl|Seçimin|Your choice') : '',
    ]
      .filter(Boolean)
      .join(' · ')
  return `<div class="ft-options" role="group" aria-label="${esc(t('Antwortmöglichkeiten|Yanıt seçenekleri|Answer choices'))}">${order(q, run)
    .map((i, pos) => {
      const text = esc(say(q.options[i]))
      const letter = `<span class="ft-opt-key" aria-hidden="true">${'ABCDEF'[pos]}</span>`
      if (!e.rating) return btn('pick:' + i, `${letter}<span class="ft-opt-text">${text}</span>`, 'answer ft-answer')
      const key = correct(q, i)
      const mine = e.pick === i
      const note = label(key, mine)
      return `<div class="ft-answer ft-sim-choice${key ? ' ft-sim-key' : mine ? ' ft-sim-miss' : ''}">
        ${letter}<span class="ft-opt-text">${key ? text : `<s>${text}</s>`}${note ? `<small>${esc(note)}</small>` : ''}</span>
        ${key ? icon('checkCircle', 'ft-ico ft-ico-sm') : mine ? icon('xCircle', 'ft-ico ft-ico-sm') : ''}
      </div>`
    })
    .join('')}</div>`
}

export function simulation(s, now = Date.now()) {
  const e = s.queue[s.index]
  const q = bank.get(e.id)
  const last = s.index + 1 === s.queue.length
  const left = remaining(s, now)
  return `<article class="session ft-session ft-sim">
    <div class="ft-session-bar ft-sim-bar">
      <div class="ft-session-meta">
        <span class="ft-session-mode">${esc(l('sim'))}</span>
        <span class="ft-session-counter">${s.index + 1}/${s.queue.length}</span>
      </div>
      <span class="ft-sim-clock${left <= 60000 ? ' is-low' : ''}" role="timer" aria-label="${esc(t('Verbleibende Zeit|Kalan süre|Time left'))}">${icon('clock', 'ft-ico ft-ico-sm')}<span id="sim-clock">${clock(left)}</span></span>
    </div>
    <div class="ft-session-progress">${bar(s.index + Number(!!e.rating), s.queue.length, 'accent')}</div>
    <div class="panel ft-question-card">
      <div class="ft-question-eyebrow"><span class="kicker ft-kicker">${esc(t('Fiktive Übung|Kurgusal alıştırma|Fictional exercise'))}</span></div>
      <h2 class="ft-question-prompt">${esc(say(q.q))}</h2>
      ${choices(q, e, s.run)}
      ${
        e.rating
          ? `<p class="visually-hidden" role="status">${esc(l(e.rating))}</p>
            <div class="ft-next-bar">${btn('next', `<span>${esc(last ? l('finish') : l('next'))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary full ft-cta')}</div>
            <details class="ft-sim-why">
              <summary>${esc(t('Begründung und Quelle|Gerekçe ve kaynak|Reasoning and source'))}</summary>
              <p>${esc(say(q.why))}</p>
              <div class="ft-source-list">${sourceLinks(q, refs)}</div>
            </details>`
          : ''
      }
    </div>
    <div class="ft-sim-submit">${btn('submit', esc(t('Prüfung vorzeitig abgeben|Sınavı erken bitir|Submit early')), 'ft-btn-ghost')}</div>
  </article>`
}

// Unanswered questions count against the result but never enter the learning record.
export function result(s, now = Date.now()) {
  const byGroup = new Map()
  let right = 0
  for (const e of s.queue) {
    const g = s.groupOf(bank.get(e.id).topic)
    const row = byGroup.get(g) || { right: 0, total: 0 }
    row.total++
    if (e.rating === 'right') {
      row.right++
      right++
    }
    byGroup.set(g, row)
  }
  return {
    right,
    total: s.queue.length,
    open: s.queue.filter((e) => !e.rating).length,
    used: Math.min(duration(s.queue.length), duration(s.queue.length) - remaining(s, now)),
    timeUp: remaining(s, now) === 0,
    fields: [...byGroup].sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total || b[1].total - a[1].total),
  }
}

export function scoreboard(r) {
  const pct = Math.round((r.right / r.total) * 100)
  const shown = { de: `${pct}\u00A0%`, tr: `%${pct}`, en: `${pct}%` }[lang()]
  return `<section class="panel ft-sim-result">
    <div class="ft-sim-score">
      <strong>${shown}</strong>
      <div>
        <span>${r.right} / ${r.total} ${esc(t('richtig|doğru|correct'))}</span>
        <small>${esc(t('Zeit|Süre|Time'))} ${clock(r.used)} / ${clock(duration(r.total))}${r.open ? ` · ${r.open} ${esc(t('offen|boş|unanswered'))}` : ''}</small>
      </div>
    </div>
    ${r.timeUp && r.open ? `<p class="ft-evidence-note">${esc(t('Zeit abgelaufen. Offene Fragen zählen hier als nicht richtig, werden aber nicht im Lernstand gespeichert.|Süre doldu. Boş sorular burada yanlış sayılır ama ilerlemene kaydedilmez.|Time is up. Unanswered questions count as not correct here but are not saved to your progress.'))}</p>` : ''}
    <h3 class="ft-subhead">${esc(t('Nach Fachgebiet|Alanlara göre|By field'))}</h3>
    <ul class="ft-sim-fields">${r.fields
      .map(([g, x]) => `<li><span>${esc(say(groups[g]))}</span><span>${x.right}/${x.total}</span></li>`)
      .join('')}</ul>
    <p class="muted ft-sim-note">${esc(t('Übungswert ohne Bestehensgrenze. Er sagt kein Prüfungsergebnis voraus.|Bu bir alıştırma sonucudur, geçme sınırı yoktur ve gerçek sınav sonucunu öngörmez.|A practice result without a pass mark. It does not predict an exam outcome.'))}</p>
  </section>`
}
