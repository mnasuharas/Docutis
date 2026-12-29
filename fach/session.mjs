import { coach, oralCheck } from './exam-coach.mjs'
import { differentialRound, pendingLabel, reviewNote } from './learning-view.mjs'
import { bank, cases, refs } from './data.mjs'
import { lang, l, t, say, btn, bar, heading, select, date, sourceLinks, esc, icon, plural } from './ui.mjs'
import { plan } from './engine.mjs'
import { card, scoreboard } from './simulation.mjs'

export function reviews(all) {
  const now = new Date()
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const rows = all
    .flatMap((x) => x.rows)
    .filter((q) => q.count)
    .sort((a, b) => a.due - b.due)

  const oral = all
    .map((x) => ({ ...x.scenario, i: cases.findIndex((c) => c[0].topic === x.id) }))
    .filter((x) => x.used)

  const dueRows = rows.filter((q) => q.ready)
  const lateRows = dueRows.filter((q) => q.due < midnight)
  const todayRows = dueRows.filter((q) => q.due >= midnight)

  // Prevent the exact same due item from appearing confusingly twice across priority lists:
  // Urgent due items show their wrong/unsure tag inline; non-due wrong/unsure items appear in their own sections.
  const shownUrgent = new Set(dueRows.map((q) => q.id))
  const wrongRows = rows.filter((q) => q.result === 'wrong' && !shownUrgent.has(q.id))
  const unsureRows = rows.filter((q) => q.result === 'unsure' && !shownUrgent.has(q.id))
  const corrected = rows.filter(q => !q.ready && q.unresolvedError && ['right', 'self'].includes(q.result))
  const futureRows = rows.filter(q => !q.ready && !q.unresolvedError && !['wrong', 'unsure'].includes(q.result))

  const renderQueueRow = (q, showResultTag = false) => {
    const topicName = say(all.find((x) => x.id === q.topic).name)
    const resultTag =
      showResultTag && (q.result === 'wrong' || q.result === 'unsure')
        ? `<span class="ft-pill ft-pill-${q.result === 'wrong' ? 'bad' : 'warn'}">${esc(q.result === 'wrong' ? l('wrong') : l('unsure'))}</span>`
        : ''
    return `<div class="ft-row line">
      <div class="ft-row-body grow">
        <div class="ft-row-top">
          <a class="ft-row-title" href="#detail/${q.topic}">${esc(topicName)}</a>
          ${resultTag}
        </div>
        <div class="ft-row-meta">
          <span class="ft-meta-text">${esc(l(q.skill))}</span>
          <span class="ft-meta-num">${esc(date(q.due))}</span>
        </div>
        ${q.unresolvedError ? `<small class="ft-evidence-note">${esc(reviewNote(q))}</small>` : ''}
      </div>
      <div class="ft-row-end">
        ${btn('one:' + q.id, `<span>${esc(l('review'))}</span>${icon('chevronRight', 'ft-ico ft-ico-xs')}`, 'ft-btn-quiet ft-btn-quiet-warn', `aria-label="${esc(l('review'))} · ${esc(topicName)}"`)}
      </div>
    </div>`
  }

  const renderSection = (key, items, tone = 'muted', showTag = false, collapsible = false) => {
    if (!items.length) return ''
    const label = key === 'pendingCheck' ? pendingLabel() : l(key)
    const listHtml = `<div class="ft-surface-list">${items.map((q) => renderQueueRow(q, showTag)).join('')}</div>`
    if (collapsible) {
      return `<details class="ft-review-disclosure">
        <summary>
          <span class="ft-review-summary-label">${esc(label)}</span>
          <span class="ft-pill ft-pill-${tone}">${items.length}</span>
        </summary>
        <div class="ft-disclosure-list">${listHtml}</div>
      </details>`
    }
    return `<section class="ft-review-section">
      <div class="ft-review-head">
        <h2>${esc(label)}</h2>
        <span class="ft-pill ft-pill-${tone}">${items.length}</span>
      </div>
      ${listHtml}
    </section>`
  }

  const oralSection = oral.length
    ? `<section class="ft-review-section">
        <div class="ft-review-head">
          <h2>${esc(l('oral'))}</h2>
          <span class="ft-pill ft-pill-info">${oral.length}</span>
        </div>
        <div class="ft-surface-list">
          ${oral
            .map(
              (x) => `<div class="ft-row line">
                <div class="ft-row-body grow">
                  <div class="ft-row-top"><strong class="ft-row-title-plain">${esc(say(x.name))}</strong></div>
                  <div class="ft-row-meta">
                    <span class="ft-meta-text">${esc(l('self'))}</span>
                    <span class="ft-meta-text">${esc(l(x.state))}</span>
                    <span class="ft-meta-num">${esc(date(x.due))}</span>
                  </div>
                </div>
                <div class="ft-row-end">${btn('oral:' + x.i, `<span>${esc(l('review'))}</span>${icon('chevronRight', 'ft-ico ft-ico-xs')}`, 'ft-btn-quiet')}</div>
              </div>`,
            )
            .join('')}
        </div>
      </section>`
    : ''

  if (!rows.length && !oral.length) {
    return `<section class="panel ft-empty-state ft-empty-positive">
      <div class="ft-empty-ico ft-empty-ico-ok">${icon('checkCircle', 'ft-ico ft-ico-lg')}</div>
      <h2>${esc(t('Aktuell keine Wiederholungen fällig|Şu an bekleyen tekrar yok|No reviews due right now'))}</h2>
      <p class="muted">${esc(t('Sobald du Fragen bearbeitest, plant Docutis deine nächsten Wiederholungen automatisch nach Abrufsicherheit ein.|Soruları çözdükçe Docutis bir sonraki tekrarlarını hatırlama güvenine göre otomatik planlar.|As soon as you practise questions, Docutis automatically schedules upcoming reviews based on recall strength.'))}</p>
      <div class="ft-empty-actions">
        ${btn('daily', `<span>${esc(l('practice'))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary ft-cta')}
        <a class="ft-btn-secondary button" href="#topics">${esc(t('Themen entdecken|Konuları keşfet|Browse topics'))}</a>
      </div>
    </section>`
  }

  const urgentCount = dueRows.length
  const actionCount = urgentCount + wrongRows.length + unsureRows.length + corrected.length

  const topBanner = urgentCount
    ? `<section class="panel ft-review-hero">
        <div class="ft-review-hero-copy">
          <span class="ft-kicker kicker">${esc(t('Fällige Wiederholungen|Zamanı gelen tekrarlar|Due for review'))}</span>
          <h2>${esc(plural(urgentCount, 'Aufgabe bereit', 'Aufgaben bereit', 'soru hazır', 'item ready', 'items ready'))}</h2>
          <p class="muted">${
            lateRows.length
              ? `${lateRows.length} ${esc(l('late'))}` + (todayRows.length ? ` · ${todayRows.length} ${esc(l('today'))}` : '')
              : `${todayRows.length} ${esc(l('today'))}`
          }</p>
        </div>
        ${btn('due', `<span>${esc(l('review'))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary ft-cta')}
      </section>`
    : actionCount
      ? `<section class="panel ft-review-calm"><div class="grow"><strong>${esc(pendingLabel())}</strong>
          <p class="muted">${esc(t('Du kannst jetzt üben. Für eine erneute Bewertung müssen seit dem letzten Versuch mindestens 24 Stunden vergangen sein.|Şimdi çalışabilirsin. Yeni bir değerlendirme için son denemenden sonra en az 24 saat geçmeli.|Practise now if you like. A new assessment requires at least 24 hours since your last attempt.'))}</p></div></section>`
      : `<section class="panel ft-review-calm">
        <div class="ft-review-calm-ico">${icon('checkCircle', 'ft-ico')}</div>
        <div class="grow">
          <strong>${esc(t('Heute ist nichts überfällig oder fällig|Bugün için geciken veya bekleyen tekrar yok|Nothing is due or overdue today'))}</strong>
          <small>${
            futureRows.length
              ? esc(plural(futureRows.length, 'kommende Wiederholung eingeplant', 'kommende Wiederholungen eingeplant', 'yaklaşan tekrar planlandı', 'upcoming review scheduled', 'upcoming reviews scheduled'))
              : esc(t('Du kannst jederzeit neue Themen oder Lücken trainieren.|İstediğin zaman yeni konular veya eksikler çalışabilirsin.|You can practise new topics or gaps anytime.'))
          }</small>
        </div>
        ${btn('daily', esc(l('practice')), 'ft-btn-secondary')}
      </section>`

  return `${topBanner}
    ${renderSection('late', lateRows, 'bad', true, false)}
    ${renderSection('today', todayRows, 'warn', true, false)}
    ${renderSection('wrong', wrongRows, 'bad', false, false)}
    ${renderSection('unsure', unsureRows, 'warn', false, false)}
    ${renderSection('pendingCheck', corrected, 'warn')}
    ${renderSection('future', futureRows, 'muted', false, actionCount > 0)}
    ${oralSection}`
}

export function exams(all, resume = null) {
  const count = plan(all, 20, (r) => r.options).length
  const availableDD = differentialRound(all, () => 0).length
  const nums = [5, 10, 20].filter((n) => n <= count)
  const scenarios = cases.map((c, i) => [i, t('Fall|Olgu|Case') + ' ' + (i + 1)])
  const pausedExam = resume && ['exam', 'sim', 'oral', 'case'].includes(resume.mode)
  const pausedModeLabel = pausedExam && resume.format === 'exam' ? t('Prüfungsmodus|Sınav modu|Exam mode') : pausedExam ? l(resume.mode === 'exam' ? 'quick' : resume.mode) : ''
  const resumeBanner = pausedExam
    ? `<section class="panel ft-review-calm ft-exam-resume">
        <div class="ft-review-calm-ico ft-exam-ico-accent">${icon('refresh', 'ft-ico')}</div>
        <div class="grow">
          <strong>${esc(resume.mode === 'sim' ? t('Laufende Prüfung|Devam eden sınav|Exam in progress') : t('Pausierte Prüfung|Duraklatılan sınav|Paused exam'))}: ${esc(pausedModeLabel)}</strong>
          <small>${esc(t('Frage|Soru|Question'))} ${resume.index + 1} / ${resume.queue.length}</small>
        </div>
        ${btn('resume', `<span>${esc(l('resume'))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary')}
      </section>`
    : ''

  return `${resumeBanner}<div class="ft-exam-intro">
    <p class="muted">${esc(t('Vier Prüfungsformate zur realitätsnahen Vorbereitung. Fall- und mündliche Prüfung greifen auf dieselben fiktiven Etappenfälle zu.|Gerçekçi hazırlık için dört sınav formatı. Olgu sınavı ve sözlü sınav aynı kurgusal olgu havuzunu kullanır.|Four exam formats for structured preparation. Case exam and oral exam draw from the same staged fictional cases.'))}</p>
  </div>
  ${card(all)}
  <div class="ft-exam-grid">
    <section class="panel ft-exam-card ft-exam-card-primary">
      <div class="ft-exam-head">
        <span class="ft-exam-ico">${icon('clipboard', 'ft-ico')}</span>
        <span class="ft-pill ft-pill-info">${esc(t('Auswahlfragen|Çoktan seçmeli|Single best answer'))}</span>
      </div>
      <h2>${esc(l('quick'))}</h2>
      <p class="ft-exam-desc">${esc(t('Gemischte Auswahlfragen aus verfügbaren Themen. Rückmeldung erst am Ende. Bereits bearbeitete Fragen können wiederkehren.|Mevcut konulardan karışık çoktan seçmeli sorular. Geri bildirim sınav sonunda verilir. Önceki sorular tekrar çıkabilir.|Mixed single best answers across available topics. Feedback is deferred until the end. Previous questions may recur.'))}</p>
      <ul class="ft-exam-facts">
        <li>${esc(t('Rückmeldung erst nach Abgabe|Geri bildirim sınav sonunda|Deferred feedback at end'))}</li>
        <li>${esc(t('Wähle 5, 10 oder 20 Fragen|5, 10 veya 20 soru seç|Choose 5, 10 or 20 questions'))}</li>
      </ul>
      <div class="ft-exam-actions">
        ${
          nums.length
            ? `<div class="ft-exam-sizes">${nums
                .map((n, idx) =>
                  btn(
                    'exam:' + n,
                    `<span>${n} ${esc(t('Fragen|soru|questions'))}</span>`,
                    idx === 0 ? 'primary' : 'ft-btn-secondary',
                  ),
                )
                .join('')}</div>`
            : `<p class="muted">${esc(l('empty'))}</p>`
        }
      </div>
      <div class="ft-diagnostic">
        <strong>${esc(t('Differenzialdiagnosen|Ayırıcı tanı|Differential diagnosis'))}</strong>
        <p class="ft-exam-desc">${esc(t('Gemischte Fragen ohne Themenhinweis. Die letzten 24 Stunden bleiben ausgespart.|Konu başlığı gösterilmez. Son 24 saatte yanıtladığın sorular bu tura girmez.|Mixed questions without topic labels. Items answered in the last 24 hours are excluded.'))}</p>
        ${availableDD ? btn('diagnostic-test', esc(t('Diagnosetest starten|Karma tanı testine başla|Start mixed diagnostic test')) + ' · ' + availableDD, 'ft-btn-secondary')
        : `<small>${esc(t('Noch zu wenige unterschiedliche Themen verfügbar. Bitte später erneut versuchen.|Şu an yeterli konu çeşitliliği yok. Daha sonra tekrar dene.|Not enough different topics right now. Try again later.'))}</small>`}
      </div>
    </section>

    <section class="panel ft-exam-card">
      <div class="ft-exam-head">
        <span class="ft-exam-ico">${icon('layers', 'ft-ico')}</span>
        <span class="ft-pill ft-pill-muted">${cases.length} ${esc(t('Fälle|olgu|cases'))}</span>
      </div>
      <h2>${esc(l('case'))}</h2>
      <p class="ft-exam-desc">${esc(t('Fiktive klinische Fälle in Etappen. Formuliere deine Antwort frei und vergleiche sie anschließend mit der Musterlösung.|Aşamalı kurgusal klinik olgular. Yanıtını kendi cümlelerinle oluştur, ardından örnek çözümle karşılaştır.|Staged fictional clinical cases. Formulate your answer freely, then compare with the model answer.'))}</p>
      <ul class="ft-exam-facts">
        <li>${esc(t('Freie Antwort · Selbsteinschätzung|Serbest yanıt · Öz değerlendirme|Free recall · Self-assessment'))}</li>
        <li>${esc(t('Gleiche Fälle wie in der mündlichen Prüfung|Sözlü sınavla aynı olgu bankası|Shared case bank with oral mode'))}</li>
      </ul>
      <div class="ft-exam-actions ft-exam-stack">
        <label class="ft-field-label" for="scenario">${esc(t('Fall auswählen|Olgu seç|Select case'))}</label>
        ${select('scenario', l('case'), scenarios, 0, 'ft-select')}
        ${btn('case', `<span>${esc(t('Fallprüfung starten|Olgu sınavını başlat|Start case exam'))}</span>${icon('arrowRight', 'ft-ico ft-ico-xs')}`, 'ft-btn-secondary full')}
      </div>
    </section>

    <section class="panel ft-exam-card">
      <div class="ft-exam-head">
        <span class="ft-exam-ico ft-exam-ico-accent">${icon('mic', 'ft-ico')}</span>
        <span class="ft-pill ft-pill-warn">${esc(t('Mit 60-s-Timer|60 sn süreli|Optional 60 s timer'))}</span>
      </div>
      <h2>${esc(l('oral'))}</h2>
      <p class="ft-exam-desc">${esc(t('Prüfungsgespräch mit schrittweisen Nachfragen, optionaler 60-Sekunden-Bedenkzeit und typischen Fallstricken.|Adım adım ek sorular, isteğe bağlı 60 saniye düşünme süresi ve sık hatalarla sözlü sınav provası.|Examiner-style progression with follow-up prompts, optional 60-second thinking timer and common pitfalls.'))}</p>
      <ul class="ft-exam-facts">
        <li>${esc(t('Optionale Bedenkzeit (60 s)|İsteğe bağlı düşünme süresi (60 sn)|Optional thinking timer (60 s)'))}</li>
        <li>${esc(t('Nutzt den oben ausgewählten Fall|Yukarıda seçilen olguyu kullanır|Uses the selected case scenario'))}</li>
      </ul>
      <div class="ft-exam-actions">
        ${btn('oral', `<span>${esc(t('Mündliche Prüfung starten|Sözlü sınavı başlat|Start oral exam'))}</span>${icon('arrowRight', 'ft-ico ft-ico-xs')}`, 'primary full ft-cta')}
      </div>
    </section>
  </div>
  <section class="panel ft-diagnostic">
    <h2>${esc(t('Bildprüfung|Görsel sınav|Image exam'))}</h2>
    <p class="ft-exam-desc">${esc(t('Klinische Fotos und, falls vorhanden, Dermatoskopie. Die Auflösung erfolgt am Ende der Runde. Das Ergebnis bleibt bei Blickdiagnosen.|Klinik fotoğrafları ve varsa dermoskopi görüntülerini incele. Yanıtlar turun sonunda açılır. Sonuçlar görsel vaka bölümünde ayrı tutulur.|Review clinical photos and dermoscopy where available. Feedback comes at the end. Results stay separate in Visual Diagnosis.'))}</p>
    <a class="button ft-btn-secondary" href="blickdiagnosen.html?from=fach&amp;lang=${lang()}">${esc(t('Bildprüfung einrichten|Görsel sınavı ayarla|Set up image exam'))}</a>
  </section>`
}

// One permutation per attempt. Switching locales must preserve choice indices.
export function order(q, run) {
  let seed = 0
  for (const c of run + q.id) seed = (Math.imul(seed, 31) + c.charCodeAt(0)) >>> 0
  const indexes = q.options.map((_, i) => i)
  for (let i = indexes.length - 1; i; i--) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    const j = seed % (i + 1)
    ;[indexes[i], indexes[j]] = [indexes[j], indexes[i]]
  }
  return indexes
}

export const correct = (q, pick) => q.options[pick][0] === q.a[0]

const rated = (k) =>
  k === 'wrong'
    ? t('Falsch|Yanlış|Incorrect')
    : k === 'self'
      ? t('Selbst als richtig bewertet|Kendi değerlendirmem doğru|Self-rated correct')
      : l(k)

const ratingMeta = (k) => {
  if (k === 'right') return { tone: 'ok', ico: 'checkCircle' }
  if (k === 'wrong') return { tone: 'bad', ico: 'xCircle' }
  if (k === 'unsure') return { tone: 'warn', ico: 'helpCircle' }
  if (k === 'self') return { tone: 'info', ico: 'checkCircle' }
  return { tone: 'muted', ico: 'book' }
}

function feedback(q, e) {
  const rm = ratingMeta(e.rating)
  return `<div class="feedback ft-feedback ft-feedback-${rm.tone}">
    ${
      e.rating
        ? `<div class="ft-verdict ft-verdict-${rm.tone}">${icon(rm.ico, 'ft-ico ft-ico-sm')}<strong>${esc(rated(e.rating))}</strong></div>`
        : ''
    }
    ${
      e.pick != null
        ? `<div class="ft-fb-block ft-fb-choice"><span class="ft-fb-label">${esc(t('Deine Wahl|Seçimin|Your choice'))}</span><p>${esc(say(q.options[e.pick]))}</p></div>`
        : ''
    }
    <div class="ft-fb-block ft-fb-key">
      <span class="ft-fb-label">${esc(t('Kernaussage|Temel nokta|Key point'))}</span>
      <p><strong>${esc(say(q.a))}</strong></p>
    </div>
    ${
      q.oral
        ? `<div class="ft-fb-block"><span class="ft-fb-label">${esc(t('Ergänzung|Ek bilgi|Additional point'))}</span><p>${esc(say(q.extra))}</p></div>
           <div class="ft-fb-block ft-fb-pitfall"><span class="ft-fb-label">${esc(t('Häufiger Fehler|Sık hata|Common mistake'))}</span><p>${esc(say(q.pitfall))}</p></div>${oralCheck(q)}`
        : `<div class="ft-fb-block"><span class="ft-fb-label">${esc(t('Begründung|Gerekçe|Reasoning'))}</span><p>${esc(say(q.why))}</p>
          ${q.byOption?.[e.pick] ? `<p>${esc(say(q.byOption[e.pick]))}</p>` : ''}
          ${q.learningPoint ? `<p><strong>${esc(say(q.learningPoint))}</strong></p>` : ''}</div>`
    }
    <div class="ft-fb-sources">
      <span class="ft-fb-label">${esc(t('Quelle|Kaynak|Source'))}</span>
      <div class="ft-source-list">${sourceLinks(q, refs)}</div>
    </div>
  </div>`
}

export function exercise(s) {
  const e = s.queue[s.index]
  const q = bank.get(e.id)
  const exam = s.mode === 'exam'
  const mode = q.oral ? l(s.mode) : exam ? l('quick') : l('practice')
  const fiction = t('Fiktive Übung|Kurgusal alıştırma|Fictional exercise')
  const letters = ['A', 'B', 'C', 'D', 'E', 'F']
  const prevPrompts = q.oral ? s.queue.slice(0, s.index) : []

  const optionsBlock = () => {
    const idxOrder = order(q, s.run)
    return `<div class="ft-options" role="group" aria-label="${esc(t('Antwortmöglichkeiten|Yanıt seçenekleri|Answer choices'))}">
      ${idxOrder
        .map(
          (i, pos) =>
            btn(
              'pick:' + i,
              `<span class="ft-opt-key" aria-hidden="true">${letters[pos] || pos + 1}</span><span class="ft-opt-text">${esc(say(q.options[i]))}</span>`,
              'answer ft-answer',
            ),
        )
        .join('')}
    </div>
    <div class="ft-question-foot">
      ${btn('rate:unsure', `${icon('helpCircle', 'ft-ico ft-ico-xs')}<span>${esc(l('unsure'))}</span>`, 'ft-btn-ghost')}
      ${exam ? `<span class="ft-exam-hint">${esc(t('Rückmeldung erst am Ende|Geri bildirim sonda|Feedback at end'))}</span>` : ''}
    </div>`
  }

  const oralHeaderBlock = q.oral
    ? `<div class="ft-oral-case">
        <span class="ft-fb-label">${esc(t('Klinischer Fall|Klinik olgu|Clinical case'))}</span>
        <p>${esc(say(q.intro))}</p>
        ${q.expected ? `<small>${esc(t('KI-Entwurf · Einige Quellen sind abgelaufen oder nur teilweise geprüft. Aktuelle Leitlinien abgleichen.|Yapay zekâ taslağı · Bazı kaynakların süresi dolmuş veya yalnızca bir kısmı incelenmiş. Güncel kılavuzlarla karşılaştır.|AI draft · Some sources have expired or were only partially reviewed. Check current guidelines.'))}</small>` : ''}
        ${s.queue.slice(0, s.index + 1).map(r => bank.get(r.id)?.update).filter(Boolean).map(update => `<p>${esc(say(update))}</p>`).join('')}
      </div>
      ${
        prevPrompts.length
          ? `<details class="ft-oral-history">
              <summary>${esc(t('Vorherige Fragen|Önceki sorular|Previous prompts'))} (${prevPrompts.length})</summary>
              <ol class="ft-oral-prev-list">${prevPrompts.map((r) => `<li>${esc(say(bank.get(r.id).q))}</li>`).join('')}</ol>
            </details>`
          : ''
      }`
    : ''

  return `<article class="session ft-session">
    <div class="ft-session-bar">
      <div class="ft-session-meta">
        <span class="ft-session-mode">${esc(mode)}</span>
        <span class="ft-session-counter">${s.index + 1} / ${s.queue.length}</span>
      </div>
      ${btn('pause', `${icon('pause', 'ft-ico ft-ico-xs')}<span>${esc(t('Pausieren|Ara ver|Pause'))}</span>`, 'ft-btn-quiet')}
    </div>
    <div class="ft-session-progress">${bar(s.index + Number(!!e.rating), s.queue.length, 'accent')}</div>
    <div class="panel ft-question-card">
      <div class="ft-question-eyebrow">
        <span class="kicker ft-kicker">${esc(fiction)}</span>
        ${q.oral ? `<span class="ft-stage-badge">${esc(t('Etappe|Aşama|Stage'))} ${s.index + 1}</span>` : ''}
      </div>
      ${oralHeaderBlock}
      <h2 class="ft-question-prompt">${esc(say(q.q))}</h2>
      ${
        !e.revealed
          ? q.options
            ? optionsBlock()
            : `<p class="ft-recall-hint">${esc(t('Formuliere deine Antwort zuerst laut oder in Gedanken.|Yanıtını önce sesli veya içinden oluştur.|Formulate your answer aloud or silently first.'))}</p>
              ${q.oral && q.hint ? `<details class="ft-oral-history"><summary>${esc(t('Hinweis anzeigen|İpucunu göster|Show hint'))}</summary><p>${esc(say(q.hint))}</p></details>` : ''}
              <div class="ft-recall-actions">
                ${s.mode === 'oral' ? btn('timer', `${icon('clock', 'ft-ico ft-ico-sm')}<span class="ft-timer-val">60 s</span>`, 'ft-btn-secondary ft-timer-btn') : ''}
                ${btn('reveal', `<span>${esc(t('Antwort anzeigen|Yanıtı göster|Show answer'))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary ft-cta')}
              </div>`
          : `${feedback(q, e)}
            ${
              e.rating
                ? `<div class="ft-next-bar">${btn('next', `<span>${esc(s.index + 1 === s.queue.length ? l('finish') : l('next'))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary full ft-cta')}</div>`
                : `<div class="ft-self-rate">
                    <span class="ft-fb-label">${esc(l('self'))}</span>
                    <div class="ft-self-grid">
                      ${btn('rate:wrong', `${icon('xCircle', 'ft-ico ft-ico-sm')}<span>${esc(rated('wrong'))}</span>`, 'ft-rate-btn ft-rate-bad')}
                      ${btn('rate:unsure', `${icon('helpCircle', 'ft-ico ft-ico-sm')}<span>${esc(l('unsure'))}</span>`, 'ft-rate-btn ft-rate-warn')}
                      ${btn('rate:self', `${icon('checkCircle', 'ft-ico ft-ico-sm')}<span>${esc(l('right'))}</span>`, 'ft-rate-btn ft-rate-ok')}
                    </div>
                  </div>`
            }`
      }
    </div>
  </article>`
}

export function summary(s, all) {
  const first = s.queue.filter((e, i) => s.queue.findIndex((x) => x.id === e.id) === i)
  const rightCount = first.filter((x) => x.rating === 'right').length
  const selfCount = first.filter((x) => x.rating === 'self').length
  const wrongCount = first.filter((x) => x.rating === 'wrong').length
  const unsureCount = first.filter((x) => x.rating === 'unsure').length
  const open = new Set(all.flatMap(x => [...x.rows, ...(x.scenario?.rows || [])].filter(r => r.unresolvedError).map(r => r.id)))
  const gaps = first.filter(x => open.has(x.id) || ['wrong', 'unsure'].includes(x.rating))
  const pending = gaps.some(x => x.rating === 'right' || x.rating === 'self')
  const find = (e) => all.find((x) => x.id === bank.get(e.id).topic)
  const describe = (e) => say(find(e).name) + ' · ' + l(bank.get(e.id).skill)
  const next = first
    .map((e) => (bank.get(e.id).oral ? find(e).scenario : find(e)).rows.find((r) => r.id === e.id))
    .filter(Boolean)
    .sort((a, b) => a.due - b.due)[0]

  return `<article class="session ft-session ft-summary">
    ${heading(t('Auswertung|Sonuçlar|Summary'), '', `${first.length} ${esc(first.length === 1 ? t('Aufgabe|soru|task') : t('Aufgaben|soru|tasks'))}`)}
    ${s.score ? scoreboard(s.score) : ''}
    ${coach(s, all)}
    <div class="panel ft-summary-card">
      <div class="ft-summary-metrics">
        <div class="ft-sum-tile ft-sum-ok">
          <strong>${rightCount}</strong>
          <small>${esc(t('Unabhängig richtig|Yardımsız doğru|Independently correct'))}</small>
        </div>
        <div class="ft-sum-tile ft-sum-info">
          <strong>${selfCount}</strong>
          <small>${esc(l('self'))}</small>
        </div>
        <div class="ft-sum-tile ft-sum-bad">
          <strong>${wrongCount}</strong>
          <small>${esc(t('Falsch|Yanlış|Incorrect'))}</small>
        </div>
        <div class="ft-sum-tile ft-sum-warn">
          <strong>${unsureCount}</strong>
          <small>${esc(l('unsure'))}</small>
        </div>
      </div>

      <div class="ft-summary-notes">
        ${pending ? `<p class="ft-evidence-note">${esc(t('Diesmal richtig. Der frühere Fehler bleibt bis zur erneuten Prüfung mit Abstand offen.|Bu kez doğru. Önceki hatanın giderildiğini doğrulamak için aralıklı tekrar gerekiyor.|Correct this time. The earlier gap remains open until a delayed check.'))}</p>` : ''}
        ${
          s.improved?.length
            ? `<div class="ft-sum-note ft-sum-note-ok">${icon('checkCircle', 'ft-ico ft-ico-sm')}<div><strong>${esc(t('Erneut richtig beantwortet|Bu kez doğru|Now correct'))}</strong><p>${esc(s.improved.map(describe).join(', '))}</p></div></div>`
            : ''
        }
        ${
          next
            ? `<div class="ft-sum-note">${icon('clock', 'ft-ico ft-ico-sm')}<div><strong>${esc(t('Nächste Wiederholung|Sonraki tekrar|Next scheduled review'))}</strong><p>${esc(date(next.due))} · ${esc(say(all.find((x) => x.id === next.topic).name))} · ${esc(l(next.skill))}</p></div></div>`
            : ''
        }
        ${
          gaps.length
            ? `<div class="ft-sum-note ft-sum-note-warn">${icon('target', 'ft-ico ft-ico-sm')}<div><strong>${esc(t('Weiterer Wiederholungsbedarf|Tekrar gerektiren alanlar|Remaining review focus'))}</strong><p>${esc([...new Set(gaps.map(describe))].join(', '))}</p></div></div>`
            : ''
        }
      </div>

      <div class="ft-summary-actions">
        <a class="button primary ft-cta" href="#home">${esc(l('home'))}${icon('arrowRight', 'ft-ico ft-ico-sm')}</a>
        ${gaps.length ? `<a class="button ft-btn-secondary" href="#review">${esc(l('review'))}</a>` : `<a class="button ft-btn-secondary" href="#topics">${esc(l('topics'))}</a>`}
      </div>
    </div>

    <div class="ft-summary-review-list">
      <h3 class="ft-subhead">${esc(t('Aufgaben im Detail|Soru ayrıntıları|Question review'))}</h3>
      ${first
        .map((e) => {
          const rm = ratingMeta(e.rating)
          const qObj = bank.get(e.id)
          return `<details class="ft-review-item" ${s.mode === 'exam' ? 'open' : ''}>
            <summary>
              <span class="ft-review-item-title">${esc(describe(e))}</span>
              <span class="ft-pill ft-pill-${rm.tone}">${icon(rm.ico, 'ft-ico ft-ico-xs')}${esc(rated(e.rating))}</span>
            </summary>
            <div class="ft-review-item-body">
              <p class="ft-review-q">${esc(say(qObj.q))}</p>
              ${feedback(qObj, e)}
            </div>
          </details>`
        })
        .join('')}
    </div>
  </article>`
}
