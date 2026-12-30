// Editorial material for discussion after reveal. Never send to blind views.
import v0 from './sim-001.companion.mjs'
import v1 from './sim-002.companion.mjs'
import v2 from './sim-003.companion.mjs'
import v3 from './sim-004.companion.mjs'
import v4 from './sim-005.companion.mjs'
import v5 from './sim-006.companion.mjs'

export const companions = Object.fromEntries(
  [v0, v1, v2, v3, v4, v5].map(entry => [entry.id, entry])
)
