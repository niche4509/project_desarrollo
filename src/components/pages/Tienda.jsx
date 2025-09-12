import React, { useState } from "react";
import { useCarrito } from "../../context/CarritoContext";

const productos = [
    { id: 1, nombre: "Auriculares Bluetooth", precio: 89.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 2, nombre: "Smartwatch Deportivo", precio: 129.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 3, nombre: "Teclado Mecánico RGB", precio: 74.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 4, nombre: "Mouse Inalámbrico", precio: 39.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 5, nombre: "Cámara Web HD", precio: 59.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 6, nombre: "SSD Externo 1TB", precio: 109.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" }
  ];

function Tienda() {
  const { agregarAlCarrito } = useCarrito();
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const abrirModal = (producto) => {
    setProductoSeleccionado(producto);
  };

  const cerrarModal = () => {
    setProductoSeleccionado(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Tienda</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productos.map((producto) => (
          <div
            key={producto.id}
            onClick={() => abrirModal(producto)}
            className="border p-4 rounded-lg shadow cursor-pointer hover:shadow-lg transition"
          >
            <img src={producto.img} alt={producto.nombre} className="w-full h-48 object-cover rounded-md" />
            <h2 className="text-xl font-semibold mt-2">{producto.nombre}</h2>
            <p className="text-gray-600">Precio: ${producto.precio}</p>
            <button
              onClick={(e) => {
                e.stopPropagation(); // evita que el clic en el botón abra el modal
                agregarAlCarrito(producto);
              }}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      {/* 🪟 Modal del producto */}
      {productoSeleccionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full text-center shadow-lg">
            <img
              src={productoSeleccionado.img}
              alt={productoSeleccionado.nombre}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-bold">{productoSeleccionado.nombre}</h3>
            <p className="text-gray-700 mt-2">Precio: ${productoSeleccionado.precio}</p>
            <button
              onClick={() => agregarAlCarrito(productoSeleccionado)}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Agregar al carrito
            </button>
            <button
              onClick={cerrarModal}
              className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tienda;