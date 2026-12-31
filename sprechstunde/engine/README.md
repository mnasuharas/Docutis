# Sprechstunde engine

Pure ES modules for the draft sandbox. They read no clock, storage or page and hold no clinical content. index.mjs exports the contract functions replay and suggest. Everything below is optional and imported by path.

| Module | Export | Use |
| --- | --- | --- |
| encounter.mjs | append(draft, events, event, day) | Add one UI event. Stamps the commit day and refuses a duplicate or a reveal that is already due. |
| journal.mjs | decisionHistory(input), inbox(input) | Decisions in calendar order. Results waiting, and results that arrived after the optional day since. |
| planner.mjs | planSession(input) | Next visits and the next day with news. Options: size, excludedIds, revisitGaps. |
| analysis.mjs | revisitPairs, transferLinks, counts | Descriptive views of finished visits. |

input is {pack, visits, day, links?}. visits is the log in opening order, each {id, version, openedOn, events}. links is an optional list of {id, lesion, subject}: equal lesion codes mark the same lesion, subject is a neutral code for mixing or null. Bad or stale input throws TypeError.

## Limits

- Contract v1 records neither a differential nor the day of an early reveal. interpretation is null and early results carry no opening day.
- Drafts have no key. Nothing compares an action with a result, scores a learner or names a bias.
- Item kinds, reasonVisit and rationaleSkills are for the caller. Showing them during a visit could give the case away.
- Revisit gaps of 21, 45 and 90 days are pacing defaults, not a validated schedule.

~~~sh
node --test sprechstunde/engine/tests/*.test.mjs
~~~
