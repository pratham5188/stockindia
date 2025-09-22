import { queryClient } from './queryClient';

const API_BASE = '';

export interface StockData {
  id: string;
  symbol: string;
  name: string;
  exchange: string;
  sector: string | null;
  industry: string | null;
  marketCap: string | null;
  isActive: boolean;
  latestPrice?: {
    price: string;
    change: string;
    changePercent: string;
    volume: number;
    high: string;
    low: string;
    open: string;
    close: string;
    timestamp: string;
  };
  predictions?: {
    today?: {
      predictedPrice: string;
      confidence: number;
      reasoning: string;
    };
    tomorrow?: {
      predictedPrice: string;
      confidence: number;
      reasoning: string;
    };
  };
}

export interface MarketIndex {
  id: string;
  name: string;
  symbol: string;
  value: string;
  change: string;
  changePercent: string;
  timestamp: string;
}

export interface DashboardData {
  featuredStocks: StockData[];
  marketIndices: MarketIndex[];
  marketStatus: {
    nse: string;
    bse: string;
    lastUpdated: string;
  };
}

// API Functions
export const api = {
  
  // Dashboard data
  async getDashboardData(): Promise<DashboardData> {
    const response = await fetch(`${API_BASE}/api/dashboard`);
    if (!response.ok) throw new Error('Failed to fetch dashboard data');
    return response.json();
  },

  // Stock operations
  async searchStocks(query: string): Promise<StockData[]> {
    if (!query.trim()) return [];
    const response = await fetch(`${API_BASE}/api/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Failed to search stocks');
    return response.json();
  },

  async getStock(symbol: string): Promise<StockData> {
    const response = await fetch(`${API_BASE}/api/stocks/${symbol}`);
    if (!response.ok) throw new Error('Failed to fetch stock');
    return response.json();
  },

  async getStockPrices(symbol: string, days: number = 30): Promise<any[]> {
    const response = await fetch(`${API_BASE}/api/stocks/${symbol}/prices?days=${days}`);
    if (!response.ok) throw new Error('Failed to fetch stock prices');
    return response.json();
  },

  async generatePredictions(symbol: string): Promise<any> {
    const response = await fetch(`${API_BASE}/api/stocks/${symbol}/predict`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to generate predictions');
    return response.json();
  },

  // Market indices
  async getMarketIndices(): Promise<MarketIndex[]> {
    const response = await fetch(`${API_BASE}/api/indices`);
    if (!response.ok) throw new Error('Failed to fetch market indices');
    return response.json();
  },

  // Watchlist operations
  async getWatchlist(userId: string): Promise<any[]> {
    const response = await fetch(`${API_BASE}/api/watchlist/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch watchlist');
    return response.json();
  },

  async addToWatchlist(userId: string, stockId: string): Promise<any> {
    const response = await fetch(`${API_BASE}/api/watchlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, stockId }),
    });
    if (!response.ok) throw new Error('Failed to add to watchlist');
    return response.json();
  },

  async removeFromWatchlist(userId: string, stockId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/api/watchlist/${userId}/${stockId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to remove from watchlist');
  },

  // Utility function to trigger price updates
  async updatePrices(): Promise<void> {
    const response = await fetch(`${API_BASE}/api/stocks/update-prices`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to update prices');
  }
};

// React Query keys
export const queryKeys = {
  dashboard: ['dashboard'],
  stock: (symbol: string) => ['stock', symbol],
  stockPrices: (symbol: string, days: number) => ['stockPrices', symbol, days],
  stockSearch: (query: string) => ['stockSearch', query],
  marketIndices: ['marketIndices'],
  watchlist: (userId: string) => ['watchlist', userId],
} as const;