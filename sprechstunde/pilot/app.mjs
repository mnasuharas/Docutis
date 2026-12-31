import { figures } from './illustrated.mjs'
import { fresh, restore, model, queue, record, nextId, acknowledge } from './session.mjs'
import { mount } from '../ui/index.mjs'
import { companions } from '../simulations/companions.mjs'
import { evidence } from '../simulations/evidence.mjs'

const app = document.querySelector('#app')
const language = document.querySelector('#language')
const home = document.querySelector('#home')
const status = document.querySelector('#status')
const key = 'docutis.sprechstunde.pilot.tab.v1'
let session = fresh(), active = null, dispose, warning = false
try {
  const preferred = sessionStorage.getItem(key + '.language') || localStorage.getItem('docutis-language')
  if (['de', 'tr', 'en'].includes(preferred)) language.value = preferred
  const saved = sessionStorage.getItem(key)
  if (saved) session = restore(saved)
} catch { warning = true }

const t = (tr, de, en) => ({ tr, de, en })[language.value]
const room = () => t('Bekleme odası', 'Wartezimmer', 'Waiting room')
const day = n => t('Gün ', 'Tag ', 'Day ') + (n + 1)
function persist() {
  try { sessionStorage.setItem(key, JSON.stringify(session)) }
  catch { warning = true }
}
function add(parent, tag, text, cls) {
  const el = document.createElement(tag)
  if (text) el.textContent = text
  if (cls) el.className = cls
  parent.append(el)
  return el
}
function button(parent, text, handler, cls = 'quiet') {
  const el = add(parent, 'button', text, cls)
  el.type = 'button'
  el.onclick = handler
  return el
}
function waiting() {
  const desk = add(app, 'div', '', 'sp-root desk')
  const list = queue(session, language.value)
  add(desk, 'small', 'DOCUTIS   /   ' + t('EĞİTİM TASLAĞI', 'LERNENTWURF', 'TRAINING DRAFT'))
  add(desk, 'h1', room())
  add(desk, 'p', t('Kurgusal vakalar hekim incelemesi bekliyor. İlerleme bu sekmede tutulur. Günler simülasyona aittir.',
    'Fiktive Fälle vor ärztlicher Prüfung. Fortschritt nur in diesem Tab. Die Tage sind simuliert.',
    'Fictional cases awaiting clinical review. Progress stays in this tab. Days are simulated.'))
  add(desk, 'strong', day(session.day))
  button(desk, t('Sonraki gün →', 'Nächster Tag →', 'Next day →'), () => {
    session = { ...session, day: session.day + 1 }
    persist()
    show(null)
  }).id = 'advance'
  const groups = {
    ready: t('Yeni sonuçlar', 'Neue Rückmeldungen', 'New results'),
    resume: t('Yarım kalanlar', 'Fortsetzen', 'Resume'),
    waiting: t('Bekleyen sonuçlar', 'Ausstehende Rückmeldungen', 'Pending results'),
    new: t('Yeni başvurular', 'Neue Vorstellungen', 'New visits'),
    read: t('Geçmiş görüşmeler', 'Bisherige Gespräche', 'Past visits')
  }
  for (const [group, title] of Object.entries(groups)) {
    const entries = list.filter(x => x.group === group)
    if (!entries.length) continue
    const section = add(desk, 'section')
    section.dataset.group = group
    add(section, 'h2', title + ' · ' + entries.length)
    const batch = group === 'new' || group === 'read' ? 8 : entries.length
    let visible = 0
    function appendRows() {
      for (const item of entries.slice(visible, visible + batch)) {
        const row = button(section, '', () => show(item.id), 'sp-wr-row')
        row.dataset.visit = item.id
        add(row, 'span', item.complaint)
        add(row, 'span', item.dueOn !== null ? day(item.dueOn) : '→')
      }
      visible += batch
      if (visible < entries.length) {
        const more = button(section, t('Daha fazla göster', 'Weitere anzeigen', 'Show more') + ' (' + (entries.length-visible) + ')', () => {
          const previous = more.previousElementSibling
          more.remove()
          appendRows()
          previous.nextElementSibling.focus()
        })
      }
    }
    appendRows()
  }
  if (session.visits.length || session.day) button(desk, t('Oturumu sıfırla','Sitzung zurücksetzen','Reset session'), () => {
    if (!confirm(t('Bu sekmedeki alıştırmalar silinsin mi?', 'Übungen in diesem Tab löschen?', 'Clear practice in this tab?'))) return
    session = fresh()
    persist()
    show(null)
  })
}

function illustration(body, v) {
  const [file, credit, alt] = figures[v.id]
  const figure = document.createElement('figure')
  figure.className = 'visit-photo'
  const img = add(figure, 'img')
  img.alt = alt[v.lang]
  const base = location.pathname.endsWith('/consultations.html') ? '' : '../../'
  img.src = base + 'assets/media/consultations/' + file + '.png'
  const caption = add(figure, 'figcaption', t(
    'Yayından örnek görsel. Hasta öyküsü kurgusaldır.',
    'Beispielbild aus einer Publikation. Die Anamnese ist fiktiv.',
    'Published example. The patient history is fictional.'))
  add(caption, 'span', ' · ' + credit + ' · Fig. 1 · ')
  const license = add(caption, 'a', 'CC BY 4.0')
  license.href = 'https://creativecommons.org/licenses/by/4.0/'
  license.target = '_blank'
  license.rel = 'noopener noreferrer'
  if (v.stage === 'revealed') {
    const article = add(caption, 'a', ' · ' + t('Makale', 'Artikel', 'Article'))
    article.href = v.sources[0]
    article.target = '_blank'
    article.rel = 'noopener noreferrer'
  }
  body.prepend(figure)
}

function discuss(parent, v) {
  const c = companions[v.id], lang = v.lang
  const host = add(parent, 'section', '', 'sp-section reading')
  const section = (title, ...lines) => {
    const details = add(host, 'details')
    add(details, 'summary', title)
    for (const line of lines) add(details, 'p', line)
    return details
  }
  section(t('Kıdemli hekim viziti','Oberarztvisite','Senior review'), ...c.oberarzt.map(q => q[lang]))
  const critique = section(t('Asistanın yorumunu değerlendir','Aussage hinterfragen','Critique the inference'), c.teachBack.speaker[lang])
  add(critique, 'blockquote', c.teachBack.flawedInference[lang])
  add(critique, 'p', c.teachBack.prompt[lang])
  const what = section(t('Bir bilgi değişseydi','Was wäre, wenn …','What if…'), c.whatIf.hypothetical[lang])
  const explanation = add(what, 'details')
  add(explanation, 'summary', t('Açıklamayı aç','Einordnung anzeigen','Show discussion'))
  add(explanation, 'p', c.whatIf.discussion[lang])
  const note = section(t('Almanca bulgu örneği','Beispielbefund','German clinical note'))
  add(note, 'p', c.befund.de).lang = 'de'
  if (lang !== 'de') add(note, 'p', c.befund[lang])
  section(t('Tedaviyi tartış','Therapie besprechen','Discuss treatment'), c.therapy[lang])
  const refs = evidence[v.id]
  const sources = section(t('Kaynaklar ve inceleme notları (EN)','Quellen und Prüfhinweise (EN)','Sources and review notes'), ...refs.gaps)
  sources.lang = 'en'
  const used = new Set()
  for (const r of Object.values(refs.fields).flat()) {
    if (used.has(r.url + r.locator)) continue
    used.add(r.url + r.locator)
    const a = add(sources, 'a', r.title + ' · ' + r.version)
    a.href = r.url
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    add(sources, 'p', r.locator)
  }
}

function show(id, question) {
  dispose?.()
  app.replaceChildren()
  active = id
  document.documentElement.lang = language.value
  home.textContent = id ? '← ' + room() : '← Docutis'
  if (!id) waiting()
  else {
    const v = model(session, id, language.value)
    const next = v.decision ? nextId(session, id) : null
    dispose = mount(app, v, event => {
      if (event.type === 'next') return show(next)
      session = record(session, id, event)
      persist()
      show(id, event.id)
    })
    const body = app.querySelector('.sp-body')
    if (figures[id] && ['exam', 'revealed'].includes(v.stage)) illustration(body, v)
    if (v.stage === 'revealed') {
      if (companions[id]) discuss(body, v)
      session = acknowledge(session, id)
      persist()
      if (!next) app.querySelector('.sp-primary-btn').textContent = room()
    } else if (v.stage === 'pending') {
      const choices = add(body, 'div', '', 'reading')
      button(choices, next ? t('Sonucu beklet ve sonraki vakaya geç', 'Später lesen und weiter', 'Read later and continue') : room(), () => show(next))
    }
    if (question) {
      const pos = v.history.findIndex(q => q.id === question)
      app.querySelectorAll('.sp-question-item')[pos]?.querySelector('summary')?.focus()
    }
  }
  status.textContent = warning ? t('Sekme kaydı okunamadı veya yazılamadı.', 'Tab-Speicher nicht verfügbar oder ungültig.', 'Tab storage unavailable or invalid.') : ''
  if (!question) {
    app.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }
}
home.onclick = () => active ? show(null) : location.assign(location.pathname.endsWith('/consultations.html') ? 'index.html' : '../../index.html')
language.onchange = () => {
  try { sessionStorage.setItem(key + '.language', language.value) } catch { warning = true }
  const picks = [...app.querySelectorAll('input:checked')].map(input => input.value)
  show(active)
  for (const input of app.querySelectorAll('input')) if (picks.includes(input.value)) input.click()
}
show(null)
