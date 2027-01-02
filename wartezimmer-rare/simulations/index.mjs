import { validatePack } from '../compat/shared/contract.mjs'
import { existsSync } from 'node:fs'
const out = []
for (let n = 751; n <= 762; n++) if (existsSync(new URL(`./sim-${n}.mjs`, import.meta.url))) out.push((await import(`./sim-${n}.mjs`)).default)
export const drafts = validatePack(out)
