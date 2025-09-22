import { storage } from "../storage";
import type { Stock, InsertStockPrice } from "@shared/schema";
import { randomUUID } from "crypto";

export class StockDataService {
  
  // Mock real-time price generation (in production, this would fetch from real APIs)
  async generateMockPriceData(stock: Stock): Promise<InsertStockPrice> {
    // Generate realistic price data based on stock's market cap and sector
    const basePrice = this.getBasePriceForStock(stock);
    
    // Add realistic market volatility
    const volatility = this.getVolatilityForSector(stock.sector);
    const priceChange = (Math.random() - 0.5) * 2 * volatility * basePrice;
    const newPrice = Math.max(basePrice + priceChange, basePrice * 0.95); // Minimum 5% of base price
    
    // Calculate change from yesterday (mock)
    const yesterdayPrice = basePrice * (0.98 + Math.random() * 0.04); // ±2% from base
    const change = newPrice - yesterdayPrice;
    const changePercent = (change / yesterdayPrice) * 100;
    
    // Generate volume based on market cap
    const baseVolume = this.getBaseVolumeForStock(stock);
    const volumeVariation = 0.5 + Math.random(); // 50% to 150% of base
    const volume = Math.round(baseVolume * volumeVariation);
    
    // Generate OHLC data
    const open = yesterdayPrice * (0.999 + Math.random() * 0.002);
    const high = Math.max(open, newPrice) * (1 + Math.random() * 0.02);
    const low = Math.min(open, newPrice) * (1 - Math.random() * 0.02);
    
    return {
      stockId: stock.id,
      price: newPrice.toFixed(2),
      change: change.toFixed(2),
      changePercent: changePercent.toFixed(2),
      volume,
      high: high.toFixed(2),
      low: low.toFixed(2),
      open: open.toFixed(2),
      close: newPrice.toFixed(2)
    };
  }

  private getBasePriceForStock(stock: Stock): number {
    // Base prices for different stocks (in production, fetch from real API)
    const basePrices: { [key: string]: number } = {
      "RELIANCE": 2850,
      "TCS": 3570,
      "HDFCBANK": 1645,
      "ICICIBANK": 970,
      "INFY": 1460,
      "ITC": 435,
      "HINDUNILVR": 2680,
      "LT": 3450,
      "BAJFINANCE": 6750,
      "BHARTIARTL": 1190,
      "TATAMOTORS": 890,
      "MARUTI": 10500,
      "WIPRO": 445,
      "ADANIGREEN": 1875,
      "HCLTECH": 1520
    };
    
    return basePrices[stock.symbol] || 1000; // Default price
  }

  private getVolatilityForSector(sector: string | null): number {
    // Sector-based volatility factors
    const volatilities: { [key: string]: number } = {
      "IT": 0.02,           // 2% daily volatility
      "Financial": 0.025,   // 2.5% daily volatility  
      "Oil & Gas": 0.03,    // 3% daily volatility
      "FMCG": 0.015,        // 1.5% daily volatility
      "Auto": 0.035,        // 3.5% daily volatility
      "Pharma": 0.03,       // 3% daily volatility
      "Banking": 0.025      // 2.5% daily volatility
    };
    
    return volatilities[sector || ""] || 0.025; // Default 2.5%
  }

  private getBaseVolumeForStock(stock: Stock): number {
    // Volume based on market cap (higher cap = higher volume)
    const marketCap = parseFloat(stock.marketCap || "0");
    
    if (marketCap > 1000000000000) return 15000000;      // >1T market cap
    if (marketCap > 500000000000) return 10000000;       // >500B market cap
    if (marketCap > 100000000000) return 5000000;        // >100B market cap
    return 2000000;                                       // Default volume
  }

  async updateAllStockPrices(): Promise<void> {
    try {
      const stocks = await storage.getAllStocks();
      
      for (const stock of stocks) {
        if (stock.isActive) {
          const priceData = await this.generateMockPriceData(stock);
          await storage.createStockPrice(priceData);
        }
      }
      
      console.log(`Updated prices for ${stocks.length} stocks`);
    } catch (error) {
      console.error("Failed to update stock prices:", error);
    }
  }

  async initializeComprehensiveIndianStocks(): Promise<void> {
    // Import comprehensive Indian stocks database
    const { INDIAN_STOCKS_DATABASE } = await import("../data/indianStocks");
    
    let addedCount = 0;
    for (const stockData of INDIAN_STOCKS_DATABASE) {
      try {
        const existingStock = await storage.getStockBySymbol(stockData.symbol);
        if (!existingStock) {
          await storage.createStock({
            symbol: stockData.symbol,
            name: stockData.name,
            exchange: stockData.exchange,
            sector: stockData.sector,
            industry: stockData.industry,
            marketCap: stockData.marketCap,
            isActive: true
          });
          addedCount++;
        }
      } catch (error) {
        console.error(`Failed to add stock ${stockData.symbol}:`, error);
      }
    }
    console.log(`Added ${addedCount} new Indian stocks to database. Total stocks: ${INDIAN_STOCKS_DATABASE.length}`);
  }

  private estimateMarketCap(symbol: string): string {
    // Estimated market caps for additional stocks (in production, fetch real data)
    const marketCaps: { [key: string]: string } = {
      "HINDUNILVR": "620000000000",
      "LT": "480000000000", 
      "BAJFINANCE": "440000000000",
      "BHARTIARTL": "660000000000",
      "TATAMOTORS": "320000000000",
      "MARUTI": "310000000000",
      "WIPRO": "240000000000",
      "ADANIGREEN": "290000000000",
      "HCLTECH": "410000000000",
      "AXISBANK": "300000000000",
      "KOTAKBANK": "280000000000",
      "ASIANPAINT": "270000000000",
      "NESTLEIND": "210000000000",
      "ULTRACEMCO": "240000000000",
      "DMART": "180000000000"
    };
    
    return marketCaps[symbol] || "100000000000"; // Default 100B
  }

  async getStockWithLatestPrice(stockId: string) {
    const stock = await storage.getAllStocks().then(stocks => 
      stocks.find(s => s.id === stockId)
    );
    
    if (!stock) return null;
    
    const latestPrice = await storage.getLatestStockPrice(stockId);
    
    return {
      ...stock,
      latestPrice
    };
  }
}

export const stockDataService = new StockDataService();