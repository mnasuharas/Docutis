// Local editorial preview only. Never overwrite the learner page or change its session.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { added, examples } from './pack.mjs'
const read = path => readFileSync(new URL('../'+path,import.meta.url))
const base=read('consultations.html')
if(createHash('sha256').update(base).digest('hex')!=='8703aafdc521cfe525d75f6cbdf9db15f290dffc27208b7a29ab235fd4ab697b')
  throw Error('Changed baseline. Review the new simulation contract before adapting this preview.')
const inline = value => JSON.stringify(value).replaceAll('<','\\u003c')
for(const m of Object.values(examples)) m.src='data:image/jpeg;base64,'+read(m.src).toString('base64')
const page = base.toString()
 .replace('v9, v10, v11])',()=> 'v9, v10, v11,...'+inline(added)+'])')
 .replace('docutis.sprechstunde.pilot.tab.v1','docutis.wartezimmer.review701.v1')
 .replace('function discuss(parent, v) {',()=>`const gallery = ${inline(examples)}
function discuss(parent, v) {
  const m=gallery[v.id]
  if(m && v.stage==='revealed'){
    const host=add(parent,'section','','sp-section reading')
    add(host,'h2',t('Başka bir hastadan örnek','Beispiel einer anderen Person','Example from a different patient'))
    add(host,'p',t('Fotoğraf bu kurgusal hastaya ait değildir. Bulgular ve yerleşim farklı olabilir.','Das Bild gehört nicht zum fiktiven Fall. Befund und Lokalisation können abweichen.','This is not the fictional patient. Appearance and site may differ.'))
    add(host,'strong',m.diagnosis).lang='en'
    const img=add(host,'img')
    img.alt=m.note[v.lang]
    img.src=m.src
    img.style.cssText='display:block;max-width:100%;height:auto;margin:1em auto'
    add(host,'p',img.alt)
    if(m.id==='v48'||m.id==='v04')add(host,'p',t('Öyküyle farklılığına dikkat et. Bu görsel alternatif bir görünümü gösteriyor.','Achte auf den Unterschied zur Anamnese. Das Bild zeigt eine andere Erscheinungsform.','Compare with the history. This illustrates another presentation.'))
    for(const [title,url] of [[m.credit,m.sourceUrl],[m.license,m.licenseUrl],...v.sources.map((url,i)=>[t('Klinik kaynak ','Fachquelle ','Clinical reference ')+(i+1),url])]){
      const link=add(host,'a',title)
      link.href=url
      link.rel='noopener noreferrer'
      link.target='_blank'
      link.style.cssText='display:block;overflow-wrap:anywhere;padding:.45em 0'
    }
    add(host,'small',m.changes).lang='en'
    return
  }`)
 .replace(/^home.onclick = .*$/m,"home.onclick = () => active ? show(null) : location.assign('https://mnasuharas.github.io/Docutis/')")
 .replace(/@font-face\s*\{[^}]*\}/g,'')
if(!process.argv[2])throw Error('Pass a new output HTML path outside the repo')
writeFileSync(process.argv[2],page,{flag:'wx'})
