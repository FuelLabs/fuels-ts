import { bn, type BN } from '@fuel-ts/math';
import { PolicyType, TransactionCoder, type Transaction } from '@fuel-ts/transactions';
import { DateTime, hexlify } from '@fuel-ts/utils';

import type { GasCosts } from '../provider';
import type { TransactionRequest } from '../transaction-request';
import type { TransactionResultReceipt } from '../transaction-response';
import { getGasUsedFromReceipts } from '../utils';

import { calculateTXFeeForSummary } from './calculate-tx-fee-for-summary';
import { getFeeAssetIdFromTransaction } from './fee-asset';
import {
  getOperations,
  getTransactionTypeName,
  isTypeMint,
  isTypeCreate,
  isTypeScript,
  isTypeUpgrade,
  isTypeUpload,
  isTypeBlob,
} from './operations';
import { extractBurnedAssetsFromReceipts, extractMintedAssetsFromReceipts } from './receipt';
import { processGraphqlStatus } from './status';
import type {
  AbiMap,
  BurnedAsset,
  GraphqlTransactionStatus,
  MintedAsset,
  Operation,
  PreConfirmationTransactionSummary,
  TransactionSummary,
  TransactionTypeName,
} from './types';

export interface AssembleTransactionSummaryParams {
  gasPerByte: BN;
  gasPriceFactor: BN;
  transaction: Transaction;
  id: string;
  transactionBytes: Uint8Array;
  gqlTransactionStatus?: GraphqlTransactionStatus;
  receipts: TransactionResultReceipt[];
  abiMap?: AbiMap;
  maxInputs: BN;
  gasCosts: GasCosts;
  maxGasPerTx: BN;
  gasPrice: BN;
  baseAssetId: string;
}

/** @hidden */
export function assembleTransactionSummary<TTransactionType = void>(
  params: AssembleTransactionSummaryParams
) {
  const {
    id,
    receipts,
    gasPerByte,
    gasPriceFactor,
    transaction,
    transactionBytes,
    gqlTransactionStatus,
    abiMap = {},
    maxInputs,
    gasCosts,
    maxGasPerTx,
    gasPrice,
    baseAssetId,
  } = params;

  const gasUsed = getGasUsedFromReceipts(receipts);

  const rawPayload = hexlify(transactionBytes);

  const operations = getOperations({
    transactionType: transaction.type,
    inputs: transaction.inputs || [],
    outputs: transaction.outputs || [],
    receipts,
    rawPayload,
    abiMap,
    maxInputs,
    baseAssetId,
  });

  const typeName = getTransactionTypeName(transaction.type);

  const tip = bn(transaction.policies?.find((policy) => policy.type === PolicyType.Tip)?.data);

  const { isStatusFailure, isStatusPending, isStatusSuccess, blockId, status, time, totalFee } =
    processGraphqlStatus(gqlTransactionStatus);

  const feeAssetId = getFeeAssetIdFromTransaction(transaction, baseAssetId) ?? baseAssetId;

  let fee = totalFee;
  if (!fee && feeAssetId !== baseAssetId) {
    // The gas price is denominated in the base asset, so the SDK cannot compute a fee in another
    // asset. Fall back to the signed `MaxFee`, the most the transaction can pay in its fee asset.
    fee = bn(transaction.policies?.find((policy) => policy.type === PolicyType.MaxFee)?.data);
  }
  if (!fee) {
    fee = calculateTXFeeForSummary({
      gasPrice,
      rawPayload,
      tip,
      consensusParameters: {
        gasCosts,
        maxGasPerTx,
        feeParams: {
          gasPerByte,
          gasPriceFactor,
        },
      },
    });
  }

  const mintedAssets = extractMintedAssetsFromReceipts(receipts);
  const burnedAssets = extractBurnedAssetsFromReceipts(receipts);

  let date: DateTime | undefined;

  if (time) {
    date = DateTime.fromTai64(time);
  }

  const transactionSummary: TransactionSummary<TTransactionType> = {
    id,
    tip,
    fee,
    feeAssetId,
    gasUsed,
    operations,
    type: typeName,
    blockId,
    time,
    status,
    receipts,
    mintedAssets,
    burnedAssets,
    isTypeMint: isTypeMint(transaction.type),
    isTypeCreate: isTypeCreate(transaction.type),
    isTypeScript: isTypeScript(transaction.type),
    isTypeUpgrade: isTypeUpgrade(transaction.type),
    isTypeUpload: isTypeUpload(transaction.type),
    isTypeBlob: isTypeBlob(transaction.type),
    isStatusFailure,
    isStatusSuccess,
    isStatusPending,
    date,
    transaction: transaction as Transaction<TTransactionType>,
  };

  return transactionSummary;
}

export interface AssemblePreConfirmationTransactionSummaryParams {
  id: string;
  gqlTransactionStatus?: GraphqlTransactionStatus;
  abiMap?: AbiMap;
  maxInputs: BN;
  baseAssetId: string;
  transactionRequest?: TransactionRequest;
}

/** @hidden */
export function assemblePreConfirmationTransactionSummary(
  params: AssemblePreConfirmationTransactionSummaryParams
) {
  const { id, gqlTransactionStatus, transactionRequest, baseAssetId, maxInputs, abiMap } = params;

  let type: TransactionTypeName | undefined;
  let operations: Operation[] | undefined;
  let gasUsed: BN | undefined;
  let tip: BN | undefined;
  let transaction: Transaction | undefined;
  let feeAssetId: string | undefined;
  let mintedAssets: MintedAsset[] | undefined;
  let burnedAssets: BurnedAsset[] | undefined;

  const {
    isStatusFailure,
    isStatusSuccess,
    isStatusPending,
    status,
    receipts,
    resolvedOutputs,
    errorReason,
    totalFee,
    isStatusPreConfirmationFailure,
    isStatusPreConfirmationSuccess,
  } = processGraphqlStatus(gqlTransactionStatus);

  if (receipts) {
    gasUsed = getGasUsedFromReceipts(receipts);
    mintedAssets = extractMintedAssetsFromReceipts(receipts);
    burnedAssets = extractBurnedAssetsFromReceipts(receipts);
  }

  if (transactionRequest) {
    transaction = transactionRequest.toTransaction();
    type = getTransactionTypeName(transaction.type);
    tip = bn(transaction.policies?.find((policy) => policy.type === PolicyType.Tip)?.data);
    feeAssetId = getFeeAssetIdFromTransaction(transaction, baseAssetId);

    if (receipts) {
      const rawPayload = hexlify(new TransactionCoder().encode(transaction));

      operations = getOperations({
        transactionType: transaction.type,
        inputs: transaction.inputs || [],
        outputs: transaction.outputs || [],
        receipts,
        rawPayload,
        abiMap,
        maxInputs,
        baseAssetId,
      });
    }
  }

  const transactionSummary: PreConfirmationTransactionSummary = {
    id,
    fee: totalFee,
    feeAssetId,
    type,
    status,
    receipts,
    gasUsed,
    tip,
    isStatusPreConfirmationFailure,
    isStatusPreConfirmationSuccess,
    isStatusFailure,
    isStatusSuccess,
    isStatusPending,
    ...(transaction && {
      isTypeMint: isTypeMint(transaction.type),
      isTypeCreate: isTypeCreate(transaction.type),
      isTypeScript: isTypeScript(transaction.type),
      isTypeUpgrade: isTypeUpgrade(transaction.type),
      isTypeUpload: isTypeUpload(transaction.type),
      isTypeBlob: isTypeBlob(transaction.type),
    }),
    mintedAssets,
    burnedAssets,
    resolvedOutputs,
    errorReason,
    transaction,
    operations,
  };

  return transactionSummary;
}
