import { useState } from "react";
import { Search, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Mock data for Indian stock companies //todo: remove mock functionality
const INDIAN_STOCKS = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", exchange: "NSE" },
  { symbol: "TCS", name: "Tata Consultancy Services Ltd", exchange: "NSE" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", exchange: "NSE" },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd", exchange: "NSE" },
  { symbol: "INFY", name: "Infosys Ltd", exchange: "NSE" },
  { symbol: "ITC", name: "ITC Ltd", exchange: "NSE" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever Ltd", exchange: "NSE" },
  { symbol: "LT", name: "Larsen & Toubro Ltd", exchange: "NSE" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance Ltd", exchange: "NSE" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", exchange: "NSE" },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd", exchange: "NSE" },
  { symbol: "MARUTI", name: "Maruti Suzuki India Ltd", exchange: "NSE" },
  { symbol: "WIPRO", name: "Wipro Ltd", exchange: "NSE" },
  { symbol: "ADANIGREEN", name: "Adani Green Energy Ltd", exchange: "NSE" },
  { symbol: "HCLTECH", name: "HCL Technologies Ltd", exchange: "NSE" }
];

interface StockSearchProps {
  onStockSelect?: (stock: { symbol: string; name: string; exchange: string }) => void;
}

export default function StockSearch({ onStockSelect }: StockSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const filteredStocks = INDIAN_STOCKS.filter(stock =>
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 8);

  const handleStockSelect = (stock: typeof INDIAN_STOCKS[0]) => {
    setSearchTerm(stock.symbol);
    setShowSuggestions(false);
    onStockSelect?.(stock);
    console.log('Stock selected:', stock.symbol);
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          data-testid="input-stock-search"
          type="text"
          placeholder="Search Indian stocks (NSE/BSE)..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className="pl-10 pr-4"
        />
      </div>

      {showSuggestions && searchTerm && (
        <Card className="absolute z-50 w-full mt-1 max-h-80 overflow-y-auto">
          <div className="p-2">
            {filteredStocks.length > 0 ? (
              filteredStocks.map((stock) => (
                <Button
                  key={stock.symbol}
                  variant="ghost"
                  className="w-full justify-start p-3 h-auto hover-elevate"
                  onClick={() => handleStockSelect(stock)}
                  data-testid={`button-stock-${stock.symbol}`}
                >
                  <div className="flex flex-col items-start">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-chart-2" />
                      <span className="font-mono font-semibold">{stock.symbol}</span>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {stock.exchange}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground mt-1">{stock.name}</span>
                  </div>
                </Button>
              ))
            ) : (
              <div className="p-4 text-center text-muted-foreground">
                No stocks found matching "{searchTerm}"
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}