import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common'
import { TareasService } from './tareas.service'
import { CrearTareaDto } from './dto/crear-tarea.dto'
import { ActualizarTareaDto } from './dto/actualizar-tarea.dto'

// el controlador define las rutas y llama al servicio
@Controller('tareas')
export class TareasController {
  constructor(private readonly tareasService: TareasService) {}

  // GET /tareas
  @Get()
  findAll() {
    return this.tareasService.findAll()
  }

  // GET /tareas/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tareasService.findOne(id)
  }

  // POST /tareas
  @Post()
  crear(@Body() dto: CrearTareaDto) {
    return this.tareasService.crear(dto)
  }

  // PUT /tareas/:id
  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() dto: ActualizarTareaDto) {
    return this.tareasService.actualizar(id, dto)
  }

  // DELETE /tareas/:id
  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.tareasService.eliminar(id)
  }
}
