/* Authoring helpers. Every learner-facing text is a German, Turkish and English triple.
   c(): a source-checked statement. refs = "sourceId@locator; sourceId@locator".
   g(): general dermatological or pharmacological teaching that was NOT compared with a source. It must not contain digits.
   f(): fictional exercise content (age, dates, invented prescription). It is never evidence. */
export const L = (de, tr, en) => ({ de, tr, en });
export const parseRefs = refs => refs.split(";").map(s => s.trim()).filter(Boolean).map(s => {
  const i = s.indexOf("@");
  return { source: s.slice(0, i), locator: s.slice(i + 1) };
});
export const c = (refs, de, tr, en) => ({ basis: "source", refs: parseRefs(refs), de, tr, en });
export const g = (de, tr, en) => ({ basis: "general", refs: [], de, tr, en });
export const f = (de, tr, en) => ({ basis: "fiction", refs: [], de, tr, en });
export const REVIEW = "clinician review required";
export const VERIFIED = "2026-12-31";
/* Arithmetic derived from a sourced value: carries its reference, the derived numbers are ours. */
export const calc = (refs, de, tr, en) => ({ basis: "calculated", refs: parseRefs(refs), de, tr, en });
