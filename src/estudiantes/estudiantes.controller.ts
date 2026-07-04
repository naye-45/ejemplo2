import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';


@Controller('estudiantes')
export class EstudiantesController {
  constructor(private readonly estudiantesService: EstudiantesService) {}

  @Post()
  create(@Body() createEstudianteDto: CreateEstudianteDto) {
    return this.estudiantesService.create(createEstudianteDto);
  }

  @Get()
  findAll() {
    return this.estudiantesService.findAll();
  }

  @Get(':Id')
  findOne(@Param('Id') Id: number) {
    return this.estudiantesService.findOne(+Id);
  }

  @Patch(':Id')
  update(@Param('Id') Id: number, @Body() updateEstudianteDto: UpdateEstudianteDto) {
    return this.estudiantesService.update(+Id, updateEstudianteDto);
  }

  @Delete(':Id')
  remove(@Param('Id') Id: string) {
    return this.estudiantesService.remove(+Id);
  }
}
