import { questions, cases, bank } from './data.mjs'
import { topics } from './curriculum.mjs'
import { overview, plan, repository } from './engine.mjs'
import { l, t, lang, btn } from './ui.mjs'
import { dashboard, detail, explorer, list, scope, filters, priorities } from './explore.mjs'
import { reviews, exams, exercise, summary, correct } from './session.mjs'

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
function footer() {
  return `<footer><p>${l('draft')}</p>
 ${priorities()}
 <details><summary>${t('Lerndaten auf diesem Gerät|Bu cihazdaki veriler|Progress on this device')}</summary>
 <p>${t('Nur in diesem Browser gespeichert. Import ersetzt den Fortschritt im Facharzttraining. Pausierte Sitzungen sind vom Export ausgenommen.|Yalnızca bu tarayıcıda saklanır. İçe aktarma sınav hazırlığı verilerinin yerini alır. Duraklatılan oturum dışa aktarılmaz.|Saved only in this browser. Import replaces exam training progress. Paused sessions are excluded from export.')}</p>
 <div class="wrap space">${btn('export', t('Exportieren|Dışa aktar|Export'))}${btn('reset', t('Zurücksetzen|Sıfırla|Reset'))}</div>
 <label>${t('Importieren|İçe aktar|Import')}<input type="file" accept=".json" id="file"></label>
 </details></footer>`
}
function render() {
  clearInterval(timer)
  refresh()
  ;[page, id] = location.hash.slice(1).split('/')
  const x = all.find((x) => x.id === id)
  const s = db.data.session
  if (
    !tabs.includes(page) &&
    !(page === 'detail' && x) &&
    !(page === 'run' && s) &&
    !(page === 'summary' && finished)
  )
    page = 'home'
  const active = page === 'detail' ? 'topics' : page
  const running = page === 'run'
  if (running) {
    const current = s.queue[s.index]
    db.record(current, 'view', s.run)
    // A named topic can supply the diagnosis. Never count it as independent recognition.
    if (s.mode !== 'exam' && bank.get(current.id).skill === 'dd') db.record(current, 'hint', s.run)
    db.save()
  }
  const body = {
    home: () => dashboard(all, minutes, s),
    topics: () => explorer(all),
    review: () => reviews(all),
    exam: () => exams(all),
    detail: () => detail(x),
    run: () => exercise(s),
    summary: () => summary(finished, all),
  }[page]()
  document.title = l('title') + ' · Docutis Academy'
  $('#language').setAttribute('aria-label', t('Sprache|Dil|Language'))
  $('#theme').setAttribute('aria-label', t('Farbschema wechseln|Temayı değiştir|Toggle theme'))
  main.innerHTML =
    (db.ok ? '' : '<p role="alert">' + l('offline') + '</p>') +
    (running
      ? ''
      : `<div class="head"><${x && page === 'detail' ? 'div' : 'h1'}>${l('title')}</${x && page === 'detail' ? 'div' : 'h1'}></div>
 <nav>${tabs.map((k) => `<a href="#${k}" ${k === active ? 'aria-current="page"' : ''}>${l(k)}</a>`).join('')}</nav>`) +
    body +
    (running ? '<footer>' + l('draft') + '</footer>' : footer())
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
    $('#scope').innerHTML = scope()
    $('#results').innerHTML = list(all)
  }
}
main.onchange = async (e) => {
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
  db.save()
  navigate('run')
}
function answer(action, arg, s) {
  const e = s.queue[s.index],
    q = bank.get(e.id)
  if (action === 'timer') {
    let n = 60
    const el = $('[data-act=timer]')
    el.disabled = true
    timer = setInterval(() => {
      el.textContent = --n + ' s'
      if (!n) clearInterval(timer)
    }, 1000)
    return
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
      const prior = overview(
        topics,
        questions,
        db.data.events.filter((e) => e.run !== s.run),
      )
      finished = {
        ...s,
        improved: s.queue.filter(
          (e) => e.rating === 'right' && prior.some((x) => x.rows.some((r) => r.id === e.id && r.gap)),
        ),
      }
      db.data.session = null
      db.save()
      navigate('summary', true)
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
        s.mode !== 'exam' &&
        s.queue.filter((r) => r.id === q.id).length === 1
      ) {
        s.queue.push({ id: q.id, rev: q.rev })
      }
      if (s.mode === 'exam') return answer('next', '', s)
    }
  }
  db.save()
  render()
  focusTop()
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
    else answer(act, arg, db.data.session)
    return
  }
  refresh()
  const topic = (k) => all.find((x) => x.id === k)
  switch (act) {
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
      main.querySelector('[data-act="min:' + arg + '"]').focus()
      break
    case 'daily':
      begin('daily', plan(all, Math.floor(minutes * 1.5)))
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
    case 'exam':
      begin(
        'exam',
        plan(all, Number(arg), (r) => r.options),
      )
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
