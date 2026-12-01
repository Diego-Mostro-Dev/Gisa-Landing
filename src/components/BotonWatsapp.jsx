import React from "react";
import "../assets/css/Botonwhatsapp.css";

export default function Botonwhatsapp() {
    return (
        <>
            <a
                className="boton-flotante"
                href="https://wa.me/5493416164792?text=Hola"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp"
            ></a>
        </>
    );
}
