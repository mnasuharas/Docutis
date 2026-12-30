const test = require('node:test')
const assert = require('node:assert/strict')

test('seeded benchmark is reproducible and keeps its core properties', async () => {
  const bench = await import('../scripts/facharzt-adaptive-benchmark.mjs')
  const list = bench.jobs(8, 'test')
  const strip = (x) => JSON.stringify(x, (k, v) => (k === 'ms' ? 0 : v))
  const one = bench.runJobs(list.slice(0, 1))
  assert.equal(strip(one), strip(bench.runJobs(list.slice(0, 1))))
  const { all } = bench.group([...one, ...bench.runJobs(list.slice(1))])
  assert.equal(all.v41.learners, 8)
  assert.equal(all.v41.backToBack, 0)
  const rate = (x) => x.n / x.of
  assert.ok(rate(all.v41.transfer) > rate(all.baseline.transfer))
  assert.ok(rate(all.v41.reassessed) > rate(all.v4.reassessed))
  assert.ok(all.v41.checkpoints[180].overdue < all.v4.checkpoints[180].overdue)
  // No planner may look better by asking for more work.
  assert.ok(all.v41.practice <= all.baseline.practice * 1.02)
})
