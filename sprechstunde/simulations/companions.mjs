// Editorial material for discussion after reveal. Never send to blind views.
import { t } from './format.mjs'
import v0 from './sim-001.companion.mjs'
import v1 from './sim-002.companion.mjs'
import v2 from './sim-003.companion.mjs'
import v3 from './sim-004.companion.mjs'
import v4 from './sim-005.companion.mjs'
import v5 from './sim-006.companion.mjs'
import v6 from './sim-007.companion.mjs'
import v7 from './sim-008.companion.mjs'
import v8 from './sim-009.companion.mjs'
import v9 from './sim-010.companion.mjs'
import v10 from './sim-011.companion.mjs'
import v11 from './sim-012.companion.mjs'

const speaker = t('Fiktive, bewusst fehlerhafte Aussage eines Assistenzarztes',
  'Kurgusal ve bilerek hatalı bir asistan hekim yorumu',
  'Hypothetical, deliberately flawed statement by a junior doctor')

export const companions = Object.fromEntries(
  [v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11].map(entry => [entry.id, {
    ...entry, teachBack: { speaker, ...entry.teachBack }
  }])
)
