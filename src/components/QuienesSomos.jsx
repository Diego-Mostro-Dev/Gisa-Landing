import React from 'react'
import "../assets/css/quienes_somos.css"
import Video from '../assets/statics/dummy Video.mp4'

export default function QuienesSomos() {
  return (
    <section className="about" id="somos-container" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-media">
          <video
            controls
            preload="metadata"
            playsInline
            src={Video}
            aria-label="Video institucional de Gisa"
          />
        </div>

        <div className="about-content">
          <p className="eyebrow">Quiénes somos</p>
          <h2 id="about-title">Especialistas en redes e instalaciones</h2>
          <p>
            En Gisa Constructora nos destacamos como líderes en la conexión de redes de gas y agua,
            ofreciendo servicios especializados para barrios residenciales, loteos e industrias.
          </p>
          <p>
            Con un enfoque en la excelencia y la seguridad, nuestro equipo altamente capacitado
            brinda soluciones personalizadas que cumplen con los más altos estándares de calidad,
            desde proyectos residenciales hasta necesidades industriales complejas.
          </p>

          <ul className="about-points">
            <li><i className="bi bi-shield-check" aria-hidden="true"></i> Seguridad en cada etapa de la obra</li>
            <li><i className="bi bi-rulers" aria-hidden="true"></i> Diseño y ejecución a medida</li>
            <li><i className="bi bi-geo-alt" aria-hidden="true"></i> Conectividad confiable y eficiente</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
