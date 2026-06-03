// importo los decoradores de Nest para definir las rutas
import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common'

// importo el servicio que tiene la logica
import { TareasService } from './tareas.service'

// importo los DTOs para saber que datos recibo
import { CrearTareaDto } from './dto/crear-tarea.dto'
import { ActualizarTareaDto } from './dto/actualizar-tarea.dto'

// @Controller('tareas') significa que todas las rutas de aqui empiezan con /tareas
@Controller('tareas')
export class TareasController {
  // inyecto el servicio para poder usarlo en este controlador
  constructor(private readonly tareasService: TareasService) {}

  // GET /tareas - trae todas las tareas
  @Get()
  findAll() {
    // llamo al servicio para que busque en la base de datos
    return this.tareasService.findAll()
  }

  // GET /tareas/:id - trae una tarea por su id
  // ParseIntPipe convierte el id de texto a numero automaticamente
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tareasService.findOne(id)
  }

  // POST /tareas - crea una tarea nueva
  // @Body() saca los datos del cuerpo de la peticion
  @Post()
  crear(@Body() dto: CrearTareaDto) {
    return this.tareasService.crear(dto)
  }

  // PUT /tareas/:id - actualiza una tarea existente
  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() dto: ActualizarTareaDto) {
    return this.tareasService.actualizar(id, dto)
  }

  // DELETE /tareas/:id - elimina una tarea
  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.tareasService.eliminar(id)
  }
}
