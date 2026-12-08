const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../src/spending-rules.js'), 'utf8');
const isPathEligible = vm.runInNewContext(source + '\nisPathEligible');

test('all three spending paths are eligible before retirement', () => {
  for (const spendingPath of ['ecc', 'pqc', 'hybrid']) {
    assert.equal(isPathEligible(spendingPath, false), true);
  }
});

test('retiring the ECC leaf preserves both post-quantum paths', () => {
  assert.equal(isPathEligible('ecc', true), false);
  assert.equal(isPathEligible('pqc', true), true);
  assert.equal(isPathEligible('hybrid', true), true);
});

test('unknown paths are ineligible', () => {
  assert.equal(isPathEligible('unknown', false), false);
  assert.equal(isPathEligible('toString', false), false);
});
