import ProductList from "../components/ProductList";
import type { Product } from "../types/Product";

interface HomeProps {
  addToCart: (product: Product) => void;
}

export default function Home({ addToCart }: HomeProps) {
  return (
    <div style={{ padding: 40 }}>
      <h2>Trang chủ</h2>
      <ProductList onAdd={addToCart} />
    </div>
  );
}
