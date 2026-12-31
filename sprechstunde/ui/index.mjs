// Docutis Sprechstunde UI component.
// Node-safe ES module: zero top-level browser globals or storage access.
// Renders strictly projected model fields from shared/contract.mjs viewFor().

import { CONFIDENCE_CODES, STAGES, getLabels } from './labels.mjs'

const activeCleanups = new WeakMap()

function el(doc, tag, attrs, text) {
  const node = doc.createElement(tag)
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue
      if (v === true) node.setAttribute(k, '')
      else node.setAttribute(k, String(v))
    }
  }
  if (typeof text === 'string') node.textContent = text
  return node
}

function findLabel(list, id) {
  if (!Array.isArray(list)) return ''
  const item = list.find(entry => entry && entry.id === id)
  return item && typeof item.label === 'string' ? item.label : ''
}

function isSafeHttpsUrl(value) {
  if (typeof value !== 'string' || !value.startsWith('https://')) return false
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' && Boolean(parsed.hostname) && !parsed.username && !parsed.password
  } catch {
    return false
  }
}

function formatSourceLabel(url) {
  try {
    const parsed = new URL(url)
    const path = parsed.pathname && parsed.pathname !== '/' ? parsed.pathname : ''
    return parsed.hostname + path
  } catch {
    return url
  }
}

function buildStageBar(doc, stage, t) {
  const nav = el(doc, 'nav', { class: 'sp-stages', 'aria-label': t.stageAria })
  const list = el(doc, 'ol', { class: 'sp-stage-list' })
  const currentIndex = STAGES.indexOf(stage)

  STAGES.forEach((key, index) => {
    const state = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming'
    const li = el(doc, 'li', {
      class: `sp-stage-item sp-stage-${state}`,
      'aria-current': index === currentIndex ? 'step' : null
    })
    li.appendChild(el(doc, 'span', { class: 'sp-stage-dot', 'aria-hidden': 'true' }))
    li.appendChild(el(doc, 'span', { class: 'sp-stage-label' }, t.stages[key]))
    list.appendChild(li)
  })

  nav.appendChild(list)
  return nav
}

function buildHeader(doc, model, t) {
  const header = el(doc, 'header', { class: 'sp-header' })
  const noticeText = model.kind === 'simulation' ? t.noticeSimulation : t.noticeFixture
  header.appendChild(el(doc, 'p', { class: 'sp-notice', role: 'note' }, noticeText))
  header.appendChild(buildStageBar(doc, model.stage, t))

  const complaintWrap = el(doc, 'div', { class: 'sp-complaint' })
  complaintWrap.appendChild(el(doc, 'p', { class: 'sp-eyebrow' }, t.complaintLabel))
  complaintWrap.appendChild(el(doc, 'h1', { class: 'sp-title' }, model.complaint))
  header.appendChild(complaintWrap)
  return header
}

function buildHistorySummaryDetails(doc, history, t, openByDefault = false) {
  const answered = Array.isArray(history)
    ? history.filter(q => q && typeof q.answer === 'string')
    : []
  const details = el(doc, 'details', { class: 'sp-disclosure sp-compact-review', open: openByDefault })
  details.appendChild(el(doc, 'summary', { class: 'sp-disclosure-summary' }, t.anamnesisReview(answered.length)))

  const body = el(doc, 'div', { class: 'sp-disclosure-body' })
  if (!answered.length) {
    body.appendChild(el(doc, 'p', { class: 'sp-muted' }, t.noQuestionsAsked))
  } else {
    const dl = el(doc, 'dl', { class: 'sp-qa-summary' })
    for (const item of answered) {
      dl.appendChild(el(doc, 'dt', null, item.question))
      dl.appendChild(el(doc, 'dd', null, item.answer))
    }
    body.appendChild(dl)
  }
  details.appendChild(body)
  return details
}

function buildDecisionRecap(doc, model, t) {
  const section = el(doc, 'section', { class: 'sp-recap', 'aria-label': t.yourDecisionHeading })
  section.appendChild(el(doc, 'h2', { class: 'sp-section-heading' }, t.yourDecisionHeading))

  const dl = el(doc, 'dl', { class: 'sp-recap-list' })
  const rows = [
    [t.chosenActionLabel, findLabel(model.actions, model.decision?.action)],
    [t.chosenReasonLabel, findLabel(model.reasons, model.decision?.reason)],
    [t.chosenConfidenceLabel, t.confidence[model.decision?.confidence] || '']
  ]
  for (const [label, value] of rows) {
    const row = el(doc, 'div', { class: 'sp-recap-row' })
    row.appendChild(el(doc, 'dt', null, label))
    row.appendChild(el(doc, 'dd', null, value))
    dl.appendChild(row)
  }
  section.appendChild(dl)
  return section
}

function buildStickyBar(doc, button) {
  const bar = el(doc, 'div', { class: 'sp-action-bar' })
  bar.appendChild(button)
  return bar
}

function renderHistoryStage(doc, model, t, emit, listen) {
  const frag = doc.createDocumentFragment()
  const main = el(doc, 'div', { class: 'sp-body' })
  const history = Array.isArray(model.history) ? model.history : []
  const askedCount = history.filter(q => q && typeof q.answer === 'string').length

  const section = el(doc, 'section', { class: 'sp-section', 'aria-labelledby': 'sp-history-heading' })
  const head = el(doc, 'div', { class: 'sp-section-head' })
  head.appendChild(el(doc, 'h2', { class: 'sp-section-heading', id: 'sp-history-heading' }, t.historyHeading))
  head.appendChild(el(doc, 'span', { class: 'sp-meta', 'aria-live': 'polite' }, t.historyCount(askedCount, history.length)))
  section.appendChild(head)

  const list = el(doc, 'ul', { class: 'sp-question-list' })
  for (const item of history) {
    if (!item || typeof item.id !== 'string' || typeof item.question !== 'string') continue
    const li = el(doc, 'li', { class: 'sp-question-item' })
    const hasAnswer = typeof item.answer === 'string'

    if (hasAnswer) {
      const details = el(doc, 'details', { class: 'sp-disclosure sp-answered', open: true })
      const summary = el(doc, 'summary', { class: 'sp-disclosure-summary' })
      summary.appendChild(el(doc, 'span', { class: 'sp-question-text' }, item.question))
      summary.appendChild(el(doc, 'span', { class: 'sp-state-text' }, t.askedState))
      details.appendChild(summary)

      const answerBox = el(doc, 'div', { class: 'sp-answer-body' })
      answerBox.appendChild(el(doc, 'p', null, item.answer))
      details.appendChild(answerBox)
      li.appendChild(details)
    } else {
      const btn = el(doc, 'button', {
        type: 'button',
        class: 'sp-ask-btn'
      })
      btn.appendChild(el(doc, 'span', { class: 'sp-question-text' }, item.question))
      btn.appendChild(el(doc, 'span', { class: 'sp-ask-cue', 'aria-hidden': 'true' }, t.askAction))
      listen(btn, 'click', () => {
        emit({ type: 'ask', id: item.id })
      })
      li.appendChild(btn)
    }
    list.appendChild(li)
  }

  section.appendChild(list)
  main.appendChild(section)
  frag.appendChild(main)

  const primaryBtn = el(doc, 'button', { type: 'button', class: 'sp-primary-btn' }, t.proceedToExam)
  listen(primaryBtn, 'click', () => {
    emit({ type: 'examine' })
  })
  frag.appendChild(buildStickyBar(doc, primaryBtn))
  return frag
}

function buildRadioFieldset(doc, legendText, groupName, options, onChange, listen, variant = 'list') {
  const fieldset = el(doc, 'fieldset', { class: `sp-fieldset sp-fieldset-${variant}` })
  fieldset.appendChild(el(doc, 'legend', { class: 'sp-legend' }, legendText))
  const group = el(doc, 'div', { class: variant === 'segmented' ? 'sp-segmented' : 'sp-option-list' })

  for (const opt of options) {
    const label = el(doc, 'label', { class: variant === 'segmented' ? 'sp-segment' : 'sp-option' })
    const input = el(doc, 'input', {
      type: 'radio',
      name: groupName,
      value: opt.id,
      class: 'sp-radio-input'
    })
    listen(input, 'change', () => {
      if (input.checked) onChange(opt.id)
    })
    label.appendChild(input)
    label.appendChild(el(doc, 'span', { class: 'sp-option-label' }, opt.label))
    group.appendChild(label)
  }

  fieldset.appendChild(group)
  return fieldset
}

function renderExamStage(doc, model, t, emit, listen) {
  const frag = doc.createDocumentFragment()
  const form = el(doc, 'form', { class: 'sp-form', novalidate: true })
  const main = el(doc, 'div', { class: 'sp-body' })

  // Collapsible history recap (closed by default to keep mobile focus on exam)
  main.appendChild(buildHistorySummaryDetails(doc, model.history, t, false))

  // Examination findings + future shared-viewer integration slot
  const examSection = el(doc, 'section', { class: 'sp-section', 'aria-labelledby': 'sp-exam-heading' })
  examSection.appendChild(el(doc, 'h2', { class: 'sp-section-heading', id: 'sp-exam-heading' }, t.examHeading))
  examSection.appendChild(el(doc, 'p', { class: 'sp-prose' }, model.exam || ''))

  const viewerSlot = el(doc, 'div', {
    class: 'sp-viewer-slot',
    'data-sp-viewer-slot': 'exam',
    role: 'region',
    'aria-label': t.viewerSlotLabel
  })
  viewerSlot.appendChild(el(doc, 'p', { class: 'sp-viewer-slot-title' }, t.viewerSlotLabel))
  viewerSlot.appendChild(el(doc, 'p', { class: 'sp-viewer-slot-note' }, t.viewerSlotNote))
  examSection.appendChild(viewerSlot)
  main.appendChild(examSection)

  // Decision form: action, rationale, three-level confidence
  const decisionSection = el(doc, 'section', { class: 'sp-section', 'aria-labelledby': 'sp-decision-heading' })
  decisionSection.appendChild(el(doc, 'h2', { class: 'sp-section-heading', id: 'sp-decision-heading' }, t.decisionHeading))

  const selected = { action: null, reason: null, confidence: null }
  const hint = el(doc, 'p', { class: 'sp-hint', role: 'status', 'aria-live': 'polite' }, '')
  const submitBtn = el(doc, 'button', {
    type: 'submit',
    class: 'sp-primary-btn',
    disabled: true
  }, t.commitAction)

  const syncSubmitState = () => {
    const ready = Boolean(selected.action && selected.reason && selected.confidence)
    submitBtn.disabled = !ready
    if (ready) hint.textContent = ''
  }

  const radioPrefix = `sp-${model.id || 'visit'}`
  const actions = Array.isArray(model.actions) ? model.actions : []
  const reasons = Array.isArray(model.reasons) ? model.reasons : []
  const confidenceOptions = CONFIDENCE_CODES.map(code => ({ id: code, label: t.confidence[code] }))

  decisionSection.appendChild(buildRadioFieldset(doc, t.actionLegend, `${radioPrefix}-action`, actions, (val) => {
    selected.action = val
    syncSubmitState()
  }, listen, 'list'))

  decisionSection.appendChild(buildRadioFieldset(doc, t.reasonLegend, `${radioPrefix}-reason`, reasons, (val) => {
    selected.reason = val
    syncSubmitState()
  }, listen, 'list'))

  decisionSection.appendChild(buildRadioFieldset(doc, t.confidenceLegend, `${radioPrefix}-confidence`, confidenceOptions, (val) => {
    selected.confidence = val
    syncSubmitState()
  }, listen, 'segmented'))

  decisionSection.appendChild(hint)
  main.appendChild(decisionSection)

  listen(form, 'submit', (event) => {
    event.preventDefault()
    if (!selected.action || !selected.reason || !selected.confidence) {
      hint.textContent = t.commitHint
      return
    }
    // Contract: omit `day` from commit event; caller/engine owns calendar day.
    emit({
      type: 'commit',
      action: selected.action,
      reason: selected.reason,
      confidence: selected.confidence
    })
  })

  form.appendChild(main)
  form.appendChild(buildStickyBar(doc, submitBtn))
  frag.appendChild(form)
  return frag
}

function renderPendingStage(doc, model, t, emit, listen) {
  const frag = doc.createDocumentFragment()
  const main = el(doc, 'div', { class: 'sp-body' })

  const reflection = el(doc, 'section', { class: 'sp-section sp-reflection', 'aria-labelledby': 'sp-reflection-heading' })
  reflection.appendChild(el(doc, 'h2', { class: 'sp-section-heading', id: 'sp-reflection-heading' }, t.reflectionHeading))
  reflection.appendChild(el(doc, 'p', { class: 'sp-reflection-prompt' }, model.feedback || ''))
  main.appendChild(reflection)

  main.appendChild(buildDecisionRecap(doc, model, t))

  const delaySection = el(doc, 'section', { class: 'sp-section sp-delay-panel', 'aria-label': t.delayLabel })
  const delayRow = el(doc, 'div', { class: 'sp-delay-row' })
  delayRow.appendChild(el(doc, 'span', { class: 'sp-eyebrow' }, t.delayLabel))
  const delayVal = Number.isInteger(model.delayDays) ? t.formatDelay(model.delayDays) : ''
  delayRow.appendChild(el(doc, 'strong', { class: 'sp-delay-value' }, delayVal))
  delaySection.appendChild(delayRow)
  delaySection.appendChild(el(doc, 'p', { class: 'sp-muted' }, t.delayNote))
  main.appendChild(delaySection)

  frag.appendChild(main)

  const revealBtn = el(doc, 'button', { type: 'button', class: 'sp-primary-btn' }, t.revealAction)
  listen(revealBtn, 'click', () => {
    emit({ type: 'reveal' })
  })
  frag.appendChild(buildStickyBar(doc, revealBtn))
  return frag
}

function renderRevealedStage(doc, model, t, emit, listen) {
  const frag = doc.createDocumentFragment()
  const main = el(doc, 'div', { class: 'sp-body' })

  // Compact visit completion indicator
  const statusLine = el(doc, 'p', { class: 'sp-complete-line', role: 'status' })
  statusLine.appendChild(el(doc, 'span', { class: 'sp-complete-dot', 'aria-hidden': 'true' }))
  statusLine.appendChild(el(doc, 'span', null, t.completedBadge))
  main.appendChild(statusLine)

  // Revealed result discussion
  const resultSection = el(doc, 'section', { class: 'sp-section sp-result-panel', 'aria-labelledby': 'sp-result-heading' })
  resultSection.appendChild(el(doc, 'h2', { class: 'sp-section-heading', id: 'sp-result-heading' }, t.resultHeading))
  resultSection.appendChild(el(doc, 'p', { class: 'sp-prose' }, model.result || ''))
  resultSection.appendChild(el(doc, 'p', { class: 'sp-muted' }, t.scenarioNote))
  main.appendChild(resultSection)

  // Learner's previous decision and rationale for comparison
  main.appendChild(buildDecisionRecap(doc, model, t))

  // Immediate reflection prompt reminder
  if (typeof model.feedback === 'string' && model.feedback.trim()) {
    const refl = el(doc, 'section', { class: 'sp-section sp-reflection-compact', 'aria-label': t.reflectionHeading })
    refl.appendChild(el(doc, 'p', { class: 'sp-eyebrow' }, t.reflectionHeading))
    refl.appendChild(el(doc, 'p', { class: 'sp-prose' }, model.feedback))
    main.appendChild(refl)
  }

  // Sources: strictly available ONLY after reveal
  const safeSources = Array.isArray(model.sources) ? model.sources.filter(isSafeHttpsUrl) : []
  if (safeSources.length > 0) {
    const sourcesSection = el(doc, 'section', { class: 'sp-section', 'aria-labelledby': 'sp-sources-heading' })
    sourcesSection.appendChild(el(doc, 'h2', { class: 'sp-section-heading', id: 'sp-sources-heading' }, t.sourcesHeading))
    const ul = el(doc, 'ul', { class: 'sp-source-list' })
    for (const url of safeSources) {
      const li = el(doc, 'li', null)
      li.appendChild(el(doc, 'a', {
        href: url,
        target: '_blank',
        rel: 'noopener noreferrer',
        class: 'sp-source-link'
      }, formatSourceLabel(url)))
      ul.appendChild(li)
    }
    sourcesSection.appendChild(ul)
    main.appendChild(sourcesSection)
  }

  // Compact collapsible notes review (anamnesis + exam)
  const reviewDetails = el(doc, 'details', { class: 'sp-disclosure sp-compact-review' })
  reviewDetails.appendChild(el(doc, 'summary', { class: 'sp-disclosure-summary' }, t.notesReview))
  const reviewBody = el(doc, 'div', { class: 'sp-disclosure-body' })
  if (typeof model.exam === 'string' && model.exam.trim()) {
    reviewBody.appendChild(el(doc, 'p', { class: 'sp-eyebrow' }, t.examHeading))
    reviewBody.appendChild(el(doc, 'p', { class: 'sp-prose' }, model.exam))
  }
  const answered = Array.isArray(model.history) ? model.history.filter(q => q && typeof q.answer === 'string') : []
  if (answered.length) {
    const dl = el(doc, 'dl', { class: 'sp-qa-summary' })
    for (const item of answered) {
      dl.appendChild(el(doc, 'dt', null, item.question))
      dl.appendChild(el(doc, 'dd', null, item.answer))
    }
    reviewBody.appendChild(dl)
  } else {
    reviewBody.appendChild(el(doc, 'p', { class: 'sp-muted' }, t.noQuestionsAsked))
  }
  reviewDetails.appendChild(reviewBody)
  main.appendChild(reviewDetails)

  frag.appendChild(main)

  const nextBtn = el(doc, 'button', { type: 'button', class: 'sp-primary-btn' }, t.nextPatientAction)
  listen(nextBtn, 'click', () => {
    emit({ type: 'next' })
  })
  frag.appendChild(buildStickyBar(doc, nextBtn))
  return frag
}

/**
 * Mounts a single projected Sprechstunde visit into `root`.
 * Replaces any previous view and returns a cleanup function.
 */
export function mount(root, model, emit) {
  if (!root || typeof root.appendChild !== 'function') {
    throw new TypeError('mount requires a valid DOM root element')
  }
  if (!model || typeof model !== 'object' || !STAGES.includes(model.stage)) {
    throw new TypeError('mount requires a valid projected visit model')
  }
  if (typeof emit !== 'function') {
    throw new TypeError('mount requires an emit callback function')
  }

  const previousCleanup = activeCleanups.get(root)
  if (typeof previousCleanup === 'function') {
    previousCleanup()
  }

  const doc = root.ownerDocument
  const listeners = []
  let active = true

  const listen = (target, type, handler) => {
    const wrapped = (event) => {
      if (active) handler(event)
    }
    target.addEventListener(type, wrapped)
    listeners.push([target, type, wrapped])
  }

  const safeEmit = (payload) => {
    if (active) emit(payload)
  }

  const lang = typeof model.lang === 'string' ? model.lang : 'de'
  const hypothesis = { de: 'Arbeitsdiagnose', tr: 'Ön tanı', en: 'Working diagnosis' }[lang]
  const t = model.differential ? { ...getLabels(lang), actionLegend: hypothesis, chosenActionLabel: hypothesis } : getLabels(lang)

  root.textContent = ''

  const article = el(doc, 'article', {
    class: 'sp-root sp-encounter',
    lang,
    'data-sp-stage': model.stage
  })

  article.appendChild(buildHeader(doc, model, t))

  if (model.stage === 'history') {
    article.appendChild(renderHistoryStage(doc, model, t, safeEmit, listen))
  } else if (model.stage === 'exam') {
    article.appendChild(renderExamStage(doc, model, t, safeEmit, listen))
  } else if (model.stage === 'pending') {
    article.appendChild(renderPendingStage(doc, model, t, safeEmit, listen))
  } else if (model.stage === 'revealed') {
    article.appendChild(renderRevealedStage(doc, model, t, safeEmit, listen))
  }

  root.appendChild(article)

  const cleanup = () => {
    if (!active) return
    active = false
    for (const [target, type, wrapped] of listeners) {
      target.removeEventListener(type, wrapped)
    }
    listeners.length = 0
    if (article.parentNode === root) {
      root.removeChild(article)
    }
    if (activeCleanups.get(root) === cleanup) {
      activeCleanups.delete(root)
    }
  }

  activeCleanups.set(root, cleanup)
  return cleanup
}

/**
 * Compact waiting-room view helper for preview / host composition.
 * Receives only projected display items (no hidden answers or scheduling logic).
 * Each entry: { id, bucket: 'new' | 'pending' | 'followup', complaint, stageLabel, meta? }
 */
export function mountWaitingRoom(root, entries, lang, onSelect) {
  if (!root || typeof root.appendChild !== 'function') {
    throw new TypeError('mountWaitingRoom requires a valid DOM root element')
  }
  const previousCleanup = activeCleanups.get(root)
  if (typeof previousCleanup === 'function') {
    previousCleanup()
  }

  const doc = root.ownerDocument
  const t = getLabels(lang)
  const listeners = []
  let active = true

  root.textContent = ''

  const wrapper = el(doc, 'section', {
    class: 'sp-root sp-waiting-room',
    lang,
    'aria-labelledby': 'sp-wr-heading'
  })

  const header = el(doc, 'header', { class: 'sp-wr-header' })
  header.appendChild(el(doc, 'p', { class: 'sp-notice', role: 'note' }, t.waitingRoom.subtitle))
  header.appendChild(el(doc, 'h1', { class: 'sp-title', id: 'sp-wr-heading' }, t.waitingRoom.heading))
  wrapper.appendChild(header)

  const groups = [
    { key: 'new', title: t.waitingRoom.newVisits },
    { key: 'pending', title: t.waitingRoom.pendingResults },
    { key: 'followup', title: t.waitingRoom.followUps }
  ]

  const safeEntries = Array.isArray(entries) ? entries : []

  for (const group of groups) {
    const items = safeEntries.filter(entry => entry && entry.bucket === group.key)
    const section = el(doc, 'section', { class: 'sp-wr-group' })
    const head = el(doc, 'div', { class: 'sp-section-head' })
    head.appendChild(el(doc, 'h2', { class: 'sp-section-heading' }, group.title))
    head.appendChild(el(doc, 'span', { class: 'sp-meta' }, String(items.length)))
    section.appendChild(head)

    if (!items.length) {
      section.appendChild(el(doc, 'p', { class: 'sp-muted sp-wr-empty' }, t.waitingRoom.emptyGroup))
    } else {
      const list = el(doc, 'ul', { class: 'sp-wr-list' })
      for (const item of items) {
        const li = el(doc, 'li', null)
        const btn = el(doc, 'button', { type: 'button', class: 'sp-wr-row' })
        const copy = el(doc, 'span', { class: 'sp-wr-copy' })
        copy.appendChild(el(doc, 'span', { class: 'sp-wr-complaint' }, item.complaint))
        if (item.meta) {
          copy.appendChild(el(doc, 'span', { class: 'sp-wr-meta' }, item.meta))
        }
        btn.appendChild(copy)
        btn.appendChild(el(doc, 'span', { class: 'sp-wr-action', 'aria-hidden': 'true' }, t.waitingRoom.openVisit))

        const handler = () => {
          if (active && typeof onSelect === 'function') onSelect(item.id)
        }
        btn.addEventListener('click', handler)
        listeners.push([btn, 'click', handler])
        li.appendChild(btn)
        list.appendChild(li)
      }
      section.appendChild(list)
    }
    wrapper.appendChild(section)
  }

  root.appendChild(wrapper)

  const cleanup = () => {
    if (!active) return
    active = false
    for (const [target, type, handler] of listeners) {
      target.removeEventListener(type, handler)
    }
    listeners.length = 0
    if (wrapper.parentNode === root) {
      root.removeChild(wrapper)
    }
    if (activeCleanups.get(root) === cleanup) {
      activeCleanups.delete(root)
    }
  }

  activeCleanups.set(root, cleanup)
  return cleanup
}
