import { useState } from 'react'
import { Tag, Button, Space, Tooltip, Input, Select, Modal } from 'antd'
import { CheckOutlined, DeleteOutlined, EditOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons'
import type { Task } from '../types'

interface Props {
  tarea: Task
  onCompletar: (id: number) => void
  onEliminar: (id: number) => void
  onEditar: (id: number, nuevoTitulo: string, nuevaPrioridad: string) => void
  modoOscuro: boolean
}

function getColorPrioridad(prioridad: string) {
  if (prioridad === 'Alta') return 'error'
  if (prioridad === 'Media') return 'warning'
  return 'success'
}

function TaskItem({ tarea, onCompletar, onEliminar, onEditar, modoOscuro }: Props) {
  const [editando, setEditando] = useState(false)
  const [nuevoTitulo, setNuevoTitulo] = useState(tarea.title)
  const [nuevaPrioridad, setNuevaPrioridad] = useState(tarea.priority)

  function guardarEdicion() {
    if (nuevoTitulo.trim() === '') return
    onEditar(tarea.id, nuevoTitulo, nuevaPrioridad)
    setEditando(false)
  }

  function cancelarEdicion() {
    setNuevoTitulo(tarea.title)
    setNuevaPrioridad(tarea.priority)
    setEditando(false)
  }

  function confirmarEliminar() {
    Modal.confirm({
      title: '¿Eliminar tarea?',
      content: `Se eliminará "${tarea.title}" permanentemente.`,
      okText: 'Eliminar',
      okType: 'danger',
      cancelText: 'Cancelar',
      onOk: () => onEliminar(tarea.id),
    })
  }

  return (
    <div
      style={{
        padding: '14px 18px',
        marginBottom: '10px',
        border: `1px solid ${tarea.completed && !modoOscuro ? '#b7eb8f' : '#f0f0f0'}`,
        borderRadius: '10px',
        backgroundColor: tarea.completed && !modoOscuro ? '#f6ffed' : undefined,
        transition: 'all 0.2s ease',
      }}
    >
      {editando ? (
        // modo edicion
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Input
            value={nuevoTitulo}
            onChange={(e) => setNuevoTitulo(e.target.value)}
            style={{ flex: 1, minWidth: '150px' }}
            onPressEnter={guardarEdicion}
            autoFocus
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
        // modo normal
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Space size="middle">
            {/* circulo de estado */}
            <div
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                border: `2px solid ${tarea.completed ? '#52c41a' : '#d9d9d9'}`,
                backgroundColor: tarea.completed ? '#52c41a' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {tarea.completed && <CheckOutlined style={{ color: '#fff', fontSize: '10px' }} />}
            </div>

            <div>
              <span
                style={{
                  textDecoration: tarea.completed ? 'line-through' : 'none',
                  color: tarea.completed ? '#bfbfbf' : undefined,
                  fontSize: '15px',
                  fontWeight: 500,
                }}
              >
                {tarea.title}
              </span>
              <div style={{ marginTop: '2px' }}>
                <Tag color={getColorPrioridad(tarea.priority)} style={{ fontSize: '11px', borderRadius: '4px' }}>
                  {tarea.priority}
                </Tag>
                {tarea.completed && (
                  <Tag color="default" style={{ fontSize: '11px', borderRadius: '4px' }}>Completada</Tag>
                )}
              </div>
            </div>
          </Space>

          <Space>
            {!tarea.completed && (
              <>
                <Tooltip title="Editar tarea">
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => setEditando(true)}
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
