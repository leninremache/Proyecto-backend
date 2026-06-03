// aqui defino como se ve una tarea, uso type porque es mas simple que interface
// cada tarea tiene un id, un titulo, una prioridad y si esta completada o no
export type Task = {
  id: number       // numero unico para identificar cada tarea
  title: string    // el nombre de la tarea que escribe el usuario
  priority: string // puede ser Alta, Media o Baja
  completed: boolean // true si ya la termine, false si no
}
