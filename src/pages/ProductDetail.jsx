import React from 'react'
import { useParams } from 'react-router-dom'
import products from '../data/products'
import { formatIDR } from '../utils/format'

export default function ProductDetail({onAdd}){
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  if(!product) return <div className="container p-6">Produk tidak ditemukan</div>

  return (
    <main className="container mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-6 bg-white p-6 rounded shadow">
        <img src={product.img} alt={product.name} className="w-full h-72 object-cover rounded" />
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.desc}</p>
          <div className="mb-4 text-xl font-bold">Rp {formatIDR(product.price)}</div>
          <button onClick={() => onAdd(product)} className="px-4 py-2 bg-green-600 text-white rounded">Tambah ke Keranjang</button>
        </div>
      </div>
    </main>
  )
}
