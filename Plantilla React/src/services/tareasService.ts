// todas las llamadas al backend van aqui
const API = 'http://localhost:3001'

export async function getTareas() {
  const res = await fetch(`${API}/tareas`)
  return res.json()
}

export async function postTarea(title: string, priority: string) {
  const res = await fetch(`${API}/tareas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, priority }),
  })
  return res.json()
}

export async function putTarea(id: number, datos: { title?: string; priority?: string; completed?: boolean }) {
  const res = await fetch(`${API}/tareas/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
  return res.json()
}

export async function deleteTarea(id: number) {
  const res = await fetch(`${API}/tareas/${id}`, {
    method: 'DELETE',
  })
  return res.json()
}
