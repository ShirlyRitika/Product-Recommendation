import { useState } from "react";
import axios from "axios";
import type { Product } from "../data/products";

interface Props {
  onRecommend: (products: Product[]) => void;
}

export default function RecommendationForm({ onRecommend }: Props) {
  const [query, setQuery] = useState("");

  const handleRecommend = async () => {
    try {
      const res = await axios.post("http://localhost:5000/recommend", {
        userQuery: query,
      });
      onRecommend(res.data.recommendations);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. I want a phone under $500"
        style={{ padding: "8px", width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleRecommend} style={{ padding: "8px" }}>
        Recommend
      </button>
    </div>
  );
}
