import v821 from './sim-821.mjs'
import v822 from './sim-822.mjs'
import v823 from './sim-823.mjs'
import v824 from './sim-824.mjs'
import v825 from './sim-825.mjs'
import v826 from './sim-826.mjs'
import v827 from './sim-827.mjs'
import v828 from './sim-828.mjs'
import v829 from './sim-829.mjs'
import v830 from './sim-830.mjs'
import v831 from './sim-831.mjs'
import v832 from './sim-832.mjs'
import v833 from './sim-833.mjs'
import v834 from './sim-834.mjs'
import v835 from './sim-835.mjs'
import v836 from './sim-836.mjs'
import v837 from './sim-837.mjs'
import v838 from './sim-838.mjs'
import v839 from './sim-839.mjs'
import v840 from './sim-840.mjs'
import v841 from './sim-841.mjs'
import v842 from './sim-842.mjs'
import v843 from './sim-843.mjs'
import v844 from './sim-844.mjs'

export const full = Object.freeze([v821, v822, v823, v824, v825, v826, v827, v828])
export const short = Object.freeze([v829, v830, v831, v832, v833, v834, v835, v836, v837, v838, v839, v840, v841, v842, v843, v844])
export const simulations = Object.freeze([...full, ...short])

// Compact v1 has no level field. Keep editorial routing outside the contract.
const intermediate = new Set([v832, v836, v837, v839, v842, v844])
export const levels = Object.freeze(Object.fromEntries(simulations.map(v =>
  [v.id, v.level ?? (intermediate.has(v) ? 'resident' : 'foundation')])))
