import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import  {CarritoProvider}  from "../src/context/CarritoProvider.jsx";
import App from "./App";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
  <CarritoProvider>
  <BrowserRouter>
    <App />
  </BrowserRouter>
  </CarritoProvider>
  </React.StrictMode>
);

