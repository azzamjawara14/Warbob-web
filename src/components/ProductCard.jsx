import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({product, onAdd}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 border hover:shadow-lg transition-all">
      
      {/* FRAME GAMBAR DIPERBESAR */}
      <div className="w-full h-60 rounded-lg overflow-hidden mb-3">
        <img 
          src={product.img} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{product.desc}</p>

      <p className="font-bold text-lg mb-3">Rp {product.price.toLocaleString("id-ID")}</p>

      <div className="flex gap-2">
        <button 
          onClick={() => onAdd(product)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition"
        >
          Tambah
        </button>

        <Link 
          to={`/products/${product.id}`} 
          className="border px-4 py-2 rounded hover:bg-gray-100 transition"
        >
          Detail
        </Link>
      </div>

    </div>
  )
}
