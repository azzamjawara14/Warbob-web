import React, { useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

export default function Admin(){
  const [products, setProducts] = useLocalStorage('products_v1', null)

  const [form, setForm] = useState({
    id: null,
    name:'',
    price:'',
    img:'',
    desc:''
  })

  useEffect(()=>{
    if(products === null){
      import('../data/products').then(mod => setProducts(mod.default))
    }
  }, [])

  function handleSubmit(e){
    e.preventDefault()

    // EDIT MODE
    if(form.id){
      setProducts(prev =>
        prev.map(p =>
          p.id === form.id
            ? {
                ...p,
                name: form.name,
                price: Number(form.price),
                img: form.img || p.img,
                desc: form.desc
              }
            : p
        )
      )
    }
    // ADD MODE
    else {
      const id = 'p' + Date.now()
      const p = {
        id,
        name: form.name,
        price: Number(form.price),
        img: form.img || 'https://via.placeholder.com/400x300',
        desc: form.desc
      }
      setProducts(prev => [p, ...(prev || [])])
    }

    resetForm()
  }

  function resetForm(){
    setForm({ id:null, name:'', price:'', img:'', desc:'' })
  }

  function editProduct(p){
    setForm({
      id: p.id,
      name: p.name,
      price: p.price,
      img: p.img,
      desc: p.desc
    })
  }

  function remove(id){
    if(confirm('Hapus produk ini?')){
      setProducts(prev => prev.filter(x => x.id !== id))
    }
  }

  return (
    <main className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Admin – Kelola Produk</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            required
            value={form.name}
            onChange={e=>setForm({...form,name:e.target.value})}
            placeholder="Nama produk"
            className="border p-2 rounded"
          />
          <input
            required
            value={form.price}
            onChange={e=>setForm({...form,price:e.target.value})}
            placeholder="Harga"
            className="border p-2 rounded"
          />
          <input
            value={form.img}
            onChange={e=>setForm({...form,img:e.target.value})}
            placeholder="URL gambar (opsional)"
            className="border p-2 rounded col-span-2"
          />
          <textarea
            value={form.desc}
            onChange={e=>setForm({...form,desc:e.target.value})}
            placeholder="Deskripsi"
            className="border p-2 rounded col-span-2"
          />
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="submit"
            className={`px-4 py-2 rounded text-white ${
              form.id ? 'bg-blue-600' : 'bg-green-600'
            }`}
          >
            {form.id ? 'Simpan Perubahan' : 'Tambah Produk'}
          </button>

          {form.id && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {/* LIST PRODUK */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(products || []).map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-600">Rp {p.price}</div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={()=>editProduct(p)}
                className="text-blue-600"
              >
                Edit
              </button>
              <button
                onClick={()=>remove(p.id)}
                className="text-red-600"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
