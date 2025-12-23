import React from 'react'

export default function Formulario({ datos, setDatos }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    setDatos(prev => ({ ...prev, [name]: value }))
  }

  return (
    <form className="card form-card" onSubmit={(e) => e.preventDefault()}>
      <h2>Ingresa tus datos</h2>

      <label>Nombre</label>
      <input
        name="nombre"
        value={datos.nombre}
        onChange={handleChange}
        placeholder="Tu nombre"
      />

      <label>Edad</label>
      <input
        name="edad"
        value={datos.edad}
        onChange={handleChange}
        placeholder="Ej: 35"
        inputMode="numeric"
      />

      <label>Tipo de propiedad</label>
      <select name="tipoPropiedad" value={datos.tipoPropiedad} onChange={handleChange}>
        <option value="departamento">Departamento</option>
        <option value="casa">Casa</option>
        <option value="duplex">Duplex</option>
      </select>

      <label>Valor aproximado de la propiedad (ARS)</label>
      <input
        name="valorPropiedad"
        value={datos.valorPropiedad}
        onChange={handleChange}
        placeholder="Ej: 4500000"
        inputMode="numeric"
      />

      <label>Historial de siniestros</label>
      <select name="historialSiniestros" value={datos.historialSiniestros} onChange={handleChange}>
        <option value="no">No</option>
        <option value="si">Sí</option>
      </select>

      <small>Los valores se calculan automáticamente al completar edad y valor de propiedad.</small>
    </form>
  )
}
