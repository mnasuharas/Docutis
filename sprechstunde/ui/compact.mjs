import { start } from './index.mjs'
import { figures } from '../pilot/illustrated.mjs'
import { confidence, shuffled } from '../shared/contract.mjs'

// Preserve the original action + rationale pair. No invented answer key or clinical course.
export function mountShort(root, v, emit, view, german, last) {
  const { h, icon, w, end, quoted } = start(root, v.lang)
  const button = (key, cls, label, click, attrs = {}) =>
    h('button', { type: 'button', class: cls, 'data-key': key, on: { click }, ...attrs }, label)
  function illustration() {
    const [file, credit, alt] = figures[v.id]
    const base = location.pathname.endsWith('/consultations.html') ? '' : '../../'
    return h('figure', { class: 'sp-illustration visit-photo' },
      h('img', { src: base + 'assets/media/consultations/' + file + '.png', alt: alt[v.lang] }),
      h('figcaption', null, w('publication'), ' · ' + credit + ' · Fig. 1 · ',
        h('a', { href: 'https://creativecommons.org/licenses/by/4.0/', target: '_blank', rel: 'noopener noreferrer' }, 'CC BY 4.0')))
  }
  const choose = (key, value) => {
    view[key] = value
    view.focus = key + '-' + value
    emit({ type: 'view' })
  }
  const options = (key, title, rows) => h('section', { class: 'sp-step' }, h('h2', null, w(title)),
    h('div', { class: 'sp-options' }, shuffled(v, { id: key, options: rows }).map(({ id, label }) =>
      button(key + '-' + id, 'sp-option' + (view[key] === id ? ' is-on' : ''), [label, icon(view[key] === id ? 'check' : 'ring')],
        () => choose(key, id), { 'aria-pressed': String(view[key] === id) }))))
  const { action, reason, confidence: sure } = view
  const canCommit = action && reason && sure
  const commit = () => emit({ type: 'commit', action, reason, confidence: sure })
  const chosen = (m, field) => m[field + 's'].find(x => x.id === v.decision[field]).label
  const details = v.stage === 'history' ? null : [
    h('h2', null, w('tabExam')), h('p', null, v.exam), figures[v.id] ? illustration() : null,
    v.decision ? [h('h2', null, w('committed')), h('p', null, chosen(v, 'action')), h('p', null, chosen(v, 'reason')),
      h('p', { class: 'sp-hint' }, w(v.decision.confidence) + ' · ' + w('choiceNote')), h('strong', null, v.feedback)] :
      [options('action', 'priority', v.actions), options('reason', 'reasoning', v.reasons),
        options('confidence', 'sure', confidence.map(id => ({ id, label: w(id) }))),
        button('primary', 'sp-primary', w('commit'), commit, { disabled: !canCommit })]
  ]
  const answered = v.history.filter(q => q.answer)
  const done = v.stage === 'revealed'
  root.appendChild(h('article', { class: 'sp-visit sp-compact', 'data-stage': v.stage },
    h('header', { class: 'sp-patient' }, h('p', { class: 'sp-eyebrow' }, w('compact')),
      h('figure', null, h('figcaption', null, w('patient')), h('blockquote', null, quoted(v.complaint.split(' · ').at(-1))))),
    h('div', { class: 'sp-panel' }, h('h2', null, w('tabHistory')),
      v.history.map(q => q.answer ? h('div', { class: 'sp-turn', tabindex: '-1', 'data-key': q.id },
        h('strong', null, q.question), h('p', null, quoted(q.answer))) : v.stage === 'history' ?
        button(q.id, 'sp-second', q.question, () => { view.focus = q.id; emit({ type: 'ask', id: q.id }) }) : null),
      v.stage === 'history' ? button('primary', 'sp-primary sp-primary-btn', w('toExam'), () => emit({ type: 'examine' })) : null,
      details,
      v.stage === 'pending' ? [h('p', null, w('pending')), button('primary', 'sp-primary', w('resume'), () => emit({ type: 'reveal' })),
        button('room', 'sp-second', w('room'), () => emit({ type: 'room' }))] : null,
      done ? [h('h2', null, w('resultTitle')), h('p', { class: 'sp-scene' }, v.result),
        h('section', { lang: 'de', class: 'sp-paper' }, h('h4', null, 'Anamnese'),
          h('p', null, german.history.filter(q => q.answer).map(q => q.answer).join(' ') || 'Nicht erhoben'),
          h('h4', null, 'Hautbefund'), h('p', null, german.exam),
          h('h4', null, 'Gewähltes Vorgehen · keine Empfehlung'), h('p', null, chosen(german, 'action'))),
        answered.length < v.history.length ? h('details', { class: 'sp-fold' }, h('summary', null, w('unaskedOnly')),
          v.history.filter(q => !q.answer).map(q => h('p', { class: 'sp-turn' }, q.question))) : null,
        h('ol', { class: 'sp-refs' }, v.sources.map(url => h('li', null, h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, url)))),
        button('primary', 'sp-primary', w(last ? 'room' : 'next'), () => emit({ type: 'next' }))] : null)))
  return end
}
