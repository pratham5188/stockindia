import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import StockSearch from "./StockSearch";
import StockCard from "./StockCard";
import MarketIndices from "./MarketIndices";
import StockChart from "./StockChart";
import Watchlist from "./Watchlist";
import ThemeToggle from "./ThemeToggle";
import { api, queryKeys } from "@/lib/api";

export default function Dashboard() {
  const [selectedStock, setSelectedStock] = useState("RELIANCE");
  const [watchlistedStocks, setWatchlistedStocks] = useState<Set<string>>(
    new Set(["RELIANCE", "TCS"])
  );

  // Fetch dashboard data using React Query
  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: api.getDashboardData,
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000, // Consider data stale after 30 seconds
  });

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading market data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Failed to load market data</p>
          <p className="text-sm text-muted-foreground">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  const featuredStocks = dashboardData?.featuredStocks || [];
  const marketIndices = dashboardData?.marketIndices || [];
  const marketStatus = dashboardData?.marketStatus;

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
        <MarketIndices indices={marketIndices} />

        {/* Main Grid Layout */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Featured Stocks */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Featured Stocks</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {featuredStocks.map((stock) => (
                  <StockCard
                    key={stock.symbol}
                    symbol={stock.symbol}
                    name={stock.name}
                    price={stock.latestPrice ? parseFloat(stock.latestPrice.price) : 0}
                    change={stock.latestPrice ? parseFloat(stock.latestPrice.change) : 0}
                    changePercent={stock.latestPrice ? parseFloat(stock.latestPrice.changePercent) : 0}
                    volume={stock.latestPrice?.volume || 0}
                    prediction={stock.predictions?.today || stock.predictions?.tomorrow ? {
                      today: stock.predictions.today ? parseFloat(stock.predictions.today.predictedPrice) : 0,
                      tomorrow: stock.predictions.tomorrow ? parseFloat(stock.predictions.tomorrow.predictedPrice) : 0,
                      confidence: stock.predictions.today?.confidence || stock.predictions.tomorrow?.confidence || 0
                    } : undefined}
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
                  <span className="text-chart-2 font-semibold">{marketStatus?.nse || 'Open'}</span>
                </div>
                <div className="flex justify-between">
                  <span>BSE:</span>
                  <span className="text-chart-2 font-semibold">{marketStatus?.bse || 'Open'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Updated:</span>
                  <span className="text-muted-foreground">
                    {marketStatus?.lastUpdated 
                      ? new Date(marketStatus.lastUpdated).toLocaleTimeString() 
                      : '2 mins ago'
                    }
                  </span>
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