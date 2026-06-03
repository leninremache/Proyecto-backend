// importo los decoradores de TypeORM para definir la tabla
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm'

// @Entity le dice a TypeORM que esta clase es una tabla en la base de datos
@Entity()
export class Tarea {
  // @PrimaryGeneratedColumn crea un id que se incrementa solo (1, 2, 3...)
  @PrimaryGeneratedColumn()
  id: number

  // @Column crea una columna en la tabla para el titulo
  @Column()
  title: string

  // columna para la prioridad (Alta, Media o Baja)
  @Column()
  priority: string

  // columna para saber si esta completada, por defecto es false
  @Column({ default: false })
  completed: boolean
}
