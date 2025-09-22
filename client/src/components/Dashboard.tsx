import { useState } from "react";
import StockSearch from "./StockSearch";
import StockCard from "./StockCard";
import MarketIndices from "./MarketIndices";
import StockChart from "./StockChart";
import Watchlist from "./Watchlist";
import ThemeToggle from "./ThemeToggle";

// Mock featured stocks data //todo: remove mock functionality
const FEATURED_STOCKS = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    price: 2847.65,
    change: 23.45,
    changePercent: 0.83,
    volume: 12500000,
    prediction: { today: 2865.20, tomorrow: 2889.75, confidence: 78 }
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services Ltd",
    price: 3567.40,
    change: -45.80,
    changePercent: -1.27,
    volume: 8750000,
    prediction: { today: 3545.60, tomorrow: 3578.90, confidence: 72 }
  },
  {
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    price: 1643.25,
    change: 12.35,
    changePercent: 0.76,
    volume: 15200000,
    prediction: { today: 1655.80, tomorrow: 1671.45, confidence: 85 }
  },
  {
    symbol: "ICICIBANK",
    name: "ICICI Bank Ltd",
    price: 967.30,
    change: -8.45,
    changePercent: -0.87,
    volume: 18900000,
    prediction: { today: 961.20, tomorrow: 972.80, confidence: 69 }
  },
  {
    symbol: "INFY",
    name: "Infosys Ltd",
    price: 1456.80,
    change: 18.25,
    changePercent: 1.27,
    volume: 9200000,
    prediction: { today: 1467.50, tomorrow: 1485.30, confidence: 76 }
  },
  {
    symbol: "ITC",
    name: "ITC Ltd",
    price: 432.15,
    change: 5.60,
    changePercent: 1.31,
    volume: 22100000,
    prediction: { today: 435.20, tomorrow: 441.75, confidence: 82 }
  }
];

export default function Dashboard() {
  const [selectedStock, setSelectedStock] = useState("RELIANCE");
  const [watchlistedStocks, setWatchlistedStocks] = useState<Set<string>>(
    new Set(["RELIANCE", "TCS"])
  );

  const handleStockSelect = (stock: { symbol: string; name: string; exchange: string }) => {
    setSelectedStock(stock.symbol);
    console.log('Selected stock for chart:', stock.symbol);
  };

  const handleToggleWatchlist = (symbol: string) => {
    setWatchlistedStocks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(symbol)) {
        newSet.delete(symbol);
      } else {
        newSet.add(symbol);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-primary">StockPredict</h1>
            <p className="hidden md:block text-sm text-muted-foreground">
              AI-Powered Indian Stock Market Predictions
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <StockSearch onStockSelect={handleStockSelect} />
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Mobile Search */}
        <div className="md:hidden">
          <StockSearch onStockSelect={handleStockSelect} />
        </div>

        {/* Market Indices */}
        <MarketIndices />

        {/* Main Grid Layout */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Featured Stocks */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Featured Stocks</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {FEATURED_STOCKS.map((stock) => (
                  <StockCard
                    key={stock.symbol}
                    symbol={stock.symbol}
                    name={stock.name}
                    price={stock.price}
                    change={stock.change}
                    changePercent={stock.changePercent}
                    volume={stock.volume}
                    prediction={stock.prediction}
                    isWatchlisted={watchlistedStocks.has(stock.symbol)}
                    onToggleWatchlist={() => handleToggleWatchlist(stock.symbol)}
                  />
                ))}
              </div>
            </div>
            
            {/* Stock Chart */}
            <StockChart 
              symbol={selectedStock} 
              onTimeframeChange={(tf) => console.log('Timeframe changed:', tf)}
            />
          </div>

          {/* Right Column - Watchlist */}
          <div className="space-y-6">
            <Watchlist />
            
            {/* Market Status */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Market Status</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>NSE:</span>
                  <span className="text-chart-2 font-semibold">Open</span>
                </div>
                <div className="flex justify-between">
                  <span>BSE:</span>
                  <span className="text-chart-2 font-semibold">Open</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Updated:</span>
                  <span className="text-muted-foreground">2 mins ago</span>
                </div>
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-primary/10 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-primary">🤖 AI Market Insights</h3>
              <div className="space-y-2 text-sm">
                <p>• Banking sector showing strong momentum</p>
                <p>• IT stocks may see consolidation</p>
                <p>• Energy sector outperforming expectations</p>
                <p>• Overall market sentiment: <strong>Bullish</strong></p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}