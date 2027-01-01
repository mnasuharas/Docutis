import { v2Visits } from './index.mjs'

// Explicit batch boundary. Technical validation does not grant clinical approval.
const last = 934
export const readiness = Object.freeze(Object.fromEntries(v2Visits.slice(4).map(d => {
  const complete = Number(d.id.slice(4)) <= last
  return [d.id, Object.freeze({ unfinished: !complete, reconstructed: complete,
    technicallyValidated: complete, readyForPhysicianReview: complete, approved: false })]
})))
export const reviewCandidates = Object.freeze(v2Visits.filter(d => readiness[d.id]?.readyForPhysicianReview))
export const integrationReady = Object.freeze(reviewCandidates.filter(d => readiness[d.id].approved))
