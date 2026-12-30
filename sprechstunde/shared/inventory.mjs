// Node-only editorial inventory. Never import into a learner page or publish as training data.
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { loadCaseData } from '../../scripts/case.js'
import lesions from '../../lesion-identity.js'

const read = file => readFileSync(new URL('../../' + file, import.meta.url), 'utf8')
const window = {}
for (const file of ['case-index.js', 'image-quarantine.js']) runInNewContext(read(file), { window })
const { isHidden, list } = window.DOCUTIS_QUARANTINE
const reviews = new Map(JSON.parse(read('review-status.json')).assets.filter(a => a.assetType === 'case')
  .map(a => [a.id, a.status]))
const details = new Map(loadCaseData().cases.map(c => [c.id, c]))

const inventory = window.DOCUTIS_CASE_INDEX.cases.map(c => {
  const item = details.get(c.id)
  if (!item || !reviews.has(c.id)) throw Error('Missing registry entry ' + c.id)
  const flags = new Set()
  if (!item.images.length) flags.add('no-media')
  for (const image of item.images) {
    if (isHidden(image.src)) flags.add('hidden')
    if (list.review.includes(image.src)) flags.add('media-review')
    if (!['CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0', 'Public domain', 'Project-owned'].includes(image.license))
      flags.add('license')
    if (image.patientIdentifiable !== false || !image.consentBasis?.trim()) flags.add('privacy')
    if (!image.sourceUrl || image.sourceVerificationStatus !== 'verified') flags.add('provenance')
  }
  return {
    caseId: c.id, lesionId: lesions.idOf(c.id), chunk: c.chunk, category: c.category,
    screening: c.training, method: item.diagnosticGroundTruth?.confirmationMethod ?? null,
    review: reviews.get(c.id), flags: [...flags]
  }
})
if (process.argv.includes('--json')) console.log(JSON.stringify(inventory, null, 2))
else {
  const tally = values => Object.fromEntries(Object.entries(Object.groupBy(values, v => v)).map(([k, v]) => [k, v.length]))
  console.log({
    records: inventory.length, distinctByKnownLinks: new Set(inventory.map(c => c.lesionId)).size,
    screeningOnly: tally(inventory.map(c => c.screening)), review: tally(inventory.map(c => c.review)),
    mediaFlagsByRecord: tally(inventory.flatMap(c => c.flags)), chunks: tally(inventory.map(c => c.chunk))
  })
}
