import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Menu() {
  const [products] = useLocalStorage("products_v1", []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Menu</h1>

      {products.length === 0 && (
        <p className="text-gray-600">Belum ada menu. Silakan tambah menu di halaman Admin.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white shadow p-4 rounded">
            <img src={p.img} className="h-32 w-full object-cover rounded mb-3" />
            <h3 className="font-bold">{p.name}</h3>
            <p className="text-gray-700">Rp {p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
