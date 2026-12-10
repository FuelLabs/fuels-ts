# Adding Policies

Transaction policies are rules that can govern how a transaction is processed, introduced by the [transaction parameters](./adding-parameters.md) that you pass to a transaction request. The available policies are as follows:

### Tip

Optional amount on the base asset to incentivise block producer to include transaction, ensuring faster processing for those willing to pay more. The value set here will be added to the transaction `maxFee`.

### Witness Limit

The maximum byte length allowed for the transaction witnesses array.

### Maturity

The number of blocks that must pass before the transaction can be included in a block.

### Max Fee

The maximum amount you're willing to pay for the transaction using the base asset.

### Expiration

Block number after which the transaction can no longer be included in the blockchain.

### Fee Asset

The index of the Change output whose asset pays the fee, set with `feeAssetOutputIndex` on a script request. When set, `tip` and `maxFee` are amounts of that asset. The SDK sets this policy on script requests only, and the node must have fee assets enabled. Without the policy, the fee is paid in the base asset.

On such a node, `provider.assembleTx` funds the fee asset and prices `maxFee` in it. The other estimation helpers (`getTransactionCost`, `estimateAndFund`, `fund` with `updateMaxFee`, and `estimateTxDependencies` when it adds missing outputs) price `maxFee` in the base asset and overwrite it. Send these requests with `estimateTxDependencies: false`. Transaction summaries report the asset in `feeAssetId`.

## Setting Transaction Policies

The following snippet shows which transaction parameters correspond to which policies:

<<< @./snippets/transaction-policies/setting-policies.ts#transaction-policies-1{ts:line-numbers}

## Retrieving Transaction Policies from a Transaction

Policies used for a transaction can be retrieved from a transaction using a `TransactionResponse`. The below snippet will show how to retrieve the policies from a transaction:

<<< @./snippets/transaction-policies/policies-from-response.ts#transaction-policies-2{ts:line-numbers}
