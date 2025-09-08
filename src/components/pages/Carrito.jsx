import React from "react";
import { useCarrito } from "../../context/CarritoContext";

function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito } = useCarrito();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Mi Carrito</h1>

      {carrito.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <div>
          <ul className="space-y-4">
            {carrito.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center border p-2 rounded"
              >
                <span>
                  {item.nombre} - ${item.precio}
                </span>
                <button
                  onClick={() => eliminarDelCarrito(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={vaciarCarrito}
            className="mt-6 bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Vaciar Carrito
          </button>
        </div>
      )}
    </div>
  );
}

export default Carrito;