
import { Link } from "react-router-dom";
  
import React, { useState } from "react";


export default function Home() {
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const productos = [
    { id: 1, nombre: "Auriculares Bluetooth", precio: 89.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 2, nombre: "Smartwatch Deportivo", precio: 129.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 3, nombre: "Teclado Mecánico RGB", precio: 74.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 4, nombre: "Mouse Inalámbrico", precio: 39.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 5, nombre: "Cámara Web HD", precio: 59.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" },
    { id: 6, nombre: "SSD Externo 1TB", precio: 109.99, img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg" }
  ];

  // 🧩 Función para abrir el modal con el producto seleccionado
  const abrirModal = (producto) => {
    setProductoSeleccionado(producto);
  };

  // 🧩 Función para cerrar el modal
  const cerrarModal = () => {
    setProductoSeleccionado(null);
  };


  return (
    <div>
      {/* ... sección de bienvenida ... */}

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Productos Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {productos.map((p) => (
            <div
              key={p.id}
              onClick={() => abrirModal(p)}
              className="border rounded-lg shadow hover:shadow-lg transition p-4 text-center cursor-pointer"
            >
              <img src={p.img} alt={p.nombre} className="w-full h-48 object-cover rounded-md" />
              <h3 className="mt-4 font-semibold">{p.nombre}</h3>
              <p className="text-gray-600">${p.precio}</p>
              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 🪟 Modal */}
      {productoSeleccionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full text-center shadow-lg">
            <img src={productoSeleccionado.img} alt={productoSeleccionado.nombre} className="w-full h-48 object-cover rounded-md mb-4" />
            <h3 className="text-xl font-bold">{productoSeleccionado.nombre}</h3>
            <p className="text-gray-700 mt-2">${productoSeleccionado.precio}</p>
            <button
              onClick={cerrarModal}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
