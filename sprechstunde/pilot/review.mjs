// Build a read-only physician handout. No decisions are written to review-data.
import { readFileSync, writeFileSync } from 'node:fs'
import { illustrated } from './illustrated.mjs'
import { additional } from './session.mjs'
import { simulations } from '../simulations/index.mjs'
import { evidence } from '../simulations/evidence.mjs'
import { companions } from '../simulations/companions.mjs'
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
const allVisits = [...simulations, ...illustrated, ...additional]
const training = allVisits.map(d => {
  const c = companions[d.id], refs = evidence[d.id]
  if (!c) return fold(d.id + ' · ' + d.complaint.tr.split(' · ').pop(),
    ['tr','de','en'].map(l => fold(l.toUpperCase(), '<div lang="'+l+'">' +
      list([d.complaint[l], ...d.history.map(q=>q.question[l]+' — '+q.answer[l]),d.exam[l]]) +
      block('Karar seçenekleri', d.actions.map(a=>a.label[l])) +
      block('Gerekçeler',d.reasons.map(r=>r.label[l])) +
      block('Tartışma',[d.feedback[l],d.result[l]])+'</div>')).join('') +
      d.sources.map(url=>link(url,url)).join('<br>'))
  const fields = Object.entries(refs.fields).map(([key, sources]) =>
    '<p><b>'+esc(key)+'</b><br>'+ sources.map(r => link(r.url,r.title) + ' · ' + esc(r.version+' · '+r.locator)).join('<br>')+'</p>').join('')
  return fold(d.id + ' · ' + d.complaint.tr.split(' · ').pop(),
    block('İnceleme notları', refs.gaps) +
    ['tr','de','en'].map(l => fold(l.toUpperCase(), '<div lang="'+l+'">' +
      list([d.complaint[l], ...d.history.map(q=>q.question[l]+' — '+q.answer[l]),d.exam[l]])+
      block('Karar seçenekleri', d.actions.map(a=>a.label[l])) +
      block('Gerekçeler ve sonraki beceri',d.reasons.map(r=>r.label[l]+' → '+r.nextSkill))+
      block('Geri bildirim ve tartışma',[d.feedback[l],d.result[l],...c.oberarzt.map(q=>q[l])]) +
      block('Eleştirilecek kurgusal çıkarım',[c.teachBack.flawedInference[l],c.teachBack.prompt[l]]) +
      block('Varsayım',[c.whatIf.hypothetical[l],c.whatIf.discussion[l]])+
      block('Befund ve tedavi sorusu',[c.befund[l],c.therapy[l]])+'</div>')).join('') +
    fold('Alan bazında kaynaklar',fields))
}).join('')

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
<h2 id="sim">Kurgusal senaryolar · ${allVisits.length}</h2>
<p>Özellikle sim-010 ve sim-011 için aciliyet ve yönlendirme dilini, sim-007 için kaynak güncelliğini kontrol edin.</p>${training}
<h2 id="real">Yayımlanmış vaka adayları · ${maps.length}</h2>
<p>Kaynak özetleri İngilizcedir. Görüntü ve onam incelemesi ayrıca yapılmalıdır. Dolaylı eşleşmeler kategori hedeflerine dahil edilmez.</p>${cases}
<h2 id="hold">Ayrılan kayıtlar · ${blocked.length}</h2>${blocked.map(r=>fold(r.caseId,link(r.sourceUrl,r.locator)+list(r.gaps))).join('')}</html>`
if (!process.argv[2]) throw Error('Provide an output HTML path outside the repository')
writeFileSync(process.argv[2],output,{flag:'wx'})
