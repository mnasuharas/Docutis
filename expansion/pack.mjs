import { rare } from './rare.mjs'
import { common } from './common.mjs'
import { more } from './more.mjs'
import { extra } from './extra.mjs'
import { validatePack } from '../sprechstunde/shared/contract.mjs'
import { simulations } from '../sprechstunde/simulations/index.mjs'
import assert from 'node:assert/strict'

export const added = validatePack([...rare,...common,...more,...extra])
export const combined = validatePack([...simulations,...added])
assert.equal(added.length,18)
added.forEach((d,i)=>assert.equal(d.id,'sim-'+(701+i)))
