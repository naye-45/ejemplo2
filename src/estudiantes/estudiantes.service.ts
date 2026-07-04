import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';


export interface Estudiante {
  Id: number;
  nombre: string;
  curso: string;
}

@Injectable()
export class EstudiantesService {
  private estudiantes: Estudiante[]=[];
  private nextId=1

  //
  create(createEstudianteDto: CreateEstudianteDto):Estudiante{
    const nuevoEstudiante: Estudiante = {
      Id: this.nextId,
      nombre: createEstudianteDto.nombre,
      curso:createEstudianteDto.curso,
    };
    this.nextId++;
    this.estudiantes.push(nuevoEstudiante); // para el array:push
    return nuevoEstudiante;
  }
// Lista los estudiantes
  findAll():Estudiante[]{
    return this.estudiantes;
  }
// Buscar por id
  findOne(Id: number): Estudiante{
    const estudiante= this.estudiantes.find((estudiante) => estudiante.Id === Id); // para el array find
    if(!estudiante){
      throw new NotFoundException('Estudiantes not found');
    }
    return estudiante;
  }

  // Actualizar
  update(Id: number, updateEstudianteDto: UpdateEstudianteDto): Estudiante{
    const index = this.estudiantes.findIndex((estudiante) => estudiante.Id === Id); // metodo array:FIND INDEX
    if(index === -1){
      throw new NotFoundException('Estudiantes not found');
    }
    this.estudiantes[index]={
      ...this.estudiantes[index],
      ...updateEstudianteDto,
    }
    return this.estudiantes[index];
  }
// Eliminar

  remove(Id: number):Estudiante{
    const index = this.estudiantes.findIndex((estudiante) => estudiante.Id === Id);
    if(index === -1){
      throw new NotFoundException(`No existe estudiante con id ${Id}`);

    }
    const eliminado  = this.estudiantes[index];
    this.estudiantes = this.estudiantes.filter((estudiante) => estudiante.Id !== Id); // metodo:filter
    return eliminado;
  }
}
