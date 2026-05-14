import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "iPhone 15", price: 1200 },
    { id: 2, name: "Samsung S24", price: 1100 },
    { id: 3, name: "MacBook", price: 1500 },
    { id: 4, name: "AirPods", price: 300 },
    { id: 5, name: "Apple Watch", price: 500 },
    { id: 6, name: "Gaming PC", price: 2000 },
  ];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>Mini Products App</h1>

      <button onClick={() => setPage("home")}>Главная</button>
      <button onClick={() => setPage("products")}>Товары</button>
      <button onClick={() => setPage("about")}>О проекте</button>

      <hr />

      {page === "home" && (
        <div>
          <h2>Главная</h2>
          <p>Простое приложение с товарами</p>
        </div>
      )}

      {page === "about" && (
        <div>
          <h2>О проекте</h2>
          <p>thank for attention rashid</p>
        </div>
      )}

      {page === "products" && (
        <div>
          <h2>Товары</h2>

          <input
            placeholder="Поиск"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filtered.map((item) => (
            <div key={item.id} style={{ marginTop: 10 }}>
              <p>{item.name}</p>
              <p>{item.price}$</p>
              <button>Подробнее</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}