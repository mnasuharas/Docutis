const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const gzip = s => require('node:zlib').gzipSync(s,{level:9}).length
const read = file => fs.readFileSync(path.resolve(__dirname,'..',file),'utf8')
const page = read('index.html').replace(/<template[\s\S]*?<\/template>/g,'')
const css = read('academy.css').split('/* Academy index only.')[1]
assert.ok(css)

test('mobile shell keeps an equivalent route for each collapsed duplicate',()=>{
  const links = section => [...section.matchAll(/<a href="([^"]+)" data-studio-nav="([^"]+)"/g)].map(m=>m[1]+':'+m[2])
  const tabs = links(page.split('<nav class="bottom-tabs"')[1].split('</nav>')[0])
  const primary = links(page.split('\n').filter(l=>l.includes('data-studio-primary=')).join('\n'))
  assert.equal(primary.length,5)
  assert.deepEqual(primary,tabs)
  assert.match(page, /class="ac-start" href="#trainingModule"/)
  assert.match(page, /class="studio-path" href="#trainingModule"/)
})
test('integrated mobile CSS fits the existing eager budget without fetching assets',()=>{
  assert.doesNotMatch(css,/url\(|@import|!important|\bfilter:|object-fit:/)
  const files = [...page.matchAll(/<(?:script src|link rel="stylesheet" href)="([^"?]+)/g)].map(m=>m[1])
  assert(files.includes('academy.css'))
  const total = gzip(page)+files.reduce((n,f)=>n+gzip(read(f)),0)
  assert(total<=300*1024, String(total))
})
