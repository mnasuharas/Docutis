// Build a read-only physician handout. No decisions are written to review-data.
import { readFileSync, writeFileSync } from 'node:fs'
import { full as simulations, short, references } from './catalogue.mjs'
import { statements } from '../simulations/checks.mjs'
import { review } from '../shared/contract.mjs'

const read = path => JSON.parse(readFileSync(new URL('../evidence/' + path, import.meta.url)))
const rows = read('candidates.json')
const blocked = rows.filter(r => r.disposition === 'blocked')
const maps = rows.filter(r => r.disposition === 'candidate').map(row => {
  if (!/^case-[a-z0-9-]+$/.test(row.caseId)) throw Error('Invalid id')
  const m = read('maps/' + row.caseId + '.json')
  if (m.reviewed !== false || m.status !== review || m.caseId !== row.caseId) throw Error('Unexpected map')
  return { m, row }
}).sort((a,b) => a.m.category.localeCompare(b.m.category))
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link = (url, label) => {
  if (new URL(url).protocol !== 'https:') throw Error('Invalid source')
  return '<a target="_blank" rel="noreferrer" href="'+esc(url)+'">'+esc(label)+'</a>'
}
const list = items => '<ul>' + items.map(s => '<li>'+esc(s)+'</li>').join('') + '</ul>'
const fold = (title, html) => '<details><summary>'+esc(title)+'</summary>'+html+'</details>'
const block = (label, items) => items.length ? '<h3>'+esc(label)+'</h3>'+list(items) : ''
const cases = maps.map(({m, row}) => {
  const lines = (title, items) => block(title, items.map(x => [x.when, x.text, x.locator].filter(Boolean).join(' · ')))
  return fold(m.category + ' · ' + m.caseId + (m.fit === 'adjacent' ? ' · dolaylı eşleşme' : ''),
    link(row.sourceUrl,m.source.title) + '<p>'+esc([m.source.licence,row.method,row.locator].join(' · '))+'</p>' +
    block('Önce kontrol et', row.gaps) + lines('Bildirilen gözlemler',m.observed) +
    lines('Yazarların yorumu',m.sourceInterpretations) + lines('Ayırıcı tanı',m.differentials) +
    lines('Yayındaki yaklaşım',m.management) + lines('Belgelenmiş seyir',m.followUp.timepoints) +
    lines('Kısıtlar',m.limitations) + block('Eğitim önerileri',m.educationalPossibilities))
}).join('')
const today = process.argv[3] ?? new Date().toISOString().slice(0,10)
const training = simulations.map(d => {
  const sources = references(d.id,today)
  const byKey = new Map(sources.map(p => [p.id,p]))
  const note = s => s.refs.length ? ' [' + s.refs.map(([id, place]) => byKey.get(id).title + ', ' + place).join(' | ') + ']' : ''
  return fold(d.id + ' · ' + d.patient.who.tr + ', ' + d.patient.visit.tr,
  block('Açık noktalar', d.gaps.map(g => g.tr)) +
  '<ul>' + sources.map(p => '<li>' + link(p.url,p.title) + ' · ' + esc(p.version) +
    (p.validity?.expired ? ' · <strong>' + (p.validity.until ? 'Süresi doldu ' + esc(p.validity.until) : 'Kaynağın güncelliğini kontrol edin') + '</strong>' : '') +
    (p.read === 'abstract' ? ' · Yalnız özet' : '') + '</li>').join('') + '</ul>' + ['tr','de','en'].map(l => fold(l.toUpperCase(), '<div lang="'+l+'">' +
    list([d.opening[l], ...d.history.map(q => q.question[l]+' → '+q.answer[l])]) +
    block('İlaçlar', d.meds.map(m => m.name[l] + ': ' + m.rows.map(r => r.value[l]).join(' · '))) +
    block('Muayene ve tetkik', [...d.exam.map(e => e.label[l] + ': ' + e.findings.map(f => f.text[l]).join(' · ')), ...d.tests.map(i => i.label[l] + ' → ' + i.result.text[l] + ' (' + i.grade + ') ' + i.why.text[l] + note(i.why))]) +
    d.steps.map(s => block(s.prompt[l], s.options.flatMap(o => [o.label[l] + ' → ' + o.grade + '. ' + o.why.text[l] + note(o.why), ...(o.adjust ?? []).map(a => '↳ ' + a.grade + '. ' + a.why.text[l] + note(a.why))]))).join('') +
    (d.followup ? block(d.followup.when[l], d.followup.scenes.map(s => s.text[l] + ' ' + s.findings.map(f => f.text[l]).join(' '))) : '') +
    block('Değerlendirme', Object.values(statements(d.report)).map(s => s.text[l] + note(s))) + '</div>')).join(''))
}).join('')

const shorter = short.map(d => fold(d.id + ' · Kısa taslak', ['tr','de','en'].map(l =>
  fold(l.toUpperCase(), list([d.complaint[l], ...d.history.map(q => q.question[l]+' → '+q.answer[l]), d.exam[l],
    ...d.actions.map(x => x.label[l]), ...d.reasons.map(x => x.label[l]), d.feedback[l], d.result[l]]))).join('') +
  d.sources.map(url => link(url, url)).join(' '))).join('')

const output = `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Docutis · Hekim incelemesi</title><style>
body{font:16px/1.55 system-ui;margin:0 auto;max-width:50rem;padding:18px;background:#faf7f4;color:#222;overflow-wrap:anywhere}
a,small{color:#97121d}small{font-weight:700;letter-spacing:.1em}h1{font:2.25rem Georgia;margin:.4rem 0}h2{margin-top:2rem}
details{background:white;border:1px solid #dedad6;border-radius:12px;margin:.55rem 0;padding:0 1rem}
summary{cursor:pointer;padding:1rem 0;font-weight:630}ul{padding-left:1.25rem}li{margin:.6rem 0}
nav{display:flex;gap:1rem;flex-wrap:wrap}nav a{padding:.7rem 0}h3{font-size:1rem;color:#5f4645}
</style><small>DOCUTIS   /   SPRECHSTUNDE</small><h1>Hekim incelemesi</h1>
<p>Taslak metinler ve kaynak eşleştirmeleri hekim onayı bekliyor. Önce kaynakları, belirsizlikleri ve çevirileri karşılaştırın. Bu sayfa onay kaydetmez.</p>
<nav><a href="#sim">Simülasyonlar</a><a href="#real">Yayımlanmış vakalar</a><a href="#hold">Ayrılan kayıtlar</a></nav>
<h2 id="sim">Kurgusal senaryolar · ${simulations.length + short.length}</h2>
<p>Öncelik sırasına göre inceleyin.</p>
<ol><li>Acil sevk, izolasyon ve kötüleşme. 010, 702, 808, 816, 821–822, 872–875, 880, 889, 891, 894, 896, 898 ve 909.</li>
<li>İlaç güvenliği. 001, 008, 012, 728, 756, 760, 870, 873, 876, 880, 886 ve 888. Etkileşim, doz, gebelik, tedavi kesintisi ve yerel ruhsatı doğrulayın.</li>
<li>Eski veya yalnız özetten değerlendirilen kaynaklar. Özellikle 007, 011, 762, 851–855 ve 871. Histoloji, cerrahi sınırlar ve takip kararlarını güncel kaynakla karşılaştırın.</li></ol>
<p>Kaynak tarihi ${esc(today)}. Kısa vakalarda seçimler puanlanmaz.</p>${training}${shorter}
<h2 id="real">Yayımlanmış vaka adayları · ${maps.length}</h2>
<p>Kaynak özetleri İngilizcedir. Görüntü ve onam incelemesi ayrıca yapılmalıdır. Dolaylı eşleşmeler kategori hedeflerine dahil edilmez.</p>${cases}
<h2 id="hold">Ayrılan kayıtlar · ${blocked.length}</h2>${blocked.map(r=>fold(r.caseId,link(r.sourceUrl,r.locator)+list(r.gaps))).join('')}</html>`
if (!process.argv[2]) throw Error('Provide an output HTML path outside the repository')
writeFileSync(process.argv[2],output,{flag:'wx'})
