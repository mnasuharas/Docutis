# Writing a visit

`sim-001.mjs` is the reference. Read it completely first, then `format.mjs` (short forms) and `../shared/contract.mjs` (allowed keys and values). A visit is one file with one default export. All text exists in German, Turkish and English.

## What the visit has to do

A resident in year one to three should gain something they can use in clinic the next morning. Every visit has one main thinking error it corrects, and one management problem. Design it for this disease. Do not copy the sequence of sim-001: vary the number and kind of steps, the traps, and whether there is a review visit.

- **History:** 10 to 15 questions as a dermatologist would really ask them. Mostly open wording, no question that contains its own answer. Some questions open only after an answer (`after`). Mark weight honestly: `safety` and `key` need a `why`, others do not. A few questions are deliberately unhelpful (`background`).
- **Contradictions:** where natural, let a later answer contradict an earlier one (`conflicts`).
- **Medicines:** ingredient, strength, form, indication, what was prescribed, what was really done, start, amount, response, side effects. Pack facts are visible once the pack is shown (`from` null), reported facts only after the matching question. If something cannot be found out, say so explicitly.
- **Examination:** separate actions with findings a dermatologist would describe. Include pertinent negatives. Something not examined stays unknown. Never state histology or test results as examination.
- **Tests:** a realistic menu with useful, premature and unnecessary choices. `later` results arrive at the review visit. `none` means it cannot be done here.
- **Steps:** 3 to 6 decisions. 4 to 6 choices each, all plausible to a tired resident. At least one real alternative where the evidence allows it. Use `adjust` when the right answer depends on something the learner failed to ask, examine or order.
- **Review visit:** what happens next, with a new decision that is not a repeat. Scenes may depend on earlier choices. They are fiction, not predictions.
- **Report:** personal value over completeness. `takeaway` is one or two sentences worth remembering. `changes` says which new facts would change the plan. `reconsider` is what an experienced senior would add about their own way of thinking, without inventing a personal story. `detail` is specialist exam level.

## Language

Natural, short, spoken German in the answers, precise clinical German elsewhere. Turkish and English are written fresh, not word for word, with the same facts and the same certainty. No dash as punctuation, no semicolon, no rhetorical pairs such as "nicht nur … sondern auch". Address the learner as "Sie", in Turkish as "siz". Generic drug names only, never a brand, also not in source titles. The same digits must appear in all three languages: if German says "drei", write "üç" and "three", if it says "3", use "3".

Choice labels double as documentation text, so phrase them as an action or a diagnosis. The best choice must not be longer or more careful than the others, and wrong choices must not contain give-away words such as "immer", "sofort alles" or "ohne Untersuchung".

Before the discussion no text may name the diagnosis: opening, history, examination, test labels, prompts of the first visit and medicine rows other than `indication`. See `spoilers` in `checks.mjs`.

## Evidence

- Read the passage in the source before citing it. Locator: section and page. Never cite from memory.
- `guideline`: the source says exactly this. `consensus`: expert consensus or product information of similar standing. `conditional`: applies only under a condition you name. `interpretation`: teaching judgement, may cite a source for the facts in it. `open`: evidence missing or contradictory.
- Doses, contraindications, licensing, monitoring: only from the guideline or the German product information (Fachinformation).
- If guideline and licence differ, say so.
- What you could not settle goes into `gaps` and becomes a question for the reviewing physician. Never call anything clinically reviewed.

Check with the content tests in `completeness.test.mjs`.
