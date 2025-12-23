<<<<<<< HEAD
# Cotizador de Hogar - Proyecto Final (Estilo Untref)

Este repositorio contiene un **simulador interactivo de cotización de seguros de hogar** desarrollado con **React + Vite**.
Es una implementación funcional pensada para ser **clonada**, ejecutada localmente y desplegada (por ejemplo, en GitHub Pages).

## Estructura principal
```
cotizador-hogar-untref/
├─ index.html
├─ package.json
├─ vite.config.js
├─ README.md
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ components/
│  │  ├─ Formulario.jsx
│  │  ├─ CoberturaCard.jsx
│  │  └─ Resultado.jsx
│  ├─ utils/
│  │  └─ calcularCotizacion.js
│  └─ styles.css
```

## Requisitos
- Node.js (v14+ recomendado)
- npm o yarn

## Cómo ejecutar (local)
1. Clonar el repositorio o descargar el zip.
2. Instalar dependencias:
```bash
npm install
```
3. Levantar servidor de desarrollo:
```bash
npm run dev
```
4. Abrir en el navegador la URL que muestre Vite (por defecto http://localhost:5173).

## Scripts incluidos (package.json)
- `dev` - inicia Vite en modo desarrollo
- `build` - crea la versión de producción
- `preview` - sirve la build localmente

## Despliegue en GitHub Pages (opcional)
1. Generar la build:
```bash
npm run build
```
2. Subir la carpeta `dist` al branch `gh-pages` o usar Vercel/Netlify para desplegar directamente.

## Añadir nuevos tipos de seguros (extensión)
El proyecto está pensado para ser escalable:
- `utils/calcularCotizacion.js` centraliza la lógica de cálculo por tipo.
- Agregar un nuevo tipo (ej: `auto`) implica añadir reglas de cálculo y extender el formulario con campos específicos.

## Notas
- El código está comentado paso a paso en los componentes.
- Si querés, te puedo generar también un `deploy.sh` para automatizar el deploy a GitHub Pages.
=======
.

🏠 Seguros DL – Cotizador de Propiedades

Aplicación web desarrollada en React que permite a los usuarios ingresar datos personales y características de una propiedad para calcular distintas opciones de cobertura.
Incluye formulario interactivo, cálculo automático y tarjetas de presentación de cada cobertura.

🚀 Tecnologías utilizadas

React (Vite como bundler recomendado)

JavaScript (ES6+)

CSS (estilos en tonos azul/celeste)

Componentes propios:

Formulario

Resultado

CoberturaCard

📂 Estructura del proyecto
src/
 ├── components/
 │    ├── Formulario.jsx
 │    ├── Resultado.jsx
 │    └── CoberturaCard.jsx
 ├── utils/
 │    └── calcularCotizacion.js
 ├── App.jsx
 ├── app.css
 └── imagen/
      └── logo.png

⚙️ Instalación

Ejecutá este comando para instalar las dependencias del proyecto:

npm i

▶️ Ejecutar el proyecto en modo desarrollo

Para iniciar el servidor local (Vite):

npm run dev


Esto abrirá el proyecto en:

http://localhost:5173


(o el puerto asignado por Vite)

📝 Descripción general

La aplicación permite:

Ingresar nombre, edad, tipo de propiedad, valor estimado e historial de siniestros.

Validar en tiempo real los valores ingresados.

Calcular automáticamente opciones de cobertura mediante la función calcularCotizacion.

Mostrar resultados en tarjetas separadas con:

Nombre de la cobertura

Descripción

Precio

Lista de beneficios

Mostrar un resumen del usuario con los datos ingresados.

🎨 Estilos

El proyecto utiliza un archivo app.css con paleta basada en tonos azules y celestes, sombras suaves y diseño moderno para tarjetas, formularios e interfaz en general.
>>>>>>> aeeff40e31ba707bb610e350e9036f6b77cd2963
