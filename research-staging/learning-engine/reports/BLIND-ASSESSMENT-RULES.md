# Blind assessment rules

A **blind first answer** is the first answer to a lesion whose diagnosis the learner cannot have learned in Docutis. Only these answers may be shown as unaided performance. Every rule can remove the flag; none can restore it.

## Rules

| Reason | Blind flag is removed when |
| --- | --- |
| `revealed` | The explanation was shown in this module |
| `revealed_elsewhere` | Another module showed it, for example the Atlas |
| `revealed_linked` | It was shown for the same lesion under another case id |
| `hint` | A clue was given |
| `targeted_queue` | The session was filtered by diagnosis, category or pattern |
| `repeat` | The case was answered before |
| `repeat_linked` | The same lesion was answered under another id |
| `unknown_history` | Earlier contact is possible or was not stated |
| `reported_not_blind` | The imported record says it was not blind |
| `storage` | Progress cannot be saved, so later checks would be unreliable |

These do **not** remove the flag: seeing the photograph, giving a first impression without feedback, opening the dermoscopy image of the same lesion, and opening the body site. The last two are recorded as help.

## Before the first answer

The page asks whether the learner has used Docutis before.

- "No, all are new to me": blind answers are possible.
- "Yes, import my history": decided case by case.
- "Yes, or not sure": no answer counts as blind.
- No reply: no answer counts as blind.

## What the learner sees before answering

No diagnosis in the text, the image description, the address bar or the page title. The body site opens only after the first impression. Image file names stay as they are in production and may contain a hint for someone who inspects the page.

## Same lesion, two ids

Linked ids share one review card, one blind check and one place in a queue. Only links with evidence are active.

| Lesion | Ids | Evidence |
| --- | --- | --- |
| `case-g26-01` | `case-g26-01`, `case-b20261202-12` | [Life 2024](https://doi.org/10.3390/life14060659), Figure 2, panels a and b; same recorded age, sex, site, 10 mm size and diagnosis; same frames at a different resolution |
| `case-g26-02` | `case-g26-02`, `case-b20261202-13` | Same article, panels c and d; 8 mm; same frames at a different resolution |

Checked and not linked, because the panels show different lesions: `case-b20261202-14` and `-15`; `case-g25-01` and `-02`; `case-g25-05`, `case-g25-06` and `case-g30-01`.

## Reporting

| Class | Shown as |
| --- | --- |
| First answer, blind | Blind first answers |
| First answer, not blind | Counted separately, never inside the blind figure |
| Later day | Reviews |
| Same day again | Practice, not counted in any percentage |

A percentage appears from 10 answers on, with a plausible range (95 % Wilson interval). Below that the page shows the counts and "few data". "Not enough information" is listed separately and is neither correct nor incorrect.

## Limits

The rules know only what happened in this browser and what the learner states. Work on another device, or having seen the published figure elsewhere, stays invisible. A blind answer is therefore a careful learning signal and not an examination.
