import { bn } from '@fuel-ts/math';
import { OutputType, PolicyType } from '@fuel-ts/transactions';
import type { Transaction } from '@fuel-ts/transactions';
import { hexlify } from '@fuel-ts/utils';

/**
 * Returns the asset in which a transaction pays its fee.
 *
 * The signed `FeeAsset` policy selects a Change output and that output's asset pays the fee.
 * Without the policy the fee is paid in the base asset. Nodes that support fee assets report the
 * same value as `feeAssetId`, so this works with nodes that do not.
 *
 * @param transaction - The transaction.
 * @param baseAssetId - The chain's base asset ID.
 * @returns The fee asset ID, or `undefined` when the policy does not select a Change output,
 * which no valid transaction does.
 */
export const getFeeAssetIdFromTransaction = (
  transaction: Pick<Transaction, 'policies' | 'outputs'>,
  baseAssetId: string
): string | undefined => {
  const policy = transaction.policies?.find(({ type }) => type === PolicyType.FeeAsset);

  if (!policy) {
    return baseAssetId;
  }

  const outputs = transaction.outputs ?? [];
  const index = bn(policy.data);
  const output = index.lt(outputs.length) ? outputs[index.toNumber()] : undefined;

  return output?.type === OutputType.Change ? hexlify(output.assetId) : undefined;
};
