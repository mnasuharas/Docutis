// Package the learner entry. Keep all editorial data outside Pages.
import { readFileSync, writeFileSync } from 'node:fs'
import { posix } from 'node:path'
import { pack } from '../sprechstunde/pilot/catalogue.mjs'
const source = p => readFileSync(new URL('../sprechstunde/' + p, import.meta.url), 'utf8').trimEnd()
const modules = new Map()
function include(path) {
  if (!/^(grok-outpatient30|pilot|simulations|engine|shared|ui|compact|common|rare|primary24|oncology20|systemic20|infections24|upgrade-[abc])\/[a-z0-9.-]+\.mjs$/.test(path)) throw Error(path)
  if (/(?:spoilers|metadata|\.test|check-sources)\.mjs$/.test(path)) throw Error('Editorial module ' + path)
  if (modules.has(path)) return modules.get(path).id
  const names = []
  const code = source(path)
    .replace(/^export \{ ([a-zA-Z0-9_, ]+) \} from '(.+)'$/gm, (_, fields, file) => {
      names.push(...fields.split(',').map(s => s.trim()))
      return "import { " + fields + " } from '" + file + "'"
    })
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
  if (/^(import|export) /m.test(code)) throw Error('Unsupported module syntax in ' + path)
  const body = code + '\nreturn { ' + names.join(', ') + ' }'
  const id = 'unit' + modules.size
  modules.set(path, { id, body })
  return id
}
include('pilot/app.mjs')
// The installed #395 worker reads literal IDs from the cached HTML. Include IDs
// built by factories too, without maintaining another source of truth.
const inventory = pack.map(d => "id: '" + d.id + "'").join(' ')
const script = '// Offline inventory ' + inventory + '\n' + Array.from(modules, ([path, {id,body}]) => '// ' + path + '\nconst ' + id + ' = (() => {\n' + body + '\n})()').join('\n\n')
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
