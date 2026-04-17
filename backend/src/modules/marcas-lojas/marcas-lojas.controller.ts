import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MarcasLojasService } from './marcas-lojas.service';
import { CreateMarcasLojaDto } from './dto/create-marcas-loja.dto';

@Controller('marcas-lojas')
export class MarcasLojasController {
  constructor(private readonly marcasLojasService: MarcasLojasService) {} 

  @Post()
  create(@Body() createMarcasLojaDto: CreateMarcasLojaDto) {
    return this.marcasLojasService.create(createMarcasLojaDto);
  }

  @Get()
  findAll() {
    return this.marcasLojasService.findAll();
  }

  @Get(':id')
  findAllByMarca(@Param('id') id: string) {
    return this.marcasLojasService.findAllByMarca(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.marcasLojasService.remove(id);
  }
}
