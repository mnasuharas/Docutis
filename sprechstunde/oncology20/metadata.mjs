// For the integrator: same meaning as `level` and `frequency` in pilot/rotation.mjs (0 foundation, 1 resident, 2 advanced).
// Editorial mix, not prevalence. Never show this to the learner before the discussion.
const rows = {
  'sim-851': [2, 'uncommon'], 'sim-852': [1, 'uncommon'], 'sim-853': [2, 'rare'], 'sim-854': [1, 'uncommon'], 'sim-855': [1, 'uncommon'],
  'sim-856': [1, 'common'], 'sim-857': [2, 'uncommon'], 'sim-858': [2, 'common'], 'sim-859': [0, 'common'], 'sim-860': [1, 'uncommon'],
  'sim-861': [1, 'common'], 'sim-862': [1, 'common'], 'sim-863': [0, 'common'], 'sim-864': [0, 'common'], 'sim-865': [2, 'rare'],
  'sim-866': [2, 'rare'], 'sim-867': [2, 'rare'], 'sim-868': [1, 'common'], 'sim-869': [2, 'rare'], 'sim-870': [2, 'common']
}
export const level = id => rows[id][0]
export const frequency = id => rows[id][1]
// Which part of the brief each visit covers. Groups overlap on purpose.
export const mix = {
  benign: ['sim-856', 'sim-857', 'sim-863', 'sim-864', 'sim-868'],
  deceptive: ['sim-851', 'sim-852', 'sim-853', 'sim-854', 'sim-855', 'sim-858', 'sim-859', 'sim-860', 'sim-862', 'sim-866', 'sim-867', 'sim-869'],
  pathology: ['sim-853', 'sim-855', 'sim-856', 'sim-858', 'sim-865', 'sim-866', 'sim-869', 'sim-870'],
  procedural: ['sim-862', 'sim-863', 'sim-864', 'sim-870'],
  open: ['sim-856', 'sim-865', 'sim-867']
}
