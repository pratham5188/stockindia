import { TrendingUp, TrendingDown, Heart, MoreVertical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface StockCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  prediction?: {
    today: number;
    tomorrow: number;
    confidence: number;
  };
  isWatchlisted?: boolean;
  onToggleWatchlist?: () => void;
}

export default function StockCard({
  symbol,
  name,
  price,
  change,
  changePercent,
  volume,
  prediction,
  isWatchlisted = false,
  onToggleWatchlist
}: StockCardProps) {
  const isPositive = change >= 0;
  
  const handleToggleWatchlist = () => {
    onToggleWatchlist?.();
    console.log(`${isWatchlisted ? 'Removed from' : 'Added to'} watchlist: ${symbol}`);
  };

  return (
    <Card className="hover-elevate group transition-all duration-200">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-mono font-bold text-lg" data-testid={`text-symbol-${symbol}`}>
                {symbol}
              </h3>
              <Badge variant="outline" className="text-xs">NSE</Badge>
            </div>
            <p className="text-sm text-muted-foreground truncate" data-testid={`text-name-${symbol}`}>
              {name}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={handleToggleWatchlist}
              data-testid={`button-watchlist-${symbol}`}
              className="hover-elevate"
            >
              <Heart className={`h-4 w-4 ${isWatchlisted ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button size="icon" variant="ghost" data-testid={`button-menu-${symbol}`}>
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-mono font-bold" data-testid={`text-price-${symbol}`}>
              ₹{price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
            <div className={`flex items-center gap-1 ${isPositive ? 'text-chart-2' : 'text-destructive'}`}>
              {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span className="font-mono font-semibold" data-testid={`text-change-${symbol}`}>
                {isPositive ? '+' : ''}{change.toFixed(2)}
              </span>
              <span className="text-sm" data-testid={`text-change-percent-${symbol}`}>
                ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>

          {prediction && (
            <div className="bg-muted/30 rounded-md p-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Today's Prediction:</span>
                <span className="font-mono font-semibold text-chart-1" data-testid={`text-prediction-today-${symbol}`}>
                  ₹{prediction.today.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Tomorrow's Prediction:</span>
                <span className="font-mono font-semibold text-chart-3" data-testid={`text-prediction-tomorrow-${symbol}`}>
                  ₹{prediction.tomorrow.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Confidence:</span>
                <Badge variant="secondary" data-testid={`badge-confidence-${symbol}`}>
                  {prediction.confidence}%
                </Badge>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
            <span>Volume:</span>
            <span className="font-mono" data-testid={`text-volume-${symbol}`}>
              {(volume / 1000000).toFixed(2)}M
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}