import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Mock data for Indian market indices //todo: remove mock functionality
const MARKET_INDICES = [
  {
    name: "NIFTY 50",
    value: 19674.25,
    change: 156.80,
    changePercent: 0.80,
    symbol: "NIFTY"
  },
  {
    name: "SENSEX",
    value: 65953.48,
    change: 523.75,
    changePercent: 0.80,
    symbol: "SENSEX"
  },
  {
    name: "BANK NIFTY",
    value: 44892.35,
    change: -234.60,
    changePercent: -0.52,
    symbol: "BANKNIFTY"
  },
  {
    name: "NIFTY IT",
    value: 29456.80,
    change: 298.45,
    changePercent: 1.02,
    symbol: "CNXIT"
  }
];

export default function MarketIndices() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Market Indices
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {MARKET_INDICES.map((index) => {
            const isPositive = index.change >= 0;
            return (
              <div
                key={index.symbol}
                className="p-3 rounded-md bg-muted/30 hover-elevate transition-all duration-200"
                data-testid={`card-index-${index.symbol}`}
              >
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm" data-testid={`text-index-name-${index.symbol}`}>
                    {index.name}
                  </h4>
                  <div className="font-mono text-lg font-bold" data-testid={`text-index-value-${index.symbol}`}>
                    {index.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-chart-2' : 'text-destructive'}`}>
                    {isPositive ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span className="font-mono" data-testid={`text-index-change-${index.symbol}`}>
                      {isPositive ? '+' : ''}{index.change.toFixed(2)}
                    </span>
                    <span data-testid={`text-index-percent-${index.symbol}`}>
                      ({isPositive ? '+' : ''}{index.changePercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}