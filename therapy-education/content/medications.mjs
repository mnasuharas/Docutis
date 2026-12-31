/* Assembles the medication profiles and resolves "@locator" shorthand to the main source of each profile. */
import a from "./medications-a.mjs";
import b from "./medications-b.mjs";
import d from "./medications-c.mjs";
import { REVIEW, VERIFIED } from "./helpers.mjs";
import { sources } from "./sources.mjs";
export const MED_FIELDS = ["mech","forms","dose","apply","duration","response","paed","contra","caution","aeCommon","aeSerious","interactions","preg","lact","renal","hepatic","baseline","monitoring","stop","escalate","counsel","regulatory"];
const fix = (claim, main) => ({ ...claim, refs: claim.refs.map(r => r.source ? r : { ...r, source: main }) });
export const medications = Object.freeze([...a, ...b, ...d].map(m => {
  const out = { ...m, uses: m.uses.map(([condition, status, note]) => ({ condition, status, note: fix(note, m.main) })), verified: VERIFIED, reviewStatus: REVIEW };
  for (const k of MED_FIELDS) if (m[k]) out[k] = fix(m[k], m.main);
  return Object.freeze(out);
}));
export const supplyOf = m => m.supply;
export { sources };
