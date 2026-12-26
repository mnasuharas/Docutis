# Diagnosis groups and assessment levels

**Status: draft. No clinician has approved any mapping.** The table for the review is [clinician-review-matrix.en.md](../review/clinician-review-matrix.en.md) ([Turkish](../review/clinician-review-matrix.tr.md), [CSV](../review/clinician-review-matrix.csv)). Its decision fields are empty and a test keeps them empty.

## v0.3: regrouping

| Finding | v0.2 | v0.3 |
| --- | --- | --- |
| Answer groups | 64 | 64 |
| Groups with several recorded labels | 18 | 16 |
| Cases where "Cannot be determined from the image" is accepted | 0 | 61 |

| Change | Groups |
| --- | --- |
| Split | Herpes simplex into eczema herpeticum and localized herpes simplex |
| Split | "Eczema or contact dermatitis" into hand eczema and contact dermatitis |
| Merged | Lentigo without a stated type into benign lentigo |
| Merged | Melanoacanthoma into seborrheic keratosis; the exact name is shown after the answer |

Stored answers keep the old group ids. `taxonomy.current` reads them with the group that replaced theirs.

**Answer lists** follow `data/answer-rules.js`. Two diagnoses that the photograph cannot separate are never offered against each other, in general or for one named case. Standard has 4 answers. Advanced has up to 6, with the closest look-alikes first.

**Limited cases** name a reason: tissue, test, history, view or source. There, leaving the diagnosis open is accepted and not an error. Elsewhere it stays available and is counted apart.

**Product decisions of 26 December 2026** (not a clinical approval): `case-g21-07` is asked as the lentigo maligna spectrum, keeps its source label, says that no tissue result is recorded, and never asks about invasion. `case-e20261225-07` is asked as eczema herpeticum, a clinical diagnosis without a virus test, with its relation to herpes simplex in the data.

**What is left for a physician:** [seven questions](../review/physician-questions.tr.md). One physician is enough. All approval fields are empty.

## Two levels

**Standard** asks for the disease group, as before. **Advanced** adds one optional question after the learner has chosen a group: the specific diagnosis.

- The list depends on the learner's own choice and never on the right answer.
- "Cannot be told from these images" is always offered and is not an error.
- A group appears with at least two specific diagnoses or not at all, because a single one would give the answer away.
- The answer is graded only if the group was right and the record names a diagnosis with a visible basis. Otherwise it reads "not assessed", with the reason.
- The specific answer never moves the review plan. It has its own figure under Progress.

## When a label may be asked for

| Basis | Asked | Example |
| --- | --- | --- |
| Site is visible | Yes | Nail-unit nevus |
| Form is visible | Yes | Superficial basal cell carcinoma |
| Tissue finding | No | In situ or invasive, infiltrative growth |
| History or course | No | Photoallergic contact dermatitis, congenital nevus |
| Source names nothing finer | No | "Cutaneous melanoma" |
| Overlaps, or only a feature | No | Pigmented basal cell carcinoma |
| Evidence too weak | No | Eczema herpeticum, a clinical diagnosis without a virus test |

## The five pairs named in the review

| Pair | Standard | Advanced |
| --- | --- | --- |
| Lentigo maligna, lentigo maligna melanoma | One group | Not asked. Invasion is a tissue finding, and `case-g21-07` has no tissue report on its source page |
| Herpes simplex, eczema herpeticum | Two groups since v0.3 | Not asked further |
| Hyperkeratotic hand eczema, photoallergic contact dermatitis | Two groups since v0.3 | Not asked. The second rests on exposure and a photopatch test |
| Plaque psoriasis, palmoplantar psoriasis | One group | Asked, the site is visible |
| Subungual haemorrhage, subcorneal haematoma | One group | Asked, the site is visible |

## Other points for the reviewer

- Some single-label groups can hardly be recognized from an image alone, for example DRESS, mycobacterial cellulitis and malignant melanocytic matricoma. They are marked priority 1 and accept an open answer.
- Several specific diagnoses rest on one or two cases. That is enough to practise and too few to measure a skill.
