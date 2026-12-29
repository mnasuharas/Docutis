import { bank, cases, refs } from './data.mjs'
import { l, t, say, btn, bar, heading, select, date, sourceLinks } from './ui.mjs'
import { plan } from './engine.mjs'
export function reviews(all) {
  const now = new Date()
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const rows = all
    .flatMap((x) => x.rows)
    .filter((q) => q.count)
    .sort((a, b) => a.due - b.due)
  const groups = {
    today: (q) => q.ready && q.due >= midnight,
    late: (q) => q.ready && q.due < midnight,
    unsure: (q) => q.result === 'unsure',
    wrong: (q) => q.result === 'wrong',
    future: (q) => !q.ready,
  }
  const oral = all
    .map((x, i) => ({ ...x.scenario, i: cases.findIndex((c) => c[0].topic === x.id) }))
    .filter((x) => x.used)
  const oralSection = oral.length
    ? heading(l('oral')) +
      oral
        .map(
          (x) =>
            `<div class="row line"><div class="grow">${say(x.name)}<small>${l('self')} · ${l(x.state)} · ${date(x.due)}</small></div>${btn('oral:' + x.i, l('review'))}</div>`,
        )
        .join('')
    : ''
  return (
    (rows.some((q) => q.ready) ? btn('due', l('review') + ' →', 'primary') : '') +
    Object.entries(groups)
      .map(([key, test]) => {
        const selected = rows.filter(test)
        return (
          heading(l(key) + ' · ' + selected.length) +
          (selected
            .map(
              (q) => `<div class="row line"><div class="grow">
  <a href="#detail/${q.topic}">${say(all.find((x) => x.id === q.topic).name)}</a><small>${l(q.skill)} · ${date(q.due)}</small></div>
  ${btn('one:' + q.id, l('review'))}</div>`,
            )
            .join('') || `<small>${l('empty')}</small>`)
        )
      })
      .join('') +
    oralSection
  )
}
export function exams(all) {
  const count = plan(all, 20, (r) => r.options).length
  const nums = [5, 10, 20].filter((n) => n <= count)
  const scenarios = cases.map((c, i) => [i, t('Fall|Olgu|Case') + ' ' + (i + 1)])
  return `<div class="cols"><section class="panel"><h2>${l('quick')}</h2>
 <p class="space">${t('Gemischte Auswahlfragen. Rückmeldung erst am Ende. Bereits bearbeitete Fragen können wiederkehren.|Karışık çoktan seçmeli sorular. Geri bildirim sınav sonunda verilir. Önceki sorular tekrar çıkabilir.|Mixed single best answers. Feedback at the end. Previous questions may recur.')}</p>
 <div class="wrap space">${nums.map((n) => btn('exam:' + n, n + ' ' + t('Fragen|soru|questions'))).join('') || l('empty')}</div>
 </section><section class="panel"><h2>${l('case')}</h2>
 <p class="space">${t('Fiktive Fälle in Etappen. Antworte frei und vergleiche danach mit der Musterlösung. Mündlich mit optionaler Bedenkzeit.|Kurgusal olguları adım adım çöz. Yanıtını örnekle karşılaştır. Sözlüde isteğe bağlı süre kullanabilirsin.|Work through fictional cases in stages. Give your own answer, then compare with the model. Optional timer in oral mode.')}</p>
 <div class="wrap space">${select('scenario', l('case'), scenarios, 0)}${btn('case', l('case'))}${btn('oral', l('oral'), 'primary')}</div></section></div>`
}
// One permutation per attempt. Switching locales must preserve choice indices.
export function order(q, run) {
  let seed = 0
  for (const c of run + q.id) seed = (Math.imul(seed, 31) + c.charCodeAt(0)) >>> 0
  const indexes = q.options.map((_, i) => i)
  for (let i = indexes.length - 1; i; i--) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    const j = seed % (i + 1)
    ;[indexes[i], indexes[j]] = [indexes[j], indexes[i]]
  }
  return indexes
}
export const correct = (q, pick) => q.options[pick][0] === q.a[0]
const rated = (k) =>
  k === 'wrong'
    ? t('Falsch|Yanlış|Incorrect')
    : k === 'self'
      ? t('Selbst als richtig bewertet|Kendi değerlendirmem doğru|Self-rated correct')
      : l(k)
function feedback(q, e) {
  return `<div class="feedback">${e.rating ? '<strong>' + rated(e.rating) + '</strong>' : ''}
 ${e.pick != null ? '<p>' + t('Deine Wahl|Seçimin|Your choice') + ' · ' + say(q.options[e.pick]) + '</p>' : ''}
 <p><b>${t('Kernaussage|Temel nokta|Key point')}</b> · ${say(q.a)}</p>
 ${q.oral ? `<p>${t('Ergänzung|Ek bilgi|Additional point')} · ${say(q.extra)}</p><p>${t('Häufiger Fehler|Sık hata|Common mistake')} · ${say(q.pitfall)}</p>` : '<p>' + say(q.why) + '</p>'}
 <small class="space">${sourceLinks(q, refs)}</small></div>`
}
export function exercise(s) {
  const e = s.queue[s.index],
    q = bank.get(e.id),
    exam = s.mode === 'exam'
  const mode = q.oral ? l(s.mode) : exam ? l('quick') : l('practice')
  const fiction = t('Fiktive Übung|Kurgusal alıştırma|Fictional exercise')
  return `<article class="session"><div class="head"><h2>${mode} · ${s.index + 1}/${s.queue.length}</h2>
 ${btn('pause', t('Pausieren|Ara ver|Pause'))}</div>
 ${bar(s.index + Number(!!e.rating), s.queue.length)}
 <div class="panel"><div class="kicker">${fiction}</div>
 ${
   q.oral
     ? '<p class="space">' +
       say(q.intro) +
       '</p>' +
       s.queue
         .slice(0, s.index)
         .map((r) => '<small class="space">' + say(bank.get(r.id).q) + '</small>')
         .join('')
     : ''
 }
 <h2>${say(q.q)}</h2>
 ${
   !e.revealed
     ? q.options
       ? order(q, s.run)
           .map((i) => btn('pick:' + i, say(q.options[i]), 'answer'))
           .join('') + btn('rate:unsure', l('unsure'), 'space')
       : `<p class="muted">${t('Antworte zuerst laut oder in Gedanken.|Önce sesli veya içinden yanıtla.|Answer aloud or silently first.')}</p>
 <div class="wrap space">${s.mode === 'oral' ? btn('timer', '60 s') : ''}${btn('reveal', t('Antwort anzeigen|Yanıtı göster|Show answer'), 'primary')}</div>`
     : feedback(q, e) +
       (e.rating
         ? btn('next', s.index + 1 === s.queue.length ? l('finish') : l('next') + ' →', 'primary')
         : `<strong>${l('self')}</strong><div class="wrap space">${btn('rate:wrong', rated('wrong'))}${btn('rate:unsure', l('unsure'))}${btn('rate:self', l('right'))}</div>`)
 }
 </div></article>`
}
export function summary(s, all) {
  const first = s.queue.filter((e, i) => s.queue.findIndex((x) => x.id === e.id) === i)
  const correct = first.filter((x) => x.rating === 'right').length
  const self = first.filter((x) => x.rating === 'self').length
  const gaps = first.filter((x) => ['wrong', 'unsure'].includes(x.rating))
  const find = (e) => all.find((x) => x.id === bank.get(e.id).topic)
  const describe = (e) => say(find(e).name) + ' · ' + l(bank.get(e.id).skill)
  const next = first
    .map((e) => (bank.get(e.id).oral ? find(e).scenario : find(e)).rows.find((r) => r.id === e.id))
    .filter(Boolean)
    .sort((a, b) => a.due - b.due)[0]
  return `<article class="session">${heading(t('Auswertung|Sonuçlar|Summary'))}
 <div class="panel"><h3>${first.length} ${t('Aufgaben|soru|tasks')}</h3>
 <p>${l('right')} · ${correct} &nbsp; ${l('self')} ✓ · ${self} &nbsp; ${l('review')} · ${gaps.length}</p>
 ${s.improved?.length ? '<p>' + t('Erneut richtig beantwortet|Bu kez doğru|Now correct') + ' · ' + s.improved.map(describe).join(', ') + '</p>' : ''}
 ${next ? '<p>' + l('review') + ' · ' + date(next.due) + ' · ' + say(all.find((x) => x.id === next.topic).name) + ' · ' + l(next.skill) + '</p>' : ''}
 ${gaps.length ? '<p>' + l('review') + ' · ' + [...new Set(gaps.map(describe))].join(', ') + '</p>' : ''}
 <a class="button space" href="#home">${l('home')}</a></div>
 ${first.map((e) => `<details class="line" ${s.mode === 'exam' ? 'open' : ''}><summary>${describe(e)} · ${rated(e.rating)}</summary><b>${say(bank.get(e.id).q)}</b>${feedback(bank.get(e.id), e)}</details>`).join('')}</article>`
}
