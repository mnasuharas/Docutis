export const languages = ['de', 'tr', 'en']
export const lang = () => document.documentElement.lang
export const say = (values) => values[languages.indexOf(lang())]
export const t = (s) => say(s.split('|'))
export const labels = {
  title: 'Facharzttraining|Uzmanlık Sınavına Hazırlık|Specialist Exam Training',
  home: 'Übersicht|Özet|Overview',
  topics: 'Themen|Konular|Topics',
  review: 'Wiederholen|Tekrar|Review',
  exam: 'Prüfung|Sınav|Exam',
  open: 'Noch offen|Başlanmadı|Unstarted',
  solid: 'Sicher|Pekişti|Secure',
  unsure: 'Unsicher|Emin değilim|Unsure',
  pending: 'Fragen in Vorbereitung|Sorular hazırlanıyor|Questions pending',
  active: 'In Bearbeitung|Devam ediyor|In progress',
  early: 'Erste Einschätzung|İlk değerlendirme|Initial assessment',
  all: 'Alle|Tümü|All',
  core: 'Kernwissen|Temel bilgi|Core knowledge',
  more: 'Vertiefung|İleri düzey|Further study',
  plus: 'Ergänzungswissen|Ek bilgi|Supplementary',
  start: 'Starten|Başla|Start',
  resume: 'Fortsetzen|Devam et|Resume',
  deepen: 'Vertiefen|Derinleştir|Go deeper',
  practice: 'Jetzt trainieren|Şimdi çalış|Train now',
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
export const l = (k) => t(labels[k])
export const priority = (n) => l(['', 'core', 'more', 'plus'][n])
export const date = (at) =>
  at ? new Date(at).toLocaleDateString(lang(), { day: 'numeric', month: 'short', year: 'numeric' }) : '—'
export const esc = (v) =>
  String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
export const btn = (action, label, css = '', attrs = '') =>
  `<button type="button" data-act="${action}" class="${css}" ${attrs}>${label}</button>`
export const select = (id, label, pairs, value) =>
  `<select id="${id}" aria-label="${label}">${pairs.map(([k, v]) => `<option value="${k}" ${String(value) === String(k) ? 'selected' : ''}>${v}</option>`).join('')}</select>`
export const bar = (n, total) =>
  `<progress value="${n}" max="${total}" aria-label="${t('Fortschritt|İlerleme|Progress')}">${n}/${total}</progress>`
export const heading = (label, action = '') => `<div class="head"><h2>${label}</h2>${action}</div>`
export const sourceLinks = (q, refs) =>
  (q.references || [q.source])
    .map((id) => {
      const r = refs[id]
      return `<a href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.title)} · ${esc(r.date)}</a>`
    })
    .join(' · ')
