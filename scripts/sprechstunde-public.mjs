// Package the learner entry. Keep all editorial data outside Pages.
import { readFileSync, writeFileSync } from 'node:fs'
import { posix } from 'node:path'
const source = p => readFileSync(new URL('../sprechstunde/' + p, import.meta.url), 'utf8').trimEnd()
const modules = new Map()
function include(path) {
  if (!/^(pilot|simulations|engine|shared|ui|compact|common|rare)\/[a-z0-9.-]+\.mjs$/.test(path)) throw Error(path)
  if (modules.has(path)) return modules.get(path).id
  const names = []
  const code = source(path)
    .replace(/^import (.+) from '(.+)'$/gm, (_, spec, file) => {
      const dep = include(posix.join(posix.dirname(path), file))
      return 'const ' + spec.replace(/ as /g, ': ') + ' = ' + dep + (spec.startsWith('{') ? '' : '.default')
    })
    .replace(/^export (const|function) (\w+)/gm, (_, kind, name) => {
      names.push(name)
      return kind + ' ' + name
    })
     .replace(/^export default /gm, () => {
      names.push('default: exported')
      return 'const exported = '
    })
  const body = code + '\nreturn { ' + names.join(', ') + ' }'
  const id = 'unit' + modules.size
  modules.set(path, { id, body })
  return id
}
include('pilot/app.mjs')
const script = Array.from(modules, ([path, {id,body}]) => '// ' + path + '\nconst ' + id + ' = (() => {\n' + body + '\n})()').join('\n\n')
if (/<\/script|case-[a-z0-9]+-\d+|clinical-review\/|assets\/media\/(?!consultations\/)/i.test(script)) throw Error('Unexpected content')
const css = source('ui/sprechstunde.css').replaceAll('../../assets/', 'assets/')
const page = source('pilot/index.html')
  .replaceAll('../../assets/', 'assets/')
  .replace(/<link rel="stylesheet".*/, () => '<style>\n'+css+'\n</style>')
  .replace('<script type="module" src="./app.mjs"></script>', () => '<script type="module">\n'+script+'\n</script>') + '\n'
if (/\.\.\//.test(page.replace(/<script type="module">[^]*/, ''))) throw Error('Path outside the published folder')
const output = new URL('../consultations.html', import.meta.url)
if (process.argv.includes('--write')) writeFileSync(output, page)
else if (readFileSync(output,'utf8') !== page) throw Error('Run node scripts/sprechstunde-public.mjs --write')
