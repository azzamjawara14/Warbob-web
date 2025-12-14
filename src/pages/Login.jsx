import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import users from '../data/users'

export default function Login({ setLoggedUser }) {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    const userFound = users.find(
      (u) => u.username === form.username && u.password === form.password
    )

    if (userFound) {
      setLoggedUser(userFound)
      navigate('/')
    } else {
      setError('Username atau password salah')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#3e2723] via-[#5d4037] to-[#8d6e63] px-4">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8">

        {/* BRAND */}
        <h2 className="text-3xl font-extrabold text-center text-[#3e2723] mb-1">
          Warbob
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Login pelanggan / admin
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          {error && (
            <p className="text-red-600 text-sm text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700 transition"
          >
            Login
          </button>
        </form>

        {/* REGISTER */}
        <p className="mt-6 text-center text-sm text-gray-700">
          Belum punya akun?
          <span
            onClick={() => navigate('/register')}
            className="text-orange-600 font-semibold cursor-pointer ml-1 hover:underline"
          >
            Daftar di sini
          </span>
        </p>

      </div>
    </main>
  )
}
