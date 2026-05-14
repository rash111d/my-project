import { useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "iPhone 15", price: 1200, category: "Phone" },
    { id: 2, name: "Samsung S24", price: 1100, category: "Phone" },
    { id: 3, name: "MacBook Air", price: 1500, category: "Laptop" },
    { id: 4, name: "Asus ROG", price: 1800, category: "Laptop" },
    { id: 5, name: "AirPods", price: 300, category: "Accessories" },
    { id: 6, name: "Apple Watch", price: 500, category: "Watch" },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Товары</h1>

      <input
        type="text"
        placeholder="Поиск товара..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="products">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}