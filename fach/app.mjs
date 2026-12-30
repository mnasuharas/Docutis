import { differentialRound } from './learning-view.mjs'
import { questions, cases, bank, refs } from './data.mjs'
import { coach } from './exam-coach.mjs?v=coach-20261230'
import { renderExamHistory, renderExamResults, mountExamResults } from './exam-results.mjs?v=30-exam-20261229'
import { topics, groups } from './curriculum.mjs'
import { overview, plan, repository } from './engine.mjs'
import { l, t, lang, btn, esc } from './ui.mjs'
import { dashboard, detail, explorer, list, scope, filters, priorities, matches } from './explore.mjs'
import { clock, expired, remaining, result, simulation, submitQuestion } from './simulation.mjs'
import { adaptivePlan } from './adaptive/planner.mjs?v=41'
import { followUp } from './adaptive/transfer.mjs?v=41'
import { buildExam, createSession, examStep, setConfidence, track } from './exam-engine.mjs'
import { clearExamHistory, getExamHistory, recentIds, saveExam } from './exam-history.mjs'
import { reviews, exams, exercise, summary, correct, order } from './session.mjs'

const $ = (s) => document.querySelector(s)
const main = $('main')
let storage
try {
  storage = localStorage
} catch {}
const db = repository(storage, bank)
const remember = (k, v) => {
  try {
    storage.setItem(k, v)
  } catch {}
}
const tabs = ['home', 'topics', 'review', 'exam']
let all,
  page,
  id,
  minutes = 5,
  finished,
  timer
const refresh = () => {
  all = overview(topics, questions, db.data.events)
  const oral = overview(topics, cases.flat(), db.data.events)
  all.forEach((x, i) => (x.scenario = oral[i]))
}
const confirmReplace = () =>
  confirm(
    t(
      'Pausierte Sitzung beenden? Eine unvollständige Kurzprüfung wird verworfen.|Ara verdiğin oturum kapatılsın mı? Yarım kalan kısa sınav silinir.|End the paused session? An incomplete short exam will be discarded.',
    ),
  )
// The home card and the session use the same plan.
const daily = () => adaptivePlan(all, Math.floor(minutes * 1.5), { history: getExamHistory(storage) }).questions
function footer() {
  return `<footer class="ft-footer">
  <p class="ft-disclaimer">${esc(l('draft'))}</p>
  <div class="ft-footer-meta">
    ${priorities()}
    <details class="ft-footer-disclosure"><summary>${esc(t('Lerndaten auf diesem Gerät|Bu cihazdaki veriler|Progress on this device'))}</summary>
      <p>${esc(t('Nur in diesem Browser gespeichert. Import ersetzt den Fortschritt im Facharzttraining. Pausierte Sitzungen sind vom Export ausgenommen.|Yalnızca bu tarayıcıda saklanır. İçe aktarma sınav hazırlığı verilerinin yerini alır. Duraklatılan oturum dışa aktarılmaz.|Saved only in this browser. Import replaces exam training progress. Paused sessions are excluded from export.'))}</p>
      <div class="wrap space">${btn('export', esc(t('Exportieren|Dışa aktar|Export')), 'ft-btn-secondary')}${btn('reset', esc(t('Zurücksetzen|Sıfırla|Reset')), 'ft-btn-ghost')}</div>
      <label class="ft-file-label">${esc(t('Importieren|İçe aktar|Import'))}<input type="file" accept=".json" id="file"></label>
    </details>
  </div>
</footer>`
}
function syncChrome() {
  document.title = l('title') + ' · Docutis Academy'
  $('#language').setAttribute('aria-label', t('Sprache|Dil|Language'))
  $('#theme').setAttribute('aria-label', t('Farbschema wechseln|Temayı değiştir|Toggle theme'))
  const skip = $('.ft-skip')
  if (skip) skip.textContent = t('Zum Inhalt springen|İçeriğe geç|Skip to content')
}
function examResults(session) {
  if (!session.score) return summary(session, all)
  const history = getExamHistory(storage)
  const explanations = Object.fromEntries(session.score.items.map(({id}) => [id, bank.get(id)]))
  const context = { bank, refs, topics, groups, history, explanations, locale: lang(), showHistory: false }
  return renderExamResults(session.score, context) + coach(session, all, history)
}

mountExamResults(main, (action, payload) => {
  if (page !== 'summary' || !finished?.score || finished.score.runId !== payload.runId) return
  if (action === 'new-exam') return navigate('exam')
  if (action === 'history') return navigate('history')
  if (!['review-all', 'review-flagged', 'review-gaps'].includes(action)) return
  const ids = new Set(payload.questionIds)
  const rows = finished.score.items.filter(i => ids.has(i.id) && bank.get(i.id)?.rev === i.rev).map(i => bank.get(i.id))
  begin('review', rows)
})

function render() {
  clearInterval(timer)
  refresh()
  ;[page, id] = location.hash.slice(1).split('/')
  const x = all.find((x) => x.id === id)
  const s = db.data.session
  if (
    !tabs.includes(page) && page !== 'history' &&
    !(page === 'detail' && x) &&
    !(page === 'run' && s) &&
    !(page === 'summary' && finished)
  )
    page = 'home'
  if (page === 'run' && expired(s)) return finish(s)
  const active = page === 'detail' ? 'topics' : page === 'history' ? 'exam' : page
  const running = page === 'run'
  if (running) {
    const current = s.queue[s.index]
    // Paging through an exam paper is not a learning event.
    if (s.format !== 'exam') db.record(current, 'view', s.run)
    // A named topic can supply the diagnosis. Never count it as independent recognition.
    if (!['exam', 'sim'].includes(s.mode) && bank.get(current.id).skill === 'dd') db.record(current, 'hint', s.run)
    db.save()
  }
  const dueBadge = all.flatMap((tItem) => tItem.skills).reduce((sum, sk) => sum + sk.ready, 0)
  const body = {
    home: () => dashboard(all, minutes, s, daily()),
    topics: () => explorer(all),
    review: () => reviews(all),
    exam: () => exams(all, s) + (getExamHistory(storage).length ? `<a class="button ft-btn-secondary" href="#history">${esc(t('Prüfungsverlauf|Sınav geçmişi|Exam history'))}</a>` : ''),
    history: () => renderExamHistory(getExamHistory(storage), {locale: lang()}) + `<a class="button ft-btn-secondary" href="#exam">${esc(l('exam'))}</a>`,
    detail: () => detail(x),
    run: () => (s.mode === 'sim' ? simulation(s) : exercise(s)),
    summary: () => examResults(finished),
  }[page]()
  syncChrome()
  const navLabel = t('Facharzttraining-Navigation|Uzmanlık eğitimi gezinmesi|Specialist exam navigation')
  main.innerHTML =
    (db.ok ? '' : '<p role="alert" class="ft-alert">' + esc(l('offline')) + '</p>') +
    (running
      ? ''
      : `<div class="ft-page-header">
          <div class="head ft-title-row"><${x && page === 'detail' ? 'div class="ft-title-sub"' : 'h1 class="ft-page-title"'}>${esc(l('title'))}</${x && page === 'detail' ? 'div' : 'h1'}></div>
          <nav class="ft-nav" aria-label="${esc(navLabel)}">${tabs
            .map(
              (k) =>
                `<a href="#${k}" ${k === active ? 'aria-current="page"' : ''}><span>${esc(l(k))}</span>${k === 'review' && dueBadge > 0 ? `<span class="ft-nav-badge" aria-label="${dueBadge} ${esc(t('fällig|bekleyen|due'))}">${dueBadge}</span>` : ''}</a>`,
            )
            .join('')}</nav>
        </div>`) +
    body +
    (running ? '<footer class="ft-footer ft-footer-compact"><p class="ft-disclaimer">' + esc(l('draft')) + '</p></footer>' : footer())
  if (running && s.mode === 'sim') timer = setInterval(() => tick(s), 1000)
}
function focusTop() {
  main.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
function navigate(name, replace = false) {
  if (!replace) history.replaceState({ y: scrollY }, '')
  history[replace ? 'replaceState' : 'pushState']({}, '', '#' + name)
  render()
  focusTop()
}
function updateExplorerResults() {
  const sc = $('#scope')
  const res = $('#results')
  if (sc) sc.innerHTML = scope()
  if (res) res.innerHTML = list(all)
  main.querySelectorAll('[data-filter-status]').forEach((pill) => {
    const k = pill.dataset.filterStatus
    const badge = pill.querySelector('.ft-pill-count')
    if (badge) badge.textContent = String(all.filter((item) => matches(item, { ...filters, status: k })).length)
  })
}
history.scrollRestoration = 'manual'
window.onpopstate = () => {
  render()
  focusTop()
  window.scrollTo(0, history.state?.y || 0)
}
window.addEventListener('focus', () => {
  if (page === 'detail') render()
})
window.addEventListener('pageshow', (e) => {
  if (e.persisted) render()
})
// Reload after another tab commits changes instead of overwriting its progress.
window.addEventListener('storage', (e) => {
  if (e.key === 'docutis-fach-v2') location.reload()
})
$('#theme').onclick = () =>
  remember('docutis-ac-mode', document.documentElement.classList.toggle('ac-dark') ? 'dark' : 'light')
$('#language').onchange = (e) => {
  document.documentElement.lang = e.target.value
  remember('docutis-language', lang())
  render()
}
main.oninput = (e) => {
  const { id, value } = e.target
  if (Object.hasOwn(filters, id)) {
    filters[id] = value
    if (id === 'query') {
      const wrap = e.target.closest('.ft-search-wrap')
      const clearBtn = wrap?.querySelector('.ft-search-clear')
      if (value && !clearBtn && wrap) {
        wrap.insertAdjacentHTML(
          'beforeend',
          btn('clear-query', '<svg class="ft-ico ft-ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>', 'ft-search-clear', `aria-label="${esc(t('Suche löschen|Aramayı temizle|Clear search'))}"`),
        )
      } else if (!value && clearBtn) {
        clearBtn.remove()
      }
    }
    updateExplorerResults()
  }
}
main.onchange = async (e) => {
  if (e.target.name === 'sim-option') {
    const s = db.data.session
    if (page === 'run' && s) stepExam(s, 'pick', order(bank.get(s.queue[s.index].id), s.run)[Number(e.target.value)], '#' + e.target.id)
    return
  }
  if (e.target.id !== 'file') return
  try {
    const file = e.target.files[0]
    if (!file || file.size > 16000000) throw Error()
    const raw = await file.text()
    if (confirm(t('Lernstand ersetzen?|İlerleme değiştirilsin mi?|Replace progress?'))) {
      db.import(raw)
      finished = null
      navigate('home', true)
    }
  } catch {
    alert(
      t(
        'Ungültige Datei oder veraltete Fragen.|Geçersiz dosya veya eski sorular.|Invalid file or outdated questions.',
      ),
    )
  }
  e.target.value = ''
}
function begin(mode, rows) {
  if (!rows.length) {
    alert(l('empty'))
    return
  }
  if (db.data.session && !confirmReplace()) return
  const run = window.DOCUTIS_HISTORY.token()
  db.data.session = { mode, run, index: 0, queue: rows.map(({ id, rev }) => ({ id, rev })) }
  if (mode === 'daily') db.data.session.planned = rows.length
  db.save()
  navigate('run')
}
function beginTimed(format, size) {
  const run = window.DOCUTIS_HISTORY.token()
  const { questions: rows } = buildExam(all, size, {
    seed: run,
    previous: recentIds(getExamHistory(storage)),
    identity: window.DOCUTIS_LESIONS?.idOf,
  })
  if (!rows.length) {
    alert(l('empty'))
    return
  }
  if (db.data.session && !confirmReplace()) return
  // The clock starts after the dialog, so the full time is available.
  db.data.session = createSession({ questions: rows, run, format })
  db.save()
  navigate('run')
}
// Redraws an exam step and returns focus to the control that was used.
function stepExam(s, action, value, focus) {
  if (expired(s)) return finish(s)
  if (!examStep(s, action, value)) return
  db.save()
  redraw(focus)
}
function redraw(focus) {
  const open = $('#sim-nav')?.open
  render()
  if (open) $('#sim-nav').open = true
  const target = focus && $(focus)
  if (target && !target.disabled) target.focus({ preventScroll: true })
  else focusTop()
}
function finish(s) {
  // Rapid taps, expiry and navigation can all arrive here. Only the running session counts.
  if (db.data.session !== s) return
  clearInterval(timer)
  const sim = s.mode === 'sim'
  if (sim) track(s)
  const score = sim ? result({ ...s, groupOf: (k) => topics.find((x) => x.id === k).group }) : null
  const queue = sim
    ? score.items.filter((x) => x.status !== 'open').map((x) => ({ id: x.id, rev: x.rev, pick: x.pick, revealed: true, rating: x.status }))
    : s.queue
  // One event per question and run. Training answers are already there and are not added again.
  // An exam that ran out while the page was closed keeps its own end time.
  if (sim) for (const e of queue) db.record(e, e.rating, s.run, score.endedAt)
  const prior = overview(
    topics,
    questions,
    db.data.events.filter((e) => e.run !== s.run),
  )
  refresh()
  const cleared = new Set(all.flatMap(x => x.rows.filter(r => !r.unresolvedError && r.wins).map(r => r.id)))
  finished = {
    ...s,
    queue,
    score,
    improved: queue.filter(
      (e) => e.rating === 'right' && cleared.has(e.id) && prior.some((x) => x.rows.some((r) => r.id === e.id && r.unresolvedError)),
    ),
  }
  db.data.session = null
  // Answers and the end of the session go into one write. The history entry is keyed by run.
  db.save()
  if (sim) saveExam(score, storage)
  navigate('summary', true)
}
function tick(s) {
  // Compare with the deadline. Browsers slow timers down in background tabs.
  if (expired(s)) return finish(s)
  const el = $('#sim-clock')
  el.textContent = clock(remaining(s))
  el.parentElement.classList.toggle('is-low', remaining(s) <= 60000)
}
function answer(action, arg, s) {
  const e = s.queue[s.index],
    q = bank.get(e.id)
  if (expired(s)) return finish(s)
  if (action === 'timer') {
    let n = 60
    const el = $('[data-act=timer]')
    const labelEl = el.querySelector('.ft-timer-val') || el
    el.disabled = true
    el.classList.add('is-running')
    timer = setInterval(() => {
      labelEl.textContent = --n + ' s'
      if (!n) {
        clearInterval(timer)
        el.classList.remove('is-running')
        el.classList.add('is-done')
      }
    }, 1000)
    return
  }
  if (s.mode === 'sim') {
    if (action === 'confidence') {
      if (!e.rating && setConfidence(e, arg)) {
        db.save()
        redraw(`[data-act="confidence:${arg}"]`)
      }
      return
    }
    if (!['pick', 'next'].includes(action)) return
    track(s)
  }
  if (action === 'next') {
    if (!e.rating) return
    if (++s.index === s.queue.length) {
      if (s.mode === 'exam')
        for (const item of s.queue) {
          // Derive results from the committed choice, even after a reload.
          item.rating =
            item.pick == null ? 'unsure' : correct(bank.get(item.id), item.pick) ? 'right' : 'wrong'
          db.record(item, item.rating, s.run)
        }
      finish(s)
      return
    }
  } else if (!e.rating) {
    e.revealed = true
    if (action === 'reveal') db.record(q, 'reveal', s.run)
    else {
      if (action === 'pick') {
        e.pick = Number(arg)
        arg = correct(q, e.pick) ? 'right' : 'wrong'
      }
      e.rating = arg
      if (s.mode !== 'exam') db.record(q, arg, s.run)
      if (
        arg === 'wrong' &&
        !q.oral &&
        !['exam', 'sim'].includes(s.mode)
      ) {
        // See fach/adaptive/transfer.mjs. Only mixed daily sessions have a planned length.
        const { question, swap } = followUp(q, all, s.queue, s.index, { planned: s.planned })
        if (swap) s.queue[swap.index] = { id: swap.question.id, rev: swap.question.rev }
        if (question) s.queue.push({ id: question.id, rev: question.rev })
      }
      if (s.mode === 'exam') return answer('next', '', s)
    }
  }
  db.save()
  render()
  if (s.mode === 'sim' && action === 'pick') {
    // Keep the marked choices in view and put the keyboard on the next step.
    const next = $('[data-act=next]')
    next.focus({ preventScroll: true })
    next.scrollIntoView({ block: 'nearest' })
  } else focusTop()
}
function isExposed(id) {
  try {
    const saved = JSON.parse(storage.getItem(window.DOCUTIS_HISTORY.key))
    return saved.prior.includes(id) || saved.seen.includes(id)
  } catch {
    return false
  }
}
main.onclick = (event) => {
  const a = event.target.closest('a[href^="#"]')
  if (a && !event.ctrlKey && !event.metaKey) {
    event.preventDefault()
    navigate(a.hash.slice(1))
    return
  }
  const button = event.target.closest('[data-act]')
  if (!button) return
  const [act, arg] = button.dataset.act.split(':')
  if (page === 'run') {
    if (act === 'pause') navigate('home', true)
    else if (act === 'submit') {
      const s = db.data.session
      if (confirm(submitQuestion(s))) finish(s)
    }
    else if (db.data.session?.format === 'exam') {
      const s = db.data.session
      if (expired(s)) finish(s)
      else if (act === 'confidence') {
        if (!setConfidence(s.queue[s.index], arg)) return
        db.save()
        redraw(`[data-act="confidence:${arg}"]`)
      } else if (act === 'flag') stepExam(s, act, null, '#sim-flag')
      else if (act === 'clear') stepExam(s, act, null, '#sim-option-0')
      else if (['prev', 'next', 'go'].includes(act)) stepExam(s, act, Number(arg))
    } else {
      if (act === 'pick' || act === 'rate') {
        main.querySelectorAll('.ft-answer, .ft-rate-btn').forEach((node) => {
          node.disabled = true
        })
      }
      answer(act, arg, db.data.session)
    }
    return
  }
  refresh()
  const topic = (k) => all.find((x) => x.id === k)
  switch (act) {
    case 'filter-status':
      filters.status = arg
      render()
      main.querySelector(`[data-filter-status="${arg}"]`)?.focus()
      break
    case 'clear-status':
      filters.status = 'all'
      render()
      main.querySelector('[data-filter-status="all"]')?.focus()
      break
    case 'clear-query':
      filters.query = ''
      render()
      $('#query')?.focus()
      break
    case 'clear-category':
      filters.category = ''
      render()
      $('#category')?.focus()
      break
    case 'clear-filters':
      filters.query = ''
      filters.status = 'all'
      filters.category = ''
      render()
      $('#query')?.focus()
      break
    case 'jump-topics':
      filters.status = arg || 'all'
      filters.category = ''
      filters.query = ''
      navigate('topics')
      break
    case 'jump-review':
      navigate('review')
      break
    case 'focus':
      window.DOCUTIS_HISTORY.prior(arg)
      if (storage && isExposed(arg)) {
        window.open(
          'index.html?focusCase=' + encodeURIComponent(arg) + '#focusModule',
          '_blank',
          'noopener',
        )
      } else alert(l('offline'))
      break
    case 'min':
      minutes = Number(arg)
      render()
      main.querySelector('[data-act="min:' + arg + '"]')?.focus()
      break
    case 'daily':
      begin('daily', daily())
      break
    case 'resume':
      navigate('run')
      break
    case 'due':
      begin(
        'review',
        plan(all, 20, (r) => r.ready),
      )
      break
    case 'gap':
      begin(
        'review',
        plan([topic(arg)], 20, (r) => r.gap),
      )
      break
    case 'topic':
      begin('topic', plan([topic(arg)]))
      break
    case 'skill':
      begin(
        'topic',
        plan([topic(id)], 20, (r) => r.skill === arg),
      )
      break
    case 'one':
      begin('review', [bank.get(arg)])
      break
    case 'diagnostic-test':
      begin('exam', differentialRound(all))
      break
    case 'exam':
      begin(
        'exam',
        plan(all, Number(arg), (r) => r.options),
      )
      break
    case 'sim':
      beginTimed('training', Number(arg))
      break
    case 'strict':
      beginTimed('exam', Number(arg))
      break
    case 'oral':
    case 'case':
      begin(act, cases[arg ?? $('#scenario').value])
      break
    case 'reset':
      if (
        confirm(
          t(
            'Alle lokalen Daten des Facharzttrainings löschen?|Sınav hazırlığı verileri bu cihazdan silinsin mi?|Clear all exam training data in this browser?',
          ),
        )
      ) {
        db.reset()
        clearExamHistory(storage)
        finished = null
        navigate('home', true)
      }
      break
    case 'export': {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([db.export()], { type: 'application/json' }))
      a.download = 'docutis-training.json'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1000)
      break
    }
  }
}
render()
