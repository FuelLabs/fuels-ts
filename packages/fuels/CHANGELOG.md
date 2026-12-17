# Change Log

## 0.105.0

### Patch Changes

- f2d7a6b: chore(deps): update dependencies with security advisories
- Updated dependencies [d1f4224]
- Updated dependencies [f2d7a6b]
- Updated dependencies [668a6a7]
  - @fuel-ts/utils@0.105.0
  - @fuel-ts/abi-typegen@0.105.0
  - @fuel-ts/math@0.105.0
  - @fuel-ts/account@0.105.0
  - @fuel-ts/transactions@0.105.0
  - @fuel-ts/abi-coder@0.105.0
  - @fuel-ts/address@0.105.0
  - @fuel-ts/contract@0.105.0
  - @fuel-ts/crypto@0.105.0
  - @fuel-ts/hasher@0.105.0
  - @fuel-ts/program@0.105.0
  - @fuel-ts/recipes@0.105.0
  - @fuel-ts/script@0.105.0
  - @fuel-ts/errors@0.105.0
  - @fuel-ts/versions@0.105.0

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
  - @fuel-ts/contract@0.104.0
  - @fuel-ts/program@0.104.0
  - @fuel-ts/transactions@0.104.0
  - @fuel-ts/versions@0.104.0
  - @fuel-ts/utils@0.104.0
  - @fuel-ts/recipes@0.104.0
  - @fuel-ts/script@0.104.0
  - @fuel-ts/abi-typegen@0.104.0
  - @fuel-ts/errors@0.104.0
  - @fuel-ts/abi-coder@0.104.0
  - @fuel-ts/address@0.104.0
  - @fuel-ts/crypto@0.104.0
  - @fuel-ts/hasher@0.104.0
  - @fuel-ts/math@0.104.0

## 0.103.0

### Patch Changes

- Updated dependencies [014a606]
  - @fuel-ts/account@0.103.0
  - @fuel-ts/contract@0.103.0
  - @fuel-ts/program@0.103.0
  - @fuel-ts/recipes@0.103.0
  - @fuel-ts/script@0.103.0
  - @fuel-ts/abi-coder@0.103.0
  - @fuel-ts/abi-typegen@0.103.0
  - @fuel-ts/address@0.103.0
  - @fuel-ts/crypto@0.103.0
  - @fuel-ts/errors@0.103.0
  - @fuel-ts/hasher@0.103.0
  - @fuel-ts/math@0.103.0
  - @fuel-ts/transactions@0.103.0
  - @fuel-ts/utils@0.103.0
  - @fuel-ts/versions@0.103.0

## 0.102.0

### Minor Changes

- f4be76c: chore!: upgrade `fuel-core` to `0.44.0`

### Patch Changes

- Updated dependencies [25bb824]
- Updated dependencies [f4be76c]
- Updated dependencies [e0e4422]
- Updated dependencies [215f9f2]
- Updated dependencies [c9e0c5a]
  - @fuel-ts/contract@0.102.0
  - @fuel-ts/account@0.102.0
  - @fuel-ts/program@0.102.0
  - @fuel-ts/utils@0.102.0
  - @fuel-ts/versions@0.102.0
  - @fuel-ts/transactions@0.102.0
  - @fuel-ts/recipes@0.102.0
  - @fuel-ts/script@0.102.0
  - @fuel-ts/abi-coder@0.102.0
  - @fuel-ts/abi-typegen@0.102.0
  - @fuel-ts/address@0.102.0
  - @fuel-ts/crypto@0.102.0
  - @fuel-ts/hasher@0.102.0
  - @fuel-ts/errors@0.102.0
  - @fuel-ts/math@0.102.0

## 0.101.3

### Patch Changes

- c73a417: chore: upgrade `esbuild` dependency
- Updated dependencies [7def0a5]
- Updated dependencies [4e018a5]
- Updated dependencies [eefaa74]
- Updated dependencies [c8b6d0e]
- Updated dependencies [b0aa106]
- Updated dependencies [55ad003]
  - @fuel-ts/account@0.101.3
  - @fuel-ts/errors@0.101.3
  - @fuel-ts/program@0.101.3
  - @fuel-ts/contract@0.101.3
  - @fuel-ts/recipes@0.101.3
  - @fuel-ts/script@0.101.3
  - @fuel-ts/abi-coder@0.101.3
  - @fuel-ts/abi-typegen@0.101.3
  - @fuel-ts/address@0.101.3
  - @fuel-ts/crypto@0.101.3
  - @fuel-ts/math@0.101.3
  - @fuel-ts/transactions@0.101.3
  - @fuel-ts/utils@0.101.3
  - @fuel-ts/hasher@0.101.3
  - @fuel-ts/versions@0.101.3

## 0.101.2

### Patch Changes

- d807385: chore: updated dependencies
- 8c19d93: chore: support Node 24 - depreciate Node 18
- Updated dependencies [ec2ac46]
- Updated dependencies [8c19d93]
- Updated dependencies [bfb62ad]
- Updated dependencies [0d71065]
  - @fuel-ts/account@0.101.2
  - @fuel-ts/transactions@0.101.2
  - @fuel-ts/abi-typegen@0.101.2
  - @fuel-ts/abi-coder@0.101.2
  - @fuel-ts/contract@0.101.2
  - @fuel-ts/versions@0.101.2
  - @fuel-ts/address@0.101.2
  - @fuel-ts/program@0.101.2
  - @fuel-ts/recipes@0.101.2
  - @fuel-ts/crypto@0.101.2
  - @fuel-ts/errors@0.101.2
  - @fuel-ts/hasher@0.101.2
  - @fuel-ts/script@0.101.2
  - @fuel-ts/utils@0.101.2
  - @fuel-ts/math@0.101.2

## 0.101.1

### Patch Changes

- Updated dependencies [52dfa5b]
  - @fuel-ts/account@0.101.1
  - @fuel-ts/contract@0.101.1
  - @fuel-ts/program@0.101.1
  - @fuel-ts/recipes@0.101.1
  - @fuel-ts/script@0.101.1
  - @fuel-ts/abi-coder@0.101.1
  - @fuel-ts/abi-typegen@0.101.1
  - @fuel-ts/address@0.101.1
  - @fuel-ts/crypto@0.101.1
  - @fuel-ts/errors@0.101.1
  - @fuel-ts/hasher@0.101.1
  - @fuel-ts/math@0.101.1
  - @fuel-ts/transactions@0.101.1
  - @fuel-ts/utils@0.101.1
  - @fuel-ts/versions@0.101.1

## 0.101.0

### Patch Changes

- Updated dependencies [68df54a]
- Updated dependencies [388ad98]
- Updated dependencies [e91eb6c]
- Updated dependencies [4cbd72c]
- Updated dependencies [842e0f3]
  - @fuel-ts/program@0.101.0
  - @fuel-ts/account@0.101.0
  - @fuel-ts/contract@0.101.0
  - @fuel-ts/recipes@0.101.0
  - @fuel-ts/script@0.101.0
  - @fuel-ts/abi-coder@0.101.0
  - @fuel-ts/abi-typegen@0.101.0
  - @fuel-ts/address@0.101.0
  - @fuel-ts/crypto@0.101.0
  - @fuel-ts/errors@0.101.0
  - @fuel-ts/hasher@0.101.0
  - @fuel-ts/math@0.101.0
  - @fuel-ts/transactions@0.101.0
  - @fuel-ts/utils@0.101.0
  - @fuel-ts/versions@0.101.0

## 0.100.6

### Patch Changes

- Updated dependencies [303379c]
  - @fuel-ts/account@0.100.6
  - @fuel-ts/contract@0.100.6
  - @fuel-ts/program@0.100.6
  - @fuel-ts/recipes@0.100.6
  - @fuel-ts/script@0.100.6
  - @fuel-ts/abi-coder@0.100.6
  - @fuel-ts/abi-typegen@0.100.6
  - @fuel-ts/address@0.100.6
  - @fuel-ts/crypto@0.100.6
  - @fuel-ts/errors@0.100.6
  - @fuel-ts/hasher@0.100.6
  - @fuel-ts/math@0.100.6
  - @fuel-ts/transactions@0.100.6
  - @fuel-ts/utils@0.100.6
  - @fuel-ts/versions@0.100.6

## 0.100.5

### Patch Changes

- Updated dependencies [0a8b276]
- Updated dependencies [03b151b]
- Updated dependencies [416e9e7]
  - @fuel-ts/account@0.100.5
  - @fuel-ts/contract@0.100.5
  - @fuel-ts/program@0.100.5
  - @fuel-ts/recipes@0.100.5
  - @fuel-ts/script@0.100.5
  - @fuel-ts/abi-coder@0.100.5
  - @fuel-ts/abi-typegen@0.100.5
  - @fuel-ts/address@0.100.5
  - @fuel-ts/crypto@0.100.5
  - @fuel-ts/errors@0.100.5
  - @fuel-ts/hasher@0.100.5
  - @fuel-ts/math@0.100.5
  - @fuel-ts/transactions@0.100.5
  - @fuel-ts/utils@0.100.5
  - @fuel-ts/versions@0.100.5

## 0.100.4

### Patch Changes

- 640d613: feat: re-exporting `@fuels/vm-asm` as `FuelAsm` from `fuels`
- 2336a8d: chore: various fixes for suppressing build noise
- Updated dependencies [efcce41]
- Updated dependencies [04fc7b5]
- Updated dependencies [5a57b97]
- Updated dependencies [f534210]
- Updated dependencies [ec13d29]
- Updated dependencies [3bb0eb7]
- Updated dependencies [dbed315]
  - @fuel-ts/contract@0.100.4
  - @fuel-ts/account@0.100.4
  - @fuel-ts/program@0.100.4
  - @fuel-ts/errors@0.100.4
  - @fuel-ts/transactions@0.100.4
  - @fuel-ts/versions@0.100.4
  - @fuel-ts/recipes@0.100.4
  - @fuel-ts/script@0.100.4
  - @fuel-ts/abi-coder@0.100.4
  - @fuel-ts/abi-typegen@0.100.4
  - @fuel-ts/address@0.100.4
  - @fuel-ts/crypto@0.100.4
  - @fuel-ts/math@0.100.4
  - @fuel-ts/utils@0.100.4
  - @fuel-ts/hasher@0.100.4

## 0.100.3

### Patch Changes

- Updated dependencies [5c40eb9]
- Updated dependencies [e677921]
  - @fuel-ts/account@0.100.3
  - @fuel-ts/program@0.100.3
  - @fuel-ts/contract@0.100.3
  - @fuel-ts/recipes@0.100.3
  - @fuel-ts/script@0.100.3
  - @fuel-ts/abi-coder@0.100.3
  - @fuel-ts/abi-typegen@0.100.3
  - @fuel-ts/address@0.100.3
  - @fuel-ts/crypto@0.100.3
  - @fuel-ts/errors@0.100.3
  - @fuel-ts/hasher@0.100.3
  - @fuel-ts/math@0.100.3
  - @fuel-ts/transactions@0.100.3
  - @fuel-ts/utils@0.100.3
  - @fuel-ts/versions@0.100.3

## 0.100.2

### Patch Changes

- Updated dependencies [e909d54]
  - @fuel-ts/account@0.100.2
  - @fuel-ts/errors@0.100.2
  - @fuel-ts/contract@0.100.2
  - @fuel-ts/program@0.100.2
  - @fuel-ts/recipes@0.100.2
  - @fuel-ts/script@0.100.2
  - @fuel-ts/abi-coder@0.100.2
  - @fuel-ts/abi-typegen@0.100.2
  - @fuel-ts/address@0.100.2
  - @fuel-ts/crypto@0.100.2
  - @fuel-ts/math@0.100.2
  - @fuel-ts/transactions@0.100.2
  - @fuel-ts/utils@0.100.2
  - @fuel-ts/hasher@0.100.2
  - @fuel-ts/versions@0.100.2

## 0.100.1

### Patch Changes

- Updated dependencies [fdefaba]
- Updated dependencies [bb6a76c]
  - @fuel-ts/account@0.100.1
  - @fuel-ts/program@0.100.1
  - @fuel-ts/contract@0.100.1
  - @fuel-ts/recipes@0.100.1
  - @fuel-ts/script@0.100.1
  - @fuel-ts/abi-coder@0.100.1
  - @fuel-ts/abi-typegen@0.100.1
  - @fuel-ts/address@0.100.1
  - @fuel-ts/crypto@0.100.1
  - @fuel-ts/errors@0.100.1
  - @fuel-ts/hasher@0.100.1
  - @fuel-ts/math@0.100.1
  - @fuel-ts/transactions@0.100.1
  - @fuel-ts/utils@0.100.1
  - @fuel-ts/versions@0.100.1

## 0.100.0

### Patch Changes

- f254f3a: chore: upgraded various dependencies
- 6eb113c: chore: upgrade NPM package versions
- 0429278: fix: improve `fuels init` directory detection
- 6f32228: fix: favour `.ts` over `.d.ts` files in `@fuel-ts/abi-typegen`
- Updated dependencies [3af8692]
- Updated dependencies [6668336]
- Updated dependencies [1277ae6]
- Updated dependencies [68877c3]
- Updated dependencies [f254f3a]
- Updated dependencies [260f64f]
- Updated dependencies [0fd8a82]
- Updated dependencies [b42f056]
- Updated dependencies [fc18871]
- Updated dependencies [6b3753d]
- Updated dependencies [6eb113c]
- Updated dependencies [da33ca5]
- Updated dependencies [c5c8403]
- Updated dependencies [f41887f]
- Updated dependencies [e48b0e9]
- Updated dependencies [817bf13]
- Updated dependencies [6d3cafb]
- Updated dependencies [6f32228]
- Updated dependencies [521292a]
- Updated dependencies [ff97a6e]
- Updated dependencies [194e31f]
  - @fuel-ts/account@0.100.0
  - @fuel-ts/utils@0.100.0
  - @fuel-ts/abi-typegen@0.100.0
  - @fuel-ts/versions@0.100.0
  - @fuel-ts/hasher@0.100.0
  - @fuel-ts/program@0.100.0
  - @fuel-ts/abi-coder@0.100.0
  - @fuel-ts/address@0.100.0
  - @fuel-ts/crypto@0.100.0
  - @fuel-ts/transactions@0.100.0
  - @fuel-ts/contract@0.100.0
  - @fuel-ts/recipes@0.100.0
  - @fuel-ts/errors@0.100.0
  - @fuel-ts/script@0.100.0
  - @fuel-ts/math@0.100.0

## 0.99.0

### Patch Changes

- 43dc5ee: fix: `fuels dev` hangs after compilation errors
- c822522: feat: enable `fuels` callbacks to be asynchronous
- Updated dependencies [edefe59]
- Updated dependencies [4428556]
- Updated dependencies [f3d5240]
- Updated dependencies [86b8e94]
- Updated dependencies [e5251e2]
- Updated dependencies [f986891]
- Updated dependencies [d35ccb7]
- Updated dependencies [ab56ded]
- Updated dependencies [69e1ba8]
- Updated dependencies [ec84b8a]
- Updated dependencies [d1825c9]
- Updated dependencies [f7f0f0a]
- Updated dependencies [d591df0]
- Updated dependencies [baab80c]
- Updated dependencies [8030180]
- Updated dependencies [68e4b5a]
- Updated dependencies [56adcc5]
- Updated dependencies [b3bb765]
- Updated dependencies [45cc32e]
  - @fuel-ts/account@0.99.0
  - @fuel-ts/address@0.99.0
  - @fuel-ts/program@0.99.0
  - @fuel-ts/versions@0.99.0
  - @fuel-ts/abi-coder@0.99.0
  - @fuel-ts/utils@0.99.0
  - @fuel-ts/contract@0.99.0
  - @fuel-ts/abi-typegen@0.99.0
  - @fuel-ts/recipes@0.99.0
  - @fuel-ts/transactions@0.99.0
  - @fuel-ts/errors@0.99.0
  - @fuel-ts/math@0.99.0
  - @fuel-ts/script@0.99.0
  - @fuel-ts/crypto@0.99.0
  - @fuel-ts/hasher@0.99.0

## 0.98.0

### Minor Changes

- 458b7cf: feat!: making `provider` initialization `sync` again
- 0b4c3ab: chore!: redistributed the `@fuel-ts/interfaces` package

### Patch Changes

- 981b992: docs: improving getting started docs for `mainnet`
- 12e801e: chore: dependency pinning and auditing
- 11fcd7b: fix: paths and globals in `fuels init`
- 0fb6fa8: feat: add support for `--fuel-core-port` flag in `fuels init`
- f293646: fix: usage of `providerUrl` in `fuels dev` command
- a278e71: fix: unable to kill `fuels dev` with `pnpm`
- 68ef74d: chore: remove unused deps + update knip config
- Updated dependencies [12e801e]
- Updated dependencies [d5a696c]
- Updated dependencies [13977df]
- Updated dependencies [04ca73e]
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
- Updated dependencies [68ef74d]
  - @fuel-ts/transactions@0.98.0
  - @fuel-ts/abi-typegen@0.98.0
  - @fuel-ts/abi-coder@0.98.0
  - @fuel-ts/contract@0.98.0
  - @fuel-ts/versions@0.98.0
  - @fuel-ts/account@0.98.0
  - @fuel-ts/address@0.98.0
  - @fuel-ts/program@0.98.0
  - @fuel-ts/crypto@0.98.0
  - @fuel-ts/hasher@0.98.0
  - @fuel-ts/utils@0.98.0
  - @fuel-ts/math@0.98.0
  - @fuel-ts/script@0.98.0
  - @fuel-ts/recipes@0.98.0
  - @fuel-ts/errors@0.98.0

## 0.97.2

### Patch Changes

- ebe5ecd: chore: update internally used chain config
- Updated dependencies [0970bc4]
- Updated dependencies [5ec254d]
- Updated dependencies [896bf5b]
- Updated dependencies [ebe5ecd]
  - @fuel-ts/utils@0.97.2
  - @fuel-ts/versions@0.97.2
  - @fuel-ts/contract@0.97.2
  - @fuel-ts/account@0.97.2
  - @fuel-ts/abi-coder@0.97.2
  - @fuel-ts/abi-typegen@0.97.2
  - @fuel-ts/address@0.97.2
  - @fuel-ts/crypto@0.97.2
  - @fuel-ts/hasher@0.97.2
  - @fuel-ts/program@0.97.2
  - @fuel-ts/recipes@0.97.2
  - @fuel-ts/script@0.97.2
  - @fuel-ts/transactions@0.97.2
  - @fuel-ts/errors@0.97.2
  - @fuel-ts/merkle@0.97.2
  - @fuel-ts/math@0.97.2
  - @fuel-ts/interfaces@0.97.2

## 0.97.1

### Patch Changes

- 2cef020: fix: typegen and storage slots integration
- Updated dependencies [2cef020]
- Updated dependencies [260274a]
- Updated dependencies [c904a98]
- Updated dependencies [27e8808]
- Updated dependencies [7390114]
- Updated dependencies [3a178b0]
- Updated dependencies [165c49c]
- Updated dependencies [ef94263]
- Updated dependencies [283a684]
- Updated dependencies [6ab3e6b]
- Updated dependencies [4131e74]
  - @fuel-ts/abi-typegen@0.97.1
  - @fuel-ts/contract@0.97.1
  - @fuel-ts/account@0.97.1
  - @fuel-ts/abi-coder@0.97.1
  - @fuel-ts/address@0.97.1
  - @fuel-ts/program@0.97.1
  - @fuel-ts/script@0.97.1
  - @fuel-ts/math@0.97.1
  - @fuel-ts/interfaces@0.97.1
  - @fuel-ts/errors@0.97.1
  - @fuel-ts/versions@0.97.1
  - @fuel-ts/recipes@0.97.1
  - @fuel-ts/transactions@0.97.1
  - @fuel-ts/crypto@0.97.1
  - @fuel-ts/merkle@0.97.1
  - @fuel-ts/utils@0.97.1
  - @fuel-ts/hasher@0.97.1

## 0.97.0

### Minor Changes

- 5dee7ff: feat!: `onDeploy` fuels config supports all Sway program types

### Patch Changes

- 28e9ed8: build(deps): bump the deps-minor group with 20 updates
- f1500e4: feat: cache latest `fuels` version
- 64598d6: docs: add further snippets with new infrastructure
- 2b624a1: fix: bump proxy contract versions
- Updated dependencies [f607ba2]
- Updated dependencies [28e9ed8]
- Updated dependencies [c009812]
- Updated dependencies [b0e9c84]
- Updated dependencies [9dba357]
- Updated dependencies [82e35a4]
- Updated dependencies [8c77765]
- Updated dependencies [efdc721]
- Updated dependencies [eede61c]
- Updated dependencies [4e057d5]
- Updated dependencies [9a17971]
- Updated dependencies [7c162de]
- Updated dependencies [1226ac3]
- Updated dependencies [174876c]
  - @fuel-ts/account@0.97.0
  - @fuel-ts/contract@0.97.0
  - @fuel-ts/program@0.97.0
  - @fuel-ts/versions@0.97.0
  - @fuel-ts/errors@0.97.0
  - @fuel-ts/abi-typegen@0.97.0
  - @fuel-ts/transactions@0.97.0
  - @fuel-ts/script@0.97.0
  - @fuel-ts/utils@0.97.0
  - @fuel-ts/abi-coder@0.97.0
  - @fuel-ts/address@0.97.0
  - @fuel-ts/crypto@0.97.0
  - @fuel-ts/math@0.97.0
  - @fuel-ts/hasher@0.97.0
  - @fuel-ts/merkle@0.97.0
  - @fuel-ts/interfaces@0.97.0

## 0.96.1

### Patch Changes

- Updated dependencies [85072f7]
- Updated dependencies [eb3b6c9]
- Updated dependencies [6b7b6de]
- Updated dependencies [4ae041e]
- Updated dependencies [bdfd009]
- Updated dependencies [b78d032]
- Updated dependencies [987aed3]
  - @fuel-ts/account@0.96.1
  - @fuel-ts/versions@0.96.1
  - @fuel-ts/address@0.96.1
  - @fuel-ts/math@0.96.1
  - @fuel-ts/contract@0.96.1
  - @fuel-ts/program@0.96.1
  - @fuel-ts/script@0.96.1
  - @fuel-ts/abi-typegen@0.96.1
  - @fuel-ts/errors@0.96.1
  - @fuel-ts/utils@0.96.1
  - @fuel-ts/transactions@0.96.1
  - @fuel-ts/abi-coder@0.96.1
  - @fuel-ts/crypto@0.96.1
  - @fuel-ts/merkle@0.96.1
  - @fuel-ts/hasher@0.96.1
  - @fuel-ts/interfaces@0.96.1

## 0.96.0

### Patch Changes

- Updated dependencies [5bf6621]
  - @fuel-ts/address@0.96.0
  - @fuel-ts/account@0.96.0
  - @fuel-ts/program@0.96.0
  - @fuel-ts/script@0.96.0
  - @fuel-ts/transactions@0.96.0
  - @fuel-ts/contract@0.96.0
  - @fuel-ts/abi-coder@0.96.0
  - @fuel-ts/abi-typegen@0.96.0
  - @fuel-ts/crypto@0.96.0
  - @fuel-ts/errors@0.96.0
  - @fuel-ts/hasher@0.96.0
  - @fuel-ts/interfaces@0.96.0
  - @fuel-ts/math@0.96.0
  - @fuel-ts/merkle@0.96.0
  - @fuel-ts/utils@0.96.0
  - @fuel-ts/versions@0.96.0

## 0.95.0

### Patch Changes

- d4e839f: chore: `fuel-core@0.37.1`, `forc@0.65.1`, and `create-fuels` toolchains
- d968532: feat: add feature to check if hex is an account
- 735bb1c: chore: update `fuel-core` to `0.38.0`
- Updated dependencies [d4e839f]
- Updated dependencies [95a9650]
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
- Updated dependencies [04578ed]
- Updated dependencies [d1b4505]
  - @fuel-ts/versions@0.95.0
  - @fuel-ts/account@0.95.0
  - @fuel-ts/math@0.95.0
  - @fuel-ts/address@0.95.0
  - @fuel-ts/interfaces@0.95.0
  - @fuel-ts/abi-typegen@0.95.0
  - @fuel-ts/contract@0.95.0
  - @fuel-ts/script@0.95.0
  - @fuel-ts/errors@0.95.0
  - @fuel-ts/utils@0.95.0
  - @fuel-ts/program@0.95.0
  - @fuel-ts/abi-coder@0.95.0
  - @fuel-ts/crypto@0.95.0
  - @fuel-ts/merkle@0.95.0
  - @fuel-ts/transactions@0.95.0
  - @fuel-ts/hasher@0.95.0

## 0.94.9

### Patch Changes

- 83b0ea9: fix: proxy deploy with storage
- c2f0599: feat: deploying scripts and predicates
- 8ea97cc: build(deps): bump the deps-minor group with 9 updates
- Updated dependencies [5194a85]
- Updated dependencies [c2f0599]
  - @fuel-ts/account@0.94.9
  - @fuel-ts/contract@0.94.9
  - @fuel-ts/program@0.94.9
  - @fuel-ts/versions@0.94.9
  - @fuel-ts/script@0.94.9
  - @fuel-ts/abi-typegen@0.94.9
  - @fuel-ts/errors@0.94.9
  - @fuel-ts/utils@0.94.9
  - @fuel-ts/abi-coder@0.94.9
  - @fuel-ts/address@0.94.9
  - @fuel-ts/crypto@0.94.9
  - @fuel-ts/math@0.94.9
  - @fuel-ts/transactions@0.94.9
  - @fuel-ts/hasher@0.94.9
  - @fuel-ts/merkle@0.94.9
  - @fuel-ts/interfaces@0.94.9

## 0.94.8

### Patch Changes

- ebd82b0: chore: regenerate proxy artifacts during release
- Updated dependencies [f02fa88]
  - @fuel-ts/account@0.94.8
  - @fuel-ts/contract@0.94.8
  - @fuel-ts/program@0.94.8
  - @fuel-ts/script@0.94.8
  - @fuel-ts/abi-coder@0.94.8
  - @fuel-ts/abi-typegen@0.94.8
  - @fuel-ts/address@0.94.8
  - @fuel-ts/crypto@0.94.8
  - @fuel-ts/errors@0.94.8
  - @fuel-ts/hasher@0.94.8
  - @fuel-ts/interfaces@0.94.8
  - @fuel-ts/math@0.94.8
  - @fuel-ts/merkle@0.94.8
  - @fuel-ts/transactions@0.94.8
  - @fuel-ts/utils@0.94.8
  - @fuel-ts/versions@0.94.8

## 0.94.7

### Patch Changes

- 7cb3457: chore: fix deprecation on Commander method
- 431990d: chore: inform users if their `fuels` version is outdated
- 3ad28bf: feat: adding support for proxy contracts in `fuels deploy`
- 11d5fd6: build(deps): bump esbuild from 0.23.1 to 0.24.0
- Updated dependencies [47b5cd3]
- Updated dependencies [f46334d]
- Updated dependencies [431990d]
- Updated dependencies [20d2ac2]
- Updated dependencies [48db506]
- Updated dependencies [80df900]
- Updated dependencies [3048099]
- Updated dependencies [b869ee8]
- Updated dependencies [127ade0]
- Updated dependencies [600b781]
- Updated dependencies [3668a26]
  - @fuel-ts/versions@0.94.7
  - @fuel-ts/account@0.94.7
  - @fuel-ts/abi-typegen@0.94.7
  - @fuel-ts/abi-coder@0.94.7
  - @fuel-ts/transactions@0.94.7
  - @fuel-ts/interfaces@0.94.7
  - @fuel-ts/contract@0.94.7
  - @fuel-ts/address@0.94.7
  - @fuel-ts/program@0.94.7
  - @fuel-ts/crypto@0.94.7
  - @fuel-ts/errors@0.94.7
  - @fuel-ts/hasher@0.94.7
  - @fuel-ts/merkle@0.94.7
  - @fuel-ts/script@0.94.7
  - @fuel-ts/utils@0.94.7
  - @fuel-ts/math@0.94.7

## 0.94.6

### Patch Changes

- a9f31ca: build(deps): bump the deps group across 1 directory with 38 updates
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
- Updated dependencies [ccfa699]
  - @fuel-ts/transactions@0.94.6
  - @fuel-ts/account@0.94.6
  - @fuel-ts/abi-coder@0.94.6
  - @fuel-ts/abi-typegen@0.94.6
  - @fuel-ts/address@0.94.6
  - @fuel-ts/crypto@0.94.6
  - @fuel-ts/hasher@0.94.6
  - @fuel-ts/errors@0.94.6
  - @fuel-ts/contract@0.94.6
  - @fuel-ts/program@0.94.6
  - @fuel-ts/script@0.94.6
  - @fuel-ts/merkle@0.94.6
  - @fuel-ts/math@0.94.6
  - @fuel-ts/utils@0.94.6
  - @fuel-ts/interfaces@0.94.6
  - @fuel-ts/versions@0.94.6

## 0.94.5

### Patch Changes

- Updated dependencies [309b8d5]
- Updated dependencies [e9ad8d0]
- Updated dependencies [2ce9ce5]
- Updated dependencies [942b56b]
- Updated dependencies [37eab14]
- Updated dependencies [cffa075]
  - @fuel-ts/account@0.94.5
  - @fuel-ts/contract@0.94.5
  - @fuel-ts/versions@0.94.5
  - @fuel-ts/transactions@0.94.5
  - @fuel-ts/program@0.94.5
  - @fuel-ts/script@0.94.5
  - @fuel-ts/abi-typegen@0.94.5
  - @fuel-ts/errors@0.94.5
  - @fuel-ts/utils@0.94.5
  - @fuel-ts/abi-coder@0.94.5
  - @fuel-ts/address@0.94.5
  - @fuel-ts/crypto@0.94.5
  - @fuel-ts/math@0.94.5
  - @fuel-ts/hasher@0.94.5
  - @fuel-ts/merkle@0.94.5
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
  - @fuel-ts/contract@0.94.4
  - @fuel-ts/versions@0.94.4
  - @fuel-ts/errors@0.94.4
  - @fuel-ts/crypto@0.94.4
  - @fuel-ts/program@0.94.4
  - @fuel-ts/script@0.94.4
  - @fuel-ts/abi-typegen@0.94.4
  - @fuel-ts/utils@0.94.4
  - @fuel-ts/abi-coder@0.94.4
  - @fuel-ts/address@0.94.4
  - @fuel-ts/math@0.94.4
  - @fuel-ts/transactions@0.94.4
  - @fuel-ts/hasher@0.94.4
  - @fuel-ts/merkle@0.94.4
  - @fuel-ts/interfaces@0.94.4

## 0.94.3

### Patch Changes

- Updated dependencies [b67ded2]
- Updated dependencies [a36626a]
- Updated dependencies [2b45e8d]
- Updated dependencies [e286557]
  - @fuel-ts/versions@0.94.3
  - @fuel-ts/transactions@0.94.3
  - @fuel-ts/account@0.94.3
  - @fuel-ts/abi-coder@0.94.3
  - @fuel-ts/abi-typegen@0.94.3
  - @fuel-ts/contract@0.94.3
  - @fuel-ts/errors@0.94.3
  - @fuel-ts/utils@0.94.3
  - @fuel-ts/program@0.94.3
  - @fuel-ts/script@0.94.3
  - @fuel-ts/address@0.94.3
  - @fuel-ts/crypto@0.94.3
  - @fuel-ts/math@0.94.3
  - @fuel-ts/hasher@0.94.3
  - @fuel-ts/merkle@0.94.3
  - @fuel-ts/interfaces@0.94.3

## 0.94.2

### Patch Changes

- Updated dependencies [3b59f1f]
- Updated dependencies [01e2f0e]
- Updated dependencies [ccd94fc]
- Updated dependencies [986a247]
  - @fuel-ts/account@0.94.2
  - @fuel-ts/utils@0.94.2
  - @fuel-ts/versions@0.94.2
  - @fuel-ts/contract@0.94.2
  - @fuel-ts/program@0.94.2
  - @fuel-ts/script@0.94.2
  - @fuel-ts/abi-coder@0.94.2
  - @fuel-ts/abi-typegen@0.94.2
  - @fuel-ts/address@0.94.2
  - @fuel-ts/crypto@0.94.2
  - @fuel-ts/hasher@0.94.2
  - @fuel-ts/transactions@0.94.2
  - @fuel-ts/errors@0.94.2
  - @fuel-ts/merkle@0.94.2
  - @fuel-ts/math@0.94.2
  - @fuel-ts/interfaces@0.94.2

## 0.94.1

### Patch Changes

- Updated dependencies [9bba305]
- Updated dependencies [66c0454]
  - @fuel-ts/utils@0.94.1
  - @fuel-ts/abi-typegen@0.94.1
  - @fuel-ts/abi-coder@0.94.1
  - @fuel-ts/account@0.94.1
  - @fuel-ts/address@0.94.1
  - @fuel-ts/contract@0.94.1
  - @fuel-ts/crypto@0.94.1
  - @fuel-ts/hasher@0.94.1
  - @fuel-ts/program@0.94.1
  - @fuel-ts/script@0.94.1
  - @fuel-ts/transactions@0.94.1
  - @fuel-ts/merkle@0.94.1
  - @fuel-ts/errors@0.94.1
  - @fuel-ts/interfaces@0.94.1
  - @fuel-ts/math@0.94.1
  - @fuel-ts/versions@0.94.1

## 0.94.0

### Minor Changes

- 799db38: feat!: prettify `typegen` api

### Patch Changes

- 29c556d: fix: typegen reporting the correct versions
- 56018e3: chore!: deprecate `FUEL_NETWORK_URL` and `LOCAL_NETWORK_URL`
- 751d638: chore: switching `Error` to `FuelError`
- Updated dependencies [26cb189]
- Updated dependencies [c7e01b4]
- Updated dependencies [799db38]
- Updated dependencies [9309598]
- Updated dependencies [7f50d40]
- Updated dependencies [d875416]
- Updated dependencies [48ec97c]
- Updated dependencies [84dfdc5]
- Updated dependencies [29c556d]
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
- Updated dependencies [9156c02]
- Updated dependencies [1d2abd7]
- Updated dependencies [a056da3]
- Updated dependencies [9c07b00]
- Updated dependencies [fc39124]
- Updated dependencies [03ac550]
- Updated dependencies [b0c161f]
- Updated dependencies [25efc03]
  - @fuel-ts/account@0.94.0
  - @fuel-ts/abi-typegen@0.94.0
  - @fuel-ts/contract@0.94.0
  - @fuel-ts/versions@0.94.0
  - @fuel-ts/abi-coder@0.94.0
  - @fuel-ts/transactions@0.94.0
  - @fuel-ts/errors@0.94.0
  - @fuel-ts/script@0.94.0
  - @fuel-ts/utils@0.94.0
  - @fuel-ts/program@0.94.0
  - @fuel-ts/crypto@0.94.0
  - @fuel-ts/address@0.94.0
  - @fuel-ts/math@0.94.0
  - @fuel-ts/hasher@0.94.0
  - @fuel-ts/merkle@0.94.0
  - @fuel-ts/interfaces@0.94.0

## 0.93.0

### Patch Changes

- c99f56b: docs: added connector documentation
- Updated dependencies [6b3df9d]
- Updated dependencies [ad0a081]
- Updated dependencies [538d8b6]
- Updated dependencies [99794e4]
- Updated dependencies [d4c4e55]
- Updated dependencies [c99f56b]
- Updated dependencies [f3453b9]
- Updated dependencies [5b670a5]
- Updated dependencies [ad9adcd]
- Updated dependencies [16ee1bf]
  - @fuel-ts/abi-typegen@0.93.0
  - @fuel-ts/account@0.93.0
  - @fuel-ts/program@0.93.0
  - @fuel-ts/contract@0.93.0
  - @fuel-ts/versions@0.93.0
  - @fuel-ts/interfaces@0.93.0
  - @fuel-ts/transactions@0.93.0
  - @fuel-ts/errors@0.93.0
  - @fuel-ts/script@0.93.0
  - @fuel-ts/utils@0.93.0
  - @fuel-ts/abi-coder@0.93.0
  - @fuel-ts/address@0.93.0
  - @fuel-ts/crypto@0.93.0
  - @fuel-ts/hasher@0.93.0
  - @fuel-ts/math@0.93.0
  - @fuel-ts/merkle@0.93.0

## 0.92.1

### Patch Changes

- 9c20eb9: feat: add minified `fuels` distribution
- Updated dependencies [c62ae85]
- Updated dependencies [7579259]
  - @fuel-ts/account@0.92.1
  - @fuel-ts/program@0.92.1
  - @fuel-ts/contract@0.92.1
  - @fuel-ts/script@0.92.1
  - @fuel-ts/abi-coder@0.92.1
  - @fuel-ts/abi-typegen@0.92.1
  - @fuel-ts/address@0.92.1
  - @fuel-ts/crypto@0.92.1
  - @fuel-ts/errors@0.92.1
  - @fuel-ts/hasher@0.92.1
  - @fuel-ts/interfaces@0.92.1
  - @fuel-ts/math@0.92.1
  - @fuel-ts/merkle@0.92.1
  - @fuel-ts/transactions@0.92.1
  - @fuel-ts/utils@0.92.1
  - @fuel-ts/versions@0.92.1

## 0.92.0

### Minor Changes

- 98dbfbb: fix!: `launchNode.cleanup` not killing node in last test of test group
- 17bd929: feat!: made `deployContract` a non-blocking call

### Patch Changes

- 638eae3: build(deps-dev): bump the dev-deps group with 29 updates
- Updated dependencies [98dbfbb]
- Updated dependencies [f18a570]
- Updated dependencies [d0b5446]
- Updated dependencies [369feef]
- Updated dependencies [638eae3]
- Updated dependencies [4a3c184]
- Updated dependencies [74a00be]
- Updated dependencies [661b153]
- Updated dependencies [968ad03]
- Updated dependencies [44d51ee]
- Updated dependencies [17bd929]
- Updated dependencies [aa7e656]
  - @fuel-ts/account@0.92.0
  - @fuel-ts/contract@0.92.0
  - @fuel-ts/abi-typegen@0.92.0
  - @fuel-ts/versions@0.92.0
  - @fuel-ts/crypto@0.92.0
  - @fuel-ts/program@0.92.0
  - @fuel-ts/script@0.92.0
  - @fuel-ts/errors@0.92.0
  - @fuel-ts/utils@0.92.0
  - @fuel-ts/abi-coder@0.92.0
  - @fuel-ts/address@0.92.0
  - @fuel-ts/hasher@0.92.0
  - @fuel-ts/math@0.92.0
  - @fuel-ts/transactions@0.92.0
  - @fuel-ts/merkle@0.92.0
  - @fuel-ts/interfaces@0.92.0

## 0.91.0

### Minor Changes

- e159582: feat!: separate `onSuccess` events for the Fuels CLI
- a6c45fd: chore!: upgrade `commander` to`12.1.0`

### Patch Changes

- 7befc6a: fix!: stop piping into `process.stdout/stderr` and use `console.log`
- 041805f: chore: export test and cli utilities in `fuels` umbrella package
- a9ece17: build: add support for latest node versions
- 5599d96: build(deps): bump yup from 0.32.11 to 1.4.0
- 9a31f6a: build(deps): bump bundle-require from 4.0.1 to 5.0.0
- fbfe9b9: build(deps): bump handlebars from 4.7.7 to 4.7.8
- 52aba8c: build(deps): bump esbuild from 0.19.3 to 0.22.0
- Updated dependencies [ab1f8bf]
- Updated dependencies [7befc6a]
- Updated dependencies [a9ece17]
- Updated dependencies [34f1ac7]
- Updated dependencies [a6c45fd]
- Updated dependencies [31764d6]
- Updated dependencies [fbfe9b9]
- Updated dependencies [eec0806]
- Updated dependencies [0206568]
- Updated dependencies [3be2251]
- Updated dependencies [8676a9e]
- Updated dependencies [dddde62]
- Updated dependencies [6d63732]
  - @fuel-ts/account@0.91.0
  - @fuel-ts/abi-typegen@0.91.0
  - @fuel-ts/transactions@0.91.0
  - @fuel-ts/interfaces@0.91.0
  - @fuel-ts/abi-coder@0.91.0
  - @fuel-ts/contract@0.91.0
  - @fuel-ts/versions@0.91.0
  - @fuel-ts/address@0.91.0
  - @fuel-ts/program@0.91.0
  - @fuel-ts/crypto@0.91.0
  - @fuel-ts/errors@0.91.0
  - @fuel-ts/hasher@0.91.0
  - @fuel-ts/merkle@0.91.0
  - @fuel-ts/script@0.91.0
  - @fuel-ts/utils@0.91.0
  - @fuel-ts/math@0.91.0

## 0.90.0

### Minor Changes

- e165e37: chore!: upgrade fuel core to `0.28.0`
- 41dc617: fix!: updated chain assets, removed `beta-5` network

### Patch Changes

- bb5a123: feat!: add `launchTestNode` utility
- af3202c: feat: support for `bun`
- Updated dependencies [bb5a123]
- Updated dependencies [e165e37]
- Updated dependencies [1b9fb19]
- Updated dependencies [f8c57ef]
- Updated dependencies [1beab0e]
- Updated dependencies [69c3e51]
- Updated dependencies [b1dbe42]
- Updated dependencies [3db38af]
- Updated dependencies [439d0dc]
- Updated dependencies [81a77d3]
- Updated dependencies [436f040]
- Updated dependencies [af3202c]
- Updated dependencies [038d1f1]
- Updated dependencies [41dc617]
- Updated dependencies [90e8cba]
- Updated dependencies [be92daf]
  - @fuel-ts/utils@0.90.0
  - @fuel-ts/account@0.90.0
  - @fuel-ts/contract@0.90.0
  - @fuel-ts/versions@0.90.0
  - @fuel-ts/abi-coder@0.90.0
  - @fuel-ts/abi-typegen@0.90.0
  - @fuel-ts/program@0.90.0
  - @fuel-ts/address@0.90.0
  - @fuel-ts/crypto@0.90.0
  - @fuel-ts/hasher@0.90.0
  - @fuel-ts/script@0.90.0
  - @fuel-ts/transactions@0.90.0
  - @fuel-ts/errors@0.90.0
  - @fuel-ts/merkle@0.90.0
  - @fuel-ts/math@0.90.0
  - @fuel-ts/interfaces@0.90.0

## 0.89.2

### Patch Changes

- 78c2d73: fix: update testnet URL
- Updated dependencies [78c2d73]
  - @fuel-ts/account@0.89.2
  - @fuel-ts/contract@0.89.2
  - @fuel-ts/program@0.89.2
  - @fuel-ts/script@0.89.2
  - @fuel-ts/abi-coder@0.89.2
  - @fuel-ts/abi-typegen@0.89.2
  - @fuel-ts/address@0.89.2
  - @fuel-ts/crypto@0.89.2
  - @fuel-ts/errors@0.89.2
  - @fuel-ts/hasher@0.89.2
  - @fuel-ts/interfaces@0.89.2
  - @fuel-ts/math@0.89.2
  - @fuel-ts/merkle@0.89.2
  - @fuel-ts/transactions@0.89.2
  - @fuel-ts/utils@0.89.2
  - @fuel-ts/versions@0.89.2

## 0.89.1

### Patch Changes

- eb6460b: chore: upgrade to fuel core `0.27.0`
- Updated dependencies [eb6460b]
  - @fuel-ts/versions@0.89.1
  - @fuel-ts/account@0.89.1
  - @fuel-ts/program@0.89.1
  - @fuel-ts/utils@0.89.1
  - @fuel-ts/abi-typegen@0.89.1
  - @fuel-ts/errors@0.89.1
  - @fuel-ts/contract@0.89.1
  - @fuel-ts/script@0.89.1
  - @fuel-ts/abi-coder@0.89.1
  - @fuel-ts/address@0.89.1
  - @fuel-ts/crypto@0.89.1
  - @fuel-ts/hasher@0.89.1
  - @fuel-ts/transactions@0.89.1
  - @fuel-ts/math@0.89.1
  - @fuel-ts/merkle@0.89.1
  - @fuel-ts/interfaces@0.89.1

## 0.89.0

### Minor Changes

- 67afa32: chore!: remove built-in binaries for `forc` and `fuel-core`

### Patch Changes

- 267ae29: fix: reading of sway types when loading `fuels.config.ts`
- ba0f3d0: feat: add new `node` command to `fuels` CLI
- 80e0c23: chore: exporting `FuelError` class in umbrella package
- Updated dependencies [5a6ca46]
- Updated dependencies [20d73c5]
- Updated dependencies [ceef79a]
- Updated dependencies [67afa32]
- Updated dependencies [3b27bac]
- Updated dependencies [6d1db46]
- Updated dependencies [f83502e]
- Updated dependencies [4d65c8c]
- Updated dependencies [0b53b85]
- Updated dependencies [af3c143]
- Updated dependencies [685829b]
- Updated dependencies [7c08593]
- Updated dependencies [83bbb7f]
- Updated dependencies [a96c1fe]
- Updated dependencies [4c3b4c8]
- Updated dependencies [f76aa57]
  - @fuel-ts/utils@0.89.0
  - @fuel-ts/abi-typegen@0.89.0
  - @fuel-ts/account@0.89.0
  - @fuel-ts/versions@0.89.0
  - @fuel-ts/abi-coder@0.89.0
  - @fuel-ts/transactions@0.89.0
  - @fuel-ts/program@0.89.0
  - @fuel-ts/address@0.89.0
  - @fuel-ts/contract@0.89.0
  - @fuel-ts/crypto@0.89.0
  - @fuel-ts/hasher@0.89.0
  - @fuel-ts/script@0.89.0
  - @fuel-ts/errors@0.89.0
  - @fuel-ts/merkle@0.89.0
  - @fuel-ts/math@0.89.0
  - @fuel-ts/interfaces@0.89.0

## 0.88.1

### Patch Changes

- Updated dependencies [64b90a9]
  - @fuel-ts/abi-coder@0.88.1
  - @fuel-ts/account@0.88.1
  - @fuel-ts/contract@0.88.1
  - @fuel-ts/program@0.88.1
  - @fuel-ts/script@0.88.1
  - @fuel-ts/transactions@0.88.1
  - @fuel-ts/abi-typegen@0.88.1
  - @fuel-ts/address@0.88.1
  - @fuel-ts/crypto@0.88.1
  - @fuel-ts/errors@0.88.1
  - @fuel-ts/forc@0.88.1
  - @fuel-ts/fuel-core@0.88.1
  - @fuel-ts/hasher@0.88.1
  - @fuel-ts/interfaces@0.88.1
  - @fuel-ts/math@0.88.1
  - @fuel-ts/merkle@0.88.1
  - @fuel-ts/utils@0.88.1
  - @fuel-ts/versions@0.88.1

## 0.88.0

### Patch Changes

- Updated dependencies [d5116ce]
- Updated dependencies [3f86778]
- Updated dependencies [60337b5]
- Updated dependencies [0b8e1a8]
  - @fuel-ts/account@0.88.0
  - @fuel-ts/program@0.88.0
  - @fuel-ts/abi-coder@0.88.0
  - @fuel-ts/forc@0.88.0
  - @fuel-ts/contract@0.88.0
  - @fuel-ts/script@0.88.0
  - @fuel-ts/transactions@0.88.0
  - @fuel-ts/abi-typegen@0.88.0
  - @fuel-ts/address@0.88.0
  - @fuel-ts/crypto@0.88.0
  - @fuel-ts/errors@0.88.0
  - @fuel-ts/fuel-core@0.88.0
  - @fuel-ts/hasher@0.88.0
  - @fuel-ts/interfaces@0.88.0
  - @fuel-ts/math@0.88.0
  - @fuel-ts/merkle@0.88.0
  - @fuel-ts/utils@0.88.0
  - @fuel-ts/versions@0.88.0

## 0.87.0

### Patch Changes

- Updated dependencies [0da455a]
  - @fuel-ts/abi-coder@0.87.0
  - @fuel-ts/account@0.87.0
  - @fuel-ts/contract@0.87.0
  - @fuel-ts/program@0.87.0
  - @fuel-ts/script@0.87.0
  - @fuel-ts/transactions@0.87.0
  - @fuel-ts/abi-typegen@0.87.0
  - @fuel-ts/address@0.87.0
  - @fuel-ts/crypto@0.87.0
  - @fuel-ts/errors@0.87.0
  - @fuel-ts/forc@0.87.0
  - @fuel-ts/fuel-core@0.87.0
  - @fuel-ts/hasher@0.87.0
  - @fuel-ts/interfaces@0.87.0
  - @fuel-ts/math@0.87.0
  - @fuel-ts/merkle@0.87.0
  - @fuel-ts/utils@0.87.0
  - @fuel-ts/versions@0.87.0

## 0.86.0

### Patch Changes

- 8866c09: fix: ignore libraries in `fuels` CLI
- Updated dependencies [316c757]
- Updated dependencies [ee969d3]
- Updated dependencies [16196b6]
- Updated dependencies [0651a5f]
- Updated dependencies [64e9659]
  - @fuel-ts/account@0.86.0
  - @fuel-ts/crypto@0.86.0
  - @fuel-ts/utils@0.86.0
  - @fuel-ts/errors@0.86.0
  - @fuel-ts/abi-coder@0.86.0
  - @fuel-ts/transactions@0.86.0
  - @fuel-ts/versions@0.86.0
  - @fuel-ts/program@0.86.0
  - @fuel-ts/script@0.86.0
  - @fuel-ts/forc@0.86.0
  - @fuel-ts/contract@0.86.0
  - @fuel-ts/address@0.86.0
  - @fuel-ts/hasher@0.86.0
  - @fuel-ts/abi-typegen@0.86.0
  - @fuel-ts/math@0.86.0
  - @fuel-ts/merkle@0.86.0
  - @fuel-ts/fuel-core@0.86.0
  - @fuel-ts/interfaces@0.86.0

## 0.85.0

### Patch Changes

- c880c5e: fix: use an in memory DB rather than rocks DB for fuels CLI
- Updated dependencies [9bc893b]
- Updated dependencies [d0e9b1a]
- Updated dependencies [1115ade]
- Updated dependencies [fb0e12f]
- Updated dependencies [f7eacb4]
  - @fuel-ts/account@0.85.0
  - @fuel-ts/program@0.85.0
  - @fuel-ts/abi-typegen@0.85.0
  - @fuel-ts/errors@0.85.0
  - @fuel-ts/contract@0.85.0
  - @fuel-ts/script@0.85.0
  - @fuel-ts/abi-coder@0.85.0
  - @fuel-ts/address@0.85.0
  - @fuel-ts/crypto@0.85.0
  - @fuel-ts/math@0.85.0
  - @fuel-ts/transactions@0.85.0
  - @fuel-ts/utils@0.85.0
  - @fuel-ts/hasher@0.85.0
  - @fuel-ts/merkle@0.85.0
  - @fuel-ts/forc@0.85.0
  - @fuel-ts/fuel-core@0.85.0
  - @fuel-ts/interfaces@0.85.0
  - @fuel-ts/versions@0.85.0

## 0.84.0

### Patch Changes

- 86543ed: build: update deps
- Updated dependencies [86543ed]
- Updated dependencies [4aca0b8]
- Updated dependencies [6231f7a]
- Updated dependencies [2990edb]
- Updated dependencies [214f9fc]
- Updated dependencies [2dd75b9]
- Updated dependencies [506f788]
  - @fuel-ts/account@0.84.0
  - @fuel-ts/transactions@0.84.0
  - @fuel-ts/fuel-core@0.84.0
  - @fuel-ts/versions@0.84.0
  - @fuel-ts/program@0.84.0
  - @fuel-ts/script@0.84.0
  - @fuel-ts/utils@0.84.0
  - @fuel-ts/contract@0.84.0
  - @fuel-ts/abi-typegen@0.84.0
  - @fuel-ts/errors@0.84.0
  - @fuel-ts/abi-coder@0.84.0
  - @fuel-ts/address@0.84.0
  - @fuel-ts/crypto@0.84.0
  - @fuel-ts/hasher@0.84.0
  - @fuel-ts/math@0.84.0
  - @fuel-ts/merkle@0.84.0
  - @fuel-ts/forc@0.84.0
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
- Updated dependencies [60be295]
  - @fuel-ts/abi-coder@0.83.0
  - @fuel-ts/program@0.83.0
  - @fuel-ts/abi-typegen@0.83.0
  - @fuel-ts/versions@0.83.0
  - @fuel-ts/script@0.83.0
  - @fuel-ts/utils@0.83.0
  - @fuel-ts/forc@0.83.0
  - @fuel-ts/transactions@0.83.0
  - @fuel-ts/interfaces@0.83.0
  - @fuel-ts/fuel-core@0.83.0
  - @fuel-ts/contract@0.83.0
  - @fuel-ts/account@0.83.0
  - @fuel-ts/errors@0.83.0
  - @fuel-ts/address@0.83.0
  - @fuel-ts/crypto@0.83.0
  - @fuel-ts/hasher@0.83.0
  - @fuel-ts/math@0.83.0
  - @fuel-ts/merkle@0.83.0

## 0.82.0

### Patch Changes

- Updated dependencies [1542cdc]
- Updated dependencies [dd1b62b]
- Updated dependencies [1c8d8bf]
  - @fuel-ts/abi-typegen@0.82.0
  - @fuel-ts/abi-coder@0.82.0
  - @fuel-ts/account@0.82.0
  - @fuel-ts/contract@0.82.0
  - @fuel-ts/program@0.82.0
  - @fuel-ts/script@0.82.0
  - @fuel-ts/transactions@0.82.0
  - @fuel-ts/address@0.82.0
  - @fuel-ts/crypto@0.82.0
  - @fuel-ts/errors@0.82.0
  - @fuel-ts/forc@0.82.0
  - @fuel-ts/fuel-core@0.82.0
  - @fuel-ts/hasher@0.82.0
  - @fuel-ts/interfaces@0.82.0
  - @fuel-ts/math@0.82.0
  - @fuel-ts/merkle@0.82.0
  - @fuel-ts/utils@0.82.0
  - @fuel-ts/versions@0.82.0

## 0.81.0

### Minor Changes

- 1d92ce7: fix: runtime errors for ESM distributions

### Patch Changes

- Updated dependencies [1d92ce7]
- Updated dependencies [37743e8]
- Updated dependencies [3c0aacc]
- Updated dependencies [124099b]
  - @fuel-ts/abi-typegen@0.81.0
  - @fuel-ts/versions@0.81.0
  - @fuel-ts/abi-coder@0.81.0
  - @fuel-ts/contract@0.81.0
  - @fuel-ts/account@0.81.0
  - @fuel-ts/address@0.81.0
  - @fuel-ts/program@0.81.0
  - @fuel-ts/errors@0.81.0
  - @fuel-ts/hasher@0.81.0
  - @fuel-ts/merkle@0.81.0
  - @fuel-ts/script@0.81.0
  - @fuel-ts/utils@0.81.0
  - @fuel-ts/math@0.81.0
  - @fuel-ts/transactions@0.81.0
  - @fuel-ts/crypto@0.81.0
  - @fuel-ts/forc@0.81.0
  - @fuel-ts/fuel-core@0.81.0
  - @fuel-ts/interfaces@0.81.0

## 0.80.0

### Minor Changes

- 29d5303: chore!: enhance TX error handling and message formatting

### Patch Changes

- 29d5303: chore: handling `EADDRNOTAVAIL` errors on top of `ECONNREFUSED`
- 29d5303: fix: properly load env vars in `create-fuels` template, and add docs for fuels CLI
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
- Updated dependencies [29d5303]
  - @fuel-ts/abi-coder@0.80.0
  - @fuel-ts/transactions@0.80.0
  - @fuel-ts/program@0.80.0
  - @fuel-ts/forc@0.80.0
  - @fuel-ts/account@0.80.0
  - @fuel-ts/contract@0.80.0
  - @fuel-ts/errors@0.80.0
  - @fuel-ts/script@0.80.0
  - @fuel-ts/abi-typegen@0.80.0
  - @fuel-ts/address@0.80.0
  - @fuel-ts/crypto@0.80.0
  - @fuel-ts/math@0.80.0
  - @fuel-ts/utils@0.80.0
  - @fuel-ts/hasher@0.80.0
  - @fuel-ts/merkle@0.80.0
  - @fuel-ts/fuel-core@0.80.0
  - @fuel-ts/interfaces@0.80.0
  - @fuel-ts/versions@0.80.0

## 0.79.0

### Patch Changes

- Updated dependencies [3ebb9bcd]
- Updated dependencies [2db036e9]
- Updated dependencies [dc1b0925]
- Updated dependencies [df882f14]
  - @fuel-ts/abi-coder@0.79.0
  - @fuel-ts/account@0.79.0
  - @fuel-ts/interfaces@0.79.0
  - @fuel-ts/program@0.79.0
  - @fuel-ts/forc@0.79.0
  - @fuel-ts/versions@0.79.0
  - @fuel-ts/contract@0.79.0
  - @fuel-ts/script@0.79.0
  - @fuel-ts/transactions@0.79.0
  - @fuel-ts/abi-typegen@0.79.0
  - @fuel-ts/address@0.79.0
  - @fuel-ts/hasher@0.79.0
  - @fuel-ts/merkle@0.79.0
  - @fuel-ts/utils@0.79.0
  - @fuel-ts/errors@0.79.0
  - @fuel-ts/crypto@0.79.0
  - @fuel-ts/math@0.79.0
  - @fuel-ts/fuel-core@0.79.0

## 0.78.0

### Patch Changes

- Updated dependencies [9df48991]
- Updated dependencies [fabb7a89]
  - @fuel-ts/versions@0.78.0
  - @fuel-ts/account@0.78.0
  - @fuel-ts/abi-coder@0.78.0
  - @fuel-ts/abi-typegen@0.78.0
  - @fuel-ts/address@0.78.0
  - @fuel-ts/contract@0.78.0
  - @fuel-ts/errors@0.78.0
  - @fuel-ts/program@0.78.0
  - @fuel-ts/script@0.78.0
  - @fuel-ts/transactions@0.78.0
  - @fuel-ts/hasher@0.78.0
  - @fuel-ts/crypto@0.78.0
  - @fuel-ts/math@0.78.0
  - @fuel-ts/utils@0.78.0
  - @fuel-ts/merkle@0.78.0
  - @fuel-ts/forc@0.78.0
  - @fuel-ts/fuel-core@0.78.0
  - @fuel-ts/interfaces@0.78.0

## 0.77.0

### Patch Changes

- Better error message when `fuels` cli deployment fails due to unavailable node, by [@nedsalk](https://github.com/nedsalk) (See [#1854](https://github.com/FuelLabs/fuels-ts/pull/1854))

## 0.76.0

## 0.75.0

### Patch Changes

- Use interal utilities for arrayify, hexlify, concat and BytesLike, by [@danielbate](https://github.com/danielbate) (See [#1775](https://github.com/FuelLabs/fuels-ts/pull/1775))
- Adding new `forcBuildFlags` property to `fuels` config, by [@arboleya](https://github.com/arboleya) (See [#1788](https://github.com/FuelLabs/fuels-ts/pull/1788))

## 0.74.0

### Minor Changes

- restructure Account related packages, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1675](https://github.com/FuelLabs/fuels-ts/pull/1675))

## 0.73.0

### Patch Changes

- filter out tx properties for estimatePredicates query, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1713](https://github.com/FuelLabs/fuels-ts/pull/1713))
- Upgrading `forc` to `0.49.2`, by [@arboleya](https://github.com/arboleya) (See [#1707](https://github.com/FuelLabs/fuels-ts/pull/1707))

## 0.72.0

### Minor Changes

- chore!: share single chainconfig and `launchNode` utility throughout the codebase.
  - `startFuelCore` now re-uses `launchNode` instead of having its own node-launching logic
  - `@fuel-ts/utils` now exports a `defaultChainConfig` and a `defaultConsensusKey` which is used everywhere in the source code.
  - The `chainConfig.json` file inside the `.fuel-core` folder at the root also uses the same chain config. The `run-node` script has been modified to copy over the contents of the chain config file from the utils package.
  # Breaking Changes
  - Multiple fuel-core config-related options have been removed from `LaunchNodeOptions`:
  - `chainConfigPath`
  - `consensusKey`
  - `useInMemoryDb`
  - `poaInstant`
  - The only way to pass in these config values now is through the `args` property, i.e.:
  ````ts
  const { cleanup, ip, port } = await launchNode({
  args: ["--poa-interval-period", "750ms", "--poa-instant", "false"],
  });
  ```, by [@arboleya](https://github.com/arboleya) (See [#1495](https://github.com/FuelLabs/fuels-ts/pull/1495))
  ````

### Patch Changes

- 🐞 Fixing and internalizing `findBinPath` utility, by [@arboleya](https://github.com/arboleya) (See [#1495](https://github.com/FuelLabs/fuels-ts/pull/1495))

## 0.71.1

## 0.71.0

### Minor Changes

- Add `pnpm create fuels` CLI tool, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- built new js file specifically for cdnjs integration, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))

### Patch Changes

- Updating chain config for `fuels` CLI and `wallet` utils, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- 🐞 fix: replace the outdated `--manual_blocks_enabled` flag with `--debug` (fuel-core), by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))

## 0.70.1

## 0.70.0

### Minor Changes

- Add `pnpm create fuels` CLI tool, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1565](https://github.com/FuelLabs/fuels-ts/pull/1565))
- built new js file specifically for cdnjs integration, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1610](https://github.com/FuelLabs/fuels-ts/pull/1610))

### Patch Changes

- Updating chain config for `fuels` CLI and `wallet` utils, by [@arboleya](https://github.com/arboleya) (See [#1507](https://github.com/FuelLabs/fuels-ts/pull/1507))
- 🐞 fix: replace the outdated `--manual_blocks_enabled` flag with `--debug` (fuel-core), by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1513](https://github.com/FuelLabs/fuels-ts/pull/1513))

## 0.69.1

### Patch Changes

- 🐞 fix: bin path for `fuels-forc`, add support bun's structure, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1481](https://github.com/FuelLabs/fuels-ts/pull/1481))

## 0.69.0

## 0.68.0

### Patch Changes

- 🐞 Fixing graceful shutdown of short-lived node, by [@arboleya](https://github.com/arboleya) (See [#1425](https://github.com/FuelLabs/fuels-ts/pull/1425))
- The fuels CLI's deploy now auto-loads storage slots for contracts, just like typegen, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1473](https://github.com/FuelLabs/fuels-ts/pull/1473))
- 🐞 fix: make `startFuelCore` package manager agnostic, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1477](https://github.com/FuelLabs/fuels-ts/pull/1477))
- Updated npm keywords, by [@camsjams](https://github.com/camsjams) (See [#1453](https://github.com/FuelLabs/fuels-ts/pull/1453))
- Introduce internal hexlify and arrayify functions, by [@danielbate](https://github.com/danielbate) (See [#1401](https://github.com/FuelLabs/fuels-ts/pull/1401))

## 0.67.0

### Patch Changes

- Adding new flag to Fuels CLI build command, by [@arboleya](https://github.com/arboleya) (See [#1419](https://github.com/FuelLabs/fuels-ts/pull/1419))

## 0.66.1

### Patch Changes

- Adjusting package manager configs, by [@arboleya](https://github.com/arboleya) (See [#1415](https://github.com/FuelLabs/fuels-ts/pull/1415))

## 0.66.0

### Minor Changes

- Total revamp of Fuels CLI, providing a frictionless onboarding experience and blazingly fast development cycle.
  New essential commands includes:
  - init
  - build
  - deploy
  - dev, by [@arboleya](https://github.com/arboleya) (See [#1291](https://github.com/FuelLabs/fuels-ts/pull/1291))

## 0.65.0

## 0.64.1

### Patch Changes

- include "fuel-ts/utils" in "fuels" umbrella package, by [@LuizAsFight](https://github.com/LuizAsFight) (See [#1364](https://github.com/FuelLabs/fuels-ts/pull/1364))

## 0.64.0

## 0.63.0

### Patch Changes

- refactor: purge usage of `arrayify` from ethers v5 in favor of `getBytes` from ethers v6, by [@danielbate](https://github.com/danielbate) (See [#1255](https://github.com/FuelLabs/fuels-ts/pull/1255))

## 0.62.0

## 0.61.0

## 0.60.0

## 0.59.0

## 0.58.0

## 0.57.0

## 0.56.1

## 0.56.0

## 0.55.0

## 0.54.1

## 0.54.0

## 0.53.0

## 0.52.0

## 0.51.0

## 0.50.0

## 0.49.1

## 0.49.0

### Minor Changes

- rename package keystore to crypto, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1140](https://github.com/FuelLabs/fuels-ts/pull/1140))

## 0.48.2

## 0.48.1

## 0.48.0

### Patch Changes

- 🐞 Fixing ESM support for NodeJS, using individual builds for Browser, by [@arboleya](https://github.com/arboleya) (See [#1049](https://github.com/FuelLabs/fuels-ts/pull/1049))

## 0.47.0

### Patch Changes

- Added tests, by [@camsjams](https://github.com/camsjams) (See [#1046](https://github.com/FuelLabs/fuels-ts/pull/1046))

## 0.46.0

### Patch Changes

- Removing `publishConfigs`, using `.dts` files with declaration maps (`.dts.map`), by [@arboleya](https://github.com/arboleya) (See [#1055](https://github.com/FuelLabs/fuels-ts/pull/1055))

## 0.45.0

## 0.44.2

### Patch Changes

- Proxing bin entries to fix locally broken symlinks and re-shaping example contract into Typegen demo app, by [@arboleya](https://github.com/arboleya) (See [#1037](https://github.com/FuelLabs/fuels-ts/pull/1037))

## 0.44.1

### Patch Changes

- 🐞 Fixing type's configs for multi-entry packages, by [@arboleya](https://github.com/arboleya) (See [#1035](https://github.com/FuelLabs/fuels-ts/pull/1035))

## 0.44.0

### Minor Changes

- Revamping all packages configs, enabling local installation, by [@arboleya](https://github.com/arboleya) (See [#984](https://github.com/FuelLabs/fuels-ts/pull/984))

### Patch Changes

- Combining all merkle-related packages into one, by [@arboleya](https://github.com/arboleya) (See [#1032](https://github.com/FuelLabs/fuels-ts/pull/1032))

## 0.43.1

## 0.43.0

### Patch Changes

- Updated dependencies [[`8c42ba22`](https://github.com/FuelLabs/fuels-ts/commit/8c42ba22035404aa49ea36546e4c896bd65c36f7), [`7d9017d0`](https://github.com/FuelLabs/fuels-ts/commit/7d9017d03d602e6fb32c16f41b503afecfa0f901), [`0b3c342b`](https://github.com/FuelLabs/fuels-ts/commit/0b3c342b395bca48b1c274d3d99cb3fc61eef9a3), [`0e4590b0`](https://github.com/FuelLabs/fuels-ts/commit/0e4590b02e737d5db22136e21f54772e3d3eced8)]:
  - @fuel-ts/script@0.43.0
  - @fuel-ts/abi-coder@0.43.0
  - @fuel-ts/providers@0.43.0
  - @fuel-ts/predicate@0.43.0
  - @fuel-ts/contract@0.43.0
  - @fuel-ts/program@0.43.0
  - @fuel-ts/transactions@0.43.0
  - @fuel-ts/wallet@0.43.0
  - @fuel-ts/hasher@0.43.0
  - @fuel-ts/wallet-manager@0.43.0
  - @fuel-ts/signer@0.43.0
  - @fuel-ts/hdwallet@0.43.0
  - @fuel-ts/abi-typegen@0.43.0
  - @fuel-ts/address@0.43.0
  - @fuel-ts/interfaces@0.43.0
  - @fuel-ts/keystore@0.43.0
  - @fuel-ts/math@0.43.0
  - @fuel-ts/merkle@0.43.0
  - @fuel-ts/merkle-shared@0.43.0
  - @fuel-ts/merklesum@0.43.0
  - @fuel-ts/mnemonic@0.43.0
  - @fuel-ts/sparsemerkle@0.43.0
  - @fuel-ts/testcases@0.43.0
  - @fuel-ts/versions@0.43.0
  - @fuel-ts/wordlists@0.43.0

## 0.42.0

### Patch Changes

- [#980](https://github.com/FuelLabs/fuels-ts/pull/980) [`14397145`](https://github.com/FuelLabs/fuels-ts/commit/143971450c83376aed4f18f2f405db6ad7d11fec) Thanks [@arboleya](https://github.com/arboleya)! - Fixing `fuels` package configs

- [#978](https://github.com/FuelLabs/fuels-ts/pull/978) [`b71ad9fd`](https://github.com/FuelLabs/fuels-ts/commit/b71ad9fd05f9fa478d66a18739be1a8b7956a4d4) Thanks [@arboleya](https://github.com/arboleya)! - Extracting Typegen utils (plus test utils) into a new package

- Updated dependencies [[`b71ad9fd`](https://github.com/FuelLabs/fuels-ts/commit/b71ad9fd05f9fa478d66a18739be1a8b7956a4d4), [`5b0ce1c0`](https://github.com/FuelLabs/fuels-ts/commit/5b0ce1c03e16702b6101b1f299020d7c70e85505), [`41da3655`](https://github.com/FuelLabs/fuels-ts/commit/41da3655d8a6b7a4633e0fdd3f35622ed24bbd90), [`eda13d72`](https://github.com/FuelLabs/fuels-ts/commit/eda13d72c32f72652a34f926c4b9cf42ac36556c), [`3d1492a1`](https://github.com/FuelLabs/fuels-ts/commit/3d1492a13dee9e19aa1844098fa144680810abc2), [`7c8439f1`](https://github.com/FuelLabs/fuels-ts/commit/7c8439f11a796b653328f674e9df8264f61b10e2)]:
  - @fuel-ts/abi-typegen@0.42.0
  - @fuel-ts/providers@0.42.0
  - @fuel-ts/abi-coder@0.42.0
  - @fuel-ts/contract@0.42.0
  - @fuel-ts/versions@0.42.0
  - @fuel-ts/predicate@0.42.0
  - @fuel-ts/script@0.42.0
  - @fuel-ts/hasher@0.42.0
  - @fuel-ts/program@0.42.0
  - @fuel-ts/wallet@0.42.0
  - @fuel-ts/transactions@0.42.0
  - @fuel-ts/address@0.42.0
  - @fuel-ts/signer@0.42.0
  - @fuel-ts/wallet-manager@0.42.0
  - @fuel-ts/hdwallet@0.42.0
  - @fuel-ts/interfaces@0.42.0
  - @fuel-ts/keystore@0.42.0
  - @fuel-ts/math@0.42.0
  - @fuel-ts/merkle@0.42.0
  - @fuel-ts/merkle-shared@0.42.0
  - @fuel-ts/merklesum@0.42.0
  - @fuel-ts/mnemonic@0.42.0
  - @fuel-ts/sparsemerkle@0.42.0
  - @fuel-ts/testcases@0.42.0
  - @fuel-ts/wordlists@0.42.0

## 0.41.0

### Patch Changes

- Updated dependencies [[`8332026a`](https://github.com/FuelLabs/fuels-ts/commit/8332026aef44dcf17ace31dfb08a3114612a2ae5), [`e51a26d8`](https://github.com/FuelLabs/fuels-ts/commit/e51a26d86b7ec74b7e24e47676522eea9970b538), [`bf6214cc`](https://github.com/FuelLabs/fuels-ts/commit/bf6214cc2c4be227974e7d64360c01c9875c772c), [`2e648572`](https://github.com/FuelLabs/fuels-ts/commit/2e648572f19084f161d19ad829dfb2c3de46ad36), [`0ff4eeab`](https://github.com/FuelLabs/fuels-ts/commit/0ff4eeab67b4c6b6b224230193ab742a3103fa1e)]:
  - @fuel-ts/providers@0.41.0
  - @fuel-ts/abi-typegen@0.41.0
  - @fuel-ts/wallet@0.41.0
  - @fuel-ts/contract@0.41.0
  - @fuel-ts/hasher@0.41.0
  - @fuel-ts/predicate@0.41.0
  - @fuel-ts/program@0.41.0
  - @fuel-ts/script@0.41.0
  - @fuel-ts/wallet-manager@0.41.0
  - @fuel-ts/signer@0.41.0
  - @fuel-ts/hdwallet@0.41.0
  - @fuel-ts/abi-coder@0.41.0
  - @fuel-ts/address@0.41.0
  - @fuel-ts/interfaces@0.41.0
  - @fuel-ts/keystore@0.41.0
  - @fuel-ts/math@0.41.0
  - @fuel-ts/merkle@0.41.0
  - @fuel-ts/merkle-shared@0.41.0
  - @fuel-ts/merklesum@0.41.0
  - @fuel-ts/mnemonic@0.41.0
  - @fuel-ts/sparsemerkle@0.41.0
  - @fuel-ts/testcases@0.41.0
  - @fuel-ts/transactions@0.41.0
  - @fuel-ts/versions@0.41.0
  - @fuel-ts/wordlists@0.41.0

## 0.40.0

### Patch Changes

- Updated dependencies [[`4321ac1b`](https://github.com/FuelLabs/fuels-ts/commit/4321ac1beacce0ed2e342942ef4a3997c1d34d10), [`d0eb7a39`](https://github.com/FuelLabs/fuels-ts/commit/d0eb7a39d2d5cd59cc45fede3826a327f158d5ea)]:
  - @fuel-ts/abi-coder@0.40.0
  - @fuel-ts/abi-typegen@0.40.0
  - @fuel-ts/contract@0.40.0
  - @fuel-ts/predicate@0.40.0
  - @fuel-ts/program@0.40.0
  - @fuel-ts/providers@0.40.0
  - @fuel-ts/script@0.40.0
  - @fuel-ts/transactions@0.40.0
  - @fuel-ts/wallet@0.40.0
  - @fuel-ts/hasher@0.40.0
  - @fuel-ts/wallet-manager@0.40.0
  - @fuel-ts/signer@0.40.0
  - @fuel-ts/hdwallet@0.40.0
  - @fuel-ts/address@0.40.0
  - @fuel-ts/interfaces@0.40.0
  - @fuel-ts/keystore@0.40.0
  - @fuel-ts/math@0.40.0
  - @fuel-ts/merkle@0.40.0
  - @fuel-ts/merkle-shared@0.40.0
  - @fuel-ts/merklesum@0.40.0
  - @fuel-ts/mnemonic@0.40.0
  - @fuel-ts/sparsemerkle@0.40.0
  - @fuel-ts/testcases@0.40.0
  - @fuel-ts/versions@0.40.0
  - @fuel-ts/wordlists@0.40.0

## 0.39.1

### Patch Changes

- Updated dependencies [[`2cd4d5da`](https://github.com/FuelLabs/fuels-ts/commit/2cd4d5da582ba6a1f7889387f577b6a823b6a8c7), [`e31f2f57`](https://github.com/FuelLabs/fuels-ts/commit/e31f2f574b5d2e334b0c55360cdc1bb273d4ac47)]:
  - @fuel-ts/program@0.39.1
  - @fuel-ts/address@0.39.1
  - @fuel-ts/contract@0.39.1
  - @fuel-ts/script@0.39.1
  - @fuel-ts/hasher@0.39.1
  - @fuel-ts/predicate@0.39.1
  - @fuel-ts/providers@0.39.1
  - @fuel-ts/signer@0.39.1
  - @fuel-ts/transactions@0.39.1
  - @fuel-ts/wallet@0.39.1
  - @fuel-ts/wallet-manager@0.39.1
  - @fuel-ts/hdwallet@0.39.1
  - @fuel-ts/abi-coder@0.39.1
  - @fuel-ts/abi-typegen@0.39.1
  - @fuel-ts/interfaces@0.39.1
  - @fuel-ts/keystore@0.39.1
  - @fuel-ts/math@0.39.1
  - @fuel-ts/merkle@0.39.1
  - @fuel-ts/merkle-shared@0.39.1
  - @fuel-ts/merklesum@0.39.1
  - @fuel-ts/mnemonic@0.39.1
  - @fuel-ts/sparsemerkle@0.39.1
  - @fuel-ts/testcases@0.39.1
  - @fuel-ts/versions@0.39.1
  - @fuel-ts/wordlists@0.39.1

## 0.39.0

### Patch Changes

- Updated dependencies [[`a0beaa1d`](https://github.com/FuelLabs/fuels-ts/commit/a0beaa1d45f287aa566a42602f20744c71a37b32), [`63c906b2`](https://github.com/FuelLabs/fuels-ts/commit/63c906b25e9cdb65e52c5d77fb85f118400fc545), [`0522917f`](https://github.com/FuelLabs/fuels-ts/commit/0522917f64d05d992b7607740272e4954e991472), [`a8d27dc7`](https://github.com/FuelLabs/fuels-ts/commit/a8d27dc749b4c443fd0714da12b7a75ab56da6d7)]:
  - @fuel-ts/providers@0.39.0
  - @fuel-ts/abi-coder@0.39.0
  - @fuel-ts/interfaces@0.39.0
  - @fuel-ts/program@0.39.0
  - @fuel-ts/script@0.39.0
  - @fuel-ts/predicate@0.39.0
  - @fuel-ts/wallet@0.39.0
  - @fuel-ts/wallet-manager@0.39.0
  - @fuel-ts/contract@0.39.0
  - @fuel-ts/hasher@0.39.0
  - @fuel-ts/transactions@0.39.0
  - @fuel-ts/address@0.39.0
  - @fuel-ts/signer@0.39.0
  - @fuel-ts/hdwallet@0.39.0
  - @fuel-ts/abi-typegen@0.39.0
  - @fuel-ts/keystore@0.39.0
  - @fuel-ts/math@0.39.0
  - @fuel-ts/merkle@0.39.0
  - @fuel-ts/merkle-shared@0.39.0
  - @fuel-ts/merklesum@0.39.0
  - @fuel-ts/mnemonic@0.39.0
  - @fuel-ts/sparsemerkle@0.39.0
  - @fuel-ts/testcases@0.39.0
  - @fuel-ts/versions@0.39.0
  - @fuel-ts/wordlists@0.39.0

## 0.38.1

### Patch Changes

- Updated dependencies [[`771844de`](https://github.com/FuelLabs/fuels-ts/commit/771844de1bb27d3e88f5a45f9ac6e32adfbf50e3)]:
  - @fuel-ts/signer@0.38.1
  - @fuel-ts/hdwallet@0.38.1
  - @fuel-ts/wallet@0.38.1
  - @fuel-ts/wallet-manager@0.38.1
  - @fuel-ts/contract@0.38.1
  - @fuel-ts/predicate@0.38.1
  - @fuel-ts/program@0.38.1
  - @fuel-ts/script@0.38.1
  - @fuel-ts/abi-coder@0.38.1
  - @fuel-ts/abi-typegen@0.38.1
  - @fuel-ts/address@0.38.1
  - @fuel-ts/hasher@0.38.1
  - @fuel-ts/interfaces@0.38.1
  - @fuel-ts/keystore@0.38.1
  - @fuel-ts/math@0.38.1
  - @fuel-ts/merkle@0.38.1
  - @fuel-ts/merkle-shared@0.38.1
  - @fuel-ts/merklesum@0.38.1
  - @fuel-ts/mnemonic@0.38.1
  - @fuel-ts/providers@0.38.1
  - @fuel-ts/sparsemerkle@0.38.1
  - @fuel-ts/testcases@0.38.1
  - @fuel-ts/transactions@0.38.1
  - @fuel-ts/versions@0.38.1
  - @fuel-ts/wordlists@0.38.1

## 0.38.0

### Patch Changes

- Updated dependencies [[`653c8391`](https://github.com/FuelLabs/fuels-ts/commit/653c8391ece33a8f31598ea137452dd601dc7468), [`0873a883`](https://github.com/FuelLabs/fuels-ts/commit/0873a883d366a4efc6653a9c30079bb713769290)]:
  - @fuel-ts/interfaces@0.38.0
  - @fuel-ts/providers@0.38.0
  - @fuel-ts/script@0.38.0
  - @fuel-ts/versions@0.38.0
  - @fuel-ts/wallet@0.38.0
  - @fuel-ts/program@0.38.0
  - @fuel-ts/transactions@0.38.0
  - @fuel-ts/address@0.38.0
  - @fuel-ts/predicate@0.38.0
  - @fuel-ts/wallet-manager@0.38.0
  - @fuel-ts/contract@0.38.0
  - @fuel-ts/hasher@0.38.0
  - @fuel-ts/abi-coder@0.38.0
  - @fuel-ts/abi-typegen@0.38.0
  - @fuel-ts/signer@0.38.0
  - @fuel-ts/hdwallet@0.38.0
  - @fuel-ts/keystore@0.38.0
  - @fuel-ts/math@0.38.0
  - @fuel-ts/merkle@0.38.0
  - @fuel-ts/merkle-shared@0.38.0
  - @fuel-ts/merklesum@0.38.0
  - @fuel-ts/mnemonic@0.38.0
  - @fuel-ts/sparsemerkle@0.38.0
  - @fuel-ts/testcases@0.38.0
  - @fuel-ts/wordlists@0.38.0

## 0.37.1

### Patch Changes

- Updated dependencies [[`0fedaa2b`](https://github.com/FuelLabs/fuels-ts/commit/0fedaa2bccfc3d4858d7e89aef929bc1d91bca8c)]:
  - @fuel-ts/versions@0.37.1
  - @fuel-ts/abi-coder@0.37.1
  - @fuel-ts/abi-typegen@0.37.1
  - @fuel-ts/address@0.37.1
  - @fuel-ts/contract@0.37.1
  - @fuel-ts/predicate@0.37.1
  - @fuel-ts/program@0.37.1
  - @fuel-ts/script@0.37.1
  - @fuel-ts/providers@0.37.1
  - @fuel-ts/transactions@0.37.1
  - @fuel-ts/wallet@0.37.1
  - @fuel-ts/hasher@0.37.1
  - @fuel-ts/signer@0.37.1
  - @fuel-ts/wallet-manager@0.37.1
  - @fuel-ts/hdwallet@0.37.1
  - @fuel-ts/interfaces@0.37.1
  - @fuel-ts/keystore@0.37.1
  - @fuel-ts/math@0.37.1
  - @fuel-ts/merkle@0.37.1
  - @fuel-ts/merkle-shared@0.37.1
  - @fuel-ts/merklesum@0.37.1
  - @fuel-ts/mnemonic@0.37.1
  - @fuel-ts/sparsemerkle@0.37.1
  - @fuel-ts/testcases@0.37.1
  - @fuel-ts/wordlists@0.37.1

## 0.37.0

### Minor Changes

- [#852](https://github.com/FuelLabs/fuels-ts/pull/852) [`deeb2d9c`](https://github.com/FuelLabs/fuels-ts/commit/deeb2d9ca304e43e36ef0db5e7b46c14f2f4e8f3) Thanks [@arboleya](https://github.com/arboleya)! - Adding multi-type resolution support [also] for legacy projects

### Patch Changes

- Updated dependencies [[`deeb2d9c`](https://github.com/FuelLabs/fuels-ts/commit/deeb2d9ca304e43e36ef0db5e7b46c14f2f4e8f3)]:
  - @fuel-ts/abi-typegen@0.37.0
  - @fuel-ts/math@0.37.0
  - @fuel-ts/program@0.37.0
  - @fuel-ts/transactions@0.37.0
  - @fuel-ts/versions@0.37.0
  - @fuel-ts/wallet@0.37.0
  - @fuel-ts/script@0.37.0
  - @fuel-ts/abi-coder@0.37.0
  - @fuel-ts/hasher@0.37.0
  - @fuel-ts/hdwallet@0.37.0
  - @fuel-ts/merkle@0.37.0
  - @fuel-ts/merklesum@0.37.0
  - @fuel-ts/predicate@0.37.0
  - @fuel-ts/providers@0.37.0
  - @fuel-ts/signer@0.37.0
  - @fuel-ts/sparsemerkle@0.37.0
  - @fuel-ts/contract@0.37.0
  - @fuel-ts/address@0.37.0
  - @fuel-ts/wallet-manager@0.37.0
  - @fuel-ts/interfaces@0.37.0
  - @fuel-ts/keystore@0.37.0
  - @fuel-ts/merkle-shared@0.37.0
  - @fuel-ts/mnemonic@0.37.0
  - @fuel-ts/testcases@0.37.0
  - @fuel-ts/wordlists@0.37.0

## 0.36.0

### Minor Changes

- [#820](https://github.com/FuelLabs/fuels-ts/pull/820) [`3cb39443`](https://github.com/FuelLabs/fuels-ts/commit/3cb394431a63f5294edf7e33207214eabf439ef5) Thanks [@Dhaiwat10](https://github.com/Dhaiwat10)! - The `@fuel-ts/constants` package has now been deleted. ALl constants have now been moved to `<package_name>/configs` for the respective package. They are all also exported by the umbrella `fuels` package.

### Patch Changes

- Updated dependencies [[`1613399e`](https://github.com/FuelLabs/fuels-ts/commit/1613399e97fc3ce63cdefa00ccff938e10f9fb9a), [`d9f8c8c0`](https://github.com/FuelLabs/fuels-ts/commit/d9f8c8c0e993cc1abca19877eafd617ca0d2ee38), [`3cb39443`](https://github.com/FuelLabs/fuels-ts/commit/3cb394431a63f5294edf7e33207214eabf439ef5), [`dd7b1cab`](https://github.com/FuelLabs/fuels-ts/commit/dd7b1cab0e7c4a5234383ce6fc34f041ee6d03a9), [`1de9693a`](https://github.com/FuelLabs/fuels-ts/commit/1de9693a059501243bfa7b826231fd0fff10abcd)]:
  - @fuel-ts/abi-coder@0.36.0
  - @fuel-ts/abi-typegen@0.36.0
  - @fuel-ts/wallet@0.36.0
  - @fuel-ts/address@0.36.0
  - @fuel-ts/contract@0.36.0
  - @fuel-ts/hasher@0.36.0
  - @fuel-ts/math@0.36.0
  - @fuel-ts/program@0.36.0
  - @fuel-ts/providers@0.36.0
  - @fuel-ts/script@0.36.0
  - @fuel-ts/transactions@0.36.0
  - @fuel-ts/predicate@0.36.0
  - @fuel-ts/wallet-manager@0.36.0
  - @fuel-ts/signer@0.36.0
  - @fuel-ts/hdwallet@0.36.0
  - @fuel-ts/merkle@0.36.0
  - @fuel-ts/merklesum@0.36.0
  - @fuel-ts/sparsemerkle@0.36.0
  - @fuel-ts/interfaces@0.36.0
  - @fuel-ts/keystore@0.36.0
  - @fuel-ts/merkle-shared@0.36.0
  - @fuel-ts/mnemonic@0.36.0
  - @fuel-ts/testcases@0.36.0
  - @fuel-ts/versions@0.36.0
  - @fuel-ts/wordlists@0.36.0

## 0.35.0

### Patch Changes

- [#819](https://github.com/FuelLabs/fuels-ts/pull/819) [`f4e1028a`](https://github.com/FuelLabs/fuels-ts/commit/f4e1028acd5a583d12662dd07ca0d17084a35be2) Thanks [@arboleya](https://github.com/arboleya)! - Adjusting export fields for all packages

- Updated dependencies [[`84483d5d`](https://github.com/FuelLabs/fuels-ts/commit/84483d5d31ce3235ba40ff66ba257b2c9aa033cd), [`a424a8a7`](https://github.com/FuelLabs/fuels-ts/commit/a424a8a7d1151c9a9dc5a7fa4763ecfd1895de58), [`f4e1028a`](https://github.com/FuelLabs/fuels-ts/commit/f4e1028acd5a583d12662dd07ca0d17084a35be2)]:
  - @fuel-ts/abi-typegen@0.35.0
  - @fuel-ts/abi-coder@0.35.0
  - @fuel-ts/address@0.35.0
  - @fuel-ts/constants@0.35.0
  - @fuel-ts/contract@0.35.0
  - @fuel-ts/hasher@0.35.0
  - @fuel-ts/hdwallet@0.35.0
  - @fuel-ts/interfaces@0.35.0
  - @fuel-ts/keystore@0.35.0
  - @fuel-ts/math@0.35.0
  - @fuel-ts/merkle@0.35.0
  - @fuel-ts/merkle-shared@0.35.0
  - @fuel-ts/merklesum@0.35.0
  - @fuel-ts/mnemonic@0.35.0
  - @fuel-ts/predicate@0.35.0
  - @fuel-ts/program@0.35.0
  - @fuel-ts/providers@0.35.0
  - @fuel-ts/script@0.35.0
  - @fuel-ts/signer@0.35.0
  - @fuel-ts/sparsemerkle@0.35.0
  - @fuel-ts/transactions@0.35.0
  - @fuel-ts/versions@0.35.0
  - @fuel-ts/wallet@0.35.0
  - @fuel-ts/wallet-manager@0.35.0
  - @fuel-ts/wordlists@0.35.0
  - @fuel-ts/testcases@0.35.0

## 0.34.1

### Patch Changes

- Updated dependencies [[`ca87edcc`](https://github.com/FuelLabs/fuels-ts/commit/ca87edcc6eb45fb4f0f09f8403edb88e79f410df)]:
  - @fuel-ts/testcases@0.34.1
  - @fuel-ts/address@0.34.1
  - @fuel-ts/hasher@0.34.1
  - @fuel-ts/signer@0.34.1
  - @fuel-ts/wallet@0.34.1
  - @fuel-ts/abi-coder@0.34.1
  - @fuel-ts/abi-typegen@0.34.1
  - @fuel-ts/constants@0.34.1
  - @fuel-ts/contract@0.34.1
  - @fuel-ts/hdwallet@0.34.1
  - @fuel-ts/interfaces@0.34.1
  - @fuel-ts/keystore@0.34.1
  - @fuel-ts/math@0.34.1
  - @fuel-ts/merkle@0.34.1
  - @fuel-ts/merkle-shared@0.34.1
  - @fuel-ts/merklesum@0.34.1
  - @fuel-ts/mnemonic@0.34.1
  - @fuel-ts/predicate@0.34.1
  - @fuel-ts/program@0.34.1
  - @fuel-ts/providers@0.34.1
  - @fuel-ts/script@0.34.1
  - @fuel-ts/sparsemerkle@0.34.1
  - @fuel-ts/transactions@0.34.1
  - @fuel-ts/versions@0.34.1
  - @fuel-ts/wallet-manager@0.34.1
  - @fuel-ts/wordlists@0.34.1

## 0.34.0

### Minor Changes

- [#814](https://github.com/FuelLabs/fuels-ts/pull/814) [`5454ca3b`](https://github.com/FuelLabs/fuels-ts/commit/5454ca3b616401fda051962129b1d8a221e3139d) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - export `mnemonic` package in `fuels` umbrella package
  create/exports const `MNEMONIC_SIZES`
  avoid throw error in predicate function `Mnemonic.isMnemonicValid`

### Patch Changes

- Updated dependencies [[`5454ca3b`](https://github.com/FuelLabs/fuels-ts/commit/5454ca3b616401fda051962129b1d8a221e3139d), [`c7cb8ac2`](https://github.com/FuelLabs/fuels-ts/commit/c7cb8ac2e268b860a41d29927814c24339f8514a), [`ec05f27b`](https://github.com/FuelLabs/fuels-ts/commit/ec05f27bc2920b5779ffdbdb515965498881d521)]:
  - @fuel-ts/mnemonic@0.34.0
  - @fuel-ts/abi-coder@0.34.0
  - @fuel-ts/abi-typegen@0.34.0
  - @fuel-ts/contract@0.34.0
  - @fuel-ts/program@0.34.0
  - @fuel-ts/hdwallet@0.34.0
  - @fuel-ts/wallet@0.34.0
  - @fuel-ts/wallet-manager@0.34.0
  - @fuel-ts/predicate@0.34.0
  - @fuel-ts/providers@0.34.0
  - @fuel-ts/script@0.34.0
  - @fuel-ts/transactions@0.34.0
  - @fuel-ts/hasher@0.34.0
  - @fuel-ts/signer@0.34.0
  - @fuel-ts/address@0.34.0
  - @fuel-ts/constants@0.34.0
  - @fuel-ts/interfaces@0.34.0
  - @fuel-ts/keystore@0.34.0
  - @fuel-ts/math@0.34.0
  - @fuel-ts/merkle@0.34.0
  - @fuel-ts/merkle-shared@0.34.0
  - @fuel-ts/merklesum@0.34.0
  - @fuel-ts/sparsemerkle@0.34.0
  - @fuel-ts/testcases@0.34.0
  - @fuel-ts/versions@0.34.0
  - @fuel-ts/wordlists@0.34.0

## 0.33.0

### Minor Changes

- [#745](https://github.com/FuelLabs/fuels-ts/pull/745) [`5ba6ade0`](https://github.com/FuelLabs/fuels-ts/commit/5ba6ade0c5176e97a0f9f9b16835f8dd37408313) Thanks [@camsjams](https://github.com/camsjams)! - Add support for main args in scripts

### Patch Changes

- Updated dependencies [[`da3bc00a`](https://github.com/FuelLabs/fuels-ts/commit/da3bc00a29e7ef8f378afdb8bfb99d962be0dce3), [`5ba6ade0`](https://github.com/FuelLabs/fuels-ts/commit/5ba6ade0c5176e97a0f9f9b16835f8dd37408313)]:
  - @fuel-ts/providers@0.33.0
  - @fuel-ts/abi-coder@0.33.0
  - @fuel-ts/contract@0.33.0
  - @fuel-ts/script@0.33.0
  - @fuel-ts/hasher@0.33.0
  - @fuel-ts/predicate@0.33.0
  - @fuel-ts/program@0.33.0
  - @fuel-ts/wallet@0.33.0
  - @fuel-ts/transactions@0.33.0
  - @fuel-ts/signer@0.33.0
  - @fuel-ts/wallet-manager@0.33.0
  - @fuel-ts/hdwallet@0.33.0
  - @fuel-ts/abi-typegen@0.33.0
  - @fuel-ts/address@0.33.0
  - @fuel-ts/constants@0.33.0
  - @fuel-ts/interfaces@0.33.0
  - @fuel-ts/keystore@0.33.0
  - @fuel-ts/math@0.33.0
  - @fuel-ts/merkle@0.33.0
  - @fuel-ts/merkle-shared@0.33.0
  - @fuel-ts/merklesum@0.33.0
  - @fuel-ts/mnemonic@0.33.0
  - @fuel-ts/sparsemerkle@0.33.0
  - @fuel-ts/testcases@0.33.0
  - @fuel-ts/versions@0.33.0
  - @fuel-ts/wordlists@0.33.0

## 0.32.0

### Minor Changes

- [#789](https://github.com/FuelLabs/fuels-ts/pull/789) [`66c200a1`](https://github.com/FuelLabs/fuels-ts/commit/66c200a1b4ecbef0ef8664fc01f7142364b0a1bc) Thanks [@luizstacio](https://github.com/luizstacio)! - Adding missing export for package Predicate.

### Patch Changes

- Updated dependencies [[`9943c5a7`](https://github.com/FuelLabs/fuels-ts/commit/9943c5a713f774412136513461836e50548c3e80), [`66c200a1`](https://github.com/FuelLabs/fuels-ts/commit/66c200a1b4ecbef0ef8664fc01f7142364b0a1bc), [`ab019648`](https://github.com/FuelLabs/fuels-ts/commit/ab019648edb9b9b84d7208d08c0b80164837661a), [`66c200a1`](https://github.com/FuelLabs/fuels-ts/commit/66c200a1b4ecbef0ef8664fc01f7142364b0a1bc), [`66c200a1`](https://github.com/FuelLabs/fuels-ts/commit/66c200a1b4ecbef0ef8664fc01f7142364b0a1bc), [`361fa1e6`](https://github.com/FuelLabs/fuels-ts/commit/361fa1e6c2fb45bca3b5e766b2aa83e94135a544), [`0ce7e930`](https://github.com/FuelLabs/fuels-ts/commit/0ce7e930e5af17153313990a933fcab5970ccbc6)]:
  - @fuel-ts/providers@0.32.0
  - @fuel-ts/wallet@0.32.0
  - @fuel-ts/address@0.32.0
  - @fuel-ts/contract@0.32.0
  - @fuel-ts/interfaces@0.32.0
  - @fuel-ts/predicate@0.32.0
  - @fuel-ts/script@0.32.0
  - @fuel-ts/abi-typegen@0.32.0
  - @fuel-ts/hasher@0.32.0
  - @fuel-ts/wallet-manager@0.32.0
  - @fuel-ts/signer@0.32.0
  - @fuel-ts/hdwallet@0.32.0
  - @fuel-ts/abi-coder@0.32.0
  - @fuel-ts/constants@0.32.0
  - @fuel-ts/keystore@0.32.0
  - @fuel-ts/math@0.32.0
  - @fuel-ts/merkle@0.32.0
  - @fuel-ts/merkle-shared@0.32.0
  - @fuel-ts/merklesum@0.32.0
  - @fuel-ts/mnemonic@0.32.0
  - @fuel-ts/sparsemerkle@0.32.0
  - @fuel-ts/testcases@0.32.0
  - @fuel-ts/transactions@0.32.0
  - @fuel-ts/versions@0.32.0
  - @fuel-ts/wordlists@0.32.0

## 0.31.0

### Patch Changes

- Updated dependencies [[`b126037`](https://github.com/FuelLabs/fuels-ts/commit/b126037000d2005ac8de1c24372cbcdc9b2b1c83), [`3aa7ed4`](https://github.com/FuelLabs/fuels-ts/commit/3aa7ed46dec1a39e391d1672452bec9f8bc5fc4c)]:
  - @fuel-ts/abi-coder@0.31.0
  - @fuel-ts/providers@0.31.0
  - @fuel-ts/wallet@0.31.0
  - @fuel-ts/contract@0.31.0
  - @fuel-ts/predicate@0.31.0
  - @fuel-ts/script@0.31.0
  - @fuel-ts/transactions@0.31.0
  - @fuel-ts/hasher@0.31.0
  - @fuel-ts/wallet-manager@0.31.0
  - @fuel-ts/signer@0.31.0
  - @fuel-ts/hdwallet@0.31.0
  - @fuel-ts/abi-typegen@0.31.0
  - @fuel-ts/address@0.31.0
  - @fuel-ts/constants@0.31.0
  - @fuel-ts/interfaces@0.31.0
  - @fuel-ts/keystore@0.31.0
  - @fuel-ts/math@0.31.0
  - @fuel-ts/merkle@0.31.0
  - @fuel-ts/merkle-shared@0.31.0
  - @fuel-ts/merklesum@0.31.0
  - @fuel-ts/mnemonic@0.31.0
  - @fuel-ts/sparsemerkle@0.31.0
  - @fuel-ts/testcases@0.31.0
  - @fuel-ts/versions@0.31.0
  - @fuel-ts/wordlists@0.31.0

## 0.30.0

### Patch Changes

- Updated dependencies [[`2d70903`](https://github.com/FuelLabs/fuels-ts/commit/2d70903c980a738bee82bdd1181ed84545b6aa66), [`8649f0f`](https://github.com/FuelLabs/fuels-ts/commit/8649f0ff536af7124b199fe1a84b68160ec38942), [`9eaad60`](https://github.com/FuelLabs/fuels-ts/commit/9eaad60e1aceffc31882175e9e81ad202bfe41f9), [`dcdfea0`](https://github.com/FuelLabs/fuels-ts/commit/dcdfea0f480998537b6c9aee7b06fda25c7ec531), [`f521146`](https://github.com/FuelLabs/fuels-ts/commit/f521146c328a7fb2c98679ec3f0c9aa6df2f684f)]:
  - @fuel-ts/wallet-manager@0.30.0
  - @fuel-ts/predicate@0.30.0
  - @fuel-ts/contract@0.30.0
  - @fuel-ts/providers@0.30.0
  - @fuel-ts/hasher@0.30.0
  - @fuel-ts/script@0.30.0
  - @fuel-ts/wallet@0.30.0
  - @fuel-ts/signer@0.30.0
  - @fuel-ts/hdwallet@0.30.0
  - @fuel-ts/abi-coder@0.30.0
  - @fuel-ts/abi-typegen@0.30.0
  - @fuel-ts/address@0.30.0
  - @fuel-ts/constants@0.30.0
  - @fuel-ts/interfaces@0.30.0
  - @fuel-ts/keystore@0.30.0
  - @fuel-ts/math@0.30.0
  - @fuel-ts/merkle@0.30.0
  - @fuel-ts/merkle-shared@0.30.0
  - @fuel-ts/merklesum@0.30.0
  - @fuel-ts/mnemonic@0.30.0
  - @fuel-ts/sparsemerkle@0.30.0
  - @fuel-ts/testcases@0.30.0
  - @fuel-ts/transactions@0.30.0
  - @fuel-ts/versions@0.30.0
  - @fuel-ts/wordlists@0.30.0

## 0.29.1

### Patch Changes

- Updated dependencies [[`7d3416d`](https://github.com/FuelLabs/fuels-ts/commit/7d3416d5631c124bf7d89e5451bc206f0d93dc2a), [`cac1901`](https://github.com/FuelLabs/fuels-ts/commit/cac1901cbc5851751eaa5ef6380a436e33789e8a), [`8af203d`](https://github.com/FuelLabs/fuels-ts/commit/8af203d41ebf4aa84082ad160b05fdc45cdf68ed), [`609d5f0`](https://github.com/FuelLabs/fuels-ts/commit/609d5f052e5c1e7f2a73a619ac49a76605812c51), [`239ee7c`](https://github.com/FuelLabs/fuels-ts/commit/239ee7c8ec7fa83be000bc4231023692d2dcfffa)]:
  - @fuel-ts/wallet@0.29.1
  - @fuel-ts/mnemonic@0.29.1
  - @fuel-ts/providers@0.29.1
  - @fuel-ts/math@0.29.1
  - @fuel-ts/abi-typegen@0.29.1
  - @fuel-ts/contract@0.29.1
  - @fuel-ts/script@0.29.1
  - @fuel-ts/wallet-manager@0.29.1
  - @fuel-ts/hdwallet@0.29.1
  - @fuel-ts/hasher@0.29.1
  - @fuel-ts/abi-coder@0.29.1
  - @fuel-ts/merkle@0.29.1
  - @fuel-ts/merklesum@0.29.1
  - @fuel-ts/signer@0.29.1
  - @fuel-ts/sparsemerkle@0.29.1
  - @fuel-ts/transactions@0.29.1
  - @fuel-ts/predicate@0.29.1
  - @fuel-ts/address@0.29.1
  - @fuel-ts/constants@0.29.1
  - @fuel-ts/interfaces@0.29.1
  - @fuel-ts/keystore@0.29.1
  - @fuel-ts/merkle-shared@0.29.1
  - @fuel-ts/testcases@0.29.1
  - @fuel-ts/versions@0.29.1
  - @fuel-ts/wordlists@0.29.1

## 0.29.0

### Patch Changes

- [#716](https://github.com/FuelLabs/fuels-ts/pull/716) [`a3b4807`](https://github.com/FuelLabs/fuels-ts/commit/a3b4807ec2f37f17849ed3898eeec08361c3f002) Thanks [@Dhaiwat10](https://github.com/Dhaiwat10)! - Fix missing npm readme for `fuels`

- [#709](https://github.com/FuelLabs/fuels-ts/pull/709) [`52e62e4`](https://github.com/FuelLabs/fuels-ts/commit/52e62e4d7c19f5f45e54b1d23d89b6f4bfff4a42) Thanks [@arboleya](https://github.com/arboleya)! - Segregating exported library and test utilities

- Updated dependencies [[`52e62e4`](https://github.com/FuelLabs/fuels-ts/commit/52e62e4d7c19f5f45e54b1d23d89b6f4bfff4a42), [`c81396b`](https://github.com/FuelLabs/fuels-ts/commit/c81396bf3300e5aa2d0e0355877526c7357e0c90), [`5a08f80`](https://github.com/FuelLabs/fuels-ts/commit/5a08f80f408aff842403814c6cf444932b2afa0a), [`73e9e38`](https://github.com/FuelLabs/fuels-ts/commit/73e9e3852d56c13ede153ddd85f39454213e10c2)]:
  - @fuel-ts/script@0.29.0
  - @fuel-ts/wallet@0.29.0
  - @fuel-ts/mnemonic@0.29.0
  - @fuel-ts/abi-coder@0.29.0
  - @fuel-ts/contract@0.29.0
  - @fuel-ts/wallet-manager@0.29.0
  - @fuel-ts/hdwallet@0.29.0
  - @fuel-ts/predicate@0.29.0
  - @fuel-ts/providers@0.29.0
  - @fuel-ts/transactions@0.29.0
  - @fuel-ts/hasher@0.29.0
  - @fuel-ts/signer@0.29.0
  - @fuel-ts/abi-typegen@0.29.0
  - @fuel-ts/address@0.29.0
  - @fuel-ts/constants@0.29.0
  - @fuel-ts/interfaces@0.29.0
  - @fuel-ts/keystore@0.29.0
  - @fuel-ts/math@0.29.0
  - @fuel-ts/merkle@0.29.0
  - @fuel-ts/merkle-shared@0.29.0
  - @fuel-ts/merklesum@0.29.0
  - @fuel-ts/sparsemerkle@0.29.0
  - @fuel-ts/testcases@0.29.0
  - @fuel-ts/versions@0.29.0
  - @fuel-ts/wordlists@0.29.0

## 0.28.1

### Patch Changes

- [#685](https://github.com/FuelLabs/fuels-ts/pull/685) [`c280c41`](https://github.com/FuelLabs/fuels-ts/commit/c280c411f20691fe123aca3d6d6ccd6da7d0bdd3) Thanks [@camsjams](https://github.com/camsjams)! - Fix test

- Updated dependencies [[`d0c74cd`](https://github.com/FuelLabs/fuels-ts/commit/d0c74cd59f249ce1bdf113ce6f1744dcf48fc3e7), [`217f981`](https://github.com/FuelLabs/fuels-ts/commit/217f9818e1e11415efc564ba9e6653658e6af07c)]:
  - @fuel-ts/abi-typegen@0.28.1
  - @fuel-ts/wallet-manager@0.28.1
  - @fuel-ts/abi-coder@0.28.1
  - @fuel-ts/address@0.28.1
  - @fuel-ts/constants@0.28.1
  - @fuel-ts/contract@0.28.1
  - @fuel-ts/hasher@0.28.1
  - @fuel-ts/hdwallet@0.28.1
  - @fuel-ts/interfaces@0.28.1
  - @fuel-ts/keystore@0.28.1
  - @fuel-ts/math@0.28.1
  - @fuel-ts/merkle@0.28.1
  - @fuel-ts/merkle-shared@0.28.1
  - @fuel-ts/merklesum@0.28.1
  - @fuel-ts/mnemonic@0.28.1
  - @fuel-ts/predicate@0.28.1
  - @fuel-ts/providers@0.28.1
  - @fuel-ts/script@0.28.1
  - @fuel-ts/signer@0.28.1
  - @fuel-ts/sparsemerkle@0.28.1
  - @fuel-ts/testcases@0.28.1
  - @fuel-ts/transactions@0.28.1
  - @fuel-ts/versions@0.28.1
  - @fuel-ts/wallet@0.28.1
  - @fuel-ts/wordlists@0.28.1

## 0.28.0

### Patch Changes

- [#692](https://github.com/FuelLabs/fuels-ts/pull/692) [`4e6b399`](https://github.com/FuelLabs/fuels-ts/commit/4e6b3990517dcddca552148a971225d4670f38ae) Thanks [@Dhaiwat10](https://github.com/Dhaiwat10)! - Add missing npm readme for the `fuels` package

- Updated dependencies [[`605293d`](https://github.com/FuelLabs/fuels-ts/commit/605293d276b6ab24347c65d717e6bdf57d92b95b)]:
  - @fuel-ts/providers@0.28.0
  - @fuel-ts/wallet@0.28.0
  - @fuel-ts/contract@0.28.0
  - @fuel-ts/hasher@0.28.0
  - @fuel-ts/script@0.28.0
  - @fuel-ts/wallet-manager@0.28.0
  - @fuel-ts/predicate@0.28.0
  - @fuel-ts/signer@0.28.0
  - @fuel-ts/hdwallet@0.28.0
  - @fuel-ts/abi-coder@0.28.0
  - @fuel-ts/abi-typegen@0.28.0
  - @fuel-ts/address@0.28.0
  - @fuel-ts/constants@0.28.0
  - @fuel-ts/interfaces@0.28.0
  - @fuel-ts/keystore@0.28.0
  - @fuel-ts/math@0.28.0
  - @fuel-ts/merkle@0.28.0
  - @fuel-ts/merkle-shared@0.28.0
  - @fuel-ts/merklesum@0.28.0
  - @fuel-ts/mnemonic@0.28.0
  - @fuel-ts/sparsemerkle@0.28.0
  - @fuel-ts/testcases@0.28.0
  - @fuel-ts/transactions@0.28.0
  - @fuel-ts/versions@0.28.0
  - @fuel-ts/wordlists@0.28.0

## 0.27.0

### Patch Changes

- [#658](https://github.com/FuelLabs/fuels-ts/pull/658) [`d0eb1c7`](https://github.com/FuelLabs/fuels-ts/commit/d0eb1c732f63842b8d4801456054ec3b9ccdd020) Thanks [@arboleya](https://github.com/arboleya)! - Upgrading forc to `0.32.2` and fuel-core to `0.15.1`

- [#676](https://github.com/FuelLabs/fuels-ts/pull/676) [`79797d6`](https://github.com/FuelLabs/fuels-ts/commit/79797d6288db6af7aef263e75af3961b993cfd35) Thanks [@camsjams](https://github.com/camsjams)! - update docs

- [#688](https://github.com/FuelLabs/fuels-ts/pull/688) [`450bbcd`](https://github.com/FuelLabs/fuels-ts/commit/450bbcd496177a2beafb969e97e48366cf7d35e1) Thanks [@arboleya](https://github.com/arboleya)! - Refactoring and fixing broken tests

- Updated dependencies [[`8103891`](https://github.com/FuelLabs/fuels-ts/commit/8103891071145a86380a8c9bcb11132249138486), [`8dbde2c`](https://github.com/FuelLabs/fuels-ts/commit/8dbde2ca01578ebf45e419bd79cda4178d3013fc), [`d0eb1c7`](https://github.com/FuelLabs/fuels-ts/commit/d0eb1c732f63842b8d4801456054ec3b9ccdd020), [`9391f76`](https://github.com/FuelLabs/fuels-ts/commit/9391f76875f90de816d66d52810607bc1ba7a0e9), [`450bbcd`](https://github.com/FuelLabs/fuels-ts/commit/450bbcd496177a2beafb969e97e48366cf7d35e1)]:
  - @fuel-ts/address@0.27.0
  - @fuel-ts/wallet-manager@0.27.0
  - @fuel-ts/abi-typegen@0.27.0
  - @fuel-ts/providers@0.27.0
  - @fuel-ts/versions@0.27.0
  - @fuel-ts/contract@0.27.0
  - @fuel-ts/predicate@0.27.0
  - @fuel-ts/signer@0.27.0
  - @fuel-ts/wallet@0.27.0
  - @fuel-ts/script@0.27.0
  - @fuel-ts/hasher@0.27.0
  - @fuel-ts/abi-coder@0.27.0
  - @fuel-ts/hdwallet@0.27.0
  - @fuel-ts/transactions@0.27.0
  - @fuel-ts/constants@0.27.0
  - @fuel-ts/interfaces@0.27.0
  - @fuel-ts/keystore@0.27.0
  - @fuel-ts/math@0.27.0
  - @fuel-ts/merkle@0.27.0
  - @fuel-ts/merkle-shared@0.27.0
  - @fuel-ts/merklesum@0.27.0
  - @fuel-ts/mnemonic@0.27.0
  - @fuel-ts/sparsemerkle@0.27.0
  - @fuel-ts/testcases@0.27.0
  - @fuel-ts/wordlists@0.27.0

## 0.26.0

### Patch Changes

- [#664](https://github.com/FuelLabs/fuels-ts/pull/664) [`e71ef94`](https://github.com/FuelLabs/fuels-ts/commit/e71ef947689aabff15ad7b7c8c9e281bba228cdc) Thanks [@camsjams](https://github.com/camsjams)! - Add tests for auth lib

- [#668](https://github.com/FuelLabs/fuels-ts/pull/668) [`090d0bf`](https://github.com/FuelLabs/fuels-ts/commit/090d0bff2128595d3549b49bb8af3d79424e36a2) Thanks [@arboleya](https://github.com/arboleya)! - Adding node shebang to packages bin

- [#662](https://github.com/FuelLabs/fuels-ts/pull/662) [`cdc0b1d`](https://github.com/FuelLabs/fuels-ts/commit/cdc0b1d12a8c418f1a625acf965f0d7116a10296) Thanks [@camsjams](https://github.com/camsjams)! - removing noisy build output

- [#673](https://github.com/FuelLabs/fuels-ts/pull/673) [`1402861`](https://github.com/FuelLabs/fuels-ts/commit/14028619b10cac84806c4cdbaabe9c8481ae0dd5) Thanks [@arboleya](https://github.com/arboleya)! - Updating conflicting configs, fixing tests runner

- Updated dependencies [[`090d0bf`](https://github.com/FuelLabs/fuels-ts/commit/090d0bff2128595d3549b49bb8af3d79424e36a2), [`8c106af`](https://github.com/FuelLabs/fuels-ts/commit/8c106aff52d244d415162c20c4f049b37ba2f54a), [`ec6c31f`](https://github.com/FuelLabs/fuels-ts/commit/ec6c31fdc1debb69e3e712fe5c9308167b9940de), [`da4a223`](https://github.com/FuelLabs/fuels-ts/commit/da4a223221dd136bc2b7ae039e56d108bf91faec), [`1402861`](https://github.com/FuelLabs/fuels-ts/commit/14028619b10cac84806c4cdbaabe9c8481ae0dd5)]:
  - @fuel-ts/abi-typegen@0.26.0
  - @fuel-ts/versions@0.26.0
  - @fuel-ts/providers@0.26.0
  - @fuel-ts/contract@0.26.0
  - @fuel-ts/abi-coder@0.26.0
  - @fuel-ts/address@0.26.0
  - @fuel-ts/hasher@0.26.0
  - @fuel-ts/script@0.26.0
  - @fuel-ts/wallet@0.26.0
  - @fuel-ts/predicate@0.26.0
  - @fuel-ts/transactions@0.26.0
  - @fuel-ts/signer@0.26.0
  - @fuel-ts/wallet-manager@0.26.0
  - @fuel-ts/hdwallet@0.26.0
  - @fuel-ts/constants@0.26.0
  - @fuel-ts/interfaces@0.26.0
  - @fuel-ts/keystore@0.26.0
  - @fuel-ts/math@0.26.0
  - @fuel-ts/merkle@0.26.0
  - @fuel-ts/merkle-shared@0.26.0
  - @fuel-ts/merklesum@0.26.0
  - @fuel-ts/mnemonic@0.26.0
  - @fuel-ts/sparsemerkle@0.26.0
  - @fuel-ts/testcases@0.26.0
  - @fuel-ts/wordlists@0.26.0

## 0.25.1

### Patch Changes

- [#661](https://github.com/FuelLabs/fuels-ts/pull/661) [`9bf1d41`](https://github.com/FuelLabs/fuels-ts/commit/9bf1d4177811cb9d300849321acd9b5101128047) Thanks [@arboleya](https://github.com/arboleya)! - fixing support for packages with multi `bin` entry-points

- Updated dependencies [[`9bf1d41`](https://github.com/FuelLabs/fuels-ts/commit/9bf1d4177811cb9d300849321acd9b5101128047)]:
  - @fuel-ts/abi-typegen@0.25.1
  - @fuel-ts/versions@0.25.1
  - @fuel-ts/abi-coder@0.25.1
  - @fuel-ts/address@0.25.1
  - @fuel-ts/contract@0.25.1
  - @fuel-ts/predicate@0.25.1
  - @fuel-ts/providers@0.25.1
  - @fuel-ts/script@0.25.1
  - @fuel-ts/transactions@0.25.1
  - @fuel-ts/wallet@0.25.1
  - @fuel-ts/signer@0.25.1
  - @fuel-ts/wallet-manager@0.25.1
  - @fuel-ts/hasher@0.25.1
  - @fuel-ts/hdwallet@0.25.1
  - @fuel-ts/constants@0.25.1
  - @fuel-ts/interfaces@0.25.1
  - @fuel-ts/keystore@0.25.1
  - @fuel-ts/math@0.25.1
  - @fuel-ts/merkle@0.25.1
  - @fuel-ts/merkle-shared@0.25.1
  - @fuel-ts/merklesum@0.25.1
  - @fuel-ts/mnemonic@0.25.1
  - @fuel-ts/sparsemerkle@0.25.1
  - @fuel-ts/testcases@0.25.1
  - @fuel-ts/wordlists@0.25.1

## 0.25.0

### Minor Changes

- [#570](https://github.com/FuelLabs/fuels-ts/pull/570) [`fab08ed`](https://github.com/FuelLabs/fuels-ts/commit/fab08ede896d46adcfa2e057ed15bb1075bfe0de) Thanks [@arboleya](https://github.com/arboleya)! - Replace `fuelchain` and `typechain-target-fuels` with `abi-typegen`

### Patch Changes

- Updated dependencies [[`fab08ed`](https://github.com/FuelLabs/fuels-ts/commit/fab08ede896d46adcfa2e057ed15bb1075bfe0de)]:
  - @fuel-ts/abi-typegen@0.25.0
  - @fuel-ts/contract@0.25.0
  - @fuel-ts/predicate@0.25.0
  - @fuel-ts/abi-coder@0.25.0
  - @fuel-ts/address@0.25.0
  - @fuel-ts/constants@0.25.0
  - @fuel-ts/hasher@0.25.0
  - @fuel-ts/hdwallet@0.25.0
  - @fuel-ts/interfaces@0.25.0
  - @fuel-ts/keystore@0.25.0
  - @fuel-ts/math@0.25.0
  - @fuel-ts/merkle@0.25.0
  - @fuel-ts/merkle-shared@0.25.0
  - @fuel-ts/merklesum@0.25.0
  - @fuel-ts/mnemonic@0.25.0
  - @fuel-ts/providers@0.25.0
  - @fuel-ts/script@0.25.0
  - @fuel-ts/signer@0.25.0
  - @fuel-ts/sparsemerkle@0.25.0
  - @fuel-ts/testcases@0.25.0
  - @fuel-ts/transactions@0.25.0
  - @fuel-ts/versions@0.25.0
  - @fuel-ts/wallet@0.25.0
  - @fuel-ts/wallet-manager@0.25.0
  - @fuel-ts/wordlists@0.25.0

## 0.24.2

### Patch Changes

- [#646](https://github.com/FuelLabs/fuels-ts/pull/646) [`fa97383`](https://github.com/FuelLabs/fuels-ts/commit/fa97383114c36ee7a204be7e7f3f974382fa1b2c) Thanks [@camsjams](https://github.com/camsjams)! - Adjust doc update timing

- Updated dependencies [[`fa97383`](https://github.com/FuelLabs/fuels-ts/commit/fa97383114c36ee7a204be7e7f3f974382fa1b2c), [`0da49d3`](https://github.com/FuelLabs/fuels-ts/commit/0da49d37f4088faf112c0e5a393c6e8a25b3aa61)]:
  - @fuel-ts/abi-coder@0.24.2
  - @fuel-ts/address@0.24.2
  - @fuel-ts/constants@0.24.2
  - @fuel-ts/contract@0.24.2
  - @fuel-ts/hasher@0.24.2
  - @fuel-ts/hdwallet@0.24.2
  - @fuel-ts/interfaces@0.24.2
  - @fuel-ts/keystore@0.24.2
  - @fuel-ts/math@0.24.2
  - @fuel-ts/merkle@0.24.2
  - @fuel-ts/merkle-shared@0.24.2
  - @fuel-ts/merklesum@0.24.2
  - @fuel-ts/mnemonic@0.24.2
  - @fuel-ts/predicate@0.24.2
  - @fuel-ts/providers@0.24.2
  - @fuel-ts/script@0.24.2
  - @fuel-ts/signer@0.24.2
  - @fuel-ts/sparsemerkle@0.24.2
  - @fuel-ts/testcases@0.24.2
  - @fuel-ts/transactions@0.24.2
  - @fuel-ts/wallet@0.24.2
  - @fuel-ts/wallet-manager@0.24.2
  - @fuel-ts/wordlists@0.24.2
  - @fuel-ts/versions@0.24.2

## 0.24.1

### Patch Changes

- [#652](https://github.com/FuelLabs/fuels-ts/pull/652) [`8babcf0`](https://github.com/FuelLabs/fuels-ts/commit/8babcf02eca3fbec612d05f7a6d41dc6f340d58a) Thanks [@arboleya](https://github.com/arboleya)! - ensuring browser compatibility for the `versions` package

- [#653](https://github.com/FuelLabs/fuels-ts/pull/653) [`410b11a`](https://github.com/FuelLabs/fuels-ts/commit/410b11a79d8963dfb3706fd12877c46ca58b63b4) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Expose more info about chain in provider.getChain method

- [#650](https://github.com/FuelLabs/fuels-ts/pull/650) [`790209d`](https://github.com/FuelLabs/fuels-ts/commit/790209d33cd693059693a20a1bfc800b6a5942dd) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: remove export versions CLI on fuels package

- Updated dependencies [[`8babcf0`](https://github.com/FuelLabs/fuels-ts/commit/8babcf02eca3fbec612d05f7a6d41dc6f340d58a), [`410b11a`](https://github.com/FuelLabs/fuels-ts/commit/410b11a79d8963dfb3706fd12877c46ca58b63b4)]:
  - @fuel-ts/versions@0.24.1
  - @fuel-ts/providers@0.24.1
  - @fuel-ts/abi-coder@0.24.1
  - @fuel-ts/address@0.24.1
  - @fuel-ts/contract@0.24.1
  - @fuel-ts/hasher@0.24.1
  - @fuel-ts/script@0.24.1
  - @fuel-ts/wallet@0.24.1
  - @fuel-ts/predicate@0.24.1
  - @fuel-ts/transactions@0.24.1
  - @fuel-ts/signer@0.24.1
  - @fuel-ts/wallet-manager@0.24.1
  - @fuel-ts/hdwallet@0.24.1
  - @fuel-ts/constants@0.24.1
  - @fuel-ts/interfaces@0.24.1
  - @fuel-ts/keystore@0.24.1
  - @fuel-ts/math@0.24.1
  - @fuel-ts/merkle@0.24.1
  - @fuel-ts/merkle-shared@0.24.1
  - @fuel-ts/merklesum@0.24.1
  - @fuel-ts/mnemonic@0.24.1
  - @fuel-ts/sparsemerkle@0.24.1
  - @fuel-ts/testcases@0.24.1
  - @fuel-ts/wordlists@0.24.1

## 0.24.0

### Minor Changes

- [#616](https://github.com/FuelLabs/fuels-ts/pull/616) [`02ac98e`](https://github.com/FuelLabs/fuels-ts/commit/02ac98ea865e0464b132dc3f6bd21f7e1a57435a) Thanks [@arboleya](https://github.com/arboleya)! - Adding new `versions` package for exposing and managing compatibility versions of Fuel toolchain components

### Patch Changes

- Updated dependencies [[`9c9fae0`](https://github.com/FuelLabs/fuels-ts/commit/9c9fae05668912afea1dfbe4339a9cdddba1513a), [`a732538`](https://github.com/FuelLabs/fuels-ts/commit/a732538062de5b83b4dec1e6ef654257e62498bd), [`02ac98e`](https://github.com/FuelLabs/fuels-ts/commit/02ac98ea865e0464b132dc3f6bd21f7e1a57435a), [`3de5ee5`](https://github.com/FuelLabs/fuels-ts/commit/3de5ee5b07b9e0c3754bebdecd8eac49b3a79413)]:
  - @fuel-ts/wallet@0.24.0
  - @fuel-ts/providers@0.24.0
  - @fuel-ts/abi-coder@0.24.0
  - @fuel-ts/address@0.24.0
  - @fuel-ts/contract@0.24.0
  - @fuel-ts/predicate@0.24.0
  - @fuel-ts/versions@0.24.0
  - @fuel-ts/script@0.24.0
  - @fuel-ts/wallet-manager@0.24.0
  - @fuel-ts/hasher@0.24.0
  - @fuel-ts/transactions@0.24.0
  - @fuel-ts/signer@0.24.0
  - @fuel-ts/hdwallet@0.24.0
  - @fuel-ts/constants@0.24.0
  - @fuel-ts/interfaces@0.24.0
  - @fuel-ts/keystore@0.24.0
  - @fuel-ts/math@0.24.0
  - @fuel-ts/merkle@0.24.0
  - @fuel-ts/merkle-shared@0.24.0
  - @fuel-ts/merklesum@0.24.0
  - @fuel-ts/mnemonic@0.24.0
  - @fuel-ts/sparsemerkle@0.24.0
  - @fuel-ts/testcases@0.24.0
  - @fuel-ts/wordlists@0.24.0

## 0.23.0

### Patch Changes

- [#639](https://github.com/FuelLabs/fuels-ts/pull/639) [`c0a62ed`](https://github.com/FuelLabs/fuels-ts/commit/c0a62ed278d6118f1af177dc98dcdb42febd0c81) Thanks [@camsjams](https://github.com/camsjams)! - Update docs

- [#640](https://github.com/FuelLabs/fuels-ts/pull/640) [`a1f6905`](https://github.com/FuelLabs/fuels-ts/commit/a1f6905723f2fd490a65f8aa778dd388d32d6f58) Thanks [@camsjams](https://github.com/camsjams)! - Improve log output on reverts and failures

- Updated dependencies [[`c0a62ed`](https://github.com/FuelLabs/fuels-ts/commit/c0a62ed278d6118f1af177dc98dcdb42febd0c81), [`a1f6905`](https://github.com/FuelLabs/fuels-ts/commit/a1f6905723f2fd490a65f8aa778dd388d32d6f58), [`8888e79`](https://github.com/FuelLabs/fuels-ts/commit/8888e79bcd7740a0c85298862bd59981bc6755b3)]:
  - @fuel-ts/abi-coder@0.23.0
  - @fuel-ts/address@0.23.0
  - @fuel-ts/constants@0.23.0
  - @fuel-ts/contract@0.23.0
  - @fuel-ts/hasher@0.23.0
  - @fuel-ts/hdwallet@0.23.0
  - @fuel-ts/interfaces@0.23.0
  - @fuel-ts/keystore@0.23.0
  - @fuel-ts/math@0.23.0
  - @fuel-ts/merkle@0.23.0
  - @fuel-ts/merkle-shared@0.23.0
  - @fuel-ts/merklesum@0.23.0
  - @fuel-ts/mnemonic@0.23.0
  - @fuel-ts/predicate@0.23.0
  - @fuel-ts/providers@0.23.0
  - @fuel-ts/script@0.23.0
  - @fuel-ts/signer@0.23.0
  - @fuel-ts/sparsemerkle@0.23.0
  - @fuel-ts/testcases@0.23.0
  - @fuel-ts/transactions@0.23.0
  - @fuel-ts/wallet@0.23.0
  - @fuel-ts/wallet-manager@0.23.0
  - @fuel-ts/wordlists@0.23.0

## 0.22.2

### Patch Changes

- [#612](https://github.com/FuelLabs/fuels-ts/pull/612) [`03b060b`](https://github.com/FuelLabs/fuels-ts/commit/03b060b51e00034a2814a0c5ed2718d5dc86533b) Thanks [@camsjams](https://github.com/camsjams)! - Added docs and improved examples

- Updated dependencies [[`03b060b`](https://github.com/FuelLabs/fuels-ts/commit/03b060b51e00034a2814a0c5ed2718d5dc86533b)]:
  - @fuel-ts/abi-coder@0.22.2
  - @fuel-ts/address@0.22.2
  - @fuel-ts/constants@0.22.2
  - @fuel-ts/contract@0.22.2
  - @fuel-ts/hasher@0.22.2
  - @fuel-ts/hdwallet@0.22.2
  - @fuel-ts/interfaces@0.22.2
  - @fuel-ts/keystore@0.22.2
  - @fuel-ts/math@0.22.2
  - @fuel-ts/merkle@0.22.2
  - @fuel-ts/merklesum@0.22.2
  - @fuel-ts/mnemonic@0.22.2
  - @fuel-ts/predicate@0.22.2
  - @fuel-ts/providers@0.22.2
  - @fuel-ts/signer@0.22.2
  - @fuel-ts/sparsemerkle@0.22.2
  - @fuel-ts/transactions@0.22.2
  - @fuel-ts/wallet@0.22.2
  - @fuel-ts/wallet-manager@0.22.2
  - @fuel-ts/merkle-shared@0.22.2
  - @fuel-ts/testcases@0.22.2
  - @fuel-ts/wordlists@0.22.2

## 0.22.1

### Patch Changes

- Updated dependencies [[`58d9fa0`](https://github.com/FuelLabs/fuels-ts/commit/58d9fa032a6cb3478bca4a93523b21cc184fbc9e)]:
  - @fuel-ts/abi-coder@0.22.1
  - @fuel-ts/contract@0.22.1
  - @fuel-ts/predicate@0.22.1
  - @fuel-ts/providers@0.22.1
  - @fuel-ts/transactions@0.22.1
  - @fuel-ts/wallet@0.22.1
  - @fuel-ts/hasher@0.22.1
  - @fuel-ts/wallet-manager@0.22.1
  - @fuel-ts/signer@0.22.1
  - @fuel-ts/hdwallet@0.22.1
  - @fuel-ts/address@0.22.1
  - @fuel-ts/constants@0.22.1
  - @fuel-ts/interfaces@0.22.1
  - @fuel-ts/keystore@0.22.1
  - @fuel-ts/math@0.22.1
  - @fuel-ts/merkle@0.22.1
  - @fuel-ts/merkle-shared@0.22.1
  - @fuel-ts/merklesum@0.22.1
  - @fuel-ts/mnemonic@0.22.1
  - @fuel-ts/sparsemerkle@0.22.1
  - @fuel-ts/testcases@0.22.1
  - @fuel-ts/wordlists@0.22.1

## 0.22.0

### Patch Changes

- Updated dependencies [[`563ecc5`](https://github.com/FuelLabs/fuels-ts/commit/563ecc5dcce054619e56ca04c8c9e2514dd40e98), [`aacc9c6`](https://github.com/FuelLabs/fuels-ts/commit/aacc9c669939cc6a0e93d417885f2c1246117504)]:
  - @fuel-ts/providers@0.22.0
  - @fuel-ts/contract@0.22.0
  - @fuel-ts/hasher@0.22.0
  - @fuel-ts/wallet@0.22.0
  - @fuel-ts/predicate@0.22.0
  - @fuel-ts/signer@0.22.0
  - @fuel-ts/wallet-manager@0.22.0
  - @fuel-ts/hdwallet@0.22.0
  - @fuel-ts/abi-coder@0.22.0
  - @fuel-ts/address@0.22.0
  - @fuel-ts/constants@0.22.0
  - @fuel-ts/interfaces@0.22.0
  - @fuel-ts/keystore@0.22.0
  - @fuel-ts/math@0.22.0
  - @fuel-ts/merkle@0.22.0
  - @fuel-ts/merkle-shared@0.22.0
  - @fuel-ts/merklesum@0.22.0
  - @fuel-ts/mnemonic@0.22.0
  - @fuel-ts/sparsemerkle@0.22.0
  - @fuel-ts/testcases@0.22.0
  - @fuel-ts/transactions@0.22.0
  - @fuel-ts/wordlists@0.22.0

## 0.21.2

### Patch Changes

- Updated dependencies [[`b5629ff`](https://github.com/FuelLabs/fuels-ts/commit/b5629ffadf0d705c50095d0ffd10cfd5a4e1da22)]:
  - @fuel-ts/transactions@0.21.2
  - @fuel-ts/contract@0.21.2
  - @fuel-ts/hasher@0.21.2
  - @fuel-ts/providers@0.21.2
  - @fuel-ts/wallet@0.21.2
  - @fuel-ts/predicate@0.21.2
  - @fuel-ts/signer@0.21.2
  - @fuel-ts/wallet-manager@0.21.2
  - @fuel-ts/hdwallet@0.21.2
  - @fuel-ts/abi-coder@0.21.2
  - @fuel-ts/address@0.21.2
  - @fuel-ts/constants@0.21.2
  - @fuel-ts/interfaces@0.21.2
  - @fuel-ts/keystore@0.21.2
  - @fuel-ts/math@0.21.2
  - @fuel-ts/merkle@0.21.2
  - @fuel-ts/merkle-shared@0.21.2
  - @fuel-ts/merklesum@0.21.2
  - @fuel-ts/mnemonic@0.21.2
  - @fuel-ts/sparsemerkle@0.21.2
  - @fuel-ts/testcases@0.21.2
  - @fuel-ts/wordlists@0.21.2

## 0.21.1

### Patch Changes

- Updated dependencies [[`90dc675`](https://github.com/FuelLabs/fuels-ts/commit/90dc6757b6abd25a7fb8220d9e2a5abcbdff6d8d), [`141ecdd`](https://github.com/FuelLabs/fuels-ts/commit/141ecddc198a39e35f2363a13f7498543536bf75)]:
  - @fuel-ts/providers@0.21.1
  - @fuel-ts/transactions@0.21.1
  - @fuel-ts/contract@0.21.1
  - @fuel-ts/hasher@0.21.1
  - @fuel-ts/wallet@0.21.1
  - @fuel-ts/predicate@0.21.1
  - @fuel-ts/signer@0.21.1
  - @fuel-ts/wallet-manager@0.21.1
  - @fuel-ts/hdwallet@0.21.1
  - @fuel-ts/abi-coder@0.21.1
  - @fuel-ts/address@0.21.1
  - @fuel-ts/constants@0.21.1
  - @fuel-ts/interfaces@0.21.1
  - @fuel-ts/keystore@0.21.1
  - @fuel-ts/math@0.21.1
  - @fuel-ts/merkle@0.21.1
  - @fuel-ts/merkle-shared@0.21.1
  - @fuel-ts/merklesum@0.21.1
  - @fuel-ts/mnemonic@0.21.1
  - @fuel-ts/sparsemerkle@0.21.1
  - @fuel-ts/testcases@0.21.1
  - @fuel-ts/wordlists@0.21.1

## 0.21.0

### Patch Changes

- Updated dependencies [[`2e3d25d`](https://github.com/FuelLabs/fuels-ts/commit/2e3d25dbaa602c4ab869601da7ae1921d3bd80e1), [`d44de76`](https://github.com/FuelLabs/fuels-ts/commit/d44de76bdde4d566e0bac6e872adc6e6f29f0bee), [`eaa3549`](https://github.com/FuelLabs/fuels-ts/commit/eaa35492631f2e37f06b623105068da0de6f331e), [`897888e`](https://github.com/FuelLabs/fuels-ts/commit/897888e08fcc3e6e533429ddd14cd2273e049e15)]:
  - @fuel-ts/wallet-manager@0.21.0
  - @fuel-ts/providers@0.21.0
  - @fuel-ts/wallet@0.21.0
  - @fuel-ts/transactions@0.21.0
  - @fuel-ts/contract@0.21.0
  - @fuel-ts/hasher@0.21.0
  - @fuel-ts/predicate@0.21.0
  - @fuel-ts/signer@0.21.0
  - @fuel-ts/hdwallet@0.21.0
  - @fuel-ts/abi-coder@0.21.0
  - @fuel-ts/address@0.21.0
  - @fuel-ts/constants@0.21.0
  - @fuel-ts/interfaces@0.21.0
  - @fuel-ts/keystore@0.21.0
  - @fuel-ts/math@0.21.0
  - @fuel-ts/merkle@0.21.0
  - @fuel-ts/merkle-shared@0.21.0
  - @fuel-ts/merklesum@0.21.0
  - @fuel-ts/mnemonic@0.21.0
  - @fuel-ts/sparsemerkle@0.21.0
  - @fuel-ts/testcases@0.21.0
  - @fuel-ts/wordlists@0.21.0

## 0.20.0

### Patch Changes

- Updated dependencies [[`56c17bc`](https://github.com/FuelLabs/fuels-ts/commit/56c17bcd77676348e401599870348bf0ede18fb3), [`5ee7642`](https://github.com/FuelLabs/fuels-ts/commit/5ee76427ae75d95aa4cb8698fdc4aadc90bfe01e)]:
  - @fuel-ts/providers@0.20.0
  - @fuel-ts/wallet@0.20.0
  - @fuel-ts/contract@0.20.0
  - @fuel-ts/hasher@0.20.0
  - @fuel-ts/wallet-manager@0.20.0
  - @fuel-ts/predicate@0.20.0
  - @fuel-ts/signer@0.20.0
  - @fuel-ts/hdwallet@0.20.0
  - @fuel-ts/abi-coder@0.20.0
  - @fuel-ts/address@0.20.0
  - @fuel-ts/constants@0.20.0
  - @fuel-ts/interfaces@0.20.0
  - @fuel-ts/keystore@0.20.0
  - @fuel-ts/math@0.20.0
  - @fuel-ts/merkle@0.20.0
  - @fuel-ts/merkle-shared@0.20.0
  - @fuel-ts/merklesum@0.20.0
  - @fuel-ts/mnemonic@0.20.0
  - @fuel-ts/sparsemerkle@0.20.0
  - @fuel-ts/testcases@0.20.0
  - @fuel-ts/transactions@0.20.0
  - @fuel-ts/wordlists@0.20.0

## 0.19.0

### Minor Changes

- [#549](https://github.com/FuelLabs/fuels-ts/pull/549) [`db8cc6b`](https://github.com/FuelLabs/fuels-ts/commit/db8cc6b49616199368463ecd69aae6b3ca0b65d0) Thanks [@QuinnLee](https://github.com/QuinnLee)! - add output variables to transactions

### Patch Changes

- [#556](https://github.com/FuelLabs/fuels-ts/pull/556) [`9b1eeeb`](https://github.com/FuelLabs/fuels-ts/commit/9b1eeeb68224da7fb80ab4f87bed5ff0fbe9b1a2) Thanks [@camsjams](https://github.com/camsjams)! - Update doc GH action

- Updated dependencies [[`eebb0bd`](https://github.com/FuelLabs/fuels-ts/commit/eebb0bd90c14a39ddfb3498422613125687a088d), [`5a9d07b`](https://github.com/FuelLabs/fuels-ts/commit/5a9d07b4ceaa91b8d9e948e0c4c3c105cd621df0), [`0e91213`](https://github.com/FuelLabs/fuels-ts/commit/0e91213e54b39d2de7a358912c85d7c32c5dde6d), [`63aa038`](https://github.com/FuelLabs/fuels-ts/commit/63aa038052d0aac1dc1f66a9852fd55771713be6), [`86b5411`](https://github.com/FuelLabs/fuels-ts/commit/86b5411d12caac6aea591fc46efecffae4788be3), [`ec83b17`](https://github.com/FuelLabs/fuels-ts/commit/ec83b17a1bcb3d1277911471d3515df3643e6280), [`db8cc6b`](https://github.com/FuelLabs/fuels-ts/commit/db8cc6b49616199368463ecd69aae6b3ca0b65d0), [`2a98c1e`](https://github.com/FuelLabs/fuels-ts/commit/2a98c1e455765fbfe5775bd4d706571705083f3e), [`fcacb06`](https://github.com/FuelLabs/fuels-ts/commit/fcacb06a006367381d05c85bb83fa7bf2fa485a5), [`bdfa9d6`](https://github.com/FuelLabs/fuels-ts/commit/bdfa9d6e453a9c47177b19f2811265d740fc4ac4)]:
  - @fuel-ts/transactions@0.19.0
  - @fuel-ts/contract@0.19.0
  - @fuel-ts/providers@0.19.0
  - @fuel-ts/wallet@0.19.0
  - @fuel-ts/wallet-manager@0.19.0
  - @fuel-ts/math@0.19.0
  - @fuel-ts/abi-coder@0.19.0
  - @fuel-ts/address@0.19.0
  - @fuel-ts/constants@0.19.0
  - @fuel-ts/hasher@0.19.0
  - @fuel-ts/hdwallet@0.19.0
  - @fuel-ts/interfaces@0.19.0
  - @fuel-ts/keystore@0.19.0
  - @fuel-ts/merkle@0.19.0
  - @fuel-ts/merkle-shared@0.19.0
  - @fuel-ts/merklesum@0.19.0
  - @fuel-ts/mnemonic@0.19.0
  - @fuel-ts/predicate@0.19.0
  - @fuel-ts/signer@0.19.0
  - @fuel-ts/sparsemerkle@0.19.0
  - @fuel-ts/testcases@0.19.0
  - @fuel-ts/wordlists@0.19.0

## 0.18.0

### Patch Changes

- [#543](https://github.com/FuelLabs/fuels-ts/pull/543) [`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3) Thanks [@arboleya](https://github.com/arboleya)! - Updating all libraries to their latest version

- [#543](https://github.com/FuelLabs/fuels-ts/pull/543) [`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3) Thanks [@arboleya](https://github.com/arboleya)! - Upgrading outdated dependencies to latest version

- Updated dependencies [[`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3), [`9f79a61`](https://github.com/FuelLabs/fuels-ts/commit/9f79a6172e3caf3c90beb725547fbd778cfdd2cf), [`b6942b1`](https://github.com/FuelLabs/fuels-ts/commit/b6942b19574abb59378f01a13833116a6b05ceee), [`1eb0256`](https://github.com/FuelLabs/fuels-ts/commit/1eb02569008292621cd69647bc78044df6ec3103), [`7c1ecf0`](https://github.com/FuelLabs/fuels-ts/commit/7c1ecf0ea5d116b78f59c53d9dcada4339a7e72b), [`6b2b812`](https://github.com/FuelLabs/fuels-ts/commit/6b2b812aecfb639c22f3bbd251f2d50f23f9cd0f), [`72b1631`](https://github.com/FuelLabs/fuels-ts/commit/72b163142a3f28c6035fc112441542f2e83972ee), [`fecd78b`](https://github.com/FuelLabs/fuels-ts/commit/fecd78bec8a6a9077bd3494369345461da3934a3), [`d58f72a`](https://github.com/FuelLabs/fuels-ts/commit/d58f72a08f623fa40ff215b3b567105d9f8d872c)]:
  - @fuel-ts/abi-coder@0.18.0
  - @fuel-ts/address@0.18.0
  - @fuel-ts/contract@0.18.0
  - @fuel-ts/hasher@0.18.0
  - @fuel-ts/hdwallet@0.18.0
  - @fuel-ts/keystore@0.18.0
  - @fuel-ts/math@0.18.0
  - @fuel-ts/merkle-shared@0.18.0
  - @fuel-ts/mnemonic@0.18.0
  - @fuel-ts/predicate@0.18.0
  - @fuel-ts/providers@0.18.0
  - @fuel-ts/signer@0.18.0
  - @fuel-ts/transactions@0.18.0
  - @fuel-ts/wallet@0.18.0
  - @fuel-ts/wallet-manager@0.18.0
  - @fuel-ts/merkle@0.18.0
  - @fuel-ts/merklesum@0.18.0
  - @fuel-ts/sparsemerkle@0.18.0
  - @fuel-ts/constants@0.18.0
  - @fuel-ts/interfaces@0.18.0
  - @fuel-ts/testcases@0.18.0
  - @fuel-ts/wordlists@0.18.0

## 0.17.0

### Minor Changes

- [#517](https://github.com/FuelLabs/fuels-ts/pull/517) [`6403076`](https://github.com/FuelLabs/fuels-ts/commit/6403076bb9fce9055b436596e23713b0e7909d87) Thanks [@QuinnLee](https://github.com/QuinnLee)! - Parse Logs and Log Data

### Patch Changes

- Updated dependencies [[`f106a78`](https://github.com/FuelLabs/fuels-ts/commit/f106a78e816045e3bdb6bff0b9bceec871009091), [`039f930`](https://github.com/FuelLabs/fuels-ts/commit/039f9301dc1a964d6d40abbd93d3dd6c82598c44), [`69a102d`](https://github.com/FuelLabs/fuels-ts/commit/69a102dac5fc7b41ac79374a99675077907a356d), [`fa83fcd`](https://github.com/FuelLabs/fuels-ts/commit/fa83fcd0c90ddb95bc397ab2675a5ad759b94f82), [`658b065`](https://github.com/FuelLabs/fuels-ts/commit/658b06538389a6ad3310a739a1bf60311c1e3343), [`6403076`](https://github.com/FuelLabs/fuels-ts/commit/6403076bb9fce9055b436596e23713b0e7909d87)]:
  - @fuel-ts/math@0.17.0
  - @fuel-ts/contract@0.17.0
  - @fuel-ts/predicate@0.17.0
  - @fuel-ts/providers@0.17.0
  - @fuel-ts/transactions@0.17.0
  - @fuel-ts/wallet@0.17.0
  - @fuel-ts/abi-coder@0.17.0
  - @fuel-ts/address@0.17.0
  - @fuel-ts/constants@0.17.0
  - @fuel-ts/hasher@0.17.0
  - @fuel-ts/hdwallet@0.17.0
  - @fuel-ts/interfaces@0.17.0
  - @fuel-ts/keystore@0.17.0
  - @fuel-ts/merkle@0.17.0
  - @fuel-ts/merkle-shared@0.17.0
  - @fuel-ts/merklesum@0.17.0
  - @fuel-ts/mnemonic@0.17.0
  - @fuel-ts/signer@0.17.0
  - @fuel-ts/sparsemerkle@0.17.0
  - @fuel-ts/testcases@0.17.0
  - @fuel-ts/wallet-manager@0.17.0
  - @fuel-ts/wordlists@0.17.0

## 0.16.0

### Patch Changes

- Updated dependencies [[`1961cc4`](https://github.com/FuelLabs/fuels-ts/commit/1961cc4d9bcaccf7311699b04947549c14c01ee8), [`27224b9`](https://github.com/FuelLabs/fuels-ts/commit/27224b997a4ec86473fc19868550c788638fa2ce)]:
  - @fuel-ts/wallet-manager@0.16.0
  - @fuel-ts/transactions@0.16.0
  - @fuel-ts/contract@0.16.0
  - @fuel-ts/hasher@0.16.0
  - @fuel-ts/providers@0.16.0
  - @fuel-ts/wallet@0.16.0
  - @fuel-ts/predicate@0.16.0
  - @fuel-ts/signer@0.16.0
  - @fuel-ts/hdwallet@0.16.0
  - @fuel-ts/abi-coder@0.16.0
  - @fuel-ts/address@0.16.0
  - @fuel-ts/constants@0.16.0
  - @fuel-ts/interfaces@0.16.0
  - @fuel-ts/keystore@0.16.0
  - @fuel-ts/math@0.16.0
  - @fuel-ts/merkle@0.16.0
  - @fuel-ts/merkle-shared@0.16.0
  - @fuel-ts/merklesum@0.16.0
  - @fuel-ts/mnemonic@0.16.0
  - @fuel-ts/sparsemerkle@0.16.0
  - @fuel-ts/testcases@0.16.0
  - @fuel-ts/wordlists@0.16.0

## 0.15.0

### Patch Changes

- [#468](https://github.com/FuelLabs/fuels-ts/pull/468) [`7ad3d79`](https://github.com/FuelLabs/fuels-ts/commit/7ad3d79bf7a1db766912a7b3d52e4fa2e550af56) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Refactor to use bn.js instead of bigint.

- Updated dependencies [[`60e42d5`](https://github.com/FuelLabs/fuels-ts/commit/60e42d5f864425d5cd910e6d9eb243bd377da784), [`5828934`](https://github.com/FuelLabs/fuels-ts/commit/5828934ccd96cec82fc0cece0f207dafaee5b89a), [`63583aa`](https://github.com/FuelLabs/fuels-ts/commit/63583aa6e8b5b5417bdc0c0ae3bc15eec7735e43), [`7d01caa`](https://github.com/FuelLabs/fuels-ts/commit/7d01caa55b947ca2f14efef217c5f6b377256e85), [`7ad3d79`](https://github.com/FuelLabs/fuels-ts/commit/7ad3d79bf7a1db766912a7b3d52e4fa2e550af56), [`f3c7273`](https://github.com/FuelLabs/fuels-ts/commit/f3c7273d946979e628b178ba808b8fc1598105bb), [`9d0ad53`](https://github.com/FuelLabs/fuels-ts/commit/9d0ad5392b2dae83b13041999435c08e07e935a3)]:
  - @fuel-ts/contract@0.15.0
  - @fuel-ts/address@0.15.0
  - @fuel-ts/interfaces@0.15.0
  - @fuel-ts/abi-coder@0.15.0
  - @fuel-ts/providers@0.15.0
  - @fuel-ts/constants@0.15.0
  - @fuel-ts/hasher@0.15.0
  - @fuel-ts/hdwallet@0.15.0
  - @fuel-ts/math@0.15.0
  - @fuel-ts/merkle@0.15.0
  - @fuel-ts/merkle-shared@0.15.0
  - @fuel-ts/merklesum@0.15.0
  - @fuel-ts/predicate@0.15.0
  - @fuel-ts/signer@0.15.0
  - @fuel-ts/sparsemerkle@0.15.0
  - @fuel-ts/testcases@0.15.0
  - @fuel-ts/transactions@0.15.0
  - @fuel-ts/wallet@0.15.0
  - @fuel-ts/wallet-manager@0.15.0
  - @fuel-ts/keystore@0.15.0
  - @fuel-ts/mnemonic@0.15.0
  - @fuel-ts/wordlists@0.15.0

## 0.14.0

### Patch Changes

- Updated dependencies []:
  - @fuel-ts/abi-coder@0.14.0
  - @fuel-ts/address@0.14.0
  - @fuel-ts/constants@0.14.0
  - @fuel-ts/contract@0.14.0
  - @fuel-ts/hasher@0.14.0
  - @fuel-ts/hdwallet@0.14.0
  - @fuel-ts/interfaces@0.14.0
  - @fuel-ts/keystore@0.14.0
  - @fuel-ts/math@0.14.0
  - @fuel-ts/merkle@0.14.0
  - @fuel-ts/merkle-shared@0.14.0
  - @fuel-ts/merklesum@0.14.0
  - @fuel-ts/mnemonic@0.14.0
  - @fuel-ts/predicate@0.14.0
  - @fuel-ts/providers@0.14.0
  - @fuel-ts/signer@0.14.0
  - @fuel-ts/sparsemerkle@0.14.0
  - @fuel-ts/testcases@0.14.0
  - @fuel-ts/transactions@0.14.0
  - @fuel-ts/wallet@0.14.0
  - @fuel-ts/wallet-manager@0.14.0
  - @fuel-ts/wordlists@0.14.0

## 0.13.0

### Patch Changes

- Updated dependencies [[`745e65b`](https://github.com/FuelLabs/fuels-ts/commit/745e65bc563ab8cace6f73e2715a6eaaae93fda5), [`48285d4`](https://github.com/FuelLabs/fuels-ts/commit/48285d48b6929e3104c480dddb18d2878be6c478), [`61d6e6b`](https://github.com/FuelLabs/fuels-ts/commit/61d6e6b3d0fde7f28d3a94a967ce0ac85c2f1bf7), [`9190cee`](https://github.com/FuelLabs/fuels-ts/commit/9190cee45529b6c3fcffb2a12b1ef6319b2b39df), [`5d4d6ce`](https://github.com/FuelLabs/fuels-ts/commit/5d4d6ce7fa1a23deae3f41be94c9fe2ee9851772), [`dfb2612`](https://github.com/FuelLabs/fuels-ts/commit/dfb261222c17cf6f158f475d91b3414996300066)]:
  - @fuel-ts/abi-coder@0.13.0
  - @fuel-ts/contract@0.13.0
  - @fuel-ts/wallet-manager@0.13.0
  - @fuel-ts/providers@0.13.0
  - @fuel-ts/testcases@0.13.0
  - @fuel-ts/transactions@0.13.0
  - @fuel-ts/wallet@0.13.0
  - @fuel-ts/predicate@0.13.0
  - @fuel-ts/hasher@0.13.0
  - @fuel-ts/address@0.13.0
  - @fuel-ts/signer@0.13.0
  - @fuel-ts/hdwallet@0.13.0
  - @fuel-ts/constants@0.13.0
  - @fuel-ts/interfaces@0.13.0
  - @fuel-ts/keystore@0.13.0
  - @fuel-ts/math@0.13.0
  - @fuel-ts/merkle@0.13.0
  - @fuel-ts/merkle-shared@0.13.0
  - @fuel-ts/merklesum@0.13.0
  - @fuel-ts/mnemonic@0.13.0
  - @fuel-ts/sparsemerkle@0.13.0
  - @fuel-ts/wordlists@0.13.0

## 0.12.0

### Patch Changes

- Updated dependencies [[`b45c3cd`](https://github.com/FuelLabs/fuels-ts/commit/b45c3cd9d834e11f7ccc358bb93103b937c2a9fe), [`f3dcd27`](https://github.com/FuelLabs/fuels-ts/commit/f3dcd272dc5a237c6a8ce235a542ad804039f13b), [`400607d`](https://github.com/FuelLabs/fuels-ts/commit/400607d3e957d9cb6a2925d35b7b10393d6f15cc)]:
  - @fuel-ts/contract@0.12.0
  - @fuel-ts/abi-coder@0.12.0
  - @fuel-ts/address@0.12.0
  - @fuel-ts/interfaces@0.12.0
  - @fuel-ts/predicate@0.12.0
  - @fuel-ts/providers@0.12.0
  - @fuel-ts/signer@0.12.0
  - @fuel-ts/testcases@0.12.0
  - @fuel-ts/wallet@0.12.0
  - @fuel-ts/wallet-manager@0.12.0
  - @fuel-ts/transactions@0.12.0
  - @fuel-ts/hasher@0.12.0
  - @fuel-ts/hdwallet@0.12.0
  - @fuel-ts/constants@0.12.0
  - @fuel-ts/keystore@0.12.0
  - @fuel-ts/math@0.12.0
  - @fuel-ts/merkle@0.12.0
  - @fuel-ts/merkle-shared@0.12.0
  - @fuel-ts/merklesum@0.12.0
  - @fuel-ts/mnemonic@0.12.0
  - @fuel-ts/sparsemerkle@0.12.0
  - @fuel-ts/wordlists@0.12.0

## 0.11.0

### Patch Changes

- [#437](https://github.com/FuelLabs/fuels-ts/pull/437) [`b2f1c66`](https://github.com/FuelLabs/fuels-ts/commit/b2f1c665b8d75f635edb4b75691abc9ebf6850b5) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - - Fixed linking packages to inside `node_modules` folder
  - Remove old Lerna config
- Updated dependencies [[`bfb7a30`](https://github.com/FuelLabs/fuels-ts/commit/bfb7a30c6c56426bf7c8493cb95396bef40eaa65), [`b2f1c66`](https://github.com/FuelLabs/fuels-ts/commit/b2f1c665b8d75f635edb4b75691abc9ebf6850b5), [`3cb7332`](https://github.com/FuelLabs/fuels-ts/commit/3cb733212e09d32a21e235c4e46006efd77eca41), [`212d51c`](https://github.com/FuelLabs/fuels-ts/commit/212d51c3e6b1eea5c874f435ea8d50320cd870a1), [`abf2884`](https://github.com/FuelLabs/fuels-ts/commit/abf28848a172c8df5e5fef5fa71ffa439f7be56d)]:
  - @fuel-ts/contract@0.11.0
  - @fuel-ts/abi-coder@0.11.0
  - @fuel-ts/constants@0.11.0
  - @fuel-ts/hasher@0.11.0
  - @fuel-ts/hdwallet@0.11.0
  - @fuel-ts/interfaces@0.11.0
  - @fuel-ts/keystore@0.11.0
  - @fuel-ts/math@0.11.0
  - @fuel-ts/merkle@0.11.0
  - @fuel-ts/merkle-shared@0.11.0
  - @fuel-ts/merklesum@0.11.0
  - @fuel-ts/mnemonic@0.11.0
  - @fuel-ts/providers@0.11.0
  - @fuel-ts/signer@0.11.0
  - @fuel-ts/sparsemerkle@0.11.0
  - @fuel-ts/transactions@0.11.0
  - @fuel-ts/wallet@0.11.0
  - @fuel-ts/wallet-manager@0.11.0
  - @fuel-ts/wordlists@0.11.0
  - @fuel-ts/predicate@0.11.0
  - @fuel-ts/testcases@0.11.0

## 0.10.0

### Patch Changes

- Updated dependencies [[`b9cf1a3`](https://github.com/FuelLabs/fuels-ts/commit/b9cf1a3fce660b2a04adcd0b3782a27aead48762)]:
  - @fuel-ts/contract@0.10.0
  - @fuel-ts/hasher@0.10.0
  - @fuel-ts/predicate@0.10.0
  - @fuel-ts/providers@0.10.0
  - @fuel-ts/wallet@0.10.0
  - @fuel-ts/signer@0.10.0
  - @fuel-ts/wallet-manager@0.10.0
  - @fuel-ts/hdwallet@0.10.0
  - @fuel-ts/abi-coder@0.10.0
  - @fuel-ts/constants@0.10.0
  - @fuel-ts/interfaces@0.10.0
  - @fuel-ts/keystore@0.10.0
  - @fuel-ts/math@0.10.0
  - @fuel-ts/merkle@0.10.0
  - @fuel-ts/merkle-shared@0.10.0
  - @fuel-ts/merklesum@0.10.0
  - @fuel-ts/mnemonic@0.10.0
  - @fuel-ts/sparsemerkle@0.10.0
  - @fuel-ts/testcases@0.10.0
  - @fuel-ts/transactions@0.10.0
  - @fuel-ts/wordlists@0.10.0

## 0.9.0

### Patch Changes

- Updated dependencies [[`d881da1`](https://github.com/FuelLabs/fuels-ts/commit/d881da1c99f1359a5c848076a624a6476407c69a), [`a8349b0`](https://github.com/FuelLabs/fuels-ts/commit/a8349b0bb7f78ffe982fadc740a0209b4056bf5b), [`a8349b0`](https://github.com/FuelLabs/fuels-ts/commit/a8349b0bb7f78ffe982fadc740a0209b4056bf5b)]:
  - @fuel-ts/contract@0.9.0
  - @fuel-ts/providers@0.9.0
  - @fuel-ts/predicate@0.9.0
  - @fuel-ts/hasher@0.9.0
  - @fuel-ts/wallet@0.9.0
  - @fuel-ts/signer@0.9.0
  - @fuel-ts/wallet-manager@0.9.0
  - @fuel-ts/hdwallet@0.9.0
  - @fuel-ts/abi-coder@0.9.0
  - @fuel-ts/constants@0.9.0
  - @fuel-ts/interfaces@0.9.0
  - @fuel-ts/keystore@0.9.0
  - @fuel-ts/math@0.9.0
  - @fuel-ts/merkle@0.9.0
  - @fuel-ts/merkle-shared@0.9.0
  - @fuel-ts/merklesum@0.9.0
  - @fuel-ts/mnemonic@0.9.0
  - @fuel-ts/sparsemerkle@0.9.0
  - @fuel-ts/testcases@0.9.0
  - @fuel-ts/transactions@0.9.0
  - @fuel-ts/wordlists@0.9.0

## 0.8.0

### Minor Changes

- [#405](https://github.com/FuelLabs/fuels-ts/pull/405) [`19dee43`](https://github.com/FuelLabs/fuels-ts/commit/19dee437f0ea2fe02a4a7f56b0b55d84279c2dc0) Thanks [@camsjams](https://github.com/camsjams)! - Bumping all packages to next minor version

### Patch Changes

- [#374](https://github.com/FuelLabs/fuels-ts/pull/374) [`0dd4870`](https://github.com/FuelLabs/fuels-ts/commit/0dd48702fd187eeebdf9f6e1882c400ee44b956e) Thanks [@camsjams](https://github.com/camsjams)! - Add readme

* [#397](https://github.com/FuelLabs/fuels-ts/pull/397) [`9ac636b`](https://github.com/FuelLabs/fuels-ts/commit/9ac636b7b1f31d2f68c55af2062b4476217ef563) Thanks [@camsjams](https://github.com/camsjams)! - fix list on fuels

* Updated dependencies [[`0dd4870`](https://github.com/FuelLabs/fuels-ts/commit/0dd48702fd187eeebdf9f6e1882c400ee44b956e), [`9ac636b`](https://github.com/FuelLabs/fuels-ts/commit/9ac636b7b1f31d2f68c55af2062b4476217ef563), [`1585e14`](https://github.com/FuelLabs/fuels-ts/commit/1585e1485558258665613787ef6576c82d57beee), [`42b6e4e`](https://github.com/FuelLabs/fuels-ts/commit/42b6e4ea9cf4de38adeb2c1bbb0668bf140d2163), [`19dee43`](https://github.com/FuelLabs/fuels-ts/commit/19dee437f0ea2fe02a4a7f56b0b55d84279c2dc0), [`7c556e6`](https://github.com/FuelLabs/fuels-ts/commit/7c556e696fd99fb90ccb4d2d6c3bba535b0df562), [`03842d0`](https://github.com/FuelLabs/fuels-ts/commit/03842d010babb74e8bf88699ad842939da0d1760)]:
  - @fuel-ts/abi-coder@0.8.0
  - @fuel-ts/constants@0.8.0
  - @fuel-ts/contract@0.8.0
  - @fuel-ts/hasher@0.8.0
  - @fuel-ts/hdwallet@0.8.0
  - @fuel-ts/interfaces@0.8.0
  - @fuel-ts/keystore@0.8.0
  - @fuel-ts/math@0.8.0
  - @fuel-ts/merkle@0.8.0
  - @fuel-ts/merkle-shared@0.8.0
  - @fuel-ts/merklesum@0.8.0
  - @fuel-ts/mnemonic@0.8.0
  - @fuel-ts/predicate@0.8.0
  - @fuel-ts/providers@0.8.0
  - @fuel-ts/signer@0.8.0
  - @fuel-ts/sparsemerkle@0.8.0
  - @fuel-ts/testcases@0.8.0
  - @fuel-ts/transactions@0.8.0
  - @fuel-ts/wallet@0.8.0
  - @fuel-ts/wallet-manager@0.8.0
  - @fuel-ts/wordlists@0.8.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

---

<a name="0.7.0"></a>

## [0.7.0](https://github.com/FuelLabs/fuels-ts/compare/v0.6.0...0.7.0)

> 2022-06-03

### 🐞 Bug Fixes

- Use internal random bytes function to avoid browser ESM file ([#310](https://github.com/FuelLabs/fuels-ts/issues/310))
- change build tasks in order to use pnpm link correctly ([#246](https://github.com/FuelLabs/fuels-ts/issues/246))

### 📃 Code Refactoring

- add turborepo, pnpm and tsup ([#238](https://github.com/FuelLabs/fuels-ts/issues/238))

### 🚀 Features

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

### 🚀 Features

- change typechain imports to fuels ([#184](https://github.com/FuelLabs/fuels-ts/issues/184))

<a name="v0.3.0"></a>

## [v0.3.0](https://github.com/FuelLabs/fuels-ts/compare/v0.1.0...v0.3.0)

> 2022-03-04

<a name="v0.1.0"></a>

## v0.1.0

> 2022-03-04
