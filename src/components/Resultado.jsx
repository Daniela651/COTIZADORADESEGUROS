import React, { useContext } from 'react'
import CoberturaCard from './CoberturaCard'
import { CotizacionContext } from "./Cotizador";



export default function Resultado({ opciones, datos, cambiarVista }) {
  const { guardarCotizacion, planSeleccionado, setPlanSeleccionado } = useContext(CotizacionContext)

  const handleGuardar = () => {
    if (opciones.length > 0 && planSeleccionado) {
      guardarCotizacion(datos, opciones)
      alert(`Cotización guardada ✅ (Plan: ${planSeleccionado.nombre})`)
    } else {
      alert('Primero selecciona un plan antes de guardar ⚠️')
    }
  }

  return (
    <div className="card resultado-card">
      <h2>Opciones de cobertura</h2>
      {opciones.length === 0 ? (
        <p className="muted">Completa edad y valor de la propiedad para ver opciones.</p>
      ) : (
        <div className="grid-opciones">
          {opciones.map((op, i) => (
            <div key={i} style={{ border: planSeleccionado?.nombre === op.nombre ? '2px solid var(--primary-500)' : 'none', borderRadius: '8px', padding: '4px' }}>
              <CoberturaCard cobertura={op} />
              <button className="btn ghost" style={{ marginTop: '8px' }} onClick={() => setPlanSeleccionado(op)}>
                {planSeleccionado?.nombre === op.nombre ? 'Seleccionado ✅' : 'Elegir este plan'}
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="info-usuario">
        <h3>Resumen</h3>
        <p><strong>Nombre:</strong> {datos.nombre || '-'}</p>
        <p><strong>Edad:</strong> {datos.edad || '-'}</p>
        <p><strong>Tipo de propiedad:</strong> {datos.tipoPropiedad}</p>
        <p><strong>Valor estimado:</strong> {datos.valorPropiedad ? `ARS ${datos.valorPropiedad}` : '-' }</p>
        <p><strong>Plan elegido:</strong> {planSeleccionado ? planSeleccionado.nombre : '-'}</p>
      </div>

      <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
        <button className="btn" onClick={handleGuardar}>Guardar cotización</button>
        <button className="btn ghost" onClick={() => cambiarVista('historial')}>Ver historial</button>
      </div>
    </div>
  )
}
