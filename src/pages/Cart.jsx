import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Cart() {
  const [cart, setCart] = useLocalStorage("cart_v1", []);

  function updateQty(id, delta) {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: Math.max(1, (item.qty || 1) + delta) }
          : item
      )
    );
  }

  function removeItem(id) {
    setCart(prev => prev.filter(i => i.id !== id));
  }

  const total = cart.reduce(
    (sum, i) => sum + i.price * (i.qty || 1),
    0
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 to-rose-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-extrabold mb-6 text-gray-800">
          🛒 Keranjang Kamu
        </h1>

        {cart.length === 0 && (
          <div className="bg-white rounded-2xl shadow p-10 text-center text-gray-600">
            Keranjang masih kosong 🍽️
          </div>
        )}

        {cart.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* LIST ITEM */}
            <div className="md:col-span-2 space-y-4">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-white rounded-2xl shadow p-4 hover:scale-[1.01] transition"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-gray-500 text-sm">
                      Rp {item.price.toLocaleString()}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-8 h-8 rounded-full border hover:bg-gray-100"
                      >
                        −
                      </button>

                      <span className="font-semibold">
                        {item.qty || 1}
                      </span>

                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-8 h-8 rounded-full border hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-orange-600">
                      Rp {(item.price * (item.qty || 1)).toLocaleString()}
                    </p>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 text-sm hover:underline mt-2"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* SUMMARY */}
            <div className="bg-white rounded-2xl shadow p-6 h-fit sticky top-24">
              <h2 className="text-xl font-bold mb-4">Ringkasan Pesanan</h2>

              <div className="flex justify-between text-gray-600 mb-2">
                <span>Total Item</span>
                <span>{cart.length}</span>
              </div>

              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span className="text-orange-600">
                  Rp {total.toLocaleString()}
                </span>
              </div>

              <a
                href={`https://wa.me/6281234567890?text=Halo%20Warbob,%20saya%20ingin%20pesan:%0A${cart
                  .map(
                    i =>
                      `- ${i.name} x${i.qty || 1} = Rp ${(i.price * (i.qty || 1)).toLocaleString()}`
                  )
                  .join("%0A")}%0ATotal:%20Rp%20${total.toLocaleString()}`}
                target="_blank"
                className="block text-center bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
              >
                Pesan via WhatsApp
              </a>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}
