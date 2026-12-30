// Include nested suites in the repository's tests/*.test.js workflow (Node 24).
'use strict'
require('../sprechstunde/engine/tests/encounter.test.mjs')
require('../sprechstunde/engine/tests/journal.test.mjs')
require('../sprechstunde/engine/tests/planner.test.mjs')
require('../sprechstunde/ui/ui.test.mjs')
require('../sprechstunde/simulations/completeness.test.mjs')
require('../sprechstunde/evidence/evidence.test.js')
