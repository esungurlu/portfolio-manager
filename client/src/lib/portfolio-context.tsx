import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Asset, PortfolioAsset, LivePriceData } from './types';

// Mock initial data
const MOCK_ASSETS: Asset[] = [
  { id: '1', symbol: 'BTC', market: 'CRYPTO', quantity: 0.5, buyPrice: 42000, currency: 'USD' },
  { id: '2', symbol: 'ETH', market: 'CRYPTO', quantity: 4.2, buyPrice: 2100, currency: 'USD' },
  { id: '3', symbol: 'AAPL', market: 'US_STOCK', quantity: 50, buyPrice: 150, currency: 'USD' },
  { id: '4', symbol: 'TSLA', market: 'US_STOCK', quantity: 20, buyPrice: 180, currency: 'USD' },
  { id: '5', symbol: 'THYAO', market: 'TR_STOCK', quantity: 1000, buyPrice: 250, currency: 'TRY' },
];

// Mock Live Prices
const MOCK_PRICES: Record<string, LivePriceData> = {
  'BTC': { symbol: 'BTC', price: 64500, change24h: 2.4, updatedAt: Date.now() },
  'ETH': { symbol: 'ETH', price: 3450, change24h: 1.2, updatedAt: Date.now() },
  'AAPL': { symbol: 'AAPL', price: 175.5, change24h: -0.5, updatedAt: Date.now() },
  'TSLA': { symbol: 'TSLA', price: 195.2, change24h: 3.1, updatedAt: Date.now() },
  'THYAO': { symbol: 'THYAO', price: 285.5, change24h: 1.5, updatedAt: Date.now() },
};

// Exchange rate mock for USD -> TRY conversion for total dashboard view
const USD_TRY_RATE = 32.5;

interface PortfolioContextType {
  assets: Asset[];
  portfolioAssets: PortfolioAsset[];
  totalValueUSD: number;
  totalCostUSD: number;
  totalPnLUSD: number;
  isFetchingPrices: boolean;
  addAsset: (asset: Omit<Asset, 'id'>) => void;
  updateAsset: (id: string, asset: Partial<Omit<Asset, 'id'>>) => void;
  deleteAsset: (id: string) => void;
  refreshPrices: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [assets, setAssets] = useState<Asset[]>(MOCK_ASSETS);
  const [prices, setPrices] = useState<Record<string, LivePriceData>>(MOCK_PRICES);
  const [isFetchingPrices, setIsFetchingPrices] = useState(false);

  // Derive portfolio assets
  const portfolioAssets: PortfolioAsset[] = assets.map(asset => {
    const liveData = prices[asset.symbol];
    const currentPrice = liveData ? liveData.price : asset.buyPrice; // fallback to buy price if no live data
    
    const totalCost = asset.quantity * asset.buyPrice;
    const currentValue = asset.quantity * currentPrice;
    const unrealizedPnL = currentValue - totalCost;
    const unrealizedPnLPercent = totalCost > 0 ? (unrealizedPnL / totalCost) * 100 : 0;

    return {
      ...asset,
      currentPrice,
      currentValue,
      totalCost,
      unrealizedPnL,
      unrealizedPnLPercent
    };
  });

  // Calculate totals in USD
  const totalValueUSD = portfolioAssets.reduce((sum, asset) => {
    const valueInUSD = asset.currency === 'TRY' ? asset.currentValue / USD_TRY_RATE : asset.currentValue;
    return sum + valueInUSD;
  }, 0);

  const totalCostUSD = portfolioAssets.reduce((sum, asset) => {
    const costInUSD = asset.currency === 'TRY' ? asset.totalCost / USD_TRY_RATE : asset.totalCost;
    return sum + costInUSD;
  }, 0);

  const totalPnLUSD = totalValueUSD - totalCostUSD;

  const addAsset = (asset: Omit<Asset, 'id'>) => {
    const newAsset: Asset = { ...asset, id: Math.random().toString(36).substring(7) };
    setAssets(prev => [...prev, newAsset]);
    // Immediately try to fetch price for this new asset
    fetchSinglePrice(newAsset.symbol);
  };

  const updateAsset = (id: string, updates: Partial<Omit<Asset, 'id'>>) => {
    setAssets(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
    if (updates.symbol) {
      fetchSinglePrice(updates.symbol);
    }
  };

  const deleteAsset = (id: string) => {
    setAssets(prev => prev.filter(a => a.id !== id));
  };

  // Simulated fetch
  const fetchSinglePrice = async (symbol: string) => {
    // In a real app, we would call an external API here like Binance API or Yahoo Finance API.
    // For mockup purposes, we simulate an API call with randomized slight changes.
    setTimeout(() => {
      setPrices(prev => ({
        ...prev,
        [symbol]: prev[symbol] || { symbol, price: 100 + Math.random() * 50, change24h: (Math.random() - 0.5) * 5, updatedAt: Date.now() }
      }));
    }, 500);
  };

  const refreshPrices = async () => {
    setIsFetchingPrices(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Randomize existing prices slightly to simulate live market
    const newPrices = { ...prices };
    Object.keys(newPrices).forEach(key => {
      const change = 1 + (Math.random() * 0.02 - 0.01); // +/- 1%
      newPrices[key].price *= change;
      newPrices[key].change24h = (change - 1) * 100;
      newPrices[key].updatedAt = Date.now();
    });
    
    setPrices(newPrices);
    setIsFetchingPrices(false);
  };

  return (
    <PortfolioContext.Provider value={{
      assets,
      portfolioAssets,
      totalValueUSD,
      totalCostUSD,
      totalPnLUSD,
      isFetchingPrices,
      addAsset,
      updateAsset,
      deleteAsset,
      refreshPrices
    }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio must be used within PortfolioProvider');
  return context;
}
