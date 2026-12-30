// UI-only interactive preview harness for Docutis Sprechstunde.
// Uses shared/fixtures.mjs and shared/contract.mjs viewFor() only.
// No scheduling engine, no persistent storage, no sibling workstream imports.

import { viewFor } from '../shared/contract.mjs'
import { fixtures, preview } from '../shared/fixtures.mjs'
import { mount, mountWaitingRoom } from './index.mjs'
import { getLabels } from './labels.mjs'

const root = document.getElementById('pvRoot')
const brandLogo = document.getElementById('pvBrandLogo')
const moduleName = document.getElementById('pvModuleName')
const waitingRoomBtn = document.getElementById('pvWaitingRoomBtn')
const themeBtn = document.getElementById('pvThemeBtn')
const resetBtn = document.getElementById('pvResetBtn')
const eventLogEl = document.getElementById('pvEventLog')
const eventCountEl = document.getElementById('pvEventCount')
const langButtons = Array.from(document.querySelectorAll('[data-lang]'))
const jumpButtons = Array.from(document.querySelectorAll('[data-jump]'))

function createInitialVisits() {
  return [
    {
      draft: fixtures[0],
      bucket: 'new',
      state: { id: fixtures[0].id, stage: 'history', asked: [], decision: null }
    },
    {
      draft: fixtures[1],
      bucket: 'pending',
      state: {
        id: fixtures[1].id,
        stage: 'pending',
        asked: ['q01'],
        decision: { action: 'a02', reason: 'r01', confidence: 'medium' }
      }
    },
    {
      draft: fixtures[2],
      bucket: 'followup',
      state: { id: fixtures[2].id, stage: 'history', asked: [], decision: null }
    }
  ]
}

let lang = 'de'
let theme = 'light'
let mode = 'waiting' // 'waiting' | 'visit' | 'fixture-stage'
let activeVisitId = null
let activeFixtureStage = null
let visits = createInitialVisits()
let emittedEvents = []
let cleanup = null

function updateTheme(nextTheme) {
  theme = nextTheme
  const dark = theme === 'dark'
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.classList.toggle('ac-dark', dark)
  brandLogo.src = dark
    ? '../../assets/brand/academy-pro.svg'
    : '../../assets/brand/academy.svg'
  themeBtn.setAttribute('aria-pressed', String(dark))
  themeBtn.textContent = dark ? 'Light' : 'Dark'
}

function renderEventLog() {
  eventCountEl.textContent = `${emittedEvents.length} ${emittedEvents.length === 1 ? 'event' : 'events'}`
  if (!emittedEvents.length) {
    eventLogEl.textContent = 'No events emitted yet.'
    return
  }
  eventLogEl.textContent = emittedEvents
    .slice(-8)
    .map((entry, idx) => `${emittedEvents.length - Math.min(8, emittedEvents.length) + idx + 1}. ${JSON.stringify(entry)}`)
    .join('\n')
}

function syncChrome() {
  const t = getLabels(lang)
  document.documentElement.lang = lang
  moduleName.textContent = t.moduleTitle
  waitingRoomBtn.setAttribute('aria-label', t.waitingRoom.heading)

  for (const btn of langButtons) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang))
  }
  for (const btn of jumpButtons) {
    const target = btn.dataset.jump
    const pressed = (mode === 'waiting' && target === 'waiting') ||
      (mode === 'fixture-stage' && target === activeFixtureStage)
    btn.setAttribute('aria-pressed', String(pressed))
  }
}

function handleVisitEvent(event) {
  emittedEvents.push(event)
  renderEventLog()

  if (mode === 'fixture-stage') {
    // Allow stepping through the fixture preview stages directly
    if (event.type === 'examine') activeFixtureStage = 'exam'
    else if (event.type === 'commit') activeFixtureStage = 'pending'
    else if (event.type === 'reveal') activeFixtureStage = 'revealed'
    else if (event.type === 'next') {
      mode = 'waiting'
      activeFixtureStage = null
    }
    render()
    return
  }

  const visit = visits.find(v => v.draft.id === activeVisitId)
  if (!visit) return

  if (event.type === 'ask' && visit.state.stage === 'history') {
    if (!visit.state.asked.includes(event.id)) {
      visit.state = { ...visit.state, asked: [...visit.state.asked, event.id] }
    }
  } else if (event.type === 'examine' && visit.state.stage === 'history') {
    visit.state = { ...visit.state, stage: 'exam' }
  } else if (event.type === 'commit' && visit.state.stage === 'exam') {
    visit.state = {
      ...visit.state,
      stage: 'pending',
      decision: {
        action: event.action,
        reason: event.reason,
        confidence: event.confidence
      }
    }
    visit.bucket = 'pending'
  } else if (event.type === 'reveal' && visit.state.stage === 'pending') {
    visit.state = { ...visit.state, stage: 'revealed' }
  } else if (event.type === 'next' && visit.state.stage === 'revealed') {
    const nextUnrevealed = visits.find(v => v.draft.id !== visit.draft.id && v.state.stage !== 'revealed')
    if (nextUnrevealed) {
      activeVisitId = nextUnrevealed.draft.id
    } else {
      mode = 'waiting'
      activeVisitId = null
    }
  }

  render()
}

function render() {
  if (typeof cleanup === 'function') {
    cleanup()
    cleanup = null
  }

  syncChrome()

  if (mode === 'waiting') {
    const t = getLabels(lang)
    const entries = visits.map(v => {
      const projected = viewFor(v.draft, v.state, lang)
      return {
        id: projected.id,
        bucket: v.bucket,
        complaint: projected.complaint,
        meta: t.stages[projected.stage]
      }
    })
    cleanup = mountWaitingRoom(root, entries, lang, (id) => {
      mode = 'visit'
      activeVisitId = id
      activeFixtureStage = null
      render()
    })
    return
  }

  if (mode === 'fixture-stage' && activeFixtureStage) {
    const model = preview(activeFixtureStage, lang)
    cleanup = mount(root, model, handleVisitEvent)
    return
  }

  const visit = visits.find(v => v.draft.id === activeVisitId) || visits[0]
  const model = viewFor(visit.draft, visit.state, lang)
  cleanup = mount(root, model, handleVisitEvent)
}

waitingRoomBtn.addEventListener('click', () => {
  mode = 'waiting'
  activeVisitId = null
  activeFixtureStage = null
  render()
})

for (const btn of langButtons) {
  btn.addEventListener('click', () => {
    lang = btn.dataset.lang
    render()
  })
}

themeBtn.addEventListener('click', () => {
  updateTheme(theme === 'dark' ? 'light' : 'dark')
})

for (const btn of jumpButtons) {
  btn.addEventListener('click', () => {
    const target = btn.dataset.jump
    if (target === 'waiting') {
      mode = 'waiting'
      activeVisitId = null
      activeFixtureStage = null
    } else {
      mode = 'fixture-stage'
      activeFixtureStage = target
      activeVisitId = null
    }
    render()
  })
}

resetBtn.addEventListener('click', () => {
  visits = createInitialVisits()
  emittedEvents = []
  mode = 'waiting'
  activeVisitId = null
  activeFixtureStage = null
  renderEventLog()
  render()
})

// Allow URL hash ONLY for non-clinical preview inspection (no case/answer data in URL)
updateTheme('light')
renderEventLog()
render()
