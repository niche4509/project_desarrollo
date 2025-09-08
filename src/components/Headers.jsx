import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    if (onLogout) onLogout();
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold">
              MiTienda
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-gray-900">
              Inicio
            </Link>
            <Link to="/tienda" className="text-gray-700 hover:text-gray-900">
              Tienda
            </Link>
            <Link to="/carrito" className="text-gray-700 hover:text-gray-900">
              Carrito
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100"
              >
                Cerrar sesión
              </button>
            ) : (
              <Link
                to="/login"
                className="px-3 py-1 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Iniciar sesión
              </Link>
            )}
          </nav>

          {/* Mobile button */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              aria-label="Abrir menú"
              className="p-2 rounded-md"
            >
              {open ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t">
          <div className="px-4 py-3 flex flex-col gap-2">
            <Link
              to="/"
              className="py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setOpen(false)}
            >
              Inicio
            </Link>
            <Link
              to="/tienda"
              className="py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setOpen(false)}
            >
              Tienda
            </Link>
            <Link
              to="/carrito"
              className="py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setOpen(false)}
            >
              Carrito
            </Link>

            {user ? (
              <button
                onClick={() => {
                  setOpen(false);
                  handleLogout();
                }}
                className="py-2 text-red-700 hover:bg-red-50 rounded-md"
              >
                Cerrar sesión
              </button>
            ) : (
              <Link
                to="/login"
                className="py-2 bg-indigo-600 text-white rounded-md text-center"
                onClick={() => setOpen(false)}
              >
                Iniciar sesión
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
