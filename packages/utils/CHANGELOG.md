# @fuel-ts/utils

## 0.105.0

### Patch Changes

- d1f4224: fix: make npm create fuels install and make the vitest peer optional
- f2d7a6b: chore(deps): update dependencies with security advisories
- Updated dependencies [f2d7a6b]
  - @fuel-ts/math@0.105.0
  - @fuel-ts/errors@0.105.0
  - @fuel-ts/versions@0.105.0

## 0.104.0

### Minor Changes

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

### Patch Changes

- Updated dependencies [c822b1d]
  - @fuel-ts/versions@0.104.0
  - @fuel-ts/errors@0.104.0
  - @fuel-ts/math@0.104.0

## 0.103.0

### Patch Changes

- @fuel-ts/errors@0.103.0
- @fuel-ts/math@0.103.0
- @fuel-ts/versions@0.103.0

## 0.102.0

### Minor Changes

- f4be76c: chore!: upgrade `fuel-core` to `0.44.0`

### Patch Changes

- Updated dependencies [f4be76c]
- Updated dependencies [c9e0c5a]
  - @fuel-ts/versions@0.102.0
  - @fuel-ts/errors@0.102.0
  - @fuel-ts/math@0.102.0

## 0.101.3

### Patch Changes

- Updated dependencies [4e018a5]
- Updated dependencies [c8b6d0e]
  - @fuel-ts/errors@0.101.3
  - @fuel-ts/math@0.101.3
  - @fuel-ts/versions@0.101.3

## 0.101.2

### Patch Changes

- 8c19d93: chore: support Node 24 - depreciate Node 18
- Updated dependencies [8c19d93]
- Updated dependencies [bfb62ad]
- Updated dependencies [0d71065]
  - @fuel-ts/versions@0.101.2
  - @fuel-ts/errors@0.101.2
  - @fuel-ts/math@0.101.2

## 0.101.1

### Patch Changes

- @fuel-ts/errors@0.101.1
- @fuel-ts/math@0.101.1
- @fuel-ts/versions@0.101.1

## 0.101.0

### Patch Changes

- @fuel-ts/errors@0.101.0
- @fuel-ts/math@0.101.0
- @fuel-ts/versions@0.101.0

## 0.100.6

### Patch Changes

- @fuel-ts/errors@0.100.6
- @fuel-ts/math@0.100.6
- @fuel-ts/versions@0.100.6

## 0.100.5

### Patch Changes

- @fuel-ts/errors@0.100.5
- @fuel-ts/math@0.100.5
- @fuel-ts/versions@0.100.5

## 0.100.4

### Patch Changes

- Updated dependencies [efcce41]
- Updated dependencies [5a57b97]
- Updated dependencies [f534210]
- Updated dependencies [dbed315]
  - @fuel-ts/errors@0.100.4
  - @fuel-ts/versions@0.100.4
  - @fuel-ts/math@0.100.4

## 0.100.3

### Patch Changes

- @fuel-ts/errors@0.100.3
- @fuel-ts/math@0.100.3
- @fuel-ts/versions@0.100.3

## 0.100.2

### Patch Changes

- Updated dependencies [e909d54]
  - @fuel-ts/errors@0.100.2
  - @fuel-ts/math@0.100.2
  - @fuel-ts/versions@0.100.2

## 0.100.1

### Patch Changes

- @fuel-ts/errors@0.100.1
- @fuel-ts/math@0.100.1
- @fuel-ts/versions@0.100.1

## 0.100.0

### Minor Changes

- f41887f: chore!: upgrade `fuel-core` to `0.41.7`

### Patch Changes

- 1277ae6: chore: upgrade `vite` related dependencies
- 6eb113c: chore: upgrade NPM package versions
- Updated dependencies [b42f056]
- Updated dependencies [f41887f]
- Updated dependencies [521292a]
- Updated dependencies [ff97a6e]
  - @fuel-ts/versions@0.100.0
  - @fuel-ts/errors@0.100.0
  - @fuel-ts/math@0.100.0

## 0.99.0

### Patch Changes

- d1825c9: chore: update `amountPerCoin` prop in `WalletConfig` to accept BN
- Updated dependencies [ab56ded]
- Updated dependencies [b3bb765]
- Updated dependencies [45cc32e]
  - @fuel-ts/versions@0.99.0
  - @fuel-ts/errors@0.99.0
  - @fuel-ts/math@0.99.0

## 0.98.0

### Patch Changes

- 12e801e: chore: dependency pinning and auditing
- 0b4c3ab: chore!: redistributed the `@fuel-ts/interfaces` package
- Updated dependencies [12e801e]
- Updated dependencies [04ca73e]
- Updated dependencies [4ccc628]
- Updated dependencies [08a31d8]
- Updated dependencies [0b4c3ab]
  - @fuel-ts/versions@0.98.0
  - @fuel-ts/math@0.98.0
  - @fuel-ts/errors@0.98.0

## 0.97.2

### Patch Changes

- 0970bc4: fix: Vitest matcher integration
- 896bf5b: chore: integrate vitest matchers globally
- ebe5ecd: chore: update internally used chain config
- Updated dependencies [5ec254d]
  - @fuel-ts/versions@0.97.2
  - @fuel-ts/errors@0.97.2
  - @fuel-ts/math@0.97.2
  - @fuel-ts/interfaces@0.97.2

## 0.97.1

### Patch Changes

- Updated dependencies [c904a98]
- Updated dependencies [27e8808]
- Updated dependencies [165c49c]
  - @fuel-ts/math@0.97.1
  - @fuel-ts/interfaces@0.97.1
  - @fuel-ts/errors@0.97.1
  - @fuel-ts/versions@0.97.1

## 0.97.0

### Patch Changes

- Updated dependencies [9dba357]
- Updated dependencies [4e057d5]
- Updated dependencies [7c162de]
  - @fuel-ts/versions@0.97.0
  - @fuel-ts/errors@0.97.0
  - @fuel-ts/math@0.97.0
  - @fuel-ts/interfaces@0.97.0

## 0.96.1

### Patch Changes

- Updated dependencies [eb3b6c9]
- Updated dependencies [bdfd009]
- Updated dependencies [987aed3]
  - @fuel-ts/versions@0.96.1
  - @fuel-ts/math@0.96.1
  - @fuel-ts/errors@0.96.1
  - @fuel-ts/interfaces@0.96.1

## 0.96.0

### Patch Changes

- @fuel-ts/errors@0.96.0
- @fuel-ts/interfaces@0.96.0
- @fuel-ts/math@0.96.0
- @fuel-ts/versions@0.96.0

## 0.95.0

### Patch Changes

- Updated dependencies [d4e839f]
- Updated dependencies [95a9650]
- Updated dependencies [b733e81]
- Updated dependencies [f7afa04]
- Updated dependencies [735bb1c]
  - @fuel-ts/versions@0.95.0
  - @fuel-ts/math@0.95.0
  - @fuel-ts/interfaces@0.95.0
  - @fuel-ts/errors@0.95.0

## 0.94.9

### Patch Changes

- Updated dependencies [c2f0599]
  - @fuel-ts/versions@0.94.9
  - @fuel-ts/errors@0.94.9
  - @fuel-ts/math@0.94.9
  - @fuel-ts/interfaces@0.94.9

## 0.94.8

### Patch Changes

- @fuel-ts/errors@0.94.8
- @fuel-ts/interfaces@0.94.8
- @fuel-ts/math@0.94.8
- @fuel-ts/versions@0.94.8

## 0.94.7

### Patch Changes

- 80df900: chore: fix exported types
- Updated dependencies [47b5cd3]
- Updated dependencies [431990d]
- Updated dependencies [20d2ac2]
- Updated dependencies [80df900]
- Updated dependencies [127ade0]
- Updated dependencies [600b781]
  - @fuel-ts/versions@0.94.7
  - @fuel-ts/interfaces@0.94.7
  - @fuel-ts/errors@0.94.7
  - @fuel-ts/math@0.94.7

## 0.94.6

### Patch Changes

- Updated dependencies [aef7282]
  - @fuel-ts/errors@0.94.6
  - @fuel-ts/math@0.94.6
  - @fuel-ts/interfaces@0.94.6
  - @fuel-ts/versions@0.94.6

## 0.94.5

### Patch Changes

- Updated dependencies [942b56b]
- Updated dependencies [cffa075]
  - @fuel-ts/versions@0.94.5
  - @fuel-ts/errors@0.94.5
  - @fuel-ts/math@0.94.5
  - @fuel-ts/interfaces@0.94.5

## 0.94.4

### Patch Changes

- Updated dependencies [b00fd02]
- Updated dependencies [a059ea1]
- Updated dependencies [482bbf0]
  - @fuel-ts/versions@0.94.4
  - @fuel-ts/errors@0.94.4
  - @fuel-ts/math@0.94.4
  - @fuel-ts/interfaces@0.94.4

## 0.94.3

### Patch Changes

- Updated dependencies [b67ded2]
  - @fuel-ts/versions@0.94.3
  - @fuel-ts/errors@0.94.3
  - @fuel-ts/math@0.94.3
  - @fuel-ts/interfaces@0.94.3

## 0.94.2

### Patch Changes

- 01e2f0e: fix: consistent typegen outputs
- 986a247: chore: made `chainConfig` files match testnet configuration
- Updated dependencies [ccd94fc]
  - @fuel-ts/versions@0.94.2
  - @fuel-ts/errors@0.94.2
  - @fuel-ts/math@0.94.2
  - @fuel-ts/interfaces@0.94.2

## 0.94.1

### Patch Changes

- 9bba305: fix: made bytecode compression browser compatible
  - @fuel-ts/errors@0.94.1
  - @fuel-ts/interfaces@0.94.1
  - @fuel-ts/math@0.94.1
  - @fuel-ts/versions@0.94.1

## 0.94.0

### Minor Changes

- 03ac550: feat!: `fuel-core@0.32.1` and large contract deployments

### Patch Changes

- 751d638: chore: switching `Error` to `FuelError`
- a056da3: feat: improve typegen bytecode compression
- Updated dependencies [9309598]
- Updated dependencies [29c556d]
- Updated dependencies [0110fd8]
- Updated dependencies [4c653d0]
- Updated dependencies [1d2abd7]
- Updated dependencies [03ac550]
  - @fuel-ts/versions@0.94.0
  - @fuel-ts/errors@0.94.0
  - @fuel-ts/math@0.94.0
  - @fuel-ts/interfaces@0.94.0

## 0.93.0

### Patch Changes

- Updated dependencies [99794e4]
- Updated dependencies [d4c4e55]
- Updated dependencies [f3453b9]
  - @fuel-ts/versions@0.93.0
  - @fuel-ts/interfaces@0.93.0
  - @fuel-ts/errors@0.93.0
  - @fuel-ts/math@0.93.0

## 0.92.1

### Patch Changes

- @fuel-ts/errors@0.92.1
- @fuel-ts/interfaces@0.92.1
- @fuel-ts/math@0.92.1
- @fuel-ts/versions@0.92.1

## 0.92.0

### Patch Changes

- Updated dependencies [638eae3]
- Updated dependencies [4a3c184]
- Updated dependencies [44d51ee]
  - @fuel-ts/versions@0.92.0
  - @fuel-ts/errors@0.92.0
  - @fuel-ts/math@0.92.0
  - @fuel-ts/interfaces@0.92.0

## 0.91.0

### Patch Changes

- a9ece17: build: add support for latest node versions
- 6d63732: fix: sync chain config schema
- Updated dependencies [a9ece17]
- Updated dependencies [eec0806]
- Updated dependencies [8676a9e]
- Updated dependencies [dddde62]
  - @fuel-ts/interfaces@0.91.0
  - @fuel-ts/versions@0.91.0
  - @fuel-ts/errors@0.91.0
  - @fuel-ts/math@0.91.0

## 0.90.0

### Patch Changes

- bb5a123: feat!: add `launchTestNode` utility
- Updated dependencies [e165e37]
- Updated dependencies [81a77d3]
- Updated dependencies [af3202c]
- Updated dependencies [90e8cba]
  - @fuel-ts/versions@0.90.0
  - @fuel-ts/errors@0.90.0
  - @fuel-ts/math@0.90.0
  - @fuel-ts/interfaces@0.90.0

## 0.89.2

### Patch Changes

- @fuel-ts/errors@0.89.2
- @fuel-ts/interfaces@0.89.2
- @fuel-ts/math@0.89.2
- @fuel-ts/versions@0.89.2

## 0.89.1

### Patch Changes

- eb6460b: chore: upgrade to fuel core `0.27.0`
- Updated dependencies [eb6460b]
  - @fuel-ts/versions@0.89.1
  - @fuel-ts/errors@0.89.1
  - @fuel-ts/math@0.89.1
  - @fuel-ts/interfaces@0.89.1

## 0.89.0

### Minor Changes

- 67afa32: chore!: remove built-in binaries for `forc` and `fuel-core`

### Patch Changes

- 5a6ca46: feat: improve `arrayify` error message
- 83bbb7f: chore: use dev-net chain config for local node
- Updated dependencies [67afa32]
- Updated dependencies [a96c1fe]
  - @fuel-ts/versions@0.89.0
  - @fuel-ts/errors@0.89.0
  - @fuel-ts/math@0.89.0
  - @fuel-ts/interfaces@0.89.0

## 0.88.1

### Patch Changes

- @fuel-ts/errors@0.88.1
- @fuel-ts/interfaces@0.88.1
- @fuel-ts/math@0.88.1

## 0.88.0

### Patch Changes

- @fuel-ts/errors@0.88.0
- @fuel-ts/interfaces@0.88.0
- @fuel-ts/math@0.88.0

## 0.87.0

### Patch Changes

- @fuel-ts/errors@0.87.0
- @fuel-ts/interfaces@0.87.0
- @fuel-ts/math@0.87.0

## 0.86.0

### Patch Changes

- 316c757: fix: internalize `ethers` functionality and remove dependency
- 0651a5f: chore: remove `ethers` from `abi-coder`
- Updated dependencies [316c757]
  - @fuel-ts/errors@0.86.0
  - @fuel-ts/math@0.86.0
  - @fuel-ts/interfaces@0.86.0

## 0.85.0

### Patch Changes

- Updated dependencies [f7eacb4]
  - @fuel-ts/errors@0.85.0
  - @fuel-ts/interfaces@0.85.0

## 0.84.0

### Minor Changes

- 2990edb: chore!: upgrade `fuel-core` to `0.26.0`

### Patch Changes

- @fuel-ts/errors@0.84.0
- @fuel-ts/interfaces@0.84.0

## 0.83.0

### Minor Changes

- 29f46ef: chore!: upgrade `forc` to `0.56.0`
- 9c3c094: chore!: upgrade `fuel-core` to `0.24.3`
- b026feb: feat!: fetch base asset ID from chain

### Patch Changes

- Updated dependencies [9c3c094]
- Updated dependencies [0d75266]
  - @fuel-ts/interfaces@0.83.0
  - @fuel-ts/errors@0.83.0

## 0.82.0

### Patch Changes

- @fuel-ts/errors@0.82.0
- @fuel-ts/interfaces@0.82.0

## 0.81.0

### Patch Changes

- 37743e8: chore: add initial `depcheck` using knip
- Updated dependencies [37743e8]
  - @fuel-ts/errors@0.81.0
  - @fuel-ts/interfaces@0.81.0

## 0.80.0

### Patch Changes

- Updated dependencies [29d5303]
  - @fuel-ts/errors@0.80.0
  - @fuel-ts/interfaces@0.80.0

## 0.79.0

### Patch Changes

- Updated dependencies [3ebb9bcd]
  - @fuel-ts/interfaces@0.79.0
  - @fuel-ts/errors@0.79.0

## 0.78.0

### Patch Changes

- @fuel-ts/errors@0.78.0
- @fuel-ts/interfaces@0.78.0

## 0.77.0

## 0.76.0

### Minor Changes

- Add the DateTime class, which allows for the conversion between common date time formats, by [@petertonysmith94](https://github.com/petertonysmith94) (See [#1627](https://github.com/FuelLabs/fuels-ts/pull/1627))

### Patch Changes

- Add method `addTransfer` to `BaseInvocationScope`, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1810](https://github.com/FuelLabs/fuels-ts/pull/1810))

## 0.75.0

### Patch Changes

- Use interal utilities for arrayify, hexlify, concat and BytesLike, by [@danielbate](https://github.com/danielbate) (See [#1775](https://github.com/FuelLabs/fuels-ts/pull/1775))

## 0.74.0

### Minor Changes

- - Updated to support`forc v0.50.0`
  - `getForcProject` now supports both `debug` and `release` builds, by [@nedsalk](https://github.com/nedsalk) (See [#1744](https://github.com/FuelLabs/fuels-ts/pull/1744))

## 0.73.0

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
- Remove ethers dependency from the utils package, by [@arboleya](https://github.com/arboleya) (See [#1495](https://github.com/FuelLabs/fuels-ts/pull/1495))

## 0.71.1

## 0.71.0

### Minor Changes

- Encode and decode u8 and bool as small bytes and right aligned under various conditions, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- Add `pnpm create fuels` CLI tool, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))
- add support for TX policies, by [@arboleya](https://github.com/arboleya) (See [#1624](https://github.com/FuelLabs/fuels-ts/pull/1624))

## 0.70.1

## 0.70.0

### Minor Changes

- Encode and decode u8 and bool as small bytes and right aligned under various conditions, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1437](https://github.com/FuelLabs/fuels-ts/pull/1437))
- Add `pnpm create fuels` CLI tool, by [@Dhaiwat10](https://github.com/Dhaiwat10) (See [#1565](https://github.com/FuelLabs/fuels-ts/pull/1565))
- add support for TX policies, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1437](https://github.com/FuelLabs/fuels-ts/pull/1437))

## 0.69.1

## 0.69.0

## 0.68.0

### Patch Changes

- - Standardizing all forc projects across all packages
  - Fixing turbo caching configs for `pretest` pipeline
  - Reducing verbosity of `pretest` pipeline, by [@arboleya](https://github.com/arboleya) (See [#1442](https://github.com/FuelLabs/fuels-ts/pull/1442))
- Introduce internal hexlify and arrayify functions, by [@danielbate](https://github.com/danielbate) (See [#1401](https://github.com/FuelLabs/fuels-ts/pull/1401))

## 0.67.0

## 0.66.1

### Patch Changes

- Adjusting package manager configs, by [@arboleya](https://github.com/arboleya) (See [#1415](https://github.com/FuelLabs/fuels-ts/pull/1415))

## 0.66.0

## 0.65.0

## 0.64.1

### Patch Changes

- `concatBytes` now accept `BytesLike` as input, by [@LuizAsFight](https://github.com/LuizAsFight) (See [#1365](https://github.com/FuelLabs/fuels-ts/pull/1365))

## 0.64.0

## 0.63.0

### Patch Changes

- refactor: purge usage of `arrayify` from ethers v5 in favor of `getBytes` from ethers v6, by [@danielbate](https://github.com/danielbate) (See [#1255](https://github.com/FuelLabs/fuels-ts/pull/1255))

## 0.62.0

## 0.61.0

## 0.60.0

## 0.59.0

## 0.58.0

### Minor Changes

- using FuelError across all packages, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1230](https://github.com/FuelLabs/fuels-ts/pull/1230))

## 0.57.0

### Patch Changes

- Replace lodash with ramda for ESM support, by [@danielbate](https://github.com/danielbate) (See [#1242](https://github.com/FuelLabs/fuels-ts/pull/1242))

## 0.56.1

## 0.56.0

## 0.55.0

### Patch Changes

- 🐞 Fix stateRoot calculation on sparse merkle tree, by [@luizstacio](https://github.com/luizstacio) (See [#1220](https://github.com/FuelLabs/fuels-ts/pull/1220))

## 0.54.1

## 0.54.0

## 0.53.0

## 0.52.0

## 0.51.0

### Minor Changes

- upgrade fuel-core to 0.20.3, by [@Torres-ssf](https://github.com/Torres-ssf) (See [#1112](https://github.com/FuelLabs/fuels-ts/pull/1112))

## 0.50.0

## 0.49.1

## 0.49.0

## 0.48.2

### Patch Changes

- Implement chunk and pad utility in predicate and contract root calculations, by [@danielbate](https://github.com/danielbate) (See [#1137](https://github.com/FuelLabs/fuels-ts/pull/1137))

## 0.48.1

## 0.48.0

## 0.47.0

## 0.46.0

### Patch Changes

- Removing `publishConfigs`, using `.dts` files with declaration maps (`.dts.map`), by [@arboleya](https://github.com/arboleya) (See [#1055](https://github.com/FuelLabs/fuels-ts/pull/1055))

## 0.45.0

## 0.44.2

## 0.44.1

### Patch Changes

- 🐞 Fixing type's configs for multi-entry packages, by [@arboleya](https://github.com/arboleya) (See [#1035](https://github.com/FuelLabs/fuels-ts/pull/1035))

## 0.44.0

## 0.43.1

## 0.43.0

## 0.42.0

### Patch Changes

- [#978](https://github.com/FuelLabs/fuels-ts/pull/978) [`b71ad9fd`](https://github.com/FuelLabs/fuels-ts/commit/b71ad9fd05f9fa478d66a18739be1a8b7956a4d4) Thanks [@arboleya](https://github.com/arboleya)! - Extracting Typegen utils (plus test utils) into a new package

## 0.42.0

### Patch Changes

- [#978](https://github.com/FuelLabs/fuels-ts/pull/978) [`b71ad9fd`](https://github.com/FuelLabs/fuels-ts/commit/b71ad9fd05f9fa478d66a18739be1a8b7956a4d4) Thanks [@arboleya](https://github.com/arboleya)! - Extracting Typegen utils (plus test utils) into a new package
