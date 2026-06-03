// DTO significa Data Transfer Object
// es una clase que define que datos espero recibir cuando creo una tarea
// uso esto para no recibir datos que no necesito del frontend
export class CrearTareaDto {
  title: string    // el nombre de la tarea
  priority: string // la prioridad que eligio el usuario
}
