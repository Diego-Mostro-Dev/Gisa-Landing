import React from 'react'
import "../assets/css/home.css"
//import Hero from '../components/Hero'
import QuienesSomos from '../components/QuienesSomos'
import Obras from '../components/Obras'
import Contacto from '../components/Contacto'
import Botonwhatsapp from '../components/BotonWatsapp'

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Gisa S.A. — Innovación que construye futuros</h1>
      <QuienesSomos></QuienesSomos>
      <Obras></Obras>
      <Contacto></Contacto>
      <Botonwhatsapp></Botonwhatsapp>
    </>
  )
}
