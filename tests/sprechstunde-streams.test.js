// Include nested suites in the repository's tests/*.test.js workflow (Node 24).
'use strict'
require('../sprechstunde/engine/tests/encounter.test.mjs')
require('../sprechstunde/ui/ui.test.mjs')
require('../sprechstunde/simulations/completeness.test.mjs')
require('../sprechstunde/evidence/evidence.test.js')
require('../sprechstunde/common/visits.test.mjs')
require('../sprechstunde/rare/visits.test.mjs')
require('../sprechstunde/primary24/primary24.test.mjs')
require('../sprechstunde/infections24/visits.test.mjs')
require('../sprechstunde/oncology20/visits.test.mjs')
require('../sprechstunde/systemic20/visits.test.mjs')
