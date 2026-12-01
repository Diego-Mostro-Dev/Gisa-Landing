import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/header.css";
import Logo from "../assets/statics/Gisa.webp";
import { scrollToSection } from "../utils/scrollToSection";

export default function Header2() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  useEffect(() => {
    if (!menu) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setMenu(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menu]);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setMenu(false);
    scrollToSection(sectionId);
  };

  const handleHomeClick = () => {
    setMenu(false);
    scrollToSection("inicio");
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menu ? "is-open" : ""}`}>
      <div className="header-inner container">
        <Link
          to="/"
          className="logo-link"
          aria-label="Gisa S.A. - Inicio"
          onClick={handleHomeClick}
        >
          <img className="logo" src={Logo} alt="Gisa S.A." />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenu((current) => !current)}
          aria-label={menu ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menu}
          aria-controls="site-nav"
        >
          <i className={menu ? "bi bi-x-lg" : "bi bi-list"} aria-hidden="true"></i>
        </button>

        <nav id="site-nav" className="site-nav" aria-label="Menú principal">
          <ul className="nav-list">
            <li>
              <a href="#servicios" onClick={(event) => handleNavClick(event, "servicios")}>
                Servicios
              </a>
            </li>
            <li>
              <a
                href="#somos-container"
                onClick={(event) => handleNavClick(event, "somos-container")}
              >
                Quiénes somos
              </a>
            </li>
            <li>
              <a
                href="#Contacto"
                className="nav-cta"
                onClick={(event) => handleNavClick(event, "Contacto")}
              >
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
