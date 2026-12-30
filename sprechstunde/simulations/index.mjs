import { validatePack } from '../shared/contract.mjs'
import v0 from './sim-001.mjs'
import v1 from './sim-002.mjs'
import v2 from './sim-003.mjs'

export const simulations = validatePack([v0, v1, v2])
