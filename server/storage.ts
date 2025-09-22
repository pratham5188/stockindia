import { 
  type User, 
  type InsertUser, 
  type Stock, 
  type InsertStock,
  type StockPrice,
  type InsertStockPrice,
  type Prediction,
  type InsertPrediction,
  type Watchlist,
  type InsertWatchlist,
  type MarketIndex,
  type InsertMarketIndex
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Stock methods
  getAllStocks(): Promise<Stock[]>;
  getStockBySymbol(symbol: string): Promise<Stock | undefined>;
  getStocksByExchange(exchange: string): Promise<Stock[]>;
  searchStocks(query: string): Promise<Stock[]>;
  createStock(stock: InsertStock): Promise<Stock>;
  updateStock(id: string, stock: Partial<InsertStock>): Promise<Stock | undefined>;

  // Stock price methods
  getLatestStockPrice(stockId: string): Promise<StockPrice | undefined>;
  getStockPriceHistory(stockId: string, days?: number): Promise<StockPrice[]>;
  createStockPrice(price: InsertStockPrice): Promise<StockPrice>;

  // Prediction methods
  getStockPredictions(stockId: string): Promise<Prediction[]>;
  getLatestPrediction(stockId: string, type: 'today' | 'tomorrow'): Promise<Prediction | undefined>;
  createPrediction(prediction: InsertPrediction): Promise<Prediction>;

  // Watchlist methods
  getUserWatchlist(userId: string): Promise<(Watchlist & { stock: Stock })[]>;
  addToWatchlist(watchlist: InsertWatchlist): Promise<Watchlist>;
  removeFromWatchlist(userId: string, stockId: string): Promise<boolean>;

  // Market indices methods
  getAllMarketIndices(): Promise<MarketIndex[]>;
  getMarketIndexBySymbol(symbol: string): Promise<MarketIndex | undefined>;
  updateMarketIndex(symbol: string, data: Partial<InsertMarketIndex>): Promise<MarketIndex | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private stocks: Map<string, Stock>;
  private stockPrices: Map<string, StockPrice[]>;
  private predictions: Map<string, Prediction[]>;
  private watchlists: Map<string, Watchlist[]>;
  private marketIndices: Map<string, MarketIndex>;

  constructor() {
    this.users = new Map();
    this.stocks = new Map();
    this.stockPrices = new Map();
    this.predictions = new Map();
    this.watchlists = new Map();
    this.marketIndices = new Map();
    
    // Initialize with sample Indian stock data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample Indian stocks
    const sampleStocks: Stock[] = [
      { 
        id: randomUUID(), 
        symbol: "RELIANCE", 
        name: "Reliance Industries Ltd", 
        exchange: "NSE", 
        sector: "Oil & Gas", 
        industry: "Refineries", 
        marketCap: "1580000000000", 
        isActive: true, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        id: randomUUID(), 
        symbol: "TCS", 
        name: "Tata Consultancy Services Ltd", 
        exchange: "NSE", 
        sector: "IT", 
        industry: "Software", 
        marketCap: "1300000000000", 
        isActive: true, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        id: randomUUID(), 
        symbol: "HDFCBANK", 
        name: "HDFC Bank Ltd", 
        exchange: "NSE", 
        sector: "Financial", 
        industry: "Banking", 
        marketCap: "950000000000", 
        isActive: true, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        id: randomUUID(), 
        symbol: "ICICIBANK", 
        name: "ICICI Bank Ltd", 
        exchange: "NSE", 
        sector: "Financial", 
        industry: "Banking", 
        marketCap: "700000000000", 
        isActive: true, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        id: randomUUID(), 
        symbol: "INFY", 
        name: "Infosys Ltd", 
        exchange: "NSE", 
        sector: "IT", 
        industry: "Software", 
        marketCap: "600000000000", 
        isActive: true, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        id: randomUUID(), 
        symbol: "ITC", 
        name: "ITC Ltd", 
        exchange: "NSE", 
        sector: "FMCG", 
        industry: "Tobacco", 
        marketCap: "550000000000", 
        isActive: true, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
    ];

    sampleStocks.forEach(stock => this.stocks.set(stock.id, stock));

    // Sample market indices
    const sampleIndices: MarketIndex[] = [
      { id: randomUUID(), name: "NIFTY 50", symbol: "NIFTY", value: "19674.25", change: "156.80", changePercent: "0.80", timestamp: new Date() },
      { id: randomUUID(), name: "SENSEX", symbol: "SENSEX", value: "65953.48", change: "523.75", changePercent: "0.80", timestamp: new Date() },
      { id: randomUUID(), name: "BANK NIFTY", symbol: "BANKNIFTY", value: "44892.35", change: "-234.60", changePercent: "-0.52", timestamp: new Date() },
      { id: randomUUID(), name: "NIFTY IT", symbol: "CNXIT", value: "29456.80", change: "298.45", changePercent: "1.02", timestamp: new Date() },
    ];

    sampleIndices.forEach(index => this.marketIndices.set(index.symbol, index));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  // Stock methods
  async getAllStocks(): Promise<Stock[]> {
    return Array.from(this.stocks.values());
  }

  async getStockBySymbol(symbol: string): Promise<Stock | undefined> {
    return Array.from(this.stocks.values()).find(stock => stock.symbol === symbol);
  }

  async getStocksByExchange(exchange: string): Promise<Stock[]> {
    return Array.from(this.stocks.values()).filter(stock => stock.exchange === exchange);
  }

  async searchStocks(query: string): Promise<Stock[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.stocks.values()).filter(stock => 
      stock.symbol.toLowerCase().includes(searchTerm) || 
      stock.name.toLowerCase().includes(searchTerm)
    );
  }

  async createStock(insertStock: InsertStock): Promise<Stock> {
    const id = randomUUID();
    const stock: Stock = { 
      ...insertStock, 
      id, 
      createdAt: new Date(), 
      updatedAt: new Date() 
    };
    this.stocks.set(id, stock);
    return stock;
  }

  async updateStock(id: string, updateData: Partial<InsertStock>): Promise<Stock | undefined> {
    const stock = this.stocks.get(id);
    if (!stock) return undefined;
    
    const updatedStock = { ...stock, ...updateData, updatedAt: new Date() };
    this.stocks.set(id, updatedStock);
    return updatedStock;
  }

  // Stock price methods
  async getLatestStockPrice(stockId: string): Promise<StockPrice | undefined> {
    const prices = this.stockPrices.get(stockId) || [];
    return prices.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];
  }

  async getStockPriceHistory(stockId: string, days: number = 30): Promise<StockPrice[]> {
    const prices = this.stockPrices.get(stockId) || [];
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return prices
      .filter(price => price.timestamp >= cutoffDate)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async createStockPrice(insertPrice: InsertStockPrice): Promise<StockPrice> {
    const id = randomUUID();
    const price: StockPrice = { ...insertPrice, id, timestamp: new Date() };
    
    if (!this.stockPrices.has(insertPrice.stockId)) {
      this.stockPrices.set(insertPrice.stockId, []);
    }
    this.stockPrices.get(insertPrice.stockId)!.push(price);
    
    return price;
  }

  // Prediction methods
  async getStockPredictions(stockId: string): Promise<Prediction[]> {
    return this.predictions.get(stockId) || [];
  }

  async getLatestPrediction(stockId: string, type: 'today' | 'tomorrow'): Promise<Prediction | undefined> {
    const predictions = this.predictions.get(stockId) || [];
    return predictions
      .filter(p => p.predictionType === type && p.validUntil > new Date())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];
  }

  async createPrediction(insertPrediction: InsertPrediction): Promise<Prediction> {
    const id = randomUUID();
    const prediction: Prediction = { 
      ...insertPrediction, 
      id, 
      createdAt: new Date(),
      reasoning: insertPrediction.reasoning || null,
      technicalIndicators: insertPrediction.technicalIndicators || null
    };
    
    if (!this.predictions.has(insertPrediction.stockId)) {
      this.predictions.set(insertPrediction.stockId, []);
    }
    this.predictions.get(insertPrediction.stockId)!.push(prediction);
    
    return prediction;
  }

  // Watchlist methods
  async getUserWatchlist(userId: string): Promise<(Watchlist & { stock: Stock })[]> {
    const userWatchlists = this.watchlists.get(userId) || [];
    return userWatchlists.map(watchlist => ({
      ...watchlist,
      stock: this.stocks.get(watchlist.stockId)!
    })).filter(item => item.stock);
  }

  async addToWatchlist(insertWatchlist: InsertWatchlist): Promise<Watchlist> {
    const id = randomUUID();
    const watchlist: Watchlist = { ...insertWatchlist, id, createdAt: new Date() };
    
    if (!this.watchlists.has(insertWatchlist.userId)) {
      this.watchlists.set(insertWatchlist.userId, []);
    }
    this.watchlists.get(insertWatchlist.userId)!.push(watchlist);
    
    return watchlist;
  }

  async removeFromWatchlist(userId: string, stockId: string): Promise<boolean> {
    const userWatchlists = this.watchlists.get(userId) || [];
    const index = userWatchlists.findIndex(w => w.stockId === stockId);
    
    if (index === -1) return false;
    
    userWatchlists.splice(index, 1);
    return true;
  }

  // Market indices methods
  async getAllMarketIndices(): Promise<MarketIndex[]> {
    return Array.from(this.marketIndices.values());
  }

  async getMarketIndexBySymbol(symbol: string): Promise<MarketIndex | undefined> {
    return this.marketIndices.get(symbol);
  }

  async updateMarketIndex(symbol: string, updateData: Partial<InsertMarketIndex>): Promise<MarketIndex | undefined> {
    const index = this.marketIndices.get(symbol);
    if (!index) return undefined;
    
    const updatedIndex = { ...index, ...updateData, timestamp: new Date() };
    this.marketIndices.set(symbol, updatedIndex);
    return updatedIndex;
  }
}

export const storage = new MemStorage();
