# BTC Tripwire

**What happens to a Bitcoin output when one of its spending paths is retired?**

BTC Tripwire is an interactive browser simulator based on the Bitcoin cryptography upgrade design shared by Adam Back on X. Fund a demo vault, simulate the proposed retirement of its P-521-only spending path, and try to spend through each path you configured.

## Try it

Open [`index.html`](index.html) in a browser after downloading the repository. Keep the downloaded folder intact so the page can load its styles and scripts. The simulator requires no wallet, dependencies, or build step.

1. **Configure.** Keep **P-521 only** and **SHRINCS only** selected, then fund the vault with 1 demo BTC.
2. **Trigger.** Choose **Simulate tripwire** or **Simulate soft fork**. Both controls model the retirement of the ECC leaf version in the proposed output type.
3. **Spend.** Try P-521 first, then SHRINCS. Reset and repeat with only P-521 selected to see the vault become unspendable.

## Spending paths

| Path | Leaf version | Required signatures | After ECC leaf retirement |
| --- | --- | --- | --- |
| P-521 only | ECC | P-521 | Spend rejected |
| SHRINCS only | Post-quantum | SHRINCS | Spend eligible |
| Hybrid | Post-quantum | SHRINCS and P-521 | Spend eligible with both signatures |

The proposed output commits to a Merkle tree of scripts. The demo fixes your selected paths at funding to illustrate that commitment. The hybrid can still be used because the proposed retirement applies to the ECC leaf version, while the hybrid lives in the post-quantum leaf version.

The proposed tripwire uses a P-521 point whose private key is unknown. It sets the expectation that the ECC leaf would be disabled if the curve breaks. The authors expect the ecosystem to coordinate an upgrade if the threat becomes severe. The simulator models the resulting spending rules using demo BTC. Its scope is the proposed new output type and spending eligibility. Real signing, Merkle proof verification, and Bitcoin consensus enforcement are outside that scope.

## Project structure

| File | Purpose |
| --- | --- |
| [`index.html`](index.html) | Vault interface, controls, and proposal notes |
| [`assets/base.css`](assets/base.css) | Page layout, typography, and form controls |
| [`assets/vault.css`](assets/vault.css) | Vault, tripwire, and spend result visuals |
| [`src/app.js`](src/app.js) | Funding, retirement, spending, and reset interactions |
| [`src/spending-rules.js`](src/spending-rules.js) | Spending path definitions and eligibility rules |

Further reading is in the [simulation guide](docs/simulation.md). Run the local checks with Node.js using `node --test`.

## Why 548 bytes?

The proposal cites signatures as small as **548 bytes** for the optimized SHRINCS signing path when the signer can reliably manage state.

## Credits and source material

- [Adam Back (@adam3us) on X](https://x.com/adam3us?s=11&t=YB-V7nDpi3o6zrLJIqkbgg) shared the design that inspired this simulator.
- [Design for a Bitcoin cryptography upgrade](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) was published on Delving Bitcoin by Antoine Poinsot on behalf of the collaborating developers.
- [Pieter Wuille’s Tripwire clarification](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/3) explains the purpose of the trigger and the expected role of a coordinated soft fork.
