import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Register from './pages/Register'   // <-- TAMBAHKAN INI

import useLocalStorage from './hooks/useLocalStorage'
import defaultProducts from './data/products'

export default function App(){
  const [cart, setCart] = useLocalStorage('cart_v1', [])
  const [storedProducts] = useLocalStorage('products_v1', null)
  const products = storedProducts || defaultProducts

  const [loggedUser, setLoggedUser] = React.useState(() => {
    const saved = localStorage.getItem('loggedUser')
    return saved ? JSON.parse(saved) : null
  })

  function handleAdd(product){
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id)
      if(exists) return prev.map(p => p.id === product.id ? {...p, qty: p.qty + 1} : p)
      return [{id: product.id, name: product.name, price: product.price, img: product.img, qty:1}, ...prev]
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar loggedUser={loggedUser} setLoggedUser={setLoggedUser} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products onAdd={handleAdd} />} />
          <Route path="/products/:id" element={<ProductDetail onAdd={handleAdd} />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />

          {/* Admin hanya bisa dibuka jika role = admin */}
          <Route path="/admin" element={loggedUser?.role === 'admin' ? <Admin /> : <Login setLoggedUser={setLoggedUser}/>} />

          {/* Login */}
          <Route path="/login" element={<Login setLoggedUser={setLoggedUser} />} />

          {/* REGISTER – WAJIB ditambahkan */}
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
