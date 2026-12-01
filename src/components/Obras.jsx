import React from 'react'
import "../assets/css/obras.css"
import obra from "../assets/statics/Obrero1.webp"
import fabrica from "../assets/statics/fabrica.webp"
import cloaca from "../assets/statics/cloaca.webp"

const servicios = [
  {
    index: "01",
    image: obra,
    alt: "Instalación de gas industrial",
    title: "Instalación de gas industrial",
    text: "Cada proyecto comienza con un análisis de las necesidades de la industria, seguido de un diseño meticuloso y la selección de los mejores materiales y equipos. Calidad y seguridad garantizan resultados óptimos y duraderos.",
  },
  {
    index: "02",
    image: cloaca,
    alt: "Obra de instalación cloacal y pluvial",
    title: "Instalación cloacal y pluvial",
    text: "Un equipo de profesionales se encarga de cada detalle, desde la planificación y la logística hasta la ejecución y el control de calidad, asegurando entregas eficientes y duraderas para cada comunidad.",
  },
  {
    index: "03",
    image: fabrica,
    alt: "Instalación de gas para lotes y barrios",
    title: "Gas para lotes y barrios",
    text: "Soluciones completas para loteos y barrios residenciales. Desde la evaluación inicial hasta la entrega final, desarrollamos sistemas eficientes y seguros para cada hogar de la comunidad.",
  },
]

export default function Obras() {
  return (
    <section className="services" id="servicios" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Servicios</p>
          <h2 id="services-title">Soluciones de principio a fin</h2>
          <p>
            Redes de gas, cloacas y pluviales para desarrollos residenciales e industriales, con
            planificación, ejecución y control de calidad en cada obra.
          </p>
        </div>

        <div className="services-grid">
          {servicios.map((servicio) => (
            <article className="service-card" key={servicio.index}>
              <div className="service-media">
                <img
                  src={servicio.image}
                  alt={servicio.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="service-index" aria-hidden="true">{servicio.index}</span>
              </div>
              <div className="service-body">
                <h3>{servicio.title}</h3>
                <p>{servicio.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
