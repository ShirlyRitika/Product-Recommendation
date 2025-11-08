import { useState } from "react";
import ProductList from "./components/ProductList";
import Form from './components/Form'
import { products } from "./data/products";
import type{ Product } from "./data/products";
export default function App() {
  const [recommended, setRecommended] = useState<Product[]>([]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Product Recommendation System</h2>

      <Form onRecommend={setRecommended} />

      <ProductList products={products} title="All Products" />

      {recommended.length > 0 && (
        <ProductList products={recommended} title="Recommended For You" />
      )}
    </div>
  );
}
