import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Secciones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Columna 1: Marca */}
          <div>
            <h2 className="text-xl font-bold text-white">MiTienda</h2>
            <p className="mt-2 text-sm">
              Tu tienda online de confianza. Compra fácil, rápido y seguro.
            </p>
          </div>

          {/* Columna 2: Enlaces */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Navegación
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-white">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/tienda" className="hover:text-white">
                  Tienda
                </Link>
              </li>
              <li>
                <Link to="/carrito" className="hover:text-white">
                  Carrito
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white">
                  Iniciar sesión
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Contáctanos
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Email: soporte@mitienda.com</li>
              <li>Tel: +51 999 999 999</li>
              <li>Dirección: Lima, Perú</li>
            </ul>
          </div>
        </div>

        {/* Derechos reservados */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} MiTienda. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
