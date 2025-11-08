import type { Product } from "../data/products";

interface Props {
  products: Product[];
  title: string;
}

export default function ProductList({ products, title }: Props) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
}
