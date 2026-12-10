import { bn } from '@fuel-ts/math';
import { OutputType, PolicyType } from '@fuel-ts/transactions';
import type { Output, Policy } from '@fuel-ts/transactions';
import { ASSET_A } from '@fuel-ts/utils/test-utils';

import { getFeeAssetIdFromTransaction } from './fee-asset';

/**
 * @group node
 * @group browser
 */
describe('getFeeAssetIdFromTransaction', () => {
  const baseAssetId = `0x${'00'.repeat(31)}01`;
  const to = `0x${'11'.repeat(32)}`;
  const maxFee: Policy = { type: PolicyType.MaxFee, data: bn(100) };

  const outputs: Output[] = [
    { type: OutputType.Coin, to, amount: bn(1), assetId: ASSET_A },
    { type: OutputType.Change, to, amount: bn(0), assetId: baseAssetId },
    { type: OutputType.Change, to, amount: bn(0), assetId: ASSET_A },
  ];

  const feeAsset = (index: number): Policy => ({ type: PolicyType.FeeAsset, data: bn(index) });

  it('returns the base asset when the transaction has no FeeAsset policy', () => {
    expect(getFeeAssetIdFromTransaction({ policies: [maxFee], outputs }, baseAssetId)).toBe(
      baseAssetId
    );
  });

  it('returns the base asset when the transaction has no policies (Mint)', () => {
    expect(getFeeAssetIdFromTransaction({ outputs }, baseAssetId)).toBe(baseAssetId);
  });

  it('returns the asset of the selected Change output', () => {
    expect(
      getFeeAssetIdFromTransaction({ policies: [maxFee, feeAsset(2)], outputs }, baseAssetId)
    ).toBe(ASSET_A);
  });

  it('returns the base asset for an explicit base-asset policy', () => {
    expect(
      getFeeAssetIdFromTransaction({ policies: [maxFee, feeAsset(1)], outputs }, baseAssetId)
    ).toBe(baseAssetId);
  });

  it('returns undefined when the policy does not select a Change output', () => {
    expect(
      getFeeAssetIdFromTransaction({ policies: [feeAsset(0)], outputs }, baseAssetId)
    ).toBeUndefined();
    expect(
      getFeeAssetIdFromTransaction({ policies: [feeAsset(3)], outputs }, baseAssetId)
    ).toBeUndefined();
    expect(
      getFeeAssetIdFromTransaction(
        { policies: [{ type: PolicyType.FeeAsset, data: bn('0xffffffffffffffff') }], outputs },
        baseAssetId
      )
    ).toBeUndefined();
  });
});
