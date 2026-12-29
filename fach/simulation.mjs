import { bank, refs } from './data.mjs'
import { groups } from './curriculum.mjs'
import { correct, order } from './session.mjs'
import { buildExam, duration, finalise, insights, progress, secondsPerQuestion, sizes } from './exam-engine.mjs'
import { bar, btn, esc, icon, l, lang, say, sourceLinks, t } from './ui.mjs'

// Timed sessions with one wall-clock deadline for the whole paper.
// Training shows the key after every answer, exam mode only after submission.
export { duration, secondsPerQuestion, sizes }

export const remaining = (s, now = Date.now()) => Math.max(0, s.ends - now)
export const expired = (s, now = Date.now()) => s?.mode === 'sim' && remaining(s, now) === 0

export function clock(ms) {
  const n = Math.ceil(ms / 1000)
  return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0')
}

// Kept for existing callers. See buildExam for the sampling rules and diagnostics.
export const simulationRound = (all, limit = 10, random = Math.random) => buildExam(all, limit, { random }).questions

export function card(all) {
  const count = all.reduce((n, x) => n + x.rows.filter((q) => q.options).length, 0)
  const available = sizes.filter((n) => n <= count)
  const starts = (act) =>
    `<div class="ft-exam-sizes">${available
      .map((n, i) =>
        btn(
          act + ':' + n,
          `<span>${n} ${esc(t('Fragen|soru|questions'))}<small>${duration(n) / 60000} min</small></span>`,
          i ? 'ft-btn-secondary' : 'primary',
        ),
      )
      .join('')}</div>`
  return `<section class="panel ft-exam-card ft-sim-card">
    <div class="ft-exam-head">
      <span class="ft-exam-ico ft-exam-ico-accent">${icon('clock', 'ft-ico')}</span>
      <span class="ft-pill ft-pill-warn">${esc(t('Mit Zeitlimit|Süreli|Timed'))}</span>
    </div>
    <h2>${esc(l('sim'))}</h2>
    <p class="ft-exam-desc">${esc(t('Auswahlfragen quer durch das Curriculum mit ausgewogener Mischung aus Fachgebieten und Schwierigkeit.|Müfredatın tamamından, alan ve zorluk dağılımı dengeli çoktan seçmeli sorular.|Single best answers from across the curriculum with a balanced mix of fields and difficulty.'))}</p>
    <ul class="ft-exam-facts">
      <li>${esc(t('90 Sekunden pro Frage als gemeinsames Zeitbudget|Soru başına 90 saniye, toplam süre olarak|90 seconds per question as one shared budget'))}</li>
      <li>${esc(t('Die Uhr läuft weiter, auch wenn du die Seite verlässt|Sayfadan çıksan da süre işlemeye devam eder|The clock keeps running if you leave the page'))}</li>
      <li>${esc(t('Auswertung nach Fachgebiet am Ende|Sonunda alanlara göre sonuç|Results by field at the end'))}</li>
    </ul>
    ${
      available.length
        ? `<div>
            <h3 class="ft-subhead">${esc(modeName('exam'))}</h3>
            <p class="ft-exam-desc">${esc(t('Lösungen erst nach der Abgabe. Fragen überspringen, markieren und Antworten ändern.|Yanıtlar sınav bitince açılır. Soru atlayabilir, işaretleyebilir ve yanıtını değiştirebilirsin.|The key appears after submission. Skip, flag and change answers.'))}</p>
            <div class="ft-exam-actions">${starts('strict')}</div>
          </div>
          <div>
            <h3 class="ft-subhead">${esc(modeName('training'))}</h3>
            <p class="ft-exam-desc">${esc(t('Die Lösung erscheint direkt nach jeder Antwort.|Doğru yanıt her sorudan hemen sonra gösterilir.|The key appears right after each answer.'))}</p>
            <div class="ft-exam-actions">${starts('sim')}</div>
          </div>`
        : `<p class="muted">${esc(l('empty'))}</p>`
    }
  </section>`
}

const modeName = (format) =>
  format === 'exam' ? t('Prüfungsmodus|Sınav modu|Exam mode') : t('Trainingsmodus|Çalışma modu|Training mode')

const confidenceNames = {
  low: 'Niedrig|Düşük|Low',
  medium: 'Mittel|Orta|Medium',
  high: 'Hoch|Yüksek|High',
}
const confidencePicker = (e) => `<div class="ft-next-bar" role="group" aria-label="${esc(t('Wie sicher bist du? Freiwillig|Ne kadar eminsin? İsteğe bağlı|How sure are you? Optional'))}">
    <p class="ft-exam-hint" aria-hidden="true">${esc(t('Wie sicher bist du? (freiwillig)|Ne kadar eminsin? (isteğe bağlı)|How sure are you? (optional)'))}</p>
    <div class="ft-segmented">${Object.entries(confidenceNames)
      .map(([k, name]) => btn('confidence:' + k, esc(t(name)), 'ft-seg-btn', `aria-pressed="${e.confidence === k}"`))
      .join('')}</div>
  </div>`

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

const sessionBar = (s, left, done) => `<div class="ft-session-bar ft-sim-bar">
      <div class="ft-session-meta">
        <span class="ft-session-mode">${esc(s.format === 'exam' ? modeName('exam') : l('sim'))}</span>
        <span class="ft-session-counter">${s.index + 1}/${s.queue.length}</span>
      </div>
      <span class="ft-sim-clock${left <= 60000 ? ' is-low' : ''}" role="timer" aria-label="${esc(t('Verbleibende Zeit|Kalan süre|Time left'))}">${icon('clock', 'ft-ico ft-ico-sm')}<span id="sim-clock">${clock(left)}</span></span>
    </div>
    <div class="ft-session-progress">${bar(done, s.queue.length, 'accent')}</div>`

// Values are screen positions. The stored option index would hint at the key in the page source.
function paper(s, left) {
  const e = s.queue[s.index]
  const q = bank.get(e.id)
  const n = progress(s)
  const last = s.index + 1 === s.queue.length
  const submit = t('Prüfung abgeben|Sınavı bitir|Submit exam')
  return `<article class="session ft-session ft-sim">
    ${sessionBar(s, left, n.answered)}
    <div class="panel ft-question-card">
      <div class="ft-question-eyebrow">
        <span class="kicker ft-kicker">${esc(t('Fiktive Übung|Kurgusal alıştırma|Fictional exercise'))}</span>
        ${btn('flag', esc(e.flagged ? t('Markiert|İşaretli|Flagged') : t('Markieren|İşaretle|Flag')), 'ft-filter-pill', `id="sim-flag" aria-pressed="${e.flagged}"`)}
      </div>
      <h2 class="ft-question-prompt" id="sim-prompt">${esc(say(q.q))}</h2>
      <div class="ft-options" role="radiogroup" aria-labelledby="sim-prompt">${order(q, s.run)
        .map(
          (i, pos) => `<label class="ft-answer"><input type="radio" name="sim-option" id="sim-option-${pos}" value="${pos}" ${e.pick === i ? 'checked' : ''}>
            <span class="ft-opt-text">${esc(say(q.options[i]))}</span></label>`,
        )
        .join('')}</div>
      ${confidencePicker(e)}
      <div class="ft-question-foot">
        ${btn('prev', esc(l('back')), 'ft-btn-secondary', s.index ? '' : 'disabled')}
        ${last ? btn('submit', esc(submit), 'primary') : btn('next', esc(l('next')), 'primary')}
      </div>
      ${e.pick == null ? '' : `<div class="ft-sim-submit">${btn('clear', esc(t('Auswahl löschen|Seçimi kaldır|Clear answer')), 'ft-btn-ghost')}</div>`}
    </div>
    <details class="ft-review-disclosure" id="sim-nav">
      <summary><span class="ft-review-summary-label">${esc(t('Fragenübersicht|Soru listesi|Question list'))}</span>
        <span class="ft-pill ft-pill-muted">${n.answered}/${s.queue.length} ${esc(t('beantwortet|yanıtlandı|answered'))}${n.flagged ? ` · ${n.flagged} ${esc(t('markiert|işaretli|flagged'))}` : ''}</span></summary>
      <nav class="wrap space ft-review-item-body" aria-label="${esc(t('Fragenübersicht|Soru listesi|Question list'))}">${s.queue
        .map((x, i) => {
          const state = [
            x.pick == null ? t('offen|boş|unanswered') : t('beantwortet|yanıtlandı|answered'),
            x.flagged ? t('markiert|işaretli|flagged') : '',
          ]
            .filter(Boolean)
            .join(', ')
          return btn(
            'go:' + i,
            `${i + 1}${x.pick == null ? '' : ' ✓'}${x.flagged ? ' ⚑' : ''}`,
            'ft-filter-pill',
            `aria-label="${esc(t('Frage|Soru|Question'))} ${i + 1}, ${esc(state)}" aria-pressed="${i === s.index}"${i === s.index ? ' aria-current="step"' : ''}`,
          )
        })
        .join('')}</nav>
    </details>
    ${last ? '' : `<div class="ft-sim-submit">${btn('submit', esc(submit), 'ft-btn-ghost')}</div>`}
  </article>`
}

export function submitQuestion(s) {
  const n = progress(s)
  return t(
    `Prüfung jetzt abgeben? ${n.open} unbeantwortet, ${n.flagged} markiert.|Sınav şimdi bitirilsin mi? ${n.open} boş, ${n.flagged} işaretli.|Submit now? ${n.open} unanswered, ${n.flagged} flagged.`,
  )
}

export function simulation(s, now = Date.now()) {
  if (s.format === 'exam') return paper(s, remaining(s, now))
  const e = s.queue[s.index]
  const q = bank.get(e.id)
  const last = s.index + 1 === s.queue.length
  const left = remaining(s, now)
  return `<article class="session ft-session ft-sim">
    ${sessionBar(s, left, s.index + Number(!!e.rating))}
    <div class="panel ft-question-card">
      <div class="ft-question-eyebrow"><span class="kicker ft-kicker">${esc(t('Fiktive Übung|Kurgusal alıştırma|Fictional exercise'))}</span></div>
      <h2 class="ft-question-prompt">${esc(say(q.q))}</h2>
      ${choices(q, e, s.run)}
      ${e.rating ? '' : confidencePicker(e)}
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
export const result = (s, now = Date.now()) => finalise(s, bank, s.groupOf, now)

function openQuestions(r) {
  const rows = r.items.filter((x) => x.status === 'open' && bank.get(x.id)?.rev === x.rev)
  if (!rows.length) return ''
  return `<h3 class="ft-subhead">${esc(t('Unbeantwortete Fragen|Boş bırakılan sorular|Unanswered questions'))}</h3>${rows
    .map((x) => {
      const q = bank.get(x.id)
      return `<details class="ft-review-item"><summary><span class="ft-review-item-title">${esc(say(q.q))}</span></summary>
        <div class="ft-review-item-body"><p><strong>${esc(say(q.a))}</strong></p><p>${esc(say(q.why))}</p>
          <div class="ft-source-list">${sourceLinks(q, refs)}</div></div></details>`
    })
    .join('')}`
}

export function scoreboard(r) {
  const notes = insights(r)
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
    ${
      notes.highConfidenceWrong.length || notes.lowConfidenceRight.length
        ? `<p class="ft-evidence-note">${esc(t('Hohe Sicherheit, aber falsch|Emin olduğun ama yanlış yanıtlar|High confidence but incorrect'))}: ${notes.highConfidenceWrong.length} · ${esc(t('Geringe Sicherheit, aber richtig|Emin olmadığın ama doğru yanıtlar|Low confidence but correct'))}: ${notes.lowConfidenceRight.length}</p>`
        : ''
    }
    <h3 class="ft-subhead">${esc(t('Nach Fachgebiet|Alanlara göre|By field'))}</h3>
    <ul class="ft-sim-fields">${r.fields
      .map(([g, x]) => `<li><span>${esc(say(groups[g]))}</span><span>${x.right}/${x.total}</span></li>`)
      .join('')}</ul>
    ${openQuestions(r)}
    <p class="muted ft-sim-note">${esc(t('Übungswert ohne Bestehensgrenze. Er sagt kein Prüfungsergebnis voraus.|Bu bir alıştırma sonucudur, geçme sınırı yoktur ve gerçek sınav sonucunu öngörmez.|A practice result without a pass mark. It does not predict an exam outcome.'))}</p>
  </section>`
}
