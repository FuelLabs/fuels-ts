# Change Log

## 0.105.0

### Patch Changes

- Updated dependencies [d1f4224]
- Updated dependencies [f2d7a6b]
- Updated dependencies [668a6a7]
  - @fuel-ts/utils@0.105.0
  - @fuel-ts/math@0.105.0
  - @fuel-ts/account@0.105.0
  - @fuel-ts/transactions@0.105.0
  - @fuel-ts/abi-coder@0.105.0
  - @fuel-ts/address@0.105.0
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
  - @fuel-ts/account@0.104.0
  - @fuel-ts/transactions@0.104.0
  - @fuel-ts/utils@0.104.0
  - @fuel-ts/errors@0.104.0
  - @fuel-ts/abi-coder@0.104.0
  - @fuel-ts/address@0.104.0
  - @fuel-ts/math@0.104.0

## 0.103.0

### Patch Changes

- Updated dependencies [014a606]
  - @fuel-ts/account@0.103.0
  - @fuel-ts/abi-coder@0.103.0
  - @fuel-ts/address@0.103.0
  - @fuel-ts/errors@0.103.0
  - @fuel-ts/math@0.103.0
  - @fuel-ts/transactions@0.103.0
  - @fuel-ts/utils@0.103.0

## 0.102.0

### Minor Changes

- f4be76c: chore!: upgrade `fuel-core` to `0.44.0`

### Patch Changes

- Updated dependencies [f4be76c]
- Updated dependencies [e0e4422]
- Updated dependencies [215f9f2]
- Updated dependencies [c9e0c5a]
  - @fuel-ts/account@0.102.0
  - @fuel-ts/utils@0.102.0
  - @fuel-ts/transactions@0.102.0
  - @fuel-ts/abi-coder@0.102.0
  - @fuel-ts/address@0.102.0
  - @fuel-ts/errors@0.102.0
  - @fuel-ts/math@0.102.0

## 0.101.3

### Patch Changes

- eefaa74: chore: deprecate helpers related to `InvocationScope`
- c8b6d0e: feat: added auto-consolidation of coins
- Updated dependencies [7def0a5]
- Updated dependencies [4e018a5]
- Updated dependencies [c8b6d0e]
- Updated dependencies [b0aa106]
- Updated dependencies [55ad003]
  - @fuel-ts/account@0.101.3
  - @fuel-ts/errors@0.101.3
  - @fuel-ts/abi-coder@0.101.3
  - @fuel-ts/address@0.101.3
  - @fuel-ts/math@0.101.3
  - @fuel-ts/transactions@0.101.3
  - @fuel-ts/utils@0.101.3

## 0.101.2

### Patch Changes

- 8c19d93: chore: support Node 24 - depreciate Node 18
- bfb62ad: feat: implement support for new ABI error codes
- Updated dependencies [ec2ac46]
- Updated dependencies [8c19d93]
- Updated dependencies [bfb62ad]
  - @fuel-ts/account@0.101.2
  - @fuel-ts/transactions@0.101.2
  - @fuel-ts/abi-coder@0.101.2
  - @fuel-ts/address@0.101.2
  - @fuel-ts/errors@0.101.2
  - @fuel-ts/utils@0.101.2
  - @fuel-ts/math@0.101.2

## 0.101.1

### Patch Changes

- Updated dependencies [52dfa5b]
  - @fuel-ts/account@0.101.1
  - @fuel-ts/abi-coder@0.101.1
  - @fuel-ts/address@0.101.1
  - @fuel-ts/errors@0.101.1
  - @fuel-ts/math@0.101.1
  - @fuel-ts/transactions@0.101.1
  - @fuel-ts/utils@0.101.1

## 0.101.0

### Minor Changes

- 68df54a: chore!: remove `BaseInvocationScope.getTransactionId()`

### Patch Changes

- e91eb6c: feat: support TX customization at BaseInvocationScope
- Updated dependencies [388ad98]
- Updated dependencies [e91eb6c]
- Updated dependencies [4cbd72c]
- Updated dependencies [842e0f3]
  - @fuel-ts/account@0.101.0
  - @fuel-ts/abi-coder@0.101.0
  - @fuel-ts/address@0.101.0
  - @fuel-ts/errors@0.101.0
  - @fuel-ts/math@0.101.0
  - @fuel-ts/transactions@0.101.0
  - @fuel-ts/utils@0.101.0

## 0.100.6

### Patch Changes

- Updated dependencies [303379c]
  - @fuel-ts/account@0.100.6
  - @fuel-ts/abi-coder@0.100.6
  - @fuel-ts/address@0.100.6
  - @fuel-ts/errors@0.100.6
  - @fuel-ts/math@0.100.6
  - @fuel-ts/transactions@0.100.6
  - @fuel-ts/utils@0.100.6

## 0.100.5

### Patch Changes

- Updated dependencies [0a8b276]
- Updated dependencies [03b151b]
- Updated dependencies [416e9e7]
  - @fuel-ts/account@0.100.5
  - @fuel-ts/abi-coder@0.100.5
  - @fuel-ts/address@0.100.5
  - @fuel-ts/errors@0.100.5
  - @fuel-ts/math@0.100.5
  - @fuel-ts/transactions@0.100.5
  - @fuel-ts/utils@0.100.5

## 0.100.4

### Patch Changes

- efcce41: feat: integrate with new `AssembleTx` GQL end-point
- 04fc7b5: chore: upgrading `@fuels/vm-asm` package
- dbed315: chore: upgrade `fuel-core` to `0.43.1`
- Updated dependencies [efcce41]
- Updated dependencies [04fc7b5]
- Updated dependencies [5a57b97]
- Updated dependencies [f534210]
- Updated dependencies [ec13d29]
- Updated dependencies [3bb0eb7]
- Updated dependencies [dbed315]
  - @fuel-ts/account@0.100.4
  - @fuel-ts/errors@0.100.4
  - @fuel-ts/transactions@0.100.4
  - @fuel-ts/abi-coder@0.100.4
  - @fuel-ts/address@0.100.4
  - @fuel-ts/math@0.100.4
  - @fuel-ts/utils@0.100.4

## 0.100.3

### Patch Changes

- 5c40eb9: feat: added `groupedLogs`
- Updated dependencies [5c40eb9]
- Updated dependencies [e677921]
  - @fuel-ts/account@0.100.3
  - @fuel-ts/abi-coder@0.100.3
  - @fuel-ts/address@0.100.3
  - @fuel-ts/errors@0.100.3
  - @fuel-ts/math@0.100.3
  - @fuel-ts/transactions@0.100.3
  - @fuel-ts/utils@0.100.3

## 0.100.2

### Patch Changes

- Updated dependencies [e909d54]
  - @fuel-ts/account@0.100.2
  - @fuel-ts/errors@0.100.2
  - @fuel-ts/abi-coder@0.100.2
  - @fuel-ts/address@0.100.2
  - @fuel-ts/math@0.100.2
  - @fuel-ts/transactions@0.100.2
  - @fuel-ts/utils@0.100.2

## 0.100.1

### Patch Changes

- fdefaba: fix: skip decoding external contract logs without JSON ABI
- Updated dependencies [fdefaba]
- Updated dependencies [bb6a76c]
  - @fuel-ts/account@0.100.1
  - @fuel-ts/abi-coder@0.100.1
  - @fuel-ts/address@0.100.1
  - @fuel-ts/errors@0.100.1
  - @fuel-ts/math@0.100.1
  - @fuel-ts/transactions@0.100.1
  - @fuel-ts/utils@0.100.1

## 0.100.0

### Minor Changes

- f41887f: chore!: upgrade `fuel-core` to `0.41.7`

### Patch Changes

- 6b3753d: feat: support customizing TX request from `BaseInvocationScope`
- Updated dependencies [3af8692]
- Updated dependencies [6668336]
- Updated dependencies [1277ae6]
- Updated dependencies [68877c3]
- Updated dependencies [260f64f]
- Updated dependencies [0fd8a82]
- Updated dependencies [fc18871]
- Updated dependencies [6eb113c]
- Updated dependencies [da33ca5]
- Updated dependencies [c5c8403]
- Updated dependencies [f41887f]
- Updated dependencies [e48b0e9]
- Updated dependencies [817bf13]
- Updated dependencies [6d3cafb]
- Updated dependencies [194e31f]
  - @fuel-ts/account@0.100.0
  - @fuel-ts/utils@0.100.0
  - @fuel-ts/abi-coder@0.100.0
  - @fuel-ts/address@0.100.0
  - @fuel-ts/transactions@0.100.0
  - @fuel-ts/errors@0.100.0
  - @fuel-ts/math@0.100.0

## 0.99.0

### Patch Changes

- 86b8e94: chore: `Address` constructor now accepts a range of inputs.
- e5251e2: feat: allow passing `gasPrice` to `getTransactionCost`
- Updated dependencies [edefe59]
- Updated dependencies [4428556]
- Updated dependencies [f3d5240]
- Updated dependencies [86b8e94]
- Updated dependencies [e5251e2]
- Updated dependencies [f986891]
- Updated dependencies [d35ccb7]
- Updated dependencies [69e1ba8]
- Updated dependencies [ec84b8a]
- Updated dependencies [d1825c9]
- Updated dependencies [f7f0f0a]
- Updated dependencies [d591df0]
- Updated dependencies [8030180]
- Updated dependencies [56adcc5]
- Updated dependencies [b3bb765]
- Updated dependencies [45cc32e]
  - @fuel-ts/account@0.99.0
  - @fuel-ts/address@0.99.0
  - @fuel-ts/abi-coder@0.99.0
  - @fuel-ts/utils@0.99.0
  - @fuel-ts/transactions@0.99.0
  - @fuel-ts/errors@0.99.0
  - @fuel-ts/math@0.99.0

## 0.98.0

### Minor Changes

- 13977df: docs!: optimizing frontend apps
- 458b7cf: feat!: making `provider` initialization `sync` again
- 254bf53: chore!: remove receipts deprecated properties
- 8d8452e: feat!: `autoCost` for transaction estimation and funding

### Patch Changes

- 12e801e: chore: dependency pinning and auditing
- 0b4c3ab: chore!: redistributed the `@fuel-ts/interfaces` package
- Updated dependencies [12e801e]
- Updated dependencies [d5a696c]
- Updated dependencies [13977df]
- Updated dependencies [68821a9]
- Updated dependencies [458b7cf]
- Updated dependencies [a7eb9b6]
- Updated dependencies [254bf53]
- Updated dependencies [f132203]
- Updated dependencies [8d8452e]
- Updated dependencies [0f138cd]
- Updated dependencies [d404734]
- Updated dependencies [f2407dc]
- Updated dependencies [4ccc628]
- Updated dependencies [75fae34]
- Updated dependencies [a278e71]
- Updated dependencies [08a31d8]
- Updated dependencies [0b4c3ab]
  - @fuel-ts/transactions@0.98.0
  - @fuel-ts/abi-coder@0.98.0
  - @fuel-ts/account@0.98.0
  - @fuel-ts/address@0.98.0
  - @fuel-ts/utils@0.98.0
  - @fuel-ts/math@0.98.0
  - @fuel-ts/errors@0.98.0

## 0.97.2

### Patch Changes

- Updated dependencies [0970bc4]
- Updated dependencies [896bf5b]
- Updated dependencies [ebe5ecd]
  - @fuel-ts/utils@0.97.2
  - @fuel-ts/account@0.97.2
  - @fuel-ts/abi-coder@0.97.2
  - @fuel-ts/address@0.97.2
  - @fuel-ts/transactions@0.97.2
  - @fuel-ts/errors@0.97.2
  - @fuel-ts/math@0.97.2
  - @fuel-ts/interfaces@0.97.2

## 0.97.1

### Patch Changes

- c904a98: chore: added noImplicitOverride option to config
- Updated dependencies [260274a]
- Updated dependencies [c904a98]
- Updated dependencies [27e8808]
- Updated dependencies [7390114]
- Updated dependencies [3a178b0]
- Updated dependencies [4131e74]
  - @fuel-ts/account@0.97.1
  - @fuel-ts/abi-coder@0.97.1
  - @fuel-ts/address@0.97.1
  - @fuel-ts/math@0.97.1
  - @fuel-ts/interfaces@0.97.1
  - @fuel-ts/errors@0.97.1
  - @fuel-ts/transactions@0.97.1
  - @fuel-ts/utils@0.97.1

## 0.97.0

### Patch Changes

- 28e9ed8: build(deps): bump the deps-minor group with 20 updates
- Updated dependencies [f607ba2]
- Updated dependencies [28e9ed8]
- Updated dependencies [c009812]
- Updated dependencies [b0e9c84]
- Updated dependencies [9dba357]
- Updated dependencies [82e35a4]
- Updated dependencies [8c77765]
- Updated dependencies [efdc721]
- Updated dependencies [eede61c]
- Updated dependencies [9a17971]
- Updated dependencies [1226ac3]
- Updated dependencies [174876c]
  - @fuel-ts/account@0.97.0
  - @fuel-ts/errors@0.97.0
  - @fuel-ts/transactions@0.97.0
  - @fuel-ts/utils@0.97.0
  - @fuel-ts/abi-coder@0.97.0
  - @fuel-ts/address@0.97.0
  - @fuel-ts/math@0.97.0
  - @fuel-ts/interfaces@0.97.0

## 0.96.1

### Patch Changes

- Updated dependencies [85072f7]
- Updated dependencies [6b7b6de]
- Updated dependencies [4ae041e]
- Updated dependencies [bdfd009]
- Updated dependencies [b78d032]
- Updated dependencies [987aed3]
  - @fuel-ts/account@0.96.1
  - @fuel-ts/address@0.96.1
  - @fuel-ts/math@0.96.1
  - @fuel-ts/errors@0.96.1
  - @fuel-ts/utils@0.96.1
  - @fuel-ts/transactions@0.96.1
  - @fuel-ts/abi-coder@0.96.1
  - @fuel-ts/interfaces@0.96.1

## 0.96.0

### Patch Changes

- Updated dependencies [5bf6621]
  - @fuel-ts/address@0.96.0
  - @fuel-ts/account@0.96.0
  - @fuel-ts/transactions@0.96.0
  - @fuel-ts/abi-coder@0.96.0
  - @fuel-ts/errors@0.96.0
  - @fuel-ts/interfaces@0.96.0
  - @fuel-ts/math@0.96.0
  - @fuel-ts/utils@0.96.0

## 0.95.0

### Patch Changes

- Updated dependencies [d4e839f]
- Updated dependencies [b733e81]
- Updated dependencies [74991ad]
- Updated dependencies [fcbcc22]
- Updated dependencies [bf14023]
- Updated dependencies [f7afa04]
- Updated dependencies [45f4a86]
- Updated dependencies [55bfa6d]
- Updated dependencies [d968532]
- Updated dependencies [c84abb3]
- Updated dependencies [735bb1c]
- Updated dependencies [87da048]
- Updated dependencies [9c70eba]
- Updated dependencies [d1b4505]
  - @fuel-ts/account@0.95.0
  - @fuel-ts/math@0.95.0
  - @fuel-ts/address@0.95.0
  - @fuel-ts/interfaces@0.95.0
  - @fuel-ts/errors@0.95.0
  - @fuel-ts/utils@0.95.0
  - @fuel-ts/abi-coder@0.95.0
  - @fuel-ts/transactions@0.95.0

## 0.94.9

### Patch Changes

- c2f0599: feat: deploying scripts and predicates
- Updated dependencies [5194a85]
- Updated dependencies [c2f0599]
  - @fuel-ts/account@0.94.9
  - @fuel-ts/errors@0.94.9
  - @fuel-ts/utils@0.94.9
  - @fuel-ts/abi-coder@0.94.9
  - @fuel-ts/address@0.94.9
  - @fuel-ts/math@0.94.9
  - @fuel-ts/transactions@0.94.9
  - @fuel-ts/interfaces@0.94.9

## 0.94.8

### Patch Changes

- Updated dependencies [f02fa88]
  - @fuel-ts/account@0.94.8
  - @fuel-ts/abi-coder@0.94.8
  - @fuel-ts/address@0.94.8
  - @fuel-ts/errors@0.94.8
  - @fuel-ts/interfaces@0.94.8
  - @fuel-ts/math@0.94.8
  - @fuel-ts/transactions@0.94.8
  - @fuel-ts/utils@0.94.8

## 0.94.7

### Patch Changes

- 80df900: chore: fix exported types
- 3048099: chore: upgrading `@fuels/vm-asm` to `0.57.1`
- Updated dependencies [f46334d]
- Updated dependencies [20d2ac2]
- Updated dependencies [48db506]
- Updated dependencies [80df900]
- Updated dependencies [3048099]
- Updated dependencies [b869ee8]
- Updated dependencies [600b781]
- Updated dependencies [3668a26]
  - @fuel-ts/account@0.94.7
  - @fuel-ts/abi-coder@0.94.7
  - @fuel-ts/transactions@0.94.7
  - @fuel-ts/interfaces@0.94.7
  - @fuel-ts/address@0.94.7
  - @fuel-ts/errors@0.94.7
  - @fuel-ts/utils@0.94.7
  - @fuel-ts/math@0.94.7

## 0.94.6

### Patch Changes

- Updated dependencies [99d39e9]
- Updated dependencies [a9f31ca]
- Updated dependencies [9719c1b]
- Updated dependencies [5efe23d]
- Updated dependencies [aef7282]
- Updated dependencies [c98461f]
- Updated dependencies [6a920ee]
- Updated dependencies [c968ac0]
- Updated dependencies [c21096c]
- Updated dependencies [4bb8625]
  - @fuel-ts/transactions@0.94.6
  - @fuel-ts/account@0.94.6
  - @fuel-ts/abi-coder@0.94.6
  - @fuel-ts/address@0.94.6
  - @fuel-ts/errors@0.94.6
  - @fuel-ts/math@0.94.6
  - @fuel-ts/utils@0.94.6
  - @fuel-ts/interfaces@0.94.6

## 0.94.5

### Patch Changes

- Updated dependencies [309b8d5]
- Updated dependencies [2ce9ce5]
- Updated dependencies [37eab14]
  - @fuel-ts/account@0.94.5
  - @fuel-ts/transactions@0.94.5
  - @fuel-ts/errors@0.94.5
  - @fuel-ts/utils@0.94.5
  - @fuel-ts/abi-coder@0.94.5
  - @fuel-ts/address@0.94.5
  - @fuel-ts/math@0.94.5
  - @fuel-ts/interfaces@0.94.5

## 0.94.4

### Patch Changes

- Updated dependencies [7fc8d24]
- Updated dependencies [24d4d03]
- Updated dependencies [121eca3]
- Updated dependencies [be1c43f]
- Updated dependencies [7d74c8c]
- Updated dependencies [6bef838]
- Updated dependencies [b00fd02]
- Updated dependencies [a059ea1]
- Updated dependencies [90a1d0f]
- Updated dependencies [1b4db70]
- Updated dependencies [4cbba82]
- Updated dependencies [482bbf0]
  - @fuel-ts/account@0.94.4
  - @fuel-ts/errors@0.94.4
  - @fuel-ts/utils@0.94.4
  - @fuel-ts/abi-coder@0.94.4
  - @fuel-ts/address@0.94.4
  - @fuel-ts/math@0.94.4
  - @fuel-ts/transactions@0.94.4
  - @fuel-ts/interfaces@0.94.4

## 0.94.3

### Patch Changes

- Updated dependencies [a36626a]
- Updated dependencies [2b45e8d]
- Updated dependencies [e286557]
  - @fuel-ts/transactions@0.94.3
  - @fuel-ts/account@0.94.3
  - @fuel-ts/abi-coder@0.94.3
  - @fuel-ts/errors@0.94.3
  - @fuel-ts/utils@0.94.3
  - @fuel-ts/address@0.94.3
  - @fuel-ts/math@0.94.3
  - @fuel-ts/interfaces@0.94.3

## 0.94.2

### Patch Changes

- Updated dependencies [3b59f1f]
- Updated dependencies [01e2f0e]
- Updated dependencies [ccd94fc]
- Updated dependencies [986a247]
  - @fuel-ts/account@0.94.2
  - @fuel-ts/utils@0.94.2
  - @fuel-ts/abi-coder@0.94.2
  - @fuel-ts/address@0.94.2
  - @fuel-ts/transactions@0.94.2
  - @fuel-ts/errors@0.94.2
  - @fuel-ts/math@0.94.2
  - @fuel-ts/interfaces@0.94.2

## 0.94.1

### Patch Changes

- Updated dependencies [9bba305]
  - @fuel-ts/utils@0.94.1
  - @fuel-ts/abi-coder@0.94.1
  - @fuel-ts/account@0.94.1
  - @fuel-ts/address@0.94.1
  - @fuel-ts/transactions@0.94.1
  - @fuel-ts/errors@0.94.1
  - @fuel-ts/interfaces@0.94.1
  - @fuel-ts/math@0.94.1

## 0.94.0

### Minor Changes

- 03ac550: feat!: `fuel-core@0.32.1` and large contract deployments

### Patch Changes

- Updated dependencies [26cb189]
- Updated dependencies [c7e01b4]
- Updated dependencies [799db38]
- Updated dependencies [9309598]
- Updated dependencies [7f50d40]
- Updated dependencies [d875416]
- Updated dependencies [84dfdc5]
- Updated dependencies [2a8cb38]
- Updated dependencies [0110fd8]
- Updated dependencies [c7104da]
- Updated dependencies [2be4a5e]
- Updated dependencies [56018e3]
- Updated dependencies [f6b12bd]
- Updated dependencies [4c653d0]
- Updated dependencies [5e8a087]
- Updated dependencies [80cb187]
- Updated dependencies [a467d54]
- Updated dependencies [896add9]
- Updated dependencies [95e7108]
- Updated dependencies [751d638]
- Updated dependencies [1e93dac]
- Updated dependencies [bbd794a]
- Updated dependencies [1d2abd7]
- Updated dependencies [a056da3]
- Updated dependencies [9c07b00]
- Updated dependencies [fc39124]
- Updated dependencies [03ac550]
- Updated dependencies [b0c161f]
- Updated dependencies [25efc03]
  - @fuel-ts/account@0.94.0
  - @fuel-ts/abi-coder@0.94.0
  - @fuel-ts/transactions@0.94.0
  - @fuel-ts/errors@0.94.0
  - @fuel-ts/utils@0.94.0
  - @fuel-ts/address@0.94.0
  - @fuel-ts/math@0.94.0
  - @fuel-ts/interfaces@0.94.0

## 0.93.0

### Minor Changes

- ad0a081: chore!: remove `awaitExecution` functionality
- d4c4e55: chore!: refactored the `getTransactionCost` method

### Patch Changes

- 6b3df9d: build(deps): bump ramda and @types/ramda
- Updated dependencies [6b3df9d]
- Updated dependencies [ad0a081]
- Updated dependencies [d4c4e55]
- Updated dependencies [c99f56b]
- Updated dependencies [f3453b9]
- Updated dependencies [16ee1bf]
  - @fuel-ts/account@0.93.0
  - @fuel-ts/interfaces@0.93.0
  - @fuel-ts/transactions@0.93.0
  - @fuel-ts/errors@0.93.0
  - @fuel-ts/utils@0.93.0
  - @fuel-ts/abi-coder@0.93.0
  - @fuel-ts/address@0.93.0
  - @fuel-ts/math@0.93.0

## 0.92.1

### Patch Changes

- c62ae85: build(deps): bump @fuels/vm-asm from 0.54.0 to 0.55.0
- Updated dependencies [c62ae85]
  - @fuel-ts/account@0.92.1
  - @fuel-ts/abi-coder@0.92.1
  - @fuel-ts/address@0.92.1
  - @fuel-ts/errors@0.92.1
  - @fuel-ts/interfaces@0.92.1
  - @fuel-ts/math@0.92.1
  - @fuel-ts/transactions@0.92.1
  - @fuel-ts/utils@0.92.1

## 0.92.0

### Minor Changes

- 74a00be: chore!: remove `InvocationResult` from `program` package
- 661b153: feat!: implement non-blocking contract call

### Patch Changes

- Updated dependencies [98dbfbb]
- Updated dependencies [d0b5446]
- Updated dependencies [369feef]
- Updated dependencies [638eae3]
- Updated dependencies [4a3c184]
- Updated dependencies [17bd929]
- Updated dependencies [aa7e656]
  - @fuel-ts/account@0.92.0
  - @fuel-ts/errors@0.92.0
  - @fuel-ts/utils@0.92.0
  - @fuel-ts/abi-coder@0.92.0
  - @fuel-ts/address@0.92.0
  - @fuel-ts/math@0.92.0
  - @fuel-ts/transactions@0.92.0
  - @fuel-ts/interfaces@0.92.0

## 0.91.0

### Patch Changes

- a9ece17: build: add support for latest node versions
- 0206568: fix: added docs for `isReadOnly` function
- Updated dependencies [ab1f8bf]
- Updated dependencies [7befc6a]
- Updated dependencies [a9ece17]
- Updated dependencies [34f1ac7]
- Updated dependencies [eec0806]
- Updated dependencies [3be2251]
- Updated dependencies [dddde62]
- Updated dependencies [6d63732]
  - @fuel-ts/account@0.91.0
  - @fuel-ts/transactions@0.91.0
  - @fuel-ts/interfaces@0.91.0
  - @fuel-ts/abi-coder@0.91.0
  - @fuel-ts/address@0.91.0
  - @fuel-ts/errors@0.91.0
  - @fuel-ts/utils@0.91.0
  - @fuel-ts/math@0.91.0

## 0.90.0

### Patch Changes

- 1beab0e: feat!: remove redundant exports from `v1` encoding
- 81a77d3: chore: upgrading `fuel-core` to `0.29.0`
- 90e8cba: chore: upgrading `fuel-core` to `0.30.0`
- Updated dependencies [bb5a123]
- Updated dependencies [e165e37]
- Updated dependencies [1b9fb19]
- Updated dependencies [1beab0e]
- Updated dependencies [69c3e51]
- Updated dependencies [b1dbe42]
- Updated dependencies [3db38af]
- Updated dependencies [439d0dc]
- Updated dependencies [81a77d3]
- Updated dependencies [436f040]
- Updated dependencies [038d1f1]
- Updated dependencies [41dc617]
- Updated dependencies [90e8cba]
- Updated dependencies [be92daf]
  - @fuel-ts/utils@0.90.0
  - @fuel-ts/account@0.90.0
  - @fuel-ts/abi-coder@0.90.0
  - @fuel-ts/address@0.90.0
  - @fuel-ts/transactions@0.90.0
  - @fuel-ts/errors@0.90.0
  - @fuel-ts/math@0.90.0
  - @fuel-ts/interfaces@0.90.0

## 0.89.2

### Patch Changes

- Updated dependencies [78c2d73]
  - @fuel-ts/account@0.89.2
  - @fuel-ts/abi-coder@0.89.2
  - @fuel-ts/address@0.89.2
  - @fuel-ts/errors@0.89.2
  - @fuel-ts/interfaces@0.89.2
  - @fuel-ts/math@0.89.2
  - @fuel-ts/transactions@0.89.2
  - @fuel-ts/utils@0.89.2

## 0.89.1

### Patch Changes

- eb6460b: chore: upgrade to fuel core `0.27.0`
- Updated dependencies [eb6460b]
  - @fuel-ts/account@0.89.1
  - @fuel-ts/utils@0.89.1
  - @fuel-ts/errors@0.89.1
  - @fuel-ts/abi-coder@0.89.1
  - @fuel-ts/address@0.89.1
  - @fuel-ts/transactions@0.89.1
  - @fuel-ts/math@0.89.1
  - @fuel-ts/interfaces@0.89.1

## 0.89.0

### Minor Changes

- 7c08593: feat!: transfer for multiple addresses

### Patch Changes

- Updated dependencies [5a6ca46]
- Updated dependencies [67afa32]
- Updated dependencies [3b27bac]
- Updated dependencies [f83502e]
- Updated dependencies [0b53b85]
- Updated dependencies [af3c143]
- Updated dependencies [685829b]
- Updated dependencies [7c08593]
- Updated dependencies [83bbb7f]
- Updated dependencies [f76aa57]
  - @fuel-ts/utils@0.89.0
  - @fuel-ts/account@0.89.0
  - @fuel-ts/abi-coder@0.89.0
  - @fuel-ts/transactions@0.89.0
  - @fuel-ts/address@0.89.0
  - @fuel-ts/errors@0.89.0
  - @fuel-ts/math@0.89.0
  - @fuel-ts/interfaces@0.89.0

## 0.88.1

### Patch Changes

- Updated dependencies [64b90a9]
  - @fuel-ts/abi-coder@0.88.1
  - @fuel-ts/account@0.88.1
  - @fuel-ts/transactions@0.88.1
  - @fuel-ts/address@0.88.1
  - @fuel-ts/errors@0.88.1
  - @fuel-ts/interfaces@0.88.1
  - @fuel-ts/math@0.88.1
  - @fuel-ts/utils@0.88.1

## 0.88.0

### Patch Changes

- d5116ce: fix: validate status from estimation dry-run
- Updated dependencies [d5116ce]
- Updated dependencies [3f86778]
- Updated dependencies [60337b5]
- Updated dependencies [0b8e1a8]
  - @fuel-ts/account@0.88.0
  - @fuel-ts/abi-coder@0.88.0
  - @fuel-ts/transactions@0.88.0
  - @fuel-ts/address@0.88.0
  - @fuel-ts/errors@0.88.0
  - @fuel-ts/interfaces@0.88.0
  - @fuel-ts/math@0.88.0
  - @fuel-ts/utils@0.88.0

## 0.87.0

### Patch Changes

- Updated dependencies [0da455a]
  - @fuel-ts/abi-coder@0.87.0
  - @fuel-ts/account@0.87.0
  - @fuel-ts/transactions@0.87.0
  - @fuel-ts/address@0.87.0
  - @fuel-ts/errors@0.87.0
  - @fuel-ts/interfaces@0.87.0
  - @fuel-ts/math@0.87.0
  - @fuel-ts/utils@0.87.0

## 0.86.0

### Patch Changes

- 64e9659: feat!: upgrade `forc@0.58.0` and remove `V0` encoding
- Updated dependencies [316c757]
- Updated dependencies [ee969d3]
- Updated dependencies [16196b6]
- Updated dependencies [0651a5f]
- Updated dependencies [64e9659]
  - @fuel-ts/account@0.86.0
  - @fuel-ts/utils@0.86.0
  - @fuel-ts/errors@0.86.0
  - @fuel-ts/abi-coder@0.86.0
  - @fuel-ts/transactions@0.86.0
  - @fuel-ts/address@0.86.0
  - @fuel-ts/math@0.86.0
  - @fuel-ts/interfaces@0.86.0

## 0.85.0

### Patch Changes

- 9bc893b: fix: avoid overriding user `gasLimit` and `maxFee` inputs
- Updated dependencies [9bc893b]
- Updated dependencies [1115ade]
- Updated dependencies [fb0e12f]
- Updated dependencies [f7eacb4]
  - @fuel-ts/account@0.85.0
  - @fuel-ts/errors@0.85.0
  - @fuel-ts/abi-coder@0.85.0
  - @fuel-ts/address@0.85.0
  - @fuel-ts/math@0.85.0
  - @fuel-ts/transactions@0.85.0
  - @fuel-ts/utils@0.85.0
  - @fuel-ts/interfaces@0.85.0

## 0.84.0

### Minor Changes

- 2990edb: chore!: upgrade `fuel-core` to `0.26.0`

### Patch Changes

- 2dd75b9: fix: handling optional policies
- Updated dependencies [86543ed]
- Updated dependencies [4aca0b8]
- Updated dependencies [6231f7a]
- Updated dependencies [2990edb]
- Updated dependencies [214f9fc]
- Updated dependencies [2dd75b9]
- Updated dependencies [506f788]
  - @fuel-ts/account@0.84.0
  - @fuel-ts/transactions@0.84.0
  - @fuel-ts/utils@0.84.0
  - @fuel-ts/errors@0.84.0
  - @fuel-ts/abi-coder@0.84.0
  - @fuel-ts/address@0.84.0
  - @fuel-ts/math@0.84.0
  - @fuel-ts/interfaces@0.84.0

## 0.83.0

### Minor Changes

- 3d2e5c4: feat!: enabling v1 encoding for everything
- 9c3c094: chore!: upgrade `fuel-core` to `0.24.3`
- b026feb: feat!: fetch base asset ID from chain

### Patch Changes

- Updated dependencies [3d2e5c4]
- Updated dependencies [29f46ef]
- Updated dependencies [9c3c094]
- Updated dependencies [b026feb]
- Updated dependencies [0d75266]
- Updated dependencies [60be295]
  - @fuel-ts/abi-coder@0.83.0
  - @fuel-ts/utils@0.83.0
  - @fuel-ts/transactions@0.83.0
  - @fuel-ts/interfaces@0.83.0
  - @fuel-ts/account@0.83.0
  - @fuel-ts/errors@0.83.0
  - @fuel-ts/address@0.83.0
  - @fuel-ts/math@0.83.0

## 0.82.0

### Patch Changes

- Updated dependencies [1c8d8bf]
  - @fuel-ts/abi-coder@0.82.0
  - @fuel-ts/account@0.82.0
  - @fuel-ts/transactions@0.82.0
  - @fuel-ts/address@0.82.0
  - @fuel-ts/errors@0.82.0
  - @fuel-ts/interfaces@0.82.0
  - @fuel-ts/math@0.82.0
  - @fuel-ts/utils@0.82.0

## 0.81.0

### Patch Changes

- 37743e8: chore: add initial `depcheck` using knip
- Updated dependencies [37743e8]
- Updated dependencies [3c0aacc]
- Updated dependencies [124099b]
  - @fuel-ts/abi-coder@0.81.0
  - @fuel-ts/account@0.81.0
  - @fuel-ts/address@0.81.0
  - @fuel-ts/errors@0.81.0
  - @fuel-ts/utils@0.81.0
  - @fuel-ts/math@0.81.0
  - @fuel-ts/transactions@0.81.0
  - @fuel-ts/interfaces@0.81.0

## 0.80.0

### Minor Changes

- 29d5303: feat: add `isReadOnly` helper for functions
- 29d5303: feat!: support `v1` encoding in program types
- 29d5303: chore!: enhance TX error handling and message formatting

### Patch Changes

- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
- Updated dependencies [29d5303]
  - @fuel-ts/abi-coder@0.80.0
  - @fuel-ts/transactions@0.80.0
  - @fuel-ts/account@0.80.0
  - @fuel-ts/errors@0.80.0
  - @fuel-ts/address@0.80.0
  - @fuel-ts/math@0.80.0
  - @fuel-ts/utils@0.80.0
  - @fuel-ts/hasher@0.80.0
  - @fuel-ts/interfaces@0.80.0
  - @fuel-ts/versions@0.80.0

## 0.79.0

### Minor Changes

- 3ebb9bcd: chore!: remove `externalLoggedTypes` from `Interface` class

### Patch Changes

- 2db036e9: feat: log out custom require messages for error enums when tx reverts
- df882f14: feat: decode logs from TXs submitted outside `BaseInvocationScope`
- Updated dependencies [3ebb9bcd]
- Updated dependencies [dc1b0925]
- Updated dependencies [df882f14]
  - @fuel-ts/abi-coder@0.79.0
  - @fuel-ts/account@0.79.0
  - @fuel-ts/interfaces@0.79.0
  - @fuel-ts/versions@0.79.0
  - @fuel-ts/transactions@0.79.0
  - @fuel-ts/address@0.79.0
  - @fuel-ts/hasher@0.79.0
  - @fuel-ts/utils@0.79.0
  - @fuel-ts/errors@0.79.0
  - @fuel-ts/math@0.79.0

## 0.78.0

### Patch Changes

- Updated dependencies [9df48991]
- Updated dependencies [fabb7a89]
  - @fuel-ts/versions@0.78.0
  - @fuel-ts/account@0.78.0
  - @fuel-ts/abi-coder@0.78.0
  - @fuel-ts/address@0.78.0
  - @fuel-ts/errors@0.78.0
  - @fuel-ts/transactions@0.78.0
  - @fuel-ts/hasher@0.78.0
  - @fuel-ts/math@0.78.0
  - @fuel-ts/utils@0.78.0
  - @fuel-ts/interfaces@0.78.0

## 0.77.0

### Patch Changes

- implement `get` method on `BaseInvocationScope`, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1860](https://github.com/FuelLabs/fuels-ts/pull/1860))

## 0.76.0

### Patch Changes

- Add method `addTransfer` to `BaseInvocationScope`, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1810](https://github.com/FuelLabs/fuels-ts/pull/1810))

## 0.75.0

### Minor Changes

- - Add `outputVariables` and `missingContractIds` to the return of `estimateTxDependencies`
  - Removed `estimatedOutputs` from return of `getTransactionCost`
  - Add `outputVariables` and `missingContractIds` to the return of `getTransactionCost`
  - Avoid reassigning `inputs` and `outputs` from the estimated TX at `BaseInvocationScope`, by [@Torres-ssf](https://github.com/Torres-ssf) (See [`4bee7751`](https://github.com/FuelLabs/fuels-ts/commit/4bee7751f89c88f5e623c676b157b4a4a515b09b))
- - For a contract call, reduced the number of dry run calls before the call from 4 to 1
  - For a contract simulation, reduced the number of dry run calls before the simulation from 3 to 1
  - For a transfer from an account, reduced the number of dry run calls from 2 to 1
  - Optimized predicate estimation so that there are no calls to the node if all predicates in a transaction have been estimated
  - `Predicate.estimateTxDependencies` now returns receipts which are used for the purposes of the optimizations mentioned above
  - `BaseInvocationScope.fundWithRequiredCoins` now calculates the `fee` parameter internally so it was removed from the function signature, by [@nedsalk](https://github.com/nedsalk) (See [#1767](https://github.com/FuelLabs/fuels-ts/pull/1767))

### Patch Changes

- exports InvocationCallResult, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1765](https://github.com/FuelLabs/fuels-ts/pull/1765))
- Use interal utilities for arrayify, hexlify, concat and BytesLike, by [@danielbate](https://github.com/danielbate) (See [#1775](https://github.com/FuelLabs/fuels-ts/pull/1775))

## 0.74.0

### Minor Changes

- restructure Account related packages, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1675](https://github.com/FuelLabs/fuels-ts/pull/1675))

### Patch Changes

- ✨ feat: automatically set defaults for txParams if not specified, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1708](https://github.com/FuelLabs/fuels-ts/pull/1708))
- remove additional dryrun call, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1731](https://github.com/FuelLabs/fuels-ts/pull/1731))
- made fundWithFakeUtxos accepts resources owner address, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1750](https://github.com/FuelLabs/fuels-ts/pull/1750))

## 0.73.0

## 0.72.0

### Minor Changes

- - Transaction execution can now be await with the `{awaitExecution: true}` option on `Provider.sendTransaction`
  - Added same functionality to accounts (unlocked wallet, predicate)
  - `BaseInvocationScope` internally now uses `{awaitExecution: true}` to reduce amount of network calls, by [@arboleya](https://github.com/arboleya) (See [#1495](https://github.com/FuelLabs/fuels-ts/pull/1495))

## 0.71.1

## 0.71.0

### Minor Changes

- add method to hash tx on TransactionRequest classes, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- Add `pnpm create fuels` CLI tool, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- add support for TX policies, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))

## 0.70.1

## 0.70.0

### Minor Changes

- add method to hash tx on TransactionRequest classes, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1485](https://github.com/FuelLabs/fuels-ts/pull/1485))
- Add `pnpm create fuels` CLI tool, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1565](https://github.com/FuelLabs/fuels-ts/pull/1565))
- add support for TX policies, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1437](https://github.com/FuelLabs/fuels-ts/pull/1437))

## 0.69.1

## 0.69.0

## 0.68.0

### Patch Changes

- Add transaction id helper function to base invocation scope, by [@danielbate](https://github.com/danielbate) (See [#1466](https://github.com/FuelLabs/fuels-ts/pull/1466))

## 0.67.0

### Minor Changes

- 🐞 Fixing transaction funding, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1372](https://github.com/FuelLabs/fuels-ts/pull/1372))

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

### Minor Changes

- Add StdString dynamic string type, by [@camsjams](https://github.com/camsjams) (See [#1277](https://github.com/FuelLabs/fuels-ts/pull/1277))
- made prop transactionRequest protected on BaseInvocationScope in favor of getTransactionRequest, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1296](https://github.com/FuelLabs/fuels-ts/pull/1296))

### Patch Changes

- refactor: purge the usage of the hardcoded constant `VM_TX_MEMORY`, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1318](https://github.com/FuelLabs/fuels-ts/pull/1318))

## 0.60.0

### Minor Changes

- purging constant MAX_GAS_PER_TX, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1272](https://github.com/FuelLabs/fuels-ts/pull/1272))

## 0.59.0

### Minor Changes

- using `FuelError` instead of `@ethersproject/logger`, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1278](https://github.com/FuelLabs/fuels-ts/pull/1278))

## 0.58.0

### Minor Changes

- `chainInfo` is now fetched and cached on all `Provider`s when they are initialized. With this release, you now need to initialize a `Provider` like so:
  ```ts
  const provider = await Provider.create(url);
  ```
  For the full list of breaking-changes, please see [this PR](https://github.com/FuelLabs/fuels-ts/pull/1181), by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1181](https://github.com/FuelLabs/fuels-ts/pull/1181))
- Remove `chainId` from the `Predicate` constructor. You don't need to pass in `chainId` anymore since you are passing in a `provider` already, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1181](https://github.com/FuelLabs/fuels-ts/pull/1181))
- using FuelError across all packages, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1230](https://github.com/FuelLabs/fuels-ts/pull/1230))
- purging GAS_PRICE_FACTOR and GAS_PER_BYTE constants, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1271](https://github.com/FuelLabs/fuels-ts/pull/1271))

### Patch Changes

- Increase support for vectors in predicates, by [@danielbate](https://github.com/danielbate) (See [#1247](https://github.com/FuelLabs/fuels-ts/pull/1247))

## 0.57.0

### Minor Changes

- made ScriptResultDecoderError works for dryRun calls, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1250](https://github.com/FuelLabs/fuels-ts/pull/1250))

## 0.56.1

## 0.56.0

### Minor Changes

- forbid multicall for more than one function that returns heap types, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1217](https://github.com/FuelLabs/fuels-ts/pull/1217))
- Ensure asm from wasm is initialzed, by [@camsjams](https://github.com/camsjams) (See [#1240](https://github.com/FuelLabs/fuels-ts/pull/1240))
- 🐞 Fix gas call forwarding logic, by [@camsjams](https://github.com/camsjams) (See [#1241](https://github.com/FuelLabs/fuels-ts/pull/1241))

## 0.55.0

### Minor Changes

- improve transaction api for using predicates on custom transactions, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1216](https://github.com/FuelLabs/fuels-ts/pull/1216))

## 0.54.1

### Patch Changes

- Upgrading vm/wasm libs, by [@arboleya](https://github.com/arboleya) (See [#1226](https://github.com/FuelLabs/fuels-ts/pull/1226))

## 0.54.0

## 0.53.0

### Minor Changes

- Added vector output, by [@camsjams](https://github.com/camsjams) (See [#1183](https://github.com/FuelLabs/fuels-ts/pull/1183))

## 0.52.0

## 0.51.0

### Minor Changes

- upgrade fuel-core to 0.20.3, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1112](https://github.com/FuelLabs/fuels-ts/pull/1112))

## 0.50.0

### Minor Changes

- use simulate instead of get on BaseInvocationScope class, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1179](https://github.com/FuelLabs/fuels-ts/pull/1179))
- improve transaction response, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1108](https://github.com/FuelLabs/fuels-ts/pull/1108))

## 0.49.1

## 0.49.0

## 0.48.2

### Patch Changes

- Deprecate tx funding call option as all txs require a spendable input, by [@danielbate](https://github.com/danielbate) (See [#1136](https://github.com/FuelLabs/fuels-ts/pull/1136))

## 0.48.1

## 0.48.0

## 0.47.0

### Minor Changes

- Purged codebase of old ABI format, by [@nedsalk](https://github.com/nedsalk) (See [#1094](https://github.com/FuelLabs/fuels-ts/pull/1094))
- Added improved Vector support, by [@camsjams](https://github.com/camsjams) (See [#1046](https://github.com/FuelLabs/fuels-ts/pull/1046))

## 0.46.0

### Minor Changes

- Update fuel core version to 0.19.0, by [@danielbate](https://github.com/danielbate) (See [#1085](https://github.com/FuelLabs/fuels-ts/pull/1085))
- Improve usability of `ScriptTransactionRequest` and document, by [@danielbate](https://github.com/danielbate) (See [#1072](https://github.com/FuelLabs/fuels-ts/pull/1072))

### Patch Changes

- Reshaping `forc-bin` package for publishing, by [@arboleya](https://github.com/arboleya) (See [#1073](https://github.com/FuelLabs/fuels-ts/pull/1073))
- Removing `publishConfigs`, using `.dts` files with declaration maps (`.dts.map`), by [@arboleya](https://github.com/arboleya) (See [#1055](https://github.com/FuelLabs/fuels-ts/pull/1055))

## 0.45.0

### Minor Changes

- Upgrade to fuel-core 0.18.1 and forc 0.40.1, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#986](https://github.com/FuelLabs/fuels-ts/pull/986))

### Patch Changes

- 🐞 Fixing multicall script instruction, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#986](https://github.com/FuelLabs/fuels-ts/pull/986))

## 0.44.2

## 0.44.1

### Patch Changes

- 🐞 Fixing type's configs for multi-entry packages, by [@arboleya](https://github.com/arboleya) (See [#1035](https://github.com/FuelLabs/fuels-ts/pull/1035))

## 0.44.0

### Minor Changes

- Revamping all packages configs, enabling local installation, by [@arboleya](https://github.com/arboleya) (See [#984](https://github.com/FuelLabs/fuels-ts/pull/984))

## 0.43.1

## 0.43.0

### Patch Changes

- Updated dependencies [[`7d9017d0`](https://github.com/FuelLabs/fuels-ts/commit/7d9017d03d602e6fb32c16f41b503afecfa0f901), [`0b3c342b`](https://github.com/FuelLabs/fuels-ts/commit/0b3c342b395bca48b1c274d3d99cb3fc61eef9a3)]:
  - @fuel-ts/abi-coder@0.43.0
  - @fuel-ts/providers@0.43.0
  - @fuel-ts/transactions@0.43.0
  - @fuel-ts/wallet@0.43.0
  - @fuel-ts/address@0.43.0
  - @fuel-ts/interfaces@0.43.0
  - @fuel-ts/math@0.43.0
  - @fuel-ts/versions@0.43.0

## 0.42.0

### Patch Changes

- Updated dependencies [[`5b0ce1c0`](https://github.com/FuelLabs/fuels-ts/commit/5b0ce1c03e16702b6101b1f299020d7c70e85505), [`41da3655`](https://github.com/FuelLabs/fuels-ts/commit/41da3655d8a6b7a4633e0fdd3f35622ed24bbd90), [`eda13d72`](https://github.com/FuelLabs/fuels-ts/commit/eda13d72c32f72652a34f926c4b9cf42ac36556c), [`3d1492a1`](https://github.com/FuelLabs/fuels-ts/commit/3d1492a13dee9e19aa1844098fa144680810abc2)]:
  - @fuel-ts/providers@0.42.0
  - @fuel-ts/abi-coder@0.42.0
  - @fuel-ts/versions@0.42.0
  - @fuel-ts/wallet@0.42.0
  - @fuel-ts/transactions@0.42.0
  - @fuel-ts/address@0.42.0
  - @fuel-ts/interfaces@0.42.0
  - @fuel-ts/math@0.42.0

## 0.41.0

### Patch Changes

- Updated dependencies [[`8332026a`](https://github.com/FuelLabs/fuels-ts/commit/8332026aef44dcf17ace31dfb08a3114612a2ae5), [`bf6214cc`](https://github.com/FuelLabs/fuels-ts/commit/bf6214cc2c4be227974e7d64360c01c9875c772c), [`0ff4eeab`](https://github.com/FuelLabs/fuels-ts/commit/0ff4eeab67b4c6b6b224230193ab742a3103fa1e)]:
  - @fuel-ts/providers@0.41.0
  - @fuel-ts/wallet@0.41.0
  - @fuel-ts/abi-coder@0.41.0
  - @fuel-ts/address@0.41.0
  - @fuel-ts/interfaces@0.41.0
  - @fuel-ts/math@0.41.0
  - @fuel-ts/transactions@0.41.0
  - @fuel-ts/versions@0.41.0

## 0.40.0

### Patch Changes

- Updated dependencies [[`4321ac1b`](https://github.com/FuelLabs/fuels-ts/commit/4321ac1beacce0ed2e342942ef4a3997c1d34d10), [`d0eb7a39`](https://github.com/FuelLabs/fuels-ts/commit/d0eb7a39d2d5cd59cc45fede3826a327f158d5ea)]:
  - @fuel-ts/abi-coder@0.40.0
  - @fuel-ts/providers@0.40.0
  - @fuel-ts/transactions@0.40.0
  - @fuel-ts/wallet@0.40.0
  - @fuel-ts/address@0.40.0
  - @fuel-ts/interfaces@0.40.0
  - @fuel-ts/math@0.40.0
  - @fuel-ts/versions@0.40.0

## 0.39.1

### Patch Changes

- [#904](https://github.com/FuelLabs/fuels-ts/pull/904) [`2cd4d5da`](https://github.com/FuelLabs/fuels-ts/commit/2cd4d5da582ba6a1f7889387f577b6a823b6a8c7) Thanks [@danielbate](https://github.com/danielbate)! - Remove redundant falsy provider check from getBalance function within Contract class

- Updated dependencies [[`e31f2f57`](https://github.com/FuelLabs/fuels-ts/commit/e31f2f574b5d2e334b0c55360cdc1bb273d4ac47)]:
  - @fuel-ts/address@0.39.1
  - @fuel-ts/providers@0.39.1
  - @fuel-ts/transactions@0.39.1
  - @fuel-ts/wallet@0.39.1
  - @fuel-ts/abi-coder@0.39.1
  - @fuel-ts/interfaces@0.39.1
  - @fuel-ts/math@0.39.1
  - @fuel-ts/versions@0.39.1

## 0.39.0

### Minor Changes

- [#891](https://github.com/FuelLabs/fuels-ts/pull/891) [`63c906b2`](https://github.com/FuelLabs/fuels-ts/commit/63c906b25e9cdb65e52c5d77fb85f118400fc545) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - refact(abi-coder): encode/decode data inside functionFragment
  refact(abi-coder): include function selector and signature info, also if input data is pointer type

### Patch Changes

- Updated dependencies [[`a0beaa1d`](https://github.com/FuelLabs/fuels-ts/commit/a0beaa1d45f287aa566a42602f20744c71a37b32), [`63c906b2`](https://github.com/FuelLabs/fuels-ts/commit/63c906b25e9cdb65e52c5d77fb85f118400fc545), [`0522917f`](https://github.com/FuelLabs/fuels-ts/commit/0522917f64d05d992b7607740272e4954e991472), [`a8d27dc7`](https://github.com/FuelLabs/fuels-ts/commit/a8d27dc749b4c443fd0714da12b7a75ab56da6d7)]:
  - @fuel-ts/providers@0.39.0
  - @fuel-ts/abi-coder@0.39.0
  - @fuel-ts/interfaces@0.39.0
  - @fuel-ts/wallet@0.39.0
  - @fuel-ts/transactions@0.39.0
  - @fuel-ts/address@0.39.0
  - @fuel-ts/math@0.39.0
  - @fuel-ts/versions@0.39.0

## 0.38.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/wallet@0.38.1
  - @fuel-ts/abi-coder@0.38.1
  - @fuel-ts/address@0.38.1
  - @fuel-ts/interfaces@0.38.1
  - @fuel-ts/math@0.38.1
  - @fuel-ts/providers@0.38.1
  - @fuel-ts/transactions@0.38.1
  - @fuel-ts/versions@0.38.1

## 0.38.0

### Patch Changes

- [#833](https://github.com/FuelLabs/fuels-ts/pull/833) [`0873a883`](https://github.com/FuelLabs/fuels-ts/commit/0873a883d366a4efc6653a9c30079bb713769290) Thanks [@camsjams](https://github.com/camsjams)! - Update revert decoding to find reason

- Updated dependencies [[`653c8391`](https://github.com/FuelLabs/fuels-ts/commit/653c8391ece33a8f31598ea137452dd601dc7468), [`0873a883`](https://github.com/FuelLabs/fuels-ts/commit/0873a883d366a4efc6653a9c30079bb713769290)]:
  - @fuel-ts/interfaces@0.38.0
  - @fuel-ts/providers@0.38.0
  - @fuel-ts/versions@0.38.0
  - @fuel-ts/wallet@0.38.0
  - @fuel-ts/transactions@0.38.0
  - @fuel-ts/address@0.38.0
  - @fuel-ts/abi-coder@0.38.0
  - @fuel-ts/math@0.38.0

## 0.37.1

### Patch Changes

- Updated dependencies [[`0fedaa2b`](https://github.com/FuelLabs/fuels-ts/commit/0fedaa2bccfc3d4858d7e89aef929bc1d91bca8c)]:
  - @fuel-ts/versions@0.37.1
  - @fuel-ts/abi-coder@0.37.1
  - @fuel-ts/address@0.37.1
  - @fuel-ts/providers@0.37.1
  - @fuel-ts/transactions@0.37.1
  - @fuel-ts/wallet@0.37.1
  - @fuel-ts/interfaces@0.37.1
  - @fuel-ts/math@0.37.1

## 0.37.0

### Minor Changes

- [#852](https://github.com/FuelLabs/fuels-ts/pull/852) [`deeb2d9c`](https://github.com/FuelLabs/fuels-ts/commit/deeb2d9ca304e43e36ef0db5e7b46c14f2f4e8f3) Thanks [@arboleya](https://github.com/arboleya)! - Adding multi-type resolution support [also] for legacy projects

### Patch Changes

- Updated dependencies [[`deeb2d9c`](https://github.com/FuelLabs/fuels-ts/commit/deeb2d9ca304e43e36ef0db5e7b46c14f2f4e8f3)]:
  - @fuel-ts/math@0.37.0
  - @fuel-ts/transactions@0.37.0
  - @fuel-ts/versions@0.37.0
  - @fuel-ts/wallet@0.37.0
  - @fuel-ts/abi-coder@0.37.0
  - @fuel-ts/providers@0.37.0
  - @fuel-ts/address@0.37.0
  - @fuel-ts/interfaces@0.37.0

## 0.36.0

### Minor Changes

- [#820](https://github.com/FuelLabs/fuels-ts/pull/820) [`3cb39443`](https://github.com/FuelLabs/fuels-ts/commit/3cb394431a63f5294edf7e33207214eabf439ef5) Thanks [@Dhaiwat10](https://github.com/Dhaiwat10)! - The `@fuel-ts/constants` package has now been deleted. ALl constants have now been moved to `<package_name>/configs` for the respective package. They are all also exported by the umbrella `fuels` package.

### Patch Changes

- [#844](https://github.com/FuelLabs/fuels-ts/pull/844) [`1de9693a`](https://github.com/FuelLabs/fuels-ts/commit/1de9693a059501243bfa7b826231fd0fff10abcd) Thanks [@arboleya](https://github.com/arboleya)! - Adding missing `tsup` settings for individual `configs` entry points

- Updated dependencies [[`1613399e`](https://github.com/FuelLabs/fuels-ts/commit/1613399e97fc3ce63cdefa00ccff938e10f9fb9a), [`d9f8c8c0`](https://github.com/FuelLabs/fuels-ts/commit/d9f8c8c0e993cc1abca19877eafd617ca0d2ee38), [`3cb39443`](https://github.com/FuelLabs/fuels-ts/commit/3cb394431a63f5294edf7e33207214eabf439ef5), [`dd7b1cab`](https://github.com/FuelLabs/fuels-ts/commit/dd7b1cab0e7c4a5234383ce6fc34f041ee6d03a9), [`1de9693a`](https://github.com/FuelLabs/fuels-ts/commit/1de9693a059501243bfa7b826231fd0fff10abcd)]:
  - @fuel-ts/abi-coder@0.36.0
  - @fuel-ts/wallet@0.36.0
  - @fuel-ts/address@0.36.0
  - @fuel-ts/math@0.36.0
  - @fuel-ts/providers@0.36.0
  - @fuel-ts/transactions@0.36.0
  - @fuel-ts/interfaces@0.36.0
  - @fuel-ts/versions@0.36.0

## 0.35.0

### Patch Changes

- [#819](https://github.com/FuelLabs/fuels-ts/pull/819) [`f4e1028a`](https://github.com/FuelLabs/fuels-ts/commit/f4e1028acd5a583d12662dd07ca0d17084a35be2) Thanks [@arboleya](https://github.com/arboleya)! - Adjusting export fields for all packages

- Updated dependencies [[`f4e1028a`](https://github.com/FuelLabs/fuels-ts/commit/f4e1028acd5a583d12662dd07ca0d17084a35be2)]:
  - @fuel-ts/abi-coder@0.35.0
  - @fuel-ts/address@0.35.0
  - @fuel-ts/constants@0.35.0
  - @fuel-ts/interfaces@0.35.0
  - @fuel-ts/math@0.35.0
  - @fuel-ts/providers@0.35.0
  - @fuel-ts/transactions@0.35.0
  - @fuel-ts/versions@0.35.0
  - @fuel-ts/wallet@0.35.0

## 0.34.1

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/address@0.34.1
  - @fuel-ts/wallet@0.34.1
  - @fuel-ts/abi-coder@0.34.1
  - @fuel-ts/constants@0.34.1
  - @fuel-ts/interfaces@0.34.1
  - @fuel-ts/math@0.34.1
  - @fuel-ts/providers@0.34.1
  - @fuel-ts/transactions@0.34.1
  - @fuel-ts/versions@0.34.1

## 0.34.0

### Minor Changes

- [#806](https://github.com/FuelLabs/fuels-ts/pull/806) [`ec05f27b`](https://github.com/FuelLabs/fuels-ts/commit/ec05f27bc2920b5779ffdbdb515965498881d521) Thanks [@Torres-ssf](https://github.com/Torres-ssf)! - improve receipts evaluation at callResultToScriptResult

### Patch Changes

- Updated dependencies [[`c7cb8ac2`](https://github.com/FuelLabs/fuels-ts/commit/c7cb8ac2e268b860a41d29927814c24339f8514a)]:
  - @fuel-ts/abi-coder@0.34.0
  - @fuel-ts/wallet@0.34.0
  - @fuel-ts/providers@0.34.0
  - @fuel-ts/transactions@0.34.0
  - @fuel-ts/address@0.34.0
  - @fuel-ts/constants@0.34.0
  - @fuel-ts/interfaces@0.34.0
  - @fuel-ts/math@0.34.0
  - @fuel-ts/versions@0.34.0

## 0.33.0

### Patch Changes

- Updated dependencies [[`da3bc00a`](https://github.com/FuelLabs/fuels-ts/commit/da3bc00a29e7ef8f378afdb8bfb99d962be0dce3), [`5ba6ade0`](https://github.com/FuelLabs/fuels-ts/commit/5ba6ade0c5176e97a0f9f9b16835f8dd37408313)]:
  - @fuel-ts/providers@0.33.0
  - @fuel-ts/abi-coder@0.33.0
  - @fuel-ts/wallet@0.33.0
  - @fuel-ts/transactions@0.33.0
  - @fuel-ts/address@0.33.0
  - @fuel-ts/constants@0.33.0
  - @fuel-ts/interfaces@0.33.0
  - @fuel-ts/math@0.33.0
  - @fuel-ts/versions@0.33.0
