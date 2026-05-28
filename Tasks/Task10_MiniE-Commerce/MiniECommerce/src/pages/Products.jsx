import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";

function Products() {
  const products = getProducts();

  return (
    <div>
      <h2>Products</h2>

      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export default Products;