import React from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import defaultProducts from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Products({onAdd}) {
  const [storedProducts] = useLocalStorage('products_v1', null)
  const products = storedProducts || defaultProducts

  return (
    <main className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Menu Kami</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </main>
  )
}
