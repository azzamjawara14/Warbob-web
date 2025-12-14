import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import users from '../data/users'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })

  const handleRegister = (e) => {
    e.preventDefault()

    const exist = users.find(u => u.username === form.username)
    if (exist) return alert("Username sudah digunakan!")

    users.push(form)
    alert("Berhasil membuat akun!")
    navigate('/login')
  }

  return (
    <div style={{ marginTop: "50px", textAlign: "center" }}>
      <h2>Daftar Akun</h2>

      <form onSubmit={handleRegister}
        style={{ width: "300px", margin: "20px auto", textAlign: "left" }}
      >
        <input
          type="text"
          placeholder="username"
          className="input"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="password"
          className="input"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="btn">Daftar</button>

        <p onClick={() => navigate('/login')}
          style={{ color: "blue", cursor: "pointer", marginTop: "10px", textAlign: "center" }}>
          Sudah punya akun? Login
        </p>
      </form>
    </div>
  )
}
