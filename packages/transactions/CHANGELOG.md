# Change Log

## 0.105.0

### Minor Changes

- 668a6a7: feat!: support the FeeAsset transaction policy

### Patch Changes

- Updated dependencies [d1f4224]
- Updated dependencies [f2d7a6b]
  - @fuel-ts/utils@0.105.0
  - @fuel-ts/math@0.105.0
  - @fuel-ts/abi-coder@0.105.0
  - @fuel-ts/address@0.105.0
  - @fuel-ts/hasher@0.105.0
  - @fuel-ts/errors@0.105.0

## 0.104.0

### Patch Changes

- c822b1d: Update Fuel-owned dependencies to VM ASM 0.66.4, Fuel Core 0.48.3, Forc 0.72.1, and React/connectors 0.45.0 in examples and templates. The assembler update reuses WASM initialization instead of allocating a module on each initialization request. Refresh the Core schema, panic reasons and local-node gas table, preserve panic error decoding for ABI 1.1 and 1.2, and migrate compiler fixtures to the newer standard library.

  Wait for a successful GraphQL health query before returning a launched local test node, avoiding connection resets while Fuel Core services are still starting.

  Cancel readiness polling and clean up the child process and temporary snapshot when launching a local node fails. Include the exit code and signal when the node exits before becoming ready. Decode packed panic indices for ABI versions 1.2 and later while retaining legacy decoding for earlier ABIs and ABIs without version metadata.

  Preserve startup errors even when process cleanup fails, and let CLI failure hooks finish before reporting failure. Only unexpected exits of a successfully launched node propagate to the CLI; intentional cleanup does not terminate the parent, and signal termination reports a nonzero status.

  Keep parent-process signal handling separate from caller-initiated node cleanup: Ctrl+C and restart signals terminate CLI commands on the first signal, and uncaught exceptions exit unsuccessfully.

  When a local-node launcher exits, stop any remaining processes in its group once, tolerating secondary signal errors, then record the exit. Repeated cleanup after a crash neither retries the signal nor throws a secondary teardown error.

  Raise the SDK's Node.js 20 minimum to 20.18, consistently across published packages, create-fuels and both generated templates, matching the wallet connector dependencies used by the templates. Node.js 22 and 24 remain supported.

  Package the matching WASM executor when building Fuel Core from a Git branch and invalidate generated executor caches when its bytes change, even if the configured branch name remains the same.

  Scope panic error decoding to the reverting program using its receipt's contract ID, preserving the primary contract's identity across call results. Contracts with the same panic index now report their own message and source location. If the program's ABI is unavailable, retain the generic revert reason instead of using another program's panic entry.

  The default local-node snapshot now uses the V7 gas-cost table shipped in the Core 0.48.3 binary. Snapshot gas costs accept either V4 or V7; code that reads `gas_costs.V4` directly must first narrow the variant. Explicit V4 snapshots remain supported; partial V4 overrides retain the SDK’s previous V4 defaults, including nested operations. Empty overrides retain the new V7 defaults. Recompiling Sway with Forc 0.72.1 can change bytecode, gas usage and dynamic-bytes hashes, and older source may need standard-library migrations.

  chore(deps)!: update Fuel-owned dependencies and toolchains

- Updated dependencies [c822b1d]
  - @fuel-ts/utils@0.104.0
  - @fuel-ts/errors@0.104.0
  - @fuel-ts/abi-coder@0.104.0
  - @fuel-ts/address@0.104.0
  - @fuel-ts/hasher@0.104.0
  - @fuel-ts/math@0.104.0

## 0.103.0

### Patch Changes

- @fuel-ts/abi-coder@0.103.0
- @fuel-ts/address@0.103.0
- @fuel-ts/errors@0.103.0
- @fuel-ts/hasher@0.103.0
- @fuel-ts/math@0.103.0
- @fuel-ts/utils@0.103.0

## 0.102.0

### Patch Changes

- c9e0c5a: feat: add support for fuel-core v0.47.1
- Updated dependencies [f4be76c]
  - @fuel-ts/utils@0.102.0
  - @fuel-ts/abi-coder@0.102.0
  - @fuel-ts/address@0.102.0
  - @fuel-ts/hasher@0.102.0
  - @fuel-ts/errors@0.102.0
  - @fuel-ts/math@0.102.0

## 0.101.3

### Patch Changes

- Updated dependencies [4e018a5]
- Updated dependencies [c8b6d0e]
  - @fuel-ts/errors@0.101.3
  - @fuel-ts/abi-coder@0.101.3
  - @fuel-ts/address@0.101.3
  - @fuel-ts/math@0.101.3
  - @fuel-ts/utils@0.101.3
  - @fuel-ts/hasher@0.101.3

## 0.101.2

### Patch Changes

- 8c19d93: chore: support Node 24 - depreciate Node 18
- bfb62ad: feat: implement support for new ABI error codes
- Updated dependencies [8c19d93]
- Updated dependencies [bfb62ad]
  - @fuel-ts/abi-coder@0.101.2
  - @fuel-ts/address@0.101.2
  - @fuel-ts/errors@0.101.2
  - @fuel-ts/hasher@0.101.2
  - @fuel-ts/utils@0.101.2
  - @fuel-ts/math@0.101.2

## 0.101.1

### Patch Changes

- @fuel-ts/abi-coder@0.101.1
- @fuel-ts/address@0.101.1
- @fuel-ts/errors@0.101.1
- @fuel-ts/hasher@0.101.1
- @fuel-ts/math@0.101.1
- @fuel-ts/utils@0.101.1

## 0.101.0

### Patch Changes

- @fuel-ts/abi-coder@0.101.0
- @fuel-ts/address@0.101.0
- @fuel-ts/errors@0.101.0
- @fuel-ts/hasher@0.101.0
- @fuel-ts/math@0.101.0
- @fuel-ts/utils@0.101.0

## 0.100.6

### Patch Changes

- @fuel-ts/abi-coder@0.100.6
- @fuel-ts/address@0.100.6
- @fuel-ts/errors@0.100.6
- @fuel-ts/hasher@0.100.6
- @fuel-ts/math@0.100.6
- @fuel-ts/utils@0.100.6

## 0.100.5

### Patch Changes

- @fuel-ts/abi-coder@0.100.5
- @fuel-ts/address@0.100.5
- @fuel-ts/errors@0.100.5
- @fuel-ts/hasher@0.100.5
- @fuel-ts/math@0.100.5
- @fuel-ts/utils@0.100.5

## 0.100.4

### Patch Changes

- dbed315: chore: upgrade `fuel-core` to `0.43.1`
- Updated dependencies [efcce41]
- Updated dependencies [5a57b97]
- Updated dependencies [f534210]
  - @fuel-ts/errors@0.100.4
  - @fuel-ts/abi-coder@0.100.4
  - @fuel-ts/address@0.100.4
  - @fuel-ts/math@0.100.4
  - @fuel-ts/utils@0.100.4
  - @fuel-ts/hasher@0.100.4

## 0.100.3

### Patch Changes

- @fuel-ts/abi-coder@0.100.3
- @fuel-ts/address@0.100.3
- @fuel-ts/errors@0.100.3
- @fuel-ts/hasher@0.100.3
- @fuel-ts/math@0.100.3
- @fuel-ts/utils@0.100.3

## 0.100.2

### Patch Changes

- Updated dependencies [e909d54]
  - @fuel-ts/errors@0.100.2
  - @fuel-ts/abi-coder@0.100.2
  - @fuel-ts/address@0.100.2
  - @fuel-ts/math@0.100.2
  - @fuel-ts/utils@0.100.2
  - @fuel-ts/hasher@0.100.2

## 0.100.1

### Patch Changes

- @fuel-ts/abi-coder@0.100.1
- @fuel-ts/address@0.100.1
- @fuel-ts/errors@0.100.1
- @fuel-ts/hasher@0.100.1
- @fuel-ts/math@0.100.1
- @fuel-ts/utils@0.100.1

## 0.100.0

### Minor Changes

- f41887f: chore!: upgrade `fuel-core` to `0.41.7`

### Patch Changes

- Updated dependencies [1277ae6]
- Updated dependencies [fc18871]
- Updated dependencies [6eb113c]
- Updated dependencies [f41887f]
- Updated dependencies [194e31f]
  - @fuel-ts/utils@0.100.0
  - @fuel-ts/hasher@0.100.0
  - @fuel-ts/abi-coder@0.100.0
  - @fuel-ts/address@0.100.0
  - @fuel-ts/errors@0.100.0
  - @fuel-ts/math@0.100.0

## 0.99.0

### Patch Changes

- 56adcc5: chore: fix version resolutions
- Updated dependencies [86b8e94]
- Updated dependencies [69e1ba8]
- Updated dependencies [d1825c9]
- Updated dependencies [56adcc5]
- Updated dependencies [b3bb765]
  - @fuel-ts/address@0.99.0
  - @fuel-ts/abi-coder@0.99.0
  - @fuel-ts/utils@0.99.0
  - @fuel-ts/errors@0.99.0
  - @fuel-ts/math@0.99.0
  - @fuel-ts/hasher@0.99.0

## 0.98.0

### Minor Changes

- 254bf53: chore!: remove receipts deprecated properties
- f132203: chore!: remove receipt coders

### Patch Changes

- 12e801e: chore: dependency pinning and auditing
- 0b4c3ab: chore!: redistributed the `@fuel-ts/interfaces` package
- Updated dependencies [12e801e]
- Updated dependencies [a7eb9b6]
- Updated dependencies [4ccc628]
- Updated dependencies [08a31d8]
- Updated dependencies [0b4c3ab]
  - @fuel-ts/abi-coder@0.98.0
  - @fuel-ts/address@0.98.0
  - @fuel-ts/hasher@0.98.0
  - @fuel-ts/utils@0.98.0
  - @fuel-ts/math@0.98.0
  - @fuel-ts/errors@0.98.0

## 0.97.2

### Patch Changes

- Updated dependencies [0970bc4]
- Updated dependencies [896bf5b]
- Updated dependencies [ebe5ecd]
  - @fuel-ts/utils@0.97.2
  - @fuel-ts/abi-coder@0.97.2
  - @fuel-ts/address@0.97.2
  - @fuel-ts/hasher@0.97.2
  - @fuel-ts/errors@0.97.2
  - @fuel-ts/math@0.97.2
  - @fuel-ts/interfaces@0.97.2

## 0.97.1

### Patch Changes

- Updated dependencies [c904a98]
- Updated dependencies [27e8808]
  - @fuel-ts/abi-coder@0.97.1
  - @fuel-ts/address@0.97.1
  - @fuel-ts/math@0.97.1
  - @fuel-ts/interfaces@0.97.1
  - @fuel-ts/errors@0.97.1
  - @fuel-ts/utils@0.97.1
  - @fuel-ts/hasher@0.97.1

## 0.97.0

### Patch Changes

- 1226ac3: chore: fix receipts properties and deprecate incorrect ones
- Updated dependencies [9dba357]
  - @fuel-ts/errors@0.97.0
  - @fuel-ts/utils@0.97.0
  - @fuel-ts/abi-coder@0.97.0
  - @fuel-ts/address@0.97.0
  - @fuel-ts/math@0.97.0
  - @fuel-ts/hasher@0.97.0
  - @fuel-ts/interfaces@0.97.0

## 0.96.1

### Patch Changes

- Updated dependencies [4ae041e]
- Updated dependencies [bdfd009]
- Updated dependencies [987aed3]
  - @fuel-ts/address@0.96.1
  - @fuel-ts/math@0.96.1
  - @fuel-ts/errors@0.96.1
  - @fuel-ts/utils@0.96.1
  - @fuel-ts/abi-coder@0.96.1
  - @fuel-ts/hasher@0.96.1
  - @fuel-ts/interfaces@0.96.1

## 0.96.0

### Patch Changes

- Updated dependencies [5bf6621]
  - @fuel-ts/address@0.96.0
  - @fuel-ts/abi-coder@0.96.0
  - @fuel-ts/errors@0.96.0
  - @fuel-ts/hasher@0.96.0
  - @fuel-ts/interfaces@0.96.0
  - @fuel-ts/math@0.96.0
  - @fuel-ts/utils@0.96.0

## 0.95.0

### Patch Changes

- Updated dependencies [b733e81]
- Updated dependencies [bf14023]
- Updated dependencies [f7afa04]
  - @fuel-ts/math@0.95.0
  - @fuel-ts/address@0.95.0
  - @fuel-ts/interfaces@0.95.0
  - @fuel-ts/errors@0.95.0
  - @fuel-ts/utils@0.95.0
  - @fuel-ts/abi-coder@0.95.0
  - @fuel-ts/hasher@0.95.0

## 0.94.9

### Patch Changes

- @fuel-ts/errors@0.94.9
- @fuel-ts/utils@0.94.9
- @fuel-ts/abi-coder@0.94.9
- @fuel-ts/address@0.94.9
- @fuel-ts/math@0.94.9
- @fuel-ts/hasher@0.94.9
- @fuel-ts/interfaces@0.94.9

## 0.94.8

### Patch Changes

- @fuel-ts/abi-coder@0.94.8
- @fuel-ts/address@0.94.8
- @fuel-ts/errors@0.94.8
- @fuel-ts/hasher@0.94.8
- @fuel-ts/interfaces@0.94.8
- @fuel-ts/math@0.94.8
- @fuel-ts/utils@0.94.8

## 0.94.7

### Patch Changes

- 80df900: chore: fix exported types
- 3668a26: fix: add missing receipts properties
- Updated dependencies [48db506]
- Updated dependencies [80df900]
- Updated dependencies [600b781]
  - @fuel-ts/abi-coder@0.94.7
  - @fuel-ts/interfaces@0.94.7
  - @fuel-ts/address@0.94.7
  - @fuel-ts/errors@0.94.7
  - @fuel-ts/hasher@0.94.7
  - @fuel-ts/utils@0.94.7
  - @fuel-ts/math@0.94.7

## 0.94.6

### Patch Changes

- 99d39e9: feat: introduce upload and upgrade transaction request
- Updated dependencies [a9f31ca]
- Updated dependencies [9719c1b]
- Updated dependencies [aef7282]
  - @fuel-ts/abi-coder@0.94.6
  - @fuel-ts/address@0.94.6
  - @fuel-ts/hasher@0.94.6
  - @fuel-ts/errors@0.94.6
  - @fuel-ts/math@0.94.6
  - @fuel-ts/utils@0.94.6
  - @fuel-ts/interfaces@0.94.6

## 0.94.5

### Patch Changes

- 37eab14: chore: deprecate all receipt coders
  - @fuel-ts/errors@0.94.5
  - @fuel-ts/utils@0.94.5
  - @fuel-ts/abi-coder@0.94.5
  - @fuel-ts/address@0.94.5
  - @fuel-ts/math@0.94.5
  - @fuel-ts/hasher@0.94.5
  - @fuel-ts/interfaces@0.94.5

## 0.94.4

### Patch Changes

- Updated dependencies [a059ea1]
- Updated dependencies [482bbf0]
  - @fuel-ts/errors@0.94.4
  - @fuel-ts/utils@0.94.4
  - @fuel-ts/abi-coder@0.94.4
  - @fuel-ts/address@0.94.4
  - @fuel-ts/math@0.94.4
  - @fuel-ts/hasher@0.94.4
  - @fuel-ts/interfaces@0.94.4

## 0.94.3

### Patch Changes

- a36626a: feat: added support for unknown txn types
- e286557: fix: `UtxoIdCoder` output index to be `u16`
- Updated dependencies [2b45e8d]
  - @fuel-ts/abi-coder@0.94.3
  - @fuel-ts/errors@0.94.3
  - @fuel-ts/utils@0.94.3
  - @fuel-ts/address@0.94.3
  - @fuel-ts/math@0.94.3
  - @fuel-ts/hasher@0.94.3
  - @fuel-ts/interfaces@0.94.3

## 0.94.2

### Patch Changes

- Updated dependencies [01e2f0e]
- Updated dependencies [986a247]
  - @fuel-ts/utils@0.94.2
  - @fuel-ts/abi-coder@0.94.2
  - @fuel-ts/address@0.94.2
  - @fuel-ts/hasher@0.94.2
  - @fuel-ts/errors@0.94.2
  - @fuel-ts/math@0.94.2
  - @fuel-ts/interfaces@0.94.2

## 0.94.1

### Patch Changes

- Updated dependencies [9bba305]
  - @fuel-ts/utils@0.94.1
  - @fuel-ts/abi-coder@0.94.1
  - @fuel-ts/address@0.94.1
  - @fuel-ts/hasher@0.94.1
  - @fuel-ts/errors@0.94.1
  - @fuel-ts/interfaces@0.94.1
  - @fuel-ts/math@0.94.1

## 0.94.0

### Minor Changes

- 03ac550: feat!: `fuel-core@0.32.1` and large contract deployments

### Patch Changes

- 84dfdc5: chore: implement a helper createAssetId function
- 1e93dac: chore: add missing reasons to `PANIC_REASONS` constant
- Updated dependencies [d875416]
- Updated dependencies [0110fd8]
- Updated dependencies [4c653d0]
- Updated dependencies [95e7108]
- Updated dependencies [751d638]
- Updated dependencies [1d2abd7]
- Updated dependencies [a056da3]
- Updated dependencies [9c07b00]
- Updated dependencies [03ac550]
  - @fuel-ts/abi-coder@0.94.0
  - @fuel-ts/errors@0.94.0
  - @fuel-ts/utils@0.94.0
  - @fuel-ts/address@0.94.0
  - @fuel-ts/math@0.94.0
  - @fuel-ts/hasher@0.94.0
  - @fuel-ts/interfaces@0.94.0

## 0.93.0

### Minor Changes

- f3453b9: feat!: deploy contract validation

### Patch Changes

- Updated dependencies [d4c4e55]
- Updated dependencies [f3453b9]
  - @fuel-ts/interfaces@0.93.0
  - @fuel-ts/errors@0.93.0
  - @fuel-ts/utils@0.93.0
  - @fuel-ts/abi-coder@0.93.0
  - @fuel-ts/address@0.93.0
  - @fuel-ts/hasher@0.93.0
  - @fuel-ts/math@0.93.0

## 0.92.1

### Patch Changes

- @fuel-ts/abi-coder@0.92.1
- @fuel-ts/address@0.92.1
- @fuel-ts/errors@0.92.1
- @fuel-ts/hasher@0.92.1
- @fuel-ts/interfaces@0.92.1
- @fuel-ts/math@0.92.1
- @fuel-ts/utils@0.92.1

## 0.92.0

### Patch Changes

- @fuel-ts/errors@0.92.0
- @fuel-ts/utils@0.92.0
- @fuel-ts/abi-coder@0.92.0
- @fuel-ts/address@0.92.0
- @fuel-ts/hasher@0.92.0
- @fuel-ts/math@0.92.0
- @fuel-ts/interfaces@0.92.0

## 0.91.0

### Patch Changes

- a9ece17: build: add support for latest node versions
- Updated dependencies [a9ece17]
- Updated dependencies [eec0806]
- Updated dependencies [3be2251]
- Updated dependencies [dddde62]
- Updated dependencies [6d63732]
  - @fuel-ts/interfaces@0.91.0
  - @fuel-ts/abi-coder@0.91.0
  - @fuel-ts/address@0.91.0
  - @fuel-ts/errors@0.91.0
  - @fuel-ts/hasher@0.91.0
  - @fuel-ts/utils@0.91.0
  - @fuel-ts/math@0.91.0

## 0.90.0

### Patch Changes

- Updated dependencies [bb5a123]
- Updated dependencies [1b9fb19]
- Updated dependencies [1beab0e]
- Updated dependencies [439d0dc]
- Updated dependencies [436f040]
- Updated dependencies [be92daf]
  - @fuel-ts/utils@0.90.0
  - @fuel-ts/abi-coder@0.90.0
  - @fuel-ts/address@0.90.0
  - @fuel-ts/hasher@0.90.0
  - @fuel-ts/errors@0.90.0
  - @fuel-ts/math@0.90.0
  - @fuel-ts/interfaces@0.90.0

## 0.89.2

### Patch Changes

- @fuel-ts/abi-coder@0.89.2
- @fuel-ts/address@0.89.2
- @fuel-ts/errors@0.89.2
- @fuel-ts/hasher@0.89.2
- @fuel-ts/interfaces@0.89.2
- @fuel-ts/math@0.89.2
- @fuel-ts/utils@0.89.2

## 0.89.1

### Patch Changes

- Updated dependencies [eb6460b]
  - @fuel-ts/utils@0.89.1
  - @fuel-ts/errors@0.89.1
  - @fuel-ts/abi-coder@0.89.1
  - @fuel-ts/address@0.89.1
  - @fuel-ts/hasher@0.89.1
  - @fuel-ts/math@0.89.1
  - @fuel-ts/interfaces@0.89.1

## 0.89.0

### Patch Changes

- 685829b: fix: use `V1` encode for `Upgrade` and `Upload` transaction coders
- Updated dependencies [5a6ca46]
- Updated dependencies [67afa32]
- Updated dependencies [f83502e]
- Updated dependencies [af3c143]
- Updated dependencies [83bbb7f]
- Updated dependencies [f76aa57]
  - @fuel-ts/utils@0.89.0
  - @fuel-ts/abi-coder@0.89.0
  - @fuel-ts/address@0.89.0
  - @fuel-ts/hasher@0.89.0
  - @fuel-ts/errors@0.89.0
  - @fuel-ts/math@0.89.0
  - @fuel-ts/interfaces@0.89.0

## 0.88.1

### Patch Changes

- Updated dependencies [64b90a9]
  - @fuel-ts/abi-coder@0.88.1
  - @fuel-ts/address@0.88.1
  - @fuel-ts/errors@0.88.1
  - @fuel-ts/hasher@0.88.1
  - @fuel-ts/interfaces@0.88.1
  - @fuel-ts/math@0.88.1
  - @fuel-ts/utils@0.88.1

## 0.88.0

### Patch Changes

- Updated dependencies [60337b5]
- Updated dependencies [0b8e1a8]
  - @fuel-ts/abi-coder@0.88.0
  - @fuel-ts/address@0.88.0
  - @fuel-ts/errors@0.88.0
  - @fuel-ts/hasher@0.88.0
  - @fuel-ts/interfaces@0.88.0
  - @fuel-ts/math@0.88.0
  - @fuel-ts/utils@0.88.0

## 0.87.0

### Patch Changes

- Updated dependencies [0da455a]
  - @fuel-ts/abi-coder@0.87.0
  - @fuel-ts/address@0.87.0
  - @fuel-ts/errors@0.87.0
  - @fuel-ts/hasher@0.87.0
  - @fuel-ts/interfaces@0.87.0
  - @fuel-ts/math@0.87.0
  - @fuel-ts/utils@0.87.0

## 0.86.0

### Patch Changes

- 64e9659: feat!: upgrade `forc@0.58.0` and remove `V0` encoding
- Updated dependencies [316c757]
- Updated dependencies [16196b6]
- Updated dependencies [0651a5f]
- Updated dependencies [64e9659]
  - @fuel-ts/utils@0.86.0
  - @fuel-ts/errors@0.86.0
  - @fuel-ts/abi-coder@0.86.0
  - @fuel-ts/address@0.86.0
  - @fuel-ts/hasher@0.86.0
  - @fuel-ts/math@0.86.0
  - @fuel-ts/interfaces@0.86.0

## 0.85.0

### Patch Changes

- Updated dependencies [f7eacb4]
  - @fuel-ts/errors@0.85.0
  - @fuel-ts/abi-coder@0.85.0
  - @fuel-ts/address@0.85.0
  - @fuel-ts/math@0.85.0
  - @fuel-ts/utils@0.85.0
  - @fuel-ts/hasher@0.85.0
  - @fuel-ts/interfaces@0.85.0

## 0.84.0

### Minor Changes

- 2990edb: chore!: upgrade `fuel-core` to `0.26.0`

### Patch Changes

- Updated dependencies [2990edb]
  - @fuel-ts/utils@0.84.0
  - @fuel-ts/errors@0.84.0
  - @fuel-ts/abi-coder@0.84.0
  - @fuel-ts/address@0.84.0
  - @fuel-ts/hasher@0.84.0
  - @fuel-ts/math@0.84.0
  - @fuel-ts/interfaces@0.84.0

## 0.83.0

### Minor Changes

- 9c3c094: chore!: upgrade `fuel-core` to `0.24.3`

### Patch Changes

- Updated dependencies [3d2e5c4]
- Updated dependencies [29f46ef]
- Updated dependencies [9c3c094]
- Updated dependencies [b026feb]
- Updated dependencies [0d75266]
  - @fuel-ts/abi-coder@0.83.0
  - @fuel-ts/utils@0.83.0
  - @fuel-ts/interfaces@0.83.0
  - @fuel-ts/errors@0.83.0
  - @fuel-ts/address@0.83.0
  - @fuel-ts/hasher@0.83.0
  - @fuel-ts/math@0.83.0

## 0.82.0

### Patch Changes

- Updated dependencies [1c8d8bf]
  - @fuel-ts/abi-coder@0.82.0
  - @fuel-ts/address@0.82.0
  - @fuel-ts/errors@0.82.0
  - @fuel-ts/hasher@0.82.0
  - @fuel-ts/interfaces@0.82.0
  - @fuel-ts/math@0.82.0
  - @fuel-ts/utils@0.82.0

## 0.81.0

### Patch Changes

- Updated dependencies [37743e8]
- Updated dependencies [124099b]
  - @fuel-ts/abi-coder@0.81.0
  - @fuel-ts/address@0.81.0
  - @fuel-ts/errors@0.81.0
  - @fuel-ts/hasher@0.81.0
  - @fuel-ts/utils@0.81.0
  - @fuel-ts/math@0.81.0
  - @fuel-ts/interfaces@0.81.0

## 0.80.0

### Minor Changes

- 29d5303: docs!: fix wrong info at variable outputs page
- 29d5303: chore!: enhance TX error handling and message formatting

### Patch Changes

- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
  - @fuel-ts/abi-coder@0.80.0
  - @fuel-ts/errors@0.80.0
  - @fuel-ts/address@0.80.0
  - @fuel-ts/math@0.80.0
  - @fuel-ts/utils@0.80.0
  - @fuel-ts/hasher@0.80.0
  - @fuel-ts/interfaces@0.80.0

## 0.79.0

### Patch Changes

- Updated dependencies [3ebb9bcd]
  - @fuel-ts/abi-coder@0.79.0
  - @fuel-ts/interfaces@0.79.0
  - @fuel-ts/address@0.79.0
  - @fuel-ts/hasher@0.79.0
  - @fuel-ts/utils@0.79.0
  - @fuel-ts/errors@0.79.0
  - @fuel-ts/math@0.79.0

## 0.78.0

### Patch Changes

- @fuel-ts/abi-coder@0.78.0
- @fuel-ts/address@0.78.0
- @fuel-ts/errors@0.78.0
- @fuel-ts/hasher@0.78.0
- @fuel-ts/math@0.78.0
- @fuel-ts/utils@0.78.0
- @fuel-ts/interfaces@0.78.0

## 0.77.0

### Patch Changes

- Migrate implementations of `sha256`, `keccak` and `scrypt` to `@noble/hashes`, by [@danielbate](https://github.com/danielbate) (See [#1786](https://github.com/FuelLabs/fuels-ts/pull/1786))

## 0.76.0

## 0.75.0

### Patch Changes

- 🐞 Fixed encoding/decoding of specific parts of a transaction and its inputs, by [@jasmcaus](https://github.com/jasmcaus) (See [#1783](https://github.com/FuelLabs/fuels-ts/pull/1783))
- Use interal utilities for arrayify, hexlify, concat and BytesLike, by [@danielbate](https://github.com/danielbate) (See [#1775](https://github.com/FuelLabs/fuels-ts/pull/1775))

## 0.74.0

## 0.73.0

### Patch Changes

- Upgrading `forc` to `0.49.2`, by [@arboleya](https://github.com/arboleya) (See [#1707](https://github.com/FuelLabs/fuels-ts/pull/1707))

## 0.72.0

### Minor Changes

- update deposit and withdraw doc page, by [@arboleya](https://github.com/arboleya) (See [#1495](https://github.com/FuelLabs/fuels-ts/pull/1495))

## 0.71.1

## 0.71.0

### Minor Changes

- remove hacky solution to get right witness offset, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- Add `pnpm create fuels` CLI tool, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- add support for TX policies, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- update Mint transaction to conform with fuel-core 0.21, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))

## 0.70.1

## 0.70.0

### Minor Changes

- remove hacky solution to get right witness offset, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1494](https://github.com/FuelLabs/fuels-ts/pull/1494))
- Add `pnpm create fuels` CLI tool, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1565](https://github.com/FuelLabs/fuels-ts/pull/1565))
- add support for TX policies, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1437](https://github.com/FuelLabs/fuels-ts/pull/1437))
- update Mint transaction to conform with fuel-core 0.21, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1503](https://github.com/FuelLabs/fuels-ts/pull/1503))

## 0.69.1

## 0.69.0

## 0.68.0

## 0.67.0

## 0.66.1

### Patch Changes

- Adjusting package manager configs, by [@arboleya](https://github.com/arboleya) (See [#1415](https://github.com/FuelLabs/fuels-ts/pull/1415))

## 0.66.0

## 0.65.0

## 0.64.1

## 0.64.0

## 0.63.0

### Patch Changes

- refactor: purge usage of `arrayify` from ethers v5 in favor of `getBytes` from ethers v6, by [@danielbate](https://github.com/danielbate) (See [#1255](https://github.com/FuelLabs/fuels-ts/pull/1255))

## 0.62.0

## 0.61.0

## 0.60.0

### Minor Changes

- purging constant MAX_GAS_PER_TX, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1272](https://github.com/FuelLabs/fuels-ts/pull/1272))

## 0.59.0

### Minor Changes

- using `FuelError` instead of `@ethersproject/logger`, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1278](https://github.com/FuelLabs/fuels-ts/pull/1278))

## 0.58.0

### Minor Changes

- using FuelError across all packages, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1230](https://github.com/FuelLabs/fuels-ts/pull/1230))
- purging GAS_PRICE_FACTOR and GAS_PER_BYTE constants, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1271](https://github.com/FuelLabs/fuels-ts/pull/1271))

## 0.57.0

## 0.56.1

## 0.56.0

## 0.55.0

## 0.54.1

## 0.54.0

## 0.53.0

### Patch Changes

- 🐞 fix: MAX_GAS_PER_TX constant value to 10_000_000, by [@LuizAsFight](https://github.com/LuizAsFight) (See [#1213](https://github.com/FuelLabs/fuels-ts/pull/1213))

## 0.52.0

## 0.51.0

### Minor Changes

- upgrade fuel-core to 0.20.3, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1112](https://github.com/FuelLabs/fuels-ts/pull/1112))

## 0.50.0

## 0.49.1

## 0.49.0

## 0.48.2

## 0.48.1

## 0.48.0

## 0.47.0

## 0.46.0

### Minor Changes

- Update fuel core version to 0.19.0, by [@danielbate](https://github.com/danielbate) (See [#1085](https://github.com/FuelLabs/fuels-ts/pull/1085))

### Patch Changes

- Removing `publishConfigs`, using `.dts` files with declaration maps (`.dts.map`), by [@arboleya](https://github.com/arboleya) (See [#1055](https://github.com/FuelLabs/fuels-ts/pull/1055))
- 🐞 Fix decode message for fuel-core 0.18.3, by [@luizstacio](https://github.com/luizstacio) (See [#1090](https://github.com/FuelLabs/fuels-ts/pull/1090))

## 0.45.0

### Minor Changes

- Upgrade to fuel-core 0.18.1 and forc 0.40.1, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#986](https://github.com/FuelLabs/fuels-ts/pull/986))

### Patch Changes

- 🐞 fix: add messageId to input message decoder, by [@LuizAsFight](https://github.com/LuizAsFight) (See [#1066](https://github.com/FuelLabs/fuels-ts/pull/1066))

## 0.44.2

## 0.44.1

### Patch Changes

- 🐞 Fixing type's configs for multi-entry packages, by [@arboleya](https://github.com/arboleya) (See [#1035](https://github.com/FuelLabs/fuels-ts/pull/1035))

## 0.44.0

### Minor Changes

- Revamping all packages configs, enabling local installation, by [@arboleya](https://github.com/arboleya) (See [#984](https://github.com/FuelLabs/fuels-ts/pull/984))

### Patch Changes

- Increase supported predicate length in transactions, by [@danielbate](https://github.com/danielbate) (See [#1033](https://github.com/FuelLabs/fuels-ts/pull/1033))

## 0.43.1

## 0.43.0

### Patch Changes

- Updated dependencies [[`7d9017d0`](https://github.com/FuelLabs/fuels-ts/commit/7d9017d03d602e6fb32c16f41b503afecfa0f901)]:
  - @fuel-ts/abi-coder@0.43.0
  - @fuel-ts/address@0.43.0
  - @fuel-ts/math@0.43.0

## 0.42.0

### Patch Changes

- Updated dependencies [[`41da3655`](https://github.com/FuelLabs/fuels-ts/commit/41da3655d8a6b7a4633e0fdd3f35622ed24bbd90), [`eda13d72`](https://github.com/FuelLabs/fuels-ts/commit/eda13d72c32f72652a34f926c4b9cf42ac36556c)]:
  - @fuel-ts/abi-coder@0.42.0
  - @fuel-ts/address@0.42.0
  - @fuel-ts/math@0.42.0

## 0.41.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.41.0
  - @fuel-ts/address@0.41.0
  - @fuel-ts/math@0.41.0

## 0.40.0

### Patch Changes

- Updated dependencies [[`4321ac1b`](https://github.com/FuelLabs/fuels-ts/commit/4321ac1beacce0ed2e342942ef4a3997c1d34d10), [`d0eb7a39`](https://github.com/FuelLabs/fuels-ts/commit/d0eb7a39d2d5cd59cc45fede3826a327f158d5ea)]:
  - @fuel-ts/abi-coder@0.40.0
  - @fuel-ts/address@0.40.0
  - @fuel-ts/math@0.40.0

## 0.39.1

### Patch Changes

- Updated dependencies [[`e31f2f57`](https://github.com/FuelLabs/fuels-ts/commit/e31f2f574b5d2e334b0c55360cdc1bb273d4ac47)]:
  - @fuel-ts/address@0.39.1
  - @fuel-ts/abi-coder@0.39.1
  - @fuel-ts/math@0.39.1

## 0.39.0

### Patch Changes

- Updated dependencies [[`63c906b2`](https://github.com/FuelLabs/fuels-ts/commit/63c906b25e9cdb65e52c5d77fb85f118400fc545), [`a8d27dc7`](https://github.com/FuelLabs/fuels-ts/commit/a8d27dc749b4c443fd0714da12b7a75ab56da6d7)]:
  - @fuel-ts/abi-coder@0.39.0
  - @fuel-ts/address@0.39.0
  - @fuel-ts/math@0.39.0

## 0.38.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.38.1
  - @fuel-ts/address@0.38.1
  - @fuel-ts/math@0.38.1

## 0.38.0

### Patch Changes

- [#833](https://github.com/FuelLabs/fuels-ts/pull/833) [`0873a883`](https://github.com/FuelLabs/fuels-ts/commit/0873a883d366a4efc6653a9c30079bb713769290) Thanks [@camsjams](https://github.com/camsjams)! - Update revert decoding to find reason

- Updated dependencies []:
  - @fuel-ts/address@0.38.0
  - @fuel-ts/abi-coder@0.38.0
  - @fuel-ts/math@0.38.0

## 0.37.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.37.1
  - @fuel-ts/address@0.37.1
  - @fuel-ts/math@0.37.1

## 0.37.0

### Minor Changes

- [#852](https://github.com/FuelLabs/fuels-ts/pull/852) [`deeb2d9c`](https://github.com/FuelLabs/fuels-ts/commit/deeb2d9ca304e43e36ef0db5e7b46c14f2f4e8f3) Thanks [@arboleya](https://github.com/arboleya)! - Adding multi-type resolution support [also] for legacy projects

### Patch Changes

- Updated dependencies [[`deeb2d9c`](https://github.com/FuelLabs/fuels-ts/commit/deeb2d9ca304e43e36ef0db5e7b46c14f2f4e8f3)]:
  - @fuel-ts/math@0.37.0
  - @fuel-ts/abi-coder@0.37.0
  - @fuel-ts/address@0.37.0

## 0.36.0

### Minor Changes

- [#820](https://github.com/FuelLabs/fuels-ts/pull/820) [`3cb39443`](https://github.com/FuelLabs/fuels-ts/commit/3cb394431a63f5294edf7e33207214eabf439ef5) Thanks [@Dhaiwat10](https://github.com/Dhaiwat10)! - The `@fuel-ts/constants` package has now been deleted. ALl constants have now been moved to `<package_name>/configs` for the respective package. They are all also exported by the umbrella `fuels` package.

### Patch Changes

- [#844](https://github.com/FuelLabs/fuels-ts/pull/844) [`1de9693a`](https://github.com/FuelLabs/fuels-ts/commit/1de9693a059501243bfa7b826231fd0fff10abcd) Thanks [@arboleya](https://github.com/arboleya)! - Adding missing `tsup` settings for individual `configs` entry points

- Updated dependencies [[`1613399e`](https://github.com/FuelLabs/fuels-ts/commit/1613399e97fc3ce63cdefa00ccff938e10f9fb9a), [`3cb39443`](https://github.com/FuelLabs/fuels-ts/commit/3cb394431a63f5294edf7e33207214eabf439ef5), [`dd7b1cab`](https://github.com/FuelLabs/fuels-ts/commit/dd7b1cab0e7c4a5234383ce6fc34f041ee6d03a9), [`1de9693a`](https://github.com/FuelLabs/fuels-ts/commit/1de9693a059501243bfa7b826231fd0fff10abcd)]:
  - @fuel-ts/abi-coder@0.36.0
  - @fuel-ts/address@0.36.0
  - @fuel-ts/math@0.36.0

## 0.35.0

### Patch Changes

- [#819](https://github.com/FuelLabs/fuels-ts/pull/819) [`f4e1028a`](https://github.com/FuelLabs/fuels-ts/commit/f4e1028acd5a583d12662dd07ca0d17084a35be2) Thanks [@arboleya](https://github.com/arboleya)! - Adjusting export fields for all packages

- Updated dependencies [[`f4e1028a`](https://github.com/FuelLabs/fuels-ts/commit/f4e1028acd5a583d12662dd07ca0d17084a35be2)]:
  - @fuel-ts/abi-coder@0.35.0
  - @fuel-ts/constants@0.35.0
  - @fuel-ts/math@0.35.0

## 0.34.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.34.1
  - @fuel-ts/constants@0.34.1
  - @fuel-ts/math@0.34.1

## 0.34.0

### Patch Changes

- Updated dependencies [[`c7cb8ac2`](https://github.com/FuelLabs/fuels-ts/commit/c7cb8ac2e268b860a41d29927814c24339f8514a)]:
  - @fuel-ts/abi-coder@0.34.0
  - @fuel-ts/constants@0.34.0
  - @fuel-ts/math@0.34.0

## 0.33.0

### Patch Changes

- Updated dependencies [[`5ba6ade0`](https://github.com/FuelLabs/fuels-ts/commit/5ba6ade0c5176e97a0f9f9b16835f8dd37408313)]:
  - @fuel-ts/abi-coder@0.33.0
  - @fuel-ts/constants@0.33.0
  - @fuel-ts/math@0.33.0

## 0.32.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.32.0
  - @fuel-ts/constants@0.32.0
  - @fuel-ts/math@0.32.0

## 0.31.0

### Patch Changes

- Updated dependencies [[`b126037`](https://github.com/FuelLabs/fuels-ts/commit/b126037000d2005ac8de1c24372cbcdc9b2b1c83)]:
  - @fuel-ts/abi-coder@0.31.0
  - @fuel-ts/constants@0.31.0
  - @fuel-ts/math@0.31.0

## 0.30.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.30.0
  - @fuel-ts/constants@0.30.0
  - @fuel-ts/math@0.30.0

## 0.29.1

### Patch Changes

- Updated dependencies [[`609d5f0`](https://github.com/FuelLabs/fuels-ts/commit/609d5f052e5c1e7f2a73a619ac49a76605812c51)]:
  - @fuel-ts/math@0.29.1
  - @fuel-ts/abi-coder@0.29.1
  - @fuel-ts/constants@0.29.1

## 0.29.0

### Patch Changes

- Updated dependencies [[`5a08f80`](https://github.com/FuelLabs/fuels-ts/commit/5a08f80f408aff842403814c6cf444932b2afa0a)]:
  - @fuel-ts/abi-coder@0.29.0
  - @fuel-ts/constants@0.29.0
  - @fuel-ts/math@0.29.0

## 0.28.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.28.1
  - @fuel-ts/constants@0.28.1
  - @fuel-ts/math@0.28.1

## 0.28.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.28.0
  - @fuel-ts/constants@0.28.0
  - @fuel-ts/math@0.28.0

## 0.27.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.27.0
  - @fuel-ts/constants@0.27.0
  - @fuel-ts/math@0.27.0

## 0.26.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.26.0
  - @fuel-ts/constants@0.26.0
  - @fuel-ts/math@0.26.0

## 0.25.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.25.1
  - @fuel-ts/constants@0.25.1
  - @fuel-ts/math@0.25.1

## 0.25.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.25.0
  - @fuel-ts/constants@0.25.0
  - @fuel-ts/math@0.25.0

## 0.24.2

### Patch Changes

- [#646](https://github.com/FuelLabs/fuels-ts/pull/646) [`fa97383`](https://github.com/FuelLabs/fuels-ts/commit/fa97383114c36ee7a204be7e7f3f974382fa1b2c) Thanks [@camsjams](https://github.com/camsjams)! - Adjust doc update timing

- Updated dependencies [[`fa97383`](https://github.com/FuelLabs/fuels-ts/commit/fa97383114c36ee7a204be7e7f3f974382fa1b2c)]:
  - @fuel-ts/abi-coder@0.24.2
  - @fuel-ts/constants@0.24.2
  - @fuel-ts/math@0.24.2

## 0.24.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.24.1
  - @fuel-ts/constants@0.24.1
  - @fuel-ts/math@0.24.1

## 0.24.0

### Patch Changes

- Updated dependencies [[`02ac98e`](https://github.com/FuelLabs/fuels-ts/commit/02ac98ea865e0464b132dc3f6bd21f7e1a57435a)]:
  - @fuel-ts/abi-coder@0.24.0
  - @fuel-ts/constants@0.24.0
  - @fuel-ts/math@0.24.0

## 0.23.0

### Patch Changes

- [#639](https://github.com/FuelLabs/fuels-ts/pull/639) [`c0a62ed`](https://github.com/FuelLabs/fuels-ts/commit/c0a62ed278d6118f1af177dc98dcdb42febd0c81) Thanks [@camsjams](https://github.com/camsjams)! - Update docs

- Updated dependencies [[`c0a62ed`](https://github.com/FuelLabs/fuels-ts/commit/c0a62ed278d6118f1af177dc98dcdb42febd0c81), [`8888e79`](https://github.com/FuelLabs/fuels-ts/commit/8888e79bcd7740a0c85298862bd59981bc6755b3)]:
  - @fuel-ts/abi-coder@0.23.0
  - @fuel-ts/constants@0.23.0
  - @fuel-ts/math@0.23.0

## 0.22.2

### Patch Changes

- [#612](https://github.com/FuelLabs/fuels-ts/pull/612) [`03b060b`](https://github.com/FuelLabs/fuels-ts/commit/03b060b51e00034a2814a0c5ed2718d5dc86533b) Thanks [@camsjams](https://github.com/camsjams)! - Added docs and improved examples

- Updated dependencies [[`03b060b`](https://github.com/FuelLabs/fuels-ts/commit/03b060b51e00034a2814a0c5ed2718d5dc86533b)]:
  - @fuel-ts/abi-coder@0.22.2
  - @fuel-ts/constants@0.22.2
  - @fuel-ts/math@0.22.2

## 0.22.1

### Patch Changes

- Updated dependencies [[`58d9fa0`](https://github.com/FuelLabs/fuels-ts/commit/58d9fa032a6cb3478bca4a93523b21cc184fbc9e)]:
  - @fuel-ts/abi-coder@0.22.1
  - @fuel-ts/constants@0.22.1
  - @fuel-ts/math@0.22.1

## 0.22.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.22.0
  - @fuel-ts/constants@0.22.0
  - @fuel-ts/math@0.22.0

## 0.21.2

### Patch Changes

- [#614](https://github.com/FuelLabs/fuels-ts/pull/614) [`b5629ff`](https://github.com/FuelLabs/fuels-ts/commit/b5629ffadf0d705c50095d0ffd10cfd5a4e1da22) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Fix decoding/encoding order of TxPointer

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.21.2
  - @fuel-ts/constants@0.21.2
  - @fuel-ts/math@0.21.2

## 0.21.1

### Patch Changes

- [#604](https://github.com/FuelLabs/fuels-ts/pull/604) [`90dc675`](https://github.com/FuelLabs/fuels-ts/commit/90dc6757b6abd25a7fb8220d9e2a5abcbdff6d8d) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Add support for Mint transaction

- [#608](https://github.com/FuelLabs/fuels-ts/pull/608) [`141ecdd`](https://github.com/FuelLabs/fuels-ts/commit/141ecddc198a39e35f2363a13f7498543536bf75) Thanks [@arboleya](https://github.com/arboleya)! - Use raw ABI on `_abi` property for Factory classes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.21.1
  - @fuel-ts/constants@0.21.1
  - @fuel-ts/math@0.21.1

## 0.21.0

### Minor Changes

- [#583](https://github.com/FuelLabs/fuels-ts/pull/583) [`897888e`](https://github.com/FuelLabs/fuels-ts/commit/897888e08fcc3e6e533429ddd14cd2273e049e15) Thanks [@QuinnLee](https://github.com/QuinnLee)! - add contractIds if missing

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.21.0
  - @fuel-ts/constants@0.21.0
  - @fuel-ts/math@0.21.0

## 0.20.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.20.0
  - @fuel-ts/constants@0.20.0
  - @fuel-ts/math@0.20.0

## 0.19.0

### Minor Changes

- [#558](https://github.com/FuelLabs/fuels-ts/pull/558) [`eebb0bd`](https://github.com/FuelLabs/fuels-ts/commit/eebb0bd90c14a39ddfb3498422613125687a088d) Thanks [@pixelcircuits](https://github.com/pixelcircuits)! - Added support for MessageOut receipts

- [#554](https://github.com/FuelLabs/fuels-ts/pull/554) [`5a9d07b`](https://github.com/FuelLabs/fuels-ts/commit/5a9d07b4ceaa91b8d9e948e0c4c3c105cd621df0) Thanks [@pixelcircuits](https://github.com/pixelcircuits)! - Updated OuputWithdrawals to the latest spec

- [#549](https://github.com/FuelLabs/fuels-ts/pull/549) [`db8cc6b`](https://github.com/FuelLabs/fuels-ts/commit/db8cc6b49616199368463ecd69aae6b3ca0b65d0) Thanks [@QuinnLee](https://github.com/QuinnLee)! - add output variables to transactions

### Patch Changes

- [#563](https://github.com/FuelLabs/fuels-ts/pull/563) [`2a98c1e`](https://github.com/FuelLabs/fuels-ts/commit/2a98c1e455765fbfe5775bd4d706571705083f3e) Thanks [@luizstacio](https://github.com/luizstacio)! - update fuel version

- Updated dependencies [[`ec83b17`](https://github.com/FuelLabs/fuels-ts/commit/ec83b17a1bcb3d1277911471d3515df3643e6280), [`db8cc6b`](https://github.com/FuelLabs/fuels-ts/commit/db8cc6b49616199368463ecd69aae6b3ca0b65d0), [`bdfa9d6`](https://github.com/FuelLabs/fuels-ts/commit/bdfa9d6e453a9c47177b19f2811265d740fc4ac4)]:
  - @fuel-ts/math@0.19.0
  - @fuel-ts/abi-coder@0.19.0
  - @fuel-ts/constants@0.19.0

## 0.18.0

### Patch Changes

- [#543](https://github.com/FuelLabs/fuels-ts/pull/543) [`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3) Thanks [@arboleya](https://github.com/arboleya)! - Updating all libraries to their latest version

- [#543](https://github.com/FuelLabs/fuels-ts/pull/543) [`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3) Thanks [@arboleya](https://github.com/arboleya)! - Upgrading outdated dependencies to latest version

- Updated dependencies [[`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3), [`6b2b812`](https://github.com/FuelLabs/fuels-ts/commit/6b2b812aecfb639c22f3bbd251f2d50f23f9cd0f), [`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3)]:
  - @fuel-ts/abi-coder@0.18.0
  - @fuel-ts/math@0.18.0
  - @fuel-ts/constants@0.18.0

## 0.17.0

### Minor Changes

- [#517](https://github.com/FuelLabs/fuels-ts/pull/517) [`6403076`](https://github.com/FuelLabs/fuels-ts/commit/6403076bb9fce9055b436596e23713b0e7909d87) Thanks [@QuinnLee](https://github.com/QuinnLee)! - Parse Logs and Log Data

### Patch Changes

- [#515](https://github.com/FuelLabs/fuels-ts/pull/515) [`fa83fcd`](https://github.com/FuelLabs/fuels-ts/commit/fa83fcd0c90ddb95bc397ab2675a5ad759b94f82) Thanks [@camsjams](https://github.com/camsjams)! - Added message support

- Updated dependencies [[`f106a78`](https://github.com/FuelLabs/fuels-ts/commit/f106a78e816045e3bdb6bff0b9bceec871009091), [`658b065`](https://github.com/FuelLabs/fuels-ts/commit/658b06538389a6ad3310a739a1bf60311c1e3343), [`6403076`](https://github.com/FuelLabs/fuels-ts/commit/6403076bb9fce9055b436596e23713b0e7909d87)]:
  - @fuel-ts/math@0.17.0
  - @fuel-ts/abi-coder@0.17.0
  - @fuel-ts/constants@0.17.0

## 0.16.0

### Minor Changes

- [#508](https://github.com/FuelLabs/fuels-ts/pull/508) [`27224b9`](https://github.com/FuelLabs/fuels-ts/commit/27224b997a4ec86473fc19868550c788638fa2ce) Thanks [@luizstacio](https://github.com/luizstacio)! - Add array-coder on exports

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.16.0
  - @fuel-ts/constants@0.16.0
  - @fuel-ts/math@0.16.0

## 0.15.0

### Minor Changes

- [#495](https://github.com/FuelLabs/fuels-ts/pull/495) [`f3c7273`](https://github.com/FuelLabs/fuels-ts/commit/f3c7273d946979e628b178ba808b8fc1598105bb) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix exports and imports

- [#494](https://github.com/FuelLabs/fuels-ts/pull/494) [`9d0ad53`](https://github.com/FuelLabs/fuels-ts/commit/9d0ad5392b2dae83b13041999435c08e07e935a3) Thanks [@QuinnLee](https://github.com/QuinnLee)! - fix transaction decode offset

### Patch Changes

- [#468](https://github.com/FuelLabs/fuels-ts/pull/468) [`7ad3d79`](https://github.com/FuelLabs/fuels-ts/commit/7ad3d79bf7a1db766912a7b3d52e4fa2e550af56) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Refactor to use bn.js instead of bigint.

- Updated dependencies [[`63583aa`](https://github.com/FuelLabs/fuels-ts/commit/63583aa6e8b5b5417bdc0c0ae3bc15eec7735e43), [`7ad3d79`](https://github.com/FuelLabs/fuels-ts/commit/7ad3d79bf7a1db766912a7b3d52e4fa2e550af56), [`f3c7273`](https://github.com/FuelLabs/fuels-ts/commit/f3c7273d946979e628b178ba808b8fc1598105bb)]:
  - @fuel-ts/abi-coder@0.15.0
  - @fuel-ts/constants@0.15.0
  - @fuel-ts/math@0.15.0

## 0.14.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.14.0
  - @fuel-ts/constants@0.14.0

## 0.13.0

### Minor Changes

- [#458](https://github.com/FuelLabs/fuels-ts/pull/458) [`9190cee`](https://github.com/FuelLabs/fuels-ts/commit/9190cee45529b6c3fcffb2a12b1ef6319b2b39df) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Upgrade compatibility to fuel-core v0.10.1

### Patch Changes

- Updated dependencies [[`745e65b`](https://github.com/FuelLabs/fuels-ts/commit/745e65bc563ab8cace6f73e2715a6eaaae93fda5), [`9190cee`](https://github.com/FuelLabs/fuels-ts/commit/9190cee45529b6c3fcffb2a12b1ef6319b2b39df), [`dfb2612`](https://github.com/FuelLabs/fuels-ts/commit/dfb261222c17cf6f158f475d91b3414996300066)]:
  - @fuel-ts/abi-coder@0.13.0
  - @fuel-ts/constants@0.13.0

## 0.12.0

### Patch Changes

- Updated dependencies [[`f3dcd27`](https://github.com/FuelLabs/fuels-ts/commit/f3dcd272dc5a237c6a8ce235a542ad804039f13b)]:
  - @fuel-ts/abi-coder@0.12.0
  - @fuel-ts/constants@0.12.0

## 0.11.0

### Patch Changes

- [#437](https://github.com/FuelLabs/fuels-ts/pull/437) [`b2f1c66`](https://github.com/FuelLabs/fuels-ts/commit/b2f1c665b8d75f635edb4b75691abc9ebf6850b5) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - - Fixed linking packages to inside `node_modules` folder
  - Remove old Lerna config
- Updated dependencies [[`b2f1c66`](https://github.com/FuelLabs/fuels-ts/commit/b2f1c665b8d75f635edb4b75691abc9ebf6850b5), [`3cb7332`](https://github.com/FuelLabs/fuels-ts/commit/3cb733212e09d32a21e235c4e46006efd77eca41), [`212d51c`](https://github.com/FuelLabs/fuels-ts/commit/212d51c3e6b1eea5c874f435ea8d50320cd870a1)]:
  - @fuel-ts/abi-coder@0.11.0
  - @fuel-ts/constants@0.11.0

## 0.10.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.10.0
  - @fuel-ts/constants@0.10.0

## 0.9.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.9.0
  - @fuel-ts/constants@0.9.0

## 0.8.0

### Minor Changes

- [#405](https://github.com/FuelLabs/fuels-ts/pull/405) [`19dee43`](https://github.com/FuelLabs/fuels-ts/commit/19dee437f0ea2fe02a4a7f56b0b55d84279c2dc0) Thanks [@camsjams](https://github.com/camsjams)! - Bumping all packages to next minor version

### Patch Changes

- [#374](https://github.com/FuelLabs/fuels-ts/pull/374) [`0dd4870`](https://github.com/FuelLabs/fuels-ts/commit/0dd48702fd187eeebdf9f6e1882c400ee44b956e) Thanks [@camsjams](https://github.com/camsjams)! - Add readme

* [#397](https://github.com/FuelLabs/fuels-ts/pull/397) [`9ac636b`](https://github.com/FuelLabs/fuels-ts/commit/9ac636b7b1f31d2f68c55af2062b4476217ef563) Thanks [@camsjams](https://github.com/camsjams)! - fix list on fuels

* Updated dependencies [[`0dd4870`](https://github.com/FuelLabs/fuels-ts/commit/0dd48702fd187eeebdf9f6e1882c400ee44b956e), [`9ac636b`](https://github.com/FuelLabs/fuels-ts/commit/9ac636b7b1f31d2f68c55af2062b4476217ef563), [`19dee43`](https://github.com/FuelLabs/fuels-ts/commit/19dee437f0ea2fe02a4a7f56b0b55d84279c2dc0)]:
  - @fuel-ts/abi-coder@0.8.0
  - @fuel-ts/constants@0.8.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

---

<a name="0.7.0"></a>

## [0.7.0](https://github.com/FuelLabs/fuels-ts/compare/v0.6.0...0.7.0)

> 2022-05-31

### 🐞 Bug Fixes

- change build tasks in order to use pnpm link correctly ([#246](https://github.com/FuelLabs/fuels-ts/issues/246))

### 📃 Code Refactoring

- add turborepo, pnpm and tsup ([#238](https://github.com/FuelLabs/fuels-ts/issues/238))

### 🚀 Features

- support u32 on byte code length ([#298](https://github.com/FuelLabs/fuels-ts/issues/298))
- improve AbiCoder ([#290](https://github.com/FuelLabs/fuels-ts/issues/290))
- move from BigNumber to BigInt ([#266](https://github.com/FuelLabs/fuels-ts/issues/266))

<a name="v0.6.0"></a>

## [v0.6.0](https://github.com/FuelLabs/fuels-ts/compare/v0.5.0...v0.6.0)

> 2022-04-25

<a name="v0.5.0"></a>

## [v0.5.0](https://github.com/FuelLabs/fuels-ts/compare/v0.4.0...v0.5.0)

> 2022-03-30

<a name="v0.4.0"></a>

## [v0.4.0](https://github.com/FuelLabs/fuels-ts/compare/v0.3.0...v0.4.0)

> 2022-03-13

<a name="v0.3.0"></a>

## [v0.3.0](https://github.com/FuelLabs/fuels-ts/compare/v0.1.0...v0.3.0)

> 2022-03-04

<a name="v0.1.0"></a>

## v0.1.0

> 2022-03-04
