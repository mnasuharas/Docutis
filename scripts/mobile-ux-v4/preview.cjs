// Run from the repository root. Only operate on a fresh, disposable checkout.
const fs = require('node:fs')
const { execFileSync } = require('node:child_process')
const path = require('node:path')
const out = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'docutis-'))
const excluded = new Set([...fs.readFileSync('_config.yml','utf8').matchAll(/^  - "(.*)"/gm)].map(m => m[1]))
const files = execFileSync('git', ['ls-files','-z'], {encoding:'utf8'}).split('\0')
for (const file of files.filter(Boolean)) {
  if (excluded.has(file)) continue
  const target = path.join(out, file)
  fs.mkdirSync(path.dirname(target), {recursive:true})
  fs.copyFileSync(file, target)
}
fs.appendFileSync(path.join(out,'academy.css'), '\n' + fs.readFileSync('mobile-ux-v4/mobile.css','utf8'))
console.log(out)
