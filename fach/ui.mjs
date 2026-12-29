export const languages = ['de', 'tr', 'en']
export const lang = () => (typeof document !== 'undefined' && document.documentElement?.lang) || 'de'
export const say = (values, locale = lang()) => values[Math.max(0, languages.indexOf(locale))]
export const t = (s, locale = lang()) => say(s.split('|'), locale)

export const labels = {
  title: 'Facharzttraining|Uzmanlık Sınavına Hazırlık|Specialist Exam Training',
  home: 'Übersicht|Özet|Overview',
  topics: 'Themen|Konular|Topics',
  review: 'Wiederholen|Tekrar|Review',
  exam: 'Prüfung|Sınav|Exam',
  open: 'Noch offen|Başlanmadı|Unstarted',
  solid: 'Sicher|Pekiştirildi|Secure',
  unsure: 'Unsicher|Emin değilim|Unsure',
  pending: 'Fragen in Vorbereitung|Sorular hazırlanıyor|Questions pending',
  active: 'In Bearbeitung|Devam ediyor|In progress',
  early: 'Erste Einschätzung|İlk değerlendirme|Initial assessment',
  all: 'Alle|Tümü|All',
  available: 'Übbar|Çalışılabilir|Available',
  practiced: 'Geübt|Çalışılan|Practised',
  core: 'Kernwissen|Temel bilgi|Core knowledge',
  more: 'Vertiefung|İleri düzey|Further study',
  plus: 'Ergänzungswissen|Ek bilgi|Supplementary',
  start: 'Starten|Başla|Start',
  resume: 'Fortsetzen|Devam et|Resume',
  deepen: 'Vertiefen|Derinleştir|Go deeper',
  practice: 'Training starten|Çalışmaya başla|Start training',
  gaps: 'Schwächen gezielt trainieren|Eksiklerine odaklan|Practise gaps only',
  today: 'Heute fällig|Bugün|Due today',
  late: 'Überfällig|Gecikenler|Overdue',
  wrong: 'Zuletzt falsch|Son yanıt yanlış|Last incorrect',
  future: 'Kommende Wiederholungen|Yaklaşan tekrarlar|Upcoming reviews',
  due: 'Wiederholung fällig|Tekrar zamanı|Review due',
  next: 'Weiter|İleri|Next',
  back: 'Zurück|Geri|Back',
  finish: 'Auswerten|Sonuçları gör|See summary',
  empty: 'Keine passenden Aufgaben|Uygun soru yok|No matching activities',
  oral: 'Mündliche Prüfung|Sözlü sınav|Oral exam',
  case: 'Fallprüfung|Olgu sınavı|Case exam',
  quick: 'Kurzprüfung|Kısa sınav|Short exam',
  sim: 'Prüfungssimulation|Sınav simülasyonu|Exam simulation',
  self: 'Selbsteinschätzung|Öz değerlendirme|Self-assessment',
  right: 'Richtig|Doğru|Correct',
  clinical: 'Klinisches Bild|Klinik tablo|Clinical presentation',
  morph: 'Morphologie|Morfoloji|Morphology',
  derm: 'Dermatoskopie|Dermoskopi|Dermoscopy',
  dd: 'Differenzialdiagnosen|Ayırıcı tanı|Differential diagnosis',
  path: 'Pathophysiologie|Patofizyoloji|Pathophysiology',
  dx: 'Diagnostik|Tanı|Workup',
  histo: 'Histopathologie|Histopatoloji|Histopathology',
  class: 'Klassifikation|Sınıflandırma|Classification',
  stage: 'Stadieneinteilung|Evreleme|Staging',
  tx: 'Therapie|Tedavi|Treatment',
  contra: 'Kontraindikationen|Kontrendikasyonlar|Contraindications',
  monitor: 'Monitoring|İzlem|Monitoring',
  follow: 'Nachsorge|Takip|Follow-up',
  comp: 'Komplikationen|Komplikasyonlar|Complications',
  red: 'Warnzeichen|Alarm bulguları|Red flags',
  counsel: 'Beratung|Danışmanlık|Counselling',
  goals: 'Geübte Lernziele|Çalışılan hedefler|Objectives practised',
  sessions: 'Versuche|Deneme|Attempts',
  draft:
    'KI-Entwurf zur Fortbildung · Ärztliche Prüfung ausstehend. Kein Ersatz für Leitlinien oder klinische Entscheidungen.|Eğitim amaçlı yapay zekâ taslağı · Hekim incelemesi bekleniyor. Kılavuzların veya klinik kararın yerini tutmaz.|AI teaching draft · Awaiting clinician review. Does not replace guidelines or clinical judgement.',
  offline:
    'Speicherung gestört. Bitte Fortschritt exportieren.|Kayıt sorunu var. İlerlemeni dışa aktar.|Storage problem. Please export your progress.',
}

export const l = (k, locale = lang()) => t(labels[k], locale)
export const priority = (n, locale = lang()) => l(['', 'core', 'more', 'plus'][n], locale)
export const date = (at, locale = lang()) =>
  at ? new Date(at).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }) : '—'
export const esc = (v) =>
  String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

export function plural(n, deOne, deMany, trForm, enOne, enMany, locale = lang()) {
  const word =
    locale === 'tr'
      ? trForm
      : locale === 'en'
        ? n === 1
          ? enOne
          : enMany
        : n === 1
          ? deOne
          : deMany
  return `${n} ${word}`
}

/**
 * Computes a mathematically rounded coverage percentage to 1 decimal place.
 * Boundary guarantees:
 * - Zero denominator or zero progress -> 0
 * - Full completion (n >= total) -> 100
 * - Incomplete positive coverage never rounds down to 0 (min 0.1)
 * - Incomplete coverage never rounds up to 100 (max 99.9)
 */
export function computeProgressPercent(n, total) {
  if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(n) || n <= 0) return 0
  if (n >= total) return 100
  const rounded = Math.round((n / total) * 1000) / 10
  if (rounded <= 0) return 0.1
  if (rounded >= 100) return 99.9
  return rounded
}

/**
 * Locale-aware percentage formatter for coverage indicators (1 decimal for intermediate values).
 * Examples for 16 / 178 (8.98876% -> 9.0):
 * - DE: "9,0 %"
 * - EN: "9.0%"
 * - TR: "%9,0"
 */
export function formatProgressPercent(n, total, locale = lang()) {
  const pct = computeProgressPercent(n, total)
  const digits = pct === 0 || pct === 100 ? 0 : 1
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(pct)
  if (locale === 'tr') return `%${formatted}`
  if (locale === 'de') return `${formatted}\u00A0%`
  return `${formatted}%`
}

/**
 * Locale-aware whole-number percentage formatter for compact topic progress bars.
 * Never displays 100% for incomplete coverage.
 */
export function formatWholePercent(n, total, locale = lang()) {
  if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(n) || n <= 0) {
    return formatProgressPercent(0, 1, locale)
  }
  if (n >= total) return formatProgressPercent(1, 1, locale)
  const pct = Math.min(99, Math.max(1, Math.round((n / total) * 100)))
  const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(pct)
  if (locale === 'tr') return `%${formatted}`
  if (locale === 'de') return `${formatted}\u00A0%`
  return `${formatted}%`
}

const ICON_PATHS = {
  arrowRight: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5m6 6-6-6 6-6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
  xCircle: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6m0-6 6 6"/>',
  helpCircle: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.1-2.4 3.4"/><path d="M12 17.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  external: '<path d="M7 17 17 7M9 7h8v8"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-3 0h6"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
  refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.3L3 16m0-4a9 9 0 0 1 15.5-6.3L21 8"/><path d="M3 20v-4h4M21 4v4h-4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"/>',
}

export const icon = (name, css = 'ft-ico') =>
  `<svg class="${css}" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`

export const btn = (action, label, css = '', attrs = '') =>
  `<button type="button" data-act="${action}" class="${css}" ${attrs}>${label}</button>`

export const select = (id, label, pairs, value, css = '') =>
  `<select id="${id}" aria-label="${label}"${css ? ` class="${css}"` : ''}>${pairs.map(([k, v]) => `<option value="${k}" ${String(value) === String(k) ? 'selected' : ''}>${v}</option>`).join('')}</select>`

export const bar = (n, total, tone = '') =>
  `<progress class="ft-progress${tone ? ' ft-progress-' + tone : ''}" value="${n}" max="${total || 1}" aria-label="${esc(t('Fortschritt|İlerleme|Progress'))}: ${esc(formatWholePercent(n, total))}">${n}/${total}</progress>`

export const heading = (label, action = '', sub = '') =>
  `<div class="head ft-section-head"><div><h2>${label}</h2>${sub ? `<p class="ft-section-sub">${sub}</p>` : ''}</div>${action}</div>`

export const stateTone = (state) =>
  ({
    solid: 'ok',
    review: 'warn',
    wrong: 'bad',
    unsure: 'warn',
    active: 'info',
    early: 'info',
    open: 'muted',
    pending: 'muted',
  })[state] || 'muted'

export const statePill = (state, text = l(state)) =>
  `<span class="ft-pill ft-pill-${stateTone(state)}"><span class="ft-dot" aria-hidden="true"></span>${esc(text)}</span>`

export const sourceLinks = (q, refs) =>
  (q.references || [q.source])
    .map((id) => {
      const r = refs[id]
      return `<a class="ft-source-link" href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.title)} · ${esc(r.date)}${icon('external', 'ft-ico ft-ico-xs')}</a>`
    })
    .join('')
