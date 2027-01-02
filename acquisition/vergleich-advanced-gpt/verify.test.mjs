import { test } from 'node:test';
import assert from 'node:assert/strict';
import { distance, checkRecord } from './verify.mjs';

test('64-bit distance preserves leading zeros and high bits', () => {
  const zero = '0'.repeat(16);
  assert.equal(distance(zero, 'f'.repeat(16)), 64);
  assert.equal(distance(zero, '8000000000000001'), 2);
  assert.equal(distance(zero, zero), 0);
  assert.throws(() => distance('0', zero));
});

test('rejects paths outside inventory and premature release', () => {
  assert.throws(() => checkRecord({id:'001', photo:{path:'../private.png'}}, 0), /path/);
  assert.throws(() => checkRecord({id:'001', photo:{path:'photos/001.png'}, publicationAllowed:true}, 0), /hold/);
});
