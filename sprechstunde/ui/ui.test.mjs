import test from 'node:test'
import assert from 'node:assert/strict'
import { languages, viewFor } from '../shared/contract.mjs'
import { fixtures, preview } from '../shared/fixtures.mjs'
import { mount, mountWaitingRoom } from './index.mjs'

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
    createDocumentFragment() { return new MockNode(null) }
  }
  return { doc, createRoot: () => doc.createElement('div') }
}

test('UI mount: history stage renders only asked answers, never leaks unasked answers, and emits ask/examine', () => {
  const { createRoot } = createMockDocument()
  for (const lang of languages) {
    const root = createRoot()
    const events = []
    const model = preview('history', lang) // q01 asked, q02 unasked
    const cleanup = mount(root, model, (ev) => events.push(ev))

    const dump = root.serializeAllStrings()
    assert.ok(dump.includes(fixtures[0].history[0].answer[lang]), 'asked answer should render')
    assert.ok(!dump.includes(fixtures[0].history[1].answer[lang]), 'unasked answer must never appear')
    assert.ok(!dump.includes(fixtures[0].result[lang]), 'result must never appear in history')

    const askBtns = root.findAll(n => n.tagName === 'BUTTON' && n.getAttribute('class') === 'sp-ask-btn')
    assert.equal(askBtns.length, 1)
    askBtns[0].dispatch('click')
    assert.deepEqual(events[0], { type: 'ask', id: 'q02' })

    const primary = root.findAll(n => n.tagName === 'BUTTON' && n.getAttribute('class') === 'sp-primary-btn')
    assert.equal(primary.length, 1)
    primary[0].dispatch('click')
    assert.deepEqual(events[1], { type: 'examine' })

    cleanup()
    // After cleanup, further clicks must not emit
    primary[0].dispatch('click')
    assert.equal(events.length, 2)
  }
})

test('UI mount: exam stage has viewer slot and emits commit WITHOUT day', () => {
  const { createRoot } = createMockDocument()
  const root = createRoot()
  const events = []
  const model = preview('exam', 'de')
  const cleanup = mount(root, model, (ev) => events.push(ev))

  const viewerSlots = root.findAll(n => n.getAttribute('data-sp-viewer-slot') === 'exam')
  assert.equal(viewerSlots.length, 1)

  const form = root.findAll(n => n.tagName === 'FORM')[0]
  const submitBtn = root.findAll(n => n.tagName === 'BUTTON' && n.getAttribute('type') === 'submit')[0]
  assert.equal(submitBtn.disabled, true)

  // Submitting incomplete form does not emit
  form.dispatch('submit')
  assert.equal(events.length, 0)

  const radios = root.findAll(n => n.tagName === 'INPUT' && n.getAttribute('type') === 'radio')
  const pick = (val) => {
    const r = radios.find(n => n.getAttribute('value') === val)
    assert.ok(r, `radio ${val} should exist`)
    r.checked = true
    r.dispatch('change')
  }
  pick('a02')
  pick('r01')
  pick('high')
  assert.equal(submitBtn.disabled, false)

  form.dispatch('submit')
  assert.equal(events.length, 1)
  assert.deepEqual(events[0], { type: 'commit', action: 'a02', reason: 'r01', confidence: 'high' })
  assert.equal('day' in events[0], false, 'commit must omit day')
  cleanup()
})

test('UI mount: pending stage shows feedback & delayDays, hides result/sources, emits reveal', () => {
  const { createRoot } = createMockDocument()
  const root = createRoot()
  const events = []
  const model = preview('pending', 'en')
  const cleanup = mount(root, model, (ev) => events.push(ev))

  const dump = root.serializeAllStrings()
  assert.ok(dump.includes(model.feedback))
  assert.ok(dump.includes('2 days'))
  assert.ok(!dump.includes(fixtures[0].result.en))

  const primary = root.findAll(n => n.tagName === 'BUTTON' && n.getAttribute('class') === 'sp-primary-btn')[0]
  primary.dispatch('click')
  assert.deepEqual(events, [{ type: 'reveal' }])
  cleanup()
})

test('UI mount: revealed stage shows result, previous decision, safe https sources only, emits next', () => {
  const { createRoot } = createMockDocument()
  const root = createRoot()
  const events = []
  const simDraft = {
    ...structuredClone(fixtures[0]),
    id: 'sim-001',
    kind: 'simulation',
    sources: ['https://register.awmf.org/de/leitlinien/detail/013-027']
  }
  const model = viewFor(simDraft, {
    id: 'sim-001',
    stage: 'revealed',
    asked: ['q01'],
    decision: { action: 'a02', reason: 'r02', confidence: 'medium' }
  }, 'tr')

  const cleanup = mount(root, model, (ev) => events.push(ev))
  const dump = root.serializeAllStrings()
  assert.ok(dump.includes(model.result))
  assert.ok(dump.includes(simDraft.actions[1].label.tr))
  assert.ok(dump.includes(simDraft.reasons[1].label.tr))

  const links = root.findAll(n => n.tagName === 'A')
  assert.equal(links.length, 1)
  assert.equal(links[0].getAttribute('href'), simDraft.sources[0])

  const primary = root.findAll(n => n.tagName === 'BUTTON' && n.getAttribute('class') === 'sp-primary-btn')[0]
  primary.dispatch('click')
  assert.deepEqual(events, [{ type: 'next' }])
  cleanup()
})

test('UI mountWaitingRoom: renders new, pending, and followup buckets and selects visit', () => {
  const { createRoot } = createMockDocument()
  const root = createRoot()
  const selected = []
  const cleanup = mountWaitingRoom(root, [
    { id: 'fx-001', bucket: 'new', complaint: 'Erstgespräch', meta: 'Anamnese' },
    { id: 'fx-002', bucket: 'pending', complaint: 'Rückfrage', meta: 'Rückmeldung' },
    { id: 'fx-003', bucket: 'followup', complaint: 'Kontrolltermin', meta: 'Anamnese' }
  ], 'de', (id) => selected.push(id))

  const rows = root.findAll(n => n.tagName === 'BUTTON' && n.getAttribute('class') === 'sp-wr-row')
  assert.equal(rows.length, 3)
  rows[1].dispatch('click')
  assert.deepEqual(selected, ['fx-002'])
  cleanup()
})
