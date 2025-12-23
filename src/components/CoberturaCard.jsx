import React from 'react'

export default function CoberturaCard({ cobertura }) {
  return (
    <div className="card cobertura-card">
      <h3>{cobertura.nombre}</h3>
      <p>{cobertura.descripcion}</p>
      <p className="precio">ARS {cobertura.precio.toLocaleString()}</p>
      <ul>
        {cobertura.beneficios.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    </div>
  )
}
