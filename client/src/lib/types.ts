export type MarketType = 'CRYPTO' | 'US_STOCK' | 'TR_STOCK';

export interface Asset {
  id: string;
  symbol: string;
  market: MarketType;
  quantity: number;
  buyPrice: number;
  currency: 'USD' | 'TRY';
}

export interface LivePriceData {
  symbol: string;
  price: number;
  change24h: number;
  updatedAt: number;
}

export interface PortfolioAsset extends Asset {
  currentPrice: number;
  currentValue: number;
  totalCost: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
}
