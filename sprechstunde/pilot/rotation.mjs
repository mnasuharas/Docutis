// Teaching complexity, independent of disease frequency. Never expose this as a diagnostic hint.
const foundation = new Set([925,926,931,933,934,946,1,3,5,6,706,707,708,709,711,717,722,725,727,730,731,737,741,742,801,804,805,807,818,827,829,830,831,833,834,835,838,840,841,843,859,863,864,883,892,903,907])
const advanced = new Set([923,929,930,939,942,943,945,949,950,8,10,11,12,701,702,703,704,705,710,713,714,715,718,724,728,732,734,743,744,751,753,754,755,756,759,760,761,783,806,808,809,810,811,812,813,816,822,824,851,853,857,858,865,866,867,869,870,872,873,874,876,877,881,884,889,890,894,897,898,899,909,911,912])
export function level(id) {
  const n = Number(id.slice(4))
  return foundation.has(n) ? 0 : advanced.has(n) ? 2 : 1
}

// Editorial case mix, not estimates of prevalence. Keep these out of the projection.
export const frequency = id => {
  const n = Number(id.slice(4))
  if (n >= 871 && n <= 890) return [871,873,877,878,879,880,883,888,889].includes(n) ? 'uncommon' : 'rare'
  if ([853,865,866,867,869,893,899,911,912].includes(n)) return 'rare'
  if ([928,934,936,938,939,943,945,949,821,822,823,824,826,828,842,844,851,852,854,855,857,860,891,894,895,896,897,898,900,908,909,910,913,914].includes(n)) return 'uncommon'
  if ((n >= 751 && n <= 783) || [809,811,812,815,816].includes(n) || [701,703,704,714,715].includes(n)) return 'rare'
  if ([10,12,702,705,710,713,716,717,718,729,734,743,802,806,808,813,814,817].includes(n)) return 'uncommon'
  return 'common'
}

// Internal scheduling cohorts only. Never include these keys in a patient card.
export function cohort(id) {
  const n = Number(id.slice(4))
  if (n >= 921) {
    if (n <= 924 || n === 926) return 'acne'
    if ([925,944].includes(n)) return 'infection'
    if ([927,938,941,942,943].includes(n)) return 'psoriasis'
    if ([928,929,930,931,932,948].includes(n)) return 'eczema'
    if (n >= 933 && n <= 936) return 'hair'
    if (n === 939 || n === 947) return 'drug'
    if (n === 949) return 'lesion'
    return id
  }
  if (n >= 891 || [3,6,8,716,725,726,727,729,730,731,781,782,783,829,830].includes(n)) return 'infection'
  if (n >= 871 || (n >= 751 && n <= 762) || [701,703,704,714,715].includes(n)) return 'systemic'
  if (n >= 851 || [11,733,734,744,823,826,835,836,837,838,839,840,841,842,843,844].includes(n)) return 'lesion'
  if ([2,5,721,722,723,735,736,737,738,739,827,831].includes(n)) return 'eczema'
  return id
}

// A stable shuffle per day, independent of language and source pack order.
export function orderKey(id, day) {
  let x = Number(id.slice(4)) ^ Math.imul(day + 1, 0x9e3779b1)
  x = Math.imul(x ^ x >>> 16, 0x7feb352d)
  x = Math.imul(x ^ x >>> 15, 0x846ca68b)
  return (x ^ x >>> 16) >>> 0
}

export function mixed(rows, day, last) {
  const pool = rows.map(row => ({row, key:orderKey(row.id, day), group:cohort(row.id), kind:frequency(row.id), tier:level(row.id)}))
    .sort((a,b) => a.key - b.key)
  const out = [], kinds = new Set(), tiers = new Set()
  let previous = last && cohort(last), tier = last && level(last)
  let basic = pool.filter(r => !r.tier).length
  while (pool.length) {
    const intake = out.length < 8
    let best = -Infinity, at = 0
    for (const [i,r] of pool.entries()) {
      if (!r.tier && tier === 0 && basic < pool.length) continue
      // Reserve enough separators for the remaining easy encounters.
      const score = (!r.tier && basic * 2 >= pool.length ? 32 : 0)
        + (previous !== r.group ? 16 : 0) + (intake && !kinds.has(r.kind) ? 8 : 0)
        + (intake && !tiers.has(r.tier) ? 4 : 0) + (tier !== r.tier ? 2 : 0)
      if (score > best) { best = score; at = i }
    }
    const [item] = pool.splice(at,1)
    out.push(item.row)
    previous = item.group
    tier = item.tier
    if (!tier) basic--
    kinds.add(item.kind)
    tiers.add(tier)
  }
  return out
}
