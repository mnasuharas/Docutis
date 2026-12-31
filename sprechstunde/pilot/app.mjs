import { acknowledge, again, fresh, migrate, model, nextId, number, queue, record, recover } from './session.mjs'
import { blankView, mount, mountRoom } from '../ui/index.mjs'
import { words } from '../ui/labels.mjs'
import { sourcesFor } from '../simulations/evidence.mjs'

const $ = id => document.getElementById(id)
const app = $('app'), language = $('language'), home = $('home'), status = $('status'), restart = $('restart'), theme = $('theme'), caseNo = $('case')
const key = 'docutis.sprechstunde.pilot.tab', stored = key + '.v2', older = key + '.v1', here = key + '.place', desk = key + '.view'
const read = (store, name) => { try { return store().getItem(name) } catch { return null } }
const session_ = () => sessionStorage, local = () => localStorage
let session = fresh(), active = null, view = blankView(), dispose, warning = false, legacy = false, damaged = false, tab = null
{
  const preferred = read(session_, older + '.language') ?? read(session_, key + '.language') ?? read(local, 'docutis-language')
  if (['de', 'tr', 'en'].includes(preferred)) language.value = preferred
  try {
    const saved = sessionStorage.getItem(stored), old = sessionStorage.getItem(older)
    if (saved) { const found = recover(saved); session = found.session; damaged = found.lost }
    else if (old) { session = migrate(old); legacy = JSON.parse(old)?.visits?.length > 0; sessionStorage.removeItem(older); sessionStorage.removeItem(older + '.language'); sessionStorage.setItem(key + '.language', language.value) }
  } catch { warning = true }
}
function persist() {
  try { sessionStorage.setItem(stored, JSON.stringify(session)); if (active) { sessionStorage.setItem(here, active); sessionStorage.setItem(desk, JSON.stringify({ tab: view.tab, picks: view.picks, confidence: view.confidence })) } else { sessionStorage.removeItem(here); sessionStorage.removeItem(desk) } warning = false }
  catch { warning = true }
}
// The browser's own Back leads from a visit to the waiting room.
function open(id) {
  // A sandboxed frame may refuse history entries. The visit opens anyway.
  try { history[active ? 'replaceState' : 'pushState']({ visit: id }, '') } catch { /* Only the browser's Back is lost. */ }
  active = id; view = blankView(); show(true)
}
window.onpopstate = e => { const id = e.state?.visit; if (!id && !active) return; active = queue(session, 'de').some(x => x.id === id) ? id : null; view = blankView(); show(true) }

function show(top = false) {
  const w = words(language.value), y = window.scrollY
  let moved = false
  dispose?.()
  document.documentElement.lang = language.value
  $('home-label').textContent = active ? w('back') : 'Docutis'; home.setAttribute('aria-label', active ? w('back') + ': ' + w('room') : 'Docutis')
  language.setAttribute('aria-label', w('language')); theme.setAttribute('aria-label', w('theme')); restart.setAttribute('aria-label', w('again')); restart.title = w('again')
  caseNo.textContent = active ? w('caseNo') + ' ' + String(number(active)).padStart(2, '0') : 'Sprechstunde'
  document.title = 'Docutis · Sprechstunde' + (active ? ' · ' + w('caseNo') + ' ' + number(active) : '')
  $('tag').textContent = w('simulation')
  restart.hidden = !active || !session.visits.some(v => v.id === active)
  document.body.dataset.place = active ? 'visit' : 'room'
  const steps = $('progress')
  steps.hidden = !active
  if (!active) {
    dispose = mountRoom(app, { lang: language.value, day: session.day, list: queue(session, language.value), legacy }, {
      open, advance() { const due = queue(session, 'de').filter(x => x.dueOn !== null).map(x => x.dueOn); session = { ...session, day: Math.min(...due) }; persist(); show(true) },
      reset() { if (confirm(w('resetAsk'))) { session = fresh(); legacy = false; persist(); show(true) } }
    })
  } else {
    const v = model(session, active, language.value), done = v.stage === 'done'
    if (v.stage !== 'open' && view.stage === undefined) view.tab = 'decide'
    view.stage = v.stage
    if (tab !== view.tab && !top) moved = true
    tab = view.tab
    const total = v.progress.steps + 2, at = Number(v.history.some(q => q.answer)) + Number(v.exam.some(e => e.findings)) + v.progress.decided
    steps.style.setProperty('--at', String(at / total)); steps.setAttribute('aria-valuenow', String(Math.round(at / total * 100))); steps.setAttribute('aria-valuetext', w('step', { a: v.progress.decided, b: v.progress.steps }))
    const next = done ? nextId(session, active) : null
    if (done) { session = acknowledge(session, active); persist() }
    dispose = mount(app, v, event => {
      if (event.type === 'view') return show()
      if (event.type === 'next') return open(next)
      session = record(session, active, event)
      persist()
      show(['commit', 'resume'].includes(event.type))
    }, view, { last: done && !next, sources: done ? sourcesFor(active, new Date().toISOString().slice(0, 10)) : null })
  }
  status.textContent = warning ? w('storage') : damaged ? w('damaged') : ''
  persist()
  window.scrollTo(0, top ? 0 : y)
  // Another tab starts at its first item, never at the old scroll position.
  if (moved) { const start = app.querySelector('.sp-panel').getBoundingClientRect().top + window.scrollY - 116; if (y > start) window.scrollTo(0, Math.max(0, start)) }
  const target = view.focus && active ? app.querySelector('[data-key="' + view.focus + '"]') : null
  if (target) { target.focus({ preventScroll: true }); if (!top) target.scrollIntoView({ block: 'nearest' }) }
  else if (top) app.focus({ preventScroll: true })
  view.focus = null
}
home.onclick = () => { if (active) { active = null; show(true); if (history.state?.visit) history.back() } else location.assign(location.pathname.endsWith('/consultations.html') ? 'index.html' : '../../index.html') }
language.onchange = () => { try { sessionStorage.setItem(key + '.language', language.value) } catch { warning = true } show() }
restart.onclick = () => { if (confirm(words(language.value)('again') + '?')) { session = again(session, active); open(active) } }
theme.onclick = () => { const dark = document.documentElement.classList.toggle('ac-dark'); document.documentElement.classList.toggle('ac-light', !dark); try { localStorage.setItem('docutis-ac-mode', dark ? 'dark' : 'light') } catch { /* The choice then lasts for this page only. */ } }
const place = read(session_, here)
if (place && queue(session, 'de').some(x => x.id === place)) {
  active = place
  // Resume where the learner was. Anything that no longer fits is ignored.
  try {
    const saved = JSON.parse(read(session_, desk)), step = model(session, active, 'de').steps.find(s => !s.picks)
    if (['history', 'exam', 'tests', 'decide'].includes(saved.tab)) view.tab = saved.tab
    if (step && Array.isArray(saved.picks) && saved.picks.length <= step.pick[1] && saved.picks.every(id => step.options.some(o => o.id === id))) view.picks = [...new Set(saved.picks)]
    if (step?.ranked && ['low', 'medium', 'high'].includes(saved.confidence)) view.confidence = saved.confidence
  } catch { /* Start at the history then. */ }
}
show(true)
