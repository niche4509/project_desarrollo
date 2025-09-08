import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Headers.jsx";
import Footer from "./components/Footer.jsx";
import Home from './components/pages/Home.jsx'
import Tienda from "./components/pages/Tienda.jsx";
import Carrito from './components/pages/Carrito.jsx';

function App() {
  const [user, setUser] = useState(null);

  const logout = () => setUser(null);

  return (
      <div className="flex flex-col min-h-screen">
        <Navbar user={user} onLogout={logout} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tienda" element={<Tienda />} />
            <Route path="/carrito" element={<Carrito/>}/>
          </Routes>
        </main>

        <Footer />
      </div>
  );
}
export default App
