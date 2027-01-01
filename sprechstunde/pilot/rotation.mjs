// Teaching complexity, independent of disease frequency. Never expose this as a diagnostic hint.
const foundation = new Set([1,3,5,6,706,707,708,709,711,717,722,725,727,730,731,737,741,742,801,804,805,807,818])
const advanced = new Set([8,10,11,12,701,702,703,704,705,710,713,714,715,718,724,728,732,734,743,744,751,753,754,755,756,759,760,761,783,806,808,809,810,811,812,813,816])
export function level(id) {
  const n = Number(id.slice(4))
  return foundation.has(n) ? 0 : advanced.has(n) ? 2 : 1
}

// Editorial case mix, not estimates of prevalence. Keep these out of the projection.
const frequency = id => {
  const n = Number(id.slice(4))
  if ((n >= 751 && n <= 783) || [809,811,812,815,816].includes(n) || [701,703,704,714,715].includes(n)) return 'rare'
  if ([10,12,702,705,710,713,716,717,718,729,734,743,802,806,808,813,814,817].includes(n)) return 'uncommon'
  return 'common'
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
    if (pool.length) pool.push(...pool.splice(0, (day % pool.length) * (pool.length % 5 ? 5 : 1) % pool.length))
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
  // Put all three presentation types in the initial intake where possible.
  // Exchange within a teaching level so the spacing invariant still holds.
  for (const kind of ['common','uncommon','rare']) {
    const intake = out.slice(0, 8)
    if (intake.some(x => frequency(x.id) === kind)) continue
    for (let i = intake.length - 1; i >= 0; i--) {
      if (intake.filter(x => frequency(x.id) === frequency(out[i].id)).length < 2) continue
      const j = out.findIndex(x => level(x.id) === level(out[i].id) && frequency(x.id) === kind)
      if (j >= 0) {
        const swap = out[i]
        out[i] = out[j]
        out[j] = swap
        break
      }
    }
  }
  return out
}
