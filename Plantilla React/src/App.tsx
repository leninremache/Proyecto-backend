// importo los hooks que necesito de React
// useState para guardar datos, useEffect para ejecutar codigo al cargar
import { useState, useEffect } from 'react'

// importo el router para poder navegar entre paginas
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// importo componentes de Ant Design para el diseño
import { Layout, ConfigProvider, theme, Spin } from 'antd'

// importo mis componentes y paginas
import Navbar from './components/Navbar'
import Home from './components/Home'
import Tasks from './pages/Tasks'
import Stats from './pages/Stats'

// importo el tipo Task que defini en types.ts
import type { Task } from './types'

// importo la funcion para traer las tareas del backend
import { getTareas } from './services/tareasService'

// saco el Content del Layout de Ant Design
const { Content } = Layout

function App() {
  // aqui guardo todas las tareas que vienen del backend
  const [tareas, setTareas] = useState<Task[]>([])

  // esto me sirve para mostrar un spinner mientras cargo las tareas
  const [cargando, setCargando] = useState(true)

  // guardo si el usuario quiere modo oscuro, lo leo del localStorage
  // si no hay nada guardado, por defecto es false (modo claro)
  const [modoOscuro, setModoOscuro] = useState<boolean>(() => {
    const guardado = localStorage.getItem('modoOscuro')
    return guardado === 'true'
  })

  // cuando la app carga, traigo las tareas del servidor
  useEffect(() => {
    // llamo a la funcion que hace el fetch al backend
    getTareas()
      .then((data) => {
        // si todo sale bien guardo las tareas en el estado
        setTareas(data)
      })
      .catch(() => {
        // si hay error lo muestro en consola
        console.log('No se pudo conectar al backend')
      })
      .finally(() => {
        // pase lo que pase, quito el spinner
        setCargando(false)
      })
  }, []) // el [] significa que solo se ejecuta una vez al cargar

  // cada vez que cambia modoOscuro lo guardo en localStorage
  // asi cuando el usuario recarga la pagina se acuerda de su preferencia
  useEffect(() => {
    localStorage.setItem('modoOscuro', String(modoOscuro))
  }, [modoOscuro])

  // el color de fondo cambia segun el modo
  const bgColor = modoOscuro ? '#0a0a0a' : '#f5f5f5'

  return (
    // ConfigProvider le dice a Ant Design que tema usar
    <ConfigProvider
      theme={{
        // si modoOscuro es true uso el tema oscuro, si no el claro
        algorithm: modoOscuro ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      {/* BrowserRouter permite la navegacion entre paginas */}
      <BrowserRouter>
        <Layout style={{ minHeight: '100vh', background: bgColor }}>
          {/* el navbar aparece en todas las paginas */}
          <Navbar modoOscuro={modoOscuro} setModoOscuro={setModoOscuro} />
          <Content style={{ background: bgColor }}>
            {/* si esta cargando muestro el spinner, si no muestro las rutas */}
            {cargando ? (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
                <Spin size="large" tip="Cargando tareas..." />
              </div>
            ) : (
              <Routes>
                {/* ruta principal */}
                <Route path="/" element={<Home />} />
                {/* ruta de tareas, le paso las tareas y la funcion para actualizarlas */}
                <Route
                  path="/tasks"
                  element={
                    <Tasks
                      tareas={tareas}
                      setTareas={setTareas}
                      modoOscuro={modoOscuro}
                    />
                  }
                />
                {/* ruta de estadisticas, solo necesita las tareas para calcular */}
                <Route path="/stats" element={<Stats tareas={tareas} modoOscuro={modoOscuro} />} />
              </Routes>
            )}
          </Content>
        </Layout>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
