import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api, queryKeys } from "@/lib/api";

interface StockSearchProps {
  onStockSelect?: (stock: { symbol: string; name: string; exchange: string }) => void;
}

export default function StockSearch({ onStockSelect }: StockSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  // Use React Query to search stocks
  const { data: searchResults = [], isLoading } = useQuery({
    queryKey: queryKeys.stockSearch(searchTerm),
    queryFn: () => api.searchStocks(searchTerm),
    enabled: searchTerm.length > 0,
    staleTime: 30000, // 30 seconds
  });

  const handleStockSelect = (stock: { symbol: string; name: string; exchange: string }) => {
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
            {isLoading ? (
              <div className="p-4 text-center text-muted-foreground">
                Searching...
              </div>
            ) : searchResults.length > 0 ? (
              searchResults.map((stock) => (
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
                    {stock.sector && (
                      <span className="text-xs text-muted-foreground">{stock.sector}</span>
                    )}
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