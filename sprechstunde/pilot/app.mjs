import { acknowledge, again, fresh, migrate, model, nextId, number, queue, record, recover } from './session.mjs'
import { blankView, mount, mountRoom } from '../ui/index.mjs'
import { words } from '../ui/labels.mjs'
import { references, drafts } from './catalogue.mjs'
import { mountShort } from '../ui/compact.mjs'

const $ = id => document.getElementById(id)
const app = $('app'), language = $('language'), home = $('home'), status = $('status'), restart = $('restart'), theme = $('theme'), caseNo = $('case')
const key = 'docutis.sprechstunde.pilot.tab', stored = key + '.v2', older = key + '.v1', here = key + '.place', desk = key + '.view'
const read = (store, name) => { try { return store().getItem(name) } catch { return null } }
const session_ = () => sessionStorage, local = () => localStorage
let expanded = false
function versionOf(id) {
  return session.visits.find(v => v.id === id)?.version ?? drafts.get(id).version
}
function returnToRoom() {
  const id = active
  active = null
  show(true)
  let row = app.querySelector('[data-case="' + id + '"]')
  if (!row && id) {
    expanded = true
    show()
    row = app.querySelector('[data-case="' + id + '"]')
  }
  row?.focus()
}
let session = fresh(), active = null, view = blankView(), dispose, warning = false, legacy = false, damaged = false, tab = null
{
  const preferred = read(session_, key + '.language') ?? read(session_, older + '.language') ?? read(local, 'docutis-language')
  if (['de', 'tr', 'en'].includes(preferred)) language.value = preferred
  try {
    const saved = sessionStorage.getItem(stored), old = sessionStorage.getItem(older)
    if (saved) { const found = recover(saved); session = found.session; damaged = found.lost }
    else if (old) { session = migrate(old); legacy = JSON.parse(old)?.visits?.length > 0; sessionStorage.setItem(key + '.language', language.value) }
  } catch { warning = true }
}
function persist() {
  try {
    sessionStorage.setItem(stored, JSON.stringify(session))
    if (active) {
      sessionStorage.setItem(here, active)
      const { tab, picks, confidence, action, reason, open, step } = view
      sessionStorage.setItem(desk + '.' + active, JSON.stringify({ version: versionOf(active), step, tab, picks, confidence, action, reason, open }))
    } else sessionStorage.removeItem(here)
    warning = false
  } catch { warning = true }
}
function resumeView(id) {
  view = blankView()
  if (!id) return
  try {
    const saved = JSON.parse(read(session_, desk + '.' + id) ?? (read(session_, here) === id ? read(session_, desk) : null))
    if (!saved || (saved.version != null && saved.version !== versionOf(id))) return
    const v = model(session, id, 'de')
    const step = v.steps?.find(s => !s.picks)
    if (v.stage !== 'open' && !v.compact) view.tab = 'decide'
    if (saved.version != null && saved.step !== step?.id) return
    view.stage = v.stage
    if (Array.isArray(saved.open)) view.open = saved.open.filter(k => typeof k === 'string')
    if (v.stage === 'exam') {
      if (v.actions.some(x => x.id === saved.action)) view.action = saved.action
      if (v.reasons.some(x => x.id === saved.reason)) view.reason = saved.reason
    }
    if (['history', 'exam', 'tests', 'decide'].includes(saved.tab)) view.tab = saved.tab
    if (v.stage === 'return' && !saved.picks?.length) view.tab = 'decide'
    if (step && Array.isArray(saved.picks) && saved.picks.length <= step.pick[1] && saved.picks.every(id => step.options.some(o => o.id === id))) view.picks = [...new Set(saved.picks)]
    if ((step?.ranked || v.stage === 'exam') && ['low', 'medium', 'high'].includes(saved.confidence)) view.confidence = saved.confidence
  } catch { /* Invalid UI preferences never affect clinical events. */ }
}
// The browser's own Back leads from a visit to the waiting room.
function open(id) {
  // A sandboxed frame may refuse history entries. The visit opens anyway.
  try { history[active ? 'replaceState' : 'pushState']({ visit: id }, '') } catch { /* Only the browser's Back is lost. */ }
  active = id; resumeView(id); show(true)
}
window.onpopstate = e => { const id = e.state?.visit; if (!id) return active && returnToRoom(); active = queue(session, 'de').some(x => x.id === id) ? id : null; resumeView(active); show(true) }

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
    dispose = mountRoom(app, { lang: language.value, day: session.day, list: queue(session, language.value), legacy, expanded }, {
      open,
      expand() { expanded = true; show(); $('lookup').focus() },
      collapse() { expanded = false; show(true); app.focus() },
      advance() { expanded = false; session = { ...session, day: session.day + 1 }; show(true) },
      jump() { expanded = false; const due = queue(session, 'de').filter(x => x.dueOn !== null).map(x => x.dueOn); session = { ...session, day: Math.min(...due) }; persist(); show(true) },
      reset() { if (confirm(w('resetAsk'))) { try {
        for (const row of queue(session, 'de')) sessionStorage.removeItem(desk + '.' + row.id)
        sessionStorage.removeItem(older)
        sessionStorage.removeItem(desk)
      } catch { warning = true }
      expanded = false; session = fresh(); legacy = false; damaged = false; show(true) } }
    })
  } else {
    const v = model(session, active, language.value), done = ['done', 'revealed'].includes(v.stage)
    view.step = v.steps?.find(s => !s.picks)?.id
    const next = done ? nextId(session, active) : null
    if (done) session = acknowledge(session, active)
    const dispatch = event => {
      if (event.type === 'view') return show()
      if (event.type === 'room' || (event.type === 'next' && !next)) return home.click()
      if (event.type === 'next') return open(next)
      session = record(session, active, event)
      show(['commit', 'resume', 'reveal', 'examine'].includes(event.type) && !view.focus)
    }
    if (v.compact) {
      steps.hidden = true
      dispose = mountShort(app, v, dispatch, view, done && model(session, active, 'de'), !next)
    } else {
      if (v.stage !== 'open' && view.stage === undefined) view.tab = 'decide'
      view.stage = v.stage
      if (tab !== view.tab && !top) moved = true
      tab = view.tab
      const total = v.progress.steps + 2, at = Number(v.history.some(q => q.answer)) + Number(v.exam.some(e => e.findings)) + v.progress.decided
      steps.style.setProperty('--at', String(at / total)); steps.setAttribute('aria-valuenow', String(Math.round(at / total * 100))); steps.setAttribute('aria-valuetext', w('step', { a: v.progress.decided, b: v.progress.steps }))
      dispose = mount(app, v, dispatch, view, { last: done && !next, sources: done ? references(active, new Date().toISOString().slice(0, 10)) : null })
    }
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
home.onclick = () => { if (active) { returnToRoom(); if (history.state?.visit) history.back() } else location.assign(location.pathname.endsWith('/consultations.html') ? 'index.html' : '../../index.html') }
language.onchange = () => { try { sessionStorage.setItem(key + '.language', language.value) } catch { warning = true } show() }
restart.onclick = () => { if (confirm(words(language.value)('again') + '?')) { session = again(session, active); view = blankView(); show(true) } }
theme.onclick = () => { const dark = document.documentElement.classList.toggle('ac-dark'); document.documentElement.classList.toggle('ac-light', !dark); try { localStorage.setItem('docutis-ac-mode', dark ? 'dark' : 'light') } catch { /* The choice then lasts for this page only. */ } }
const place = read(session_, here)
if (place && queue(session, 'de').some(x => x.id === place)) {
  active = place
  resumeView(active)
}
show(true)
