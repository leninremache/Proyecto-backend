import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { TareasModule } from './tareas/tareas.module'
import { Tarea } from './tareas/tarea.entity'

@Module({
  imports: [
    // configuracion de la base de datos SQLite
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'tareas.db',
      entities: [Tarea],
      synchronize: true, // crea la tabla automaticamente si no existe
    }),
    TareasModule,
  ],
})
export class AppModule {}
