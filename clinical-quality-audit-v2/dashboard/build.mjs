import {readFileSync,writeFileSync} from 'node:fs'
const file=s=>new URL(s,import.meta.url)
const data=JSON.parse(readFileSync(file('../audit-results.json'),'utf8'))
const tpl=readFileSync(file('template.html'),'utf8')
writeFileSync(file('index.html'),tpl.replace('/*AUDIT*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')))
