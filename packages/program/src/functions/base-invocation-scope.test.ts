import { ScriptTransactionRequest } from '@fuel-ts/account';
import { setupTestProviderAndWallets, TestAssetId } from '@fuel-ts/account/test-utils';
import { bn } from '@fuel-ts/math';
import { hexlify } from '@fuel-ts/utils';

import type { AbstractProgram } from '../types';

import { BaseInvocationScope } from './base-invocation-scope';

const FEE_ASSET = TestAssetId.A.value;

class TestScope extends BaseInvocationScope {
  // eslint-disable-next-line @typescript-eslint/require-await
  override async getTransactionRequest() {
    return this.transactionRequest;
  }
}

type Launched = Awaited<ReturnType<typeof setupTestProviderAndWallets>>;

const createScope = (launched: Launched, paysInFeeAsset: boolean) => {
  const {
    provider,
    wallets: [account],
  } = launched;
  const request = new ScriptTransactionRequest();
  if (paysInFeeAsset) {
    request.feeAssetOutputIndex = 0;
    request.addChangeOutput(account.address, FEE_ASSET);
  }
  const scope = new TestScope({ account, provider } as unknown as AbstractProgram, false);
  return scope.fromRequest(request);
};

/**
 * @group node
 */
describe('BaseInvocationScope fee asset', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([true, false])('covers the fee of a read (pays in fee asset: %s)', async (inFeeAsset) => {
    using launched = await setupTestProviderAndWallets();
    const { provider } = launched;
    const baseAssetId = await provider.getBaseAssetId();
    const assembleTx = vi.spyOn(provider, 'assembleTx').mockRejectedValue(new Error('assembled'));

    await expect(createScope(launched, inFeeAsset).get()).rejects.toThrow('assembled');

    const [{ request }] = assembleTx.mock.calls[0];
    const assets = request.inputs.map((input) => 'assetId' in input && hexlify(input.assetId));
    expect(assets).toEqual([inFeeAsset ? FEE_ASSET : baseAssetId]);
  });

  it.each([
    [true, 1_500],
    [false, 0],
  ])('sends the fee cap to the node (pays in fee asset: %s)', async (inFeeAsset, expected) => {
    using launched = await setupTestProviderAndWallets();
    let sentMaxFee: number | undefined;
    vi.spyOn(launched.provider, 'assembleTx').mockImplementation(({ request }) => {
      sentMaxFee = request.maxFee.toNumber();
      return Promise.resolve({ assembledRequest: request, gasPrice: bn(1) } as never);
    });

    const funded = await createScope(launched, inFeeAsset)
      .txParams({ maxFee: 1_500 })
      .fundWithRequiredCoins();

    expect(sentMaxFee).toBe(expected);
    expect(funded.maxFee.toNumber()).toBe(1_500);
  });
});
