import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout, ConfigProvider, theme, Spin } from 'antd'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Tasks from './pages/Tasks'
import Stats from './pages/Stats'
import type { Task } from './types'
import { getTareas } from './services/tareasService'

const { Content } = Layout

function App() {
  const [tareas, setTareas] = useState<Task[]>([])
  const [cargando, setCargando] = useState(true)

  // modo oscuro guardado en localStorage
  const [modoOscuro, setModoOscuro] = useState<boolean>(() => {
    return localStorage.getItem('modoOscuro') === 'true'
  })

  // cargo las tareas desde el backend al iniciar
  useEffect(() => {
    getTareas()
      .then((data) => setTareas(data))
      .catch(() => console.log('No se pudo conectar al backend'))
      .finally(() => setCargando(false))
  }, [])

  useEffect(() => {
    localStorage.setItem('modoOscuro', String(modoOscuro))
  }, [modoOscuro])

  const bgColor = modoOscuro ? '#0a0a0a' : '#f5f5f5'

  return (
    <ConfigProvider
      theme={{
        algorithm: modoOscuro ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <BrowserRouter>
        <Layout style={{ minHeight: '100vh', background: bgColor }}>
          <Navbar modoOscuro={modoOscuro} setModoOscuro={setModoOscuro} />
          <Content style={{ background: bgColor }}>
            {cargando ? (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
                <Spin size="large" tip="Cargando tareas..." />
              </div>
            ) : (
              <Routes>
                <Route path="/" element={<Home />} />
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
