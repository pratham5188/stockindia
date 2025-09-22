// DON'T DELETE THIS COMMENT: Using Gemini AI integration
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
// - do not change this unless explicitly requested by the user

import { GoogleGenAI } from "@google/genai";
import { storage } from "../storage";
import type { Stock, StockPrice, InsertPrediction } from "@shared/schema";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface PredictionRequest {
  stockId: string;
  currentPrice: number;
  historicalData: StockPrice[];
  marketSentiment?: string;
}

interface PredictionResponse {
  todayPrediction: number;
  tomorrowPrediction: number;
  confidence: number;
  reasoning: string;
  technicalIndicators: any;
}

export class PredictionService {
  
  async generateStockPrediction(request: PredictionRequest): Promise<PredictionResponse> {
    try {
      const stock = await storage.getStockBySymbol(await this.getStockSymbol(request.stockId));
      if (!stock) {
        throw new Error("Stock not found");
      }

      // Prepare historical data summary
      const recentPrices = request.historicalData.slice(0, 10);
      const priceHistory = recentPrices.map(p => ({
        price: parseFloat(p.price),
        volume: p.volume,
        timestamp: p.timestamp.toISOString().split('T')[0]
      }));

      // Calculate basic technical indicators
      const technicalIndicators = this.calculateTechnicalIndicators(request.historicalData);

      const prompt = `You are an expert financial analyst specializing in Indian stock market predictions. 

Analyze the following stock data for ${stock.name} (${stock.symbol}) and provide accurate price predictions:

Current Stock Information:
- Company: ${stock.name}
- Symbol: ${stock.symbol}
- Exchange: ${stock.exchange}
- Sector: ${stock.sector}
- Current Price: ₹${request.currentPrice}

Recent Price History (last 10 days):
${priceHistory.map(p => `Date: ${p.timestamp}, Price: ₹${p.price}, Volume: ${p.volume}`).join('\n')}

Technical Indicators:
- RSI: ${technicalIndicators.rsi}
- Moving Average (5-day): ₹${technicalIndicators.ma5}
- Moving Average (10-day): ₹${technicalIndicators.ma10}
- Volume Trend: ${technicalIndicators.volumeTrend}

Market Context:
- Indian market sentiment: ${request.marketSentiment || 'Neutral'}
- Sector: ${stock.sector}

Please provide:
1. Today's closing price prediction
2. Tomorrow's closing price prediction  
3. Confidence level (0-100)
4. Detailed reasoning for your predictions
5. Key factors influencing the predictions

Respond in JSON format:
{
  "todayPrediction": number,
  "tomorrowPrediction": number,
  "confidence": number,
  "reasoning": "detailed explanation",
  "keyFactors": ["factor1", "factor2", "factor3"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "object",
            properties: {
              todayPrediction: { type: "number" },
              tomorrowPrediction: { type: "number" },
              confidence: { type: "number" },
              reasoning: { type: "string" },
              keyFactors: { 
                type: "array", 
                items: { type: "string" }
              }
            },
            required: ["todayPrediction", "tomorrowPrediction", "confidence", "reasoning"]
          }
        },
        contents: prompt
      });

      const result = JSON.parse(response.text || "{}");

      return {
        todayPrediction: Math.max(0, result.todayPrediction || request.currentPrice),
        tomorrowPrediction: Math.max(0, result.tomorrowPrediction || request.currentPrice),
        confidence: Math.min(100, Math.max(0, result.confidence || 50)),
        reasoning: result.reasoning || "AI analysis based on historical data and market trends",
        technicalIndicators: {
          ...technicalIndicators,
          keyFactors: result.keyFactors || []
        }
      };

    } catch (error) {
      console.error("Prediction generation failed:", error);
      
      // Fallback to simple trend-based prediction
      return this.generateFallbackPrediction(request);
    }
  }

  private generateFallbackPrediction(request: PredictionRequest): PredictionResponse {
    const recentPrices = request.historicalData.slice(0, 5).map(p => parseFloat(p.price));
    const avgPrice = recentPrices.reduce((sum, price) => sum + price, 0) / recentPrices.length;
    
    const trend = recentPrices.length > 1 ? 
      (recentPrices[0] - recentPrices[recentPrices.length - 1]) / recentPrices.length : 0;

    const todayPrediction = request.currentPrice + (trend * 0.5);
    const tomorrowPrediction = todayPrediction + (trend * 0.3);

    return {
      todayPrediction: Math.max(0, todayPrediction),
      tomorrowPrediction: Math.max(0, tomorrowPrediction),
      confidence: 45, // Lower confidence for fallback
      reasoning: "Basic trend analysis based on recent price movements. AI prediction service temporarily unavailable.",
      technicalIndicators: this.calculateTechnicalIndicators(request.historicalData)
    };
  }

  private calculateTechnicalIndicators(prices: StockPrice[]) {
    if (prices.length === 0) {
      return { rsi: 50, ma5: 0, ma10: 0, volumeTrend: "neutral" };
    }

    const recentPrices = prices.slice(0, 10).map(p => parseFloat(p.price));
    const recentVolumes = prices.slice(0, 10).map(p => p.volume);

    // Simple Moving Averages
    const ma5 = recentPrices.slice(0, 5).reduce((sum, price) => sum + price, 0) / Math.min(5, recentPrices.length);
    const ma10 = recentPrices.reduce((sum, price) => sum + price, 0) / recentPrices.length;

    // Simple RSI calculation (simplified)
    const gains = [];
    const losses = [];
    for (let i = 1; i < Math.min(15, recentPrices.length); i++) {
      const change = recentPrices[i-1] - recentPrices[i];
      if (change > 0) gains.push(change);
      else losses.push(Math.abs(change));
    }
    
    const avgGain = gains.length > 0 ? gains.reduce((sum, gain) => sum + gain, 0) / gains.length : 0;
    const avgLoss = losses.length > 0 ? losses.reduce((sum, loss) => sum + loss, 0) / losses.length : 0;
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    const rsi = 100 - (100 / (1 + rs));

    // Volume trend
    const avgVolume = recentVolumes.reduce((sum, vol) => sum + vol, 0) / recentVolumes.length;
    const currentVolume = recentVolumes[0] || 0;
    const volumeTrend = currentVolume > avgVolume * 1.2 ? "high" : 
                      currentVolume < avgVolume * 0.8 ? "low" : "normal";

    return {
      rsi: Math.round(rsi),
      ma5: Math.round(ma5 * 100) / 100,
      ma10: Math.round(ma10 * 100) / 100,
      volumeTrend
    };
  }

  private async getStockSymbol(stockId: string): Promise<string> {
    // This is a helper method to get stock symbol from ID
    // In a real implementation, you'd query the database
    const stocks = await storage.getAllStocks();
    const stock = stocks.find(s => s.id === stockId);
    return stock?.symbol || "UNKNOWN";
  }

  async createPredictionsForStock(stockId: string): Promise<{ today: any, tomorrow: any }> {
    try {
      // Get latest price data
      const latestPrice = await storage.getLatestStockPrice(stockId);
      if (!latestPrice) {
        throw new Error("No price data available");
      }

      // Get historical data
      const historicalData = await storage.getStockPriceHistory(stockId, 30);

      // Generate predictions
      const predictionResult = await this.generateStockPrediction({
        stockId,
        currentPrice: parseFloat(latestPrice.price),
        historicalData,
        marketSentiment: "Neutral" // Could be enhanced with sentiment analysis
      });

      // Save predictions to storage
      const validUntilToday = new Date();
      validUntilToday.setHours(23, 59, 59, 999);
      
      const validUntilTomorrow = new Date(validUntilToday);
      validUntilTomorrow.setDate(validUntilTomorrow.getDate() + 1);

      const todayPrediction = await storage.createPrediction({
        stockId,
        predictionType: "today",
        predictedPrice: predictionResult.todayPrediction.toString(),
        confidence: predictionResult.confidence,
        reasoning: predictionResult.reasoning,
        technicalIndicators: predictionResult.technicalIndicators,
        validUntil: validUntilToday
      });

      const tomorrowPrediction = await storage.createPrediction({
        stockId,
        predictionType: "tomorrow", 
        predictedPrice: predictionResult.tomorrowPrediction.toString(),
        confidence: predictionResult.confidence,
        reasoning: predictionResult.reasoning,
        technicalIndicators: predictionResult.technicalIndicators,
        validUntil: validUntilTomorrow
      });

      return {
        today: todayPrediction,
        tomorrow: tomorrowPrediction
      };

    } catch (error) {
      console.error(`Failed to create predictions for stock ${stockId}:`, error);
      throw error;
    }
  }
}

export const predictionService = new PredictionService();