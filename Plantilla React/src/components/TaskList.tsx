import { Empty } from 'antd'
import type { Task } from '../types'
import TaskItem from './TaskItem'

interface Props {
  tareas: Task[]
  onCompletar: (id: number) => void
  onEliminar: (id: number) => void
  onEditar: (id: number, nuevoTitulo: string, nuevaPrioridad: string) => void
  modoOscuro: boolean
}

function TaskList({ tareas, onCompletar, onEliminar, onEditar, modoOscuro }: Props) {
  if (tareas.length === 0) {
    return <Empty description="No hay tareas que coincidan" style={{ padding: '40px 0' }} />
  }

  const pendientes = tareas.filter((t) => !t.completed)
  const completadas = tareas.filter((t) => t.completed)

  return (
    <div>
      {pendientes.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <p style={{ color: '#8c8c8c', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '10px' }}>
            Pendientes ({pendientes.length})
          </p>
          {pendientes.map((tarea) => (
            <TaskItem key={tarea.id} tarea={tarea} onCompletar={onCompletar} onEliminar={onEliminar} onEditar={onEditar} modoOscuro={modoOscuro} />
          ))}
        </div>
      )}

      {completadas.length > 0 && (
        <div>
          <p style={{ color: '#8c8c8c', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '10px' }}>
            Completadas ({completadas.length})
          </p>
          {completadas.map((tarea) => (
            <TaskItem key={tarea.id} tarea={tarea} onCompletar={onCompletar} onEliminar={onEliminar} onEditar={onEditar} modoOscuro={modoOscuro} />
          ))}
        </div>
      )}
    </div>
  )
}

export default TaskList
