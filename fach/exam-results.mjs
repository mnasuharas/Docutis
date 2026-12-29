import { esc, icon, lang, say } from './ui.mjs'

const SUPPORTED_LOCALES = ['de', 'tr', 'en']
const SECONDS_PER_QUESTION = 90

function resolveLocale(context) {
  const candidate = context?.locale || lang()
  return SUPPORTED_LOCALES.includes(candidate) ? candidate : 'de'
}

function tr(triple, locale) {
  const parts = Array.isArray(triple) ? triple : String(triple).split('|')
  const idx = SUPPORTED_LOCALES.indexOf(locale)
  return parts[idx >= 0 ? idx : 0] ?? parts[0] ?? ''
}

function pickLocalized(value, locale) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return say(value, locale) ?? value[0] ?? ''
  if (typeof value === 'object') return value[locale] ?? value.de ?? value.en ?? value.tr ?? ''
  return String(value)
}

function formatPercent(pct, locale) {
  const safe = Number.isFinite(pct) ? Math.max(0, Math.min(100, Math.round(pct))) : 0
  if (locale === 'tr') return `%${safe}`
  if (locale === 'de') return `${safe}\u00A0%`
  return `${safe}%`
}

function formatDelta(diff, locale) {
  const abs = Math.abs(Math.round(diff))
  const sign = diff > 0 ? '+' : diff < 0 ? '−' : '±'
  if (locale === 'de') return `${sign}${abs}\u00A0Pkt.`
  if (locale === 'tr') return `${sign}${abs} puan`
  return `${sign}${abs} pts`
}

function formatClock(ms) {
  const safe = Number.isFinite(ms) && ms > 0 ? ms : 0
  const sec = Math.ceil(safe / 1000)
  const mins = Math.floor(sec / 60)
  const rem = sec % 60
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`
}

function formatDate(ts, locale) {
  if (!ts) return '—'
  const d = new Date(ts)
  if (Number.isNaN(d.getTime())) return '—'
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(d)
  } catch {
    return d.toISOString().slice(0, 10)
  }
}

function countLabel(n, deOne, deMany, trWord, enOne, enMany, locale) {
  if (locale === 'tr') return `${n} ${trWord}`
  if (locale === 'en') return `${n} ${n === 1 ? enOne : enMany}`
  return `${n} ${n === 1 ? deOne : deMany}`
}

function lookupQuestion(bank, id) {
  if (!bank || !id) return null
  if (bank instanceof Map) return bank.get(id) || null
  if (Array.isArray(bank)) return bank.find((q) => q && q.id === id) || null
  if (typeof bank === 'object') return bank[id] || null
  return null
}

function lookupTopic(topics, topicId) {
  if (!topics || !topicId) return null
  if (topics instanceof Map) return topics.get(topicId) || null
  if (Array.isArray(topics)) return topics.find((item) => item && item.id === topicId) || null
  if (typeof topics === 'object') return topics[topicId] || null
  return null
}

function lookupGroupName(groups, groupId, locale) {
  if (!groupId) return tr('Allgemein|Genel|General', locale)
  if (groups instanceof Map && groups.has(groupId)) return pickLocalized(groups.get(groupId), locale)
  if (groups && typeof groups === 'object' && Object.hasOwn(groups, groupId)) {
    return pickLocalized(groups[groupId], locale)
  }
  return String(groupId)
}

function lookupRef(refs, refId) {
  if (!refs || !refId) return null
  if (refs instanceof Map) return refs.get(refId) || null
  if (typeof refs === 'object') return refs[refId] || null
  return null
}

function isFinalised(score) {
  if (!score || typeof score !== 'object') return false
  if (score.finalised === false || score.finalized === false) return false
  if (score.inProgress === true) return false
  if (score.status === 'in_progress' || score.status === 'running' || score.status === 'active') return false
  return true
}

function normalizeScore(score, context) {
  const items = Array.isArray(score?.items) ? score.items.filter(Boolean) : []
  const totalFromItems = items.length
  const total = Number.isFinite(score?.total) && score.total >= 0 ? score.total : totalFromItems
  const rightFromItems = items.filter((it) => it.status === 'right').length
  const openFromItems = items.filter((it) => it.status === 'open').length
  const right = Number.isFinite(score?.right) ? Math.max(0, Math.min(total, score.right)) : rightFromItems
  const open = Number.isFinite(score?.open) ? Math.max(0, Math.min(total - right, score.open)) : openFromItems
  const wrong = Math.max(0, total - right - open)
  const attempted = Math.max(0, total - open)
  const pct = total > 0 ? Math.round((right / total) * 100) : 0
  const availableMs = Number.isFinite(score?.availableMs)
    ? score.availableMs
    : Number.isFinite(score?.duration)
      ? score.duration
      : total * SECONDS_PER_QUESTION * 1000
  const usedMs = Number.isFinite(score?.used)
    ? Math.max(0, score.used)
    : score?.startedAt && score?.endedAt
      ? Math.max(0, score.endedAt - score.startedAt)
      : 0
  const mode = score?.mode || 'sim'
  const runId = score?.runId || null
  const timeUp = Boolean(score?.timeUp)

  // Build normalized field rows
  const fields = buildFieldRows(score, items, context)

  return {
    raw: score,
    blueprint: score?.blueprint,
    items,
    total,
    right,
    wrong,
    open,
    attempted,
    pct,
    usedMs,
    availableMs,
    timeUp,
    mode,
    runId,
    startedAt: score?.startedAt || null,
    endedAt: score?.endedAt || null,
    fields,
  }
}

function buildFieldRows(score, items, context) {
  const map = new Map()

  if (items.length > 0) {
    for (let idx = 0; idx < items.length; idx++) {
      const it = items[idx]
      const q = lookupQuestion(context?.bank, it.id)
      const topicObj = lookupTopic(context?.topics, it.topic || q?.topic)
      const groupId = it.group || topicObj?.group || 'other'
      if (!map.has(groupId)) {
        map.set(groupId, {
          groupId,
          right: 0,
          wrong: 0,
          open: 0,
          total: 0,
          attempted: 0,
          items: [],
        })
      }
      const row = map.get(groupId)
      row.total++
      if (it.status === 'right') {
        row.right++
        row.attempted++
      } else if (it.status === 'open') {
        row.open++
      } else {
        row.wrong++
        row.attempted++
      }
      row.items.push({ ...it, _index: idx })
    }
  } else if (Array.isArray(score?.fields)) {
    for (const entry of score.fields) {
      if (!Array.isArray(entry) || entry.length < 2) continue
      const [groupId, stats] = entry
      const total = Number(stats?.total) || 0
      const right = Math.min(total, Number(stats?.right) || 0)
      const open = Math.min(total - right, Number(stats?.open) || 0)
      const wrong = Math.max(0, total - right - open)
      map.set(groupId, {
        groupId,
        right,
        wrong,
        open,
        total,
        attempted: Math.max(0, total - open),
        items: [],
      })
    }
  }

  // Sample-size-aware prioritisation (wrong answers only; unanswered items ranked separately):
  // 0) Multi-item attempted fields with wrong answers, lowest attempted accuracy first, then most wrong
  // 1) Single-item attempted fields with a wrong answer (limited evidence — never ranked above multi-item gaps)
  // 2) Fields with no wrong answers but unanswered items, most unanswered first
  // 3) Fully answered perfect fields, largest sample first
  return [...map.values()].sort((a, b) => {
    const aTier = a.wrong > 0 ? (a.attempted >= 2 ? 0 : 1) : a.open > 0 ? 2 : 3
    const bTier = b.wrong > 0 ? (b.attempted >= 2 ? 0 : 1) : b.open > 0 ? 2 : 3
    if (aTier !== bTier) return aTier - bTier
    if (aTier === 0) {
      const aRate = a.attempted ? a.right / a.attempted : 1
      const bRate = b.attempted ? b.right / b.attempted : 1
      if (aRate !== bRate) return aRate - bRate
      return b.wrong - a.wrong || b.attempted - a.attempted || b.total - a.total
    }
    if (aTier === 2) {
      return b.open - a.open || b.total - a.total || String(a.groupId).localeCompare(String(b.groupId))
    }
    return b.attempted - a.attempted || b.total - a.total || String(a.groupId).localeCompare(String(b.groupId))
  })
}

// Persistent snapshots keep their counters under score and record elapsed duration.
function historyRow(entry) {
  if (!entry?.score) return entry
  const {right,total,open} = entry.score
  return {...entry,right,total,open,timeUp:entry.duration >= total * SECONDS_PER_QUESTION * 1000}
}

function isComparableExam(entry, reference) {
  if (!entry || !reference) return false
  if (!Number.isFinite(entry.total) || entry.total <= 0) return false
  if (entry.total !== reference.total) return false
  if (entry.blueprint !== reference.blueprint || entry.blueprint === null) return false
  const entryMode = entry.mode || 'sim'
  const refMode = reference.mode || 'sim'
  return entryMode === refMode
}

function findPreviousComparable(history, current) {
  if (!Array.isArray(history) || !history.length || !current.total) return null
  const candidates = history.map(historyRow)
    .filter((h) => h && (!current.runId || h.runId !== current.runId))
    .filter((h) => isComparableExam(h, current))
    .sort((a, b) => (b.endedAt || b.startedAt || 0) - (a.endedAt || a.startedAt || 0))
  return candidates[0] || null
}

function analyzeConfidence(items) {
  const rated = items.filter((it) => it && ['low', 'medium', 'high'].includes(it.confidence))
  if (!rated.length) return null
  const highWrong = rated.filter((it) => it.status === 'wrong' && it.confidence === 'high')
  const lowWrong = rated.filter((it) => it.status === 'wrong' && it.confidence === 'low')
  const highRight = rated.filter((it) => it.status === 'right' && it.confidence === 'high')
  const lowRight = rated.filter((it) => it.status === 'right' && it.confidence === 'low')
  const medRight = rated.filter((it) => it.status === 'right' && it.confidence === 'medium')
  const medWrong = rated.filter((it) => it.status === 'wrong' && it.confidence === 'medium')
  return {
    totalRated: rated.length,
    highWrong,
    lowWrong,
    highRight,
    lowRight,
    medRight,
    medWrong,
  }
}

function buildInsights(model, confidence, context, locale) {
  const insights = []

  // 1. High-confidence mistakes (highest clinical calibration priority)
  if (confidence && confidence.highWrong.length > 0) {
    const n = confidence.highWrong.length
    insights.push({
      id: 'high-confidence-wrong',
      tone: 'bad',
      ico: 'target',
      title: tr(
        'Hohe Sicherheit bei falscher Antwort|Yüksek güvenle verilen yanlış yanıtlar|Incorrect despite high confidence',
        locale,
      ),
      body:
        locale === 'de'
          ? `${countLabel(n, 'Frage', 'Fragen', 'soru', 'question', 'questions', locale)} wurde${n === 1 ? '' : 'n'} mit hoher Sicherheit falsch beantwortet. Diese gezielt zuerst prüfen.`
          : locale === 'tr'
            ? `${n} soru yüksek güvenle yanlış yanıtlandı. Öncelikle bu maddeleri gözden geçirin.`
            : `${countLabel(n, 'Frage', 'Fragen', 'soru', 'question', 'questions', locale)} answered incorrectly with high confidence. Review these first to recalibrate.`,
    })
  }

  // 2. Repeated difficulty in a field (requires >= 2 attempted items and >= 2 actual wrong answers)
  const repeatedField = model.fields.find((f) => f.attempted >= 2 && f.wrong >= 2)
  if (repeatedField) {
    const fieldName = lookupGroupName(context?.groups, repeatedField.groupId, locale)
    const hasOpen = repeatedField.open > 0
    insights.push({
      id: 'repeated-field',
      tone: 'warn',
      ico: 'layers',
      title: tr(
        'Wiederholte Fehler in einem Fachgebiet|Bir alanda yinelenen hatalar|Repeated errors in one field',
        locale,
      ),
      body: hasOpen
        ? locale === 'de'
          ? `${fieldName}: ${repeatedField.right}/${repeatedField.attempted} beantwortet richtig (${repeatedField.wrong} falsch, ${repeatedField.open} offen). Hier lohnt sich eine gezielte Wiederholung.`
          : locale === 'tr'
            ? `${fieldName}: yanıtlanan ${repeatedField.right}/${repeatedField.attempted} doğru (${repeatedField.wrong} yanlış, ${repeatedField.open} boş). Bu alana odaklanmak yararlı olur.`
            : `${fieldName}: ${repeatedField.right}/${repeatedField.attempted} answered correct (${repeatedField.wrong} incorrect, ${repeatedField.open} unanswered). Focused review in this field is warranted.`
        : locale === 'de'
          ? `${fieldName}: ${repeatedField.right}/${repeatedField.attempted} richtig (${repeatedField.wrong} falsch). Hier lohnt sich eine gezielte Wiederholung.`
          : locale === 'tr'
            ? `${fieldName}: ${repeatedField.right}/${repeatedField.attempted} doğru (${repeatedField.wrong} yanlış). Bu alana odaklanmak yararlı olur.`
            : `${fieldName}: ${repeatedField.right}/${repeatedField.attempted} correct (${repeatedField.wrong} incorrect). Focused review in this field is warranted.`,
    })
  }

  // 3. Unanswered questions / timeout (reported separately from wrong answers)
  if (model.open > 0) {
    const openCount = countLabel(model.open, 'Frage', 'Fragen', 'soru', 'question', 'questions', locale)
    const wrongCount = countLabel(
      model.wrong,
      'falscher Antwort',
      'falschen Antworten',
      'yanlış yanıt',
      'incorrect answer',
      'incorrect answers',
      locale,
    )
    insights.push({
      id: 'unanswered',
      tone: 'warn',
      ico: 'clock',
      title: model.timeUp
        ? tr(
            'Zeitbudget ausgeschöpft|Süre sınırı doldu|Time limit reached',
            locale,
          )
        : tr(
            'Unbeantwortete Fragen|Yanıtlanmayan sorular|Unanswered questions',
            locale,
          ),
      body: model.timeUp
        ? model.wrong > 0
          ? locale === 'de'
            ? `Bei Zeitablauf blieben ${openCount} offen (getrennt von ${wrongCount}). Kürzere Entscheidungszeiten bei Routinefragen schaffen Puffer gegen Zeitdruck.`
            : locale === 'tr'
              ? `Süre dolduğunda ${openCount} boş kaldı (${model.wrong} yanlış yanıttan ayrı). Rutin sorularda daha hızlı karar vermek süre baskısını azaltır.`
              : `${openCount} remained unanswered when time expired (separate from ${wrongCount}). Faster decisions on familiar items reduce time pressure.`
          : locale === 'de'
            ? `Bei Zeitablauf blieben ${openCount} offen (0 falsch beantwortet). Kürzere Entscheidungszeiten bei Routinefragen schaffen Puffer gegen Zeitdruck.`
            : locale === 'tr'
              ? `Süre dolduğunda ${openCount} boş kaldı (0 yanlış yanıt). Rutin sorularda daha hızlı karar vermek süre baskısını azaltır.`
              : `${openCount} remained unanswered when time expired (0 incorrect answers). Faster decisions on familiar items reduce time pressure.`
        : model.wrong > 0
          ? locale === 'de'
            ? `${openCount} blieben vor Abgabe offen (getrennt von ${wrongCount}). Offene Fragen zählen in der Gesamtwertung als nicht richtig, gelten aber nicht als inhaltliche Fehler.`
            : locale === 'tr'
              ? `${openCount} teslim öncesinde boş bırakıldı (${model.wrong} yanlış yanıttan ayrı). Boş sorular toplam puanda doğru sayılmaz ancak bilgi hatası olarak değerlendirilmez.`
              : `${openCount} remained unanswered before submission (separate from ${wrongCount}). Unanswered items do not score points, but are not counted as knowledge errors.`
          : locale === 'de'
            ? `${openCount} blieben vor Abgabe offen (0 falsch beantwortet). Offene Fragen zählen in der Gesamtwertung als nicht richtig, gelten aber nicht als inhaltliche Fehler.`
            : locale === 'tr'
              ? `${openCount} teslim öncesinde boş bırakıldı (0 yanlış yanıt). Boş sorular toplam puanda doğru sayılmaz ancak bilgi hatası olarak değerlendirilmez.`
              : `${openCount} remained unanswered before submission (0 incorrect answers). Unanswered items do not score points, but are not counted as knowledge errors.`,
    })
  }

  // 4. Correct answers with low confidence
  if (confidence && confidence.lowRight.length > 0 && insights.length < 3) {
    const n = confidence.lowRight.length
    insights.push({
      id: 'low-confidence-right',
      tone: 'info',
      ico: 'helpCircle',
      title: tr(
        'Richtig, aber noch unsicher|Doğru ancak emin olunmayan yanıtlar|Correct with low confidence',
        locale,
      ),
      body:
        locale === 'de'
          ? `${countLabel(n, 'richtige Antwort', 'richtige Antworten', 'doğru yanıt', 'correct answer', 'correct answers', locale)} bei niedriger Sicherheit — kurze Festigung stabilisiert den Abruf.`
          : locale === 'tr'
            ? `Düşük güvenle verilen ${n} doğru yanıt var — kısa bir tekrar hatırlamayı pekiştirir.`
            : `${countLabel(n, 'Frage', 'Fragen', 'soru', 'correct answer', 'correct answers', locale)} marked with low confidence — brief reinforcement helps consolidate recall.`,
    })
  }

  // 5. Time pressure without open items (used >= 92% of budget and had errors)
  if (
    insights.length < 3 &&
    model.open === 0 &&
    model.availableMs > 0 &&
    model.usedMs / model.availableMs >= 0.92 &&
    model.wrong > 0
  ) {
    insights.push({
      id: 'time-pressure',
      tone: 'info',
      ico: 'clock',
      title: tr(
        'Knappes Zeitbudget|Sıkışık zaman kullanımı|Tight pacing',
        locale,
      ),
      body:
        locale === 'de'
          ? `${formatClock(model.usedMs)} von ${formatClock(model.availableMs)} genutzt. Prüfe, welche Fragen besonders viel Zeit banden.`
          : locale === 'tr'
            ? `${formatClock(model.availableMs)} sürenin ${formatClock(model.usedMs)} kadarı kullanıldı. En çok zaman alan soruları gözden geçirin.`
            : `Used ${formatClock(model.usedMs)} of ${formatClock(model.availableMs)}. Check which questions took the longest.`,
    })
  }

  // 6. Single-item miss note (only when there is no repeated field weakness and still room)
  if (insights.length < 3 && !repeatedField && model.wrong > 0) {
    const singleMissFields = model.fields.filter((f) => f.attempted === 1 && f.wrong === 1)
    if (singleMissFields.length > 0) {
      const names = singleMissFields
        .slice(0, 2)
        .map((f) => lookupGroupName(context?.groups, f.groupId, locale))
        .join(', ')
      insights.push({
        id: 'limited-evidence',
        tone: 'muted',
        ico: 'clipboard',
        title: tr(
          'Einzelne Fehler bei kleiner Stichprobe|Küçük örneklemde tekil hatalar|Isolated misses with limited sample',
          locale,
        ),
        body:
          locale === 'de'
            ? `In ${names} wurde jeweils nur 1 Frage beantwortet. Ein Einzelfehler belegt noch keine generelle Schwäche im Fachgebiet.`
            : locale === 'tr'
              ? `${names} alanında yalnızca 1 soru yanıtlandı. Tek bir hata, alanın genelinde zayıflık olduğunu göstermez.`
              : `${names} had only 1 answered question each. A single incorrect answer does not establish a general field weakness.`,
      })
    }
  }

  // 7. Complete, clean session (100%, no low-confidence warnings)
  if (insights.length === 0 && model.total > 0 && model.right === model.total) {
    insights.push({
      id: 'clean-run',
      tone: 'ok',
      ico: 'checkCircle',
      title: tr(
        'Alle Fragen korrekt beantwortet|Tüm sorular doğru yanıtlandı|All questions answered correctly',
        locale,
      ),
      body:
        locale === 'de'
          ? `${model.right} von ${model.total} richtig in ${formatClock(model.usedMs)}. Eine einzelne Sitzung ersetzt keine breite Themenabdeckung.`
          : locale === 'tr'
            ? `${formatClock(model.usedMs)} sürede ${model.total} sorudan ${model.right} doğru. Tek bir sınav tüm müfredat yeterliliğini göstermez.`
            : `${model.right} of ${model.total} correct in ${formatClock(model.usedMs)}. A single session does not establish overall exam readiness.`,
    })
  }

  return insights.slice(0, 3)
}

function renderHero(model, prevComparable, locale) {
  const pctStr = formatPercent(model.pct, locale)
  const radius = 44
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - model.pct / 100)
  const ringTone =
    model.total === 0
      ? 'muted'
      : model.pct >= 80
        ? 'ok'
        : model.pct >= 50
          ? 'info'
          : 'warn'

  const ariaSummary =
    locale === 'de'
      ? `Ergebnis: ${pctStr}, ${model.right} von ${model.total} richtig, ${model.wrong} falsch, ${model.open} unbeantwortet, genutzte Zeit ${formatClock(model.usedMs)} von ${formatClock(model.availableMs)}`
      : locale === 'tr'
        ? `Sonuç: ${pctStr}, ${model.total} sorudan ${model.right} doğru, ${model.wrong} yanlış, ${model.open} boş, kullanılan süre ${formatClock(model.usedMs)} / ${formatClock(model.availableMs)}`
        : `Result: ${pctStr}, ${model.right} of ${model.total} correct, ${model.wrong} incorrect, ${model.open} unanswered, time used ${formatClock(model.usedMs)} of ${formatClock(model.availableMs)}`

  let comparisonHtml = ''
  if (prevComparable) {
    const prevPct = Math.round((prevComparable.right / prevComparable.total) * 100)
    const diff = model.pct - prevPct
    const deltaLabel = formatDelta(diff, locale)
    const prevPctStr = formatPercent(prevPct, locale)
    const compText =
      locale === 'de'
        ? `${deltaLabel} gegenüber letzter vergleichbarer ${prevComparable.total}-Fragen-Prüfung (${prevPctStr})`
        : locale === 'tr'
          ? `Son karşılaştırılabilir ${prevComparable.total} soruluk sınava göre ${deltaLabel} (${prevPctStr})`
          : `${deltaLabel} vs. last comparable ${prevComparable.total}-question exam (${prevPctStr})`
    const compTone = diff > 0 ? 'ok' : diff < 0 ? 'warn' : 'muted'
    comparisonHtml = `<p class="ft-result-v3-delta ft-result-v3-tone-${compTone}">${esc(compText)}</p>`
  }

  let statusNoteHtml = ''
  if (model.timeUp && model.open > 0) {
    statusNoteHtml = `<p class="ft-result-v3-notice">${icon('clock', 'ft-ico ft-ico-xs')}<span>${esc(
      tr(
        'Zeit abgelaufen · Offene Fragen zählen hier als nicht richtig, werden aber nicht im Lernstand gespeichert.|Süre doldu · Boş kalan sorular burada doğru sayılmaz ancak öğrenme kaydına eklenmez.|Time expired · Unanswered questions count as not correct here and are not saved to your learning record.',
        locale,
      ),
    )}</span></p>`
  } else if (model.open > 0) {
    statusNoteHtml = `<p class="ft-result-v3-notice">${icon('helpCircle', 'ft-ico ft-ico-xs')}<span>${esc(
      tr(
        'Vorzeitig beendet · Unbeantwortete Fragen bleiben im Ergebnis offen.|Erken sonlandırıldı · Yanıtlanmayan sorular bu sonuçta boş olarak gösterilir.|Partially completed · Unanswered questions remain open in this result.',
        locale,
      ),
    )}</span></p>`
  }

  return `<header class="ft-result-v3-hero">
    <div class="ft-result-v3-hero-main">
      <div class="ft-result-v3-ring-wrap">
        <svg class="ft-result-v3-ring ft-result-v3-ring-${ringTone}" viewBox="0 0 108 108" role="img" aria-label="${esc(ariaSummary)}">
          <circle class="ft-result-v3-ring-track" cx="54" cy="54" r="${radius}" fill="none" stroke-width="8" />
          ${
            model.pct > 0
              ? `<circle class="ft-result-v3-ring-fill" cx="54" cy="54" r="${radius}" fill="none" stroke-width="8" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" transform="rotate(-90 54 54)" />`
              : ''
          }
        </svg>
        <div class="ft-result-v3-ring-center" aria-hidden="true">
          <strong class="ft-result-v3-pct">${esc(pctStr)}</strong>
          <span class="ft-result-v3-ratio">${model.right}/${model.total}</span>
        </div>
      </div>
      <div class="ft-result-v3-hero-copy">
        <div class="ft-result-v3-eyebrow">${esc(tr('Prüfungsauswertung|Sınav değerlendirmesi|Examination summary', locale))}</div>
        <dl class="ft-result-v3-kpis">
          <div class="ft-result-v3-kpi">
            <dt>${icon('checkCircle', 'ft-ico ft-ico-xs ft-result-v3-ico-ok')}<span>${esc(tr('Richtig|Doğru|Correct', locale))}</span></dt>
            <dd>${model.right} / ${model.total}</dd>
          </div>
          <div class="ft-result-v3-kpi">
            <dt>${icon('xCircle', 'ft-ico ft-ico-xs ft-result-v3-ico-bad')}<span>${esc(tr('Falsch|Yanlış|Incorrect', locale))}</span></dt>
            <dd>${model.wrong}</dd>
          </div>
          <div class="ft-result-v3-kpi">
            <dt>${icon('helpCircle', 'ft-ico ft-ico-xs ft-result-v3-ico-muted')}<span>${esc(tr('Offen|Boş|Unanswered', locale))}</span></dt>
            <dd>${model.open}</dd>
          </div>
          <div class="ft-result-v3-kpi">
            <dt>${icon('clock', 'ft-ico ft-ico-xs ft-result-v3-ico-muted')}<span>${esc(tr('Zeit|Süre|Time', locale))}</span></dt>
            <dd>${esc(formatClock(model.usedMs))} / ${esc(formatClock(model.availableMs))}</dd>
          </div>
        </dl>
        ${comparisonHtml}
      </div>
    </div>
    ${statusNoteHtml}
    <p class="ft-result-v3-disclaimer">${esc(
      tr(
        'Übungswert ohne offizielle Bestehensgrenze. Ein einzelnes Ergebnis belegt keine Prüfungsreife.|Resmî geçme sınırı olmayan alıştırma sonucudur. Tek bir sınav genel sınav yeterliliğini göstermez.|Practice score without an official pass mark. A single examination does not establish exam readiness.',
        locale,
      ),
    )}</p>
  </header>`
}

function renderInsights(insights, locale) {
  if (!insights.length) return ''
  return `<section class="ft-result-v3-section ft-result-v3-insights" aria-labelledby="ft-rv3-insights-h">
    <h2 id="ft-rv3-insights-h" class="ft-result-v3-h2">${esc(tr('Wichtigste Hinweise|Öncelikli bulgular|Key takeaways', locale))}</h2>
    <ul class="ft-result-v3-insight-list">
      ${insights
        .map(
          (ins) => `<li class="ft-result-v3-insight ft-result-v3-insight-${ins.tone}">
            <span class="ft-result-v3-insight-ico" aria-hidden="true">${icon(ins.ico, 'ft-ico ft-ico-sm')}</span>
            <div class="ft-result-v3-insight-body">
              <strong class="ft-result-v3-insight-title">${esc(ins.title)}</strong>
              <p class="ft-result-v3-insight-text">${esc(ins.body)}</p>
            </div>
          </li>`,
        )
        .join('')}
    </ul>
  </section>`
}

function collectActionIds(model, confidence) {
  const highWrongIds = confidence ? confidence.highWrong.map((it) => it.id) : []
  const wrongIds = model.items.filter((it) => it.status === 'wrong').map((it) => it.id)
  const openIds = model.items.filter((it) => it.status === 'open').map((it) => it.id)
  const lowRightIds = confidence ? confidence.lowRight.map((it) => it.id) : []
  const gapIds = [...new Set([...highWrongIds, ...wrongIds, ...openIds, ...lowRightIds])]
  const flaggedIds = [...new Set(model.items.filter((it) => it.flagged).map((it) => it.id))]
  const allIds = [...new Set(model.items.map((it) => it.id))]
  return { gapIds, wrongIds, openIds, highWrongIds, lowRightIds, flaggedIds, allIds }
}

function renderNextActions(model, confidence, context, locale) {
  const ids = collectActionIds(model, confidence)
  const hasGaps = ids.gapIds.length > 0 || (model.items.length === 0 && model.wrong + model.open > 0)
  const hasFlagged = ids.flaggedIds.length > 0
  const hasAll = ids.allIds.length > 0
  const hasHistory = Array.isArray(context?.history) && context.history.length > 0

  const primaryBtn = hasGaps
    ? `<button type="button" class="ft-result-v3-btn ft-result-v3-btn-primary" data-ft-action="review-gaps" data-ft-ids="${esc(ids.gapIds.join(','))}">
        <span>${esc(
          ids.gapIds.length > 0
            ? locale === 'de'
              ? `Lücken gezielt wiederholen (${ids.gapIds.length})`
              : locale === 'tr'
                ? `Eksik soruları çalış (${ids.gapIds.length})`
                : `Review learning gaps (${ids.gapIds.length})`
            : tr('Lücken gezielt wiederholen|Eksik soruları çalış|Review learning gaps', locale),
        )}</span>
        ${icon('arrowRight', 'ft-ico ft-ico-sm')}
      </button>`
    : `<button type="button" class="ft-result-v3-btn ft-result-v3-btn-primary" data-ft-action="new-exam">
        <span>${esc(tr('Neue Prüfung starten|Yeni sınav başlat|Start another exam', locale))}</span>
        ${icon('arrowRight', 'ft-ico ft-ico-sm')}
      </button>`

  const secondaryBtns = []
  if (hasAll) {
    secondaryBtns.push(
      `<button type="button" class="ft-result-v3-btn ft-result-v3-btn-secondary" data-ft-action="review-all" data-ft-ids="${esc(ids.allIds.join(','))}">${esc(
        tr('Alle Fragen prüfen|Tüm soruları incele|Review all questions', locale),
      )}</button>`,
    )
  }
  if (hasFlagged) {
    secondaryBtns.push(
      `<button type="button" class="ft-result-v3-btn ft-result-v3-btn-secondary" data-ft-action="review-flagged" data-ft-ids="${esc(ids.flaggedIds.join(','))}">${esc(
        locale === 'de'
          ? `Markierte wiederholen (${ids.flaggedIds.length})`
          : locale === 'tr'
            ? `İşaretlileri tekrarla (${ids.flaggedIds.length})`
            : `Repeat flagged (${ids.flaggedIds.length})`,
      )}</button>`,
    )
  }
  if (hasGaps) {
    secondaryBtns.push(
      `<button type="button" class="ft-result-v3-btn ft-result-v3-btn-secondary" data-ft-action="new-exam">${esc(
        tr('Neue Prüfung starten|Yeni sınav başlat|Start another exam', locale),
      )}</button>`,
    )
  }
  if (hasHistory) {
    secondaryBtns.push(
      `<button type="button" class="ft-result-v3-btn ft-result-v3-btn-quiet" data-ft-action="history">${esc(
        tr('Prüfungsverlauf|Sınav geçmişi|Exam history', locale),
      )}</button>`,
    )
  }

  return `<section class="ft-result-v3-actions" aria-label="${esc(tr('Nächste Schritte|Sonraki adımlar|Next actions', locale))}">
    ${primaryBtn}
    ${secondaryBtns.length ? `<div class="ft-result-v3-actions-secondary">${secondaryBtns.join('')}</div>` : ''}
  </section>`
}

function fieldTone(row) {
  if (row.attempted === 0) return 'muted'
  if (row.wrong === 0) return 'ok'
  // Never use harsh red for a single wrong answer or limited <=2 attempted sample
  if (row.attempted <= 2 || row.wrong === 1) return 'warn'
  const rate = row.attempted ? row.right / row.attempted : 0
  return rate < 0.5 ? 'bad' : 'warn'
}

function fieldStatusText(row, locale, timeUp = false) {
  if (row.attempted === 0) {
    return timeUp
      ? tr('Nicht mehr erreicht (Zeitablauf)|Süre nedeniyle yanıtlanmadı|Not reached (time expired)', locale)
      : tr('Nicht beantwortet|Yanıtlanmadı|Not answered', locale)
  }
  if (row.attempted === 1) {
    if (row.wrong === 0) {
      return row.open > 0
        ? tr('1 beantwortet · begrenzte Aussagekraft|1 yanıtlandı · sınırlı kanıt|1 answered · limited sample', locale)
        : tr('1 Frage · begrenzte Aussagekraft|1 soru · sınırlı kanıt|1 item · limited sample', locale)
    }
    return tr('Einzelfrage · begrenzte Aussagekraft|Tek soru · sınırlı kanıt|Single item · limited evidence', locale)
  }
  if (row.wrong === 0) {
    return row.open > 0
      ? tr('Beantwortete richtig|Yanıtlananlar doğru|Answered items correct', locale)
      : tr('Alle richtig|Tümü doğru|All correct', locale)
  }
  if (row.attempted === 2) {
    return row.open > 0
      ? tr('Kleine Stichprobe (2 beantwortet)|Küçük örneklem (2 yanıtlandı)|Small sample (2 answered)', locale)
      : tr('Kleine Stichprobe (2 Fragen)|Küçük örneklem (2 soru)|Small sample (2 items)', locale)
  }
  if (row.wrong >= 2 && row.right / row.attempted < 0.5) {
    return tr('Wiederholung priorisieren|Tekrar öncelikli|Prioritise review', locale)
  }
  return tr('Vertiefen|Pekiştir|Consolidate', locale)
}

function renderFieldPerformance(model, context, locale) {
  if (!model.fields.length) return ''
  return `<section class="ft-result-v3-section ft-result-v3-fields" aria-labelledby="ft-rv3-fields-h">
    <div class="ft-result-v3-section-head">
      <h2 id="ft-rv3-fields-h" class="ft-result-v3-h2">${esc(tr('Leistung nach Fachgebiet|Alanlara göre performans|Field performance', locale))}</h2>
      <span class="ft-result-v3-section-meta">${esc(
        countLabel(model.fields.length, 'Fachgebiet', 'Fachgebiete', 'alan', 'field', 'fields', locale),
      )}</span>
    </div>
    <div class="ft-result-v3-field-list">
      ${model.fields
        .map((row) => {
          const name = lookupGroupName(context?.groups, row.groupId, locale)
          const tone = fieldTone(row)
          const pct = row.attempted > 0 ? Math.round((row.right / row.attempted) * 100) : 0
          const note = fieldStatusText(row, locale, model.timeUp)
          const scoreLabel =
            row.open > 0 && row.wrong > 0
              ? `${row.right}/${row.attempted} · ${row.wrong} ${tr('falsch|yanlış|incorrect', locale)} · ${row.open} ${tr('offen|boş|unanswered', locale)}`
              : row.open > 0
                ? `${row.right}/${row.attempted} · ${row.open} ${tr('offen|boş|unanswered', locale)}`
                : `${row.right}/${row.total}`

          const headerHtml = `<div class="ft-result-v3-field-row">
            <div class="ft-result-v3-field-info">
              <span class="ft-result-v3-field-name">${esc(name)}</span>
              <span class="ft-result-v3-field-note ft-result-v3-tone-${tone}">${esc(note)}</span>
            </div>
            <div class="ft-result-v3-field-stat">
              <span class="ft-result-v3-field-score">${esc(scoreLabel)}</span>
              <span class="ft-result-v3-bar" aria-hidden="true">
                <span class="ft-result-v3-bar-fill ft-result-v3-bar-${tone}" style="width:${pct}%"></span>
              </span>
            </div>
          </div>`

          if (!row.items.length) {
            return `<div class="ft-result-v3-field-static">${headerHtml}</div>`
          }

          const subList = `<ul class="ft-result-v3-field-items">
            ${row.items
              .map((it) => {
                const q = lookupQuestion(context?.bank, it.id)
                const topicObj = lookupTopic(context?.topics, it.topic || q?.topic)
                const topicTitle = topicObj ? pickLocalized(topicObj.name, locale) : it.topic || it.id
                const st = statusMeta(it.status, locale)
                return `<li class="ft-result-v3-field-item">
                  <span class="ft-result-v3-field-item-status ft-result-v3-tone-${st.tone}">
                    ${icon(st.ico, 'ft-ico ft-ico-xs')}
                    <span>${esc(st.label)}</span>
                  </span>
                  <span class="ft-result-v3-field-item-topic">#${it._index + 1} · ${esc(topicTitle)}</span>
                  ${
                    it.confidence === 'high' && it.status === 'wrong'
                      ? `<span class="ft-result-v3-tag ft-result-v3-tag-bad">${esc(tr('Hohe Sicherheit|Yüksek güven|High confidence', locale))}</span>`
                      : ''
                  }
                </li>`
              })
              .join('')}
          </ul>`

          return `<details class="ft-result-v3-field-details">
            <summary class="ft-result-v3-field-summary">
              ${headerHtml}
              <span class="ft-result-v3-chevron" aria-hidden="true">${icon('chevronDown', 'ft-ico ft-ico-xs')}</span>
            </summary>
            <div class="ft-result-v3-field-body">${subList}</div>
          </details>`
        })
        .join('')}
    </div>
  </section>`
}

function renderConfidenceAnalysis(confidence, locale) {
  if (!confidence) return ''
  const cells = [
    {
      key: 'high-wrong',
      count: confidence.highWrong.length,
      tone: confidence.highWrong.length > 0 ? 'bad' : 'muted',
      ico: 'target',
      label: tr(
        'Falsch trotz hoher Sicherheit|Yüksek güvenle yanlış|Incorrect despite high confidence',
        locale,
      ),
      hint: tr(
        'Zuerst prüfen, um Fehlannahmen zu korrigieren.|Yanılgıları düzeltmek için önce inceleyin.|Review first to correct misconceptions.',
        locale,
      ),
      filter: confidence.highWrong.length > 0 ? 'high-wrong' : null,
    },
    {
      key: 'low-right',
      count: confidence.lowRight.length,
      tone: confidence.lowRight.length > 0 ? 'info' : 'muted',
      ico: 'helpCircle',
      label: tr(
        'Richtig, aber unsicher|Doğru ama emin değil|Correct but uncertain',
        locale,
      ),
      hint: tr(
        'Kurz festigen, um den Abruf zu sichern.|Hatırlamayı güçlendirmek için kısaca tekrar edin.|Brief review strengthens recall stability.',
        locale,
      ),
      filter: confidence.lowRight.length > 0 ? 'low-right' : null,
    },
    {
      key: 'low-wrong',
      count: confidence.lowWrong.length,
      tone: 'warn',
      ico: 'xCircle',
      label: tr(
        'Falsch und unsicher|Yanlış ve emin değil|Incorrect and uncertain',
        locale,
      ),
      hint: tr(
        'Erkannte Wissenslücke — gut einschätzbar.|Fark edilen bilgi eksiği — gerçekçi öz değerlendirme.|Recognised knowledge gap — accurate self-awareness.',
        locale,
      ),
      filter: null,
    },
    {
      key: 'high-right',
      count: confidence.highRight.length,
      tone: 'ok',
      ico: 'checkCircle',
      label: tr(
        'Richtig und sicher|Doğru ve emin|Correct and confident',
        locale,
      ),
      hint: tr(
        'Verlässlicher Abruf in dieser Sitzung.|Bu oturumda güvenilir hatırlama.|Reliable recall in this session.',
        locale,
      ),
      filter: null,
    },
  ]

  const mediumTotal = confidence.medRight.length + confidence.medWrong.length
  const mediumNote =
    mediumTotal > 0
      ? `<p class="ft-result-v3-conf-note">${esc(
          locale === 'de'
            ? `Mittlere Sicherheit: ${confidence.medRight.length} richtig, ${confidence.medWrong.length} falsch.`
            : locale === 'tr'
              ? `Orta güven: ${confidence.medRight.length} doğru, ${confidence.medWrong.length} yanlış.`
              : `Moderate confidence: ${confidence.medRight.length} correct, ${confidence.medWrong.length} incorrect.`,
        )}</p>`
      : ''

  return `<section class="ft-result-v3-section ft-result-v3-confidence" aria-labelledby="ft-rv3-conf-h">
    <div class="ft-result-v3-section-head">
      <h2 id="ft-rv3-conf-h" class="ft-result-v3-h2">${esc(tr('Sicherheitsanalyse|Güven analizi|Confidence analysis', locale))}</h2>
      <span class="ft-result-v3-section-meta">${esc(
        countLabel(confidence.totalRated, 'Einschätzung', 'Einschätzungen', 'değerlendirme', 'rating', 'ratings', locale),
      )}</span>
    </div>
    <div class="ft-result-v3-conf-grid">
      ${cells
        .map(
          (cell) => `<div class="ft-result-v3-conf-cell ft-result-v3-conf-${cell.tone}${cell.key === 'high-wrong' && cell.count > 0 ? ' is-priority' : ''}">
            <div class="ft-result-v3-conf-top">
              <span class="ft-result-v3-conf-ico" aria-hidden="true">${icon(cell.ico, 'ft-ico ft-ico-xs')}</span>
              <strong class="ft-result-v3-conf-num">${cell.count}</strong>
            </div>
            <div class="ft-result-v3-conf-label">${esc(cell.label)}</div>
            <p class="ft-result-v3-conf-hint">${esc(cell.hint)}</p>
            ${
              cell.filter
                ? `<button type="button" class="ft-result-v3-jump-btn" data-ft-jump-filter="${cell.filter}">${esc(
                    tr('Im Review filtern|İncelemede filtrele|Filter in review', locale),
                  )}</button>`
                : ''
            }
          </div>`,
        )
        .join('')}
    </div>
    ${mediumNote}
  </section>`
}

function statusMeta(status, locale) {
  if (status === 'right') {
    return { tone: 'ok', ico: 'checkCircle', label: tr('Richtig|Doğru|Correct', locale) }
  }
  if (status === 'open') {
    return { tone: 'muted', ico: 'helpCircle', label: tr('Offen|Boş|Unanswered', locale) }
  }
  return { tone: 'bad', ico: 'xCircle', label: tr('Falsch|Yanlış|Incorrect', locale) }
}

function confidenceLabel(conf, locale) {
  if (conf === 'high') return tr('Hohe Sicherheit|Yüksek güven|High confidence', locale)
  if (conf === 'medium') return tr('Mittlere Sicherheit|Orta güven|Moderate confidence', locale)
  if (conf === 'low') return tr('Unsicher|Emin değil|Low confidence', locale)
  return ''
}

function resolveOptionText(q, index, locale) {
  if (!q || !Array.isArray(q.options) || index == null || index < 0 || index >= q.options.length) return null
  return pickLocalized(q.options[index], locale)
}

function resolveCorrectAnswerText(q, item, locale) {
  if (Number.isInteger(item.correctIndex)) {
    const fromOpt = resolveOptionText(q, item.correctIndex, locale)
    if (fromOpt) return fromOpt
  }
  if (q?.a) return pickLocalized(q.a, locale)
  return null
}

function renderSourceLinks(q, refs, locale) {
  if (!q || !refs) return ''
  const ids = Array.isArray(q.references) && q.references.length ? q.references : q.source ? [q.source] : []
  const links = ids
    .map((id) => {
      const r = lookupRef(refs, id)
      if (!r || !r.url || !r.title) return ''
      return `<a class="ft-result-v3-source" href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.title)}${r.date ? ` · ${esc(r.date)}` : ''}${icon('external', 'ft-ico ft-ico-xs')}</a>`
    })
    .filter(Boolean)
  if (!links.length) return ''
  return `<div class="ft-result-v3-sources">
    <span class="ft-result-v3-meta-label">${esc(tr('Quellen|Kaynaklar|Sources', locale))}</span>
    <div class="ft-result-v3-source-list">${links.join('')}</div>
  </div>`
}

function renderQuestionReview(model, context, locale) {
  if (!model.items.length) return ''

  const counts = {
    all: model.items.length,
    wrong: model.items.filter((it) => it.status === 'wrong').length,
    'high-wrong': model.items.filter((it) => it.status === 'wrong' && it.confidence === 'high').length,
    open: model.items.filter((it) => it.status === 'open').length,
    flagged: model.items.filter((it) => Boolean(it.flagged)).length,
    'low-right': model.items.filter((it) => it.status === 'right' && it.confidence === 'low').length,
  }

  const filterDefs = [
    { key: 'all', label: tr('Alle|Tümü|All', locale), count: counts.all, always: true },
    { key: 'wrong', label: tr('Falsch|Yanlış|Incorrect', locale), count: counts.wrong },
    {
      key: 'high-wrong',
      label: tr('Hohe Sicherheit · Falsch|Yüksek güven · Yanlış|High-confidence mistakes', locale),
      count: counts['high-wrong'],
    },
    { key: 'open', label: tr('Offen|Boş|Unanswered', locale), count: counts.open },
    { key: 'flagged', label: tr('Markiert|İşaretli|Flagged', locale), count: counts.flagged },
    {
      key: 'low-right',
      label: tr('Richtig · Unsicher|Doğru · Emin değil|Correct but uncertain', locale),
      count: counts['low-right'],
    },
  ].filter((f) => f.always || f.count > 0)

  const showFilterBar = filterDefs.length > 1

  const cardsHtml = model.items
    .map((item, idx) => {
      const q = lookupQuestion(context?.bank, item.id)
      const topicObj = lookupTopic(context?.topics, item.topic || q?.topic)
      const topicName = topicObj ? pickLocalized(topicObj.name, locale) : item.topic || item.id
      const groupName = lookupGroupName(context?.groups, item.group || topicObj?.group, locale)
      const st = statusMeta(item.status, locale)
      const revisionChanged = Boolean(item.rev && q?.rev && item.rev !== q.rev)
      const questionMissing = !q

      const tags = []
      if (item.confidence) {
        const confTone =
          item.status === 'wrong' && item.confidence === 'high'
            ? 'bad'
            : item.confidence === 'low'
              ? 'info'
              : 'muted'
        tags.push(`<span class="ft-result-v3-tag ft-result-v3-tag-${confTone}">${esc(confidenceLabel(item.confidence, locale))}</span>`)
      }
      if (item.flagged) {
        tags.push(`<span class="ft-result-v3-tag ft-result-v3-tag-warn">${esc(tr('Markiert|İşaretli|Flagged', locale))}</span>`)
      }
      if (revisionChanged) {
        tags.push(`<span class="ft-result-v3-tag ft-result-v3-tag-muted">${esc(tr('Aktualisiert|Güncellendi|Revised', locale))}</span>`)
      }

      const matchTokens = ['all']
      if (item.status === 'wrong') matchTokens.push('wrong')
      if (item.status === 'wrong' && item.confidence === 'high') matchTokens.push('high-wrong')
      if (item.status === 'open') matchTokens.push('open')
      if (item.flagged) matchTokens.push('flagged')
      if (item.status === 'right' && item.confidence === 'low') matchTokens.push('low-right')

      const promptText = q?.q
        ? pickLocalized(q.q, locale)
        : tr(
            'Fragetext im aktuellen Fragenbestand nicht verfügbar.|Soru metni güncel soru bankasında bulunamadı.|Question text unavailable in the current question bank.',
            locale,
          )

      const userChoiceText =
        item.status === 'open' || item.pick == null
          ? tr('Nicht beantwortet|Yanıtlanmadı|Unanswered', locale)
          : resolveOptionText(q, item.pick, locale) ||
            tr(
              'Gewählte Option nicht mehr eindeutig zuordenbar|Seçilen seçenek artık net eşleştirilemiyor|Selected option can no longer be matched',
              locale,
            )

      const correctChoiceText =
        resolveCorrectAnswerText(q, item, locale) ||
        tr(
          'Musterlösung nicht verfügbar|Doğru yanıt mevcut değil|Correct answer unavailable',
          locale,
        )

      const reasoningText = q?.why ? pickLocalized(q.why, locale) : ''

      // Optional distractor-specific explanation: context.explanations[questionId].byOption[index]
      const distractorTriple =
        item.status === 'wrong' && Number.isInteger(item.pick)
          ? context?.explanations?.[item.id]?.byOption?.[item.pick]
          : null
      const distractorText = distractorTriple ? pickLocalized(distractorTriple, locale) : ''

      const draftStatus = q?.review === 'draft' || q?.reviewStatus
      const draftNotice = draftStatus
        ? `<p class="ft-result-v3-draft">${esc(
            tr(
              'Entwurfsstatus · Ärztliche Prüfung ausstehend. Kein Ersatz für Leitlinien.|Taslak durumu · Hekim incelemesi bekleniyor. Kılavuzların yerini tutmaz.|Draft status · Awaiting clinician review. Does not replace clinical guidelines.',
              locale,
            ),
          )}</p>`
        : ''

      const revNotice = revisionChanged
        ? `<p class="ft-result-v3-rev-note">${esc(
            tr(
              'Hinweis: Diese Frage wurde seit deinem Prüfungsversuch überarbeitet.|Not: Bu soru sınav denemenden sonra güncellendi.|Note: This question was revised after your examination attempt.',
              locale,
            ),
          )}</p>`
        : ''

      return `<details class="ft-result-v3-qcard" data-ft-qid="${esc(item.id)}" data-ft-matches="${esc(matchTokens.join(' '))}">
        <summary class="ft-result-v3-qsummary">
          <div class="ft-result-v3-qsummary-top">
            <span class="ft-result-v3-qstatus ft-result-v3-tone-${st.tone}">
              ${icon(st.ico, 'ft-ico ft-ico-xs')}
              <span>${esc(st.label)}</span>
            </span>
            <span class="ft-result-v3-qnum">#${idx + 1}</span>
            <span class="ft-result-v3-qtopic">${esc(topicName)}</span>
          </div>
          <div class="ft-result-v3-qsummary-meta">
            <span class="ft-result-v3-qgroup">${esc(groupName)}</span>
            ${tags.join('')}
          </div>
          <span class="ft-result-v3-chevron" aria-hidden="true">${icon('chevronDown', 'ft-ico ft-ico-xs')}</span>
        </summary>
        <div class="ft-result-v3-qbody">
          ${revNotice}
          <p class="ft-result-v3-qprompt${questionMissing ? ' is-muted' : ''}">${esc(promptText)}</p>
          <dl class="ft-result-v3-answers">
            <div class="ft-result-v3-ans ft-result-v3-ans-${st.tone}">
              <dt>${esc(tr('Deine Wahl|Seçimin|Your choice', locale))}</dt>
              <dd>${esc(userChoiceText)}</dd>
            </div>
            <div class="ft-result-v3-ans ft-result-v3-ans-key">
              <dt>${esc(tr('Richtige Antwort|Doğru yanıt|Correct answer', locale))}</dt>
              <dd>${esc(correctChoiceText)}</dd>
            </div>
          </dl>
          ${
            reasoningText
              ? `<div class="ft-result-v3-why">
                  <span class="ft-result-v3-meta-label">${esc(tr('Begründung|Gerekçe|Reasoning', locale))}</span>
                  <p>${esc(reasoningText)}</p>
                  ${q?.learningPoint ? `<p><strong>${esc(pickLocalized(q.learningPoint, locale))}</strong></p>` : ''}
                </div>`
              : ''
          }
          ${
            distractorText
              ? `<div class="ft-result-v3-distractor">
                  <span class="ft-result-v3-meta-label">${esc(tr('Hinweis zur gewählten Option|Seçilen seçenek açıklaması|Note on your selected option', locale))}</span>
                  <p>${esc(distractorText)}</p>
                </div>`
              : ''
          }
          ${renderSourceLinks(q, context?.refs, locale)}
          ${draftNotice}
        </div>
      </details>`
    })
    .join('')

  return `<section class="ft-result-v3-section ft-result-v3-review" aria-labelledby="ft-rv3-review-h">
    <div class="ft-result-v3-section-head">
      <h2 id="ft-rv3-review-h" class="ft-result-v3-h2">${esc(tr('Fragen im Detail|Soru incelemesi|Question review', locale))}</h2>
      <span class="ft-result-v3-section-meta" data-ft-review-count>${model.items.length} / ${model.items.length}</span>
    </div>
    ${
      showFilterBar
        ? `<div class="ft-result-v3-filters" role="group" aria-label="${esc(tr('Fragen filtern|Soruları filtrele|Filter questions', locale))}">
            ${filterDefs
              .map(
                (f, i) => `<button type="button" class="ft-result-v3-filter${i === 0 ? ' is-active' : ''}" data-ft-filter="${f.key}" aria-pressed="${i === 0 ? 'true' : 'false'}">
                  <span>${esc(f.label)}</span>
                  <span class="ft-result-v3-filter-count">${f.count}</span>
                </button>`,
              )
              .join('')}
          </div>`
        : ''
    }
    <p class="visually-hidden" role="status" aria-live="polite" data-ft-filter-live></p>
    <div class="ft-result-v3-qlist">${cardsHtml}</div>
  </section>`
}

function renderTrendSparkline(comparableChronological, locale) {
  if (comparableChronological.length < 3) {
    return `<p class="ft-history-v3-trend-note">${esc(
      tr(
        'Ein Verlaufstrend wird ab mindestens 3 vergleichbaren Prüfungen angezeigt.|Eğilim grafiği en az 3 karşılaştırılabilir sınavdan sonra gösterilir.|A score trend appears once at least 3 comparable exams are recorded.',
        locale,
      ),
    )}</p>`
  }

  const pts = comparableChronological.slice(-8).map((entry) => ({
    pct: entry.total > 0 ? Math.round((entry.right / entry.total) * 100) : 0,
    date: formatDate(entry.endedAt || entry.startedAt, locale),
  }))

  const w = 280
  const h = 72
  const padX = 14
  const padY = 12
  const spanX = w - padX * 2
  const spanY = h - padY * 2

  const coords = pts.map((p, i) => {
    const x = pts.length === 1 ? w / 2 : padX + (i / (pts.length - 1)) * spanX
    const y = padY + (1 - p.pct / 100) * spanY
    return { ...p, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) }
  })

  const poly = coords.map((c) => `${c.x},${c.y}`).join(' ')
  const firstPct = formatPercent(pts[0].pct, locale)
  const lastPct = formatPercent(pts[pts.length - 1].pct, locale)
  const sampleLen = comparableChronological[0].total
  const ariaLabel =
    locale === 'de'
      ? `Vergleichbarer Punkteverlauf über ${pts.length} Prüfungen à ${sampleLen} Fragen: von ${firstPct} auf ${lastPct}`
      : locale === 'tr'
        ? `${sampleLen} soruluk ${pts.length} karşılaştırılabilir sınav eğilimi: ${firstPct} değerinden ${lastPct} değerine`
        : `Comparable score trend across ${pts.length} ${sampleLen}-question exams: from ${firstPct} to ${lastPct}`

  return `<div class="ft-history-v3-trend">
    <div class="ft-history-v3-trend-head">
      <span class="ft-history-v3-trend-label">${esc(
        locale === 'de'
          ? `Vergleichbarer Verlauf (${sampleLen} Fragen)`
          : locale === 'tr'
            ? `Karşılaştırılabilir eğilim (${sampleLen} soru)`
            : `Comparable trend (${sampleLen} questions)`,
      )}</span>
      <span class="ft-history-v3-trend-range">${esc(firstPct)} → ${esc(lastPct)}</span>
    </div>
    <svg class="ft-history-v3-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(ariaLabel)}">
      <line class="ft-history-v3-grid" x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" />
      <line class="ft-history-v3-grid" x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" />
      <line class="ft-history-v3-grid" x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" />
      <polyline class="ft-history-v3-line" fill="none" points="${poly}" />
      ${coords
        .map(
          (c, i) =>
            `<circle class="ft-history-v3-dot${i === coords.length - 1 ? ' is-latest' : ''}" cx="${c.x}" cy="${c.y}" r="${i === coords.length - 1 ? 4 : 3}"><title>${esc(c.date)}: ${esc(formatPercent(c.pct, locale))}</title></circle>`,
        )
        .join('')}
    </svg>
  </div>`
}

export function renderExamHistory(history, context = {}) {
  const locale = resolveLocale(context)
  const list = Array.isArray(history)
    ? history.map(historyRow)
        .filter((h) => h && Number.isFinite(h.total) && h.total > 0)
        .sort((a, b) => (b.endedAt || b.startedAt || 0) - (a.endedAt || a.startedAt || 0))
    : []

  if (!list.length) {
    return `<section class="ft-history-v3" aria-labelledby="ft-hv3-h">
      <h2 id="ft-hv3-h" class="ft-history-v3-h2">${esc(tr('Prüfungsverlauf|Sınav geçmişi|Exam history', locale))}</h2>
      <p class="ft-history-v3-empty">${esc(
        tr(
          'Noch keine abgeschlossenen Prüfungen vorhanden.|Henüz tamamlanmış sınav kaydı yok.|No completed examinations recorded yet.',
          locale,
        ),
      )}</p>
    </section>`
  }

  const anchor = context?.referenceExam || list[0]
  const comparableChronological = list
    .filter((entry) => isComparableExam(entry, anchor))
    .slice()
    .reverse()

  const recent = list.slice(0, 8)

  return `<section class="ft-history-v3" aria-labelledby="ft-hv3-h">
    <div class="ft-history-v3-head">
      <h2 id="ft-hv3-h" class="ft-history-v3-h2">${esc(tr('Prüfungsverlauf|Sınav geçmişi|Exam history', locale))}</h2>
      <span class="ft-history-v3-count">${esc(
        countLabel(list.length, 'Prüfung', 'Prüfungen', 'sınav', 'exam', 'exams', locale),
      )}</span>
    </div>
    ${renderTrendSparkline(comparableChronological, locale)}
    <ol class="ft-history-v3-list">
      ${recent
        .map((entry) => {
          const pct = Math.round(((entry.right || 0) / entry.total) * 100)
          const pctStr = formatPercent(pct, locale)
          const comparable = isComparableExam(entry, anchor)
          const status = entry.timeUp
            ? tr('Zeit abgelaufen|Süre doldu|Time expired', locale)
            : entry.open > 0
              ? tr('Teilweise|Kısmi|Partial', locale)
              : tr('Abgeschlossen|Tamamlandı|Completed', locale)
          const statusTone = entry.timeUp || entry.open > 0 ? 'warn' : 'ok'
          const lenLabel = countLabel(entry.total, 'Frage', 'Fragen', 'soru', 'question', 'questions', locale)
          return `<li class="ft-history-v3-row">
            <div class="ft-history-v3-row-main">
              <strong class="ft-history-v3-row-score">${esc(pctStr)}</strong>
              <span class="ft-history-v3-row-ratio">${entry.right || 0}/${entry.total}</span>
              <span class="ft-history-v3-row-date">${esc(formatDate(entry.endedAt || entry.startedAt, locale))}</span>
            </div>
            <div class="ft-history-v3-row-meta">
              <span>${esc(lenLabel)} · ${esc(entry.mode === 'exam' ? tr('Prüfung|Sınav|Exam', locale) : tr('Training|Çalışma|Training', locale))}</span>
              <span class="ft-history-v3-status ft-history-v3-status-${statusTone}">${esc(status)}</span>
              ${
                !comparable
                  ? `<span class="ft-history-v3-noncomp">${esc(tr('Anderes Format|Farklı format|Different format', locale))}</span>`
                  : ''
              }
            </div>
          </li>`
        })
        .join('')}
    </ol>
  </section>`
}

export function renderExamResults(score, context = {}) {
  const locale = resolveLocale(context)

  if (!isFinalised(score)) {
    return `<article class="ft-result-v3 ft-result-v3-pending" aria-live="polite">
      <div class="ft-result-v3-pending-box">
        ${icon('clock', 'ft-ico ft-ico-sm')}
        <div>
          <h2 class="ft-result-v3-h2">${esc(tr('Prüfung noch nicht abgeschlossen|Sınav henüz tamamlanmadı|Examination not yet finalised', locale))}</h2>
          <p class="ft-result-v3-disclaimer">${esc(
            tr(
              'Ergebnis und Fragenauswertung werden erst nach endgültiger Abgabe angezeigt.|Sonuç ve soru ayrıntıları yalnızca sınav kesin olarak tamamlandığında gösterilir.|Results and question details appear only after the examination is finalised.',
              locale,
            ),
          )}</p>
        </div>
      </div>
    </article>`
  }

  const model = normalizeScore(score, context)
  const confidence = analyzeConfidence(model.items)
  const prevComparable = findPreviousComparable(context?.history, model)
  const insights = buildInsights(model, confidence, context, locale)

  const embeddedHistory =
    Array.isArray(context?.history) && context.history.length > 0 && context?.showHistory !== false
      ? renderExamHistory(context.history, { ...context, locale, referenceExam: model })
      : ''

  return `<article class="ft-result-v3" data-ft-run-id="${esc(model.runId || '')}" data-ft-mode="${esc(model.mode)}" data-ft-total="${model.total}">
    ${renderHero(model, prevComparable, locale)}
    ${renderInsights(insights, locale)}
    ${renderNextActions(model, confidence, context, locale)}
    ${renderFieldPerformance(model, context, locale)}
    ${renderConfidenceAnalysis(confidence, locale)}
    ${renderQuestionReview(model, context, locale)}
    ${embeddedHistory}
  </article>`
}

/**
 * Attaches delegated interaction handlers (review filters, jump-to-filter, and action callbacks)
 * to a mounted container without mutating storage or navigating directly.
 * Returns a cleanup function that removes all listeners.
 */
export function mountExamResults(container, onAction) {
  if (!container || typeof container.addEventListener !== 'function') {
    return () => {}
  }
  const emit = typeof onAction === 'function' ? onAction : onAction?.onAction

  function applyFilter(filterKey) {
    const filterButtons = container.querySelectorAll('[data-ft-filter]')
    filterButtons.forEach((btnEl) => {
      const active = btnEl.dataset.ftFilter === filterKey
      btnEl.classList.toggle('is-active', active)
      btnEl.setAttribute('aria-pressed', active ? 'true' : 'false')
    })
    const cards = container.querySelectorAll('.ft-result-v3-qcard')
    let visible = 0
    cards.forEach((card) => {
      const tokens = (card.dataset.ftMatches || '').split(/\s+/)
      const show = filterKey === 'all' || tokens.includes(filterKey)
      card.hidden = !show
      if (show) visible++
    })
    const countEl = container.querySelector('[data-ft-review-count]')
    if (countEl) countEl.textContent = `${visible} / ${cards.length}`
    const liveEl = container.querySelector('[data-ft-filter-live]')
    if (liveEl) liveEl.textContent = `${visible} / ${cards.length}`
  }

  function handleClick(event) {
    const target = event.target?.closest?.('[data-ft-filter], [data-ft-jump-filter], [data-ft-action]')
    if (!target || !container.contains(target)) return

    if (target.dataset.ftFilter) {
      applyFilter(target.dataset.ftFilter)
      return
    }

    if (target.dataset.ftJumpFilter) {
      applyFilter(target.dataset.ftJumpFilter)
      const reviewSection = container.querySelector('.ft-result-v3-review')
      if (reviewSection && typeof reviewSection.scrollIntoView === 'function') {
        const reduceMotion =
          typeof window !== 'undefined' &&
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        reviewSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      }
      return
    }

    if (target.dataset.ftAction && typeof emit === 'function') {
      const action = target.dataset.ftAction
      const root = container.querySelector('.ft-result-v3')
      const rawIds = target.dataset.ftIds || ''
      const questionIds = rawIds ? rawIds.split(',').filter(Boolean) : []
      const payload = {
        questionIds,
        runId: root?.dataset.ftRunId || null,
        mode: root?.dataset.ftMode || 'sim',
        total: root?.dataset.ftTotal ? Number(root.dataset.ftTotal) : 0,
      }
      emit(action, payload, event)
    }
  }

  container.addEventListener('click', handleClick)
  return () => {
    container.removeEventListener('click', handleClick)
  }
}
