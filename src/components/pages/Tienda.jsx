import React from "react";
import { useCarrito } from "../../context/CarritoContext";

const productos = [
  {
    id: 1,
    nombre: "Auriculares Bluetooth",
    precio: 89.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 2,
    nombre: "Smartwatch Deportivo",
    precio: 129.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 3,
    nombre: "Teclado Mecánico RGB",
    precio: 74.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 4,
    nombre: "Mouse Inalámbrico",
    precio: 39.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 5,
    nombre: "Cámara Web HD",
    precio: 59.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 6,
    nombre: "SSD Externo 1TB",
    precio: 109.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 7,
    nombre: "Lámpara LED USB",
    precio: 24.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 8,
    nombre: "Hub USB-C 6 en 1",
    precio: 49.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 9,
    nombre: "Micrófono Condensador",
    precio: 89.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  },
  {
    id: 10,
    nombre: "Soporte para Laptop",
    precio: 34.99,
    img: "https://ae-pic-a1.aliexpress-media.com/kf/Sf32d7428d7db47628cfe632d31f68b91Y.jpg_960x960q75.jpg"
  }
];


function Tienda() {
  const { agregarAlCarrito } = useCarrito();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Tienda</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productos.map((producto) => (
          <div key={producto.id} className="border p-4 rounded-lg shadow">
            <img src={producto.img} alt="" />
            <h2 className="text-xl font-semibold">{producto.nombre}</h2>
            <p className="text-gray-600">Precio: ${producto.precio}</p>
            <button
              onClick={() => agregarAlCarrito(producto)}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tienda;