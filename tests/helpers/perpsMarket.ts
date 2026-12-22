// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ApiPerpsMarketAsset, ApiPerpsMarketSnapshot } from '../../src/api/types';

export function buildPerpsMarketFixture(assets: ApiPerpsMarketAsset[] = []): ApiPerpsMarketSnapshot {
  return {
    assets,
    marketSections: [],
    limits: { minOpenDepositUsdc: '0', minIncreaseDepositUsdc: '0', minPositionMarginUsdc: '0' },
    assetsFetchedAt: 1,
  };
}
