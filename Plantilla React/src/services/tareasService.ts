// en este archivo pongo todas las funciones que hablan con el backend
// asi no tengo que repetir el fetch en cada componente

// la direccion donde corre mi servidor NestJS
const API = 'http://localhost:3001'

// funcion para traer todas las tareas del servidor
export async function getTareas() {
  // hago un GET a /tareas y espero la respuesta
  const respuesta = await fetch(`${API}/tareas`)
  // convierto la respuesta a JSON para poder usarla
  return respuesta.json()
}

// funcion para crear una tarea nueva en el servidor
export async function postTarea(title: string, priority: string) {
  const respuesta = await fetch(`${API}/tareas`, {
    method: 'POST', // uso POST porque estoy creando algo nuevo
    headers: { 'Content-Type': 'application/json' }, // le digo que mando JSON
    body: JSON.stringify({ title, priority }), // convierto el objeto a texto JSON
  })
  return respuesta.json()
}

// funcion para actualizar una tarea, puede cambiar titulo, prioridad o estado
export async function putTarea(id: number, datos: { title?: string; priority?: string; completed?: boolean }) {
  const respuesta = await fetch(`${API}/tareas/${id}`, {
    method: 'PUT', // uso PUT porque estoy actualizando algo que ya existe
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
  return respuesta.json()
}

// funcion para eliminar una tarea por su id
export async function deleteTarea(id: number) {
  const respuesta = await fetch(`${API}/tareas/${id}`, {
    method: 'DELETE', // uso DELETE porque estoy borrando
  })
  return respuesta.json()
}
