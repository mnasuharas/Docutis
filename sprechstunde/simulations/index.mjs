import { validatePack } from '../shared/contract.mjs'
import v0 from './sim-001.mjs'
import v1 from './sim-002.mjs'
import v2 from './sim-003.mjs'
import v3 from './sim-004.mjs'
import v4 from './sim-005.mjs'
import v5 from './sim-006.mjs'

export const simulations = validatePack([v0, v1, v2, v3, v4, v5])
