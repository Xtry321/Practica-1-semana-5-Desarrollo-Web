import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import '@/styles/global.css'

/**
 * PASO 5 - CSR:
 * ReactDOM.createRoot() busca el <div id="root"> vacío en el HTML
 * e inyecta toda la aplicación. Esto es Client-Side Rendering:
 * el navegador descarga el JS, lo ejecuta, y ENTONCES aparece el DOM.
 * "View Page Source" muestra el HTML inicial sin contenido de la app.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
