// import React, { useState } from "react";


const Header = ()=>{
    // const [isSidebarActive, setIsSidebarActive] = useState(false);

    // const handleToggleMenu = ()=>{
    //     setIsSidebarActive(!isSidebarActive);
    // };

    return(
        <>
        <header class="bg-green-600 text-white p-4 flex justify-between items-center">
            <div class="logo">
            <h1 class="text-xl font-bold">🛒 El Buen Sabor</h1>
            </div>
            <nav>
            <ul class="flex gap-4 list-none">
                <li><a href="#" class="font-bold hover:underline">Inicio</a></li>
                <li><a href="#" class="font-bold hover:underline">Productos</a></li>
                <li><a href="#" class="font-bold hover:underline">Ofertas</a></li>
                <li><a href="#" class="font-bold hover:underline">Contacto</a></li>
            </ul>
            </nav>
        </header>

        </>
    )
};

export default Header