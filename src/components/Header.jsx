// import React, { useState } from "react";


const Header = ()=>{
    // const [isSidebarActive, setIsSidebarActive] = useState(false);

    // const handleToggleMenu = ()=>{
    //     setIsSidebarActive(!isSidebarActive);
    // };

    return(
        <>
        <header>
            <img src="images/logo.png" alt="Logo del supermercado"/>
            <h1>Bienvenido al Supermercado</h1>
            <nav>
            <a href="#">Inicio</a>
            <a href="/temp/producto.html">Productos</a>
            <a href="/temp/contacto.html">Contacto</a>
            </nav>
        </header>

        </>
    )
};

export default Header