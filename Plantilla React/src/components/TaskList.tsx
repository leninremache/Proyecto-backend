// importo Empty de Ant Design para mostrar cuando no hay tareas
import { Empty } from 'antd'

// importo el tipo Task y el componente TaskItem
import type { Task } from '../types'
import TaskItem from './TaskItem'

// defino las props que recibe este componente
interface Props {
  tareas: Task[]                                                         // lista de tareas a mostrar
  onCompletar: (id: number) => void                                      // funcion para completar
  onEliminar: (id: number) => void                                       // funcion para eliminar
  onEditar: (id: number, nuevoTitulo: string, nuevaPrioridad: string) => void // funcion para editar
  modoOscuro: boolean
}

function TaskList({ tareas, onCompletar, onEliminar, onEditar, modoOscuro }: Props) {
  // si no hay tareas muestro el componente Empty de Ant Design
  if (tareas.length === 0) {
    return <Empty description="No hay tareas que coincidan" style={{ padding: '40px 0' }} />
  }

  // separo las tareas en dos grupos usando filter
  // pendientes son las que tienen completed = false
  const pendientes = tareas.filter((t) => !t.completed)

  // completadas son las que tienen completed = true
  const completadas = tareas.filter((t) => t.completed)

  return (
    <div>
      {/* solo muestro la seccion de pendientes si hay alguna */}
      {pendientes.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          {/* titulo de la seccion en mayusculas */}
          <p style={{ color: '#8c8c8c', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '10px' }}>
            Pendientes ({pendientes.length})
          </p>
          {/* uso map para mostrar cada tarea, key es obligatorio en React */}
          {pendientes.map((tarea) => (
            <TaskItem
              key={tarea.id}
              tarea={tarea}
              onCompletar={onCompletar}
              onEliminar={onEliminar}
              onEditar={onEditar}
              modoOscuro={modoOscuro}
            />
          ))}
        </div>
      )}

      {/* solo muestro la seccion de completadas si hay alguna */}
      {completadas.length > 0 && (
        <div>
          <p style={{ color: '#8c8c8c', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '10px' }}>
            Completadas ({completadas.length})
          </p>
          {completadas.map((tarea) => (
            <TaskItem
              key={tarea.id}
              tarea={tarea}
              onCompletar={onCompletar}
              onEliminar={onEliminar}
              onEditar={onEditar}
              modoOscuro={modoOscuro}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TaskList
