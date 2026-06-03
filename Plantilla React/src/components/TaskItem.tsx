// importo useState para manejar el modo edicion
import { useState } from 'react'

// importo los componentes de Ant Design
import { Tag, Button, Space, Tooltip, Input, Select, Modal } from 'antd'
import { CheckOutlined, DeleteOutlined, EditOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons'

// importo el tipo Task
import type { Task } from '../types'

// defino las props que recibe este componente
interface Props {
  tarea: Task                                                          // la tarea a mostrar
  onCompletar: (id: number) => void                                    // funcion para completar
  onEliminar: (id: number) => void                                     // funcion para eliminar
  onEditar: (id: number, nuevoTitulo: string, nuevaPrioridad: string) => void // funcion para editar
  modoOscuro: boolean                                                  // para cambiar colores
}

// funcion que devuelve el color del tag segun la prioridad
function getColorPrioridad(prioridad: string) {
  if (prioridad === 'Alta') return 'error'   // rojo
  if (prioridad === 'Media') return 'warning' // naranja
  return 'success'                            // verde para Baja
}

function TaskItem({ tarea, onCompletar, onEliminar, onEditar, modoOscuro }: Props) {
  // controlo si estoy en modo edicion o no
  const [editando, setEditando] = useState(false)

  // guardo los valores temporales mientras edito
  const [nuevoTitulo, setNuevoTitulo] = useState(tarea.title)
  const [nuevaPrioridad, setNuevaPrioridad] = useState(tarea.priority)

  // cuando el usuario guarda los cambios
  function guardarEdicion() {
    // no guardo si el titulo esta vacio
    if (nuevoTitulo.trim() === '') return

    // llamo a la funcion del padre con los nuevos datos
    onEditar(tarea.id, nuevoTitulo, nuevaPrioridad)

    // salgo del modo edicion
    setEditando(false)
  }

  // cuando el usuario cancela la edicion
  function cancelarEdicion() {
    // restauro los valores originales
    setNuevoTitulo(tarea.title)
    setNuevaPrioridad(tarea.priority)
    setEditando(false)
  }

  // muestro un modal de confirmacion antes de eliminar
  function confirmarEliminar() {
    Modal.confirm({
      title: '¿Eliminar tarea?',
      content: `Se eliminará "${tarea.title}" permanentemente.`,
      okText: 'Eliminar',
      okType: 'danger',
      cancelText: 'Cancelar',
      onOk: () => onEliminar(tarea.id), // solo elimino si confirma
    })
  }

  return (
    <div
      style={{
        padding: '14px 18px',
        marginBottom: '10px',
        // si esta completada y es modo claro pongo borde verde, si no borde gris
        border: `1px solid ${tarea.completed && !modoOscuro ? '#b7eb8f' : '#f0f0f0'}`,
        borderRadius: '10px',
        // fondo verde claro solo si esta completada y es modo claro
        backgroundColor: tarea.completed && !modoOscuro ? '#f6ffed' : undefined,
        transition: 'all 0.2s ease', // animacion suave al cambiar estilos
      }}
    >
      {/* si estoy editando muestro los inputs, si no muestro la tarea normal */}
      {editando ? (
        // modo edicion: muestro inputs para cambiar titulo y prioridad
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Input
            value={nuevoTitulo}
            onChange={(e) => setNuevoTitulo(e.target.value)}
            style={{ flex: 1, minWidth: '150px' }}
            onPressEnter={guardarEdicion} // tambien guardo si presiona Enter
            autoFocus // el cursor va directo al input
          />
          <Select
            value={nuevaPrioridad}
            onChange={setNuevaPrioridad}
            style={{ width: '120px' }}
            options={[
              { value: 'Alta', label: '🔴 Alta' },
              { value: 'Media', label: '🟡 Media' },
              { value: 'Baja', label: '🟢 Baja' },
            ]}
          />
          <Button size="small" type="primary" icon={<SaveOutlined />} onClick={guardarEdicion}>
            Guardar
          </Button>
          <Button size="small" icon={<CloseOutlined />} onClick={cancelarEdicion}>
            Cancelar
          </Button>
        </div>
      ) : (
        // modo normal: muestro la tarea con sus botones
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Space size="middle">
            {/* circulo que indica si esta completada o no */}
            <div
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%', // lo hago redondo
                border: `2px solid ${tarea.completed ? '#52c41a' : '#d9d9d9'}`,
                backgroundColor: tarea.completed ? '#52c41a' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0, // que no se achique
              }}
            >
              {/* solo muestro el check si esta completada */}
              {tarea.completed && <CheckOutlined style={{ color: '#fff', fontSize: '10px' }} />}
            </div>

            <div>
              {/* el titulo con tachado si esta completada */}
              <span
                style={{
                  textDecoration: tarea.completed ? 'line-through' : 'none',
                  color: tarea.completed ? '#bfbfbf' : undefined, // gris si completada
                  fontSize: '15px',
                  fontWeight: 500,
                }}
              >
                {tarea.title}
              </span>

              {/* los tags de prioridad y estado */}
              <div style={{ marginTop: '2px' }}>
                <Tag color={getColorPrioridad(tarea.priority)} style={{ fontSize: '11px', borderRadius: '4px' }}>
                  {tarea.priority}
                </Tag>
                {/* solo muestro el tag "Completada" si lo esta */}
                {tarea.completed && (
                  <Tag color="default" style={{ fontSize: '11px', borderRadius: '4px' }}>Completada</Tag>
                )}
              </div>
            </div>
          </Space>

          {/* botones de accion */}
          <Space>
            {/* solo muestro editar y completar si la tarea no esta completada */}
            {!tarea.completed && (
              <>
                <Tooltip title="Editar tarea">
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => setEditando(true)} // activo el modo edicion
                    style={{ borderRadius: '6px' }}
                  />
                </Tooltip>
                <Tooltip title="Marcar como completada">
                  <Button
                    size="small"
                    type="primary"
                    ghost
                    icon={<CheckOutlined />}
                    onClick={() => onCompletar(tarea.id)}
                    style={{ borderRadius: '6px' }}
                  >
                    Completar
                  </Button>
                </Tooltip>
              </>
            )}
            {/* el boton eliminar siempre aparece */}
            <Tooltip title="Eliminar tarea">
              <Button
                size="small"
                danger
                icon={<DeleteOutlined />}
                onClick={confirmarEliminar}
                style={{ borderRadius: '6px' }}
              />
            </Tooltip>
          </Space>
        </div>
      )}
    </div>
  )
}

export default TaskItem
