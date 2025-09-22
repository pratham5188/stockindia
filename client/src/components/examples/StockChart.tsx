import StockChart from '../StockChart';

export default function StockChartExample() {
  return (
    <div className="p-6">
      <StockChart 
        symbol="RELIANCE" 
        onTimeframeChange={(tf) => console.log('Timeframe changed:', tf)}
      />
    </div>
  );
}