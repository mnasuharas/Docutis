# Clinician review queue, Guided Dermoscopy 2.2

Status: **open. No item has been decided by a physician.** The queue was prepared with AI assistance from the case records, the publications and their captions. Suggested actions are questions, not findings. Sources and states stand in [PILOT-EVIDENCE-MATRIX.md](PILOT-EVIDENCE-MATRIX.md).

Order: **P1** changes what a learner is told, or source and record disagree. **P2** closes a gap on a card that learners see. **P3** is useful but does not affect scoring now.

To decide an item, a physician looks at the exact image, records name, date and decision in the existing review process, and then the case file is changed. Editing this list changes nothing in the engine.

## P1: decide first

| # | Case | Structure | Question | Why it matters | Current handling |
|---|---|---|---|---|---|
| 1 | case-g27-04 | `lattice-like-pattern`, `irregular-acral-pigmentation` | The authors call the dark upper area a focal lattice-like pattern (panel A, red arrow). The record calls it an eccentric blotch with criss-crossing lines. Is one reading right, or do both apply? | This is the clue that keeps a reader from stopping at the furrow pattern | Both count as present |
| 2 | case-g25-01 | `irregular-globules` | The caption names irregular globules. The record saw a few small dots, too few for a pattern. Which reading holds on this image? | Second suspicious feature of a small lesion | Probable, not scored |
| 3 | case-g26-07 | `micro-hutchinson-sign` | The authors describe pigment reaching the hyponychium as a Hutchinson sign. The record finds the color too faint. Is it skin pigment? If it is visible to the naked eye, micro-Hutchinson is the wrong term. | One of the weightiest nail findings, easily overcalled | Uncertain, not scored |
| 4 | case-g25-05 | `rhomboidal-structures` | The caption describes polygonal structures that involve the follicular openings. The record could not see clear rhomboids. Is this the same structure? | It would be the most specific finding of this case | Uncertain, not scored |
| 5 | case-g25-05 | `perifollicular-gray-dots` | The caption supports a granular brown-gray pattern. Can "probable" become "present"? | Only informative finding that the card set asks about | Probable, not scored |
| 6 | case-g26-06 | `irregular-nail-lines` | Confirm irregular lines, and that the age of the child is shown before the irregularity is interpreted | Adult criteria mislead here | Present |
| 7 | case-m20261224-06 | `blue-white-veil` | The record describes a blue-black part and shiny white areas, never a veil. Is a veil present? | Learners are asked about it, and the answer is neither right nor wrong today | Undocumented |

## P2: gaps on cards that learners see

| # | Case | Structure | Question |
|---|---|---|---|
| 8 | case-g25-02 | `blue-white-veil`, `polymorphous-vessels`, `pseudopods` | Can these be recorded as not visible? The caption names the network only. |
| 9 | case-g25-01 | `pseudopods` | Can this be recorded as not visible? |
| 10 | case-m20261224-06 | `typical-pigment-network`, `atypical-pigment-network`, `pseudopods` | Is any network left, for example in the brown area beside the nodule? |
| 11 | case-g25-05 | `milia-like-cysts`, `comedo-like-openings` | Can these be recorded as not visible? They carry the main benign alternative. |
| 12 | case-g27-04 | `hemorrhagic-structureless-area` | Can this be recorded as not visible? |
| 13 | case-g27-06 | `nail-plate-destruction` | The broken free edge is described on the clinical photograph only. What does the dermoscopic image show? |
| 14 | case-g26-07 | `hemorrhagic-structureless-area` | "Most of the colour" is banded according to the record. Is there blood in the rest? |
| 15 | case-g25-01, case-g25-02 | `typical-pigment-network` | Does any part of the lesion show a regular network next to the atypical one? If not, record it as not visible. |

## P3: useful additions

| # | Case | Point |
|---|---|---|
| 16 | case-g27-05 | Nail folds: the edge of the field is out of focus. Can periungual pigment be judged at all? |
| 17 | case-g27-06 | Red border globules and distal streaks are described by record and caption. Is a separate structure for nail blood globules wanted? |
| 18 | case-m20261224-06 | Shiny white areas: the light mode is unknown. Which term fits, if any? |
| 19 | case-g25-05 | One-sided darker pigment: should this be linked to `asymmetric-follicular-openings`, or does it concern the whole lesion only? |
| 20 | case-g26-06 | Pseudo-Hutchinson sign according to the authors. Worth its own entry in the knowledge base? |

## Corrections proposed for the case files

These files were outside the scope of this work and were not changed.

| Case | Observation |
|---|---|
| case-g26-04 | The publication gives age 54, male, left second finger, and says that no clear trauma was elicited. The record leaves age and sex empty and says that the trauma history is not stored. |
| case-g26-04, case-g25-05, case-g27-04 | The publications state polarized dermoscopy. `polarisation` is not filled in the image data. |
| case-g26-06 | One differential line speaks of "Regular longitudinal lines", while the finding, the interpretation and the source describe irregular lines. |
| case-g25-01 | The irregular globules of the caption are not mentioned anywhere in the record. |
| case-g27-04 | The record does not mention the lattice-like and fibrillar areas named by the authors, nor that the second dermoscopic panel exists. |

## Language review

- The interface addresses the reader formally ("siz", "Sie"). The knowledge base and the questions use "sen" and "du". The feedback messages are now impersonal. **Decision needed:** one form of address for all engine texts.
- Turkish: "blotch", "biberleme", "yıldız patlaması paterni", "güve yeniği kenar".
- German: "Blotch", "Pfefferung", "blaugraue ovaläre Nester" (or "ovoide Nester"), "Verlegte Follikelöffnungen".
