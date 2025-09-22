import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MarketIndex {
  id: string;
  name: string;
  symbol: string;
  value: string;
  change: string;
  changePercent: string;
  timestamp: string;
}

interface MarketIndicesProps {
  indices: MarketIndex[];
}

export default function MarketIndices({ indices }: MarketIndicesProps) {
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
          {indices.map((index) => {
            const value = parseFloat(index.value);
            const change = parseFloat(index.change);
            const changePercent = parseFloat(index.changePercent);
            const isPositive = change >= 0;
            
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
                    {value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-chart-2' : 'text-destructive'}`}>
                    {isPositive ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span className="font-mono" data-testid={`text-index-change-${index.symbol}`}>
                      {isPositive ? '+' : ''}{change.toFixed(2)}
                    </span>
                    <span data-testid={`text-index-percent-${index.symbol}`}>
                      ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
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