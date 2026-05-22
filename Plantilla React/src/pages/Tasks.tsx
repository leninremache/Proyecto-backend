import { useState } from 'react'
import { Card, Typography, Progress, Space, Input, Select, Button, Tooltip, message } from 'antd'
import { SearchOutlined, FilterOutlined, ClearOutlined } from '@ant-design/icons'
import type { Task } from '../types'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { postTarea, putTarea, deleteTarea } from '../services/tareasService'

const { Title, Text } = Typography

interface Props {
  tareas: Task[]
  setTareas: (tareas: Task[]) => void
  modoOscuro: boolean
}

function Tasks({ tareas, setTareas, modoOscuro }: Props) {
  const [busqueda, setBusqueda] = useState('')
  const [filtroPrioridad, setFiltroPrioridad] = useState('Todas')
  const [filtroEstado, setFiltroEstado] = useState('Todas')

  // llamo al backend para agregar y actualizo el estado local
  async function agregarTarea(nueva: Task) {
    try {
      const tareaGuardada = await postTarea(nueva.title, nueva.priority)
      setTareas([...tareas, tareaGuardada])
    } catch {
      message.error('No se pudo agregar la tarea')
    }
  }

  // marco como completada en el backend
  async function completarTarea(id: number) {
    try {
      const actualizada = await putTarea(id, { completed: true })
      setTareas(tareas.map((t) => t.id === id ? actualizada : t))
    } catch {
      message.error('No se pudo completar la tarea')
    }
  }

  // elimino en el backend
  async function eliminarTarea(id: number) {
    try {
      await deleteTarea(id)
      setTareas(tareas.filter((t) => t.id !== id))
    } catch {
      message.error('No se pudo eliminar la tarea')
    }
  }

  // edito titulo y prioridad en el backend
  async function editarTarea(id: number, nuevoTitulo: string, nuevaPrioridad: string) {
    try {
      const actualizada = await putTarea(id, { title: nuevoTitulo, priority: nuevaPrioridad })
      setTareas(tareas.map((t) => t.id === id ? actualizada : t))
    } catch {
      message.error('No se pudo editar la tarea')
    }
  }

  function limpiarFiltros() {
    setBusqueda('')
    setFiltroPrioridad('Todas')
    setFiltroEstado('Todas')
  }

  const tareasFiltradas = tareas.filter((t) => {
    const coincideBusqueda = t.title.toLowerCase().includes(busqueda.toLowerCase())
    const coincidePrioridad = filtroPrioridad === 'Todas' || t.priority === filtroPrioridad
    const coincideEstado =
      filtroEstado === 'Todas' ||
      (filtroEstado === 'Pendientes' && !t.completed) ||
      (filtroEstado === 'Completadas' && t.completed)
    return coincideBusqueda && coincidePrioridad && coincideEstado
  })

  const total = tareas.length
  const completadas = tareas.filter((t) => t.completed).length
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100)
  const hayFiltrosActivos = busqueda !== '' || filtroPrioridad !== 'Todas' || filtroEstado !== 'Todas'

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '40px 24px' }}>

      <div style={{ marginBottom: '28px' }}>
        <Title level={2} style={{ margin: '0 0 4px' }}>Mis Tareas</Title>
        <Text style={{ color: '#8c8c8c' }}>Organiza y gestiona tus tareas del día</Text>
      </div>

      {total > 0 && (
        <Card style={{ marginBottom: '20px', borderRadius: '12px' }} styles={{ body: { padding: '16px 20px' } }}>
          <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: '8px' }}>
            <Text style={{ fontWeight: 600 }}>Progreso general</Text>
            <Text style={{ color: '#1677ff', fontWeight: 600 }}>{porcentaje}%</Text>
          </Space>
          <Progress
            percent={porcentaje}
            showInfo={false}
            strokeColor={porcentaje === 100 ? '#52c41a' : '#1677ff'}
            strokeLinecap="round"
          />
          <Text style={{ color: '#8c8c8c', fontSize: '12px' }}>
            {completadas} de {total} tareas completadas
          </Text>
        </Card>
      )}

      <Card style={{ marginBottom: '20px', borderRadius: '12px' }} styles={{ body: { padding: '20px' } }}>
        <Text style={{ fontWeight: 600, display: 'block', marginBottom: '12px' }}>Nueva tarea</Text>
        <TaskForm onAgregar={agregarTarea} />
      </Card>

      <Card style={{ marginBottom: '20px', borderRadius: '12px' }} styles={{ body: { padding: '16px 20px' } }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Input
            placeholder="Buscar tarea..."
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{ flex: 1, minWidth: '160px', borderRadius: '8px' }}
            allowClear
          />
          <Select
            value={filtroPrioridad}
            onChange={setFiltroPrioridad}
            style={{ width: '130px' }}
            prefix={<FilterOutlined />}
            options={[
              { value: 'Todas', label: 'Prioridad' },
              { value: 'Alta', label: '🔴 Alta' },
              { value: 'Media', label: '🟡 Media' },
              { value: 'Baja', label: '🟢 Baja' },
            ]}
          />
          <Select
            value={filtroEstado}
            onChange={setFiltroEstado}
            style={{ width: '140px' }}
            options={[
              { value: 'Todas', label: 'Estado' },
              { value: 'Pendientes', label: '⏳ Pendientes' },
              { value: 'Completadas', label: '✅ Completadas' },
            ]}
          />
          {hayFiltrosActivos && (
            <Tooltip title="Limpiar filtros">
              <Button icon={<ClearOutlined />} onClick={limpiarFiltros} />
            </Tooltip>
          )}
        </div>
        {hayFiltrosActivos && (
          <Text style={{ color: '#8c8c8c', fontSize: '12px', marginTop: '8px', display: 'block' }}>
            Mostrando {tareasFiltradas.length} de {total} tareas
          </Text>
        )}
      </Card>

      <Card style={{ borderRadius: '12px' }} styles={{ body: { padding: '20px' } }}>
        <TaskList
          tareas={tareasFiltradas}
          onCompletar={completarTarea}
          onEliminar={eliminarTarea}
          onEditar={editarTarea}
          modoOscuro={modoOscuro}
        />
      </Card>
    </div>
  )
}

export default Tasks
