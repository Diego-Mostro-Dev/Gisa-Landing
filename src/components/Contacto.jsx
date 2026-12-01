import React, { useRef, useState } from 'react';
import "../assets/css/contacto.css"
import emailjs from '@emailjs/browser';

export default function Contacto() {
  const form = useRef();
  const [enviadoConExito, setEnviadoConExito] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setEnviadoConExito(false);
    setErrorEnvio(false);

    emailjs.sendForm('service_3n6n239', 'template_nfa5xxh', form.current, 'XRuyq49Q064sTIL4V')
      .then(() => {
        setEnviadoConExito(true);
        setErrorEnvio(false);
        form.current.reset();
      }, () => {
        setEnviadoConExito(false);
        setErrorEnvio(true);
      });
  };

  return (
    <section className="contact" id="Contacto" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Contacto</p>
          <h2 id="contact-title">Hablemos de tu próximo proyecto</h2>
          <p>
            Contanos qué necesitás y te respondemos a la brevedad. Trabajamos con empresas,
            desarrolladores y comunidades en todo el proyecto, desde el diseño hasta la entrega.
          </p>

          <ul className="contact-list">
            <li><i className="bi bi-geo-alt" aria-hidden="true"></i> Rosario y zona</li>
            <li><i className="bi bi-clock" aria-hidden="true"></i> Lunes a viernes, 8 a 18 h</li>
          </ul>

          <div className="contact-actions">
            <a
              className="btn btn-outline"
              href="https://wa.me/5493416164792?text=Hola"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-whatsapp" aria-hidden="true"></i>
              Escribinos por WhatsApp
            </a>
          </div>
        </div>

        <div className="contact-card">
          <h3 className="contact-card-title">Solicitar presupuesto</h3>

          {enviadoConExito && (
            <p className="form-status is-success" role="status">
              Mensaje enviado con éxito.
            </p>
          )}
          {errorEnvio && (
            <p className="form-status is-error" role="alert">
              No se pudo enviar el mensaje. Intentá nuevamente en unos minutos.
            </p>
          )}

          <form ref={form} onSubmit={sendEmail} className="contact-form">
            <div className="form-field">
              <label htmlFor="contacto-nombre">Nombre</label>
              <input
                id="contacto-nombre"
                type="text"
                name="user_name"
                placeholder="Ingresá tu nombre"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contacto-correo">Correo</label>
              <input
                id="contacto-correo"
                type="email"
                name="user_email"
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contacto-mensaje">Mensaje</label>
              <textarea
                id="contacto-mensaje"
                name="message"
                placeholder="Contanos sobre tu proyecto"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Enviar mensaje
              <i className="bi bi-send" aria-hidden="true"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
