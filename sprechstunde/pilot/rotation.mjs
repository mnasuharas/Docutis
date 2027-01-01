// Teaching complexity, independent of disease frequency. Never expose this as a diagnostic hint.
const foundation = new Set([1,5,6,8,706,707,708,709,711,717,722,725,727,730,731,737,741,742])
const advanced = new Set([4,10,11,701,702,703,704,705,710,713,714,715,718,724,728,732,734,743,744,751,753,754,755,756,759,760,761,783])
export function level(id) {
  const n = Number(id.slice(4))
  return foundation.has(n) ? 0 : advanced.has(n) ? 2 : 1
}

// Rebalance after arbitrary selections. Use a different start each simulated day.
// Keep a non-foundation visit between easier ones whenever enough are left.
export function mixed(rows, day, last) {
  const pools = [[], [], []]
  for (const r of rows) pools[level(r.id)].push(r)
  for (const pool of pools) {
    // Spread each authoring batch over the whole list, with a stable order across languages.
    const stride = Math.ceil(pool.length / 3)
    const originals = pool.splice(0)
    for (let i = 0; i < stride; i++) {
      for (let j = i; j < originals.length; j += stride) pool.push(originals[j])
    }
    if (pool.length) pool.push(...pool.splice(0, day % pool.length))
  }
  const out = []
  let prev = last ? level(last) : -1
  while (out.length < rows.length) {
    const counts = pools.map(p => p.length)
    const available = [0,1,2].filter(i => counts[i])
    const other = available.filter(i => i !== prev)
    let pick = (other.length ? other : available).sort((a,b) => counts[b]-counts[a])[0]
    if (counts[0] && prev !== 0 && (counts[0] >= counts[1]+counts[2] || out.length % 4 === 0)) pick = 0
    out.push(pools[pick].shift())
    prev = pick
  }
  return out
}
