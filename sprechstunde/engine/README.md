# Sprechstunde engine

Pure ES modules. They read no clock, storage or page and hold no clinical content. `index.mjs` exports `replay` and `suggest`.

| Module | Export | Use |
| --- | --- | --- |
| encounter.mjs | `trace`, `replay(draft, events, day)`, `append(draft, events, event, day)` | Replays a visit. `append` adds one event from the page, stamps the commit day and refuses duplicates |
| second-look.mjs | `suggest(pack, state, excludedIds)` | Next visit, chosen by what this one left open. Never shown as a rating |
| strict.mjs | input guards | Bad or stale input throws TypeError and never repeats learner input or case text |

Same draft and same events always give the same state, including the review scene. Case content decides what a choice means (`judge` in the contract), the engine only replays.

The planner, journal and analysis modules of version 1 were never connected to a page and depended on the removed link from a reason to a next skill. They remain in the Git history.
