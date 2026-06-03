// este DTO es para cuando actualizo una tarea
// todos los campos son opcionales con "?" porque puedo actualizar solo uno
// por ejemplo puedo cambiar solo el titulo sin tocar la prioridad
export class ActualizarTareaDto {
  title?: string      // nuevo titulo (opcional)
  priority?: string   // nueva prioridad (opcional)
  completed?: boolean // nuevo estado (opcional)
}
