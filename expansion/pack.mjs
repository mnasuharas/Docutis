import { rare } from './rare.mjs'
import { common } from './common.mjs'
import { more } from './more.mjs'
import { extra } from './extra.mjs'
import { validatePack } from '../sprechstunde/shared/contract.mjs'
import { simulations } from '../sprechstunde/simulations/index.mjs'
import media from '../vergleich-media.js'
import data from '../vergleich-data.js'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

export const added = validatePack([...rare,...common,...more,...extra])
export const combined = validatePack([...simulations,...added])
const ids = 'v11 v24 v21 v36 v27 v33 v09 v15 v07 v05 v23 v02 v39 v06 v04 v17 v50 v48'.split(' ')
const diagnoses = [
 'Mycosis fungoides','Pyoderma gangrenosum','Dermatomyositis','Urticarial vasculitis','Bullous pemphigoid',
 'Granuloma annulare','Alopecia areata','Pityriasis versicolor','Vitiligo','Erythema nodosum',
 'Phytophotodermatitis','Erysipelas','Cutaneous small-vessel vasculitis','Pemphigus vulgaris',
 'Mycobacterium haemophilum','Secondary syphilis','Green nail syndrome','Nail unit melanoma'
]
const read = path => readFileSync(new URL('../'+path,import.meta.url))
const registry = JSON.parse(read('image-registry.json')).records
assert.equal(added.length,18)
assert.equal(new Set(ids).size,18)
export const examples = Object.fromEntries(added.map((d,i)=>{
  assert.equal(d.id,'sim-'+(701+i))
  const m = media.find(m=>m.id===ids[i])
  const r = registry.find(r=>r.path===m.src)
  assert.equal(r.privacyReviewStatus,'approved')
  assert.equal(r.consentStatus,'image-publication-consent')
  assert.ok(r.consentEvidence && r.permittedUses.includes('free-academy'))
  assert.equal(r.license+' '+r.licenseVersion,'CC BY 4.0')
  assert.equal(m.sourceUrl,r.sourceUrl)
  assert.equal(m.licenseUrl,r.licenseUrl)
  assert.equal(createHash('sha256').update(read(m.src)).digest('hex'),r.SHA256)
  const [de,tr,en]=data.photos[m.id].note
  return [d.id,{...m,diagnosis:diagnoses[i],note:{de,tr,en},asset:r.assetId}]
}))
