export default function ProductCard({ product }) {
  return (
    <div className="card">
      <h2>{product.name}</h2>
      <p>Цена: ${product.price}</p>
      <p>Категория: {product.category}</p>

      <button>Подробнее</button>
    </div>
  );
}