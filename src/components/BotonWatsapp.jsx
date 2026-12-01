import React from "react";
import "../assets/css/Botonwhatsapp.css";

export default function Botonwhatsapp() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/5493416164792?text=Hola"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <span className="whatsapp-tooltip" aria-hidden="true">Escribinos</span>
      <span className="whatsapp-icon" aria-hidden="true"></span>
    </a>
  );
}
