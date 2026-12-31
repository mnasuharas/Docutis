import { explain, practiceReason as reason } from './learning-view.mjs'
import { groups, framework } from './curriculum.mjs'
import {
  l,
  t,
  say,
  lang,
  priority,
  btn,
  bar,
  heading,
  select,
  date,
  esc,
  icon,
  statePill,
  stateTone,
  plural,
  computeProgressPercent,
  formatProgressPercent,
  formatWholePercent,
} from './ui.mjs'
import { plan } from './engine.mjs'
import { cases } from './data.mjs'

export const filters = { query: '', status: 'all', category: '', sort: 'rank' }

const PRIMARY_FILTERS = ['all', 'available', 'practiced', 'review']
const SECONDARY_FILTERS = ['unsure', 'open', 'solid', 'core']

const action = (x) => l({ open: 'start', solid: 'deepen', review: 'review' }[x.state] || 'resume')
const count = (x) => x.skills.filter((s) => s.used).length

const reasonTone = (q) => (q.ready ? 'warn' : q.unresolvedError ? (q.result === 'wrong' ? 'bad' : 'warn') : q.count ? 'info' : 'muted')

const sessionModeLabel = (mode) =>
  ({
    exam: l('quick'),
    sim: l('sim'),
    oral: l('oral'),
    case: l('case'),
    review: l('review'),
  })[mode] || t('Training|Çalışma|Training')

function topicRow(x, q) {
  const name = say(x.name)
  const hasTasks = x.rows.length > 0
  const practised = count(x)
  const totalSkills = x.skills.length
  const pctLabel = formatWholePercent(practised, totalSkills)
  const tone = q ? reasonTone(q) : stateTone(x.state)
  const statusText = q ? reason(q) : l(x.state)
  const isPending = !hasTasks
  const actLabel = q ? l('practice') : action(x)

  return `<div class="ft-row line${isPending ? ' ft-row-pending' : ''}">
  <div class="ft-row-body grow">
    <div class="ft-row-top">
      <a class="ft-row-title" href="#detail/${x.id}">${esc(name)}</a>
      ${x.priority === 1 ? `<span class="ft-tag ft-tag-core">${esc(priority(1))}</span>` : ''}
    </div>
    <div class="ft-row-meta">
      <span class="ft-status-inline ft-tone-${tone}"><span class="ft-dot" aria-hidden="true"></span>${esc(statusText)}</span>
      ${q ? `<span class="ft-meta-text">${esc(l(q.skill))}</span>` : ''}
      ${
        hasTasks && !q
          ? `<span class="ft-row-progress-inline">
              <span class="ft-meta-num">${practised}/${totalSkills}</span>
              ${bar(practised, totalSkills, stateTone(x.state))}
              <span class="ft-bar-label">${esc(pctLabel)}</span>
            </span>`
          : ''
      }
    </div>
  </div>
  <div class="ft-row-end">
    ${
      hasTasks
        ? btn(
            q ? 'one:' + q.id : 'topic:' + x.id,
            icon('chevronRight', 'ft-ico ft-ico-sm'),
            'ft-row-action' + (x.state === 'review' ? ' ft-row-action-warn' : ''),
            `aria-label="${esc(actLabel)} · ${esc(name)}" title="${esc(actLabel)}"`,
          )
        : `<span class="ft-row-chevron" aria-hidden="true">${icon('chevronRight', 'ft-ico ft-ico-sm')}</span>`
    }
  </div>
</div>`
}

export function dailyPreview(all, minutes, recommended = plan(all, Math.floor(minutes * 1.5))) {
  const questionCount = recommended.length
  const topicIds = [...new Set(recommended.map((item) => item.topic))]
  const topicCount = topicIds.length
  const firstQuestion = recommended[0] || null
  const firstTopic = firstQuestion ? all.find((x) => x.id === firstQuestion.topic) : null
  return {
    recommended,
    questionCount,
    topicIds,
    topicCount,
    isMixed: topicCount > 1,
    firstQuestion,
    firstTopic,
  }
}

export function dashboard(all, minutes, resume, recommendation) {
  const available = all.filter((x) => x.rows.length)
  const practiced = available.filter((x) => x.used)
  const skills = available.flatMap((x) => x.skills)
  const n = skills.filter((s) => s.used).length
  const total = skills.length
  const pc = computeProgressPercent(n, total)
  const pcText = formatProgressPercent(n, total)
  const preview = dailyPreview(all, minutes, recommendation)
  const { recommended, questionCount, topicIds, topicCount, isMixed, firstQuestion: q, firstTopic: qTopic } = preview
  const unique = topicIds.slice(0, 3)
  const dueCount = skills.reduce((sum, x) => sum + x.ready, 0)
  const solidCount = available.filter((x) => x.state === 'solid').length
  const reviewCount = available.filter((x) => x.state === 'review').length
  const openCount = available.length - practiced.length
  const isNew = n === 0

  const durationControl = `<div class="choices ft-segmented" role="group" aria-label="${esc(t('Trainingsdauer|Çalışma süresi|Session length'))}">${[5, 10, 20]
    .map((m) =>
      btn(
        'min:' + m,
        m + t(' Min.| dk| min'),
        'ft-seg-btn',
        'aria-pressed="' + (minutes === m) + '"',
      ),
    )
    .join('')}</div>`

  const approxDuration = `${t('ca. |yakl. |~')}${minutes}${t(' Min.| dk| min')}`
  const qCountText = plural(questionCount, 'Frage', 'Fragen', 'soru', 'question', 'questions')
  const tCountText = plural(topicCount, 'Thema', 'Themen', 'konu', 'topic', 'topics')

  const dailySummary =
    q && qTopic
      ? isMixed
        ? `<div class="ft-daily-target">
            <h3 class="ft-daily-topic">${esc(t('Gemischtes Training|Karma çalışma|Mixed training'))}</h3>
            <p class="ft-daily-meta">${esc(qCountText)} · ${esc(tCountText)} · ${esc(approxDuration)}</p>
            <div class="ft-daily-entry">
              <span class="ft-daily-entry-label">${esc(t('Empfohlener Einstieg|Önerilen başlangıç|Recommended start'))}</span>
              <span class="ft-daily-entry-val"><strong>${esc(say(qTopic.name))}</strong> · ${esc(l(q.skill))}</span>
            </div>
          </div>`
        : `<div class="ft-daily-target">
            <h3 class="ft-daily-topic">${esc(say(qTopic.name))}</h3>
            <p class="ft-daily-meta">${esc(qCountText)} · ${esc(approxDuration)} · ${esc(l(q.skill))}</p>
          </div>`
      : ''

  const resumeLabel = resume
    ? `${l('resume')} · ${resume.format === 'exam' ? t('Prüfungsmodus|Sınav modu|Exam mode') : sessionModeLabel(resume.mode)} (${resume.index + 1}/${resume.queue.length})`
    : ''

  const dailyBlock = `<div class="ft-daily-box">
    <div class="ft-daily-head">
      <span class="ft-kicker kicker">${esc(t('Dein Training für heute|Bugünkü çalışman|Today’s practice'))}</span>
      ${q ? `<span class="ft-pill ft-pill-${reasonTone(q)}"><span class="ft-dot" aria-hidden="true"></span>${esc(reason(q))}</span>` : ''}
    </div>
    ${
      q && qTopic
        ? `${dailySummary}
          ${durationControl}
          <div class="ft-daily-actions">
            ${btn('daily', `<span>${esc(l('practice'))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary full ft-cta')}
            ${
              resume
                ? btn(
                    'resume',
                    `${icon('refresh', 'ft-ico ft-ico-sm')}<span>${esc(resumeLabel)}</span>`,
                    'ft-btn-secondary full',
                  )
                : ''
            }
            ${
              isMixed
                ? btn(
                    'topic:' + qTopic.id,
                    `<span>${esc(t('Nur dieses Thema üben|Sadece bu konuyu çalış|Practise this topic only'))}</span>${icon('chevronRight', 'ft-ico ft-ico-xs')}`,
                    'ft-btn-link ft-daily-topic-only',
                  )
                : ''
            }
          </div>`
        : `<p class="muted">${esc(l('empty'))}</p>`
    }
  </div>`

  const heroLeft = isNew
    ? `<div class="ft-welcome-intro">
        <span class="ft-kicker kicker">${esc(t('Facharzt Dermatologie|Dermatoloji Uzmanlık|Dermatology Specialist'))}</span>
        <h2 class="ft-hero-title">${esc(t('Willkommen im Facharzttraining|Uzmanlık Sınavına Hazırlığa Hoş Geldin|Welcome to Specialist Exam Training'))}</h2>
        <p class="ft-hero-copy">${esc(t('Starte mit einer kurzen Standortbestimmung und entdecke deine persönlichen Lernschwerpunkte.|Kısa bir seviye tespitiyle başla ve kişisel çalışma önceliklerini keşfet.|Start with a brief baseline session and discover your personal study priorities.'))}</p>
        <div class="ft-scope-chips" aria-label="${esc(t('Verfügbarer Lernumfang|Mevcut içerik kapsamı|Available learning scope'))}">
          <span class="ft-scope-chip"><strong>${all.length}</strong> ${esc(l('topics'))}</span>
          <span class="ft-scope-chip"><strong>${available.length}</strong> ${esc(t('mit Aufgaben|sorulu|with tasks'))}</span>
          <span class="ft-scope-chip"><strong>${total}</strong> ${esc(t('Lernziele|hedef|objectives'))}</span>
          <span class="ft-scope-chip"><strong>${cases.length}</strong> ${esc(t('Fallprüfungen|olgu|cases'))}</span>
        </div>
      </div>`
    : `<div class="ft-progress-intro">
        <div class="ring ft-ring" role="img" aria-label="${esc(l('goals'))}: ${esc(pcText)}, ${n} ${esc(t('von|/|of'))} ${total}">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle class="ft-ring-track" cx="60" cy="60" r="50"/>
            <circle class="ft-ring-fill" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="${pc} 100"/>
          </svg>
          <div class="ft-ring-center">
            <strong>${esc(pcText)}</strong>
            <span class="ft-ring-denom">${n}/${total}</span>
          </div>
        </div>
        <div class="ft-progress-copy">
          <span class="ft-kicker kicker">${esc(l('goals'))}</span>
          <h2 class="ft-hero-title">${esc(t('Dein Lernstand|İlerlemen|Your progress'))}</h2>
          <p class="ft-hero-note">${esc(t('Dein Fortschritt basiert auf den bisher geübten Lernzielen.|İlerlemen, şimdiye kadar çalıştığın öğrenme hedeflerine göre hesaplanır.|Your progress reflects the learning objectives you have practised so far.'))}</p>
        </div>
      </div>`

  const statsItems = [
    { n: practiced.length, label: t('Geübte Themen|Çalışılan konular|Topics practised'), tone: 'info', act: 'jump-topics:practiced' },
    { n: solidCount, label: t('Sicher|Pekiştirilen konular|Secure'), tone: solidCount ? 'ok' : 'muted', act: 'jump-topics:solid' },
    { n: reviewCount, label: l('review'), tone: reviewCount ? 'warn' : 'muted', act: 'jump-topics:review' },
    { n: openCount, label: l('open'), tone: 'muted', act: 'jump-topics:open' },
    { n: dueCount, label: t('Fällige Fragen|Bekleyen sorular|Due items'), tone: dueCount ? 'accent' : 'muted', act: 'jump-review' },
  ]

  const statsStrip = isNew
    ? `<div class="ft-stats-welcome">
        <button type="button" class="ft-welcome-link" data-act="jump-topics:available">${icon('book', 'ft-ico ft-ico-sm')}<span><strong>${available.length}</strong> ${esc(t('Themen sofort übbar|konu hemen çalışılabilir|topics ready to practise'))}</span>${icon('chevronRight', 'ft-ico ft-ico-sm')}</button>
        <a class="ft-welcome-link" href="#exam">${icon('clipboard', 'ft-ico ft-ico-sm')}<span><strong>${cases.length}</strong> ${esc(t('strukturierte Fall- & mündliche Prüfungen|yapılandırılmış olgu ve sözlü sınav|structured case & oral exams'))}</span>${icon('chevronRight', 'ft-ico ft-ico-sm')}</a>
      </div>`
    : `<div class="stats ft-stats-strip" role="group" aria-label="${esc(t('Lernübersicht|Öğrenme özeti|Learning summary'))}">${statsItems
        .map(
          (item) => `<button type="button" class="ft-stat-cell ft-stat-${item.tone}" data-act="${item.act}">
            <span class="ft-stat-val"><span class="ft-dot" aria-hidden="true"></span><strong>${item.n}</strong></span>
            <small>${esc(item.label)}</small>
          </button>`,
        )
        .join('')}</div>`

  return `<section class="hero panel ft-hero${isNew ? ' ft-hero-new' : ' ft-hero-returning'}">
    ${heroLeft}
    ${dailyBlock}
  </section>
  ${statsStrip}
  <div class="cols ft-dash-grid">
    <section class="ft-dash-main">
      ${heading(
        t('Empfohlen|Öneriler|Recommended'),
        `<a class="ft-head-link" href="#topics">${esc(t('Alle ansehen|Tümünü gör|View all'))}${icon('chevronRight', 'ft-ico ft-ico-xs')}</a>`,
        t('Nächste sinnvolle Themen nach deinem Lernstand|İlerlemene göre sıradaki en uygun konular|Next priority topics based on your learning state'),
      )}
      <div class="ft-surface-list">
        ${unique
          .map((id) =>
            topicRow(
              all.find((x) => x.id === id),
              recommended.find((item) => item.topic === id),
            ),
          )
          .join('')}
      </div>
    </section>
    <aside class="ft-dash-side">
      ${heading(n ? t('Direktzugriff|Kısayollar|Shortcuts') : t('Einstieg|Başlangıç|Get started'))}
      <div class="ft-shortcut-card">
        <button type="button" class="ft-shortcut-item" data-act="exam:5">
          <span class="ft-shortcut-ico">${icon('target', 'ft-ico')}</span>
          <span class="ft-shortcut-copy">
            <strong>${esc(t('Kurztest · 5 Fragen|Kısa test · 5 soru|Quick test · 5 questions'))}</strong>
            <small>${esc(t('Gemischte Auswahlfragen, Auswertung am Ende|Karışık çoktan seçmeli, sonuçlar sonda|Mixed single-best-answer, feedback at end'))}</small>
          </span>
          ${icon('chevronRight', 'ft-ico ft-ico-sm ft-muted-ico')}
        </button>
        <a class="ft-shortcut-item" href="#topics">
          <span class="ft-shortcut-ico">${icon('book', 'ft-ico')}</span>
          <span class="ft-shortcut-copy">
            <strong>${esc(t('Alle Themen|Tüm konular|All topics'))} · ${all.length}</strong>
            <small>${esc(t('Nach Fachgebiet, Status oder Kürzel filtern|Alan, durum veya kısaltmaya göre filtrele|Filter by field, status or abbreviation'))}</small>
          </span>
          ${icon('chevronRight', 'ft-ico ft-ico-sm ft-muted-ico')}
        </a>
        <a class="ft-shortcut-item" href="#exam">
          <span class="ft-shortcut-ico">${icon('mic', 'ft-ico')}</span>
          <span class="ft-shortcut-copy">
            <strong>${esc(l('oral'))} &amp; ${esc(l('case'))}</strong>
            <small>${esc(plural(cases.length, 'fiktiver Fall in Etappen', 'fiktive Fälle in Etappen', 'aşamalı kurgusal olgu', 'staged fictional case', 'staged fictional cases'))}</small>
          </span>
          ${icon('chevronRight', 'ft-ico ft-ico-sm ft-muted-ico')}
        </a>
      </div>
      <details class="ft-disclosure">
        <summary>${esc(t('Wie wird der Lernstand ermittelt?|İlerleme nasıl hesaplanır?|How is progress measured?'))}</summary>
        <p class="ft-disclosure-body">${esc(t('Die Prozentzahl zeigt die Abdeckung geübter Lernziele und ist keine Bestehensprognose. Jede geübte Kompetenz pro Thema zählt einmal, auch bei Selbsteinschätzung. „Sicher“ setzt vollständige Übung, mindestens zwei verschiedene unabhängig gelöste Auswahlfragen und erneuten Abruf nach mindestens 24 Stunden voraus. Bei weniger als zwei Auswahlfragen bleibt die Einstufung offen. Fällige oder unsichere Antworten haben Vorrang. Lernheuristik für verfügbare Aufgaben.|Yüzde oranı yalnızca çalıştığın öğrenme hedeflerinin kapsamını gösterir, sınav başarı tahmini değildir. Her konuda çalışılan her yetkinlik öz değerlendirme dahil bir kez sayılır. Pekiştirme düzeyi için tüm soruların çalışılması, en az iki farklı test sorusunun yardımsız doğru yanıtlanması ve en az 24 saat sonra tekrar hatırlanması gerekir. İkiden az test sorusunda bu düzey belirlenemez. Öncelik zamanı gelen ve emin olmadığın sorulardadır. Yalnızca mevcut sorular dikkate alınır.|The percentage reflects coverage of practised learning objectives and is not a pass prediction. Each practised skill per topic counts once, including self-assessment. Secure requires practice on all items, independent success on at least two distinct multiple-choice items and recall after at least 24 hours. It is unavailable with fewer than two such items. Due and uncertain answers take priority. This heuristic considers available tasks only.'))}</p>
      </details>
    </aside>
  </div>`
}

export const fold = (s) =>
  s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i').replaceAll('ß', 'ss')

export function matches(x, f) {
  const query = fold(f.query.trim())
  const terms = fold([...x.name, x.aliases].join(' '))
  const textMatch =
    !query ||
    (query.length <= 3
      ? terms.split(/[^a-z0-9]/).includes(query) || x.name.some((n) => fold(n).startsWith(query))
      : terms.includes(query))
  const categoryMatch = !f.category || x.group === f.category
  const statusMatch =
    f.status === 'all' ||
    (f.status === 'practiced' && x.rows.length > 0 && x.used > 0) ||
    (f.status === 'available' && x.rows.length > 0) ||
    (f.status === 'solid' && x.rows.length > 0 && x.state === 'solid') ||
    (f.status === 'review' && x.rows.length > 0 && x.state === 'review') ||
    (f.status === 'open' && x.rows.length > 0 && !x.used) ||
    (f.status === 'core' && x.priority === 1) ||
    (f.status === 'unsure' && x.rows.some((q) => q.result === 'unsure'))

  return textMatch && categoryMatch && statusMatch
}

export function list(all) {
  const f = filters
  const rank = (x) => Math.min(4, ...x.rows.map((q) => q.rank))
  const sort = {
    rank: (a, b) => rank(a) - rank(b) || a.priority - b.priority,
    alpha: (a, b) => say(a.name).localeCompare(say(b.name), lang()),
    progress: (a, b) => count(b) / (b.skills.length || 1) - count(a) / (a.skills.length || 1),
    last: (a, b) => b.last - a.last,
    due: (a, b) => (a.due || Infinity) - (b.due || Infinity),
  }
  const rows = all.filter((x) => matches(x, f)).sort(sort[f.sort])
  const hasFilter = Boolean(f.query.trim() || f.category || f.status !== 'all')
  const meta = `<div class="ft-results-meta">
    <small role="status" class="ft-results-count">${esc(plural(rows.length, 'Thema', 'Themen', 'konu', 'topic', 'topics'))}</small>
    ${hasFilter ? btn('clear-filters', `${icon('close', 'ft-ico ft-ico-xs')}<span>${esc(t('Filter zurücksetzen|Filtreleri sıfırla|Reset filters'))}</span>`, 'ft-btn-link') : ''}
  </div>`

  if (!rows.length) {
    return `${meta}<div class="ft-empty-state">
      <div class="ft-empty-ico">${icon('search', 'ft-ico ft-ico-lg')}</div>
      <h3>${esc(l('empty'))}</h3>
      <p class="muted">${esc(t('Für deine aktuelle Suche oder Filterauswahl wurden keine Themen gefunden.|Mevcut arama veya filtre seçiminle eşleşen konu bulunamadı.|No curriculum topics match your current search or filter selection.'))}</p>
      ${hasFilter ? btn('clear-filters', esc(t('Alle Themen anzeigen|Tüm konuları göster|Show all topics')), 'ft-btn-secondary space') : ''}
    </div>`
  }

  return `${meta}<div class="ft-surface-list">${rows.map((x) => topicRow(x)).join('')}</div>`
}

export function scope() {
  const chips = []
  if (filters.status !== 'all') {
    chips.push(
      `<span class="ft-scope-banner">
        <span>${esc(l(filters.status))}</span>
        ${btn('clear-status', icon('close', 'ft-ico ft-ico-xs'), 'ft-chip-clear', `aria-label="${esc(t('Statusfilter entfernen|Durum filtresini kaldır|Clear status filter'))}"`)}
      </span>`,
    )
  }
  if (filters.category) {
    chips.push(
      `<span class="ft-scope-banner">
        <span>${esc(say(groups[filters.category]))}</span>
        ${btn('clear-category', icon('close', 'ft-ico ft-ico-xs'), 'ft-chip-clear', `aria-label="${esc(t('Fachgebiet entfernen|Alan filtresini kaldır|Clear field filter'))}"`)}
      </span>`,
    )
  }
  return chips.length ? `<div class="ft-scope-row">${chips.join('')}</div>` : ''
}

export function explorer(all) {
  const search = t('Thema oder Kürzel suchen|Konu veya kısaltma ara|Search topics or abbreviations')
  const allKeys = [...PRIMARY_FILTERS, ...SECONDARY_FILTERS]
  const statusCounts = Object.fromEntries(
    allKeys.map((k) => [k, all.filter((x) => matches(x, { ...filters, status: k })).length]),
  )
  const secondaryActive = SECONDARY_FILTERS.includes(filters.status)
  const renderPill = (k) =>
    `<button type="button" class="ft-filter-pill" data-act="filter-status:${k}" data-filter-status="${k}" aria-pressed="${filters.status === k}"><span>${esc(l(k))}</span><span class="ft-pill-count">${statusCounts[k]}</span></button>`

  return `<section class="ft-explorer">
  <div class="ft-search-wrap">
    <span class="ft-search-ico" aria-hidden="true">${icon('search', 'ft-ico ft-ico-sm')}</span>
    <input type="search" id="query" class="ft-search-input" aria-label="${esc(search)}" placeholder="${esc(search)}" value="${esc(filters.query)}" autocomplete="off" spellcheck="false">
    ${
      filters.query
        ? btn('clear-query', icon('close', 'ft-ico ft-ico-sm'), 'ft-search-clear', `aria-label="${esc(t('Suche löschen|Aramayı temizle|Clear search'))}"`)
        : ''
    }
  </div>
  <div class="ft-filter-wrap" role="group" aria-label="${esc(t('Statusfilter|Durum filtresi|Status filter'))}">
    ${PRIMARY_FILTERS.map(renderPill).join('')}
  </div>
  <details class="ft-more-filters"${secondaryActive ? ' open' : ''}>
    <summary class="ft-more-filters-trigger">
      ${icon('sliders', 'ft-ico ft-ico-xs')}
      <span>${esc(t('Weitere Filter|Diğer filtreler|More filters'))}</span>
      ${secondaryActive ? `<span class="ft-dot ft-more-dot" aria-hidden="true"></span>` : ''}
      ${icon('chevronDown', 'ft-ico ft-ico-xs ft-more-chevron')}
    </summary>
    <div class="ft-filter-wrap ft-filter-wrap-sub" role="group" aria-label="${esc(t('Weitere Statusfilter|Ek durum filtreleri|Additional status filters'))}">
      ${SECONDARY_FILTERS.map(renderPill).join('')}
    </div>
  </details>
  <div class="row filters ft-select-row">
    ${select(
      'category',
      t('Fachgebiet|Alan|Field'),
      [['', t('Alle Fachgebiete|Tüm alanlar|All fields')], ...Object.entries(groups).map(([id, name]) => [id, say(name)])],
      filters.category,
      'ft-select',
    )}
    ${select(
      'sort',
      t('Sortierung|Sıralama|Sort'),
      [
        ['rank', t('Empfohlen|Önerilen|Recommended')],
        ['alpha', 'A–Z'],
        ['progress', t('Lernstand|İlerleme|Progress')],
        ['last', t('Zuletzt geübt|Son çalışma|Last practised')],
        ['due', t('Fälligkeit|Tekrar tarihi|Due date')],
      ],
      filters.sort,
      'ft-select',
    )}
  </div>
  <div id="scope">${scope()}</div>
  <div id="results">${list(all)}</div>
  </section>`
}

export function detail(x) {
  const id = x.id
  const resourceLink = (href, label, sub = '', ico = 'book') =>
    `<a class="ft-resource-item" href="${href}" target="_blank" rel="noopener">
      <span class="ft-resource-ico">${icon(ico, 'ft-ico ft-ico-sm')}</span>
      <span class="ft-resource-copy"><strong>${esc(label)}</strong>${sub ? `<small>${esc(sub)}</small>` : ''}</span>
      ${icon('external', 'ft-ico ft-ico-xs ft-muted-ico')}
    </a>`

  const training = cases.findIndex((c) => c[0].topic === id)
  const shared = window.DOCUTIS_HISTORY
  const continuity = window.DOCUTIS_CONTINUITY
  const history = x.caseId && shared.status(x.caseId)
  const studied =
    history &&
    (history.exposed ||
      history.prior ||
      history.repeat ||
      continuity.getCaseState(continuity.readSession(), x.caseId).revealed)
  const available = x.rows.length
  const practisedSkills = count(x)
  const totalSkills = x.skills.length
  const prior = x.caseId
    ? shared
        .read()
        .events.filter(
          (e) =>
            e.caseId === x.caseId &&
            e.kind === 'attempt' &&
            e.blind &&
            ['correct', 'incorrect'].includes(e.final),
        )
    : []
  const attempts = prior.length
    ? t('Unabhängige Fallversuche|Bağımsız olgu denemeleri|Blind case attempts') +
      ' · ' +
      prior.length +
      ' · ' +
      l('right') +
      ' ' +
      prior.filter((e) => e.final === 'correct').length
    : ''

  const latest = (s) => s.rows.slice().sort((a, b) => b.last - a.last)[0]
  const evidenceText = (s) => {
    const q = latest(s)
    if (!s.count) return ''
    const result =
      q.result === 'self'
        ? q.options
          ? t('Mit Kontext|İpucuyla|With context')
          : l('self')
        : q.wins > 1
          ? t('Abruf bestätigt|Tekrar hatırlandı|Recalled again')
          : l(q.result)
    return `${result} · ${date(s.last)} → ${date(s.due)}`
  }

  const skillVisual = (s) => {
    const tone = stateTone(s.state)
    const countLabel = `${s.used}/${s.rows.length}`
    if (s.rows.length === 1) {
      // Honest representation for single-item competency: discrete indicator, never implying mastery.
      const filled = s.used > 0
      return `<span class="ft-comp-meter ft-comp-single">
        <span class="ft-single-dot ft-tone-${filled ? tone : 'muted'}${filled ? ' is-filled' : ''}" aria-hidden="true"></span>
        <span class="ft-comp-ratio">${countLabel}</span>
      </span>`
    }
    return `<span class="ft-comp-meter">
      ${bar(s.used, s.rows.length, tone)}
      <span class="ft-comp-ratio">${countLabel}</span>
    </span>`
  }

  const practisedList = x.skills.filter((s) => s.count > 0)
  const historyDisclosure = practisedList.length
    ? `<details class="ft-disclosure ft-comp-history">
        <summary>${esc(t('Verlauf & Wiederholungstermine|Geçmiş ve tekrar tarihleri|History & review dates'))} (${practisedList.length})</summary>
        <div class="ft-history-list">
          ${practisedList
            .map(
              (s) => `<div class="ft-history-row">
                <strong>${esc(l(s.skill))}</strong>
                <span>${esc(plural(s.count, 'Versuch', 'Versuche', 'deneme', 'attempt', 'attempts'))} · ${esc(evidenceText(s))}</span>
              </div>`,
            )
            .join('')}
        </div>
      </details>`
    : ''

  return `<div class="ft-detail">
  <div class="ft-back-bar">
    <a class="ft-back-link" href="#topics">${icon('arrowLeft', 'ft-ico ft-ico-sm')}<span>${esc(l('topics'))}</span></a>
  </div>
  <section class="panel ft-detail-hero">
    <div class="ft-detail-eyebrow">
      <span class="ft-kicker kicker">${esc(say(groups[x.group]))}</span>
      <span class="ft-tag${x.priority === 1 ? ' ft-tag-core' : ''}">${esc(priority(x.priority))}</span>
    </div>
    <h1 class="ft-detail-title">${esc(say(x.name))}</h1>
    <div class="ft-detail-summary">
      ${statePill(x.state)}
      <span class="ft-meta-num">${esc(plural(available, 'Frage', 'Fragen', 'soru', 'question', 'questions'))}</span>
      ${
        available
          ? `<span class="ft-meta-num">${practisedSkills}/${totalSkills} ${esc(totalSkills === 1 ? t('Kompetenz|yetkinlik|skill') : t('Kompetenzen|yetkinlik|skills'))}</span>`
          : ''
      }
    </div>
    ${
      available
        ? `<div class="ft-detail-actions">
            ${btn('topic:' + id, `<span>${esc(action(x))}</span>${icon('arrowRight', 'ft-ico ft-ico-sm')}`, 'primary ft-cta')}
            ${x.gap ? btn('gap:' + id, `${icon('target', 'ft-ico ft-ico-sm')}<span>${esc(l('gaps'))}</span>`, 'ft-btn-tonal') : ''}
          </div>`
        : `<p class="ft-pending-note">${esc(t('Für dieses Curriculum-Thema sind noch keine Facharztfragen hinterlegt. Du kannst bereits die verknüpften Lernressourcen nutzen.|Bu müfredat konusu için henüz uzmanlık sorusu eklenmedi. Bağlantılı öğrenme kaynaklarını şimdiden kullanabilirsin.|Assessments for this curriculum topic are still in preparation. You can already explore the linked learning resources below.'))}</p>`
    }
  </section>

  <div class="cols ft-detail-grid">
    <section class="ft-detail-main">
      ${
        available
          ? `<div class="ft-comp-head">
              <h2>${esc(t('Kompetenzen|Yetkinlikler|Competencies'))}</h2>
              <span class="ft-comp-note">${esc(t('1 Frage ≠ Sicher|1 soru ≠ Pekişti|1 item ≠ Secure'))}</span>
            </div>
            <div class="ft-surface-list ft-comp-list">
              ${x.skills
                .map((s) => {
                  const tone = stateTone(s.state)
                  const actLabel = action(s)
                  const note = explain(s)
                  return `<button type="button" class="ft-comp-row ft-comp-btn line" data-act="skill:${s.skill}" aria-label="${esc(actLabel)} · ${esc(l(s.skill))} · ${esc(l(s.state))} ${esc(note)}">
                    <span class="ft-comp-main">
                      <span class="ft-comp-name">${esc(l(s.skill))}</span>
                      <span class="ft-comp-meta">
                        <span class="ft-status-inline ft-tone-${tone}"><span class="ft-dot" aria-hidden="true"></span>${esc(l(s.state))}</span>
                        ${s.count ? `<span class="ft-comp-attempts">· ${esc(plural(s.count, 'Versuch', 'Versuche', 'deneme', 'attempt', 'attempts'))}</span>` : ''}
                      </span>
                      ${note ? `<small class="ft-evidence-note">${esc(note)}</small>` : ''}
                    </span>
                    <span class="ft-comp-right">
                      ${skillVisual(s)}
                      ${icon('chevronRight', 'ft-ico ft-ico-xs ft-muted-ico')}
                    </span>
                  </button>`
                })
                .join('')}
            </div>
            ${x.rows.some(r => r.skill === 'dd' && r.options && r.count && !r.wins)
              ? `<p class="ft-evidence-note">${esc(t('Mit sichtbarem Thema zählt die Antwort als Übung. Für einen unabhängigen Versuch nutze den gemischten Diagnosetest unter „Prüfung“.|Konu başlığı ipucu verdiği için bu yanıt alıştırma sayılır. Yardımsız denemek için Sınav bölümündeki karma tanı testini kullan.|A named topic provides a hint. For unaided practice, use the mixed diagnostic test under Exam.'))} <a href="#exam">${esc(l('exam'))}</a></p>` : ''}
            ${historyDisclosure}`
          : ''
      }
    </section>
    <aside class="ft-detail-side">
      ${heading(t('Weiterlernen|Çalışmaya devam|Further study'))}
      <div class="ft-resource-list">
        ${
          training >= 0
            ? `<button type="button" class="ft-resource-item ft-resource-accent" data-act="oral:${training}">
                <span class="ft-resource-ico">${icon('mic', 'ft-ico ft-ico-sm')}</span>
                <span class="ft-resource-copy"><strong>${esc(l('oral'))}</strong><small>${esc(t('Fiktiver Prüfungsfall in Etappen|Aşamalı kurgusal sözlü olgu|Staged fictional oral case'))}</small></span>
                ${icon('chevronRight', 'ft-ico ft-ico-sm ft-muted-ico')}
              </button>`
            : ''
        }
        ${
          x.disease
            ? resourceLink('index.html?condition=' + x.disease + '#atlasModule', 'Docutis Atlas', t('Klinische Übersicht & Bildatlas|Klinik özet ve görsel atlas|Clinical overview & image atlas'), 'book') +
              resourceLink('index.html?condition=' + x.disease + '#detail-overview', t('Referenz|Kaynak|Reference'), t('Strukturierte Krankheitsseite|Yapılandırılmış hastalık sayfası|Structured disease reference'), 'layers')
            : ''
        }
        ${
          x.caseId
            ? `<button type="button" class="ft-resource-item" data-act="focus:${x.caseId}">
                <span class="ft-resource-ico">${icon('target', 'ft-ico ft-ico-sm')}</span>
                <span class="ft-resource-copy"><strong>Focus</strong><small>${esc(t('Dermatoskopisches Falltraining|Dermoskopik olgu çalışması|Dermoscopic case practice'))}</small></span>
                ${icon('external', 'ft-ico ft-ico-xs ft-muted-ico')}
              </button>`
            : ''
        }
        ${['hair', 'nail', 'myco'].includes(x.group) ? resourceLink('index.html#hairnailCasesModule', t('Haare & Nägel|Saç ve tırnak|Hair & nails'), '', 'layers') : ''}
        ${
          ['onc', 'derm'].includes(x.group)
            ? resourceLink('index.html#dermoscopyAtlasModule', l('derm'), '', 'layers') +
              resourceLink('index.html#contrastiveModule', l('dd'), '', 'layers')
            : ''
        }
        ${['mel', 'bcc', 'scc'].includes(id) ? resourceLink('index.html#nachsorgeModule', l('follow'), '', 'clipboard') : ''}
        ${resourceLink('index.html#caseModule', t('Fallsammlung|Olgu arşivi|Case library'), '', 'book')}
        ${resourceLink('blickdiagnosen.html', t('Blickdiagnosen|Klinikten tanıya|Visual diagnosis'), '', 'target')}
      </div>
      ${attempts ? `<p class="ft-side-note">${esc(attempts)}</p>` : ''}
      ${
        studied
          ? `<p class="ft-side-note ft-side-note-warn">${esc(t('Focus-Fall bereits bearbeitet · kein Kompetenznachweis.|Focus olgusu önceden açılmış · yeterlilik kanıtı sayılmaz.|Focus case previously encountered · no skill credit.'))}</p>`
          : ''
      }
    </aside>
  </div>
</div>`
}

export function priorities() {
  return `<details class="ft-footer-disclosure"><summary>${esc(t('Warum Kernwissen?|Neden temel bilgi?|How are priorities set?'))}</summary>
  <p>${esc(t('Redaktionelle Einordnung nach Weiterbildungszielen in Deutschland und klinischer Bedeutung. Vertiefung ergänzt die Grundlagen, Ergänzungswissen umfasst spezielle Fragestellungen. Keine gemessenen Prüfungshäufigkeiten oder Dringlichkeitsstufen. Maßgeblich ist die zuständige Landesärztekammer.|Almanya’daki uzmanlık hedefleri ve klinik öneme göre editoryal sınıflandırma. İleri konular temeli genişletir, ek bilgiler özel durumları kapsar. Sınav sıklığı veya aciliyet ölçülmez. Yetkili eyalet tabip odasının kuralları geçerlidir.|Editorial priorities reflect German training goals and clinical importance. Further study extends core skills, supplementary topics cover specialised issues. These are neither measured exam frequencies nor urgency ratings. Regional medical chamber rules apply.'))}</p>
  <div class="ft-framework-links">${framework.map((url, i) => `<a href="${url}" target="_blank" rel="noreferrer">${['MWBO', 'FEWP', 'ÄK Nordrhein'][i]}</a>`).join(' · ')}</div></details>`
}
