// importo useState para manejar el buscador y los filtros
import { useState } from 'react'

// importo los componentes de Ant Design
import { Card, Typography, Progress, Space, Input, Select, Button, Tooltip, message } from 'antd'
import { SearchOutlined, FilterOutlined, ClearOutlined } from '@ant-design/icons'

// importo el tipo Task y los componentes que necesito
import type { Task } from '../types'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'

// importo las funciones que hablan con el backend
import { postTarea, putTarea, deleteTarea } from '../services/tareasService'

// saco Title y Text de Typography
const { Title, Text } = Typography

// defino las props que recibe esta pagina
interface Props {
  tareas: Task[]                        // la lista de tareas viene del App.tsx
  setTareas: (tareas: Task[]) => void   // funcion para actualizar las tareas
  modoOscuro: boolean
}

function Tasks({ tareas, setTareas, modoOscuro }: Props) {
  // estado para el texto del buscador
  const [busqueda, setBusqueda] = useState('')

  // estado para el filtro de prioridad, por defecto muestra todas
  const [filtroPrioridad, setFiltroPrioridad] = useState('Todas')

  // estado para el filtro de estado (pendientes/completadas)
  const [filtroEstado, setFiltroEstado] = useState('Todas')

  // cuando el usuario agrega una tarea, la mando al backend y actualizo el estado
  async function agregarTarea(nueva: Task) {
    try {
      // llamo al backend para guardar la tarea en la base de datos
      const tareaGuardada = await postTarea(nueva.title, nueva.priority)
      // agrego la tarea guardada al estado local
      setTareas([...tareas, tareaGuardada])
    } catch {
      // si algo falla muestro un error
      message.error('No se pudo agregar la tarea')
    }
  }

  // cuando el usuario completa una tarea
  async function completarTarea(id: number) {
    try {
      // le digo al backend que esta tarea esta completada
      const actualizada = await putTarea(id, { completed: true })
      // actualizo solo esa tarea en el estado usando map
      setTareas(tareas.map((t) => t.id === id ? actualizada : t))
    } catch {
      message.error('No se pudo completar la tarea')
    }
  }

  // cuando el usuario elimina una tarea
  async function eliminarTarea(id: number) {
    try {
      // le digo al backend que borre esa tarea
      await deleteTarea(id)
      // la quito del estado usando filter
      setTareas(tareas.filter((t) => t.id !== id))
    } catch {
      message.error('No se pudo eliminar la tarea')
    }
  }

  // cuando el usuario edita el titulo o prioridad de una tarea
  async function editarTarea(id: number, nuevoTitulo: string, nuevaPrioridad: string) {
    try {
      // actualizo en el backend
      const actualizada = await putTarea(id, { title: nuevoTitulo, priority: nuevaPrioridad })
      // actualizo en el estado local
      setTareas(tareas.map((t) => t.id === id ? actualizada : t))
    } catch {
      message.error('No se pudo editar la tarea')
    }
  }

  // limpio todos los filtros y el buscador
  function limpiarFiltros() {
    setBusqueda('')
    setFiltroPrioridad('Todas')
    setFiltroEstado('Todas')
  }

  // filtro las tareas segun lo que escribio el usuario y los filtros activos
  const tareasFiltradas = tareas.filter((t) => {
    // verifico si el titulo contiene lo que busca el usuario
    const coincideBusqueda = t.title.toLowerCase().includes(busqueda.toLowerCase())

    // verifico si la prioridad coincide con el filtro
    const coincidePrioridad = filtroPrioridad === 'Todas' || t.priority === filtroPrioridad

    // verifico si el estado coincide con el filtro
    const coincideEstado =
      filtroEstado === 'Todas' ||
      (filtroEstado === 'Pendientes' && !t.completed) ||
      (filtroEstado === 'Completadas' && t.completed)

    // solo muestro la tarea si cumple los tres filtros
    return coincideBusqueda && coincidePrioridad && coincideEstado
  })

  // calculo el porcentaje de progreso
  const total = tareas.length
  const completadas = tareas.filter((t) => t.completed).length
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100)

  // verifico si hay algun filtro activo para mostrar el boton de limpiar
  const hayFiltrosActivos = busqueda !== '' || filtroPrioridad !== 'Todas' || filtroEstado !== 'Todas'

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '40px 24px' }}>

      {/* titulo de la pagina */}
      <div style={{ marginBottom: '28px' }}>
        <Title level={2} style={{ margin: '0 0 4px' }}>Mis Tareas</Title>
        <Text style={{ color: '#8c8c8c' }}>Organiza y gestiona tus tareas del día</Text>
      </div>

      {/* barra de progreso, solo la muestro si hay tareas */}
      {total > 0 && (
        <Card style={{ marginBottom: '20px', borderRadius: '12px' }} styles={{ body: { padding: '16px 20px' } }}>
          <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: '8px' }}>
            <Text style={{ fontWeight: 600 }}>Progreso general</Text>
            <Text style={{ color: '#1677ff', fontWeight: 600 }}>{porcentaje}%</Text>
          </Space>
          {/* la barra cambia de color a verde cuando llega al 100% */}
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

      {/* formulario para agregar nueva tarea */}
      <Card style={{ marginBottom: '20px', borderRadius: '12px' }} styles={{ body: { padding: '20px' } }}>
        <Text style={{ fontWeight: 600, display: 'block', marginBottom: '12px' }}>Nueva tarea</Text>
        <TaskForm onAgregar={agregarTarea} />
      </Card>

      {/* buscador y filtros */}
      <Card style={{ marginBottom: '20px', borderRadius: '12px' }} styles={{ body: { padding: '16px 20px' } }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* input de busqueda */}
          <Input
            placeholder="Buscar tarea..."
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)} // actualizo en tiempo real
            style={{ flex: 1, minWidth: '160px', borderRadius: '8px' }}
            allowClear // muestra una X para borrar el texto
          />

          {/* filtro por prioridad */}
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

          {/* filtro por estado */}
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

          {/* boton para limpiar filtros, solo aparece si hay algun filtro activo */}
          {hayFiltrosActivos && (
            <Tooltip title="Limpiar filtros">
              <Button icon={<ClearOutlined />} onClick={limpiarFiltros} />
            </Tooltip>
          )}
        </div>

        {/* muestro cuantas tareas coinciden con los filtros */}
        {hayFiltrosActivos && (
          <Text style={{ color: '#8c8c8c', fontSize: '12px', marginTop: '8px', display: 'block' }}>
            Mostrando {tareasFiltradas.length} de {total} tareas
          </Text>
        )}
      </Card>

      {/* lista de tareas filtradas */}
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
