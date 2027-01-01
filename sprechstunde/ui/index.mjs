import { figures } from '../pilot/illustrated.mjs'
// Sprechstunde interface. Safe to import in Node: no page or storage access at the top level.
// Renders only the projected model from shared/contract.mjs viewFor(). The caller owns events, storage and navigation.
import { confidence } from '../shared/contract.mjs'
import { tables, themes, words } from './labels.mjs'

const paths = {
  back: 'M12.5 4 6.5 10l6 6', next: 'M7.5 4l6 6-6 6', down: 'M4 7.5l6 6 6-6', plus: 'M10 4v12M4 10h12', check: 'M4 10.5l4 4 8-9', minus: 'M5 10h10', cross: 'M5 5l10 10M15 5L5 15',
  question: 'M7.4 7.6a2.7 2.7 0 1 1 3.9 2.4c-.9.5-1.3 1-1.3 2M10 14.8v.2', alert: 'M10 3.2 18 17H2L10 3.2ZM10 8v4M10 14.4v.2', clock: 'M10 2.8a7.2 7.2 0 1 0 0 14.4 7.2 7.2 0 0 0 0-14.4ZM10 6v4.3l2.8 1.7',
  record: 'M5 2.8h7l3 3v11.4H5V2.8ZM7.6 9h4.8M7.6 12h4.8', info: 'M10 2.8a7.2 7.2 0 1 0 0 14.4 7.2 7.2 0 0 0 0-14.4ZM10 9.2v4.4M10 6.4v.2', tube: 'M7 2.8h6v3H7v-3ZM6 5.8h8l-1 11.4H7L6 5.8ZM8 10h4', near: 'M4 8c2-2 4 2 6 0s4-2 6 0M4 12.5c2-2 4 2 6 0s4-2 6 0', moon: 'M15.8 12A6.6 6.6 0 0 1 8 4.2 6.6 6.6 0 1 0 15.8 12Z', ring: 'M10 6.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z'
}
const gradeIcon = { supported: 'check', alternative: 'near', conditional: 'question', incomplete: 'question', unnecessary: 'minus', unsafe: 'alert' }
const kindIcon = { positive: 'plus', negative: 'minus', unknown: 'question', unavailable: 'cross', neutral: 'ring', pending: 'clock' }

function kit(doc, listen) {
  const h = (tag, attrs, ...kids) => {
    const node = doc.createElement(tag)
    for (const [k, v] of Object.entries(attrs ?? {})) {
      if (v === undefined || v === null || v === false) continue
      if (k === 'on') for (const [type, fn] of Object.entries(v)) listen(node, type, fn)
      else node.setAttribute(k, v === true ? '' : String(v))
    }
    const list = kids.flat(4).filter(k => k !== null && k !== undefined && k !== false && k !== '')
    if (list.length === 1 && typeof list[0] === 'string') node.textContent = list[0]
    else for (const kid of list) node.appendChild(typeof kid === 'string' ? h('span', null, kid) : kid)
    return node
  }
  const icon = (name, cls = '') => {
    const ns = 'http://www.w3.org/2000/svg', svg = doc.createElementNS(ns, 'svg'), path = doc.createElementNS(ns, 'path')
    for (const [k, v] of Object.entries({ viewBox: '0 0 20 20', 'aria-hidden': 'true', class: 'sp-icon ' + cls })) svg.setAttribute(k, v)
    path.setAttribute('d', paths[name])
    svg.appendChild(path)
    return svg
  }
  return { h, icon }
}
const safeUrl = value => { try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password } catch { return false } }

export function start(root, lang) {
  const doc = root.ownerDocument, bound = []
  const listen = (node, type, fn) => { node.addEventListener(type, fn); bound.push([node, type, fn]) }
  while (root.children.length) root.removeChild(root.children[0])
  const end = () => { for (const [node, type, fn] of bound.splice(0)) node.removeEventListener(type, fn); while (root.children.length) root.removeChild(root.children[0]) }
  return { ...kit(doc, listen), w: words(lang), end, doc, quoted: s => (lang === 'de' ? '„' : '“') + s + (lang === 'de' ? '“' : '”') }
}

export function illustration(h, w, id, lang) {
  if (!figures[id]) return null
  const [file, credit, alt] = figures[id]
  const base = location.pathname.endsWith('/consultations.html') ? '' : '../../'
  return h('figure', { class: 'sp-illustration visit-photo' },
    h('img', { src: base + 'assets/media/consultations/' + file + '.png', alt: alt[lang] }),
    h('figcaption', null, w('publication'), ' · ' + credit + ' · Fig. 1 · ',
      h('a', { href: 'https://creativecommons.org/licenses/by/4.0/', target: '_blank', rel: 'noopener noreferrer' }, 'CC BY 4.0')))
}

export const blankView = () => ({ tab: 'history', picks: [], confidence: null, open: [], focus: null })

// ---------- Consultation ----------
export function mount(root, model, emit, view = blankView(), extra = {}) {
  const { h, icon, w, end, quoted } = start(root, model.lang)
  if (model.stage !== 'open' && !['decide', 'history', 'exam', 'tests'].includes(view.tab)) view.tab = 'decide'
  const update = change => { Object.assign(view, change); emit({ type: 'view' }) }
  const label = key => h('span', { class: 'sp-sr' }, key)
  const kindMark = (kind, text) => h('span', { class: 'sp-kind sp-kind-' + kind }, icon(kindIcon[kind]), label((text ?? (kind === 'pending' ? w('pending') : w(kind))) + ': '))
  const item = (n, aspect) => h('li', { class: 'sp-finding' }, kindMark(n.kind), h('span', { class: 'sp-finding-body' }, aspect ? h('span', { class: 'sp-aspect' }, aspect) : null, h('span', null, n.text), n.conflict ? h('span', { class: 'sp-conflict' }, icon('alert'), h('span', null, w('conflict'))) : null))
  const basis = s => { const nums = [...new Set((s.refs ?? []).map(r => extra.sources?.findIndex(x => x.id === r[0]) + 1).filter(Boolean))]
    return h('span', { class: 'sp-basis' }, w('b_' + s.basis) + (nums.length ? ' [' + nums.join(', ') + ']' : '')) }
  const say = (s, cls = '') => h('p', { class: 'sp-say ' + cls }, h('span', null, s.text), basis(s))
  const grade = (g, name = g) => h('span', { class: 'sp-grade sp-grade-' + g }, icon(gradeIcon[g]), h('span', null, w('g_' + name)))
  // Open sections survive the next render.
  const fold = (key, title, body, { open = false, meta = null, cls = '' } = {}) => {
    const isOpen = view.open.includes(key) !== open // The list stores what differs from the default.
    const node = h('details', { class: 'sp-fold ' + cls, open: isOpen, on: { toggle: e => {
      const now = Boolean(e.target.open), differs = now !== open
      view.open = view.open.filter(k => k !== key).concat(differs ? [key] : [])
    } } }, h('summary', { 'data-key': 'fold-' + key }, h('span', { class: 'sp-fold-title' }, title), meta, icon('down', 'sp-chevron')), h('div', { class: 'sp-fold-body' }, body))
    return node
  }

  const asked = model.history.filter(q => 'answer' in q), exams = model.exam.filter(e => e.findings), ordered = (model.tests ?? []).filter(i => i.status)
  const count = asked.length + exams.length + ordered.length

  function medCard(m) {
    const row = r => h('div', { class: 'sp-med-row' + (r.value === null ? ' sp-open' : '') }, h('dt', null, w.med(r.aspect)), h('dd', null, r.value ?? w('notYet')))
    const pack = m.rows.filter(r => !r.reported), told = m.rows.filter(r => r.reported)
    return h('section', { class: 'sp-med', 'aria-label': w('medCard') + ': ' + m.name },
      h('header', null, icon('tube'), h('strong', null, m.name)),
      pack.length ? [h('p', { class: 'sp-label' }, w('medLabel')), h('dl', null, pack.map(row))] : null,
      told.length ? [h('p', { class: 'sp-label' }, w('medUse')), h('dl', null, told.map(row))] : null)
  }

  function record() {
    const block = (title, body) => h('section', { class: 'sp-record-block' }, h('h3', null, title), body)
    return h('div', { class: 'sp-record' },
      h('p', { class: 'sp-record-who' }, h('strong', null, model.patient.who), h('span', null, model.patient.visit)),
      count ? null : h('p', { class: 'sp-muted' }, w('recordEmpty')),
      asked.length ? block(w('tabHistory'), h('ul', null, asked.map(q => item(q.note)))) : null,
      model.meds.length ? block(w('med'), model.meds.map(medCard)) : null,
      exams.length ? block(w('tabExam'), h('ul', null, exams.flatMap(e => e.findings.map(f => item(f, w.aspect(f.aspect)))))) : null,
      ordered.length ? block(w('tabTests'), h('ul', null, ordered.map(i => i.result ? item(i.result, i.label) : item({ kind: 'pending', text: w('pending') }, i.label)))) : null,
      model.scene ? block(model.external ? w('handover') : model.scene.when, h('ul', null, model.scene.findings.map(f => item(f)))) : null,
      count && model.unasked.length ? block(w('unaskedOnly'), h('p', { class: 'sp-muted' }, model.unasked.map(w.topic).join(' · '))) : null,
      h('p', { class: 'sp-foot' }, w('recordNote')))
  }

  // ---- Workspace tabs
  function historyTab() {
    const groups = Object.entries(themes).map(([key, { topics }]) => [key, model.history.filter(q => topics.includes(q.topic)).sort((a, b) => topics.indexOf(a.topic) - topics.indexOf(b.topic))]).filter(([, list]) => list.length)
    return [h('h2', { class: 'sp-sr' }, w('tabHistory')), model.stage === 'open' ? h('p', { class: 'sp-hint' }, w('historyHint') + (model.urgent && !model.progress.decided ? ' ' + w('urgentHint') : '')) : null, groups.length ? null : h('p', { class: 'sp-muted' }, w('nothingAsked')), groups.map(([key, list], i) =>
      fold('t-' + key, w.theme(key), list.map(q => 'answer' in q
        ? h('div', { class: 'sp-turn', 'data-key': q.id, tabindex: '-1' }, h('p', { class: 'sp-q' }, q.question), h('p', { class: 'sp-a' }, quoted(q.answer)),
          q.note.conflict ? h('p', { class: 'sp-conflict' }, icon('alert'), h('span', null, w('conflict'))) : null, q.med ? medCard(model.meds.find(m => m.id === q.med)) : null)
        : h('button', { type: 'button', class: 'sp-ask', 'data-key': q.id, on: { click: () => { view.focus = q.id; emit({ type: 'ask', id: q.id }) } } }, h('span', null, h('small', null, w.topic(q.topic) + (q.further ? ' · ' + w('further') : '')), h('span', null, q.question)), icon('plus'))),
      { open: i === 0 || model.stage !== 'open', meta: h('span', { class: 'sp-count' }, list.filter(q => 'answer' in q).length + '/' + list.length, label(' ' + w('asked'))) }))]
  }
  function examTab() {
    return [model.stage === 'open' ? h('p', { class: 'sp-hint' }, w('examHint')) : null, h('div', { class: 'sp-stack' }, model.exam.map(e => e.findings
      ? h('section', { class: 'sp-result', 'data-key': e.id, tabindex: '-1' }, h('h3', null, e.label), h('ul', null, e.findings.map(f => item(f, w.aspect(f.aspect)))), e.id === 'e01' ? illustration(h, w, model.id, model.lang) : null)
      : h('button', { type: 'button', class: 'sp-ask sp-solo', 'data-key': e.id, on: { click: () => { view.focus = e.id; emit({ type: 'examine', id: e.id }) } } }, h('span', null, e.label), h('span', { class: 'sp-verb' }, w('perform')))))]
  }
  const gate = () => h('div', { class: 'sp-gate' }, h('p', null, w('gate')), h('button', { type: 'button', class: 'sp-second', on: { click: () => update({ tab: 'exam' }) } }, w('toExam')))
  function testsTab() {
    if (!model.tests) return gate()
    return [model.stage === 'open' ? h('p', { class: 'sp-hint' }, w('testsHint')) : null, model.tests.length ? null : h('p', { class: 'sp-muted' }, w('noTests')), h('div', { class: 'sp-stack' }, model.tests.map(i => i.status
      ? h('section', { class: 'sp-result', 'data-key': i.id, tabindex: '-1' }, h('h3', null, i.label), h('ul', null, i.result ? item(i.result) : item({ kind: 'pending', text: w('pending') })))
      : h('button', { type: 'button', class: 'sp-ask sp-solo', 'data-key': i.id, on: { click: () => { view.focus = i.id; emit({ type: 'test', id: i.id }) } } }, h('span', null, i.label), h('span', { class: 'sp-verb' }, w('order')))))]
  }

  const current = model.steps.find(s => !s.picks)
  const ready = () => current && view.picks.length >= current.pick[0] && (!current.ranked || view.confidence)
  function choose(id) {
    const max = current.pick[1], has = view.picks.includes(id)
    view.picks = max === 1 ? [id] : has ? view.picks.filter(x => x !== id) : view.picks.length < max ? [...view.picks, id] : view.picks
    update({ focus: 'opt-' + id })
  }
  const rate = c => update({ confidence: c, focus: 'sure-' + c })
  function stepForm(s) {
    const [a, b] = s.pick, how = b === 1 ? w('pickOne') : a === b ? w('pickExact', { b }) : w('pickRange', { a, b })
    return h('form', { class: 'sp-step', novalidate: true, on: { submit: e => { e.preventDefault(); commit() } } },
      h('p', { class: 'sp-eyebrow' }, w('step', { a: model.progress.decided + 1, b: model.progress.steps }) + ' · ' + w(s.kind)),
      h('h2', { 'data-key': 'step', tabindex: '-1', id: 'sp-prompt' }, s.prompt),
      h('p', { class: 'sp-hint' }, how + (s.ranked && b > 1 ? ' · ' + w('rankHint') : '')),
      h('div', { class: 'sp-options', role: b === 1 ? 'radiogroup' : 'group', 'aria-labelledby': 'sp-prompt' }, s.options.map((o, i) => {
        const place = view.picks.indexOf(o.id), on = place >= 0, full = b > 1 && !on && view.picks.length >= b
        return h('button', { type: 'button', class: 'sp-option' + (on ? ' is-on' : ''), role: b === 1 ? 'radio' : 'checkbox', 'aria-checked': String(on), 'aria-disabled': full ? 'true' : null, 'data-key': 'opt-' + o.id,
          tabindex: b === 1 && !(on || (!view.picks.length && i === 0)) ? '-1' : '0', on: { click: () => choose(o.id), keydown: e => {
            if (b !== 1 || !['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return
            e.preventDefault(); const n = s.options.length; choose(s.options[(i + (['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : n - 1)) % n].id)
          } } },
        h('span', { class: 'sp-mark' + (b === 1 ? ' is-radio' : '') }, on ? (s.ranked && b > 1 ? h('b', null, String(place + 1)) : b === 1 ? null : icon('check')) : null), h('span', null, o.label, on && s.ranked && b > 1 && place === 0 ? h('small', null, w('leading')) : null))
      })),
      s.ranked ? h('div', { class: 'sp-sure' }, h('p', { id: 'sp-sure' }, w('sure')), h('div', { class: 'sp-segments', role: 'radiogroup', 'aria-labelledby': 'sp-sure' }, confidence.map((c, i) =>
        h('button', { type: 'button', role: 'radio', 'aria-checked': String(view.confidence === c), 'data-key': 'sure-' + c, tabindex: view.confidence === c || (!view.confidence && i === 0) ? '0' : '-1', on: { click: () => rate(c), keydown: e => {
          const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: 2, ArrowLeft: 2 }[e.key]
          if (step) { e.preventDefault(); rate(confidence[(i + step) % 3]) }
        } } }, w(c))))) : null,
      model.stage === 'open' && model.progress.last ? h('p', { class: 'sp-hint' }, w('closing')) : null)
  }
  const verdicts = (s, chosen) => h('ul', { class: 'sp-verdicts' }, s.options.filter(o => s.picks.includes(o.id) === chosen).sort((a, b) => s.picks.indexOf(a.id) - s.picks.indexOf(b.id))
    .map(o => h('li', null, h('p', { class: 'sp-verdict-head' }, h('strong', null, o.label), grade(o.grade, s.kind === 'differential' && o.grade === 'incomplete' ? 'partial' : o.grade)), say(o.why))))
  function decideTab() {
    if (!model.steps.length) return gate()
    const past = model.steps.filter(s => s.picks), out = []
    if (model.needsReport) out.push(h('section', { class: 'sp-scene', 'data-key': 'step', tabindex: '-1' }, w('handover')))
    if (model.scene) out.push(h('section', { class: 'sp-scene' }, h('p', { class: 'sp-eyebrow' }, model.scene.when), h('p', { class: 'sp-scene-text' }, model.scene.text), model.scene.findings.length ? h('ul', null, model.scene.findings.map(f => item(f))) : null, h('p', { class: 'sp-foot' }, w(model.external ? 'handover' : 'sceneNote'))))
    const latest = past.at(-1)
    if (model.urgent && latest?.options[0].grade) out.push(h('section', { class: 'sp-now' + (latest.options.some(o => latest.picks.includes(o.id) && o.grade === 'unsafe') ? ' is-risk' : ''), 'data-key': 'now', tabindex: '-1', 'aria-label': w('nowTitle') }, h('p', { class: 'sp-eyebrow' }, w('nowTitle')), verdicts(latest, true)))
    if (current) out.push(stepForm(current))
    if (!current && model.stage === 'open') out.push(gate())
    if (model.stop) out.push(h('section', { class: 'sp-now is-risk', role: 'alert' },
      h('strong', null, w('stop')), h('ul', null, model.stop.map(label => h('li', null, label)))))
    if (model.stage === 'waiting') out.push(h('section', { class: 'sp-scene' }, icon('clock', 'sp-big'), h('h2', { 'data-key': 'step', tabindex: '-1' }, w('waitingTitle') + ': ' + model.appointment.when), h('p', null, w('waitingText'))))
    if (past.length) out.push(fold('past', w('committed'), past.map(s => h('div', { class: 'sp-past' }, h('p', { class: 'sp-label' }, s.prompt), h('ul', null, s.picks.map(id => h('li', null, s.options.find(o => o.id === id).label))))), { meta: h('span', { class: 'sp-count' }, past.length + '/' + model.progress.steps) }))
    return out
  }
  function commit() {
    if (!ready()) { notice.textContent = w(current && view.picks.length >= current.pick[0] ? 'selectSure' : 'select'); return }
    const event = { type: 'commit', step: current.id, picks: [...view.picks], confidence: current.ranked ? view.confidence : null }
    Object.assign(view, { picks: [], confidence: null, focus: model.urgent ? 'now' : 'step' })
    emit(event)
  }

  // ---- Senior review
  function reportPage() {
    const r = model.report, section = (key, title, body, o) => fold('r-' + key, title, body, o)
    const lines = rows => h('ul', { class: 'sp-lines' }, rows.map(x => h('li', { class: x.safety ? 'is-safety' : null }, h('p', null, h('strong', null, x.text), x.late ? h('span', { class: 'sp-late' }, w('late')) : null), say(x.why))))
    const audit = (part, done = 'used') => { const risk = part.missed.filter(x => x.safety), rest = part.missed.filter(x => !x.safety)
      return [risk.length ? [h('h3', { class: 'is-safety' }, w('missedSafety')), lines(risk)] : null, rest.length ? [h('h3', null, w('missed')), lines(rest)] : null, part.missed.length ? null : h('p', { class: 'sp-muted' }, w('nothingMissed')), part.used.length ? [h('h3', null, w(done)), lines(part.used)] : null] }
    const gapCount = part => part.missed.length ? h('span', { class: 'sp-count' + (part.missed.some(x => x.safety) ? ' is-safety' : '') }, part.missed.length + ' ' + w('missed').toLocaleLowerCase(model.lang)) : h('span', { class: 'sp-count' }, icon('check'))
    const paper = (l, own) => { const d = r.documentation[l]; return h('div', { class: 'sp-paper', lang: l }, own ? h('p', { class: 'sp-label' }, w('docOwn')) : null,
      ['history', 'medication', 'exam', 'tests', 'assessment', 'plan', 'followup', 'review', 'unasked', 'unexamined'].filter(k => d[k].length || ['history', 'exam'].includes(k)).map(k => h('div', { class: k.startsWith('un') ? 'sp-paper-gap' : null }, h('h4', null, w.doc(k, l)), k === 'medication' ? d[k].map(x => h('p', null, x)) : h('p', null, d[k].length ? (k === 'unasked' ? d[k].map(x => tables.topic[x][{ de: 0, tr: 1, en: 2 }[l]]).join(', ') : d[k].map(s => s.replace(/[.]$/, '')).join('. ')) + '.' : '–')))) }
    const poor = model.steps.flatMap(s => s.options.filter(o => s.picks.includes(o.id) && o.grade === 'unsafe'))
    return h('div', { class: 'sp-report' },
      h('header', null, h('p', { class: 'sp-eyebrow' }, w('report')), h('h1', { 'data-key': 'step', tabindex: '-1' }, r.takeaway.text), h('p', { class: 'sp-foot' }, w('objective') + ': ' + r.objective + ' ' + r.second)),
      poor.length ? h('section', { class: 'sp-now' }, h('p', { class: 'sp-eyebrow' }, w('g_unsafe')), h('ul', { class: 'sp-verdicts' }, poor.map(o => h('li', null, h('strong', null, o.label), say(o.why))))) : null,
      section('decisions', w('decisions'), [h('p', { class: 'sp-foot' }, w('gradeNote')), model.steps.map(s => h('section', { class: 'sp-review-step' }, h('h3', null, s.prompt), verdicts(s, true), s.options.some(o => !s.picks.includes(o.id)) ? fold('o-' + s.id, w('more'), verdicts(s, false), { cls: 'sp-inner' }) : null))], { open: true }),
      section('summary', w('summary'), [say(r.summary), h('h3', null, w('diagnosis')), say(r.diagnosis)], { open: true }),
      section('ddx', w('ddx'), h('ul', { class: 'sp-lines' }, r.differentials.map(x => h('li', null, h('p', null, h('strong', null, x.name)), say(x.note))))),
      section('hx', w('hx'), audit(r.history), { meta: gapCount(r.history) }),
      section('exam', w('examReview'), [say(r.exam), audit(r.examination, 'usedExam')], { meta: gapCount(r.examination) }),
      r.tests.length ? section('tests', w('testsReview'), h('ul', { class: 'sp-verdicts' }, r.tests.map(i => h('li', null, h('p', { class: 'sp-verdict-head' }, h('strong', null, i.label), i.ordered ? grade(i.grade) : h('span', { class: 'sp-late' }, w('notOrdered'))), say(i.why))))) : null,
      r.medication ? section('med', w('med'), [r.medication.identified ? null : h('p', { class: 'sp-conflict' }, icon('info'), h('span', null, w('medOpen'))), say(r.medication), model.meds.map(medCard)]) : null,
      section('safety', w('safety'), r.safety.map(s => say(s, 'is-safety'))),
      section('fu', w('fu'), say(r.followup)), section('changes', w('changes'), say(r.changes)), section('reconsider', w('reconsider'), say(r.reconsider)),
      section('detail', w('detail'), r.detail.map(s => say(s))),
      section('doc', w('doc'), [h('p', { class: 'sp-foot' }, w('docNote') + ' ' + w('choiceNote')), paper('de'), model.lang === 'de' ? null : paper(model.lang, true)]),
      section('refs', w('refs'), [h('ol', { class: 'sp-refs' }, (extra.sources ?? []).filter(s => safeUrl(s.url)).map(s => h('li', null, h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.title), h('span', null, s.version + ' · ' + s.places.join(' · ')), s.validity ? h('span', { class: 'sp-late' }, !s.validity.until ? w('checkSource') : w(s.validity.expired ? 'expired' : 'expiring', { a: s.validity.until })) : null))), h('h3', null, w('gaps')), h('ul', { class: 'sp-plain' }, r.gaps.map(g => h('li', null, g)))]))
  }

  // ---- Frame
  const done = model.stage === 'done'
  const tabs = ['history', 'exam', 'tests', 'decide'], names = { history: w('tabHistory'), exam: w('tabExam'), tests: w('tabTests'), decide: w('tabDecide') }
  const notice = h('p', { class: 'sp-notice', role: 'status' })
  const dialog = h('dialog', { class: 'sp-sheet', 'aria-label': w('recordTitle') })
  const openRecord = () => { while (dialog.children.length) dialog.removeChild(dialog.children[0])
    dialog.appendChild(h('header', null, h('h2', null, w('recordTitle')), h('button', { type: 'button', class: 'sp-iconbtn', 'aria-label': w('close'), on: { click: () => dialog.close() } }, icon('cross'))))
    dialog.appendChild(record()); dialog.showModal?.() }
  const go = tab => update({ tab, focus: 'tab-' + tab })
  // The offline clinic also offers a single action to inspect the presenting lesion.
  const skin = figures[model.id] && model.stage === 'open' && view.tab === 'history' &&
    model.exam.find(e => e.id === 'e01' && !e.findings)
  const primary = skin ? [skin.label, () => {
    view.tab = 'exam'
    view.focus = skin.id
    emit({ type: 'examine', id: skin.id })
  }] : done ? [w(extra.last ? 'room' : 'next'), () => emit({ type: 'next' })] : model.stage === 'waiting' ? [w('resume'), () => { view.focus = 'step'; view.tab = 'decide'; emit({ type: 'resume' }) }]
    : view.tab === 'decide' && model.needsReport ? [w('requestRecords'), () => { view.focus = 'step'; emit({ type: 'request' }) }]
    : model.urgent && !model.progress.decided && view.tab !== 'decide' ? [w('urgency'), () => go('decide')]
    : view.tab === 'history' && model.stage === 'open' ? [w('toExamNext'), () => go('exam')] : view.tab === 'exam' && model.stage === 'open' ? [w(model.tests?.length === 0 ? 'toDecide' : 'toTests'), () => go(model.tests?.length === 0 ? 'decide' : 'tests')]
    : view.tab !== 'decide' ? [w('toDecide'), () => go('decide')] : current ? [w('commit'), commit] : [w('toExam'), () => go('exam')]
  const idle = view.tab === 'decide' && current && !ready()
  const page = h('article', { class: 'sp-visit', 'data-stage': model.stage },
    done ? null : h('header', { class: 'sp-patient' + (view.tab === 'history' && model.stage === 'open' ? '' : ' is-slim') },
      h('div', { class: 'sp-patient-id' }, h('strong', null, model.patient.who), h('span', null, model.patient.visit)),
      h('figure', null, h('figcaption', null, w(model.speaker)), h('blockquote', null, quoted(model.opening)))),
    done ? null : h('div', { class: 'sp-tabs', role: 'tablist', 'aria-label': w('tabs') }, tabs.map(t => h('button', { type: 'button', role: 'tab', id: 'sp-tab-' + t, 'aria-selected': String(view.tab === t), 'aria-controls': 'sp-panel', tabindex: view.tab === t ? '0' : '-1', 'data-key': 'tab-' + t,
      on: { click: () => go(t), keydown: e => { const d = { ArrowRight: 1, ArrowLeft: 3 }[e.key]; if (d) { e.preventDefault(); go(tabs[(tabs.indexOf(t) + d) % 4]) } } } }, names[t]))),
    h('div', done ? { class: 'sp-panel' } : { class: 'sp-panel', id: 'sp-panel', role: 'tabpanel', 'aria-labelledby': 'sp-tab-' + view.tab }, done ? reportPage() : { history: historyTab, exam: examTab, tests: testsTab, decide: decideTab }[view.tab]()))
  root.appendChild(h('div', { class: 'sp-layout' }, page, h('aside', { class: 'sp-aside', 'aria-label': w('recordTitle') }, h('h2', null, w('recordTitle')), record())))
  root.appendChild(h('div', { class: 'sp-bar' }, notice, h('div', { class: 'sp-bar-row' },
    h('button', { type: 'button', class: 'sp-second sp-record-btn', 'data-key': 'record', on: { click: openRecord } }, icon('record'), h('span', null, w('record')), h('span', { class: 'sp-count' }, String(count))),
    h('button', { type: 'button', class: skin ? 'sp-primary sp-primary-btn' : 'sp-primary', 'data-key': 'primary', 'aria-disabled': idle ? 'true' : null, on: { click: primary[1] } }, h('span', null, primary[0]), idle || (view.tab === 'decide' && current) ? null : icon('next')))))
  root.appendChild(dialog)
  return end
}

// ---------- Waiting room ----------
export function mountRoom(root, { lang, day, list, legacy, expanded }, on) {
  const { h, icon, w, end, quoted } = start(root, lang)
  const groups = { ready: 'groupReady', results: 'groupResults', resume: 'groupResume', pending: 'groupPending', waiting: 'groupWaiting', new: 'groupNew', read: 'groupRead' }
  function filter(event) {
    const term = event.target.value.trim().toLocaleLowerCase(lang)
    for (const group of root.querySelectorAll('[data-group]')) {
      let matches = 0
      for (const row of group.querySelectorAll('li')) {
        row.hidden = !row.textContent.toLocaleLowerCase(lang).includes(term)
        if (!row.hidden) matches++
      }
      group.hidden = !matches
      group.querySelector('.sp-count').textContent = String(matches)
    }
    root.querySelector('output').textContent = String(root.querySelectorAll('li:not([hidden])').length) + ' / ' + list.length
  }
  root.appendChild(h('div', { class: 'sp-room' },
    h('header', null, h('p', { class: 'sp-eyebrow' }, w('roomLead') + ' · ' + w('day') + ' ' + (day + 1)), h('h1', null, w('room')),
      h('details', { class: 'sp-about' }, h('summary', null, icon('info'), h('span', null, w('aboutShort'))), h('p', null, w('about')))),
    h('div', { class: 'sp-calendar' },
      h('button', { type: 'button', class: 'sp-second', id: 'advance', on: { click: on.advance } }, icon('clock'), w('nextDay')),
      list.some(x => x.group === 'waiting' && x.dueOn > day + 1) ? h('button', { type: 'button', class: 'sp-link', on: { click: on.jump } }, w('advance')) : null),
    legacy ? h('p', { class: 'sp-legacy', role: 'status' }, w('migrated')) : null,
    expanded ? h('div', { class: 'sp-search' },
      h('input', { id: 'lookup', type: 'search', autocomplete: 'off', 'aria-label': w('search'), placeholder: w('search'), on: { input: filter } }),
      h('output', { for: 'lookup' }, String(list.length)),
      h('button', { type: 'button', class: 'sp-link', on: { click: on.collapse } }, w('collapse'))) : null,
    Object.entries(groups).map(([group, title]) => {
      const all = list.filter(x => (x.section ?? x.group) === group)
      const rows = group === 'new' && !expanded ? all.slice(0, 8) : all
      return rows.length ? h('section', { 'data-group': group }, h('h2', null, w(title), h('span', { class: 'sp-count' }, rows.length < all.length ? rows.length + ' / ' + all.length : String(all.length))), h('ul', null, rows.map(x =>
        h('li', null, h('button', { type: 'button', class: 'sp-patient-row', 'data-key': x.id, 'data-case': x.id, 'data-visit': x.id, on: { click: () => on.open(x.id) } },
          h('span', { class: 'sp-no' }, String(x.number).padStart(2, '0')),
          h('span', { class: 'sp-row-main' }, x.who ? h('span', { class: 'sp-row-top' }, h('strong', null, x.who), x.visit ? h('span', null, x.visit) : null) : null, h('span', { class: 'sp-row-quote' }, quoted(x.opening)),
            x.dueOn != null || x.former ? h('span', { class: 'sp-row-meta' }, x.dueOn != null ? w('day') + ' ' + (x.dueOn + 1) : null,
              x.former ? w('former') : null) : null), icon('next'))))),
        rows.length < all.length ? h('button', { type: 'button', class: 'sp-second sp-expand quiet', id: 'expand',
          on: { click: () => on.expand(all[rows.length].id) } }, w('expand', { a: all.length - rows.length }), icon('down')) : null) : null
    }),
    h('footer', null, day || list.some(x => x.group !== 'new') ? h('button', { type: 'button', class: 'sp-link', id: 'reset', on: { click: on.reset } }, w('reset')) : null)))
  return end
}
