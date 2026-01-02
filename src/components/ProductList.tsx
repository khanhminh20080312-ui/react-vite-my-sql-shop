import type { Product } from "../types/Product";

const products: Product[] = [
  { id: 1, name: "Áo thun", price: 400000 },
  { id: 2, name: "Quần jean", price: 10000000 },
  { id: 3, name: "Giày sneaker", price: 20000000 },
];

interface Props {
  onAdd: (product: Product) => void;
}

export default function ProductList({ onAdd }: Props) {
  return (
    <div>
      <h3>Shop quan ao Basic</h3>

      {products.map((p) => (
        <div key={p.id}>
          <p>{p.name}</p>
          <p>{p.price.toLocaleString()} đ</p>
          <button onClick={() => onAdd(p)}>
            Thêm vào giỏ
          </button>
        </div>
      ))}
    </div>
  );
}