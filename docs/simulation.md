# Simulation guide

## Vault lifecycle

1. **Configure.** Select one or more scripts. Your selection represents the spending paths committed to by the proposed output.
2. **Fund.** The demo puts 1 BTC in the vault and fixes the selected paths.
3. **Retire the ECC leaf.** Either retirement control models the resulting change to eligibility. The two controls represent different routes to the same result.
4. **Spend.** An eligible path consumes the demo balance. An attempted P-521-only spend after retirement is rejected and leaves the balance in place.
5. **Reset.** The simulator returns to its initial configuration with P-521 and SHRINCS selected.

## Scenarios to try

| Vault configuration | Before retirement | After retirement |
| --- | --- | --- |
| P-521 only | Spend with P-521 | No eligible spend |
| P-521 and SHRINCS | Either path can spend | SHRINCS can spend |
| P-521 and hybrid | Either path can spend | Hybrid can spend with both signatures |
| SHRINCS and hybrid | Either path can spend | Either path can spend |

## Scope

The demo assumes each spend attempt provides the signatures required by its selected script. It models eligibility for the proposed output type using in-memory demo balances. Actual signature generation and verification, Merkle proofs, trigger detection, and Bitcoin consensus changes sit outside that model.

See the [original design discussion](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) for the proposal and its rationale.
