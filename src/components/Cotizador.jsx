import React, { createContext, useState } from 'react'

export const CotizacionContext = createContext()

export function CotizacionProvider({ children }) {
  const [historial, setHistorial] = useState([])
  const [planSeleccionado, setPlanSeleccionado] = useState(null)

  const guardarCotizacion = (datos, opciones) => {
    if (!planSeleccionado) return
    const nueva = {
      fecha: new Date().toLocaleString(),
      datos,
      opciones,
      plan: planSeleccionado
    }
    setHistorial(prev => [...prev, nueva])
  }

  return (
    <CotizacionContext.Provider value={{ historial, guardarCotizacion, planSeleccionado, setPlanSeleccionado }}>
      {children}
    </CotizacionContext.Provider>
  )
}
