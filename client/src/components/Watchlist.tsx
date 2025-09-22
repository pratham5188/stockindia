import { useState } from "react";
import { Star, TrendingUp, TrendingDown, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface WatchlistStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

// Mock watchlist data //todo: remove mock functionality
const INITIAL_WATCHLIST: WatchlistStock[] = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    price: 2847.65,
    change: 23.45,
    changePercent: 0.83
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services Ltd",
    price: 3567.40,
    change: -45.80,
    changePercent: -1.27
  },
  {
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    price: 1643.25,
    change: 12.35,
    changePercent: 0.76
  }
];

export default function Watchlist() {
  const [watchlistStocks, setWatchlistStocks] = useState<WatchlistStock[]>(INITIAL_WATCHLIST);

  const removeFromWatchlist = (symbol: string) => {
    setWatchlistStocks(prev => prev.filter(stock => stock.symbol !== symbol));
    console.log(`Removed ${symbol} from watchlist`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="h-5 w-5 text-primary" />
          My Watchlist
          <Badge variant="secondary" data-testid="badge-watchlist-count">
            {watchlistStocks.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {watchlistStocks.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Your watchlist is empty</p>
            <p className="text-sm">Search and add stocks to track them here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {watchlistStocks.map((stock) => {
              const isPositive = stock.change >= 0;
              return (
                <div
                  key={stock.symbol}
                  className="flex items-center justify-between p-3 rounded-md bg-muted/30 hover-elevate transition-all duration-200"
                  data-testid={`watchlist-item-${stock.symbol}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-semibold" data-testid={`text-watchlist-symbol-${stock.symbol}`}>
                        {stock.symbol}
                      </span>
                      <Badge variant="outline" className="text-xs">NSE</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {stock.name}
                    </p>
                  </div>
                  
                  <div className="text-right mr-3">
                    <div className="font-mono font-semibold" data-testid={`text-watchlist-price-${stock.symbol}`}>
                      ₹{stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-chart-2' : 'text-destructive'}`}>
                      {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      <span className="font-mono" data-testid={`text-watchlist-change-${stock.symbol}`}>
                        {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                      </span>
                    </div>
                  </div>
                  
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeFromWatchlist(stock.symbol)}
                    data-testid={`button-remove-watchlist-${stock.symbol}`}
                    className="hover-elevate"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}