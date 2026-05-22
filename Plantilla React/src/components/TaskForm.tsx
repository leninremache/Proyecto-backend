import { useState } from 'react'
import { Input, Select, Button, Form, message, Space } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import type { Task } from '../types'

interface Props {
  onAgregar: (tarea: Task) => void | Promise<void>
}

function TaskForm({ onAgregar }: Props) {
  const [nombre, setNombre] = useState('')
  const [prioridad, setPrioridad] = useState('Media')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (nombre.trim() === '') {
      message.warning('Escribe el nombre de la tarea')
      return
    }

    const nuevaTarea: Task = {
      id: Date.now(),
      title: nombre,
      priority: prioridad,
      completed: false,
    }

    onAgregar(nuevaTarea)
    setNombre('')
    setPrioridad('Media')
    message.success('Tarea agregada!')
  }

  return (
    <Form layout="vertical" onSubmitCapture={handleSubmit}>
      <Space.Compact style={{ width: '100%', marginBottom: '12px' }}>
        <Input
          placeholder="Escribe el nombre de la tarea..."
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          size="large"
          style={{ borderRadius: '8px 0 0 8px' }}
        />
        <Select
          value={prioridad}
          onChange={(val) => setPrioridad(val)}
          size="large"
          style={{ width: '130px' }}
          options={[
            { value: 'Alta', label: '🔴 Alta' },
            { value: 'Media', label: '🟡 Media' },
            { value: 'Baja', label: '🟢 Baja' },
          ]}
        />
        <Button
          type="primary"
          htmlType="submit"
          size="large"
          icon={<PlusOutlined />}
          style={{ borderRadius: '0 8px 8px 0' }}
        >
          Agregar
        </Button>
      </Space.Compact>
    </Form>
  )
}

export default TaskForm
