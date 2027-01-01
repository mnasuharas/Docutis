import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const registry=JSON.parse(readFileSync(new URL('../image-registry.json',import.meta.url))).records
const corpus=decodeURIComponentSafe(JSON.stringify(registry)).toLowerCase()
function decodeURIComponentSafe(s){
  return s.replace(/%[0-9a-f]{2}/gi,x=>String.fromCharCode(parseInt(x.slice(1),16)))
}
export function screen(rows){
  const seen=new Set()
  return rows.map(r=>{
    const doi=decodeURIComponentSafe(String(r.doi||'')).toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'')
    const reason=!/^10\.\d{4,9}\/[^\s]+$/.test(doi)?'missing or invalid DOI'
      :corpus.includes(doi)?'publication in Docutis'
      :seen.has(doi)?'publication repeated in batch'
      :!r.figure || !r.consent || !r.fit || !['CC BY 4.0','CC BY-SA 4.0','CC0'].includes(r.license)?'incomplete evidence'
      :'unverified – compare images and check consent and clinical fit'
    seen.add(doi)
    return {id:r.id,doi,reason}
  })
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url)
  console.log(JSON.stringify(screen(JSON.parse(readFileSync(process.argv[2]))),null,2))
