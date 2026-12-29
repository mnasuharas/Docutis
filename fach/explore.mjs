import { groups, framework } from './curriculum.mjs'
import { l, t, say, lang, priority, btn, bar, heading, select, date, esc } from './ui.mjs'
import { plan } from './engine.mjs'
import { cases } from './data.mjs'
export const filters = { query: '', status: 'all', category: '', sort: 'rank' }
const action = (x) => l({ open: 'start', solid: 'deepen', review: 'review' }[x.state] || 'resume')
const count = (x) => x.skills.filter((s) => s.used).length
const reason = (q) => (q.ready ? l('due') : q.gap ? l(q.result) : q.count ? l('deepen') : l('open'))
function line(x, q) {
  const name = say(x.name)
  return `<div class="row line"><div class="grow"><a href="#detail/${x.id}">${name}</a>
 <small>${x.priority === 1 ? priority(1) + ' · ' : ''}${q ? reason(q) + ' · ' + l(q.skill) : l(x.state)}</small>
 ${x.rows.length ? bar(count(x), x.skills.length) : ''}</div>
 ${x.rows.length ? btn(q ? 'one:' + q.id : 'topic:' + x.id, action(x), '', `aria-label="${action(x)} · ${name}"`) : ''}</div>`
}
export function dashboard(all, minutes, resume) {
  const available = all.filter((x) => x.rows.length)
  const practiced = available.filter((x) => x.used)
  const skills = available.flatMap((x) => x.skills)
  const n = skills.filter((s) => s.used).length,
    total = skills.length
  const pc = total ? Math.floor((n / total) * 1000) / 10 : 0
  const recommended = plan(all, Math.floor(minutes * 1.5))
  const unique = [...new Set(recommended.map((q) => q.topic))].slice(0, 3)
  const q = recommended[0]
  const stats = [
    [practiced.length, t('Geübte Themen|Çalışılan konular|Topics practised')],
    [available.filter((x) => x.state === 'solid').length, l('solid')],
    [available.filter((x) => x.state === 'review').length, l('review')],
    [available.length - practiced.length, l('open')],
    [skills.reduce((n, x) => n + x.ready, 0), t('Fällige Fragen|Bekleyen sorular|Due items')],
  ]
  return `<section class="hero panel"><div class="row">
 <div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-width="7"><circle cx="50" cy="50" r="44" stroke="var(--ac-line)"/><circle cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="${pc} 100" stroke="var(--ac-action)"/></g></svg><strong>${pc.toLocaleString(lang())}%</strong></div>
 <div><small>${l('goals')} · ${n}/${total}</small><h2>${t('Dein Lernstand|İlerlemen|Your progress')}</h2>
 <small>${n ? t('Abdeckung, keine Bestehensprognose.|Kapsamı gösterir, başarı tahmini değildir.|Coverage, not a pass prediction.') : t('Willkommen! Beginne mit einer kurzen Standortbestimmung.|Hoş geldin! Kısa bir değerlendirmeyle başla.|Welcome! Start with a brief assessment.')}</small></div></div>
 <div><h3>${t('Dein Training für heute|Bugünkü çalışman|Today’s practice')}</h3>
 ${
   q
     ? `<small>${reason(q)} · ${say(all.find((x) => x.id === q.topic).name)} · ${l(q.skill)}</small>
 <div class="choices">${[5, 10, 20].map((m) => btn('min:' + m, m + t(' Min.| dk| min'), '', 'aria-pressed="' + (minutes === m) + '"')).join('')}</div>
 ${btn('daily', l('practice') + ' →', 'primary full')}
 ${resume ? btn('resume', l('resume') + ' · ' + (resume.index + 1) + ' / ' + resume.queue.length, 'space full') : ''}`
     : l('empty')
 }</div></section>
 <div class="stats">${stats.map(([n, name]) => `<div><strong>${n}</strong><small>${name}</small></div>`).join('')}</div>
 <div class="cols"><section>${heading(t('Empfohlen|Öneriler|Recommended'))}
 ${unique
   .map((id) =>
     line(
       all.find((x) => x.id === id),
       recommended.find((q) => q.topic === id),
     ),
   )
   .join('')}
 </section><section>${heading(n ? t('Direktzugriff|Kısayollar|Shortcuts') : t('Einstieg|Başlangıç|Get started'))}
 ${btn('exam:5', t('Kurztest · 5 Fragen|Kısa test · 5 soru|Quick test · 5 questions'), 'full')}
 <a class="button full space" href="#topics">${t('Alle Themen|Tüm konular|All topics')} · ${all.length}</a>
 <details><summary>${t('Wie wird der Lernstand ermittelt?|İlerleme nasıl hesaplanır?|How is progress measured?')}</summary>
 <small>${t('Jede geübte Kompetenz pro Thema zählt einmal, auch bei Selbsteinschätzung. „Sicher“ setzt vollständige Übung, mindestens zwei verschiedene unabhängig gelöste Auswahlfragen und erneuten Abruf nach mindestens 24 Stunden voraus. Bei weniger als zwei Auswahlfragen bleibt die Einstufung offen. Fällige oder unsichere Antworten haben Vorrang. Lernheuristik für verfügbare Aufgaben.|Her konuda çalışılan her beceri öz değerlendirme dahil bir kez sayılır. Pekişme için tüm soruların çalışılması, en az iki farklı test sorusunun yardımsız doğru yanıtlanması ve en az 24 saat sonra tekrar hatırlanması gerekir. İkiden az test sorusunda bu düzey belirlenemez. Öncelik zamanı gelen ve emin olmadığın sorularda. Yalnızca mevcut sorular dikkate alınır.|Each practised skill per topic counts once, including self-assessment. Secure requires practice on all items, independent success on at least two distinct multiple-choice items and recall after at least 24 hours. It is unavailable with fewer than two such items. Due and uncertain answers take priority. This heuristic considers available tasks only.')}</small></details></section></div>`
}
export const fold = (s) =>
  s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i').replaceAll('ß', 'ss')
export function matches(x, f) {
  const query = fold(f.query.trim())
  const terms = fold([...x.name, x.aliases].join(' '))
  return (
    (!query ||
      (query.length <= 3
        ? terms.split(/[^a-z0-9]/).includes(query) || x.name.some((n) => fold(n).startsWith(query))
        : terms.includes(query))) &&
    (!f.category || x.group === f.category) &&
    (f.status === 'all' ||
      f.status === x.state ||
      (f.status === 'core' && x.priority === 1) ||
      (f.status === 'unsure' && x.rows.some((q) => q.result === 'unsure')))
  )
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
  return (
    `<small role="status" class="space">${rows.length} ${rows.length === 1 ? t('Thema|konu|topic') : l('topics')}</small>` +
    (rows.map((x) => line(x)).join('') || l('empty'))
  )
}
export function scope() {
  return filters.category ? `<small class="space">${say(groups[filters.category])}</small>` : ''
}
export function explorer(all) {
  const search = t('Thema oder Kürzel suchen|Konu veya kısaltma ara|Search topics or abbreviations')
  return `<input type="search" id="query" aria-label="${search}" placeholder="${search}" value="${esc(filters.query)}">
 <div class="row filters space">${select(
   'status',
   t('Filter|Filtre|Filter'),
   ['all', 'review', 'unsure', 'open', 'solid', 'core'].map((k) => [k, l(k)]),
   filters.status,
 )}
 ${select('category', t('Fachgebiet|Alan|Field'), [['', t('Fachgebiet|Alan|Field')], ...Object.entries(groups).map(([id, name]) => [id, say(name)])], filters.category)}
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
 )}</div>
 <div id="scope">${scope()}</div><div id="results">${list(all)}</div>`
}
export function detail(x) {
  const id = x.id
  const link = (href, label) =>
    `<a class="button" href="${href}" target="_blank" rel="noopener">${label}<svg class="external" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9"/></svg></a>`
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
  const evidence = (s) => {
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
    return `<small>${result} · ${date(s.last)} → ${date(s.due)}</small>`
  }
  return `
 <p class="space kicker">${say(groups[x.group])} · ${priority(x.priority)}</p>
 <div class="head"><h1>${say(x.name)}</h1>${available ? btn('topic:' + id, action(x) + ' →', 'primary') : ''}</div>
 <small>${training >= 0 ? t('Lernpfad mit Fallprüfung|Olgu sınavlı öğrenme yolu|Pathway with case exam') : available ? t('Teilabdeckung|Kısmi kapsam|Partial coverage') : l('pending')} · ${available} ${available === 1 ? t('Frage|soru|question') : t('Fragen|soru|questions')}</small>
 ${x.gap ? btn('gap:' + id, l('gaps'), 'space') : ''}
 <div class="cols"><div>${available ? heading(t('Kompetenzen|Yetkinlikler|Competencies')) : ''}
 ${x.skills.map((s) => `<div class="row line"><div class="grow"><strong>${l(s.skill)}</strong><small>${l(s.state)} · ${s.used}/${s.rows.length} ${s.count ? ' · ' + s.count + ' ' + (s.count === 1 ? t('Versuch|Deneme|Attempt') : l('sessions')) : ''}</small>${evidence(s)}</div>${btn('skill:' + s.skill, action(s), '', `aria-label="${action(s)} · ${l(s.skill)}"`)}</div>`).join('')}</div>
 <div>${heading(t('Weiterlernen|Çalışmaya devam|Further study'))}<div class="wrap">
 ${training >= 0 ? btn('oral:' + training, l('oral')) : ''}
 ${x.disease ? link('index.html?condition=' + x.disease + '#atlasModule', 'Docutis Atlas') + link('index.html?condition=' + x.disease + '#detail-overview', t('Referenz|Kaynak|Reference')) : ''}
 ${x.caseId ? btn('focus:' + x.caseId, 'Focus<svg class="external" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9"/></svg>') : ''}
 ${['hair', 'nail', 'myco'].includes(x.group) ? link('index.html#hairnailCasesModule', t('Haare & Nägel|Saç ve tırnak|Hair & nails')) : ''}
 ${['onc', 'derm'].includes(x.group) ? link('index.html#dermoscopyAtlasModule', l('derm')) + link('index.html#contrastiveModule', l('dd')) : ''}
 ${['mel', 'bcc', 'scc'].includes(id) ? link('index.html#nachsorgeModule', l('follow')) : ''}
 ${link('index.html#caseModule', t('Fallsammlung|Olgu arşivi|Case library'))}
 ${link('blickdiagnosen.html', t('Blickdiagnosen|Klinikten tanıya|Visual diagnosis'))}</div>
 ${attempts ? `<small class="space">${attempts}</small>` : ''}
 ${studied ? `<small class="space">${t('Focus-Fall bereits bearbeitet · kein Kompetenznachweis.|Focus olgusu önceden açılmış · yeterlilik kanıtı sayılmaz.|Focus case previously encountered · no skill credit.')}</small>` : ''}</div></div>`
}
export function priorities() {
  return `<details><summary>${t('Warum Kernwissen?|Neden temel bilgi?|How are priorities set?')}</summary>
 <p>${t('Redaktionelle Einordnung nach Weiterbildungszielen in Deutschland und klinischer Bedeutung. Vertiefung ergänzt die Grundlagen, Ergänzungswissen umfasst spezielle Fragestellungen. Keine gemessenen Prüfungshäufigkeiten oder Dringlichkeitsstufen. Maßgeblich ist die zuständige Landesärztekammer.|Almanya’daki uzmanlık hedefleri ve klinik öneme göre editoryal sınıflandırma. İleri konular temeli genişletir, ek bilgiler özel durumları kapsar. Sınav sıklığı veya aciliyet ölçülmez. Yetkili eyalet tabip odasının kuralları geçerlidir.|Editorial priorities reflect German training goals and clinical importance. Further study extends core skills, supplementary topics cover specialised issues. These are neither measured exam frequencies nor urgency ratings. Regional medical chamber rules apply.')}</p>
 ${framework.map((url, i) => `<a href="${url}" target="_blank" rel="noreferrer">${['MWBO', 'FEWP', 'ÄK Nordrhein'][i]}</a>`).join(' · ')}</details>`
}
