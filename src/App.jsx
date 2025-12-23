import React, { useState, useEffect } from 'react'
import './App.css'
import Formulario from './components/Formulario'
import Resultado from './components/Resultado'
import { calcularCotizacion } from './utils/calcularCotizacion'
import { CotizacionProvider } from "./components/Cotizador";






import Historial from './components/Historial'

export default function App() {
  const [datos, setDatos] = useState({
    nombre: '',
    edad: '',
    tipoPropiedad: 'departamento',
    valorPropiedad: '',
    historialSiniestros: 'no'
  })

  const [opciones, setOpciones] = useState([])
  const [vista, setVista] = useState('cotizacion') 

  useEffect(() => {
    const parsedEdad = parseInt(datos.edad)
    const parsedValor = parseFloat(datos.valorPropiedad)
    if (!isNaN(parsedEdad) && !isNaN(parsedValor)) {
      const res = calcularCotizacion({
        ...datos,
        edad: parsedEdad,
        valorPropiedad: parsedValor
      })
      setOpciones(res)
    } else {
      setOpciones([])
    }
  }, [datos])

  return (
    <CotizacionProvider>
      <div className="container">
        <img src="src/imagen/logo.png" alt="Logo" />
        {vista === 'cotizacion' ? (
          <div className="main-grid">
            <Formulario datos={datos} setDatos={setDatos} />
            <Resultado opciones={opciones} datos={datos} cambiarVista={setVista} />
          </div>
        ) : (
          <Historial cambiarVista={setVista} />
        )}
      </div>
    </CotizacionProvider>
  )
}
