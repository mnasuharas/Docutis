// Reads article text only. It never requests an image.
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
const decode = s => s.replace(/&(#x?[\da-f]+|\w+);/gi, (all, e) => e[0] !== '#' ? entities[e] ?? all
  : String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))))

// Whitespace, dash and quote variants differ between publishers, so they never decide a match.
export const normal = s => s.normalize('NFKC').replace(/[\u2010-\u2015\u2212]/g, '-')
  .replace(/[\u2018\u2019\u201b\u2032]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\s\u200b\u00ad]/g, '').toLowerCase()

export function parse(xml) {
  const root = { tag: '#root', kids: [] }, stack = [root]
  const tokens = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<![^>]*>|<\/([\w:.-]+)\s*>|<([\w:.-]+)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>|([^<]+)/g
  for (const [, cdata, close, open, attributes, empty, text] of xml.matchAll(tokens)) {
    const top = stack.at(-1)
    if (cdata !== undefined) top.kids.push(cdata)
    else if (text !== undefined) top.kids.push(decode(text))
    else if (open) {
      const node = { tag: open, attributes, kids: [] }
      top.kids.push(node)
      if (!empty) stack.push(node)
    } else if (close) while (stack.length > 1 && stack.pop().tag !== close);
  }
  return root
}

export const all = (node, tag) => node.kids.flatMap(k => typeof k === 'string' ? [] : [...(k.tag === tag ? [k] : []), ...all(k, tag)])
const floats = new Set(['fig', 'fig-group', 'table-wrap'])
const text = (node, skip = false) => node.kids.map(k => typeof k === 'string' ? k : skip && floats.has(k.tag) ? '' : text(k, skip)).join('')
const child = (node, tag) => node.kids.find(k => k.tag === tag)
const blocks = new Set(['p', 'list', 'boxed-text', 'disp-quote'])
// Drops a leading section number and treats Fig., Fig and Figure alike.
const label = s => normal(s).replace(/^[\d.]+/, '').replace(/^fig(ure)?\.?(?=\d)/, 'figure').replace(/[.:]+$/, '')

// Returns every passage that carries the locator printed in the maps.
export function passages(root, locator) {
  const paragraph = locator.match(/^(.*) ¶(\d+)$/)
  if (paragraph) {
    const [, title, number] = paragraph
    const sections = title === 'Main text' ? all(root, 'body') : all(root, 'sec').filter(s => child(s, 'title') && label(text(child(s, 'title'))) === label(title))
    return sections.map(s => s.kids.filter(k => blocks.has(k.tag))[number - 1]).filter(Boolean).map(p => text(p, true))
  }
  if (locator === 'Back matter') return [...all(root, 'back'), ...all(root, 'article-meta')].map(n => text(n))
  const legend = locator.endsWith(' legend')
  const wanted = label(locator.replace(/ legend$/, ''))
  return all(root, legend ? 'fig' : 'table-wrap').filter(f => child(f, 'label') && label(text(child(f, 'label'))) === wanted).map(f => text(f))
}

export function facts(map) {
  return [map.source.consent, ...['observed', 'sourceInterpretations', 'differentials', 'management', 'limitations'].flatMap(k => map[k]), ...map.followUp.timepoints].filter(f => f.anchor)
}

export function check(root, { doi, facts, figures = [] }) {
  const problems = []
  const ids = all(root, 'article-id').filter(n => /pub-id-type="doi"/.test(n.attributes)).map(n => text(n).trim().toLowerCase())
  if (!ids.includes(doi.toLowerCase())) problems.push('DOI differs')
  const licence = [...all(root, 'permissions')].map(n => text(n) + JSON.stringify(n)).join(' ')
  const found = [...licence.matchAll(/creativecommons\.org\/licenses\/([a-z-]+)\/(\d\.\d)/gi)].map(m => `${m[1]}/${m[2]}`.toLowerCase())
  if (!found.length || found.some(l => l !== 'by/4.0')) problems.push(`licence ${found.join(', ') || 'missing'}`)
  for (const f of facts) if (!passages(root, f.locator).some(p => normal(p).includes(normal(f.anchor)))) problems.push(`${f.locator}: ${f.anchor}`)
  for (const f of figures) if (!passages(root, f + ' legend').length) problems.push(`${f} not found`)
  return problems
}
