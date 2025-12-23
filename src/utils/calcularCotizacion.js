

export function calcularCotizacion({ edad, tipoPropiedad, valorPropiedad, historialSiniestros }) {
  const opciones = []

  
  const basePorcentaje = 0.0015 
  let base = valorPropiedad * basePorcentaje

  
  if (edad < 30) base *= 1.15
  else if (edad >= 60) base *= 1.10


  if (tipoPropiedad === 'casa') base *= 1.10
  else if (tipoPropiedad === 'duplex') base *= 1.05


  if (historialSiniestros === 'si') base *= 1.25


  opciones.push({
    nombre: 'Básico',
    descripcion: 'Cobertura mínima: incendio, daños parciales y responsabilidad civil básica.',
    precio: Math.round(base),
    beneficios: ['Incendio parcial', 'Responsabilidad civil básica']
  })

  opciones.push({
    nombre: 'Intermedio',
    descripcion: 'Cobertura intermedia: incluye robo parcial y asistencia domiciliaria.',
    precio: Math.round(base * 1.45),
    beneficios: ['Incendio total/parcial', 'Robo parcial', 'Asistencia 24hs']
  })

  opciones.push({
    nombre: 'Completo',
    descripcion: 'Cobertura amplia: incluye todo lo anterior más cobertura por roturas y valores adicionales.',
    precio: Math.round(base * 1.9),
    beneficios: ['Todo lo anterior', 'Roturas', 'Cobertura de bienes de valor']
  })

  return opciones
}
