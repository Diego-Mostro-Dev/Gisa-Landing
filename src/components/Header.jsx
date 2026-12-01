import {React, useState} from 'react'
import { useNavigate } from "react-router-dom";
import "../assets/css/header.css"
import Logo from "../assets/statics/Gisa.webp"


export default function Header2() {
    const Navigate = useNavigate();

    const redirectToHome = () => {
        Navigate("/");
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 100);
    };
    

    const [menu , setMenu] = useState(false)

    const handleMenu =()=>{
        setMenu(!menu)
    }
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setMenu(false);
    };

    return (
    <>
        <header>
            <img onClick={redirectToHome} className="logo" src={Logo} alt="Gisa S.A." />
            <button id="abrir" type="button" className="abrir-menu" onClick={handleMenu} aria-label="Abrir menú"><i className="bi bi-list" aria-hidden="true"></i></button>
            <nav  className={`nav ${menu ? 'visible scale-up-center' : ''}`} id="nav">
                <button id="cerrar" type="button" className="cerrar-menu" onClick={handleMenu} aria-label="Cerrar menú"><i className="bi bi-x" aria-hidden="true"></i></button>
                <ul className="nav-list">
                    <li><a href="#servicios" onClick={(e) => { e.preventDefault(); scrollToSection('servicios'); }}><i className="bi bi-cone-striped" aria-hidden="true"></i> Servicios</a></li>
                    <li><a href="#somos-container" onClick={(e) => { e.preventDefault(); scrollToSection('somos-container'); }}><i className="bi bi-person" aria-hidden="true"></i> Quienes Somos</a></li>
                    <li><a href="#Contacto" onClick={(e) => { e.preventDefault(); scrollToSection('Contacto'); }}><i className="bi bi-envelope" aria-hidden="true"></i> Contacto</a></li>
                </ul>
            </nav>
        </header>
    </>
)
}
