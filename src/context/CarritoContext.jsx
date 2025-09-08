import React, { createContext, useContext } from "react";

// ✅ Exportar el contexto
export const CarritoContext = createContext();

// ✅ Hook personalizado
export const useCarrito = () => {
  return useContext(CarritoContext);
};



