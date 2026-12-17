import { bn } from '@fuel-ts/math';
import { PolicyType, TransactionCoder, TransactionType } from '@fuel-ts/transactions';
import { arrayify, hexlify } from '@fuel-ts/utils';

import {
  EXPLICIT_BASE_ASSET_SCRIPT,
  FEE_ASSET_BASE_ASSET_ID,
  FEE_ASSET_CHAIN_ID,
  FEE_ASSET_ID,
  FEE_ASSET_SCRIPT,
  ORDINARY_TRANSFER,
} from '../../../test/fixtures/fee-asset-transactions';
import type Provider from '../provider';
import { hashTransaction } from '../transaction-request/hash-transaction';
import type { TransactionRequest } from '../transaction-request/types';

import { getTransactionsSummaries } from './get-transaction-summary';

/**
 * @group node
 */
describe('Transactions produced by a fee-asset node', () => {
  const decode = (rawPayload: string) => new TransactionCoder().decode(arrayify(rawPayload), 0)[0];

  const transactionId = (rawPayload: string) =>
    hashTransaction(
      { toTransaction: () => decode(rawPayload) } as unknown as TransactionRequest,
      FEE_ASSET_CHAIN_ID
    );

  it.each([
    ['FeeAsset script', FEE_ASSET_SCRIPT],
    ['explicit base-asset script', EXPLICIT_BASE_ASSET_SCRIPT],
    ['ordinary transfer', ORDINARY_TRANSFER],
  ])('keeps the bytes and ID of a %s after decoding and re-encoding', (_, tx) => {
    const decoded = decode(tx.rawPayload);

    expect(hexlify(new TransactionCoder().encode(decoded))).toBe(tx.rawPayload);
    expect(transactionId(tx.rawPayload)).toBe(tx.id);
  });

  it('decodes the FeeAsset policy word', () => {
    const decoded = decode(FEE_ASSET_SCRIPT.rawPayload);

    expect(decoded.type).toBe(TransactionType.Script);
    expect(decoded.policyTypes).toBe(PolicyType.MaxFee + PolicyType.FeeAsset);
    const feeAsset = decoded.policies?.find(({ type }) => type === PolicyType.FeeAsset);
    expect(bn(feeAsset?.data).toNumber()).toBe(0);
  });

  it('summarizes a history page that mixes base-asset and fee-asset transactions', async () => {
    // Older nodes do not return feeAssetId, so the SDK does not request it.
    const node = ({ id, rawPayload, totalFee }: typeof FEE_ASSET_SCRIPT) => ({
      node: {
        id,
        rawPayload,
        status: {
          type: 'SuccessStatus',
          time: '4611686020122012518',
          block: { id: '0x123' },
          receipts: [],
          totalFee,
          totalGas: '1000',
        },
      },
    });

    const provider = {
      operations: {
        getTransactionsByOwner: () =>
          Promise.resolve({
            transactionsByOwner: {
              edges: [ORDINARY_TRANSFER, FEE_ASSET_SCRIPT, EXPLICIT_BASE_ASSET_SCRIPT].map(node),
              pageInfo: { hasNextPage: false, hasPreviousPage: false },
            },
          }),
      },
      getChain: () =>
        Promise.resolve({
          consensusParameters: {
            feeParameters: { gasPerByte: bn(1), gasPriceFactor: bn(1) },
            txParameters: { maxInputs: bn(255), maxGasPerTx: bn(100_000_000) },
            gasCosts: {},
          },
        }),
      getLatestGasPrice: () => Promise.resolve(bn(1)),
      getBaseAssetId: () => Promise.resolve(FEE_ASSET_BASE_ASSET_ID),
    } as unknown as Provider;

    const { transactions } = await getTransactionsSummaries({
      provider,
      filters: { owner: FEE_ASSET_BASE_ASSET_ID, first: 3 },
    });

    expect(transactions.map(({ id, feeAssetId, fee }) => [id, feeAssetId, fee.toString()])).toEqual(
      [
        [ORDINARY_TRANSFER.id, FEE_ASSET_BASE_ASSET_ID, ORDINARY_TRANSFER.totalFee],
        [FEE_ASSET_SCRIPT.id, FEE_ASSET_ID, FEE_ASSET_SCRIPT.totalFee],
        [
          EXPLICIT_BASE_ASSET_SCRIPT.id,
          FEE_ASSET_BASE_ASSET_ID,
          EXPLICIT_BASE_ASSET_SCRIPT.totalFee,
        ],
      ]
    );
    // The node reports the same fee assets.
    expect(transactions.map(({ feeAssetId }) => feeAssetId)).toEqual(
      [ORDINARY_TRANSFER, FEE_ASSET_SCRIPT, EXPLICIT_BASE_ASSET_SCRIPT].map((tx) => tx.feeAssetId)
    );
  });
});
