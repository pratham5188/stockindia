import StockSearch from '../StockSearch';

export default function StockSearchExample() {
  return (
    <div className="p-6 space-y-4">
      <h3 className="text-lg font-semibold">Stock Search Component</h3>
      <StockSearch onStockSelect={(stock) => console.log('Selected:', stock)} />
    </div>
  );
}