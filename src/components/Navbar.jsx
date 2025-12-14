import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function Navbar({ loggedUser, setLoggedUser }) {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('loggedUser')
    setLoggedUser(null)
    navigate('/')
  }

  const activeClass =
    "text-orange-600 font-semibold border-b-2 border-orange-600"
  const normalClass =
    "hover:text-orange-600 transition"

  return (
    <header className="bg-white shadow sticky top-0 z-30">
      <div className="container mx-auto flex items-center justify-between px-6 py-5">

        {/* BRAND */}
        <NavLink
          to="/"
          className="font-extrabold text-2xl tracking-wide"
        >
          Warbob
        </NavLink>

        {/* NAV */}
        <nav className="flex items-center space-x-6 text-lg">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? activeClass : normalClass
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? activeClass : normalClass
            }
          >
            Menu
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? activeClass : normalClass
            }
          >
            Keranjang
          </NavLink>

          {loggedUser ? (
            <>
              <span className="text-base px-4 py-2 border rounded-full bg-gray-50">
                {loggedUser.username}
              </span>

              <button
                onClick={handleLogout}
                className="px-4 py-2 border rounded-full text-red-600 hover:bg-red-50 transition"
              >
                Logout
              </button>

              {loggedUser.role === 'admin' && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full border transition ${
                      isActive
                        ? "bg-orange-600 text-white"
                        : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                    }`
                  }
                >
                  Admin
                </NavLink>
              )}
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `px-4 py-2 border rounded-full transition ${
                  isActive
                    ? "bg-orange-600 text-white"
                    : "hover:bg-gray-100"
                }`
              }
            >
              Login
            </NavLink>
          )}

        </nav>
      </div>
    </header>
  )
}
