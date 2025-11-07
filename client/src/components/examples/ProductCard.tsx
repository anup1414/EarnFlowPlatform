import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="p-6 bg-background max-w-sm">
      <ProductCard
        title="Premium AI Content Generator Tool"
        originalPrice={15000}
        discountedPrice={250}
        resaleMin={500}
        resaleMax={1000}
        category="AI Tools"
      />
    </div>
  );
}
