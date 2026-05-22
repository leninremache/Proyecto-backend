import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm'

// esta clase representa la tabla "tareas" en la base de datos
@Entity()
export class Tarea {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  title: string

  @Column()
  priority: string

  @Column({ default: false })
  completed: boolean
}
