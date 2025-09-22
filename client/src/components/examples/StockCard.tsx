import StockCard from '../StockCard';

export default function StockCardExample() {
  return (
    <div className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <StockCard
        symbol="RELIANCE"
        name="Reliance Industries Ltd"
        price={2847.65}
        change={23.45}
        changePercent={0.83}
        volume={12500000}
        prediction={{
          today: 2865.20,
          tomorrow: 2889.75,
          confidence: 78
        }}
        isWatchlisted={true}
        onToggleWatchlist={() => console.log('Watchlist toggled')}
      />
      <StockCard
        symbol="TCS"
        name="Tata Consultancy Services Ltd"
        price={3567.40}
        change={-45.80}
        changePercent={-1.27}
        volume={8750000}
        prediction={{
          today: 3545.60,
          tomorrow: 3578.90,
          confidence: 72
        }}
        isWatchlisted={false}
        onToggleWatchlist={() => console.log('Watchlist toggled')}
      />
      <StockCard
        symbol="HDFCBANK"
        name="HDFC Bank Ltd"
        price={1643.25}
        change={12.35}
        changePercent={0.76}
        volume={15200000}
        prediction={{
          today: 1655.80,
          tomorrow: 1671.45,
          confidence: 85
        }}
        isWatchlisted={false}
        onToggleWatchlist={() => console.log('Watchlist toggled')}
      />
    </div>
  );
}