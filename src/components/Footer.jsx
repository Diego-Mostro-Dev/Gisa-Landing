import "../assets/css/footer.css"
import { Link } from 'react-router-dom';
import { scrollToSection } from "../utils/scrollToSection";

export default function Footer() {
  const handleAnchor = (event, sectionId) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <footer className="site-footer" aria-label="Pie de página">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" onClick={(event) => handleAnchor(event, "inicio")}>
            Gisa<span>S.A.</span>
          </Link>
          <p>
            Instalaciones de gas industrial, redes cloacales y pluviales, y conexiones para
            loteos, barrios e industrias.
          </p>
          <div className="footer-social">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Gisa"
            >
              <i className="bi bi-instagram" aria-hidden="true"></i>
            </a>
            <a
              href="https://wa.me/5493416164792?text=Hola"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp de Gisa"
            >
              <i className="bi bi-whatsapp" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <nav className="footer-col" aria-label="Navegación del pie">
          <h3>Secciones</h3>
          <ul>
            <li><a href="#servicios" onClick={(event) => handleAnchor(event, "servicios")}>Servicios</a></li>
            <li><a href="#somos-container" onClick={(event) => handleAnchor(event, "somos-container")}>Quiénes somos</a></li>
            <li><a href="#Contacto" onClick={(event) => handleAnchor(event, "Contacto")}>Contacto</a></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h3>Contacto</h3>
          <ul>
            <li>
              <a href="https://wa.me/5493416164792?text=Hola" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a href="https://forms.gle/AKEj4NganRNEJkfXA" target="_blank" rel="noopener noreferrer">
                Trabaja con nosotros
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Gisa S.A. Todos los derechos reservados.</p>
        <p>Innovación que construye futuros.</p>
      </div>
    </footer>
  )
}
