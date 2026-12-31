import a from "./conditions-a.mjs";
import b from "./conditions-b.mjs";
import { REVIEW, VERIFIED } from "./helpers.mjs";
export const conditions = Object.freeze([...a, ...b].map(x => Object.freeze({ ...x, verified: VERIFIED, reviewStatus: REVIEW })));
