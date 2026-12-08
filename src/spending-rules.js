'use strict';

const spendingPaths = Object.freeze({
  ecc: 'P‑521',
  pqc: 'SHRINCS',
  hybrid: 'Hybrid',
});

// Retirement applies to the ECC leaf version. Hybrid lives in the PQC leaf version.
function isPathEligible(path, eccRetired) {
  return Object.hasOwn(spendingPaths, path) && !(eccRetired && path === 'ecc');
}
