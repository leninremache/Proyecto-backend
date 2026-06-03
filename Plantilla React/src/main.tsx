// este es el archivo principal que arranca toda la app
// StrictMode me ayuda a detectar errores mientras desarrollo
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// importo los estilos de ant design para que se vea bien
import 'antd/dist/reset.css'
import './index.css'

// importo el componente principal de la app
import App from './App.tsx'

// busco el div con id "root" en el index.html y ahi meto toda la app
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
