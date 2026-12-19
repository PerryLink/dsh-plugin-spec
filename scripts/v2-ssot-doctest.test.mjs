import test from 'node:test';
import assert from 'node:assert/strict';
import { verifySpecDoctestConsistency } from './v2-ssot-doctest.mjs';

test('verifySpecDoctestConsistency catches drift between spec clauses and checker rules', () => {
  const res = verifySpecDoctestConsistency(
    [
      { id: 'R01', level: 'ENTRY', summary: 'exports field', executable: true },
      { id: 'K14', level: 'FLOW', summary: 'waiver expiry', executable: true },
    ],
    ['R01'],
  );
  assert.equal(res.inSync, false);
  assert.deepEqual(res.missingInChecker, ['K14']);
});
