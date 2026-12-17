import { Address } from '@fuel-ts/address';
import { BN, bn } from '@fuel-ts/math';
import { PolicyType } from '@fuel-ts/transactions';
import type { Transaction } from '@fuel-ts/transactions';
import { arrayify } from '@fuel-ts/utils';

import {
  MOCK_RECEIPT_CALL,
  MOCK_RECEIPT_TRANSFER_OUT,
  MOCK_RECEIPT_RETURN_DATA_1,
  MOCK_RECEIPT_RETURN_DATA_2,
  MOCK_RECEIPT_SCRIPT_RESULT,
  MOCK_TRANSACTION_RAWPAYLOAD,
  MOCK_TRANSACTION,
  MOCK_SUCCESS_STATUS,
  MOCK_FAILURE_STATUS,
  MOCK_SUBMITTED_STATUS,
  MOCK_SQUEEZEDOUT_STATUS,
  MOCK_OUTPUT_CHANGE,
  MOCK_PRECONFIRMATION_SUCCESS_STATUS,
} from '../../../test/fixtures/transaction-summary';
import { setupTestProviderAndWallets } from '../../test-utils';
import type { GasCosts } from '../provider';
import { ScriptTransactionRequest } from '../transaction-request';
import type { TransactionResultReceipt } from '../transaction-response';

import {
  assemblePreConfirmationTransactionSummary,
  assembleTransactionSummary,
} from './assemble-transaction-summary';
import * as calculateTransactionFeeMod from './calculate-tx-fee-for-summary';
import type { GraphqlTransactionStatus, Operation } from './types';

/**
 * @group node
 */
describe('TransactionSummary', () => {
  let gasCosts: GasCosts;

  const id = '0x2bfbebca58da94ba3ee258698c9be5884e2874688bdffa29cb535cf05d665215';
  const gasPerByte = bn(2);
  const gasPriceFactor = bn(3);
  const maxInputs = bn(255);
  const maxGasPerTx = bn(10000000);
  const transaction = MOCK_TRANSACTION;
  const transactionBytes = arrayify(MOCK_TRANSACTION_RAWPAYLOAD);
  const receipts: TransactionResultReceipt[] = [
    MOCK_RECEIPT_CALL,
    MOCK_RECEIPT_TRANSFER_OUT,
    MOCK_RECEIPT_RETURN_DATA_1,
    MOCK_RECEIPT_RETURN_DATA_2,
    MOCK_RECEIPT_SCRIPT_RESULT,
  ];

  const mockCalculateTransactionFee = () => {
    const calculateTransactionFee = vi
      .spyOn(calculateTransactionFeeMod, 'calculateTXFeeForSummary')
      .mockReturnValue(bn(0));

    return {
      calculateTransactionFee,
    };
  };

  const runTest = (
    status: GraphqlTransactionStatus,
    expected: Record<string, unknown>,
    baseAssetId: string,
    calculateTransactionFeeCalls = 1
  ) => {
    const { calculateTransactionFee } = mockCalculateTransactionFee();

    const transactionSummary = assembleTransactionSummary({
      id,
      gasPerByte,
      gasPriceFactor,
      transaction,
      transactionBytes,
      receipts,
      gqlTransactionStatus: status,
      maxInputs,
      // @ts-expect-error This is not defined..
      gasCosts,
      abiMap: {},
      maxGasPerTx,
      gasPrice: bn(1),
      baseAssetId,
    });

    expect(transactionSummary).toMatchObject(expected);
    expect(calculateTransactionFee).toHaveBeenCalledTimes(calculateTransactionFeeCalls);
  };

  it('should assemble transaction summary just fine (SUCCESS)', async () => {
    using launched = await setupTestProviderAndWallets();
    const { provider } = launched;

    const expected = {
      id,
      blockId: MOCK_SUCCESS_STATUS.block?.id,
      fee: expect.any(BN),
      gasUsed: expect.any(BN),
      isTypeCreate: false,
      isTypeMint: false,
      isTypeScript: true,
      isTypeBlob: false,
      isStatusPending: false,
      isStatusFailure: false,
      isStatusSuccess: true,
      operations: expect.any(Array<Operation>),
      receipts,
      status: expect.any(String),
      time: expect.any(String),
      transaction: MOCK_TRANSACTION,
      type: expect.any(String),
    };

    runTest(MOCK_SUCCESS_STATUS, expected, await provider.getBaseAssetId(), 0);
  });

  it('should assemble transaction summary just fine (FAILURE)', async () => {
    using launched = await setupTestProviderAndWallets();
    const { provider } = launched;

    const expected = {
      id,
      blockId: MOCK_FAILURE_STATUS.block?.id,
      fee: expect.any(BN),
      gasUsed: expect.any(BN),
      isTypeCreate: false,
      isTypeMint: false,
      isTypeBlob: false,
      isTypeScript: true,
      isStatusPending: false,
      isStatusFailure: true,
      isStatusSuccess: false,
      operations: expect.any(Array<Operation>),
      receipts,
      status: expect.any(String),
      time: expect.any(String),
      transaction: MOCK_TRANSACTION,
      type: expect.any(String),
    };

    runTest(MOCK_FAILURE_STATUS, expected, await provider.getBaseAssetId(), 0);
  });

  it('should assemble transaction summary just fine (SUBMITTED)', async () => {
    using launched = await setupTestProviderAndWallets();
    const { provider } = launched;

    const expected = {
      id,
      blockId: undefined,
      fee: expect.any(BN),
      gasUsed: expect.any(BN),
      isTypeCreate: false,
      isTypeMint: false,
      isTypeScript: true,
      isTypeBlob: false,
      isStatusPending: true,
      isStatusFailure: false,
      isStatusSuccess: false,
      operations: expect.any(Array<Operation>),
      receipts,
      status: expect.any(String),
      time: expect.any(String),
      transaction: MOCK_TRANSACTION,
      type: expect.any(String),
    };

    runTest(MOCK_SUBMITTED_STATUS, expected, await provider.getBaseAssetId());
  });

  it('should assemble transaction summary just fine (SQUEEZEDOUT)', async () => {
    using launched = await setupTestProviderAndWallets();
    const { provider } = launched;

    const expected = {
      id,
      blockId: undefined,
      fee: expect.any(BN),
      gasUsed: expect.any(BN),
      isTypeCreate: false,
      isTypeMint: false,
      isTypeScript: true,
      isTypeBlob: false,
      isStatusPending: false,
      isStatusFailure: false,
      isStatusSuccess: false,
      operations: expect.any(Array<Operation>),
      receipts,
      status: expect.any(String),
      time: undefined,
      transaction: MOCK_TRANSACTION,
      type: expect.any(String),
    };

    runTest(MOCK_SQUEEZEDOUT_STATUS, expected, await provider.getBaseAssetId());
  });

  describe('fee asset', () => {
    const baseAssetId = MOCK_OUTPUT_CHANGE.assetId;
    const feeAssetId = `0x${'2a'.repeat(32)}`;
    const maxFee = bn(5000);

    const withFeeAsset = (outputIndex: number): Transaction => ({
      ...MOCK_TRANSACTION,
      outputs: [
        ...(MOCK_TRANSACTION.outputs ?? []),
        { ...MOCK_OUTPUT_CHANGE, assetId: feeAssetId },
      ],
      policyTypes: PolicyType.MaxFee + PolicyType.FeeAsset,
      policies: [
        { type: PolicyType.MaxFee, data: maxFee },
        { type: PolicyType.FeeAsset, data: bn(outputIndex) },
      ],
    });

    const assemble = (tx: Transaction, status: GraphqlTransactionStatus) =>
      assembleTransactionSummary({
        id,
        gasPerByte,
        gasPriceFactor,
        transaction: tx,
        transactionBytes,
        receipts,
        gqlTransactionStatus: status,
        maxInputs,
        // @ts-expect-error This is not defined..
        gasCosts,
        abiMap: {},
        maxGasPerTx,
        gasPrice: bn(1),
        baseAssetId,
      });

    it('uses the base asset for a transaction without the policy', () => {
      mockCalculateTransactionFee();

      const summary = assemble(MOCK_TRANSACTION, MOCK_SUCCESS_STATUS);

      expect(summary.feeAssetId).toBe(baseAssetId);
      expect(summary.fee.toString()).toBe(MOCK_SUCCESS_STATUS.totalFee);
    });

    it('uses the asset of the selected Change output and the exact totalFee', () => {
      const { calculateTransactionFee } = mockCalculateTransactionFee();

      const success = assemble(withFeeAsset(3), MOCK_SUCCESS_STATUS);
      const failure = assemble(withFeeAsset(3), MOCK_FAILURE_STATUS);

      expect(success.feeAssetId).toBe(feeAssetId);
      expect(success.fee.toString()).toBe(MOCK_SUCCESS_STATUS.totalFee);
      expect(failure.feeAssetId).toBe(feeAssetId);
      expect(failure.fee.toString()).toBe(MOCK_FAILURE_STATUS.totalFee);
      expect(calculateTransactionFee).not.toHaveBeenCalled();
    });

    it('falls back to the signed MaxFee, not the base gas price, without totalFee', () => {
      const { calculateTransactionFee } = mockCalculateTransactionFee();

      const summary = assemble(withFeeAsset(3), MOCK_SUBMITTED_STATUS);

      expect(summary.feeAssetId).toBe(feeAssetId);
      expect(summary.fee.toString()).toBe(maxFee.toString());
      expect(calculateTransactionFee).not.toHaveBeenCalled();
    });

    it('estimates the fee from the gas price for an explicit base-asset policy', () => {
      const { calculateTransactionFee } = mockCalculateTransactionFee();

      const summary = assemble(withFeeAsset(2), MOCK_SUBMITTED_STATUS);

      expect(summary.feeAssetId).toBe(baseAssetId);
      expect(calculateTransactionFee).toHaveBeenCalledTimes(1);
    });

    it('reads the preconfirmation fee asset from the signed request', () => {
      const request = new ScriptTransactionRequest({ maxFee, feeAssetOutputIndex: 0 });
      request.addChangeOutput(Address.fromRandom(), feeAssetId);

      const withRequest = assemblePreConfirmationTransactionSummary({
        id,
        gqlTransactionStatus: MOCK_PRECONFIRMATION_SUCCESS_STATUS,
        maxInputs,
        baseAssetId,
        transactionRequest: request,
      });
      const withoutRequest = assemblePreConfirmationTransactionSummary({
        id,
        gqlTransactionStatus: MOCK_PRECONFIRMATION_SUCCESS_STATUS,
        maxInputs,
        baseAssetId,
      });

      expect(withRequest.feeAssetId).toBe(feeAssetId);
      expect(withRequest.fee?.toString()).toBe(MOCK_PRECONFIRMATION_SUCCESS_STATUS.totalFee);
      expect(withoutRequest.feeAssetId).toBeUndefined();
    });
  });
});
