import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, BarChart3 } from "lucide-react";

interface StockChartProps {
  symbol: string;
  timeframe?: string;
  onTimeframeChange?: (timeframe: string) => void;
}

export default function StockChart({ 
  symbol, 
  timeframe = "1D",
  onTimeframeChange 
}: StockChartProps) {
  const timeframes = ["1D", "5D", "1M", "3M", "6M", "1Y"];
  
  // Mock chart data points //todo: remove mock functionality
  const chartData = Array.from({ length: 100 }, (_, i) => ({
    x: i,
    y: 2800 + Math.sin(i * 0.1) * 50 + Math.random() * 30
  }));

  const handleTimeframeChange = (tf: string) => {
    onTimeframeChange?.(tf);
    console.log(`Timeframe changed to: ${tf}`);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            {symbol} Price Chart
          </CardTitle>
          <div className="flex gap-1">
            {timeframes.map((tf) => (
              <Button
                key={tf}
                size="sm"
                variant={timeframe === tf ? "default" : "outline"}
                onClick={() => handleTimeframeChange(tf)}
                data-testid={`button-timeframe-${tf}`}
                className="text-xs"
              >
                {tf}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Mock SVG Chart //todo: remove mock functionality */}
          <div className="w-full h-64 bg-muted/20 rounded-md relative overflow-hidden" data-testid="chart-container">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              {/* Grid lines */}
              <defs>
                <pattern id="grid" width="40" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.2"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Price line */}
              <polyline
                fill="none"
                stroke="hsl(var(--chart-1))"
                strokeWidth="2"
                points={chartData.map((point, i) => 
                  `${(i / chartData.length) * 400},${200 - ((point.y - 2750) / 100) * 200}`
                ).join(' ')}
              />
              
              {/* Prediction area */}
              <polyline
                fill="none"
                stroke="hsl(var(--chart-3))"
                strokeWidth="2"
                strokeDasharray="5,5"
                points="320,80 340,75 360,72 380,70 400,68"
              />
            </svg>
            
            {/* Chart Legend */}
            <div className="absolute top-4 left-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-chart-1"></div>
                <span className="text-xs text-muted-foreground">Current Price</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-chart-3 border-dashed"></div>
                <span className="text-xs text-muted-foreground">AI Prediction</span>
              </div>
            </div>
          </div>
          
          {/* Technical Indicators */}
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="outline" className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-chart-2" />
              RSI: 67.8
            </Badge>
            <Badge variant="outline">
              MACD: Bullish
            </Badge>
            <Badge variant="outline">
              MA(50): ₹2,832
            </Badge>
            <Badge variant="outline">
              Volume: High
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}