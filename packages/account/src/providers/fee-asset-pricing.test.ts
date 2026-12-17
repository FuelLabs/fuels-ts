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

  it('funds a fee asset balance that exactly covers the transfer and the fee', async () => {
    const amountPerCoin = 1_000;
    using launched = await setupTestProviderAndWallets({
      walletsConfig: { assets: [TestAssetId.A], coinsPerAsset: 1, amountPerCoin },
    });
    const {
      provider,
      wallets: [wallet],
    } = launched;
    mockQuotes(provider);
    mockDryRun(provider);

    const request = feeAssetRequest(wallet.address);
    const { maxFee: fee } = await wallet.getTransactionCost(request);
    const transfer = bn(amountPerCoin).sub(fee);
    request.addCoinOutput(wallet.address, transfer, FEE_ASSET);

    const cost = await wallet.getTransactionCost(request);
    expect(cost.maxFee.eq(fee)).toBe(true);
    request.maxFee = cost.maxFee;
    request.gasLimit = cost.gasUsed;
    await wallet.fund(request, cost);

    expect(request.inputs).toHaveLength(1);
    // Funding must not add the fee to the caller's quantities.
    expect(cost.requiredQuantities[0].amount.eq(transfer)).toBe(true);
  });

  it('prices the combined predicate and gas price estimate in the fee asset', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    mockQuotes(provider);

    const { gasPrice } = await provider.estimatePredicatesAndGasPrice(
      feeAssetRequest(wallet.address),
      10
    );

    expect(gasPrice.toString()).toBe(FEE_ASSET_GAS_PRICE);
  });

  it('uses an explicit gas price in estimateAndFund', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    const quotes = mockQuotes(provider);
    mockDryRun(provider);
    const gasPrice = bn(1_000_000);

    const { maxFee } = await wallet.getTransactionCost(feeAssetRequest(wallet.address), {
      gasPrice,
    });
    const request = await feeAssetRequest(wallet.address).estimateAndFund(wallet, { gasPrice });

    expect(request.maxFee.gte(maxFee)).toBe(true);
    expect(quotes).not.toHaveBeenCalled();
  });

  it('keeps the submitted request in the response when the caller changes the original', async () => {
    using launched = await setupTestProviderAndWallets();
    const {
      provider,
      wallets: [wallet],
    } = launched;
    vi.spyOn(provider.operations, 'submitAndAwaitStatus').mockResolvedValue({} as never);
    const request = feeAssetRequest(wallet.address);
    request.addResources((await wallet.getCoins(FEE_ASSET)).coins);
    request.addChangeOutput(wallet.address, TestAssetId.B.value);

    const response = await wallet.sendTransaction(request);
    request.feeAssetOutputIndex = 1;

    expect(response.request?.feeAssetOutputIndex).toBe(0);
    expect(response.request?.getTransactionId(await provider.getChainId())).toBe(response.id);
  });
});
