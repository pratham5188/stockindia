import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { predictionService } from "./services/predictionService";
import { stockDataService } from "./services/stockDataService";
import { 
  insertStockSchema, 
  insertStockPriceSchema, 
  insertWatchlistSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Initialize comprehensive Indian stock database on startup
  await stockDataService.initializeComprehensiveIndianStocks();
  await stockDataService.updateAllStockPrices();

  // Stock Routes
  app.get('/api/stocks', async (req, res) => {
    try {
      const { exchange, search } = req.query;
      
      let stocks;
      if (search) {
        stocks = await storage.searchStocks(search as string);
      } else if (exchange) {
        stocks = await storage.getStocksByExchange(exchange as string);
      } else {
        stocks = await storage.getAllStocks();
      }
      
      res.json(stocks);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch stocks' });
    }
  });

  app.get('/api/stocks/:symbol', async (req, res) => {
    try {
      const { symbol } = req.params;
      const stock = await storage.getStockBySymbol(symbol);
      
      if (!stock) {
        return res.status(404).json({ error: 'Stock not found' });
      }
      
      // Get latest price and predictions
      const latestPrice = await storage.getLatestStockPrice(stock.id);
      const todayPrediction = await storage.getLatestPrediction(stock.id, 'today');
      const tomorrowPrediction = await storage.getLatestPrediction(stock.id, 'tomorrow');
      
      res.json({
        ...stock,
        latestPrice,
        predictions: {
          today: todayPrediction,
          tomorrow: tomorrowPrediction
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch stock details' });
    }
  });

  app.get('/api/stocks/:symbol/prices', async (req, res) => {
    try {
      const { symbol } = req.params;
      const { days = '30' } = req.query;
      
      const stock = await storage.getStockBySymbol(symbol);
      if (!stock) {
        return res.status(404).json({ error: 'Stock not found' });
      }
      
      const prices = await storage.getStockPriceHistory(stock.id, parseInt(days as string));
      res.json(prices);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch price history' });
    }
  });

  // Market Indices Routes
  app.get('/api/indices', async (req, res) => {
    try {
      const indices = await storage.getAllMarketIndices();
      res.json(indices);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch market indices' });
    }
  });

  app.get('/api/indices/:symbol', async (req, res) => {
    try {
      const { symbol } = req.params;
      const index = await storage.getMarketIndexBySymbol(symbol);
      
      if (!index) {
        return res.status(404).json({ error: 'Index not found' });
      }
      
      res.json(index);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch index' });
    }
  });

  // Prediction Routes
  app.get('/api/stocks/:symbol/predictions', async (req, res) => {
    try {
      const { symbol } = req.params;
      const stock = await storage.getStockBySymbol(symbol);
      
      if (!stock) {
        return res.status(404).json({ error: 'Stock not found' });
      }
      
      const predictions = await storage.getStockPredictions(stock.id);
      res.json(predictions);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch predictions' });
    }
  });

  app.post('/api/stocks/:symbol/predictions', async (req, res) => {
    try {
      const { symbol } = req.params;
      const stock = await storage.getStockBySymbol(symbol);
      
      if (!stock) {
        return res.status(404).json({ error: 'Stock not found' });
      }
      
      // Generate new predictions using AI
      const predictions = await predictionService.createPredictionsForStock(stock.id);
      res.json(predictions);
    } catch (error) {
      console.error('Prediction generation error:', error);
      res.status(500).json({ error: 'Failed to generate predictions' });
    }
  });

  // Watchlist Routes
  app.get('/api/watchlist/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      const watchlist = await storage.getUserWatchlist(userId);
      res.json(watchlist);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch watchlist' });
    }
  });

  app.post('/api/watchlist', async (req, res) => {
    try {
      const validatedData = insertWatchlistSchema.parse(req.body);
      const watchlistItem = await storage.addToWatchlist(validatedData);
      res.json(watchlistItem);
    } catch (error) {
      res.status(400).json({ error: 'Invalid watchlist data' });
    }
  });

  app.delete('/api/watchlist/:userId/:stockId', async (req, res) => {
    try {
      const { userId, stockId } = req.params;
      const removed = await storage.removeFromWatchlist(userId, stockId);
      
      if (!removed) {
        return res.status(404).json({ error: 'Watchlist item not found' });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to remove from watchlist' });
    }
  });

  // Featured/Dashboard data endpoint
  app.get('/api/dashboard', async (req, res) => {
    try {
      // Get top performing stocks
      const allStocks = await storage.getAllStocks();
      const featuredStocks = allStocks.slice(0, 6); // Get first 6 stocks
      
      // Get latest prices and predictions for featured stocks
      const stocksWithData = await Promise.all(
        featuredStocks.map(async (stock) => {
          const latestPrice = await storage.getLatestStockPrice(stock.id);
          const todayPrediction = await storage.getLatestPrediction(stock.id, 'today');
          const tomorrowPrediction = await storage.getLatestPrediction(stock.id, 'tomorrow');
          
          return {
            ...stock,
            latestPrice,
            predictions: {
              today: todayPrediction,
              tomorrow: tomorrowPrediction
            }
          };
        })
      );

      // Get market indices
      const indices = await storage.getAllMarketIndices();

      res.json({
        featuredStocks: stocksWithData,
        marketIndices: indices,
        marketStatus: {
          nse: 'Open',
          bse: 'Open',
          lastUpdated: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Dashboard data error:', error);
      res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
  });

  // Price update endpoint (for real-time updates)
  app.post('/api/stocks/update-prices', async (req, res) => {
    try {
      await stockDataService.updateAllStockPrices();
      res.json({ success: true, message: 'Prices updated successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update prices' });
    }
  });

  // Search endpoint with suggestions  
  app.get('/api/search', async (req, res) => {
    try {
      const { q } = req.query;
      
      if (!q || typeof q !== 'string' || q.length < 1) {
        return res.json([]);
      }
      
      const results = await storage.searchStocks(q);
      
      // Limit to 10 results for search suggestions
      const limitedResults = results.slice(0, 10).map(stock => ({
        symbol: stock.symbol,
        name: stock.name,
        exchange: stock.exchange,
        sector: stock.sector
      }));
      
      res.json(limitedResults);
    } catch (error) {
      res.status(500).json({ error: 'Search failed' });
    }
  });

  // Generate AI predictions for a specific stock
  app.post('/api/stocks/:symbol/predict', async (req, res) => {
    try {
      const { symbol } = req.params;
      const stock = await storage.getStockBySymbol(symbol);
      
      if (!stock) {
        return res.status(404).json({ error: 'Stock not found' });
      }
      
      // Generate fresh AI predictions
      const predictions = await predictionService.createPredictionsForStock(stock.id);
      res.json(predictions);
    } catch (error) {
      console.error('AI prediction generation error:', error);
      res.status(500).json({ error: 'Failed to generate AI predictions' });
    }
  });

  // Set up periodic price updates (every 5 minutes in development)
  setInterval(async () => {
    try {
      await stockDataService.updateAllStockPrices();
      console.log('Automated price update completed');
    } catch (error) {
      console.error('Automated price update failed:', error);
    }
  }, 5 * 60 * 1000); // 5 minutes

  const httpServer = createServer(app);

  return httpServer;
}
