import { useState } from "react";

type Product = {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
};

function App() {

  const [products] = useState<Product[]>([
    { id: 1, sku: "LAP-001", name: "Laptop", price: 12000, stock: 5 },
    { id: 2, sku: "MOU-002", name: "Mouse", price: 350, stock: 20 },
    { id: 3, sku: "TEC-003", name: "Teclado", price: 800, stock: 12 },
  ]);

  return (
    <>
      <h1>Inventario</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name} — ${p.price} (stock: {p.stock})</li>
        ))}
      </ul>
    </>
  );
}

export default App;
