import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Tarea } from './tarea.entity'
import { CrearTareaDto } from './dto/crear-tarea.dto'
import { ActualizarTareaDto } from './dto/actualizar-tarea.dto'

// el servicio tiene toda la logica de negocio
@Injectable()
export class TareasService {
  constructor(
    @InjectRepository(Tarea)
    private tareasRepository: Repository<Tarea>,
  ) {}

  // traer todas las tareas
  findAll(): Promise<Tarea[]> {
    return this.tareasRepository.find()
  }

  // traer una tarea por id
  async findOne(id: number): Promise<Tarea> {
    const tarea = await this.tareasRepository.findOneBy({ id })
    if (!tarea) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`)
    }
    return tarea
  }

  // crear una tarea nueva
  async crear(dto: CrearTareaDto): Promise<Tarea> {
    const nuevaTarea = this.tareasRepository.create({
      title: dto.title,
      priority: dto.priority,
      completed: false,
    })
    return this.tareasRepository.save(nuevaTarea)
  }

  // actualizar una tarea existente
  async actualizar(id: number, dto: ActualizarTareaDto): Promise<Tarea> {
    const tarea = await this.findOne(id)
    Object.assign(tarea, dto)
    return this.tareasRepository.save(tarea)
  }

  // eliminar una tarea
  async eliminar(id: number): Promise<void> {
    const tarea = await this.findOne(id)
    await this.tareasRepository.remove(tarea)
  }
}
