import test from 'node:test'
import assert from 'node:assert/strict'
import { aspects, grades, languages, medAspects, topics, viewFor } from '../shared/contract.mjs'
import { fixtures, preview } from '../shared/fixtures.mjs'
import { blankView, mount, mountRoom } from './index.mjs'
import { tables } from './labels.mjs'

// Minimal DOM stub for dependency-free Node testing of mount(root, model, emit).
function createMockDocument() {
  class MockNode {
    constructor(tagName) {
      this.tagName = tagName ? tagName.toUpperCase() : '#FRAGMENT'
      this.children = []
      this.attrs = new Map()
      this.listeners = new Map()
      this.parentNode = null
      this._text = ''
      this.checked = false
      this.disabled = false
    }
    get ownerDocument() { return doc }
    get textContent() {
      if (this.children.length) {
        return this._text + this.children.map(c => c.textContent).join('')
      }
      return this._text
    }
    set textContent(val) {
      this._text = String(val ?? '')
      this.children = []
    }
    setAttribute(k, v) {
      this.attrs.set(k, String(v))
      if (k === 'disabled') this.disabled = true
    }
    getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null }
    appendChild(child) {
      if (child.tagName === '#FRAGMENT') {
        for (const grand of child.children) {
          grand.parentNode = this
          this.children.push(grand)
        }
        child.children = []
        return child
      }
      child.parentNode = this
      this.children.push(child)
      return child
    }
    removeChild(child) {
      const idx = this.children.indexOf(child)
      if (idx >= 0) {
        this.children.splice(idx, 1)
        child.parentNode = null
      }
      return child
    }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set())
      this.listeners.get(type).add(fn)
    }
    removeEventListener(type, fn) {
      this.listeners.get(type)?.delete(fn)
    }
    dispatch(type, event = {}) {
      const ev = { preventDefault() {}, target: this, ...event }
      for (const fn of [...(this.listeners.get(type) || [])]) fn(ev)
    }
    findAll(pred, out = []) {
      if (pred(this)) out.push(this)
      for (const c of this.children) c.findAll(pred, out)
      return out
    }
    serializeAllStrings() {
      const parts = [this._text]
      for (const [k, v] of this.attrs.entries()) parts.push(`${k}=${v}`)
      for (const c of this.children) parts.push(c.serializeAllStrings())
      return parts.join('\n')
    }
  }

  const doc = {
    createElement(tag) { return new MockNode(tag) },
    createElementNS(_, tag) { return new MockNode(tag) },
    createDocumentFragment() { return new MockNode(null) }
  }
  return { doc, createRoot: () => doc.createElement('div') }
}

const by = (root, key) => root.findAll(n => n.getAttribute('data-key') === key)[0]
const cls = (root, name) => root.findAll(n => (n.getAttribute('class') ?? '').split(' ').includes(name))
const view = (rest = {}) => ({ ...blankView(), ...rest })

test('history shows answers only after asking, groups unasked questions neutrally and emits the question', () => {
  for (const lang of languages) {
    const root = createMockDocument().createRoot(), events = [], [d] = fixtures
    const stop = mount(root, preview('open', lang), e => events.push(e), view())
    const dump = root.serializeAllStrings()
    for (const q of d.history) assert.ok(!dump.includes(q.answer[lang]), 'unasked answer')
    assert.ok(!dump.includes(d.history[2].question[lang]), 'a question that is not open yet')
    assert.ok(!dump.includes(d.report.summary.text[lang]))
    by(root, 'q01').dispatch('click')
    assert.deepEqual(events, [{ type: 'ask', id: 'q01' }])
    const primary = by(root, 'primary')
    primary.dispatch('click')
    assert.equal(events.at(-1).type, 'view')
    stop()
    primary.dispatch('click')
    assert.equal(events.length, 2, 'no event after cleanup')
  }
})

test('a medicine keeps prescription and reported use apart and names what is not clarified', () => {
  const root = createMockDocument().createRoot()
  mount(root, preview('waiting', 'de'), () => {}, view({ tab: 'history' }))
  const card = cls(root, 'sp-med')[0].serializeAllStrings()
  assert.match(card, /Wirkstoff Muster/)
  assert.match(card, new RegExp(tables.table.notYet[0]))
  assert.doesNotMatch(card, /Selten verwendet/)
})

test('decisions need a complete choice, keep the order of selection and commit without a day', () => {
  const root = createMockDocument().createRoot(), events = [], v = view({ tab: 'decide' })
  const draw = () => mount(root, preview('assess', 'de'), e => { events.push(e); if (e.type === 'view') draw() }, v)
  draw()
  by(root, 'primary').dispatch('click')
  assert.equal(events.length, 0)
  assert.equal(by(root, 'primary').getAttribute('aria-disabled'), 'true')
  by(root, 'opt-a03').dispatch('click'); by(root, 'opt-a01').dispatch('click')
  by(root, 'opt-a02').dispatch('click') // A third choice is refused.
  assert.deepEqual(v.picks, ['a03', 'a01'])
  assert.equal(by(root, 'opt-a03').getAttribute('aria-checked'), 'true')
  by(root, 'sure-high').dispatch('click')
  by(root, 'primary').dispatch('click')
  assert.deepEqual(events.at(-1), { type: 'commit', step: 'd01', picks: ['a03', 'a01'], confidence: 'high' })
})

test('nothing in the open page hints at the assessment, in text, attribute or class', () => {
  for (const lang of languages) for (const tab of ['history', 'exam', 'tests', 'decide']) for (const name of ['open', 'assess', 'waiting']) {
    const root = createMockDocument().createRoot()
    mount(root, preview(name, lang), () => {}, view({ tab }))
    const dump = root.serializeAllStrings()
    assert.doesNotMatch(dump, new RegExp('sp-grade|sp-late|is-safety|Begründung zur Übung|' + grades.map(g => 'grade-' + g).join('|')))
    if (name !== 'waiting') assert.doesNotMatch(dump, /Scene after|General scene|Szene nach|Genel sahne/)
    assert.equal(root.findAll(n => n.tagName === 'A').length, 0, 'sources stay closed')
  }
})

test('the waiting state offers the review visit, the end shows report, documentation and safe sources only', () => {
  const root = createMockDocument().createRoot(), events = []
  mount(root, preview('waiting', 'en'), e => events.push(e), view({ tab: 'decide' }))
  assert.match(root.serializeAllStrings(), /After 2 days/)
  by(root, 'primary').dispatch('click')
  assert.deepEqual(events, [{ type: 'resume' }])
  const end = createMockDocument().createRoot(), source = url => ({ id: 'x', title: 'Title', version: '2026', url, places: ['p. 1'], validity: { expired: true, until: '2026-12-31' } })
  mount(end, preview('done', 'tr'), e => events.push(e), view(), { last: false, sources: [source('https://example.org/a'), source('javascript:void(0)')] })
  const dump = end.serializeAllStrings()
  for (const text of [fixtures[0].report.summary.text.tr, fixtures[0].gaps[0].tr, 'Übungsbefund', 'Alıştırma bulgusu']) assert.ok(dump.includes(text), text)
  assert.ok(cls(end, 'sp-grade-unsafe').length, 'an unsafe choice is named')
  assert.deepEqual(end.findAll(n => n.tagName === 'A').map(a => a.getAttribute('href')), ['https://example.org/a'])
  assert.ok(dump.includes('2026-12-31'), 'expired source is marked')
  const undated = createMockDocument().createRoot()
  mount(undated, preview('done', 'tr'), () => {}, view(), { sources: [{ ...source('https://example.org/b'), validity: { expired:true, until:null } }] })
  assert.match(undated.textContent, /Kaynağın güncelliğini kontrol edin/)
  by(end, 'primary').dispatch('click')
  assert.deepEqual(events.at(-1), { type: 'next' })
})

test('an emergency choice is answered at once inside the visit', () => {
  const d = structuredClone(fixtures[0]); d.urgent = true; d.followup.delayDays = 0
  const root = createMockDocument().createRoot()
  mount(root, viewFor(d, { id: d.id, stage: 'open', asked: [], examined: [], ordered: [], late: [], decisions: { d01: { picks: ['a02'], confidence: 'low' } } }, 'de'), () => {}, view({ tab: 'decide' }))
  assert.equal(cls(root, 'sp-now')[0].findAll(n => (n.getAttribute('class') ?? '').includes('sp-grade-incomplete')).length, 1)
})

test('the waiting room sorts by state and opens the chosen visit', () => {
  const root = createMockDocument().createRoot(), opened = []
  const row = (id, group, rest = {}) => ({ id, number: 1, who: 'A', visit: 'B', opening: 'C', level: 'resident', urgent: false, group, dueOn: null, when: null, former: false, ...rest })
  mountRoom(root, { lang: 'de', day: 0, legacy: true, list: [row('fx-001', 'new', { urgent: true }), row('fx-002', 'waiting', { when: 'Nach 2 Tagen' }), row('fx-003', 'read')] }, { open: id => opened.push(id), advance() {}, reset() {} })
  assert.deepEqual(root.findAll(n => n.getAttribute('data-group')).map(n => n.getAttribute('data-group')), ['waiting', 'new', 'read'])
  by(root, 'fx-002').dispatch('click')
  assert.deepEqual(opened, ['fx-002'])
  assert.ok(cls(root, 'sp-legacy').length)
})

test('every interface word exists in three languages and covers the contract', () => {
  const { themes, ...words } = tables
  for (const [name, rows] of Object.entries({ ...words, themes: Object.fromEntries(Object.entries(themes).map(([k, t]) => [k, t.name])) })) for (const [key, row] of Object.entries(rows)) {
    assert.equal(row.length, 3, name + '.' + key)
    assert.ok(row.every(x => x.trim() && !/[—;]/.test(x)), name + '.' + key)
  }
  for (const k of topics) assert.ok(tables.topic[k], k)
  for (const k of aspects) assert.ok(tables.aspect[k], k)
  for (const k of medAspects) assert.ok(tables.medAspect[k], k)
  for (const k of grades) assert.ok(tables.table['g_' + k], k)
  const placed = Object.values(themes).flatMap(t => t.topics)
  assert.deepEqual([...placed].sort(), [...topics].sort(), 'every topic belongs to exactly one group')
})
