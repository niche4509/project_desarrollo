import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  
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
  }
];


  return (
    <div>
      
      <section
        style={{ backgroundImage: "url('https://image.slidesdocs.com/responsive-images/background/visualization-of-chic-apparel-store-interior-in-3d-powerpoint-background_760f6fdaa6__960_540.jpg')" }}
        className="bg-cover bg-center text-white py-20 text-center"
        >
        <h1 className="text-shadow-[2px_2px_2px_black] text-4xl md:text-5xl font-bold">Bienvenido a MiTienda</h1>
        <p className="text-shadow-[2px_2px_2px_black] mt-4 text-lg">Encuentra los mejores productos al mejor precio.</p>
        <Link
            to="/tienda"
            className="mt-6 inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
        >
            Ir a la Tienda
        </Link>
    </section>

      
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Productos Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {productos.map((p) => (
            <div key={p.id} className="border rounded-lg shadow hover:shadow-lg transition p-4 text-center">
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
    </div>
  );
}