// importo Injectable para que Nest pueda inyectar este servicio
// NotFoundException lo uso cuando no encuentro una tarea
import { Injectable, NotFoundException } from '@nestjs/common'

// InjectRepository me permite usar el repositorio de TypeORM
import { InjectRepository } from '@nestjs/typeorm'

// Repository es la clase que me da los metodos para hablar con la base de datos
import { Repository } from 'typeorm'

// importo la entidad y los DTOs
import { Tarea } from './tarea.entity'
import { CrearTareaDto } from './dto/crear-tarea.dto'
import { ActualizarTareaDto } from './dto/actualizar-tarea.dto'

// @Injectable hace que este servicio se pueda inyectar en otros lugares
@Injectable()
export class TareasService {
  // inyecto el repositorio de Tarea para poder hacer consultas a la base de datos
  constructor(
    @InjectRepository(Tarea)
    private tareasRepository: Repository<Tarea>,
  ) {}

  // traer todas las tareas de la base de datos
  findAll(): Promise<Tarea[]> {
    // find() sin parametros trae todos los registros
    return this.tareasRepository.find()
  }

  // traer una sola tarea por su id
  async findOne(id: number): Promise<Tarea> {
    // busco la tarea con ese id
    const tarea = await this.tareasRepository.findOneBy({ id })

    // si no existe lanzo un error 404
    if (!tarea) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`)
    }

    return tarea
  }

  // crear una tarea nueva en la base de datos
  async crear(dto: CrearTareaDto): Promise<Tarea> {
    // creo el objeto de la tarea con los datos que llegaron
    const nuevaTarea = this.tareasRepository.create({
      title: dto.title,
      priority: dto.priority,
      completed: false, // siempre empieza sin completar
    })

    // guardo la tarea en la base de datos y la devuelvo
    return this.tareasRepository.save(nuevaTarea)
  }

  // actualizar una tarea existente
  async actualizar(id: number, dto: ActualizarTareaDto): Promise<Tarea> {
    // primero busco la tarea, si no existe findOne lanza un error
    const tarea = await this.findOne(id)

    // Object.assign copia los datos del dto sobre la tarea
    // solo actualiza los campos que llegaron en el dto
    Object.assign(tarea, dto)

    // guardo los cambios en la base de datos
    return this.tareasRepository.save(tarea)
  }

  // eliminar una tarea de la base de datos
  async eliminar(id: number): Promise<void> {
    // primero busco la tarea para verificar que existe
    const tarea = await this.findOne(id)

    // la elimino de la base de datos
    await this.tareasRepository.remove(tarea)
  }
}
