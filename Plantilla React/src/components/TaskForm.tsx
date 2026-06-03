// importo useState para manejar los valores del formulario
import { useState } from 'react'

// importo los componentes del formulario de Ant Design
import { Input, Select, Button, Form, message, Space } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

// importo el tipo Task
import type { Task } from '../types'

// este componente recibe una funcion onAgregar que se ejecuta cuando el usuario agrega una tarea
interface Props {
  onAgregar: (tarea: Task) => void | Promise<void>
}

function TaskForm({ onAgregar }: Props) {
  // guardo lo que escribe el usuario en el input
  const [nombre, setNombre] = useState('')

  // guardo la prioridad seleccionada, por defecto es Media
  const [prioridad, setPrioridad] = useState('Media')

  // esta funcion se ejecuta cuando el usuario hace click en Agregar
  function handleSubmit(e: React.FormEvent) {
    // evito que la pagina se recargue al enviar el formulario
    e.preventDefault()

    // si el nombre esta vacio muestro una advertencia y no hago nada mas
    if (nombre.trim() === '') {
      message.warning('Escribe el nombre de la tarea')
      return
    }

    // creo el objeto de la tarea con los datos del formulario
    // el id lo genero con Date.now() que da un numero unico basado en el tiempo
    const nuevaTarea: Task = {
      id: Date.now(),
      title: nombre,
      priority: prioridad,
      completed: false, // toda tarea nueva empieza sin completar
    }

    // llamo a la funcion del componente padre para agregar la tarea
    onAgregar(nuevaTarea)

    // limpio el formulario para que el usuario pueda agregar otra tarea
    setNombre('')
    setPrioridad('Media')

    // muestro un mensaje de exito
    message.success('Tarea agregada!')
  }

  return (
    // Form de Ant Design, onSubmitCapture captura el evento submit
    <Form layout="vertical" onSubmitCapture={handleSubmit}>
      {/* Space.Compact pone los elementos juntos sin espacio entre ellos */}
      <Space.Compact style={{ width: '100%', marginBottom: '12px' }}>

        {/* input donde el usuario escribe el nombre de la tarea */}
        <Input
          placeholder="Escribe el nombre de la tarea..."
          value={nombre}
          onChange={(e) => setNombre(e.target.value)} // actualizo el estado cuando escribe
          size="large"
          style={{ borderRadius: '8px 0 0 8px' }}
        />

        {/* select para elegir la prioridad */}
        <Select
          value={prioridad}
          onChange={(val) => setPrioridad(val)} // actualizo cuando cambia
          size="large"
          style={{ width: '130px' }}
          options={[
            { value: 'Alta', label: '🔴 Alta' },
            { value: 'Media', label: '🟡 Media' },
            { value: 'Baja', label: '🟢 Baja' },
          ]}
        />

        {/* boton para enviar el formulario */}
        <Button
          type="primary"
          htmlType="submit" // este tipo hace que el boton envie el formulario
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
