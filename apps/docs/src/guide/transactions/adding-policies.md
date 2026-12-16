# Adding Policies

Transaction policies are rules that can govern how a transaction is processed, introduced by the [transaction parameters](./adding-parameters.md) that you pass to a transaction request. The available policies are as follows:

### Tip

Optional amount to incentivise block producer to include transaction, ensuring faster processing for those willing to pay more. The value set here will be added to the transaction `maxFee`. It is paid in the base asset, unless the transaction selects another [fee asset](#fee-asset).

### Witness Limit

The maximum byte length allowed for the transaction witnesses array.

### Maturity

The number of blocks that must pass before the transaction can be included in a block.

### Max Fee

The maximum amount you're willing to pay for the transaction, in the base asset unless it selects another [fee asset](#fee-asset).

### Expiration

Block number after which the transaction can no longer be included in the blockchain.

### Fee Asset

The index of the Change output whose asset pays the fee, set with `feeAssetOutputIndex` on a script request. When set, `tip` and `maxFee` are amounts of that asset. The SDK sets this policy on script requests only, and the node must have fee assets enabled. Without the policy, the fee is paid in the base asset.

The SDK's estimation and funding helpers, such as `provider.assembleTx`, `getTransactionCost` and `fund`, read the policy. When it selects another asset, they price `maxFee` with the node's quote for that asset (`provider.getFeeAssetQuotes`) and fund the fee in it. Gas prices they return or accept are in that asset's units, and `getTransactionCost` reports the asset in `feeAssetId`. Requests without the policy are priced and funded in the base asset as before. Transaction summaries report the fee asset in `feeAssetId`.

## Setting Transaction Policies

The following snippet shows which transaction parameters correspond to which policies:

<<< @./snippets/transaction-policies/setting-policies.ts#transaction-policies-1{ts:line-numbers}

## Retrieving Transaction Policies from a Transaction

Policies used for a transaction can be retrieved from a transaction using a `TransactionResponse`. The below snippet will show how to retrieve the policies from a transaction:

<<< @./snippets/transaction-policies/policies-from-response.ts#transaction-policies-2{ts:line-numbers}
