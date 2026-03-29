import ProductCard from "./ProductCard";

export default function ProductsSection({ products, addToCart }) {
  return (
    <section className="pb-16 md:pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  );
}