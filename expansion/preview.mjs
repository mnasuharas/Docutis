// Local editorial preview only. Never overwrite the learner page or change its session.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { added } from './pack.mjs'
const read = path => readFileSync(new URL('../'+path,import.meta.url))
const base=read('consultations.html')
if(createHash('sha256').update(base).digest('hex')!=='8703aafdc521cfe525d75f6cbdf9db15f290dffc27208b7a29ab235fd4ab697b')
  throw Error('Changed baseline. Review the new simulation contract before adapting this preview.')
const inline = value => JSON.stringify(value).replaceAll('<','\\u003c')
const page = base.toString()
 .replace('v9, v10, v11])',()=> 'v9, v10, v11,...'+inline(added)+'])')
 .replace('docutis.sprechstunde.pilot.tab.v1','docutis.wartezimmer.review701.v2')
 .replace('function discuss(parent, v) {',()=>`function discuss(parent, v) {
  if(v.stage==='revealed' && v.id.match(/^sim-7(0[1-9]|1[0-8])$/)){
    const host=add(parent,'section','','sp-section reading')
    host.dataset.newDebrief=v.id
    add(host,'h2',t('Klinik kaynaklar','Fachquellen','Clinical references'))
    for(const url of v.sources){
      const link=add(host,'a',new URL(url).hostname+' · '+(host.children.length))
      link.href=url
      link.rel='noopener noreferrer'
      link.target='_blank'
      link.style.cssText='display:block;overflow-wrap:anywhere;padding:.45em 0'
    }
    return
  }`)
 .replace(/^home.onclick = .*$/m,"home.onclick = () => active ? show(null) : location.assign('https://mnasuharas.github.io/Docutis/')")
 .replace(/@font-face\s*\{[^}]*\}/g,'')
if(!process.argv[2])throw Error('Pass a new output HTML path outside the repo')
writeFileSync(process.argv[2],page,{flag:'wx'})
