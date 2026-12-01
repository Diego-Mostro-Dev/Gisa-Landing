import React, { useRef, useState} from 'react';
import "../assets/css/contacto.css"
import emailjs from '@emailjs/browser';

export default function Contacto() {
  const form = useRef();
    const [enviadoConExito, setEnviadoConExito] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm('service_3n6n239', 'template_nfa5xxh', form.current, 'XRuyq49Q064sTIL4V')
            .then(() => {
                setEnviadoConExito(true);
                form.current.reset(); 
            }, () => {
                setEnviadoConExito(false);
            });
    };
  return (
    <>
      <div className="wraper-contacto" id='Contacto'>
        <h2 className="titulo-contacto">Llena el formulario para contactarnos</h2>
        {enviadoConExito &&   <h2 className='Mensaje-exito' role="status">Mensaje enviado con éxito</h2>}
        <form ref={form} onSubmit={sendEmail} className="formulario">
          <label htmlFor="contacto-nombre">Nombre</label>
          <input className="entrada" id="contacto-nombre" type="text" name="user_name" placeholder="Ingresa tu nombre" autoComplete="name" />
          <label htmlFor="contacto-correo">Correo</label>
          <input className="entrada" id="contacto-correo" type="email" name="user_email" placeholder="Correo electrónico" autoComplete="email" />
          <label htmlFor="contacto-mensaje">Mensaje</label>
          <textarea className="textarea" id="contacto-mensaje" name="message" placeholder="Escribe tu mensaje aquí" />
          <button type="submit" className="icono-enviar">
          <i className="bi bi-send"></i>
          </button>
        </form>
      </div>
    </>
  )
}
