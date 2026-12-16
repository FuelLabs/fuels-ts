import type { AddressLike } from '@fuel-ts/address';
import { ErrorCode, FuelError } from '@fuel-ts/errors';
import { expectToThrowFuelError } from '@fuel-ts/errors/test-utils';
import { bn } from '@fuel-ts/math';

import { setupTestProviderAndWallets, TestAssetId } from '../test-utils';

import { coinQuantityfy } from './coin-quantity';
import type Provider from './provider';
import { ScriptTransactionRequest } from './transaction-request';

const FEE_ASSET = TestAssetId.A.value;
const FEE_ASSET_GAS_PRICE = '7';

const mockQuotes = (provider: Provider, assetId = FEE_ASSET) =>
  vi.spyOn(provider.operations, 'feeAssetQuotes').mockResolvedValue({
    feeAssetQuotes: [
      {
        assetId,
        gasPrice: FEE_ASSET_GAS_PRICE,
        rateNumerator: '7',
        rateDenominator: '1',
        announcementHeight: '1',
      },
    ],
  });

const mockDryRun = (provider: Provider) =>
  vi.spyOn(provider.operations, 'dryRun').mockResolvedValue({
    dryRun: [
      {
        id: '0x00',
        receipts: [],
        status: {
          type: 'DryRunSuccessStatus',
          totalGas: '0',
          totalFee: '0',
          programState: { returnType: 'RETURN', data: '0x' },
        },
      },
    ],
  } as never);

const feeAssetRequest = (owner: AddressLike) => {
  const request = new ScriptTransactionRequest({ feeAssetOutputIndex: 0 });
  request.addChangeOutput(owner, FEE_ASSET);
  return request;
};

/**
 * @group node
 */
describe('Fee asset pricing', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('prices base asset requests without querying fee asset quotes', async () => {
    using launched = await setupTestProviderAndWallets();
    const { provider } = launched;
    const quotes = vi.spyOn(provider.operations, 'feeAssetQuotes');

    const gasPrice = await provider.estimateFeeGasPrice(new ScriptTransactionRequest(), 10);

    expect(gasPrice.eq(await provider.estimateGasPrice(10))).toBe(true);
    expect(quotes).not.toHaveBeenCalled();
  });

  it('prices fee asset requests with the node quote', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    mockQuotes(provider);
    const request = feeAssetRequest(wallet.address);

    const gasPrice = await provider.estimateFeeGasPrice(request, 10);
    expect(gasPrice.toString()).toBe(FEE_ASSET_GAS_PRICE);

    const estimated = await provider.estimateTxGasAndFee({ transactionRequest: request });
    const explicit = await provider.estimateTxGasAndFee({
      transactionRequest: request,
      gasPrice: bn(FEE_ASSET_GAS_PRICE),
    });
    expect(estimated.maxFee.eq(explicit.maxFee)).toBe(true);
  });

  it('throws when the node does not quote the fee asset', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    mockQuotes(provider, TestAssetId.B.value);

    await expectToThrowFuelError(
      () => provider.estimateFeeGasPrice(feeAssetRequest(wallet.address), 10),
      new FuelError(
        ErrorCode.INVALID_REQUEST,
        `The node does not quote a gas price for the fee asset ${FEE_ASSET}.`
      )
    );
  });

  it('lets the node price the dry run of a fee asset request', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    mockQuotes(provider);
    const dryRun = mockDryRun(provider);

    await provider.estimateTxDependencies(feeAssetRequest(wallet.address));

    expect(dryRun.mock.calls[0][0].gasPrice).toBeUndefined();
  });

  it('still sends the gas price with the dry run of a base asset request', async () => {
    using launched = await setupTestProviderAndWallets();
    const { provider } = launched;
    const dryRun = mockDryRun(provider);

    await provider.estimateTxDependencies(new ScriptTransactionRequest(), { gasPrice: bn(3) });

    expect(dryRun.mock.calls[0][0].gasPrice).toBe('3');
  });

  it('reports the fee asset and its gas price in the transaction cost', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    mockQuotes(provider);
    const dryRun = mockDryRun(provider);

    const cost = await wallet.getTransactionCost(feeAssetRequest(wallet.address));

    expect(cost.feeAssetId).toBe(FEE_ASSET);
    expect(cost.gasPrice.toString()).toBe(FEE_ASSET_GAS_PRICE);
    expect(dryRun).toHaveBeenCalled();
    expect(dryRun.mock.calls.every(([variables]) => variables.gasPrice === undefined)).toBe(true);
  });

  it('funds the fee in the fee asset', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    const baseAssetId = await provider.getBaseAssetId();
    const request = feeAssetRequest(wallet.address);
    request.maxFee = bn(1_000);

    const getResourcesToSpend = vi.spyOn(wallet, 'getResourcesToSpend');

    await wallet.fund(request, {
      requiredQuantities: [],
      estimatedPredicates: [],
      addedSignatures: 0,
      updateMaxFee: false,
      gasPrice: bn(FEE_ASSET_GAS_PRICE),
    });

    const requested = getResourcesToSpend.mock.calls[0][0].map(coinQuantityfy);
    expect(requested).toHaveLength(1);
    expect(requested[0].assetId).toBe(FEE_ASSET);
    expect(requested[0].amount.toNumber()).toBe(1_000);
    const assetsOnInputs = request.inputs.map((input) => 'assetId' in input && input.assetId);
    expect(assetsOnInputs).toContain(FEE_ASSET);
    expect(assetsOnInputs).not.toContain(baseAssetId);
  });
});
