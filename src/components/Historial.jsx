import React, { useContext } from 'react'
import { CotizacionContext } from "./Cotizador";


export default function Historial({ cambiarVista }) {
  const { historial } = useContext(CotizacionContext)

  return (
    <div className="card">
      <h2>Historial de Cotizaciones</h2>
      {historial.length === 0 ? (
        <div className="empty-center">No hay cotizaciones guardadas aún.</div>
      ) : (
        <ul>
          {historial.map((item, i) => (
            <li key={i} style={{ marginBottom: '12px' }}>
              <strong>{item.fecha}</strong><br/>
              {item.datos.nombre} - {item.datos.tipoPropiedad} - ARS {item.datos.valorPropiedad}<br/>
              <em>Plan elegido: {item.plan?.nombre}</em>
            </li>
          ))}
        </ul>
      )}
      <button className="btn ghost" onClick={() => cambiarVista('cotizacion')}>Volver</button>
    </div>
  )
}

