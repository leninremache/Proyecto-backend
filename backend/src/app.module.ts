// Module es el decorador que convierte esta clase en un modulo de Nest
import { Module } from '@nestjs/common'

// TypeOrmModule me permite conectar con la base de datos
import { TypeOrmModule } from '@nestjs/typeorm'

// importo el modulo de tareas que cree
import { TareasModule } from './tareas/tareas.module'

// importo la entidad Tarea para que TypeORM sepa que tabla crear
import { Tarea } from './tareas/tarea.entity'

// este es el modulo principal de toda la aplicacion
@Module({
  imports: [
    // configuro la conexion a la base de datos SQLite
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',   // uso SQLite porque es simple y no necesita instalacion
      database: 'tareas.db',    // el archivo donde se guardan los datos
      entities: [Tarea],        // le digo que tablas tiene la base de datos
      synchronize: true,        // esto crea la tabla automaticamente si no existe
    }),
    // incluyo el modulo de tareas para que sus rutas funcionen
    TareasModule,
  ],
})
export class AppModule {}
