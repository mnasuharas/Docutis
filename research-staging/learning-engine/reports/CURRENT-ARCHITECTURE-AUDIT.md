# Current architecture audit

Read-only review of `main` at `b7ef312` (pull request #312, phase 2.2.1). `main` moved to `6f6fc48` (#313, Turkish name of Blickdiagnosen) during the work; that change does not touch the learning modules described here.

## Summary

Docutis already records learning in several places. The parts are sound on their own, but no module can answer "what should I review today" across modules, because dates, chosen diagnoses and confidence are not stored together. The prototype adds that layer and reuses the rest.

## Where learning data lives today

| Store (localStorage) | Written by | Holds | Limits for this project |
| --- | --- | --- | --- |
| `docutis-learning-v2` | `learning-history.js` | Events: reference, hint, impression, attempt, answer; `prior` and `seen` case lists | Best source. No stored selected diagnosis for Focus and Training. No size limit |
| `docutis-weak-spot-v1` | `weak-spot.js` | Totals per case and per pair | No dates per answer, no confidence |
| `docutis-blick-v1` | `blick.js` | Current run, error list | The error list also holds "insufficient" answers |
| `docutis-ac-atlas-revealed-v1` | Atlas | Case ids with a revealed diagnosis | Contact only |
| `docutis-ac-saved-cases-v1` | Academy | Bookmarks | Ids only |
| In Situ keys | `insitu-engine.js`, `insitu-study.js` | Own card boxes and progress | Separate content, separate schedule |

## Module findings

**`learning-history.js`** is the right foundation. It removes the blind flag after a reveal, a hint, a repeat or unknown earlier work, and it stops claiming blindness when storage is damaged. The prototype follows these rules and extends them.

**`weak-spot.js`** orders cases by misses, then unseen, then days. This is a priority list and not a schedule: it has no due date.

**`focus-app.js`** stores the index of the chosen option (`choice`), not the diagnosis. Later it is not possible to say which diagnosis was confused with which. Confidence is `low`, `mid`, `high`.

**`blick.js`** stores the chosen case id (`firstPick`, `finalPick`), which can be resolved to a diagnosis. Confidence is `1`, `2`, `3`.

**Training** keeps no chosen diagnosis in the history, only in the weak-spot totals.

**`insitu-engine.js`** already has a small box system (10 minutes, 1, 3, 7 and 21 days), sure and unsure answers and a confidence interval. It covers In Situ cards only.

**`insitu-study.js`** already offers a backup (`docutis-progress`). It leaves out the learning history, weak spots, Blickdiagnosen, Atlas reveals and bookmarks. A learner who relies on it loses most Academy progress. The prototype recognises this file and says that it does not contain Academy answers.

**`case-index.js`** has no diagnosis label, so the prototype has to load all case chunks. See the integration proposal.

## Same lesion under two case ids

Two pairs were found and checked at the source. Both come from Figure 2 of [Tognetti et al., Life 2024](https://doi.org/10.3390/life14060659).

| Pair | Panels | Shared record |
| --- | --- | --- |
| `case-g26-01`, `case-b20261202-12` | a and b | Same person record, heel, 10 mm, same diagnosis, same frames |
| `case-g26-02`, `case-b20261202-13` | c and d | Same person record, heel, 8 mm, same diagnosis, same frames |

The file hashes differ, because one set was cropped from the archive copy and the other from the publisher's larger image. Production treats them as four independent cases, so the second one can count as a blind first answer after the first was already explained. An automatic comparison of 340 images found no further pair. That comparison can miss strongly different crops, so it is not proof that none exists.

Suggested production fix, outside this task: link the ids or retire one of each pair.

## Smaller observations

- Image file names and case ids can hint at the diagnosis in the address of an image. This is true for Focus today and also for the prototype.
- In dark mode production switches the logo to `academy-pro.svg`, which reads "Docutis PRO". The prototype does the same. It is worth checking that this is intended.

## Reused as is

`academy.css` tokens, brand images, `image-viewer.js`, the case index and chunks, both label dictionaries, case explanations, sources and licences, `learning-history.js` rules, the confidence scales and the 44 px and contrast conventions.
