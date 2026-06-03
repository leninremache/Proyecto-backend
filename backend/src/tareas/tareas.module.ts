// importo Module para crear el modulo
import { Module } from '@nestjs/common'

// TypeOrmModule.forFeature me permite usar el repositorio de Tarea en este modulo
import { TypeOrmModule } from '@nestjs/typeorm'

// importo el controlador y el servicio de tareas
import { TareasController } from './tareas.controller'
import { TareasService } from './tareas.service'

// importo la entidad para registrarla en este modulo
import { Tarea } from './tarea.entity'

// este modulo agrupa todo lo relacionado con las tareas
@Module({
  // registro la entidad Tarea para poder usar su repositorio
  imports: [TypeOrmModule.forFeature([Tarea])],
  // registro el controlador que maneja las rutas
  controllers: [TareasController],
  // registro el servicio que tiene la logica
  providers: [TareasService],
})
export class TareasModule {}
