import React from 'react'

export default function Home(){
  return (
    <main className="container mx-auto p-6">

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-10 mb-10 shadow-xl">
        <h1 className="text-4xl font-extrabold mb-3 drop-shadow">
          Selamat Datang di UsahaKecil
        </h1>
        <p className="text-lg opacity-90">
          Kami menyediakan makanan & minuman berkualitas dengan harga terjangkau.
        </p>
      </section>

      {/* INFO BOX */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-2xl hover:-translate-y-1 transition-all">
          <h2 className="font-bold text-xl mb-2 text-gray-800">Jam Operasional</h2>
          <p className="text-gray-600 text-lg">08:00 - 20:00</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-2xl hover:-translate-y-1 transition-all">
          <h2 className="font-bold text-xl mb-2 text-gray-800">Lokasi</h2>
          <p className="text-gray-600 text-lg">Depan Alfamart</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-2xl hover:-translate-y-1 transition-all">
          <h2 className="font-bold text-xl mb-2 text-gray-800">Kontak</h2>
          <p className="text-gray-600 text-lg">+62 812-3456-7890</p>
        </div>

      </section>

    </main>
  )
}
