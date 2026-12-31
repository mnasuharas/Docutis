/* Public interface of the module. See INTEGRATION.md. */
import { content } from "./content/index.mjs";
import { createApi, SCHEMA_VERSION } from "./engine/api.mjs";
const api = createApi(content);
export { SCHEMA_VERSION, api };
export const { getMedication, getConditionTherapy, getTreatmentFailureExercise, getDecisionExercise, getRelevantSafetyChecks, getEvidence, getReviewStatus, getTopic, getComparison, getRelated, startFailureSession, startDecisionSession, search, compare, list } = api;
