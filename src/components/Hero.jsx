import React from 'react'
import "../assets/css/hero.css"
import { scrollToSection } from "../utils/scrollToSection"

export default function Hero() {
  const handleAnchor = (event, sectionId) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero-content">
        <p className="eyebrow">Gisa S.A. · Gas, cloacas y redes</p>
        <h1 id="hero-title">Innovación que construye futuros</h1>
        <p className="hero-copy">
          Instalaciones de gas industrial, redes cloacales y pluviales, y conexiones para loteos,
          barrios e industrias. Trabajamos con foco en seguridad, calidad y plazos.
        </p>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href="#Contacto"
            onClick={(event) => handleAnchor(event, "Contacto")}
          >
            Solicitar presupuesto
          </a>
          <a
            className="btn btn-outline"
            href="#servicios"
            onClick={(event) => handleAnchor(event, "servicios")}
          >
            Ver servicios
          </a>
        </div>
        <ul className="hero-tags" aria-label="Especialidades">
          <li>Gas industrial</li>
          <li>Redes cloacales</li>
          <li>Loteos y barrios</li>
        </ul>
      </div>
    </section>
  )
}
